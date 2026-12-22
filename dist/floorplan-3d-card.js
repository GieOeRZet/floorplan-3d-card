(()=>{var js={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ks={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},np=0,Wu=1,ip=2;var Mr=1,sp=2,To=3,Js=0,Zn=1,Ee=2,Sr=0,Ao=1,us=2,Xu=3,qu=4,Rc=5;var wr=100,rp=101,op=102,ap=103,lp=104,Cc=200,Pc=201,cp=202,hp=203,Yu=204,$u=205,up=206,fp=207,dp=208,pp=209,mp=210,gp=211,xp=212,Ic=213,Lc=214,$l=0,Zl=1,jl=2,ro=3,Kl=4,Jl=5,Ql=6,tc=7,Zu=0,_p=1,yp=2,fs=0,ju=1,Ku=2,Ju=3,Qu=4,tf=5,ef=6,nf=7;var sf=300,Ps=301,Qs=302,Na=303,Ua=304,Rn=1e3,os=1001,ec=1002,Mn=1003,Dc=1004;var rf=1005;var Sn=1006,vp=1007;var Er=1008;var yi=1009,of=1010,af=1011,Ro=1012,Nc=1013,ji=1014,fi=1015,Ki=1016,Uc=1017,Oc=1018,Tr=1020,lf=35902,cf=35899,hf=1021,uf=1022,Ji=1023,cs=1026,ds=1027,Fc=1028,Bc=1029,tr=1030,zc=1031;var kc=1033,Oa=33776,Fa=33777,Ba=33778,za=33779,Hc=35840,Gc=35841,Vc=35842,Wc=35843,Xc=36196,qc=37492,Yc=37496,$c=37488,Zc=37489,ka=37490,jc=37491,Kc=37808,Jc=37809,Qc=37810,th=37811,eh=37812,nh=37813,ih=37814,sh=37815,rh=37816,oh=37817,ah=37818,lh=37819,ch=37820,hh=37821,uh=36492,fh=36494,dh=36495,ph=36283,mh=36284,Ha=36285,gh=36286;var sa=2300,nc=2301,Xl=2302,Iu=2303,Lu=2400,Du=2401,Nu=2402;var bp=3200;var xh=0,Mp=1,Is="",pe="srgb",ra="srgb-linear",oa="linear",nn="srgb";var ql=7680;var Sp=519,wp=512,Ep=513,Tp=514,ff=515,Ap=516,Rp=517,df=518,pf=519,mf=35044;var gf="300 es",Oi=2e3,oo=2001;function Tg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ag={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ag.Float16Array=Float16Array);function Rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cp(){let i=ao("canvas");return i.style.display="block",i}var ld={},lo=null;function aa(...i){let t="THREE."+i.shift();lo?lo("log",t,...i):console.log(t,...i)}function Pp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Re(...i){i=Pp(i);let t="THREE."+i.shift();if(lo)lo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ae(...i){i=Pp(i);let t="THREE."+i.shift();if(lo)lo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function as(...i){let t=i.join(" ");t in ld||(ld[t]=!0,Re(...i))}function Ip(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Lp={[$l]:$l,[jl]:Ql,[Kl]:Kl,[ro]:Jl,[Zl]:Zl,[Ql]:jl,[tc]:tc,[Jl]:ro},Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cd=1234567,ta=Math.PI/180,co=180/Math.PI;function Ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]+"-"+ti[t&255]+ti[t>>8&255]+"-"+ti[t>>16&15|64]+ti[t>>24&255]+"-"+ti[e&63|128]+ti[e>>8&255]+"-"+ti[e>>16&255]+ti[e>>24&255]+ti[n&255]+ti[n>>8&255]+ti[n>>16&255]+ti[n>>24&255]).toLowerCase()}function Ne(i,t,e){return Math.max(t,Math.min(e,i))}function xf(i,t){return(i%t+t)%t}function Cg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Pg(i,t,e){return i!==t?(e-i)/(t-i):0}function ea(i,t,e){return(1-e)*i+e*t}function Ig(i,t,e,n){return ea(i,t,1-Math.exp(-e*n))}function Lg(i,t=1){return t-Math.abs(xf(i,t*2)-t)}function Dg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ng(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ug(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Og(i,t){return i+Math.random()*(t-i)}function Fg(i){return i*(.5-Math.random())}function Bg(i){i!==void 0&&(cd=i);let t=cd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zg(i){return i*ta}function kg(i){return i*co}function Hg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Gg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ga(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Vg(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),a=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(l*h,a*u,a*f,l*c);break;case"YZY":i.set(a*f,l*h,a*u,l*c);break;case"ZXZ":i.set(a*u,a*f,l*h,l*c);break;case"XZX":i.set(l*h,a*d,a*p,l*c);break;case"YXY":i.set(a*p,l*h,a*d,l*c);break;case"ZYZ":i.set(a*d,a*p,l*h,l*c);break;default:Re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _h(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _f(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Dn={DEG2RAD:ta,RAD2DEG:co,generateUUID:Ls,clamp:Ne,euclideanModulo:xf,mapLinear:Cg,inverseLerp:Pg,lerp:ea,damp:Ig,pingpong:Lg,smoothstep:Dg,smootherstep:Ng,randInt:Ug,randFloat:Og,randFloatSpread:Fg,seededRandom:Bg,degToRad:zg,radToDeg:kg,isPowerOfTwo:Hg,ceilPowerOfTwo:Gg,floorPowerOfTwo:Ga,setQuaternionFromProperEuler:Vg,normalize:yf,denormalize:_f},zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],d=r[o+2],y=r[o+3];if(u!==y||a!==f||c!==p||h!==d){let m=a*f+c*p+h*d+u*y;m<0&&(f=-f,p=-p,d=-d,y=-y,m=-m);let g=1-l;if(m<.9995){let _=Math.acos(m),T=Math.sin(_);g=Math.sin(g*_)/T,l=Math.sin(l*_)/T,a=a*g+f*l,c=c*g+p*l,h=h*g+d*l,u=u*g+y*l}else{a=a*g+f*l,c=c*g+p*l,h=h*g+d*l,u=u*g+y*l;let _=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=_,c*=_,h*=_,u*=_}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return t[e]=l*d+h*u+a*p-c*f,t[e+1]=a*d+h*f+c*u-l*p,t[e+2]=c*d+h*p+l*f-a*u,t[e+3]=h*d-l*u-a*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),f=a(n/2),p=a(s/2),d=a(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-a)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>l&&n>u){let p=2*Math.sqrt(1+n-l-u);this._w=(h-a)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(l>u){let p=2*Math.sqrt(1+l-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(a+h)/p}else{let p=2*Math.sqrt(1+u-n-l);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(a+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},at=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),h=2*(l*e-r*s),u=2*(r*n-o*e);return this.x=e+a*c+o*u-l*h,this.y=n+a*h+l*c-r*u,this.z=s+a*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return iu.copy(this).projectOnVector(t),this.sub(iu)}reflect(t){return this.sub(iu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},iu=new at,hd=new hi,Fe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],y=s[0],m=s[3],g=s[6],_=s[1],T=s[4],v=s[7],I=s[2],S=s[5],x=s[8];return r[0]=o*y+l*_+a*I,r[3]=o*m+l*T+a*S,r[6]=o*g+l*v+a*x,r[1]=c*y+h*_+u*I,r[4]=c*m+h*T+u*S,r[7]=c*g+h*v+u*x,r[2]=f*y+p*_+d*I,r[5]=f*m+p*T+d*S,r[8]=f*g+p*v+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=h*o-l*c,f=l*a-h*r,p=c*r-o*a,d=e*u+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/d;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(l*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*a)*y,t[5]=(s*r-l*e)*y,t[6]=p*y,t[7]=(n*a-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return as("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(su.makeScale(t,e)),this}rotate(t){return as("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(su.makeRotation(-t)),this}translate(t,e){return as("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(su.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},su=new Fe,ud=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wg(){let i={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===nn&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===nn&&(s.r=so(s.r),s.g=so(s.g),s.b=so(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Is?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ra]:{primaries:t,whitePoint:n,transfer:oa,toXYZ:ud,fromXYZ:fd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pe},outputColorSpaceConfig:{drawingBufferColorSpace:pe}},[pe]:{primaries:t,whitePoint:n,transfer:nn,toXYZ:ud,fromXYZ:fd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pe}}}),i}var Ye=Wg();function ws(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function so(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fr,ic=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fr===void 0&&(Fr=ao("canvas")),Fr.width=t.width,Fr.height=t.height;let s=Fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ao("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ws(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ws(e[n]/255)*255):e[n]=ws(e[n]);return{data:e,width:t.width,height:t.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xg=0,ho=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=Ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(ru(s[o].image)):r.push(ru(s[o]))}else r=ru(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ru(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}var qg=0,ou=new at,ii=class i extends Yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=os,s=os,r=Sn,o=Er,l=Ji,a=yi,c=i.DEFAULT_ANISOTROPY,h=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Ls(),this.name="",this.source=new ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ou).x}get height(){return this.source.getSize(ou).y}get depth(){return this.source.getSize(ou).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Re(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rn:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rn:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=sf;ii.DEFAULT_ANISOTROPY=1;var Ke=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],u=a[8],f=a[1],p=a[5],d=a[9],y=a[2],m=a[6],g=a[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,v=(p+1)/2,I=(g+1)/2,S=(h+f)/4,x=(u+y)/4,M=(d+m)/4;return T>v&&T>I?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=S/n,r=x/n):v>I?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=M/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=x/r,s=M/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-d)*(m-d)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-d)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this.w=Ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this.w=Ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends Yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ii({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ho(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends sc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},la=class extends ii{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rc=class extends ii{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,a,c,h,u,f,p,d,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,h,u,f,p,d,y,m)}set(t,e,n,s,r,o,l,a,c,h,u,f,p,d,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Br.setFromMatrixColumn(t,0).length(),r=1/Br.setFromMatrixColumn(t,1).length(),o=1/Br.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,d=l*h,y=l*u;e[0]=a*h,e[4]=-a*u,e[8]=c,e[1]=p+d*c,e[5]=f-y*c,e[9]=-l*a,e[2]=y-f*c,e[6]=d+p*c,e[10]=o*a}else if(t.order==="YXZ"){let f=a*h,p=a*u,d=c*h,y=c*u;e[0]=f+y*l,e[4]=d*l-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=p*l-d,e[6]=y+f*l,e[10]=o*a}else if(t.order==="ZXY"){let f=a*h,p=a*u,d=c*h,y=c*u;e[0]=f-y*l,e[4]=-o*u,e[8]=d+p*l,e[1]=p+d*l,e[5]=o*h,e[9]=y-f*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let f=o*h,p=o*u,d=l*h,y=l*u;e[0]=a*h,e[4]=d*c-p,e[8]=f*c+y,e[1]=a*u,e[5]=y*c+f,e[9]=p*c-d,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let f=o*a,p=o*c,d=l*a,y=l*c;e[0]=a*h,e[4]=y-f*u,e[8]=d*u+p,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*a,p=o*c,d=l*a,y=l*c;e[0]=a*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=o*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=l*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yg,t,$g)}lookAt(t,e,n){let s=this.elements;return Ei.subVectors(t,e),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),zs.crossVectors(n,Ei),zs.lengthSq()===0&&(Math.abs(n.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),zs.crossVectors(n,Ei)),zs.normalize(),cl.crossVectors(Ei,zs),s[0]=zs.x,s[4]=cl.x,s[8]=Ei.x,s[1]=zs.y,s[5]=cl.y,s[9]=Ei.y,s[2]=zs.z,s[6]=cl.z,s[10]=Ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],y=n[6],m=n[10],g=n[14],_=n[3],T=n[7],v=n[11],I=n[15],S=s[0],x=s[4],M=s[8],j=s[12],b=s[1],P=s[5],k=s[9],O=s[13],B=s[2],A=s[6],C=s[10],L=s[14],D=s[3],E=s[7],z=s[11],$=s[15];return r[0]=o*S+l*b+a*B+c*D,r[4]=o*x+l*P+a*A+c*E,r[8]=o*M+l*k+a*C+c*z,r[12]=o*j+l*O+a*L+c*$,r[1]=h*S+u*b+f*B+p*D,r[5]=h*x+u*P+f*A+p*E,r[9]=h*M+u*k+f*C+p*z,r[13]=h*j+u*O+f*L+p*$,r[2]=d*S+y*b+m*B+g*D,r[6]=d*x+y*P+m*A+g*E,r[10]=d*M+y*k+m*C+g*z,r[14]=d*j+y*O+m*L+g*$,r[3]=_*S+T*b+v*B+I*D,r[7]=_*x+T*P+v*A+I*E,r[11]=_*M+T*k+v*C+I*z,r[15]=_*j+T*O+v*L+I*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],y=t[7],m=t[11],g=t[15],_=a*p-c*f,T=l*p-c*u,v=l*f-a*u,I=o*p-c*h,S=o*f-a*h,x=o*u-l*h;return e*(y*_-m*T+g*v)-n*(d*_-m*I+g*S)+s*(d*T-y*I+g*x)-r*(d*v-y*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],y=t[13],m=t[14],g=t[15],_=e*l-n*o,T=e*a-s*o,v=e*c-r*o,I=n*a-s*l,S=n*c-r*l,x=s*c-r*a,M=h*y-u*d,j=h*m-f*d,b=h*g-p*d,P=u*m-f*y,k=u*g-p*y,O=f*g-p*m,B=_*O-T*k+v*P+I*b-S*j+x*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/B;return t[0]=(l*O-a*k+c*P)*A,t[1]=(s*k-n*O-r*P)*A,t[2]=(y*x-m*S+g*I)*A,t[3]=(f*S-u*x-p*I)*A,t[4]=(a*b-o*O-c*j)*A,t[5]=(e*O-s*b+r*j)*A,t[6]=(m*v-d*x-g*T)*A,t[7]=(h*x-f*v+p*T)*A,t[8]=(o*k-l*b+c*M)*A,t[9]=(n*b-e*k-r*M)*A,t[10]=(d*S-y*v+g*_)*A,t[11]=(u*v-h*S-p*_)*A,t[12]=(l*j-o*P-a*M)*A,t[13]=(e*P-n*j+s*M)*A,t[14]=(y*T-d*I-m*_)*A,t[15]=(h*I-u*T+f*_)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,u=l+l,f=r*c,p=r*h,d=r*u,y=o*h,m=o*u,g=l*u,_=a*c,T=a*h,v=a*u,I=n.x,S=n.y,x=n.z;return s[0]=(1-(y+g))*I,s[1]=(p+v)*I,s[2]=(d-T)*I,s[3]=0,s[4]=(p-v)*S,s[5]=(1-(f+g))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(d+T)*x,s[9]=(m-_)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Br.set(s[0],s[1],s[2]).length(),l=Br.set(s[4],s[5],s[6]).length(),a=Br.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Vi.copy(this);let c=1/o,h=1/l,u=1/a;return Vi.elements[0]*=c,Vi.elements[1]*=c,Vi.elements[2]*=c,Vi.elements[4]*=h,Vi.elements[5]*=h,Vi.elements[6]*=h,Vi.elements[8]*=u,Vi.elements[9]*=u,Vi.elements[10]*=u,e.setFromRotationMatrix(Vi),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=Oi,a=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),d,y;if(a)d=r/(o-r),y=o*r/(o-r);else if(l===Oi)d=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(l===oo)d=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=Oi,a=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),d,y;if(a)d=1/(o-r),y=o/(o-r);else if(l===Oi)d=-2/(o-r),y=-(o+r)/(o-r);else if(l===oo)d=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Br=new at,Vi=new Be,Yg=new at(0,0,0),$g=new at(1,1,1),zs=new at,cl=new at,Ei=new at,dd=new Be,pd=new hi,$i=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pd.setFromEuler(this),this.setFromQuaternion(pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zg=0,md=new at,zr=new hi,ys=new Be,hl=new at,Vo=new at,jg=new at,Kg=new hi,gd=new at(1,0,0),xd=new at(0,1,0),_d=new at(0,0,1),yd={type:"added"},Jg={type:"removed"},kr={type:"childadded",child:null},au={type:"childremoved",child:null},lu=!0,cu=!0,Cn=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new at,e=new $i,n=new hi,s=new at(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Fe}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=lu,this.matrixWorldAutoUpdate=cu,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zr.setFromAxisAngle(t,e),this.quaternion.multiply(zr),this}rotateOnWorldAxis(t,e){return zr.setFromAxisAngle(t,e),this.quaternion.premultiply(zr),this}rotateX(t){return this.rotateOnAxis(gd,t)}rotateY(t){return this.rotateOnAxis(xd,t)}rotateZ(t){return this.rotateOnAxis(_d,t)}translateOnAxis(t,e){return md.copy(t).applyQuaternion(this.quaternion),this.position.add(md.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gd,t)}translateY(t){return this.translateOnAxis(xd,t)}translateZ(t){return this.translateOnAxis(_d,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ys.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hl.copy(t):hl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ys.lookAt(Vo,hl,this.up):ys.lookAt(hl,Vo,this.up),this.quaternion.setFromRotationMatrix(ys),s&&(ys.extractRotation(s.matrixWorld),zr.setFromRotationMatrix(ys),this.quaternion.premultiply(zr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yd),kr.child=t,this.dispatchEvent(kr),kr.child=null):Ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jg),au.child=t,this.dispatchEvent(au),au.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ys.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ys.multiply(t.parent.matrixWorld)),t.applyMatrix4(ys),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yd),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,t,jg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,Kg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];r(t.shapes,u)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),d=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return as('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){as('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return as('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){as('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cu=t}};Cn.DEFAULT_UP=new at(0,1,0);var ve=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qg={type:"move"},fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},fr={h:0,s:0,l:0};function hu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ye.workingColorSpace){if(t=xf(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=hu(o,r,t+1/3),this.g=hu(o,r,t),this.b=hu(o,r,t-1/3)}return Ye.colorSpaceToWorking(this,s),this}setStyle(t,e=pe){function n(r){r!==void 0&&parseFloat(r)<1&&Re("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Re("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){let n=Dp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}copyLinearToSRGB(t){return this.r=so(t.r),this.g=so(t.g),this.b=so(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return Ye.workingToColorSpace(ei.copy(this),t),Math.round(Ne(ei.r*255,0,255))*65536+Math.round(Ne(ei.g*255,0,255))*256+Math.round(Ne(ei.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ye.workingColorSpace){Ye.workingToColorSpace(ei.copy(this),e);let n=ei.r,s=ei.g,r=ei.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case n:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-n)/u+2;break;case r:a=(n-s)/u+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=Ye.workingColorSpace){return Ye.workingToColorSpace(ei.copy(this),e),t.r=ei.r,t.g=ei.g,t.b=ei.b,t}getStyle(t=pe){Ye.workingToColorSpace(ei.copy(this),t);let e=ei.r,n=ei.g,s=ei.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(fr),Wi.s===0&&(Wi.h=fr.h),fr.s===0&&(fr.h=Wi.h);let n=ea(Wi.h,fr.h,e),s=ea(Wi.s,fr.s,e),r=ea(Wi.l,fr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new oe;oe.NAMES=Dp;var xr=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xi=new at,vs=new at,uu=new at,bs=new at,Hr=new at,Gr=new at,vd=new at,fu=new at,du=new at,pu=new at,mu=new Ke,gu=new Ke,xu=new Ke,Vs=class i{constructor(t=new at,e=new at,n=new at){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xi.subVectors(t,e),s.cross(Xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xi.subVectors(s,e),vs.subVectors(n,e),uu.subVectors(t,e);let o=Xi.dot(Xi),l=Xi.dot(vs),a=Xi.dot(uu),c=vs.dot(vs),h=vs.dot(uu),u=o*c-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*a-l*h)*f,d=(o*h-l*a)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,bs)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,bs.x),a.addScaledVector(o,bs.y),a.addScaledVector(l,bs.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return mu.setScalar(0),gu.setScalar(0),xu.setScalar(0),mu.fromBufferAttribute(t,e),gu.fromBufferAttribute(t,n),xu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(mu,r.x),o.addScaledVector(gu,r.y),o.addScaledVector(xu,r.z),o}static isFrontFacing(t,e,n,s){return Xi.subVectors(n,e),vs.subVectors(t,e),Xi.cross(vs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Xi.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;Hr.subVectors(s,n),Gr.subVectors(r,n),fu.subVectors(t,n);let a=Hr.dot(fu),c=Gr.dot(fu);if(a<=0&&c<=0)return e.copy(n);du.subVectors(t,s);let h=Hr.dot(du),u=Gr.dot(du);if(h>=0&&u<=h)return e.copy(s);let f=a*u-h*c;if(f<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(n).addScaledVector(Hr,o);pu.subVectors(t,r);let p=Hr.dot(pu),d=Gr.dot(pu);if(d>=0&&p<=d)return e.copy(r);let y=p*c-a*d;if(y<=0&&c>=0&&d<=0)return l=c/(c-d),e.copy(n).addScaledVector(Gr,l);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return vd.subVectors(r,s),l=(u-h)/(u-h+(p-d)),e.copy(s).addScaledVector(vd,l);let g=1/(m+y+f);return o=y*g,l=f*g,e.copy(n).addScaledVector(Hr,o).addScaledVector(Gr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fi=class{constructor(t=new at(1/0,1/0,1/0),e=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,qi):qi.fromBufferAttribute(r,o),qi.applyMatrix4(t.matrixWorld),this.expandByPoint(qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ul.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ul.copy(n.boundingBox)),ul.applyMatrix4(t.matrixWorld),this.union(ul)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,qi),qi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Wo),fl.subVectors(this.max,Wo),Vr.subVectors(t.a,Wo),Wr.subVectors(t.b,Wo),Xr.subVectors(t.c,Wo),!_u(t1,Vr,Wr,Xr,fl)))return!1;ks.subVectors(Wr,Vr),Hs.subVectors(Xr,Wr),dr.subVectors(Vr,Xr);let e=[0,-ks.z,ks.y,0,-Hs.z,Hs.y,0,-dr.z,dr.y,ks.z,0,-ks.x,Hs.z,0,-Hs.x,dr.z,0,-dr.x,-ks.y,ks.x,0,-Hs.y,Hs.x,0,-dr.y,dr.x,0];return _u(e,Vr,Wr,Xr,fl)?(dl.crossVectors(ks,Hs),e=[dl.x,dl.y,dl.z],_u(e,Vr,Wr,Xr,fl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ms=[new at,new at,new at,new at,new at,new at,new at,new at],qi=new at,ul=new Fi,Vr=new at,Wr=new at,Xr=new at,ks=new at,Hs=new at,dr=new at,Wo=new at,fl=new at,dl=new at,pr=new at,t1=[1,0,0,0,1,0,0,0,1];function _u(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){pr.fromArray(i,r);let l=s.x*Math.abs(pr.x)+s.y*Math.abs(pr.y)+s.z*Math.abs(pr.z),a=t.dot(pr),c=e.dot(pr),h=n.dot(pr);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var In=new at,pl=new zt,e1=0,xi=class extends Yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:e1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mf,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=t!==void 0?_h(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pl.fromBufferAttribute(this,e),pl.applyMatrix3(t),this.setXY(e,pl.x,pl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix3(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_f(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yf(t,this.array)}};var po=class extends xi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var mo=class extends xi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends xi{constructor(t,e,n){super(new Float32Array(t),e,n)}},n1=new Fi,Xo=new at,yu=new at,hs=class{constructor(t=new at,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):n1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xo.subVectors(t,this.center);let e=Xo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xo.copy(t.center).add(yu)),this.expandByPoint(Xo.copy(t.center).sub(yu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},i1=0,Ui=new Be,vu=new Cn,qr=new at,Ti=new Fi,qo=new Fi,ss=new at,ml=new at,gl=new at,ke=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tg(t)?mo:po)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,e,n){return Ui.makeTranslation(t,e,n),this.applyMatrix4(Ui),this}scale(t,e,n){return Ui.makeScale(t,e,n),this.applyMatrix4(Ui),this}lookAt(t){return vu.lookAt(t),vu.updateMatrix(),this.applyMatrix4(vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ti.setFromBufferAttribute(r),this.morphTargetsRelative?(ml.addVectors(this.boundingBox.min,Ti.min),gl.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(ml),this.boundingBox.expandByPoint(gl)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(t){let n=this.boundingSphere.center;if(Ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];qo.setFromBufferAttribute(l),this.morphTargetsRelative?(ml.addVectors(Ti.min,qo.min),gl.addVectors(Ti.max,qo.max),Ti.expandByPoint(ml),Ti.expandByPoint(gl)):(Ti.expandByPoint(qo.min),Ti.expandByPoint(qo.max))}Ti.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ss.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ss));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)ss.fromBufferAttribute(l,c),a&&(qr.fromBufferAttribute(t,c),ss.add(qr)),s=Math.max(s,n.distanceToSquared(ss))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new xi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let j=0;j<n.count;j++)l[j]=new at,a[j]=new at;let h=new at,u=new at,f=new at,p=new zt,d=new zt,y=new zt,m=new at,g=new at;function _(j,b,P){c[j]=c[b]=c[P]=1,h.fromBufferAttribute(n,j),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,P),p.fromBufferAttribute(r,j),d.fromBufferAttribute(r,b),y.fromBufferAttribute(r,P),u.sub(h),f.sub(h),d.sub(p),y.sub(p);let k=1/(d.x*y.y-y.x*d.y);isFinite(k)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(f,-d.y).multiplyScalar(k),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-y.x).multiplyScalar(k),l[j].add(m),l[b].add(m),l[P].add(m),a[j].add(g),a[b].add(g),a[P].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let j=0,b=T.length;j<b;++j){let P=T[j],k=P.start,O=P.count;for(let B=k,A=Math.min(t.count,k+O);B<A;B+=3)_(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let v=new at,I=new at,S=new at,x=new at;function M(j){S.fromBufferAttribute(s,j),x.copy(S);let b=l[j];v.copy(b),v.sub(S.multiplyScalar(S.dot(b))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),I.crossVectors(x,b);let k=I.dot(a[j])<0?-1:1;o.setXYZW(j,v.x,v.y,v.z,k)}for(let j=0,b=n.count;j<b;++j)c[j]&&M(j);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new at,r=new at,o=new at,l=new at,a=new at,c=new at,h=new at,u=new at;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,d),a.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),l.add(h),a.add(h),c.add(h),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ss.fromBufferAttribute(t,e),ss.normalize(),t.setXYZ(e,ss.x,ss.y,ss.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(a.length*h),p=0,d=0;for(let y=0,m=a.length;y<m;y++){l.isInterleavedBufferAttribute?p=a[y]*l.data.stride+l.offset:p=a[y]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new xi(f,h,u)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);a.push(p)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ca=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mf,this.updateRanges=[],this.version=0,this.uuid=Ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ls()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ci=new at,go=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?_h(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ci.fromBufferAttribute(this,e),ci.applyMatrix4(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ci.fromBufferAttribute(this,e),ci.applyNormalMatrix(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ci.fromBufferAttribute(this,e),ci.transformDirection(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new xi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_f(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yf(t,this.data.array)}},bu=new at,s1=new at,r1=new Fe,$n=class{constructor(t=new at(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bu.subVectors(n,e).cross(s1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||r1.getNormalMatrix(t),s=this.coplanarPoint(bu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},o1=0,Zi=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=Ao,this.side=Js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yu,this.blendDst=$u,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ql,this.stencilZFail=ql,this.stencilZPass=ql,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Re(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new $n().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xo=class extends Zi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yr,Yo=new at,$r=new at,Zr=new at,jr=new zt,$o=new zt,Np=new Be,xl=new at,Zo=new at,_l=new at,Md=new zt,Mu=new zt,Sd=new zt,ha=class extends Cn{constructor(t=new xo){if(super(),this.isSprite=!0,this.type="Sprite",Yr===void 0){Yr=new ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ca(e,5);Yr.setIndex([0,1,2,0,2,3]),Yr.setAttribute("position",new go(n,3,0,!1)),Yr.setAttribute("uv",new go(n,2,3,!1))}this.geometry=Yr,this.material=t,this.center=new zt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ae('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$r.setFromMatrixScale(this.matrixWorld),Np.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$r.multiplyScalar(-Zr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;yl(xl.set(-.5,-.5,0),Zr,o,$r,s,r),yl(Zo.set(.5,-.5,0),Zr,o,$r,s,r),yl(_l.set(.5,.5,0),Zr,o,$r,s,r),Md.set(0,0),Mu.set(1,0),Sd.set(1,1);let l=t.ray.intersectTriangle(xl,Zo,_l,!1,Yo);if(l===null&&(yl(Zo.set(-.5,.5,0),Zr,o,$r,s,r),Mu.set(0,1),l=t.ray.intersectTriangle(xl,_l,Zo,!1,Yo),l===null))return;let a=t.ray.origin.distanceTo(Yo);a<t.near||a>t.far||e.push({distance:a,point:Yo.clone(),uv:Vs.getInterpolation(Yo,xl,Zo,_l,Md,Mu,Sd,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function yl(i,t,e,n,s,r){jr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?($o.x=r*jr.x-s*jr.y,$o.y=s*jr.x+r*jr.y):$o.copy(jr),i.copy(t),i.x+=$o.x,i.y+=$o.y,i.applyMatrix4(Np)}var Ss=new at,Su=new at,vl=new at,bl=new at,Es=class{constructor(t=new at,e=new at(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ss.copy(this.origin).addScaledVector(this.direction,e),Ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Su.copy(t).add(e).multiplyScalar(.5),vl.copy(e).sub(t).normalize(),bl.copy(this.origin).sub(Su);let r=t.distanceTo(e)*.5,o=-this.direction.dot(vl),l=bl.dot(this.direction),a=-bl.dot(vl),c=bl.lengthSq(),h=Math.abs(1-o*o),u,f,p,d;if(h>0)if(u=o*a-l,f=o*l-a,d=r*h,u>=0)if(f>=-d)if(f<=d){let y=1/h;u*=y,f*=y,p=u*(u+o*f+2*l)+f*(o*u+f+2*a)+c}else f=r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;else f=-r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;else f<=-d?(u=Math.max(0,-(-o*r+l)),f=u>0?-r:Math.min(Math.max(-r,-a),r),p=-u*u+f*(f+2*a)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-a),r),p=f*(f+2*a)+c):(u=Math.max(0,-(o*r+l)),f=u>0?r:Math.min(Math.max(-r,-a),r),p=-u*u+f*(f+2*a)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Su).addScaledVector(vl,f),p}intersectSphere(t,e){if(t.radius<0)return null;Ss.subVectors(t.center,this.origin);let n=Ss.dot(this.direction),s=Ss.dot(Ss)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-f.z)*u,a=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,a=(t.min.z-f.z)*u),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ss)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,u=t.x-o.x,f=t.y-o.y,p=t.z-o.z,d=e.x-o.x,y=e.y-o.y,m=e.z-o.z,g=n.x-o.x,_=n.y-o.y,T=n.z-o.z,v=Math.abs(a),I=Math.abs(c),S=Math.abs(h),x,M,j,b,P,k,O,B,A,C,L,D;if(v>=I&&v>=S?(j=a,k=u,A=d,D=g,a>=0?(x=c,M=h,b=f,P=p,O=y,B=m,C=_,L=T):(x=h,M=c,b=p,P=f,O=m,B=y,C=T,L=_)):I>=S?(j=c,k=f,A=y,D=_,c>=0?(x=h,M=a,b=p,P=u,O=m,B=d,C=T,L=g):(x=a,M=h,b=u,P=p,O=d,B=m,C=g,L=T)):(j=h,k=p,A=m,D=T,h>=0?(x=a,M=c,b=u,P=f,O=d,B=y,C=g,L=_):(x=c,M=a,b=f,P=u,O=y,B=d,C=_,L=g)),j===0)return null;let E=x/j,z=M/j,$=1/j,w=b-E*k,R=P-z*k,U=O-E*A,H=B-z*A,F=C-E*D,W=L-z*D,K=F*H-W*U,ht=w*W-R*F,gt=U*R-H*w;if(s){if(K<0||ht<0||gt<0)return null}else if((K<0||ht<0||gt<0)&&(K>0||ht>0||gt>0))return null;let pt=K+ht+gt;if(pt===0)return null;let Mt=$*(K*k+ht*A+gt*D);return(pt>0?Mt<0:Mt>0)?null:this.at(Mt/pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wd=new Be,mr=new Es,Ml=new hs,Ed=new at,Sl=new at,wl=new at,El=new at,Td=new at,Ad=new at,Rd=new at,Tl=new zt,Al=new zt,Rl=new zt,wu=new Ke,Cl=new Ke,Cd=new at,Pl=new at,We=class extends Cn{constructor(t=new ke,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){Cl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=a[c];u!==0&&(wu.fromBufferAttribute(o[c],e),l?Cl.addScaledVector(wu,u):Cl.addScaledVector(wu.sub(n),u))}n.add(Cl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(r),mr.copy(t.ray).recast(t.near),!(Ml.containsPoint(mr.origin)===!1&&(mr.intersectSphere(Ml,Ed)===null||mr.origin.distanceToSquared(Ed)>(t.far-t.near)**2))&&(wd.copy(r).invert(),mr.copy(t.ray).applyMatrix4(wd),!(n.boundingBox!==null&&mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let d=0,y=f.length;d<y;d++){let m=f[d],g=o[m.materialIndex],_=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,I=T;v<I;v+=3){let S=l.getX(v),x=l.getX(v+1),M=l.getX(v+2);s=Il(this,g,t,n,c,h,u,S,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=d,g=y;m<g;m+=3){let _=l.getX(m),T=l.getX(m+1),v=l.getX(m+2);s=Il(this,o,t,n,c,h,u,_,T,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let d=0,y=f.length;d<y;d++){let m=f[d],g=o[m.materialIndex],_=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,I=T;v<I;v+=3){let S=v,x=v+1,M=v+2;s=Il(this,g,t,n,c,h,u,S,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=d,g=y;m<g;m+=3){let _=m,T=m+1,v=m+2;s=Il(this,o,t,n,c,h,u,_,T,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function a1(i,t,e,n,s,r,o,l){let a;if(t.side===Zn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===Js,l),a===null)return null;Pl.copy(l),Pl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pl);return c<e.near||c>e.far?null:{distance:c,point:Pl.clone(),object:i}}function Il(i,t,e,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,Sl),i.getVertexAttribute("position",a,wl),i.getVertexAttribute("position",c,El);let h=a1(i,t,e,n,Sl,wl,El,Cd);if(h){let u=new at;Vs.getBarycoord(Cd,Sl,wl,El,u),s&&(i.getVertexAttribute("uv",l,Tl),i.getVertexAttribute("uv",a,Al),i.getVertexAttribute("uv",c,Rl),h.uv=new zt().addScaledVector(Tl,u.x).addScaledVector(Al,u.y).addScaledVector(Rl,u.z)),r&&(i.getVertexAttribute("uv1",l,Tl),i.getVertexAttribute("uv1",a,Al),i.getVertexAttribute("uv1",c,Rl),h.uv1=new zt().addScaledVector(Tl,u.x).addScaledVector(Al,u.y).addScaledVector(Rl,u.z)),o&&(i.getVertexAttribute("normal",l,Td),i.getVertexAttribute("normal",a,Ad),i.getVertexAttribute("normal",c,Rd),h.normal=new at().addScaledVector(Td,u.x).addScaledVector(Ad,u.y).addScaledVector(Rd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new at,materialIndex:0};Vs.getNormal(Sl,wl,El,f.normal),h.face=f,h.barycoord=u}return h}var ui=class extends ii{constructor(t=null,e=1,n=1,s,r,o,l,a,c=Mn,h=Mn,u,f){super(null,o,l,a,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _o=class extends xi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Kr=new Be,Pd=new Be,Ll=[],Id=new Fi,l1=new Be,jo=new We,Ko=new hs,si=class extends We{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _o(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,l1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kr),Id.copy(t.boundingBox).applyMatrix4(Kr),this.boundingBox.union(Id)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kr),Ko.copy(t.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(Ko)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(n),t.ray.intersectsSphere(Ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Kr),Pd.multiplyMatrices(n,Kr),jo.matrixWorld=Pd,jo.raycast(t,Ll);for(let o=0,l=Ll.length;o<l;o++){let a=Ll[o];a.instanceId=r,a.object=this,e.push(a)}Ll.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _o(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ui(new Float32Array(s*this.count),s,this.count,Fc,fi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gr=new hs,c1=new zt(.5,.5),Dl=new at,Ws=class{constructor(t=new $n,e=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Oi,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],y=r[9],m=r[10],g=r[11],_=r[12],T=r[13],v=r[14],I=r[15];if(s[0].setComponents(c-o,p-h,g-d,I-_).normalize(),s[1].setComponents(c+o,p+h,g+d,I+_).normalize(),s[2].setComponents(c+l,p+u,g+y,I+T).normalize(),s[3].setComponents(c-l,p-u,g-y,I-T).normalize(),n)s[4].setComponents(a,f,m,v).normalize(),s[5].setComponents(c-a,p-f,g-m,I-v).normalize();else if(s[4].setComponents(c-a,p-f,g-m,I-v).normalize(),e===Oi)s[5].setComponents(c+a,p+f,g+m,I+v).normalize();else if(e===oo)s[5].setComponents(a,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(t){gr.center.set(0,0,0);let e=c1.distanceTo(t.center);return gr.radius=.7071067811865476+e,gr.applyMatrix4(t.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Dl.x=s.normal.x>0?t.max.x:t.min.x,Dl.y=s.normal.y>0?t.max.y:t.min.y,Dl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ld=new Be,oc=class i{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ws),n[s].setFromProjectionMatrix(Ld,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ws),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var yo=class extends Zi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ac=new at,lc=new at,Dd=new Be,Jo=new Es,Nl=new hs,Eu=new at,Nd=new at,cc=class extends Cn{constructor(t=new ke,e=new yo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ac.fromBufferAttribute(e,s-1),lc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ac.distanceTo(lc);t.setAttribute("lineDistance",new fe(n,1))}else Re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nl.copy(n.boundingSphere),Nl.applyMatrix4(s),Nl.radius+=r,t.ray.intersectsSphere(Nl)===!1)return;Dd.copy(s).invert(),Jo.copy(t.ray).applyMatrix4(Dd);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let y=p,m=d-1;y<m;y+=c){let g=h.getX(y),_=h.getX(y+1),T=Ul(this,t,Jo,a,g,_,y);T&&e.push(T)}if(this.isLineLoop){let y=h.getX(d-1),m=h.getX(p),g=Ul(this,t,Jo,a,y,m,d-1);g&&e.push(g)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let y=p,m=d-1;y<m;y+=c){let g=Ul(this,t,Jo,a,y,y+1,y);g&&e.push(g)}if(this.isLineLoop){let y=Ul(this,t,Jo,a,d-1,p,d-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Ul(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if(ac.fromBufferAttribute(l,s),lc.fromBufferAttribute(l,r),e.distanceSqToSegment(ac,lc,Eu,Nd)>n)return;Eu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Eu);if(!(c<t.near||c>t.far))return{distance:c,point:Nd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ud=new at,Od=new at,ua=class extends cc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ud.fromBufferAttribute(e,s),Od.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ud.distanceTo(Od);t.setAttribute("lineDistance",new fe(n,1))}else Re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xs=class extends Zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fd=new Be,Uu=new Es,Ol=new hs,Fl=new at,_r=class extends Cn{constructor(t=new ke,e=new Xs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(s),Ol.radius+=r,t.ray.intersectsSphere(Ol)===!1)return;Fd.copy(s).invert(),Uu.copy(t.ray).applyMatrix4(Fd);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=f,y=p;d<y;d++){let m=c.getX(d);Fl.fromBufferAttribute(u,m),Bd(Fl,m,a,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let d=f,y=p;d<y;d++)Fl.fromBufferAttribute(u,d),Bd(Fl,d,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Bd(i,t,e,n,s,r,o){let l=Uu.distanceSqToPoint(i);if(l<e){let a=new at;Uu.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fa=class extends ii{constructor(t=[],e=Ps,n,s,r,o,l,a,c,h){super(t,e,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fn=class extends ii{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ts=class extends ii{constructor(t,e,n=ji,s,r,o,l=Mn,a=Mn,c,h=cs,u=1){if(h!==cs&&h!==ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ho(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},da=class extends Ts{constructor(t,e=ji,n=Ps,s,r,o=Mn,l=Mn,a,c=cs){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,a,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pa=class extends ii{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ce=class i extends ke{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function d(y,m,g,_,T,v,I,S,x,M,j){let b=v/x,P=I/M,k=v/2,O=I/2,B=S/2,A=x+1,C=M+1,L=0,D=0,E=new at;for(let z=0;z<C;z++){let $=z*P-O;for(let w=0;w<A;w++){let R=w*b-k;E[y]=R*_,E[m]=$*T,E[g]=B,c.push(E.x,E.y,E.z),E[y]=0,E[m]=0,E[g]=S>0?1:-1,h.push(E.x,E.y,E.z),u.push(w/x),u.push(1-z/M),L+=1}}for(let z=0;z<M;z++)for(let $=0;$<x;$++){let w=f+$+A*z,R=f+$+A*(z+1),U=f+($+1)+A*(z+1),H=f+($+1)+A*z;a.push(w,R,H),a.push(R,U,H),D+=6}l.addGroup(p,D,j),p+=D,f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yr=class i extends ke{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],a=[],c=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,d=n*2+r,y=s+1,m=new at,g=new at;for(let _=0;_<=d;_++){let T=0,v=0,I=0,S=0;if(_<=n){let j=_/n,b=j*Math.PI/2;v=-h-t*Math.cos(b),I=t*Math.sin(b),S=-t*Math.cos(b),T=j*u}else if(_<=n+r){let j=(_-n)/r;v=-h+j*e,I=t,S=0,T=u+j*f}else{let j=(_-n-r)/n,b=j*Math.PI/2;v=h+t*Math.sin(b),I=t*Math.cos(b),S=t*Math.sin(b),T=u+f+j*u}let x=Math.max(0,Math.min(1,T/p)),M=0;_===0?M=-.5/s:_===d&&(M=.5/s);for(let j=0;j<=s;j++){let b=j/s,P=b*Math.PI*2,k=Math.sin(P),O=Math.cos(P);g.x=-I*O,g.y=v,g.z=I*k,l.push(g.x,g.y,g.z),m.set(-I*O,S,I*k),m.normalize(),a.push(m.x,m.y,m.z),c.push(b+M,x)}if(_>0){let j=(_-1)*y;for(let b=0;b<s;b++){let P=j+b,k=j+b+1,O=_*y+b,B=_*y+b+1;o.push(P,k,O),o.push(k,B,O)}}}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ri=class i extends ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],a=[],c=new at,h=new zt;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,a.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ye=class i extends ke{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,y=[],m=n/2,g=0;_(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(p,2));function _(){let v=new at,I=new at,S=0,x=(e-t)/n;for(let M=0;M<=r;M++){let j=[],b=M/r,P=b*(e-t)+t;for(let k=0;k<=s;k++){let O=k/s,B=O*a+l,A=Math.sin(B),C=Math.cos(B);I.x=P*A,I.y=-b*n+m,I.z=P*C,u.push(I.x,I.y,I.z),v.set(A,x,C).normalize(),f.push(v.x,v.y,v.z),p.push(O,1-b),j.push(d++)}y.push(j)}for(let M=0;M<s;M++)for(let j=0;j<r;j++){let b=y[j][M],P=y[j+1][M],k=y[j+1][M+1],O=y[j][M+1];(t>0||j!==0)&&(h.push(b,P,O),S+=3),(e>0||j!==r-1)&&(h.push(P,k,O),S+=3)}c.addGroup(g,S,0),g+=S}function T(v){let I=d,S=new zt,x=new at,M=0,j=v===!0?t:e,b=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),d++;let P=d;for(let k=0;k<=s;k++){let B=k/s*a+l,A=Math.cos(B),C=Math.sin(B);x.x=j*C,x.y=m*b,x.z=j*A,u.push(x.x,x.y,x.z),f.push(0,b,0),S.x=A*.5+.5,S.y=C*.5*b+.5,p.push(S.x,S.y),d++}for(let k=0;k<s;k++){let O=I+k,B=P+k;v===!0?h.push(B,B+1,O):h.push(B+1,B,O),M+=3}c.addGroup(g,M,v===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},As=class i extends ye{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ma=class i extends ke{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(_){let T=new at,v=new at,I=new at;for(let S=0;S<e.length;S+=3)p(e[S+0],T),p(e[S+1],v),p(e[S+2],I),a(T,v,I,_)}function a(_,T,v,I){let S=I+1,x=[];for(let M=0;M<=S;M++){x[M]=[];let j=_.clone().lerp(v,M/S),b=T.clone().lerp(v,M/S),P=S-M;for(let k=0;k<=P;k++)k===0&&M===S?x[M][k]=j:x[M][k]=j.clone().lerp(b,k/P)}for(let M=0;M<S;M++)for(let j=0;j<2*(S-M)-1;j++){let b=Math.floor(j/2);j%2===0?(f(x[M][b+1]),f(x[M+1][b]),f(x[M][b])):(f(x[M][b+1]),f(x[M+1][b+1]),f(x[M+1][b]))}}function c(_){let T=new at;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(_),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function h(){let _=new at;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let v=m(_)/2/Math.PI+.5,I=g(_)/Math.PI+.5;o.push(v,1-I)}d(),u()}function u(){for(let _=0;_<o.length;_+=6){let T=o[_+0],v=o[_+2],I=o[_+4],S=Math.max(T,v,I),x=Math.min(T,v,I);S>.9&&x<.1&&(T<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),I<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,T){let v=_*3;T.x=t[v+0],T.y=t[v+1],T.z=t[v+2]}function d(){let _=new at,T=new at,v=new at,I=new at,S=new zt,x=new zt,M=new zt;for(let j=0,b=0;j<r.length;j+=9,b+=6){_.set(r[j+0],r[j+1],r[j+2]),T.set(r[j+3],r[j+4],r[j+5]),v.set(r[j+6],r[j+7],r[j+8]),S.set(o[b+0],o[b+1]),x.set(o[b+2],o[b+3]),M.set(o[b+4],o[b+5]),I.copy(_).add(T).add(v).divideScalar(3);let P=m(I);y(S,b+0,_,P),y(x,b+2,T,P),y(M,b+4,v,P)}}function y(_,T,v,I){I<0&&_.x===1&&(o[T]=_.x-1),v.x===0&&v.z===0&&(o[T]=I/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=e||(o.isVector2?new zt:new at);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new at,s=[],r=[],o=[],l=new at,a=new Be;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new at)}r[0]=new at,o[0]=new at;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let d=Math.acos(Ne(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(a.makeRotationAxis(l,d))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ne(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(a.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},vo=class extends Ci{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new zt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=a-this.aX,p=c-this.aY;a=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hc=class extends vo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vf(){let i=0,t=0,e=0,n=0;function s(r,o,l,a){i=r,t=l,e=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,h,u){let f=(o-r)/c-(l-r)/(c+h)+(l-o)/h,p=(l-o)/h-(a-o)/(h+u)+(a-l)/u;f*=h,p*=h,s(o,l,f,p)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var zd=new at,kd=new at,Tu=new vf,Au=new vf,Ru=new vf,Ln=class extends Ci{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new at){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(kd.subVectors(s[0],s[1]).add(s[0]),c=kd);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(zd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);y<1e-4&&(y=1),d<1e-4&&(d=y),m<1e-4&&(m=y),Tu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,d,y,m),Au.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,d,y,m),Ru.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,d,y,m)}else this.curveType==="catmullrom"&&(Tu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Au.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ru.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Tu.calc(a),Au.calc(a),Ru.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Hd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,a=i*l;return(2*e-2*n+r+o)*a+(-3*e+3*n-2*r-o)*l+r*i+e}function h1(i,t){let e=1-i;return e*e*t}function u1(i,t){return 2*(1-i)*i*t}function f1(i,t){return i*i*t}function na(i,t,e,n){return h1(i,t)+u1(i,e)+f1(i,n)}function d1(i,t){let e=1-i;return e*e*e*t}function p1(i,t){let e=1-i;return 3*e*e*i*t}function m1(i,t){return 3*(1-i)*i*i*t}function g1(i,t){return i*i*i*t}function ia(i,t,e,n,s){return d1(i,t)+p1(i,e)+m1(i,n)+g1(i,s)}var ga=class extends Ci{constructor(t=new zt,e=new zt,n=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(ia(t,s.x,r.x,o.x,l.x),ia(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uc=class extends Ci{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(ia(t,s.x,r.x,o.x,l.x),ia(t,s.y,r.y,o.y,l.y),ia(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xa=class extends Ci{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rs=class extends Ci{constructor(t=new at,e=new at){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Ci{constructor(t=new zt,e=new zt,n=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Ci{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y),na(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cs=class extends Ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Hd(l,a.x,c.x,h.x,u.x),Hd(l,a.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},fc=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:Ln,CubicBezierCurve:ga,CubicBezierCurve3:uc,EllipseCurve:vo,LineCurve:xa,LineCurve3:Rs,QuadraticBezierCurve:_a,QuadraticBezierCurve3:ya,SplineCurve:Cs}),dc=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(l);for(let c=0;c<a.length;c++){let h=a[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new fc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_n=class extends dc{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xa(this.currentPoint.clone(),new zt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new _a(this.currentPoint.clone(),new zt(t,e),new zt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let l=new ga(this.currentPoint.clone(),new zt(t,e),new zt(n,s),new zt(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Cs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+l,e+a,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,l,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,l,a),this}absellipse(t,e,n,s,r,o,l,a){let c=new vo(t,e,n,s,r,o,l,a);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},be=class extends _n{constructor(t){super(t),this.uuid=Ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new _n().fromJSON(s))}return this}};function x1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Up(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=M1(i,t,r,e)),i.length>80*e){l=i[0],a=i[1];let h=l,u=a;for(let f=e;f<s;f+=e){let p=i[f],d=i[f+1];p<l&&(l=p),d<a&&(a=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-l,u-a),c=c!==0?32767/c:0}return va(r,o,e,l,a,c,0),o}function Up(i,t,e,n,s){let r;if(s===D1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Gd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Gd(o/n|0,i[o],i[o+1],r);return r&&bo(r,r.next)&&(Ma(r),r=r.next),r}function vr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(bo(e,e.next)||bn(e.prev,e,e.next)===0)){if(Ma(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function va(i,t,e,n,s,r,o){if(!i)return;!o&&r&&A1(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?y1(i,n,s,r):_1(i)){t.push(a.i,i.i,c.i),Ma(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=v1(vr(i),t),va(i,t,e,n,s,r,2)):o===2&&b1(i,t,e,n,s,r):va(vr(i),t,e,n,s,r,1);break}}}function _1(i){let t=i.prev,e=i,n=i.next;if(bn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,l=t.y,a=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(l,a,c),f=Math.max(s,r,o),p=Math.max(l,a,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&Qo(s,l,r,a,o,c,d.x,d.y)&&bn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function y1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(bn(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(l,a,c),d=Math.min(h,u,f),y=Math.max(l,a,c),m=Math.max(h,u,f),g=Ou(p,d,t,e,n),_=Ou(y,m,t,e,n),T=i.prevZ,v=i.nextZ;for(;T&&T.z>=g&&v&&v.z<=_;){if(T.x>=p&&T.x<=y&&T.y>=d&&T.y<=m&&T!==s&&T!==o&&Qo(l,h,a,u,c,f,T.x,T.y)&&bn(T.prev,T,T.next)>=0||(T=T.prevZ,v.x>=p&&v.x<=y&&v.y>=d&&v.y<=m&&v!==s&&v!==o&&Qo(l,h,a,u,c,f,v.x,v.y)&&bn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;T&&T.z>=g;){if(T.x>=p&&T.x<=y&&T.y>=d&&T.y<=m&&T!==s&&T!==o&&Qo(l,h,a,u,c,f,T.x,T.y)&&bn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=y&&v.y>=d&&v.y<=m&&v!==s&&v!==o&&Qo(l,h,a,u,c,f,v.x,v.y)&&bn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function v1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!bo(n,s)&&Fp(n,e,e.next,s)&&ba(n,s)&&ba(s,n)&&(t.push(n.i,e.i,s.i),Ma(e),Ma(e.next),e=i=s),e=e.next}while(e!==i);return vr(e)}function b1(i,t,e,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&P1(o,l)){let a=Bp(o,l);o=vr(o,o.next),a=vr(a,a.next),va(o,t,e,n,s,r,0),va(a,t,e,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function M1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let l=t[r]*n,a=r<o-1?t[r+1]*n:i.length,c=Up(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(C1(c))}s.sort(S1);for(let r=0;r<s.length;r++)e=w1(s[r],e);return e}function S1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function w1(i,t){let e=E1(i,t);if(!e)return t;let n=Bp(e,i);return vr(n,n.next),vr(e,e.next)}function E1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(bo(i,e))return e;do{if(bo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,a=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=a&&n!==e.x&&Op(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ba(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&T1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==l);return o}function T1(i,t){return bn(i.prev,i,t.prev)<0&&bn(t.next,i,i.next)<0}function A1(i,t,e,n){let s=i;do s.z===0&&(s.z=Ou(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,R1(s)}function R1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,l=0;for(let c=0;c<e&&(l++,o=o.nextZ,!!o);c++);let a=e;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ou(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function C1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Op(i,t,e,n,s,r,o,l){return(s-o)*(t-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(n-l)}function Qo(i,t,e,n,s,r,o,l){return!(i===o&&t===l)&&Op(i,t,e,n,s,r,o,l)}function P1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!I1(i,t)&&(ba(i,t)&&ba(t,i)&&L1(i,t)&&(bn(i.prev,i,t.prev)||bn(i,t.prev,t))||bo(i,t)&&bn(i.prev,i,i.next)>0&&bn(t.prev,t,t.next)>0)}function bn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function bo(i,t){return i.x===t.x&&i.y===t.y}function Fp(i,t,e,n){let s=zl(bn(i,t,e)),r=zl(bn(i,t,n)),o=zl(bn(e,n,i)),l=zl(bn(e,n,t));return!!(s!==r&&o!==l||s===0&&Bl(i,e,t)||r===0&&Bl(i,n,t)||o===0&&Bl(e,i,n)||l===0&&Bl(e,t,n))}function Bl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function zl(i){return i>0?1:i<0?-1:0}function I1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Fp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ba(i,t){return bn(i.prev,i,i.next)<0?bn(i,t,i.next)>=0&&bn(i,i.prev,t)>=0:bn(i,t,i.prev)<0||bn(i,i.next,t)<0}function L1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bp(i,t){let e=Fu(i.i,i.x,i.y),n=Fu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gd(i,t,e,n){let s=Fu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function D1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Bu=class{static triangulate(t,e,n=2){return x1(t,e,n)}},ls=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Vd(t),Wd(n,t);let o=t.length;e.forEach(Vd);for(let a=0;a<e.length;a++)s.push(o),o+=e[a].length,Wd(n,e[a]);let l=Bu.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function Vd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Wd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ue=class i extends ke{constructor(t=new be([new zt(.5,.5),new zt(-.5,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,a=t.length;l<a;l++){let c=t[l];o(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(l){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:N1,T,v=!1,I,S,x,M;if(g){T=g.getSpacedPoints(h),v=!0,f=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;I=g.computeFrenetFrames(h,Q),S=new at,x=new at,M=new at}f||(m=0,p=0,d=0,y=0);let j=l.extractPoints(c),b=j.shape,P=j.holes;!ls.isClockWise(b)&&(b=b.reverse());for(let Q=0,Z=P.length;Q<Z;Q++){let N=P[Q];ls.isClockWise(N)&&(P[Q]=N.reverse())}function O(Q){let N=10000000000000001e-36,G=Q[0];for(let st=1;st<=Q.length;st++){let q=st%Q.length,et=Q[q],lt=et.x-G.x,xt=et.y-G.y,mt=lt*lt+xt*xt,tt=Math.max(Math.abs(et.x),Math.abs(et.y),Math.abs(G.x),Math.abs(G.y)),Ht=N*tt*tt;if(mt<=Ht){Q.splice(q,1),st--;continue}G=et}}O(b),P.forEach(O);let B=P.length,A=b;for(let Q=0;Q<B;Q++){let Z=P[Q];b=b.concat(Z)}function C(Q,Z,N){return Z||Ae("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(Z,N)}let L=b.length;function D(Q,Z,N){let G,st,q,et=Q.x-Z.x,lt=Q.y-Z.y,xt=N.x-Q.x,mt=N.y-Q.y,tt=et*et+lt*lt,Ht=et*mt-lt*xt;if(Math.abs(Ht)>Number.EPSILON){let Pt=Math.sqrt(tt),Lt=Math.sqrt(xt*xt+mt*mt),Ft=Z.x-lt/Pt,Yt=Z.y+et/Pt,Wt=N.x-mt/Lt,Jt=N.y+xt/Lt,it=((Wt-Ft)*mt-(Jt-Yt)*xt)/(et*mt-lt*xt);G=Ft+et*it-Q.x,st=Yt+lt*it-Q.y;let V=G*G+st*st;if(V<=2)return new zt(G,st);q=Math.sqrt(V/2)}else{let Pt=!1;et>Number.EPSILON?xt>Number.EPSILON&&(Pt=!0):et<-Number.EPSILON?xt<-Number.EPSILON&&(Pt=!0):Math.sign(lt)===Math.sign(mt)&&(Pt=!0),Pt?(G=-lt,st=et,q=Math.sqrt(tt)):(G=et,st=lt,q=Math.sqrt(tt/2))}return new zt(G/q,st/q)}let E=[];for(let Q=0,Z=A.length,N=Z-1,G=Q+1;Q<Z;Q++,N++,G++)N===Z&&(N=0),G===Z&&(G=0),E[Q]=D(A[Q],A[N],A[G]);let z=[],$,w=E.concat();for(let Q=0,Z=B;Q<Z;Q++){let N=P[Q];$=[];for(let G=0,st=N.length,q=st-1,et=G+1;G<st;G++,q++,et++)q===st&&(q=0),et===st&&(et=0),$[G]=D(N[G],N[q],N[et]);z.push($),w=w.concat($)}let R;if(m===0)R=ls.triangulateShape(A,P);else{let Q=[],Z=[];for(let N=0;N<m;N++){let G=N/m,st=p*Math.cos(G*Math.PI/2),q=d*Math.sin(G*Math.PI/2)+y;for(let et=0,lt=A.length;et<lt;et++){let xt=C(A[et],E[et],q);ht(xt.x,xt.y,-st),G===0&&Q.push(xt)}for(let et=0,lt=B;et<lt;et++){let xt=P[et];$=z[et];let mt=[];for(let tt=0,Ht=xt.length;tt<Ht;tt++){let Pt=C(xt[tt],$[tt],q);ht(Pt.x,Pt.y,-st),G===0&&mt.push(Pt)}G===0&&Z.push(mt)}}R=ls.triangulateShape(Q,Z)}let U=R.length,H=d+y;for(let Q=0;Q<L;Q++){let Z=f?C(b[Q],w[Q],H):b[Q];v?(x.copy(I.normals[0]).multiplyScalar(Z.x),S.copy(I.binormals[0]).multiplyScalar(Z.y),M.copy(T[0]).add(x).add(S),ht(M.x,M.y,M.z)):ht(Z.x,Z.y,0)}for(let Q=1;Q<=h;Q++)for(let Z=0;Z<L;Z++){let N=f?C(b[Z],w[Z],H):b[Z];v?(x.copy(I.normals[Q]).multiplyScalar(N.x),S.copy(I.binormals[Q]).multiplyScalar(N.y),M.copy(T[Q]).add(x).add(S),ht(M.x,M.y,M.z)):ht(N.x,N.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){let Z=Q/m,N=p*Math.cos(Z*Math.PI/2),G=d*Math.sin(Z*Math.PI/2)+y;for(let st=0,q=A.length;st<q;st++){let et=C(A[st],E[st],G);ht(et.x,et.y,u+N)}for(let st=0,q=P.length;st<q;st++){let et=P[st];$=z[st];for(let lt=0,xt=et.length;lt<xt;lt++){let mt=C(et[lt],$[lt],G);v?ht(mt.x,mt.y+T[h-1].y,T[h-1].x+N):ht(mt.x,mt.y,u+N)}}}F(),W();function F(){let Q=s.length/3;if(f){let Z=0,N=L*Z;for(let G=0;G<U;G++){let st=R[G];gt(st[2]+N,st[1]+N,st[0]+N)}Z=h+m*2,N=L*Z;for(let G=0;G<U;G++){let st=R[G];gt(st[0]+N,st[1]+N,st[2]+N)}}else{for(let Z=0;Z<U;Z++){let N=R[Z];gt(N[2],N[1],N[0])}for(let Z=0;Z<U;Z++){let N=R[Z];gt(N[0]+L*h,N[1]+L*h,N[2]+L*h)}}n.addGroup(Q,s.length/3-Q,0)}function W(){let Q=s.length/3,Z=0;K(A,Z),Z+=A.length;for(let N=0,G=P.length;N<G;N++){let st=P[N];K(st,Z),Z+=st.length}n.addGroup(Q,s.length/3-Q,1)}function K(Q,Z){let N=Q.length;for(;--N>=0;){let G=N,st=N-1;st<0&&(st=Q.length-1);for(let q=0,et=h+m*2;q<et;q++){let lt=L*q,xt=L*(q+1),mt=Z+G+lt,tt=Z+st+lt,Ht=Z+st+xt,Pt=Z+G+xt;pt(mt,tt,Ht,Pt)}}}function ht(Q,Z,N){a.push(Q),a.push(Z),a.push(N)}function gt(Q,Z,N){Mt(Q),Mt(Z),Mt(N);let G=s.length/3,st=_.generateTopUV(n,s,G-3,G-2,G-1);ft(st[0]),ft(st[1]),ft(st[2])}function pt(Q,Z,N,G){Mt(Q),Mt(Z),Mt(G),Mt(Z),Mt(N),Mt(G);let st=s.length/3,q=_.generateSideWallUV(n,s,st-6,st-3,st-2,st-1);ft(q[0]),ft(q[1]),ft(q[3]),ft(q[1]),ft(q[2]),ft(q[3])}function Mt(Q){s.push(a[Q*3+0]),s.push(a[Q*3+1]),s.push(a[Q*3+2])}function ft(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return U1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fc[s.type]().fromJSON(s)),new i(n,t.options)}},N1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],l=t[n*3],a=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new zt(r,o),new zt(l,a),new zt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],l=t[e*3+1],a=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],d=t[s*3+2],y=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(l-h)<Math.abs(o-c)?[new zt(o,1-a),new zt(c,1-u),new zt(f,1-d),new zt(y,1-g)]:[new zt(l,1-a),new zt(h,1-u),new zt(p,1-d),new zt(m,1-g)]}};function U1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var br=class i extends ma{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Pi=class i extends ke{constructor(t=[new zt(0,-.5),new zt(.5,0),new zt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ne(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],h=1/e,u=new at,f=new zt,p=new at,d=new at,y=new at,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,p.x=g*1,p.y=-m,p.z=g*0,y.copy(p),p.normalize(),a.push(p.x,p.y,p.z);break;case t.length-1:y.normalize(),a.push(y.x,y.y,y.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),a.push(p.x,p.y,p.z),y.copy(d)}for(let _=0;_<=e;_++){let T=n+_*h*s,v=Math.sin(T),I=Math.cos(T);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*v,u.y=t[S].y,u.z=t[S].x*I,o.push(u.x,u.y,u.z),f.x=_/e,f.y=S/(t.length-1),l.push(f.x,f.y);let x=a[3*S+0]*v,M=a[3*S+1],j=a[3*S+0]*I;c.push(x,M,j)}}for(let _=0;_<e;_++)for(let T=0;T<t.length-1;T++){let v=T+_*t.length,I=v,S=v+t.length,x=v+t.length+1,M=v+1;r.push(I,S,M),r.push(x,M,S)}this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("uv",new fe(l,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Sa=class i extends ma{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ge=class i extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,u=t/l,f=e/a,p=[],d=[],y=[],m=[];for(let g=0;g<h;g++){let _=g*f-o;for(let T=0;T<c;T++){let v=T*u-r;d.push(v,-_,0),y.push(0,0,1),m.push(T/l),m.push(1-g/a)}}for(let g=0;g<a;g++)for(let _=0;_<l;_++){let T=_+c*g,v=_+c*(g+1),I=_+1+c*(g+1),S=_+1+c*g;p.push(T,v,S),p.push(v,I,S)}this.setIndex(p),this.setAttribute("position",new fe(d,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Bi=class i extends ke{constructor(t=new be([new zt(0,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],l=0,a=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(l,a,h),l+=a,a=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),p=f.shape,d=f.holes;ls.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let _=d[m];ls.isClockWise(_)===!0&&(d[m]=_.reverse())}let y=ls.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let _=d[m];p=p.concat(_)}for(let m=0,g=p.length;m<g;m++){let _=p[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=y.length;m<g;m++){let _=y[m],T=_[0]+u,v=_[1]+u,I=_[2]+u;n.push(T,v,I),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return O1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function O1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Me=class i extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new at,f=new at,p=[],d=[],y=[],m=[];for(let g=0;g<=n;g++){let _=[],T=g/n,v=o+T*l,I=t*Math.cos(v),S=Math.sqrt(t*t-I*I),x=0;g===0&&o===0?x=.5/e:g===n&&a===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let j=M/e,b=s+j*r;u.x=-S*Math.cos(b),u.y=I,u.z=S*Math.sin(b),d.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(j+x,1-T),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let T=h[g][_+1],v=h[g][_],I=h[g+1][_],S=h[g+1][_+1];(g!==0||o>0)&&p.push(T,v,S),(g!==n-1||a<Math.PI)&&p.push(v,I,S)}this.setIndex(p),this.setAttribute("position",new fe(d,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var un=class i extends ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],h=[],u=[],f=new at,p=new at,d=new at;for(let y=0;y<=n;y++){let m=o+y/n*l;for(let g=0;g<=s;g++){let _=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(_),p.y=(t+e*Math.cos(m))*Math.sin(_),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,T=(s+1)*(y-1)+m,v=(s+1)*y+m;a.push(g,_,v),a.push(_,T,v)}this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var wn=class i extends ke{constructor(t=new ya(new at(-1,-1,0),new at(-1,1,0),new at(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new at,a=new at,c=new zt,h=new at,u=[],f=[],p=[],d=[];y(),this.setIndex(d),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(p,2));function y(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),_(),g()}function m(T){h=t.getPointAt(T/e,h);let v=o.normals[T],I=o.binormals[T];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,M=Math.sin(x),j=-Math.cos(x);a.x=j*v.x+M*I.x,a.y=j*v.y+M*I.y,a.z=j*v.z+M*I.z,a.normalize(),f.push(a.x,a.y,a.z),l.x=h.x+n*a.x,l.y=h.y+n*a.y,l.z=h.z+n*a.z,u.push(l.x,l.y,l.z)}}function g(){for(let T=1;T<=e;T++)for(let v=1;v<=s;v++){let I=(s+1)*(T-1)+(v-1),S=(s+1)*T+(v-1),x=(s+1)*T+v,M=(s+1)*(T-1)+v;d.push(I,S,M),d.push(S,x,M)}}function _(){for(let T=0;T<=e;T++)for(let v=0;v<=s;v++)c.x=T/e,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new fc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ar(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Xd(s))s.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Xd(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ri(i){let t={};for(let e=0;e<i.length;e++){let n=Ar(i[e]);for(let s in n)t[s]=n[s]}return t}function Xd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function F1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ye.workingColorSpace}var zp={clone:Ar,merge:ri},B1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B1,this.fragmentShader=z1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ar(t.uniforms),this.uniformsGroups=F1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new at().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pc=class extends _i{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ce=class extends Zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var mc=class extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gc=class extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Jr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function kl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var qs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xc=class extends qs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lu,endingEnd:Lu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Du:r=t,l=2*e-n;break;case Nu:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Du:o=t,a=2*n-e;break;case Nu:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),y=d*d,m=y*d,g=-f*m+2*f*y-f*d,_=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*d+1,T=(-1-p)*m+(1.5+p)*y+.5*d,v=p*m-p*y;for(let I=0;I!==l;++I)r[I]=g*o[h+I]+_*o[c+I]+T*o[a+I]+v*o[u+I];return r}},_c=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=o[c+f]*u+o[a+f]*h;return r}},yc=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vc=class extends qs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(s-e),y=1-d;for(let m=0;m!==l;++m)r[m]=o[c+m]*y+o[a+m]*d;return r}let f=l*2,p=t-1;for(let d=0;d!==l;++d){let y=o[c+d],m=o[a+d],g=p*f+d*2,_=u[g],T=u[g+1],v=t*f+d*2,I=h[v],S=h[v+1],x=H1(n,e,_,I,s);r[d]=kp(x,y,T,S,m)}return r}};function kp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function k1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function H1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=kp(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=k1(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var Ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jr(e,this.TimeBufferType),this.values=Jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Jr(t.times,Array),values:Jr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),kl(t.settings)&&(n.settings={inTangents:Jr(t.settings.inTangents,Array),outTangents:Jr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case nc:e=this.InterpolantFactoryMethodLinear;break;case Xl:e=this.InterpolantFactoryMethodSmooth;break;case Iu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Re("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return nc;case this.InterpolantFactoryMethodSmooth:return Xl;case this.InterpolantFactoryMethodBezier:return Iu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;kl(this.settings)&&(qd(this.settings.inTangents,t),qd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;kl(this.settings)&&(Yd(this.settings.inTangents,t),Yd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ae("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Ae("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){Ae("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&Rg(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){Ae("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xl,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let u=l*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let y=e[u+d];if(y!==e[f+d]||y!==e[p+d]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let u=l*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,kl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Yd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=nc;var Ys=class extends Ii{constructor(t,e,n){super(t,e,n)}};Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=sa;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}};bc.prototype.ValueTypeName="color";var Mc=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}};Mc.prototype.ValueTypeName="number";var Sc=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)hi.slerpFlat(r,0,o,c-l,o,c,a);return r}},wa=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Sc(this.times,this.values,this.getValueSize(),t)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends Ii{constructor(t,e,n){super(t,e,n)}};$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=sa;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}};wc.prototype.ValueTypeName="vector";var Yl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&($d(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!$d(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function $d(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ec=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hp=new Ec,Mo=class{constructor(t){this.manager=t!==void 0?t:Hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=new WeakMap,Tc=class extends Mo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Yl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Qr.get(o);u===void 0&&(u=[],Qr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let l=ao("img");function a(){h(),e&&e(this);let u=Qr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}Qr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Yl.remove(`image:${t}`);let f=Qr.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}Qr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Yl.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var Ea=class extends Mo{constructor(t){super(t)}load(t,e,n,s){let r=new ii,o=new Tc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},So=class extends Cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ta=class extends So{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cu=new Be,Zd=new at,jd=new at,Aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Zd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zd),jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Cu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===oo||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Cu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Hl=new at,Gl=new hi,rs=new at,Ra=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hl,Gl,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Gl,rs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Hl,Gl,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Gl,rs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gs=new at,Kd=new zt,Jd=new zt,ni=class extends Ra{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=co*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return co*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z)}getViewSize(t,e){return this.getViewBounds(t,Kd,Jd),e.subVectors(Jd,Kd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ta*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var zu=class extends Aa{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0}},Ca=class extends So{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Pa=class extends Ra{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ku=class extends Aa{constructor(){super(new Pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends So{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new ku}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var to=-90,eo=1,Eo=class extends Cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ni(to,eo,t,e);s.layers=this.layers,this.add(s);let r=new ni(to,eo,t,e);r.layers=this.layers,this.add(r);let o=new ni(to,eo,t,e);o.layers=this.layers,this.add(o);let l=new ni(to,eo,t,e);l.layers=this.layers,this.add(l);let a=new ni(to,eo,t,e);a.layers=this.layers,this.add(a);let c=new ni(to,eo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ac=class extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mf="\\[\\]\\.:\\/",G1=new RegExp("["+Mf+"]","g"),Sf="[^"+Mf+"]",V1="[^"+Mf.replace("\\.","")+"]",W1=/((?:WC+[\/:])*)/.source.replace("WC",Sf),X1=/(WCOD+)?/.source.replace("WCOD",V1),q1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sf),Y1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sf),$1=new RegExp("^"+W1+X1+q1+Y1+"$"),Z1=["material","materials","bones","map"],Vl=["__proto__","constructor","prototype"],Hu=class{constructor(t,e,n){let s=n||xn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G1,"")}static parseTrackName(t){let e=$1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Z1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vl.includes(n)||Vl.includes(e.objectIndex)||Vl.includes(s)||Vl.includes(r)){Ae("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ae("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ae("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xn.Composite=Hu;xn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xn.prototype.GetterByBindingType=[xn.prototype._getValue_direct,xn.prototype._getValue_array,xn.prototype._getValue_arrayElement,xn.prototype._getValue_toArray];xn.prototype.SetterByBindingTypeAndVersioning=[[xn.prototype._setValue_direct,xn.prototype._setValue_direct_setNeedsUpdate,xn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_array,xn.prototype._setValue_array_setNeedsUpdate,xn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_arrayElement,xn.prototype._setValue_arrayElement_setNeedsUpdate,xn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_fromArray,xn.prototype._setValue_fromArray_setNeedsUpdate,xn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cM=new Float32Array(1);var Qd=new Be,Ia=class{constructor(t,e,n=0,s=1/0){this.ray=new Es(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new uo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ae("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Qd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qd),this}intersectObject(t,e=!0,n=[]){return Gu(t,this,n,e),n.sort(tp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Gu(t[s],this,n,e);return n.sort(tp),n}};function tp(i,t){return i.distance-t.distance}function Gu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)Gu(r[o],t,e,!0)}}var Zs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var ep=new at,Wl=new at,no=new at,io=new at,Pu=new at,j1=new at,K1=new at,La=class{constructor(t=new at,e=new at){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){ep.subVectors(t,this.start),Wl.subVectors(this.end,this.start);let n=Wl.dot(Wl);if(n===0)return 0;let r=Wl.dot(ep)/n;return e&&(r=Ne(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=j1,n=K1){let s=10000000000000001e-32,r,o,l=this.start,a=t.start,c=this.end,h=t.end;no.subVectors(c,l),io.subVectors(h,a),Pu.subVectors(l,a);let u=no.dot(no),f=io.dot(io),p=io.dot(Pu);if(u<=s&&f<=s)return e.copy(l),n.copy(a),e.distanceToSquared(n);if(u<=s)r=0,o=p/f,o=Ne(o,0,1);else{let d=no.dot(Pu);if(f<=s)o=0,r=Ne(-d/u,0,1);else{let y=no.dot(io),m=u*f-y*y;m!==0?r=Ne((y*p-d*f)/m,0,1):r=0,o=(y*r+p)/f,o<0?(o=0,r=Ne(-d/u,0,1)):o>1&&(o=1,r=Ne((y-d)/u,0,1))}}return e.copy(l).addScaledVector(no,r),n.copy(a).addScaledVector(io,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Da=class extends Yi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function wf(i,t,e,n){let s=J1(n);switch(e){case hf:return i*t;case Fc:return i*t/s.components*s.byteLength;case Bc:return i*t/s.components*s.byteLength;case tr:return i*t*2/s.components*s.byteLength;case zc:return i*t*2/s.components*s.byteLength;case uf:return i*t*3/s.components*s.byteLength;case Ji:return i*t*4/s.components*s.byteLength;case kc:return i*t*4/s.components*s.byteLength;case Oa:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:case Wc:return Math.max(i,16)*Math.max(t,8)/4;case Hc:case Vc:return Math.max(i,8)*Math.max(t,8)/2;case Xc:case qc:case $c:case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yc:case ka:case jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case eh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ih:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ah:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case lh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ch:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case uh:case fh:case dh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ph:case mh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ha:case gh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J1(i){switch(i){case yi:case of:return{byteLength:1,components:1};case Ro:case af:case Ki:return{byteLength:2,components:1};case Uc:case Oc:return{byteLength:2,components:4};case ji:case Nc:case fi:return{byteLength:4,components:1};case lf:case cf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function c0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ix(i){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),a.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let p=0;for(let d=1;d<f.length;d++){let y=f[p],m=f[d];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++p,f[p]=m)}f.length=p+1;for(let d=0,y=f.length;d<y;d++){let m=f[d];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:r,remove:o,update:l}}var sx=`#ifdef USE_ALPHAHASH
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
}`,De={alphahash_fragment:sx,alphahash_pars_fragment:rx,alphamap_fragment:ox,alphamap_pars_fragment:ax,alphatest_fragment:lx,alphatest_pars_fragment:cx,aomap_fragment:hx,aomap_pars_fragment:ux,batching_pars_vertex:fx,batching_vertex:dx,begin_vertex:px,beginnormal_vertex:mx,bsdfs:gx,iridescence_fragment:xx,bumpmap_pars_fragment:_x,clipping_planes_fragment:yx,clipping_planes_pars_fragment:vx,clipping_planes_pars_vertex:bx,clipping_planes_vertex:Mx,color_fragment:Sx,color_pars_fragment:wx,color_pars_vertex:Ex,color_vertex:Tx,common:Ax,defaultnormal_vertex:Rx,displacementmap_pars_vertex:Cx,displacementmap_vertex:Px,emissivemap_fragment:Ix,emissivemap_pars_fragment:Lx,colorspace_fragment:Dx,colorspace_pars_fragment:Nx,envmap_fragment:Ux,envmap_common_pars_fragment:Ox,envmap_pars_fragment:Fx,envmap_pars_vertex:Bx,envmap_physical_pars_fragment:Zx,envmap_vertex:zx,fog_vertex:kx,fog_pars_vertex:Hx,fog_fragment:Gx,fog_pars_fragment:Vx,gradientmap_pars_fragment:Wx,lightmap_pars_fragment:Xx,lights_lambert_fragment:qx,lights_lambert_pars_fragment:Yx,lights_pars_begin:$x,lights_toon_fragment:jx,lights_toon_pars_fragment:Kx,lights_phong_fragment:Jx,lights_phong_pars_fragment:Qx,lights_physical_fragment:t_,lights_physical_pars_fragment:e_,lights_fragment_begin:n_,lights_fragment_maps:i_,lights_fragment_end:s_,lightprobes_pars_fragment:r_,logdepthbuf_fragment:o_,logdepthbuf_pars_fragment:a_,logdepthbuf_pars_vertex:l_,logdepthbuf_vertex:c_,map_fragment:h_,map_pars_fragment:u_,map_particle_fragment:f_,map_particle_pars_fragment:d_,metalnessmap_fragment:p_,metalnessmap_pars_fragment:m_,morphinstance_vertex:g_,morphcolor_vertex:x_,morphnormal_vertex:__,morphtarget_pars_vertex:y_,morphtarget_vertex:v_,normal_fragment_begin:b_,normal_fragment_maps:M_,normal_pars_fragment:S_,normal_pars_vertex:w_,normal_vertex:E_,normalmap_pars_fragment:T_,clearcoat_normal_fragment_begin:A_,clearcoat_normal_fragment_maps:R_,clearcoat_pars_fragment:C_,iridescence_pars_fragment:P_,opaque_fragment:I_,packing:L_,premultiplied_alpha_fragment:D_,project_vertex:N_,dithering_fragment:U_,dithering_pars_fragment:O_,roughnessmap_fragment:F_,roughnessmap_pars_fragment:B_,shadowmap_pars_fragment:z_,shadowmap_pars_vertex:k_,shadowmap_vertex:H_,shadowmask_pars_fragment:G_,skinbase_vertex:V_,skinning_pars_vertex:W_,skinning_vertex:X_,skinnormal_vertex:q_,specularmap_fragment:Y_,specularmap_pars_fragment:$_,tonemapping_fragment:Z_,tonemapping_pars_fragment:j_,transmission_fragment:K_,transmission_pars_fragment:J_,uv_pars_fragment:Q_,uv_pars_vertex:ty,uv_vertex:ey,worldpos_vertex:ny,background_vert:iy,background_frag:sy,backgroundCube_vert:ry,backgroundCube_frag:oy,cube_vert:ay,cube_frag:ly,depth_vert:cy,depth_frag:hy,distance_vert:uy,distance_frag:fy,equirect_vert:dy,equirect_frag:py,linedashed_vert:my,linedashed_frag:gy,meshbasic_vert:xy,meshbasic_frag:_y,meshlambert_vert:yy,meshlambert_frag:vy,meshmatcap_vert:by,meshmatcap_frag:My,meshnormal_vert:Sy,meshnormal_frag:wy,meshphong_vert:Ey,meshphong_frag:Ty,meshphysical_vert:Ay,meshphysical_frag:Ry,meshtoon_vert:Cy,meshtoon_frag:Py,points_vert:Iy,points_frag:Ly,shadow_vert:Dy,shadow_frag:Ny,sprite_vert:Uy,sprite_frag:Oy},Xa=class extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ce(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zn,blending:Sr});r.uniforms.tEquirect.value=e;let o=new We(s,r),l=e.minFilter;return e.minFilter===Er&&(e.minFilter=Sn),new Eo(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},bh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Eo(1,10,null),this._boxMesh=new We(new Ce(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ps||t.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Mh(i,t,e){return new Xa(i,{minFilter:Er,generateMipmaps:t,type:Ki,colorSpace:ra,depthBuffer:e})}function Po(i,t,e){return new _i({name:i,uniforms:t,vertexShader:De.cube_vert,fragmentShader:e,side:Zn,blending:Sr,depthTest:!1,depthWrite:!1})}function Gp(i){return Po(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vp(i){return Po(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Fy=256,Wp=256,By=512,Af=class{constructor(t){this._cubeMapGenerator=new bh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ga(6/r),16),Fy),l=Math.min(2*o,Wp),a=2/l,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Mh(o,!1,!1),n.texture.minFilter=Sn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=zy());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ps||t.mapping===Qs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ga(s),Wp),By);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function zy(){return Po("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ue={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},ms={basic:{uniforms:ri([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:ri([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:ri([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:ri([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:ri([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new oe(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:ri([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:ri([ue.points,ue.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:ri([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:ri([ue.common,ue.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:ri([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:ri([ue.sprite,ue.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distance:{uniforms:ri([ue.common,ue.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distance_vert,fragmentShader:De.distance_frag},shadow:{uniforms:ri([ue.lights,ue.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};ms.physical={uniforms:ri([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var yh={r:0,b:0,g:0},ky=new Be,h0=new Fe;h0.set(-1,0,0,0,1,0,0,0,1);function Hy(i,t,e,n,s,r){let o=new oe(0),l=s===!0?0:1,a,c,h=null,u=0,f=null,p=new WeakMap,d=null;function y(I){let S=I.isScene===!0?I.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Ps||x===Qs||x===Na||x===Ua)&&I.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(I):S=t.get(S)}return S}function m(I){let S=I.background,x=p.get(I);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(I,x));let M=I.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==M){let j=S.image;if(!(j&&(S.isCubeTexture===!0?j.length===6&&j.includes(void 0)===!1:j.height>0)))return null;d===null&&(d=new Af(i)),x.renderTarget=d.fromTexture(S,M,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(I){let S=!1,x=y(I);x===null?T(o,l):x&&x.isColor&&(T(x,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(I,S){let x=y(S);x&&x.isCubeTexture?(c===void 0&&(c=new We(new Ce(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Ar(ms.backgroundCube.uniforms),vertexShader:ms.backgroundCube.vertexShader,fragmentShader:ms.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,j,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ky.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(h0),c.material.toneMapped=Ye.getTransfer(x.colorSpace)!==nn,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(a===void 0&&(a=new We(new Ge(2,2),new _i({name:"BackgroundMaterial",uniforms:Ar(ms.background.uniforms),vertexShader:ms.background.vertexShader,fragmentShader:ms.background.fragmentShader,side:Js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=x,a.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,a.material.toneMapped=Ye.getTransfer(x.colorSpace)!==nn,x.matrixAutoUpdate===!0&&x.updateMatrix(),a.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),a.layers.enableAll(),I.unshift(a,a.geometry,a.material,0,0,null))}function T(I,S){I.getRGB(yh,bf(i)),e.buffers.color.setClear(yh.r,yh.g,yh.b,S,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(I,S=1){o.set(I),l=S,T(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(I){l=I,T(o,l)},render:g,addToRenderList:_,dispose:v}}function Gy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(P,k,O,B,A){let C=!1,L=u(P,B,O,k);r!==L&&(r=L,c(r.object)),C=p(P,B,O,A),C&&d(P,B,O,A),A!==null&&t.update(A,i.ELEMENT_ARRAY_BUFFER),(C||o)&&(o=!1,v(P,k,O,B),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function a(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,k,O,B){let A=B.wireframe===!0,C=n[k.id];C===void 0&&(C={},n[k.id]=C);let L=P.isInstancedMesh===!0?P.id:0,D=C[L];D===void 0&&(D={},C[L]=D);let E=D[O.id];E===void 0&&(E={},D[O.id]=E);let z=E[A];return z===void 0&&(z=f(a()),E[A]=z),z}function f(P){let k=[],O=[],B=[];for(let A=0;A<e;A++)k[A]=0,O[A]=0,B[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:O,attributeDivisors:B,object:P,attributes:{},index:null}}function p(P,k,O,B){let A=r.attributes,C=k.attributes,L=0,D=O.getAttributes();for(let E in D)if(D[E].location>=0){let $=A[E],w=C[E];if(w===void 0&&(E==="instanceMatrix"&&P.instanceMatrix&&(w=P.instanceMatrix),E==="instanceColor"&&P.instanceColor&&(w=P.instanceColor)),$===void 0||$.attribute!==w||w&&$.data!==w.data)return!0;L++}return r.attributesNum!==L||r.index!==B}function d(P,k,O,B){let A={},C=k.attributes,L=0,D=O.getAttributes();for(let E in D)if(D[E].location>=0){let $=C[E];$===void 0&&(E==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),E==="instanceColor"&&P.instanceColor&&($=P.instanceColor));let w={};w.attribute=$,$&&$.data&&(w.data=$.data),A[E]=w,L++}r.attributes=A,r.attributesNum=L,r.index=B}function y(){let P=r.newAttributes;for(let k=0,O=P.length;k<O;k++)P[k]=0}function m(P){g(P,0)}function g(P,k){let O=r.newAttributes,B=r.enabledAttributes,A=r.attributeDivisors;O[P]=1,B[P]===0&&(i.enableVertexAttribArray(P),B[P]=1),A[P]!==k&&(i.vertexAttribDivisor(P,k),A[P]=k)}function _(){let P=r.newAttributes,k=r.enabledAttributes;for(let O=0,B=k.length;O<B;O++)k[O]!==P[O]&&(i.disableVertexAttribArray(O),k[O]=0)}function T(P,k,O,B,A,C,L){L===!0?i.vertexAttribIPointer(P,k,O,A,C):i.vertexAttribPointer(P,k,O,B,A,C)}function v(P,k,O,B){y();let A=B.attributes,C=O.getAttributes(),L=k.defaultAttributeValues;for(let D in C){let E=C[D];if(E.location>=0){let z=A[D];if(z===void 0&&(D==="instanceMatrix"&&P.instanceMatrix&&(z=P.instanceMatrix),D==="instanceColor"&&P.instanceColor&&(z=P.instanceColor)),z!==void 0){let $=z.normalized,w=z.itemSize,R=t.get(z);if(R===void 0)continue;let U=R.buffer,H=R.type,F=R.bytesPerElement,W=H===i.INT||H===i.UNSIGNED_INT||z.gpuType===Nc;if(z.isInterleavedBufferAttribute){let K=z.data,ht=K.isInterleavedBuffer===!0?K.stride:K.itemSize,gt=z.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let pt=0;pt<E.locationSize;pt++)g(E.location+pt,K.meshPerAttribute);P.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let pt=0;pt<E.locationSize;pt++)m(E.location+pt);i.bindBuffer(i.ARRAY_BUFFER,U);for(let pt=0;pt<E.locationSize;pt++)T(E.location+pt,w/E.locationSize,H,$,ht*F,(gt+w/E.locationSize*pt)*F,W)}else{if(z.isInstancedBufferAttribute){for(let K=0;K<E.locationSize;K++)g(E.location+K,z.meshPerAttribute);P.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let K=0;K<E.locationSize;K++)m(E.location+K);i.bindBuffer(i.ARRAY_BUFFER,U);for(let K=0;K<E.locationSize;K++)T(E.location+K,w/E.locationSize,H,$,w*F,w/E.locationSize*K*F,W)}}else if(L!==void 0){let $=L[D];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(E.location,$);break;case 3:i.vertexAttrib3fv(E.location,$);break;case 4:i.vertexAttrib4fv(E.location,$);break;default:i.vertexAttrib1fv(E.location,$)}}}}_()}function I(){j();for(let P in n){let k=n[P];for(let O in k){let B=k[O];for(let A in B){let C=B[A];for(let L in C)h(C[L].object),delete C[L];delete B[A]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let k=n[P.id];for(let O in k){let B=k[O];for(let A in B){let C=B[A];for(let L in C)h(C[L].object),delete C[L];delete B[A]}}delete n[P.id]}function x(P){for(let k in n){let O=n[k];for(let B in O){let A=O[B];if(A[P.id]===void 0)continue;let C=A[P.id];for(let L in C)h(C[L].object),delete C[L];delete A[P.id]}}}function M(P){for(let k in n){let O=n[k],B=P.isInstancedMesh===!0?P.id:0,A=O[B];if(A!==void 0){for(let C in A){let L=A[C];for(let D in L)h(L[D].object),delete L[D];delete A[C]}delete O[B],Object.keys(O).length===0&&delete n[k]}}}function j(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:j,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function Vy(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),e.update(c,n,h))}function l(a,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Wy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Ji&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let M=x===Ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==yi&&x!==fi&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(Re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:v,maxSamples:I,samples:S}}function Xy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new $n,l=new Fe,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,T=_*4,v=g.clippingState||null;a.value=v,v=h(d,f,T,p);for(let I=0;I!==T;++I)v[I]=e[I];g.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,d){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=a.value,d!==!0||m===null){let g=p+y*4,_=f.matrixWorldInverse;l.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,v=p;T!==y;++T,v+=4)o.copy(u[T]).applyMatrix4(_,l),o.normal.toArray(m,v),m[v+3]=o.constant}a.value=m,a.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Xp=256,qy=3,Yy=20,u0=256,f0=16,$y=3,Zy=new at,jy=new oe,Sh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=Zy}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=a.autoClear,f=a.autoClearColor,p=a.autoClearDepth,d=a.autoClearStencil,y=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,y===null&&(t.background=a.getClearColor(jy));let m=new Eo(n,s,h);return m.position.copy(l),m.update(a,t),a.autoClear=u,a.autoClearColor=f,a.autoClearDepth=p,a.autoClearStencil=d,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xp,Ga(t))}_fromTexture(t,e){t.mapping===Ps||t.mapping===Qs?this._setSize(t.image.length===0?Xp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mh(t,!1,!1),n=Math.log2(t)-qy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ky(),this._integrationMaterial=Jy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/f0);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-$y)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(u0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Qy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ky(){return Po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Jy(){return Po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:f0}},`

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
	`)}function Qy(){return Po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function t2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Na||p===Ua)if(t.has(f)){let d=t.get(f).texture;return l(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let y=new Xa(d.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),l(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===Na||p===Ua,y=p===Ps||p===Qs;if(d||y){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Sh(i)),m=d?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return d&&_&&_.height>0||y&&_&&a(_)?(n===null&&(n=new Sh(i)),m=d?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function l(f,p){return p===Na?f.mapping=Ps:p===Ua&&(f.mapping=Qs),f}function a(f){let p=0,d=6;for(let y=0;y<d;y++)f[y]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function e2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&as("WebGLRenderer: "+n+" extension not supported."),s}}}function n2(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function l(d){a(d.target)}function a(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",l),delete s[d.id],o.unregister(d);let y=r.get(d);y&&(t.remove(y),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,y){return s[y.id]!==void 0||(y.addEventListener("dispose",l),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(d){let y=d.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function u(d){let y=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,T=m.count>=65535?mo:po,v=new T(Math.ceil(_/3)*6,1),I=v.array;if(y!==null){let x=y.array;g=y.version;for(let M=0,j=0;M<_;M+=3){let b=x[M+0],P=x[M+1],k=x[M+2];I[j++]=b,I[j++]=P,I[j++]=P,I[j++]=k,I[j++]=k,I[j++]=b}}else{g=m.version;for(let x=0,M=0;x<_;x+=3){let j=x+0,b=x+1,P=x+2;I[M++]=j,I[M++]=b,I[M++]=b,I[M++]=P,I[M++]=P,I[M++]=j}}v.version=g;let S=r.get(d);S&&t.remove(S),r.set(d,v)}function f(d){let y=r.get(d);if(y){let m=d.index;m!==null&&y.version<m.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in s){let y=s[d].deref();y!==void 0&&a(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function i2(i,t,e){let n;function s(u){n=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function a(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let y=0;for(let m=0;m<p;m++)y+=f[m];e.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function s2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Ae("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function r2(i,t,e){let n=new WeakMap,s=new Ke;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let j=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",j)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,d=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],T=0;p===!0&&(T=1),d===!0&&(T=2),y===!0&&(T=3);let v=l.attributes.position.count*T,I=1;v>t.maxTextureSize&&(I=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*I*4*u),x=new la(S,v,I,u);x.type=fi,x.needsUpdate=!0;let M=T*4;for(let b=0;b<u;b++){let P=m[b],k=g[b],O=_[b],B=v*I*4*b;for(let A=0;A<P.count;A++){let C=A*M;p===!0&&(s.fromBufferAttribute(P,A),S[B+C+0]=s.x,S[B+C+1]=s.y,S[B+C+2]=s.z,S[B+C+3]=0),d===!0&&(s.fromBufferAttribute(k,A),S[B+C+4]=s.x,S[B+C+5]=s.y,S[B+C+6]=s.z,S[B+C+7]=0),y===!0&&(s.fromBufferAttribute(O,A),S[B+C+8]=s.x,S[B+C+9]=s.y,S[B+C+10]=s.z,S[B+C+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new zt(v,I)},n.set(l,f),l.addEventListener("dispose",j)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let d=l.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",d),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function o2(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var a2={[ju]:"LINEAR_TONE_MAPPING",[Ku]:"REINHARD_TONE_MAPPING",[Ju]:"CINEON_TONE_MAPPING",[Qu]:"ACES_FILMIC_TONE_MAPPING",[ef]:"AGX_TONE_MAPPING",[nf]:"NEUTRAL_TONE_MAPPING",[tf]:"CUSTOM_TONE_MAPPING"};function l2(i,t,e,n,s,r){let o=new Ai(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new ke;h.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new fe([0,2,0,0,2,0],2));let u=new pc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new We(h,u),p=new Pa(-1,1,1,-1,0,1),d=null,y=null,m=!1,g,_=null,T=[],v=!1,I=performance.now();this.setSize=function(S,x){o.setSize(S,x),l!==null&&l.setSize(S,x),a!==null&&a.setSize(S,x);for(let M=0;M<T.length;M++){let j=T[M];j.setSize&&j.setSize(S,x)}},this.setEffects=function(S){T=S,v=T.length>0&&T[0].isRenderPass===!0;let x=o.width,M=o.height;T.length>0&&l===null&&(l=new Ai(x,M,{type:Ki,depthBuffer:!1,stencilBuffer:!1}),a=new Ai(x,M,{type:Ki,depthBuffer:!1,stencilBuffer:!1}));let j=s===!0&&T.some(b=>b.needsDepthTexture===!0);j!==(o.depthTexture!==null)&&(j===!0&&c===null&&(c=new Ts(x,M),r===!0&&(c.format=ds,c.type=Tr)),o.dispose(),o.depthTexture=j?c:null,o.resolveDepthBuffer=j,o.storeMultisampledDepthBuffer=j);for(let b=0;b<T.length;b++){let P=T[b];P.setSize&&P.setSize(x,M),j&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===fs&&T.length===0)return!1;if(_=x,x!==null){let M=x.width,j=x.height;(o.width!==M||o.height!==j)&&this.setSize(M,j)}return v===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=fs,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),M=(x-I)/1e3;I=x;let j=o,b=l;for(let P=0;P<T.length;P++){let k=T[P];k.enabled!==!1&&(k.render(S,b,j,M),k.needsSwap!==!1&&(j=b,b=b===l?a:l))}if(d!==S.outputColorSpace||y!==S.toneMapping){d=S.outputColorSpace,y=S.toneMapping,u.defines={},Ye.getTransfer(d)===nn&&(u.defines.SRGB_TRANSFER="");let P=a2[y];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=j.texture,S.setRenderTarget(_),S.render(f,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var d0=new ii,p0=new Ts(1,1),m0=new da(1),g0=new la,x0=new rc,_0=new fa,qp=[],Yp=[],$p=new Float32Array(16),Zp=new Float32Array(9),jp=new Float32Array(4);function Io(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=qp[s];if(r===void 0&&(r=new Float32Array(s),qp[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Bn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function zn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Eh(i,t){let e=Yp[t];e===void 0&&(e=new Int32Array(t),Yp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function h2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;i.uniform2fv(this.addr,t),zn(e,t)}}function u2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Bn(e,t))return;i.uniform3fv(this.addr,t),zn(e,t)}}function f2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;i.uniform4fv(this.addr,t),zn(e,t)}}function d2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Bn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),zn(e,t)}else{if(Bn(e,n))return;jp.set(n),i.uniformMatrix2fv(this.addr,!1,jp),zn(e,n)}}function p2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Bn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),zn(e,t)}else{if(Bn(e,n))return;Zp.set(n),i.uniformMatrix3fv(this.addr,!1,Zp),zn(e,n)}}function m2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Bn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),zn(e,t)}else{if(Bn(e,n))return;$p.set(n),i.uniformMatrix4fv(this.addr,!1,$p),zn(e,n)}}function g2(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function x2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;i.uniform2iv(this.addr,t),zn(e,t)}}function _2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Bn(e,t))return;i.uniform3iv(this.addr,t),zn(e,t)}}function y2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;i.uniform4iv(this.addr,t),zn(e,t)}}function v2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function b2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;i.uniform2uiv(this.addr,t),zn(e,t)}}function M2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Bn(e,t))return;i.uniform3uiv(this.addr,t),zn(e,t)}}function S2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;i.uniform4uiv(this.addr,t),zn(e,t)}}function Th(i){return i.version===0&&(i.compareFunction=pf,i.needsUpdate=!0),i}function w2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Th(p0):r=d0,e.setTexture2D(t||r,s)}function E2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||x0,s)}function T2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Th(m0):r=_0,e.setTextureCube(t||r,s)}function A2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||g0,s)}function R2(i){switch(i){case 5126:return c2;case 35664:return h2;case 35665:return u2;case 35666:return f2;case 35674:return d2;case 35675:return p2;case 35676:return m2;case 5124:case 35670:return g2;case 35667:case 35671:return x2;case 35668:case 35672:return _2;case 35669:case 35673:return y2;case 5125:return v2;case 36294:return b2;case 36295:return M2;case 36296:return S2;case 35678:case 36198:case 36298:case 36306:case 35682:return w2;case 35679:case 36299:case 36307:return E2;case 35680:case 36300:case 36308:case 36293:return T2;case 36289:case 36303:case 36311:case 36292:return A2}}function C2(i,t){i.uniform1fv(this.addr,t)}function P2(i,t){let e=Io(t,this.size,2);i.uniform2fv(this.addr,e)}function I2(i,t){let e=Io(t,this.size,3);i.uniform3fv(this.addr,e)}function L2(i,t){let e=Io(t,this.size,4);i.uniform4fv(this.addr,e)}function D2(i,t){let e=Io(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function N2(i,t){let e=Io(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function U2(i,t){let e=Io(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function O2(i,t){i.uniform1iv(this.addr,t)}function F2(i,t){i.uniform2iv(this.addr,t)}function B2(i,t){i.uniform3iv(this.addr,t)}function z2(i,t){i.uniform4iv(this.addr,t)}function k2(i,t){i.uniform1uiv(this.addr,t)}function H2(i,t){i.uniform2uiv(this.addr,t)}function G2(i,t){i.uniform3uiv(this.addr,t)}function V2(i,t){i.uniform4uiv(this.addr,t)}function W2(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Th(p0):o=d0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function X2(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||x0,r[o])}function q2(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Th(m0):o=_0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function Y2(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||g0,r[o])}function $2(i){switch(i){case 5126:return C2;case 35664:return P2;case 35665:return I2;case 35666:return L2;case 35674:return D2;case 35675:return N2;case 35676:return U2;case 5124:case 35670:return O2;case 35667:case 35671:return F2;case 35668:case 35672:return B2;case 35669:case 35673:return z2;case 5125:return k2;case 36294:return H2;case 36295:return G2;case 36296:return V2;case 35678:case 36198:case 36298:case 36306:case 35682:return W2;case 35679:case 36299:case 36307:return X2;case 35680:case 36300:case 36308:case 36293:return q2;case 36289:case 36303:case 36311:case 36292:return Y2}}var Rf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=R2(e.type)}},Cf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$2(e.type)}},Pf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Ef=/(\w+)(\])?(\[|\.)?/g;function Kp(i,t){i.seq.push(t),i.map[t.id]=t}function Z2(i,t,e){let n=i.name,s=n.length;for(Ef.lastIndex=0;;){let r=Ef.exec(n),o=Ef.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Kp(e,c===void 0?new Rf(l,i,t):new Cf(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new Pf(l),Kp(e,u)),e=u}}}var Co=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);Z2(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Jp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var j2=37297,K2=0;function J2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var Qp=new Fe;function Q2(i){Ye._getMatrix(Qp,Ye.workingColorSpace,i);let t=`mat3( ${Qp.elements.map(e=>e.toFixed(4))} )`;switch(Ye.getTransfer(i)){case oa:return[t,"LinearTransferOETF"];case nn:return[t,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function t0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+J2(i.getShaderSource(t),l)}else return r}function tv(i,t){let e=Q2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ev={[ju]:"Linear",[Ku]:"Reinhard",[Ju]:"Cineon",[Qu]:"ACESFilmic",[ef]:"AgX",[nf]:"Neutral",[tf]:"Custom"};function nv(i,t){let e=ev[t];return e===void 0?(Re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vh=new at;function iv(){Ye.getLuminanceCoefficients(vh);let i=vh.x.toFixed(4),t=vh.y.toFixed(4),e=vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function rv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ov(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Wa(i){return i!==""}function e0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function n0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var av=/^[ \t]*#include +<([\w\d./]+)>/gm;function If(i){return i.replace(av,lv)}function lv(i,t){let e=De[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return If(e)}var cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i0(i){return i.replace(cv,hv)}function hv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function s0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var uv={[Mr]:"SHADOWMAP_TYPE_PCF",[To]:"SHADOWMAP_TYPE_VSM"};function fv(i){return uv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dv={[Qs]:"ENVMAP_MODE_REFRACTION"};function pv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mv={[Zu]:"ENVMAP_BLENDING_MULTIPLY",[_p]:"ENVMAP_BLENDING_MIX",[yp]:"ENVMAP_BLENDING_ADD"};function gv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":mv[i.combine]||"ENVMAP_BLENDING_NONE"}function xv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=fv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=pv(e),u=gv(e),f=sv(e),p=rv(r),d=s.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Wa).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Wa).join(`
`),m.length>0&&(m+=`
`)):(y=[s0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),m=[s0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fs?"#define TONE_MAPPING":"",e.toneMapping!==fs?De.tonemapping_pars_fragment:"",e.toneMapping!==fs?nv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,tv("linearToOutputTexel",e.outputColorSpace),iv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wa).join(`
`)),o=If(o),o=e0(o,e),o=n0(o,e),l=If(l),l=e0(l,e),l=n0(l,e),o=i0(o),l=i0(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+y+o,T=g+m+l,v=Jp(s,s.VERTEX_SHADER,_),I=Jp(s,s.FRAGMENT_SHADER,T);s.attachShader(d,v),s.attachShader(d,I),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function S(b){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(d)||"",k=s.getShaderInfoLog(v)||"",O=s.getShaderInfoLog(I)||"",B=P.trim(),A=k.trim(),C=O.trim(),L=!0,D=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,v,I);else{let E=t0(s,v,"vertex"),z=t0(s,I,"fragment");Ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+B+`
`+E+`
`+z)}else B!==""?Re("WebGLProgram: Program Info Log:",B):(A===""||C==="")&&(D=!1);D&&(b.diagnostics={runnable:L,programLog:B,vertexShader:{log:A,prefix:y},fragmentShader:{log:C,prefix:m}})}s.deleteShader(v),s.deleteShader(I),x=new Co(s,d),M=ov(s,d)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let j=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return j===!1&&(j=s.getProgramParameter(d,j2)),j},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K2++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=I,this}var _v=0,Lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Df(t),e.set(t,n)),n}},Df=class{constructor(t){this.id=_v++,this.code=t,this.usedTimes=0}};function yv(i){return i===tr||i===ka||i===Ha}function vv(i,t,e,n,s,r){let o=new uo,l=new Lf,a=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return a.add(x),x===0?"uv":`uv${x}`}function d(x,M,j,b,P,k){let O=b.fog,B=P.geometry,A=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,C=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=t.get(x.envMap||A,C),D=f[x.type],E=n.precision;x.precision!==null&&(E=n.getMaxPrecision(x.precision),E!==x.precision&&Re("WebGLProgram.getParameters:",x.precision,"not supported, using",E,"instead."));let z=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,$=z!==void 0?z.length:0,w=0;B.morphAttributes.position!==void 0&&(w=1),B.morphAttributes.normal!==void 0&&(w=2),B.morphAttributes.color!==void 0&&(w=3);let R,U,H,F;if(D){let Et=ms[D];R=Et.vertexShader,U=Et.fragmentShader}else{R=x.vertexShader,U=x.fragmentShader;let Et=l.getVertexShaderStage(x),Ot=l.getFragmentShaderStage(x);l.update(x,Et,Ot),H=Et.id,F=Ot.id}let W=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),ht=P.isInstancedMesh===!0,gt=P.isBatchedMesh===!0,pt=!!x.map,Mt=!!x.matcap,ft=!!L,Q=ft&&L.isPMREMTexture===!0,Z=!!x.aoMap,N=!!x.lightMap,G=!!x.bumpMap&&x.wireframe===!1,st=!!x.normalMap,q=!!x.displacementMap,et=!!x.emissiveMap,lt=!!x.metalnessMap,xt=!!x.roughnessMap,mt=x.anisotropy>0,tt=x.clearcoat>0,Ht=x.diffuseRoughness>0,Pt=x.dispersion>0,Lt=x.retroreflectivity>0,Ft=x.iridescence>0,Yt=x.sheen>0,Wt=x.transmission>0,Jt=mt&&!!x.anisotropyMap,it=tt&&!!x.clearcoatMap,V=tt&&!!x.clearcoatNormalMap,ot=tt&&!!x.clearcoatRoughnessMap,X=Ht&&!!x.diffuseRoughnessMap,J=Ft&&!!x.iridescenceMap,dt=Ft&&!!x.iridescenceThicknessMap,ut=Yt&&!!x.sheenColorMap,ct=Yt&&!!x.sheenRoughnessMap,_t=!!x.specularMap,vt=!!x.specularColorMap,It=!!x.specularIntensityMap,rt=Wt&&!!x.transmissionMap,bt=Wt&&!!x.thicknessMap,Dt=!!x.gradientMap,Gt=!!x.alphaMap,At=x.alphaTest>0,Zt=!!x.alphaHash,Qt=!!x.extensions,kt=fs;x.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(kt=i.toneMapping);let ee=Q?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,ne={shaderID:D,shaderType:x.type,shaderName:x.name,vertexShader:R,fragmentShader:U,defines:x.defines,customVertexShaderID:H,customFragmentShaderID:F,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:E,batching:gt,batchingColor:gt&&P._colorsTexture!==null,instancing:ht,instancingColor:ht&&P.instanceColor!==null,instancingMorph:ht&&P.morphTexture!==null,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:pt,matcap:Mt,envMap:ft,envMapMode:ft&&L.mapping,envMapPMREM:Q,envMapMaxLod:Q?ee.length-1:null,envMapSize:Q?ee[0].width:null,aoMap:Z,lightMap:N,bumpMap:G,normalMap:st,displacementMap:q,emissiveMap:et,normalMapObjectSpace:st&&x.normalMapType===Mp,normalMapTangentSpace:st&&x.normalMapType===xh,packedNormalMap:st&&x.normalMapType===xh&&yv(x.normalMap.format),metalnessMap:lt,roughnessMap:xt,anisotropy:mt,anisotropyMap:Jt,clearcoat:tt,clearcoatMap:it,clearcoatNormalMap:V,clearcoatRoughnessMap:ot,diffuseRoughness:Ht,diffuseRoughnessMap:X,dispersion:Pt,retroreflection:Lt,iridescence:Ft,iridescenceMap:J,iridescenceThicknessMap:dt,sheen:Yt,sheenColorMap:ut,sheenRoughnessMap:ct,specularMap:_t,specularColorMap:vt,specularIntensityMap:It,transmission:Wt,transmissionMap:rt,thicknessMap:bt,gradientMap:Dt,opaque:x.transparent===!1&&x.blending===Ao&&x.alphaToCoverage===!1,alphaMap:Gt,alphaTest:At,alphaHash:Zt,combine:x.combine,mapUv:pt&&p(x.map.channel),aoMapUv:Z&&p(x.aoMap.channel),lightMapUv:N&&p(x.lightMap.channel),bumpMapUv:G&&p(x.bumpMap.channel),normalMapUv:st&&p(x.normalMap.channel),displacementMapUv:q&&p(x.displacementMap.channel),emissiveMapUv:et&&p(x.emissiveMap.channel),metalnessMapUv:lt&&p(x.metalnessMap.channel),roughnessMapUv:xt&&p(x.roughnessMap.channel),anisotropyMapUv:Jt&&p(x.anisotropyMap.channel),clearcoatMapUv:it&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:V&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:X&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ct&&p(x.sheenRoughnessMap.channel),specularMapUv:_t&&p(x.specularMap.channel),specularColorMapUv:vt&&p(x.specularColorMap.channel),specularIntensityMapUv:It&&p(x.specularIntensityMap.channel),transmissionMapUv:rt&&p(x.transmissionMap.channel),thicknessMapUv:bt&&p(x.thicknessMap.channel),alphaMapUv:Gt&&p(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(st||mt),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!B.attributes.uv&&(pt||Gt),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&st===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:K,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:w,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:pt&&x.map.isVideoTexture===!0&&Ye.getTransfer(x.map.colorSpace)===nn,decodeVideoTextureEmissive:et&&x.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(x.emissiveMap.colorSpace)===nn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ee,flipSided:x.side===Zn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&x.extensions.multiDraw===!0||gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ne.vertexUv1s=a.has(1),ne.vertexUv2s=a.has(2),ne.vertexUv3s=a.has(3),a.clear(),ne}function y(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let j in x.defines)M.push(j),M.push(x.defines[j]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let M=f[x.type],j;if(M){let b=ms[M];j=zp.clone(b.uniforms)}else j=x.uniforms;return j}function T(x,M){let j=h.get(M);return j!==void 0?++j.usedTimes:(j=new xv(i,M,x,s),c.push(j),h.set(M,j)),j}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function I(x){l.remove(x)}function S(){l.dispose()}return{getParameters:d,getProgramCacheKey:y,getUniforms:_,acquireProgram:T,releaseProgram:v,releaseShaderCache:I,programs:c,dispose:S}}function bv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Mv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function r0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function o0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,d,y,m,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:p,material:d,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=d,_.materialVariant=o(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function a(f,p,d,y,m,g,_){_.reversedDepth===!0&&(m=-m);let T=l(f,p,d,y,m,g);d.transmission>0?n.push(T):d.transparent===!0?s.push(T):e.push(T)}function c(f,p,d,y,m,g){let _=l(f,p,d,y,m,g);d.transmission>0?n.unshift(_):d.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,p){e.length>1&&e.sort(f||Mv),n.length>1&&n.sort(p||r0),s.length>1&&s.sort(p||r0)}function u(){for(let f=t,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function Sv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new o0,i.set(n,[o])):s>=r.length?(o=new o0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function wv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new at,color:new oe};break;case"SpotLight":e={position:new at,direction:new at,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new at,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new at,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new at,halfWidth:new at,halfHeight:new at};break}return i[t.id]=e,e}}}function Ev(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Tv=0;function Av(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rv(i){let t=new wv,e=Ev(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new at,r=new Be,o=new Be;function l(c){let h=0,u=0,f=0,p=0,d=0,y=0,m=0,g=0,_=0,T=0,v=0,I=0,S=0,x=0,M=0,j=0;c.sort(Av);for(let P=0,k=c.length;P<k;P++){let O=c[P],B=O.color,A=O.intensity,C=O.distance,L=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===tr?L=O.shadow.map.texture:L=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=B.r*A,u+=B.g*A,f+=B.b*A;else if(O.isSunLight){let D=t.get(O);if(D.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let E=O.shadow,z=e.get(O);z.shadowIntensity=E.intensity,z.shadowBias=E.bias,z.shadowNormalBias=E.normalBias,z.shadowRadius=E.radius,z.shadowMapSize.copy(E.mapSize).multiply(E.getFrameExtents()),n.sunShadow[d]=z,n.sunShadowMap[d]=L;let $=E.getViewportCount();for(let w=0;w<$;w++)n.sunShadowMatrix[y+w]=E.getMatrix(w),n.sunShadowCascade[y+w]=E._cascadeData[w];y+=$,d++}n.sun[p]=D,p++}else if(O.isDirectionalLight){let D=t.get(O);if(D.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let E=O.shadow,z=e.get(O);z.shadowIntensity=E.intensity,z.shadowBias=E.bias,z.shadowNormalBias=E.normalBias,z.shadowRadius=E.radius,z.shadowMapSize=E.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=L,n.directionalShadowMatrix[m]=O.shadow.matrix,I++}n.directional[m]=D,m++}else if(O.isSpotLight){let D=t.get(O);D.position.setFromMatrixPosition(O.matrixWorld),D.color.copy(B).multiplyScalar(A),D.distance=C,D.coneCos=Math.cos(O.angle),D.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),D.decay=O.decay,n.spot[_]=D;let E=O.shadow;if(O.map&&(n.spotLightMap[M]=O.map,M++,E.updateMatrices(O),O.castShadow&&j++),n.spotLightMatrix[_]=E.matrix,O.castShadow){let z=e.get(O);z.shadowIntensity=E.intensity,z.shadowBias=E.bias,z.shadowNormalBias=E.normalBias,z.shadowRadius=E.radius,z.shadowMapSize=E.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=L,x++}_++}else if(O.isRectAreaLight){let D=t.get(O);D.color.copy(B).multiplyScalar(A),D.halfWidth.set(O.width*.5,0,0),D.halfHeight.set(0,O.height*.5,0),n.rectArea[T]=D,T++}else if(O.isPointLight){let D=t.get(O);if(D.color.copy(O.color).multiplyScalar(O.intensity),D.distance=O.distance,D.decay=O.decay,O.castShadow){let E=O.shadow,z=e.get(O);z.shadowIntensity=E.intensity,z.shadowBias=E.bias,z.shadowNormalBias=E.normalBias,z.shadowRadius=E.radius,z.shadowMapSize=E.mapSize,z.shadowCameraNear=E.camera.near,z.shadowCameraFar=E.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=O.shadow.matrix,S++}n.point[g]=D,g++}else if(O.isHemisphereLight){let D=t.get(O);D.skyColor.copy(O.color).multiplyScalar(A),D.groundColor.copy(O.groundColor).multiplyScalar(A),n.hemi[v]=D,v++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let b=n.hash;(b.sunLength!==p||b.directionalLength!==m||b.pointLength!==g||b.spotLength!==_||b.rectAreaLength!==T||b.hemiLength!==v||b.numSunShadows!==d||b.numDirectionalShadows!==I||b.numPointShadows!==S||b.numSpotShadows!==x||b.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=m,n.spot.length=_,n.rectArea.length=T,n.point.length=g,n.hemi.length=v,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-j,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=j,b.sunLength=p,b.directionalLength=m,b.pointLength=g,b.spotLength=_,b.rectAreaLength=T,b.hemiLength=v,b.numSunShadows=d,b.numDirectionalShadows=I,b.numPointShadows=S,b.numSpotShadows=x,b.numSpotMaps=M,n.version=Tv++)}function a(c,h){let u=0,f=0,p=0,d=0,y=0,m=0,g=h.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let v=c[_];if(v.isSunLight){let I=n.sun[u];I.direction.setFromMatrixPosition(v.matrixWorld),I.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let I=n.directional[f];I.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),f++}else if(v.isSpotLight){let I=n.spot[d];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let I=n.rectArea[y];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),I.halfWidth.set(v.width*.5,0,0),I.halfHeight.set(0,v.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let I=n.point[p];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(g),p++}else if(v.isHemisphereLight){let I=n.hemi[m];I.direction.setFromMatrixPosition(v.matrixWorld),I.direction.transformDirection(g),m++}}}return{setup:l,setupView:a,state:n}}function a0(i){let t=new Rv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function a(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function Cv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new a0(i),t.set(s,[l])):r>=o.length?(l=new a0(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Pv=`void main() {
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
}`,Lv=[new at(1,0,0),new at(-1,0,0),new at(0,1,0),new at(0,-1,0),new at(0,0,1),new at(0,0,-1)],Dv=[new at(0,-1,0),new at(0,-1,0),new at(0,0,1),new at(0,0,-1),new at(0,-1,0),new at(0,-1,0)],l0=new Be,Va=new at,Tf=new at;function Nv(i,t,e){let n=new Ws,s=new zt,r=new zt,o=new Ke,l=new mc,a=new gc,c={},h=e.maxTextureSize,u={[Js]:Zn,[Zn]:Js,[Ee]:Ee},f=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:Pv,fragmentShader:Iv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new ke;d.setAttribute("position",new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new We(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let g=this.type;this.render=function(S,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===sp&&(Re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let j=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Sr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let O=g!==this.type;O&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(A=>A.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,A=S.length;B<A;B++){let C=S[B],L=C.shadow;if(L===void 0){Re("WebGLShadowMap:",C,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let D=L.getFrameExtents();s.multiply(D),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/D.x),s.x=r.x*D.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/D.y),s.y=r.y*D.y,L.mapSize.y=r.y));let E=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=E,L.map===null||O===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===To){if(C.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Ai(s.x,s.y,{format:tr,type:Ki,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),L.map.texture.name=C.name+".shadowMap",L.map.depthTexture=new Ts(s.x,s.y,fi),L.map.depthTexture.name=C.name+".shadowMapDepth",L.map.depthTexture.format=cs,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Mn,L.map.depthTexture.magFilter=Mn}else C.isPointLight?(L.map=new Xa(s.x),L.map.depthTexture=new da(s.x,ji)):(L.map=new Ai(s.x,s.y),L.map.depthTexture=new Ts(s.x,s.y,ji)),L.map.depthTexture.name=C.name+".shadowMap",L.map.depthTexture.format=cs,this.type===Mr?(L.map.depthTexture.compareFunction=E?df:ff,L.map.depthTexture.minFilter=Sn,L.map.depthTexture.magFilter=Sn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Mn,L.map.depthTexture.magFilter=Mn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let z=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();C.isPointLight!==!0&&L.updateMatrices(C,M);let $=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:M.layers;for(let w=0;w<z;w++){let R=L.getCamera(w);if(C.isPointLight){let U=L.camera,H=L.matrix,F=C.distance||U.far;F!==U.far&&(U.far=F,U.updateProjectionMatrix()),Va.setFromMatrixPosition(C.matrixWorld),U.position.copy(Va),Tf.copy(U.position),Tf.add(Lv[w]),U.up.copy(Dv[w]),U.lookAt(Tf),U.updateMatrixWorld(),H.makeTranslation(-Va.x,-Va.y,-Va.z),l0.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),L._frustum.setFromProjectionMatrix(l0,U.coordinateSystem,U.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,w),i.clear();else{w===0&&(i.setRenderTarget(L.map),i.clear());let U=L.getViewport(w);o.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),k.viewport(o)}n=L.getFrustum(w),v(x,M,R,C,$,this.type)}L.isPointLightShadow!==!0&&this.type===To&&_(L,M),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(j,b,P)};function _(S,x){let M=t.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ai(s.x,s.y,{format:tr,type:Ki}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,M,f,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,M,p,y,null)}function T(S,x,M,j){let b=null,P=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)b=P;else if(b=M.isPointLight===!0?a:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=b.uuid,O=x.uuid,B=c[k];B===void 0&&(B={},c[k]=B);let A=B[O];A===void 0&&(A=b.clone(),B[O]=A,x.addEventListener("dispose",I)),b=A}if(b.visible=x.visible,b.wireframe=x.wireframe,j===To?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:u[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let k=i.properties.get(b);k.light=M}return b}function v(S,x,M,j,b,P){if(S.visible===!1)return;if(S.layers.test(b)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===To)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let B=t.update(S),A=S.material;if(Array.isArray(A)){let C=B.groups;for(let L=0,D=C.length;L<D;L++){let E=C[L],z=A[E.materialIndex];if(z&&z.visible){let $=T(S,z,j,P);S.onBeforeShadow(i,S,x,M,B,$,E),i.renderBufferDirect(M,null,B,$,S,E),S.onAfterShadow(i,S,x,M,B,$,E)}}}else if(A.visible){let C=T(S,A,j,P);S.onBeforeShadow(i,S,x,M,B,C,null),i.renderBufferDirect(M,null,B,C,S,null),S.onAfterShadow(i,S,x,M,B,C,null)}}let O=S.children;for(let B=0,A=O.length;B<A;B++)v(O[B],x,M,j,b,P)}function I(S){S.target.removeEventListener("dispose",I);for(let M in c){let j=c[M],b=S.target.uuid;b in j&&(j[b].dispose(),delete j[b])}}}function Uv(i,t){function e(){let rt=!1,bt=new Ke,Dt=null,Gt=new Ke(0,0,0,0);return{setMask:function(At){Dt!==At&&!rt&&(i.colorMask(At,At,At,At),Dt=At)},setLocked:function(At){rt=At},setClear:function(At,Zt,Qt,kt,ee){ee===!0&&(At*=kt,Zt*=kt,Qt*=kt),bt.set(At,Zt,Qt,kt),Gt.equals(bt)===!1&&(i.clearColor(At,Zt,Qt,kt),Gt.copy(bt))},reset:function(){rt=!1,Dt=null,Gt.set(-1,0,0,0)}}}function n(){let rt=!1,bt=!1,Dt=null,Gt=null,At=null;return{setReversed:function(Zt){if(bt!==Zt){let Qt=t.get("EXT_clip_control");Zt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),bt=Zt;let kt=At;At=null,this.setClear(kt)}},getReversed:function(){return bt},setTest:function(Zt){Zt?K(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(Zt){Dt!==Zt&&!rt&&(i.depthMask(Zt),Dt=Zt)},setFunc:function(Zt){if(bt&&(Zt=Lp[Zt]),Gt!==Zt){switch(Zt){case $l:i.depthFunc(i.NEVER);break;case Zl:i.depthFunc(i.ALWAYS);break;case jl:i.depthFunc(i.LESS);break;case ro:i.depthFunc(i.LEQUAL);break;case Kl:i.depthFunc(i.EQUAL);break;case Jl:i.depthFunc(i.GEQUAL);break;case Ql:i.depthFunc(i.GREATER);break;case tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Gt=Zt}},setLocked:function(Zt){rt=Zt},setClear:function(Zt){At!==Zt&&(At=Zt,bt&&(Zt=1-Zt),i.clearDepth(Zt))},reset:function(){rt=!1,Dt=null,Gt=null,At=null,bt=!1}}}function s(){let rt=!1,bt=null,Dt=null,Gt=null,At=null,Zt=null,Qt=null,kt=null,ee=null;return{setTest:function(ne){rt||(ne?K(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(ne){bt!==ne&&!rt&&(i.stencilMask(ne),bt=ne)},setFunc:function(ne,Et,Ot){(Dt!==ne||Gt!==Et||At!==Ot)&&(i.stencilFunc(ne,Et,Ot),Dt=ne,Gt=Et,At=Ot)},setOp:function(ne,Et,Ot){(Zt!==ne||Qt!==Et||kt!==Ot)&&(i.stencilOp(ne,Et,Ot),Zt=ne,Qt=Et,kt=Ot)},setLocked:function(ne){rt=ne},setClear:function(ne){ee!==ne&&(i.clearStencil(ne),ee=ne)},reset:function(){rt=!1,bt=null,Dt=null,Gt=null,At=null,Zt=null,Qt=null,kt=null,ee=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],y=null,m=!1,g=null,_=null,T=null,v=null,I=null,S=null,x=null,M=new oe(0,0,0),j=0,b=!1,P=null,k=null,O=null,B=null,A=null,C=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,D=0,E=i.getParameter(i.VERSION);E.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(E)[1]),L=D>=1):E.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),L=D>=2);let z=null,$={},w=i.getParameter(i.SCISSOR_BOX),R=i.getParameter(i.VIEWPORT),U=new Ke().fromArray(w),H=new Ke().fromArray(R);function F(rt,bt,Dt,Gt){let At=new Uint8Array(4),Zt=i.createTexture();i.bindTexture(rt,Zt),i.texParameteri(rt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(rt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<Dt;Qt++)rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,Gt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(bt+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Zt}let W={};W[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),K(i.DEPTH_TEST),o.setFunc(ro),st(!1),q(Wu),K(i.CULL_FACE),N(Sr);function K(rt){h[rt]!==!0&&(i.enable(rt),h[rt]=!0)}function ht(rt){h[rt]!==!1&&(i.disable(rt),h[rt]=!1)}function gt(rt,bt){return rt===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===bt&&f[i.READ_FRAMEBUFFER]===bt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,bt),f[i.DRAW_FRAMEBUFFER]=bt,f[i.READ_FRAMEBUFFER]=bt,!0):f[rt]===bt?!1:(i.bindFramebuffer(rt,bt),f[rt]=bt,!0)}function pt(rt){return rt===i.FRAMEBUFFER&&(rt=i.DRAW_FRAMEBUFFER),f[rt]||null}function Mt(rt,bt){let Dt=d,Gt=!1;if(rt){Dt=p.get(bt),Dt===void 0&&(Dt=[],p.set(bt,Dt));let At=rt.textures;if(Dt.length!==At.length||Dt[0]!==i.COLOR_ATTACHMENT0){for(let Zt=0,Qt=At.length;Zt<Qt;Zt++)Dt[Zt]=i.COLOR_ATTACHMENT0+Zt;Dt.length=At.length,Gt=!0}}else Dt[0]!==i.BACK&&(Dt[0]=i.BACK,Gt=!0);Gt&&i.drawBuffers(Dt)}function ft(rt){return y!==rt?(i.useProgram(rt),y=rt,!0):!1}let Q={[wr]:i.FUNC_ADD,[rp]:i.FUNC_SUBTRACT,[op]:i.FUNC_REVERSE_SUBTRACT};Q[ap]=i.MIN,Q[lp]=i.MAX;let Z={[Cc]:i.ZERO,[Pc]:i.ONE,[cp]:i.SRC_COLOR,[Yu]:i.SRC_ALPHA,[mp]:i.SRC_ALPHA_SATURATE,[dp]:i.DST_COLOR,[up]:i.DST_ALPHA,[hp]:i.ONE_MINUS_SRC_COLOR,[$u]:i.ONE_MINUS_SRC_ALPHA,[pp]:i.ONE_MINUS_DST_COLOR,[fp]:i.ONE_MINUS_DST_ALPHA,[gp]:i.CONSTANT_COLOR,[xp]:i.ONE_MINUS_CONSTANT_COLOR,[Ic]:i.CONSTANT_ALPHA,[Lc]:i.ONE_MINUS_CONSTANT_ALPHA};function N(rt,bt,Dt,Gt,At,Zt,Qt,kt,ee,ne){if(rt===Sr){m===!0&&(ht(i.BLEND),m=!1);return}if(m===!1&&(K(i.BLEND),m=!0),rt!==Rc){if(rt!==g||ne!==b){if((_!==wr||I!==wr)&&(i.blendEquation(i.FUNC_ADD),_=wr,I=wr),ne)switch(rt){case Ao:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFunc(i.ONE,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ae("WebGLState: Invalid blending: ",rt);break}else switch(rt){case Ao:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xu:Ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qu:Ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ae("WebGLState: Invalid blending: ",rt);break}T=null,v=null,S=null,x=null,M.set(0,0,0),j=0,g=rt,b=ne}return}At=At||bt,Zt=Zt||Dt,Qt=Qt||Gt,(bt!==_||At!==I)&&(i.blendEquationSeparate(Q[bt],Q[At]),_=bt,I=At),(Dt!==T||Gt!==v||Zt!==S||Qt!==x)&&(i.blendFuncSeparate(Z[Dt],Z[Gt],Z[Zt],Z[Qt]),T=Dt,v=Gt,S=Zt,x=Qt),(kt.equals(M)===!1||ee!==j)&&(i.blendColor(kt.r,kt.g,kt.b,ee),M.copy(kt),j=ee),g=rt,b=!1}function G(rt,bt){rt.side===Ee?ht(i.CULL_FACE):K(i.CULL_FACE);let Dt=rt.side===Zn;bt&&(Dt=!Dt),st(Dt),rt.blending===Ao&&rt.transparent===!1?N(Sr):N(rt.blending,rt.blendEquation,rt.blendSrc,rt.blendDst,rt.blendEquationAlpha,rt.blendSrcAlpha,rt.blendDstAlpha,rt.blendColor,rt.blendAlpha,rt.premultipliedAlpha),o.setFunc(rt.depthFunc),o.setTest(rt.depthTest),o.setMask(rt.depthWrite),r.setMask(rt.colorWrite);let Gt=rt.stencilWrite;l.setTest(Gt),Gt&&(l.setMask(rt.stencilWriteMask),l.setFunc(rt.stencilFunc,rt.stencilRef,rt.stencilFuncMask),l.setOp(rt.stencilFail,rt.stencilZFail,rt.stencilZPass)),lt(rt.polygonOffset,rt.polygonOffsetFactor,rt.polygonOffsetUnits),rt.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(rt){P!==rt&&(rt?i.frontFace(i.CW):i.frontFace(i.CCW),P=rt)}function q(rt){rt!==np?(K(i.CULL_FACE),rt!==k&&(rt===Wu?i.cullFace(i.BACK):rt===ip?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),k=rt}function et(rt){rt!==O&&(L&&i.lineWidth(rt),O=rt)}function lt(rt,bt,Dt){rt?(K(i.POLYGON_OFFSET_FILL),(B!==bt||A!==Dt)&&(B=bt,A=Dt,o.getReversed()&&(bt=-bt,Dt=-Dt),i.polygonOffset(bt,Dt))):ht(i.POLYGON_OFFSET_FILL)}function xt(rt){rt?K(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function mt(rt){rt===void 0&&(rt=i.TEXTURE0+C-1),z!==rt&&(i.activeTexture(rt),z=rt)}function tt(rt,bt,Dt){Dt===void 0&&(z===null?Dt=i.TEXTURE0+C-1:Dt=z);let Gt=$[Dt];Gt===void 0&&(Gt={type:void 0,texture:void 0},$[Dt]=Gt),(Gt.type!==rt||Gt.texture!==bt)&&(z!==Dt&&(i.activeTexture(Dt),z=Dt),i.bindTexture(rt,bt||W[rt]),Gt.type=rt,Gt.texture=bt)}function Ht(){let rt=$[z];rt!==void 0&&rt.type!==void 0&&(i.bindTexture(rt.type,null),rt.type=void 0,rt.texture=void 0)}function Pt(){try{i.compressedTexImage2D(...arguments)}catch(rt){Ae("WebGLState:",rt)}}function Lt(){try{i.compressedTexImage3D(...arguments)}catch(rt){Ae("WebGLState:",rt)}}function Ft(){try{i.texSubImage2D(...arguments)}catch(rt){Ae("WebGLState:",rt)}}function Yt(){try{i.texSubImage3D(...arguments)}catch(rt){Ae("WebGLState:",rt)}}function Wt(){try{i.compressedTexSubImage2D(...arguments)}catch(rt){Ae("WebGLState:",rt)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(rt){Ae("WebGLState:",rt)}}function it(){try{i.texStorage2D(...arguments)}catch(rt){Ae("WebGLState:",rt)}}function V(){try{i.texStorage3D(...arguments)}catch(rt){Ae("WebGLState:",rt)}}function ot(){try{i.texImage2D(...arguments)}catch(rt){Ae("WebGLState:",rt)}}function X(){try{i.texImage3D(...arguments)}catch(rt){Ae("WebGLState:",rt)}}function J(rt){return u[rt]!==void 0?u[rt]:i.getParameter(rt)}function dt(rt,bt){u[rt]!==bt&&(i.pixelStorei(rt,bt),u[rt]=bt)}function ut(rt){U.equals(rt)===!1&&(i.scissor(rt.x,rt.y,rt.z,rt.w),U.copy(rt))}function ct(rt){H.equals(rt)===!1&&(i.viewport(rt.x,rt.y,rt.z,rt.w),H.copy(rt))}function _t(rt,bt){let Dt=c.get(bt);Dt===void 0&&(Dt=new WeakMap,c.set(bt,Dt));let Gt=Dt.get(rt);Gt===void 0&&(Gt=i.getUniformBlockIndex(bt,rt.name),i.uniformBlockBinding(bt,Gt,Gt),Dt.set(rt,Gt))}function vt(rt,bt,Dt){let At=c.get(bt).get(rt);a[At]!==Dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,Dt),a[At]=Dt)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},z=null,$={},f={},a={},p=new WeakMap,d=[],y=null,m=!1,g=null,_=null,T=null,v=null,I=null,S=null,x=null,M=new oe(0,0,0),j=0,b=!1,P=null,k=null,O=null,B=null,A=null,U.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:K,disable:ht,bindFramebuffer:gt,getBoundFramebuffer:pt,drawBuffers:Mt,useProgram:ft,setBlending:N,setMaterial:G,setFlipSided:st,setCullFace:q,setLineWidth:et,setPolygonOffset:lt,setScissorTest:xt,activeTexture:mt,bindTexture:tt,unbindTexture:Ht,compressedTexImage2D:Pt,compressedTexImage3D:Lt,texImage2D:ot,texImage3D:X,pixelStorei:dt,getParameter:J,updateUBOMapping:_t,uniformBlockBinding:vt,texStorage2D:it,texStorage3D:V,texSubImage2D:Ft,texSubImage3D:Yt,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Jt,scissor:ut,viewport:ct,reset:It}}function Ov(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,y=new FinalizationRegistry(it=>d.delete(it)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(it,V){return m?new OffscreenCanvas(it,V):ao("canvas")}function _(it,V,ot){let X=1,J=Jt(it);if((J.width>ot||J.height>ot)&&(X=ot/Math.max(J.width,J.height)),X<1)if(typeof HTMLImageElement<"u"&&it instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&it instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&it instanceof ImageBitmap||typeof VideoFrame<"u"&&it instanceof VideoFrame){let dt=Math.floor(X*J.width),ut=Math.floor(X*J.height);f===void 0&&(f=g(dt,ut));let ct=V?g(dt,ut):f;return ct.width=dt,ct.height=ut,ct.getContext("2d").drawImage(it,0,0,dt,ut),Re("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+dt+"x"+ut+")."),ct}else return"data"in it&&Re("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),it;return it}function T(it){return it.type===fi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:it.generateMipmaps}function v(it){i.generateMipmap(it)}function I(it){return it.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:it.isWebGL3DRenderTarget?i.TEXTURE_3D:it.isWebGLArrayRenderTarget||it.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(it,V,ot,X,J,dt=!1){if(it!==null){if(i[it]!==void 0)return i[it];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+it+"'")}let ut;X&&(ut=t.get("EXT_texture_norm16"),ut||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=V;if(V===i.RED&&(ot===i.FLOAT&&(ct=i.R32F),ot===i.HALF_FLOAT&&(ct=i.R16F),ot===i.UNSIGNED_BYTE&&(ct=i.R8),ot===i.UNSIGNED_SHORT&&ut&&(ct=ut.R16_EXT),ot===i.SHORT&&ut&&(ct=ut.R16_SNORM_EXT)),V===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ct=i.R8UI),ot===i.UNSIGNED_SHORT&&(ct=i.R16UI),ot===i.UNSIGNED_INT&&(ct=i.R32UI),ot===i.BYTE&&(ct=i.R8I),ot===i.SHORT&&(ct=i.R16I),ot===i.INT&&(ct=i.R32I)),V===i.RG&&(ot===i.FLOAT&&(ct=i.RG32F),ot===i.HALF_FLOAT&&(ct=i.RG16F),ot===i.UNSIGNED_BYTE&&(ct=i.RG8),ot===i.UNSIGNED_SHORT&&ut&&(ct=ut.RG16_EXT),ot===i.SHORT&&ut&&(ct=ut.RG16_SNORM_EXT)),V===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ct=i.RG8UI),ot===i.UNSIGNED_SHORT&&(ct=i.RG16UI),ot===i.UNSIGNED_INT&&(ct=i.RG32UI),ot===i.BYTE&&(ct=i.RG8I),ot===i.SHORT&&(ct=i.RG16I),ot===i.INT&&(ct=i.RG32I)),V===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),ot===i.UNSIGNED_INT&&(ct=i.RGB32UI),ot===i.BYTE&&(ct=i.RGB8I),ot===i.SHORT&&(ct=i.RGB16I),ot===i.INT&&(ct=i.RGB32I)),V===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),ot===i.UNSIGNED_INT&&(ct=i.RGBA32UI),ot===i.BYTE&&(ct=i.RGBA8I),ot===i.SHORT&&(ct=i.RGBA16I),ot===i.INT&&(ct=i.RGBA32I)),V===i.RGB&&(ot===i.UNSIGNED_SHORT&&ut&&(ct=ut.RGB16_EXT),ot===i.SHORT&&ut&&(ct=ut.RGB16_SNORM_EXT),ot===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),V===i.RGBA){let _t=dt?oa:Ye.getTransfer(J);ot===i.FLOAT&&(ct=i.RGBA32F),ot===i.HALF_FLOAT&&(ct=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(ct=_t===nn?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT&&ut&&(ct=ut.RGBA16_EXT),ot===i.SHORT&&ut&&(ct=ut.RGBA16_SNORM_EXT),ot===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function x(it,V){let ot;return it?V===null||V===ji||V===Tr?ot=i.DEPTH24_STENCIL8:V===fi?ot=i.DEPTH32F_STENCIL8:V===Ro&&(ot=i.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):V===null||V===ji||V===Tr?ot=i.DEPTH_COMPONENT24:V===fi?ot=i.DEPTH_COMPONENT32F:V===Ro&&(ot=i.DEPTH_COMPONENT16),ot}function M(it,V){return T(it)===!0||it.isFramebufferTexture&&it.minFilter!==Mn&&it.minFilter!==Sn?Math.log2(Math.max(V.width,V.height))+1:it.mipmaps.length>0?it.mipmaps.length:it.isCompressedTexture&&Array.isArray(it.image)?V.mipmaps.length:1}function j(it){let V=new WeakRef(it);n.get(it).__ref=V,d.add(V),y.register(it,V,V)}function b(it){let V=n.get(it).__ref;V!==void 0&&(d.delete(V),y.unregister(V))}function P(it){O(it.target)}function k(it){B(it.target)}function O(it){it.removeEventListener("dispose",P),b(it),C(it),it.isVideoTexture&&h.delete(it),it.isHTMLTexture&&u.delete(it)}function B(it){it.removeEventListener("dispose",k),b(it),D(it)}function A(){for(let it of d){let V=it.deref();V!==void 0&&(V.isRenderTarget===!0?B(V):O(V))}d.clear(),u.clear()}function C(it){let V=n.get(it);if(V.__webglInit===void 0)return;let ot=it.source,X=p.get(ot);if(X){let J=X[V.__cacheKey];J.usedTimes--,J.usedTimes===0&&L(it),Object.keys(X).length===0&&p.delete(ot)}n.remove(it)}function L(it){let V=n.get(it);i.deleteTexture(V.__webglTexture);let ot=it.source,X=p.get(ot);delete X[V.__cacheKey],o.memory.textures--}function D(it){let V=n.get(it);V.__depthDisposeCallback&&V.__depthDisposeCallback();let ot=it.depthTexture;if(ot&&ot.renderTarget===it&&O(ot),it.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(V.__webglFramebuffer[J]))for(let dt=0;dt<V.__webglFramebuffer[J].length;dt++)i.deleteFramebuffer(V.__webglFramebuffer[J][dt]);else i.deleteFramebuffer(V.__webglFramebuffer[J]);V.__webglDepthbuffer&&i.deleteRenderbuffer(V.__webglDepthbuffer[J])}else{if(Array.isArray(V.__webglFramebuffer))for(let J=0;J<V.__webglFramebuffer.length;J++)i.deleteFramebuffer(V.__webglFramebuffer[J]);else i.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&i.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&i.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let J=0;J<V.__webglColorRenderbuffer.length;J++)V.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(V.__webglColorRenderbuffer[J]);V.__webglDepthRenderbuffer&&i.deleteRenderbuffer(V.__webglDepthRenderbuffer)}let X=it.textures;for(let J=0,dt=X.length;J<dt;J++){let ut=n.get(X[J]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(X[J])}n.remove(it)}let E=0;function z(){E=0}function $(){return E}function w(it){E=it}function R(){let it=E;return it>=s.maxTextures&&Re("WebGLTextures: Trying to use "+(it+1)+" texture units while this GPU supports only "+s.maxTextures),E+=1,it}function U(it){let V=[];return V.push(it.wrapS),V.push(it.wrapT),V.push(it.wrapR||0),V.push(it.magFilter),V.push(it.minFilter),V.push(it.anisotropy),V.push(it.internalFormat),V.push(it.format),V.push(it.type),V.push(it.generateMipmaps),V.push(it.mipmapsAutoUpdate),V.push(it.premultiplyAlpha),V.push(it.flipY),V.push(it.unpackAlignment),V.push(it.colorSpace),V.join()}function H(it,V){let ot=n.get(it);if(it.isVideoTexture&&Yt(it),it.isRenderTargetTexture===!1&&it.isExternalTexture!==!0&&it.version>0&&ot.__version!==it.version){let X=it.image;if(X===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{N(ot,it,V);return}}else it.isExternalTexture&&(ot.__webglTexture=it.sourceTexture?it.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+V)}function F(it,V){let ot=n.get(it);if(it.isRenderTargetTexture===!1&&it.version>0&&ot.__version!==it.version){N(ot,it,V);return}else it.isExternalTexture&&(ot.__webglTexture=it.sourceTexture?it.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+V)}function W(it,V){let ot=n.get(it);if(it.isRenderTargetTexture===!1&&it.version>0&&ot.__version!==it.version){N(ot,it,V);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+V)}function K(it,V){let ot=n.get(it);if(it.version>0&&ot.__version!==it.version){G(ot,it,V);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+V)}let ht={[Rn]:i.REPEAT,[os]:i.CLAMP_TO_EDGE,[ec]:i.MIRRORED_REPEAT},gt={[Mn]:i.NEAREST,[Dc]:i.NEAREST_MIPMAP_NEAREST,[rf]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[vp]:i.LINEAR_MIPMAP_NEAREST,[Er]:i.LINEAR_MIPMAP_LINEAR},pt={[wp]:i.NEVER,[pf]:i.ALWAYS,[Ep]:i.LESS,[ff]:i.LEQUAL,[Tp]:i.EQUAL,[df]:i.GEQUAL,[Ap]:i.GREATER,[Rp]:i.NOTEQUAL};function Mt(it,V){let ot=V.magFilter,X=V.minFilter;if(V.type===fi&&V.format!==cs&&V.format!==ds&&t.has("OES_texture_float_linear")===!1&&((ot!==Mn||X!==Mn&&X!==Dc)&&as("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ot=Mn,X=X!==Mn&&X!==Sn&&V.mipmaps.length>0?Dc:Mn),i.texParameteri(it,i.TEXTURE_WRAP_S,ht[V.wrapS]),i.texParameteri(it,i.TEXTURE_WRAP_T,ht[V.wrapT]),(it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY)&&i.texParameteri(it,i.TEXTURE_WRAP_R,ht[V.wrapR]),i.texParameteri(it,i.TEXTURE_MAG_FILTER,gt[ot]),i.texParameteri(it,i.TEXTURE_MIN_FILTER,gt[X]),V.compareFunction&&(i.texParameteri(it,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(it,i.TEXTURE_COMPARE_FUNC,pt[V.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(V.magFilter===Mn||V.minFilter!==rf&&V.minFilter!==Er||V.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(V.anisotropy>1||n.get(V).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(it,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(V.anisotropy,s.getMaxAnisotropy())),n.get(V).__currentAnisotropy=V.anisotropy}}}function ft(it,V){let ot=!1;it.__webglInit===void 0&&(it.__webglInit=!0,V.addEventListener("dispose",P),j(V));let X=V.source,J=p.get(X);J===void 0&&(J={},p.set(X,J));let dt=U(V);if(dt!==it.__cacheKey){J[dt]===void 0&&(J[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ot=!0),J[dt].usedTimes++;let ut=J[it.__cacheKey];ut!==void 0&&(J[it.__cacheKey].usedTimes--,ut.usedTimes===0&&L(V)),it.__cacheKey=dt,it.__webglTexture=J[dt].texture}return ot}function Q(it,V,ot){return Math.floor(Math.floor(it/ot)/V)}function Z(it,V,ot,X){let dt=it.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,V.width,V.height,ot,X,V.data);else{dt.sort((It,rt)=>It.start-rt.start);let ut=0;for(let It=1;It<dt.length;It++){let rt=dt[ut],bt=dt[It],Dt=rt.start+rt.count,Gt=Q(bt.start,V.width,4),At=Q(rt.start,V.width,4);bt.start<=Dt+1&&Gt===At&&Q(bt.start+bt.count-1,V.width,4)===Gt?rt.count=Math.max(rt.count,bt.start+bt.count-rt.start):(++ut,dt[ut]=bt)}dt.length=ut+1;let ct=e.getParameter(i.UNPACK_ROW_LENGTH),_t=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,V.width);for(let It=0,rt=dt.length;It<rt;It++){let bt=dt[It],Dt=Math.floor(bt.start/4),Gt=Math.ceil(bt.count/4),At=Dt%V.width,Zt=Math.floor(Dt/V.width),Qt=Gt,kt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(i.TEXTURE_2D,0,At,Zt,Qt,kt,ot,X,V.data)}it.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function N(it,V,ot){let X=i.TEXTURE_2D;(V.isDataArrayTexture||V.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),V.isData3DTexture&&(X=i.TEXTURE_3D);let J=ft(it,V),dt=V.source;e.bindTexture(X,it.__webglTexture,i.TEXTURE0+ot);let ut=n.get(dt);if(dt.version!==ut.__version||J===!0){if(e.activeTexture(i.TEXTURE0+ot),(typeof ImageBitmap<"u"&&V.image instanceof ImageBitmap)===!1){let kt=Ye.getPrimaries(Ye.workingColorSpace),ee=V.colorSpace===Is?null:Ye.getPrimaries(V.colorSpace),ne=V.colorSpace===Is||kt===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,V.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(i.UNPACK_ALIGNMENT,V.unpackAlignment);let _t=_(V.image,!1,s.maxTextureSize);_t=Wt(V,_t);let vt=r.convert(V.format,V.colorSpace),It=r.convert(V.type),rt=S(V.internalFormat,vt,It,V.normalized,V.colorSpace,V.isVideoTexture);Mt(X,V);let bt,Dt=V.mipmaps,Gt=V.isVideoTexture!==!0,At=ut.__version===void 0||J===!0,Zt=dt.dataReady,Qt=M(V,_t);if(V.isDepthTexture)rt=x(V.format===ds,V.type),At&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,rt,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,rt,_t.width,_t.height,0,vt,It,null));else if(V.isDataTexture)if(Dt.length>0){Gt&&At&&e.texStorage2D(i.TEXTURE_2D,Qt,rt,Dt[0].width,Dt[0].height);for(let kt=0,ee=Dt.length;kt<ee;kt++)bt=Dt[kt],Gt?Zt&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,bt.width,bt.height,vt,It,bt.data):e.texImage2D(i.TEXTURE_2D,kt,rt,bt.width,bt.height,0,vt,It,bt.data);V.generateMipmaps=!1}else Gt?(At&&e.texStorage2D(i.TEXTURE_2D,Qt,rt,_t.width,_t.height),Zt&&Z(V,_t,vt,It)):e.texImage2D(i.TEXTURE_2D,0,rt,_t.width,_t.height,0,vt,It,_t.data);else if(V.isCompressedTexture)if(V.isCompressedArrayTexture){Gt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,rt,Dt[0].width,Dt[0].height,_t.depth);for(let kt=0,ee=Dt.length;kt<ee;kt++)if(bt=Dt[kt],V.format!==Ji)if(vt!==null)if(Gt){if(Zt)if(V.layerUpdates.size>0){let ne=wf(bt.width,bt.height,V.format,V.type);for(let Et of V.layerUpdates){let Ot=bt.data.subarray(Et*ne/bt.data.BYTES_PER_ELEMENT,(Et+1)*ne/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,Et,bt.width,bt.height,1,vt,Ot)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,0,bt.width,bt.height,_t.depth,vt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,kt,rt,bt.width,bt.height,_t.depth,0,bt.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?Zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,0,bt.width,bt.height,_t.depth,vt,It,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,kt,rt,bt.width,bt.height,_t.depth,0,vt,It,bt.data);V.layerUpdates.size>0&&V.clearLayerUpdates()}else{Gt&&At&&e.texStorage2D(i.TEXTURE_2D,Qt,rt,Dt[0].width,Dt[0].height);for(let kt=0,ee=Dt.length;kt<ee;kt++)bt=Dt[kt],V.format!==Ji?vt!==null?Gt?Zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,kt,0,0,bt.width,bt.height,vt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,kt,rt,bt.width,bt.height,0,bt.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?Zt&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,bt.width,bt.height,vt,It,bt.data):e.texImage2D(i.TEXTURE_2D,kt,rt,bt.width,bt.height,0,vt,It,bt.data)}else if(V.isDataArrayTexture)if(Gt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,rt,_t.width,_t.height,_t.depth),Zt)if(V.layerUpdates.size>0){let kt=wf(_t.width,_t.height,V.format,V.type);for(let ee of V.layerUpdates){let ne=_t.data.subarray(ee*kt/_t.data.BYTES_PER_ELEMENT,(ee+1)*kt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,_t.width,_t.height,1,vt,It,ne)}V.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,vt,It,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,_t.width,_t.height,_t.depth,0,vt,It,_t.data);else if(V.isData3DTexture)Gt?(At&&e.texStorage3D(i.TEXTURE_3D,Qt,rt,_t.width,_t.height,_t.depth),Zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,vt,It,_t.data)):e.texImage3D(i.TEXTURE_3D,0,rt,_t.width,_t.height,_t.depth,0,vt,It,_t.data);else if(V.isFramebufferTexture){if(At)if(Gt)e.texStorage2D(i.TEXTURE_2D,Qt,rt,_t.width,_t.height);else{let kt=_t.width,ee=_t.height;for(let ne=0;ne<Qt;ne++)e.texImage2D(i.TEXTURE_2D,ne,rt,kt,ee,0,vt,It,null),kt>>=1,ee>>=1}}else if(V.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let kt=i.canvas;if(kt.getAttribute("content")!=="drawable"&&kt.setAttribute("content","drawable"),_t.hasAttribute("drawable")||_t.setAttribute("drawable",""),_t.parentNode!==kt){kt.appendChild(_t),u.add(V),kt.onpaint=Ot=>{let he=Ot.changedElements;for(let Kt of u)he.includes(Kt.image)&&(Kt.needsUpdate=!0)},kt.requestPaint();return}let ee;try{ee=kt.getElementImageDefaultSize(_t)}catch(Ot){if(Ot.name!=="InvalidStateError")throw Ot;kt.requestPaint();return}let ne=Math.ceil(ee.width),Et=Math.ceil(ee.height);if(ne===0||Et===0)return;(At||it.__width!==ne||it.__height!==Et)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ne,Et,0,i.RGBA,i.UNSIGNED_BYTE,null),it.__width=ne,it.__height=Et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,_t,{width:ne,height:Et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Dt.length>0){if(Gt&&At){let kt=Jt(Dt[0]);e.texStorage2D(i.TEXTURE_2D,Qt,rt,kt.width,kt.height)}for(let kt=0,ee=Dt.length;kt<ee;kt++)bt=Dt[kt],Gt?Zt&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,vt,It,bt):e.texImage2D(i.TEXTURE_2D,kt,rt,vt,It,bt);V.generateMipmaps=!1}else if(Gt){if(At){let kt=Jt(_t);e.texStorage2D(i.TEXTURE_2D,Qt,rt,kt.width,kt.height)}Zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,It,_t)}else e.texImage2D(i.TEXTURE_2D,0,rt,vt,It,_t);T(V)&&V.mipmapsAutoUpdate===!0&&v(X),ut.__version=dt.version,V.onUpdate&&V.onUpdate(V)}it.__version=V.version}function G(it,V,ot){if(V.image.length!==6)return;let X=ft(it,V),J=V.source;e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+ot);let dt=n.get(J);if(J.version!==dt.__version||X===!0){e.activeTexture(i.TEXTURE0+ot);let ut=Ye.getPrimaries(Ye.workingColorSpace),ct=V.colorSpace===Is?null:Ye.getPrimaries(V.colorSpace),_t=V.colorSpace===Is||ut===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,V.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,V.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let vt=V.isCompressedTexture||V.image[0].isCompressedTexture,It=V.image[0]&&V.image[0].isDataTexture,rt=[];for(let Et=0;Et<6;Et++)!vt&&!It?rt[Et]=_(V.image[Et],!0,s.maxCubemapSize):rt[Et]=It?V.image[Et].image:V.image[Et],rt[Et]=Wt(V,rt[Et]);let bt=rt[0],Dt=r.convert(V.format,V.colorSpace),Gt=r.convert(V.type),At=S(V.internalFormat,Dt,Gt,V.normalized,V.colorSpace),Zt=V.isVideoTexture!==!0,Qt=dt.__version===void 0||X===!0,kt=J.dataReady,ee=M(V,bt);Mt(i.TEXTURE_CUBE_MAP,V);let ne;if(V.isDepthTexture){if(At=x(V.format===ds,V.type),Qt)if(Zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,bt.width,bt.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,At,bt.width,bt.height,0,Dt,Gt,null)}else if(vt){Zt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,At,bt.width,bt.height);for(let Et=0;Et<6;Et++){ne=rt[Et].mipmaps;for(let Ot=0;Ot<ne.length;Ot++){let he=ne[Ot];V.format!==Ji?Dt!==null?Zt?kt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ot,0,0,he.width,he.height,Dt,he.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ot,At,he.width,he.height,0,he.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ot,0,0,he.width,he.height,Dt,Gt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ot,At,he.width,he.height,0,Dt,Gt,he.data)}}}else{if(ne=V.mipmaps,Zt&&Qt){ne.length>0&&ee++;let Et=Jt(rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,At,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(It){Zt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,rt[Et].width,rt[Et].height,Dt,Gt,rt[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,At,rt[Et].width,rt[Et].height,0,Dt,Gt,rt[Et].data);for(let Ot=0;Ot<ne.length;Ot++){let Kt=ne[Ot].image[Et].image;Zt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ot+1,0,0,Kt.width,Kt.height,Dt,Gt,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ot+1,At,Kt.width,Kt.height,0,Dt,Gt,Kt.data)}}else{Zt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Dt,Gt,rt[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,At,Dt,Gt,rt[Et]);for(let Ot=0;Ot<ne.length;Ot++){let he=ne[Ot];Zt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ot+1,0,0,Dt,Gt,he.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ot+1,At,Dt,Gt,he.image[Et])}}}T(V)&&V.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),dt.__version=J.version,V.onUpdate&&V.onUpdate(V)}it.__version=V.version}function st(it,V,ot,X,J,dt){let ut=r.convert(ot.format,ot.colorSpace),ct=r.convert(ot.type),_t=S(ot.internalFormat,ut,ct,ot.normalized,ot.colorSpace),vt=n.get(V),It=n.get(ot);if(It.__renderTarget=V,!vt.__hasExternalTextures){let rt=Math.max(1,V.width>>dt),bt=Math.max(1,V.height>>dt);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,dt,_t,rt,bt,V.depth,0,ut,ct,null):e.texImage2D(J,dt,_t,rt,bt,0,ut,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,it),Ft(V)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,J,It.__webglTexture,0,Lt(V)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,J,It.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function q(it,V,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,it),V.depthBuffer){let X=V.depthTexture,J=X&&X.isDepthTexture?X.type:null,dt=x(V.stencilBuffer,J),ut=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ft(V)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(V),dt,V.width,V.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(V),dt,V.width,V.height):i.renderbufferStorage(i.RENDERBUFFER,dt,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,it)}else{let X=V.textures;for(let J=0;J<X.length;J++){let dt=X[J],ut=r.convert(dt.format,dt.colorSpace),ct=r.convert(dt.type),_t=S(dt.internalFormat,ut,ct,dt.normalized,dt.colorSpace);Ft(V)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(V),_t,V.width,V.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(V),_t,V.width,V.height):i.renderbufferStorage(i.RENDERBUFFER,_t,V.width,V.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(it,V,ot){let X=V.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,it),!(V.depthTexture&&V.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(V.depthTexture);J.__renderTarget=V;let dt=X?V.depthTexture.image[0]:V.depthTexture.image;(!J.__webglTexture||dt.width!==V.width||dt.height!==V.height)&&(dt.width=V.width,dt.height=V.height,V.depthTexture.needsUpdate=!0),X?K(V.depthTexture,0):H(V.depthTexture,0);let ut=J.__webglTexture,ct=Lt(V),_t=X?i.TEXTURE_CUBE_MAP_POSITIVE_X+ot:i.TEXTURE_2D,vt=V.depthTexture.format===ds?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(V.depthTexture.format===cs)Ft(V)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,_t,ut,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,vt,_t,ut,0);else if(V.depthTexture.format===ds)Ft(V)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,_t,ut,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,vt,_t,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(it){let V=n.get(it),ot=it.isWebGLCubeRenderTarget===!0;if(V.__boundDepthTexture!==it.depthTexture){let X=it.depthTexture;if(V.__depthDisposeCallback&&V.__depthDisposeCallback(),X){let J=()=>{delete V.__boundDepthTexture,delete V.__depthDisposeCallback,X.removeEventListener("dispose",J)};X.addEventListener("dispose",J),V.__depthDisposeCallback=J}V.__boundDepthTexture=X}if(it.depthTexture&&!V.__autoAllocateDepthBuffer)if(ot)for(let X=0;X<6;X++)et(V.__webglFramebuffer[X],it,X);else it.texture.mipmaps.length>0?et(V.__webglFramebuffer[0],it,0):et(V.__webglFramebuffer,it,0);else if(ot){V.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer[X]),V.__webglDepthbuffer[X]===void 0)V.__webglDepthbuffer[X]=i.createRenderbuffer(),q(V.__webglDepthbuffer[X],it,!1);else{let J=it.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=V.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,dt)}}else if(it.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),V.__webglDepthbuffer===void 0)V.__webglDepthbuffer=i.createRenderbuffer(),q(V.__webglDepthbuffer,it,!1);else{let J=it.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=V.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(it,V,ot){let X=n.get(it);V!==void 0&&st(X.__webglFramebuffer,it,it.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&lt(it)}function mt(it){let V=it.texture,ot=n.get(it),X=n.get(V);it.addEventListener("dispose",k),j(it);let J=it.textures,dt=it.isWebGLCubeRenderTarget===!0,ut=J.length>1;if(ut||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=V.version,o.memory.textures++),dt){ot.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(V.mipmaps.length>0){ot.__webglFramebuffer[ct]=[];for(let _t=0;_t<V.mipmaps.length;_t++)ot.__webglFramebuffer[ct][_t]=i.createFramebuffer()}else ot.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(V.mipmaps.length>0){ot.__webglFramebuffer=[];for(let ct=0;ct<V.mipmaps.length;ct++)ot.__webglFramebuffer[ct]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(ut)for(let ct=0,_t=J.length;ct<_t;ct++){let vt=n.get(J[ct]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(it.samples>0&&Ft(it)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let ct=0;ct<J.length;ct++){let _t=J[ct];ot.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[ct]);let vt=r.convert(_t.format,_t.colorSpace),It=r.convert(_t.type),rt=S(_t.internalFormat,vt,It,_t.normalized,_t.colorSpace,it.isXRRenderTarget===!0),bt=Lt(it);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,rt,it.width,it.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ot.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),it.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),q(ot.__webglDepthRenderbuffer,it,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,V);for(let ct=0;ct<6;ct++)if(V.mipmaps.length>0)for(let _t=0;_t<V.mipmaps.length;_t++)st(ot.__webglFramebuffer[ct][_t],it,V,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,_t);else st(ot.__webglFramebuffer[ct],it,V,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);T(V)?v(i.TEXTURE_CUBE_MAP):V.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,V.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let ct=0,_t=J.length;ct<_t;ct++){let vt=J[ct],It=n.get(vt),rt=i.TEXTURE_2D;(it.isWebGL3DRenderTarget||it.isWebGLArrayRenderTarget)&&(rt=it.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,It.__webglTexture),Mt(rt,vt),st(ot.__webglFramebuffer,it,vt,i.COLOR_ATTACHMENT0+ct,rt,0),T(vt)&&v(rt)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((it.isWebGL3DRenderTarget||it.isWebGLArrayRenderTarget)&&(ct=it.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,X.__webglTexture),Mt(ct,V),V.mipmaps.length>0)for(let _t=0;_t<V.mipmaps.length;_t++)st(ot.__webglFramebuffer[_t],it,V,i.COLOR_ATTACHMENT0,ct,_t);else st(ot.__webglFramebuffer,it,V,i.COLOR_ATTACHMENT0,ct,0);T(V)?v(ct):V.mipmaps.length>0&&i.texParameteri(ct,i.TEXTURE_MAX_LEVEL,V.mipmaps.length-1),e.unbindTexture()}it.depthBuffer&&lt(it)}function tt(it){let V=it.textures;for(let ot=0,X=V.length;ot<X;ot++){let J=V[ot];if(T(J)&&J.mipmapsAutoUpdate===!0){let dt=I(it),ut=n.get(J).__webglTexture;e.bindTexture(dt,ut),v(dt),e.unbindTexture()}}}let Ht=[];function Pt(it){if(it.samples>0){if(Ft(it)===!1){let V=it.textures,ot=it.width,X=it.height,J=i.COLOR_BUFFER_BIT,dt=it.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(it),ct=V.length>1;if(ct)for(let vt=0;vt<V.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),it.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let vt=0;vt<V.length;vt++){if(it.resolveDepthBuffer&&(it.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),it.stencilBuffer&&it.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[vt]);let It=n.get(V[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,It,0)}i.blitFramebuffer(0,0,ot,X,0,0,ot,X,J,i.NEAREST),a===!0&&(Ht.length=0,Ht.push(i.COLOR_ATTACHMENT0+vt),it.depthBuffer&&it.storeMultisampledDepthBuffer===!1&&Ht.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let vt=0;vt<V.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[vt]);let It=n.get(V[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,It,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(it.depthBuffer&&it.storeMultisampledDepthBuffer===!1&&a){let V=it.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[V])}}}function Lt(it){return Math.min(s.maxSamples,it.samples)}function Ft(it){let V=n.get(it);return it.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&V.__useRenderToTexture!==!1}function Yt(it){let V=o.render.frame;h.get(it)!==V&&(h.set(it,V),it.update())}function Wt(it,V){let ot=it.colorSpace,X=it.format,J=it.type;return it.isCompressedTexture===!0||it.isVideoTexture===!0||ot!==ra&&ot!==Is&&(Ye.getTransfer(ot)===nn?(X!==Ji||J!==yi)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ae("WebGLTextures: Unsupported texture color space:",ot)),V}function Jt(it){return typeof HTMLImageElement<"u"&&it instanceof HTMLImageElement?(c.width=it.naturalWidth||it.width,c.height=it.naturalHeight||it.height):typeof VideoFrame<"u"&&it instanceof VideoFrame?(c.width=it.displayWidth,c.height=it.displayHeight):(c.width=it.width,c.height=it.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=z,this.getTextureUnits=$,this.setTextureUnits=w,this.setTexture2D=H,this.setTexture2DArray=F,this.setTexture3D=W,this.setTextureCube=K,this.rebindTextures=xt,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=Ft,this.dispose=A}function Fv(i,t){function e(n,s=Is){let r,o=Ye.getTransfer(s);if(n===yi)return i.UNSIGNED_BYTE;if(n===Uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===of)return i.BYTE;if(n===af)return i.SHORT;if(n===Ro)return i.UNSIGNED_SHORT;if(n===Nc)return i.INT;if(n===ji)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===Ki)return i.HALF_FLOAT;if(n===hf)return i.ALPHA;if(n===uf)return i.RGB;if(n===Ji)return i.RGBA;if(n===cs)return i.DEPTH_COMPONENT;if(n===ds)return i.DEPTH_STENCIL;if(n===Fc)return i.RED;if(n===Bc)return i.RED_INTEGER;if(n===tr)return i.RG;if(n===zc)return i.RG_INTEGER;if(n===kc)return i.RGBA_INTEGER;if(n===Oa||n===Fa||n===Ba||n===za)if(o===nn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hc||n===Gc||n===Vc||n===Wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===qc||n===Yc||n===$c||n===Zc||n===ka||n===jc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xc||n===qc)return o===nn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$c)return r.COMPRESSED_R11_EAC;if(n===Zc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ka)return r.COMPRESSED_RG11_EAC;if(n===jc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Kc||n===Jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===hh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kc)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jc)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qc)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===th)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eh)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nh)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ih)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sh)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rh)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oh)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ah)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lh)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ch)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hh)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uh||n===fh||n===dh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===uh)return o===nn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ph||n===mh||n===Ha||n===gh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ph)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Bv=`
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

}`,Nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _i({vertexShader:Bv,fragmentShader:zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new We(new Ge(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uf=class extends Yi{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,f=null,p=null,d=null,y=typeof XRWebGLBinding<"u",m=new Nf,g={},_=e.getContextAttributes(),T=null,v=null,I=[],S=[],x=new zt,M=null,j=null,b=new ni;b.viewport=new Ke;let P=new ni;P.viewport=new Ke;let k=[b,P],O=new Ac,B=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let H=I[U];return H===void 0&&(H=new fo,I[U]=H),H.getTargetRaySpace()},this.getControllerGrip=function(U){let H=I[U];return H===void 0&&(H=new fo,I[U]=H),H.getGripSpace()},this.getHand=function(U){let H=I[U];return H===void 0&&(H=new fo,I[U]=H),H.getHandSpace()};function C(U){let H=S.indexOf(U.inputSource);if(H===-1)return;let F=I[H];F!==void 0&&(F.update(U.inputSource,U.frame,c||o),F.dispatchEvent({type:U.type,data:U.inputSource}))}function L(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",D);for(let U=0;U<I.length;U++){let H=S[U];H!==null&&(S[U]=null,I[U].disconnect(H))}B=null,A=null,m.reset();for(let U in g)delete g[U];if(t.setRenderTarget(T),p=null,f=null,u=null,s=null,v=null,R.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),j!==null){let U=j.camera;U.fov=j.fov,U.zoom=j.zoom,U.updateProjectionMatrix(),j=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){l=U,n.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",L),s.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let F=null,W=null,K=null;_.depth&&(K=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=_.stencil?ds:cs,W=_.stencil?Tr:ji);let ht={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ai(f.textureWidth,f.textureHeight,{format:Ji,type:yi,depthTexture:new Ts(f.textureWidth,f.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let F={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ai(p.framebufferWidth,p.framebufferHeight,{format:Ji,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),R.setContext(s),R.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(U){for(let H=0;H<U.removed.length;H++){let F=U.removed[H],W=S.indexOf(F);W>=0&&(S[W]=null,I[W].disconnect(F))}for(let H=0;H<U.added.length;H++){let F=U.added[H],W=S.indexOf(F);if(W===-1){for(let ht=0;ht<I.length;ht++)if(ht>=S.length){S.push(F),W=ht;break}else if(S[ht]===null){S[ht]=F,W=ht;break}if(W===-1)break}let K=I[W];K&&K.connect(F)}}function E(U,H){H===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(H.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let H=U.near,F=U.far;m.texture!==null&&(m.depthNear>0&&(H=m.depthNear),m.depthFar>0&&(F=m.depthFar)),O.near=P.near=b.near=H,O.far=P.far=b.far=F,(B!==O.near||A!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),B=O.near,A=O.far),O.layers.mask=U.layers.mask|6,b.layers.mask=O.layers.mask&-5,P.layers.mask=O.layers.mask&-3;let W=U.parent,K=O.cameras;E(O,W);for(let ht=0;ht<K.length;ht++)E(K[ht],W);O.projectionMatrix.copy(b.projectionMatrix),O.projectionMatrixInverse.copy(b.projectionMatrixInverse),j===null&&U.isPerspectiveCamera&&(j={camera:U,fov:U.fov,zoom:U.zoom}),z(U,O,W)};function z(U,H,F){F===null?U.matrix.copy(H.matrixWorld):(U.matrix.copy(F.matrixWorld),U.matrix.invert(),U.matrix.multiply(H.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(H.projectionMatrix),U.projectionMatrixInverse.copy(H.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=co*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&p===null))return a},this.setFoveation=function(U){a=U,f!==null&&(f.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(U){return g[U]};let $=null;function w(U,H){if(h=H.getViewerPose(c||o),d=H,h!==null){let F=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let W=!1;F.length!==O.cameras.length&&(O.cameras.length=0,W=!0);for(let pt=0;pt<F.length;pt++){let Mt=F[pt],ft=null;if(p!==null)ft=p.getViewport(Mt);else{let Z=u.getViewSubImage(f,Mt);ft=Z.viewport,pt===0&&(t.setRenderTargetTextures(v,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(v))}let Q=k[pt];Q===void 0&&(Q=new ni,Q.layers.enable(pt),Q.viewport=new Ke,k[pt]=Q),Q.matrix.fromArray(Mt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Mt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ft.x,ft.y,ft.width,ft.height),pt===0&&(O.matrix.copy(Q.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),W===!0&&O.cameras.push(Q)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let pt=u.getDepthInformation(F[0]);pt&&pt.isValid&&pt.texture&&m.init(pt,s.renderState)}if(K&&K.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let pt=0;pt<F.length;pt++){let Mt=F[pt].camera;if(Mt){let ft=g[Mt];ft||(ft=new pa,g[Mt]=ft);let Q=u.getCameraImage(Mt);ft.sourceTexture=Q}}}}for(let F=0;F<I.length;F++){let W=S[F],K=I[F];W!==null&&K!==void 0&&K.update(W,H,c||o)}$&&$(U,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),d=null}let R=new c0;R.setAnimationLoop(w),this.setAnimationLoop=function(U){$=U},this.dispose=function(){}}},kv=new Be,y0=new Fe;y0.set(-1,0,0,0,1,0,0,0,1);function Hv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,bf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,T,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?a(m,g,_,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Zn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Zn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),T=_.envMap,v=_.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(kv.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(y0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function a(m,g,_,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Zn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gv(i,t,e,n){let s={},r={};function o(_,T){let v=T.program;n.uniformBlockBinding(_,v,s[_.id])}function l(_,T){let v=s[_.id];v===void 0&&(d(_),v=a(_),s[_.id]=v,_.addEventListener("dispose",m));let I=T.program;n.updateUBOMapping(_,I);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function a(_){let T=i.createBuffer(),v=_.__size,I=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,v,I),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(_){let T=s[_.id],v=_.uniforms,I=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,x=v.length;S<x;S++){let M=v[S];if(Array.isArray(M))for(let j=0,b=M.length;j<b;j++)h(M[j],S,j,I);else h(M,S,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,T,v,I){if(f(_,T,v,I)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let j=0;j<x.length;j++){let b=x[j],P=y(b,!0);u(b,_.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function u(_,T,v){typeof _=="number"||typeof _=="boolean"?T[v]=_:_.isMatrix3?(T[v]=_.elements[0],T[v+1]=_.elements[1],T[v+2]=_.elements[2],T[v+3]=0,T[v+4]=_.elements[3],T[v+5]=_.elements[4],T[v+6]=_.elements[5],T[v+7]=0,T[v+8]=_.elements[6],T[v+9]=_.elements[7],T[v+10]=_.elements[8],T[v+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-v),v):_.toArray(T,v)}function f(_,T,v,I){let S=_.value,x=T+"_"+v;if(Array.isArray(S)){I[x]===void 0&&(I[x]=[]);let M=I[x],j=!1;for(let b=0;b<S.length;b++)p(S[b],M,b)===!0&&(j=!0);return j}return p(S,I,x)}function p(_,T,v){if(T[v]===void 0)return typeof _=="number"||typeof _=="boolean"?T[v]=_:ArrayBuffer.isView(_)?T[v]=_.slice():T[v]=_.clone(),!0;{let I=T[v];if(typeof _=="number"||typeof _=="boolean"){if(I!==_)return T[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(I.equals(_)===!1)return I.copy(_),!0}}return!1}function d(_){let T=_.uniforms,v=0,I=16;for(let x=0,M=T.length;x<M;x++){let j=Array.isArray(T[x])?T[x]:[T[x]];for(let b=0,P=j.length;b<P;b++){let k=j[b],O=Array.isArray(k.value)?k.value:[k.value],B=Array.isArray(T[x])||Array.isArray(k.value),A=v;for(let L=0,D=O.length;L<D;L++){let E=O[L],z=y(E,B),$=v%I,w=$%z.boundary,R=$+w;v+=w,R!==0&&I-R<z.storage&&(v+=I-R),L===0&&(A=v),v+=z.storage}let C=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new C((v-A)/Float32Array.BYTES_PER_ELEMENT),k.__offset=A}}let S=v%I;return S>0&&(v+=I-S),_.__size=v,_.__cache={},this}function y(_,T){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let T=_.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:l,dispose:g}}var Vv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ps=null;function Wv(){return ps===null&&(ps=new ui(Vv,16,16,tr,Ki),ps.name="DFG_LUT",ps.minFilter=Sn,ps.magFilter=Sn,ps.wrapS=os,ps.wrapT=os,ps.generateMipmaps=!1,ps.needsUpdate=!0),ps}var wh=class{constructor(t={}){let{canvas:e=Cp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=yi}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let y=p,m=new Set([kc,zc,Bc]),g=new Set([yi,ji,Ro,Tr,Uc,Oc]),_=new Uint32Array(4),T=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,S=null,x=[],M=[],j=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,P=!1,k=null,O=null,B=null,A=null;this._outputColorSpace=pe;let C=0,L=0,D=null,E=-1,z=null,$=new Ke,w=new Ke,R=null,U=new oe(0),H=0,F=e.width,W=e.height,K=1,ht=null,gt=null,pt=new Ke(0,0,F,W),Mt=new Ke(0,0,F,W),ft=!1,Q=new Ws,Z=new oc,N=!1,G=!1,st=new Be,q=new at,et=new Ke,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function mt(){return D===null?K:1}let tt=n;function Ht(Y,wt){return e.getContext(Y,wt)}let Pt,Lt,Ft,Yt,Wt,Jt,it,V,ot,X,J,dt,ut,ct,_t,vt,It,rt,bt,Dt,Gt,At,Zt;try{let Y={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",Et,!1),tt===null){let wt="webgl2";if(tt=Ht(wt,Y),tt===null)throw Ht(wt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(Y){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Ae("WebGLRenderer: "+Y.message),Y}function Qt(){Pt=new e2(tt),Pt.init(),Gt=new Fv(tt,Pt),Lt=new Wy(tt,Pt,t,Gt),Ft=new Uv(tt,Pt),Lt.reversedDepthBuffer&&f&&Ft.buffers.depth.setReversed(!0),O=tt.createFramebuffer(),B=tt.createFramebuffer(),A=tt.createFramebuffer(),Yt=new s2(tt),Wt=new bv,Jt=new Ov(tt,Pt,Ft,Wt,Lt,Gt,Yt),it=new t2(b),V=new ix(tt),At=new Gy(tt,V),ot=new n2(tt,V,Yt,At),X=new o2(tt,ot,V,At,Yt),rt=new r2(tt,Lt,Jt),_t=new Xy(Wt),J=new vv(b,it,Pt,Lt,At,_t),dt=new Hv(b,Wt),ut=new Sv,ct=new Cv(Pt),It=new Hy(b,it,Ft,X,d,a),vt=new Nv(b,X,Lt),Zt=new Gv(tt,Yt,Lt,Ft),bt=new Vy(tt,Pt,Yt),Dt=new i2(tt,Pt,Yt),Yt.programs=J.programs,b.capabilities=Lt,b.extensions=Pt,b.properties=Wt,b.renderLists=ut,b.shadowMap=vt,b.state=Ft,b.info=Yt}y!==yi&&(j=new l2(y,e.width,e.height,l,s,r));let kt=new Uf(b,tt);this.xr=kt,this.getContext=function(){return tt},this.getContextAttributes=function(){return tt.getContextAttributes()},this.forceContextLoss=function(){let Y=Pt.get("WEBGL_lose_context");Y&&Y.loseContext()},this.forceContextRestore=function(){let Y=Pt.get("WEBGL_lose_context");Y&&Y.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(Y){Y===void 0||Y===K||(K=Y,this.setSize(F,W,!1))},this.getSize=function(Y){return Y.set(F,W)},this.setSize=function(Y,wt,Xt=!0){if(kt.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}F=Y,W=wt,e.width=Math.floor(Y*K),e.height=Math.floor(wt*K),Xt===!0&&(e.style.width=Y+"px",e.style.height=wt+"px"),j!==null&&j.setSize(e.width,e.height),this.setViewport(0,0,Y,wt)},this.getDrawingBufferSize=function(Y){return Y.set(F*K,W*K).floor()},this.setDrawingBufferSize=function(Y,wt,Xt){F=Y,W=wt,K=Xt,e.width=Math.floor(Y*Xt),e.height=Math.floor(wt*Xt),j!==null&&j.setSize(e.width,e.height),this.setViewport(0,0,Y,wt)},this.setEffects=function(Y){if(y===yi){Ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(Y){for(let wt=0;wt<Y.length;wt++)if(Y[wt].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}j.setEffects(Y||[])},this.getCurrentViewport=function(Y){return Y.copy($)},this.getViewport=function(Y){return Y.copy(pt)},this.setViewport=function(Y,wt,Xt,Ut){Y.isVector4?pt.set(Y.x,Y.y,Y.z,Y.w):pt.set(Y,wt,Xt,Ut),Ft.viewport($.copy(pt).multiplyScalar(mt()).round())},this.getScissor=function(Y){return Y.copy(Mt)},this.setScissor=function(Y,wt,Xt,Ut){Y.isVector4?Mt.set(Y.x,Y.y,Y.z,Y.w):Mt.set(Y,wt,Xt,Ut),Ft.scissor(w.copy(Mt).multiplyScalar(mt()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(Y){Ft.setScissorTest(ft=Y)},this.setOpaqueSort=function(Y){ht=Y},this.setTransparentSort=function(Y){gt=Y},this.getClearColor=function(Y){return Y.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(Y=!0,wt=!0,Xt=!0){let Ut=0;if(Y){let Bt=!1;if(D!==null){let se=D.texture.format;Bt=m.has(se)}if(Bt){let se=D.texture.type,me=g.has(se),ie=It.getClearColor(),re=It.getClearAlpha(),Se=ie.r,Pe=ie.g,Ve=ie.b;me?(_[0]=Se,_[1]=Pe,_[2]=Ve,_[3]=re,tt.clearBufferuiv(tt.COLOR,0,_)):(T[0]=Se,T[1]=Pe,T[2]=Ve,T[3]=re,tt.clearBufferiv(tt.COLOR,0,T))}else Ut|=tt.COLOR_BUFFER_BIT}wt&&(Ut|=tt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Xt&&(Ut|=tt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Ut!==0&&tt.clear(Ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(Y){Y.setRenderer(this),k=Y},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),j!==null&&j.dispose(),It.dispose(),ut.dispose(),ct.dispose(),Jt.dispose(),Wt.dispose(),it.dispose(),X.dispose(),ot.dispose(),At.dispose(),Zt.dispose(),J.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",li),kt.removeEventListener("sessionend",Di),On.stop()};function ee(Y){Y.preventDefault(),aa("WebGLRenderer: Context Lost."),P=!0}function ne(){aa("WebGLRenderer: Context Restored."),P=!1;let Y=Yt.autoReset,wt=vt.enabled,Xt=vt.autoUpdate,Ut=vt.needsUpdate,Bt=vt.type;Qt(),Yt.autoReset=Y,vt.enabled=wt,vt.autoUpdate=Xt,vt.needsUpdate=Ut,vt.type=Bt}function Et(Y){Ae("WebGLRenderer: A WebGL context could not be created. Reason: ",Y.statusMessage)}function Ot(Y){let wt=Y.target;wt.removeEventListener("dispose",Ot),he(wt)}function he(Y){Kt(Y),Wt.remove(Y)}function Kt(Y){let wt=Wt.get(Y).programs;wt!==void 0&&(wt.forEach(function(Xt){J.releaseProgram(Xt)}),(Y.isShaderMaterial||Y.isNodeMaterial)&&J.releaseShaderCache(Y))}this.renderBufferDirect=function(Y,wt,Xt,Ut,Bt,se){wt===null&&(wt=lt);let me=Bt.isMesh&&Bt.matrixWorld.determinantAffine()<0,ie=eu(Y,wt,Xt,Ut,Bt);Ft.setMaterial(Ut,me);let re=Xt.index,Se=1;if(Ut.wireframe===!0){if(re=ot.getWireframeAttribute(Xt),re===void 0)return;Se=2}let Pe=Xt.drawRange,Ve=Xt.attributes.position,xe=Pe.start*Se,He=(Pe.start+Pe.count)*Se;se!==null&&(xe=Math.max(xe,se.start*Se),He=Math.min(He,(se.start+se.count)*Se)),re!==null?(xe=Math.max(xe,0),He=Math.min(He,re.count)):Ve!=null&&(xe=Math.max(xe,0),He=Math.min(He,Ve.count));let dn=He-xe;if(dn<0||dn===1/0)return;At.setup(Bt,Ut,ie,Xt,re);let rn,on=bt;if(re!==null&&(rn=V.get(re),on=Dt,on.setIndex(rn)),Bt.isMesh)Ut.wireframe===!0?(Ft.setLineWidth(Ut.wireframeLinewidth*mt()),on.setMode(tt.LINES)):on.setMode(tt.TRIANGLES);else if(Bt.isLine){let Wn=Ut.linewidth;Wn===void 0&&(Wn=1),Ft.setLineWidth(Wn*mt()),Bt.isLineSegments?on.setMode(tt.LINES):Bt.isLineLoop?on.setMode(tt.LINE_LOOP):on.setMode(tt.LINE_STRIP)}else Bt.isPoints?on.setMode(tt.POINTS):Bt.isSprite&&on.setMode(tt.TRIANGLES);if(Bt.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))on.renderMultiDraw(Bt._multiDrawStarts,Bt._multiDrawCounts,Bt._multiDrawCount);else{let Wn=Bt._multiDrawStarts,_e=Bt._multiDrawCounts,Yn=Bt._multiDrawCount,$e=re?V.get(re).bytesPerElement:1,_s=Wt.get(Ut).currentProgram.getUniforms();for(let Tn=0;Tn<Yn;Tn++)_s.setValue(tt,"_gl_DrawID",Tn),on.render(Wn[Tn]/$e,_e[Tn])}else if(Bt.isInstancedMesh)on.renderInstances(xe,dn,Bt.count);else if(Xt.isInstancedBufferGeometry){let Wn=Xt._maxInstanceCount!==void 0?Xt._maxInstanceCount:1/0,_e=Math.min(Xt.instanceCount,Wn);on.renderInstances(xe,dn,_e)}else on.render(xe,dn)};function Le(Y,wt,Xt,Ut){k!==null&&Y.isNodeMaterial&&k.setObject(Ut,Y),N===!0&&_t.setState(Y,Xt,!1),Y.transparent===!0&&Y.side===Ee&&Y.forceSinglePass===!1?(Y.side=Zn,Y.needsUpdate=!0,Bs(Y,wt,Ut),Y.side=Js,Y.needsUpdate=!0,Bs(Y,wt,Ut),Y.side=Ee):Bs(Y,wt,Ut)}this.compile=function(Y,wt,Xt=null){Xt===null&&(Xt=Y),k!==null&&k.renderStart(Y,wt,Xt),S=ct.get(Xt),S.init(wt),M.push(S),Xt.traverseVisible(function(Bt){Bt.isLight&&Bt.layers.test(wt.layers)&&(S.pushLight(Bt),Bt.castShadow&&S.pushShadow(Bt))}),Y!==Xt&&Y.traverseVisible(function(Bt){Bt.isLight&&Bt.layers.test(wt.layers)&&(S.pushLight(Bt),Bt.castShadow&&S.pushShadow(Bt))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),G=this.localClippingEnabled,N=_t.init(this.clippingPlanes,G),N===!0&&_t.setGlobalState(this.clippingPlanes,wt),k!==null&&vt.render(S.state.shadowsArray,Xt,wt);let Ut=new Set;return Y.traverse(function(Bt){if(!(Bt.isMesh||Bt.isPoints||Bt.isLine||Bt.isSprite))return;let se=Bt.material;if(se)if(Array.isArray(se))for(let me=0;me<se.length;me++){let ie=se[me];Le(ie,Xt,wt,Bt),Ut.add(ie)}else Le(se,Xt,wt,Bt),Ut.add(se)}),S=M.pop(),k!==null&&k.renderEnd(),Ut},this.compileAsync=function(Y,wt,Xt=null){let Ut=this.compile(Y,wt,Xt);return new Promise(Bt=>{function se(){if(Ut.forEach(function(me){let re=Wt.get(me).currentProgram;(re===void 0||re.isReady())&&Ut.delete(me)}),Ut.size===0){Bt(Y);return}setTimeout(se,10)}Pt.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let le=null;function vn(Y){le&&le(Y)}function li(){On.stop()}function Di(){On.start()}let On=new c0;On.setAnimationLoop(vn),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(Y){le=Y,kt.setAnimationLoop(Y),Y===null?On.stop():On.start()},kt.addEventListener("sessionstart",li),kt.addEventListener("sessionend",Di),this.render=function(Y,wt){if(wt!==void 0&&wt.isCamera!==!0){Ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;k!==null&&k.renderStart(Y,wt);let Xt=kt.enabled===!0&&kt.isPresenting===!0,Ut=j!==null&&(D===null||Xt)&&j.begin(b,D);if(Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),wt.parent===null&&wt.matrixWorldAutoUpdate===!0&&wt.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(wt),wt=kt.getCamera()),Y.isScene===!0&&Y.onBeforeRender(b,Y,wt,D),S=ct.get(Y,M.length),S.init(wt),S.state.textureUnits=Jt.getTextureUnits(),M.push(S),st.multiplyMatrices(wt.projectionMatrix,wt.matrixWorldInverse),wt.isArrayCamera?Z.setFromArrayCamera(wt):Q.setFromProjectionMatrix(st,Oi,wt.reversedDepth),G=this.localClippingEnabled,N=_t.init(this.clippingPlanes,G),I=ut.get(Y,x.length),I.init(),x.push(I),this.info.render.frame++,kt.enabled===!0&&kt.isPresenting===!0){let me=b.xr.getDepthSensingMesh();me!==null&&Dr(me,wt,-1/0,b.sortObjects)}Dr(Y,wt,0,b.sortObjects),I.finish(),k!==null&&k.updateLights(S.state.lightsArray),b.sortObjects===!0&&I.sort(ht,gt),xt=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,xt&&It.addToRenderList(I,Y),this.info.autoReset===!0&&this.info.reset(),N===!0&&_t.beginShadows();let Bt=S.state.shadowsArray;if(vt.render(Bt,Y,wt),N===!0&&_t.endShadows(),(Ut&&j.hasRenderPass())===!1){let me=I.opaque,ie=I.transmissive;if(S.setupLights(),wt.isArrayCamera){let re=wt.cameras;if(ie.length>0)for(let Se=0,Pe=re.length;Se<Pe;Se++){let Ve=re[Se];ur(me,ie,Y,Ve)}xt&&It.render(Y);for(let Se=0,Pe=re.length;Se<Pe;Se++){let Ve=re[Se];Bo(I,Y,Ve,Ve.viewport)}}else ie.length>0&&ur(me,ie,Y,wt),xt&&It.render(Y),Bo(I,Y,wt)}D!==null&&L===0&&(Jt.updateMultisampleRenderTarget(D),Jt.updateRenderTargetMipmap(D)),Ut&&j.end(b),Y.isScene===!0&&Y.onAfterRender(b,Y,wt),At.resetDefaultState(),E=-1,z=null,M.pop(),M.length>0?(S=M[M.length-1],Jt.setTextureUnits(S.state.textureUnits),N===!0&&_t.setGlobalState(b.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?I=x[x.length-1]:I=null,k!==null&&k.renderEnd()};function Dr(Y,wt,Xt,Ut){if(Y.visible===!1)return;if(Y.layers.test(wt.layers)){if(Y.isGroup)Xt=Y.renderOrder;else if(Y.isLOD)Y.autoUpdate===!0&&Y.update(wt);else if(Y.isLight)S.pushLight(Y),Y.castShadow&&S.pushShadow(Y);else if(Y.isSprite){let me=wt.isArrayCamera?Z:Q;if(!Y.frustumCulled||Y.intersectsFrustum(me)){Ut&&et.setFromMatrixPosition(Y.matrixWorld).applyMatrix4(st);let ie=X.update(Y),re=Y.material;re.visible&&I.push(Y,ie,re,Xt,et.z,null,wt)}}else if(Y.isMesh||Y.isLine||Y.isPoints){let me=wt.isArrayCamera?Z:Q;if(!Y.frustumCulled||Y.intersectsFrustum(me)){let ie=X.update(Y),re=Y.material;if(Ut&&(Y.boundingSphere!==void 0?(Y.boundingSphere===null&&Y.computeBoundingSphere(),et.copy(Y.boundingSphere.center)):(ie.boundingSphere===null&&ie.computeBoundingSphere(),et.copy(ie.boundingSphere.center)),et.applyMatrix4(Y.matrixWorld).applyMatrix4(st)),Array.isArray(re)){let Se=ie.groups;for(let Pe=0,Ve=Se.length;Pe<Ve;Pe++){let xe=Se[Pe],He=re[xe.materialIndex];He&&He.visible&&I.push(Y,ie,He,Xt,et.z,xe,wt)}}else re.visible&&I.push(Y,ie,re,Xt,et.z,null,wt)}}}let se=Y.children;for(let me=0,ie=se.length;me<ie;me++)Dr(se[me],wt,Xt,Ut)}function Bo(Y,wt,Xt,Ut){let{opaque:Bt,transmissive:se,transparent:me}=Y;S.setupLightsView(Xt),N===!0&&_t.setGlobalState(b.clippingPlanes,Xt),Ut&&Ft.viewport($.copy(Ut)),Bt.length>0&&Fs(Bt,wt,Xt),se.length>0&&Fs(se,wt,Xt),me.length>0&&Fs(me,wt,Xt),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function ur(Y,wt,Xt,Ut){if((Xt.isScene===!0?Xt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Ut.id]===void 0){let xe=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Ut.id]=new Ai(1,1,{generateMipmaps:!0,type:xe?Ki:yi,minFilter:Er,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}let se=S.state.transmissionRenderTarget[Ut.id],me=Ut.viewport||$;se.setSize(me.z*b.transmissionResolutionScale,me.w*b.transmissionResolutionScale);let ie=b.getRenderTarget(),re=b.getActiveCubeFace(),Se=b.getActiveMipmapLevel();b.setRenderTarget(se),b.getClearColor(U),H=b.getClearAlpha(),H<1&&b.setClearColor(16777215,.5),b.clear(),xt&&It.render(Xt);let Pe=b.toneMapping;b.toneMapping=fs;let Ve=Ut.viewport;if(Ut.viewport!==void 0&&(Ut.viewport=void 0),S.setupLightsView(Ut),N===!0&&_t.setGlobalState(b.clippingPlanes,Ut),Fs(Y,Xt,Ut),Jt.updateMultisampleRenderTarget(se),Jt.updateRenderTargetMipmap(se),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let He=0,dn=wt.length;He<dn;He++){let rn=wt[He],{object:on,geometry:Wn,material:_e,group:Yn}=rn;if(_e.side===Ee&&on.layers.test(Ut.layers)){let $e=_e.side;_e.side=Zn,_e.needsUpdate=!0,nl(on,Xt,Ut,Wn,_e,Yn),_e.side=$e,_e.needsUpdate=!0,xe=!0}}xe===!0&&(Jt.updateMultisampleRenderTarget(se),Jt.updateRenderTargetMipmap(se))}b.setRenderTarget(ie,re,Se),b.setClearColor(U,H),Ve!==void 0&&(Ut.viewport=Ve),b.toneMapping=Pe}function Fs(Y,wt,Xt){let Ut=wt.isScene===!0?wt.overrideMaterial:null;for(let Bt=0,se=Y.length;Bt<se;Bt++){let me=Y[Bt],{object:ie,geometry:re,group:Se}=me,Pe=me.material;Pe.allowOverride===!0&&Ut!==null&&(Pe=Ut),ie.layers.test(Xt.layers)&&nl(ie,wt,Xt,re,Pe,Se)}}function nl(Y,wt,Xt,Ut,Bt,se){k!==null&&Bt.isNodeMaterial&&k.setObject(Y,Bt),Y.onBeforeRender(b,wt,Xt,Ut,Bt,se),Y.modelViewMatrix.multiplyMatrices(Xt.matrixWorldInverse,Y.matrixWorld),Y.normalMatrix.getNormalMatrix(Y.modelViewMatrix),Bt.onBeforeRender(b,wt,Xt,Ut,Y,se),Bt.transparent===!0&&Bt.side===Ee&&Bt.forceSinglePass===!1?(Bt.side=Zn,Bt.needsUpdate=!0,b.renderBufferDirect(Xt,wt,Ut,Bt,Y,se),Bt.side=Js,Bt.needsUpdate=!0,b.renderBufferDirect(Xt,wt,Ut,Bt,Y,se),Bt.side=Ee):b.renderBufferDirect(Xt,wt,Ut,Bt,Y,se),Y.onAfterRender(b,wt,Xt,Ut,Bt,se)}function zo(Y){let wt=0;for(let Xt of Y)Xt.texture!==null&&wt++;return wt}function Bs(Y,wt,Xt){wt.isScene!==!0&&(wt=lt);let Ut=Wt.get(Y),Bt=S.state.lights,se=S.state.shadowsArray,me=Bt.state.version,ie=J.getParameters(Y,Bt.state,se,wt,Xt,S.state.lightProbeGridArray),re=J.getProgramCacheKey(ie),Se=Ut.programs;Ut.environment=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?wt.environment:null,Ut.fog=wt.fog;let Pe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap;Ut.envMap=it.get(Y.envMap||Ut.environment,Pe),Ut.envMapRotation=Ut.environment!==null&&Y.envMap===null?wt.environmentRotation:Y.envMapRotation,Se===void 0&&(Y.addEventListener("dispose",Ot),Se=new Map,Ut.programs=Se,Ut.programVariants=new Map);let Ve=Se.get(re);if(Ve!==void 0){if(Ut.currentProgram===Ve&&Ut.lightsStateVersion===me)return Nr(Y,ie),Ve}else ie.uniforms=J.getUniforms(Y),k!==null&&Y.isNodeMaterial&&k.build(Y,Xt,ie),Y.onBeforeCompile(ie,b),Ve=J.acquireProgram(ie,re),Se.set(re,Ve),Ut.uniforms=ie.uniforms;let xe=Ut.uniforms;return(!Y.isShaderMaterial&&!Y.isRawShaderMaterial||Y.clipping===!0)&&(xe.clippingPlanes=_t.uniform),Nr(Y,ie),Ut.needsLights=nu(Y),Ut.lightsStateVersion=me,Ut.needsLights&&(xe.ambientLightColor.value=Bt.state.ambient,xe.sunLights.value=Bt.state.sun,xe.sunLightShadows.value=Bt.state.sunShadow,xe.directionalLights.value=Bt.state.directional,xe.directionalLightShadows.value=Bt.state.directionalShadow,xe.spotLights.value=Bt.state.spot,xe.spotLightShadows.value=Bt.state.spotShadow,xe.rectAreaLights.value=Bt.state.rectArea,xe.ltc_1.value=Bt.state.rectAreaLTC1,xe.ltc_2.value=Bt.state.rectAreaLTC2,xe.pointLights.value=Bt.state.point,xe.pointLightShadows.value=Bt.state.pointShadow,xe.hemisphereLights.value=Bt.state.hemi,xe.sunShadowMatrix.value=Bt.state.sunShadowMatrix,xe.sunShadowCascade.value=Bt.state.sunShadowCascade,xe.directionalShadowMatrix.value=Bt.state.directionalShadowMatrix,xe.spotLightMatrix.value=Bt.state.spotLightMatrix,xe.spotLightMap.value=Bt.state.spotLightMap,xe.pointShadowMatrix.value=Bt.state.pointShadowMatrix),Ut.numLightProbeGrids=zo(S.state.lightProbeGridArray),Ut.currentProgram=Ve,Ut.uniformsList=null,Ve}function il(Y,wt,Xt,Ut,Bt){let se=Wt.get(Y),me=se.currentProgram.id+","+Ut+","+Bt,ie=se.programVariants.get(me);return ie===void 0?(ie=Bs(Y,wt,Xt),se.programVariants.set(me,ie)):(se.currentProgram=ie,se.uniformsList=null,se.outputColorSpace=Ut,se.toneMapping=Bt),ie}function sl(Y){if(Y.uniformsList===null){let wt=Y.currentProgram.getUniforms();Y.uniformsList=Co.seqWithValue(wt.seq,Y.uniforms)}return Y.uniformsList}function Nr(Y,wt){let Xt=Wt.get(Y);Xt.outputColorSpace=wt.outputColorSpace,Xt.batching=wt.batching,Xt.batchingColor=wt.batchingColor,Xt.instancing=wt.instancing,Xt.instancingColor=wt.instancingColor,Xt.instancingMorph=wt.instancingMorph,Xt.skinning=wt.skinning,Xt.morphTargets=wt.morphTargets,Xt.morphNormals=wt.morphNormals,Xt.morphColors=wt.morphColors,Xt.morphTargetsCount=wt.morphTargetsCount,Xt.numClippingPlanes=wt.numClippingPlanes,Xt.numIntersection=wt.numClipIntersection,Xt.vertexAlphas=wt.vertexAlphas,Xt.vertexTangents=wt.vertexTangents,Xt.toneMapping=wt.toneMapping}function eu(Y,wt,Xt,Ut,Bt){wt.isScene!==!0&&(wt=lt),Jt.resetTextureUnits();let se=wt.fog,me=Ut.isMeshStandardMaterial||Ut.isMeshLambertMaterial||Ut.isMeshPhongMaterial?wt.environment:null,ie=D===null?b.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ye.workingColorSpace,re=Ut.isMeshStandardMaterial||Ut.isMeshLambertMaterial&&!Ut.envMap||Ut.isMeshPhongMaterial&&!Ut.envMap,Se=it.get(Ut.envMap||me,re),Pe=Ut.vertexColors===!0&&!!Xt.attributes.color&&Xt.attributes.color.itemSize===4,Ve=!!Xt.attributes.tangent&&(!!Ut.normalMap||Ut.anisotropy>0),xe=!!Xt.morphAttributes.position,He=!!Xt.morphAttributes.normal,dn=!!Xt.morphAttributes.color,rn=fs;Ut.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(rn=b.toneMapping);let on=Xt.morphAttributes.position||Xt.morphAttributes.normal||Xt.morphAttributes.color,Wn=on!==void 0?on.length:0,_e=Wt.get(Ut),Yn=S.state.lights;if(N===!0&&(G===!0||Y!==z)){let nt=Y===z&&Ut.id===E;_t.setState(Ut,Y,nt)}let $e=!1,_s=!1;Ut.version===_e.__version?_e.needsLights&&_e.lightsStateVersion!==Yn.state.version||Bt.isBatchedMesh&&_e.batching===!1||!Bt.isBatchedMesh&&_e.batching===!0||Bt.isBatchedMesh&&_e.batchingColor===!0&&Bt._colorsTexture===null||Bt.isBatchedMesh&&_e.batchingColor===!1&&Bt._colorsTexture!==null||Bt.isInstancedMesh&&_e.instancing===!1||!Bt.isInstancedMesh&&_e.instancing===!0||Bt.isSkinnedMesh&&_e.skinning===!1||!Bt.isSkinnedMesh&&_e.skinning===!0||Bt.isInstancedMesh&&_e.instancingColor===!0&&Bt.instanceColor===null||Bt.isInstancedMesh&&_e.instancingColor===!1&&Bt.instanceColor!==null||Bt.isInstancedMesh&&_e.instancingMorph===!0&&Bt.morphTexture===null||Bt.isInstancedMesh&&_e.instancingMorph===!1&&Bt.morphTexture!==null||_e.envMap!==Se||Ut.fog===!0&&_e.fog!==se||_e.numClippingPlanes!==void 0&&(_e.numClippingPlanes!==_t.numPlanes||_e.numIntersection!==_t.numIntersection)||_e.vertexAlphas!==Pe||_e.vertexTangents!==Ve||_e.morphTargets!==xe||_e.morphNormals!==He||_e.morphColors!==dn||_e.morphTargetsCount!==Wn||_e.numLightProbeGrids!==zo(S.state.lightProbeGridArray)?$e=!0:(_e.outputColorSpace!==ie||_e.toneMapping!==rn)&&(_s=!0):($e=!0,_e.__version=Ut.version);let Tn=_e.currentProgram;($e===!0||_s===!0)&&(Tn=_s===!0?il(Ut,wt,Bt,ie,rn):Bs(Ut,wt,Bt),k&&Ut.isNodeMaterial&&k.onUpdateProgram(Ut,Tn,_e));let Ur=!1,Gi=!1,Ni=!1,qe=Tn.getUniforms(),An=_e.uniforms;if(Ft.useProgram(Tn.program)&&(Ur=!0,Gi=!0,Ni=!0),Ut.id!==E&&(E=Ut.id,Gi=!0),Ur||z!==Y){Ft.buffers.depth.getReversed()&&Y.reversedDepth!==!0&&(Y._reversedDepth=!0,Y.updateProjectionMatrix()),qe.setValue(tt,"projectionMatrix",Y.projectionMatrix),qe.setValue(tt,"viewMatrix",Y.matrixWorldInverse);let yt=qe.map.cameraPosition;yt!==void 0&&yt.setValue(tt,q.setFromMatrixPosition(Y.matrixWorld)),Lt.logarithmicDepthBuffer&&qe.setValue(tt,"logDepthBufFC",2/(Math.log(Y.far+1)/Math.LN2)),(Ut.isMeshPhongMaterial||Ut.isMeshToonMaterial||Ut.isMeshLambertMaterial||Ut.isMeshBasicMaterial||Ut.isMeshStandardMaterial||Ut.isShaderMaterial)&&qe.setValue(tt,"isOrthographic",Y.isOrthographicCamera===!0),z!==Y&&(z=Y,Gi=!0,Ni=!0)}if(_e.needsLights&&(Yn.state.sunShadowMap.length>0&&qe.setValue(tt,"sunShadowMap",Yn.state.sunShadowMap,Jt),Yn.state.directionalShadowMap.length>0&&qe.setValue(tt,"directionalShadowMap",Yn.state.directionalShadowMap,Jt),Yn.state.spotShadowMap.length>0&&qe.setValue(tt,"spotShadowMap",Yn.state.spotShadowMap,Jt),Yn.state.pointShadowMap.length>0&&qe.setValue(tt,"pointShadowMap",Yn.state.pointShadowMap,Jt)),Bt.isSkinnedMesh){qe.setOptional(tt,Bt,"bindMatrix"),qe.setOptional(tt,Bt,"bindMatrixInverse");let nt=Bt.skeleton;nt&&(nt.boneTexture===null&&nt.computeBoneTexture(),qe.setValue(tt,"boneTexture",nt.boneTexture,Jt))}Bt.isBatchedMesh&&(qe.setOptional(tt,Bt,"batchingTexture"),qe.setValue(tt,"batchingTexture",Bt._matricesTexture,Jt),qe.setOptional(tt,Bt,"batchingIdTexture"),qe.setValue(tt,"batchingIdTexture",Bt._indirectTexture,Jt),qe.setOptional(tt,Bt,"batchingColorTexture"),Bt._colorsTexture!==null&&qe.setValue(tt,"batchingColorTexture",Bt._colorsTexture,Jt));let gi=Xt.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&rt.update(Bt,Xt,Tn),(Gi||_e.receiveShadow!==Bt.receiveShadow)&&(_e.receiveShadow=Bt.receiveShadow,qe.setValue(tt,"receiveShadow",Bt.receiveShadow)),(Ut.isMeshStandardMaterial||Ut.isMeshLambertMaterial||Ut.isMeshPhongMaterial)&&Ut.envMap===null&&wt.environment!==null&&(An.envMapIntensity.value=wt.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=Wv()),Gi){if(qe.setValue(tt,"toneMappingExposure",b.toneMappingExposure),_e.needsLights&&rl(An,Ni),se&&Ut.fog===!0&&dt.refreshFogUniforms(An,se),dt.refreshMaterialUniforms(An,Ut,K,W,S.state.transmissionRenderTarget[Y.id]),_e.needsLights&&_e.numLightProbeGrids>0){let nt=v,yt=0;for(let St of S.state.lightProbeGridArray)St.texture!==null&&(nt.textures[yt]=St.texture,nt.min[yt]=St.boundingBox.min,nt.max[yt]=St.boundingBox.max,nt.resolution[yt]=St.resolution,nt.intensity[yt]=St.intensity,yt++);for(let St in nt)nt[St].length=yt;An.probesSH.value=nt.textures,An.probesMin.value=nt.min,An.probesMax.value=nt.max,An.probesResolution.value=nt.resolution,An.probesIntensity.value=nt.intensity}Co.upload(tt,sl(_e),An,Jt)}if(Ut.isShaderMaterial&&Ut.uniformsNeedUpdate===!0&&(Co.upload(tt,sl(_e),An,Jt),Ut.uniformsNeedUpdate=!1),Ut.isSpriteMaterial&&qe.setValue(tt,"center",Bt.center),qe.setValue(tt,"modelViewMatrix",Bt.modelViewMatrix),qe.setValue(tt,"normalMatrix",Bt.normalMatrix),qe.setValue(tt,"modelMatrix",Bt.matrixWorld),Ut.uniformsGroups!==void 0){let nt=Ut.uniformsGroups;for(let yt=0,St=nt.length;yt<St;yt++){let Ct=nt[yt];Zt.update(Ct,Tn),Zt.bind(Ct,Tn)}}return Tn}function rl(Y,wt){Y.ambientLightColor.needsUpdate=wt,Y.sunLights.needsUpdate=wt,Y.sunLightShadows.needsUpdate=wt,Y.directionalLights.needsUpdate=wt,Y.directionalLightShadows.needsUpdate=wt,Y.pointLights.needsUpdate=wt,Y.pointLightShadows.needsUpdate=wt,Y.spotLights.needsUpdate=wt,Y.spotLightShadows.needsUpdate=wt,Y.rectAreaLights.needsUpdate=wt,Y.hemisphereLights.needsUpdate=wt}function nu(Y){return Y.isMeshLambertMaterial||Y.isMeshToonMaterial||Y.isMeshPhongMaterial||Y.isMeshStandardMaterial||Y.isShadowMaterial||Y.isShaderMaterial&&Y.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(Y,wt,Xt){let Ut=Wt.get(Y);Ut.__autoAllocateDepthBuffer=Y.resolveDepthBuffer===!1,Ut.__autoAllocateDepthBuffer===!1&&(Ut.__useRenderToTexture=!1),Wt.get(Y.texture).__webglTexture=wt,Wt.get(Y.depthTexture).__webglTexture=Ut.__autoAllocateDepthBuffer?void 0:Xt,Ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(Y,wt){let Xt=Wt.get(Y);Xt.__webglFramebuffer=wt,Xt.__useDefaultFramebuffer=wt===void 0},this.setRenderTarget=function(Y,wt=0,Xt=0){D=Y,C=wt,L=Xt;let Ut=null,Bt=!1,se=!1;if(Y){let ie=Wt.get(Y);if(ie.__useDefaultFramebuffer!==void 0){Ft.bindFramebuffer(tt.FRAMEBUFFER,ie.__webglFramebuffer),$.copy(Y.viewport),w.copy(Y.scissor),R=Y.scissorTest,Ft.viewport($),Ft.scissor(w),Ft.setScissorTest(R),E=-1;return}else if(ie.__webglFramebuffer===void 0)Jt.setupRenderTarget(Y);else if(ie.__hasExternalTextures)Jt.rebindTextures(Y,Wt.get(Y.texture).__webglTexture,Wt.get(Y.depthTexture).__webglTexture);else if(Y.depthBuffer){let Pe=Y.depthTexture;if(ie.__boundDepthTexture!==Pe){if(Pe!==null&&Wt.has(Pe)&&(Y.width!==Pe.image.width||Y.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(Y)}}let re=Y.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(se=!0);let Se=Wt.get(Y).__webglFramebuffer;Y.isWebGLCubeRenderTarget?(Array.isArray(Se[wt])?Ut=Se[wt][Xt]:Ut=Se[wt],Bt=!0):Y.samples>0&&Jt.useMultisampledRTT(Y)===!1?Ut=Wt.get(Y).__webglMultisampledFramebuffer:Array.isArray(Se)?Ut=Se[Xt]:Ut=Se,$.copy(Y.viewport),w.copy(Y.scissor),R=Y.scissorTest}else $.copy(pt).multiplyScalar(K).round(),w.copy(Mt).multiplyScalar(K).round(),R=ft;if(Xt!==0&&(Ut=O),Ft.bindFramebuffer(tt.FRAMEBUFFER,Ut)&&Ft.drawBuffers(Y,Ut),Ft.viewport($),Ft.scissor(w),Ft.setScissorTest(R),Bt){let ie=Wt.get(Y.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie.__webglTexture,Xt)}else if(se){let ie=wt;for(let re=0;re<Y.textures.length;re++){let Se=Wt.get(Y.textures[re]);tt.framebufferTextureLayer(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0+re,Se.__webglTexture,Xt,ie)}}else if(Y!==null&&Xt!==0){let ie=Wt.get(Y.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,ie.__webglTexture,Xt)}E=-1};function ko(Y){let wt=Wt.get(Y);return(wt.__readFormat!==Y.format||wt.__readType!==Y.type)&&(wt.__readFormat=Y.format,wt.__readType=Y.type,wt.__formatReadable=Lt.textureFormatReadable(Y.format),wt.__typeReadable=Lt.textureTypeReadable(Y.type)),wt}this.readRenderTargetPixels=function(Y,wt,Xt,Ut,Bt,se,me,ie=0){if(!(Y&&Y.isWebGLRenderTarget)){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let re=Wt.get(Y).__webglFramebuffer;if(Y.isWebGLCubeRenderTarget&&me!==void 0&&(re=re[me]),Array.isArray(re)&&(re=re[0]),re){let Se=Ft.getBoundFramebuffer(tt.READ_FRAMEBUFFER);Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,re);try{let Pe=Y.textures[ie],Ve=Pe.format,xe=Pe.type;Y.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+ie);let He=ko(Pe);if(He.__formatReadable===!1){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}wt>=0&&wt<=Y.width-Ut&&Xt>=0&&Xt<=Y.height-Bt&&tt.readPixels(wt,Xt,Ut,Bt,Gt.convert(Ve),Gt.convert(xe),se)}finally{Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(Y,wt,Xt,Ut,Bt,se,me,ie=0){if(!(Y&&Y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let re=Wt.get(Y).__webglFramebuffer;if(Y.isWebGLCubeRenderTarget&&me!==void 0&&(re=re[me]),Array.isArray(re)&&(re=re[0]),re)if(wt>=0&&wt<=Y.width-Ut&&Xt>=0&&Xt<=Y.height-Bt){let Se=Ft.getBoundFramebuffer(tt.READ_FRAMEBUFFER);Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,re);let Pe=Y.textures[ie],Ve=Pe.format,xe=Pe.type;Y.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+ie);let He=ko(Pe);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dn=tt.createBuffer();tt.bindBuffer(tt.PIXEL_PACK_BUFFER,dn),tt.bufferData(tt.PIXEL_PACK_BUFFER,se.byteLength,tt.STREAM_READ),tt.readPixels(wt,Xt,Ut,Bt,Gt.convert(Ve),Gt.convert(xe),0),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,Se);let rn=tt.fenceSync(tt.SYNC_GPU_COMMANDS_COMPLETE,0);return tt.flush(),await Ip(tt,rn,4),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,dn),tt.getBufferSubData(tt.PIXEL_PACK_BUFFER,0,se),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),tt.deleteBuffer(dn),tt.deleteSync(rn),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(Y,wt=null,Xt=0){let Ut=Math.pow(2,-Xt),Bt=Math.floor(Y.image.width*Ut),se=Math.floor(Y.image.height*Ut),me=wt!==null?wt.x:0,ie=wt!==null?wt.y:0;Jt.setTexture2D(Y,0),Ft.activeTexture(tt.TEXTURE0),tt.copyTexSubImage2D(tt.TEXTURE_2D,Xt,0,0,me,ie,Bt,se),Ft.unbindTexture()},this.copyTextureToTexture=function(Y,wt,Xt=null,Ut=null,Bt=0,se=0){let me,ie,re,Se,Pe,Ve,xe,He,dn,rn=Y.isCompressedTexture?Y.mipmaps[se]:Y.image;if(Xt!==null)me=Xt.max.x-Xt.min.x,ie=Xt.max.y-Xt.min.y,re=Xt.isBox3?Xt.max.z-Xt.min.z:1,Se=Xt.min.x,Pe=Xt.min.y,Ve=Xt.isBox3?Xt.min.z:0;else{let qe=Math.pow(2,-Bt);me=Math.floor(Y.width*qe),ie=Math.floor(Y.height*qe),Y.isDataArrayTexture?re=rn.depth:Y.isData3DTexture?re=Math.floor(rn.depth*qe):re=1,Se=0,Pe=0,Ve=0}Ut!==null?(xe=Ut.x,He=Ut.y,dn=Ut.z):(xe=0,He=0,dn=0);let on=Gt.convert(wt.format),Wn=Gt.convert(wt.type),_e;wt.isData3DTexture?(Jt.setTexture3D(wt,0),_e=tt.TEXTURE_3D):wt.isDataArrayTexture||wt.isCompressedArrayTexture?(Jt.setTexture2DArray(wt,0),_e=tt.TEXTURE_2D_ARRAY):(Jt.setTexture2D(wt,0),_e=tt.TEXTURE_2D),Ft.activeTexture(tt.TEXTURE0),Ft.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,wt.flipY),Ft.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,wt.premultiplyAlpha),Ft.pixelStorei(tt.UNPACK_ALIGNMENT,wt.unpackAlignment);let Yn=Ft.getParameter(tt.UNPACK_ROW_LENGTH),$e=Ft.getParameter(tt.UNPACK_IMAGE_HEIGHT),_s=Ft.getParameter(tt.UNPACK_SKIP_PIXELS),Tn=Ft.getParameter(tt.UNPACK_SKIP_ROWS),Ur=Ft.getParameter(tt.UNPACK_SKIP_IMAGES);Ft.pixelStorei(tt.UNPACK_ROW_LENGTH,rn.width),Ft.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,rn.height),Ft.pixelStorei(tt.UNPACK_SKIP_PIXELS,Se),Ft.pixelStorei(tt.UNPACK_SKIP_ROWS,Pe),Ft.pixelStorei(tt.UNPACK_SKIP_IMAGES,Ve);let Gi=Y.isDataArrayTexture||Y.isData3DTexture,Ni=wt.isDataArrayTexture||wt.isData3DTexture;if(Y.isDepthTexture){let qe=Wt.get(Y),An=Wt.get(wt),gi=Wt.get(qe.__renderTarget),nt=Wt.get(An.__renderTarget);Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,gi.__webglFramebuffer),Ft.bindFramebuffer(tt.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let yt=0;yt<re;yt++)Gi&&(tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Wt.get(Y).__webglTexture,Bt,Ve+yt),tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Wt.get(wt).__webglTexture,se,dn+yt)),tt.blitFramebuffer(Se,Pe,Se+me,Pe+ie,xe,He,xe+me,He+ie,tt.DEPTH_BUFFER_BIT,tt.NEAREST);Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else if(Bt!==0||Y.isRenderTargetTexture||Wt.has(Y)){let qe=Wt.get(Y),An=Wt.get(wt);Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,B),Ft.bindFramebuffer(tt.DRAW_FRAMEBUFFER,A);for(let gi=0;gi<re;gi++)Gi?tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,qe.__webglTexture,Bt,Ve+gi):tt.framebufferTexture2D(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,qe.__webglTexture,Bt),Ni?tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,An.__webglTexture,se,dn+gi):tt.framebufferTexture2D(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,An.__webglTexture,se),Bt!==0?tt.blitFramebuffer(Se,Pe,Se+me,Pe+ie,xe,He,xe+me,He+ie,tt.COLOR_BUFFER_BIT,tt.NEAREST):Ni?tt.copyTexSubImage3D(_e,se,xe,He,dn+gi,Se,Pe,me,ie):tt.copyTexSubImage2D(_e,se,xe,He,Se,Pe,me,ie);Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else Ni?Y.isDataTexture||Y.isData3DTexture?tt.texSubImage3D(_e,se,xe,He,dn,me,ie,re,on,Wn,rn.data):wt.isCompressedArrayTexture?tt.compressedTexSubImage3D(_e,se,xe,He,dn,rn.width,rn.height,re,on,rn.data):tt.texSubImage3D(_e,se,xe,He,dn,me,ie,re,on,Wn,rn):Y.isDataTexture?tt.texSubImage2D(tt.TEXTURE_2D,se,xe,He,me,ie,on,Wn,rn.data):Y.isCompressedTexture?tt.compressedTexSubImage2D(tt.TEXTURE_2D,se,xe,He,rn.width,rn.height,on,rn.data):tt.texSubImage2D(tt.TEXTURE_2D,se,xe,He,me,ie,on,Wn,rn);Ft.pixelStorei(tt.UNPACK_ROW_LENGTH,Yn),Ft.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,$e),Ft.pixelStorei(tt.UNPACK_SKIP_PIXELS,_s),Ft.pixelStorei(tt.UNPACK_SKIP_ROWS,Tn),Ft.pixelStorei(tt.UNPACK_SKIP_IMAGES,Ur),se===0&&wt.generateMipmaps===!0&&wt.mipmapsAutoUpdate===!0&&tt.generateMipmap(_e),Ft.unbindTexture()},this.initRenderTarget=function(Y){Wt.get(Y).__webglFramebuffer===void 0&&Jt.setupRenderTarget(Y)},this.initTexture=function(Y){Y.isCubeTexture?Jt.setTextureCube(Y,0):Y.isData3DTexture?Jt.setTexture3D(Y,0):Y.isDataArrayTexture||Y.isCompressedArrayTexture?Jt.setTexture2DArray(Y,0):Jt.setTexture2D(Y,0),Ft.unbindTexture()},this.resetState=function(){C=0,L=0,D=null,Ft.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ye._getUnpackColorSpace()}};var v0={type:"change"},Ff={type:"start"},M0={type:"end"},Ah=new Es,b0=new $n,Xv=Math.cos(70*Dn.DEG2RAD),kn=new at,vi=2*Math.PI,tn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Of=1e-6,Rh=class extends Da{constructor(t,e=null){super(t,e),this.state=tn.NONE,this.target=new at,this.cursor=new at,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:js.ROTATE,MIDDLE:js.DOLLY,RIGHT:js.PAN},this.touches={ONE:Ks.ROTATE,TWO:Ks.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new at,this._lastQuaternion=new hi,this._lastTargetPosition=new at,this._quat=new hi().setFromUnitVectors(t.up,new at(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Zs,this._sphericalDelta=new Zs,this._scale=1,this._panOffset=new at,this._rotateStart=new zt,this._rotateEnd=new zt,this._rotateDelta=new zt,this._panStart=new zt,this._panEnd=new zt,this._panDelta=new zt,this._dollyStart=new zt,this._dollyEnd=new zt,this._dollyDelta=new zt,this._dollyDirection=new at,this._mouse=new zt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Yv.bind(this),this._onPointerDown=qv.bind(this),this._onPointerUp=$v.bind(this),this._onContextMenu=eb.bind(this),this._onMouseWheel=Kv.bind(this),this._onKeyDown=Jv.bind(this),this._onTouchStart=Qv.bind(this),this._onTouchMove=tb.bind(this),this._onMouseDown=Zv.bind(this),this._onMouseMove=jv.bind(this),this._interceptControlDown=nb.bind(this),this._interceptControlUp=ib.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=tn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(v0),this.update(),this.state=tn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;kn.copy(e).sub(this.target),kn.applyQuaternion(this._quat),this._spherical.setFromVector3(kn),this.autoRotate&&this.state===tn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=vi:n>Math.PI&&(n-=vi),s<-Math.PI?s+=vi:s>Math.PI&&(s-=vi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(kn.setFromSpherical(this._spherical),kn.applyQuaternion(this._quatInverse),e.copy(this.target).add(kn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let l=kn.length();o=this._clampDistance(l*this._scale);let a=l-o;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),r=!!a}else if(this.object.isOrthographicCamera){let l=new at(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=a!==this.object.zoom;let c=new at(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),o=kn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ah.origin.copy(this.object.position),Ah.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ah.direction))<Xv?this.object.lookAt(this.target):(b0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ah.intersectPlane(b0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Of||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Of||this._lastTargetPosition.distanceToSquared(this.target)>Of?(this.dispatchEvent(v0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?vi/60*this.autoRotateSpeed*t:vi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){kn.setFromMatrixColumn(e,0),kn.multiplyScalar(-t),this._panOffset.add(kn)}_panUp(t,e){this.screenSpacePanning===!0?kn.setFromMatrixColumn(e,1):(kn.setFromMatrixColumn(e,0),kn.crossVectors(this.object.up,kn)),kn.multiplyScalar(t),this._panOffset.add(kn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;kn.copy(s).sub(this.target);let r=kn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,l=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(vi*this._rotateDelta.x/e.clientHeight),this._rotateUp(vi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(vi*this._rotateDelta.x/e.clientHeight),this._rotateUp(vi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(o,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new zt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function qv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Yv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function $v(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(M0),this.state=tn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Zv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case js.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=tn.DOLLY;break;case js.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=tn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=tn.ROTATE}break;case js.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=tn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=tn.PAN}break;default:this.state=tn.NONE}this.state!==tn.NONE&&this.dispatchEvent(Ff)}function jv(i){switch(this.state){case tn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case tn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case tn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Kv(i){this.enabled===!1||this.enableZoom===!1||this.state!==tn.NONE||(i.preventDefault(),this.dispatchEvent(Ff),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(M0))}function Jv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Qv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ks.ROTATE:if(this.enableRotate===!1){this.state=tn.NONE;break}this._handleTouchStartRotate(i),this.state=tn.TOUCH_ROTATE;break;case Ks.PAN:if(this.enablePan===!1){this.state=tn.NONE;break}this._handleTouchStartPan(i),this.state=tn.TOUCH_PAN;break;default:this.state=tn.NONE}break;case 2:switch(this.touches.TWO){case Ks.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=tn.TOUCH_DOLLY_PAN;break;case Ks.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=tn.TOUCH_DOLLY_ROTATE;break;default:this.state=tn.NONE}break;default:this.state=tn.NONE}this.state!==tn.NONE&&this.dispatchEvent(Ff)}function tb(i){switch(this._trackPointer(i),this.state){case tn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case tn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case tn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case tn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=tn.NONE}}function eb(i){this.enabled!==!1&&i.preventDefault()}function nb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ib(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ie={w:1316,d:944},nr=-28,yn=205,Ph=260,Ih=[[0,0,1316,32],[0,0,32,944],[1284,0,1316,944],[0,912,383.5,944],[351,862,383.5,944],[351,862,965.5,894],[932.5,862,965.5,944],[932.5,912,1316,944],[217,32,227,402],[217,364.5,227,552],[32,211.5,217,221.5],[557,32,567,364.5],[867,32,877,364.5],[217,364.5,877,392],[32,552,965.5,579],[351,579,361.5,912],[607.5,579,617.5,862],[804,579,814,862],[814,715.5,965.5,725],[954.5,552,965.5,862]],ir=[525,579,582,609.5],Rr=[[217,37,227,117],[217,402,227,492],[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579],[698,552,798.5,579],[814,552,903.5,579],[607.5,767,617.5,857],[804,730,814,800],[698.5,862,798,894]],Cr=[{id:"wejsciowe",hinge:[792.5,867],closed:[-1,0],swing:[0,-1],w:88.5,exterior:!0},{id:"kotlownia",hinge:[617.5,852],closed:[0,-1],swing:[1,0],w:80,glass:0},{id:"wiatrolap",hinge:[704,552],closed:[1,0],swing:[0,-1],w:89,glass:0},{id:"wc",hinge:[899,552],closed:[-1,0],swing:[0,-1],w:80.5,glass:2},{id:"pokoj_pd",hinge:[345.5,579],closed:[-1,0],swing:[0,1],w:80,glass:5},{id:"sypialnia",hinge:[266,364.5],closed:[1,0],swing:[0,-1],w:80,glass:5},{id:"pokoj_pn",hinge:[783,364.5],closed:[-1,0],swing:[0,-1],w:80,glass:5},{id:"garderoba",hinge:[227,42],closed:[0,1],swing:[1,0],w:70,glass:5},{id:"lazienka",hinge:[227,406.5],closed:[0,1],swing:[1,0],w:80,glass:2}],sr={id:"spizarnia",x:800,y0:726,y1:804,travel:72,open:.25,glass:5},Kn=[{id:"sypialnia",rect:[297,0,437,32],z0:0,z1:230,outer:"n",depth:19,sashes:["sypialnia_l","sypialnia_p"]},{id:"pokoj_pn",rect:[637,0,777,32],z0:90,z1:230,outer:"n",depth:19,sashes:["pokoj_pn_l","pokoj_pn_p"]},{id:"salon",rect:[946,0,1215,32],z0:0,z1:230,outer:"n",depth:16,sashes:["salon",null],psk:!0},{id:"jadalnia",rect:[1284,426.5,1316,517],z0:0,z1:230,outer:"e",depth:19,sashes:["jadalnia"]},{id:"lazienka",rect:[0,301,32,421],z0:160,z1:230,outer:"w",depth:19,sashes:["lazienka"]},{id:"pokoj_pd",rect:[121.5,912,261.5,944],z0:90,z1:230,outer:"s",depth:19,sashes:["pokoj_pd_l","pokoj_pd_p"]},{id:"kotlownia",rect:[452.5,862,542.5,894],z0:90,z1:210,outer:"s",depth:19,sashes:["kotlownia"]},{id:"kuchnia",rect:[1054,912,1194,944],z0:93,z1:230,outer:"s",depth:19,sashes:["kuchnia_l","kuchnia_p"]}],bi=[{id:"garderoba",name:"Garderoba",floor:"panel",rect:[32,32,217,211.5],view:125,progi:[[217,37,227,117]]},{id:"lazienka",name:"Łazienka",floor:"jasny",rect:[32,221.5,217,552],label:[168,520],progi:[[217,402,227,492]]},{id:"sypialnia",name:"Sypialnia",floor:"panel",rect:[227,32,557,364.5],label:[318,335]},{id:"pokoj_pn",name:"Pokój",floor:"panel",rect:[567,32,867,364.5],label:[622,341]},{id:"salon",name:"Salon",floor:"gres",rect:[877,32,1284,364.5]},{id:"jadalnia",name:"Jadalnia",floor:"gres",rect:[877,364.5,1284,579],poly:[[877,364.5],[1284,364.5],[1284,579],[965.5,579],[965.5,552],[877,552]]},{id:"kuchnia",name:"Kuchnia",floor:"gres",rect:[965.5,579,1284,912],view:180},{id:"przedpokoj",name:"Przedpokój",floor:"gres",rect:[227,392,877,552],progi:[[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579]]},{id:"pokoj_pd",name:"Pokój",floor:"panel",rect:[32,579,351,912],label:[292,700]},{id:"kotlownia",name:"Kotłownia",floor:"beton",rect:[361.5,579,607.5,862]},{id:"wiatrolap",name:"Wiatrołap",floor:"marmur",rect:[617.5,579,804,862],label:[718,752],progi:[[698,552,798.5,579],[607.5,767,617.5,857]]},{id:"wc",name:"WC",floor:"bialy",rect:[814,579,954.5,715.5],label:[848,594],progi:[[814,552,903.5,579]]},{id:"spizarnia",name:"Spiżarnia",floor:"marmur",rect:[814,725,954.5,862],view:-125,progi:[[804,730,814,800]]}],w0=[{room:"wc",n:"s",at:579,span:[814,954.5],joint:879.5,door:[814,903.5]},{room:"wc",n:"n",at:715.5,span:[814,954.5],joint:889},{room:"wc",n:"e",at:814,span:[579,715.5],joint:640.5},{room:"wc",n:"w",at:954.5,span:[579,715.5],joint:640.5}],qa={room:"wc",rect:[936.5,579.4,954.1,667],h:120},Mi={room:[814,579,954.5,715.5],toilet:{wall:936.5,y:635,len:52,width:36,top:43},flush:{w:24,h:17,z:102},vanity:{rect:[825,677.5,873,715.1],bottom:30,top:86},shelf:{rect:[920,687,951,713],h:78,trays:[10,38,66]},mirror:{x:851,z:171,r:24,hook:221,wall:715.5},plafon:{x:884,y:647,r:15},wallArt:{y:637,z:172,w:26,h:28}},oi={room:[227,32,557,364.5],walls:[{n:"s",at:32,span:[227,557],color:10984902,open:[297,437,230]},{n:"n",at:364.5,span:[227,557],color:10984902,open:[261.5,351]},{n:"e",at:227,span:[32,364.5],color:10984902,open:[37,117]},{n:"w",at:557,span:[32,364.5],color:10984902}],bed:{y:212,w:180,len:200,head:6},stand:{w:45,d:38,h:42},stands:[[336,1],[88,-1]],chest:{y0:146,y1:282,d:40,h:86},tv:{w:110,h:63},rug:[274,150,338,290],curtains:{rod:[250,492],z:244,panels:[[256,312],[424,486]]},picture:{x:462,z:165,w:23,h:31},switches:[[362,378],[388,396]],chandelier:{x:392,y:198,canopy:19,power2:25,power1:14,adapt:.02,pendants:{sypialnia_2:[[-11,8,82],[12,5,52]],sypialnia_1:[[0,-12,68]]}}},Je={room:[567,32,867,364.5],walls:[{n:"s",at:32,span:[567,867],color:10263714,open:[637,777,230,90]},{n:"n",at:364.5,span:[567,867],color:12826296,open:[698,788]},{n:"e",at:567,span:[32,364.5],color:12826296},{n:"w",at:867,span:[32,364.5],color:10263714}],sofa:[568.5,112,656,312],desk:{rect:[646,45,786,107],h:74},chair:{x:712,y:126},wardrobe:{rect:[815,34,865.5,124],h:185},trolley:{rect:[832,129,864,161],h:80},chest:{rect:[821,167,865.5,281],h:85},shelf:{rect:[826,284,865.5,362],h:130},rug:[680,158,768,312],tables:{x:724,ys:[193,239],a:45,h:42},blind:{rod:[617,797],z:246,span:[626,788],bottom:160},clock:{y:228,z:185,r:18},poster:{y:216,z:200,w:34,h:46},tiles:{x:605,z:180,a:15,cells:[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3]],power:7},switches:[[655,663],[672,680]],lamp:{x:717,y:198,r:21,top:235,bottom:197,power:34,adapt:.012}},sn={room:[32,579,351,912],walls:[{n:"s",at:579,span:[32,351],color:10726056,open:[261.5,351]},{n:"n",at:912,span:[32,351],color:10726056,open:[121.5,261.5,230,90]},{n:"e",at:32,span:[579,912],color:10726056},{n:"w",at:351,span:[579,912],color:2763056}],corner:{x:122,y:674,d:38,h:194},shelves:[[674.5,730],[821,876]],chest:{y0:730.5,y1:820.5,h:119.5},depth:37,tv:{w:85,h:56},desk:{rect:[122.5,581,241,657],h:72},chair:{x:193,y:678},posters:{xs:[156,188,220],z:168.3,w:29,h:40},switches:[[204,212],[227,235]],sofa:[242,766,350,911],graffiti:{y:826.5,z:160,w:100,h:70},rug:{x:172.5,y:830,r:51},table:{x:173,y:832,a:41,h:45},basket:{x:50,y:893},blind:{rod:[98,285],z:246,span:[110,273],bottom:160},strip:{x:349,y:910,power:9},lamp:{x:191.5,y:745,z:215,power:26,adapt:.012}},Hn={room:[32,221.5,217,552],walls:[{n:"s",at:221.5,span:[32,217],joint:37},{n:"e",at:32,span:[221.5,456],joint:251,open:[301,421,230,160]},{n:"e",at:32,span:[456,552],joint:462,dark:!0},{n:"n",at:552,span:[32,128],joint:38,dark:!0},{n:"n",at:552,span:[128,217],joint:128},{n:"w",at:217,span:[221.5,552],joint:312,open:[402,492]}],band:120,bath:{rect:[33,222.5,208,297],h:57},mixer:{x:128,shower:104,z:86},vanity:{rect:[170,303,216.5,391],bottom:33,top:78},mirror:{y:352,z:155,w:72,h:50},switches:[[299,307],[307.4,315.4]],cistern:{rect:[32.5,328,53,388],h:108},toilet:{y:358,len:53,width:37,top:43},paper:{x:62,y:397},rack:{rect:[34,410,66,444],h:80},shower:{rect:[32.5,461.5,122.5,551.5],h:5,glass:195,column:76},rug:[92,316,150,416],pendants:[[128,292],[128,470]],lamp:{x:128,y:384,z:200,power:30,adapt:.022}},Jn={room:[617.5,579,804,862],walls:[{n:"s",at:579,span:[617.5,804],color:8365499,open:[698,798.5]},{n:"n",at:862,span:[617.5,804],color:8365499,open:[698.5,798]},{n:"e",at:617.5,span:[579,862],color:8365499,open:[767,857]},{n:"w",at:804,span:[579,862],color:8365499,open:[730,800]}],cabinet:{rect:[618.5,581,656,627],h:206,split:166},bench:{y1:731,h:46,panel:204,rail:[160,177]},vase:{x:634,y:744},niche:[698.5,862,798,867],mats:{leaves:[710,584,788,626],entrance:[705.5,812,784.5,866.5]},charms:[[684,168],[658,163]],switches:[667,691],keys:{y0:818,y1:846,z:152},plafon:{x:711,y:712,r:21,power:32,adapt:.022}},Ya={room:[32,32,217,211.5],walls:[{n:"s",at:32,span:[32,217],color:11775655},{n:"n",at:211.5,span:[32,217],color:11775655},{n:"e",at:32,span:[32,211.5],color:11775655},{n:"w",at:217,span:[32,211.5],color:11775655,open:[37,117]}],facing:{rect:[32.5,33,91,133],h:201},left:{rect:[32.5,153,133,211],h:201},lamp:{x:146,y:104,z:203,power:26,adapt:.02}},Lh={walls:[{n:"s",at:725,span:[814,954.5],color:10724776},{n:"n",at:862,span:[814,954.5],color:10724776},{n:"e",at:814,span:[725,862],color:10724776,open:[726,804]},{n:"w",at:954.5,span:[725,862],color:10724776}],racks:[{rect:[913,726.5,953,816.5],h:180,shelves:5,side:2},{rect:[863,820.5,953,860.5],h:180,shelves:5,side:3}],lamp:{x:884.25,y:793.5,power:1.05}},er=11710122,cn={walls:[{n:"s",at:579,span:[361.5,525],color:er},{n:"s",at:579,span:[582,607.5],color:er},{n:"s",at:609.5,span:[524.6,582.4],color:er,wall:[1,579]},{n:"w",at:525,span:[579,609.9],color:er,wall:[1,579]},{n:"e",at:582,span:[579,609.9],color:er,wall:[1,579]},{n:"n",at:862,span:[361.5,607.5],color:er,open:[452.5,542.5,210,90]},{n:"e",at:361.5,span:[579,862],color:er},{n:"w",at:607.5,span:[579,862],color:er,open:[767,857]}],boiler:{x:458,back:635,w:67.5,body:63.5,deep:58,doors:64.5,top:66,belly:73.8,h:171,split:82,slit:148,burner:51},flue:{y:594,z:64,to:525},tank:{x:397,y:650,r:33.5,h:110},blue:{x:380,y:598,r:16,z:[151,188]},grey:{x:584,y:636,r:18,h:52},racks:{x:[363.5,393.5],y:[[706,766],[766,826]],h:130},strips:[[207,839.5,[47,20,30,30,20]],[180,839.5,[47,20,30,30,20]]],fuses:{x:[408.5,437.5],z:[129,229]},soot:{x:[543.5,563.5],z:[30,60]},grille:{x:[558.5,573.5],z:[221,251]},water:{y:851,copper:61,white:53,from:513,split:446,meter:402,end:371},bins:{rect:[569,667,604,757],z:80,colors:[3116885,1722296,15779870]},lamp:{x:484.5,y:720.5,rim:201,power:1.1}},Lo=13026241,hn={room:[877,32,1284,364.5],walls:[{n:"s",at:32,span:[877,1284],color:8368560,open:[946,1215,230]},{n:"e",at:877,span:[32,392],color:8368560},{n:"w",at:1284,span:[32,426.5],color:Lo}],tv:{y:180,z:130,w:145,h:83},cabinet:{y0:72,y1:292,d:42,z0:8,h:40,splits:[[156,163],[218,225]]},speakers:[[879,295,914,321],[879,45.5,914,71.5]],aquarium:{rect:[880,326,915,361],h:84,tank:38},curtains:{rod:[890,1272],z:245,panels:[[899,948],[1213,1262]]},sofa:{x0:1078,x1:1282,y0:46,y1:300,d:98},table:{x:1124,y:204,w:80,l:80,h:42},rug:{x:1124,y:204,r:50},clock:{y:186,z:172,r:40},ac:{y0:246,y1:346,z0:214,z1:244},strip:{x:1279,y:37,h:200,power:6},under:{power:4},tree:{x:1010,y:92,r:50,h:165},plant:{x:1010,y:92,r:42,h:82,leaves:34,blooms:4},moose:[[932,61],[949,73]],gift:{x:938,y:104,w:21,h:21},bauble:{x:1e3,y:176,r:27},lamp:{x:1080,y:205,z:230,power:36,adapt:.008}},Ds={walls:[{n:"w",at:1284,span:[426.5,579],color:Lo,open:[426.5,517,230]},{n:"e",at:965.5,span:[552,579],color:Lo},{n:"n",at:552,span:[877,965.5],color:10003376,open:[877,903.5]}],table:{x:1196,y:471.75,l:160,w:80,h:76},chairs:[1157,1235],seat:48,plant:{x:1196,y:471.75,r:21,h:27,leaves:22,blooms:1},pendants:{step:32,z:186,power2:.62,power1:.31}},ln={room:[965.5,579,1284,912],walls:[{n:"w",at:1284,span:[579,912],color:Lo},{n:"e",at:965.5,span:[579,912],color:Lo},{n:"n",at:912,span:[965.5,1284],color:Lo,open:[1054,1194,230,93]}],depth:58,top:94.5,thick:3.8,plinth:10,drawers:[41.7,73.8],upper:{z0:151.4,z1:224,mid:189,depth:37},towerH:224,south:{filler:4,doors:[43.5,34.5,34.5,44.5,36.5]},east:{tower:[689.5,750],hob:[789,849],uppers:[750,789,849,911.5]},west:{end:689.5,split:789,sink:[974.6,795.2,1018.6,857.2],bowl:[978,798.5,1015,835.5],tap:[981.2,840.6],uppers:[689.5,737,788,849,911.5]},display:{rect:[1244,654.5,1283.5,689.3],h:224},fridge:{at:[966.5,594.8,686],h:179,d:69,split:645.3},tops:{airfryer:{x:1086,y:892,turn:180},kettle:{x:1046,y:895,turn:180},coffee:{x:1256,y:883,turn:225},thermomix:{x:996,y:891,turn:135},soda:{x:979,y:867.5,turn:90}},blind:{rod:[1023,1225],z:244,span:[1045,1204],bottom:163},stars:[[1049,196],[1072,150],[1095,199],[1118,151],[1141,201],[1164,149],[1187,197],[1210,152]].map(([i,t],e)=>[i,t,e%2===1]),pendant:{x:1124.75,y:744,z:186,a:8,h:50,power:.85},spots:{xs:[1032,1124.75,1217],y:872,power:.42}},E0=["plakat_1","plakat_2","plakat_3","obraz","szalik","koszulka"],Dh=["lustro_wc","sypialnia_2","sypialnia_1","panele_pn","pasek_pd","pasek_salon","pasek_rtv","choinka","domki","jadalnia_2","jadalnia_1","kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"],T0=[[383.5,894,932.5,951,-2.5],[383.5,951,932.5,979,-16.5]],S0=(([i,,t])=>(i+t)/2)(Kn.find(i=>i.id==="salon").rect),jn={x:[S0-200,S0+200],depth:400,top:nr+14,board:14,gap:.5,thick:2.5},Bf=Array.from({length:Math.floor(jn.depth/(jn.board+jn.gap))},(i,t)=>{let e=-jn.gap-t*(jn.board+jn.gap);return[e-jn.board,e]}),$a={x:[383.5,932.5],levels:[[894,952,0,-14,4],[952,981,-14,nr,2]],skirting:8},di={over:60,soffit:Ph,fascia:297,pitch:30,chimney:[551,575,613,620],chimneyTop:596},Pn={x0:383.5,x1:932.5,y:894},Ch=(i,t,e)=>Array.from({length:e},(n,s)=>i+(t-i)*s/(e-1)),Pr=(()=>{let i=di.over/2,t=Ch(-i,Ie.w+i,4),e=-i,n=Ie.d+i,s=Ie.d/2;return[[t[0],n],[t[1],n],[t[2],n],[t[3],n],[t[3],s],[t[3],e],[t[2],e],[t[1],e],[t[0],e],[t[0],s]].map(([r,o],l)=>({n:l+1,x:r,y:o,group:[0,3,5,8].includes(l)?"halogen_rogi":"halogen_srodki"}))})(),A0=(()=>{let t=Ie.d+15,e=Pn.y+15,n=Pn.x1-15,s=Pn.x0+15;return[...Ch(Ie.w+15,n,9).map(r=>({x:r,y:t})),...Ch(n,s,12).map(r=>({x:r,y:e})),...Ch(s,-15,9).map(r=>({x:r,y:t}))]})(),Nh=(()=>{let i=[29,33,25,34,38,25,33,27,39,32,40,32,26,23,40,31,28,38,33,25,39,34],t=di.over+3,e=[[-t,-t],[Ie.w+t,-t],[Ie.w+t,Ie.d+t],[-t,Ie.d+t]],n=[];return e.forEach(([s,r],o)=>{let[l,a]=e[(o+1)%4],c=Math.round(Math.hypot(l-s,a-r)/20);for(let h=0;h<c;h++)n.push({x:s+(l-s)*h/c,y:r+(a-r)*h/c,len:i[n.length%i.length]})}),n})(),Qi=[{id:"taras",x:916,y:0,dir:-1,top:230},{id:"taras",x:1245,y:0,dir:-1,top:230},{id:"kinkiet_sypialnia",x:267,y:0,dir:-1,top:230},{id:"kinkiety_wejscie",x:668.5,y:894,dir:1,top:230},{id:"kinkiety_wejscie",x:828,y:894,dir:1,top:230}],Za=["halogen_rogi","halogen_srodki","led_front","sople","taras","kinkiet_sypialnia","kinkiety_wejscie"],Uh=["wc","garderoba","salon","jadalnia","kuchnia","sypialnia","pokoj_pn","pokoj_pd","lazienka","wiatrolap","spizarnia","kotlownia"];{let i=(n,s)=>{for(let[r,o]of s){if(!De[n].includes(r))throw new Error(`Inna wersja three: ${n}`);De[n]=De[n].replaceAll(r,o)}},t="varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];",e=[["vPointShadowCoord[ i ]","( pointShadowMatrix[ i ] * vPointShadowWorld )"]];i("shadowmap_pars_vertex",[[t,"varying vec4 vPointShadowWorld;"]]),i("shadowmap_vertex",[["vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;","vPointShadowWorld = shadowWorldPosition;"]]),i("shadowmap_pars_fragment",[[t,`varying vec4 vPointShadowWorld;
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];`]]),i("lights_fragment_begin",e),i("shadowmask_pars_fragment",e)}function Xn(i,t,e,n){let s=new Ca(16777215,0,1100,.45);return s.position.set(t,e,n),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{near:10,far:1100}),s.shadow.bias=-1e-4,s.shadow.normalBias=1,s.shadow.radius=3,s.shadow.autoUpdate=!1,s.visible=!1,i.add(s),{tint(r,o){s.color.setRGB(...r.map(l=>l/255),pe),s.intensity=o},refresh(){s.shadow.needsUpdate=!0},set(r,o,l){s.visible=r,s.color.setRGB(...o.map(a=>a/255),pe),s.intensity=l,s.shadow.needsUpdate=!0}}}function Oh(i){let t;return e=>{t??=[...new Set(i())].map(n=>[n,n.color.clone()]);for(let[n,s]of t)n.color.copy(s).multiplyScalar(e)}}var zf=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Fn(n);return s.colorSpace=pe,s.anisotropy=8,s};function R0({add:i,box:t,rod:e,mat:n}){let s=17,r=()=>(s=s*16807%2147483647)/2147483647,o=n(1776413,{roughness:.5}),l=n(13214546,{roughness:.3,metalness:.4}),a=(b,P,k,O,B,A,C)=>i(new ye(b,P,k,28),O,B,A+k/2,C),c=(b,P,k,O,B,A=1,C=1,L=1)=>i(new Me(b,24,16).scale(A,C,L),P,k,O,B),h=(b,P,k,O,[B,A],C,L,D)=>{let E=[];for(let $=0;$<O;$++){let w=r()*Math.PI*2,R=B+r()*(A-B),U=C*(.2+r()*.8),H=-Math.sin(w),F=Math.cos(w),W=K=>[b+Math.cos(w)*(1+U*K*K),P+R*(K-.18*K*K*U/C),k+Math.sin(w)*(1+U*K*K)];for(let K=0;K<5;K++){let ht=W(K/5),gt=W((K+1)/5),pt=L*(1-K/5),Mt=L*(1-(K+1)/5),ft=[ht[0]-H*pt,ht[1],ht[2]-F*pt],Q=[ht[0]+H*pt,ht[1],ht[2]+F*pt],Z=[gt[0]+H*Mt,gt[1],gt[2]+F*Mt],N=[gt[0]-H*Mt,gt[1],gt[2]-F*Mt];E.push(...ft,...Q,...Z,...ft,...Z,...N)}}let z=new ke;z.setAttribute("position",new fe(E,3)),z.computeVertexNormals(),i(z,D)},u=n(5073724,{side:Ee}),f=n(3360570,{side:Ee}),[p,d,y,m]=Mi.shelf.rect,[g,_,T]=Mi.shelf.trays.map(b=>b+1),v=(d+m)/2;{let b=y-11;a(6,5,12,o,b,T,v),h(b,T+11,v,70,[38,72],13,.45,u);for(let[P,k,O]of[[7,-8,74],[-10,-4,70]])e([b,T+11,v],[b+P,T+O-8,v+k],.25,n(12167288)),c(2.4,n(15128244,{roughness:1}),b+P*1.08,T+O,v+k*1.08,1,3.6,1)}{let b=p+7.5;a(3.6,3.6,9,n(10119989,{roughness:.5}),b,T,v-3),a(3.9,3.9,12,n(14674154,{transparent:!0,opacity:.35,roughness:.1,depthWrite:!1}),b,T,v-3).castShadow=!1,a(2.6,2.6,2,n(12159573),b,T+12,v-3)}t([p+5,d+3,y-5,m-3],_,_+.8,n(5600636,{roughness:1})),a(4.6,3.8,7,o,(p+y)/2,_+.8,v),h((p+y)/2,_+7.5,v,26,[6,10],5,.8,f);{let b=p+9,P=v-5;a(3.2,2.8,5,o,b,g,P),e([b,g+5,P],[b+1,g+13,P],.3,u);for(let[k,O,B]of[[0,13,0],[-3,11,1],[3.5,12,-1],[1,16,1]])c(2.3,n(14256796,{roughness:.9}),b+k,g+O,P+B,1,.7,1),c(.8,n(11026268),b+k,g+O+1,P+B)}{let b=y-9,P=v+3;a(3.6,3.6,.6,o,b,g,P),i(new un(3.9,.3,8,40).rotateX(Math.PI/2),n(6253170,{roughness:.3}),b,g+1,P),c(5,n(3422011,{roughness:1}),b,g+4.9,P,1,.9,1)}{let{rect:[b,,P,k],top:O}=Mi.vanity,B=(b+P)/2+12,A=k-5,C=new ce({roughness:.3,map:zf(256,256,(L,D,E)=>{L.fillStyle="#19181a",L.fillRect(0,0,D,E);for(let z=0;z<7;z++){let $=r()*D,w=r()*E;L.beginPath(),L.moveTo($,w);for(let R=0;R<6;R++)L.lineTo($+=(r()-.3)*50,w+=(r()-.4)*50);L.strokeStyle=z%3?"#b98f45":"#d8d2c8",L.lineWidth=1.5+r()*2.5,L.stroke()}})});a(3.4,3.4,13,C,B,O,A),a(1.4,1.4,2,l,B,O+13,A),a(.5,.5,3,l,B,O+15,A),e([B,O+18,A+1],[B,O+17.6,A-4],.6,l)}let[I,S,x]=qa.rect,M=qa.h,j=(I+x)/2;{let b=S+11;a(6.2,6.2,9,l,j,M,b),a(6.5,6.5,2,l,j,M+8,b);let P=M+10;t([j-3,b-3,j+3,b+3],P+.4,P+3.5,n(12618302,{roughness:.4})),t([j-3.4,b-3.4,j+3.4,b+3.4],P,P+8.5,n(15199726,{transparent:!0,opacity:.4,roughness:.1,depthWrite:!1})).castShadow=!1,a(1.6,1.6,2.5,n(13225168,{roughness:.25,metalness:.35}),j,P+8.5,b);for(let[k,O]of[[-3,-6],[2,-4],[3,1],[-2,4],[1,7]])e([j,P+3,b],[j+k,P+22,b+O],.22,n(12618318))}{let b=S+26,P=42,k=20,O=x-7,B=[[0,6],[3,9.5],[0,13],[31,13],[31,17],[P,9.5],[31,2],[31,6]],A=new be(B.map(z=>new zt(...z))),C=z=>z.rotateY(-Math.PI/2),L=n(12853279,{roughness:.5});i(C(new Ue(A,{depth:2,bevelEnabled:!1})),L,O,M,b),t([O-2,b+3,O,b+7],M,M+7,L),t([O-2,b+26,O,b+30],M,M+7,L);let D=new ce({transparent:!0,roughness:.6,depthWrite:!1,map:zf(840,400,z=>{z.textAlign="center",z.lineJoin="round",z.strokeStyle="#c4201f",z.fillStyle="#f4efe8",z.font="italic bold 170px Georgia, serif",z.lineWidth=34,z.strokeText("Santa",330,142),z.fillText("Santa",330,142),z.font="bold 84px Arial, sans-serif",z.fillText("Stop here!",350,228)})});i(C(new Ge(P,k)),D,O-2.15,M+k/2,b+P/2).castShadow=!1;let E=n(16447212,{roughness:.3});for(let[z,$]of[[5,6.7],[11,6.7],[17,6.7],[23,6.7],[29,6.7],[32.4,4.6],[35.6,7],[38.8,9.5],[35.6,12],[32.4,14.4]])c(.7,E,O-2.3,M+$,b+z)}{let{y:b,z:P,w:k,h:O}=Mi.wallArt,B=Mi.room[0]+.5,A=new ce({roughness:.8,map:zf(520,560,(D,E,z)=>{D.fillStyle="#27474a",D.fillRect(0,0,E,z),D.fillStyle="#d9bd8e",D.fillRect(10,10,E-20,z-20);let $=(U,H,F,W)=>{D.fillStyle=W;for(let K of[0,Math.PI/4])D.save(),D.translate(U,H),D.rotate(K),D.fillRect(-F,-F,2*F,2*F),D.restore()},w=46;for(let U=36;U<E-20;U+=w*.96)for(let H=36;H<z-20;H+=w*.97){if(U>80&&U<E-80&&H>80&&H<z-80)continue;let F=(Math.round(U/w)+Math.round(H/w))%2;$(U,H,13,F?"#1f5a60":"#8a6a45"),$(U,H,6,"#e7d1a8")}D.fillStyle="#e6cfa4",D.fillRect(74,74,E-148,z-148),D.strokeStyle="#9c7a4d",D.lineWidth=3,D.strokeRect(74,74,E-148,z-148);for(let U=130;U<z-100;U+=34)D.beginPath(),D.moveTo(78,U),D.lineTo(E-78,U),D.globalAlpha=.35,D.stroke(),D.globalAlpha=1;let R=E/2;D.beginPath(),D.moveTo(R-72,z-118),D.lineTo(R-72,250),D.arc(R,250,72,Math.PI,0),D.lineTo(R+72,z-118),D.closePath(),D.fillStyle="#b4c1c7",D.fill(),D.lineWidth=12,D.strokeStyle="#2c2a28",D.stroke(),D.fillStyle="#6b4c2c",D.font="bold 34px Georgia, serif",D.textAlign="center",D.fillText("TUNISIA",R,z-84)})}),C=D=>D*k/520,L=n(11571039);t([B,b-k/2,B+1.2,b+k/2],P-O/2,P+O/2,L),i(new Ge(k,O).rotateY(Math.PI/2),A,B+1.3,P,b).castShadow=!1,t([B+1.2,b-C(115),B+3.4,b+C(115)],P+O/2-C(150),P+O/2-C(112),n(3116966,{roughness:.6}));for(let[D,E]of[[-1,10119740],[1,2382430]]){let z=i(new Ce(.4,C(250),C(72)).translate(0,0,D*C(36)),n(E),B+1.6,P-C(52),b+D*C(76));z.rotation.y=D*1.05}}}var sb=Array.from({length:13},(i,t)=>new oe().setHSL(t/12,1,.55)),rb=.62,ob=34;function C0({root:i,mat:t,wallHeight:e,ambient:n,surfaces:s=[]}){let r=new Map,o=(F,W)=>{let K=t(F,W);return r.has(K)||r.set(K,K.clone()),r.get(K)},l=new ve;l.userData.tap=["surface","wc"],i.add(l);let a=(F,W,K=0,ht=0,gt=0,pt=l)=>{let Mt=new We(F,W);return Mt.position.set(K,ht,gt),Mt.castShadow=Mt.receiveShadow=!0,pt.add(Mt),Mt},c=([F,W,K,ht],gt,pt,Mt,ft)=>a(new Ce(K-F,pt-gt,ht-W),Mt,(F+K)/2,(gt+pt)/2,(W+ht)/2,ft),h=([F,W,K,ht],[gt,pt,Mt,ft],Q,Z,N)=>{let G=new be([[F,-W],[K,-W],[K,-ht],[F,-ht]].map(st=>new zt(...st)));return G.holes.push(new _n([[gt,-pt],[Mt,-pt],[Mt,-ft],[gt,-ft]].map(st=>new zt(...st)))),a(new Ue(G,{depth:Z-Q,bevelEnabled:!1}).rotateX(-Math.PI/2),N,0,Q)},u=(F,W,K,ht,gt)=>{let pt=new at(...F),Mt=new at(...W),ft=a(new ye(K,K,pt.distanceTo(Mt),12),ht,0,0,0,gt);return ft.position.copy(pt).add(Mt).multiplyScalar(.5),ft.quaternion.setFromUnitVectors(new at(0,1,0),Mt.sub(pt).normalize()),ft},f=o(15987180,{roughness:.25}),p=o(13225168,{roughness:.25,metalness:.35}),d=o(1776413,{roughness:.5});{let{wall:F,y:W,len:K,width:ht,top:gt}=Mi.toilet,pt=[],Mt=K*.45;pt.push([0,-ht*.46]);for(let et=0;et<=24;et++){let lt=-Math.PI/2+Math.PI*et/24;pt.push([Mt+Math.cos(lt)*(K-Mt),Math.sin(lt)*ht/2])}pt.push([0,ht*.46]);let ft=[[8,.5,.45],[14,.62,.62],[24,.82,.85],[32,.95,.97],[gt-5,.97,.98]],Q=pt.length,Z=[],N=[];for(let[et,lt,xt]of ft)for(let[mt,tt]of pt)Z.push(F-mt*lt,et,W+tt*xt);for(let et=0;et<ft.length-1;et++)for(let lt=0;lt<Q;lt++){let xt=et*Q+lt,mt=et*Q+(lt+1)%Q;N.push(xt,mt,xt+Q,mt,mt+Q,xt+Q)}for(let et=1;et<Q-1;et++)N.push(0,et+1,et);let G=new ke;G.setAttribute("position",new fe(Z,3)),G.setIndex(N),G.computeVertexNormals(),a(G,o(15987180,{roughness:.25,side:Ee}));let st=(et,lt,xt)=>a(new Ue(new be(pt.map(([mt,tt])=>new zt(F-1.5-mt*et,-(W+tt*et)))),{depth:xt,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}).rotateX(-Math.PI/2),f,0,lt);st(.96,gt-4.4,1.2),st(.97,gt-1.6,1.4);let q=Mi.flush;c([F-1,W-q.w/2,F,W+q.w/2],q.z-q.h/2,q.z+q.h/2,p),c([F-1.5,W-q.w/2+2,F-1,W+2.6],q.z-q.h/2+2,q.z+q.h/2-2,d),c([F-1.5,W+3.2,F-1,W+q.w/2-2],q.z-q.h/2+2,q.z+q.h/2-2,d)}{let{rect:[F,W,K,ht],bottom:gt,top:pt}=Mi.vanity,Mt=(F+K)/2,ft=[F+5,W+4.5,K-5,ht-10],Q=o(3420984,{roughness:.3});h([F+1,W+1,K-1,ht],ft,gt,pt-4,Q),h([F,W,K,ht],ft,pt-4,pt,f);let Z=new Ce(ft[2]-ft[0],11,ft[3]-ft[1]);a(Z,o(15987180,{roughness:.25,side:Zn}),(ft[0]+ft[2])/2,pt-5.6,(ft[1]+ft[3])/2).castShadow=!1,a(new ye(2.6,2.6,.8,24),p,Mt,pt-10.6,(ft[1]+ft[3])/2),c([F+1,W+.8,K-1,W+1.1],pt-16.3,pt-15.7,d),u([Mt-8,pt-19,W-1],[Mt+8,pt-19,W-1],.6,p);for(let N of[-7,7])u([Mt+N,pt-19,W-1],[Mt+N,pt-19,W+1],.4,p);a(new ye(2.2,2.4,9,20),p,Mt,pt+4.5,ht-5),u([Mt,pt+6,ht-5],[Mt,pt+5,ht-16],1.1,p),u([Mt,pt+9.5,ht-5],[Mt,pt+12,ht-11],.8,p)}{let{rect:[F,W,K,ht],h:gt,trays:pt}=Mi.shelf,Mt=o(13082472,{roughness:.6}),ft=1.8;for(let Q of[F,K-ft])c([Q,W,Q+ft,W+ft],0,gt-ft,Mt),c([Q,ht-ft,Q+ft,ht],0,gt-ft,Mt),c([Q,W,Q+ft,ht],gt-ft,gt,Mt);for(let Q of pt){let Z=[F+ft,W+1,K-ft,ht-1];c(Z,Q,Q+1,d),h(Z,[Z[0]+1,Z[1]+1,Z[2]-1,Z[3]-1],Q+1,Q+6,d)}}let y=new ve;y.userData.tap=["lamp","lustro_wc"],y.userData.wall=[1,Mi.mirror.wall],i.add(y);let{x:m,z:g,r:_,hook:T,wall:v}=Mi.mirror,I=_-2.6,S=I-.7,x=2.4,M=5,j=F=>F.rotateY(Math.PI);a(new ye(_-.6,_-.6,x-.2,64).rotateX(Math.PI/2),d,m,g,v-x/2,y),a(j(new Ri(I,96)),o(11846087,{roughness:.12}),m,g,v-x,y);let b=new be().absarc(0,0,_,0,Math.PI*2);b.holes.push(new _n().absarc(0,0,I,0,Math.PI*2,!0)),a(new Ue(b,{depth:M-x+.2,bevelEnabled:!1,curveSegments:64}),d,m,g,v-M,y);let P=new ye(S,I,M-x-.3,96,1,!0).rotateX(Math.PI/2);P.setAttribute("color",new fe(new Float32Array(P.attributes.position.count*3).fill(1),3)),a(P,new an({vertexColors:!0,toneMapped:!1,side:Ee}),m,g,v-(M+x)/2+.1,y).castShadow=!1;for(let F of[-1,1])u([m,T,v-1.5],[m+F*_*.86,g+_*.5,v-1.5],.6,d,y);a(new ye(2.4,2.4,4,24).rotateX(Math.PI/2),d,m,T,v-2,y);let k=document.createElement("canvas");k.width=k.height=256;let O=k.getContext("2d"),B=new Fn(k);B.colorSpace=pe;let A=new We(j(new Ri(S,96)),new an({map:B,transparent:!0,depthWrite:!1,toneMapped:!1}));A.position.set(m,g,v-x-.15),y.add(A);let C=(F,W,K=1)=>{let ht=W?[new oe().setRGB(...W.map(N=>N/255),pe)]:sb,gt=N=>{let G=N*(ht.length-1),st=Math.min(Math.floor(G),Math.max(0,ht.length-2));return ht.length===1?ht[0]:ht[st].clone().lerp(ht[st+1],G-st)},pt=P.attributes.color,Mt=P.attributes.position,ft=new oe(14276562);for(let N=0;N<pt.count;N++){let G=F?gt((Math.atan2(Mt.getY(N),Mt.getX(N))/(2*Math.PI)+1)%1):ft;pt.setXYZ(N,G.r,G.g,G.b)}if(pt.needsUpdate=!0,A.visible=F,!F)return;O.globalCompositeOperation="source-over",O.clearRect(0,0,256,256);let Q=O.createConicGradient(Math.PI,128,128);for(let N=0;N<=12;N++)Q.addColorStop(N/12,`#${gt(N/12).getHexString()}`);O.fillStyle=Q,O.fillRect(0,0,256,256),O.globalCompositeOperation="destination-in";let Z=O.createRadialGradient(128,128,0,128,128,128);Z.addColorStop(0,"rgba(0,0,0,.03)"),Z.addColorStop(.55,"rgba(0,0,0,.12)"),Z.addColorStop(.82,"rgba(0,0,0,.42)"),Z.addColorStop(1,"rgba(0,0,0,1)"),O.fillStyle=Z,O.fillRect(0,0,256,256),A.material.opacity=.35+.65*K,B.needsUpdate=!0};C(!1),R0({add:a,box:c,rod:u,mat:o});let{x:L,y:D,r:E}=Mi.plafon,z=new ce({color:16052974,roughness:.4,transparent:!0,opacity:.45,emissive:0}),$=a(new ye(E,E-1.5,6,48),z,L,e-4,D);$.castShadow=!1,$.userData.tap=["room","wc"];let w=a(new un(E,.9,10,64).rotateX(Math.PI/2),o(16052974,{roughness:.4}),L,e-1,D);w.castShadow=!1,w.userData.tap=["room","wc"];let R=Xn(i,L,e-12,D),U=Oh(()=>[...r.values(),...s]);return{setLamp:C,setPlafon:(F,W,K=1)=>{R.set(F,W,ob*(.3+.7*K)),U(F?n.eye("wc",1/rb-1):1),z.emissive.setRGB(...W.map(ht=>ht/255),pe),z.emissiveIntensity=F?.6+.6*K:0,z.opacity=F?.8:.45},refreshShadows:R.refresh}}var ja=new at;function zi(i,t,e,n,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),a=Math.PI/4;ja.copy(t),ja[n]=0,ja.normalize();let c=.5*o/(o+l),h=1-ja.angleTo(i)/a;return Math.sign(ja[e])===1?h*c:l/(o+l)+c+c*(1-h)}var gs=class i extends Ce{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let a=new at,c=new at,h=new at(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,d=u.length/6,y=new at,m=.5/o;for(let g=0,_=0;g<u.length;g+=3,_+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(a.x)+c.x*r,u[g+1]=h.y*Math.sign(a.y)+c.y*r,u[g+2]=h.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/d)){case 0:y.set(1,0,0),p[_+0]=zi(y,c,"z","y",r,n),p[_+1]=1-zi(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),p[_+0]=1-zi(y,c,"z","y",r,n),p[_+1]=1-zi(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),p[_+0]=1-zi(y,c,"x","z",r,t),p[_+1]=zi(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),p[_+0]=1-zi(y,c,"x","z",r,t),p[_+1]=1-zi(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),p[_+0]=1-zi(y,c,"x","y",r,t),p[_+1]=1-zi(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),p[_+0]=zi(y,c,"x","y",r,t),p[_+1]=1-zi(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function P0(i,t){try{let e=new Intl.DateTimeFormat("en-GB",{hour:"numeric",minute:"numeric",hourCycle:"h23",timeZone:t}).formatToParts(i);return["hour","minute"].map(n=>+e.find(s=>s.type===n).value)}catch{return[i.getHours(),i.getMinutes()]}}var I0=(i,t)=>[i,t].map(e=>String(e).padStart(2,"0")).join(":");var Xe=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Fn(n);return s.colorSpace=pe,s.anisotropy=8,s},ab={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111",":":"000010000010000"},Li=new an({colorWrite:!1,depthWrite:!1});function qn({root:i,mat:t,wallHeight:e,room:n}){let s=new Map,r=[],o=(P,k)=>{let O=t(P,k);return s.has(O)||s.set(O,O.clone()),s.get(O)},l=(P,k={})=>{let O=new ce({map:P,emissiveMap:P,emissive:0,roughness:.95,...k});return r.push(O),O},a=new ve;a.userData.tap=["surface",n],i.add(a);let c=(P,k,O=0,B=0,A=0,C=a)=>{let L=new We(P,k);return L.position.set(O,B,A),L.castShadow=L.receiveShadow=!0,C.add(L),L},h=(...P)=>{for(let k of P)k.userData.tap=["room",n],k.castShadow=!1},u=([P,k,O,B],A,C,L,D=0,E=a)=>c(D?new gs(O-P,C-A,B-k,4,D):new Ce(O-P,C-A,B-k),L,(P+O)/2,(A+C)/2,(k+B)/2,E),f=(P,k,O,B,A,C,L,D)=>c(new ye(P,k,O,28),B,A,C+O/2,L,D),p=(P,k,O,B,A)=>{let C=new at(...P),L=new at(...k),D=c(new ye(O,O,C.distanceTo(L),8),B,0,0,0,A);return D.position.copy(C).add(L).multiplyScalar(.5),D.quaternion.setFromUnitVectors(new at(0,1,0),L.sub(C).normalize()),D},d=(P,k,O,B,A,C,L,D)=>{let E=new Me(1,40,24),z=E.attributes.position,$=R=>Math.sign(R)*Math.abs(R)**.45;for(let R=0;R<z.count;R++){let U=z.getX(R),H=z.getY(R),F=z.getZ(R),W=Math.hypot(U,F)||1,K=Math.max(Math.abs(U),Math.abs(F))/W||1,ht=U/W*W**.6/K**.8,gt=F/W*W**.6/K**.8;z.setXYZ(R,ht*P/2,$(H)*Math.abs(H)**.35*O/2,gt*k/2),E.attributes.uv.setXY(R,ht/2+.5,gt/2+.5)}E.computeVertexNormals();let w=c(E,B,A,C,L);return w.rotation.z=D,w},y=([P,k,O,B],A,C,L,D,E,z)=>{let $=(U,H,F)=>{let W=new U,[K,ht,gt,pt]=[P+H,k+H,O-H,B-H];return W.moveTo(K+F,ht),W.lineTo(gt-F,ht),W.quadraticCurveTo(gt,ht,gt,ht+F),W.lineTo(gt,pt-F),W.quadraticCurveTo(gt,pt,gt-F,pt),W.lineTo(K+F,pt),W.quadraticCurveTo(K,pt,K,pt-F),W.lineTo(K,ht+F),W.quadraticCurveTo(K,ht,K+F,ht),W},w=(U,H,F)=>c(new Ue(U,{depth:F-H,bevelEnabled:!1,curveSegments:10}).rotateX(Math.PI/2),z,0,F,0);w($(be,.4,E),A,L);let R=$(be,0,E);return R.holes.push($(_n,D,Math.max(E-D*.4,1))),w(R,A,C)},m=P=>{let k=o(bi.find(O=>O.id===n)?.floor==="panel"?12237498:12169896,{roughness:.7});for(let{n:O,at:B,span:[A,C],open:L,color:D,tile:E,joint:z=A,wall:$}of P){let w=E||o(D,{roughness:.95,side:Ee}),R=L?.[3]||0,U=O==="n"||O==="s",H=O==="s"||O==="e"?1:-1,F=e-.2,W=[[A,0]];L&&!R&&W.push([L[0],0],[L[0],L[2]??yn],[L[1],L[2]??yn],[L[1],0]),W.push([C,0],[C,F],[A,F]);let K=q=>q.map(et=>new zt(...et)),ht=new be(K(W));R&&ht.holes.push(new _n(K([[L[0],R],[L[0],L[2]],[L[1],L[2]],[L[1],R]])));let gt=new Bi(ht),{position:pt,normal:Mt,uv:ft}=gt.attributes,Q=B+H*.4;for(let q=0;q<pt.count;q++){let et=pt.getX(q),lt=pt.getY(q);E&&ft.setXY(q,(et-z)/E.userData.w,lt/E.userData.h),U?(pt.setXYZ(q,et,lt,Q),Mt.setXYZ(q,0,0,H)):(pt.setXYZ(q,Q,lt,et),Mt.setXYZ(q,H,0,0))}(O==="n"||O==="e")&&gt.index.array.reverse();let Z=$||[U?1:0,B],N=c(gt,w);N.castShadow=!1,N.userData.wall=Z;let G=(q,et,lt,xt,mt,tt)=>{let[Ht,Pt]=[B,B+H*lt].sort((Ft,Yt)=>Ft-Yt),Lt=u(U?[q,Ht,et,Pt]:[Ht,q,Pt,et],xt,mt,tt);Lt.castShadow=!1,Lt.userData.wall=Z};if(G(A,C,2.5,e-5,e-.3,o(15855596,{roughness:.45})),E)continue;let st=8;for(let[q,et]of L&&!R?[[A,L[0]-st],[L[1]+st,C]]:[[A,C]])et>q&&G(q,et,1.4,.3,6,k)}},g=(P,k,O,B)=>c(new Ue(new be(P.map(A=>new zt(...A))),{depth:O-k,bevelEnabled:!1}).rotateX(Math.PI/2),B,0,O,0),_=(P,k,O,B,A,C,L,D,E=1.5)=>{let z=P==="s"||P==="e"?1:-1,$=P==="s"||P==="n",[w,R]=[k+z*.5,k+z*2].sort((F,W)=>F-W);u($?[O-A/2,w,O+A/2,R]:[w,O-A/2,R,O+A/2],B-C/2,B+C/2,L);let U=new Ge(A-2*E,C-2*E).rotateY({s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[P]),H=k+z*2.1;c(U,D,$?O:H,B,$?H:O).castShadow=!1},T=(P,k)=>{let O=new ve;return O.userData.wall=[P,k],a.add(O),O},v=({rod:[P,k],z:O,span:[B,A],bottom:C},L,D,E,z)=>{let $=T(1,L),w=L+D*9,R=O-9,U=(R-C)/3;p([P,O,w],[k,O,w],1.1,z,$);for(let H of[P,k])c(new Me(2.4,14,10),z,H,O,w,$);for(let H=0;H<9;H++){let F=B+3+(A-B-6)*H/8;u([F-2.5,w-1.3,F+2.5,w+1.3],R-.5,O+1.3,E,0,$)}for(let H=0;H<3;H++)u([B,w-.6-H*.5,A,w+.6+H*.5],R-(H+1)*U+.4,R-H*U,E,0,$);u([B,w-2.6,A,w+2.6],C-3,C+4,E,1.2,$)},I=(P,k,O)=>{u([P-3,O-11,P+3,O+11],k,k+7.6,o(15855596,{roughness:.45}),1);let B=Xe(128,40,()=>{});c(new Ge(20,6).rotateY(Math.PI/2),new an({map:B,toneMapped:!1}),P+3.1,k+3.8,O).castShadow=!1;let A=(C,L)=>{let D=B.image.getContext("2d");D.fillStyle="#05070c",D.fillRect(0,0,128,40),D.fillStyle="#31b8ff",[...I0(C,L)].forEach((E,z)=>[...ab[E]].forEach(($,w)=>$==="1"&&D.fillRect(16+z*20+w%3*5,7+Math.floor(w/3)*5,4,4))),D.fillStyle="#ff4a3d",D.fillRect(100,34,18,3),B.needsUpdate=!0};return A(12,0),A},S=(P,k,O,B,A=29)=>{for(let C=0;C<5;C++){let L=C*1.2566+.3,D=P+Math.cos(L)*A,E=k+Math.sin(L)*A;p([P,12,k],[D,7.5,E],1.8,O),c(new Me(3,12,10),B,D,3.4,E)}f(2.4,2.4,32,O,P,10,k)},x=()=>[...s.values(),...r],M;return{track:P=>(r.push(P),P),group:a,onWall:T,isLamp:h,mat:o,textured:l,add:c,tub:y,box:u,cyl:f,rod:p,cushion:d,prism:g,picture:_,blind:v,pixelClock:I,starBase:S,paintWalls:m,materials:x,respond:(P,k,O=[])=>{M??=[...x().map(B=>[B,B.color.clone(),!0]),...O.map(B=>[B,B.color.clone(),!1])];for(let[B,A,C]of M)B.color.copy(A).multiplyScalar(P),C&&B.emissive.copy(A).multiply(k)}}}var ki=(i,t)=>{let e=new oe(0,0,0),n=new oe;for(let{on:s,rgb:r,power:o}of i)s&&e.add(n.setRGB(...r.map(l=>l/255),pe).multiplyScalar(o*t));return e};function L0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let{onWall:r,mat:o,textured:l,add:a,box:c,cyl:h,rod:u,cushion:f,paintWalls:p,pixelClock:d,materials:y}=qn({root:i,mat:t,wallHeight:e,room:"sypialnia"}),m=23,g=()=>(m=m*16807%2147483647)/2147483647,_=o(15855596,{roughness:.45}),T=o(4396863,{roughness:.12,metalness:.15}),v=o(12896203,{roughness:.3,metalness:.4}),I=o(1513242,{roughness:.35}),[S,x,M,j]=oi.room;p(oi.walls);{let{y:$,w,len:R,head:U}=oi.bed,H=$-w/2,F=$+w/2,W=M-U,K=W-R;c([K-4,H-4,W,H],12,36,_),c([K-4,F,W,F+4],12,36,_),c([K-4,H,K,F],12,36,_),c([K+6,H+6,W-6,F-6],.3,12,I),c([K,H,W,F],20,50,o(8358540,{roughness:1}),5),c([W,H+9,M-1,F-9],12,96,T);for(let q of[H-5,F-9])c([W-1,q,M-.5,q+14],.3,98,_);let ht=(q,et,lt,xt)=>{q.fillStyle="#7d62a8";for(let mt=0;mt<6;mt++)q.save(),q.translate(et,lt),q.rotate(mt*Math.PI/3),q.beginPath(),q.ellipse(xt*.6,0,xt*.55,xt*.22,0,0,7),q.fill(),q.restore()},gt=q=>Xe(1024,640,(et,lt,xt)=>{let mt=0;for(let[tt,Ht,Pt]of q){et.fillStyle=Ht,et.fillRect(mt*lt,0,(tt-mt)*lt+1,xt);let Lt=(tt-mt)*lt;if(Pt)for(let Ft=0;Ft<Pt;Ft++){let Yt=mt*lt+Lt*(.15+g()*.7),Wt=xt*(Ft+.2+g()*.6)/Pt;et.strokeStyle=Pt>6?"rgba(70,52,92,.75)":"rgba(80,50,110,.6)",et.lineWidth=2,et.beginPath(),et.moveTo(Yt,Wt),et.quadraticCurveTo(Yt+(g()-.5)*90,Wt+60,mt*lt+Lt*(.2+g()*.6),Math.min(xt,Wt+130)),et.stroke(),Pt>6?ht(et,Yt,Wt,20+g()*9):(et.fillStyle="#d9c9ea",et.beginPath(),et.ellipse(Yt,Wt,9,4,g()*3,0,7),et.fill())}mt=tt}et.globalAlpha=.025;for(let tt=0;tt<40;tt++)et.fillStyle=g()<.5?"#000":"#fff",et.beginPath(),et.ellipse(g()*lt,g()*xt,30+g()*130,6+g()*16,g()*3,0,7),et.fill();et.globalAlpha=1}),pt="#33285c",Mt="#a77fc0",Z=l(gt([[.1,pt],[.32,Mt,5],[.58,"#4c3a58"],[.86,"#e9e1da",9],[1,pt]])),N=W-38,G=K-3;for(let[q,et]of[[H-7,$-.5],[$+.5,F+7]]){let lt=N-G,xt=et-q,mt=new gs(lt,26,xt,6,7),tt=mt.attributes.position;for(let Ht=0;Ht<tt.count;Ht++){let Pt=tt.getX(Ht)/lt,Lt=tt.getZ(Ht)/xt;mt.attributes.uv.setXY(Ht,.5-Pt,.5-Lt)}a(mt,Z,(G+N)/2,48,(q+et)/2)}let st=l(Xe(128,128,q=>{q.fillStyle=Mt,q.fillRect(0,0,128,128),q.fillStyle=pt,q.fillRect(0,78,128,50)}));for(let q of[-1,1])f(46,74,16,st,W-22,58,$+q*45,.35)}let b=($,w,R,U)=>{let H=o(4864562),F=o(11545186,{roughness:.7,side:Ee});h(2.6,2,12,o(14279910,{transparent:!0,opacity:.5,roughness:.1,depthWrite:!1}),$,w,R).castShadow=!1;let W=[$,w+2,R];for(let K=1;K<=7;K++){let ht=[$+Math.sin(K*.9)*3-K*.7,w+2+U*K/7,R+Math.cos(K*1.3)*3];if(u(W,ht,.3,H),W=ht,K>2)for(let gt=0;gt<5;gt++){let pt=gt*1.257+K;a(new Me(2,10,6).scale(1,.35,.7),F,ht[0]+Math.cos(pt)*2,ht[1],ht[2]+Math.sin(pt)*2).rotation.set(.4,-pt,.3)}}};for(let[$,w]of oi.stands){let{w:R,d:U,h:H}=oi.stand,F=M-1-U,W=$-R/2,K=$+R/2;c([F+1.6,W,M-1,K],2,H-2,_),c([F-.5,W-.5,M-1,K+.5],H-2,H,_),c([F,W+.4,F+1.6,K-.4],H/2+.3,H-2.4,T),c([F,W+.4,F+1.6,K-.4],2.4,H/2-.3,_);for(let Mt of[H*.73,H*.28])u([F-1.6,Mt,$-8],[F-1.6,Mt,$+8],.6,v);let ht=M-17,gt=$-w*3;h(5,5.5,1.5,_,ht,H,gt),h(.7,.7,7,v,ht,H+1.5,gt),h(8,5.5,13,o(15327437,{roughness:.9}),ht,H+8,gt),b(M-9,H,$+w*15,34);let pt=c([M-32,$+w*8-6,M-30.6,$+w*8+6],H,H+17,w>0?o(15129796):o(3811874));if(pt.rotation.z=-.15,w<0){let Mt=M-27,ft=$+14;h(3.6,3.6,.6,I,Mt,H,ft),a(new un(3.9,.3,8,40).rotateX(Math.PI/2),o(6253170,{roughness:.3}),Mt,H+1,ft),a(new Me(5,28,18).scale(1,.9,1),o(3422011,{roughness:1}),Mt,H+4.9,ft)}}let P;{let{y0:$,y1:w,d:R,h:U}=oi.chest,H=S+1.5,F=H+R,W=w-$,K=W*.33;c([H,$,F-1.8,w],2,U-2,_),c([H,$-.6,F+.6,w+.6],U-2,U,_);for(let[Q,Z]of[[$,$+K],[w-K,w]]){c([F-1.8,Q+.3,F,Z-.3],2.4,U-2.4,_);let N=(Q+Z)/2;u([F+1.8,U-13,N-9],[F+1.8,U-13,N+9],.7,v)}let ht=(U-4.8)/4;for(let Q=0;Q<4;Q++){c([F-1.8,$+K+.3,F,w-K-.3],2.4+Q*ht+.3,2.4+(Q+1)*ht-.3,T);let Z=2.4+(Q+.72)*ht,N=($+w)/2;u([F+1.8,Z,N-10],[F+1.8,Z,N+10],.7,v)}let gt=($+w)/2,pt=H+14,{w:Mt,h:ft}=oi.tv;c([pt-2,gt-Mt/2,pt+1.6,gt+Mt/2],U+7,U+7+ft,I),c([pt+1.6,gt-Mt/2+1,pt+1.8,gt+Mt/2-1],U+8.5,U+6+ft,o(723984,{roughness:.12}));for(let Q of[-1,1])u([pt,U+7,gt+Q*12],[pt+15,U+.8,gt+Q*30],.8,v),u([pt,U+7,gt+Q*12],[pt-9,U+.8,gt+Q*26],.8,v);c([F-25,gt-24,F-2,gt+24],U,U+.4,o(2828846,{roughness:1})),P=d(F-11,U+.4,gt)}{let $=Xe(256,512,(w,R,U)=>{w.fillStyle="#6d4660",w.fillRect(0,0,R,U);for(let H=0;H<9e3;H++)w.fillStyle=["rgba(150,108,134,.5)","rgba(62,34,54,.5)","rgba(112,72,98,.6)"][H%3],w.fillRect(g()*R,g()*U,2,3)});c(oi.rug,.4,2.2,l($,{roughness:1}),.8)}{let{rod:[$,w],z:R,panels:U}=oi.curtains,H=r(1,x),F=x+11,W=o(15328993,{roughness:1,side:Ee});u([$,R,F],[w,R,F],1.2,v,H);for(let K of[$,w])a(new Me(2.2,16,12),v,K,R,F,H);for(let[K,ht]of U){let gt=Math.round((ht-K)/11),pt=new Ge(ht-K,R+2,gt*10,1),Mt=pt.attributes.position;for(let ft=0;ft<Mt.count;ft++)Mt.setZ(ft,Math.sin((Mt.getX(ft)/(ht-K)+.5)*gt*Math.PI*2)*(Mt.getY(ft)>0?3.6:4.8));pt.computeVertexNormals(),a(pt,W,(K+ht)/2,(R+4)/2+1,F,H)}}{let{x:$,z:w,w:R,h:U}=oi.picture,H=l(Xe(128,176,F=>{F.fillStyle="#e6dcd0",F.fillRect(0,0,128,176),F.fillStyle="rgba(120,80,104,.8)";for(let[W,K,ht]of[[60,60,9],[34,104,12],[98,96,9],[84,136,12]])F.beginPath(),F.ellipse(W,K,ht,ht*.55,.3,0,7),F.fill()}));c([$-R/2,j-2,$+R/2,j-.5],w-U/2,w+U/2,o(11041605,{roughness:.4})),a(new Ge(R-3,U-3).rotateY(Math.PI),H,$,w,j-2.1).castShadow=!1;for(let[F,W]of oi.switches)c([F,j-1.6,W,j-.4],101,109,_)}let{x:k,y:O,canopy:B,pendants:A}=oi.chandelier,C=new ce({color:10984075,roughness:.5,transparent:!0,opacity:.35,depthWrite:!1}),L=[a(new ye(B,B,3,48),C,k,e-3,O),a(new un(B,.7,8,64).rotateX(Math.PI/2),o(10984075),k,e-3,O)];for(let $ of L)$.castShadow=!1,$.raycast=()=>{};let D=(()=>{let $=[[-11,5.5],[-5,8],[2,8],[8,6],[11,3.5]],w=7,R=(H,F)=>{let W=(F+H%2/2)/w*Math.PI*2;return new at(Math.cos(W)*$[H][1],$[H][0],Math.sin(W)*$[H][1])},U=[];for(let H=0;H<$.length;H++)for(let F=0;F<w;F++)U.push([R(H,F),R(H,F+1)]),H+1<$.length&&U.push([R(H,F),R(H+1,F)],[R(H,F),R(H+1,H%2?F+1:F-1)]);return U})(),E={};for(let[$,w]of[["sypialnia_2",oi.chandelier.power2],["sypialnia_1",oi.chandelier.power1]]){let R=new ve;R.userData.tap=["lamp",$],i.add(R);let U=new ce({color:14203274,roughness:.4,emissive:0}),H=new ce({color:15921128,roughness:.4,emissive:0}),F=A[$];for(let[K,ht,gt]of F){let pt=k+K,Mt=O+ht,ft=e-gt;u([pt,e-4,Mt],[pt,ft+11,Mt],.25,o(13617858),R).castShadow=!1;let Q=new si(new ye(.38,.38,1,5),U,D.length),Z=new Cn;D.forEach(([N,G],st)=>{Z.position.copy(N).add(G).multiplyScalar(.5),Z.scale.set(1,N.distanceTo(G),1),Z.quaternion.setFromUnitVectors(new at(0,1,0),G.clone().sub(N).normalize()),Z.updateMatrix(),Q.setMatrixAt(st,Z.matrix)}),Q.position.set(pt,ft,Mt),R.add(Q),a(new Me(12,12,8),Li,pt,ft,Mt,R).castShadow=!1,a(new Me(4.2,20,14),H,pt,ft,Mt,R).castShadow=!1}let W=K=>F.reduce((ht,gt)=>ht+gt[K],0)/F.length;E[$]={bulb:Xn(i,k+W(0),e-W(2),O+W(1)),cage:U,glow:H,power:w,on:!1}}let z=Oh(()=>[...y(),s]);return{setTime:P,refreshShadows(){for(let $ of Object.values(E))$.bulb.refresh()},setLamp($,w,R,U=1){let H=E[$];H.on=w,H.bulb.set(w,R,H.power*(.3+.7*U)),H.glow.emissive.setRGB(...R.map(W=>W/255),pe),H.cage.emissive.copy(H.glow.emissive),H.glow.emissiveIntensity=w?1:0,H.cage.emissiveIntensity=w?.35:0;let F=Object.values(E).reduce((W,K)=>W+(K.on?K.power:0),0);z(F?n.eye("sypialnia",F*oi.chandelier.adapt):1)}}}var D0=["sypialnia_2","sypialnia_1"];function Hi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new ke;a.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+h);h+=i[f].attributes.position.count}a.setIndex(u)}for(let h in r){let u=N0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let y=0;y<o[h].length;++y)p.push(o[h][y][f]);let d=N0(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(d)}}}return a}function N0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?fi:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),l=new xi(o,e,n),a=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=a/e;for(let f=0,p=h.count;f<p;f++)for(let d=0;d<e;d++){let y=h.getComponent(f,d);l.setComponent(f+u,d,y)}}else o.set(h.array,a);a+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var lb=new Float64Array(1),xE=new Int32Array(lb.buffer);function U0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=41,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:h,box:u,cyl:f,rod:p,cushion:d,picture:y,blind:m,starBase:g,paintWalls:_,respond:T}=qn({root:i,mat:t,wallHeight:e,room:"pokoj_pn"}),[v,I,S,x]=Je.room,M=a(15724011,{roughness:.5}),j=a(14924206,{roughness:.6}),b=a(1776672,{roughness:.55}),P=a(12172223,{roughness:.3,metalness:.4}),k=a(13608563,{roughness:.6});_(Je.walls);{let[ft,Q,Z,N]=Je.sofa,G=c(Xe(64,128,(et,lt,xt)=>{for(let mt=0;mt<xt;mt++){let tt=Math.abs(Math.sin(mt/xt*Math.PI*4))**.6;et.fillStyle=`rgb(${34+44*tt},${40+48*tt},${52+54*tt})`,et.fillRect(0,mt,lt,1)}et.globalAlpha=.1;for(let mt=0;mt<40;mt++)et.fillStyle=o()<.5?"#000":"#cfd6e6",et.fillRect(o()*lt,o()*xt,12,5)}),{roughness:1});G.map.wrapS=G.map.wrapT=Rn;let st=et=>{let{position:lt,uv:xt}=et.geometry.attributes;for(let mt=0;mt<lt.count;mt++)xt.setXY(mt,lt.getZ(mt)/60,(lt.getX(mt)-lt.getY(mt))/13);return et};st(u([ft+2,Q,Z,N],2,42,G,4)),st(u([ft+2,Q+5,ft+17,N-5],40,74,G,5));let q=(Q+N)/2;for(let et of[-1,1])st(d(50,82,20,G,ft+27,63,q+et*42,-1.2)),st(h(new yr(11,52,8,20).rotateZ(Math.PI/2),G,ft+52,52,q+et*((N-Q)/2-12)))}{let{rect:[ft,Q,Z,N],h:G}=Je.desk;u([ft,Q,Z,N],G-2.5,G,b,1);for(let Lt of[ft+20,Z-20])u([Lt-3.5,Q+2,Lt+3.5,N-2],.4,3.5,b),u([Lt-4,Q+25,Lt+4,Q+33],3,G-2,b);let st=ft+23,q=Q+28,et=17,lt=[];f(et+3,et+4,1.5,M,st,G,q),f(et,et-1,10,M,st,G+1.5,q);for(let Lt=0;Lt<14;Lt++){let Ft=Lt/14*Math.PI*2,Yt=(Wt,Jt)=>new at(Math.cos(Ft)*Wt,Jt,Math.sin(Ft)*Wt);lt.push(new wn(new Ln([Yt(et-1,11),Yt(et-1,28),Yt(et-1,44),Yt(et*.8,53),Yt(et*.4,58),Yt(1,60)]),14,.22,4))}for(let Lt=14;Lt<46;Lt+=4)lt.push(new un(et-1,.18,4,32).rotateX(Math.PI/2).translate(0,Lt,0));h(Hi(lt.map(Lt=>Lt.toNonIndexed())),M,st,G,q),f(4,5,3,M,st,G+59,q),p([st-et+1,G+24,q],[st+et-1,G+24,q],.7,k);let xt=Z-38,mt=Q+22;f(7,7.5,1.5,M,xt,G,mt),p([xt,G+1,mt],[xt,G+32,mt],1,M),u([xt-20,mt-2.5,xt+2,mt+2.5],G+31,G+33,M,.8);let tt=Lt=>a(Lt,{transparent:!0,opacity:.85,roughness:.25});[15186123,15116740,10476754].forEach((Lt,Ft)=>u([Z-25,Q+4,Z-4,Q+32],G+Ft*9,G+Ft*9+8.4,tt(Lt),1));let Ht=93,Pt=I-1;u([691,Pt-5,701,Pt+5],Ht,Ht+14,a(16053490,{transparent:!0,opacity:.8})),h(new As(8,7,4).rotateY(Math.PI/4),M,696,Ht+17.5,Pt),f(.8,.8,8,k,724,Ht,Pt);for(let Lt=0;Lt<4;Lt++)u([715+Lt*2,Pt-.8,733-Lt*2,Pt+.8],Ht+7+Lt*6,Ht+13+Lt*6,M);u([752,Pt-6,772,Pt+6],Ht,Ht+16,a(14258096)),[8367690,14205258,13194828,15328474].forEach((Lt,Ft)=>u([754+Ft*4,Pt-4,757+Ft*4,Pt+4],Ht+1,Ht+24-Ft*2,a(Lt)))}{let{x:ft,y:Q}=Je.chair;g(ft,Q,M,M),u([ft-22,Q-22,ft+22,Q+20],42,49,a(14258069,{roughness:.9}),3);let Z=u([ft-20,Q+20,ft+20,Q+24],56,96,M,1.9);Z.rotation.x=.12,u([ft-3,Q+14,ft+3,Q+24],42,60,M);for(let N of[-1,1])p([ft+N*21,45,Q],[ft+N*26,64,Q],1,M),u([ft+N*26-2.5,Q-12,ft+N*26+2.5,Q+10],64,66.5,M,1);h(new ye(14,11,34,28,1,!0),a(2237223,{side:Ee}),Je.desk.rect[2]-42,17.5,Je.desk.rect[1]+22)}let O=(ft,Q,Z)=>{p([ft,Q,Z],[ft-3,Q,Z],.8,j),h(new Me(2,14,10).scale(.6,1,1),M,ft-3.4,Q,Z)},B=([ft,Q,Z,N],G)=>{u([ft-1.5,Q-1,Z,N+1],G-2.5,G,j);for(let st of[Q,N-4])for(let q of[ft,Z-5])u([q,st,q+5,st+4],.3,G-2.5,M)},A=a(9276298),C=(ft,Q,Z,N,G)=>{u([ft+.5,Q,ft+1.5,Z],N,G,A),u([ft,Q+.4,ft+1.4,Z-.4],N+.4,G-.4,M)};{let ft=Je.wardrobe.rect,Q=Je.wardrobe.h,[Z,N,G,st]=ft,q=(N+st)/2;B(ft,Q),u([Z+1.5,N+1,G,st-1],9,Q-2.5,M),C(Z+.3,N+4,q,35,Q-6),C(Z+.3,q,st-4,35,Q-6),C(Z+.3,N+4,st-4,12,32),u([Z,N+4,Z+1.5,st-4],32,34,j);for(let et of[-1,1])O(Z,98,q+et*6),O(Z,22,q+et*26)}{let ft=Je.chest.rect,Q=Je.chest.h,[Z,N,G,st]=ft,q=(N+st)/2;B(ft,Q),u([Z+1.5,N+1,G,st-1],9,Q-2.5,M);for(let[tt,Ht]of[[N+4,q],[q,st-4]])for(let[Pt,Lt]of[[31,55],[55,Q-4]])C(Z+.3,tt,Ht,Pt,Lt),O(Z,(Pt+Lt)/2,(tt+Ht)/2);C(Z+.3,N+4,st-4,11,28),u([Z,N+4,Z+1.5,st-4],28,30,j);for(let tt of[-1,1])O(Z,19,q+tt*28);let et=104,lt=new be;lt.moveTo(-et/2,0),lt.lineTo(et/2,0),lt.lineTo(et/2,62),lt.bezierCurveTo(et/2-14,74,34,62,24,72),lt.bezierCurveTo(12,84,-12,84,-24,72),lt.bezierCurveTo(-34,62,-et/2+14,74,-et/2,62),h(new Ue(lt,{depth:1.8,bevelEnabled:!1,curveSegments:20}).rotateY(-Math.PI/2),M,G-3,Q,q).userData.keep=!0;let xt=new Ri(1,48).scale(17,23,1).rotateY(-Math.PI/2);h(xt,a(11450818,{roughness:.08,metalness:.35}),G-5,Q+40,q);let mt=[15316899,15785082,12034012,9422746,15986664,14252175];for(let tt of[-1,1]){u([G-18,q+tt*(et/2)-.8,G-4,q+tt*(et/2)+.8],Q,Q+60,M);for(let Ht of[16,34,50]){h(new ye(13,13,1.4,20,1,!1,tt>0?Math.PI:-Math.PI/2,Math.PI/2),M,G-5,Q+Ht,q+tt*(et/2-1));for(let Pt=0;Pt<2;Pt++){let Lt=7+o()*5;f(1.5,1.6,Lt,a(mt[Math.floor(o()*6)],{roughness:.4}),G-8-Pt*3,Q+Ht+.7,q+tt*(et/2-4-Pt*3))}}}for(let[tt,Ht]of[[-34,15255245],[4,2763310],[30,15044533]])u([G-28,q+tt-8,G-16,q+tt+8],Q,Q+7,a(Ht),1)}{let ft=Je.shelf.rect,Q=Je.shelf.h,[Z,N,G,st]=ft;B(ft,Q),u([G-1.5,N,G,st],9,Q-2,M);for(let et of[N,st-1.8])u([Z,et,G,et+1.8],6,Q-2,M);for(let et of[30,62,84,106])u([Z+1,N,G,st],et-2,et,M);C(Z+.3,N+4,st-4,10,27);for(let et of[-1,1])O(Z,18,(N+st)/2+et*20);u([Z+5,N+5,G-4,N+36],30,52,a(2068374),2),u([Z+5,N+40,G-4,st-5],30,52,a(9083445),2);for(let et=0;et<13;et++){let lt=12+o()*7;u([G-22,N+6+et*3.4,G-4,N+9+et*3.4],62,62+lt,a([6000442,13589068,4157360,15058250,14253992][et%5]))}[[84,15380934,12],[84,15786692,40],[106,15770938,10],[106,6268632,38],[106,13208122,56]].forEach(([et,lt,xt])=>u([G-28,N+xt,G-6,N+xt+15],et,et+12,a(lt),1.5));let q=new ve;q.position.set(Z+20,Q,(N+st)/2),q.rotation.y=-.3,l.add(q),u([-1.5,-36,1.5,36],4,47,b,1,q),u([-7,-12,7,12],0,1,b,0,q),u([-1,-3,1,3],1,5,b,0,q),u([-1.8,-34.5,-1.5,34.5],6,45.5,a(723984,{roughness:.12}),0,q)}{let{rect:[ft,Q,Z,N],h:G}=Je.trolley;for(let st of[ft,Z-2])for(let q of[Q,N-2])u([st,q,st+2,q+2],.3,G,k);for(let st of[10,38,66]){u([ft+1,Q+1,Z-1,N-1],st,st+1.5,M);for(let q of[Q+1,N-2.4])u([ft+1,q,Z-1,q+1.4],st,st+10,M);for(let q of[ft+1,Z-2.4])u([q,Q+1,q+1.4,N-1],st,st+10,M)}u([ft+6,Q+5,Z-6,N-6],11.5,26,a(14197705),1),u([ft+6,Q+5,Z-6,N-6],39.5,52,a(14276826),1),[[15311807,9,9],[10121144,20,12],[15326411,13,22]].forEach(([st,q,et])=>h(new Me(6,18,14),a(st,{roughness:1}),ft+q,74,Q+et))}{let ft=c(Xe(256,420,(mt,tt,Ht)=>{mt.fillStyle="#a2a4a6",mt.fillRect(0,0,tt,Ht);for(let Pt=0;Pt<700;Pt++)mt.fillStyle=Pt%2?"rgba(200,202,204,.13)":"rgba(112,115,119,.12)",mt.beginPath(),mt.ellipse(o()*tt,o()*Ht,6+o()*14,3+o()*6,o()*3,0,7),mt.fill()}),{roughness:1});u(Je.rug,.4,3,ft,1.2);let{x:Q,ys:Z,a:N,h:G}=Je.tables,st=N/2,q=c(Xe(256,256,mt=>{mt.fillStyle="#d9c3a4",mt.fillRect(0,0,256,256),mt.strokeStyle="rgba(140,110,78,.4)",mt.lineWidth=1.6;for(let tt=5;tt<128;tt+=6)mt.beginPath(),mt.arc(128,128,tt,0,7),mt.stroke()}));Z.forEach((mt,tt)=>{u([Q-st,mt-st,Q+st,mt+st],G-1.8,G,b),u([Q-st,mt-st,Q+st,mt+st],3,4.8,b);for(let Pt of[-1,1])u([Q-st,mt+Pt*(st-.9)-.9,Q+st,mt+Pt*(st-.9)+.9],3,G,b);let Ht=tt?mt+st:mt-st;for(let Pt=0;Pt<9;Pt++)u([Q-st+1+Pt*5,Ht-.7,Q-st+4+Pt*5,Ht+.7],3.5,G-2,k);f(20,20,.7,q,Q,G,mt)});let et=Z[0]-2,lt=[10230847,13187688,11740238];f(3.4,2.8,15,a(14674670,{transparent:!0,opacity:.45,roughness:.1,depthWrite:!1}),Q,G+.7,et).castShadow=!1;for(let mt=0;mt<7;mt++){let tt=mt?6:0,Ht=mt*1.047,Pt=Q+Math.cos(Ht)*tt,Lt=et+Math.sin(Ht)*tt,Ft=G+(mt?24:27);p([Q,G+3,et],[Pt,Ft,Lt],.3,a(5143109)),h(new br(4,1),a(lt[mt%3],{roughness:.9,flatShading:!0}),Pt,Ft,Lt)}let xt=c(Xe(64,64,mt=>{mt.fillStyle="#f0ead9",mt.fillRect(0,0,64,64);for(let tt=0;tt<26;tt++){mt.fillStyle=["#2f62b5","#c23a3a","#2f9c77"][tt%3];let Ht=tt*2.4,Pt=6+tt;mt.fillRect(29+Math.cos(Ht)*Pt,29+Math.sin(Ht)*Pt,6,6)}}));f(5.5,5.5,1.4,xt,Q,G+.7,Z[1])}let L={};{let ft=c(Xe(512,128,(lt,xt,mt)=>{lt.fillStyle="#efe6e6",lt.fillRect(0,0,xt,mt);for(let tt=0;tt<15;tt++){let Ht=18+tt*34,Pt=26+tt%3*36;if(lt.fillStyle=["#eba9b8","#cfe3dc","#f0d9b5"][tt%3],tt%3){lt.beginPath();for(let Lt=0;Lt<10;Lt++){let Ft=Lt*Math.PI/5,Yt=Lt%2?4:9;lt.lineTo(Ht+Math.sin(Ft)*Yt,Pt-Math.cos(Ft)*Yt)}lt.fill()}else lt.beginPath(),lt.moveTo(Ht,Pt-12),lt.quadraticCurveTo(Ht+4,Pt+2,Ht+15,Pt+10),lt.lineTo(Ht-15,Pt+10),lt.quadraticCurveTo(Ht-4,Pt+2,Ht,Pt-12),lt.fill()}}));m(Je.blind,I,1,ft,P);let{y:Q,z:Z,r:N}=Je.clock,G=a(13214285,{roughness:.3,metalness:.5}),st=c(Xe(256,256,lt=>{for(let xt=0;xt<16;xt++)lt.fillStyle=xt%2?"#e3bcc0":"#f4efee",lt.fillRect(xt*16,0,16,256);lt.fillStyle="#a8843a",lt.font="600 26px system-ui, sans-serif",lt.textAlign="center",lt.textBaseline="middle";for(let xt=1;xt<=12;xt++)lt.fillText(xt,128+Math.sin(xt*Math.PI/6)*100,128-Math.cos(xt*Math.PI/6)*100)}));h(new Ri(N-.6,48).rotateY(Math.PI/2),st,v+2.4,Z,Q).castShadow=!1,h(new ye(N,N,1.8,48).rotateZ(Math.PI/2),G,v+1.4,Z,Q),h(new un(N,.9,10,56).rotateY(Math.PI/2),G,v+2.4,Z,Q);for(let[lt,xt]of[["h",8],["m",12.5]])L[lt]=h(new ye(.35,.35,xt,8).translate(0,xt/2,0),G,v+3,Z,Q);let q=Je.poster,et=c(Xe(192,264,(lt,xt,mt)=>{lt.fillStyle="#efe3df",lt.fillRect(0,0,xt,mt),lt.fillStyle="#8d8763",lt.fillRect(16,18,xt-32,mt-36),lt.fillStyle="#241f1c";for(let tt=0;tt<150;tt++)lt.beginPath(),lt.ellipse(22+o()*(xt-44),24+o()*(mt-48),4+o()*4,3+o()*3,o()*3,0,7),lt.fill();lt.fillStyle="#e6b6cf",lt.font="700 27px system-ui, sans-serif",lt.textAlign="center",["MORE","AMOUR","AND","BISOUS","PLEASE"].forEach((tt,Ht)=>lt.fillText(tt,xt/2,68+Ht*38))}));y("w",S,q.y,q.z,q.w,q.h,a(14857908,{roughness:.6}),et,2.5);for(let[lt,xt]of Je.switches)u([lt,x-1.6,xt,x-.4],101,109,M)}let D=new ve;D.userData.tap=["lamp","panele_pn"],i.add(D);let E=new ce({color:15329510,roughness:.5,emissive:0});for(let[ft,Q]of Je.tiles.cells){let{x:Z,z:N,a:G}=Je.tiles;u([Z+ft*G+.15,x-2.4,Z+(ft+1)*G-.15,x-.5],N+Q*G+.15,N+(Q+1)*G-.15,E,.4,D).castShadow=!1}u([Je.tiles.x+1,x-2.4,Je.tiles.x+7,x-.5],Je.tiles.z-4,Je.tiles.z,M);let{x:z,y:$,r:w,top:R,bottom:U}=Je.lamp,H=new ve,F=a(15132650,{roughness:.5,side:Ee,flatShading:!0}),W=a(11777209,{roughness:.5,side:Ee,flatShading:!0});{i.add(H),H.userData.tap=["room","pokoj_pn"];let ft=14,Q=4,Z=(st,q)=>{let et=(st+q%2/2)/ft*Math.PI*2;return[Math.cos(et)*w,U+(R-U)*q/Q,Math.sin(et)*w]},N=[],G=[];for(let st=0;st<Q;st++)for(let q=0;q<ft;q++){let et=st%2;N.push(...Z(q,st),...Z(q+et,st+1),...Z(q+1,st)),G.push(...Z(q,st+1),...Z(q+1,st+1),...Z(q+1-et,st))}for(let[st,q]of[[N,F],[G,W]]){let et=new ke;et.setAttribute("position",new fe(st,3)),et.computeVertexNormals(),h(et,q,z,0,$,H)}f(4,4,7,M,z,e-7.5,$,H).castShadow=!1,p([z,R-12,$],[z,e-5,$],.4,M,H).castShadow=!1}let K=new ce({color:16052974,roughness:.4,emissive:0}),ht=U+13;h(new Me(4.5,20,14),K,z,ht,$,H).castShadow=!1;let gt={bulb:Xn(i,z,ht,$),on:!1,rgb:[255,255,255],power:0},pt={bulb:Xn(i,Je.tiles.x+28,Je.tiles.z+22,x-16),on:!1,rgb:[255,255,255],power:0},Mt=(ft,Q,Z,N,G,st)=>{Object.assign(ft,{on:N,rgb:G,power:Z*(.3+.7*st)}),ft.bulb.set(N,G,ft.power),Q.emissive.setRGB(...G.map(et=>et/255),pe),Q.emissiveIntensity=N?.4+.6*st:0;let q=[gt,pt].reduce((et,lt)=>et+(lt.on?lt.power:0),0);T(q?n.eye("pokoj_pn",q*Je.lamp.adapt):1,ki([gt,pt],.006),[s])};return{setTime(ft,Q){L.m.rotation.x=-Q*Math.PI/30,L.h.rotation.x=-(ft%12+Q/60)*Math.PI/6},refreshShadows(){gt.bulb.refresh(),pt.bulb.refresh()},setCeiling(ft,Q,Z=1){Mt(gt,K,Je.lamp.power,ft,Q,Z)},setTiles(ft,Q,Z=1){Mt(pt,E,Je.tiles.power,ft,Q,Z)}}}function O0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=77,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:h,box:u,cyl:f,rod:p,prism:d,picture:y,blind:m,pixelClock:g,starBase:_,paintWalls:T,respond:v}=qn({root:i,mat:t,wallHeight:e,room:"pokoj_pd"}),[I,S,x,M]=sn.room,j=a(15526630,{roughness:.5}),b=a(5592410,{roughness:.6}),P=a(3618362,{roughness:.6}),k=a(1579292,{roughness:.5}),O=a(11117723,{roughness:.35,metalness:.4}),B=a(13181995,{roughness:.8}),A=a(2377375,{roughness:.8});T(sn.walls);let C={},L=new ui(new Uint8Array([214,212,207,255]),1,1);L.colorSpace=pe,L.needsUpdate=!0;let D=(Z,N)=>(C[Z]={material:c(L,N)}).material,E=I+.8,z=E+sn.depth;for(let[Z,[N,G]]of sn.shelves.entries()){let st=sn.corner.h,q=(N+G)/2;u([E,N,E+1.5,G],2,st-2,P);for(let lt of[N,G-1.8])u([E,lt,z-1.5,lt+1.8],.3,st-2,b);u([E,N-.4,z+.8,G+.4],st-2.5,st,b);let et=[42,78,122,155];for(let lt of et)u([E,N+1,z-2,G-1],lt-2,lt,b);u([z-2,N+.4,z,G-.4],2,40,j),u([z,q-15,z+2.4,q+15],30,36,P),et.forEach((lt,xt)=>{let mt=N+5;for(;mt<G-8;){let tt=Z?2+o()*2:5+o()*7,Ht=Z?16+o()*8:5+o()*13;u([E+6,mt,E+(Z?20:17+o()*9),mt+tt],lt,lt+Ht,a((Z?[2303534,13059901,15328474,3112847,14197306,3495055]:[7303799,5016133,9067062,3895216,14251823,12172480])[Math.floor(o()*6)])),mt+=tt+(Z?.3:2+o()*6),Z&&o()<.07*(xt+1)&&(mt+=9)}})}let $,w=(Z,N,G,st,q,et,lt)=>{let xt=(N+G)/2,mt=(q-st)/et;for(let[tt,Ht]of[[N,xt],[xt,G]])for(let Pt=0;Pt<et;Pt++)u([tt+.3,lt,Ht-.3,lt+1.8],st+Pt*mt+.35,st+(Pt+1)*mt-.35,j,0,Z)},R=(Z,N,G)=>{let st=new ve;return st.position.set(Z,0,N),st.rotation.y=G,l.add(st),st};{let{y0:Z,y1:N,h:G}=sn.chest,st=(Z+N)/2,q=(N-Z)/2;u([E,Z,z-2,N],.3,G-2.5,P),u([E,Z,z+.8,N],G-2.5,G,b);let et=R(z-2,st,Math.PI/2);w(et,-q,q,2,G-3,3,0);for(let mt of[-1,1])u([mt*4-3.4,1.8,mt*4+3.4,4],61,93,P,0,et);let lt=E+14,xt=sn.tv;u([lt-2,st-xt.w/2,lt+1.6,st+xt.w/2],G+5,G+5+xt.h,k,1),u([lt-9,st-22,lt+11,st+22],G,G+1.2,k),u([lt-1.5,st-5,lt+1,st+5],G+1,G+6,k),u([lt+1.6,st-xt.w/2+3,lt+1.8,st+xt.w/2-3],G+9,G+2+xt.h,a(723984,{roughness:.1})),$=g(z-9,G,st+2)}{let{x:Z,y:N,d:G,h:st}=sn.corner,q=I+.8,et=S+.8,lt=q+G,xt=[[q,et],[Z,et],[Z,et+G],[lt,N],[q,N]];d(xt,.3,st-2.5,P),d(xt.map(([Wt,Jt])=>[Wt+(Wt>q?.8:0),Jt]),st-2.5,st,b);let mt=lt,tt=N,Ht=Z,Pt=et+G,Lt=Math.hypot(Ht-mt,Pt-tt),Ft=R((mt+Ht)/2,(tt+Pt)/2,Math.atan2(tt-Pt,Ht-mt));w(Ft,-Lt/2+.6,Lt/2-.6,2,st-3,5,0);for(let Wt of[-1,1])u([Wt*4-3.4,1.8,Wt*4+3.4,4],62,93,P,0,Ft);let Yt=(Wt,Jt,it,V,ot,X)=>{let J=new Ge(Jt,ot-V,24,1),dt=J.attributes.position;for(let ct=0;ct<dt.count;ct++)dt.setZ(ct,X(dt.getX(ct)+it));J.computeVertexNormals();let ut=h(J,D(Wt,{alphaTest:.5,roughness:.9}),it,(V+ot)/2,0,Ft);ut.castShadow=!1,ut.visible=!1,C[Wt].mesh=ut};Yt("szalik",26,-Lt/2+21.5,104,194,()=>2.4),Yt("koszulka",68,20,90,194,Wt=>2.6+3*Math.max(0,Math.cos((Wt-18)/30*Math.PI/2)))}{let{rect:[Z,N,G,st],h:q}=sn.desk;u([Z,N,G,st],q-2.5,q,k,1);for(let Yt of[Z+14,G-14])u([Yt-3.5,N+2,Yt+3.5,st-2],.4,3.5,k),u([Yt-4,N+22,Yt+4,N+30],3,q-2,k);let et=Z+76;u([et-31,N+14,et+31,N+17],q+5,q+38,k,.8),u([et-30,N+17,et+30,N+17.3],q+6.5,q+37,a(789777,{roughness:.12})),u([et-12,N+6,et+12,N+24],q,q+1,P),u([et-2.5,N+12,et+2.5,N+15],q+1,q+12,P);let lt=a(4869460,{roughness:.4,metalness:.25}),xt=Z+25,mt=N+15,tt=q+2.4,Ht=(Yt,Wt=.75)=>new an({color:new oe().setHSL(Yt*.83,.9,.5).multiplyScalar(Wt)});u([xt-15,mt+1,xt+15,mt+23],q,tt,k,.8),u([xt-17.7,mt,xt+17.7,mt+25.9],tt,tt+2.2,lt,.7);for(let Yt=0;Yt<15;Yt++){let Wt=xt-16+Yt*2.15,Jt=Ht(Yt/14);u([Wt,mt+6.2,Wt+2.1,mt+16.6],tt+2.2,tt+2.35,Jt).castShadow=!1;for(let it=0;it<5;it++)u([Wt+.25,mt+6.4+it*2.05,Wt+1.85,mt+8+it*2.05],tt+2.35,tt+2.7,k);u([xt-17+Yt*2.27,mt+25.7,xt-14.8+Yt*2.27,mt+26.2],tt+.3,tt+1,Ht(Yt/14,1)).castShadow=!1}u([xt-6,mt+17.8,xt+5,mt+24.4],tt+2.2,tt+2.35,a(3685185,{roughness:.3}));let Pt=new ve;Pt.position.set(xt,tt+2,mt+2.4),Pt.rotation.x=-.32,l.add(Pt);for(let[Yt,Wt,Jt,it,V]of[[35.4,23,.8,0,lt],[34.6,20.6,.2,.45,a(1316895,{roughness:.12})]])h(new Ce(Yt,Wt,Jt),V,0,12,it,Pt);u([et-25,N+30,et+18,N+44],q,q+2.4,a(2368810),.8);for(let Yt=0;Yt<4;Yt++)for(let Wt=0;Wt<14;Wt++)u([et-24+Wt*2.95,N+31+Yt*3.1,et-21.6+Wt*2.95,N+33.5+Yt*3.1],q+2.4,q+3,P);u([G-28,N+27,G-1,N+57],q,q+.4,B,0),u([G-27.2,N+27.8,G-1.8,N+56.2],q+.1,q+.6,a(2302246,{roughness:1})),h(new Me(1,16,10).scale(3,1.8,5),P,G-14,q+1.6,N+41);let Lt=Z+6,Ft=N+8;p([Lt,q,Ft],[Lt,q+52,Ft],1,k),p([Lt,q+52,Ft],[Lt+6,q+78,Ft+12],1,k),p([Lt+6,q+78,Ft+12],[Lt+20,q+74,Ft+34],1.4,k)}{let{x:Z,y:N}=sn.chair,G=a(1908001,{roughness:.4});_(Z,N,k,P,32),u([Z-26,N-26,Z+26,N+22],42,52,G,4);for(let q of[-1,1])u([Z+q*31-3.5,N-14,Z+q*31+3.5,N+12],64,67,k,1.2),p([Z+q*26,47,N],[Z+q*31,64,N],1.6,k);let st=q=>new be([[-18,0],[18,0],[25,26],[25,46],[16,58],[15,78],[9,84],[-9,84],[-15,78],[-16,58],[-25,46],[-25,26]].map(([et,lt])=>new zt(et*q,42+(lt-42)*q)));for(let[q,et,lt,xt]of[[1,5,j,1.5],[.955,8,G,0]]){let mt=h(new Ue(st(q),{depth:et,bevelEnabled:!1}),lt,Z,48,N+19+xt);mt.rotation.x=.16}}{let{xs:Z,z:N,w:G,h:st}=sn.posters;Z.forEach((q,et)=>y("s",S,q,N,G,st,j,D(`plakat_${et+1}`,{roughness:.6}),.2));for(let[q,et]of sn.switches)u([q,S+.4,et,S+1.6],110,118,j)}{let[Z,N,G,st]=sn.sofa,q=a(10397101,{roughness:1}),et=7;for(let[xt,mt]of[[N,N+et],[st-et,st]])u([Z,xt,G-8,mt],1,60,q,3);u([Z+5,N+et,G-4,st-et],3,43,q,3);let lt=(st-N-2*et)/3;for(let xt=0;xt<3;xt++)for(let[mt,tt,Ht]of[[43,60,0],[59,77,3]])u([G-24+Ht,N+et+xt*lt,G-5,N+et+(xt+1)*lt],mt,tt,q,4);u([G-7,N+6,G-1,st-3],3,78,q,2),u([Z+3.5,N+et+2,G-22,st-et-1],30,45,a(3816769,{roughness:1}),2.5)}{let{y:Z,z:N,w:G,h:st}=sn.graffiti;y("w",x,Z,N,G,st,j,D("obraz",{roughness:.35}),.2)}{let Z=c(Xe(256,256,mt=>{mt.fillStyle="#1c1c1f",mt.fillRect(0,0,256,256);for(let tt=0;tt<3e3;tt++)mt.fillStyle=tt%2?"rgba(70,70,76,.28)":"rgba(0,0,0,.3)",mt.fillRect(o()*256,o()*256,2,5)}),{roughness:1});f(sn.rug.r,sn.rug.r,2.6,Z,sn.rug.x,.4,sn.rug.y);let{x:N,y:G,a:st,h:q}=sn.table,et=st/2,lt=1.1;u([N-et,G-et,N+et,G+et],q-2.5,q,a(2303533,{roughness:.35}));for(let mt of[-1,1]){for(let tt of[-1,1])u([N+mt*(et-lt)-lt,G+tt*(et-lt)-lt,N+mt*(et-lt)+lt,G+tt*(et-lt)+lt],3,q-2,k);u([N-et,G+mt*(et-lt)-lt,N+et,G+mt*(et-lt)+lt],3,5,k),u([N+mt*(et-lt)-lt,G-et,N+mt*(et-lt)+lt,G+et],3,5,k)}let xt=c(Xe(512,512,mt=>{mt.clearRect(0,0,512,512),mt.lineWidth=4;for(let tt=0;tt<150;tt++){let Ht=o()*6.283,Pt=Ht+.5+o()*1.3,Lt=60+o()*185,Ft=40+o()*205;mt.strokeStyle=tt%3?"#cbb8a6":"#efe8df",mt.beginPath(),mt.moveTo(256+Math.cos(Ht)*Lt,256+Math.sin(Ht)*Lt),mt.quadraticCurveTo(256+Math.cos((Ht+Pt)/2)*235,256+Math.sin((Ht+Pt)/2)*235,256+Math.cos(Pt)*Ft,256+Math.sin(Pt)*Ft),mt.stroke()}for(let tt of[40,120,190,246])mt.beginPath(),mt.arc(256,256,tt,0,7),mt.stroke()}),{alphaTest:.4,side:Ee});h(new Ri(21,48).rotateX(-Math.PI/2),xt,N,q+.5,G).castShadow=!1,h(new ye(11.5,9.5,32,28,1,!0),a(2237223,{side:Ee}),sn.basket.x,16.4,sn.basket.y),m(sn.blind,M,-1,a(4880299,{roughness:1}),O)}let U=new ve;U.userData.tap=["lamp","pasek_pd"],i.add(U);let H=new ce({color:15132392,roughness:.6,emissive:0});{let{x:Z,y:N}=sn.strip,G=e-.4,st=h(new Ce(1.6,G,2.6),H,Z,G/2+.2,N,U);st.rotation.y=Math.PI/4,st.castShadow=!1,h(new Ce(20,G,20),Li,Z-7,G/2+.2,N-7,U).castShadow=!1}let F=sn.lamp,W=new ve;W.userData.tap=["room","pokoj_pd"],i.add(W);let K=new ce({color:16052714,roughness:.4,emissive:0});{let Z=a(10719352,{roughness:.4,metalness:.35}),N=[];N.push(f(8,8,3.5,Z,F.x,e-4,F.y,W),p([F.x,F.z+34,F.y],[F.x,e-3,F.y],.5,O,W)),N.push(f(7.5,9,13,Z,F.x,F.z+20,F.y,W));for(let st=0;st<4;st++)N.push(h(new un(8.6,.8,8,32).rotateX(Math.PI/2),Z,F.x,F.z+22+st*3,F.y,W));let G=[[0,-16],[7,-14.5],[12.5,-10],[15.5,-3],[15.5,3],[12.5,10],[9.5,15],[8.5,21]].map(st=>new zt(...st));N.push(h(new Pi(new Cs(G).getPoints(36),40),new ce({color:15265778,transparent:!0,opacity:.28,roughness:.05,side:Ee,depthWrite:!1}),F.x,F.z,F.y,W));for(let st=0;st<26;st++){let q=()=>{let xt=o()*6.283,mt=o()*2-1,tt=11*Math.sqrt(1-mt*mt);return[F.x+Math.cos(xt)*tt,F.z+mt*11,F.y+Math.sin(xt)*tt]},et=q(),lt=q();N.push(p(et,et.map((xt,mt)=>xt+(lt[mt]-xt)*.45),.13,O,W))}N.push(h(new Me(5,20,16),K,F.x,F.z,F.y,W));for(let st of N)st.castShadow=!1}let ht={bulb:Xn(i,F.x,F.z,F.y),on:!1,rgb:[255,255,255],power:0},gt={bulb:Xn(i,sn.strip.x-13,e/2,sn.strip.y-13),on:!1,rgb:[255,255,255],power:0},pt=(Z,N,G,st,q,et)=>{Object.assign(Z,{on:st,rgb:q,power:G*(.3+.7*et)}),Z.bulb.set(st,q,Z.power),N.emissive.setRGB(...q.map(lt=>lt/255),pe),N.emissiveIntensity=st?.4+.6*et:0,Mt()},Mt=()=>{let Z=[ht,gt].reduce((N,G)=>N+(G.on?G.power:0),0);v(Z?n.eye("pokoj_pd",Z*F.adapt):1,ki([ht,gt],.004),[s])},ft=null,Q=Z=>{ft?.image.height!==Z?.length&&(ft?.dispose(),ft=Z&&new ui(new Uint8Array(Z.length*4),1,Z.length),ft&&(ft.colorSpace=pe,ft.magFilter=ft.minFilter=Sn),!H.emissiveMap!=!ft&&(H.needsUpdate=!0),H.emissiveMap=ft),H.color.set(Z?2763308:15132392),Z&&(Z.forEach((N,G)=>ft.image.data.set([...N,255],G*4)),ft.needsUpdate=!0)};return{setTime:$,setPicture(Z,N){let{material:G,mesh:st}=C[Z];G.map=G.emissiveMap=N,st&&(st.visible=!0)},refreshShadows(){ht.bulb.refresh(),gt.bulb.refresh()},setCeiling(Z,N,G=1){pt(ht,K,F.power,Z,N,G)},adapt:Mt,setStrip(Z,N,G=1){Q(null),pt(gt,H,sn.strip.power,Z,N,G)},setLeds(Z){gt.on||pt(gt,H,sn.strip.power,!0,[255,255,255],1),Q(Z),H.emissive.set(16777215),H.emissiveIntensity=1;let N=[0,1,2].map(st=>Z.reduce((q,et)=>q+et[st],0)/Z.length),G=Math.max(...N);gt.rgb=G?N.map(st=>st*255/G):[0,0,0],gt.power=sn.strip.power*Math.min(1,G/128),gt.bulb.tint(gt.rgb,gt.power),Mt()}}}function F0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=53,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,tub:h,box:u,cyl:f,rod:p,paintWalls:d,respond:y,isLamp:m}=qn({root:i,mat:t,wallHeight:e,room:"lazienka"}),[g,_,T,v]=Hn.room,I=l(16118767,{roughness:.2}),S=l(15855596,{roughness:.3}),x=l(13027789,{roughness:.25,metalness:.3}),M=l(13672524,{roughness:.3,metalness:.25}),j=l(1842206,{roughness:.5}),b=l(13673062,{roughness:.6}),P=({base:w,joint:R,vein:U,waves:H})=>{let F=a(Xe(1080,1620,(W,K,ht)=>{let gt=K/2,pt=ht/9;for(let Mt=0;Mt<2;Mt++)for(let ft=0;ft<9;ft++){let Q=Mt*gt,Z=ft*pt;W.save(),W.beginPath(),W.rect(Q,Z,gt,pt),W.clip(),W.fillStyle=w,W.fillRect(Q,Z,gt,pt);for(let N=0;N<10;N++){W.save(),W.translate(Q+o()*gt,Z+o()*pt),W.scale(gt*(.1+o()*.2),pt*(.2+o()*.4));let G=W.createRadialGradient(0,0,0,0,0,1),st=o()<.5?"60,50,46":"255,250,244";G.addColorStop(0,`rgba(${st},.05)`),G.addColorStop(1,`rgba(${st},0)`),W.fillStyle=G,W.fillRect(-1,-1,2,2),W.restore()}for(let N=0;N<U.n;N++){let G=Q+o()*gt,st=Z+o()*pt;W.strokeStyle=N%5?U.color:U.warm,W.lineWidth=.8+o()*1.6,W.beginPath(),W.moveTo(G,st);for(let q=0;q<7;q++)G+=8+o()*22,st+=o()*44-20,W.lineTo(G,st);W.stroke()}if(H)for(let N=0;N<8;N++){let G=Q+o()*gt,st=Z+pt*(.3+o()*.6);W.strokeStyle="rgba(120,112,106,.2)",W.lineWidth=4,W.beginPath(),W.moveTo(G-34,st+34),W.lineTo(G,st),W.lineTo(G+34,st+34),W.stroke()}W.restore()}W.fillStyle=R;for(let Mt=0;Mt<=9;Mt++)W.fillRect(0,Mt*pt-1.5,K,3);for(let Mt=0;Mt<=2;Mt++)W.fillRect(Mt*gt-1.5,0,3,ht)}),{roughness:.35,side:Ee});return F.map.wrapS=F.map.wrapT=Rn,F.userData={w:180,h:270},F},k={base:"#dedad5",joint:"#8d857d",vein:{n:2,color:"rgba(255,255,255,.5)",warm:"rgba(170,160,150,.35)"}},O=P(k),B=P({...k,waves:!0}),A=P({base:"#635957",joint:"#3d3634",vein:{n:7,color:"rgba(214,206,202,.42)",warm:"rgba(196,142,104,.55)"}});d(Hn.walls.map(w=>({...w,tile:w.dark?A:w.n==="w"?B:O})));let C=l(9069895,{roughness:.25}),L=Hn.band;for(let{n:w,at:R,span:[U,H],open:F}of Hn.walls)for(let[W,K]of F&&!F[3]?[[U,F[0]-6],[F[1]+6,H]]:[[U,H]]){let ht=w==="s"||w==="e"?[R+.3,R+.9]:[R-.9,R-.3];u(w==="s"||w==="n"?[W,ht[0],K,ht[1]]:[ht[0],W,ht[1],K],L,L+2,C).castShadow=!1}let D=(w,R,U)=>{let H=u(w,R,U,O),{position:F,uv:W,normal:K}=H.geometry.attributes;for(let ht=0;ht<F.count;ht++)W.setXY(ht,((Math.abs(K.getX(ht))>.5?F.getZ(ht):F.getX(ht))+30)/180,(Math.abs(K.getY(ht))>.5?F.getZ(ht)+14:F.getY(ht)+(U-R)/2)/270);return H};{let{rect:[w,R,U,H],h:F}=Hn.bath,W=[w,R,U,H];D([w,H-3,T-.5,H-.8],.3,F-3.4),D([U,R,T-.5,H-3],.3,F-2),h(W,6,F,17,6,9,I),f(3,3,.8,x,U-34,17,(R+H)/2);let K=c(new ye(3.4,3.4,1,24).rotateZ(Math.PI/2),x,w+6.4,F-11,(R+H)/2);K.castShadow=!1;let{x:ht,shower:gt,z:pt}=Hn.mixer;u([ht-14,_+3,ht+14,_+8],pt-2.5,pt+2.5,M,.8);for(let ft of[-1,1])u([ht+ft*9-3,_+.5,ht+ft*9+3,_+4],pt-3,pt+3,M);u([ht-2,_+7,ht+2,_+19],pt-4.6,pt-2.6,M),u([gt-2,_+.5,gt+2,_+5],pt+4,pt+9,M),p([gt,pt-2,_+6],[gt,pt+20,_+9],1.1,M),u([gt-3,_+7,gt+3,_+11],pt+18,pt+27,M,1);let Mt=[[gt,pt-2,_+6],[gt-3,pt-26,_+14],[gt+2,F-34,_+26],[gt+15,F-33,_+28],[ht-4,pt-28,_+13],[ht-3,pt-3,_+6]];c(new wn(new Ln(Mt.map(ft=>new at(...ft))),48,.7,8),M)}{let{rect:[w,R,U,H],bottom:F,top:W}=Hn.vanity,K=(R+H)/2,ht=a(Xe(256,256,Q=>{Q.fillStyle="#8f8a84",Q.fillRect(0,0,256,256);for(let Z=0;Z<400;Z++)Q.fillStyle=Z%2?"rgba(200,195,188,.12)":"rgba(70,64,58,.12)",Q.beginPath(),Q.ellipse(o()*256,o()*256,3+o()*16,2+o()*9,o()*3,0,7),Q.fill()}),{roughness:.7});u([w+2,R,U,H],F,W-3,ht),u([w-.5,R-.5,U,H+.5],W-3,W,ht);let gt=(F+W-3)/2;for(let[Q,Z]of[[F,gt-.4],[gt+.4,W-3.4]]){u([w,R+.3,w+2,H-.3],Q,Z,S);let N=Z-7;p([w-3,N,K-13],[w-3,N,K+13],.7,x);for(let G of[-12,12])u([w-3,K+G-1,w,K+G+1],N-.7,N+.7,x)}h([w+4,K-25,w+38,K+25],W,W+14,W+3,1.6,9,I),f(3,3,1,x,w+22,W+3,K),u([U-7,K-2.2,U-2.6,K+2.2],W,W+29,M,.4),u([U-20,K-2,U-3,K+2],W+21,W+23.4,M,.4),u([U-9,K-2,U-3,K+2],W+29.6,W+31,M,.4);let pt=H-9,Mt=U-14;f(4,4,12,l(12163682,{roughness:.2,transparent:!0,opacity:.85}),Mt,W,pt),f(1.4,2.2,3,M,Mt,W+12,pt),p([Mt,W+14,pt],[Mt,W+19,pt],.6,M),p([Mt,W+19,pt],[Mt-6,W+19,pt],.6,M);let ft=Hn.mirror;u([T-3,ft.y-ft.w/2,T-.5,ft.y+ft.w/2],ft.z-ft.h/2,ft.z+ft.h/2,x),u([T-3.3,ft.y-ft.w/2+.4,T-3,ft.y+ft.w/2-.4],ft.z-ft.h/2+.4,ft.z+ft.h/2-.4,l(11977416,{roughness:.08}));for(let[Q,Z]of Hn.switches)u([T-1.6,Q,T-.4,Z],101,109,S)}{let{rect:[w,R,U,H],h:F}=Hn.cistern,{y:W,len:K,width:ht,top:gt}=Hn.toilet;D([w,R,U,H],.3,F);for(let N of[R,H])u([U-.5,N-.5,U+.4,N+.5],.3,F,C);u([U-.5,R,U+.4,H],F-.6,F+.3,C),u([U,W-12,U+1,W+12],85,101,S,.4),u([U+1,W-8,U+1.4,W+4],91,95,I),u([U+1,W+4.6,U+1.4,W+8.6],91,95,I);let pt=K*.42,Mt=N=>{let G=new be;return G.moveTo(0,-ht*.46*N),G.lineTo(pt*N,-ht/2*N),G.absellipse(pt*N,0,(K-pt)*N,ht/2*N,-Math.PI/2,Math.PI/2),G.lineTo(0,ht*.46*N),G.closePath(),G},ft=(N,G,st,q)=>c(new Ue(Mt(N),{depth:st-G,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2),q,U+.6,st,W);for(let N=0;N<10;N++){let G=N/9;ft(.55+.43*Math.sin(G*Math.PI/2),9+G*27,12.2+G*27,I)}ft(1,gt-3.4,gt-1.8,S),ft(1.01,gt-1.4,gt+.6,S),f(5.5,5.5,7,l(11022922,{roughness:.3}),w+11,F+.3,W+4),f(5.8,5.8,1.2,M,w+11,F+7.3,W+4);let{x:Q,y:Z}=Hn.paper;p([Q,1,Z],[Q,66,Z],.5,M),c(new un(8,.5,8,28).rotateX(Math.PI/2),M,Q,1.4,Z),c(new un(6.6,.4,8,28).rotateX(Math.PI/2),M,Q,32,Z),f(5.4,5.4,10,S,Q,2,Z),c(new ye(5.4,5.4,10,28).rotateX(Math.PI/2),S,Q+4,56,Z)}{let{rect:[w,R,U,H],h:F}=Hn.rack;for(let Z of[w,U-2.4])for(let N of[R,H-2.4])u([Z,N,Z+2.4,N+2.4],.3,F,b);for(let Z of[14,46,F-2]){for(let N of[R+.4,H-2])u([w,N,U,N+1.6],Z-2.6,Z,b);for(let N=0;N<6;N++)u([w+1+N*5.2,R,w+4.4+N*5.2,H],Z,Z+1.4,b)}u([w+4,R+5,U-4,H-5],15.4,34,S,1);let W=(w+U)/2,K=(R+H)/2,ht=[];f(6.5,5,11,j,W,F-.6,K);for(let Z=0;Z<70;Z++){let N=o()*6.283,G=5+o()*17,st=30+o()*26,q=(et,lt)=>new at(Math.max(g+2-W,Math.cos(N)*G*et),lt*st,Math.sin(N)*G*et);ht.push(new wn(new Ln([q(.12,0),q(.3,.55),q(1,1-G/90)]),6,.32,4))}c(Hi(ht),l(5929541,{roughness:.9}),W,F+9,K);let[gt,pt,Mt,ft]=Hn.rug,Q=l(1918807,{roughness:1});u(Hn.rug,.4,1.8,Q,.5);for(let Z=pt+2.6;Z<ft-1;Z+=4.2)u([gt+1,Z-1.7,Mt-1,Z+1.7],1,3,Q,.95)}{let{rect:[w,R,U,H],h:F,glass:W,column:K}=Hn.shower;h([w,R,U,H],.3,F,2.4,4,3,I),f(5,5,.6,x,w+45,2.4,R+45);let ht=l(12572378,{transparent:!0,opacity:.2,roughness:.05,depthWrite:!1});for(let ft of[[U-2.4,R+2,U-1.8,H-2],[w+2,R+1.8,U-2,R+2.4]])u(ft,F+1,W,ht).castShadow=!1;for(let[ft,Q]of[[U-2,H-2],[w+1.4,R+2],[U-2,R+2]])u([ft-1.3,Q-1.3,ft+1.3,Q+1.3],F,W,x);let gt=(w+U)/2,pt=(R+H)/2;u([gt-.5,R+1.5,gt+.5,R+2.7],F+1,W,x),u([U-2.7,pt-.5,U-1.5,pt+.5],F+1,W,x);for(let ft of[0,1])u(ft?[U-3,R+1,U-1,H]:[w,R+1,U-1,R+3],F,F+1.6,x);c(new Me(1.8,16,12),x,U-.6,105,R+14),c(new Me(1.8,16,12),x,U-14,105,R+.4);let Mt=v-6;p([K,100,Mt],[K,212,Mt],1.1,x),u([K-14,Mt-2.2,K+14,Mt+2.2],98,102.4,x,1.6);for(let ft of[-8,8])p([K+ft,100,Mt],[K+ft,100,v-.5],1.6,x);c(new wn(new Ln([[K,211,Mt],[K,219,Mt-5],[K,220,Mt-22],[K,217,Mt-33],[K,207,Mt-36]].map(ft=>new at(...ft))),24,1.1,10),x),f(12,12.5,1.4,x,K,205,Mt-36),p([K,190,Mt],[K,190,v-.5],1,x),p([K-2,124,Mt-3],[K+3,130,Mt-12],1.2,x),c(new ye(5,4.4,2,24).rotateX(1),x,K+3,129,Mt-14)}{let R=g-4,U=l(5583420,{roughness:.7}),H=l(5008198,{roughness:.8});f(5.5,4.6,10,j,R,163,366);for(let F=0;F<6;F++){let W=F*1.05,K=7+F%3*3;c(new Me(1,14,10).scale(6.5,.7,3.6),F%2?U:H,R+Math.cos(W)*4,177+K,366+Math.sin(W)*K).rotation.set(0,-W,.6),p([R,172,366],[R+Math.cos(W)*3,176+K,366+Math.sin(W)*(K-2)],.35,H)}f(5.2,5.2,11,S,R,163,342);for(let F=0;F<9;F++)c(new br(2.4,1),F%3?I:H,R+Math.cos(F*2.4)*3.6,163+12.5+F%2*1.5,342+Math.sin(F*2.4)*3.6);for(let F of[323,402]){f(3.8,3.4,6,S,R,163,F);for(let W=0;W<9;W++)p([R,168,F],[R+Math.cos(W*.7)*2.6,176+W%3*2,F+Math.sin(W*.7)*2.6],.5,W%3?l(9404334):H)}}let E=new ce({color:16118508,roughness:.4,emissive:0});for(let[w,R]of Hn.pendants){let U=[],H=[[4,0],[11,-17],[7.5,-25]];for(let K=0;K<12;K++){let ht=K/12*6.283,gt=([pt,Mt])=>new at(Math.cos(ht)*pt,Mt,Math.sin(ht)*pt);for(let pt=0;pt<2;pt++)U.push(new wn(new Rs(gt(H[pt]),gt(H[pt+1])),1,.35,5))}for(let[K,ht]of[H[0],H[2]])U.push(new un(K,.45,6,32).rotateX(Math.PI/2).translate(0,ht,0));let F=216,W=[c(Hi(U),M,w,F,R),f(3,3,9,M,w,F-8,R),p([w,F,R],[w,e-4,R],.5,j),f(6,6,3,j,w,e-4.5,R),c(new Me(4,20,16),E,w,F-14,R)];m(...W)}let z=Hn.lamp,$=Xn(i,z.x,z.z,z.y);return{refreshShadows:$.refresh,setCeiling(w,R,U=1){let H=z.power*(.3+.7*U);$.set(w,R,H),E.emissive.setRGB(...R.map(F=>F/255),pe),E.emissiveIntensity=w?.4+.6*U:0,y(w?n.eye("lazienka",H*z.adapt):1,ki([{on:w,rgb:R,power:H}],.005),[s])}}}function B0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=87,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,box:h,cyl:u,rod:f,paintWalls:p,respond:d,isLamp:y}=qn({root:i,mat:t,wallHeight:e,room:"wiatrolap"}),[m,,g,_]=Jn.room,T=l(3421755,{roughness:.6}),v=l(14931656,{roughness:.85}),I=l(13870438,{roughness:.6}),S=l(1710620,{roughness:.6});p(Jn.walls);{let{rect:[b,P,k,O],h:B,split:A}=Jn.cabinet,{y1:C,h:L,panel:D,rail:[E,z]}=Jn.bench;h([b,P,k-2,O-3],.3,B-2,T);for(let w of[.3,A,B-2.2])h([b,P-.4,k+.4,O-2.4],w,w+2.2,I);h([k-2,P+.4,k,O-3],A+2.6,B-2.6,T),h([k-2,P+.4,k,O-3],2.8,A-.4,T),h([k,P+9,k+.4,O-11],16,A-19,l(11124939,{roughness:.08}));for(let[w,R]of[[L,80],[80,114],[114,146],[146,A],[A,B]])h([b+.5,O-3.4,k-.8,O],w+.2,R-.2,v,1.5);let $=(O+C)/2;h([b,O,k-2,C],.3,L-6,T),h([b,O,k,C+.4],L-6,L-4.4,I),h([b,O,k,C+.4],.3,1.8,I);for(let[w,R]of[[O,$],[$,C]]){h([k-2,w+.3,k,R-.3],2.2,L-6.4,T),h([b,w+.15,k+.4,R-.15],L-4.4,L,v,1.6);for(let[U,H]of[[L,86],[86,124],[124,E],[z,D]])h([b,w+.15,b+4,R-.15],U+.2,H-.2,v,1.7)}h([b,O,b+3,C],E,z,I).userData.keep=!0;for(let w=0;w<6;w++){let R=O+9+w*(C-O-18)/5,U=b+3;h([U,R-.8,U+.6,R+.8],E+4,z-3,S),f([U,z-4,R],[U+4.5,z-1,R],.5,S),f([U,E+6,R],[U+3.5,E+7.5,R],.5,S),c(new Me(.9,10,8),S,U+4.5,z-1,R)}}{let{x:b,y:P}=Jn.vase,k=[],O=[14865076,12160872];c(new Pi([[0,0],[6.5,0],[8,8],[7.4,20],[5.6,31],[6.2,34]].map(A=>new zt(...A)),8),l(15855595,{roughness:.4,flatShading:!0,side:Ee}),b,.3,P);let B=[[],[]];for(let A=0;A<11;A++){let C=A*2.4,L=5+A%4*2.6,D=92-A%5*7,E=new at(Math.max(-11,Math.cos(C)*L),D,Math.sin(C)*L),z=new at(0,28,0);k.push(new wn(new Rs(z,E),1,.3,5));for(let $=0;$<26;$++){let w=.52+.5*$/26,R=z.clone().lerp(E,w),U=$*2.4,H=4.6*Math.sin(Math.PI*Math.min(1,(w-.46)/.62))+.8;B[A%3?0:1].push(new wn(new Rs(R,R.clone().add(new at(Math.cos(U)*H,7,Math.sin(U)*H))),1,.55,4))}}c(Hi(k),l(13085548),b,0,P),B.forEach((A,C)=>c(Hi(A),l(O[C],{roughness:1}),b,0,P))}{let b=a(Xe(512,280,(C,L,D)=>{C.fillStyle="#b9a67a",C.fillRect(0,0,L,D),C.strokeStyle="#ddd2ba",C.lineCap="round";for(let E=0;E<26;E++){C.save(),C.translate(E%7*82+Math.floor(E/7)%2*40,Math.floor(E/7)*82+30),C.rotate(o()*6.283),C.lineWidth=4,C.beginPath(),C.moveTo(-46,0),C.quadraticCurveTo(0,-8,46,0),C.stroke(),C.lineWidth=6;for(let z=-4;z<5;z++)for(let $ of[-1,1]){let w=26-Math.abs(z)*3.4;C.beginPath(),C.moveTo(z*10,-3),C.lineTo(z*10+12,$*w-3),C.stroke()}C.restore()}}),{roughness:1}),P=([C,L,D,E],z,$)=>{let w=c(new Ge(D-C,E-L).rotateX(-Math.PI/2),$,(C+D)/2,z,(L+E)/2);w.castShadow=!1};h(Jn.mats.leaves,.4,1.2,l(12166778,{roughness:1})),P(Jn.mats.leaves,1.3,b);{let[C,L,D,E]=Jn.niche,z=l(Jn.walls[1].color,{roughness:.9});h([C,L,D,E],0,.35,l(15131615,{roughness:.4})),h([C,L,C+.4,E],0,yn,z),h([D-.4,L,D,E],0,yn,z),h([C,L,D,E],yn-.4,yn,z)}h(Jn.mats.entrance,.4,1.2,l(2105636,{roughness:1}));let[k,O,B,A]=Jn.mats.entrance;h([k+3,O+3,B-3,A-3],1,1.6,l(2895153,{roughness:1}))}for(let[b,[P,k]]of Jn.charms.entries())f([P,k+6,_-1.4],[P,k+22,_-1.4],.3,l(b?3108755:12169892)),c(new ye(6,6,1.4,b?9:28).rotateX(Math.PI/2),b?l(4166589,{roughness:.3}):l(14011318,{roughness:.3}),P,k,_-1.4),c(new ye(3.6,3.6,.6,28).rotateX(Math.PI/2),b?l(10474214,{roughness:.3}):l(10850146),P,k,_-2.3);h([Jn.switches[0],_-1.6,Jn.switches[1],_-.4],101,109,S),h([675,_-1.6,683,_-.4],26,34,S);{let{y0:b,y1:P,z:k}=Jn.keys;h([g-1.6,b,g-.4,P],k,k+3,S);for(let O=b+3;O<P;O+=5)f([g-1.4,k,O],[g-3.4,k-2,O],.4,S)}let x=Jn.plafon,M=new ce({color:16052974,roughness:.4,transparent:!0,opacity:.4,emissive:0});y(u(x.r,x.r-2,6,M,x.x,e-7,x.y),c(new un(x.r,.9,10,64).rotateX(Math.PI/2),l(16052974,{roughness:.4}),x.x,e-1,x.y));let j=Xn(i,x.x,e-12,x.y);return{refreshShadows:j.refresh,setCeiling(b,P,k=1){let O=x.power*(.3+.7*k);j.set(b,P,O),M.emissive.setRGB(...P.map(B=>B/255),pe),M.emissiveIntensity=b?.5+.5*k:0,M.opacity=b?.75:.4,d(b?n.eye("wiatrolap",O*x.adapt):1,ki([{on:b,rgb:P,power:O}],.005),[s])}}}function z0({root:i,mat:t,wallHeight:e,floor:n,ambient:s}){let{mat:r,add:o,box:l,cyl:a,rod:c,paintWalls:h,respond:u,isLamp:f}=qn({root:i,mat:t,wallHeight:e,room:"garderoba"}),p=r(15328993,{roughness:.85}),d=r(4396863,{roughness:.12,metalness:.15}),y=r(12172480,{roughness:.3,metalness:.4}),m=r(13617859,{roughness:.8});h(Ya.walls);{let{rect:[v,I,S,x],h:M}=Ya.facing,j=(I+x)/2;l([v,I,S-6,x],.3,7,m),l([v,I,S-2,x],7,M,p),l([S-1.8,I+.2,S,j-.2],7.4,M-.2,p),l([S-1.8,j+.2,S-.4,x-.2],7.4,M-.2,y),l([S-.4,j+.5,S,x-.5],7.8,M-.6,r(11124939,{roughness:.08})),l([S+1.6,j-5,S+2.8,j-3.6],78,146,y);for(let b of[82,142])c([S,b,j-4.3],[S+2,b,j-4.3],.5,y)}{let{rect:[v,I,S,x],h:M}=Ya.left,j=(v+S)/2;l([v,I+6,S,x],.3,7,m),l([v,I+2,S,x],7,M,p);for(let[b,P]of[[v,v+1.8],[S-1.8,S]])l([b,I,P,I+2],7,M,p);for(let[b,P]of[[v+2,j-.2],[j+.2,S-2]])l([b,I+.2,P,I+2],7.4,M-.2,d)}let g=Ya.lamp,_=new ce({color:16184302,roughness:.4,emissive:0,side:Ee});f(a(5,5,3,p,g.x,e-4,g.y),c([g.x,g.z+24,g.y],[g.x,e-4,g.y],.3,y),o(new Pi([[2.2,24],[3.6,23],[6.4,16],[8.4,8],[9,2],[8.4,0]].map(v=>new zt(...v)),40),_,g.x,g.z,g.y));let T=Xn(i,g.x,g.z+2,g.y);return{refreshShadows:T.refresh,setCeiling(v,I,S=1){let x=g.power*(.3+.7*S);T.set(v,I,x),_.emissive.setRGB(...I.map(M=>M/255),pe),_.emissiveIntensity=v?.5+.5*S:0,u(v?s.eye("garderoba",x*g.adapt):1,ki([{on:v,rgb:I,power:x}],.005),[n])}}}function Do(i,[t,e,n],s=[],{fade:r=.6,base:o=.16,open:l=!1,near:a=40}={}){let c={uLampInv:{value:new Be},uLampAt:{value:new at(t,n,e)},uLampColor:{value:new oe(0,0,0)}},h=p=>Number(p).toFixed(2),u=s.map(([p,d,y,m,g])=>`shade *= lampGap(vLampP, vec4(${h(p)}, ${h(d)}, ${h(y)}, ${h(m)}), ${h(g)});`).join(`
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
          }`)},p.customProgramCacheKey=()=>y+"|lamp"+u+r+l+a,p.needsUpdate=!0},set(p,d,y){c.uLampColor.value.setRGB(...d.map(m=>m/255),pe).multiplyScalar(p?y:0)}}}function k0({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,box:r,cyl:o,paintWalls:l,materials:a,isLamp:c}=qn({root:i,mat:t,wallHeight:e,room:"spizarnia"}),h=s(9409947,{roughness:.45,metalness:.35}),u=s(13216636,{roughness:.9}),f=s(1908257),p=[];l(Lh.walls);for(let{rect:[T,v,I,S],h:x,shelves:M,side:j}of Lh.racks){let k=(...O)=>{r(...O).userData.stands=j};for(let[O,B]of[[T,1],[I,-1]])for(let[A,C]of[[v,1],[S,-1]]){let L=(F,W,K)=>W>0?[F,F+K]:[F-K,F],[D,E]=L(O,B,3.5),[z,$]=L(A,C,.35),[w,R]=L(O,B,.35),[U,H]=L(A,C,3.5);k([D,z,E,$],1,x,h),k([w,U,R,H],1,x,h),k([D,U,E,H],.3,1,f)}for(let O=0;O<M;O++){let B=12+(x-13.2)*O/(M-1);for(let A of[v+.4,S-1.2])k([T+.4,A,I-.4,A+.8],B-4,B,h);for(let A of[T+.4,I-1.2])k([A,v+.4,A+.8,S-.4],B-4,B,h);k([T+1.3,v+1.3,I-1.3,S-1.3],B-1,B+.2,u),p.push([T,v,I,S,B])}}let{x:d,y,power:m}=Lh.lamp,g=Do(i,[d,y,e-6],p);for(let T of[...a(),n])g.patch(T);let _=new ce({color:16052974,roughness:.4,emissive:0});return c(o(5.5,5.5,1.6,_,d,e-2,y),o(4,4,.6,_,d,e-2.5,y)),{setCeiling(T,v,I=1){g.set(T,v,m*(.3+.7*I)),_.emissive.setRGB(...v.map(S=>S/255),pe),_.emissiveIntensity=T?1:0}}}var Bh=0,cb=1,hb=new at,H0=new La,kf=new $n,G0=new at,Fh=new Vs,zh=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new kh,this.unassigned=new kh,this.vertices=[]}setFromPoints(t){if(t.length>=4){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.vertices.push(new Hf(t[e]));this._compute()}return this}setFromObject(t){let e=[];return t.updateMatrixWorld(!0),t.traverse(function(n){let s=n.geometry;if(s!==void 0){let r=s.attributes.position;if(r!==void 0)for(let o=0,l=r.count;o<l;o++){let a=new at;a.fromBufferAttribute(r,o).applyMatrix4(n.matrixWorld),e.push(a)}}}),this.setFromPoints(e)}containsPoint(t){let e=this.faces;for(let n=0,s=e.length;n<s;n++)if(e[n].distanceToPoint(t)>this.tolerance)return!1;return!0}intersectRay(t,e){let n=this.faces,s=-1/0,r=1/0;for(let o=0,l=n.length;o<l;o++){let a=n[o],c=a.distanceToPoint(t.origin),h=a.normal.dot(t.direction);if(c>0&&h>=0)return null;let u=h!==0?-c/h:0;if(!(u<=0)&&(h>0?r=Math.min(u,r):s=Math.max(u,s),s>r))return null}return s!==-1/0?t.at(s,e):t.at(r,e),e}intersectsRay(t){return this.intersectRay(t,hb)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(t,e){return t.face=e,e.outside===null?this.assigned.append(t):this.assigned.insertBefore(e.outside,t),e.outside=t,this}_removeVertexFromFace(t,e){return t===e.outside&&(t.next!==null&&t.next.face===e?e.outside=t.next:e.outside=null),this.assigned.remove(t),this}_removeAllVerticesFromFace(t){if(t.outside!==null){let e=t.outside,n=t.outside;for(;n.next!==null&&n.next.face===t;)n=n.next;return this.assigned.removeSubList(e,n),e.prev=n.next=null,t.outside=null,e}}_deleteFaceVertices(t,e){let n=this._removeAllVerticesFromFace(t);if(n!==void 0)if(e===void 0)this.unassigned.appendChain(n);else{let s=n;do{let r=s.next;e.distanceToPoint(s.point)>this.tolerance?this._addVertexToFace(s,e):this.unassigned.append(s),s=r}while(s!==null)}return this}_resolveUnassignedPoints(t){if(this.unassigned.isEmpty()===!1){let e=this.unassigned.first();do{let n=e.next,s=this.tolerance,r=null;for(let o=0;o<t.length;o++){let l=t[o];if(l.mark===Bh){let a=l.distanceToPoint(e.point);if(a>s&&(s=a,r=l),s>1e3*this.tolerance)break}}r!==null&&this._addVertexToFace(e,r),e=n}while(e!==null)}return this}_computeExtremes(){let t=new at,e=new at,n=[],s=[];for(let r=0;r<3;r++)n[r]=s[r]=this.vertices[0];t.copy(this.vertices[0].point),e.copy(this.vertices[0].point);for(let r=0,o=this.vertices.length;r<o;r++){let l=this.vertices[r],a=l.point;for(let c=0;c<3;c++)a.getComponent(c)<t.getComponent(c)&&(t.setComponent(c,a.getComponent(c)),n[c]=l);for(let c=0;c<3;c++)a.getComponent(c)>e.getComponent(c)&&(e.setComponent(c,a.getComponent(c)),s[c]=l)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(t.x),Math.abs(e.x))+Math.max(Math.abs(t.y),Math.abs(e.y))+Math.max(Math.abs(t.z),Math.abs(e.z))),{min:n,max:s}}_computeInitialHull(){let t=this.vertices,e=this._computeExtremes(),n=e.min,s=e.max,r=0,o=0;for(let f=0;f<3;f++){let p=s[f].point.getComponent(f)-n[f].point.getComponent(f);p>r&&(r=p,o=f)}let l=n[o],a=s[o],c,h;r=0,H0.set(l.point,a.point);for(let f=0,p=this.vertices.length;f<p;f++){let d=t[f];if(d!==l&&d!==a){H0.closestPointToPoint(d.point,!0,G0);let y=G0.distanceToSquared(d.point);y>r&&(r=y,c=d)}}r=-1,kf.setFromCoplanarPoints(l.point,a.point,c.point);for(let f=0,p=this.vertices.length;f<p;f++){let d=t[f];if(d!==l&&d!==a&&d!==c){let y=Math.abs(kf.distanceToPoint(d.point));y>r&&(r=y,h=d)}}let u=[];if(kf.distanceToPoint(h.point)<0){u.push(ts.create(l,a,c),ts.create(h,a,l),ts.create(h,c,a),ts.create(h,l,c));for(let f=0;f<3;f++){let p=(f+1)%3;u[f+1].getEdge(2).setTwin(u[0].getEdge(p)),u[f+1].getEdge(1).setTwin(u[p+1].getEdge(0))}}else{u.push(ts.create(l,c,a),ts.create(h,l,a),ts.create(h,a,c),ts.create(h,c,l));for(let f=0;f<3;f++){let p=(f+1)%3;u[f+1].getEdge(2).setTwin(u[0].getEdge((3-f)%3)),u[f+1].getEdge(0).setTwin(u[p+1].getEdge(1))}}for(let f=0;f<4;f++)this.faces.push(u[f]);for(let f=0,p=t.length;f<p;f++){let d=t[f];if(d!==l&&d!==a&&d!==c&&d!==h){r=this.tolerance;let y=null;for(let m=0;m<4;m++){let g=this.faces[m].distanceToPoint(d.point);g>r&&(r=g,y=this.faces[m])}y!==null&&this._addVertexToFace(d,y)}}return this}_reindexFaces(){let t=[];for(let e=0;e<this.faces.length;e++){let n=this.faces[e];n.mark===Bh&&t.push(n)}return this.faces=t,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let t,e=0,n=this.assigned.first().face,s=n.outside;do{let r=n.distanceToPoint(s.point);r>e&&(e=r,t=s),s=s.next}while(s!==null&&s.face===n);return t}}_computeHorizon(t,e,n,s){this._deleteFaceVertices(n),n.mark=cb;let r;e===null?r=e=n.getEdge(0):r=e.next;do{let o=r.twin,l=o.face;l.mark===Bh&&(l.distanceToPoint(t)>this.tolerance?this._computeHorizon(t,o,l,s):s.push(r)),r=r.next}while(r!==e);return this}_addAdjoiningFace(t,e){let n=ts.create(t,e.tail(),e.head());return this.faces.push(n),n.getEdge(-1).setTwin(e.twin),n.getEdge(0)}_addNewFaces(t,e){this.newFaces=[];let n=null,s=null;for(let r=0;r<e.length;r++){let o=e[r],l=this._addAdjoiningFace(t,o);n===null?n=l:l.next.setTwin(s),this.newFaces.push(l.face),s=l}return n.next.setTwin(s),this}_addVertexToHull(t){let e=[];return this.unassigned.clear(),this._removeVertexFromFace(t,t.face),this._computeHorizon(t.point,null,t.face,e),this._addNewFaces(t,e),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let t;for(this._computeInitialHull();(t=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(t);return this._reindexFaces(),this._cleanup(),this}},ts=class i{constructor(){this.normal=new at,this.midpoint=new at,this.area=0,this.constant=0,this.outside=null,this.mark=Bh,this.edge=null}static create(t,e,n){let s=new i,r=new Ka(t,s),o=new Ka(e,s),l=new Ka(n,s);return r.next=l.prev=o,o.next=r.prev=l,l.next=o.prev=r,s.edge=r,s.compute()}getEdge(t){let e=this.edge;for(;t>0;)e=e.next,t--;for(;t<0;)e=e.prev,t++;return e}compute(){let t=this.edge.tail(),e=this.edge.head(),n=this.edge.next.head();return Fh.set(t.point,e.point,n.point),Fh.getNormal(this.normal),Fh.getMidpoint(this.midpoint),this.area=Fh.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(t){return this.normal.dot(t)-this.constant}},Ka=class{constructor(t,e){this.vertex=t,this.prev=null,this.next=null,this.twin=null,this.face=e}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let t=this.head(),e=this.tail();return e!==null?e.point.distanceTo(t.point):-1}lengthSquared(){let t=this.head(),e=this.tail();return e!==null?e.point.distanceToSquared(t.point):-1}setTwin(t){return this.twin=t,t.twin=this,this}},Hf=class{constructor(t){this.point=t,this.prev=null,this.next=null,this.face=null}},kh=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(t,e){return e.prev=t.prev,e.next=t,e.prev===null?this.head=e:e.prev.next=e,t.prev=e,this}insertAfter(t,e){return e.prev=t,e.next=t.next,e.next===null?this.tail=e:e.next.prev=e,t.next=e,this}append(t){return this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail,t.next=null,this.tail=t,this}appendChain(t){for(this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail;t.next!==null;)t=t.next;return this.tail=t,this}remove(t){return t.prev===null?this.head=t.next:t.prev.next=t.next,t.next===null?this.tail=t.prev:t.next.prev=t.prev,this}removeSubList(t,e){return t.prev===null?this.head=e.next:t.prev.next=e.next,e.next===null?this.tail=t.prev:e.next.prev=t.prev,this}isEmpty(){return this.head===null}};var Hh=class extends ke{constructor(t=[]){super();let e=[],n=[],r=new zh().setFromPoints(t).faces;for(let o=0;o<r.length;o++){let l=r[o],a=l.edge;do{let c=a.head().point;e.push(c.x,c.y,c.z),n.push(l.normal.x,l.normal.y,l.normal.z),a=a.next}while(a!==l.edge)}this.setAttribute("position",new fe(e,3)),this.setAttribute("normal",new fe(n,3))}};function V0({add:i,mat:t,group:e,x:n,rows:[s,r],from:o}){let l=t(11844030,{roughness:.24,metalness:.5}),a=t(8685966,{roughness:.38,metalness:.45}),c=t(3882304,{roughness:.42,metalness:.35}),h=t(1776670,{roughness:.75}),u=t(10231579,{roughness:.5}),f=t(1454172,{roughness:.45}),p=t(12866586,{roughness:.5}),d=t(10121538,{roughness:.65}),y=t(7031352,{roughness:.8}),m=o,g=s,_=(w,R,U,H=0,F=[],W=.1)=>{let K=new be(w.map(ht=>new zt(...ht)));for(let[ht,gt,pt,Mt=24]of F)K.holes.push(new _n(Array.from({length:Mt},(ft,Q)=>new zt(ht+pt*Math.cos(Q/Mt*Math.PI*2),gt+pt*Math.sin(Q/Mt*Math.PI*2)))));return i(new Ue(K,{depth:Math.max(R-2*W,.02),bevelEnabled:W>0,bevelSize:W,bevelThickness:W,bevelOffset:-W,bevelSegments:2}).rotateY(Math.PI/2),U,n+H+W,g,m,e)},T=(w,R,U,H,F,W=20)=>i(new Pi(w.map(K=>new zt(...K)),W),R,n+F,g+H,m-U,e),v=(w,R,U,H,F,W,K=18)=>i(new ye(U,U,H,K).rotateZ(Math.PI/2),F,n+W+H/2,g+R,m-w,e),I=(w,R,U,H,F=.75)=>{let W=new Ln(w.map(([N,G])=>new at(n+H,g+G,m-N))),K=22,ht=14,gt=new wn(W,K,1,ht),pt=gt.attributes.position,Mt=gt.attributes.normal,ft=new at;for(let N=0;N<=K;N++){W.getPointAt(N/K,ft);let G=N/K*(R.length-1),st=Math.min(Math.floor(G),R.length-2),q=R[st]+(R[st+1]-R[st])*(G-st);for(let et=0;et<=ht;et++){let lt=N*(ht+1)+et;pt.setXYZ(lt,ft.x+Mt.getX(lt)*q*F,ft.y+Mt.getY(lt)*q,ft.z+Mt.getZ(lt)*q)}}gt.computeVertexNormals(),i(gt,U,0,0,0,e);let Q=W.getPointAt(1),Z=i(new Me(R.at(-1),14,10),U,Q.x,Q.y,Q.z,e);Z.scale.x=F},S=(w,R)=>w.map(([U,H])=>[U*Math.cos(R)-H*Math.sin(R),U*Math.sin(R)+H*Math.cos(R)]),x=w=>{let R=w*.098,U=R*.47,H=R*.4,F=[];for(let K=0;K<=26;K++){let ht=Math.PI*(.67+1.66*K/26);F.push([R*Math.cos(ht),R*Math.sin(ht)*1.05])}_(S([...F,[U,R*.1],[U*.55,-R*.28],[-U*.55,-R*.28],[-U,R*.1]],.26),.62,l);let W=-w+R*1.9;_([[-H*1.7,-R*.75],[-H*1.05,-R*1.7],[-H*.85,W+R*1.3],[-H*1.2,W+R*.55],[H*1.2,W+R*.55],[H*.85,W+R*1.3],[H*1.05,-R*1.7],[H*1.7,-R*.75]],.46,l,.08),_([[-H*.5,-R*2.2],[-H*.42,W+R*1.7],[H*.42,W+R*1.7],[H*.5,-R*2.2]],.04,a,.54,[],0),_(Array.from({length:30},(K,ht)=>[R*.84*Math.cos(ht/15*Math.PI),W+R*.84*Math.sin(ht/15*Math.PI)]),.78,l,0,[[0,W,R*.52,12]])},M=[[0,10.4],[.75,10.3],[1.2,9.7],[1.35,8.4],[1.3,6.6],[1.08,5],[1.22,3.4],[1.3,2.4],[.95,1.4],[.62,.5],[.5,0],[0,0]],j=(w,R,U,H=1)=>{T(M.map(([F,W])=>[F*H,W*H]),R,0,0,U),T([[1.33,8.7],[1.42,8.2],[1.37,6.7],[1.15,5.1],[1.1,5]].map(([F,W])=>[F*H,W*H]),h,0,0,U),T([[0,.2],[.32*H,.2],[.3*H,-w+1.6],[.12,-w],[0,-w]],l,0,0,U,12)},b=(w,R)=>{let U=[[0,-w],[0,-.9],[-.25,-.25],[-.9,0],[-w*.36,0]];I(U.map(([H,F])=>[H,F+1]),[R,R],c,R+.02,1)},P=({J:w,w:R,L:U,main:H,lean:F=0,spread:W=2.2})=>{for(let K of[-1,1])_(S([[.05,.3],[.05,w],[R*.32,w],[R*.62,w*.62],[R,w*.2],[R*1.12,-.5],[.85,-2.2],[.1,-2.3]],F).map(([ht,gt])=>[ht*K,gt]).map(ht=>K<0&&F?S([ht],2*F)[0]:ht),1,a,K>0?0:.03,[],.16),I([[K*.75,-1.6],[K*1.15,-3.2],[K*1.7,-4.8]],[.62,.5,.52],a,.55),I([[K*1.45,-4],[K*W,-7],[K*(W+.15),-U*.62],[K*(W-.35),-U]],[.72,.86,.9,.82,.74],h,.62),I([[K*(W+.12),-6.6],[K*(W+.3),-U*.62],[K*(W-.05),-U+1.2]],[.5,.72,.6],H,.72,.95);v(0,-.8,1.05,.25,a,.95),v(0,-.8,.55,.2,c,1.15)},k=w=>{_([[-1.9,2.4],[-2.3,1.4],[-2.2,-3.6],[-1.2,-4.6],[1.2,-4.6],[2.2,-3.6],[2.3,1.4],[1.9,2.4]],1.5,c,0,[],.25),_([[-1.2,1.5],[-1.2,-.3],[1.2,-.3],[1.2,1.5]],.12,a,1.45,[],0),v(-.9,-2.6,.55,.2,l,1.5),v(.9,-2.6,.55,.2,l,1.5);for(let R of[-1,1])I([[R*1.3,-4],[R*2.1,-7.4]],[.8,.75],c,.75),I([[R*1.95,-6.6],[R*2.7,-10.5],[R*2.6,-15],[R*2.2,-18.5]],[.95,1.08,1,1.05],w,.8)},O=()=>{_([[-5.4,1],[-4.2,1.2],[-2,.9],[-1.5,1.35],[1.5,1.35],[2.1,.75],[3.2,.85],[3.2,-.85],[2.1,-.75],[1.5,-1.35],[-1.5,-1.35],[-2.2,-.3],[-4,.1],[-5.6,.7]],2.2,c,0,[],.3),i(new ye(1.35,1.35,1.6,24).rotateX(Math.PI/2),a,n+1.1,g,m-3.7,e),I([[0,-1],[0,-7],[0,-15],[0,-21]],[.85,.72,.95,1.05],d,1.1,.8),I([[0,-11.5],[0,-17],[0,-23.5]],[.98,1.12,1.2],h,1.1,.82)},B=()=>{_(S([[-1,2.6],[-2.4,1.6],[-2.5,-.6],[-1.2,-2.4],[1.1,-2.6],[2.3,-1],[2.3,.3],[.9,.3],[.9,.7],[-.7,.7],[-.7,2.5]],.2),1.2,l,0,[],.16),_(S([[1,.9],[2.3,.9],[2,2.3],[1,2.4]],.2),.9,l,.12),i(new ye(.55,.55,1.1,16).rotateX(Math.PI/2),c,n+.9,g-.75,m-.95,e),_([[-1.1,-1.8],[-.85,-5],[-1.15,-18],[-.8,-19.6],[.8,-19.6],[1.15,-18],[.85,-5],[1.1,-1.8]],.75,l,.15,[[0,-18,.55]],.14),_([[-.45,-5.5],[-.6,-16],[.6,-16],[.45,-5.5]],.04,a,.9,[],0)},A=(w,R,U,H,F,W)=>Array.from({length:F*2+1},(K,ht)=>[w+(U-w)*ht/(2*F)-(ht%2?W:0),R+(H-R)*ht/(2*F)]),C=()=>{_([...A(-3.6,2,-4.4,-20,34,.32),[3.4,-20.4],[-1.6,2]],.12,a,.5,[],0),_([[-4.8,-18.6],[-1,-17.8],[3.9,-18.8],[4.4,-21],[3.6,-25.5],[3.9,-28.6],[2.6,-29.6],[.6,-28.8],[-2.6,-29.4],[-4.8,-28],[-5.2,-23]],1.7,h,0,[[-.7,-24.4,2.1]],.3),_([[-4.2,-19.4],[-1,-18.7],[3.3,-19.5],[3.6,-21],[1.8,-21.4],[-.7,-21],[-3.2,-22],[-4.4,-22.6]],.14,p,1.68,[],.05);for(let[R,U]of[[-2.7,-20.4],[2.4,-20.3]])v(R,U,.42,.15,l,1.8)},L=()=>{_([...A(-.9,1.5,-1.5,-14,24,.28),[1,-14],[-.2,1.5]],.14,a,.4,[],0),I([[0,-13.2],[.1,-17],[.5,-21],[1.2,-23.4]],[1.1,1.25,1.1,1.25],p,.9),I([[.02,-14.8],[.12,-17.5],[.4,-20.4]],[1.2,1.36,1.16],h,.95)},D=(w,R,U)=>{_([[-R,2],[-R,-w],[-.3,-w-1],[.3,-w-1],[R,-w],[R,2]],.45,U,0,[],.05);let H=g;g-=w+11.2,T(M.map(([F,W])=>[F*.92,10.4-W]),h,0,0,1.2),T([[1,.2],[1.22,1],[1.3,2.2]].map(([F,W])=>[F*.95,W]),u,0,0,1.2),g=H},E=(w,R,U)=>{T([[0,2],[R,2],[R,-2.5],[R*.72,-2.8],[R*.72,-w+R],[0,-w]],U,0,0,R,14);for(let H of[0,Math.PI]){let F=new Ln(Array.from({length:60},(W,K)=>{let ht=H+K*.55*(w/16);return new at(n+R+Math.cos(ht)*R*.72,g-2.6-(w-3)*K/59,m+Math.sin(ht)*R*.72)}));i(new wn(F,120,R*.3,6),U,0,0,0,e)}};m=o-10,g=s,i(new Ce(3.4,1,17.5),h,n+1.7,g+.4,m,e),i(new Ce(.5,4,17.5),h,n+.25,g-.6,m,e),i(new Ce(.35,1.8,17.5),f,n+3.4,g+.2,m,e);let z=m;[15,13,12,10,9,8,7].forEach((w,R)=>{m=z+7.3-R*2.43,g=s+.9,j(w,f,1.8,.84)}),g=s,m=o-25;for(let w=0;w<9;w++){let R=22-w*1.35;g=s+1.2,x(R),m-=5.9-w*.28}g=s,m-=6.5,k(f),m-=10;for(let w=0;w<8;w++)b(13.5-w*1.15,.42-w*.034),m-=3.7-w*.12;m-=3.2,E(21,.6,y),m-=3,E(18,.5,c),m-=2.7,E(15,.42,a),m-=2.4,E(12.5,.35,a),m-=2.1,E(10,.28,a),m-=5,g=s+1.5,j(12,u,1.4,.95),m-=4.4,j(10,u,1.4,.95),g=r,m=o-7,P({J:4.2,w:1.7,L:19,main:u,lean:.35,spread:2}),m-=12,k(p),m-=12,P({J:2.3,w:1.7,L:14.5,main:u}),m-=10,P({J:5,w:1,L:14,main:f,spread:1.9}),m-=15,O(),m-=12,B(),m-=10.5,L(),m-=12,C(),m-=10.5,_([[-1.4,2.4],[1.4,2.4],[1.4,-27],[-1.4,-27]],.12,a,0,[[0,-25.7,.45]],0);for(let w=0;w<28;w++)i(new Ce(.02,.07,w%5?.6:1.1),c,n+.14,r+1.6-w,m+1.35-(w%5?.3:.55),e).castShadow=!1;m-=8,D(13,1.05,c),m-=4.6,D(11.5,.8,c),m-=4.3,D(10,.55,c);let $=new Map;for(let w of[...e.children]){w.updateMatrix();let R=w.geometry.index?w.geometry.toNonIndexed():w.geometry.clone();R.clearGroups(),R.applyMatrix4(w.matrix),$.has(w.material)||$.set(w.material,[]),$.get(w.material).push(R),w.geometry.dispose(),e.remove(w)}for(let[w,R]of $)i(Hi(R),w,0,0,0,e)}function W0({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,onWall:h,paintWalls:u,materials:f,isLamp:p}=qn({root:i,mat:t,wallHeight:e,room:"kotlownia"}),d=s(13833490,{roughness:.4}),y=s(4146250,{roughness:.55}),m=s(1513498,{roughness:.6}),g=s(11843772,{roughness:.35,metalness:.4}),_=s(11569738,{roughness:.35,metalness:.4}),T=s(15657956,{roughness:.5}),v=(A,C,L,D,E=0)=>o(new Pi(A.map(z=>new zt(...z)),48),C,L,E,D),I=(A,C,L,D,E,z)=>{let $=L*.55,w=[];for(let R=0;R<=10;R++)w.push([L*Math.sin(R*Math.PI/20),D+$-$*Math.cos(R*Math.PI/20)]);for(let R=10;R>=0;R--)w.push([L*Math.sin(R*Math.PI/20),E-$+$*Math.cos(R*Math.PI/20)]);v(w,z,A,C)};u(cn.walls);{let A=h(1,ir[1]),C=e-.5;l(ir,0,C,s(cn.walls[0].color,{roughness:.95}),0,A),l(ir,C,e,s(4014924,{roughness:.9}),0,A)}{let A=h(1,ir[1]),C=ir[3]+.4,L=s(14276045,{roughness:.6});{let{x:[D,E],z:[z,$]}=cn.soot;l([D,C,E,C+.8],z,$,L,0,A),l([D+1.3,C+.8,E-1.3,C+1],z+1.3,$-1.3,s(9275778,{roughness:.8}),0,A),l([D+1.6,C+.8,E-1.6,C+1.4],z+1.6,$-1.6,L,0,A),l([E-4,C+1.4,E-2.8,C+1.8],(z+$)/2-1.5,(z+$)/2+1.5,g,0,A)}{let{x:[D,E],z:[z,$]}=cn.grille,w=17,R=($-z-5)/w;l([D,C,E,C+.3],z,$,s(3486511,{roughness:.9}),0,A);for(let U of[[D,D+2.5,z,$],[E-2.5,E,z,$],[D,E,z,z+2.5],[D,E,$-2.5,$]])l([U[0],C+.2,U[1],C+1.2],U[2],U[3],T,0,A);for(let U=0;U<w;U++)l([D+2.5,C+.3,E-2.5,C+.9],z+2.7+U*R,z+2.7+U*R+.75,T,0,A)}}{let{x:A,back:C,w:L,body:D,deep:E,doors:z,top:$,belly:w,h:R,split:U,slit:H,burner:F}=cn.boiler,W=A+L/2,K=L/2,ht=D/2,gt=(Yt,Wt)=>o(new Hh(Yt.flatMap(([Jt,it,V])=>[new at(W+Jt,V,C+it),new at(W-Jt,V,C+it)])),Wt),pt=(Yt,Wt,Jt,it,V)=>l([W-Yt,C+Wt[0],W+Yt,C+Wt[1]],Jt,it,V);for(let Yt of[-ht+6,ht-6])for(let Wt of[7,E-7]){let Jt=W+Yt,it=C+Wt;a(.7,.7,5,g,Jt,1,it),a(1.6,2.9,1.8,m,Jt,.3,it)}pt(ht-2,[2,E-2],4.8,8.8,m),pt(ht,[0,E],8.8,U,d);for(let[Yt,Wt]of[[10.5,41.5],[45.5,77]]){pt(28,[E,E+.6],Yt-.7,Wt+.7,m),gt([[27,E,Yt],[27,E,Wt],[27,z-2.4,Yt],[27,z-2.4,Wt],[24.4,z,Yt+2.6],[24.4,z,Wt-2.6]],y);let Jt=W-23.4,it=C+z,V=(Yt+Wt)/2;l([Jt-.9,it,Jt+.9,it+2.6],V+2.5,V+4.7,m),l([Jt-1.1,it+1.6,Jt+1.1,it+3.2],V-8,V+4.7,m,.7)}gt([[K,0,H],[K,$,H],[K,0,U+.1],[ht,E,U+.1],[K,$,U+6],[26.5,w,U+7]],d),pt(K-1,[.5,$-2.5],H,H+2,m),pt(K,[0,$],H+2,R-1.4,d),pt(K-.8,[.8,$-.8],R-1.4,R,y);for(let Yt of[-8,8])l([W+Yt-.7,C+32,W+Yt+.7,C+33.4],R,R+3.6,m);l([W-8.7,C+31.7,W+8.7,C+33.7],R+3,R+4.5,m,.6);{let Yt=A+L;l([Yt,C+8,Yt+.8,C+49],87,93.5,m);for(let Wt=0;Wt<5;Wt++)l([Yt+.8,C+12+Wt*7.4,Yt+1.6,C+15.5+Wt*7.4],88.8,91.6,y)}let Mt=H-U-7,ft=Yt=>C+w-(w-$)*(Yt-U-7)/Mt,Q=new ve;Q.position.set(W,124,ft(124)),Q.rotation.x=-Math.atan2(w-$,Mt),Q.userData.tap=["surface","kotlownia"],i.add(Q),o(new Ce(21,13,1.4),m,0,0,.4,Q);let Z=Xe(180,100,(Yt,Wt,Jt)=>{Yt.fillStyle="#0d1116",Yt.fillRect(0,0,Wt,Jt),Yt.fillStyle="#d8dde2",Yt.fillRect(66,34,48,20),Yt.fillStyle="#e0563a",Yt.fillRect(22,28,26,34),Yt.fillStyle="#58626d";for(let it=0;it<4;it++)Yt.fillRect(20+it*38,76,26,10)});o(new Ge(14.5,8.4),r(Z,{roughness:.25}),1.6,0,1.2,Q).castShadow=!1;let N=z+F,[G,st,q,et,lt]=[16.5,10,10,27.5,38];gt([[G,z,q],[G,z,lt-7.5],[st,z,lt],[G,N-4,q],[G-4,N,q],[G,N-4,et],[G-4,N,et],[G,N-13,lt-7.5],[st,N-13,lt]],d);let xt=new be;xt.moveTo(-6.5,0),xt.lineTo(6.5,0),xt.lineTo(6.5,8.5),xt.absarc(0,8.5,6.5,0,Math.PI),xt.lineTo(-6.5,0),o(new Ue(xt,{depth:.5,bevelEnabled:!1,curveSegments:16}),y,W,q+.8,C+N),o(new ye(2.2,2.2,.4,20).rotateX(Math.PI/2),m,W,q+9.3,C+N+.6),l([W-7.5,C+z+1,W+7.5,C+z+27],lt-.2,lt+.5,y);let mt=C+80,tt=ft(U+10);l([W-5,mt-5,W+5,mt+5],lt+.5,lt+1.4,m),a(4,4,5,m,W,lt+1.4,mt),o(new ye(4.6,4.6,.5,28).rotateX(Math.PI/2),m,W,U+12.5,ft(U+12.5));let Ht=new Ln([[W,U+13,tt-3],[W,U+12,tt+2],[W,U+7,mt-.5],[W,U-2,mt+1.5],[W,62,mt+1],[W,lt+5,mt]].map(Yt=>new at(...Yt))),Pt=new wn(Ht,170,3.3,18),Lt=Pt.attributes.position,Ft=Pt.attributes.normal;for(let Yt=0;Yt<Lt.count;Yt++){let Wt=.42*Math.sin(Math.floor(Yt/19)*1.05);Lt.setXYZ(Yt,Lt.getX(Yt)+Ft.getX(Yt)*Wt,Lt.getY(Yt)+Ft.getY(Yt)*Wt,Lt.getZ(Yt)+Ft.getZ(Yt)*Wt)}Pt.computeVertexNormals(),o(Pt,s(13086066,{roughness:.45})),c([W,cn.flue.z,C],[W,cn.flue.z,cn.flue.y-1],7.5,y),c([W-7,cn.flue.z,cn.flue.y],[cn.flue.to,cn.flue.z,cn.flue.y],7.5,y),o(new Me(7.6,20,14),y,W,cn.flue.z,cn.flue.y)}{let{y:A,copper:C,white:L,from:D,split:E,meter:z,end:$}=cn.water,w=861.5,R=s(9065776,{roughness:.4,metalness:.35}),U=s(15328467,{roughness:.5}),H=s(1920926,{roughness:.45}),F=s(12067612,{roughness:.5}),W=(ht,gt,pt,Mt,ft=C,Q=A)=>o(new ye(gt,gt,pt,6).rotateZ(Math.PI/2),Mt,ht,ft,Q),K=A-2;c([D,C,w],[D,C,A],1.9,_),o(new Me(2.3,16,12),_,D,C,A),W(D-4,2.6,4,_),c([D,C,A],[E,C,A],1.75,R),c([D+1,L,w],[D+1,L,K],1.5,g),o(new Me(1.9,16,12),g,D+1,L,K),W(D-2,2.1,3.5,g,L,K),c([D,L,K],[E+3,L,K],1.6,U),W(E+1,2.3,4,g,L,K),W(E-3,1.9,5,g,L,K),c([E-3,L,K],[E-3,L-3,K-2.5],.5,H),l([E-6,K-4,E-1.5,K-2.4],L-3.8,L-2.8,H),c([E-5,L,K],[E-9,L,K],1.3,U),c([E-9,L,K],[E-9,C,A],1.8,_);for(let[ht,gt,pt]of[[E-1,2.7,4],[E-9,2.6,5],[E-14,2.3,4],[E-19,2.8,6],[E-24.5,2.4,4]])W(ht,gt,pt,_);c([E,C,A],[$,C,A],1.6,_);{let ht=E-4.5;a(1.7,1.7,6,g,ht,C,A),a(2.4,2.4,4,g,ht,C+5,A),a(1.9,2.1,4,s(9405028),ht,C+9,A),c([ht,C+4,A],[ht+5,C+8,A-3],.7,g);let gt=new ve;gt.position.set(ht+6,C+10,A-3.6),gt.rotation.x=.25,gt.userData.tap=["surface","kotlownia"],i.add(gt),o(new ye(3.3,3.3,2.2,28).rotateX(Math.PI/2),m,0,0,0,gt);let pt=Xe(128,128,(Mt,ft)=>{Mt.fillStyle="#f4f2ec",Mt.fillRect(0,0,ft,ft),Mt.strokeStyle="#222",Mt.lineWidth=3;for(let Q=0;Q<=10;Q++){let Z=Math.PI*(.75+.15*Q),N=Math.cos(Z),G=Math.sin(Z);Mt.beginPath(),Mt.moveTo(64+N*42,64+G*42),Mt.lineTo(64+N*54,64+G*54),Mt.stroke()}Mt.strokeStyle="#c3281f",Mt.lineWidth=5,Mt.beginPath(),Mt.moveTo(64,64),Mt.lineTo(38,40),Mt.stroke()});o(new Ri(2.9,28).rotateY(Math.PI),r(pt,{roughness:.4}),0,0,-1.15,gt).castShadow=!1}{let ht=z+13;W(ht,2.7,6,_),a(.8,.8,3,_,ht,C+2,A),l([ht-9,A-1,ht+1,A+1],C+4.4,C+5.2,F,.35)}for(let ht of[z-9.5,z+7.5])l([ht-.3,A-2.6,ht+.3,w],C-2.6,C+2.6,H),W(ht+1.8,2.5,2.6,_);l([z-9.8,w-.5,z+7.8,w],C-2.6,C+2.6,H),a(3.6,3.2,6,_,z-1,C-3,A),a(4.1,4.1,2.2,H,z-1,C+3,A),a(3.9,3.9,1.4,m,z-1,C+5.2,A),o(new ye(3.9,3.9,.7,28),m,z-1,C+6.9,A),l([z-3.2,A-1,z+1.2,A+1],C+7.2,C+7.35,T),W($+7,2.6,5,_),o(new Me(2,16,12),_,$,C,A),c([$,C,A],[$,.3,A],1.6,U),W($+3,2.2,3,_)}{let{x:A,y:C,r:L,h:D}=cn.tank,E=s(7172470,{roughness:.6}),z=s(11118238,{roughness:.6});a(L-2,L-2,4,m,A,.3,C),o(new ye(L,L,D-9,64),E,A,2+(D-9)/2,C),v([[L+.6,D-8],[L+.6,D-2.5],[L-.5,D-.6],[L-3,D],[0,D]],z,A,C),v([[L-.5,D-8],[L+.6,D-8]],z,A,C)}{let{x:A,y:C,r:L,z:[D,E]}=cn.blue,z=s(2058917,{roughness:.3}),$=h(0,361.5);I(A,C,L,D,E,z),a(L+.25,L+.25,1.4,g,A,(D+E)/2-.7,C),a(1.6,2,2.4,m,A,E,C),l([361.9,C-3,A-L+.6,C+3],(D+E)/2-4,(D+E)/2+4,m,0,$),a(1.3,1.3,D-118,_,A,118,C),a(2.2,2.2,4,_,A,D-13,C),l([A+2,C-.8,A+7,C+.8],D-12,D-10.6,s(12067612)),a(1,1,118,g,A,.3,C)}{let{x:A,y:C,r:L,h:D}=cn.grey,E=s(12895944,{roughness:.35});for(let z=0;z<3;z++){let $=z*2.094+.5;l([A+Math.cos($)*(L-4)-1.2,C+Math.sin($)*(L-4)-1.2,A+Math.cos($)*(L-4)+1.2,C+Math.sin($)*(L-4)+1.2],.3,14,E)}I(A,C,L,5,D,E),a(L+.3,L+.3,1.2,E,A,5+(D-5)*.5,C),a(1.4,1.4,6,_,A,D-.5,C)}let S=[],x=s(2303015,{roughness:.65});{let{x:[A,C],y:L,h:D}=cn.racks,E=$=>($.userData.stands=0,$),z=r(Xe(512,256,($,w,R)=>{$.fillStyle="#26272a",$.fillRect(0,0,w,R),$.strokeStyle="#131416",$.lineWidth=5;let U=44,H=U*Math.sqrt(3);for(let F=-1;F<9;F++)for(let W=-1;W<5;W++){$.beginPath();for(let K=0;K<=6;K++)$.lineTo(F*U*1.5+U*Math.cos(K*Math.PI/3),(W+(F&1)/2)*H+U*Math.sin(K*Math.PI/3));$.stroke()}}),{roughness:.65});for(let[$,w]of L){for(let R of[A+3.2,C-3.2])for(let U of[$+3.4,w-3.4])E(a(2.5,2.5,D-3,x,R,2,U)),E(a(2.4,3.2,4.5,x,R,.3,U));for(let R of[10,50,90,D]){E(l([A,$+.3,C,w-.3],R-4.5,R,x,.8));let U=E(o(new Ge(w-$-2,C-A-2).rotateX(-Math.PI/2).rotateY(Math.PI/2),z,(A+C)/2,R+.1,($+w)/2));U.castShadow=!1,S.push([A,$,C,w,R])}}}{let A=h(0,361.5),C=s(1842464,{roughness:.5}),L=s(987154,{roughness:.5});for(let[D,E,z]of cn.strips){let $=E;for(let w of z){l([361.9,$-w+.2,363,$-.2],D-1.3,D+1.3,L,0,A),l([363,$-w+2.6,363.7,$-2.6],D-1.05,D+1.05,C,0,A);for(let R of[$-1.5,$-w+1.5])o(new ye(.45,.45,.3,12).rotateZ(Math.PI/2),g,363.1,D,R,A);$-=w}}}V0({add:o,mat:s,group:h(0,361.5),x:363.75,rows:cn.strips.map(A=>A[0]),from:cn.strips[0][1]});{let{x:[A,C],y:[[L,D],[E,z]]}=cn.racks,$=q=>(q.userData.stands=0,q),w=(q,et,lt,xt,mt=0)=>$(l(q,et,lt,xt,mt)),R=C-1.5,U=s(8886330,{roughness:.55}),H=s(14674158,{roughness:.25,transparent:!0,opacity:.42}),F=s(2044755,{roughness:.5}),W=s(1918006,{roughness:.55}),K=s(3422011,{roughness:.6}),ht=s(9211795,{roughness:.35,metalness:.4}),gt=s(9053216,{roughness:.5}),pt=s(9278619,{roughness:.6}),Mt=s(12687976,{roughness:.9}),ft=(q,et,lt,xt,mt,tt,Ht=24)=>{let Pt=R-Ht,Lt=(q+et)/2,Ft=lt+xt*.66,Yt=R-Ht/2;w([Pt,q,R,et],lt+.2,Ft,mt,1.2),w([Pt-.4,q-.4,R+.4,et+.4],Ft,lt+xt,tt,1.4);for(let Wt of[Lt-(et-q)*.28,Lt+(et-q)*.28])w([R,Wt-2,R+1,Wt+2],Ft-3.4,Ft+2.6,ht,.4);for(let Wt of[Lt-7,Lt+7])w([Yt-1,Wt-1,Yt+1,Wt+1],lt+xt-.3,lt+xt+3,mt);w([Yt-1.3,Lt-8,Yt+1.3,Lt+8],lt+xt+2.4,lt+xt+4.4,mt,.9)},Q=(q,et,lt,xt,mt)=>{w([A+2.5,q,R-1,et],lt+.2,lt+xt,mt,1.1),w([A+2.3,q-.1,R-.9,et+.1],lt+xt/2-.3,lt+xt/2+.3,m);let tt=(q+et)/2;w([R-1.2,tt-6,R+.8,tt+6],lt+xt/2-1.2,lt+xt/2+1.2,m,.6);for(let Ht of[q+5,et-5])w([R-1.2,Ht-1.6,R-.4,Ht+1.6],lt+xt/2-2,lt+xt/2+2,pt)},Z=(q,et,lt,xt)=>{w([A+3,q+.6,R-.8,et-.6],lt+.2,lt+xt-2,U,1.2),w([A+2.4,q,R,et],lt+xt-2.4,lt+xt,U,.8),w([R-.9,(q+et)/2-5,R-.4,(q+et)/2+5],lt+xt*.45,lt+xt*.45+5,T)},N=(q,et,lt,xt,mt)=>{w([A+4,q+1.6,R-2.2,et-1.6],lt+.8,lt+xt*.6,mt),w([A+3,q+.6,R-1,et-.6],lt+.2,lt+xt-1.8,H,1),w([A+2.4,q,R-.4,et],lt+xt-1.8,lt+xt,F,.8)},G=(q,et,lt,xt,mt,tt)=>{w([A+6,q,R-2,et],lt+.2,lt+tt,m,.5);let Ht=(et-q-1.2)/xt,Pt=(tt-1.4)/mt,Lt=[pt,ht,K,Mt,pt,ht];for(let Ft=0;Ft<xt;Ft++)for(let Yt=0;Yt<mt;Yt++){let Wt=q+.6+Ft*Ht,Jt=lt+.8+Yt*Pt;w([R-2.6,Wt+.6,R-1.9,Wt+Ht-.6],Jt+.6,Jt+Pt*.55,Lt[(Ft*2+Yt)%6]),w([R-2,Wt+.3,R-1.2,Wt+Ht-.3],Jt+.3,Jt+Pt-.3,H),w([R-1.2,Wt+Ht/2-1.2,R-.5,Wt+Ht/2+1.2],Jt+Pt*.62,Jt+Pt*.62+.8,T)}},st=(q,et,lt,xt,mt,tt,Ht)=>{$(a(xt,xt,mt,tt,q,lt+.2,et)),$(a(xt*.92,xt,1.2,Ht,q,lt+mt,et))};ft(E+6,z-6,130,21,K,m),G(L+5,D-5,130,5,3,17),Z(E+4,E+29,90,22),Z(E+31,E+56,90,22),N(L+4,L+29,90,23,Mt),N(L+31,L+56,90,23,pt),Q(E+8,z-8,50,11,W),Q(E+8,z-8,61.2,11,K);for(let q=0;q<5;q++)st(R-6,L+7+q*7.6,50,3.1,17,[pt,K,gt,K,pt][q],q%2?gt:m);w([R-20,D-17,R-1,D-4],50.2,72,Mt,.4),ft(E+5,z-5,10,25,m,gt,26);for(let q=0;q<3;q++)st(R-9,L+12+q*18,10,7.6,17,T,pt)}{let{x:[A,C],z:[L,D]}=cn.fuses,E=h(1,862);l([A,860.8,C,861.6],L,D,T,0,E),l([A+2,860.6,C-2,861],L+2,D-2,s(9275778,{roughness:.8}),0,E),l([A+2.3,860,C-2.3,861],L+2.3,D-2.3,T,0,E),l([C-5,859.7,C-3.6,860.1],(L+D)/2-2.2,(L+D)/2+2.2,s(13618114,{roughness:.5}),0,E)}{let{rect:[A,C,L,D],z:E,colors:z}=cn.bins,$=z.length,w=(D-C)/$;for(let R of[A,L]){c([R,E,C],[R,E,D],1.1,g);for(let U of[C,D])c([R,E,U],[R===A?A-1:L,.6,U],1.1,g)}for(let R of[C,D])c([A,E,R],[L,E,R],1.1,g);z.forEach((R,U)=>{let H=C+U*w+1,F=H+w-2,W=s(R,{roughness:.35}),K=s(new oe(R).lerp(new oe(15263968),U===2?.55:.25).getHex(),{roughness:.3,transparent:!0,opacity:.78,side:Ee});l([A+1,H,L-1,F],E-1.2,E+1.6,m,.8);let ht=new ye(1,.86,E-5,40,12),gt=ht.attributes.position;for(let pt=0;pt<gt.count;pt++){let Mt=Math.atan2(gt.getZ(pt),gt.getX(pt)),ft=Math.hypot(gt.getX(pt),gt.getZ(pt)),Q=G=>Math.sign(G)*Math.abs(G)**.55,Z=.5-gt.getY(pt)/(E-5),N=1+.035*Z*Math.sin(Mt*9+U)+.02*Z*Math.sin(Mt*17);gt.setX(pt,Q(Math.cos(Mt))*ft*N*(L-A-6)/2),gt.setZ(pt,Q(Math.sin(Mt))*ft*N*(F-H-3)/2)}ht.computeVertexNormals(),o(ht,K,(A+L)/2,1.5+(E-5)/2,(H+F)/2),l([A-1.5,H+.5,L-1.5,F-.5],E+1.6,E+5.4,W,1.8);for(let pt=0;pt<3;pt++)l([A+5,H+7+pt*5.5,L-8,H+8+pt*5.5],E+5.2,E+5.7,W,.2)})}let{x:M,y:j,rim:b,power:P}=cn.lamp,k=Do(i,[M,j,b+6],S);for(let A of[...f(),n])k.patch(A);let O=new ce({color:15789542,roughness:.4,emissive:0,side:Ee});return p(v([[13.2,0],[12.9,5],[11.8,11],[9.8,17],[7,22],[4.2,25.5],[2,27],[1.2,33]],O,M,j,b),a(6.6,.9,9,T,M,e-9.2,j),a(.4,.4,e-9-b-32,T,M,b+32,j)),{setCeiling(A,C,L=1){k.set(A,C,P*(.3+.7*L)),O.emissive.setRGB(...C.map(D=>D/255),pe),O.emissiveIntensity=A?.95:0}}}function X0(i,t,e){let n=t.length,s={uSoftInv:{value:new Be},uSoftOn:{value:!1},uSoftAt:{value:t.map(({at:[r,o,l],reach:a})=>new Ke(r,l,o,a))},uSoftColor:{value:t.map(()=>new at)}};return{patch(r){let o=r.onBeforeCompile,l=r.customProgramCacheKey();r.onBeforeCompile=(a,c)=>{o.call(r,a,c),i.updateWorldMatrix(!0,!1),s.uSoftInv.value.copy(i.matrixWorld).invert(),Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
            }`)},r.customProgramCacheKey=()=>l+"|soft"+n,r.needsUpdate=!0},set(r,o){o.forEach((l,a)=>s.uSoftColor.value[r+a].set(...l)),s.uSoftOn.value=s.uSoftColor.value.some(l=>l.lengthSq()>0)}}}var ub=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);function Vf(i,t,e,n,s){return Array.from({length:t},(r,o)=>{let l=e+(n-e)*(o+.5)/t,a=[0,0,0];for(let h=0;h<i.length;h++){let u=Math.exp(-((((h+.5)/i.length-l)/s)**2));for(let f=0;f<3;f++)a[f]+=u*ub(i[h][f])}let c=1/(s*Math.sqrt(Math.PI)*i.length);return a.map(h=>Math.min(1,h*c))})}var Gf=48;function Gh(i,t,{from:e=0,to:n=1,spread:s=.09,tint:r=16777215,strength:o=1}){let l=new ui(new Uint8Array(Gf*4),1,Gf),a=64,c=new Uint8Array(a*4);for(let f=0;f<a;f++)c.fill(255*Math.min(1,t((f+.5)/a)),f*4,f*4+4);let h=new ui(c,a,1);for(let f of[l,h])f.magFilter=f.minFilter=Sn,f.needsUpdate=!0;let u=new We(i,new an({map:l,alphaMap:h,transparent:!0,blending:us,depthWrite:!1,toneMapped:!1,side:Ee,color:new oe(r).multiplyScalar(o)}));return u.visible=!1,u.raycast=()=>{},{mesh:u,show(f){u.visible=!!f,f&&(Vf(f,Gf,e,n,s).forEach((p,d)=>l.image.data.set([...p.map(y=>y*255),255],d*4)),l.needsUpdate=!0)}}}var fb=[[/netflix/i,"NETFLIX",["#4a0508","#070303"],"#e50914"],[/prime ?video|amazonvideo|avod/i,"prime video",["#1a98ff","#04244a"],"#ffffff"],[/spotify/i,"Spotify",["#1ed760","#06270f"],"#ffffff"],[/youtube/i,"YouTube",["#ff2a2a","#3a0505"],"#ffffff"],[/disney/i,"Disney+",["#0f58c8","#050c2e"],"#ffffff"],[/hbo|wbd|\bmax\b/i,"HBO Max",["#5a2be0","#0b0620"],"#ffffff"],[/skyshowtime/i,"SkyShowtime",["#7a2fd0","#12062a"],"#ffffff"],[/canal/i,"CANAL+",["#3a3a3e","#060607"],"#ffffff"],[/redlabs|tvn|^player$/i,"Player",["#ff7a1a","#3a1002"],"#ffffff"],[/polsat/i,"Polsat Box Go",["#ffb020","#5a1c00"],"#ffffff"],[/tvp/i,"TVP VOD",["#d3203a","#2a0610"],"#ffffff"],[/apple/i,"Apple TV+",["#4b4b52","#0a0a0c"],"#ffffff"],[/playtv|^tv$|watch tv/i,"TV",["#2f8fd8","#0a2f1c"],"#ffffff"],[/hdmi/i,"",["#3c4c66","#0c1018"],"#ffffff"]];function db(i){let t=String(i||"").trim(),[,e,n,s]=fb.find(([r])=>r.test(t))??[0,"",["#3b5f8a","#0c1424"],"#ffffff"];return{text:e||t.slice(0,18)||"TV",colors:n,ink:s}}function q0(i){if(!i||["off","standby","unavailable","unknown"].includes(i.state))return null;let t=i.attributes||{};return t.app_name||t.source||t.app_id||"TV"}function Y0(i){let{text:t,colors:e,ink:n}=db(i),s=document.createElement("canvas");s.width=768,s.height=432;let r=s.getContext("2d"),o=r.createLinearGradient(0,0,500,432);o.addColorStop(0,e[0]),o.addColorStop(1,e[1]),r.fillStyle=o,r.fillRect(0,0,768,432);let l=r.createRadialGradient(170,40,0,170,40,460);l.addColorStop(0,"rgba(255,255,255,.22)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,768,432);let a=150;do r.font=`800 ${a-=6}px system-ui, sans-serif`;while(r.measureText(t).width>620);return r.fillStyle=n,r.textAlign="center",r.textBaseline="middle",r.fillText(t,384,216),s}function $0(i,t,e,[n,s]){let r=t.length,o=c=>Number(c).toFixed(2),l={uDownInv:{value:new Be},uDownOn:{value:!1},uDownAt:{value:t.map(({at:[c,h,u]})=>new at(c,u,h))},uDownCone:{value:t.map(({inner:c,outer:h})=>new zt(h,c))},uDownColor:{value:t.map(()=>new at)}},a=e.map(c=>`k *= downGap(vDownP, uDownAt[i], vec4(${c.slice(0,4).map(o)}), ${o(c[4])});`).join(`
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
            }`)},c.customProgramCacheKey=()=>u+"|down"+r,c.needsUpdate=!0},set(c,h,u,f){let p=new oe().setRGB(...u.map(d=>d/255),pe).multiplyScalar(f);for(let d=c;d<c+h;d++)l.uDownColor.value[d].set(p.r,p.g,p.b);l.uDownOn.value=l.uDownColor.value.some(d=>d.lengthSq()>0)}}}function pb(i,t=4,e=48){let n=[],s=[],r=([l,a,c,h])=>{for(let u=0;u<e;u++){let f=u/e*2*Math.PI,p=Math.cos(f),d=Math.sin(f),y=m=>Math.sign(m)*Math.abs(m)**(2/t);n.push(y(p)*a,l,(c+h)/2+y(d)*(h-c)/2)}};i.forEach(r);for(let l=0;l<i.length-1;l++)for(let a=0;a<e;a++){let c=l*e+a,h=l*e+(a+1)%e;s.push(c,c+e,h,h,c+e,h+e)}for(let[l,a]of[[i[0],!1],[i.at(-1),!0]]){let c=n.length/3;r(l);for(let h=1;h<e-1;h++)s.push(c,...a?[c+h+1,c+h]:[c+h,c+h+1])}let o=new ke;return o.setAttribute("position",new fe(n,3)),o.setAttribute("uv",new fe(new Float32Array(n.length/3*2),2)),o.setIndex(s),o.computeVertexNormals(),o}var Wf=(i,t,e,n=i/2)=>{let s=new be,r=i/2-n,o=t/2-n;return[[r,o],[-r,o],[-r,-o],[r,-o]].forEach(([l,a],c)=>s.absarc(l,a,n,c*Math.PI/2,(c+1)*Math.PI/2)),new Ue(s,{depth:e,bevelThickness:.3,bevelSize:.3,bevelSegments:2,curveSegments:12})};function Z0({kit:i,room:t,top:e,tops:n,low:s,clear:r}){let{mat:o,add:l,box:a,cyl:c,rod:h}=i,u=({x:_,y:T,turn:v})=>{let I=(x=new ve)=>({g:x,b:(M,j,b,P,k=0)=>s(a(M,j,b,P,k,x)),c:(M,j,b,P,k,O,B)=>s(c(M,j,b,P,k,O,B,x)),r:(M,j,b,P)=>s(h(M,j,b,P,x)),a:(M,j,b=0,P=0,k=0)=>s(l(M,j,b,P,k,x)),l:(M,j,b)=>s(l(pb(M,b),j,0,0,0,x)),face:(M,j,b,P)=>{let k=I();return k.g.position.set(M,j,b),k.g.rotation.x=-P,x.add(k.g),k}}),S=I();return S.g.position.set(_,e,T),S.g.rotation.y=v*Math.PI/180,t.add(S.g),S},f=o(1513242,{roughness:.4}),p=o(1052690,{roughness:.16}),d=o(658189,{roughness:.08}),y=o(12172480,{roughness:.25,metalness:.45}),m=o(13948634,{roughness:.18,metalness:.5}),g=o(15526367,{roughness:.35});{let _=u(n.airfryer),T=o(4144450,{roughness:.5}),v=o(12162668,{roughness:.28,metalness:.35}),I=(S,x,M)=>[S,x,-3-M,-3+M];_.l([I(.3,20.4,13.8),I(1.2,21.4,14.8),I(3,21.8,15.4)],f,5),_.l([I(3,21.8,15.4),I(17,22.1,15.7)],T,5),_.l([I(17,22.2,15.8),I(18.4,22.2,15.8)],p,5),_.l([I(18.4,22.1,15.7),I(26.4,21.1,14.7),I(28.2,20.5,14.1),I(29,19.4,13)],T,5),_.l([I(29,19.5,13.1),I(30.8,19.5,13.1),I(31.4,18.9,12.5)],d,5),_.b([-.12,12,.12,12.75],3,17,f);for(let S of[-10.6,10.6])_.a(new ye(2.1,2.5,4.6,20).rotateX(Math.PI/2),f,S,14.2,14.6),_.a(Wf(4.4,13.6,1.1),v,S,9.6,16.8)}{let _=u(n.coffee),T=-2.6;_.b([-11.8,-21.4,11.8,5],.4,34,p,1.2),_.b([-11.8,3,11.8,14.6],18.6,34,p,1.4),_.b([-11.8,4,-10.4,13],4,19.5,p,.4),_.b([10.4,4,11.8,13],4,19.5,p,.4),_.b([-11.8,4,11.8,21.4],.4,4.6,f,1),_.b([-10.2,6,10.2,20],4.6,4.9,y);for(let v=-9;v<=9;v+=1.5)_.b([v-.35,6.4,v+.35,19.6],4.9,5.05,f);_.a(Wf(9.4,15.4,.3,2),m,T,25.8,14.4),_.a(Wf(8.2,14.2,.4,1.5),d,T,25.8,14.6),_.b([T-3.2,15,T+3.2,15.4],27.4,31.6,o(5333098,{roughness:.25}),.1);for(let v of[-2,2])for(let I=0;I<4;I++)_.b([T+v-.8,15,T+v+.8,15.42],20.6+I*1.8,21.2+I*1.8,m);_.b([T-3,9.6,T+3,14],15.4,19,p,.8);for(let v of[-1.3,1.3])_.c(.55,.55,2.4,m,T+v,13.4,12.4);_.b([-10,-5,10,12.4],34,34.3,f,.1);for(let v=-4;v<=11.6;v+=1.7)_.b([-9.4,v-.3,9.4,v+.3],34.3,34.7,y,.1);_.b([-10,-20,10,-6.4],34,34.8,f,.35),_.b([-3,-8.6,3,-7.4],34.8,35.3,p,.2)}{let _=u(n.thermomix),T=o(16053490,{roughness:.16}),v=1.5;_.l([[.4,11,-11.5,12],[1.2,13.4,-14,14.8],[3,15,-15.6,16],[6,16,-16.2,15.6],[10,16.3,-16.3,13.8],[14,16.1,-16.3,11.2],[19,15.3,-16.1,7.6],[24,14,-15.6,4.2],[28,12.6,-14.7,1.8],[30.4,11.4,-13.6,.4],[31.4,10,-12.4,-.8]],T,3),_.l([[12,6.2,v-6.2,v+6.2],[30.2,9.9,v-9.9,v+9.9],[30.8,10.2,v-10.2,v+10.2]],y,2),_.l([[30.6,10.5,v-10.5,v+10.5],[31.8,10.5,v-10.5,v+10.5],[32.8,8.6,v-8.6,v+8.6],[33,4.4,v-4.4,v+4.4]],f,2),_.c(3.5,3.8,1.8,o(14672612,{roughness:.2}),0,32.8,v),_.c(2.6,2.6,.1,y,0,34.6,v),_.l([[14.5,1.5,v+6,v+8.4],[20,1.9,v+7,v+10.4],[27,2.4,v+8.4,v+12.4],[31,2.7,v+8.6,v+13],[32,2.2,v+8.6,v+12.4]],f,3);for(let x of[-11.4,11.4])_.r([x,31,-4],[x,31,5.5],1.35,f),_.a(new Me(1.35,14,10),f,x,31,5.5);let I=_.face(-1.6,7.6,14.9,.52);I.b([-8.4,-1.4,8.4,.7],-5.3,5.3,T,.6),I.b([-7.2,.2,7.2,.9],-4.4,4.4,d,.15);let S=_.face(10.2,7.8,13.6,.52);S.a(new ye(2.3,2.5,3.2,28).rotateX(Math.PI/2),m),S.a(new ye(1.9,1.9,.3,28).rotateX(Math.PI/2),T,0,0,1.7)}{let _=u(n.soda);_.b([-6.5,-10,6.5,0],.4,42,p,2.4),_.b([-6.5,-8,6.5,9],29,43,p,2.6),_.b([-6.5,-8,6.5,9],.4,2.4,p,.8),_.c(3.8,4.2,20,r,0,2.6,3.4),_.c(1.6,3.8,5.5,r,0,22.6,3.4)}{let _=u(n.kettle);_.c(8,8.3,2.6,g,0,.2,0),_.l([[3,7.9,-7.9,7.9],[12,7.4,-7.4,7.4],[21,6.7,-6.7,6.7],[22.4,6.2,-6.2,6.2],[23,5,-5,5]],g,2),_.c(4.6,5,.5,o(14276299,{roughness:.4}),0,22.9,0),_.b([-8.2,-1.8,-5,1.8],19.6,22,g,.8),_.a(new wn(new Ln([[5.6,21],[9.4,21.4],[11.8,19.4],[12.2,12],[11.6,6.6],[9.6,5],[6.8,5.4]].map(([T,v])=>new at(T,v,0))),32,1.15,10),g),_.b([-2.1,6,2.1,7.5],15.6,18.4,new an({color:4156415,toneMapped:!1}));for(let T of[-1.2,1.2])for(let v of[11.6,13.6])_.b([T-.6,6.4,T+.6,7.8],v,v+.6,y);_.b([-.8,7,.8,9.2],.9,2.2,f,.3)}}var j0=["kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"];function K0({root:i,kit:t,season:e,wallHeight:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,paintWalls:h}=t,u=19,f=()=>(u=u*16807%2147483647)/2147483647,p=(X,J,dt=i)=>{let ut=new ve;return ut.userData.tap=[X,J],dt.add(ut),ut},d=p("surface","kuchnia"),y=X=>(X.userData.stands=-1,X),m=t.track(new ce({color:15855854,roughness:.1})),g=t.track(new ce({color:723725,roughness:.08})),_=s(11118500,{roughness:.8}),T=s(15658475,{roughness:.3}),v=s(1315862,{roughness:.95}),I=s(1513242,{roughness:.4}),S=s(12172480,{roughness:.25,metalness:.45}),x=s(2500651,{roughness:.6}),M=s(3816255,{roughness:.45}),j=s(12618316,{roughness:.6});h(ln.walls);let b=220,P=64,k=Xe(1024,300,(X,J,dt)=>{X.fillStyle="#c99a62",X.fillRect(0,0,J,dt);for(let ct=0;ct<420;ct++)X.fillStyle=`rgba(${["150,100,52","226,184,126","178,126,70"][ct%3]},${.08+f()*.16})`,X.fillRect(f()*J-100,f()*dt,120+f()*420,1+f()*3);let ut=(ct,_t,vt,It,rt)=>{X.strokeStyle=`rgba(74,44,20,${rt})`,X.lineWidth=It,X.beginPath(),X.moveTo(ct,_t),X.bezierCurveTo(ct+vt*.3,_t+f()*8-4,ct+vt*.6,_t+f()*8-4,ct+vt,_t+f()*6-3),X.stroke()};for(let ct=0;ct<46;ct++)ut(f()*J,f()*dt,40+f()*160,.8+f()*1.6,.22+f()*.4);for(let ct=0;ct<7;ct++){let _t=f()*J,vt=20+f()*(dt-40);X.fillStyle="rgba(88,54,26,.55)",X.beginPath(),X.ellipse(_t,vt,7,4,0,0,7),X.fill();for(let It of[-7,7])ut(_t-40,vt+It,80,1,.3)}});k.wrapS=k.wrapT=Rn;let O=r(k,{roughness:.45}),B=(X,J,dt=d)=>{let{position:ut,normal:ct,uv:_t}=X.attributes;for(let vt=0;vt<ut.count;vt++){let It=[ut.getX(vt),ut.getZ(vt)],rt=Math.abs(J?ct.getZ(vt):ct.getX(vt))>.7;_t.setXY(vt,(rt?ut.getY(vt):It[J])/b,(Math.abs(ct.getY(vt))>.7||rt?It[1-J]:ut.getY(vt))/P)}return o(X,O,0,0,0,dt)},A=([X,J,dt,ut],ct,_t)=>new Ce(dt-X,_t-ct,ut-J).translate((X+dt)/2,(ct+_t)/2,(J+ut)/2),[C,,L,D]=ln.room,{depth:E,top:z,thick:$,plinth:w,upper:R}=ln,U=z-$,H={e:(X,J,dt,ut)=>[L-ut,X,L-dt,J],w:(X,J,dt,ut)=>[C+dt,X,C+ut,J],s:(X,J,dt,ut)=>[X,D-ut,J,D-dt]},F=(X,J,dt,ut,ct,_t,vt=m)=>l(H[X](J+.2,dt-.2,_t-1.9,_t),ut,ct,vt,.3,d),W=(X,J,dt,ut,ct)=>ct.slice(1).forEach((_t,vt)=>y(F(X,J,dt,ct[vt]+.2,_t-(vt<ct.length-2?1.8:.4),ut))),K=(X,J,dt,ut=U)=>{y(l(H[X](J,dt,.5,E-2),w,ut,_,0,d)),y(B(A(H[X](J,dt,.5,E-6),.4,w),X==="s"?0:1))},ht=ln.east,gt=ln.west,pt=ln.south,Mt=D-E;K("s",C+E-2,L-E+2),K("e",ht.tower[1],D-.5),K("w",gt.end,gt.bowl[1]-2),K("w",gt.bowl[1]-2,gt.bowl[3]+2,76),K("w",gt.bowl[3]+2,D-.5),y(l(H.w(gt.bowl[1]-2,gt.bowl[3]+2,.5,3),76,U,_,0,d)),y(l(H.w(gt.bowl[1]-2,gt.bowl[3]+2,E-6,E-2),76,U,_,0,d));let ft=[w+.3,U-2];{let X=L-E-pt.filler;for(let J of pt.doors)y(F("s",X-J,X,...ft,E)),X-=J;for(let[J,dt]of[[L-E-pt.filler,L-E],[C+E,X]])y(F("s",J,dt,...ft,E-.6))}for(let X of["e","w"])y(F(X,Mt-5,Mt,...ft,E-.6));y(F("e",ht.tower[1],ht.hob[0],...ft,E)),W("e",...ht.hob,E,[w,...ln.drawers,U]),y(F("w",gt.split,Mt-5,...ft,E)),W("w",gt.end,gt.split,E,[w,...ln.drawers,U]),y(l(H.w(gt.end-1.8,gt.end,.5,E),.4,U,T,.2,d));let Q=Kn.find(X=>X.id==="kuchnia"),Z=E+2,N=gt.bowl,G=(X,J)=>{let dt=ct=>ct.map(_t=>new zt(..._t)),ut=new be(dt(X));return J&&ut.holes.push(new _n(dt(J))),new Ue(ut,{depth:$,bevelEnabled:!1}).rotateX(Math.PI/2).translate(0,z,0)},st=([X,J,dt,ut])=>[[X,J],[dt,J],[dt,ut],[X,ut]],q=D-.5;y(B(G(st([C+.5,gt.end-1.8,C+Z,q]),st([N[0]-.4,N[1]-.4,N[2]+.4,N[3]+.4])),1)),y(B(G(st([L-Z,ht.tower[1],L-.5,q])),1)),y(B(G(st([C+Z+.1,D-Z,L-Z-.1,q])),0)),B(G(st([Q.rect[0]+.2,q,Q.rect[2]-.2,Q.rect[3]-Q.depth-3.6])),0),B(A(H.e(ht.tower[1],q,.5,1.6),z,R.z0),1),B(A(H.w(gt.end,q,.5,1.6),z,R.z0),1);for(let[X,J]of[[C+1.6,Q.rect[0]],[Q.rect[2],L-1.6]])B(A(H.s(X,J,.5,1.6),z,R.z0),0);for(let[X,J]of[["e",ht.uppers],["w",gt.uppers]]){let dt=R.mid;l(H[X](J[0],J.at(-1),.5,R.depth-2),R.z0,R.z1,T,0,d),J.slice(1).forEach((ut,ct)=>{F(X,J[ct],ut,R.z0+.1,dt-1.8,R.depth),F(X,J[ct],ut,dt+.2,R.z1,R.depth)})}{let[X,J]=ht.tower,dt=ln.towerH,ut=(At,Zt,Qt,kt=E)=>F("e",X,J,At,Zt,kt,Qt),ct=L-E;l(H.e(X,J,.5,E-2),w,dt,T,0,d),B(A(H.e(X,J,.5,E-6),.4,w),1),ut(w+.2,36.4,m),ut(38.3,65.4,m),ut(65.4,68.2,T,E-1.5);let _t=[68.7,128.2],vt=[129.7,169];ut(..._t,g,E+.4),ut(...vt,g,E+.4),ut(171.9,dt,m);let It=new an({color:16722464,toneMapped:!1}),rt=ct-.55,bt=(At,Zt,Qt,kt,ee,ne=.2)=>{let Et=l([rt-ne,At,rt+.2,Zt],Qt,kt,ee,0,d);return Et.castShadow=!1,Et},Dt=s(2500394,{roughness:.15}),Gt=s(3947841,{roughness:.4});bt(X+9,J-9,78.5,110.5,Dt),bt(X,J,116.7,117.2,Gt),bt(X+26,X+34,121.5,123.5,It,.25),l([ct-5,X+5,ct-3.4,J-5],113,114.5,I,.5,d);for(let At of[X+7,J-7])l([ct-3.6,At-1,ct,At+1],113.2,114.3,I,0,d);bt(X+11,J-23,139.5,154.5,Dt),bt(J-14.2,J-13.8,vt[0]+.5,vt[1]-.5,Gt),bt(J-10,J-4.5,160.5,162.7,It,.25);for(let At=0;At<6;At++)bt(J-8.5,J-6,140.5+At*2.8,140.9+At*2.8,Gt)}let et=new ce({color:9407108,transparent:!0,opacity:.22,roughness:.05,depthWrite:!1}),lt=new ce({color:14674154,transparent:!0,opacity:.38,roughness:.05,depthWrite:!1});{let[X,J,dt,ut]=ln.display.rect,ct=ln.display.h,_t=[92,130];for(let rt of[[X,J+2,X+1.8,ut],[dt-1.8,J+2,dt,ut]])l(rt,w,ct,T,0,d);l([X+1.8,ut-1.5,dt-1.8,ut],w,ct,j,0,d),l([X,J+2,dt,ut],ct-1.8,ct,T,0,d),B(A([X+1,J+6,dt,ut],.4,w),0);for(let rt of[w,48,_t[0]-1.8,110,_t[1],160,190])B(A([X+1.8,J+2.4,dt-1.8,ut-1.5],rt,rt+1.8),0);B(A([(X+dt)/2-.9,J+2.4,(X+dt)/2+.9,ut-1.5],_t[0],_t[1]),0);for(let[rt,bt]of[[w+.3,_t[0]-2],[_t[1]+2,ct]]){let Dt=(At,Zt,Qt,kt)=>[[At,Zt],[Qt,Zt],[Qt,kt],[At,kt]].map(ee=>new zt(...ee)),Gt=new be(Dt(X,rt,dt,bt));Gt.holes.push(new _n(Dt(X+7,rt+7,dt-7,bt-7))),o(new Ue(Gt,{depth:2,bevelEnabled:!1}),m,0,0,J,d),o(new Ge(dt-X-14,bt-rt-14).rotateY(Math.PI),et,(X+dt)/2,(rt+bt)/2,J+1,d).castShadow=!1}let vt=(rt,bt,Dt,Gt,At)=>{a(Gt,Gt*.8,At,lt,rt,Dt,bt,d).castShadow=!1},It=(X+dt)/2;for(let rt of[131.8,161.8,191.8])for(let bt of[-9,0,9])vt(It+bt,J+15,rt,3.2,11);for(let[rt,bt]of[[-9,111.8],[9,111.8]])vt(It+rt,J+14,bt,4.2,14);[[3096362,1710620],[8014366,13213770],[2106410,10132898],[5909020,1710620]].forEach(([rt,bt],Dt)=>{let Gt=It+(Dt%2?7:-7),At=Dt<2?w+1.8:49.8;a(3.6,3.6,17,s(rt,{roughness:.15}),Gt,At,J+15,d),a(1.3,3.4,5,s(rt,{roughness:.15}),Gt,At+17,J+15,d),a(1.4,1.4,5,s(bt,{roughness:.4}),Gt,At+22,J+15,d)})}{let[X,J,dt]=ln.fridge.at,{h:ut,d:ct,split:_t}=ln.fridge,vt=X+ct,It=6;l([X,J+.3,vt-7.5,dt-.3],2,ut-1,v,.5,d),l([vt-7,J+.5,vt-2,dt-.5],.4,It,I,0,d);for(let[kt,ee]of[[J,_t-.3],[_t+.3,dt]])l([vt-7,kt,vt,ee],It,ut,g,1.6,d);for(let kt of[_t-4,_t+4]){l([vt+2.6,kt-1.3,vt+4.6,kt+1.3],66,142,g,.8,d);for(let ee of[69,139])l([vt-.5,kt-1,vt+3,kt+1],ee-1.5,ee+1.5,I,0,d)}let rt=(kt,ee,ne,Et,Ot,he=.25)=>{let Kt=l([vt-.4,kt,vt+he,ee],ne,Et,Ot,0,d);return Kt.castShadow=!1,Kt},[bt,Dt]=[_t+9,dt-5];rt(bt,Dt,74,124,M,.35),rt(bt+1.2,Dt-1.2,75.2,109,s(328966,{roughness:.6}),.45),rt(bt+1.2,Dt-1.2,75.2,77.5,M,1.6);for(let kt of[bt+8,Dt-8])rt(kt-2.6,kt+2.6,98,108,S,.9);let Gt=new an({color:3842303,toneMapped:!1});rt((bt+Dt)/2+.4,(bt+Dt)/2+1.8,115,116.4,Gt,.5);let At=s(3816255,{roughness:.4}),[Zt,Qt]=[J+3.5,_t-7.5];for(let kt of[90,124])rt(Zt,Qt,kt,kt+.4,At);for(let kt of[Zt,Qt])rt(kt-.2,kt+.2,90,124.4,At);rt(J+4,J+12,ut-9,ut-8,S)}y(l([L-56.8,(ht.hob[0]+ht.hob[1])/2-29.5,L-4.8,(ht.hob[0]+ht.hob[1])/2+29.5],z,z+.6,s(789518,{roughness:.35}),.2,d));{let[X,J,dt,ut]=gt.sink,[ct,_t]=gt.tap,vt=z+.9,It=s(13948634,{roughness:.18,metalness:.5}),rt=s(1052947,{roughness:.6}),bt=new be(st(gt.sink).map(Ot=>new zt(...Ot)));bt.holes.push(new _n(st([N[0]+.6,N[1]+.6,N[2]-.6,N[3]-.6]).map(Ot=>new zt(...Ot)))),y(o(new Ue(bt,{depth:.9,bevelEnabled:!1}).rotateX(Math.PI/2),x,0,vt,0,d)),y(t.tub(N,77,vt-.1,78.6,.8,4,x));for(let Ot of[11,18.4,25.7,33])y(l([X+Ot-.8,N[3]+.4,X+Ot+.8,ut-3.3],vt-.2,vt+.35,x,.25,d));for(let[Ot,he,Kt,Le]of[[X+3.3,ut-3.4,dt-3.3,ut-3.1],[X+3.2,N[3],X+3.5,ut-3.2],[dt-3.5,N[3],dt-3.2,ut-3.2]])y(l([Ot,he,Kt,Le],vt,vt+.06,rt,0,d));let Dt=(N[0]+N[2])/2,Gt=N[1]+26;y(a(5.7,5.7,.4,S,Dt,78.6,Gt,d)),y(a(3.9,3.9,.1,rt,Dt,79,Gt,d)),y(a(1.9,1.9,.5,It,Dt,79,Gt,d)),y(a(2,2,.5,It,X+37.5,vt,_t,d));let At=new ve;At.position.set(ct,vt,_t),At.rotation.y=Math.atan2(_t-Gt,Dt-ct)+.25,d.add(At);let Zt=(...Ot)=>y(a(...Ot,At)),Qt=7.65,kt=23.15;Zt(2.65,2.65,.9,It,0,0,0),Zt(2.25,2.25,8.4,x,0,.9,0),Zt(1.2,1.2,kt-9.3,x,0,9.3,0);let ee=170*Math.PI/180;y(o(new un(Qt,1.2,12,28,ee).rotateY(Math.PI),x,Qt,kt,0,At));let ne=Qt-Math.cos(ee)*Qt,Et=kt+Math.sin(ee)*Qt;y(c([ne,Et,0],[ne+Math.sin(Math.PI-ee)*1.8,Et-1.8,0],1.22,It,At)),y(c([0,4.4,0],[-6.8,4.4,0],2.05,x,At)),y(c([-5.7,5,0],[-5.7,11.9,0],.55,x,At))}Z0({kit:t,room:d,top:z,tops:ln.tops,low:y,clear:lt});let xt=s(15722972,{roughness:1});t.blind(ln.blind,D,-1,xt,s(9077624,{roughness:.5,metalness:.3}));let mt=p("lamp","gwiazdy_kuchnia",e),tt=new ce({color:13885168,transparent:!0,opacity:.75,roughness:.2,emissive:7317759,emissiveIntensity:0}),Ht=new ce({color:11126e3,roughness:.3,emissive:3112447,emissiveIntensity:0});mt.userData.wall=[1,D];let Pt=new an({map:Xe(64,64,(X,J)=>{let dt=X.createRadialGradient(J/2,J/2,0,J/2,J/2,J/2);dt.addColorStop(0,"rgba(214,232,255,1)"),dt.addColorStop(.22,"rgba(120,176,255,.75)"),dt.addColorStop(1,"rgba(120,176,255,0)"),X.fillStyle=dt,X.fillRect(0,0,J,J)}),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0});{let X=ln.blind,J=D-4,dt=[],ut=bt=>(bt.castShadow=!1,mt.add(bt),bt);ln.stars.forEach(([bt,Dt,Gt],At)=>{let Zt=Gt?11:6,Qt=Zt*.42,kt=(Et,Ot)=>Array.from({length:10},(he,Kt)=>{let Le=Math.PI/2+Kt*Math.PI/5,le=Kt%2?Ot:Et;return new zt(Math.cos(Le)*le,Math.sin(Le)*le)}),ee=new be(kt(Zt,Qt));Gt&&ee.holes.push(new _n(kt(Zt*.72,Qt*.72)));let ne=ut(new We(new Ue(ee,{depth:1,bevelEnabled:!1}).translate(0,0,-.5),tt));ne.position.set(bt,Dt,J),ne.rotation.y=[.5,-.35,.1,.3,-.6,.15,-.3,.2][At%8];for(let Et=0;Et<10;Et++)if(Gt||Et%2===0){let Ot=Math.PI/2+Et*Math.PI/5,he=(Et%2?Qt:Zt*(Gt?.8:.6))*(Gt?.88:1),Kt=Math.cos(Ot)*he;dt.push([bt+Kt*Math.cos(ne.rotation.y),Dt+Math.sin(Ot)*he,J-Kt*Math.sin(ne.rotation.y)])}c([bt,Dt+Zt,J],[bt,X.z-2,J],.15,xt,mt).castShadow=!1;for(let Et=Dt+Zt+8,Ot=At;Et<X.z-4;Et+=10,Ot++)dt.push([bt+(Ot%2?1.6:-1.6),Et,J]);ut(new We(new Me(Gt?11:7,8,6),Li)).position.set(bt,Dt,J)});let ct=new Be,_t=ut(new si(new Me(.75,8,6),Ht,dt.length));dt.forEach(([bt,Dt,Gt],At)=>_t.setMatrixAt(At,ct.makeTranslation(bt,Dt,Gt)));let vt=D-12,It=dt.filter(([bt,Dt])=>bt>X.span[0]+3&&bt<X.span[1]-3&&Dt>X.bottom&&Dt<X.z-9),rt=ut(new si(new Ge(7,7).rotateY(Math.PI),Pt,It.length));rt.raycast=()=>{},rt.receiveShadow=!1,It.forEach(([bt,Dt],Gt)=>rt.setMatrixAt(Gt,ct.makeTranslation(bt,Dt,vt)))}let Lt=ln.pendant,Ft=s(15790060,{roughness:.5}),Yt=s(12884554,{roughness:.3,metalness:.45}),Wt={},Jt=X=>X.traverse(J=>{J.isMesh&&(J.castShadow=!1)});{let X=p("lamp","kuchnia_sufit"),J=Lt.a/2,dt=ct=>[Lt.x-ct,Lt.y-ct,Lt.x+ct,Lt.y+ct],ut=Wt.kuchnia_sufit=new ce({color:16052972,roughness:.4,emissive:0});l(dt(6),n-3.4,n-.4,Ft,.4,X),l(dt(3),n-4,n-3.4,j,0,X),c([Lt.x,n-4,Lt.y],[Lt.x,Lt.z+Lt.h,Lt.y],.3,Ft,X),l(dt(J),Lt.z,Lt.z+11,Ft,.2,X),l(dt(J+.1),Lt.z+11,Lt.z+14.5,j,0,X),l(dt(J),Lt.z+14.5,Lt.z+Lt.h,Ft,.2,X),o(new ye(J-.6,J-.6,.6,24),ut,Lt.x,Lt.z-.1,Lt.y,X),o(new Me(16,10,8).scale(1,1.6,1),Li,Lt.x,Lt.z+18,Lt.y,X),Jt(X)}{let X=p("lamp","kuchnia_blat"),J=Wt.kuchnia_blat=new ce({color:16052972,roughness:.4,emissive:0});for(let dt of ln.spots.xs)a(4.8,4.8,11,Ft,dt,n-11.4,ln.spots.y,X),a(4.2,4.2,.5,Yt,dt,n-11.7,ln.spots.y,X),a(2.9,2.9,.4,J,dt,n-11.95,ln.spots.y,X),o(new Me(12,10,8),Li,dt,n-7,ln.spots.y,X);Jt(X)}let it=$0(i,[{at:[Lt.x,Lt.y,Lt.z-.5],inner:.72,outer:.05},...ln.spots.xs.map(X=>({at:[X,ln.spots.y,n-12],inner:.93,outer:.5}))],[[C,gt.end,C+Z,D,z-.5],[L-Z,ht.tower[1],L,D,z-.5],[C,D-Z,L,D,z-.5],[C,gt.end,C+R.depth,D,R.z0+.5],[L-R.depth,ht.tower[1],L,D,R.z0+.5]],[C,552]),V=X=>{let J=X.onBeforeCompile,dt=X.customProgramCacheKey(),ut=ct=>ct.toFixed(2);X.onBeforeCompile=(ct,_t)=>{J.call(X,ct,_t),ct.fragmentShader=ct.fragmentShader.replace("#include <opaque_fragment>",`{
          vec3 eyeP = (uDownInv * vec4(cameraPosition, 1.0)).xyz, look = normalize(vDownP - eyeP), nrm = normalize(mat3(uDownInv) * inverseTransformDirection(normal, viewMatrix)), ray = reflect(look, nrm);
          float fres = 0.06 + 0.32 * pow(1.0 - clamp(-dot(look, nrm), 0.0, 1.0), 4.0);
          vec3 around = (reflectedLight.indirectDiffuse + reflectedLight.directDiffuse + totalEmissiveRadiance) / max(diffuseColor.rgb, vec3(0.003));
          vec3 env = mix(vec3(0.42, 0.40, 0.38), vec3(0.95), smoothstep(-0.25, 0.35, ray.y));
          float t = (${ut(D)} - vDownP.z) / max(ray.z, 0.001); vec3 q = vDownP + ray * t;
          if (ray.z > 0.001) env += 1.6 * smoothstep(${ut(Q.rect[0])}, ${ut(Q.rect[0]+6)}, q.x) * (1.0 - smoothstep(${ut(Q.rect[2]-6)}, ${ut(Q.rect[2])}, q.x)) * smoothstep(${ut(z)}, ${ut(z+6)}, q.y) * (1.0 - smoothstep(${ut(ln.blind.bottom-6)}, ${ut(ln.blind.bottom)}, q.y));
          env *= mix(1.0, 0.35, smoothstep(0.5, 0.9, nrm.y));                 // płyta: nad nią jest ciemny spód szafek
          outgoingLight += around * env * fres * 0.8;
          if (uDownOn) for (int i = 0; i < ${it.n}; i++) {
            vec3 d = uDownAt[i] - vDownP; float along = dot(d, ray), miss = length(d - ray * along);
            if (along > 0.0) outgoingLight += uDownColor[i] * (0.9 * (1.0 - smoothstep(3.0, 5.0, miss)) + 0.10 * (1.0 - smoothstep(4.0, 26.0, miss)));
          }
        }
        #include <opaque_fragment>`)},X.customProgramCacheKey=()=>dt+"|lakier",X.needsUpdate=!0},ot={kuchnia_sufit:{power:Lt.power,first:0,count:1,on:!1,rgb:[255,255,255],level:0},kuchnia_blat:{power:ln.spots.power,first:1,count:3,on:!1,rgb:[255,255,255],level:0}};return{patch(X){it.patch(X),(X===m||X===g)&&V(X)},lamps:Object.values(ot),setLamp(X,J,dt=[255,255,255],ut=1){let ct=J?.3+.7*ut:0;if(X==="gwiazdy_kuchnia"){Ht.emissiveIntensity=1.6*ct,tt.emissiveIntensity=.55*ct,Pt.opacity=.8*ct;return}let _t=ot[X];Object.assign(_t,{on:J,rgb:dt,level:_t.power*ct}),it.set(_t.first,_t.count,dt,_t.level),Wt[X].emissive.setRGB(...dt.map(vt=>vt/255),pe),Wt[X].emissiveIntensity=ct}}}var J0=["jadalnia_2","jadalnia_1"];function Q0({root:i,kit:t,season:e,everyday:n,plant:s,wallHeight:r}){let{mat:o,textured:l,add:a,box:c,cyl:h,rod:u,paintWalls:f}=t,p=77,d=()=>(p=p*16807%2147483647)/2147483647,y=(N,G,st=i)=>{let q=new ve;return q.userData.tap=[N,G],st.add(q),q},m=y("surface","jadalnia"),g=o(15921389,{roughness:.22}),_=o(1776414,{roughness:.42}),T=o(723725,{roughness:.7}),v=o(12172480,{roughness:.25,metalness:.45}),I=o(15000287,{roughness:.4});f(Ds.walls);let{x:S,y:x,l:M,w:j,h:b}=Ds.table,P=t.track(g.clone());P.roughness=.08;{let N=l(Xe(64,256,(q,et,lt)=>{q.fillStyle="#b89d80",q.fillRect(0,0,et,lt);for(let xt=0;xt<90;xt++)q.fillStyle=`rgba(${d()<.5?"120,92,66":"214,190,162"},${.1+d()*.18})`,q.fillRect(d()*et,d()*lt,1+d()*2,30+d()*120)}),{roughness:.7});c([S-M/2,x-j/2,S+M/2,x+j/2],b-4,b,P,.4,m);let G=c([S-62,x-28,S+62,x+28],b-12,b-4,g,0,m).geometry.attributes.position;for(let q=0;q<G.count;q++)G.getY(q)<0&&G.setXYZ(q,G.getX(q)*.985,G.getY(q),G.getZ(q)*.96);c([S-55,x-27,S+55,x+27],.4,4.4,g,.3,m);let st=(q,et,lt)=>{let tt=new be([[-et*34-11,b-12],[-et*34+11,b-12],[et*34+11,4.4],[et*34-11,4.4]].map(Lt=>new zt(...Lt))),Ht=new Ue(tt,{depth:15,bevelEnabled:!1}),Pt=Ht.attributes.uv;for(let Lt=0;Lt<Pt.count;Lt++)Pt.setXY(Lt,Pt.getX(Lt)/60,Pt.getY(Lt)/90);a(Ht,lt,S,0,q,m)};st(x-16,1,N),st(x+1,-1,g)}let k=o(3107381,{roughness:.55,side:Ee}),O=o(4950591,{roughness:.55,side:Ee}),B=o(15987170,{roughness:.7,side:Ee}),A=(N,G,st,q,et,lt)=>{let xt=[],mt=[];for(let{a:Pt,reach:Lt,rise:Ft,sag:Yt,width:Wt,from:Jt}of N){let it=Math.cos(Pt),V=Math.sin(Pt),ot=J=>[Lt*J**1.25,Ft*Math.sin(J*Yt)/Math.sin(Math.min(Yt,Math.PI/2))],X=xt.length/3;for(let J=0;J<=9;J++){let dt=J/9,[ut,ct]=ot(dt),_t=(dt-Jt)/(1-Jt),vt=_t<=0?.35:Math.max(.3*(1-_t),Wt/2*Math.sin(Math.PI*Math.min(1,_t)**.75));for(let It of[-1,0,1])xt.push(it*ut-V*It*vt,ct+Math.abs(It)*vt*.28,V*ut+it*It*vt);if(J<9)for(let It of[0,1]){let rt=X+J*3+It;mt.push(rt,rt+3,rt+1,rt+1,rt+3,rt+4)}}}let Ht=new ke;return Ht.setAttribute("position",new fe(xt,3)),Ht.setIndex(mt),Ht.computeVertexNormals(),a(Ht,G,st,q,et,lt)},C=({x:N,y:G,r:st,h:q,leaves:et,blooms:lt},xt,mt=m)=>{let tt=Array.from({length:et},(Ht,Pt)=>{let Lt=(Pt+.5)/et;return{a:Pt*2.4+d()*.3,reach:st*(.3+.7*Lt)*(.88+d()*.12),rise:q*(1-.5*Lt)*(.88+d()*.12),sag:1.45+Lt*.95,width:st*(.27+d()*.07),from:.4}});A(tt.filter((Ht,Pt)=>Pt%3),k,N,xt,G,mt),A(tt.filter((Ht,Pt)=>Pt%3===0),O,N,xt,G,mt),A(Array.from({length:lt},(Ht,Pt)=>({a:.6+Pt*2.3,reach:st*.5,rise:q*1.12,sag:1.5,width:st*.2,from:.8})),B,N,xt,G,mt)};{let N=Ds.plant,G=o(13213770,{roughness:.25,metalness:.45});h(5.6,5,7.5,_,N.x,b,N.y,m),h(5.7,5.6,4,G,N.x,b+7.5,N.y,m),C(N,b+10),h(17,13,28,o(9277588,{roughness:.6}),s.x,.4,s.y,n),h(15.5,15.5,.6,o(3812386,{roughness:1}),s.x,28,s.y,n),C(s,27,n)}let L=new ve;e.add(L);let D=o(12850716,{roughness:.95}),E=new ce({transparent:!0,roughness:1,map:Xe(256,256,mb)});t.track(E);let z=43,$=56,w=.13,R=H(),U=(N,G,st)=>{let q=Ht=>{let Pt=new ve;return Pt.position.set(N,0,G),Pt.rotation.y=st,Ht.add(Pt),Pt},et=q(m),lt=(Ht,Pt,Lt,Ft,Yt=0,Wt=et)=>a(Ht,Pt,Lt,Ft,Yt,Wt);lt(R.sled,v,0,.4),lt(R.legBack,I,0,0),lt(R.legFront,_,0,0),lt(R.seat,_,0,0);let xt=new ve;xt.position.set(-19,44,0),xt.rotation.z=w,et.add(xt),lt(R.pad,_,-2.2,0,0,xt),lt(R.shell,g,-4.2,0,0,xt);for(let Ht of[10,17,24,31,38])lt(R.seam,T,1.85,Ht,0,xt);lt(R.handle,v,-1,$-1.6,0,xt);let mt=q(L),tt=new ve;tt.position.copy(xt.position),tt.rotation.copy(xt.rotation),mt.add(tt),lt(R.cover,D,-1.2,$-21.6,0,tt),lt(R.print,E,-6.35,$-23,0,tt).castShadow=!1};for(let N of Ds.chairs)U(N,x-Ds.seat,-Math.PI/2),U(N,x+Ds.seat,Math.PI/2);function H(){let N=Wt=>new be(Wt.map(Jt=>new zt(...Jt))),G=(Wt,Jt,it)=>new Ue(Wt,{depth:Jt-2*it,bevelEnabled:it>0,bevelThickness:it,bevelSize:it,bevelOffset:-it,bevelSegments:3,curveSegments:16}).translate(0,0,it),st=z/2,q=z/2-3,et=N([[-q,0],[q,0],[st,$],[8.5,$]]);et.absarc(0,$,8.5,0,Math.PI,!0),et.lineTo(-st,$),et.closePath();let lt=(Wt,Jt=0)=>Wt.rotateY(Math.PI/2).translate(Jt,0,0),xt=[17,38],mt=[-19,3],tt=Math.hypot(xt[0]-mt[0],xt[1]-mt[1]),Ht=Math.atan2(xt[0]-mt[0],xt[1]-mt[1]),Pt=(Wt,Jt)=>lt(G(N([[-10.5,0],[10.5,0],[19.5,tt],[-19.5,tt]]),Wt,0)).translate(Jt,0,0).rotateZ(-Ht).translate(mt[0],mt[1],0),Lt=new be;Lt.moveTo(-21,40),Lt.lineTo(-21,47),Lt.quadraticCurveTo(0,45,14,47),Lt.absarc(15,40,7,Math.PI/2,-Math.PI/2,!0),Lt.lineTo(13,35),Lt.absarc(14,39.5,1.5,-Math.PI/2,Math.PI/2,!1),Lt.closePath();let Ft=new be;Ft.moveTo(24,-19),Ft.lineTo(-8,-19),Ft.absarc(-8,0,19,-Math.PI/2,Math.PI/2,!0),Ft.lineTo(24,19),Ft.lineTo(24,15.5),Ft.lineTo(-8,15.5),Ft.absarc(-8,0,15.5,Math.PI/2,-Math.PI/2,!1),Ft.lineTo(24,-15.5),Ft.closePath();let Yt=N([[-st+1.5,-21],[st-1.5,-21],[st+1,23],[-st-1,23]]);return{pad:lt(G(et,4,1.4)),shell:lt(G(et,2,.4)),handle:new ye(1,1,18,14).rotateX(Math.PI/2),seam:new Ce(.2,.7,z-5),legBack:Pt(1.6,-1.6),legFront:Pt(2.2,0),seat:G(Lt,z-2,1).translate(0,0,-(z-2)/2),sled:new Ue(Ft,{depth:1.6,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2).translate(0,1.6,0),cover:lt(G(Yt,9.6,2.4),-4.8),print:new Ge(38,38).rotateY(-Math.PI/2)}}let F=Ds.pendants,W=o(2500138,{roughness:.35,metalness:.3}),K={},ht=c([S-F.step-5,x-4,S+F.step+5,x+4],r-3.5,r-.5,_,0,m);ht.castShadow=!1,ht.raycast=()=>{};let gt=new ce({color:13620180,transparent:!0,opacity:.2,roughness:.05,depthWrite:!1}),pt=(()=>{let st=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([lt,xt])=>new at(lt*14.5,11.5,xt*14.5)),q=st.map(lt=>new at(lt.x*1.08,-11.5,lt.z*1.08)),et=new at(0,11.5-1.5,0);return st.flatMap((lt,xt)=>{let mt=(xt+1)%4,tt=lt.clone().add(st[mt]).multiplyScalar(.5).lerp(et,.45);return[[lt,q[mt]],[st[mt],q[xt]],[lt,tt],[tt,st[mt]]]})})();for(let[N,G,st]of[["jadalnia_2",[-F.step,F.step],F.power2],["jadalnia_1",[0],F.power1]]){let q=y("lamp",N),et=new ce({color:16052972,roughness:.4,emissive:0});for(let lt of G){let xt=S+lt,mt=[u([xt,r-3,x],[xt,F.z+13,x],.35,W,q),h(1.3,1.3,4,W,xt,F.z+11,x,q),h(4.8,4.8,2.4,v,xt,F.z+8.6,x,q)],tt=new si(new ye(.42,.42,1,6),W,pt.length),Ht=new Cn;pt.forEach(([Pt,Lt],Ft)=>{Ht.position.copy(Pt).add(Lt).multiplyScalar(.5),Ht.scale.set(1,Pt.distanceTo(Lt),1),Ht.quaternion.setFromUnitVectors(new at(0,1,0),Lt.clone().sub(Pt).normalize()),Ht.updateMatrix(),tt.setMatrixAt(Ft,Ht.matrix)}),tt.position.set(xt,F.z,x),q.add(tt),mt.push(a(new Me(10,32,22),gt,xt,F.z,x,q),a(new Me(3.6,20,14),et,xt,F.z+.5,x,q),a(new Me(15,12,8),Li,xt,F.z,x,q));for(let Pt of mt)Pt.castShadow=!1}K[N]={opal:et,power:st,on:!1,rgb:[255,255,255],level:0}}let Mt=Do(i,[S,x,F.z],[[S-M/2,x-j/2,S+M/2,x+j/2,b-1]],{fade:1.25,base:.1,open:!0,near:190}),ft={value:[-F.step,0,F.step].map(N=>new Ke(S+N,F.z,x,0))},Q={value:new oe},Z=N=>{let G=N.onBeforeCompile,st=N.customProgramCacheKey(),q=xt=>xt.toFixed(2),et=Kn.find(xt=>xt.id==="jadalnia"),lt=Ds.plant;N.onBeforeCompile=(xt,mt)=>{G.call(N,xt,mt),Object.assign(xt.uniforms,{uShine:ft,uShineTint:Q}),xt.fragmentShader=xt.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uShine[3]; uniform vec3 uShineTint;`).replace("#include <opaque_fragment>",`if (vLampP.y > ${q(b-.3)}) {
            vec3 ray = normalize(vLampP - (uLampInv * vec4(cameraPosition, 1.0)).xyz); float grazing = pow(1.0 - abs(ray.y), 2.0); ray.y = abs(ray.y);
            vec3 lit = outgoingLight;
            float t = (${q(et.rect[0])} - vLampP.x) / max(ray.x, 0.001); vec3 q = vLampP + ray * t;                         // jasne okno na wschodniej ścianie
            if (ray.x > 0.001) outgoingLight += lit * (0.1 + 0.5 * grazing) * smoothstep(${q(et.rect[1])}, ${q(et.rect[1]+9)}, q.z) * (1.0 - smoothstep(${q(et.rect[3]-9)}, ${q(et.rect[3])}, q.z)) * (1.0 - smoothstep(${q(et.z1-9)}, ${q(et.z1)}, q.y));
            vec3 c = vec3(${q(lt.x)}, ${q(b+22)}, ${q(lt.y)}) - vLampP, away = (c - ray * max(dot(c, ray), 0.0)) / vec3(17.0, 12.0, 17.0);       // liście
            outgoingLight = mix(outgoingLight, lit * vec3(0.42, 0.6, 0.42), (0.16 + 0.5 * grazing) * (1.0 - smoothstep(0.55, 1.1, length(away))));
            for (int i = 0; i < 3; i++) {                       // kule: ostry środek i miękka poświata
              vec3 d = uShine[i].xyz - vLampP; float miss = length(d - ray * dot(d, ray));
              outgoingLight += uShineTint * uShine[i].w * (0.75 * (1.0 - smoothstep(3.0, 5.0, miss)) + 0.16 * (1.0 - smoothstep(4.0, 20.0, miss)));
            }
          }
          #include <opaque_fragment>`)},N.customProgramCacheKey=()=>st+"|gloss",N.needsUpdate=!0};return{patch(N){Mt.patch(N),N===P&&Z(N)},lamps:Object.values(K),setLamp(N,G,st,q=1){let et=K[N],lt=.3+.7*q;Object.assign(et,{on:G,rgb:st,level:et.power*lt}),et.opal.emissive.setRGB(...st.map(Ht=>Ht/255),pe),et.opal.emissiveIntensity=G?lt:0;let xt=Object.values(K).filter(Ht=>Ht.on),mt=xt.reduce((Ht,Pt)=>Ht+Pt.level,0),tt=mt?[0,1,2].map(Ht=>xt.reduce((Pt,Lt)=>Pt+Lt.rgb[Ht]*Lt.level,0)/mt):[0,0,0];Mt.set(mt>0,tt,mt),Q.value.setRGB(...tt.map(Ht=>Ht/255),pe),ft.value.forEach((Ht,Pt)=>{let Lt=K[Pt===1?"jadalnia_1":"jadalnia_2"];Ht.w=Lt.on?Lt.level/Lt.power:0})}}}function mb(i){let t=(n,s,r,o,l=r)=>{i.fillStyle=o,i.beginPath(),i.ellipse(n,s,r,l,0,0,7),i.fill()},e=(n,s,r)=>{for(let o=0;o<6;o++)i.save(),i.translate(n,s),i.rotate(o*Math.PI/3),t(0,-r*.62,r*.26,"#f1efec",r*.42),i.restore()};e(42,40,20),e(214,92,20),e(190,226,17),t(70,84,13,"#f1efec");for(let n=0;n<16;n++){let s=n/16*Math.PI*2;t(126+Math.cos(s)*50,158+Math.sin(s)*42,15,"#f1efec")}t(126,158,54,"#f1efec",46),t(126,144,34,"#eab99b",22),i.fillStyle="#f1efec",i.fillRect(84,112,84,14),t(98,150,7,"#e39a86"),t(154,150,7,"#e39a86"),t(113,140,4,"#1a1a1a"),t(139,140,4,"#1a1a1a"),t(106,168,24,"#fbfaf8",10),t(146,168,24,"#fbfaf8",10),t(126,155,7,"#c4161c"),t(126,180,7,"#c4161c",4)}var tm=i=>{let t=[0,1,2].map(n=>i.reduce((s,r)=>s+r[n],0)/i.length),e=Math.max(...t);return{rgb:e?t.map(n=>n*255/e):[0,0,0],level:Math.min(1,e/128)}};function em({root:i,mat:t,wallHeight:e,ambient:n,floors:s}){let r=51,o=()=>(r=r*16807%2147483647)/2147483647,l=qn({root:i,mat:t,wallHeight:e,room:"salon"}),{group:a,onWall:c,mat:h,textured:u,add:f,box:p,cyl:d,rod:y,prism:m,paintWalls:g,respond:_,materials:T}=l,[v,I,S]=hn.room,x=h(15789802,{roughness:.3}),M=h(15525852,{roughness:.5}),j=h(1381914,{roughness:.45}),b=h(12172480,{roughness:.25,metalness:.45}),P=h(4934736,{roughness:1}),k=new ce({color:12574940,transparent:!0,opacity:.3,roughness:.05,depthWrite:!1}),O=(ot,X,J=i)=>{let dt=new ve;return dt.userData.tap=[ot,X],J.add(dt),dt};g(hn.walls);let B=hn.cabinet,A=v+.8+B.d;{let ot=v+.8;p([ot,B.y0,A-2,B.y1],B.z0,B.h-1.8,x),p([ot,B.y0,A,B.y1],B.h-1.8,B.h,x);let X=[[B.y1,B.y1],...[...B.splits].reverse(),[B.y0,B.y0]];for(let J=0;J<3;J++){let[[dt,ut],[ct,_t]]=[X[J],X[J+1]],vt=.35,It=B.z0,rt=B.h-2.1,bt=new be([[-(dt-vt),rt],[-(ut-vt),It],[-(_t+vt),It],[-(ct+vt),rt]].map(Dt=>new zt(...Dt)));f(new Ue(bt,{depth:1.8,bevelEnabled:!1}).rotateY(Math.PI/2),x,A-1.9,0,0)}for(let J of[ot+4,A-6])for(let dt of[B.y0+5,(B.y0+B.y1)/2,B.y1-5])p([J-1.2,dt-1.2,J+1.2,dt+1.2],.3,B.z0,b);p([ot+6,hn.tv.y-42,ot+15,hn.tv.y+42],B.h,B.h+6,j,1);for(let J of hn.speakers)p(J,.3,41,j,.8)}let C=c(0,v);C.userData.tap=["tv","salon"];let L=hn.tv,D={y0:L.y-L.w/2,y1:L.y+L.w/2,z0:L.z-L.h/2,z1:L.z+L.h/2},E=h(658190,{roughness:.08}),z=new an({toneMapped:!1});p([v+4,L.y-45,v+8,L.y+45],D.z0+12,D.z1-12,j,0,C),p([v+8,D.y0,v+11,D.y1],D.z0,D.z1,b,.6,C);let $=f(new Ge(L.w-1.6,L.h-3).rotateY(Math.PI/2),E,v+11.15,L.z+.7,L.y,C);$.castShadow=!1;let w={margin:78,w:72,h:60},R=L.w+2*w.margin,U=L.h+2*w.margin,H=new ui(new Uint8Array(w.w*w.h*4),w.w,w.h);H.magFilter=H.minFilter=Sn,H.colorSpace=pe;let F=f(new Ge(R,U).rotateY(Math.PI/2),new an({map:H,color:11854047,transparent:!0,blending:us,depthWrite:!1,toneMapped:!1}),v+.95,L.z,L.y,C);F.castShadow=F.receiveShadow=F.visible=!1,F.raycast=()=>{};let W=ot=>{let X=H.image.data,J=[0,0,0],dt=0;for(let ut=0;ut<w.h;ut++)for(let ct=0;ct<w.w;ct++){let _t=(ct+.5)/w.w*R-w.margin,vt=(ut+.5)/w.h*U-w.margin,It=Math.min(L.w,Math.max(0,_t)),rt=Math.min(L.h,Math.max(0,vt)),bt=Math.hypot(_t-It,vt-rt)/w.margin,Dt=ot(It/L.w,rt/L.h),Gt=Math.max(0,1-bt)**1.5;if(X.set([Dt[0]*Gt,Dt[1]*Gt,Dt[2]*Gt,255],(ut*w.w+ct)*4),!bt){dt++;for(let At=0;At<3;At++)J[At]+=Dt[At]}}return H.needsUpdate=!0,tm([J.map(ut=>ut/dt)])},K=O("aquarium","salon",a),ht=hn.aquarium,gt=new ce({color:7313978,roughness:.8,emissive:8370234,emissiveIntensity:0}),pt=new ce({color:14673642,roughness:.5,emissive:15268863,emissiveIntensity:0}),Mt=Gh(new Ge(1,1).rotateY(Math.PI/2),ot=>Math.sin(Math.PI*ot)**2,{from:-.9,to:1.9,spread:.35,tint:10478312,strength:.75});{let[ot,X,J,dt]=ht.rect,ut=ht.h,ct=ut+ht.tank;p([ot,X,J,dt],.3,ut-.4,x,0,K),p([ot+.5,X+.5,J-.5,dt-.5],ut,ut+5,h(1710877,{roughness:1}),0,K),p([ot+.1,X+.3,ot+.7,dt-.3],ut,ct-.4,j,0,K);let _t=30,vt=13,It=new si(new Sa(1,0).scale(2.3,.5,2.3),gt,_t*vt),rt=new Be,bt=new hi,Dt=new $i;for(let Qt=0;Qt<_t;Qt++){let kt=ot+3+o()*20,ee=X+3.5+o()*(dt-X-7),ne=17+o()*13;for(let Et=0;Et<vt;Et++){Dt.set(o()*.8-.4,o()*6,o()*.8-.4);let Ot=.7+o()*.6;rt.compose(new at(kt+o()*2,ut+5+ne*(Et+1)/vt,ee+o()*2),bt.setFromEuler(Dt),new at(Ot,Ot,Ot)),It.setMatrixAt(Qt*vt+Et,rt),It.setColorAt(Qt*vt+Et,new oe().setHSL(.21+o()*.08,.6,.35+o()*.3))}}It.castShadow=!1,It.receiveShadow=!0,K.add(It);let Gt=p([ot,X,J,dt],ut,ct,k,0,K);Gt.castShadow=!1;for(let Qt of[ot,J])for(let kt of[X,dt])p([Qt-.25,kt-.25,Qt+.25,kt+.25],ut,ct,h(9418676,{roughness:.2}),0,K);p([ot+9,X+1,ot+21,dt-1],ct+4.4,ct+6.6,j,.5,K);let At=p([ot+10,X+2,ot+20,dt-2],ct+4,ct+4.4,pt,0,K);At.castShadow=!1;for(let Qt of[X+1.5,dt-1.5])p([ot+9,Qt-.4,ot+21,Qt+.4],ct,ct+5,j,0,K);let Zt=c(0,v);Mt.mesh.scale.set(1,72,100),Mt.mesh.position.set(v+.95,ct+12,(X+dt)/2),Zt.add(Mt.mesh)}{let{rod:[ot,X],z:J,panels:dt}=hn.curtains,ut=c(1,I),ct=I+11;y([ot,J,ct],[X,J,ct],1.2,b,ut);for(let vt of[ot,X])f(new Me(2.2,16,12),b,vt,J,ct,ut);let _t=u(Xe(256,1024,(vt,It,rt)=>{vt.fillStyle="#6d6762",vt.fillRect(0,0,It,rt),vt.fillStyle="#f0efed",vt.fillRect(0,rt*.26,It,rt*.35);for(let bt=0;bt<9;bt++)for(let Dt=0;Dt<6;Dt++){let Gt=(Dt+.5)*It/6,At=rt*.283+bt*rt*.038;vt.fillStyle="#4b4844",vt.beginPath(),vt.arc(Gt,At,15,0,7),vt.fill(),vt.fillStyle="rgba(0,0,0,.25)",vt.beginPath(),vt.arc(Gt+10,At+7,15,0,7),vt.fill(),vt.fillStyle="#ffffff",vt.beginPath(),vt.arc(Gt+9,At+4,15,0,7),vt.fill()}for(let bt of[.23,.61])vt.fillStyle="#17171a",vt.fillRect(0,rt*bt,It,rt*.033),vt.fillStyle="#c9c9cc",vt.fillRect(0,rt*(bt===.23?.228:.643),It,3)}),{side:Ee});for(let[vt,It]of dt){let bt=new Ge(It-vt,J+2,50,1),Dt=bt.attributes.position;for(let Gt=0;Gt<Dt.count;Gt++)Dt.setZ(Gt,Math.sin((Dt.getX(Gt)/(It-vt)+.5)*5*Math.PI*2)*3.8);bt.computeVertexNormals(),f(bt,_t,(vt+It)/2,(J+4)/2+1,ct,ut)}}{let{x0:ot,x1:X,y0:J,y1:dt,d:ut}=hn.sofa,ct=dt-30,_t=27,vt=[22,45];m([[ot+2,J+1],[X-1,J+1],[X-1,dt-4],[X-ut+4,dt-4],[X-ut+4,J+ut-3],[ot+2,J+ut-3]],7,26,M);for(let[rt,bt]of[[ot+14,J+14],[ot+14,J+ut-16],[X-ut+14,dt-16],[X-14,dt-16],[X-14,J+14]])p([rt-6,bt-4,rt+6,bt+4],.3,7,b);p([ot+2,J+_t-4,X-ut+1,J+ut-1],...vt,P,5),p([X-ut+1.5,J+_t-4,X-_t+4,J+ut-1],...vt,P,5);let It=(J+ut+ct)/2;for(let[rt,bt]of[[J+ut-.5,It-.4],[It+.4,ct]])p([X-ut+2,rt,X-_t+4,bt],...vt,P,5);p([ot+2,J,X,J+_t],24,67,P,6),p([X-_t,J+4,X,ct+3],24,67,P,6),p([ot+3,J+1,ot+78,J+18],60,88,P,6);for(let[rt,bt]of[[It-74,It-.4],[It+.4,It+74]])p([X-18,rt,X-1,bt],60,88,P,6);p([X-15,J+2,X,It-75],56,74,P,5),p([ot+79,J+1,X-4,J+15],56,74,P,5),p([X-ut,ct,X-1,dt],7,56,M,6),p([X-ut+6,ct-2,X-2,dt-1],50,64,P,5)}{let ot=u(Xe(256,256,vt=>{vt.fillStyle="#17181c",vt.fillRect(0,0,256,256);for(let It=0;It<3e3;It++)vt.fillStyle=It%2?"rgba(66,68,78,.28)":"rgba(0,0,0,.3)",vt.fillRect(o()*256,o()*256,2,5)}),{roughness:1});d(hn.rug.r,hn.rug.r,2.4,ot,hn.rug.x,.4,hn.rug.y);let{x:X,y:J,w:dt,l:ut,h:ct}=hn.table;p([X-23,J-32,X+23,J+32],2.9,7,x),p([X-23,J+8,X+23,J+32],7,26,x),p([X-23,J-32,X+23,J+32],26,29,x);for(let vt of[-1,1])d(2.2,2.2,ct-30,b,X,29,J+vt*21);let _t=p([X-dt/2,J-ut/2,X+dt/2,J+ut/2],ct-1,ct,k);_t.castShadow=!1;for(let vt of[-1,1])p([X-dt/2,J+vt*ut/2-.2,X+dt/2,J+vt*ut/2+.2],ct-1,ct,h(8368296,{roughness:.2})),p([X+vt*dt/2-.2,J-ut/2,X+vt*dt/2+.2,J+ut/2],ct-1,ct,h(8368296,{roughness:.2}))}let ft={};{let{y:ot,z:X,r:J}=hn.clock,dt=c(0,S),ut=J*2+24,ct=512/ut,_t=new ce({transparent:!0,depthWrite:!1,roughness:.4,map:Xe(512,512,rt=>{rt.fillStyle="#4a4e55",rt.textAlign="center",rt.textBaseline="middle",["twelve","1","2","three","4","5","six","7","8","nine","10","11"].forEach((bt,Dt)=>{let Gt=Dt*Math.PI/6,At=bt.length>2;rt.save(),rt.translate(256+Math.sin(Gt)*J*ct,256-Math.cos(Gt)*J*ct),(Dt===0||Dt===6)&&rt.rotate(-Math.PI/2),rt.font=At?"700 34px system-ui, sans-serif":`700 ${bt==="7"?66:52}px Georgia, serif`,rt.fillText(bt,0,0),rt.restore()})})}),vt=f(new Ge(ut,ut).rotateY(-Math.PI/2),_t,S-1.2,X,ot,dt);vt.castShadow=!1;let It=f(new ye(3.6,3.6,1.6,28).rotateZ(Math.PI/2),b,S-1.6,X,ot,dt);It.castShadow=!1;for(let[rt,bt,Dt,Gt]of[["h",20,2.6,2.8],["m",31,1.7,3.4]]){let At=f(new Ce(.4,bt+6,Dt).translate(0,bt/2-3,0),h(4014150,{roughness:.3,metalness:.3}),S-Gt,X,ot,dt);At.castShadow=!1,ft[rt]=At}}{let{y0:ot,y1:X,z0:J,z1:dt}=hn.ac,ut=c(0,S),ct=h(16053232,{roughness:.25});p([S-21,ot,S-.6,X],J+3,dt,ct,4,ut),p([S-16,ot+1,S-.6,X-1],J,J+8,ct,3,ut),p([S-21.2,ot+6,S-18,X-6],J+6.5,J+7.1,h(5593180),0,ut),p([S-19,ot+7,S-12,X-7],J+1.6,J+2.6,h(14277339),0,ut)}let Q={};{let ot=hn.strip,X=O("lamp","pasek_salon"),J=new ce({color:15132392,roughness:.6,emissive:0}),dt=ct=>{ct.rotation.y=Math.PI/4,ct.castShadow=!1,ct.userData.keep=ct.userData.solid=!0};dt(f(new Ce(2,ot.h,1),b,ot.x-.7,ot.h/2+.3,ot.y+.7,X)),dt(f(new Ce(2.2,ot.h,1.4),J,ot.x,ot.h/2+.3,ot.y,X)),f(new Ce(20,ot.h,20),Li,ot.x-7,ot.h/2+.3,ot.y+7,X).castShadow=!1;let ut=(ct,_t,vt)=>{let It=e-6,rt=Gh(new Ge(ct,It),bt=>.12/(.12+(bt*ct/55)**2)*(1-bt)**1.2,{to:It/ot.h,spread:.075,tint:_t?14210772:11065558,strength:.95});return vt(rt.mesh,ct,It),c(_t?0:1,_t?S:I).add(rt.mesh),rt};Q.pasek_salon={on:!1,rgb:[255,255,255],power:0,full:ot.power,tape:J,glows:[ut(68,0,(ct,_t,vt)=>{ct.scale.x=-1,ct.position.set(S-_t/2,vt/2,I+.95)}),ut(170,1,(ct,_t,vt)=>{ct.rotation.y=-Math.PI/2,ct.position.set(S-.95,vt/2,I+_t/2)})]}}{let ot=O("lamp","pasek_rtv"),X=new ce({color:15132392,roughness:.6,emissive:0}),J=B.y1-B.y0,dt=f(new Ce(1.2,J-4,.6).rotateX(Math.PI/2),X,A-5,B.z0-.4,(B.y0+B.y1)/2,ot);dt.castShadow=!1,p([A-6,B.y0,A+20,B.y1],.4,B.z0-.5,Li,0,ot).castShadow=!1;let ut=B.d+95,ct=45,_t=Gh(new Ge(ut,J+2*ct).rotateX(-Math.PI/2),vt=>{let It=vt*ut-(B.d-5);return It<0?.55+.45*Math.exp(-((It/16)**2)):1/(1+(It/20)**2)*(1-It/100)},{from:-ct/J,to:1+ct/J,spread:.07,tint:11775142,strength:1});_t.mesh.position.set(v+.8+ut/2,.75,(B.y0+B.y1)/2),ot.add(_t.mesh),Q.pasek_rtv={on:!1,rgb:[255,255,255],power:0,full:hn.under.power,tape:X,glows:[_t]}}let Z=hn.lamp,N=new ce({color:16184302,roughness:.4,emissive:0});{let ot=O("room","salon"),X=[],J=ut=>Math.sin(ut*Math.PI)*9,dt=e-13;X.push(f(new ye(8,8,2.4,36),j,Z.x,e-2,Z.y,ot));for(let ut of[-3.5,3.5]){let ct=new Ln(Array.from({length:13},(_t,vt)=>{let It=vt/6-1;return new at(Z.x+It*48,dt,Z.y+J(It)+ut)}));X.push(f(new wn(ct,40,.8,8),b,0,0,0,ot),y([Z.x+ut,dt,Z.y+ut*.8],[Z.x+ut,e-2,Z.y+ut*.8],.6,b,ot))}for(let ut of[-.84,-.28,.28,.84]){let ct=Z.x+ut*48,_t=Z.y+J(ut);X.push(p([ct-1.5,_t-6,ct+1.5,_t+6],dt-1,dt+1,j,0,ot),d(1.4,1.4,5,b,ct,dt-6,_t,ot)),X.push(d(4.4,4.4,17,N,ct,dt-23,_t,ot),d(5.6,5.6,19,k,ct,dt-24.5,_t,ot))}for(let ut of X)ut.castShadow=!1}let G=new ve;G.visible=!1,a.add(G);let st=new ve;a.add(st);let q={},et={};{let ot=hn.tree,X=O("lamp","choinka",G),J=h(2639930,{roughness:1,side:Ee,flatShading:!0});d(13,10,22,h(9182244,{roughness:.6}),ot.x,.4,ot.y,X),d(2.5,3,30,h(5915184),ot.x,20,ot.y,X);let dt=9,ut=26,ct=At=>ot.r*Math.max(.05,1-((At-ut)/(ot.h-ut))**1.15);for(let At=0;At<dt;At++){let Zt=ut+(ot.h-ut)*At/dt,Qt=ct(Zt),kt=44,ee=new As(Qt,30-At*.9,kt,1,!0),ne=ee.attributes.position;for(let Et=0;Et<ne.count;Et++)if(ne.getY(Et)<0){let Ot=Et%(kt+1)%kt,he=(Ot%2?.74:1)*(.9+.1*Math.sin(Ot*2.7+At));ne.setXYZ(Et,ne.getX(Et)*he,ne.getY(Et)+(Ot%2?4:-1.5),ne.getZ(Et)*he)}ee.computeVertexNormals(),f(ee,J,ot.x,Zt+12,ot.y,X).rotation.y=At*1.3}let _t=(At,Zt,Qt=.93)=>[ot.x+Math.cos(Zt)*ct(At)*Qt,At,ot.y+Math.sin(Zt)*ct(At)*Qt],vt=[h(1911902,{roughness:.2,metalness:.3}),h(13225686,{roughness:.2,metalness:.4})];for(let At=0;At<34;At++){let Zt=ut+6+(ot.h-ut-24)*At/34,[Qt,kt,ee]=_t(Zt,At*2.4);f(new Me(3,14,10),vt[At%2],Qt,kt,ee,X)}for(let[At,Zt,Qt,kt]of[[5,0,1.7,h(11450831,{roughness:.4,metalness:.3})]]){let ee=Array.from({length:90},(ne,Et)=>new at(..._t(ut+8+(ot.h-ut-20)*Et/89,Zt+Et/89*At*6.283,.95)));f(new wn(new Ln(ee),260,Qt,6),kt,0,0,0,X)}let It=130,rt=[3101439,15266047].map(At=>{let Zt=new si(new Me(1.25,8,6),new an({color:At,toneMapped:!1}),It/2);return Zt.visible=!1,X.add(Zt),Zt}),bt=new Be;for(let At=0;At<It;At++)rt[At%2].setMatrixAt(At>>1,bt.makeTranslation(..._t(ut+4+(ot.h-ut-12)*At/It,At*2.39996,.99)));d(.2,1.6,12,vt[1],ot.x,ot.h,ot.y,X);let Dt=Xe(32,32,At=>{let Zt=At.createRadialGradient(16,16,0,16,16,16);Zt.addColorStop(0,"rgba(255,255,255,.85)"),Zt.addColorStop(.3,"rgba(255,255,255,.3)"),Zt.addColorStop(1,"rgba(255,255,255,0)"),At.fillStyle=Zt,At.fillRect(0,0,32,32)}),Gt=[4877567,13622527].map((At,Zt)=>{let Qt=Array.from({length:It/2},(ne,Et)=>Et*2+Zt).flatMap(ne=>_t(ut+4+(ot.h-ut-12)*ne/It,ne*2.39996,1.03)),kt=new ke;kt.setAttribute("position",new fe(Qt,3));let ee=new _r(kt,new Xs({map:Dt,color:At,size:24,transparent:!0,depthWrite:!1,blending:us,toneMapped:!1}));return ee.visible=!1,ee.raycast=()=>{},X.add(ee),ee});q.choinka=At=>{[...rt,...Gt].forEach(Zt=>{Zt.visible=At}),Ft("choinka",At&&[[.2,.32,1.25],[.42,.57,1.25],[.37,.52,1.25]])}}{let ot=O("lamp","domki",G),X=h(15987697,{roughness:.9}),J=new ce({color:8018490,emissive:16754240,emissiveIntensity:0}),dt=(Et,Ot,he,Kt,Le,le)=>{let vn=B.h+3;p([Et-Kt/2,Ot-he/2,Et+Kt/2,Ot+he/2],vn,vn+Le,le,0,ot);let li=new be([[-he/2-1,0],[he/2+1,0],[0,he*.55]].map(Di=>new zt(...Di)));f(new Ue(li,{depth:Kt+2,bevelEnabled:!1}).rotateY(Math.PI/2),X,Et-Kt/2-1,vn+Le,Ot,ot);for(let Di of he>8?[-.25,.25]:[0]){let On=p([Et+Kt/2,Ot+Di*he-1,Et+Kt/2+.3,Ot+Di*he+1],vn+Le*.3,vn+Le*.75,J,0,ot);On.castShadow=!1}},ut=v+25,ct=h(11028538),_t=h(14203274);for(let Et of[B.y1-36,B.y0+18])p([ut-10,Et-12,ut+10,Et+12],B.h,B.h+3,X,1.2,ot);dt(ut-1,B.y1-36,15,11,8,ct),dt(ut-4,B.y0+12,9,8,7,_t),dt(ut+1,B.y0+21,8,8,6,ct),d(.3,2,12,ct,ut-4,B.h+3,B.y0+20,ot);for(let[Et,Ot]of[[ut+6,B.y1-27],[ut-5,B.y1-46],[ut+6,B.y0+9]])d(.1,2.6,9,h(3955272),Et,B.h+3,Ot,ot);q.domki=Et=>{J.emissiveIntensity=Et?1.4:0,Ft("domki",Et&&[[1,.42,.1],[1,.42,.1]])};let vt=h(12098140,{roughness:.45,metalness:.35}),It=h(15326388,{roughness:.5}),rt=h(14605014,{roughness:1}),bt=h(4874568,{roughness:1}),Dt=new be(Array.from({length:72},(Et,Ot)=>{let he=Ot/72*Math.PI*2,Kt=Ot%6===0&&Math.abs(Math.cos(he))<.9?.6:1;return new zt(Math.cos(he)*19*Kt,Math.sin(he)*10.5*Kt)}));f(new Ue(Dt,{depth:.3,bevelEnabled:!1}).rotateX(-Math.PI/2).rotateY(Math.PI/2),vt,ut+5,B.h+.1,187,G);for(let[Et,Ot]of[[210,1],[163,-1]]){f(new Me(1,20,16).scale(4.6,5.6,5),rt,ut,B.h+5.4,Et,G),f(new Me(1.1,12,10),h(14855574),ut+4.6,B.h+8.4,Et,G);for(let Le of[-3,3])f(new Me(1.9,14,12),X,ut+6,B.h+1.9,Et+Le,G);let he=new As(4.9,20,20,8,!0),Kt=he.attributes.position;for(let Le=0;Le<Kt.count;Le++){let le=(Kt.getY(Le)+10)/20;Kt.setZ(Le,Kt.getZ(Le)+Ot*le*le*1.6)}he.computeVertexNormals(),f(he,X,ut,B.h+18.5,Et,G)}for(let[Et,Ot,he]of[[195.5,9,9.5],[177,8.5,9]]){let Kt=ut+4,Le=B.h+.4;p([Kt-Ot/2,Et-Ot/2,Kt+Ot/2,Et+Ot/2],Le,Le+he,vt,.4,G),p([Kt-Ot/2-.15,Et-.8,Kt+Ot/2+.15,Et+.8],Le,Le+he+.15,It,0,G),p([Kt-.8,Et-Ot/2-.15,Kt+.8,Et+Ot/2+.15],Le,Le+he+.15,It,0,G);for(let le of[-1,1])f(new un(1.5,.4,8,18).rotateX(le*.7),It,Kt,Le+he+1.4,Et+le*1.4,G).rotation.y=Math.PI/2;for(let le=0;le<9;le++)f(new As(.9,8,6).translate(0,4,0),bt,Kt-3,Le+he-.5,Et,G).rotation.set((le-4)*.36,0,.25+le%3*.2)}for(let[Et,Ot,he,Kt]of[[1062,62,11542058,8198176],[1070,80,12172482,9277332]]){let Le=h(he,{roughness:1});for(let le of[-4,4])d(1.6,1.8,44,h(Kt),Et+le,.4,Ot,G);f(new Me(1,18,14).scale(9,13,8),h(6974064),Et,54,Ot,G),f(new Me(6.5,16,12),X,Et,66,Ot+3,G),d(.6,7.5,46,Le,Et,70,Ot,G)}let Gt=h(11102015,{roughness:1}),At=h(14997702,{roughness:1}),Zt=h(10194822,{roughness:1}),Qt=h(6175270,{roughness:1}),kt=h(1513242,{roughness:.4}),ee=(Et,Ot,he,Kt,Le,[le,vn,li]=[1,1,1])=>f(new Me(Et,20,14).scale(le,vn,li),Ot,he,Kt,Le,G);hn.moose.forEach(([Et,Ot],he)=>{let Kt=62-he*5,Le=he?1:-1;for(let le of[-3.4,3.4])y([Et+le,2,Ot],[Et+le,Kt,Ot],1.3,Gt,G),ee(2.6,kt,Et+le,2.2,Ot+1.4,[1,.8,1.5]);ee(8,he?At:Gt,Et,Kt+3,Ot,[1,.7,.85]);for(let le=0;le<4;le++)ee(8.6-le*.7,At,Et,Kt+7+le*4.6,Ot,[1,.42,.85]);for(let le of[-1,1])y([Et+le*7,Kt+20,Ot],[Et+le*11.5,Kt+8,Ot+3],2.4,At,G),ee(2.4,Gt,Et+le*11.8,Kt+6.4,Ot+3.2);for(let le of[0,1,2])ee(.8,kt,Et,Kt+8.4+le*4.6,Ot+7.2-le*.5);ee(6,Gt,Et,Kt+28,Ot+1,[.95,1.1,.95]),ee(5.4,Gt,Et,Kt+25,Ot+6,[1.15,.8,1]);for(let le of[-1,1])ee(1.4,X,Et+le*2.3,Kt+31,Ot+5.8),ee(.7,kt,Et+le*2.3,Kt+31,Ot+7),y([Et+le*5,Kt+31,Ot],[Et+le*11,Kt+35,Ot],1,Qt,G),y([Et+le*8.5,Kt+33.4,Ot],[Et+le*9.4,Kt+39,Ot],.9,Qt,G);for(let le=0;le<7;le++)d(5.2-le*.68,5.6-le*.68,3.4,le%2?Zt:At,Et+Le*le*le*.16,Kt+32.5+le*3.2,Ot,G);ee(2.7,At,Et+Le*7.5,Kt+56,Ot)});{let{x:Et,y:Ot,w:he,h:Kt}=hn.gift,Le=h(11866655,{roughness:.45}),le=he/2;p([Et-le,Ot-le,Et+le,Ot+le],.4,Kt,X,.3,G),p([Et-1.4,Ot-le-.2,Et+1.4,Ot+le+.2],.5,Kt+.25,Le,0,G),p([Et-le-.2,Ot-1.4,Et+le+.2,Ot+1.4],.5,Kt+.25,Le,0,G);for(let vn of[-1,1])f(new un(3,1,8,20).scale(1.3,.8,1.4),Le,Et+vn*4,Kt+2.4,Ot,G).rotation.z=vn*.35}{let{x:Et,y:Ot,r:he}=hn.bauble,Kt=h(12753466,{roughness:.3,metalness:.5}),Le=h(12728870,{roughness:.8}),le=h(10246708,{roughness:.8}),vn=h(15124900,{roughness:.8}),li=ee(he,new ce({color:15266552,transparent:!0,opacity:.17,roughness:.04,depthWrite:!1}),Et,he+.6,Ot);li.castShadow=!1;let Di=f(new Me(he,40,28),new _i({transparent:!0,depthWrite:!1,clipping:!0,vertexShader:`#include <clipping_planes_pars_vertex>
varying vec3 n, v; void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-mvPosition.xyz); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`#include <clipping_planes_pars_fragment>
varying vec3 n, v; void main(){
#include <clipping_planes_fragment>
float k = pow(1. - abs(dot(normalize(n), normalize(v))), 3.); gl_FragColor = vec4(.82, .9, .96, k * .55); }`}),Et,he+.6,Ot,G);Di.castShadow=!1,d(5.4,5.8,7,Kt,Et,he*2-.6,Ot,G),f(new un(2.4,.5,8,20),Kt,Et,he*2+8,Ot,G),d(12,13,1.6,X,Et,2.6,Ot,G),ee(8.6,Le,Et,14,Ot,[1,1.25,.9]),ee(7.2,le,Et,29,Ot,[1,1.2,.95]),ee(4.6,vn,Et,26.4,Ot+4.4,[1.1,.9,.8]),ee(2,Le,Et,28.6,Ot+8),ee(2.6,vn,Et,33.6,Ot+5,[.8,1.5,.7]);for(let On of[-1,1])ee(.9,kt,Et+On*2.8,31.6,Ot+6.1),ee(2.4,le,Et+On*7.4,34.5,Ot,[1.3,.7,.5]),y([Et+On*3,36,Ot],[Et+On*6,43,Ot],.8,Qt,G),y([Et+On*4.6,39.6,Ot],[Et+On*8,41,Ot],.7,Qt,G);ee(3,h(5012026,{roughness:.9}),Et,13,Ot+7,[1.3,.6,.5])}let ne=c(1,I);G.add(ne);for(let[Et,Ot,he]of[[1022,178,15921646],[1150,182,11739180]]){let Kt=new be(Array.from({length:14},(Le,le)=>{let vn=le*Math.PI/7,li=le%2?9:27;return new zt(Math.sin(vn)*li,Math.cos(vn)*li)}));f(new Ue(Kt,{depth:1,bevelEnabled:!0,bevelThickness:3.5,bevelSize:.1,bevelOffset:-4,bevelSegments:1}),h(he,{roughness:.9,flatShading:!0}),Et,Ot,I+20,ne),y([Et,Ot+24,I+20.5],[Et,228,I+20.5],.2,X,ne)}}let lt=Q0({root:i,kit:l,season:G,everyday:st,plant:hn.plant,wallHeight:e}),xt=K0({root:i,kit:l,season:G,wallHeight:e}),mt=hn.tree,tt=hn.strip,Ht=ot=>(ot+.5)/4,Pt={pasek_salon:[0,1,2,3].map(ot=>({at:[tt.x-14,tt.y+14,tt.h*Ht(ot)],reach:60})),pasek_rtv:[0,1,2,3].map(ot=>({at:[A+4,B.y1-(B.y1-B.y0)*Ht(ot),7],reach:45})),choinka:[45,90,135].map(ot=>({at:[mt.x,mt.y,ot],reach:75})),domki:[B.y1-36,B.y0+18].map(ot=>({at:[v+38,ot,B.h+9],reach:22}))},Lt=X0(i,Object.values(Pt).flat(),v-1);for(let ot of new Set([...T(),...s]))Lt.patch(ot),lt.patch(ot),xt.patch(ot);function Ft(ot,X){let J=Object.keys(Pt),dt=J.slice(0,J.indexOf(ot)).reduce((ut,ct)=>ut+Pt[ct].length,0);Lt.set(dt,Pt[ot].map((ut,ct)=>X?X[ct]:[0,0,0]))}let Yt={bulb:Xn(i,Z.x,Z.z,Z.y),on:!1,rgb:[255,255,255],power:0},Wt={on:!1,rgb:[255,255,255],power:0},Jt=()=>{let ot=[Yt,...Object.values(Q),Wt,...[...lt.lamps,...xt.lamps].map(X=>({...X,power:X.level*8}))];_(Yt.on?n.eye("salon",Yt.power*Z.adapt):1,ki(ot,.004),s)},it=(ot,X)=>{ot==="pasek_rtv"&&(X&&=[...X].reverse());let J=Q[ot];J.on=!!X,Ft(ot,X&&Vf(X,4,0,1,.14).map(dt=>dt.map(ut=>ut*.9)));for(let dt of J.glows)dt.show(X);if(X){let{rgb:dt,level:ut}=tm(X);Object.assign(J,{rgb:dt,power:J.full*ut}),J.tape.emissive.setRGB(...dt.map(ct=>ct/255),pe),J.tape.emissiveIntensity=ut}else J.tape.emissiveIntensity=0;Jt()},V;return{refreshShadows:Yt.bulb.refresh,adapt:Jt,setCeiling(ot,X,J=1){Object.assign(Yt,{on:ot,rgb:X,power:Z.power*(.3+.7*J)}),Yt.bulb.set(ot,X,Yt.power),N.emissive.setRGB(...X.map(dt=>dt/255),pe),N.emissiveIntensity=ot?.4+.6*J:0,Jt()},setLamp(ot,X,J,dt=1){J0.includes(ot)?(lt.setLamp(ot,X,J,dt),Jt()):j0.includes(ot)?(xt.setLamp(ot,X,J,dt),Jt()):q[ot]?(et[ot]=X,q[ot](X&&G.visible)):it(ot,X?Array(24).fill((J??[255,255,255]).map(ut=>ut*(.35+.65*dt))):null)},setLeds(ot,X){it(ot,X)},setTv(ot,X){let J=JSON.stringify([ot,X]);if(J===V)return;V=J,z.map?.dispose();let dt=ot===null?null:Y0(ot);if(dt){let ut=new Fn(dt);ut.colorSpace=pe,ut.anisotropy=8,z.map||(z.needsUpdate=!0),z.map=ut}if($.material=dt?z:E,Wt.on=F.visible=!!(dt&&X),Wt.on){let ut=document.createElement("canvas");ut.width=16,ut.height=9,ut.getContext("2d").drawImage(dt,0,0,16,9);let ct=document.createElement("canvas");ct.width=96,ct.height=54;let _t=ct.getContext("2d");_t.drawImage(ut,0,0,96,54);let vt=_t.getImageData(0,0,96,54).data,It=Array.isArray(X)&&X,{rgb:rt,level:bt}=W((Dt,Gt)=>{if(It)return It;let At=(Math.min(53,Math.floor((1-Gt)*54))*96+Math.min(95,Math.floor(Dt*96)))*4,Zt=[vt[At],vt[At+1],vt[At+2]];return Zt.map(Qt=>Qt*Math.min(2.2,200/Math.max(80,...Zt)))});Object.assign(Wt,{rgb:rt,power:5*bt})}Jt()},setAquarium(ot,X=1){let J=ot?.35+.65*X:0;pt.emissiveIntensity=J,gt.emissiveIntensity=.7*J,Mt.show(ot?Array(8).fill([190,235,240].map(dt=>dt*J)):null)},setSeason(ot){if(G.visible===ot)return!1;G.visible=ot,st.visible=!ot;for(let X in q)q[X](ot&&!!et[X]);return Yt.bulb.refresh(),!0},setTime(ot,X){let J=ot%12+X/60;ft.m.rotation.x=X*Math.PI/30,ft.h.rotation.x=J*Math.PI/6}}}var nm=[7,14,21].flatMap(i=>Array.from({length:8},(t,e)=>[Math.cos(e*Math.PI/4)*i,Math.sin(e*Math.PI/4)*i])),im=i=>!!i&&["lamp","room","outdoor"].includes(i[0]),Ja=i=>{for(;i;i=i.parent)if(i.userData.tap)return i.userData.tap;return null},sm=(i=400,t=40)=>{let e=null;return(n,s,r)=>{let o=!!e&&n!==void 0&&r-e[2]<=i&&Math.hypot(n-e[0],s-e[1])<=t;return e=o||n===void 0?null:[n,s,r],o}};var rm=[[5.5,0],[6,5],[8.1,11.2],[11.9,16.6],[16.6,19.8],[21.6,21.4]],gb=[[6.5,0],[7,4.8],[9,10.4],[12.7,15.5],[17.1,18.7],[21.8,20.3]],xb=[[21.3,22.1],[19.6,22.1],[16.6,21.3],[11.9,18.9],[7.3,14.6],[5,11.6],[3.1,10.7],[0,10.5]],Xf={w:8,d:21.8,h:22.1};function om(i,t){let e=new ce({color:3554624,roughness:.55}),n=a=>new Cs(a.map(c=>new zt(...c))).getPoints(28),s=(a,c)=>new Ue(new be([...a,...c]),{depth:Xf.w,bevelEnabled:!1}).translate(0,0,-Xf.w/2),r=s([new zt(0,0),...n(rm)],n(xb)),o=s(n(rm),n(gb).reverse()),l={};for(let{id:a,x:c,y:h,dir:u,top:f}of Qi){l[a]??=new ce({color:15330542,roughness:.35,emissive:0});let p=new ve;p.position.set(c,f-Xf.h,h),p.rotation.y=-u*Math.PI/2,p.userData.tap=["outdoor",a];for(let[d,y]of[[r,e],[o,l[a]]]){let m=new We(d,y);m.castShadow=m.receiveShadow=!0,p.add(m)}i.add(p)}return{set(a,c,h=[255,226,186],u=1){let f=l[a];if(!f)return;let p=new oe().setRGB(...h.map(y=>y/255),pe),d=c?.4+.6*u:0;f.emissive.copy(p),f.emissiveIntensity=d,Qi.forEach((y,m)=>{y.id===a&&t.uniforms.uSconceCol.value[m].copy(p).multiplyScalar(d*70)})}}}var rr=i=>i*Math.PI/180,Vh=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function lm(i,t,e=0){let n=rr(i-e),s=rr(t);return[Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)]}var _b={sunny:0,"clear-night":0,windy:.2,partlycloudy:.45,"windy-variant":.6},yb=["rainy","pouring","lightning","lightning-rainy","hail","snowy-rainy","fog"];function cm(i){if(!i||["unavailable","unknown"].includes(i.state))return{clouds:0,wet:!1};let t=i.attributes?.cloud_coverage;return{clouds:typeof t=="number"?t/100:_b[i.state]??1,wet:yb.includes(i.state)}}function hm(i,{clouds:t=0,wet:e=!1}={}){let n=Vh(-6,10,i);return{dusk:n,day:n*(e?.78:.95-.08*t),direct:Vh(-.6,7,i)*(1-Vh(.3,.95,t)),warm:1-Vh(1,22,i),clouds:t}}var ai=8,or=16,Nn=Math.ceil((Ie.w+2*or)/ai),es=Math.ceil((Ie.d+2*or)/ai),vb=380,qf=([i,t,e,n],s,r)=>s>=i&&s<e&&r>=t&&r<n,bb=Rr.map(i=>Cr.find(({hinge:[t,e]})=>t>=i[0]&&t<=i[2]&&e>=i[1]&&e<=i[3])?.id??sr.id),Mb=0,um=1,Wh=2,fm=3,dm=4,Sb=(()=>{let i=new Uint8Array(Nn*es),t=new Uint8Array(Nn*es),e=new Uint8Array(Nn*es);for(let n=0;n<es;n++)for(let s=0;s<Nn;s++){let r=(s+.5)*ai-or,o=(n+.5)*ai-or,l=s+Nn*n,a=(u,f)=>u<0||f<0||u>Ie.w||f>Ie.d||u>Pn.x0&&u<Pn.x1&&f>Pn.y;if(a(r,o)){i[l]=Wh;continue}e[l]=[[-16,0],[16,0],[0,-16],[0,16]].some(([u,f])=>a(r+u,o+f))?1:0;let c=Rr.findIndex(u=>qf(u,r,o)),h=Kn.findIndex(u=>qf(u.rect,r,o));c>=0?(i[l]=dm,t[l]=c):h>=0?(i[l]=fm,t[l]=h):i[l]=[...Ih,ir].some(u=>qf(u,r,o))?Mb:um}return{kind:i,ref:t,skin:e}})(),am=null;function pm(i={},t={}){let{kind:e,ref:n,skin:s}=Sb,r=Nn*es,o=am??new Float32Array(r),l=new Float32Array(r),a=new Float32Array(r),c=(ai/vb)**2;for(let d=0;d<r;d++)if(e[d]===um)l[d]=1;else if(e[d]===fm){let y=Kn[n[d]];l[d]=1,a[d]=.5*(1-(i[y.id]??0))*(y.z1-y.z0)/230}else if(e[d]===dm){let y=bb[n[d]],m=t[y]??0;l[d]=m,y==="wejsciowe"&&(a[d]=.5*m)}let h=[];for(let d=0;d<r;d++)l[d]>0&&h.push(d);for(let d=0;d<500;d++){let y=0;for(let m of h){let g=l[m],_=Math.min(g,l[m-1]),T=Math.min(g,l[m+1]),v=Math.min(g,l[m-Nn]),I=Math.min(g,l[m+Nn]),S=a[m]+_*o[m-1]+T*o[m+1]+v*o[m-Nn]+I*o[m+Nn],x=a[m]+c+_+T+v+I,M=1.965*(S/x-o[m]);o[m]+=M,M>y?y=M:-M>y&&(y=-M)}if(y<2e-5)break}for(let d=0;d<r;d++)l[d]||(o[d]=0);am=o;let u=new Float32Array(r),f=new Float32Array(r),p=new Uint8Array(r);for(let d=0;d<r;d++)(e[d]===Wh||s[d])&&(f[d]=1),l[d]>0&&(u[d]=Math.min(1,Math.max(0,o[d])**.75*1.12),p[d]=1),e[d]===Wh&&(u[d]=1);for(let d=0;d<4;d++){let y=[];for(let m=1;m<es-1;m++)for(let g=1;g<Nn-1;g++){let _=g+Nn*m;if(p[_]||e[_]===Wh)continue;let T=[_-1,_+1,_-Nn,_+Nn].filter(v=>p[v]);T.length&&y.push([_,T.reduce((v,I)=>v+u[I],0)/T.length])}for(let[m,g]of y)u[m]=g,p[m]=1}return{level:u,open:f}}function mm({level:i},[t,e,n,s]){let r=0,o=0;for(let l=e+ai;l<s-ai;l+=ai)for(let a=t+ai;a<n-ai;a+=ai)r+=i[Math.floor((a+or)/ai)+Nn*Math.floor((l+or)/ai)],o++;return r/o}function gm(i,t,e){let n=i.getTime()/864e5-10957.5,s=n/36525,r=(280.46646+36000.76983*s)%360,o=rr(357.52911+35999.05029*s),l=(1.914602-.004817*s)*Math.sin(o)+.019993*Math.sin(2*o)+289e-6*Math.sin(3*o),a=rr(r+l-.00569),c=rr(23.439291-.0130042*s),h=Math.asin(Math.sin(c)*Math.sin(a)),u=Math.atan2(Math.cos(c)*Math.sin(a),Math.cos(a)),f=rr((280.46061837+360.98564736629*n+e)%360)-u,p=rr(t),d=Math.asin(Math.sin(p)*Math.sin(h)+Math.cos(p)*Math.cos(h)*Math.cos(f))/Math.PI*180,y=Math.atan2(-Math.sin(f)*Math.cos(h),Math.sin(h)*Math.cos(p)-Math.cos(h)*Math.cos(f)*Math.sin(p))/Math.PI*180,m=d>-1?1.02/Math.tan(rr(d+10.3/(d+5.11)))/60:0;return{azimuth:(y+360)%360,elevation:d+m}}function xm(i,t){i.updateWorldMatrix(!0,!1);let e=new Uint8Array(Nn*es*4),n=new ui(e,Nn,es);n.magFilter=n.minFilter=Sn;let s={uDayMap:{value:n},uDayInv:{value:i.matrixWorld.clone().invert()},uDayIn:{value:new oe},uDark:{value:new oe},uDayOut:{value:new oe}},r=f=>f.toFixed(1),o=new WeakSet,l=De.lights_fragment_begin,a="irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );",c="getDirectionalLightInfo( directionalLight, directLight );";if(!l.includes(a)||!l.includes(c))throw new Error("Inna wersja three: lights_fragment_begin");let h=`vec3 dayN = mat3(uDayInv) * inverseTransformDirection(normal, viewMatrix);
    vec2 dayAt = texture2D(uDayMap, (vDay.xz + dayN.xz * 4.0 + ${r(or)}) / vec2(${r(Nn*ai)}, ${r(es*ai)})).rg;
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
uniform mat4 uDayInv; uniform sampler2D uDayMap; uniform vec3 uDayIn, uDark, uDayOut; varying vec3 vDay;`).replace("#include <lights_fragment_begin>",h)},f.customProgramCacheKey=()=>d+"|day",f.needsUpdate=!0};return{uniforms:s,cover(f){f.traverse(p=>{for(let d of[p.material].flat())d&&u(d)})},fill({level:f,open:p}){for(let d=0;d<Nn*es;d++)e[d*4]=f[d]*255,e[d*4+1]=p[d]*255,e[d*4+3]=255;n.needsUpdate=!0}}}function _m(i,t){let e=19,n=()=>(e=e*16807%2147483647)/2147483647,s=6,r=Xe(2048,s*96,(p,d,y)=>{let m=y/s;for(let g=0;g<s;g++){p.save(),p.beginPath(),p.rect(0,g*m,d,m),p.clip(),p.fillStyle=["#8c664b","#85604a","#916b4e","#7f5b44","#8a644c","#947052"][g],p.fillRect(0,g*m,d,m);for(let _=0;_<90;_++){let T=n()*d,v=(g+n())*m,I=d*(.08+n()*.3),S=n()*10-5;p.globalAlpha=.12+n()*.3,p.strokeStyle=n()<.62?"#4d3427":"#b18c70",p.lineWidth=.8+n()*(_%9?1.6:5),p.beginPath(),p.moveTo(T,v),p.bezierCurveTo(T+I*.3,v+S,T+I*.7,v-S,T+I,v),p.stroke()}p.restore()}});r.wrapS=Rn;let o=t.apply(new ce({map:r,roughness:.75})),[l,a]=$a.x,c=(p,d,y,m,g,_,T=.4)=>{let v=m-p,I=g-d,S=_-y,x=new gs(v,S,I,3,T),{position:M,uv:j}=x.attributes,b=Math.floor(n()*s),P=n(),k=v>I,O=Math.max(k?I:v,S);for(let B=0;B<M.count;B++){let A=k?M.getX(B):M.getZ(B),C=(Math.max(k?I:v,S)===S?M.getY(B):k?M.getZ(B):M.getX(B))/O+.5;j.setXY(B,A/330+P,(b+.04+C*.92)/s)}i(x,o).position.set((p+m)/2,(y+_)/2,(d+g)/2)};for(let[p,d,y,m,g]of $a.levels){let _=(d-p)/g;for(let v=0;v<g;v++){let I=v===g-1;c(l,p+v*_+.25,y-(I?3.4:2.4),a,p+(v+1)*_-.25+(I?1.2:0),y,I?1.6:.4)}c(l,d-2,m,a,d-.4,y-3);let T=Math.max(p,Ie.d);for(let v of[l-.6,a-1])c(v,T,m,v+1.6,d-.4,y-2.6)}let h=Pn.y,u=$a.levels[0][2],f=u+$a.skirting;for(let[p,d]of[[l,698],[798.5,a]])c(p,h,u,d,h+1.8,f);c(l,h+1.8,u,l+1.8,Ie.d,f),c(a-1.8,h+1.8,u,a,Ie.d,f)}function ym(i,t){let e=41,n=()=>(e=e*16807%2147483647)/2147483647,s=4,[r,o]=jn.x,l=o-r,a=Xe(1024,s*256,(m,g)=>{for(let _=0;_<s;_++){let T=_*256;m.fillStyle=["#8f5a49","#895546","#94604e","#8c5848"][_],m.fillRect(0,T,g,256);for(let v=0;v<260;v++)m.globalAlpha=.05+n()*.12,m.fillStyle=n()<.5?"#5d372c":"#b98672",m.fillRect(n()*g,T+n()*256,30+n()*160,1+n()*2);m.globalAlpha=1;for(let v=0;v<17;v++){let I=T+11+v*6.3;m.fillStyle="#4a2a21",m.fillRect(0,I,g,2.6),m.fillStyle="rgba(214,166,146,.35)",m.fillRect(0,I+2.6,g,.9)}m.fillStyle="#24130e",m.fillRect(0,T,g,10),m.fillRect(0,T+118,g,12)}});a.wrapS=Rn,a.anisotropy=16;let c=t.apply(new ce({map:a,roughness:.8})),h=t.apply(new ce({color:1907224,roughness:1})),u=[],f=(m,g,_,T,v,I,S=.3)=>{let x=T-m,M=v-g,j=I-_,b=new gs(x,j,M,2,S),{position:P,normal:k,uv:O}=b.attributes,B=Math.floor(n()*s),A=n();for(let C=0;C<P.count;C++){let L=M>5&&x>5,E=(L?k.getY(C)>.9:Math.abs(k.getY(C))<.5)?.02+(L?P.getZ(C)/M+.5:P.getY(C)/j+.5)*.46:.6+(P.getY(C)/j+.5)*.3;O.setXY(C,(x>M?P.getX(C):P.getZ(C))/200+A,1-(B+E)/s)}u.push(b.translate((m+T)/2,(_+I)/2,(g+v)/2))};Bf.forEach(([m,g])=>f(r,m,jn.top-jn.thick,o,g,jn.top));let p=Bf.at(-1)[0],d=jn.gap,y=jn.thick;f(r-d-y,p-d-y,nr,o+d+y,p-d,jn.top);for(let m of[r-d-y,o+d])f(m,p-d,nr,m+y,-.2,jn.top);i(Hi(u),c),i(new Ce(l+2*d,1,d-p),h).position.set((r+o)/2,jn.top-y-3,(p-d)/2)}function vm(i,t){let e=[...i,...t],n=(d,y)=>[...new Set(e.flatMap(m=>[m[d],m[y]]))].sort((m,g)=>m-g),s=n("x0","x1"),r=n("y0","y1"),o=n("z0","z1"),l=s.length-1,a=r.length-1,c=o.length-1,h=new Array(l*a*c).fill(null),u=(d,y,m)=>d<0||y<0||m<0||d>=l||y>=a||m>=c?null:h[d+l*(y+a*m)],f=(d,y)=>{let m=s.indexOf(d.x0),g=s.indexOf(d.x1),_=r.indexOf(d.y0),T=r.indexOf(d.y1),v=o.indexOf(d.z0),I=o.indexOf(d.z1);for(let S=v;S<I;S++)for(let x=_;x<T;x++)for(let M=m;M<g;M++)h[M+l*(x+a*S)]=y};i.forEach(d=>f(d,d.tag)),t.forEach(d=>f(d,null));let p=[];for(let d=0;d<c;d++)for(let y=0;y<a;y++)for(let m=0;m<l;m++){let g=u(m,y,d);if(g===null)continue;let[_,T,v,I,S,x]=[s[m],s[m+1],r[y],r[y+1],o[d],o[d+1]],M=(j,b)=>{u(m+j[0],y+j[1],d+j[2])===null&&p.push({tag:g,dir:j,pts:b})};M([1,0,0],[[T,v,S],[T,I,S],[T,I,x],[T,v,x]]),M([-1,0,0],[[_,I,S],[_,v,S],[_,v,x],[_,I,x]]),M([0,1,0],[[T,I,S],[_,I,S],[_,I,x],[T,I,x]]),M([0,-1,0],[[_,v,S],[T,v,S],[T,v,x],[_,v,x]]),M([0,0,1],[[_,v,x],[T,v,x],[T,I,x],[_,I,x]]),M([0,0,-1],[[_,I,S],[T,I,S],[T,v,S],[_,v,S]])}return p}var Qa=([i,t,e,n],s,r,o)=>({x0:i,y0:t,x1:e,y1:n,z0:s,z1:r,tag:o});function Yf(i){let t=[[0,0,1316,862],[0,862,383.5,Ie.d],[383.5,862,932.5,894],[932.5,862,1316,Ie.d]],e=[...T0.map(([s,r,o,l,a])=>Qa([s,r,o,l],nr,a,"deck")),...t.map(s=>Qa(s,nr,0,"wall")),...Ih.map(s=>Qa(s,0,i,"wall"))],n=[...Rr.map(s=>Qa(s,0,yn,null)),...Kn.map(s=>Qa(s.rect,s.z0,s.z1,null))];return vm(e,n)}var{over:Gn,soffit:pi}=di,Qn=Ie.w,Vn=Ie.d,No=[...Pr,...A0],Xh=No.length,bm=([i,t,e])=>new oe().setRGB(i/255,t/255,e/255,pe);function Mm(i){i.updateWorldMatrix(!0,!1);let t={uOutside:{value:0},uPlanInv:{value:i.matrixWorld.clone().invert()},uLampPos:{value:No.map(n=>new at(n.x,pi,n.y))},uLampCol:{value:No.map(()=>new oe(0,0,0))},uIcicles:{value:0},uSconcePos:{value:Qi.map(n=>new Ke(n.x,n.top-22.1,n.y,n.dir))},uSconceCol:{value:Qi.map(()=>new oe(0,0,0))}};return{uniforms:t,apply:n=>(n.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uPlanInv; varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <project_vertex>",`#include <project_vertex>
          mat4 toPlan = uPlanInv * modelMatrix;
          vPlan = (toPlan * vec4(transformed, 1.0)).xyz; vPlanN = mat3(toPlan) * objectNormal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uOutside, uIcicles; uniform vec3 uLampPos[${Xh}]; uniform vec3 uLampCol[${Xh}];
          uniform vec4 uSconcePos[${Qi.length}]; uniform vec3 uSconceCol[${Qi.length}];
          varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          bool inRecess = vPlan.x > ${(Pn.x0-1).toFixed(1)} && vPlan.x < ${(Pn.x1+1).toFixed(1)} && vPlan.z > ${(Pn.y-20).toFixed(1)};
          bool outer = vPlan.x < 20.0 || vPlan.x > ${(Qn-20).toFixed(1)} || vPlan.z < 20.0 || vPlan.z > ${(Vn-20).toFixed(1)} || inRecess;
          if (uOutside > 0.5 && outer && vPlan.y < ${pi.toFixed(1)}) {
            vec3 n = normalize(vPlanN), sum = vec3(0.0);
            for (int i = 0; i < ${Xh}; i++) {
              vec3 l = uLampPos[i] - vPlan; float d = length(l) + 0.001; l /= d;
              sum += uLampCol[i] * smoothstep(0.70, 0.97, l.y) * max(dot(n, l), 0.0) / (d + 25.0);
            }
            sum *= n.y > 0.5 ? 0.4 : 1.0;          // posadzka tarasu i ganku
            sum += vec3(0.62, 0.8, 1.0) * uIcicles * smoothstep(${(pi-173).toFixed(1)}, ${(pi-8).toFixed(1)}, vPlan.y) * (1.0 - abs(n.y));
            totalEmissiveRadiance += diffuseColor.rgb * sum;
          }
          // kinkiety: świeci tylko mleczny klosz - licem do przodu i w dół, brzegami słabiej na boki; tył i górę zasłania korpus
          if (outer && vPlan.y < ${pi.toFixed(1)}) {
            vec3 n = normalize(vPlanN);
            for (int i = 0; i < ${Qi.length}; i++) {
              vec4 s = uSconcePos[i];
              for (int k = 0; k < 2; k++) {        // dolna, prawie pionowa część klosza i górna, wychylona nad ziemię
                vec3 l = s.xyz + (k == 0 ? vec3(0.0, 9.0, 8.5 * s.w) : vec3(0.0, 18.7, 17.0 * s.w)) - vPlan; float d = length(l) + 0.001; l /= d;
                vec3 face = k == 0 ? vec3(0.0, -0.47, 0.88 * s.w) : vec3(0.0, -0.91, 0.42 * s.w);
                float out1 = max(dot(face, -l), 0.0) + 0.22 * abs(l.x) * smoothstep(0.75, 0.1, -l.y);
                totalEmissiveRadiance += diffuseColor.rgb * uSconceCol[i] * out1 * max(dot(n, l), 0.0) / (d + 25.0) / (1.0 + d * d / 32000.0);
              }
            }
          }
          // jednolita elewacja: bez ostrej krawędzi cienia okapu od słońca i księżyca (cienie we wnętrzu zostają)
          float evenWall = uOutside > 0.5 && outer && abs(vPlanN.y) < 0.5 ? 1.0 : 0.0;
          #define getShadow(a, b, c, d, e, f) max(evenWall, getShadow(a, b, c, d, e, f))`)},n.customProgramCacheKey=()=>"wash",n)}}function Sm({wash:i,oak:t,wallHeight:e}){let n=new ve,s=(D,E,z=!0)=>{let $=new We(D,E);return $.castShadow=$.receiveShadow=z,n.add($),$},r=(D,E,z)=>{let $=document.createElement("canvas");$.width=D,$.height=E,z($.getContext("2d"));let w=new Fn($);return w.colorSpace=pe,w.wrapS=w.wrapT=Rn,w.anisotropy=16,w},o=new ce({color:3488320,roughness:.6}),l=Math.max(di.fascia,e-25),a=Math.tan(Dn.degToRad(di.pitch)),c=Gn+6,h=Vn/2+c,u=l-6*a+1,f=u+h*a,p=[-c,u,-c],d=[Qn+c,u,-c],y=[Qn+c,u,Vn+c],m=[-c,u,Vn+c],g=[-c+h,f,Vn/2],_=[Qn+c-h,f,Vn/2];{let D=r(512,512,gt=>{let pt=11,Mt=()=>(pt=pt*16807%2147483647)/2147483647;for(let ft=0;ft<4;ft++)for(let Q=0;Q<4;Q++){let Z=Q*128,N=ft*128,G=(Mt()-.5)*7,st=gt.createLinearGradient(Z,0,Z+128,0);for(let[et,lt]of[[0,34],[.12,44],[.38,72],[.62,60],[.88,42],[1,32]])st.addColorStop(et,`rgb(${lt+G},${lt+4+G},${lt+10+G})`);gt.fillStyle=st,gt.fillRect(Z,N,128,128);let q=gt.createLinearGradient(0,N,0,N+128);q.addColorStop(0,"rgba(0,0,0,.55)"),q.addColorStop(.16,"rgba(0,0,0,.08)"),q.addColorStop(.85,"rgba(255,255,255,.03)"),q.addColorStop(1,"rgba(255,255,255,.14)"),gt.fillStyle=q,gt.fillRect(Z,N,128,128)}}),E=[],z=[],$=Math.cos(Dn.degToRad(di.pitch)),w=(gt,pt,Mt)=>{for(let ft=1;ft<gt.length-1;ft++)for(let Q of[gt[0],gt[ft],gt[ft+1]])E.push(...Q),z.push(pt(Q)/120,Mt(Q)/$/140)};w([m,y,_,g],gt=>gt[0],gt=>Vn+c-gt[2]),w([d,p,g,_],gt=>gt[0],gt=>gt[2]+c),w([p,m,g],gt=>gt[2],gt=>gt[0]+c),w([y,d,_],gt=>gt[2],gt=>Qn+c-gt[0]);let R=new ke;R.setAttribute("position",new fe(E,3)),R.setAttribute("uv",new fe(z,2)),R.computeVertexNormals(),s(R,new ce({map:D,roughness:.6,side:Ee,shadowSide:Ee}));for(let[gt,pt]of[[g,_],[p,g],[m,g],[d,_],[y,_]]){let Mt=new at(...gt),ft=new at(...pt),Q=Mt.distanceTo(ft),Z=s(new yr(8,Q,4,12),o);Z.position.copy(Mt).add(ft).multiplyScalar(.5),Z.quaternion.setFromUnitVectors(new at(0,1,0),ft.sub(Mt).normalize())}let[U,H,F,W]=di.chimney,K=Math.max(di.chimneyTop,f+15),ht=(gt,pt,Mt,ft)=>s(new Ce(F-U+gt,pt,W-H+gt),ft).position.set((U+F)/2,Mt,(H+W)/2);ht(0,200,K-106,o),ht(8,6,K-3,o)}let T=(D,E)=>{let z=new D;return z.moveTo(-E,-E),z.lineTo(Qn+E,-E),z.lineTo(Qn+E,Vn+E),z.lineTo(-E,Vn+E),z.closePath(),z};{let D=T(be,Gn+2);D.holes.push(T(_n,Gn-.5)),s(new Ue(D,{depth:l-pi+1,bevelEnabled:!1}).rotateX(Math.PI/2),o).position.y=l}{let D=r(500,512,w=>{for(let R=0;R<5;R++)w.drawImage(t,R*37,0,100,256,R*100,0,100,512),w.fillStyle="rgba(60,32,8,.75)",w.fillRect(R*100,0,5,512),w.fillStyle="rgba(255,225,170,.25)",w.fillRect(R*100+5,0,3,512)}),E=new ce({map:D,roughness:.6}),z=(w,R)=>{let U=new Bi(new be(w.map(W=>new zt(...W)))).rotateX(Math.PI/2),H=U.attributes.position,F=U.attributes.uv;for(let W=0;W<H.count;W++){let K=H.getX(W),ht=H.getZ(W);F.setXY(W,(R?ht:K)/50,(R?K:ht)/200)}s(U,E).position.y=pi};z([[-Gn,-Gn],[Qn+Gn,-Gn],[Qn,0],[0,0]],!0),z([[0,Vn],[Pn.x0,Vn],[Pn.x0,Pn.y],[Pn.x1,Pn.y],[Pn.x1,Vn],[Qn,Vn],[Qn+Gn,Vn+Gn],[-Gn,Vn+Gn]],!0),z([[-Gn,-Gn],[0,0],[0,Vn],[-Gn,Vn+Gn]],!1),z([[Qn,0],[Qn+Gn,-Gn],[Qn+Gn,Vn+Gn],[Qn,Vn]],!1),s(new Ge(Qn-8,Pn.y-8).rotateX(Math.PI/2),new ce({color:16052974,roughness:1}),!1).position.set(Qn/2,e-1.5,Pn.y/2)}let v=new oe(10131600),I=new si(new ye(1,1,1,20),new an,Xh),S=new si(new ye(6,6,1,24),o,Pr.length),x=new Be;No.forEach((D,E)=>{let z=E<Pr.length?4.4:2.4;I.setMatrixAt(E,x.makeScale(z,1.6,z).setPosition(D.x,pi-.6,D.y)),I.setColorAt(E,v),E<Pr.length&&S.setMatrixAt(E,x.makeTranslation(D.x,pi-.4,D.y))}),I.frustumCulled=S.frustumCulled=!1,n.add(I,S);let M=r(64,64,D=>{let E=D.createRadialGradient(32,32,0,32,32,32);E.addColorStop(0,"rgba(255,255,255,1)"),E.addColorStop(.18,"rgba(255,255,255,.75)"),E.addColorStop(.45,"rgba(255,255,255,.16)"),E.addColorStop(1,"rgba(255,255,255,0)"),D.fillStyle=E,D.fillRect(0,0,64,64)}),j=1/Math.tan(Dn.degToRad(12)),b=(D,E,z)=>{let $=new ke().setAttribute("position",new fe(D.flat(),3));z&&$.setAttribute("color",new fe(new Float32Array(D.length*3),3));let w=new _r($,new Xs({map:M,size:E*j,vertexColors:!!z,color:z?16777215:14281215,transparent:!0,depthWrite:!1,blending:us}));return w.renderOrder=5,w},P=b(No.map(D=>[D.x,pi-3,D.y]),26,!0);n.add(P);let k=new ve,O=new ve;{let D=5,E=()=>(D=D*16807%2147483647)/2147483647,z=[],$=[],w=[];Nh.forEach((R,U)=>{let H=Nh[(U+1)%Nh.length];z.push(R.x,pi,R.y,H.x,pi,H.y,R.x,pi,R.y,R.x,pi-R.len,R.y);for(let F=5;F<=R.len;F+=5.5)(E()<.1?w:$).push([R.x+E()*2-1,pi-F,R.y+E()*2-1])}),k.add(new ua(new ke().setAttribute("position",new fe(z,3)),new yo({color:12897492,transparent:!0,opacity:.55}))),O.add(b($,7),b(w,17)),k.add(O),n.add(k)}let B=(D,E,z,$)=>{I.setColorAt(D,E?z.clone().lerp(new oe(1,1,1),.55):v),i.uniforms.uLampCol.value[D].copy(z).multiplyScalar(E?$:0);let w=E?z:new oe(0,0,0);P.geometry.attributes.color.setXYZ(D,w.r,w.g,w.b)},A=()=>{I.instanceColor.needsUpdate=!0,P.geometry.attributes.color.needsUpdate=!0},C={season:!1,sople:!1},L=()=>{k.visible=C.season,O.visible=C.sople,i.uniforms.uIcicles.value=C.season&&C.sople?.18:0};return L(),{group:n,set(D,E,z=[255,214,165],$=1){if(D==="sople"){C.sople=E,L();return}No.forEach((w,R)=>{let U=R<Pr.length;(U?w.group!==D:D!=="led_front")||B(R,E,bm(z),(U?190:260)*(.25+.75*$))}),A()},setLeds(D){D.forEach((E,z)=>B(Pr.length+z,Math.max(...E)>6,bm(E),260)),A()},setSeason(D){C.season=D,L()}}}function $f(i,t,e=30){let n=null,s=e;for(let{id:r,rect:[o,l,a,c]}of bi){let h=Math.hypot(Math.max(o-i,0,i-a),Math.max(l-t,0,t-c));h<s&&(s=h,n=r)}return n}var wm=["salon","jadalnia","kuchnia","przedpokoj"];function qh(i){let{rect:t}=bi.find(n=>n.id===i),e=[0,1,2,3].map(n=>{let s=n%2,r=1-s,o=n<2?-1:1,l=bi.filter(c=>c.id!==i&&c.rect[r]<t[r+2]&&c.rect[r+2]>t[r]).map(c=>o*(c.rect[(n+2)%4]-t[n])).filter(c=>c>=0),a=o<0?t[n]:(s?Ie.d:Ie.w)-t[n];return Math.abs(Math.min(32,a,...l))});return{rect:t,walls:e}}function Em(i,t,e,n,s){let r=0,o=1/0,l=null;for(let[a,c,h,u,f]of[[0,e[0],e[2],0,2],[1,e[1],e[3],1,3],[2,0,s,null,null]]){if(Math.abs(t[a])<1e-9){if(i[a]<c||i[a]>h)return!1;continue}let p=t[a]>0,d=((p?c:h)-i[a])/t[a],y=((p?h:c)-i[a])/t[a];r=Math.max(r,d),y<o&&(o=y,l=p?f:u)}return r<o&&(l===null||!n[l])}var ar=at,Tm=["pasek_salon","pasek_rtv","choinka","domki","jadalnia_2","jadalnia_1","kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"];for(let i of["clipping_planes_pars_vertex","clipping_planes_pars_fragment"])De[i]=De[i].replace(/(?<!centroid )varying vec3 vClipPosition/,"centroid varying vec3 vClipPosition");async function Am(i){let t=await new Ea().loadAsync(i);return t.colorSpace=pe,t.anisotropy=16,t}function Rm(i,t){let{wallHeight:e,elevation:n,azimuth:s,labels:r,names:o={},mirror:l,interactive:a,onTap:c,onZoom:h,orientation:u}=t,f=new wh({antialias:!0,alpha:!0});f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.shadowMap.enabled=!0,f.shadowMap.type=Mr,i.appendChild(f.domElement),f.domElement.style.display="block";let p=new xr,d=new ve;d.position.set(-Ie.w/2,0,-Ie.d/2);let y=new ve;y.add(d),l&&(y.scale.x=-1),p.add(y);let m=Mm(d),g={},_={eye:(nt,yt)=>Math.min(1,1/((g[nt]??1)+yt))},T=new Map,v=(nt,yt={})=>{let St=nt+JSON.stringify(yt);return T.has(St)||T.set(St,new ce({color:nt,roughness:.8,...yt})),T.get(St)},I=(nt,yt,St=!0)=>{let Ct=new We(nt,yt);return Ct.castShadow=Ct.receiveShadow=St,d.add(Ct),Ct};{let nt=[],yt=[],St=[],Ct=new oe;for(let{tag:Tt,dir:qt,pts:Nt}of Yf(e)){let $t=Math.max(...Nt.map(jt=>jt[2]));Tt==="deck"?Ct.set(qt[2]>0?11117723:9209727):qt[2]>0&&$t===e?Ct.set(4014924):$t===0&&qt[2]>0?Ct.set(9402979):$t<=0?Ct.set(10130570):Ct.set(15855336);let Vt=[Nt[0],Nt[3],Nt[2],Nt[1]];for(let jt of[0,1,2,0,2,3])nt.push(Vt[jt][0],Vt[jt][2],Vt[jt][1]),yt.push(qt[0],qt[2],qt[1]),St.push(Ct.r,Ct.g,Ct.b)}let Rt=new ke;Rt.setAttribute("position",new fe(nt,3)),Rt.setAttribute("normal",new fe(yt,3)),Rt.setAttribute("color",new fe(St,3)),I(Rt,m.apply(new ce({vertexColors:!0,roughness:.9})))}let S=nt=>{let Rt=document.createElement("canvas");Rt.width=2*525,Rt.height=1750;let Tt=Rt.getContext("2d"),qt=31,Nt=()=>(qt=qt*16807%2147483647)/2147483647;for(let Vt=0;Vt<10;Vt++)for(let jt=0;jt<2;jt++){let te=jt*525,ae=(9-Vt)*175;Tt.save(),Tt.beginPath(),Tt.rect(te,ae,525,175),Tt.clip(),Tt.fillStyle=nt.base,Tt.fillRect(te,ae,525,175);for(let de=0;de<16;de++){Tt.save(),Tt.translate(te+Nt()*525,ae+Nt()*175),Tt.scale(525*(.08+Nt()*.2),175*(.15+Nt()*.35));let ge=Tt.createRadialGradient(0,0,0,0,0,1),we=Nt()<.5?"120,114,108":"230,227,222";ge.addColorStop(0,`rgba(${we},.16)`),ge.addColorStop(1,`rgba(${we},0)`),Tt.fillStyle=ge,Tt.fillRect(-1,-1,2,2),Tt.restore()}if(nt.waves==="all"||Vt>=4&&Vt<7)for(let de=0;de<9;de++){let ge=ae+(de+.5)*175/9,we=3+Nt()*4,Ze=Nt()*6;for(let[ze,mn]of[[0,"rgba(95,89,83,.28)"],[4,"rgba(255,253,248,.3)"]]){Tt.beginPath();for(let Oe=0;Oe<=525;Oe+=15)Tt.lineTo(te+Oe,ge+ze+Math.sin(Oe/60+Ze)*we+Math.sin(Oe/23+Ze*2)*1.5);Tt.strokeStyle=mn,Tt.lineWidth=3,Tt.stroke()}}Tt.restore()}Tt.fillStyle=nt.joint;for(let Vt=0;Vt<=10;Vt++)Tt.fillRect(0,Vt*175-2,2*525,4);for(let Vt=0;Vt<=2;Vt++)Tt.fillRect(Vt*525-2,0,4,1750);let $t=new Fn(Rt);return $t.colorSpace=pe,$t.wrapS=$t.wrapT=Rn,$t.anisotropy=8,$t},x=nt=>new ce({map:S(nt),roughness:.45,side:Ee}),M=x({base:"#dedbd6",joint:"#6f6962"}),j=x({base:"#aba7a2",joint:"#7c7771",waves:"all"}),b=({room:nt,n:yt,at:St,span:[Ct,Rt],joint:Tt,door:qt,z:[Nt,$t]=[0,e-.2],zJoint:Vt=0},jt)=>{let te=yt==="n"||yt==="s",ae=yt==="s"||yt==="e"?1:-1,de=qt?[[qt[1],Nt],[Rt,Nt],[Rt,$t],[Ct,$t],[Ct,yn],[qt[1],yn]]:[[Ct,Nt],[Rt,Nt],[Rt,$t],[Ct,$t]],ge=new Bi(new be(de.map(([Te,en])=>new zt(Te,en)))),{position:we,uv:Ze,normal:ze}=ge.attributes,mn=St+ae*.4;for(let Te=0;Te<we.count;Te++){let en=we.getX(Te),je=we.getY(Te);Ze.setXY(Te,(en-Tt)/150,(je-Vt)/250),te?(we.setXYZ(Te,en,je,mn),ze.setXYZ(Te,0,0,ae)):(we.setXYZ(Te,mn,je,en),ze.setXYZ(Te,ae,0,0))}let Oe=I(ge,jt,!1);return Oe.receiveShadow=!0,Oe.userData.tap=["surface",nt],{m:Oe,wall:[te?1:0,St]}};for(let nt of w0){let{m:yt,wall:St}=b(nt,M);yt.userData.wall=St}let P=[M,j];{let{room:nt,rect:[yt,St,Ct,Rt],h:Tt}=qa,qt=I(new Ce(Ct-yt,Tt,Rt-St),v(10131089));qt.position.set((yt+Ct)/2,Tt/2,(St+Rt)/2),qt.userData.tap=["surface",nt],b({room:nt,n:"w",at:yt,span:[St,Rt],joint:Rt-75,z:[0,Tt],zJoint:Tt},j),b({room:nt,n:"s",at:Rt,span:[yt,Ct],joint:yt,z:[0,Tt],zJoint:Tt},j);let Nt=j.clone();Nt.color.setScalar(.8);let $t=new Ge(Ct-yt,Rt-St).rotateX(-Math.PI/2).translate((yt+Ct)/2,Tt+.1,(St+Rt)/2);for(let te=0,ae=$t.attributes.position;te<ae.count;te++)$t.attributes.uv.setXY(te,(ae.getZ(te)-(Rt-75))/150,(ae.getX(te)-yt+3)/250);P.push(Nt);let Vt=I($t,Nt,!1);Vt.receiveShadow=!0,Vt.userData.tap=["surface",nt],I(new Ce(1.2,1.2,Rt-St),new ce({color:14210252,roughness:.35,metalness:.3})).position.set(yt,Tt,(St+Rt)/2)}let k=C0({root:d,mat:v,wallHeight:e,ambient:_,surfaces:P}),O={gres:{seed:41,tones:["#a8a29e","#a19b97","#aea9a5","#9b9591","#a6a19e"],dark:"98,90,85",light:"205,201,197",grain:["#776d66","#dbd6d0"],knots:.25,joint:"#2c2322",jointPx:6},panel:{seed:97,tones:["#c1bfbb","#bab8b5","#c8c6c2","#b5b3b0","#bebcb8"],dark:"112,111,111",light:"224,224,222",grain:["#86837f","#e5e3df"],fine:380,knots:.55,joint:"#3b3a3b",jointPx:4}},B=240,A=nt=>{let St=2048/B,Ct=document.createElement("canvas");Ct.width=Ct.height=2048;let Rt=Ct.getContext("2d"),Tt=nt.seed,qt=()=>(Tt=Tt*16807%2147483647)/2147483647,Nt=20*St,$t=120*St,Vt=nt.tones,jt=document.createElement("canvas");jt.width=Math.ceil(Nt),jt.height=Math.ceil($t);let te=jt.getContext("2d");for(let ae=0;ae<12;ae++)for(let de=0;de<2;de++){te.globalAlpha=1,te.fillStyle=Vt[Math.floor(qt()*Vt.length)],te.fillRect(0,0,Nt,$t);for(let we=0;we<9;we++){let Ze=qt()*Nt,ze=qt()*$t,mn=Nt*(.08+qt()*.2),Oe=$t*(.12+qt()*.3);te.save(),te.translate(Ze,ze),te.scale(mn,Oe);let Te=te.createRadialGradient(0,0,0,0,0,1),en=qt()<.62;Te.addColorStop(0,`rgba(${en?nt.dark:nt.light},.22)`),Te.addColorStop(1,`rgba(${en?nt.dark:nt.light},0)`),te.fillStyle=Te,te.fillRect(-1,-1,2,2),te.restore()}for(let we=0;we<(nt.fine||170);we++){let Ze=qt()*Nt,ze=qt()*$t,mn=$t*(.05+qt()*.3),Oe=qt()*6-3;te.globalAlpha=.08+qt()*.18,te.strokeStyle=nt.grain[qt()<.7?0:1],te.lineWidth=.6+qt()*1.1,te.beginPath(),te.moveTo(Ze,ze),te.quadraticCurveTo(Ze+Oe,ze+mn/2,Ze,ze+mn),te.stroke()}if(qt()<nt.knots){let we=Nt*(.25+qt()*.5),Ze=$t*(.1+qt()*.8);for(let ze=4;ze>0;ze--)te.globalAlpha=.08,te.fillStyle="#5d524b",te.beginPath(),te.ellipse(we,Ze,ze*2.2,ze*5,0,0,7),te.fill()}let ge=(ae%2*40+de*120)*St;for(let we of[ge,ge-2048])Rt.drawImage(jt,ae*Nt,we),Rt.fillStyle=nt.joint,Rt.fillRect(ae*Nt,we-nt.jointPx/2,Nt,nt.jointPx)}Rt.fillStyle=nt.joint;for(let ae=0;ae<=12;ae++)Rt.fillRect(ae*Nt-nt.jointPx/2,0,nt.jointPx,2048);return Ct},C={marmur:{seed:23,origin:[804,852],base:["#e9e5e0","#e6e2dd","#ebe8e3"],joint:"#6b645c",jointPx:5},beton:{seed:61,origin:[600,804],base:["#b4afa9","#b1aca6","#b7b2ac"],joint:"#4d4843",jointPx:5},jasny:{seed:13,origin:[152,312],base:["#d8d2c9","#d5cfc6","#dbd5cc"],joint:"#5a5048",jointPx:5},bialy:{seed:7,origin:[872,675.5],base:["#e8e5e0"],joint:"#4a3a30",jointPx:5}},L=(nt,yt)=>{let Rt=document.createElement("canvas");Rt.width=Rt.height=2048;let Tt=Rt.getContext("2d"),qt=yt.seed,Nt=()=>(qt=qt*16807%2147483647)/2147483647,$t=(jt,te,ae,de,ge,we)=>{Tt.save(),Tt.translate(jt,te),Tt.scale(ae,de);let Ze=Tt.createRadialGradient(0,0,0,0,0,1);Ze.addColorStop(0,`rgba(${ge},${we})`),Ze.addColorStop(1,`rgba(${ge},0)`),Tt.fillStyle=Ze,Tt.fillRect(-1,-1,2,2),Tt.restore()},Vt=(jt,te,ae,de,ge)=>{let we=ae,Ze=[],ze=[],mn=Math.ceil(de/9);for(let Oe=0;Oe<=mn;Oe++){let Te=Math.sin(Math.PI*Oe/mn),en=ge*Te*(.35+Nt()*.65)+.6;ae+=(Nt()-.5)*.7+(we-ae)*.25,jt+=Math.cos(ae)*9,te+=Math.sin(ae)*9;let je=-Math.sin(ae),gn=Math.cos(ae);Ze.push([jt+je*en,te+gn*en]),ze.unshift([jt-je*en*.6,te-gn*en*.6])}Tt.beginPath(),[...Ze,...ze].forEach(([Oe,Te],en)=>en?Tt.lineTo(Oe,Te):Tt.moveTo(Oe,Te)),Tt.closePath(),Tt.fillStyle="rgba(168,154,142,.55)",Tt.fill(),Tt.beginPath(),Ze.forEach(([Oe,Te],en)=>en?Tt.lineTo(Oe,Te):Tt.moveTo(Oe,Te)),Tt.strokeStyle="rgba(128,108,94,.6)",Tt.lineWidth=1.8,Tt.stroke()};for(let jt=0;jt<4;jt++)for(let te=0;te<4;te++){let ae=jt*512,de=te*512;if(Tt.save(),Tt.beginPath(),Tt.rect(ae,de,512,512),Tt.clip(),Tt.fillStyle=yt.base[Math.floor(Nt()*yt.base.length)],Tt.fillRect(ae,de,512,512),nt==="marmur"){let ge=(Nt()<.7?.95:2.2)+(Nt()-.5)*.4;Vt(ae+Nt()*512*.45,de-10,ge,512*(.8+Nt()*.6),13),Nt()<.75&&Vt(ae+Nt()*512,de+Nt()*512*.4,ge+.3,512*(.4+Nt()*.5),7);for(let we=0;we<2;we++)Vt(ae+Nt()*512,de+Nt()*512,ge-.8+Nt(),512*(.2+Nt()*.4),1.5)}else if(nt==="beton"){for(let ge=0;ge<26;ge++)$t(ae+Nt()*512,de+Nt()*512,512*(.08+Nt()*.25),512*(.06+Nt()*.18),Nt()<.5?"128,119,110":"214,208,199",.09);Tt.fillStyle="rgba(96,88,80,.22)";for(let ge=0;ge<160;ge++)Tt.fillRect(ae+Nt()*512,de+Nt()*512,1.5,1.5)}Tt.restore()}Tt.fillStyle=yt.joint;for(let jt=0;jt<=4;jt++)Tt.fillRect(jt*512-yt.jointPx/2,0,yt.jointPx,2048),Tt.fillRect(0,jt*512-yt.jointPx/2,2048,yt.jointPx);return Rt},D=nt=>{let yt=new Fn(O[nt]?A(O[nt]):L(nt,C[nt]));return yt.colorSpace=pe,yt.wrapS=yt.wrapT=Rn,yt.anisotropy=8,yt},E=Object.fromEntries([...Object.keys(O),...Object.keys(C)].map(nt=>[nt,D(nt)])),z=new Map;for(let nt of bi){let[yt,St,Ct,Rt]=nt.rect,qt=[nt.poly||[[yt,St],[Ct,St],[Ct,Rt],[yt,Rt]],...(nt.progi||[]).map(([we,Ze,ze,mn])=>[[we,Ze],[ze,Ze],[ze,mn],[we,mn]])],Nt=new Bi(qt.map(we=>new be(we.map(([Ze,ze])=>new zt(Ze,-ze))))).rotateX(-Math.PI/2),$t=Nt.attributes.uv,Vt=Nt.attributes.position,jt=B,[te,ae]=C[nt.floor]?.origin||[0,0];for(let we=0;we<$t.count;we++)$t.setXY(we,(Vt.getX(we)-te)/jt,(Vt.getZ(we)-ae)/jt);let de=new ce({map:E[nt.floor],roughness:.85}),ge=I(Nt,de,!1);ge.receiveShadow=!0,ge.position.y=.3,ge.userData.tap=["surface",nt.id],z.set(nt.id,ge),nt.id==="wc"&&P.push(ge.material),r&&d.add(Mt(o[nt.id]||nt.name,...nt.label||[(yt+Ct)/2,(St+Rt)/2]))}let $=L0({root:d,mat:v,wallHeight:e,ambient:_,floor:z.get("sypialnia").material}),w=U0({root:d,mat:v,wallHeight:e,ambient:_,floor:z.get("pokoj_pn").material}),R=O0({root:d,mat:v,wallHeight:e,ambient:_,floor:z.get("pokoj_pd").material}),U=F0({root:d,mat:v,wallHeight:e,ambient:_,floor:z.get("lazienka").material}),H=B0({root:d,mat:v,wallHeight:e,ambient:_,floor:z.get("wiatrolap").material}),F=z0({root:d,mat:v,wallHeight:e,ambient:_,floor:z.get("garderoba").material}),W=k0({root:d,mat:v,wallHeight:e,floor:z.get("spizarnia").material}),K=W0({root:d,mat:v,wallHeight:e,floor:z.get("kotlownia").material}),ht=em({root:d,mat:v,wallHeight:e,ambient:_,floors:["salon","jadalnia","kuchnia","przedpokoj"].map(nt=>z.get(nt).material)});_m(I,m),ym(I,m);let gt=om(d,m),pt=()=>{k.refreshShadows(),$.refreshShadows(),w.refreshShadows(),R.refreshShadows(),U.refreshShadows(),H.refreshShadows(),F.refreshShadows(),ht.refreshShadows()};function Mt(nt,yt,St){let Ct=document.createElement("canvas"),Rt=Ct.getContext("2d"),Tt="600 40px system-ui, sans-serif";Rt.font=Tt,Ct.width=Math.ceil(Rt.measureText(nt).width)+36,Ct.height=60,Rt.font=Tt,Rt.fillStyle="rgba(25,30,38,.72)",Rt.beginPath(),Rt.roundRect(0,0,Ct.width,60,30),Rt.fill(),Rt.fillStyle="#fff",Rt.textAlign="center",Rt.textBaseline="middle",Rt.fillText(nt,Ct.width/2,32);let qt=new Fn(Ct);qt.colorSpace=pe;let Nt=new ha(new xo({map:qt,depthTest:!1}));return Nt.position.set(yt,e,St),Nt.scale.set(Ct.width*.42,Ct.height*.42,1),Nt.renderOrder=10,Nt}let ft=(nt,yt)=>{let St=document.createElement("canvas");St.width=St.height=256;let Ct=St.getContext("2d");Ct.fillStyle=nt,Ct.fillRect(0,0,256,256);let Rt=7,Tt=()=>(Rt=Rt*16807%2147483647)/2147483647;for(let qt=0;qt<90;qt++){let Nt=Tt()*256,$t=.6+Tt()*2.2,Vt=Tt()*6-3;Ct.strokeStyle=yt[qt%yt.length],Ct.lineWidth=$t,Ct.globalAlpha=.25+Tt()*.5,Ct.beginPath(),Ct.moveTo(Nt,0),Ct.bezierCurveTo(Nt+Vt,80,Nt-Vt,170,Nt,256),Ct.stroke()}return St},Q=(nt,yt)=>{let St=new Fn(nt);return St.colorSpace=pe,St.wrapS=St.wrapT=Rn,St.repeat.set(...yt),new ce({map:St,roughness:.6})},Z=ft("#b57d35",["#8a5418","#d29c4e","#70420f"]),N=(()=>{let yt=document.createElement("canvas");yt.width=yt.height=1024;let St=yt.getContext("2d");St.fillStyle="#d8d8d6",St.fillRect(0,0,1024,1024);let Ct=11,Rt=()=>(Ct=Ct*16807%2147483647)/2147483647,Tt=qt=>{for(let Nt of[-1024,0,1024])St.save(),St.translate(Nt,0),qt(),St.restore()};for(let qt=0;qt<46;qt++){let Nt=Rt()*1024,$t=14+Rt()*60,Vt=Rt()<.5,jt=.12+Rt()*.2;Tt(()=>{let te=St.createLinearGradient(Nt-$t,0,Nt+$t,0),ae=Vt?"188,188,186":"236,236,234";te.addColorStop(0,`rgba(${ae},0)`),te.addColorStop(.5,`rgba(${ae},${jt*2})`),te.addColorStop(1,`rgba(${ae},0)`),St.fillStyle=te,St.fillRect(Nt-$t,0,2*$t,1024)})}for(let qt=0;qt<2600;qt++){let Nt=Rt()*1024,$t=Rt()*1024,Vt=60+Rt()*260,jt=(Rt()-.35)*Vt*.09,te=(Rt()-.5)*7,ae=Rt();St.strokeStyle=ae<.55?"rgb(182,182,180)":ae<.6?"rgb(150,150,149)":"rgb(238,238,236)",St.globalAlpha=.1+Rt()*.22,St.lineWidth=.8+Rt()*1.4;for(let de of[0,-1024])Tt(()=>{St.beginPath(),St.moveTo(Nt,$t+de),St.quadraticCurveTo(Nt+jt/2+te,$t+de+Vt/2,Nt+jt,$t+de+Vt),St.stroke()})}St.strokeStyle="rgb(160,160,161)",St.lineWidth=1;for(let qt=0;qt<70;qt++){let Nt=Rt()*1024,$t=Rt()*1024,Vt=8+Rt()*22;for(let jt=0;jt<Vt;jt++){let te=Nt+(Rt()-.5)*20,ae=($t+jt*14+Rt()*10)%1024;St.globalAlpha=.12+Rt()*.2,St.beginPath(),St.moveTo(te,ae),St.lineTo(te,ae+4+Rt()*9),St.stroke()}}return yt})(),G=m.apply(Q(Z,[1/90,1/90])),st=m.apply(Q(Z,[1,1])),q=Q(N,[1/100,1/100]),et=v(11842480,{metalness:.15,roughness:.4}),lt=(nt,yt,St,Ct,Rt,Tt,qt,Nt)=>{let $t=new be;$t.moveTo(yt,0),$t.lineTo(yt,yn),$t.lineTo(St,yn),$t.lineTo(St,0),$t.lineTo(Rt,0),$t.lineTo(Rt,yn-5),$t.lineTo(Ct,yn-5),$t.lineTo(Ct,0),$t.closePath();let Vt=new Ue($t,{depth:qt-Tt,bevelEnabled:!1}),jt=I(Vt,Nt);nt?jt.position.z=Tt:(jt.rotation.y=-Math.PI/2,jt.position.x=qt)},xt=(nt,yt,St,Ct,Rt,Tt,qt)=>{let Nt=new be,$t=5,Vt=yn+$t;Nt.moveTo(yt-$t,0),Nt.lineTo(yt-$t,Vt),Nt.lineTo(St+$t,Vt),Nt.lineTo(St+$t,0),Nt.lineTo(Rt,0),Nt.lineTo(Rt,yn-5),Nt.lineTo(Ct,yn-5),Nt.lineTo(Ct,0),Nt.closePath();let jt=I(new Ue(Nt,{depth:1.2,bevelEnabled:!1}),q),te=qt>0?Tt:Tt-1.2;jt.userData.wall=[nt?1:0,Tt],nt?jt.position.z=te:(jt.rotation.y=-Math.PI/2,jt.position.x=te+1.2)},mt=yn-6,tt=.161,Ht=[.068,.911],Pt=[[.183,.21],[.331,.357],[.477,.502],[.624,.652],[.769,.797]],Lt=new ce({color:15923450,emissive:14675698,emissiveIntensity:.32,transparent:!0,opacity:.9,roughness:.3}),Ft=nt=>{let Ct=document.createElement("canvas");Ct.width=768,Ct.height=1920;let Rt=Ct.getContext("2d"),Tt=tt*768,qt=N.width,Nt=[0,Ht[0],...Pt.map(([Vt,jt])=>(Vt+jt)/2),Ht[1],1].map(Vt=>Vt*1920);for(let Vt=0;Vt+1<Nt.length;Vt++){let jt=Nt[Vt+1]-Nt[Vt];Rt.save(),Rt.translate(0,Nt[Vt+1]),Rt.rotate(-Math.PI/2),Rt.drawImage(N,Vt*311%(qt-jt),0,jt,qt,0,0,jt,768*1.3),Rt.restore()}[0,768-Tt].forEach((Vt,jt)=>{for(let te=0;te<1920;te+=qt)Rt.drawImage(N,90+jt*480,0,Tt,qt,Vt,te,Tt,qt)});let $t=(Vt,jt=.6,te=3)=>{Rt.fillStyle=`rgba(112,112,114,${jt})`,Rt.fillRect(Tt,Vt,768-2*Tt,te)};for(let Vt of Ht)$t(Vt*1920);return Rt.fillStyle="rgba(112,112,114,.75)",Rt.fillRect(Tt-1,0,3,1920),Rt.fillRect(768-Tt-2,0,3,1920),Pt.slice(nt).forEach(([Vt,jt])=>{Rt.fillStyle="rgba(96,96,98,.08)",Rt.fillRect(Tt,Vt*1920,768-2*Tt,(jt-Vt)*1920),$t(Vt*1920,.65,3),$t(jt*1920,.65,3)}),Ct},Yt=new Map,Wt=(nt,yt)=>{let St=new ve,Ct=new be,Rt=tt*nt;Ct.moveTo(0,0),Ct.lineTo(nt,0),Ct.lineTo(nt,mt),Ct.lineTo(0,mt),Ct.closePath();for(let[qt,Nt]of Pt.slice(0,yt)){let $t=mt*(1-qt),Vt=mt*(1-Nt),jt=new _n;jt.moveTo(Rt,Vt),jt.lineTo(Rt,$t),jt.lineTo(nt-Rt,$t),jt.lineTo(nt-Rt,Vt),jt.closePath(),Ct.holes.push(jt);let te=new We(new Ce(nt-2*Rt,$t-Vt,1.2),Lt);te.position.set(nt/2,(Vt+$t)/2,0),St.add(te)}Yt.has(yt)||Yt.set(yt,Ft(yt));let Tt=new We(new Ue(Ct,{depth:4,bevelEnabled:!1}).translate(0,0,-2),Q(Yt.get(yt),[1/nt,1/mt]));return Tt.material.map.anisotropy=8,Tt.castShadow=Tt.receiveShadow=!0,St.add(Tt),St},Jt=(nt,yt,St)=>(nt.userData.tap=[yt,St],nt),it=new Map;for(let nt of Cr){let yt=nt.closed[0]!==0,[St,Ct]=nt.hinge,Rt=Rr.find(([Oe,Te,en,je])=>St>=Oe&&St<=en&&Ct>=Te&&Ct<=je),Tt=yt?St:Ct,qt=Tt+(yt?nt.closed[0]:nt.closed[1])*nt.w,Nt=yt?Ct:St,$t=-(yt?nt.swing[1]:nt.swing[0]),Vt=yt?Rt[3]-Rt[1]:Rt[2]-Rt[0],jt=nt.exterior?12:Vt,[te,ae]=[Nt,Nt+$t*jt].sort((Oe,Te)=>Oe-Te),[de,ge]=yt?[Rt[0],Rt[2]]:[Rt[1],Rt[3]];if(lt(yt,de,ge,Math.min(Tt,qt),Math.max(Tt,qt),te,ae,nt.exterior?v(3093559):q),!nt.exterior)for(let[Oe,Te]of[[te,-1],[ae,1]])xt(yt,de,ge,Math.min(Tt,qt),Math.max(Tt,qt),Oe,Te);let we=Jt(new ve,"door",nt.id);we.position.set(St,0,Ct),we.userData.wall=[yt?1:0,Nt],d.add(we);let Ze=Math.atan2(-nt.closed[1],nt.closed[0]),ze=-Math.sign(Math.sin(Ze)*nt.swing[0]+Math.cos(Ze)*nt.swing[1]),mn=(Oe,Te,en,je,gn)=>{let En=new We(Oe,Te);En.position.set(en,je,gn),En.castShadow=En.receiveShadow=!0,we.add(En)};if(nt.exterior){mn(new Ce(nt.w,mt,4),v(3685954),nt.w/2,mt/2+.8,ze*2);let Oe=(je,gn,En)=>mn(new Ue(new be(je.map(Or=>new zt(...Or))),{depth:gn,bevelEnabled:!1}).translate(0,0,-gn/2),En,0,0,ze*2),Te=je=>30+22*((je-98)/68)**2,en=18;for(let[je,gn]of[[30,58],[63,93],[99,129],[136,166]])for(let[En,Or,Ho]of[[0,4.8,v(12894909,{roughness:.4})],[3.2,5.2,v(11123910,{roughness:.12})]])Oe([[Te(je)+En,je+En],[Te(je)+en-En,je+En],[Te(gn)+en-En,gn-En],[Te(gn)+En,gn-En]],Or,Ho)}else{let Oe=Wt(nt.w,nt.glass);Oe.position.set(0,.8,ze*2),we.add(Oe)}for(let Oe of[-1,1]){let Te=ze*2+Oe*2.4;mn(new Ce(5,5,.8),et,nt.w-6,105,Te),mn(new Ce(5,5,.8),et,nt.w-6,98,Te),mn(new Ce(1.6,1.6,4),et,nt.w-6,105,Te+Oe*2),mn(new Ce(13,1.6,1.4),et,nt.w-11.7,105,Te+Oe*4)}it.set(nt.id,Oe=>{let Te=Dn.degToRad(Oe),en=nt.closed[0]*Math.cos(Te)+nt.swing[0]*Math.sin(Te),je=nt.closed[1]*Math.cos(Te)+nt.swing[1]*Math.sin(Te);we.rotation.y=Math.atan2(-je,en)})}{let nt=sr,yt=Wt(nt.y1-nt.y0,nt.glass),St=(nt.y1-nt.y0)/2;yt.rotation.y=-Math.PI/2,d.add(yt);let Ct=new ve;d.add(Ct);let Rt=(Vt,jt,te)=>{let ae=new We(new ye(Vt,Vt,jt,28).rotateZ(Math.PI/2),te);return Ct.add(ae),ae};Rt(2.9,4.5,et),Rt(2.2,4.7,v(3816253,{roughness:.5}));for(let Vt of[-1,1])Rt(2.2,.2,et).position.set(Vt*2.36,0,0),Ct.children.at(-1).scale.z=.35;let Tt=nt.y1-nt.y0+nt.travel+6,qt=Q(N,[.13,Tt/100]);qt.map.center.set(.5,.5),qt.map.rotation=Math.PI/2;let Nt=I(new Ce(7.5,13,Tt),qt);Nt.position.set(nt.x+.2,yn+1,(nt.y0+nt.y1-nt.travel)/2),Jt(yt,"door",nt.id),yt.userData.wall=Ct.userData.wall=Nt.userData.wall=[0,nt.x];let $t=[-1,1].map(Vt=>[Vt,I(new Ce(1.5,16,4),et)]);for(let[,Vt]of $t)Vt.userData.wall=[0,nt.x];it.set(nt.id,Vt=>{let jt=(nt.y0+nt.y1)/2-Vt*nt.travel;yt.position.set(nt.x+1.8,4,jt-St);for(let[te,ae]of $t)ae.position.set(nt.x-.7,yn-1,jt+te*28);Ct.position.set(nt.x+1.8,103,jt+St-6)})}let V=new ce({color:10474741,transparent:!0,opacity:.32,roughness:.1,depthWrite:!1}),ot=v(15921388,{roughness:.4}),X=(nt,yt,St,Ct,Rt=[[St,nt-St]])=>{let Tt=new be;Tt.moveTo(0,0),Tt.lineTo(nt,0),Tt.lineTo(nt,yt),Tt.lineTo(0,yt),Tt.closePath();for(let[Nt,$t]of Rt){let Vt=new _n;Vt.moveTo(Nt,St),Vt.lineTo(Nt,yt-St),Vt.lineTo($t,yt-St),Vt.lineTo($t,St),Vt.closePath(),Tt.holes.push(Vt)}let qt=new We(new Ue(Tt,{depth:Ct,bevelEnabled:!1}).translate(0,0,-Ct/2),G);return qt.castShadow=qt.receiveShadow=!0,qt},J=(nt,yt)=>{let St=new We(new Ge(nt,yt),V);return St.position.set(nt/2,yt/2,0),St},dt=(nt,yt,St,Ct,Rt,Tt,qt,Nt)=>{let $t=new We(new Ce(yt,St,Ct),Nt);return $t.position.set(Rt,Tt,qt),$t.castShadow=$t.receiveShadow=!0,nt.add($t),$t},ut=(()=>{let nt=document.createElement("canvas");nt.width=256,nt.height=32;let yt=nt.getContext("2d");return yt.drawImage(Z,0,0,256,256,0,0,256,32),yt.fillStyle="rgba(255,230,180,.35)",yt.fillRect(0,2,256,5),yt.fillStyle="rgba(50,25,0,.55)",yt.fillRect(0,26,256,6),nt})();for(let nt of Kn){let[yt,St,Ct,Rt]=nt.rect,Tt=nt.outer==="n"||nt.outer==="s",qt=Tt?Ct-yt:Rt-St,Nt=nt.z1-nt.z0,$t=Jt(new ve,"shutter",nt.id),[Vt,jt,te]={n:[yt,St,0],s:[Ct,Rt,Math.PI],e:[Ct,St,-Math.PI/2],w:[yt,Rt,Math.PI/2]}[nt.outer];$t.position.set(Vt,nt.z0,jt),$t.rotation.y=te,$t.userData.wall=Tt?[1,St]:[0,yt],d.add($t);let ae=nt.outer==="s"||nt.outer==="w",de=nt.sashes.length,ge=qt/de,we=nt.sashes.map((je,gn)=>[gn*ge,(gn+1)*ge]),Ze=X(qt,Nt,6,7,we.map(([je,gn],En)=>[je+(En?3:6),gn-(En<de-1?3:6)]));Ze.position.z=nt.depth,$t.add(Ze),nt.sashes.forEach((je,gn)=>{let[En,Or]=we[ae?de-1-gn:gn],Ho=En+(En===0?4:1),ad=Or-(Or===qt?4:1),ol=ad-Ho,al=Nt-8;if(!je){let ll=J(ol,al);ll.position.set((Ho+ad)/2,Nt/2,nt.depth),$t.add(ll);return}let Go=Jt(new ve,"window",je);Go.position.set(Ho,4,nt.depth+(nt.psk?7.5:4.5));let wg=X(ol,al,nt.psk?8:7,5);Go.add(wg,J(ol,al));let Eg=En===0&&de>1?ol-3.5:3.5;dt(Go,2,12,2.5,Eg,Math.min(al*.45,100),4,et),$t.add(Go),it.set(`okno:${je}`,ll=>{Go.rotation.x=Dn.degToRad(ll)})});let ze=Math.min(17,Nt*.22),mn=nt.depth-4.5,Oe=Jt(new ve,"shutter",nt.id);dt(Oe,qt,ze,mn,qt/2,Nt-ze/2,mn/2,st);for(let je of[2,qt-2])dt(Oe,4,Nt-ze,5,je,(Nt-ze)/2,6,st);let Te=new Fn(ut);Te.colorSpace=pe,Te.wrapS=Te.wrapT=Rn;let en=dt(Oe,qt-6,1,2,qt/2,0,6,m.apply(new ce({map:Te,roughness:.6})));if($t.add(Oe),it.set(`roleta:${nt.id}`,je=>{let gn=Math.max(0,Math.min(1,je))*(Nt-ze);en.visible=gn>.5,en.scale.y=Math.max(gn,.5),en.position.y=Nt-ze-gn/2,Te.repeat.set(1,gn/5.5)}),nt.z0>0&&nt.id!=="kuchnia"){let je=Tt?Rt-St:Ct-yt;dt($t,qt+8,3,14,qt/2,1.5,je+2,nt.id.startsWith("pokoj_")||nt.id==="kotlownia"?st:ot)}}let ct=new Ta(16777215,10131087,1.9);p.add(ct);let _t=new wo(16774374,1.15);_t.position.set(-600,1400,700),_t.castShadow=!0,_t.shadow.mapSize.set(2048,2048),Object.assign(_t.shadow.camera,{left:-950,right:950,top:950,bottom:-950,near:200,far:3200}),_t.shadow.bias=-4e-4,_t.shadow.normalBias=1.2,p.add(_t);let vt=new wo(16777215,.75);vt.position.set(-350,1400,500),p.add(vt);{let yt=[[2,2],[Ie.w-2,2],[Ie.w-2,Ie.d-2],[932.5,Ie.d-2],[932.5,892],[383.5,892],[383.5,Ie.d-2],[2,Ie.d-2]],St=new We(new Bi(new be(yt.map(([Ct,Rt])=>new zt(Ct,-Rt)))).rotateX(-Math.PI/2),new an({colorWrite:!1,depthWrite:!1,side:Ee}));if(St.position.set(-Ie.w/2,e-.8,-Ie.d/2),l&&(St.scale.x=-1,St.position.x*=-1),St.castShadow=!0,p.add(St),u!==void 0){let Ct=di.over,Rt=new be([[-Ct,-Ct],[Ie.w+Ct,-Ct],[Ie.w+Ct,Ie.d+Ct],[-Ct,Ie.d+Ct]].map(([$t,Vt])=>new zt($t,-Vt)));Rt.holes.push(new _n(yt.map(([$t,Vt])=>new zt($t,-Vt))));let Tt=new We(new Bi(Rt).rotateX(-Math.PI/2),St.material);Tt.position.copy(St.position).setY(di.soffit),Tt.scale.copy(St.scale),Tt.castShadow=!0;let qt=[];for(let{dir:$t,pts:Vt}of Yf(e)){let[jt,te]=[0,1].map(ge=>(Vt[0][ge]+Vt[2][ge])/2),ae=[jt+$t[0]*5,te+$t[1]*5];if(!$t[2]&&Vt.some(ge=>ge[2]>0)&&(ae[0]<0||ae[1]<0||ae[0]>Ie.w||ae[1]>Ie.d||ae[0]>383.5&&ae[0]<932.5&&ae[1]>894))for(let ge of[0,1,2,0,2,3])qt.push(Vt[ge][0]-$t[0]*4,Vt[ge][2],Vt[ge][1]-$t[1]*4)}let Nt=new We(new ke().setAttribute("position",new fe(qt,3)),St.material);Nt.position.copy(St.position).setY(0),Nt.scale.copy(St.scale),Nt.castShadow=!0,p.add(Tt,Nt)}}let It=new ni(24,1,100,2e4),rt=[];for(let nt of[-Ie.w/2,Ie.w/2])for(let yt of[-Ie.d/2-260,Ie.d/2+120])for(let St of[-47,e])rt.push(new ar(nt,St,yt));let bt=[];{let nt=Ie.w/2+di.over+5,yt=Ie.d/2+di.over+5;for(let St of[-nt,nt])for(let Ct of[-yt,yt])for(let Rt of[-47,di.fascia])bt.push(new ar(St,Rt,Ct));for(let St of[-190,190])bt.push(new ar(St,627,0))}let Dt=!1,Gt=!1,At=new ar(0,0,-50),Zt=3e3,Qt=(nt,yt)=>{let St=Dn.degToRad(nt),Ct=Dn.degToRad(yt);It.position.set(Math.sin(Ct)*Math.cos(St),Math.sin(St),Math.cos(Ct)*Math.cos(St)).multiplyScalar(Zt).add(At),It.lookAt(At),It.updateMatrixWorld()},kt=50,ee=nt=>{let[yt,St,Ct,Rt]=Kt.rect,Tt=[];for(let qt of[yt,Ct])for(let Nt of[St,Rt])for(let $t of[0,e])Tt.push(d.localToWorld(new ar(qt,$t,Nt)));d.localToWorld(At.set((yt+Ct)/2,e*.36,(St+Rt)/2)),Zt=1500;for(let qt=0;qt<6;qt++){let Nt=0;for(let $t=0;$t<360;$t+=30){Qt(kt,$t);for(let Vt of Tt){let jt=Vt.clone().project(It);Nt=Math.max(Nt,Math.abs(jt.x),Math.abs(jt.y))}}Zt*=Nt/.9}Qt(kt,nt)},ne=()=>{if(Kt)return ee(Y.getAzimuthalAngle()*Dn.RAD2DEG);let nt=Dt?9:n,yt=Dt?24:s,St=Dt?bt:rt;At.set(0,0,-50);for(let Ct=0;Ct<8;Ct++){Qt(nt,yt);let Rt=St.map(jt=>jt.clone().project(It)),Tt=Rt.map(jt=>jt.x),qt=Rt.map(jt=>jt.y),Nt=(Math.max(...Tt)+Math.min(...Tt))/2,$t=(Math.max(...qt)+Math.min(...qt))/2,Vt=Math.tan(Dn.degToRad(It.fov/2))*Zt;At.addScaledVector(new ar().setFromMatrixColumn(It.matrixWorld,0),Nt*Vt*It.aspect),At.addScaledVector(new ar().setFromMatrixColumn(It.matrixWorld,1),$t*Vt),Zt*=Math.max((Math.max(...Tt)-Math.min(...Tt))/2,(Math.max(...qt)-Math.min(...qt))/2)/.96}Qt(nt,yt)},Et=0,Ot=()=>{Et||(Et=requestAnimationFrame(()=>{Et=0,ko()}))},he=d.children.filter(nt=>nt.isSprite),Kt=null,Le=0,le=0;p.traverse(nt=>{nt.isLight&&nt.layers.enable(1)});let vn=[[1,0],[0,1],[-1,0],[0,-1]].map(([nt,yt])=>new $n(new ar(nt,0,yt),0)),li=new We(new Ge(2,2),new _i({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{a:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float a;void main(){gl_FragColor=vec4(.035,.045,.06,a);}"}));li.frustumCulled=!1;let Di=new xr;Di.add(li);let On=[],Dr=[];d.updateWorldMatrix(!0,!0);{let nt=d.matrixWorld.clone().invert(),yt=new Fi;d.traverse(Ct=>{Ct.isMesh&&!Ct.userData.solid&&(yt.setFromObject(Ct).applyMatrix4(nt),Dr.push({o:Ct,a:[yt.min.x,yt.min.z],z:[yt.min.y,yt.max.y],b:[yt.max.x,yt.max.z]}))});let St=Ct=>{if(Ct.isMesh&&!Ct.userData.wall&&!Ct.userData.keep){let{min:Rt,max:Tt}=yt.setFromObject(Ct).applyMatrix4(nt),qt=Rt.y>20&&$f((Rt.x+Tt.x)/2,(Rt.z+Tt.z)/2,20),Nt=qt&&qh(qt).rect;Nt&&[[Tt.x-Nt[0],Rt.x-Nt[0]],[Tt.z-Nt[1],Rt.z-Nt[1]],[Nt[2]-Rt.x,Nt[2]-Tt.x],[Nt[3]-Rt.z,Nt[3]-Tt.z]].forEach(([$t,Vt],jt)=>{$t>0&&($t<3.95||$t<12&&$t+Vt<1)&&(Ct.userData.wall=[jt%2,Nt[jt]])})}Ct.userData.wall?On.push(Ct):Ct.children.forEach(St)};St(d)}let Bo=new xr,ur=Bo.add(new ve).children[0];ur.matrixAutoUpdate=!1,ur.matrix.copy(d.matrixWorld);let Fs=[0,1,2,3].map(()=>{let nt=new We(new Ge(1,e),new an({color:4146509,side:Ee}));return nt.visible=!1,ur.add(nt),nt}),nl=[[903.5,965.5,0,e],[877,903.5,yn,e]].map(([nt,yt,St,Ct])=>{let Rt=new We(new Ge(yt-nt,Ct-St),Fs[0].material);return Rt.position.set((nt+yt)/2,(St+Ct)/2,578.85),Rt.visible=!1,ur.add(Rt),Rt}),zo=nt=>{let yt=nt.userData.wall;return yt&&[yt[0],yt[0]+2].some(St=>Kt.near[St]&&Math.abs(yt[1]-Kt.rect[St])<40)},Bs=()=>{let nt=d.worldToLocal(It.position.clone()),{rect:yt,walls:St}=Kt;Kt.near=[],Kt.at=[],vn.forEach((Ct,Rt)=>{let Tt=Rt<2?-1:1,qt=Tt*((Rt%2?nt.z:nt.x)-yt[Rt])>0,Nt=yt[Rt]+Tt*(qt?-.2:St[Rt]&&St[Rt]-.3);Kt.near[Rt]=qt,Kt.at[Rt]=Nt,Ct.normal.set(Rt%2?0:-Tt,0,Rt%2?-Tt:0),Ct.constant=Tt*Nt,Ct.applyMatrix4(d.matrixWorld)})},il=66,sl=96,Nr=new Map,eu=(nt,yt)=>{let St=nt+yt,{rect:Ct,walls:Rt}=qh(nt),Tt=yt%2;if(Nr.has(St))return Nr.get(St);let qt=de=>yt<2?de.b[Tt]-Ct[yt]:Ct[yt]-de.a[Tt],Nt=de=>yt<2?de.a[Tt]-Ct[yt]:Ct[yt]-de.b[Tt],$t=(de,ge)=>(de.a[ge]+de.b[ge])/2,Vt=(de,ge,we)=>Math.min(de.b[we],ge.b[we])-Math.max(de.a[we],ge.a[we]),jt=Rt[yt]?Dr.filter(de=>(de.o.userData.stands??yt)===yt&&de.z[1]>4&&de.z[0]<215&&qt(de)>0&&qt(de)<=sl&&[0,1].every(ge=>$t(de,ge)>Ct[ge]&&$t(de,ge)<Ct[ge+2])):[],te=new Set(jt.filter(de=>de.z[1]>90&&de.z[0]<150&&(qt(de)<=il||Nt(de)<8)));for(let de=!0;de;){de=!1;for(let ge of jt){if(te.has(ge))continue;let we=Ze=>[0,1].every(ze=>$t(ge,ze)>Ze.a[ze]-3&&$t(ge,ze)<Ze.b[ze]+3)||qt(ge)<=il&&[0,1].every(ze=>Vt(ge,Ze,ze)>Math.min(1,(ge.b[ze]-ge.a[ze])/2));[...te].some(we)&&(te.add(ge),de=!0)}}let ae=[...te].map(de=>de.o);return Nr.set(St,ae),ae},rl=()=>new Set(Kt.near.flatMap((nt,yt)=>nt?eu(Kt.id,yt):[])),nu=nt=>{let yt=[...new Set([...nt].flatMap(St=>St.material))].map(St=>[St,{blending:St.blending,blendSrc:St.blendSrc,blendDst:St.blendDst,blendSrcAlpha:St.blendSrcAlpha,blendDstAlpha:St.blendDstAlpha,blendAlpha:St.blendAlpha,colorWrite:St.colorWrite,depthWrite:St.depthWrite}]);It.layers.set(1);for(let[St]of yt)Object.assign(St,{colorWrite:!1,depthWrite:!0});f.render(p,It);for(let[St,Ct]of yt)Object.assign(St,{colorWrite:Ct.colorWrite,depthWrite:!1,blending:Rc,blendSrc:Ic,blendDst:Lc,blendSrcAlpha:Cc,blendDstAlpha:Pc,blendAlpha:.3});f.render(p,It);for(let[St,Ct]of yt)Object.assign(St,Ct);It.layers.set(0)},ko=()=>{if(f.render(p,It),!Kt||!Le)return;Bs();let nt=f.shadowMap.autoUpdate;f.autoClear=!1,f.shadowMap.autoUpdate=!1,li.material.uniforms.a.value=.74*Le,f.render(Di,It),f.clearDepth(),f.clippingPlanes=vn;let yt=On.filter(Tt=>Tt.visible&&zo(Tt));yt.forEach(Tt=>{Tt.visible=!1});let St=0;for(let Tt=0;Tt<4;Tt++)for(let qt of[(Tt+1)%4,(Tt+3)%4]){if(Kt.near[Tt]||!Kt.walls[Tt]||!Kt.near[qt]||!Kt.walls[qt])continue;let Nt=Fs[St++],$t=Tt<2?-1:1,Vt=Kt.rect[Tt]+$t*(Kt.walls[Tt]-.8)/2,jt=Kt.at[qt]+(qt<2?-.05:.05);Nt.scale.x=Kt.walls[Tt]+.8,Nt.rotation.y=Tt%2?Math.PI/2:0,Nt.position.set(Tt%2?jt:Vt,e/2,Tt%2?Vt:jt),Nt.visible=!0}let Ct=Kt.id==="jadalnia"&&Kt.near[3];for(let Tt of nl)Tt.visible=Ct;let Rt=rl();Rt.forEach(Tt=>Tt.layers.set(1)),f.render(p,It),Rt.size&&nu(Rt),Rt.forEach(Tt=>Tt.layers.set(0));for(let Tt of yt)Tt.visible=!0;f.clippingPlanes=[],f.render(Bo,It);for(let Tt of Fs)Tt.visible=!1;f.autoClear=!0,f.shadowMap.autoUpdate=nt},Y=new Rh(It,f.domElement);Y.enabled=a,Y.enablePan=!1,Y.minPolarAngle=.02,Y.maxPolarAngle=Math.PI/2.6,Y.addEventListener("change",Ot);let wt=()=>{Y.maxPolarAngle=Dt?Dn.degToRad(99):Kt?Dn.degToRad(84):Math.PI/2.6,Y.minDistance=Kt?Zt*.35:0,Y.maxDistance=Kt?Zt*1.4:1/0},Xt=()=>{let nt=new Zs().setFromVector3(It.position.clone().sub(Y.target));return{t:Y.target.clone(),r:nt.radius,el:90-nt.phi*Dn.RAD2DEG,az:nt.theta*Dn.RAD2DEG}},Ut=(nt,yt=!0)=>{cancelAnimationFrame(le),le=0;let St=Xt(),Ct=Le,Rt=nt?1:0,Tt=Kt;Kt=nt?{id:nt,...qh(nt)}:null,se=!1,ne();let qt={t:At.clone(),r:Zt,el:nt?kt:n,az:nt?bi.find(jt=>jt.id===nt).view??St.az:s};qt.az=St.az+((qt.az-St.az+540)%360+360)%360-180,Kt??=Tt,he.forEach(jt=>{jt.visible=!nt&&!Dt});let Nt=performance.now(),$t=Dn.lerp,Vt=jt=>{let te=yt?Math.min(1,Math.max(0,jt-Nt)/650):1,ae=te*te*(3-2*te);if(At.lerpVectors(St.t,qt.t,ae),Zt=$t(St.r,qt.r,ae),Le=$t(Ct,Rt,ae),Qt($t(St.el,qt.el,ae),$t(St.az,qt.az,ae)),te<1){Y.enabled=!1,le=requestAnimationFrame(Vt),ko();return}le=0,nt||(Kt=null),Y.target.copy(At),wt(),Y.enabled=a,Y.update(),Ot()};Vt(Nt)},Bt=0,se=!1;Y.addEventListener("start",()=>{se=!0});let me=()=>{let nt=i.clientWidth,yt=i.clientHeight;!nt||!yt||(f.setSize(nt,yt),It.aspect=nt/yt,It.updateProjectionMatrix(),!se&&!le&&(ne(),Y.target.copy(At),wt(),Y.update()),Ot())},ie=Sm({wash:m,oak:Z,wallHeight:e}),re=u===void 0?null:xm(d,e),Se={},Pe={},Ve=new Map,xe=null,He=null,dn=!0;re&&(re.cover(d),re.cover(ie.group),Object.assign(_t.shadow.camera,{left:-1010,right:1010,top:1010,bottom:-1010}));let rn=new oe(10335452),on=new oe(16777215),Wn=new oe(14673646),_e=new oe(15791615),Yn=()=>{let{azimuth:nt,elevation:yt,weather:St}=xe,Ct=hm(yt,St),Rt=re.uniforms;dn&&(He=pm(Se,Pe),re.fill(He),dn=!1);let Tt=_e.clone().lerp(Wn,St.clouds);if(Rt.uDark.value.copy(rn).lerp(on,Ct.dusk*.6).multiplyScalar(.33),Rt.uDayIn.value.copy(Tt).multiplyScalar(Ct.day*.78),Rt.uDayOut.value.copy(rn).multiplyScalar(.263*(1-Ct.dusk)).add(Tt.multiplyScalar(Ct.day)),ct.intensity=1.9,ct.color.set(16777215),vt.intensity=.75,Lt.emissiveIntensity=.32*(.35+.65*Ct.day),yt>-.6){let[qt,Nt,$t]=lm(nt,Math.max(yt,.5),u);_t.position.set(l?-qt:qt,Nt,$t).multiplyScalar(1700),_t.color.set(16774114).lerp(new oe(16751698),Ct.warm**2),_t.intensity=2.3*Ct.direct}else _t.position.set(-600,1400,700),_t.color.set(11453678),_t.intensity=.22*(1-Ct.dusk);for(let[qt,Nt]of Ve){let $t=bi.find(jt=>jt.id===qt),Vt=.33+.78*Ct.day*mm(He,$t.rect);if(Math.abs((g[qt]??1)-Vt)>.02){g[qt]=Vt;for(let jt of Nt.values())jt()}}},$e=(nt,yt,St)=>{re&&(Ve.has(nt)||Ve.set(nt,new Map),Ve.get(nt).set(yt,St)),St()},_s={lustro_wc:"wc",sypialnia_1:"sypialnia",sypialnia_2:"sypialnia",panele_pn:"pokoj_pn",pasek_pd:"pokoj_pd"},Tn=()=>{if(xe)return Yn();let nt=Dt&&Gt;ct.intensity=nt?.5:1.9,ct.color.set(nt?10335452:16777215),_t.intensity=nt?.22:1.15,_t.color.set(nt?11453678:16774374),vt.intensity=nt?.1:.75},Ur=nt=>{nt!==Dt&&(Kt&&Ut(null,!1),Dt=nt,nt?d.add(ie.group):d.remove(ie.group),he.forEach(yt=>{yt.visible=!nt}),m.uniforms.uOutside.value=nt?1:0,pt(),Tn(),se=!1,me())},Gi=new ResizeObserver(me);Gi.observe(i);let Ni=new Ia,qe=null,An=0,gi=sm();return f.domElement.addEventListener("pointerdown",nt=>{qe=[nt.clientX,nt.clientY],An=nt.timeStamp}),f.domElement.addEventListener("pointerup",nt=>{if(!qe||Math.hypot(nt.clientX-qe[0],nt.clientY-qe[1])>6||le)return;let yt=f.domElement.getBoundingClientRect(),St=([Vt,jt])=>Ni.setFromCamera(new zt((nt.clientX+Vt-yt.left)/yt.width*2-1,1-(nt.clientY+jt-yt.top)/yt.height*2),It);Kt&&Bs();let Ct=Kt?rl():null,Rt=Vt=>{if(Ct.has(Vt))return!0;for(;Vt;Vt=Vt.parent)if(zo(Vt))return!0;return!1},Tt=Vt=>{for(;Vt;Vt=Vt.parent)if(!Vt.visible)return!1;return!0},qt=Vt=>Ni.intersectObjects(Vt,!0).find(jt=>!jt.object.isSprite&&Tt(jt.object)&&(!Kt||vn.every(te=>te.distanceToPoint(jt.point)>=0)&&!Rt(jt.object)));St([0,0]);let Nt=qt(d.children);if(Nt&&h&&!Dt&&!Kt&&nt.timeStamp-An<500){let Vt=Nt.point.clone();Nt.face&&Vt.addScaledVector(Nt.face.normal.clone().transformDirection(Nt.object.matrixWorld),20),d.worldToLocal(Vt);let jt=$f(Vt.x,Vt.z);jt&&h(jt);return}let $t=Ja(Nt?.object);if(!$t||$t[0]==="surface"){let Vt=[];d.traverse(jt=>{im(jt.userData.tap)&&Vt.push(jt)});for(let jt of nm){St(jt);let te=qt(Vt);if(te&&Ja(qt(d.children)?.object)===Ja(te.object)){$t=Ja(te.object);break}}}if(Kt&&nt.isPrimary&&!Nt&&!$t){St([0,0]);let Vt=d.worldToLocal(Ni.ray.origin.clone()),jt=d.worldToLocal(Ni.ray.at(1,new at)).sub(Vt);if(!Em([Vt.x,Vt.z,Vt.y],[jt.x,jt.z,jt.y],Kt.at,Kt.walls.map(te=>!te&&wm.includes(Kt.id)),e)){gi(nt.clientX,nt.clientY,nt.timeStamp)&&h?.(null);return}}gi(),$t&&c?.(...$t)}),f.domElement.addEventListener("dblclick",()=>{se=!1,me()}),{set(nt,yt){if(it.get(nt)?.(yt),pt(),re&&!nt.startsWith("okno:")){let St=nt.startsWith("roleta:"),Ct=Cr.find(Rt=>Rt.id===nt);St?Se[nt.slice(7)]=yt:Pe[nt]=Math.min(1,.015*((Ct??sr).glass??0)+(Ct?yt/60:yt)),dn=!0,xe&&!Bt&&(Bt=requestAnimationFrame(()=>{Bt=0,Tn(),Ot()}))}Ot()},setNature(nt){re&&(xe=nt,Tn(),Ot())},setRoomLight(nt,yt,St=[255,253,250],Ct=1){let Rt=z.get(nt)?.material;if(!Rt)return;Rt.emissive.setRGB(St[0]/255,St[1]/255,St[2]/255,pe),Rt.emissiveMap=Rt.map;let Tt=yt?.25+.55*Ct:0;Rt.emissiveIntensity=Tt*(Uh.includes(nt)?.08:1);let qt={wc:k.setPlafon,spizarnia:W.setCeiling,kotlownia:K.setCeiling,lazienka:U.setCeiling,wiatrolap:H.setCeiling,garderoba:F.setCeiling,salon:ht.setCeiling,pokoj_pd:R.setCeiling,pokoj_pn:w.setCeiling}[nt];qt&&$e(nt,"sufit",()=>qt(yt,St,Ct)),Ot()},setLamp(nt,yt,St,Ct){let Rt={lustro_wc:k.setLamp,panele_pn:w.setTiles,pasek_pd:R.setStrip}[nt]??(D0.includes(nt)&&((...Tt)=>$.setLamp(nt,...Tt)));Tm.includes(nt)?ht.setLamp(nt,yt,St,Ct):nt==="pasek_pd"?(Rt(yt,St,Ct),$e("pokoj_pd",nt,R.adapt)):Rt&&$e(_s[nt],nt,()=>Rt(yt,St,Ct)),Ot()},setPicture(nt,yt){R.setPicture(nt,yt),Ot()},setOutside:Ur,zoomTo(nt){Dt||Ut(nt)},setNight(nt){nt!==Gt&&(Gt=nt,Tn(),Ot())},setOutdoor(nt,yt,St,Ct){(Qi.some(Rt=>Rt.id===nt)?gt:ie).set(nt,yt,St,Ct),Ot()},setLeds(nt,yt){Tm.includes(nt)?ht.setLeds(nt,yt):(nt==="pasek_pd"?R:ie).setLeds(yt),Ot()},setTv(nt,yt){ht.setTv(nt,yt),Ot()},setAquarium(nt,yt){ht.setAquarium(nt,yt),Ot()},setTime(nt,yt){for(let St of[ht,w,R,$])St.setTime(nt,yt);Ot()},setSeason(nt){ie.setSeason(nt),ht.setSeason(nt),Ot()},dispose(){Gi.disconnect(),cancelAnimationFrame(Et),cancelAnimationFrame(Bt),cancelAnimationFrame(le),Y.dispose(),f.dispose(),f.forceContextLoss(),f.domElement.remove()}}}var wb=i=>Math.round(Math.asin(9/i)*1800/Math.PI)/10,Yh=[...Cr.map(i=>({id:i.id,key:i.id,kind:"door",open:15,idle:15})),{id:sr.id,key:sr.id,kind:"door",open:.25,idle:.25},...Kn.flatMap(i=>i.sashes.filter(Boolean).map(t=>({id:t,key:`okno:${t}`,kind:"window",open:wb(i.z1-i.z0),idle:0})))],$h=Kn.map(i=>i.id);function Cm(i,t,e){let n=e?.state;return n==="on"||n==="open"?t?.open_angle??t?.tilt_angle??i.open:n==="off"||n==="closed"||t?.entity?0:i.idle}function Pm(i){let t=i?.attributes?.current_position;return typeof t=="number"?1-t/100:i?.state==="closed"?1:0}function Im(i){let t=i?.attributes||{};return t.effect&&!/^(none|off|solid)$/i.test(t.effect)?null:t.rgb_color??[255,214,170]}function Lm(i,t){return t[i?.season]?.state==="on"}function Ns(i,t){return t[i?.entity]?.state==="on"&&(!i.master||t[i.master]?.state==="on")}function Dm(i,t,e){let n=t[i?.entity]?.state;return n===void 0?e:n==="below_horizon"||n==="on"}function Zh(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in i&&i.BYTES_PER_ELEMENT===1}var jh=i=>i?`"${i}" `:"";function Nm(i,t=""){if(typeof i!="boolean")throw new TypeError(jh(t)+"expected boolean, got type="+typeof i);return i}function Zf(i,t=""){if(typeof i!="number")throw new TypeError(jh(t)+"expected number, got "+typeof i);if(!Number.isSafeInteger(i)||i<0)throw new RangeError(jh(t)+"expected integer >= 0, got "+i);return i}function Si(i,t,e=""){if(Zh(i)&&(t===void 0||i.length===t))return i;t!==void 0&&Zf(t,"length");let n=Zh(i),s=t!==void 0?` of length ${t}`:"",r=n?`length=${i.length}`:`type=${typeof i}`,o=jh(e)+"expected Uint8Array"+s+", got "+r;throw n?new RangeError(o):new TypeError(o)}function Kh(i){return new Uint32Array(i.buffer,i.byteOffset,Math.floor(i.byteLength/4))}var lr=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Eb(i){return i<<24&4278190080|i<<8&16711680|i>>>8&65280|i>>>24&255}function Tb(i){for(let t=0;t<i.length;t++)i[t]=Eb(i[t]);return i}var Jh=lr?i=>i:Tb;function Ir(i,t){return!i.byteLength||!t.byteLength?!1:i.buffer===t.buffer&&i.byteOffset<t.byteOffset+t.byteLength&&t.byteOffset<i.byteOffset+i.byteLength}function Um(i,t){if(i=Si(i),t=Si(t),i.length!==t.length)return!1;let e=0;for(let n=0;n<i.length;n++)e|=i[n]^t[n];return e===0}function jf(i,t,e=0){for(let n=e;n<i.length;n++)if(Zh(i[n]))throw new TypeError(t?"AAD expected as a single argument":"AAD not supported")}function Ab(i){if(!i)return!0;let t=new Error("cannot encrypt() twice with same key + nonce");throw Object.defineProperty(t,"code",{value:"ERR_CIPHER_ENCRYPT_TWICE"}),t}var Om=(i,t)=>{function e(n,...s){if(Si(n,void 0,"key"),i.nonceLength!==void 0){let u=s[0];Si(u,i.varSizeNonce?void 0:i.nonceLength,"nonce"),s[0]=zm(u)}let r=i.tagLength,o=i.nonceLength!==void 0?1:0;i.withAAD||jf(s,!1,o),i.withAAD&&s[o]!==void 0&&Si(s[o],void 0,"AAD");let l=t(n,...s),a=(u,f)=>{if(f!==void 0){if(u!==2)throw new TypeError("cipher output not supported");Si(f,void 0,"output")}},c=!1;return{encrypt(u,f){return c=Ab(c),Si(u,void 0,"data"),a(l.encrypt.length,f),l.encrypt(u,f)},decrypt(u,f){if(Si(u,void 0,"data"),r&&u.length<r)throw new Error('"ciphertext" expected length >= tagLength='+r);return a(l.decrypt.length,f),l.decrypt(u,f)}}}return Object.assign(e,i),e};function Fm(i,t,e=!0){if(Zf(i,"expectedLength"),Nm(e,"onlyAligned"),t===void 0)return new Uint8Array(i);if(Si(t,i,"output"),e&&!Bm(t))throw new Error("invalid output, must be aligned");return t}function Bm(i){return i.byteOffset%4===0}function zm(i){Si(i);let t=new Uint8Array(i.length);return t.set(i),t}function Qe(i,t){return i<<t|i>>>32-t}function Kf(i,t,e,n,s){let r=Fm(i,t,!1);if(t&&(Ir(r,e)||Ir(r,n)))throw new RangeError("output overlapping key or nonce is not supported");if(t&&s&&Ir(r,s))throw new RangeError("output overlapping AAD is not supported");return r}var km=4194304,wi=1/4194304,Cb=1/4294967296;function Hm(i,t){let e=0;for(let r=0;r<5;r++){let o=i[t+r]+e;e=Math.floor(o*wi),i[t+r]=o-e*km}let n=i[t+5]+e;e=Math.floor(n/1048576),i[t+5]=n-e*1048576;let s=i[t]+e*5;e=Math.floor(s*wi),i[t]=s-e*km;for(let r=1;r<5;r++){let o=i[t+r]+e;e=o>>>22,i[t+r]=o&4194303}n=i[t+5]+e,e=n>>>20,i[t+5]=n&1048575,s=i[t]+e*5,e=s>>>22,i[t]=s&4194303,i[t+1]+=e}function Pb(i){let t=i[6],e=i[7],n=i[8],s=i[9],r=i[10],o=i[11],l=20*e,a=20*n,c=20*s,h=20*r,u=20*o;i[12]=t*t+e*u+n*h+s*c+r*a+o*l,i[13]=t*e+e*t+n*u+s*h+r*c+o*a,i[14]=t*n+e*e+n*t+s*u+r*h+o*c,i[15]=t*s+e*n+n*e+s*t+r*u+o*h,i[16]=t*r+e*s+n*n+s*e+r*t+o*u,i[17]=t*o+e*r+n*s+s*n+r*e+o*t,Hm(i,12)}function Jf(i,t,e){let n=i[0],s=i[1],r=i[2],o=i[3],l=i[4],a=i[5],c=i[6],h=i[7],u=i[8],f=i[9],p=i[10],d=i[11],y=i[12],m=i[13],g=i[14],_=i[15],T=i[16],v=i[17],I=20*h,S=20*u,x=20*f,M=20*p,j=20*d,b=20*m,P=20*g,k=20*_,O=20*T,B=20*v;for(let A=0;A<e;A+=8){let C=t[A],L=t[A+1],D=t[A+2],E=t[A+3],z=t[A+4],$=t[A+5],w=t[A+6],R=t[A+7];n+=C&4194303,s+=(C>>>22|L<<10)&4194303,r+=(L>>>12|D<<20)&4194303,o+=D>>>2&4194303,l+=(D>>>24|E<<8)&4194303,a+=E>>>14|262144;let U=z&4194303,H=(z>>>22|$<<10)&4194303,F=($>>>12|w<<20)&4194303,W=w>>>2&4194303,K=(w>>>24|R<<8)&4194303,ht=R>>>14|262144,gt=n*y+s*B+r*O+o*k+l*P+a*b+U*c+H*j+F*M+W*x+K*S+ht*I,pt=n*m+s*y+r*B+o*O+l*k+a*P+U*h+H*c+F*j+W*M+K*x+ht*S,Mt=n*g+s*m+r*y+o*B+l*O+a*k+U*u+H*h+F*c+W*j+K*M+ht*x,ft=n*_+s*g+r*m+o*y+l*B+a*O+U*f+H*u+F*h+W*c+K*j+ht*M,Q=n*T+s*_+r*g+o*m+l*y+a*B+U*p+H*f+F*u+W*h+K*c+ht*j,Z=n*v+s*T+r*_+o*g+l*m+a*y+U*d+H*p+F*f+W*u+K*h+ht*c,N=gt*wi|0,G=pt*wi|0,st=Mt*wi|0,q=ft*wi|0,et=Q*wi|0,lt=Z*wi|0,xt=(gt&4194303)+lt*20,mt=(pt&4194303)+N,tt=(Mt&4194303)+G,Ht=(ft&4194303)+st,Pt=(Q&4194303)+q,Lt=(Z&4194303)+et;n=(xt&4194303)+(Lt>>>22)*20,s=(mt&4194303)+(xt>>>22),r=(tt&4194303)+(mt>>>22),o=(Ht&4194303)+(tt>>>22),l=(Pt&4194303)+(Ht>>>22),a=(Lt&4194303)+(Pt>>>22)}i[0]=n,i[1]=s,i[2]=r,i[3]=o,i[4]=l,i[5]=a}function Qh(i,t,e,n,s,r=262144){let o=i[6],l=i[7],a=i[8],c=i[9],h=i[10],u=i[11],f=20*l,p=20*a,d=20*c,y=20*h,m=20*u,g=i[0]+(t&4194303),_=i[1]+((t>>>22|e<<10)&4194303),T=i[2]+((e>>>12|n<<20)&4194303),v=i[3]+(n>>>2&4194303),I=i[4]+((n>>>24|s<<8)&4194303),S=i[5]+(s>>>14|r),x=g*o+_*m+T*y+v*d+I*p+S*f,M=g*l+_*o+T*m+v*y+I*d+S*p,j=g*a+_*l+T*o+v*m+I*y+S*d,b=g*c+_*a+T*l+v*o+I*m+S*y,P=g*h+_*c+T*a+v*l+I*o+S*m,k=g*u+_*h+T*c+v*a+I*l+S*o,O=x*wi|0,B=M*wi|0,A=j*wi|0,C=b*wi|0,L=P*wi|0,D=k*wi|0,E=(x&4194303)+D*20,z=(M&4194303)+O,$=(j&4194303)+B,w=(b&4194303)+A,R=(P&4194303)+C,U=(k&4194303)+L;i[0]=(E&4194303)+(U>>>22)*20,i[1]=(z&4194303)+(E>>>22),i[2]=($&4194303)+(z>>>22),i[3]=(w&4194303)+($>>>22),i[4]=(R&4194303)+(w>>>22),i[5]=(U&4194303)+(R>>>22)}function Qf(i,t,e,n,s,r){t&=268435455,e&=268435452,n&=268435452,s&=268435452,i.fill(0,0,6),i[6]=t&4194303,i[7]=(t>>>22|e<<10)&4194303,i[8]=(e>>>12|n<<20)&4194303,i[9]=n>>>2&4194303,i[10]=(n>>>24|s<<8)&4194303,i[11]=s>>>14,r&&Pb(i)}function Gm(i,t,e,n){Hm(i,0);let s=i[0],r=i[1],o=i[2],l=i[3],a=i[4],c=i[5],h=s+5,u=h>>>22;h&=4194303;let f=r+u;u=f>>>22,f&=4194303;let p=o+u;u=p>>>22,p&=4194303;let d=l+u;u=d>>>22,d&=4194303;let y=a+u;u=y>>>22,y&=4194303;let m=c+u;u=m>>>20,m&=1048575;let g=-u,_=~g;s=s&_|h&g,r=r&_|f&g,o=o&_|p&g,l=l&_|d&g,a=a&_|y&g,c=c&_|m&g;let T=0;for(let v=0;v<4;v++){T=(v===0?(s|r<<22)>>>0:v===1?(r>>>10|o<<12)>>>0:v===2?(o>>>20|l<<2|a<<24)>>>0:(a>>>8|c<<14)>>>0)+t[v]+Math.floor(T*Cb);let S=T|0;e[n+v*4]=S,e[n+v*4+1]=S>>>8,e[n+v*4+2]=S>>>16,e[n+v*4+3]=S>>>24}}function tl(i,t,e,n,s,r=20){let o=i[0],l=i[1],a=i[2],c=i[3],h=t[0],u=t[1],f=t[2],p=t[3],d=t[4],y=t[5],m=t[6],g=t[7],_=s,T=e[0],v=e[1],I=e[2],S=o,x=l,M=a,j=c,b=h,P=u,k=f,O=p,B=d,A=y,C=m,L=g,D=_,E=T,z=v,$=I;for(let R=0;R<r;R+=2)S=S+b|0,D=Qe(D^S,16),B=B+D|0,b=Qe(b^B,12),S=S+b|0,D=Qe(D^S,8),B=B+D|0,b=Qe(b^B,7),x=x+P|0,E=Qe(E^x,16),A=A+E|0,P=Qe(P^A,12),x=x+P|0,E=Qe(E^x,8),A=A+E|0,P=Qe(P^A,7),M=M+k|0,z=Qe(z^M,16),C=C+z|0,k=Qe(k^C,12),M=M+k|0,z=Qe(z^M,8),C=C+z|0,k=Qe(k^C,7),j=j+O|0,$=Qe($^j,16),L=L+$|0,O=Qe(O^L,12),j=j+O|0,$=Qe($^j,8),L=L+$|0,O=Qe(O^L,7),S=S+P|0,$=Qe($^S,16),C=C+$|0,P=Qe(P^C,12),S=S+P|0,$=Qe($^S,8),C=C+$|0,P=Qe(P^C,7),x=x+k|0,D=Qe(D^x,16),L=L+D|0,k=Qe(k^L,12),x=x+k|0,D=Qe(D^x,8),L=L+D|0,k=Qe(k^L,7),M=M+O|0,E=Qe(E^M,16),B=B+E|0,O=Qe(O^B,12),M=M+O|0,E=Qe(E^M,8),B=B+E|0,O=Qe(O^B,7),j=j+b|0,z=Qe(z^j,16),A=A+z|0,b=Qe(b^A,12),j=j+b|0,z=Qe(z^j,8),A=A+z|0,b=Qe(b^A,7);let w=0;n[w++]=o+S|0,n[w++]=l+x|0,n[w++]=a+M|0,n[w++]=c+j|0,n[w++]=h+b|0,n[w++]=u+P|0,n[w++]=f+k|0,n[w++]=p+O|0,n[w++]=d+B|0,n[w++]=y+A|0,n[w++]=m+C|0,n[w++]=g+L|0,n[w++]=_+D|0,n[w++]=T+E|0,n[w++]=v+z|0,n[w++]=I+$|0}var Us=Uint32Array.of(1634760805,857760878,2036477234,1797285236),mi=new Uint32Array(8),ns=new Uint32Array(3),cr=new Uint32Array(4),Ib=cr.subarray(1),hr=new Uint8Array(64),pn=new Uint32Array(hr.buffer),Km=new Uint8Array(4096),Vm=new Int32Array(Km.buffer),Os=new Float64Array(18),Lr=new Uint32Array(4),td=new Uint8Array(16);function Un(i,t){return i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24}var Lb=4294967294*64;function Wm(i){if(i>Lb)throw new Error("arx: counter overflow")}function Xm(i,t,e){i.length!==32&&Si(i,32,"arx key");for(let n=0;n<8;n++)mi[n]=Un(i,n*4);if(e){if(t.length!==24)throw new Error("arx: extended nonce must be 24 bytes");for(let n=0;n<4;n++)cr[n]=Un(t,n*4);tl(Us,mi,Ib,pn,cr[0]),mi[0]=pn[0]-Us[0]|0,mi[1]=pn[1]-Us[1]|0,mi[2]=pn[2]-Us[2]|0,mi[3]=pn[3]-Us[3]|0,mi[4]=pn[12]-cr[0]|0,mi[5]=pn[13]-cr[1]|0,mi[6]=pn[14]-cr[2]|0,mi[7]=pn[15]-cr[3]|0,ns[0]=0,ns[1]=Un(t,16),ns[2]=Un(t,20)}else{if(t.length!==12)throw new Error("arx: nonce must be 12 or 16 bytes");ns[0]=Un(t,0),ns[1]=Un(t,4),ns[2]=Un(t,8)}}function qm(i,t){let e=i.length,n=e-e%64,s=1;if(n>0)if(lr&&((i.byteOffset|t.byteOffset)&3)===0){let o=Kh(i),l=Kh(t),a=n/4;for(let c=0;c<a;c+=16,s++){tl(Us,mi,ns,pn,s);for(let h=0;h<16;h++)l[c+h]=o[c+h]^pn[h]}}else for(let o=0;o<n;o+=64,s++){tl(Us,mi,ns,pn,s),lr||Jh(pn);for(let l=0;l<64;l++)t[o+l]=i[o+l]^hr[l]}let r=e-n;if(r>0){tl(Us,mi,ns,pn,s),lr||Jh(pn);for(let o=0;o<r;o++)t[n+o]=i[n+o]^hr[o]}}function Ym(i){let t=i.length,e=0;if(t>=128&&lr){let r=t-t%32;if((i.byteOffset&3)===0)Jf(Os,new Int32Array(i.buffer,i.byteOffset,r/4),r/4),e=r;else{for(;e<r;){let o=Math.min(4096,r-e);Km.set(i.subarray(e,e+o)),Jf(Os,Vm,o>>>2),e+=o}Vm.fill(0)}}let n=t-t%16;for(;e<n;e+=16)Qh(Os,Un(i,e),Un(i,e+4),Un(i,e+8),Un(i,e+12));let s=t-n;if(s>0){pn.fill(0,0,4);for(let r=0;r<s;r++)hr[r]=i[n+r];Qh(Os,Un(hr,0),Un(hr,4),Un(hr,8),Un(hr,12))}}function $m(i,t,e,n,s){let r=t?t.length:0,o=lr&&(i.length>=128||r>=128);if(s){for(let l=0;l<4;l++)Lr[l]=Un(s,16+l*4)>>>0;Qf(Os,Un(s,0),Un(s,4),Un(s,8),Un(s,12),o)}else tl(Us,mi,ns,pn,0),Lr[0]=pn[4],Lr[1]=pn[5],Lr[2]=pn[6],Lr[3]=pn[7],Qf(Os,pn[0]|0,pn[1]|0,pn[2]|0,pn[3]|0,o);r>0&&Ym(t),i.length>0&&Ym(i),Qh(Os,r|0,Math.floor(r/4294967296)|0,i.length|0,Math.floor(i.length/4294967296)|0),Gm(Os,Lr,e,n)}function Zm(i){mi.fill(0),ns.fill(0),cr.fill(0),pn.fill(0),Os.fill(0),Lr.fill(0),i&&td.fill(0)}function jm(i){return i===void 0?void 0:Si(i,void 0,"AAD").subarray(0,i.length)}function Db(i){return(t,e,n,...s)=>(jf(s,!0),{encrypt(r,o){let l=jm(n),a=r.length;Wm(a);let c=Kf(a+16,o,t,e,l),h=c.subarray(0,a);try{Xm(t,e,i);let u=r;return o&&Ir(r,h)&&r.byteOffset<h.byteOffset&&(h.set(r),u=h),qm(u,h),$m(h,l,c,a),c}finally{Zm(!1)}},decrypt(r,o){let l=jm(n),a=r.length-16;Wm(a);let c=Kf(a,o,t,e),h=r.subarray(0,a),u=r.subarray(a);try{if(Xm(t,e,i),$m(h,l,td,0),!Um(u,td))throw new Error("invalid tag");let f=h;return o&&Ir(h,c)&&h.byteOffset<c.byteOffset&&(c.set(h),f=c),qm(f,c),c}finally{Zm(!0)}}})}var Jm=Om({blockSize:64,nonceLength:24,tagLength:16,withAAD:!0},Db(!0));var Qm=24,Nb=i=>{if(!/^[0-9a-f]{64}$/i.test(i))throw new Error("pictures_key: 64 znaki szesnastkowe");return Uint8Array.from(i.match(/../g),t=>parseInt(t,16))};function tg(i,t){let e=new Uint8Array(i),n=t?Jm(Nb(t),e.subarray(0,Qm)).decrypt(e.subarray(Qm)):e;return JSON.parse(new TextDecoder().decode(n))}function eg(i,t){let e=[...String(i).matchAll(/rgb\((\d+),(\d+),(\d+)\)/g)].map(n=>[+n[1],+n[2],+n[3]]);return e.length?t?Array.from({length:t},(n,s)=>e[Math.min(e.length-1,Math.floor((s+.5)*e.length/t))]):e:null}var Ub=100,Ob=6e3;function ng(i,t){let e,n,s,r=0,o=!1,l=Date.now(),a=()=>{l=Date.now();let h=new URL(`/api/wled_ws/${encodeURIComponent(i)}`,location.href);h.protocol=h.protocol==="https:"?"wss:":"ws:";let u=e=new WebSocket(h);u.onmessage=f=>{o||u!==e||(l=Date.now(),n=f.data,r||(r=setTimeout(()=>{r=0,!o&&n!==s&&t(s=n)},Ub)))}},c=setInterval(()=>{if(document.hidden){l=0,e?.close();return}Date.now()-l<Ob||(s&&t(s=null),e?.close(),a())},2e3);return a(),()=>{o=!0,clearInterval(c),clearTimeout(r),e?.close()}}var Fb={light:["mdi:lightbulb-outline","💡"],input_boolean:["mdi:toggle-switch-outline","⚙️"],sensor:["mdi:thermometer","🌡️"],climate:["mdi:thermostat","🌡️"],switch:["mdi:power-plug-outline","🔌"],cover:["mdi:window-shutter","▤"]},Bb=500,zb=700,kb=5*6e4,sg=1e3,Hb={heat:"Grzanie",off:"Wył.",cool:"Chłodzenie",auto:"Auto",heat_cool:"Auto",dry:"Osuszanie",fan_only:"Nawiew"},Gb={none:"Zwykły",away:"Poza domem",activity:"Aktywność",home:"W domu",eco:"Eko",comfort:"Komfort",sleep:"Sen",boost:"Boost"},Vb={auto:"Auto",quiet:"Cichy",low:"Niski",medium_low:"Średnio niski",medium:"Średni",medium_high:"Średnio wysoki",high:"Wysoki",turbo:"Turbo"},Uo=i=>typeof i=="string"?{entity:i}:i,Wb=({kind:i,entity:t,slider:e,toggle:n,hold:s,modes:r})=>{if(i)return i;let o=t.split(".")[0];return s?"gate":o==="cover"?"cover":o==="climate"&&r?"modes":o==="light"?e?"slider":"switch":o==="climate"?"thermostat":o==="input_boolean"||o==="switch"&&n?"switch":o==="sensor"?"chip":"info"},ig=i=>String(i??"–").replace(".",","),xs=i=>!i||i.state==="unavailable"||i.state==="unknown",tu=i=>({opening:"otwiera się",closing:"zamyka się"})[i?.state];function el(i,t,e){let n=!1,s;i.addEventListener("pointerdown",()=>{n=!1,clearTimeout(s),e&&(s=setTimeout(()=>{n=!0,e()},Bb))});for(let r of["pointerup","pointerleave","pointercancel"])i.addEventListener(r,()=>clearTimeout(s));i.addEventListener("contextmenu",r=>r.preventDefault()),i.addEventListener("click",()=>{n||t(),n=!1})}function is({entity:i,icon:t},e){let[n,s]=Fb[i?.split(".")[0]]??["mdi:circle-small","•"],r=customElements.get("ha-icon"),o=Object.assign(document.createElement(r?"ha-icon":"span"),{className:"icon"});r?o.setAttribute("icon",t||n):o.textContent=s,e.appendChild(o)}var Xb=(i,t)=>i?.state==="active"&&i.attributes?.finishes_at?Math.max(0,Math.round((new Date(i.attributes.finishes_at)-t)/1e3)):0,qb=i=>[...i>=3600?[Math.floor(i/3600)]:[],Math.floor(i/60)%60,i%60].map((t,e)=>e?String(t).padStart(2,"0"):t).join(":"),Yb=i=>String(i||"").split(":").reduce((t,e)=>t*60+ +e,0);function $b(i,t,e,n=96){let s=i.map(p=>[(p.lu??p.lc)*1e3,parseFloat(p.s)]).filter(p=>Number.isFinite(p[1])&&Number.isFinite(p[0]));if(!s.length)return null;let r=[],o=0,l=s[0][1];for(let p=0;p<n;p++){let d=t+(e-t)*(p+1)/n,y=0,m=0;for(;o<s.length&&s[o][0]<=d;)l=s[o++][1],y+=l,m++;r.push(m?y/m:l)}let a=Math.min(...r),c=Math.max(...r),h=Math.max(.1,(c-a)*.1),u=a-h,f=c+h;return{low:a,high:c,points:r.map((p,d)=>[d/(n-1),(p-u)/(f-u)])}}function ed(i,{onToggle:t,onMore:e,onCall:n,onHistory:s,onHide:r,dock:o=!1}){let l=i.appendChild(document.createElement("div"));l.className=o?"popup dock":"popup",l.hidden=!0;let a=(b,P,k,O={})=>k.appendChild(Object.assign(document.createElement(b),{className:P},O)),c=a("div","sheet",l),h=a("header","",c),u=a("b","",h),f=a("button","close",h,{type:"button",textContent:"✕"}),p=a("div","list",c);f.setAttribute("aria-label","Zamknij");let d=null,y=null,m=[],g=null,_=0,T=()=>{l.hidden=!0,clearInterval(g),m.forEach(b=>b.stop?.())};f.onclick=()=>{T(),r?.()},l.onclick=b=>{b.target===l&&T()};for(let b of["pointerdown","pointermove","keydown"])l.addEventListener(b,()=>{_=Date.now()});let v=({entity:b,name:P})=>P||y?.states[b]?.attributes?.friendly_name||b,I=xs,S=(b,P,k)=>el(b,k,()=>e(P)),x=(b,P)=>{let k=a("div",`choice wide ${b}`,p),O=P&&a("small","",k,{textContent:P}),B=a("div","row",k),A=null,C=0,L,D=[];return{set(E,z,$,w=!1){k.hidden=!E?.length,O&&(O.hidden=k.hidden);let R=JSON.stringify(E);R!==L&&(L=R,B.replaceChildren(),D=(E||[]).map(H=>{let F=a("button","option",B,{type:"button"});return H.icon&&is({icon:H.icon},F),a("span","",F,{textContent:H.name}),F.onclick=()=>{A=H.value,C=Date.now()+4e3,U(),F.send(H.value)},F}));let U=()=>D.forEach((H,F)=>{let W=E[F].value===(A??z);H.classList.toggle("on",W),H.setAttribute("aria-pressed",W)});(A===z||Date.now()>C)&&(A=null),D.forEach(H=>{H.disabled=w,H.send=$}),U()}}},M={chip(b){let P=a("button","chip",p,{type:"button"});is(b,P);let k=a("span","",P);S(P,b.entity,()=>e(b.entity));let O=()=>{let B=y?.states[b.entity];k.textContent=I(B)?`${v(b)}: niedostępne`:`${B.state} ${B.attributes?.unit_of_measurement??""}`.trim(),P.title=v(b)};return b.graph?[{draw:O},M.graph(b)]:{draw:O}},graph(b){let P=a("button","tile wide graph",p,{type:"button"}),k=a("div","top",P),O=a("span","name",k),B=a("span","value",k),A=P.appendChild(document.createElementNS("http://www.w3.org/2000/svg","svg"));A.setAttribute("viewBox","0 0 300 70"),A.setAttribute("preserveAspectRatio","none");let[C,L]=["fill","line"].map($=>{let w=document.createElementNS("http://www.w3.org/2000/svg","path");return w.setAttribute("class",$),A.appendChild(w),w});S(P,b.entity,()=>e(b.entity));let D=!0,E=async()=>{let $=Date.now(),w=$-24*36e5;try{let R=(await s(b.entity,new Date(w),new Date($)))?.[b.entity]||[],U=$b(R,w,$);if(!D)return;if(!U){B.textContent="brak danych";return}let H=U.points.map(([F,W],K)=>`${K?"L":"M"}${(F*300).toFixed(1)} ${(68-W*64).toFixed(1)}`).join("");L.setAttribute("d",H),C.setAttribute("d",H+"L300 70L0 70Z"),B.textContent=`${U.low.toFixed(1)}–${U.high.toFixed(1)} ${y?.states[b.entity]?.attributes?.unit_of_measurement??""}`}catch{D&&(B.textContent="brak historii")}};E();let z=setInterval(E,kb);return{draw(){O.textContent=`${v(b)}, 24 h`},stop(){D=!1,clearInterval(z)}}},info(b){let P=a("button",`tile${b.wide?" wide":""}`,p,{type:"button"});is(b,P);let k=a("span","name",P),O=a("span","value",P);return S(P,b.entity,()=>e(b.entity)),{draw(){let B=y?.states[b.entity];k.textContent=v(b),P.classList.toggle("on",B?.state==="on"),O.textContent=I(B)?"niedostępne":B.state==="on"?"wł.":B.state==="off"?"wył.":B.state}}},switch(b){let P=a("button",`tile${b.wide?" wide":""}`,p,{type:"button"});is(b,P);let k=a("span","name",P),O=a("span","value",P);S(P,b.entity,()=>{I(y?.states[b.entity])||t(b.entity)});let B=b.timer&&a("div","timer wide",p),A=B&&a("i","",B),C=B&&a("span","",B),L=()=>{if(!B)return;let D=y?.states[b.timer],E=Xb(D,Date.now()),z=Yb(D?.attributes?.duration);B.hidden=y?.states[b.entity]?.state!=="on"||!E,C.textContent=`${v(b)}: zostało ${qb(E)}`,A.style.width=`${z?Math.min(100,E/z*100):0}%`};return{tick:L,draw(){let D=y?.states[b.entity],E=D?.state==="on",z=D?.attributes?.brightness;k.textContent=v(b),P.classList.toggle("on",E),P.disabled=I(D),O.textContent=I(D)?"niedostępne":E?z?`${Math.round(z/2.55)}%`:"wł.":"wył.",L()}}},slider(b){let P=a("div",`tile slider${b.wide?" wide":""}`,p),k=a("i","",P),O=a("span","name",P),B=a("span","value",P),A=a("input","",P,{type:"range",min:0,max:100,step:1}),C=a("button","power",P,{type:"button"});is(b,C),A.setAttribute("aria-label",v(b)),C.setAttribute("aria-label",`${v(b)}: włącz lub wyłącz`);let L=0,D=z=>{k.style.width=`${z}%`,B.textContent=z?`${z}%`:"wył.",P.classList.toggle("on",z>0)};A.oninput=()=>{L=Date.now()+6e4,D(+A.value)},A.onchange=()=>{L=Date.now()+1500;let z=+A.value;n("light",z?"turn_on":"turn_off",{entity_id:b.entity,...z&&{brightness_pct:z}})},S(C,b.entity,()=>{L=0,t(b.entity)});let E=()=>{let z=y?.states[b.entity];if(O.textContent=v(b),A.disabled=C.disabled=I(z),I(z)){k.style.width=0,B.textContent="niedostępne";return}if(Date.now()<L)return;let $=z.state==="on"?Math.max(1,Math.round((z.attributes?.brightness??255)/2.55)):0;A.value=$,D($)};return{draw:E,tick:E}},thermostat(b){let P=a("div","tile wide thermostat",p);is(b,P);let k=a("button","name",P,{type:"button"}),O=a("span","",k),B=a("small","",k),[A,C,L]=[a("button","step",P,{type:"button",textContent:"−"}),a("span","target",P),a("button","step",P,{type:"button",textContent:"+"})];A.setAttribute("aria-label","Zmniejsz temperaturę"),L.setAttribute("aria-label","Zwiększ temperaturę"),S(k,b.entity,()=>e(b.entity));let D=null,E=null,z=0,$=R=>{let U=y?.states[b.entity]?.attributes||{},H=U.target_temp_step||.5,F=D??U.temperature;F!=null&&(D=+Math.min(U.max_temp??99,Math.max(U.min_temp??0,F+R*H)).toFixed(2),z=1/0,w(),clearTimeout(E),E=setTimeout(()=>{E=null,z=Date.now()+3e3,n("climate","set_temperature",{entity_id:b.entity,temperature:D})},zb))};A.onclick=()=>$(-1),L.onclick=()=>$(1);let w=()=>{let R=y?.states[b.entity],U=R?.attributes||{};D!==null&&(Date.now()>z||z!==1/0&&U.temperature===D)&&(D=null),O.textContent=b.modes?"Temperatura":v(b),A.disabled=L.disabled=I(R)||(U.temperature??null)===null,B.textContent=I(R)?"niedostępne":`teraz ${ig(U.current_temperature)} °C, ${R.state==="off"?"wyłączone":{heating:"grzeje",cooling:"chłodzi",drying:"osusza",fan:"wieje"}[U.hvac_action]||(R.state==="heat"?"nie grzeje":"czeka")}`,C.textContent=`${ig(D??U.temperature)} °C`};return{draw:w,tick:w}},modes(b){let P=M.thermostat(b),k=[["hvac_modes","",Hb,"set_hvac_mode","hvac_mode"],["preset_modes","Program",Gb,"set_preset_mode","preset_mode"],["fan_modes","Wentylator",Vb,"set_fan_mode","fan_mode"]].map(([B,A,C,L,D])=>({row:x(B,A),key:B,names:C,service:L,field:D})),O=()=>{P.draw();let B=y?.states[b.entity],A=B?.attributes||{};for(let{row:C,key:L,names:D,service:E,field:z}of k)C.set((A[L]||[]).map($=>({value:$,name:D[$]||$})),z==="hvac_mode"?B?.state:A[z],$=>n("climate",E,{entity_id:b.entity,[z]:$}),I(B))};return{draw:O,tick:O}},cover(b){let P=a("div","tile slider wide cover",p),k=a("i","",P),O=a("span","name",P,{textContent:"Otwarcie"}),B=a("span","value",P),A=a("input","",P,{type:"range",min:0,max:100,step:5});A.setAttribute("aria-label",`${v(b)}: otwarcie`);let C=a("div","row wide",p),L=0,D=(w,R)=>n("cover",w,{entity_id:b.entity,...R}),E=[["Otwórz","open_cover"],["Stop","stop_cover"],["Zamknij","close_cover"]].map(([w,R])=>a("button","option",C,{type:"button",textContent:w,onclick:()=>{L=0,D(R)}})),z=w=>{k.style.width=`${w}%`,B.textContent=w?`${w}%`:"zamknięta"};A.oninput=()=>{L=Date.now()+6e4,z(+A.value)},A.onchange=()=>{L=Date.now()+2e3,D("set_cover_position",{position:+A.value})};let $=()=>{let w=y?.states[b.entity];if(A.disabled=I(w),E.forEach(U=>{U.disabled=I(w)}),O.textContent=tu(w)||"Otwarcie",I(w)){k.style.width=0,B.textContent="niedostępna";return}if(Date.now()<L)return;let R=w.attributes?.current_position??(w.state==="closed"?0:100);A.value=R,z(R)};return{draw:$,tick:$}},gate(b){let P=a("button","confirm wide",p,{type:"button"}),k=a("i","",P),O=a("span","",P),B=a("button","option wide",p,{type:"button",textContent:"Stop"}),A=!b.entity.startsWith("cover."),C=null,L=0,D=()=>{let w=y?.states[b.entity];C=null,P.classList.remove("go"),!I(w)&&(A?n("homeassistant","turn_on",{entity_id:b.entity}):n("cover",w.state==="closed"?"open_cover":"close_cover",{entity_id:b.entity}),L=Date.now()+2500,$())},E=()=>{clearTimeout(C),C=null,P.classList.remove("go")},z=()=>{P.disabled||C||(P.classList.add("go"),C=setTimeout(D,sg))};P.addEventListener("pointerdown",z),P.addEventListener("contextmenu",w=>w.preventDefault()),P.addEventListener("keydown",w=>{(w.key===" "||w.key==="Enter")&&(w.preventDefault(),w.repeat||z())});for(let w of["pointerup","pointerleave","pointercancel","keyup","blur"])P.addEventListener(w,E);B.onclick=()=>n("cover","stop_cover",{entity_id:b.entity});let $=()=>{let w=y?.states[b.entity],R=tu(w);B.hidden=A||!R,P.disabled=I(w)||!!R||Date.now()<L,O.textContent=I(w)?"Niedostępna":R?R[0].toUpperCase()+R.slice(1):Date.now()<L?"Wysłano":`Przytrzymaj, aby ${A||w.state==="closed"?"otworzyć":"zamknąć"}`};return{draw:$,tick:$,stop:E}},ventilation(b){let P=E=>y?.states[E],k=E=>P(E)?.state==="on",O=(E,z=1)=>{let $=P(E);return I($)?"–":`${Number.isFinite(+$.state)?(+$.state).toFixed(z).replace(".",","):$.state} ${$.attributes?.unit_of_measurement??""}`.trim()},B=a("div","row wide vent",p),A=[["power","ON/OFF","mdi:power"],["bypass","Bypass","mdi:arrow-decision"],["winter","Zima","mdi:snowflake"],["auto","Auto","mdi:home-floor-a"]].filter(([E])=>b[E]).map(([E,z,$])=>{let w=a("button","option",B,{type:"button"}),R=a("span","mark",w),U=a("span","",w),H;return S(w,b[E],()=>t(b[E])),()=>{let F=k(b[E]),W=E==="winter";w.disabled=I(P(b[E])),w.classList.toggle("on",F||W),w.classList.toggle("off",E==="power"&&!F);let K=W&&!F?"mdi:weather-sunny":$;K!==H&&(H=K,R.replaceChildren(),is({icon:K},R)),U.textContent=W&&!F?"Lato":z}}),C=a("div","flow wide",p);C.innerHTML=`<svg viewBox="0 0 360 212" role="img" aria-label="Przepływ powietrza przez rekuperator">
        <defs><linearGradient id="vent-in"><stop offset=".25" stop-color="#5aa9ff"/><stop offset=".75" stop-color="#ffb35c"/></linearGradient><linearGradient id="vent-out"><stop offset=".25" stop-color="#8fa3bd"/><stop offset=".75" stop-color="#ff7d66"/></linearGradient></defs>
        <rect class="unit" x="106" y="30" width="148" height="116" rx="12"/><path class="core" d="M180 42L226 88L180 134L134 88Z"/>
        <path class="pipe" stroke="url(#vent-in)" d="M8 54H132L228 122H352"/><path class="pipe" stroke="url(#vent-out)" d="M352 54H228L132 122H8"/>
        <path class="tip" fill="#ffb35c" d="M344 115L356 122L344 129Z"/><path class="tip" fill="#8fa3bd" d="M16 115L4 122L16 129Z"/>
        <g class="text"><text x="6" y="18">Czerpnia</text><text class="v" data-k="outdoor" x="6" y="42"/><text x="354" y="18" text-anchor="end">Wywiew</text><text class="v" data-k="extract" x="354" y="42" text-anchor="end"/>
        <text x="6" y="104">Wyrzutnia</text><text class="v" data-k="exhaust" x="6" y="148"/><text x="354" y="104" text-anchor="end">Nawiew</text><text class="v" data-k="supply" x="354" y="148" text-anchor="end"/>
        <text class="d" data-k="extract_flow" x="354" y="76" text-anchor="end"/><text class="d" data-k="supply_flow" x="354" y="166" text-anchor="end"/>
        <text x="180" y="18" text-anchor="middle" data-k="consumption"/><text class="flag" data-f="bypass_open" x="98" y="180" text-anchor="end">Bypass</text><text class="flag" data-f="frost" x="98" y="200" text-anchor="end">Ochrona FPX</text>
        <text class="v" data-k="recovered" x="180" y="172" text-anchor="middle"/><text data-k="efficiency" x="180" y="194" text-anchor="middle"/></g></svg>`;let L=(E,z)=>{C.querySelector(`[data-k=${E}]`).textContent=z},D=x("vent","");return{draw(){A.forEach(E=>E());for(let E of["outdoor","extract","supply","exhaust"])L(E,O(b[E]));for(let E of["supply","extract"])L(`${E}_flow`,`${O(b[`${E}_flow`],0)}${b[`${E}_speed`]?` · ${O(b[`${E}_speed`],0)}`:""}`);L("consumption",I(P(b.consumption))?"":`pobiera ${O(b.consumption,0)}`),L("recovered",`odzysk ${O(b.recovered,0)}`),L("efficiency",`sprawność ${O(b.efficiency)}`);for(let E of["bypass_open","frost"]){let z=P(b[E])?.state;C.querySelector(`[data-f=${E}]`).classList.toggle("lit",z==="on"||z==="1")}C.classList.toggle("run",b.running?k(b.running):k(b.power)),D.set((b.modes||[]).map(E=>typeof E=="string"?{value:E,name:E}:{value:E.option,name:E.name||E.option,icon:E.icon}),P(b.mode)?.state,E=>n("select","select_option",{entity_id:b.mode,option:E}),I(P(b.mode)))}}}},j=()=>{l.hidden||m.forEach(b=>b.draw())};return{open(b){T(),d=b,p.replaceChildren(),u.textContent=b.title||"Akwarium",m=(b.entities||[]).map(Uo).flatMap(P=>M[Wb(P)](P)),l.hidden=!1,c.scrollTop=0,_=Date.now(),j(),g=setInterval(()=>{m.forEach(P=>P.tick?.()),d.auto_close&&Date.now()-_>d.auto_close*1e3&&T()},1e3)},update(b){y=b,j()},hide:T,height:()=>l.hidden?0:c.offsetHeight+14}}var rg=`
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
  .popup .flow .pipe{fill:none;stroke-width:9;stroke-linejoin:round;opacity:.35}.popup .flow.run .pipe{opacity:.95}.popup .flow text{fill:#b7c3d4;font-size:13px}.popup .flow .v{fill:#f4f7ff;font-size:17px;font-weight:650}.popup .flow .flag{opacity:.4}.popup .flow .flag.lit{opacity:1;fill:#ffa53c;font-weight:650}`;var Oo=86,Fo=99,og=Fo*.75,Zb=56,ag=4,lg="43,2 84,26 84,73 43,97 2,73 2,26",jb={cover:"mdi:window-shutter",climate:"mdi:thermometer",light:"mdi:lightbulb-outline",script:"mdi:play-circle-outline",input_boolean:"mdi:toggle-switch-outline",switch:"mdi:power",media_player:"mdi:television",sensor:"mdi:gauge",binary_sensor:"mdi:window-open-variant"},id=i=>i.entity?.split(".")[0],nd=i=>Number.isFinite(i)?`${i.toFixed(1).replace(".",",")}°`:"–";function Kb(i){let t=[];for(let e=0;t.length<i;e++){let n=e%2?3:2,s=Math.min(n,i-t.length);for(let r=0;r<s;r++)t.push([r+(3-s)-(n===2?.5:0),e])}return t}var cg=(i,t)=>[...i.slice(0,ag),t,...i.slice(ag)],sd=(i,t)=>i.master?Ns(i,t):t[i.entity]?.state==="on",rd=i=>!xs(i)&&i.state!=="closed",Jb=i=>i?.attributes?.current_position??(rd(i)?100:0);function hg(i,t){let e=t[i.entity],n=e?.attributes||{},s=id(i),r={label:i.name||n.friendly_name||i.entity,icon:i.icon||jb[s],tone:""};if(s==="script")return{...r,sub:e?.state==="on"?"trwa":i.hold?"otwórz":"uruchom"};if(xs(e))return{...r,sub:"brak",tone:"dead"};if(s==="cover"){let l=rd(e),a=tu(e);if(i.hold)return{...r,sub:a||(l?"otwarta":"zamknięta"),tone:l?"bad":""};let c=Jb(e);return{...r,...c>0&&{big:`${c}%`,icon:null},sub:a||(l?i.all?"otwarte":"otwarta":i.all?"zamknięte":"zamknięta"),tone:l?"on":"",fill:1-c/100}}if(s==="climate"){let l=e.state==="off";return{...r,icon:null,big:nd(n.current_temperature),sub:l?"wył.":`cel ${nd(n.temperature)}`,tone:n.hvac_action==="heating"?"heat":l?"":n.hvac_action==="cooling"?"on":""}}if(s==="binary_sensor")return{...r,sub:e.state==="on"?i.text||"otwarte":"zamknięte",tone:e.state==="on"?"bad":""};if(s==="sensor")return{...r,big:e.state,icon:null,sub:n.unit_of_measurement||""};let o=s==="media_player"?e.state!=="off"&&e.state!=="standby":sd(i,t);return{...r,sub:o?"wł.":"wył.",tone:o?"on":""}}var Qb=(i,t)=>(i||[]).map(Uo).filter(e=>{let n=t[e.entity];return!xs(n)&&!["off","closed"].includes(n.state)});function tM(i,t){let e=Qb(i,t),n={label:"Menu",icon:"mdi:menu",tone:""};if(!e.length)return n;if(e.length>1)return{...n,icon:"mdi:alert-outline",sub:`otwarte: ${e.length}`,tone:"bad"};let{label:s,icon:r,sub:o}=hg({hold:!0,...e[0]},t);return{label:s,icon:r,sub:o,tone:"bad"}}function eM(i,t){let e=(i.items||[]).map(Uo),n={label:i.name,icon:i.icon,tone:"",sub:""};if(i.popup){let a=t[i.entity];return{...n,sub:xs(a)?"":a.state}}let s=a=>e.filter(c=>id(c)===a),r=s("cover"),o=s("climate"),l=s("light");if(r.length){let a=r.filter(c=>rd(t[c.entity])).length;return{...n,sub:a?`otwarte: ${a}`:"zamknięte",tone:a?i.hold?"bad":"on":""}}if(o.length)return{...n,sub:nd(t[o[0].entity]?.attributes?.current_temperature),tone:o.some(a=>t[a.entity]?.attributes?.hvac_action==="heating")?"heat":""};if(l.length){let a=[...l,...s("switch")].filter(c=>sd(c,t)).length;return{...n,sub:a?`świeci: ${a}`:"zgaszone",tone:a?"on":""}}return n}function ug(i,t,{onToggle:e,onOff:n,onMore:s,onPick:r,onUnpick:o,onPopup:l,onOpen:a}){let c=(A,C,L)=>L.appendChild(Object.assign(document.createElement(A),{className:C})),h=c("div","hive-dim",i),u=c("nav","hive",i);u.setAttribute("aria-label","Sterowanie domem");let f={},p=null,d=null,y=null,m=[],g=null,_=0,T=t.groups||[],v=()=>(t.rooms?.[p]||[]).map(Uo),I=A=>({view:()=>hg(A,f),item:A,hold:()=>s(A.entity),tap:()=>{let C=id(A);["cover","climate"].includes(C)||A.hold?(y=A,r(A),j()):["light","switch","input_boolean","script"].includes(C)?xs(f[A.entity])||e(A):s(A.entity)}}),S=A=>()=>{d=A,M(),k(!0)},x=()=>{if(!d)return[{nav:!0,view:()=>tM(t.alerts,f),tap:S("home")}];if(d==="home"){let L=p?v():[],D=L.length?L.map(I):T.map(E=>({view:()=>eM(E,f),tap:E.popup?()=>{O(),l(E.popup)}:S(E)}));return cg(D,{nav:!0,view:()=>({label:"Zamknij",icon:"mdi:close"}),tap:S(null)})}let A=d.items.map(Uo).map(L=>({...d.hold&&{hold:!0},...L})),C=[];return d.all&&C.push(I({entity:d.all,name:"Wszystkie",all:!0})),d.off&&C.push({view:()=>({label:"Zgaś",sub:"te światła",icon:"mdi:lightbulb-off-outline"}),tap:()=>{let L=A.filter(D=>sd(D,f));L.length&&n(L)}}),cg([...C,...A.map(I)],{nav:!0,view:()=>({label:"Wróć",icon:"mdi:chevron-left"}),tap:S("home")})},M=()=>{y&&(y=null,o())},j=()=>m.forEach(A=>A.node.classList.toggle("sel",!!y&&A.item?.entity===y.entity)),b=()=>{let A=i.getBoundingClientRect(),C=A.width<700,L=Kb(m.length),E=(L.at(-1)?.[1]??0)*og+Fo,z=(a(!!d)||2)+16,$=A.height-12-(C?_||(d?Zb:0):0),w=Math.max(.6,Math.min(1,($-z)/E));h.hidden=!d||!C,u.style.transform=`scale(${w})`,u.style.height=`${E}px`,u.style.top=`${$-E*w}px`,m.forEach((R,U)=>{let[H,F]=d?L[U]:[2,0];R.node.style.left=`${H*Oo}px`,R.node.style.top=`${F*og}px`})},P=()=>{for(let A of m)A.draw()},k=A=>{u.replaceChildren(),m=x().map((C,L)=>{let D=c("button",`cell${C.nav?" nav":""}`,u);D.type="button",A?D.style.animationDelay=`${L*20}ms`:D.style.animation="none",D.innerHTML=`<svg viewBox="0 0 ${Oo} ${Fo}" aria-hidden="true"><polygon class="face" points="${lg}"/><g class="slats"></g><polygon class="edge" points="${lg}"/></svg><span class="in"></span>`;let E=D.querySelector(".in"),z=D.querySelector(".slats"),$;return el(D,C.tap,C.hold),{...C,node:D,draw(){let w=C.view(),R=JSON.stringify(w);if(R===$)return;$=R;for(let H of["on","heat","bad","dead"])D.classList.toggle(H,w.tone===H);E.replaceChildren();let U=c("span","top",E);E.classList.toggle("short",!w.sub),w.big?c("b","",U).textContent=w.big:is({entity:C.item?.entity,icon:w.icon},U),c("span","label",E).textContent=w.label,w.sub&&(c("small","sub",E).textContent=w.sub),z.innerHTML=w.fill>0?`<rect width="${Oo}" height="${Fo*w.fill}"/>`+Array.from({length:9},(H,F)=>F*11+8).filter(H=>H<Fo*w.fill).map(H=>`<path d="M0 ${H}H${Oo}"/>`).join(""):""}}}),P(),j(),b()},O=()=>{d=null,M(),k(!1)};h.onclick=O;let B=new ResizeObserver(b);return B.observe(i),k(!1),{update(A){A?.states!==g&&(g=A?.states,f=g||{},P())},show(A){A!==p&&(p=A,M(),d&&(d="home"),k(!!d))},open(A){let C=T.find(L=>L.name===A);C&&(M(),d=C,k(!0))},dock(A){_=A,A||(y=null),j(),b()},close:O,dispose:()=>B.disconnect()}}var fg=`
  .hive{--a:var(--dom-accent-rgb,138,180,248);position:absolute;right:10px;width:${Oo*3}px;transform-origin:100% 0;pointer-events:none;z-index:1;color:#eaf0f8;font:500 12px Manrope,system-ui,sans-serif}
  .hive-dim{position:absolute;inset:0;background:rgba(5,5,6,.45);z-index:1}.hive-dim[hidden]{display:none}
  .hive .cell{position:absolute;width:${Oo}px;height:${Fo}px;padding:0;border:0;background:none;font:inherit;color:inherit;cursor:pointer;pointer-events:auto;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);animation:hive-in .24s both cubic-bezier(.2,.9,.3,1.2);-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}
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
  .hive b{font-size:19px;line-height:1.05;font-weight:650;font-variant-numeric:tabular-nums}.hive .label{line-height:1.1;max-width:74px;overflow-wrap:anywhere}.hive small{font-size:12px;line-height:1.1;color:#c3cfdf}`;var nM=(i,t)=>i.normal===void 0||!xs(t[i.entity])&&t[i.entity].state!==String(i.normal),iM=(i,t)=>new RegExp("^"+t.replaceAll(".","\\.").replaceAll("*",".*")+"$").test(i),dg=(i,t,e=[])=>Object.keys(t).filter(n=>n.startsWith(i+".")&&!xs(t[n])&&!["off","closed"].includes(t[n].state)&&!e.some(s=>iM(n,s))).sort();function pg(i,t,{onOpen:e,onMore:n,onToggle:s}){let r=i.appendChild(Object.assign(document.createElement("div"),{className:"badges",hidden:!0})),o=null,l=t.map(a=>{let c=r.appendChild(Object.assign(document.createElement("button"),{type:"button",className:a.normal===void 0?"":"alert",title:a.name||""}));c.setAttribute("aria-label",a.name||a.entity),is(a,c);let h=0,u=a.double?()=>{h?(clearTimeout(h),h=0,s(a.double)):h=setTimeout(()=>{h=0,e(a)},280)}:()=>e(a);return el(c,u,a.entity&&(()=>n(a.entity))),c.hidden=a.normal!==void 0,()=>{c.hidden=!nM(a,o)}});return{update(a){a?.states!==o&&(o=a?.states||{},l.forEach(c=>c()))},show(a){r.hidden=!a},height:()=>r.hidden?0:r.offsetHeight}}var mg=`
.badges{position:absolute;left:10px;top:10px;right:10px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;pointer-events:none;z-index:1}
  .badges button{pointer-events:auto;display:flex;align-items:center;justify-content:center;width:38px;height:38px;padding:0;border-radius:50%;color:#b4b4b4;background:#2a2a2a;border:0;cursor:pointer;animation:hive-in .2s both;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  .badges[hidden],.badges button[hidden]{display:none}.badges .alert{color:#f00}.badges .icon{display:flex;--mdc-icon-size:21px}.badges button:active{background:#444}
  @media(prefers-reduced-motion:reduce){.badges button{animation:none}}@container (min-width:700px){.badges button{width:44px;height:44px}}`;var gg=i=>Yh.filter(t=>t.kind===i).map(t=>t.id),sM={rooms:["Pomieszczenie",bi.map(i=>i.id)],doors:["Drzwi",gg("door")],windows:["Okno",gg("window")],shutters:["Roleta",$h],lamps:["Lampa",Dh],outdoor:["Światło zewnętrzne",Za]},rM=/^[a-z_]+\.[a-z0-9_]+$/,oM=["type","name","title","icon","pictures","pictures_key","card_mod","visibility","navigate","text","exclude"];function xg(i){let t={...i},e=[];for(let[n,[s,r]]of Object.entries(sM))i[n]&&(t[n]=Object.fromEntries(Object.entries(i[n]).filter(([o,l])=>r.includes(o)?!0:(e.push({kind:s,id:o,entity:l?.entity??l?.light}),!1))));return{config:t,unknown:e}}function _g(i){let t=new Map,e=(n,s)=>{if(typeof n=="string")rM.test(n)&&!t.has(n)&&t.set(n,s.join(" › "));else if(n&&typeof n=="object")for(let[r,o]of Object.entries(n))oM.includes(r)||e(o,Array.isArray(n)?s:[...s,r])};return e(i,[]),[...t].map(([n,s])=>({entity:n,where:s}))}var yg=(i,t)=>i.filter(({entity:e})=>!t[e]);function vg(i,t){let e=i.appendChild(document.createElement("div"));e.className="popup problems",e.hidden=!0;let n=(h,u,f,p="")=>f.appendChild(Object.assign(document.createElement(h),{className:u,textContent:p})),s=n("div","sheet",e),r=n("header","",s),o=n("div","",s);n("b","",r,"Nieznane encje");let l=n("button","close",r,"✕");l.type="button",l.setAttribute("aria-label","Zamknij");let a=()=>{e.hidden=!0};l.onclick=a,e.onclick=h=>{h.target===e&&a()},t.onclick=()=>{e.hidden=!1};let c;return{hide:a,show(h,u){let f=JSON.stringify([h,u]),p=h.length+u.length;if(f===c)return;c=f,t.hidden=!p,t.textContent=`⚠ Nieznane: ${p}`,p||a();let d=(y,m,g)=>{if(g.length){n("h4","",o,y),n("small","",o,m);for(let[_,T]of g){let v=n("div","problem",o);n("b","",v,_),n("small","",v,T)}}};o.replaceChildren(),d("Nie ma ich w Home Assistant","Encja została usunięta, ma inną nazwę albo jej integracja jeszcze się nie uruchomiła.",u.map(y=>[y.entity,y.where])),d("Tej wersji karty nieznane","Zwykle znaczy to, że aplikacja trzyma w pamięci starszą wersję karty: zamknij ją całkiem i otwórz ponownie. Inaczej sprawdź pisownię.",h.map(y=>[`${y.kind}: ${y.id}`,y.entity||"bez encji"]))}}}var bg=`
  .bar button.warn{background:#5a3d12;border-color:#c98a2b;color:#ffe2b0}
  .problems h4{margin:12px 4px 2px;font-size:16px}.problems small{margin:0 4px}
  .problems .problem{margin-top:8px;padding:9px 12px;border:1px solid rgba(var(--a),.2);border-radius:12px;overflow-wrap:anywhere}.problems .problem b{font-weight:600}.problems .problem small{margin:2px 0 0}`;var Mg=[255,253,250],Sg=(i,t)=>i.lamps?.[t]?.entity??(t.startsWith("sypialnia_")?i.rooms?.sypialnia?.light:void 0),aM={halogen_rogi:"Rogi",halogen_srodki:"Środki",led_front:"LED front",sople:"Sople",taras:"Taras",kinkiet_sypialnia:"Kinkiet",kinkiety_wejscie:"Wejście"},lM=["pasek_pd","pasek_salon","pasek_rtv"],od=class extends HTMLElement{setConfig(t){if(t.view&&!["inside","outside"].includes(t.view))throw new Error("view: inside albo outside");if(t.daylight&&!Number.isFinite(t.daylight.orientation))throw new Error("daylight.orientation: azymut (stopnie), w który patrzy górna krawędź rzutu");let e=xg(t);this._config=e.config,this._unknown=e.unknown,this._used=_g(e.config),this._outside=t.view==="outside",this._zoom=null,this._destroy(),this.isConnected&&this._build()}set hass(t){this._hass=t,this._sync()}connectedCallback(){this._config&&!this._scene&&this._build()}disconnectedCallback(){this._destroy()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8}}static getStubConfig(){return{}}_destroy(){this._zoom=null,clearInterval(this._clock),this._nature=null,this._stopLive(),this._hive?.dispose(),this._hive=this._dock=this._badges=null,this._scene?.dispose(),this._scene=null,this._last=null,this._shownTime=null}_build(){let t=this._config,e=this.shadowRoot||this.attachShadow({mode:"open"});e.innerHTML=`<style>
      :host{display:block;height:100%}
      ha-card,.wrap{display:block;width:100%;height:100%;overflow:hidden}
      .view{width:100%;height:100%;min-height:280px;aspect-ratio:${t.aspect_ratio||"4 / 3"};touch-action:none}
      ha-card{position:relative;container-type:inline-size}
      .bar{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - ${t.menu?112:20}px)}
      .bar button{font:500 13px system-ui,sans-serif;color:#e6ebf2;background:rgba(38,45,56,.86);border:1px solid #4a5569;border-radius:16px;padding:7px 13px;cursor:pointer}
      .bar button.on{background:#e8b04a;border-color:#e8b04a;color:#1d1a12}
      .bar button[hidden],.room[hidden]{display:none}
      .room{align-self:center;margin-left:6px;pointer-events:none;font:600 17px system-ui,sans-serif;color:#e6ebf2;text-shadow:0 1px 4px #000}
      .bar .back{font-size:16px;padding:11px 20px;border-radius:22px}${rg}${bg}${fg}${mg}
    </style><ha-card><div class="view"></div><div class="bar"></div></ha-card>`;let n=e.querySelector(".bar"),s=e.querySelector("ha-card"),r={onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a}),onMore:a=>this._moreInfo(a),onCall:(a,c,h)=>this._hass?.callService(a,c,h),onHistory:(a,c,h)=>this._hass.callWS({type:"history/history_during_period",start_time:c.toISOString(),end_time:h.toISOString(),entity_ids:[a],minimal_response:!0,no_attributes:!0})};t.menu&&(this._hive=ug(s,t.menu,{onToggle:a=>a.master?this._toggle(a):r.onToggle(a.entity),onOff:a=>this._hass?.callService("homeassistant","turn_off",{entity_id:a.map(c=>c.master||c.entity)}),onMore:a=>this._moreInfo(a),onPick:a=>{this._dock.open({title:a.name||this._hass?.states[a.entity]?.attributes?.friendly_name||a.entity,entities:[{...a,modes:!0}]}),this._hive.dock(this._dock.height())},onUnpick:()=>{this._dock.hide(),this._hive?.dock(0)},onPopup:a=>this._openPopup(a),onOpen:a=>(this._badges?.show(a),this._badges?.height()||0)}),t.menu.badges?.length&&(this._badges=pg(s,t.menu.badges,{onOpen:a=>this._openBadge(a),onMore:a=>this._moreInfo(a),onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a})})),this._dock=ed(s,{...r,dock:!0,onHide:()=>this._hive.dock(0)})),this._popup=ed(s,r);let o=(a,c)=>n.appendChild(Object.assign(document.createElement("button"),{type:"button",textContent:a,onclick:c}));this._backButton=o("← Powrót",()=>this._zoomTo(null)),this._backButton.className="back",this._roomTitle=n.appendChild(Object.assign(document.createElement("div"),{className:"room"})),this._viewButton=o("",()=>{this._outside=!this._outside,this._showView()}),this._chips=Za.filter(a=>t.outdoor?.[a]?.entity).map(a=>[a,o(aM[a],()=>this._toggle(t.outdoor[a]))]);let l=o("");l.className="warn",l.hidden=!0,this._problems=vg(e.querySelector("ha-card"),l);try{this._scene=Rm(e.querySelector(".view"),{wallHeight:Math.max(Ph,t.wall_height??Ph),elevation:t.elevation??70,azimuth:t.azimuth??0,labels:t.labels??!0,names:Object.fromEntries(Object.entries(t.rooms||{}).map(([a,c])=>[a,c.name])),mirror:t.mirror??!1,orientation:t.daylight?.orientation,interactive:t.interactive??!0,onZoom:t.room_zoom===!1?void 0:a=>this._zoomTo(a),onTap:(a,c)=>{let h=this._config;if(a==="surface"){if(Uh.includes(c))return;a="room"}if(a==="aquarium"&&h.aquarium){this._popup.open(h.aquarium);return}if(a==="lamp"&&h.lamps?.[c]?.master){this._toggle(h.lamps[c]);return}let u={room:h.rooms?.[c]?.light,door:h.doors?.[c]?.entity,window:h.windows?.[c]?.entity??h.shutters?.[Kn.find(f=>f.sashes.includes(c))?.id]?.entity,shutter:h.shutters?.[c]?.entity,lamp:Sg(h,c),outdoor:h.outdoor?.[c]?.entity,tv:h.tv?.entity}[a];u&&(["room","lamp","outdoor"].includes(a)?this._hass?.callService("homeassistant","toggle",{entity_id:u}):this._moreInfo(u))}})}catch(a){console.error("floorplan-3d-card",a),n.remove(),this._sync();let c=e.querySelector(".view");c.style.cssText="display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)",c.textContent=`Nie udało się uruchomić widoku 3D: ${a.message}`;return}this._clock=setInterval(()=>{this._tick(),this._syncNature()},5e3),this._sync(),this._showView(),this._loadPictures(this._scene)}async _loadPictures(t){let e=this._config.pictures;if(e)try{let n=typeof e=="string"?await fetch(e):null;if(n&&!n.ok)throw new Error(`${e}: ${n.status}`);let s=n?tg(await n.arrayBuffer(),this._config.pictures_key):e;await Promise.all(E0.filter(r=>String(s[r]).startsWith("data:image/")).map(async r=>{let o=await Am(s[r]);this._scene===t?t.setPicture(r,o):o.dispose()}))}catch(n){console.warn("floorplan-3d-card: nie wczytano obrazów",n)}}_tick(){let t=P0(new Date,this._hass?.config?.time_zone);t.join()!==this._shownTime&&(this._shownTime=t.join(),this._scene.setTime(...t))}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_openPopup(t){let e=this._config[t];e&&this._popup.open(t==="ventilation"?{title:e.title||"Rekuperacja",entities:[{...e,kind:"ventilation"}]}:e)}_navigate(t){history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}_openBadge(t){t.open?this._openPopup(t.open):t.group?this._hive.open(t.group):t.list?this._popup.open({title:t.name,entities:dg(t.list,this._hass?.states||{},t.exclude)}):t.navigate?this._navigate(t.navigate):this._moreInfo(t.entity)}_toggle(t){this._hass?.callService("homeassistant",Ns(t,this._hass.states)?"turn_off":"turn_on",{entity_id:t.master||t.entity}),t.master&&this._hass?.states[t.entity]?.state==="off"&&this._hass.callService("homeassistant","turn_on",{entity_id:t.entity})}_zoomTo(t){this._popup.hide(),this._problems.hide(),this._zoom=t,this._hive?.show(t),this._scene.zoomTo(t),this._showView()}_showView(){this._scene.setOutside(this._outside),this._backButton.hidden=this._roomTitle.hidden=!this._zoom,this._roomTitle.textContent=this._zoom?this._config.rooms?.[this._zoom]?.name||bi.find(t=>t.id===this._zoom).name:"",this._viewButton.hidden=!!this._zoom||this._config.view_switch===!1,this._viewButton.textContent=this._outside?"Pokaż wnętrze":"Pokaż z zewnątrz";for(let[t,e]of this._chips)e.hidden=!this._outside||t==="sople"&&!this._season;this._syncLive()}_syncLive(){let t=this._config,e=this._hass?.states||{},n=t.outdoor?.led_front,s=r=>e[r.live]?.attributes?.entry_id;this._watch("led_front",this._outside&&Ns(n,e)?s(n):void 0,30);for(let r of lM)this._watch(r,!this._outside&&Ns(t.lamps?.[r],e)?s(t.lamps[r]):void 0)}_watch(t,e,n){let s=this._live[t];if(s?.entryId===e||(s?.end(),delete this._live[t],s?.leds&&this._plain(t),!e))return;let r=this._live[t]={entryId:e,leds:null};r.end=ng(e,o=>{r.leds=o&&eg(o,n),r.leds?this._scene.setLeds(t,r.leds):this._plain(t)})}_stopLive(){for(let t of Object.values(this._live||{}))t.end();this._live={}}_plain(t){t==="led_front"?this._plainLeds():this._plainLamp(t)}_plainLeds(){let t=this._config.outdoor?.led_front,e=this._hass?.states||{},n=e[t?.entity]?.attributes;this._scene.setOutdoor("led_front",Ns(t,e),n?.rgb_color??void 0,(n?.brightness??255)/255)}_plainLamp(t){let e=this._config,n=this._hass?.states[Sg(e,t)],s=e.lamps?.[t]?.master,r=t==="lustro_wc"?Im(n):n?.attributes?.rgb_color??e.lamps?.[t]?.color??Mg;this._scene.setLamp(t,n?.state==="on"&&(!s||this._hass.states[s]?.state==="on"),r,(n?.attributes?.brightness??255)/255)}_syncNature(){let t=this._config.daylight,e=this._hass;if(!t||!e||!this._scene)return;let n=e.config,s=e.states[t.sun]?.attributes,r=Number.isFinite(n?.latitude)&&!t.sun?gm(new Date,n.latitude,n.longitude):s;if(!Number.isFinite(r?.elevation))return;let o={azimuth:r.azimuth,elevation:r.elevation,weather:cm(e.states[t.weather])},l=this._nature;l&&Math.abs(l.azimuth-o.azimuth)<.5&&Math.abs(l.elevation-o.elevation)<.15&&l.weather.clouds===o.weather.clouds&&l.weather.wet===o.weather.wet||(this._nature=o,this._scene.setNature(o))}_sync(){for(let c of[this._popup,this._dock,this._badges,this._hive])c?.update(this._hass);if(!this._scene)return;this._tick(),this._syncNature(),this._problems.show(this._unknown,this._hass?yg(this._used,this._hass.states):[]);let t=this._config,e=this._hass?.states||{},s=[...Object.values(t.rooms||{}).map(c=>c.light),...["doors","windows","shutters","lamps","outdoor"].flatMap(c=>Object.values(t[c]||{}).flatMap(h=>[h.entity,h.master,h.live])),t.outdoor?.sople?.season,t.night?.entity,t.tv?.entity,t.tv?.ambilight,t.aquarium?.light].map(c=>e[c]);if(this._last&&s.every((c,h)=>c===this._last[h]))return;this._last=s;for(let[c,{light:h,color:u}]of Object.entries(t.rooms||{})){let f=e[h];this._scene.setRoomLight(c,f?.state==="on",f?.attributes?.rgb_color??u??Mg,(f?.attributes?.brightness??255)/255)}for(let c of Dh)(!this._live[c]?.leds||!Ns(t.lamps[c],e))&&this._plainLamp(c);let r=e[t.tv?.ambilight],o=r?.attributes?.rgb_color,l=e[t.aquarium?.light];this._scene.setTv(q0(e[t.tv?.entity]),r?.state==="on"&&(o&&/manual|custom_color/i.test(r.attributes.effect||"")?[...o]:!0)),this._scene.setAquarium(l?.state==="on",(l?.attributes?.brightness??255)/255);let a=Za.map(c=>{let h=e[t.outdoor?.[c]?.entity],u=Ns(t.outdoor?.[c],e);return c==="led_front"?(!u||!this._live.led_front?.leds)&&this._plainLeds():this._scene.setOutdoor(c,u,h?.attributes?.rgb_color??void 0,(h?.attributes?.brightness??255)/255),this._chips.find(([f])=>f===c)?.[1].classList.toggle("on",u),u});this._season=Lm(t.outdoor?.sople,e),this._scene.setSeason(this._season),this._scene.setNight(Dm(t.night,e,a.some(Boolean))),this._showView();for(let c of Yh){let h=(c.kind==="door"?t.doors:t.windows)?.[c.id];this._scene.set(c.key,Cm(c,h,e[h?.entity]))}for(let c of $h)this._scene.set(`roleta:${c}`,Pm(e[t.shutters?.[c]?.entity]))}};customElements.get("floorplan-3d-card")||(customElements.define("floorplan-3d-card",od),window.customCards=window.customCards||[],window.customCards.push({type:"floorplan-3d-card",name:"Rzut domu 2,5D",description:"Własny widok domu z góry"}));})();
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
