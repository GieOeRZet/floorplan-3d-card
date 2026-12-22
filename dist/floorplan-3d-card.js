(()=>{var er={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},nr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fp=0,Ju=1,dp=2;var Cr=1,pp=2,Po=3,ir=0,Qn=1,Ee=2,Os=0,Io=1,ps=2,Qu=3,tf=4,Fc=5;var Pr=100,mp=101,gp=102,xp=103,yp=104,Bc=200,kc=201,_p=202,vp=203,ef=204,nf=205,bp=206,Mp=207,wp=208,Sp=209,Ep=210,Tp=211,Rp=212,zc=213,Hc=214,ic=0,sc=1,rc=2,ho=3,oc=4,ac=5,lc=6,cc=7,sf=0,Ap=1,Cp=2,ms=0,rf=1,of=2,af=3,lf=4,cf=5,hf=6,uf=7;var ff=300,Fs=301,sr=302,Va=303,Wa=304,Pn=1e3,cs=1001,hc=1002,fn=1003,Gc=1004;var df=1005;var bn=1006,Pp=1007;var gs=1008;var bi=1009,pf=1010,mf=1011,Lo=1012,Vc=1013,Ji=1014,gi=1015,Qi=1016,Wc=1017,Xc=1018,Ir=1020,gf=35902,xf=35899,yf=1021,_f=1022,ts=1023,fs=1026,xs=1027,qc=1028,Yc=1029,rr=1030,$c=1031;var Zc=1033,Xa=33776,qa=33777,Ya=33778,$a=33779,jc=35840,Kc=35841,Jc=35842,Qc=35843,th=36196,eh=37492,nh=37496,ih=37488,sh=37489,Za=37490,rh=37491,oh=37808,ah=37809,lh=37810,ch=37811,hh=37812,uh=37813,fh=37814,dh=37815,ph=37816,mh=37817,gh=37818,xh=37819,yh=37820,_h=37821,vh=36492,bh=36494,Mh=36495,wh=36283,Sh=36284,ja=36285,Eh=36286;var ua=2300,uc=2301,tc=2302,ku=2303,zu=2400,Hu=2401,Gu=2402;var Ip=3200;var Ka=0,Lp=1,Bs="",pe="srgb",fa="srgb-linear",da="linear",an="srgb";var ec=7680;var Dp=519,Np=512,Up=513,Op=514,vf=515,Fp=516,Bp=517,bf=518,Mf=519,wf=35044;var Sf="300 es",Bi=2e3,uo=2001;function kg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var zg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zg.Float16Array=Float16Array);function Hg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kp(){let i=fo("canvas");return i.style.display="block",i}var yd={},po=null;function pa(...i){let t="THREE."+i.shift();po?po("log",t,...i):console.log(t,...i)}function zp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ae(...i){i=zp(i);let t="THREE."+i.shift();if(po)po("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Re(...i){i=zp(i);let t="THREE."+i.shift();if(po)po("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function hs(...i){let t=i.join(" ");t in yd||(yd[t]=!0,Ae(...i))}function Hp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gp={[ic]:ic,[rc]:lc,[oc]:oc,[ho]:ac,[sc]:sc,[lc]:rc,[cc]:cc,[ac]:ho},ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_d=1234567,aa=Math.PI/180,mo=180/Math.PI;function ks(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]).toLowerCase()}function Ne(i,t,e){return Math.max(t,Math.min(e,i))}function Ef(i,t){return(i%t+t)%t}function Gg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Vg(i,t,e){return i!==t?(e-i)/(t-i):0}function la(i,t,e){return(1-e)*i+e*t}function Wg(i,t,e,n){return la(i,t,1-Math.exp(-e*n))}function Xg(i,t=1){return t-Math.abs(Ef(i,t*2)-t)}function qg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Yg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function $g(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Zg(i,t){return i+Math.random()*(t-i)}function jg(i){return i*(.5-Math.random())}function Kg(i){i!==void 0&&(_d=i);let t=_d+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jg(i){return i*aa}function Qg(i){return i*mo}function t1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function e1(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ja(i){return Math.pow(2,Math.floor(Math.log2(i)))}function n1(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),a=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(l*h,a*u,a*f,l*c);break;case"YZY":i.set(a*f,l*h,a*u,l*c);break;case"ZXZ":i.set(a*u,a*f,l*h,l*c);break;case"XZX":i.set(l*h,a*d,a*p,l*c);break;case"YXY":i.set(a*p,l*h,a*d,l*c);break;case"ZYZ":i.set(a*d,a*p,l*h,l*c);break;default:Ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Rn={DEG2RAD:aa,RAD2DEG:mo,generateUUID:ks,clamp:Ne,euclideanModulo:Ef,mapLinear:Gg,inverseLerp:Vg,lerp:la,damp:Wg,pingpong:Xg,smoothstep:qg,smootherstep:Yg,randInt:$g,randFloat:Zg,randFloatSpread:jg,seededRandom:Kg,degToRad:Jg,radToDeg:Qg,isPowerOfTwo:t1,ceilPowerOfTwo:e1,floorPowerOfTwo:Ja,setQuaternionFromProperEuler:n1,normalize:Rf,denormalize:Tf},Ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],d=r[o+2],_=r[o+3];if(u!==_||a!==f||c!==p||h!==d){let m=a*f+c*p+h*d+u*_;m<0&&(f=-f,p=-p,d=-d,_=-_,m=-m);let g=1-l;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);g=Math.sin(g*y)/T,l=Math.sin(l*y)/T,a=a*g+f*l,c=c*g+p*l,h=h*g+d*l,u=u*g+_*l}else{a=a*g+f*l,c=c*g+p*l,h=h*g+d*l,u=u*g+_*l;let y=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=y,c*=y,h*=y,u*=y}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return t[e]=l*d+h*u+a*p-c*f,t[e+1]=a*d+h*f+c*u-l*p,t[e+2]=c*d+h*p+l*f-a*u,t[e+3]=h*d-l*u-a*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),f=a(n/2),p=a(s/2),d=a(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Ae("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-a)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>l&&n>u){let p=2*Math.sqrt(1+n-l-u);this._w=(h-a)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(l>u){let p=2*Math.sqrt(1+l-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(a+h)/p}else{let p=2*Math.sqrt(1+u-n-l);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(a+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},at=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),h=2*(l*e-r*s),u=2*(r*n-o*e);return this.x=e+a*c+o*u-l*h,this.y=n+a*h+l*c-r*u,this.z=s+a*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uu.copy(this).projectOnVector(t),this.sub(uu)}reflect(t){return this.sub(uu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uu=new at,vd=new pi,Fe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],_=s[0],m=s[3],g=s[6],y=s[1],T=s[4],v=s[7],I=s[2],w=s[5],x=s[8];return r[0]=o*_+l*y+a*I,r[3]=o*m+l*T+a*w,r[6]=o*g+l*v+a*x,r[1]=c*_+h*y+u*I,r[4]=c*m+h*T+u*w,r[7]=c*g+h*v+u*x,r[2]=f*_+p*y+d*I,r[5]=f*m+p*T+d*w,r[8]=f*g+p*v+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=h*o-l*c,f=l*a-h*r,p=c*r-o*a,d=e*u+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(l*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*a)*_,t[5]=(s*r-l*e)*_,t[6]=p*_,t[7]=(n*a-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fu.makeScale(t,e)),this}rotate(t){return hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fu.makeRotation(-t)),this}translate(t,e){return hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fu=new Fe,bd=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i1(){let i={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===an&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===an&&(s.r=co(s.r),s.g=co(s.g),s.b=co(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bs?da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fa]:{primaries:t,whitePoint:n,transfer:da,toXYZ:bd,fromXYZ:Md,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pe},outputColorSpaceConfig:{drawingBufferColorSpace:pe}},[pe]:{primaries:t,whitePoint:n,transfer:an,toXYZ:bd,fromXYZ:Md,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pe}}}),i}var $e=i1();function Cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function co(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gr,fc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gr===void 0&&(Gr=fo("canvas")),Gr.width=t.width,Gr.height=t.height;let s=Gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Gr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cs(e[n]/255)*255):e[n]=Cs(e[n]);return{data:e,width:t.width,height:t.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},s1=0,Sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(du(s[o].image)):r.push(du(s[o]))}else r=du(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function du(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}var r1=0,pu=new at,Jn=class i extends ji{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=cs,s=cs,r=bn,o=gs,l=ts,a=bi,c=i.DEFAULT_ANISOTROPY,h=Bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=ks(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pu).x}get height(){return this.source.getSize(pu).y}get depth(){return this.source.getSize(pu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ff)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pn:t.x=t.x-Math.floor(t.x);break;case cs:t.x=t.x<0?0:1;break;case hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pn:t.y=t.y-Math.floor(t.y);break;case cs:t.y=t.y<0?0:1;break;case hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=ff;Jn.DEFAULT_ANISOTROPY=1;var en=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],u=a[8],f=a[1],p=a[5],d=a[9],_=a[2],m=a[6],g=a[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,v=(p+1)/2,I=(g+1)/2,w=(h+f)/4,x=(u+_)/4,M=(d+m)/4;return T>v&&T>I?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=x/n):v>I?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=M/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=x/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-d)*(m-d)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-d)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this.w=Ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this.w=Ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dc=class extends ji{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Jn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends dc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ma=class extends Jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pc=class extends Jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,a,c,h,u,f,p,d,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,h,u,f,p,d,_,m)}set(t,e,n,s,r,o,l,a,c,h,u,f,p,d,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Vr.setFromMatrixColumn(t,0).length(),r=1/Vr.setFromMatrixColumn(t,1).length(),o=1/Vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,d=l*h,_=l*u;e[0]=a*h,e[4]=-a*u,e[8]=c,e[1]=p+d*c,e[5]=f-_*c,e[9]=-l*a,e[2]=_-f*c,e[6]=d+p*c,e[10]=o*a}else if(t.order==="YXZ"){let f=a*h,p=a*u,d=c*h,_=c*u;e[0]=f+_*l,e[4]=d*l-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=p*l-d,e[6]=_+f*l,e[10]=o*a}else if(t.order==="ZXY"){let f=a*h,p=a*u,d=c*h,_=c*u;e[0]=f-_*l,e[4]=-o*u,e[8]=d+p*l,e[1]=p+d*l,e[5]=o*h,e[9]=_-f*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let f=o*h,p=o*u,d=l*h,_=l*u;e[0]=a*h,e[4]=d*c-p,e[8]=f*c+_,e[1]=a*u,e[5]=_*c+f,e[9]=p*c-d,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let f=o*a,p=o*c,d=l*a,_=l*c;e[0]=a*h,e[4]=_-f*u,e[8]=d*u+p,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*a,p=o*c,d=l*a,_=l*c;e[0]=a*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=l*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(o1,t,a1)}lookAt(t,e,n){let s=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),Ws.crossVectors(n,Pi),Ws.lengthSq()===0&&(Math.abs(n.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),Ws.crossVectors(n,Pi)),Ws.normalize(),yl.crossVectors(Pi,Ws),s[0]=Ws.x,s[4]=yl.x,s[8]=Pi.x,s[1]=Ws.y,s[5]=yl.y,s[9]=Pi.y,s[2]=Ws.z,s[6]=yl.z,s[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],_=n[6],m=n[10],g=n[14],y=n[3],T=n[7],v=n[11],I=n[15],w=s[0],x=s[4],M=s[8],$=s[12],b=s[1],R=s[5],z=s[9],O=s[13],B=s[2],A=s[6],P=s[10],L=s[14],D=s[3],E=s[7],k=s[11],Y=s[15];return r[0]=o*w+l*b+a*B+c*D,r[4]=o*x+l*R+a*A+c*E,r[8]=o*M+l*z+a*P+c*k,r[12]=o*$+l*O+a*L+c*Y,r[1]=h*w+u*b+f*B+p*D,r[5]=h*x+u*R+f*A+p*E,r[9]=h*M+u*z+f*P+p*k,r[13]=h*$+u*O+f*L+p*Y,r[2]=d*w+_*b+m*B+g*D,r[6]=d*x+_*R+m*A+g*E,r[10]=d*M+_*z+m*P+g*k,r[14]=d*$+_*O+m*L+g*Y,r[3]=y*w+T*b+v*B+I*D,r[7]=y*x+T*R+v*A+I*E,r[11]=y*M+T*z+v*P+I*k,r[15]=y*$+T*O+v*L+I*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],_=t[7],m=t[11],g=t[15],y=a*p-c*f,T=l*p-c*u,v=l*f-a*u,I=o*p-c*h,w=o*f-a*h,x=o*u-l*h;return e*(_*y-m*T+g*v)-n*(d*y-m*I+g*w)+s*(d*T-_*I+g*x)-r*(d*v-_*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],_=t[13],m=t[14],g=t[15],y=e*l-n*o,T=e*a-s*o,v=e*c-r*o,I=n*a-s*l,w=n*c-r*l,x=s*c-r*a,M=h*_-u*d,$=h*m-f*d,b=h*g-p*d,R=u*m-f*_,z=u*g-p*_,O=f*g-p*m,B=y*O-T*z+v*R+I*b-w*$+x*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/B;return t[0]=(l*O-a*z+c*R)*A,t[1]=(s*z-n*O-r*R)*A,t[2]=(_*x-m*w+g*I)*A,t[3]=(f*w-u*x-p*I)*A,t[4]=(a*b-o*O-c*$)*A,t[5]=(e*O-s*b+r*$)*A,t[6]=(m*v-d*x-g*T)*A,t[7]=(h*x-f*v+p*T)*A,t[8]=(o*z-l*b+c*M)*A,t[9]=(n*b-e*z-r*M)*A,t[10]=(d*w-_*v+g*y)*A,t[11]=(u*v-h*w-p*y)*A,t[12]=(l*$-o*R-a*M)*A,t[13]=(e*R-n*$+s*M)*A,t[14]=(_*T-d*I-m*y)*A,t[15]=(h*I-u*T+f*y)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,u=l+l,f=r*c,p=r*h,d=r*u,_=o*h,m=o*u,g=l*u,y=a*c,T=a*h,v=a*u,I=n.x,w=n.y,x=n.z;return s[0]=(1-(_+g))*I,s[1]=(p+v)*I,s[2]=(d-T)*I,s[3]=0,s[4]=(p-v)*w,s[5]=(1-(f+g))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(d+T)*x,s[9]=(m-y)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Vr.set(s[0],s[1],s[2]).length(),l=Vr.set(s[4],s[5],s[6]).length(),a=Vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),qi.copy(this);let c=1/o,h=1/l,u=1/a;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=u,qi.elements[9]*=u,qi.elements[10]*=u,e.setFromRotationMatrix(qi),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=Bi,a=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),d,_;if(a)d=r/(o-r),_=o*r/(o-r);else if(l===Bi)d=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===uo)d=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=Bi,a=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),d,_;if(a)d=1/(o-r),_=o/(o-r);else if(l===Bi)d=-2/(o-r),_=-(o+r)/(o-r);else if(l===uo)d=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vr=new at,qi=new Be,o1=new at(0,0,0),a1=new at(1,1,1),Ws=new at,yl=new at,Pi=new at,wd=new Be,Sd=new pi,Ki=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},l1=0,Ed=new at,Wr=new pi,Ss=new Be,_l=new at,jo=new at,c1=new at,h1=new pi,Td=new at(1,0,0),Rd=new at(0,1,0),Ad=new at(0,0,1),Cd={type:"added"},u1={type:"removed"},Xr={type:"childadded",child:null},mu={type:"childremoved",child:null},gu=!0,xu=!0,In=class i extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new at,e=new Ki,n=new pi,s=new at(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Fe}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=gu,this.matrixWorldAutoUpdate=xu,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis(Td,t)}rotateY(t){return this.rotateOnAxis(Rd,t)}rotateZ(t){return this.rotateOnAxis(Ad,t)}translateOnAxis(t,e){return Ed.copy(t).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Td,t)}translateY(t){return this.translateOnAxis(Rd,t)}translateZ(t){return this.translateOnAxis(Ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_l.copy(t):_l.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(jo,_l,this.up):Ss.lookAt(_l,jo,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(Ss),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cd),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):Re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(u1),mu.child=t,this.dispatchEvent(mu),mu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cd),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,t,c1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,h1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];r(t.shapes,u)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),d=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){hs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){hs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xu=t}};In.DEFAULT_UP=new at(0,1,0);var ve=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},f1={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(f1)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},_r={h:0,s:0,l:0};function yu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=$e.workingColorSpace){return this.r=t,this.g=e,this.b=n,$e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=$e.workingColorSpace){if(t=Ef(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=yu(o,r,t+1/3),this.g=yu(o,r,t),this.b=yu(o,r,t-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(t,e=pe){function n(r){r!==void 0&&parseFloat(r)<1&&Ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){let n=Vp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=co(t.r),this.g=co(t.g),this.b=co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return $e.workingToColorSpace(ri.copy(this),t),Math.round(Ne(ri.r*255,0,255))*65536+Math.round(Ne(ri.g*255,0,255))*256+Math.round(Ne(ri.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$e.workingColorSpace){$e.workingToColorSpace(ri.copy(this),e);let n=ri.r,s=ri.g,r=ri.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case n:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-n)/u+2;break;case r:a=(n-s)/u+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=$e.workingColorSpace){return $e.workingToColorSpace(ri.copy(this),e),t.r=ri.r,t.g=ri.g,t.b=ri.b,t}getStyle(t=pe){$e.workingToColorSpace(ri.copy(this),t);let e=ri.r,n=ri.g,s=ri.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(_r),Yi.s===0&&(Yi.h=_r.h),_r.s===0&&(_r.h=Yi.h);let n=la(Yi.h,_r.h,e),s=la(Yi.s,_r.s,e),r=la(Yi.l,_r.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new ae;ae.NAMES=Vp;var Ps=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new at,Es=new at,_u=new at,Ts=new at,qr=new at,Yr=new at,Pd=new at,vu=new at,bu=new at,Mu=new at,wu=new en,Su=new en,Eu=new en,$s=class i{constructor(t=new at,e=new at,n=new at){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$i.subVectors(t,e),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$i.subVectors(s,e),Es.subVectors(n,e),_u.subVectors(t,e);let o=$i.dot($i),l=$i.dot(Es),a=$i.dot(_u),c=Es.dot(Es),h=Es.dot(_u),u=o*c-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*a-l*h)*f,d=(o*h-l*a)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,Ts)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Ts.x),a.addScaledVector(o,Ts.y),a.addScaledVector(l,Ts.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return wu.setScalar(0),Su.setScalar(0),Eu.setScalar(0),wu.fromBufferAttribute(t,e),Su.fromBufferAttribute(t,n),Eu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wu,r.x),o.addScaledVector(Su,r.y),o.addScaledVector(Eu,r.z),o}static isFrontFacing(t,e,n,s){return $i.subVectors(n,e),Es.subVectors(t,e),$i.cross(Es).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),$i.cross(Es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;qr.subVectors(s,n),Yr.subVectors(r,n),vu.subVectors(t,n);let a=qr.dot(vu),c=Yr.dot(vu);if(a<=0&&c<=0)return e.copy(n);bu.subVectors(t,s);let h=qr.dot(bu),u=Yr.dot(bu);if(h>=0&&u<=h)return e.copy(s);let f=a*u-h*c;if(f<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(n).addScaledVector(qr,o);Mu.subVectors(t,r);let p=qr.dot(Mu),d=Yr.dot(Mu);if(d>=0&&p<=d)return e.copy(r);let _=p*c-a*d;if(_<=0&&c>=0&&d<=0)return l=c/(c-d),e.copy(n).addScaledVector(Yr,l);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return Pd.subVectors(r,s),l=(u-h)/(u-h+(p-d)),e.copy(s).addScaledVector(Pd,l);let g=1/(m+_+f);return o=_*g,l=f*g,e.copy(n).addScaledVector(qr,o).addScaledVector(Yr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ki=class{constructor(t=new at(1/0,1/0,1/0),e=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Zi):Zi.fromBufferAttribute(r,o),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vl.copy(n.boundingBox)),vl.applyMatrix4(t.matrixWorld),this.union(vl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ko),bl.subVectors(this.max,Ko),$r.subVectors(t.a,Ko),Zr.subVectors(t.b,Ko),jr.subVectors(t.c,Ko),!Tu(d1,$r,Zr,jr,bl)))return!1;Xs.subVectors(Zr,$r),qs.subVectors(jr,Zr),vr.subVectors($r,jr);let e=[0,-Xs.z,Xs.y,0,-qs.z,qs.y,0,-vr.z,vr.y,Xs.z,0,-Xs.x,qs.z,0,-qs.x,vr.z,0,-vr.x,-Xs.y,Xs.x,0,-qs.y,qs.x,0,-vr.y,vr.x,0];return Tu(e,$r,Zr,jr,bl)?(Ml.crossVectors(Xs,qs),e=[Ml.x,Ml.y,Ml.z],Tu(e,$r,Zr,jr,bl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Rs=[new at,new at,new at,new at,new at,new at,new at,new at],Zi=new at,vl=new ki,$r=new at,Zr=new at,jr=new at,Xs=new at,qs=new at,vr=new at,Ko=new at,bl=new at,Ml=new at,br=new at,d1=[1,0,0,0,1,0,0,0,1];function Tu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){br.fromArray(i,r);let l=s.x*Math.abs(br.x)+s.y*Math.abs(br.y)+s.z*Math.abs(br.z),a=t.dot(br),c=e.dot(br),h=n.dot(br);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var On=new at,wl=new Ut,p1=0,vi=class extends ji{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wf,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=t!==void 0?Th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wl.fromBufferAttribute(this,e),wl.applyMatrix3(t),this.setXY(e,wl.x,wl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyMatrix3(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyMatrix4(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyNormalMatrix(t),this.setXYZ(e,On.x,On.y,On.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.transformDirection(t),this.setXYZ(e,On.x,On.y,On.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rf(t,this.array)}};var yo=class extends vi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _o=class extends vi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends vi{constructor(t,e,n){super(new Float32Array(t),e,n)}},m1=new ki,Jo=new at,Ru=new at,ds=class{constructor(t=new at,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):m1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jo.subVectors(t,this.center);let e=Jo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Jo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ru.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jo.copy(t.center).add(Ru)),this.expandByPoint(Jo.copy(t.center).sub(Ru))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},g1=0,Fi=new Be,Au=new In,Kr=new at,Ii=new ki,Qo=new ki,as=new at,Sl=new at,El=new at,ke=class i extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kg(t)?_o:yo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fi.makeRotationFromQuaternion(t),this.applyMatrix4(Fi),this}rotateX(t){return Fi.makeRotationX(t),this.applyMatrix4(Fi),this}rotateY(t){return Fi.makeRotationY(t),this.applyMatrix4(Fi),this}rotateZ(t){return Fi.makeRotationZ(t),this.applyMatrix4(Fi),this}translate(t,e,n){return Fi.makeTranslation(t,e,n),this.applyMatrix4(Fi),this}scale(t,e,n){return Fi.makeScale(t,e,n),this.applyMatrix4(Fi),this}lookAt(t){return Au.lookAt(t),Au.updateMatrix(),this.applyMatrix4(Au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Sl.addVectors(this.boundingBox.min,Ii.min),El.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(Sl),this.boundingBox.expandByPoint(El)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(t){let n=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];Qo.setFromBufferAttribute(l),this.morphTargetsRelative?(Sl.addVectors(Ii.min,Qo.min),El.addVectors(Ii.max,Qo.max),Ii.expandByPoint(Sl),Ii.expandByPoint(El)):(Ii.expandByPoint(Qo.min),Ii.expandByPoint(Qo.max))}Ii.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)as.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(as));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)as.fromBufferAttribute(l,c),a&&(Kr.fromBufferAttribute(t,c),as.add(Kr)),s=Math.max(s,n.distanceToSquared(as))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new vi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let $=0;$<n.count;$++)l[$]=new at,a[$]=new at;let h=new at,u=new at,f=new at,p=new Ut,d=new Ut,_=new Ut,m=new at,g=new at;function y($,b,R){c[$]=c[b]=c[R]=1,h.fromBufferAttribute(n,$),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,R),p.fromBufferAttribute(r,$),d.fromBufferAttribute(r,b),_.fromBufferAttribute(r,R),u.sub(h),f.sub(h),d.sub(p),_.sub(p);let z=1/(d.x*_.y-_.x*d.y);isFinite(z)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-d.y).multiplyScalar(z),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(z),l[$].add(m),l[b].add(m),l[R].add(m),a[$].add(g),a[b].add(g),a[R].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let $=0,b=T.length;$<b;++$){let R=T[$],z=R.start,O=R.count;for(let B=z,A=Math.min(t.count,z+O);B<A;B+=3)y(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let v=new at,I=new at,w=new at,x=new at;function M($){w.fromBufferAttribute(s,$),x.copy(w);let b=l[$];v.copy(b),v.sub(w.multiplyScalar(w.dot(b))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),I.crossVectors(x,b);let z=I.dot(a[$])<0?-1:1;o.setXYZW($,v.x,v.y,v.z,z)}for(let $=0,b=n.count;$<b;++$)c[$]&&M($);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new vi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new at,r=new at,o=new at,l=new at,a=new at,c=new at,h=new at,u=new at;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,d),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),l.add(h),a.add(h),c.add(h),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)as.fromBufferAttribute(t,e),as.normalize(),t.setXYZ(e,as.x,as.y,as.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(a.length*h),p=0,d=0;for(let _=0,m=a.length;_<m;_++){l.isInterleavedBufferAttribute?p=a[_]*l.data.stride+l.offset:p=a[_]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new vi(f,h,u)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);a.push(p)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ga=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wf,this.updateRanges=[],this.version=0,this.uuid=ks()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Id(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Id(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Id(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ks()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var di=new at,vo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Th(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)di.fromBufferAttribute(this,e),di.applyMatrix4(t),this.setXYZ(e,di.x,di.y,di.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)di.fromBufferAttribute(this,e),di.applyNormalMatrix(t),this.setXYZ(e,di.x,di.y,di.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)di.fromBufferAttribute(this,e),di.transformDirection(t),this.setXYZ(e,di.x,di.y,di.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new vi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rf(t,this.data.array)}},Cu=new at,x1=new at,y1=new Fe,Kn=class{constructor(t=new at(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cu.subVectors(n,e).cross(x1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Cu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||y1.getNormalMatrix(t),s=this.coplanarPoint(Cu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_1=0,zi=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Io,this.side=ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ef,this.blendDst=nf,this.blendEquation=Pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ec,this.stencilZFail=ec,this.stencilZPass=ec,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},bo=class extends zi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jr,ta=new at,Qr=new at,to=new at,eo=new Ut,ea=new Ut,Wp=new Be,Tl=new at,na=new at,Rl=new at,Ld=new Ut,Pu=new Ut,Dd=new Ut,xa=class extends In{constructor(t=new bo){if(super(),this.isSprite=!0,this.type="Sprite",Jr===void 0){Jr=new ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ga(e,5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute("position",new vo(n,3,0,!1)),Jr.setAttribute("uv",new vo(n,2,3,!1))}this.geometry=Jr,this.material=t,this.center=new Ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Re('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qr.setFromMatrixScale(this.matrixWorld),Wp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),to.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qr.multiplyScalar(-to.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Al(Tl.set(-.5,-.5,0),to,o,Qr,s,r),Al(na.set(.5,-.5,0),to,o,Qr,s,r),Al(Rl.set(.5,.5,0),to,o,Qr,s,r),Ld.set(0,0),Pu.set(1,0),Dd.set(1,1);let l=t.ray.intersectTriangle(Tl,na,Rl,!1,ta);if(l===null&&(Al(na.set(-.5,.5,0),to,o,Qr,s,r),Pu.set(0,1),l=t.ray.intersectTriangle(Tl,Rl,na,!1,ta),l===null))return;let a=t.ray.origin.distanceTo(ta);a<t.near||a>t.far||e.push({distance:a,point:ta.clone(),uv:$s.getInterpolation(ta,Tl,na,Rl,Ld,Pu,Dd,new Ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Al(i,t,e,n,s,r){eo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ea.x=r*eo.x-s*eo.y,ea.y=s*eo.x+r*eo.y):ea.copy(eo),i.copy(t),i.x+=ea.x,i.y+=ea.y,i.applyMatrix4(Wp)}var As=new at,Iu=new at,Cl=new at,Pl=new at,Is=class{constructor(t=new at,e=new at(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,As)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=As.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(As.copy(this.origin).addScaledVector(this.direction,e),As.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Iu.copy(t).add(e).multiplyScalar(.5),Cl.copy(e).sub(t).normalize(),Pl.copy(this.origin).sub(Iu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Cl),l=Pl.dot(this.direction),a=-Pl.dot(Cl),c=Pl.lengthSq(),h=Math.abs(1-o*o),u,f,p,d;if(h>0)if(u=o*a-l,f=o*l-a,d=r*h,u>=0)if(f>=-d)if(f<=d){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*l)+f*(o*u+f+2*a)+c}else f=r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;else f=-r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;else f<=-d?(u=Math.max(0,-(-o*r+l)),f=u>0?-r:Math.min(Math.max(-r,-a),r),p=-u*u+f*(f+2*a)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-a),r),p=f*(f+2*a)+c):(u=Math.max(0,-(o*r+l)),f=u>0?r:Math.min(Math.max(-r,-a),r),p=-u*u+f*(f+2*a)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Iu).addScaledVector(Cl,f),p}intersectSphere(t,e){if(t.radius<0)return null;As.subVectors(t.center,this.origin);let n=As.dot(this.direction),s=As.dot(As)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-f.z)*u,a=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,a=(t.min.z-f.z)*u),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,As)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,u=t.x-o.x,f=t.y-o.y,p=t.z-o.z,d=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,T=n.z-o.z,v=Math.abs(a),I=Math.abs(c),w=Math.abs(h),x,M,$,b,R,z,O,B,A,P,L,D;if(v>=I&&v>=w?($=a,z=u,A=d,D=g,a>=0?(x=c,M=h,b=f,R=p,O=_,B=m,P=y,L=T):(x=h,M=c,b=p,R=f,O=m,B=_,P=T,L=y)):I>=w?($=c,z=f,A=_,D=y,c>=0?(x=h,M=a,b=p,R=u,O=m,B=d,P=T,L=g):(x=a,M=h,b=u,R=p,O=d,B=m,P=g,L=T)):($=h,z=p,A=m,D=T,h>=0?(x=a,M=c,b=u,R=f,O=d,B=_,P=g,L=y):(x=c,M=a,b=f,R=u,O=_,B=d,P=y,L=g)),$===0)return null;let E=x/$,k=M/$,Y=1/$,S=b-E*z,C=R-k*z,N=O-E*A,H=B-k*A,F=P-E*D,W=L-k*D,j=F*H-W*N,ut=S*W-C*F,pt=N*C-H*S;if(s){if(j<0||ut<0||pt<0)return null}else if((j<0||ut<0||pt<0)&&(j>0||ut>0||pt>0))return null;let mt=j+ut+pt;if(mt===0)return null;let Mt=Y*(j*z+ut*A+pt*D);return(mt>0?Mt<0:Mt>0)?null:this.at(Mt/mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hn=class extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nd=new Be,Mr=new Is,Il=new ds,Ud=new at,Ll=new at,Dl=new at,Nl=new at,Od=new at,Fd=new at,Bd=new at,Ul=new Ut,Ol=new Ut,Fl=new Ut,Lu=new en,Bl=new en,kd=new at,kl=new at,Ge=class extends In{constructor(t=new ke,e=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){Bl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=a[c];u!==0&&(Lu.fromBufferAttribute(o[c],e),l?Bl.addScaledVector(Lu,u):Bl.addScaledVector(Lu.sub(n),u))}n.add(Bl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(r),Mr.copy(t.ray).recast(t.near),!(Il.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(Il,Ud)===null||Mr.origin.distanceToSquared(Ud)>(t.far-t.near)**2))&&(Nd.copy(r).invert(),Mr.copy(t.ray).applyMatrix4(Nd),!(n.boundingBox!==null&&Mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let d=0,_=f.length;d<_;d++){let m=f[d],g=o[m.materialIndex],y=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,I=T;v<I;v+=3){let w=l.getX(v),x=l.getX(v+1),M=l.getX(v+2);s=zl(this,g,t,n,c,h,u,w,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=d,g=_;m<g;m+=3){let y=l.getX(m),T=l.getX(m+1),v=l.getX(m+2);s=zl(this,o,t,n,c,h,u,y,T,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let d=0,_=f.length;d<_;d++){let m=f[d],g=o[m.materialIndex],y=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,I=T;v<I;v+=3){let w=v,x=v+1,M=v+2;s=zl(this,g,t,n,c,h,u,w,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=d,g=_;m<g;m+=3){let y=m,T=m+1,v=m+2;s=zl(this,o,t,n,c,h,u,y,T,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function v1(i,t,e,n,s,r,o,l){let a;if(t.side===Qn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===ir,l),a===null)return null;kl.copy(l),kl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(kl);return c<e.near||c>e.far?null:{distance:c,point:kl.clone(),object:i}}function zl(i,t,e,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,Ll),i.getVertexAttribute("position",a,Dl),i.getVertexAttribute("position",c,Nl);let h=v1(i,t,e,n,Ll,Dl,Nl,kd);if(h){let u=new at;$s.getBarycoord(kd,Ll,Dl,Nl,u),s&&(i.getVertexAttribute("uv",l,Ul),i.getVertexAttribute("uv",a,Ol),i.getVertexAttribute("uv",c,Fl),h.uv=new Ut().addScaledVector(Ul,u.x).addScaledVector(Ol,u.y).addScaledVector(Fl,u.z)),r&&(i.getVertexAttribute("uv1",l,Ul),i.getVertexAttribute("uv1",a,Ol),i.getVertexAttribute("uv1",c,Fl),h.uv1=new Ut().addScaledVector(Ul,u.x).addScaledVector(Ol,u.y).addScaledVector(Fl,u.z)),o&&(i.getVertexAttribute("normal",l,Od),i.getVertexAttribute("normal",a,Fd),i.getVertexAttribute("normal",c,Bd),h.normal=new at().addScaledVector(Od,u.x).addScaledVector(Fd,u.y).addScaledVector(Bd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new at,materialIndex:0};$s.getNormal(Ll,Dl,Nl,f.normal),h.face=f,h.barycoord=u}return h}var mi=class extends Jn{constructor(t=null,e=1,n=1,s,r,o,l,a,c=fn,h=fn,u,f){super(null,o,l,a,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mo=class extends vi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},no=new Be,zd=new Be,Hl=[],Hd=new ki,b1=new Be,ia=new Ge,sa=new ds,li=class extends Ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,b1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,no),Hd.copy(t.boundingBox).applyMatrix4(no),this.boundingBox.union(Hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,no),sa.copy(t.boundingSphere).applyMatrix4(no),this.boundingSphere.union(sa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(n),t.ray.intersectsSphere(sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,no),zd.multiplyMatrices(n,no),ia.matrixWorld=zd,ia.raycast(t,Hl);for(let o=0,l=Hl.length;o<l;o++){let a=Hl[o];a.instanceId=r,a.object=this,e.push(a)}Hl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mi(new Float32Array(s*this.count),s,this.count,qc,gi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},wr=new ds,M1=new Ut(.5,.5),Gl=new at,Zs=class{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bi,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],_=r[9],m=r[10],g=r[11],y=r[12],T=r[13],v=r[14],I=r[15];if(s[0].setComponents(c-o,p-h,g-d,I-y).normalize(),s[1].setComponents(c+o,p+h,g+d,I+y).normalize(),s[2].setComponents(c+l,p+u,g+_,I+T).normalize(),s[3].setComponents(c-l,p-u,g-_,I-T).normalize(),n)s[4].setComponents(a,f,m,v).normalize(),s[5].setComponents(c-a,p-f,g-m,I-v).normalize();else if(s[4].setComponents(c-a,p-f,g-m,I-v).normalize(),e===Bi)s[5].setComponents(c+a,p+f,g+m,I+v).normalize();else if(e===uo)s[5].setComponents(a,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(t){wr.center.set(0,0,0);let e=M1.distanceTo(t.center);return wr.radius=.7071067811865476+e,wr.applyMatrix4(t.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Gl.x=s.normal.x>0?t.max.x:t.min.x,Gl.y=s.normal.y>0?t.max.y:t.min.y,Gl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gd=new Be,mc=class i{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zs),n[s].setFromProjectionMatrix(Gd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var wo=class extends zi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},gc=new at,xc=new at,Vd=new Be,ra=new Is,Vl=new ds,Du=new at,Wd=new at,yc=class extends In{constructor(t=new ke,e=new wo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)gc.fromBufferAttribute(e,s-1),xc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=gc.distanceTo(xc);t.setAttribute("lineDistance",new de(n,1))}else Ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(s),Vl.radius+=r,t.ray.intersectsSphere(Vl)===!1)return;Vd.copy(s).invert(),ra.copy(t.ray).applyMatrix4(Vd);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=p,m=d-1;_<m;_+=c){let g=h.getX(_),y=h.getX(_+1),T=Wl(this,t,ra,a,g,y,_);T&&e.push(T)}if(this.isLineLoop){let _=h.getX(d-1),m=h.getX(p),g=Wl(this,t,ra,a,_,m,d-1);g&&e.push(g)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let _=p,m=d-1;_<m;_+=c){let g=Wl(this,t,ra,a,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=Wl(this,t,ra,a,d-1,p,d-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Wl(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if(gc.fromBufferAttribute(l,s),xc.fromBufferAttribute(l,r),e.distanceSqToSegment(gc,xc,Du,Wd)>n)return;Du.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Du);if(!(c<t.near||c>t.far))return{distance:c,point:Wd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Xd=new at,qd=new at,ya=class extends yc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Xd.fromBufferAttribute(e,s),qd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xd.distanceTo(qd);t.setAttribute("lineDistance",new de(n,1))}else Ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var js=class extends zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yd=new Be,Vu=new Is,Xl=new ds,ql=new at,Er=class extends In{constructor(t=new ke,e=new js){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xl.copy(n.boundingSphere),Xl.applyMatrix4(s),Xl.radius+=r,t.ray.intersectsSphere(Xl)===!1)return;Yd.copy(s).invert(),Vu.copy(t.ray).applyMatrix4(Yd);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=f,_=p;d<_;d++){let m=c.getX(d);ql.fromBufferAttribute(u,m),$d(ql,m,a,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let d=f,_=p;d<_;d++)ql.fromBufferAttribute(u,d),$d(ql,d,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function $d(i,t,e,n,s,r,o){let l=Vu.distanceSqToPoint(i);if(l<e){let a=new at;Vu.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _a=class extends Jn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=fn,this.minFilter=fn,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this}};var va=class extends Jn{constructor(t=[],e=Fs,n,s,r,o,l,a,c,h){super(t,e,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gn=class extends Jn{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ls=class extends Jn{constructor(t,e,n=Ji,s,r,o,l=fn,a=fn,c,h=fs,u=1){if(h!==fs&&h!==xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ba=class extends Ls{constructor(t,e=Ji,n=Fs,s,r,o=fn,l=fn,a,c=fs){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,a,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ma=class extends Jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ce=class i extends ke{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function d(_,m,g,y,T,v,I,w,x,M,$){let b=v/x,R=I/M,z=v/2,O=I/2,B=w/2,A=x+1,P=M+1,L=0,D=0,E=new at;for(let k=0;k<P;k++){let Y=k*R-O;for(let S=0;S<A;S++){let C=S*b-z;E[_]=C*y,E[m]=Y*T,E[g]=B,c.push(E.x,E.y,E.z),E[_]=0,E[m]=0,E[g]=w>0?1:-1,h.push(E.x,E.y,E.z),u.push(S/x),u.push(1-k/M),L+=1}}for(let k=0;k<M;k++)for(let Y=0;Y<x;Y++){let S=f+Y+A*k,C=f+Y+A*(k+1),N=f+(Y+1)+A*(k+1),H=f+(Y+1)+A*k;a.push(S,C,H),a.push(C,N,H),D+=6}l.addGroup(p,D,$),p+=D,f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Tr=class i extends ke{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],a=[],c=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,d=n*2+r,_=s+1,m=new at,g=new at;for(let y=0;y<=d;y++){let T=0,v=0,I=0,w=0;if(y<=n){let $=y/n,b=$*Math.PI/2;v=-h-t*Math.cos(b),I=t*Math.sin(b),w=-t*Math.cos(b),T=$*u}else if(y<=n+r){let $=(y-n)/r;v=-h+$*e,I=t,w=0,T=u+$*f}else{let $=(y-n-r)/n,b=$*Math.PI/2;v=h+t*Math.sin(b),I=t*Math.cos(b),w=t*Math.sin(b),T=u+f+$*u}let x=Math.max(0,Math.min(1,T/p)),M=0;y===0?M=-.5/s:y===d&&(M=.5/s);for(let $=0;$<=s;$++){let b=$/s,R=b*Math.PI*2,z=Math.sin(R),O=Math.cos(R);g.x=-I*O,g.y=v,g.z=I*z,l.push(g.x,g.y,g.z),m.set(-I*O,w,I*z),m.normalize(),a.push(m.x,m.y,m.z),c.push(b+M,x)}if(y>0){let $=(y-1)*_;for(let b=0;b<s;b++){let R=$+b,z=$+b+1,O=y*_+b,B=y*_+b+1;o.push(R,z,O),o.push(z,B,O)}}}this.setIndex(o),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Li=class i extends ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],a=[],c=new at,h=new Ut;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,a.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_e=class i extends ke{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,_=[],m=n/2,g=0;y(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(p,2));function y(){let v=new at,I=new at,w=0,x=(e-t)/n;for(let M=0;M<=r;M++){let $=[],b=M/r,R=b*(e-t)+t;for(let z=0;z<=s;z++){let O=z/s,B=O*a+l,A=Math.sin(B),P=Math.cos(B);I.x=R*A,I.y=-b*n+m,I.z=R*P,u.push(I.x,I.y,I.z),v.set(A,x,P).normalize(),f.push(v.x,v.y,v.z),p.push(O,1-b),$.push(d++)}_.push($)}for(let M=0;M<s;M++)for(let $=0;$<r;$++){let b=_[$][M],R=_[$+1][M],z=_[$+1][M+1],O=_[$][M+1];(t>0||$!==0)&&(h.push(b,R,O),w+=3),(e>0||$!==r-1)&&(h.push(R,z,O),w+=3)}c.addGroup(g,w,0),g+=w}function T(v){let I=d,w=new Ut,x=new at,M=0,$=v===!0?t:e,b=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),d++;let R=d;for(let z=0;z<=s;z++){let B=z/s*a+l,A=Math.cos(B),P=Math.sin(B);x.x=$*P,x.y=m*b,x.z=$*A,u.push(x.x,x.y,x.z),f.push(0,b,0),w.x=A*.5+.5,w.y=P*.5*b+.5,p.push(w.x,w.y),d++}for(let z=0;z<s;z++){let O=I+z,B=R+z;v===!0?h.push(B,B+1,O):h.push(B+1,B,O),M+=3}c.addGroup(g,M,v===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ds=class i extends _e{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wa=class i extends ke{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let T=new at,v=new at,I=new at;for(let w=0;w<e.length;w+=3)p(e[w+0],T),p(e[w+1],v),p(e[w+2],I),a(T,v,I,y)}function a(y,T,v,I){let w=I+1,x=[];for(let M=0;M<=w;M++){x[M]=[];let $=y.clone().lerp(v,M/w),b=T.clone().lerp(v,M/w),R=w-M;for(let z=0;z<=R;z++)z===0&&M===w?x[M][z]=$:x[M][z]=$.clone().lerp(b,z/R)}for(let M=0;M<w;M++)for(let $=0;$<2*(w-M)-1;$++){let b=Math.floor($/2);$%2===0?(f(x[M][b+1]),f(x[M+1][b]),f(x[M][b])):(f(x[M][b+1]),f(x[M+1][b+1]),f(x[M+1][b]))}}function c(y){let T=new at;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(y),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function h(){let y=new at;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let v=m(y)/2/Math.PI+.5,I=g(y)/Math.PI+.5;o.push(v,1-I)}d(),u()}function u(){for(let y=0;y<o.length;y+=6){let T=o[y+0],v=o[y+2],I=o[y+4],w=Math.max(T,v,I),x=Math.min(T,v,I);w>.9&&x<.1&&(T<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),I<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,T){let v=y*3;T.x=t[v+0],T.y=t[v+1],T.z=t[v+2]}function d(){let y=new at,T=new at,v=new at,I=new at,w=new Ut,x=new Ut,M=new Ut;for(let $=0,b=0;$<r.length;$+=9,b+=6){y.set(r[$+0],r[$+1],r[$+2]),T.set(r[$+3],r[$+4],r[$+5]),v.set(r[$+6],r[$+7],r[$+8]),w.set(o[b+0],o[b+1]),x.set(o[b+2],o[b+3]),M.set(o[b+4],o[b+5]),I.copy(y).add(T).add(v).divideScalar(3);let R=m(I);_(w,b+0,y,R),_(x,b+2,T,R),_(M,b+4,v,R)}}function _(y,T,v,I){I<0&&y.x===1&&(o[T]=y.x-1),v.x===0&&v.z===0&&(o[T]=I/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=e||(o.isVector2?new Ut:new at);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new at,s=[],r=[],o=[],l=new at,a=new Be;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new at)}r[0]=new at,o[0]=new at;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let d=Math.acos(Ne(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(a.makeRotationAxis(l,d))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ne(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(a.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},So=class extends Di{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new Ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=a-this.aX,p=c-this.aY;a=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_c=class extends So{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Af(){let i=0,t=0,e=0,n=0;function s(r,o,l,a){i=r,t=l,e=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,h,u){let f=(o-r)/c-(l-r)/(c+h)+(l-o)/h,p=(l-o)/h-(a-o)/(h+u)+(a-l)/u;f*=h,p*=h,s(o,l,f,p)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var Zd=new at,jd=new at,Nu=new Af,Uu=new Af,Ou=new Af,Fn=class extends Di{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new at){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(jd.subVectors(s[0],s[1]).add(s[0]),c=jd);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Zd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),d<1e-4&&(d=_),m<1e-4&&(m=_),Nu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,d,_,m),Uu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,d,_,m),Ou.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,d,_,m)}else this.curveType==="catmullrom"&&(Nu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Uu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ou.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Nu.calc(a),Uu.calc(a),Ou.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,a=i*l;return(2*e-2*n+r+o)*a+(-3*e+3*n-2*r-o)*l+r*i+e}function w1(i,t){let e=1-i;return e*e*t}function S1(i,t){return 2*(1-i)*i*t}function E1(i,t){return i*i*t}function ca(i,t,e,n){return w1(i,t)+S1(i,e)+E1(i,n)}function T1(i,t){let e=1-i;return e*e*e*t}function R1(i,t){let e=1-i;return 3*e*e*i*t}function A1(i,t){return 3*(1-i)*i*i*t}function C1(i,t){return i*i*i*t}function ha(i,t,e,n,s){return T1(i,t)+R1(i,e)+A1(i,n)+C1(i,s)}var Sa=class extends Di{constructor(t=new Ut,e=new Ut,n=new Ut,s=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(ha(t,s.x,r.x,o.x,l.x),ha(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vc=class extends Di{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(ha(t,s.x,r.x,o.x,l.x),ha(t,s.y,r.y,o.y,l.y),ha(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ea=class extends Di{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ns=class extends Di{constructor(t=new at,e=new at){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends Di{constructor(t=new Ut,e=new Ut,n=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ca(t,s.x,r.x,o.x),ca(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends Di{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ca(t,s.x,r.x,o.x),ca(t,s.y,r.y,o.y),ca(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Us=class extends Di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Kd(l,a.x,c.x,h.x,u.x),Kd(l,a.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ut().fromArray(s))}return this}},bc=Object.freeze({__proto__:null,ArcCurve:_c,CatmullRomCurve3:Fn,CubicBezierCurve:Sa,CubicBezierCurve3:vc,EllipseCurve:So,LineCurve:Ea,LineCurve3:Ns,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:Ra,SplineCurve:Us}),Mc=class extends Di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(l);for(let c=0;c<a.length;c++){let h=a[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new bc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},wn=class extends Mc{constructor(t){super(),this.type="Path",this.currentPoint=new Ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ea(this.currentPoint.clone(),new Ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ta(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let l=new Sa(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s),new Ut(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Us(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+l,e+a,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,l,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,l,a),this}absellipse(t,e,n,s,r,o,l,a){let c=new So(t,e,n,s,r,o,l,a);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},be=class extends wn{constructor(t){super(t),this.uuid=ks(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new wn().fromJSON(s))}return this}};function P1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Xp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=U1(i,t,r,e)),i.length>80*e){l=i[0],a=i[1];let h=l,u=a;for(let f=e;f<s;f+=e){let p=i[f],d=i[f+1];p<l&&(l=p),d<a&&(a=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-l,u-a),c=c!==0?32767/c:0}return Aa(r,o,e,l,a,c,0),o}function Xp(i,t,e,n,s){let r;if(s===q1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Jd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Jd(o/n|0,i[o],i[o+1],r);return r&&Eo(r,r.next)&&(Pa(r),r=r.next),r}function Rr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Eo(e,e.next)||En(e.prev,e,e.next)===0)){if(Pa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Aa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&z1(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?L1(i,n,s,r):I1(i)){t.push(a.i,i.i,c.i),Pa(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=D1(Rr(i),t),Aa(i,t,e,n,s,r,2)):o===2&&N1(i,t,e,n,s,r):Aa(Rr(i),t,e,n,s,r,1);break}}}function I1(i){let t=i.prev,e=i,n=i.next;if(En(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,l=t.y,a=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(l,a,c),f=Math.max(s,r,o),p=Math.max(l,a,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&oa(s,l,r,a,o,c,d.x,d.y)&&En(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function L1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(En(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(l,a,c),d=Math.min(h,u,f),_=Math.max(l,a,c),m=Math.max(h,u,f),g=Wu(p,d,t,e,n),y=Wu(_,m,t,e,n),T=i.prevZ,v=i.nextZ;for(;T&&T.z>=g&&v&&v.z<=y;){if(T.x>=p&&T.x<=_&&T.y>=d&&T.y<=m&&T!==s&&T!==o&&oa(l,h,a,u,c,f,T.x,T.y)&&En(T.prev,T,T.next)>=0||(T=T.prevZ,v.x>=p&&v.x<=_&&v.y>=d&&v.y<=m&&v!==s&&v!==o&&oa(l,h,a,u,c,f,v.x,v.y)&&En(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;T&&T.z>=g;){if(T.x>=p&&T.x<=_&&T.y>=d&&T.y<=m&&T!==s&&T!==o&&oa(l,h,a,u,c,f,T.x,T.y)&&En(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=_&&v.y>=d&&v.y<=m&&v!==s&&v!==o&&oa(l,h,a,u,c,f,v.x,v.y)&&En(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function D1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Eo(n,s)&&Yp(n,e,e.next,s)&&Ca(n,s)&&Ca(s,n)&&(t.push(n.i,e.i,s.i),Pa(e),Pa(e.next),e=i=s),e=e.next}while(e!==i);return Rr(e)}function N1(i,t,e,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&V1(o,l)){let a=$p(o,l);o=Rr(o,o.next),a=Rr(a,a.next),Aa(o,t,e,n,s,r,0),Aa(a,t,e,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function U1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let l=t[r]*n,a=r<o-1?t[r+1]*n:i.length,c=Xp(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(G1(c))}s.sort(O1);for(let r=0;r<s.length;r++)e=F1(s[r],e);return e}function O1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function F1(i,t){let e=B1(i,t);if(!e)return t;let n=$p(e,i);return Rr(n,n.next),Rr(e,e.next)}function B1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Eo(i,e))return e;do{if(Eo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,a=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=a&&n!==e.x&&qp(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Ca(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&k1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==l);return o}function k1(i,t){return En(i.prev,i,t.prev)<0&&En(t.next,i,i.next)<0}function z1(i,t,e,n){let s=i;do s.z===0&&(s.z=Wu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,H1(s)}function H1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,l=0;for(let c=0;c<e&&(l++,o=o.nextZ,!!o);c++);let a=e;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Wu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function G1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qp(i,t,e,n,s,r,o,l){return(s-o)*(t-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(n-l)}function oa(i,t,e,n,s,r,o,l){return!(i===o&&t===l)&&qp(i,t,e,n,s,r,o,l)}function V1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!W1(i,t)&&(Ca(i,t)&&Ca(t,i)&&X1(i,t)&&(En(i.prev,i,t.prev)||En(i,t.prev,t))||Eo(i,t)&&En(i.prev,i,i.next)>0&&En(t.prev,t,t.next)>0)}function En(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Eo(i,t){return i.x===t.x&&i.y===t.y}function Yp(i,t,e,n){let s=$l(En(i,t,e)),r=$l(En(i,t,n)),o=$l(En(e,n,i)),l=$l(En(e,n,t));return!!(s!==r&&o!==l||s===0&&Yl(i,e,t)||r===0&&Yl(i,n,t)||o===0&&Yl(e,i,n)||l===0&&Yl(e,t,n))}function Yl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $l(i){return i>0?1:i<0?-1:0}function W1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Yp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ca(i,t){return En(i.prev,i,i.next)<0?En(i,t,i.next)>=0&&En(i,i.prev,t)>=0:En(i,t,i.prev)<0||En(i,i.next,t)<0}function X1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $p(i,t){let e=Xu(i.i,i.x,i.y),n=Xu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jd(i,t,e,n){let s=Xu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function q1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var qu=class{static triangulate(t,e,n=2){return P1(t,e,n)}},us=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Qd(t),tp(n,t);let o=t.length;e.forEach(Qd);for(let a=0;a<e.length;a++)s.push(o),o+=e[a].length,tp(n,e[a]);let l=qu.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function Qd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function tp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ue=class i extends ke{constructor(t=new be([new Ut(.5,.5),new Ut(-.5,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,a=t.length;l<a;l++){let c=t[l];o(c)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function o(l){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Y1,T,v=!1,I,w,x,M;if(g){T=g.getSpacedPoints(h),v=!0,f=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;I=g.computeFrenetFrames(h,Q),w=new at,x=new at,M=new at}f||(m=0,p=0,d=0,_=0);let $=l.extractPoints(c),b=$.shape,R=$.holes;!us.isClockWise(b)&&(b=b.reverse());for(let Q=0,Z=R.length;Q<Z;Q++){let U=R[Q];us.isClockWise(U)&&(R[Q]=U.reverse())}function O(Q){let U=10000000000000001e-36,G=Q[0];for(let it=1;it<=Q.length;it++){let q=it%Q.length,et=Q[q],lt=et.x-G.x,gt=et.y-G.y,xt=lt*lt+gt*gt,tt=Math.max(Math.abs(et.x),Math.abs(et.y),Math.abs(G.x),Math.abs(G.y)),kt=U*tt*tt;if(xt<=kt){Q.splice(q,1),it--;continue}G=et}}O(b),R.forEach(O);let B=R.length,A=b;for(let Q=0;Q<B;Q++){let Z=R[Q];b=b.concat(Z)}function P(Q,Z,U){return Z||Re("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(Z,U)}let L=b.length;function D(Q,Z,U){let G,it,q,et=Q.x-Z.x,lt=Q.y-Z.y,gt=U.x-Q.x,xt=U.y-Q.y,tt=et*et+lt*lt,kt=et*xt-lt*gt;if(Math.abs(kt)>Number.EPSILON){let Pt=Math.sqrt(tt),It=Math.sqrt(gt*gt+xt*xt),Ft=Z.x-lt/Pt,$t=Z.y+et/Pt,Yt=U.x-xt/It,Qt=U.y+gt/It,rt=((Yt-Ft)*xt-(Qt-$t)*gt)/(et*xt-lt*gt);G=Ft+et*rt-Q.x,it=$t+lt*rt-Q.y;let V=G*G+it*it;if(V<=2)return new Ut(G,it);q=Math.sqrt(V/2)}else{let Pt=!1;et>Number.EPSILON?gt>Number.EPSILON&&(Pt=!0):et<-Number.EPSILON?gt<-Number.EPSILON&&(Pt=!0):Math.sign(lt)===Math.sign(xt)&&(Pt=!0),Pt?(G=-lt,it=et,q=Math.sqrt(tt)):(G=et,it=lt,q=Math.sqrt(tt/2))}return new Ut(G/q,it/q)}let E=[];for(let Q=0,Z=A.length,U=Z-1,G=Q+1;Q<Z;Q++,U++,G++)U===Z&&(U=0),G===Z&&(G=0),E[Q]=D(A[Q],A[U],A[G]);let k=[],Y,S=E.concat();for(let Q=0,Z=B;Q<Z;Q++){let U=R[Q];Y=[];for(let G=0,it=U.length,q=it-1,et=G+1;G<it;G++,q++,et++)q===it&&(q=0),et===it&&(et=0),Y[G]=D(U[G],U[q],U[et]);k.push(Y),S=S.concat(Y)}let C;if(m===0)C=us.triangulateShape(A,R);else{let Q=[],Z=[];for(let U=0;U<m;U++){let G=U/m,it=p*Math.cos(G*Math.PI/2),q=d*Math.sin(G*Math.PI/2)+_;for(let et=0,lt=A.length;et<lt;et++){let gt=P(A[et],E[et],q);ut(gt.x,gt.y,-it),G===0&&Q.push(gt)}for(let et=0,lt=B;et<lt;et++){let gt=R[et];Y=k[et];let xt=[];for(let tt=0,kt=gt.length;tt<kt;tt++){let Pt=P(gt[tt],Y[tt],q);ut(Pt.x,Pt.y,-it),G===0&&xt.push(Pt)}G===0&&Z.push(xt)}}C=us.triangulateShape(Q,Z)}let N=C.length,H=d+_;for(let Q=0;Q<L;Q++){let Z=f?P(b[Q],S[Q],H):b[Q];v?(x.copy(I.normals[0]).multiplyScalar(Z.x),w.copy(I.binormals[0]).multiplyScalar(Z.y),M.copy(T[0]).add(x).add(w),ut(M.x,M.y,M.z)):ut(Z.x,Z.y,0)}for(let Q=1;Q<=h;Q++)for(let Z=0;Z<L;Z++){let U=f?P(b[Z],S[Z],H):b[Z];v?(x.copy(I.normals[Q]).multiplyScalar(U.x),w.copy(I.binormals[Q]).multiplyScalar(U.y),M.copy(T[Q]).add(x).add(w),ut(M.x,M.y,M.z)):ut(U.x,U.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){let Z=Q/m,U=p*Math.cos(Z*Math.PI/2),G=d*Math.sin(Z*Math.PI/2)+_;for(let it=0,q=A.length;it<q;it++){let et=P(A[it],E[it],G);ut(et.x,et.y,u+U)}for(let it=0,q=R.length;it<q;it++){let et=R[it];Y=k[it];for(let lt=0,gt=et.length;lt<gt;lt++){let xt=P(et[lt],Y[lt],G);v?ut(xt.x,xt.y+T[h-1].y,T[h-1].x+U):ut(xt.x,xt.y,u+U)}}}F(),W();function F(){let Q=s.length/3;if(f){let Z=0,U=L*Z;for(let G=0;G<N;G++){let it=C[G];pt(it[2]+U,it[1]+U,it[0]+U)}Z=h+m*2,U=L*Z;for(let G=0;G<N;G++){let it=C[G];pt(it[0]+U,it[1]+U,it[2]+U)}}else{for(let Z=0;Z<N;Z++){let U=C[Z];pt(U[2],U[1],U[0])}for(let Z=0;Z<N;Z++){let U=C[Z];pt(U[0]+L*h,U[1]+L*h,U[2]+L*h)}}n.addGroup(Q,s.length/3-Q,0)}function W(){let Q=s.length/3,Z=0;j(A,Z),Z+=A.length;for(let U=0,G=R.length;U<G;U++){let it=R[U];j(it,Z),Z+=it.length}n.addGroup(Q,s.length/3-Q,1)}function j(Q,Z){let U=Q.length;for(;--U>=0;){let G=U,it=U-1;it<0&&(it=Q.length-1);for(let q=0,et=h+m*2;q<et;q++){let lt=L*q,gt=L*(q+1),xt=Z+G+lt,tt=Z+it+lt,kt=Z+it+gt,Pt=Z+G+gt;mt(xt,tt,kt,Pt)}}}function ut(Q,Z,U){a.push(Q),a.push(Z),a.push(U)}function pt(Q,Z,U){Mt(Q),Mt(Z),Mt(U);let G=s.length/3,it=y.generateTopUV(n,s,G-3,G-2,G-1);ft(it[0]),ft(it[1]),ft(it[2])}function mt(Q,Z,U,G){Mt(Q),Mt(Z),Mt(G),Mt(Z),Mt(U),Mt(G);let it=s.length/3,q=y.generateSideWallUV(n,s,it-6,it-3,it-2,it-1);ft(q[0]),ft(q[1]),ft(q[3]),ft(q[1]),ft(q[2]),ft(q[3])}function Mt(Q){s.push(a[Q*3+0]),s.push(a[Q*3+1]),s.push(a[Q*3+2])}function ft(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new bc[s.type]().fromJSON(s)),new i(n,t.options)}},Y1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],l=t[n*3],a=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Ut(r,o),new Ut(l,a),new Ut(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],l=t[e*3+1],a=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],d=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(l-h)<Math.abs(o-c)?[new Ut(o,1-a),new Ut(c,1-u),new Ut(f,1-d),new Ut(_,1-g)]:[new Ut(l,1-a),new Ut(h,1-u),new Ut(p,1-d),new Ut(m,1-g)]}};function $1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ar=class i extends wa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ni=class i extends ke{constructor(t=[new Ut(0,-.5),new Ut(.5,0),new Ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ne(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],h=1/e,u=new at,f=new Ut,p=new at,d=new at,_=new at,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,p.x=g*1,p.y=-m,p.z=g*0,_.copy(p),p.normalize(),a.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),a.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),a.push(p.x,p.y,p.z),_.copy(d)}for(let y=0;y<=e;y++){let T=n+y*h*s,v=Math.sin(T),I=Math.cos(T);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*v,u.y=t[w].y,u.z=t[w].x*I,o.push(u.x,u.y,u.z),f.x=y/e,f.y=w/(t.length-1),l.push(f.x,f.y);let x=a[3*w+0]*v,M=a[3*w+1],$=a[3*w+0]*I;c.push(x,M,$)}}for(let y=0;y<e;y++)for(let T=0;T<t.length-1;T++){let v=T+y*t.length,I=v,w=v+t.length,x=v+t.length+1,M=v+1;r.push(I,w,M),r.push(x,M,w)}this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("uv",new de(l,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ia=class i extends wa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ze=class i extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,u=t/l,f=e/a,p=[],d=[],_=[],m=[];for(let g=0;g<h;g++){let y=g*f-o;for(let T=0;T<c;T++){let v=T*u-r;d.push(v,-y,0),_.push(0,0,1),m.push(T/l),m.push(1-g/a)}}for(let g=0;g<a;g++)for(let y=0;y<l;y++){let T=y+c*g,v=y+c*(g+1),I=y+1+c*(g+1),w=y+1+c*g;p.push(T,v,w),p.push(v,I,w)}this.setIndex(p),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Hi=class i extends ke{constructor(t=new be([new Ut(0,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],l=0,a=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(l,a,h),l+=a,a=0;this.setIndex(n),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(r,3)),this.setAttribute("uv",new de(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),p=f.shape,d=f.holes;us.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let y=d[m];us.isClockWise(y)===!0&&(d[m]=y.reverse())}let _=us.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let y=d[m];p=p.concat(y)}for(let m=0,g=p.length;m<g;m++){let y=p[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=_.length;m<g;m++){let y=_[m],T=y[0]+u,v=y[1]+u,I=y[2]+u;n.push(T,v,I),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Z1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Z1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Me=class i extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new at,f=new at,p=[],d=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],T=g/n,v=o+T*l,I=t*Math.cos(v),w=Math.sqrt(t*t-I*I),x=0;g===0&&o===0?x=.5/e:g===n&&a===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let $=M/e,b=s+$*r;u.x=-w*Math.cos(b),u.y=I,u.z=w*Math.sin(b),d.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push($+x,1-T),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let T=h[g][y+1],v=h[g][y],I=h[g+1][y],w=h[g+1][y+1];(g!==0||o>0)&&p.push(T,v,w),(g!==n-1||a<Math.PI)&&p.push(v,I,w)}this.setIndex(p),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gn=class i extends ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],h=[],u=[],f=new at,p=new at,d=new at;for(let _=0;_<=n;_++){let m=o+_/n*l;for(let g=0;g<=s;g++){let y=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(y),p.y=(t+e*Math.cos(m))*Math.sin(y),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,v=(s+1)*_+m;a.push(g,y,v),a.push(y,T,v)}this.setIndex(a),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Tn=class i extends ke{constructor(t=new Ra(new at(-1,-1,0),new at(-1,1,0),new at(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new at,a=new at,c=new Ut,h=new at,u=[],f=[],p=[],d=[];_(),this.setIndex(d),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(p,2));function _(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),y(),g()}function m(T){h=t.getPointAt(T/e,h);let v=o.normals[T],I=o.binormals[T];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,M=Math.sin(x),$=-Math.cos(x);a.x=$*v.x+M*I.x,a.y=$*v.y+M*I.y,a.z=$*v.z+M*I.z,a.normalize(),f.push(a.x,a.y,a.z),l.x=h.x+n*a.x,l.y=h.y+n*a.y,l.z=h.z+n*a.z,u.push(l.x,l.y,l.z)}}function g(){for(let T=1;T<=e;T++)for(let v=1;v<=s;v++){let I=(s+1)*(T-1)+(v-1),w=(s+1)*T+(v-1),x=(s+1)*T+v,M=(s+1)*(T-1)+v;d.push(I,w,M),d.push(w,x,M)}}function y(){for(let T=0;T<=e;T++)for(let v=0;v<=s;v++)c.x=T/e,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new bc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ep(s))s.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ep(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hi(i){let t={};for(let e=0;e<i.length;e++){let n=Lr(i[e]);for(let s in n)t[s]=n[s]}return t}function ep(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function j1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$e.workingColorSpace}var Zp={clone:Lr,merge:hi},K1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K1,this.fragmentShader=J1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=j1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new at().fromArray(s.value);break;case"v4":this.uniforms[n].value=new en().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wc=class extends ci{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},he=class extends zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ka,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var La=class extends zi{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ka,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var Sc=class extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ec=class extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function io(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Zl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ks=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tc=class extends Ks{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zu,endingEnd:zu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Hu:r=t,l=2*e-n;break;case Gu:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Hu:o=t,a=2*n-e;break;case Gu:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),_=d*d,m=_*d,g=-f*m+2*f*_-f*d,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*d+1,T=(-1-p)*m+(1.5+p)*_+.5*d,v=p*m-p*_;for(let I=0;I!==l;++I)r[I]=g*o[h+I]+y*o[c+I]+T*o[a+I]+v*o[u+I];return r}},Rc=class extends Ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=o[c+f]*u+o[a+f]*h;return r}},Ac=class extends Ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cc=class extends Ks{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(s-e),_=1-d;for(let m=0;m!==l;++m)r[m]=o[c+m]*_+o[a+m]*d;return r}let f=l*2,p=t-1;for(let d=0;d!==l;++d){let _=o[c+d],m=o[a+d],g=p*f+d*2,y=u[g],T=u[g+1],v=t*f+d*2,I=h[v],w=h[v+1],x=tx(n,e,y,I,s);r[d]=jp(x,_,T,w,m)}return r}};function jp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Q1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function tx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=jp(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=Q1(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var Ui=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=io(e,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:io(t.times,Array),values:io(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Zl(t.settings)&&(n.settings={inTangents:io(t.settings.inTangents,Array),outTangents:io(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Cc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case uc:e=this.InterpolantFactoryMethodLinear;break;case tc:e=this.InterpolantFactoryMethodSmooth;break;case ku:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return uc;case this.InterpolantFactoryMethodSmooth:return tc;case this.InterpolantFactoryMethodBezier:return ku}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Zl(this.settings)&&(np(this.settings.inTangents,t),np(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Zl(this.settings)&&(ip(this.settings.inTangents,t),ip(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Re("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){Re("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&Hg(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){Re("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tc,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let u=l*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let _=e[u+d];if(_!==e[f+d]||_!==e[p+d]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let u=l*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Zl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function np(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ip(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=uc;var Js=class extends Ui{constructor(t,e,n){super(t,e,n)}};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=ua;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}};Pc.prototype.ValueTypeName="color";var Ic=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}};Ic.prototype.ValueTypeName="number";var Lc=class extends Ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)pi.slerpFlat(r,0,o,c-l,o,c,a);return r}},Da=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Lc(this.times,this.values,this.getValueSize(),t)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends Ui{constructor(t,e,n){super(t,e,n)}};Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=ua;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}};Dc.prototype.ValueTypeName="vector";var nc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(sp(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!sp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function sp(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Nc=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kp=new Nc,To=class{constructor(t){this.manager=t!==void 0?t:Kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=new WeakMap,Uc=class extends To{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=nc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=so.get(o);u===void 0&&(u=[],so.set(o,u)),u.push({onLoad:e,onError:s})}return o}let l=fo("img");function a(){h(),e&&e(this);let u=so.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}so.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),nc.remove(`image:${t}`);let f=so.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}so.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),nc.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var Na=class extends To{constructor(t){super(t)}load(t,e,n,s){let r=new Jn,o=new Uc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ro=class extends In{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ua=class extends Ro{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Fu=new Be,rp=new at,op=new at,Oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;rp.setFromMatrixPosition(t.matrixWorld),e.position.copy(rp),op.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(op),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Fu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===uo||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Fu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},jl=new at,Kl=new pi,ls=new at,Fa=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(jl,Kl,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,Kl,ls.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(jl,Kl,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,Kl,ls.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ys=new at,ap=new Ut,lp=new Ut,oi=class extends Fa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z)}getViewSize(t,e){return this.getViewBounds(t,ap,lp),e.subVectors(lp,ap)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(aa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yu=class extends Oa{constructor(){super(new oi(90,1,.5,500)),this.isPointLightShadow=!0}},Ba=class extends Ro{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ka=class extends Fa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$u=class extends Oa{constructor(){super(new ka(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ao=class extends Ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new $u}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ro=-90,oo=1,Co=class extends In{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new oi(ro,oo,t,e);s.layers=this.layers,this.add(s);let r=new oi(ro,oo,t,e);r.layers=this.layers,this.add(r);let o=new oi(ro,oo,t,e);o.layers=this.layers,this.add(o);let l=new oi(ro,oo,t,e);l.layers=this.layers,this.add(l);let a=new oi(ro,oo,t,e);a.layers=this.layers,this.add(a);let c=new oi(ro,oo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===Bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Oc=class extends oi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Pf="\\[\\]\\.:\\/",ex=new RegExp("["+Pf+"]","g"),If="[^"+Pf+"]",nx="[^"+Pf.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",If),sx=/(WCOD+)?/.source.replace("WCOD",nx),rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",If),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",If),ax=new RegExp("^"+ix+sx+rx+ox+"$"),lx=["material","materials","bones","map"],Jl=["__proto__","constructor","prototype"],Zu=class{constructor(t,e,n){let s=n||vn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},vn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ex,"")}static parseTrackName(t){let e=ax.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(Jl.includes(n)||Jl.includes(e.objectIndex)||Jl.includes(s)||Jl.includes(r)){Re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vn.Composite=Zu;vn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vn.prototype.GetterByBindingType=[vn.prototype._getValue_direct,vn.prototype._getValue_array,vn.prototype._getValue_arrayElement,vn.prototype._getValue_toArray];vn.prototype.SetterByBindingTypeAndVersioning=[[vn.prototype._setValue_direct,vn.prototype._setValue_direct_setNeedsUpdate,vn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_array,vn.prototype._setValue_array_setNeedsUpdate,vn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_arrayElement,vn.prototype._setValue_arrayElement_setNeedsUpdate,vn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_fromArray,vn.prototype._setValue_fromArray_setNeedsUpdate,vn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var EM=new Float32Array(1);var cp=new Be,za=class{constructor(t,e,n=0,s=1/0){this.ray=new Is(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new go,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cp),this}intersectObject(t,e=!0,n=[]){return ju(t,this,n,e),n.sort(hp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ju(t[s],this,n,e);return n.sort(hp),n}};function hp(i,t){return i.distance-t.distance}function ju(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)ju(r[o],t,e,!0)}}var tr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ku=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var up=new at,Ql=new at,ao=new at,lo=new at,Bu=new at,cx=new at,hx=new at,Ha=class{constructor(t=new at,e=new at){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){up.subVectors(t,this.start),Ql.subVectors(this.end,this.start);let n=Ql.dot(Ql);if(n===0)return 0;let r=Ql.dot(up)/n;return e&&(r=Ne(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=cx,n=hx){let s=10000000000000001e-32,r,o,l=this.start,a=t.start,c=this.end,h=t.end;ao.subVectors(c,l),lo.subVectors(h,a),Bu.subVectors(l,a);let u=ao.dot(ao),f=lo.dot(lo),p=lo.dot(Bu);if(u<=s&&f<=s)return e.copy(l),n.copy(a),e.distanceToSquared(n);if(u<=s)r=0,o=p/f,o=Ne(o,0,1);else{let d=ao.dot(Bu);if(f<=s)o=0,r=Ne(-d/u,0,1);else{let _=ao.dot(lo),m=u*f-_*_;m!==0?r=Ne((_*p-d*f)/m,0,1):r=0,o=(_*r+p)/f,o<0?(o=0,r=Ne(-d/u,0,1)):o>1&&(o=1,r=Ne((_-d)/u,0,1))}}return e.copy(l).addScaledVector(ao,r),n.copy(a).addScaledVector(lo,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Ga=class extends ji{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Lf(i,t,e,n){let s=ux(n);switch(e){case yf:return i*t;case qc:return i*t/s.components*s.byteLength;case Yc:return i*t/s.components*s.byteLength;case rr:return i*t*2/s.components*s.byteLength;case $c:return i*t*2/s.components*s.byteLength;case _f:return i*t*3/s.components*s.byteLength;case ts:return i*t*4/s.components*s.byteLength;case Zc:return i*t*4/s.components*s.byteLength;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ya:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:case Qc:return Math.max(i,16)*Math.max(t,8)/4;case jc:case Jc:return Math.max(i,8)*Math.max(t,8)/2;case th:case eh:case ih:case sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nh:case Za:case rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ah:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case lh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ch:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case uh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ph:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case mh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _h:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vh:case bh:case Mh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wh:case Sh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ja:case Eh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ux(i){switch(i){case bi:case pf:return{byteLength:1,components:1};case Lo:case mf:case Qi:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case Ji:case Vc:case gi:return{byteLength:4,components:1};case gf:case xf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gx(i){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),a.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let p=0;for(let d=1;d<f.length;d++){let _=f[p],m=f[d];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++p,f[p]=m)}f.length=p+1;for(let d=0,_=f.length;d<_;d++){let m=f[d];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:r,remove:o,update:l}}var xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yx=`#ifdef USE_ALPHAHASH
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
#endif`,_x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wx=`#ifdef USE_AOMAP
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
#endif`,Sx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ex=`#ifdef USE_BATCHING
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
#endif`,Tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Px=`#ifdef USE_IRIDESCENCE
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
#endif`,Ix=`#ifdef USE_BUMPMAP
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zx=`#define PI 3.141592653589793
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
} // validated`,Hx=`vec3 transformedNormal = objectNormal;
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
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$x=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ty=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ey=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ny=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iy=`#ifdef USE_GRADIENTMAP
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
}`,sy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ry=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ay=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ly=`#ifdef USE_ANISOTROPY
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
#endif`,cy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dy=`PhysicalMaterial material;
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
#endif`,py=`uniform sampler2D dfgLUT;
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
}`,my=`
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
#endif`,gy=`#if defined( RE_IndirectDiffuse )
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
#endif`,xy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_y=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,by=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,My=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ey=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ty=`#if defined( USE_POINTS_UV )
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
#endif`,Ry=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ay=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Py=`#if defined( USE_MORPHCOLORS )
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
#endif`,Iy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ly=`#ifdef USE_MORPHTARGETS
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
#endif`,Dy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ny=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,By=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ky=`#ifdef USE_NORMALMAP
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
#endif`,zy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$y=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e_=`float getShadowMask() {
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
}`,n_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,s_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,o_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h_=`#ifdef USE_TRANSMISSION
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
#endif`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x_=`uniform sampler2D t2D;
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`uniform float backgroundBlurriness;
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`#include <common>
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
}`,w_=`#if DEPTH_PACKING == 3200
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
}`,S_=`#define DISTANCE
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
}`,E_=`#define DISTANCE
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A_=`uniform float scale;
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
}`,C_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,I_=`uniform vec3 diffuse;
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
}`,L_=`#define LAMBERT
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
}`,D_=`#define LAMBERT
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
}`,N_=`#define MATCAP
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
}`,U_=`#define MATCAP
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
}`,O_=`#define NORMAL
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
}`,F_=`#define NORMAL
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
}`,B_=`#define PHONG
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
}`,k_=`#define PHONG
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
}`,z_=`#define STANDARD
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
}`,H_=`#define STANDARD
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
}`,G_=`#define TOON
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
}`,V_=`#define TOON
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
}`,W_=`uniform float size;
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
}`,X_=`uniform vec3 diffuse;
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
}`,q_=`#include <common>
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
}`,Y_=`uniform vec3 color;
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
}`,$_=`uniform float rotation;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:xx,alphahash_pars_fragment:yx,alphamap_fragment:_x,alphamap_pars_fragment:vx,alphatest_fragment:bx,alphatest_pars_fragment:Mx,aomap_fragment:wx,aomap_pars_fragment:Sx,batching_pars_vertex:Ex,batching_vertex:Tx,begin_vertex:Rx,beginnormal_vertex:Ax,bsdfs:Cx,iridescence_fragment:Px,bumpmap_pars_fragment:Ix,clipping_planes_fragment:Lx,clipping_planes_pars_fragment:Dx,clipping_planes_pars_vertex:Nx,clipping_planes_vertex:Ux,color_fragment:Ox,color_pars_fragment:Fx,color_pars_vertex:Bx,color_vertex:kx,common:zx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:Gx,displacementmap_vertex:Vx,emissivemap_fragment:Wx,emissivemap_pars_fragment:Xx,colorspace_fragment:qx,colorspace_pars_fragment:Yx,envmap_fragment:$x,envmap_common_pars_fragment:Zx,envmap_pars_fragment:jx,envmap_pars_vertex:Kx,envmap_physical_pars_fragment:ly,envmap_vertex:Jx,fog_vertex:Qx,fog_pars_vertex:ty,fog_fragment:ey,fog_pars_fragment:ny,gradientmap_pars_fragment:iy,lightmap_pars_fragment:sy,lights_lambert_fragment:ry,lights_lambert_pars_fragment:oy,lights_pars_begin:ay,lights_toon_fragment:cy,lights_toon_pars_fragment:hy,lights_phong_fragment:uy,lights_phong_pars_fragment:fy,lights_physical_fragment:dy,lights_physical_pars_fragment:py,lights_fragment_begin:my,lights_fragment_maps:gy,lights_fragment_end:xy,lightprobes_pars_fragment:yy,logdepthbuf_fragment:_y,logdepthbuf_pars_fragment:vy,logdepthbuf_pars_vertex:by,logdepthbuf_vertex:My,map_fragment:wy,map_pars_fragment:Sy,map_particle_fragment:Ey,map_particle_pars_fragment:Ty,metalnessmap_fragment:Ry,metalnessmap_pars_fragment:Ay,morphinstance_vertex:Cy,morphcolor_vertex:Py,morphnormal_vertex:Iy,morphtarget_pars_vertex:Ly,morphtarget_vertex:Dy,normal_fragment_begin:Ny,normal_fragment_maps:Uy,normal_pars_fragment:Oy,normal_pars_vertex:Fy,normal_vertex:By,normalmap_pars_fragment:ky,clearcoat_normal_fragment_begin:zy,clearcoat_normal_fragment_maps:Hy,clearcoat_pars_fragment:Gy,iridescence_pars_fragment:Vy,opaque_fragment:Wy,packing:Xy,premultiplied_alpha_fragment:qy,project_vertex:Yy,dithering_fragment:$y,dithering_pars_fragment:Zy,roughnessmap_fragment:jy,roughnessmap_pars_fragment:Ky,shadowmap_pars_fragment:Jy,shadowmap_pars_vertex:Qy,shadowmap_vertex:t_,shadowmask_pars_fragment:e_,skinbase_vertex:n_,skinning_pars_vertex:i_,skinning_vertex:s_,skinnormal_vertex:r_,specularmap_fragment:o_,specularmap_pars_fragment:a_,tonemapping_fragment:l_,tonemapping_pars_fragment:c_,transmission_fragment:h_,transmission_pars_fragment:u_,uv_pars_fragment:f_,uv_pars_vertex:d_,uv_vertex:p_,worldpos_vertex:m_,background_vert:g_,background_frag:x_,backgroundCube_vert:y_,backgroundCube_frag:__,cube_vert:v_,cube_frag:b_,depth_vert:M_,depth_frag:w_,distance_vert:S_,distance_frag:E_,equirect_vert:T_,equirect_frag:R_,linedashed_vert:A_,linedashed_frag:C_,meshbasic_vert:P_,meshbasic_frag:I_,meshlambert_vert:L_,meshlambert_frag:D_,meshmatcap_vert:N_,meshmatcap_frag:U_,meshnormal_vert:O_,meshnormal_frag:F_,meshphong_vert:B_,meshphong_frag:k_,meshphysical_vert:z_,meshphysical_frag:H_,meshtoon_vert:G_,meshtoon_frag:V_,points_vert:W_,points_frag:X_,shadow_vert:q_,shadow_frag:Y_,sprite_vert:$_,sprite_frag:Z_},el=class extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new va(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ce(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qn,blending:Os});r.uniforms.tEquirect.value=e;let o=new Ge(s,r),l=e.minFilter;return e.minFilter===gs&&(e.minFilter=bn),new Co(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ch=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Co(1,10,null),this._boxMesh=new Ge(new Ce(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fs||t.mapping===sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ph(i,t,e){return new el(i,{minFilter:gs,generateMipmaps:t,type:Qi,colorSpace:fa,depthBuffer:e})}function No(i,t,e){return new ci({name:i,uniforms:t,vertexShader:Le.cube_vert,fragmentShader:e,side:Qn,blending:Os,depthTest:!1,depthWrite:!1})}function Jp(i){return No(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qp(i){return No(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var j_=256,t0=256,K_=512,Uf=class{constructor(t){this._cubeMapGenerator=new Ch(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ja(6/r),16),j_),l=Math.min(2*o,t0),a=2/l,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ph(o,!1,!1),n.texture.minFilter=bn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=J_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fs||t.mapping===sr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ja(s),t0),K_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ph(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function J_(){return No("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var fe={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},_s={basic:{uniforms:hi([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:hi([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:hi([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:hi([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:hi([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new ae(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:hi([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:hi([fe.points,fe.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:hi([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:hi([fe.common,fe.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:hi([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:hi([fe.sprite,fe.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:hi([fe.common,fe.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:hi([fe.lights,fe.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};_s.physical={uniforms:hi([_s.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var Rh={r:0,b:0,g:0},Q_=new Be,v0=new Fe;v0.set(-1,0,0,0,1,0,0,0,1);function tv(i,t,e,n,s,r){let o=new ae(0),l=s===!0?0:1,a,c,h=null,u=0,f=null,p=new WeakMap,d=null;function _(I){let w=I.isScene===!0?I.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Fs||x===sr||x===Va||x===Wa)&&I.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(I):w=t.get(w)}return w}function m(I){let w=I.background,x=p.get(I);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(I,x));let M=I.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==M){let $=w.image;if(!($&&(w.isCubeTexture===!0?$.length===6&&$.includes(void 0)===!1:$.height>0)))return null;d===null&&(d=new Uf(i)),x.renderTarget=d.fromTexture(w,M,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(I){let w=!1,x=_(I);x===null?T(o,l):x&&x.isColor&&(T(x,1),w=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(I,w){let x=_(w);x&&x.isCubeTexture?(c===void 0&&(c=new Ge(new Ce(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Lr(_s.backgroundCube.uniforms),vertexShader:_s.backgroundCube.vertexShader,fragmentShader:_s.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,$,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(v0),c.material.toneMapped=$e.getTransfer(x.colorSpace)!==an,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(a===void 0&&(a=new Ge(new ze(2,2),new ci({name:"BackgroundMaterial",uniforms:Lr(_s.background.uniforms),vertexShader:_s.background.vertexShader,fragmentShader:_s.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=x,a.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,a.material.toneMapped=$e.getTransfer(x.colorSpace)!==an,x.matrixAutoUpdate===!0&&x.updateMatrix(),a.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),a.layers.enableAll(),I.unshift(a,a.geometry,a.material,0,0,null))}function T(I,w){I.getRGB(Rh,Cf(i)),e.buffers.color.setClear(Rh.r,Rh.g,Rh.b,w,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(I,w=1){o.set(I),l=w,T(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(I){l=I,T(o,l)},render:g,addToRenderList:y,dispose:v}}function ev(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(R,z,O,B,A){let P=!1,L=u(R,B,O,z);r!==L&&(r=L,c(r.object)),P=p(R,B,O,A),P&&d(R,B,O,A),A!==null&&t.update(A,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,v(R,z,O,B),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function a(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,z,O,B){let A=B.wireframe===!0,P=n[z.id];P===void 0&&(P={},n[z.id]=P);let L=R.isInstancedMesh===!0?R.id:0,D=P[L];D===void 0&&(D={},P[L]=D);let E=D[O.id];E===void 0&&(E={},D[O.id]=E);let k=E[A];return k===void 0&&(k=f(a()),E[A]=k),k}function f(R){let z=[],O=[],B=[];for(let A=0;A<e;A++)z[A]=0,O[A]=0,B[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:O,attributeDivisors:B,object:R,attributes:{},index:null}}function p(R,z,O,B){let A=r.attributes,P=z.attributes,L=0,D=O.getAttributes();for(let E in D)if(D[E].location>=0){let Y=A[E],S=P[E];if(S===void 0&&(E==="instanceMatrix"&&R.instanceMatrix&&(S=R.instanceMatrix),E==="instanceColor"&&R.instanceColor&&(S=R.instanceColor)),Y===void 0||Y.attribute!==S||S&&Y.data!==S.data)return!0;L++}return r.attributesNum!==L||r.index!==B}function d(R,z,O,B){let A={},P=z.attributes,L=0,D=O.getAttributes();for(let E in D)if(D[E].location>=0){let Y=P[E];Y===void 0&&(E==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),E==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor));let S={};S.attribute=Y,Y&&Y.data&&(S.data=Y.data),A[E]=S,L++}r.attributes=A,r.attributesNum=L,r.index=B}function _(){let R=r.newAttributes;for(let z=0,O=R.length;z<O;z++)R[z]=0}function m(R){g(R,0)}function g(R,z){let O=r.newAttributes,B=r.enabledAttributes,A=r.attributeDivisors;O[R]=1,B[R]===0&&(i.enableVertexAttribArray(R),B[R]=1),A[R]!==z&&(i.vertexAttribDivisor(R,z),A[R]=z)}function y(){let R=r.newAttributes,z=r.enabledAttributes;for(let O=0,B=z.length;O<B;O++)z[O]!==R[O]&&(i.disableVertexAttribArray(O),z[O]=0)}function T(R,z,O,B,A,P,L){L===!0?i.vertexAttribIPointer(R,z,O,A,P):i.vertexAttribPointer(R,z,O,B,A,P)}function v(R,z,O,B){_();let A=B.attributes,P=O.getAttributes(),L=z.defaultAttributeValues;for(let D in P){let E=P[D];if(E.location>=0){let k=A[D];if(k===void 0&&(D==="instanceMatrix"&&R.instanceMatrix&&(k=R.instanceMatrix),D==="instanceColor"&&R.instanceColor&&(k=R.instanceColor)),k!==void 0){let Y=k.normalized,S=k.itemSize,C=t.get(k);if(C===void 0)continue;let N=C.buffer,H=C.type,F=C.bytesPerElement,W=H===i.INT||H===i.UNSIGNED_INT||k.gpuType===Vc;if(k.isInterleavedBufferAttribute){let j=k.data,ut=j.isInterleavedBuffer===!0?j.stride:j.itemSize,pt=k.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let mt=0;mt<E.locationSize;mt++)g(E.location+mt,j.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let mt=0;mt<E.locationSize;mt++)m(E.location+mt);i.bindBuffer(i.ARRAY_BUFFER,N);for(let mt=0;mt<E.locationSize;mt++)T(E.location+mt,S/E.locationSize,H,Y,ut*F,(pt+S/E.locationSize*mt)*F,W)}else{if(k.isInstancedBufferAttribute){for(let j=0;j<E.locationSize;j++)g(E.location+j,k.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let j=0;j<E.locationSize;j++)m(E.location+j);i.bindBuffer(i.ARRAY_BUFFER,N);for(let j=0;j<E.locationSize;j++)T(E.location+j,S/E.locationSize,H,Y,S*F,S/E.locationSize*j*F,W)}}else if(L!==void 0){let Y=L[D];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(E.location,Y);break;case 3:i.vertexAttrib3fv(E.location,Y);break;case 4:i.vertexAttrib4fv(E.location,Y);break;default:i.vertexAttrib1fv(E.location,Y)}}}}y()}function I(){$();for(let R in n){let z=n[R];for(let O in z){let B=z[O];for(let A in B){let P=B[A];for(let L in P)h(P[L].object),delete P[L];delete B[A]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;let z=n[R.id];for(let O in z){let B=z[O];for(let A in B){let P=B[A];for(let L in P)h(P[L].object),delete P[L];delete B[A]}}delete n[R.id]}function x(R){for(let z in n){let O=n[z];for(let B in O){let A=O[B];if(A[R.id]===void 0)continue;let P=A[R.id];for(let L in P)h(P[L].object),delete P[L];delete A[R.id]}}}function M(R){for(let z in n){let O=n[z],B=R.isInstancedMesh===!0?R.id:0,A=O[B];if(A!==void 0){for(let P in A){let L=A[P];for(let D in L)h(L[D].object),delete L[D];delete A[P]}delete O[B],Object.keys(O).length===0&&delete n[z]}}}function $(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:$,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function nv(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),e.update(c,n,h))}function l(a,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function iv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ts&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let M=x===Qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==bi&&x!==gi&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(Ae("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:v,maxSamples:I,samples:w}}function sv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Kn,l=new Fe,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,T=y*4,v=g.clippingState||null;a.value=v,v=h(d,f,T,p);for(let I=0;I!==T;++I)v[I]=e[I];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,d){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=a.value,d!==!0||m===null){let g=p+_*4,y=f.matrixWorldInverse;l.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,v=p;T!==_;++T,v+=4)o.copy(u[T]).applyMatrix4(y,l),o.normal.toArray(m,v),m[v+3]=o.constant}a.value=m,a.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var e0=256,rv=3,ov=20,b0=256,M0=16,av=3,lv=new at,cv=new ae,Ih=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ch(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=lv}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=a.autoClear,f=a.autoClearColor,p=a.autoClearDepth,d=a.autoClearStencil,_=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null&&(t.background=a.getClearColor(cv));let m=new Co(n,s,h);return m.position.copy(l),m.update(a,t),a.autoClear=u,a.autoClearColor=f,a.autoClearDepth=p,a.autoClearStencil=d,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(e0,Ja(t))}_fromTexture(t,e){t.mapping===Fs||t.mapping===sr?this._setSize(t.image.length===0?e0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ph(t,!1,!1),n=Math.log2(t)-rv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ph(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hv(),this._integrationMaterial=uv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/M0);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-av)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(b0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function hv(){return No("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${b0}u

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
	`)}function uv(){return No("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:M0}},`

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
	`)}function fv(){return No("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ov}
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
	`)}function dv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Va||p===Wa)if(t.has(f)){let d=t.get(f).texture;return l(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let _=new el(d.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),l(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===Va||p===Wa,_=p===Fs||p===sr;if(d||_){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ih(i)),m=d?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return d&&y&&y.height>0||_&&y&&a(y)?(n===null&&(n=new Ih(i)),m=d?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function l(f,p){return p===Va?f.mapping=Fs:p===Wa&&(f.mapping=sr),f}function a(f){let p=0,d=6;for(let _=0;_<d;_++)f[_]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function pv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&hs("WebGLRenderer: "+n+" extension not supported."),s}}}function mv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function l(d){a(d.target)}function a(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",l),delete s[d.id],o.unregister(d);let _=r.get(d);_&&(t.remove(_),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(d){let _=d.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(d){let _=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,T=m.count>=65535?_o:yo,v=new T(Math.ceil(y/3)*6,1),I=v.array;if(_!==null){let x=_.array;g=_.version;for(let M=0,$=0;M<y;M+=3){let b=x[M+0],R=x[M+1],z=x[M+2];I[$++]=b,I[$++]=R,I[$++]=R,I[$++]=z,I[$++]=z,I[$++]=b}}else{g=m.version;for(let x=0,M=0;x<y;x+=3){let $=x+0,b=x+1,R=x+2;I[M++]=$,I[M++]=b,I[M++]=b,I[M++]=R,I[M++]=R,I[M++]=$}}v.version=g;let w=r.get(d);w&&t.remove(w),r.set(d,v)}function f(d){let _=r.get(d);if(_){let m=d.index;m!==null&&_.version<m.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in s){let _=s[d].deref();_!==void 0&&a(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function gv(i,t,e){let n;function s(u){n=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function a(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let _=0;for(let m=0;m<p;m++)_+=f[m];e.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function xv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Re("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function yv(i,t,e){let n=new WeakMap,s=new en;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let $=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",$)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,d=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],T=0;p===!0&&(T=1),d===!0&&(T=2),_===!0&&(T=3);let v=l.attributes.position.count*T,I=1;v>t.maxTextureSize&&(I=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*I*4*u),x=new ma(w,v,I,u);x.type=gi,x.needsUpdate=!0;let M=T*4;for(let b=0;b<u;b++){let R=m[b],z=g[b],O=y[b],B=v*I*4*b;for(let A=0;A<R.count;A++){let P=A*M;p===!0&&(s.fromBufferAttribute(R,A),w[B+P+0]=s.x,w[B+P+1]=s.y,w[B+P+2]=s.z,w[B+P+3]=0),d===!0&&(s.fromBufferAttribute(z,A),w[B+P+4]=s.x,w[B+P+5]=s.y,w[B+P+6]=s.z,w[B+P+7]=0),_===!0&&(s.fromBufferAttribute(O,A),w[B+P+8]=s.x,w[B+P+9]=s.y,w[B+P+10]=s.z,w[B+P+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Ut(v,I)},n.set(l,f),l.addEventListener("dispose",$)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let d=l.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",d),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function _v(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var vv={[rf]:"LINEAR_TONE_MAPPING",[of]:"REINHARD_TONE_MAPPING",[af]:"CINEON_TONE_MAPPING",[lf]:"ACES_FILMIC_TONE_MAPPING",[hf]:"AGX_TONE_MAPPING",[uf]:"NEUTRAL_TONE_MAPPING",[cf]:"CUSTOM_TONE_MAPPING"};function bv(i,t,e,n,s,r){let o=new ai(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new ke;h.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new de([0,2,0,0,2,0],2));let u=new wc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ge(h,u),p=new ka(-1,1,1,-1,0,1),d=null,_=null,m=!1,g,y=null,T=[],v=!1,I=performance.now();this.setSize=function(w,x){o.setSize(w,x),l!==null&&l.setSize(w,x),a!==null&&a.setSize(w,x);for(let M=0;M<T.length;M++){let $=T[M];$.setSize&&$.setSize(w,x)}},this.setEffects=function(w){T=w,v=T.length>0&&T[0].isRenderPass===!0;let x=o.width,M=o.height;T.length>0&&l===null&&(l=new ai(x,M,{type:Qi,depthBuffer:!1,stencilBuffer:!1}),a=new ai(x,M,{type:Qi,depthBuffer:!1,stencilBuffer:!1}));let $=s===!0&&T.some(b=>b.needsDepthTexture===!0);$!==(o.depthTexture!==null)&&($===!0&&c===null&&(c=new Ls(x,M),r===!0&&(c.format=xs,c.type=Ir)),o.dispose(),o.depthTexture=$?c:null,o.resolveDepthBuffer=$,o.storeMultisampledDepthBuffer=$);for(let b=0;b<T.length;b++){let R=T[b];R.setSize&&R.setSize(x,M),$&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===ms&&T.length===0)return!1;if(y=x,x!==null){let M=x.width,$=x.height;(o.width!==M||o.height!==$)&&this.setSize(M,$)}return v===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=ms,!0},this.hasRenderPass=function(){return v},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),M=(x-I)/1e3;I=x;let $=o,b=l;for(let R=0;R<T.length;R++){let z=T[R];z.enabled!==!1&&(z.render(w,b,$,M),z.needsSwap!==!1&&($=b,b=b===l?a:l))}if(d!==w.outputColorSpace||_!==w.toneMapping){d=w.outputColorSpace,_=w.toneMapping,u.defines={},$e.getTransfer(d)===an&&(u.defines.SRGB_TRANSFER="");let R=vv[_];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=$.texture,w.setRenderTarget(y),w.render(f,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var w0=new Jn,S0=new Ls(1,1),E0=new ba(1),T0=new ma,R0=new pc,A0=new va,n0=[],i0=[],s0=new Float32Array(16),r0=new Float32Array(9),o0=new Float32Array(4);function Uo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=n0[s];if(r===void 0&&(r=new Float32Array(s),n0[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dh(i,t){let e=i0[t];e===void 0&&(e=new Int32Array(t),i0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2fv(this.addr,t),Wn(e,t)}}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Vn(e,t))return;i.uniform3fv(this.addr,t),Wn(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4fv(this.addr,t),Wn(e,t)}}function Tv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Wn(e,t)}else{if(Vn(e,n))return;o0.set(n),i.uniformMatrix2fv(this.addr,!1,o0),Wn(e,n)}}function Rv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Wn(e,t)}else{if(Vn(e,n))return;r0.set(n),i.uniformMatrix3fv(this.addr,!1,r0),Wn(e,n)}}function Av(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Wn(e,t)}else{if(Vn(e,n))return;s0.set(n),i.uniformMatrix4fv(this.addr,!1,s0),Wn(e,n)}}function Cv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2iv(this.addr,t),Wn(e,t)}}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;i.uniform3iv(this.addr,t),Wn(e,t)}}function Lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4iv(this.addr,t),Wn(e,t)}}function Dv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2uiv(this.addr,t),Wn(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;i.uniform3uiv(this.addr,t),Wn(e,t)}}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4uiv(this.addr,t),Wn(e,t)}}function Nh(i){return i.version===0&&(i.compareFunction=Mf,i.needsUpdate=!0),i}function Fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nh(S0):r=w0,e.setTexture2D(t||r,s)}function Bv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||R0,s)}function kv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nh(E0):r=A0,e.setTextureCube(t||r,s)}function zv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||T0,s)}function Hv(i){switch(i){case 5126:return Mv;case 35664:return wv;case 35665:return Sv;case 35666:return Ev;case 35674:return Tv;case 35675:return Rv;case 35676:return Av;case 5124:case 35670:return Cv;case 35667:case 35671:return Pv;case 35668:case 35672:return Iv;case 35669:case 35673:return Lv;case 5125:return Dv;case 36294:return Nv;case 36295:return Uv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return zv}}function Gv(i,t){i.uniform1fv(this.addr,t)}function Vv(i,t){let e=Uo(t,this.size,2);i.uniform2fv(this.addr,e)}function Wv(i,t){let e=Uo(t,this.size,3);i.uniform3fv(this.addr,e)}function Xv(i,t){let e=Uo(t,this.size,4);i.uniform4fv(this.addr,e)}function qv(i,t){let e=Uo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Yv(i,t){let e=Uo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $v(i,t){let e=Uo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zv(i,t){i.uniform1iv(this.addr,t)}function jv(i,t){i.uniform2iv(this.addr,t)}function Kv(i,t){i.uniform3iv(this.addr,t)}function Jv(i,t){i.uniform4iv(this.addr,t)}function Qv(i,t){i.uniform1uiv(this.addr,t)}function t2(i,t){i.uniform2uiv(this.addr,t)}function e2(i,t){i.uniform3uiv(this.addr,t)}function n2(i,t){i.uniform4uiv(this.addr,t)}function i2(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Nh(S0):o=w0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function s2(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||R0,r[o])}function r2(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Nh(E0):o=A0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function o2(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||T0,r[o])}function a2(i){switch(i){case 5126:return Gv;case 35664:return Vv;case 35665:return Wv;case 35666:return Xv;case 35674:return qv;case 35675:return Yv;case 35676:return $v;case 5124:case 35670:return Zv;case 35667:case 35671:return jv;case 35668:case 35672:return Kv;case 35669:case 35673:return Jv;case 5125:return Qv;case 36294:return t2;case 36295:return e2;case 36296:return n2;case 35678:case 36198:case 36298:case 36306:case 35682:return i2;case 35679:case 36299:case 36307:return s2;case 35680:case 36300:case 36308:case 36293:return r2;case 36289:case 36303:case 36311:case 36292:return o2}}var Of=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Hv(e.type)}},Ff=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a2(e.type)}},Bf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Df=/(\w+)(\])?(\[|\.)?/g;function a0(i,t){i.seq.push(t),i.map[t.id]=t}function l2(i,t,e){let n=i.name,s=n.length;for(Df.lastIndex=0;;){let r=Df.exec(n),o=Df.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){a0(e,c===void 0?new Of(l,i,t):new Ff(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new Bf(l),a0(e,u)),e=u}}}var Do=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);l2(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function l0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var c2=37297,h2=0;function u2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var c0=new Fe;function f2(i){$e._getMatrix(c0,$e.workingColorSpace,i);let t=`mat3( ${c0.elements.map(e=>e.toFixed(4))} )`;switch($e.getTransfer(i)){case da:return[t,"LinearTransferOETF"];case an:return[t,"sRGBTransferOETF"];default:return Ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function h0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+u2(i.getShaderSource(t),l)}else return r}function d2(i,t){let e=f2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var p2={[rf]:"Linear",[of]:"Reinhard",[af]:"Cineon",[lf]:"ACESFilmic",[hf]:"AgX",[uf]:"Neutral",[cf]:"Custom"};function m2(i,t){let e=p2[t];return e===void 0?(Ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ah=new at;function g2(){$e.getLuminanceCoefficients(Ah);let i=Ah.x.toFixed(4),t=Ah.y.toFixed(4),e=Ah.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tl).join(`
`)}function y2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function tl(i){return i!==""}function u0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function f0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v2=/^[ \t]*#include +<([\w\d./]+)>/gm;function kf(i){return i.replace(v2,b2)}function b2(i,t){let e=Le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return kf(e)}var M2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function d0(i){return i.replace(M2,w2)}function w2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function p0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var S2={[Cr]:"SHADOWMAP_TYPE_PCF",[Po]:"SHADOWMAP_TYPE_VSM"};function E2(i){return S2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var T2={[sr]:"ENVMAP_MODE_REFRACTION"};function R2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":T2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var A2={[sf]:"ENVMAP_BLENDING_MULTIPLY",[Ap]:"ENVMAP_BLENDING_MIX",[Cp]:"ENVMAP_BLENDING_ADD"};function C2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":A2[i.combine]||"ENVMAP_BLENDING_NONE"}function P2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=E2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=R2(e),u=C2(e),f=x2(e),p=y2(r),d=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(tl).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(tl).join(`
`),m.length>0&&(m+=`
`)):(_=[p0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tl).join(`
`),m=[p0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ms?"#define TONE_MAPPING":"",e.toneMapping!==ms?Le.tonemapping_pars_fragment:"",e.toneMapping!==ms?m2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,d2("linearToOutputTexel",e.outputColorSpace),g2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tl).join(`
`)),o=kf(o),o=u0(o,e),o=f0(o,e),l=kf(l),l=u0(l,e),l=f0(l,e),o=d0(o),l=d0(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+o,T=g+m+l,v=l0(s,s.VERTEX_SHADER,y),I=l0(s,s.FRAGMENT_SHADER,T);s.attachShader(d,v),s.attachShader(d,I),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function w(b){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(d)||"",z=s.getShaderInfoLog(v)||"",O=s.getShaderInfoLog(I)||"",B=R.trim(),A=z.trim(),P=O.trim(),L=!0,D=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,v,I);else{let E=h0(s,v,"vertex"),k=h0(s,I,"fragment");Re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+B+`
`+E+`
`+k)}else B!==""?Ae("WebGLProgram: Program Info Log:",B):(A===""||P==="")&&(D=!1);D&&(b.diagnostics={runnable:L,programLog:B,vertexShader:{log:A,prefix:_},fragmentShader:{log:P,prefix:m}})}s.deleteShader(v),s.deleteShader(I),x=new Do(s,d),M=_2(s,d)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let $=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=s.getProgramParameter(d,c2)),$},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h2++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=I,this}var I2=0,zf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hf(t),e.set(t,n)),n}},Hf=class{constructor(t){this.id=I2++,this.code=t,this.usedTimes=0}};function L2(i){return i===rr||i===Za||i===ja}function D2(i,t,e,n,s,r){let o=new go,l=new zf,a=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return a.add(x),x===0?"uv":`uv${x}`}function d(x,M,$,b,R,z){let O=b.fog,B=R.geometry,A=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,P=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=t.get(x.envMap||A,P),D=f[x.type],E=n.precision;x.precision!==null&&(E=n.getMaxPrecision(x.precision),E!==x.precision&&Ae("WebGLProgram.getParameters:",x.precision,"not supported, using",E,"instead."));let k=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Y=k!==void 0?k.length:0,S=0;B.morphAttributes.position!==void 0&&(S=1),B.morphAttributes.normal!==void 0&&(S=2),B.morphAttributes.color!==void 0&&(S=3);let C,N,H,F;if(D){let Et=_s[D];C=Et.vertexShader,N=Et.fragmentShader}else{C=x.vertexShader,N=x.fragmentShader;let Et=l.getVertexShaderStage(x),Xt=l.getFragmentShaderStage(x);l.update(x,Et,Xt),H=Et.id,F=Xt.id}let W=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),ut=R.isInstancedMesh===!0,pt=R.isBatchedMesh===!0,mt=!!x.map,Mt=!!x.matcap,ft=!!L,Q=ft&&L.isPMREMTexture===!0,Z=!!x.aoMap,U=!!x.lightMap,G=!!x.bumpMap&&x.wireframe===!1,it=!!x.normalMap,q=!!x.displacementMap,et=!!x.emissiveMap,lt=!!x.metalnessMap,gt=!!x.roughnessMap,xt=x.anisotropy>0,tt=x.clearcoat>0,kt=x.diffuseRoughness>0,Pt=x.dispersion>0,It=x.retroreflectivity>0,Ft=x.iridescence>0,$t=x.sheen>0,Yt=x.transmission>0,Qt=xt&&!!x.anisotropyMap,rt=tt&&!!x.clearcoatMap,V=tt&&!!x.clearcoatNormalMap,ot=tt&&!!x.clearcoatRoughnessMap,X=kt&&!!x.diffuseRoughnessMap,K=Ft&&!!x.iridescenceMap,dt=Ft&&!!x.iridescenceThicknessMap,ht=$t&&!!x.sheenColorMap,ct=$t&&!!x.sheenRoughnessMap,vt=!!x.specularMap,bt=!!x.specularColorMap,Lt=!!x.specularIntensityMap,st=Yt&&!!x.transmissionMap,yt=Yt&&!!x.thicknessMap,Dt=!!x.gradientMap,Gt=!!x.alphaMap,Tt=x.alphaTest>0,Zt=!!x.alphaHash,Kt=!!x.extensions,Bt=ms;x.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let ee=Q?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,ie={shaderID:D,shaderType:x.type,shaderName:x.name,vertexShader:C,fragmentShader:N,defines:x.defines,customVertexShaderID:H,customFragmentShaderID:F,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:E,batching:pt,batchingColor:pt&&R._colorsTexture!==null,instancing:ut,instancingColor:ut&&R.instanceColor!==null,instancingMorph:ut&&R.morphTexture!==null,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:mt,matcap:Mt,envMap:ft,envMapMode:ft&&L.mapping,envMapPMREM:Q,envMapMaxLod:Q?ee.length-1:null,envMapSize:Q?ee[0].width:null,aoMap:Z,lightMap:U,bumpMap:G,normalMap:it,displacementMap:q,emissiveMap:et,normalMapObjectSpace:it&&x.normalMapType===Lp,normalMapTangentSpace:it&&x.normalMapType===Ka,packedNormalMap:it&&x.normalMapType===Ka&&L2(x.normalMap.format),metalnessMap:lt,roughnessMap:gt,anisotropy:xt,anisotropyMap:Qt,clearcoat:tt,clearcoatMap:rt,clearcoatNormalMap:V,clearcoatRoughnessMap:ot,diffuseRoughness:kt,diffuseRoughnessMap:X,dispersion:Pt,retroreflection:It,iridescence:Ft,iridescenceMap:K,iridescenceThicknessMap:dt,sheen:$t,sheenColorMap:ht,sheenRoughnessMap:ct,specularMap:vt,specularColorMap:bt,specularIntensityMap:Lt,transmission:Yt,transmissionMap:st,thicknessMap:yt,gradientMap:Dt,opaque:x.transparent===!1&&x.blending===Io&&x.alphaToCoverage===!1,alphaMap:Gt,alphaTest:Tt,alphaHash:Zt,combine:x.combine,mapUv:mt&&p(x.map.channel),aoMapUv:Z&&p(x.aoMap.channel),lightMapUv:U&&p(x.lightMap.channel),bumpMapUv:G&&p(x.bumpMap.channel),normalMapUv:it&&p(x.normalMap.channel),displacementMapUv:q&&p(x.displacementMap.channel),emissiveMapUv:et&&p(x.emissiveMap.channel),metalnessMapUv:lt&&p(x.metalnessMap.channel),roughnessMapUv:gt&&p(x.roughnessMap.channel),anisotropyMapUv:Qt&&p(x.anisotropyMap.channel),clearcoatMapUv:rt&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:V&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:X&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ct&&p(x.sheenRoughnessMap.channel),specularMapUv:vt&&p(x.specularMap.channel),specularColorMapUv:bt&&p(x.specularColorMap.channel),specularIntensityMapUv:Lt&&p(x.specularIntensityMap.channel),transmissionMapUv:st&&p(x.transmissionMap.channel),thicknessMapUv:yt&&p(x.thicknessMap.channel),alphaMapUv:Gt&&p(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(it||xt),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!B.attributes.uv&&(mt||Gt),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&it===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:S,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&$.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:mt&&x.map.isVideoTexture===!0&&$e.getTransfer(x.map.colorSpace)===an,decodeVideoTextureEmissive:et&&x.emissiveMap.isVideoTexture===!0&&$e.getTransfer(x.emissiveMap.colorSpace)===an,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ee,flipSided:x.side===Qn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&x.extensions.multiDraw===!0||pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ie.vertexUv1s=a.has(1),ie.vertexUv2s=a.has(2),ie.vertexUv3s=a.has(3),a.clear(),ie}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let $ in x.defines)M.push($),M.push(x.defines[$]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let M=f[x.type],$;if(M){let b=_s[M];$=Zp.clone(b.uniforms)}else $=x.uniforms;return $}function T(x,M){let $=h.get(M);return $!==void 0?++$.usedTimes:($=new P2(i,M,x,s),c.push($),h.set(M,$)),$}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function I(x){l.remove(x)}function w(){l.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:y,acquireProgram:T,releaseProgram:v,releaseShaderCache:I,programs:c,dispose:w}}function N2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function U2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function m0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function g0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,d,_,m,g){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:p,material:d,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},i[t]=y):(y.id=f.id,y.object=f,y.geometry=p,y.material=d,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function a(f,p,d,_,m,g,y){y.reversedDepth===!0&&(m=-m);let T=l(f,p,d,_,m,g);d.transmission>0?n.push(T):d.transparent===!0?s.push(T):e.push(T)}function c(f,p,d,_,m,g){let y=l(f,p,d,_,m,g);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,p){e.length>1&&e.sort(f||U2),n.length>1&&n.sort(p||m0),s.length>1&&s.sort(p||m0)}function u(){for(let f=t,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function O2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new g0,i.set(n,[o])):s>=r.length?(o=new g0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function F2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new at,color:new ae};break;case"SpotLight":e={position:new at,direction:new at,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new at,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new at,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new at,halfWidth:new at,halfHeight:new at};break}return i[t.id]=e,e}}}function B2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var k2=0;function z2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function H2(i){let t=new F2,e=B2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new at,r=new Be,o=new Be;function l(c){let h=0,u=0,f=0,p=0,d=0,_=0,m=0,g=0,y=0,T=0,v=0,I=0,w=0,x=0,M=0,$=0;c.sort(z2);for(let R=0,z=c.length;R<z;R++){let O=c[R],B=O.color,A=O.intensity,P=O.distance,L=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===rr?L=O.shadow.map.texture:L=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=B.r*A,u+=B.g*A,f+=B.b*A;else if(O.isSunLight){let D=t.get(O);if(D.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let E=O.shadow,k=e.get(O);k.shadowIntensity=E.intensity,k.shadowBias=E.bias,k.shadowNormalBias=E.normalBias,k.shadowRadius=E.radius,k.shadowMapSize.copy(E.mapSize).multiply(E.getFrameExtents()),n.sunShadow[d]=k,n.sunShadowMap[d]=L;let Y=E.getViewportCount();for(let S=0;S<Y;S++)n.sunShadowMatrix[_+S]=E.getMatrix(S),n.sunShadowCascade[_+S]=E._cascadeData[S];_+=Y,d++}n.sun[p]=D,p++}else if(O.isDirectionalLight){let D=t.get(O);if(D.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let E=O.shadow,k=e.get(O);k.shadowIntensity=E.intensity,k.shadowBias=E.bias,k.shadowNormalBias=E.normalBias,k.shadowRadius=E.radius,k.shadowMapSize=E.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=L,n.directionalShadowMatrix[m]=O.shadow.matrix,I++}n.directional[m]=D,m++}else if(O.isSpotLight){let D=t.get(O);D.position.setFromMatrixPosition(O.matrixWorld),D.color.copy(B).multiplyScalar(A),D.distance=P,D.coneCos=Math.cos(O.angle),D.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),D.decay=O.decay,n.spot[y]=D;let E=O.shadow;if(O.map&&(n.spotLightMap[M]=O.map,M++,E.updateMatrices(O),O.castShadow&&$++),n.spotLightMatrix[y]=E.matrix,O.castShadow){let k=e.get(O);k.shadowIntensity=E.intensity,k.shadowBias=E.bias,k.shadowNormalBias=E.normalBias,k.shadowRadius=E.radius,k.shadowMapSize=E.mapSize,n.spotShadow[y]=k,n.spotShadowMap[y]=L,x++}y++}else if(O.isRectAreaLight){let D=t.get(O);D.color.copy(B).multiplyScalar(A),D.halfWidth.set(O.width*.5,0,0),D.halfHeight.set(0,O.height*.5,0),n.rectArea[T]=D,T++}else if(O.isPointLight){let D=t.get(O);if(D.color.copy(O.color).multiplyScalar(O.intensity),D.distance=O.distance,D.decay=O.decay,O.castShadow){let E=O.shadow,k=e.get(O);k.shadowIntensity=E.intensity,k.shadowBias=E.bias,k.shadowNormalBias=E.normalBias,k.shadowRadius=E.radius,k.shadowMapSize=E.mapSize,k.shadowCameraNear=E.camera.near,k.shadowCameraFar=E.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=O.shadow.matrix,w++}n.point[g]=D,g++}else if(O.isHemisphereLight){let D=t.get(O);D.skyColor.copy(O.color).multiplyScalar(A),D.groundColor.copy(O.groundColor).multiplyScalar(A),n.hemi[v]=D,v++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let b=n.hash;(b.sunLength!==p||b.directionalLength!==m||b.pointLength!==g||b.spotLength!==y||b.rectAreaLength!==T||b.hemiLength!==v||b.numSunShadows!==d||b.numDirectionalShadows!==I||b.numPointShadows!==w||b.numSpotShadows!==x||b.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=g,n.hemi.length=v,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-$,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=$,b.sunLength=p,b.directionalLength=m,b.pointLength=g,b.spotLength=y,b.rectAreaLength=T,b.hemiLength=v,b.numSunShadows=d,b.numDirectionalShadows=I,b.numPointShadows=w,b.numSpotShadows=x,b.numSpotMaps=M,n.version=k2++)}function a(c,h){let u=0,f=0,p=0,d=0,_=0,m=0,g=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let v=c[y];if(v.isSunLight){let I=n.sun[u];I.direction.setFromMatrixPosition(v.matrixWorld),I.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let I=n.directional[f];I.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),f++}else if(v.isSpotLight){let I=n.spot[d];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let I=n.rectArea[_];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),I.halfWidth.set(v.width*.5,0,0),I.halfHeight.set(0,v.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let I=n.point[p];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(g),p++}else if(v.isHemisphereLight){let I=n.hemi[m];I.direction.setFromMatrixPosition(v.matrixWorld),I.direction.transformDirection(g),m++}}}return{setup:l,setupView:a,state:n}}function x0(i){let t=new H2(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function a(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function G2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new x0(i),t.set(s,[l])):r>=o.length?(l=new x0(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var V2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W2=`uniform sampler2D shadow_pass;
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
}`,X2=[new at(1,0,0),new at(-1,0,0),new at(0,1,0),new at(0,-1,0),new at(0,0,1),new at(0,0,-1)],q2=[new at(0,-1,0),new at(0,-1,0),new at(0,0,1),new at(0,0,-1),new at(0,-1,0),new at(0,-1,0)],y0=new Be,Qa=new at,Nf=new at;function Y2(i,t,e){let n=new Zs,s=new Ut,r=new Ut,o=new en,l=new Sc,a=new Ec,c={},h=e.maxTextureSize,u={[ir]:Qn,[Qn]:ir,[Ee]:Ee},f=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:V2,fragmentShader:W2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new ke;d.setAttribute("position",new vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ge(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cr;let g=this.type;this.render=function(w,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===pp&&(Ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cr);let $=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Os),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let O=g!==this.type;O&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(A=>A.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,A=w.length;B<A;B++){let P=w[B],L=P.shadow;if(L===void 0){Ae("WebGLShadowMap:",P,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let D=L.getFrameExtents();s.multiply(D),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/D.x),s.x=r.x*D.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/D.y),s.y=r.y*D.y,L.mapSize.y=r.y));let E=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=E,L.map===null||O===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Po){if(P.isPointLight){Ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new ai(s.x,s.y,{format:rr,type:Qi,minFilter:bn,magFilter:bn,generateMipmaps:!1}),L.map.texture.name=P.name+".shadowMap",L.map.depthTexture=new Ls(s.x,s.y,gi),L.map.depthTexture.name=P.name+".shadowMapDepth",L.map.depthTexture.format=fs,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=fn,L.map.depthTexture.magFilter=fn}else P.isPointLight?(L.map=new el(s.x),L.map.depthTexture=new ba(s.x,Ji)):(L.map=new ai(s.x,s.y),L.map.depthTexture=new Ls(s.x,s.y,Ji)),L.map.depthTexture.name=P.name+".shadowMap",L.map.depthTexture.format=fs,this.type===Cr?(L.map.depthTexture.compareFunction=E?bf:vf,L.map.depthTexture.minFilter=bn,L.map.depthTexture.magFilter=bn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=fn,L.map.depthTexture.magFilter=fn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let k=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();P.isPointLight!==!0&&L.updateMatrices(P,M);let Y=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:M.layers;for(let S=0;S<k;S++){let C=L.getCamera(S);if(P.isPointLight){let N=L.camera,H=L.matrix,F=P.distance||N.far;F!==N.far&&(N.far=F,N.updateProjectionMatrix()),Qa.setFromMatrixPosition(P.matrixWorld),N.position.copy(Qa),Nf.copy(N.position),Nf.add(X2[S]),N.up.copy(q2[S]),N.lookAt(Nf),N.updateMatrixWorld(),H.makeTranslation(-Qa.x,-Qa.y,-Qa.z),y0.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),L._frustum.setFromProjectionMatrix(y0,N.coordinateSystem,N.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,S),i.clear();else{S===0&&(i.setRenderTarget(L.map),i.clear());let N=L.getViewport(S);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),z.viewport(o)}n=L.getFrustum(S),v(x,M,C,P,Y,this.type)}L.isPointLightShadow!==!0&&this.type===Po&&y(L,M),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget($,b,R)};function y(w,x){let M=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new ai(s.x,s.y,{format:rr,type:Qi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,M,f,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,M,p,_,null)}function T(w,x,M,$){let b=null,R=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)b=R;else if(b=M.isPointLight===!0?a:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=b.uuid,O=x.uuid,B=c[z];B===void 0&&(B={},c[z]=B);let A=B[O];A===void 0&&(A=b.clone(),B[O]=A,x.addEventListener("dispose",I)),b=A}if(b.visible=x.visible,b.wireframe=x.wireframe,$===Po?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:u[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let z=i.properties.get(b);z.light=M}return b}function v(w,x,M,$,b,R){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===Po)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let B=t.update(w),A=w.material;if(Array.isArray(A)){let P=B.groups;for(let L=0,D=P.length;L<D;L++){let E=P[L],k=A[E.materialIndex];if(k&&k.visible){let Y=T(w,k,$,R);w.onBeforeShadow(i,w,x,M,B,Y,E),i.renderBufferDirect(M,null,B,Y,w,E),w.onAfterShadow(i,w,x,M,B,Y,E)}}}else if(A.visible){let P=T(w,A,$,R);w.onBeforeShadow(i,w,x,M,B,P,null),i.renderBufferDirect(M,null,B,P,w,null),w.onAfterShadow(i,w,x,M,B,P,null)}}let O=w.children;for(let B=0,A=O.length;B<A;B++)v(O[B],x,M,$,b,R)}function I(w){w.target.removeEventListener("dispose",I);for(let M in c){let $=c[M],b=w.target.uuid;b in $&&($[b].dispose(),delete $[b])}}}function $2(i,t){function e(){let st=!1,yt=new en,Dt=null,Gt=new en(0,0,0,0);return{setMask:function(Tt){Dt!==Tt&&!st&&(i.colorMask(Tt,Tt,Tt,Tt),Dt=Tt)},setLocked:function(Tt){st=Tt},setClear:function(Tt,Zt,Kt,Bt,ee){ee===!0&&(Tt*=Bt,Zt*=Bt,Kt*=Bt),yt.set(Tt,Zt,Kt,Bt),Gt.equals(yt)===!1&&(i.clearColor(Tt,Zt,Kt,Bt),Gt.copy(yt))},reset:function(){st=!1,Dt=null,Gt.set(-1,0,0,0)}}}function n(){let st=!1,yt=!1,Dt=null,Gt=null,Tt=null;return{setReversed:function(Zt){if(yt!==Zt){let Kt=t.get("EXT_clip_control");Zt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),yt=Zt;let Bt=Tt;Tt=null,this.setClear(Bt)}},getReversed:function(){return yt},setTest:function(Zt){Zt?j(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(Zt){Dt!==Zt&&!st&&(i.depthMask(Zt),Dt=Zt)},setFunc:function(Zt){if(yt&&(Zt=Gp[Zt]),Gt!==Zt){switch(Zt){case ic:i.depthFunc(i.NEVER);break;case sc:i.depthFunc(i.ALWAYS);break;case rc:i.depthFunc(i.LESS);break;case ho:i.depthFunc(i.LEQUAL);break;case oc:i.depthFunc(i.EQUAL);break;case ac:i.depthFunc(i.GEQUAL);break;case lc:i.depthFunc(i.GREATER);break;case cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Gt=Zt}},setLocked:function(Zt){st=Zt},setClear:function(Zt){Tt!==Zt&&(Tt=Zt,yt&&(Zt=1-Zt),i.clearDepth(Zt))},reset:function(){st=!1,Dt=null,Gt=null,Tt=null,yt=!1}}}function s(){let st=!1,yt=null,Dt=null,Gt=null,Tt=null,Zt=null,Kt=null,Bt=null,ee=null;return{setTest:function(ie){st||(ie?j(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(ie){yt!==ie&&!st&&(i.stencilMask(ie),yt=ie)},setFunc:function(ie,Et,Xt){(Dt!==ie||Gt!==Et||Tt!==Xt)&&(i.stencilFunc(ie,Et,Xt),Dt=ie,Gt=Et,Tt=Xt)},setOp:function(ie,Et,Xt){(Zt!==ie||Kt!==Et||Bt!==Xt)&&(i.stencilOp(ie,Et,Xt),Zt=ie,Kt=Et,Bt=Xt)},setLocked:function(ie){st=ie},setClear:function(ie){ee!==ie&&(i.clearStencil(ie),ee=ie)},reset:function(){st=!1,yt=null,Dt=null,Gt=null,Tt=null,Zt=null,Kt=null,Bt=null,ee=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],_=null,m=!1,g=null,y=null,T=null,v=null,I=null,w=null,x=null,M=new ae(0,0,0),$=0,b=!1,R=null,z=null,O=null,B=null,A=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,D=0,E=i.getParameter(i.VERSION);E.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(E)[1]),L=D>=1):E.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),L=D>=2);let k=null,Y={},S=i.getParameter(i.SCISSOR_BOX),C=i.getParameter(i.VIEWPORT),N=new en().fromArray(S),H=new en().fromArray(C);function F(st,yt,Dt,Gt){let Tt=new Uint8Array(4),Zt=i.createTexture();i.bindTexture(st,Zt),i.texParameteri(st,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(st,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<Dt;Kt++)st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,Gt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(yt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Zt}let W={};W[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),j(i.DEPTH_TEST),o.setFunc(ho),it(!1),q(Ju),j(i.CULL_FACE),U(Os);function j(st){h[st]!==!0&&(i.enable(st),h[st]=!0)}function ut(st){h[st]!==!1&&(i.disable(st),h[st]=!1)}function pt(st,yt){return st===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===yt&&f[i.READ_FRAMEBUFFER]===yt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,yt),f[i.DRAW_FRAMEBUFFER]=yt,f[i.READ_FRAMEBUFFER]=yt,!0):f[st]===yt?!1:(i.bindFramebuffer(st,yt),f[st]=yt,!0)}function mt(st){return st===i.FRAMEBUFFER&&(st=i.DRAW_FRAMEBUFFER),f[st]||null}function Mt(st,yt){let Dt=d,Gt=!1;if(st){Dt=p.get(yt),Dt===void 0&&(Dt=[],p.set(yt,Dt));let Tt=st.textures;if(Dt.length!==Tt.length||Dt[0]!==i.COLOR_ATTACHMENT0){for(let Zt=0,Kt=Tt.length;Zt<Kt;Zt++)Dt[Zt]=i.COLOR_ATTACHMENT0+Zt;Dt.length=Tt.length,Gt=!0}}else Dt[0]!==i.BACK&&(Dt[0]=i.BACK,Gt=!0);Gt&&i.drawBuffers(Dt)}function ft(st){return _!==st?(i.useProgram(st),_=st,!0):!1}let Q={[Pr]:i.FUNC_ADD,[mp]:i.FUNC_SUBTRACT,[gp]:i.FUNC_REVERSE_SUBTRACT};Q[xp]=i.MIN,Q[yp]=i.MAX;let Z={[Bc]:i.ZERO,[kc]:i.ONE,[_p]:i.SRC_COLOR,[ef]:i.SRC_ALPHA,[Ep]:i.SRC_ALPHA_SATURATE,[wp]:i.DST_COLOR,[bp]:i.DST_ALPHA,[vp]:i.ONE_MINUS_SRC_COLOR,[nf]:i.ONE_MINUS_SRC_ALPHA,[Sp]:i.ONE_MINUS_DST_COLOR,[Mp]:i.ONE_MINUS_DST_ALPHA,[Tp]:i.CONSTANT_COLOR,[Rp]:i.ONE_MINUS_CONSTANT_COLOR,[zc]:i.CONSTANT_ALPHA,[Hc]:i.ONE_MINUS_CONSTANT_ALPHA};function U(st,yt,Dt,Gt,Tt,Zt,Kt,Bt,ee,ie){if(st===Os){m===!0&&(ut(i.BLEND),m=!1);return}if(m===!1&&(j(i.BLEND),m=!0),st!==Fc){if(st!==g||ie!==b){if((y!==Pr||I!==Pr)&&(i.blendEquation(i.FUNC_ADD),y=Pr,I=Pr),ie)switch(st){case Io:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFunc(i.ONE,i.ONE);break;case Qu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Re("WebGLState: Invalid blending: ",st);break}else switch(st){case Io:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qu:Re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tf:Re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Re("WebGLState: Invalid blending: ",st);break}T=null,v=null,w=null,x=null,M.set(0,0,0),$=0,g=st,b=ie}return}Tt=Tt||yt,Zt=Zt||Dt,Kt=Kt||Gt,(yt!==y||Tt!==I)&&(i.blendEquationSeparate(Q[yt],Q[Tt]),y=yt,I=Tt),(Dt!==T||Gt!==v||Zt!==w||Kt!==x)&&(i.blendFuncSeparate(Z[Dt],Z[Gt],Z[Zt],Z[Kt]),T=Dt,v=Gt,w=Zt,x=Kt),(Bt.equals(M)===!1||ee!==$)&&(i.blendColor(Bt.r,Bt.g,Bt.b,ee),M.copy(Bt),$=ee),g=st,b=!1}function G(st,yt){st.side===Ee?ut(i.CULL_FACE):j(i.CULL_FACE);let Dt=st.side===Qn;yt&&(Dt=!Dt),it(Dt),st.blending===Io&&st.transparent===!1?U(Os):U(st.blending,st.blendEquation,st.blendSrc,st.blendDst,st.blendEquationAlpha,st.blendSrcAlpha,st.blendDstAlpha,st.blendColor,st.blendAlpha,st.premultipliedAlpha),o.setFunc(st.depthFunc),o.setTest(st.depthTest),o.setMask(st.depthWrite),r.setMask(st.colorWrite);let Gt=st.stencilWrite;l.setTest(Gt),Gt&&(l.setMask(st.stencilWriteMask),l.setFunc(st.stencilFunc,st.stencilRef,st.stencilFuncMask),l.setOp(st.stencilFail,st.stencilZFail,st.stencilZPass)),lt(st.polygonOffset,st.polygonOffsetFactor,st.polygonOffsetUnits),st.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(st){R!==st&&(st?i.frontFace(i.CW):i.frontFace(i.CCW),R=st)}function q(st){st!==fp?(j(i.CULL_FACE),st!==z&&(st===Ju?i.cullFace(i.BACK):st===dp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),z=st}function et(st){st!==O&&(L&&i.lineWidth(st),O=st)}function lt(st,yt,Dt){st?(j(i.POLYGON_OFFSET_FILL),(B!==yt||A!==Dt)&&(B=yt,A=Dt,o.getReversed()&&(yt=-yt,Dt=-Dt),i.polygonOffset(yt,Dt))):ut(i.POLYGON_OFFSET_FILL)}function gt(st){st?j(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function xt(st){st===void 0&&(st=i.TEXTURE0+P-1),k!==st&&(i.activeTexture(st),k=st)}function tt(st,yt,Dt){Dt===void 0&&(k===null?Dt=i.TEXTURE0+P-1:Dt=k);let Gt=Y[Dt];Gt===void 0&&(Gt={type:void 0,texture:void 0},Y[Dt]=Gt),(Gt.type!==st||Gt.texture!==yt)&&(k!==Dt&&(i.activeTexture(Dt),k=Dt),i.bindTexture(st,yt||W[st]),Gt.type=st,Gt.texture=yt)}function kt(){let st=Y[k];st!==void 0&&st.type!==void 0&&(i.bindTexture(st.type,null),st.type=void 0,st.texture=void 0)}function Pt(){try{i.compressedTexImage2D(...arguments)}catch(st){Re("WebGLState:",st)}}function It(){try{i.compressedTexImage3D(...arguments)}catch(st){Re("WebGLState:",st)}}function Ft(){try{i.texSubImage2D(...arguments)}catch(st){Re("WebGLState:",st)}}function $t(){try{i.texSubImage3D(...arguments)}catch(st){Re("WebGLState:",st)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(st){Re("WebGLState:",st)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(st){Re("WebGLState:",st)}}function rt(){try{i.texStorage2D(...arguments)}catch(st){Re("WebGLState:",st)}}function V(){try{i.texStorage3D(...arguments)}catch(st){Re("WebGLState:",st)}}function ot(){try{i.texImage2D(...arguments)}catch(st){Re("WebGLState:",st)}}function X(){try{i.texImage3D(...arguments)}catch(st){Re("WebGLState:",st)}}function K(st){return u[st]!==void 0?u[st]:i.getParameter(st)}function dt(st,yt){u[st]!==yt&&(i.pixelStorei(st,yt),u[st]=yt)}function ht(st){N.equals(st)===!1&&(i.scissor(st.x,st.y,st.z,st.w),N.copy(st))}function ct(st){H.equals(st)===!1&&(i.viewport(st.x,st.y,st.z,st.w),H.copy(st))}function vt(st,yt){let Dt=c.get(yt);Dt===void 0&&(Dt=new WeakMap,c.set(yt,Dt));let Gt=Dt.get(st);Gt===void 0&&(Gt=i.getUniformBlockIndex(yt,st.name),i.uniformBlockBinding(yt,Gt,Gt),Dt.set(st,Gt))}function bt(st,yt,Dt){let Tt=c.get(yt).get(st);a[Tt]!==Dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,Dt),a[Tt]=Dt)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},k=null,Y={},f={},a={},p=new WeakMap,d=[],_=null,m=!1,g=null,y=null,T=null,v=null,I=null,w=null,x=null,M=new ae(0,0,0),$=0,b=!1,R=null,z=null,O=null,B=null,A=null,N.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:j,disable:ut,bindFramebuffer:pt,getBoundFramebuffer:mt,drawBuffers:Mt,useProgram:ft,setBlending:U,setMaterial:G,setFlipSided:it,setCullFace:q,setLineWidth:et,setPolygonOffset:lt,setScissorTest:gt,activeTexture:xt,bindTexture:tt,unbindTexture:kt,compressedTexImage2D:Pt,compressedTexImage3D:It,texImage2D:ot,texImage3D:X,pixelStorei:dt,getParameter:K,updateUBOMapping:vt,uniformBlockBinding:bt,texStorage2D:rt,texStorage3D:V,texSubImage2D:Ft,texSubImage3D:$t,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Qt,scissor:ht,viewport:ct,reset:Lt}}function Z2(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,_=new FinalizationRegistry(rt=>d.delete(rt)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(rt,V){return m?new OffscreenCanvas(rt,V):fo("canvas")}function y(rt,V,ot){let X=1,K=Qt(rt);if((K.width>ot||K.height>ot)&&(X=ot/Math.max(K.width,K.height)),X<1)if(typeof HTMLImageElement<"u"&&rt instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&rt instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&rt instanceof ImageBitmap||typeof VideoFrame<"u"&&rt instanceof VideoFrame){let dt=Math.floor(X*K.width),ht=Math.floor(X*K.height);f===void 0&&(f=g(dt,ht));let ct=V?g(dt,ht):f;return ct.width=dt,ct.height=ht,ct.getContext("2d").drawImage(rt,0,0,dt,ht),Ae("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+dt+"x"+ht+")."),ct}else return"data"in rt&&Ae("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),rt;return rt}function T(rt){return rt.type===gi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:rt.generateMipmaps}function v(rt){i.generateMipmap(rt)}function I(rt){return rt.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:rt.isWebGL3DRenderTarget?i.TEXTURE_3D:rt.isWebGLArrayRenderTarget||rt.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(rt,V,ot,X,K,dt=!1){if(rt!==null){if(i[rt]!==void 0)return i[rt];Ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+rt+"'")}let ht;X&&(ht=t.get("EXT_texture_norm16"),ht||Ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=V;if(V===i.RED&&(ot===i.FLOAT&&(ct=i.R32F),ot===i.HALF_FLOAT&&(ct=i.R16F),ot===i.UNSIGNED_BYTE&&(ct=i.R8),ot===i.UNSIGNED_SHORT&&ht&&(ct=ht.R16_EXT),ot===i.SHORT&&ht&&(ct=ht.R16_SNORM_EXT)),V===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ct=i.R8UI),ot===i.UNSIGNED_SHORT&&(ct=i.R16UI),ot===i.UNSIGNED_INT&&(ct=i.R32UI),ot===i.BYTE&&(ct=i.R8I),ot===i.SHORT&&(ct=i.R16I),ot===i.INT&&(ct=i.R32I)),V===i.RG&&(ot===i.FLOAT&&(ct=i.RG32F),ot===i.HALF_FLOAT&&(ct=i.RG16F),ot===i.UNSIGNED_BYTE&&(ct=i.RG8),ot===i.UNSIGNED_SHORT&&ht&&(ct=ht.RG16_EXT),ot===i.SHORT&&ht&&(ct=ht.RG16_SNORM_EXT)),V===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ct=i.RG8UI),ot===i.UNSIGNED_SHORT&&(ct=i.RG16UI),ot===i.UNSIGNED_INT&&(ct=i.RG32UI),ot===i.BYTE&&(ct=i.RG8I),ot===i.SHORT&&(ct=i.RG16I),ot===i.INT&&(ct=i.RG32I)),V===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),ot===i.UNSIGNED_INT&&(ct=i.RGB32UI),ot===i.BYTE&&(ct=i.RGB8I),ot===i.SHORT&&(ct=i.RGB16I),ot===i.INT&&(ct=i.RGB32I)),V===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),ot===i.UNSIGNED_INT&&(ct=i.RGBA32UI),ot===i.BYTE&&(ct=i.RGBA8I),ot===i.SHORT&&(ct=i.RGBA16I),ot===i.INT&&(ct=i.RGBA32I)),V===i.RGB&&(ot===i.UNSIGNED_SHORT&&ht&&(ct=ht.RGB16_EXT),ot===i.SHORT&&ht&&(ct=ht.RGB16_SNORM_EXT),ot===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),V===i.RGBA){let vt=dt?da:$e.getTransfer(K);ot===i.FLOAT&&(ct=i.RGBA32F),ot===i.HALF_FLOAT&&(ct=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(ct=vt===an?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT&&ht&&(ct=ht.RGBA16_EXT),ot===i.SHORT&&ht&&(ct=ht.RGBA16_SNORM_EXT),ot===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function x(rt,V){let ot;return rt?V===null||V===Ji||V===Ir?ot=i.DEPTH24_STENCIL8:V===gi?ot=i.DEPTH32F_STENCIL8:V===Lo&&(ot=i.DEPTH24_STENCIL8,Ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):V===null||V===Ji||V===Ir?ot=i.DEPTH_COMPONENT24:V===gi?ot=i.DEPTH_COMPONENT32F:V===Lo&&(ot=i.DEPTH_COMPONENT16),ot}function M(rt,V){return T(rt)===!0||rt.isFramebufferTexture&&rt.minFilter!==fn&&rt.minFilter!==bn?Math.log2(Math.max(V.width,V.height))+1:rt.mipmaps.length>0?rt.mipmaps.length:rt.isCompressedTexture&&Array.isArray(rt.image)?V.mipmaps.length:1}function $(rt){let V=new WeakRef(rt);n.get(rt).__ref=V,d.add(V),_.register(rt,V,V)}function b(rt){let V=n.get(rt).__ref;V!==void 0&&(d.delete(V),_.unregister(V))}function R(rt){O(rt.target)}function z(rt){B(rt.target)}function O(rt){rt.removeEventListener("dispose",R),b(rt),P(rt),rt.isVideoTexture&&h.delete(rt),rt.isHTMLTexture&&u.delete(rt)}function B(rt){rt.removeEventListener("dispose",z),b(rt),D(rt)}function A(){for(let rt of d){let V=rt.deref();V!==void 0&&(V.isRenderTarget===!0?B(V):O(V))}d.clear(),u.clear()}function P(rt){let V=n.get(rt);if(V.__webglInit===void 0)return;let ot=rt.source,X=p.get(ot);if(X){let K=X[V.__cacheKey];K.usedTimes--,K.usedTimes===0&&L(rt),Object.keys(X).length===0&&p.delete(ot)}n.remove(rt)}function L(rt){let V=n.get(rt);i.deleteTexture(V.__webglTexture);let ot=rt.source,X=p.get(ot);delete X[V.__cacheKey],o.memory.textures--}function D(rt){let V=n.get(rt);V.__depthDisposeCallback&&V.__depthDisposeCallback();let ot=rt.depthTexture;if(ot&&ot.renderTarget===rt&&O(ot),rt.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(V.__webglFramebuffer[K]))for(let dt=0;dt<V.__webglFramebuffer[K].length;dt++)i.deleteFramebuffer(V.__webglFramebuffer[K][dt]);else i.deleteFramebuffer(V.__webglFramebuffer[K]);V.__webglDepthbuffer&&i.deleteRenderbuffer(V.__webglDepthbuffer[K])}else{if(Array.isArray(V.__webglFramebuffer))for(let K=0;K<V.__webglFramebuffer.length;K++)i.deleteFramebuffer(V.__webglFramebuffer[K]);else i.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&i.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&i.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let K=0;K<V.__webglColorRenderbuffer.length;K++)V.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(V.__webglColorRenderbuffer[K]);V.__webglDepthRenderbuffer&&i.deleteRenderbuffer(V.__webglDepthRenderbuffer)}let X=rt.textures;for(let K=0,dt=X.length;K<dt;K++){let ht=n.get(X[K]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(X[K])}n.remove(rt)}let E=0;function k(){E=0}function Y(){return E}function S(rt){E=rt}function C(){let rt=E;return rt>=s.maxTextures&&Ae("WebGLTextures: Trying to use "+(rt+1)+" texture units while this GPU supports only "+s.maxTextures),E+=1,rt}function N(rt){let V=[];return V.push(rt.wrapS),V.push(rt.wrapT),V.push(rt.wrapR||0),V.push(rt.magFilter),V.push(rt.minFilter),V.push(rt.anisotropy),V.push(rt.internalFormat),V.push(rt.format),V.push(rt.type),V.push(rt.generateMipmaps),V.push(rt.mipmapsAutoUpdate),V.push(rt.premultiplyAlpha),V.push(rt.flipY),V.push(rt.unpackAlignment),V.push(rt.colorSpace),V.join()}function H(rt,V){let ot=n.get(rt);if(rt.isVideoTexture&&$t(rt),rt.isRenderTargetTexture===!1&&rt.isExternalTexture!==!0&&rt.version>0&&ot.__version!==rt.version){let X=rt.image;if(X===null)Ae("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Ae("WebGLRenderer: Texture marked for update but image is incomplete");else{U(ot,rt,V);return}}else rt.isExternalTexture&&(ot.__webglTexture=rt.sourceTexture?rt.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+V)}function F(rt,V){let ot=n.get(rt);if(rt.isRenderTargetTexture===!1&&rt.version>0&&ot.__version!==rt.version){U(ot,rt,V);return}else rt.isExternalTexture&&(ot.__webglTexture=rt.sourceTexture?rt.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+V)}function W(rt,V){let ot=n.get(rt);if(rt.isRenderTargetTexture===!1&&rt.version>0&&ot.__version!==rt.version){U(ot,rt,V);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+V)}function j(rt,V){let ot=n.get(rt);if(rt.version>0&&ot.__version!==rt.version){G(ot,rt,V);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+V)}let ut={[Pn]:i.REPEAT,[cs]:i.CLAMP_TO_EDGE,[hc]:i.MIRRORED_REPEAT},pt={[fn]:i.NEAREST,[Gc]:i.NEAREST_MIPMAP_NEAREST,[df]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Pp]:i.LINEAR_MIPMAP_NEAREST,[gs]:i.LINEAR_MIPMAP_LINEAR},mt={[Np]:i.NEVER,[Mf]:i.ALWAYS,[Up]:i.LESS,[vf]:i.LEQUAL,[Op]:i.EQUAL,[bf]:i.GEQUAL,[Fp]:i.GREATER,[Bp]:i.NOTEQUAL};function Mt(rt,V){let ot=V.magFilter,X=V.minFilter;if(V.type===gi&&V.format!==fs&&V.format!==xs&&t.has("OES_texture_float_linear")===!1&&((ot!==fn||X!==fn&&X!==Gc)&&hs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ot=fn,X=X!==fn&&X!==bn&&V.mipmaps.length>0?Gc:fn),i.texParameteri(rt,i.TEXTURE_WRAP_S,ut[V.wrapS]),i.texParameteri(rt,i.TEXTURE_WRAP_T,ut[V.wrapT]),(rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY)&&i.texParameteri(rt,i.TEXTURE_WRAP_R,ut[V.wrapR]),i.texParameteri(rt,i.TEXTURE_MAG_FILTER,pt[ot]),i.texParameteri(rt,i.TEXTURE_MIN_FILTER,pt[X]),V.compareFunction&&(i.texParameteri(rt,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(rt,i.TEXTURE_COMPARE_FUNC,mt[V.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(V.magFilter===fn||V.minFilter!==df&&V.minFilter!==gs||V.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(V.anisotropy>1||n.get(V).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(rt,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(V.anisotropy,s.getMaxAnisotropy())),n.get(V).__currentAnisotropy=V.anisotropy}}}function ft(rt,V){let ot=!1;rt.__webglInit===void 0&&(rt.__webglInit=!0,V.addEventListener("dispose",R),$(V));let X=V.source,K=p.get(X);K===void 0&&(K={},p.set(X,K));let dt=N(V);if(dt!==rt.__cacheKey){K[dt]===void 0&&(K[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ot=!0),K[dt].usedTimes++;let ht=K[rt.__cacheKey];ht!==void 0&&(K[rt.__cacheKey].usedTimes--,ht.usedTimes===0&&L(V)),rt.__cacheKey=dt,rt.__webglTexture=K[dt].texture}return ot}function Q(rt,V,ot){return Math.floor(Math.floor(rt/ot)/V)}function Z(rt,V,ot,X){let dt=rt.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,V.width,V.height,ot,X,V.data);else{dt.sort((Lt,st)=>Lt.start-st.start);let ht=0;for(let Lt=1;Lt<dt.length;Lt++){let st=dt[ht],yt=dt[Lt],Dt=st.start+st.count,Gt=Q(yt.start,V.width,4),Tt=Q(st.start,V.width,4);yt.start<=Dt+1&&Gt===Tt&&Q(yt.start+yt.count-1,V.width,4)===Gt?st.count=Math.max(st.count,yt.start+yt.count-st.start):(++ht,dt[ht]=yt)}dt.length=ht+1;let ct=e.getParameter(i.UNPACK_ROW_LENGTH),vt=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,V.width);for(let Lt=0,st=dt.length;Lt<st;Lt++){let yt=dt[Lt],Dt=Math.floor(yt.start/4),Gt=Math.ceil(yt.count/4),Tt=Dt%V.width,Zt=Math.floor(Dt/V.width),Kt=Gt,Bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(i.TEXTURE_2D,0,Tt,Zt,Kt,Bt,ot,X,V.data)}rt.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function U(rt,V,ot){let X=i.TEXTURE_2D;(V.isDataArrayTexture||V.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),V.isData3DTexture&&(X=i.TEXTURE_3D);let K=ft(rt,V),dt=V.source;e.bindTexture(X,rt.__webglTexture,i.TEXTURE0+ot);let ht=n.get(dt);if(dt.version!==ht.__version||K===!0){if(e.activeTexture(i.TEXTURE0+ot),(typeof ImageBitmap<"u"&&V.image instanceof ImageBitmap)===!1){let Bt=$e.getPrimaries($e.workingColorSpace),ee=V.colorSpace===Bs?null:$e.getPrimaries(V.colorSpace),ie=V.colorSpace===Bs||Bt===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,V.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(i.UNPACK_ALIGNMENT,V.unpackAlignment);let vt=y(V.image,!1,s.maxTextureSize);vt=Yt(V,vt);let bt=r.convert(V.format,V.colorSpace),Lt=r.convert(V.type),st=w(V.internalFormat,bt,Lt,V.normalized,V.colorSpace,V.isVideoTexture);Mt(X,V);let yt,Dt=V.mipmaps,Gt=V.isVideoTexture!==!0,Tt=ht.__version===void 0||K===!0,Zt=dt.dataReady,Kt=M(V,vt);if(V.isDepthTexture)st=x(V.format===xs,V.type),Tt&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,st,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,st,vt.width,vt.height,0,bt,Lt,null));else if(V.isDataTexture)if(Dt.length>0){Gt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Kt,st,Dt[0].width,Dt[0].height);for(let Bt=0,ee=Dt.length;Bt<ee;Bt++)yt=Dt[Bt],Gt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,yt.width,yt.height,bt,Lt,yt.data):e.texImage2D(i.TEXTURE_2D,Bt,st,yt.width,yt.height,0,bt,Lt,yt.data);V.generateMipmaps=!1}else Gt?(Tt&&e.texStorage2D(i.TEXTURE_2D,Kt,st,vt.width,vt.height),Zt&&Z(V,vt,bt,Lt)):e.texImage2D(i.TEXTURE_2D,0,st,vt.width,vt.height,0,bt,Lt,vt.data);else if(V.isCompressedTexture)if(V.isCompressedArrayTexture){Gt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,st,Dt[0].width,Dt[0].height,vt.depth);for(let Bt=0,ee=Dt.length;Bt<ee;Bt++)if(yt=Dt[Bt],V.format!==ts)if(bt!==null)if(Gt){if(Zt)if(V.layerUpdates.size>0){let ie=Lf(yt.width,yt.height,V.format,V.type);for(let Et of V.layerUpdates){let Xt=yt.data.subarray(Et*ie/yt.data.BYTES_PER_ELEMENT,(Et+1)*ie/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,Et,yt.width,yt.height,1,bt,Xt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,yt.width,yt.height,vt.depth,bt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Bt,st,yt.width,yt.height,vt.depth,0,yt.data,0,0);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?Zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,yt.width,yt.height,vt.depth,bt,Lt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Bt,st,yt.width,yt.height,vt.depth,0,bt,Lt,yt.data);V.layerUpdates.size>0&&V.clearLayerUpdates()}else{Gt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Kt,st,Dt[0].width,Dt[0].height);for(let Bt=0,ee=Dt.length;Bt<ee;Bt++)yt=Dt[Bt],V.format!==ts?bt!==null?Gt?Zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Bt,0,0,yt.width,yt.height,bt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Bt,st,yt.width,yt.height,0,yt.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,yt.width,yt.height,bt,Lt,yt.data):e.texImage2D(i.TEXTURE_2D,Bt,st,yt.width,yt.height,0,bt,Lt,yt.data)}else if(V.isDataArrayTexture)if(Gt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,st,vt.width,vt.height,vt.depth),Zt)if(V.layerUpdates.size>0){let Bt=Lf(vt.width,vt.height,V.format,V.type);for(let ee of V.layerUpdates){let ie=vt.data.subarray(ee*Bt/vt.data.BYTES_PER_ELEMENT,(ee+1)*Bt/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,vt.width,vt.height,1,bt,Lt,ie)}V.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,bt,Lt,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,vt.width,vt.height,vt.depth,0,bt,Lt,vt.data);else if(V.isData3DTexture)Gt?(Tt&&e.texStorage3D(i.TEXTURE_3D,Kt,st,vt.width,vt.height,vt.depth),Zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,bt,Lt,vt.data)):e.texImage3D(i.TEXTURE_3D,0,st,vt.width,vt.height,vt.depth,0,bt,Lt,vt.data);else if(V.isFramebufferTexture){if(Tt)if(Gt)e.texStorage2D(i.TEXTURE_2D,Kt,st,vt.width,vt.height);else{let Bt=vt.width,ee=vt.height;for(let ie=0;ie<Kt;ie++)e.texImage2D(i.TEXTURE_2D,ie,st,Bt,ee,0,bt,Lt,null),Bt>>=1,ee>>=1}}else if(V.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Bt=i.canvas;if(Bt.getAttribute("content")!=="drawable"&&Bt.setAttribute("content","drawable"),vt.hasAttribute("drawable")||vt.setAttribute("drawable",""),vt.parentNode!==Bt){Bt.appendChild(vt),u.add(V),Bt.onpaint=Xt=>{let ce=Xt.changedElements;for(let ne of u)ce.includes(ne.image)&&(ne.needsUpdate=!0)},Bt.requestPaint();return}let ee;try{ee=Bt.getElementImageDefaultSize(vt)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;Bt.requestPaint();return}let ie=Math.ceil(ee.width),Et=Math.ceil(ee.height);if(ie===0||Et===0)return;(Tt||rt.__width!==ie||rt.__height!==Et)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ie,Et,0,i.RGBA,i.UNSIGNED_BYTE,null),rt.__width=ie,rt.__height=Et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,vt,{width:ie,height:Et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Dt.length>0){if(Gt&&Tt){let Bt=Qt(Dt[0]);e.texStorage2D(i.TEXTURE_2D,Kt,st,Bt.width,Bt.height)}for(let Bt=0,ee=Dt.length;Bt<ee;Bt++)yt=Dt[Bt],Gt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,bt,Lt,yt):e.texImage2D(i.TEXTURE_2D,Bt,st,bt,Lt,yt);V.generateMipmaps=!1}else if(Gt){if(Tt){let Bt=Qt(vt);e.texStorage2D(i.TEXTURE_2D,Kt,st,Bt.width,Bt.height)}Zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Lt,vt)}else e.texImage2D(i.TEXTURE_2D,0,st,bt,Lt,vt);T(V)&&V.mipmapsAutoUpdate===!0&&v(X),ht.__version=dt.version,V.onUpdate&&V.onUpdate(V)}rt.__version=V.version}function G(rt,V,ot){if(V.image.length!==6)return;let X=ft(rt,V),K=V.source;e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture,i.TEXTURE0+ot);let dt=n.get(K);if(K.version!==dt.__version||X===!0){e.activeTexture(i.TEXTURE0+ot);let ht=$e.getPrimaries($e.workingColorSpace),ct=V.colorSpace===Bs?null:$e.getPrimaries(V.colorSpace),vt=V.colorSpace===Bs||ht===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,V.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,V.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let bt=V.isCompressedTexture||V.image[0].isCompressedTexture,Lt=V.image[0]&&V.image[0].isDataTexture,st=[];for(let Et=0;Et<6;Et++)!bt&&!Lt?st[Et]=y(V.image[Et],!0,s.maxCubemapSize):st[Et]=Lt?V.image[Et].image:V.image[Et],st[Et]=Yt(V,st[Et]);let yt=st[0],Dt=r.convert(V.format,V.colorSpace),Gt=r.convert(V.type),Tt=w(V.internalFormat,Dt,Gt,V.normalized,V.colorSpace),Zt=V.isVideoTexture!==!0,Kt=dt.__version===void 0||X===!0,Bt=K.dataReady,ee=M(V,yt);Mt(i.TEXTURE_CUBE_MAP,V);let ie;if(V.isDepthTexture){if(Tt=x(V.format===xs,V.type),Kt)if(Zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,yt.width,yt.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,yt.width,yt.height,0,Dt,Gt,null)}else if(bt){Zt&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Tt,yt.width,yt.height);for(let Et=0;Et<6;Et++){ie=st[Et].mipmaps;for(let Xt=0;Xt<ie.length;Xt++){let ce=ie[Xt];V.format!==ts?Dt!==null?Zt?Bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Xt,0,0,ce.width,ce.height,Dt,ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Xt,Tt,ce.width,ce.height,0,ce.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Xt,0,0,ce.width,ce.height,Dt,Gt,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Xt,Tt,ce.width,ce.height,0,Dt,Gt,ce.data)}}}else{if(ie=V.mipmaps,Zt&&Kt){ie.length>0&&ee++;let Et=Qt(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Tt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Lt){Zt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,st[Et].width,st[Et].height,Dt,Gt,st[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,st[Et].width,st[Et].height,0,Dt,Gt,st[Et].data);for(let Xt=0;Xt<ie.length;Xt++){let ne=ie[Xt].image[Et].image;Zt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Xt+1,0,0,ne.width,ne.height,Dt,Gt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Xt+1,Tt,ne.width,ne.height,0,Dt,Gt,ne.data)}}else{Zt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Dt,Gt,st[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,Dt,Gt,st[Et]);for(let Xt=0;Xt<ie.length;Xt++){let ce=ie[Xt];Zt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Xt+1,0,0,Dt,Gt,ce.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Xt+1,Tt,Dt,Gt,ce.image[Et])}}}T(V)&&V.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),dt.__version=K.version,V.onUpdate&&V.onUpdate(V)}rt.__version=V.version}function it(rt,V,ot,X,K,dt){let ht=r.convert(ot.format,ot.colorSpace),ct=r.convert(ot.type),vt=w(ot.internalFormat,ht,ct,ot.normalized,ot.colorSpace),bt=n.get(V),Lt=n.get(ot);if(Lt.__renderTarget=V,!bt.__hasExternalTextures){let st=Math.max(1,V.width>>dt),yt=Math.max(1,V.height>>dt);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,dt,vt,st,yt,V.depth,0,ht,ct,null):e.texImage2D(K,dt,vt,st,yt,0,ht,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,rt),Ft(V)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,K,Lt.__webglTexture,0,It(V)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,K,Lt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function q(rt,V,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,rt),V.depthBuffer){let X=V.depthTexture,K=X&&X.isDepthTexture?X.type:null,dt=x(V.stencilBuffer,K),ht=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ft(V)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(V),dt,V.width,V.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(V),dt,V.width,V.height):i.renderbufferStorage(i.RENDERBUFFER,dt,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,rt)}else{let X=V.textures;for(let K=0;K<X.length;K++){let dt=X[K],ht=r.convert(dt.format,dt.colorSpace),ct=r.convert(dt.type),vt=w(dt.internalFormat,ht,ct,dt.normalized,dt.colorSpace);Ft(V)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(V),vt,V.width,V.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(V),vt,V.width,V.height):i.renderbufferStorage(i.RENDERBUFFER,vt,V.width,V.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(rt,V,ot){let X=V.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,rt),!(V.depthTexture&&V.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(V.depthTexture);K.__renderTarget=V;let dt=X?V.depthTexture.image[0]:V.depthTexture.image;(!K.__webglTexture||dt.width!==V.width||dt.height!==V.height)&&(dt.width=V.width,dt.height=V.height,V.depthTexture.needsUpdate=!0),X?j(V.depthTexture,0):H(V.depthTexture,0);let ht=K.__webglTexture,ct=It(V),vt=X?i.TEXTURE_CUBE_MAP_POSITIVE_X+ot:i.TEXTURE_2D,bt=V.depthTexture.format===xs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(V.depthTexture.format===fs)Ft(V)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,vt,ht,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,bt,vt,ht,0);else if(V.depthTexture.format===xs)Ft(V)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,vt,ht,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,bt,vt,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(rt){let V=n.get(rt),ot=rt.isWebGLCubeRenderTarget===!0;if(V.__boundDepthTexture!==rt.depthTexture){let X=rt.depthTexture;if(V.__depthDisposeCallback&&V.__depthDisposeCallback(),X){let K=()=>{delete V.__boundDepthTexture,delete V.__depthDisposeCallback,X.removeEventListener("dispose",K)};X.addEventListener("dispose",K),V.__depthDisposeCallback=K}V.__boundDepthTexture=X}if(rt.depthTexture&&!V.__autoAllocateDepthBuffer)if(ot)for(let X=0;X<6;X++)et(V.__webglFramebuffer[X],rt,X);else rt.texture.mipmaps.length>0?et(V.__webglFramebuffer[0],rt,0):et(V.__webglFramebuffer,rt,0);else if(ot){V.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer[X]),V.__webglDepthbuffer[X]===void 0)V.__webglDepthbuffer[X]=i.createRenderbuffer(),q(V.__webglDepthbuffer[X],rt,!1);else{let K=rt.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=V.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,dt)}}else if(rt.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),V.__webglDepthbuffer===void 0)V.__webglDepthbuffer=i.createRenderbuffer(),q(V.__webglDepthbuffer,rt,!1);else{let K=rt.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=V.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(rt,V,ot){let X=n.get(rt);V!==void 0&&it(X.__webglFramebuffer,rt,rt.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&lt(rt)}function xt(rt){let V=rt.texture,ot=n.get(rt),X=n.get(V);rt.addEventListener("dispose",z),$(rt);let K=rt.textures,dt=rt.isWebGLCubeRenderTarget===!0,ht=K.length>1;if(ht||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=V.version,o.memory.textures++),dt){ot.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(V.mipmaps.length>0){ot.__webglFramebuffer[ct]=[];for(let vt=0;vt<V.mipmaps.length;vt++)ot.__webglFramebuffer[ct][vt]=i.createFramebuffer()}else ot.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(V.mipmaps.length>0){ot.__webglFramebuffer=[];for(let ct=0;ct<V.mipmaps.length;ct++)ot.__webglFramebuffer[ct]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(ht)for(let ct=0,vt=K.length;ct<vt;ct++){let bt=n.get(K[ct]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(rt.samples>0&&Ft(rt)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let ct=0;ct<K.length;ct++){let vt=K[ct];ot.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[ct]);let bt=r.convert(vt.format,vt.colorSpace),Lt=r.convert(vt.type),st=w(vt.internalFormat,bt,Lt,vt.normalized,vt.colorSpace,rt.isXRRenderTarget===!0),yt=It(rt);i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,st,rt.width,rt.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ot.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),rt.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),q(ot.__webglDepthRenderbuffer,rt,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,V);for(let ct=0;ct<6;ct++)if(V.mipmaps.length>0)for(let vt=0;vt<V.mipmaps.length;vt++)it(ot.__webglFramebuffer[ct][vt],rt,V,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,vt);else it(ot.__webglFramebuffer[ct],rt,V,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);T(V)?v(i.TEXTURE_CUBE_MAP):V.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,V.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let ct=0,vt=K.length;ct<vt;ct++){let bt=K[ct],Lt=n.get(bt),st=i.TEXTURE_2D;(rt.isWebGL3DRenderTarget||rt.isWebGLArrayRenderTarget)&&(st=rt.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,Lt.__webglTexture),Mt(st,bt),it(ot.__webglFramebuffer,rt,bt,i.COLOR_ATTACHMENT0+ct,st,0),T(bt)&&v(st)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((rt.isWebGL3DRenderTarget||rt.isWebGLArrayRenderTarget)&&(ct=rt.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,X.__webglTexture),Mt(ct,V),V.mipmaps.length>0)for(let vt=0;vt<V.mipmaps.length;vt++)it(ot.__webglFramebuffer[vt],rt,V,i.COLOR_ATTACHMENT0,ct,vt);else it(ot.__webglFramebuffer,rt,V,i.COLOR_ATTACHMENT0,ct,0);T(V)?v(ct):V.mipmaps.length>0&&i.texParameteri(ct,i.TEXTURE_MAX_LEVEL,V.mipmaps.length-1),e.unbindTexture()}rt.depthBuffer&&lt(rt)}function tt(rt){let V=rt.textures;for(let ot=0,X=V.length;ot<X;ot++){let K=V[ot];if(T(K)&&K.mipmapsAutoUpdate===!0){let dt=I(rt),ht=n.get(K).__webglTexture;e.bindTexture(dt,ht),v(dt),e.unbindTexture()}}}let kt=[];function Pt(rt){if(rt.samples>0){if(Ft(rt)===!1){let V=rt.textures,ot=rt.width,X=rt.height,K=i.COLOR_BUFFER_BIT,dt=rt.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(rt),ct=V.length>1;if(ct)for(let bt=0;bt<V.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),rt.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let bt=0;bt<V.length;bt++){if(rt.resolveDepthBuffer&&(rt.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),rt.stencilBuffer&&rt.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[bt]);let Lt=n.get(V[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,ot,X,0,0,ot,X,K,i.NEAREST),a===!0&&(kt.length=0,kt.push(i.COLOR_ATTACHMENT0+bt),rt.depthBuffer&&rt.storeMultisampledDepthBuffer===!1&&kt.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let bt=0;bt<V.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[bt]);let Lt=n.get(V[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(rt.depthBuffer&&rt.storeMultisampledDepthBuffer===!1&&a){let V=rt.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[V])}}}function It(rt){return Math.min(s.maxSamples,rt.samples)}function Ft(rt){let V=n.get(rt);return rt.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&V.__useRenderToTexture!==!1}function $t(rt){let V=o.render.frame;h.get(rt)!==V&&(h.set(rt,V),rt.update())}function Yt(rt,V){let ot=rt.colorSpace,X=rt.format,K=rt.type;return rt.isCompressedTexture===!0||rt.isVideoTexture===!0||ot!==fa&&ot!==Bs&&($e.getTransfer(ot)===an?(X!==ts||K!==bi)&&Ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Re("WebGLTextures: Unsupported texture color space:",ot)),V}function Qt(rt){return typeof HTMLImageElement<"u"&&rt instanceof HTMLImageElement?(c.width=rt.naturalWidth||rt.width,c.height=rt.naturalHeight||rt.height):typeof VideoFrame<"u"&&rt instanceof VideoFrame?(c.width=rt.displayWidth,c.height=rt.displayHeight):(c.width=rt.width,c.height=rt.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=k,this.getTextureUnits=Y,this.setTextureUnits=S,this.setTexture2D=H,this.setTexture2DArray=F,this.setTexture3D=W,this.setTextureCube=j,this.rebindTextures=gt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Ft,this.dispose=A}function j2(i,t){function e(n,s=Bs){let r,o=$e.getTransfer(s);if(n===bi)return i.UNSIGNED_BYTE;if(n===Wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pf)return i.BYTE;if(n===mf)return i.SHORT;if(n===Lo)return i.UNSIGNED_SHORT;if(n===Vc)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===gi)return i.FLOAT;if(n===Qi)return i.HALF_FLOAT;if(n===yf)return i.ALPHA;if(n===_f)return i.RGB;if(n===ts)return i.RGBA;if(n===fs)return i.DEPTH_COMPONENT;if(n===xs)return i.DEPTH_STENCIL;if(n===qc)return i.RED;if(n===Yc)return i.RED_INTEGER;if(n===rr)return i.RG;if(n===$c)return i.RG_INTEGER;if(n===Zc)return i.RGBA_INTEGER;if(n===Xa||n===qa||n===Ya||n===$a)if(o===an)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jc||n===Kc||n===Jc||n===Qc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===th||n===eh||n===nh||n===ih||n===sh||n===Za||n===rh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===th||n===eh)return o===an?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ih)return r.COMPRESSED_R11_EAC;if(n===sh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Za)return r.COMPRESSED_RG11_EAC;if(n===rh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oh||n===ah||n===lh||n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===yh||n===_h)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ah)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ch)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ph)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_h)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vh||n===bh||n===Mh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vh)return o===an?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wh||n===Sh||n===ja||n===Eh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var K2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J2=`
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

}`,Gf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ci({vertexShader:K2,fragmentShader:J2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vf=class extends ji{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,f=null,p=null,d=null,_=typeof XRWebGLBinding<"u",m=new Gf,g={},y=e.getContextAttributes(),T=null,v=null,I=[],w=[],x=new Ut,M=null,$=null,b=new oi;b.viewport=new en;let R=new oi;R.viewport=new en;let z=[b,R],O=new Oc,B=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let H=I[N];return H===void 0&&(H=new xo,I[N]=H),H.getTargetRaySpace()},this.getControllerGrip=function(N){let H=I[N];return H===void 0&&(H=new xo,I[N]=H),H.getGripSpace()},this.getHand=function(N){let H=I[N];return H===void 0&&(H=new xo,I[N]=H),H.getHandSpace()};function P(N){let H=w.indexOf(N.inputSource);if(H===-1)return;let F=I[H];F!==void 0&&(F.update(N.inputSource,N.frame,c||o),F.dispatchEvent({type:N.type,data:N.inputSource}))}function L(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",D);for(let N=0;N<I.length;N++){let H=w[N];H!==null&&(w[N]=null,I[N].disconnect(H))}B=null,A=null,m.reset();for(let N in g)delete g[N];if(t.setRenderTarget(T),p=null,f=null,u=null,s=null,v=null,C.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),$!==null){let N=$.camera;N.fov=$.fov,N.zoom=$.zoom,N.updateProjectionMatrix(),$=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&Ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){l=N,n.isPresenting===!0&&Ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",L),s.addEventListener("inputsourceschange",D),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let F=null,W=null,j=null;y.depth&&(j=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=y.stencil?xs:fs,W=y.stencil?Ir:Ji);let ut={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new ai(f.textureWidth,f.textureHeight,{format:ts,type:bi,depthTexture:new Ls(f.textureWidth,f.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let F={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new ai(p.framebufferWidth,p.framebufferHeight,{format:ts,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),C.setContext(s),C.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(N){for(let H=0;H<N.removed.length;H++){let F=N.removed[H],W=w.indexOf(F);W>=0&&(w[W]=null,I[W].disconnect(F))}for(let H=0;H<N.added.length;H++){let F=N.added[H],W=w.indexOf(F);if(W===-1){for(let ut=0;ut<I.length;ut++)if(ut>=w.length){w.push(F),W=ut;break}else if(w[ut]===null){w[ut]=F,W=ut;break}if(W===-1)break}let j=I[W];j&&j.connect(F)}}function E(N,H){H===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(H.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let H=N.near,F=N.far;m.texture!==null&&(m.depthNear>0&&(H=m.depthNear),m.depthFar>0&&(F=m.depthFar)),O.near=R.near=b.near=H,O.far=R.far=b.far=F,(B!==O.near||A!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),B=O.near,A=O.far),O.layers.mask=N.layers.mask|6,b.layers.mask=O.layers.mask&-5,R.layers.mask=O.layers.mask&-3;let W=N.parent,j=O.cameras;E(O,W);for(let ut=0;ut<j.length;ut++)E(j[ut],W);O.projectionMatrix.copy(b.projectionMatrix),O.projectionMatrixInverse.copy(b.projectionMatrixInverse),$===null&&N.isPerspectiveCamera&&($={camera:N,fov:N.fov,zoom:N.zoom}),k(N,O,W)};function k(N,H,F){F===null?N.matrix.copy(H.matrixWorld):(N.matrix.copy(F.matrixWorld),N.matrix.invert(),N.matrix.multiply(H.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(H.projectionMatrix),N.projectionMatrixInverse.copy(H.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=mo*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&p===null))return a},this.setFoveation=function(N){a=N,f!==null&&(f.fixedFoveation=N),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=N)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(N){return g[N]};let Y=null;function S(N,H){if(h=H.getViewerPose(c||o),d=H,h!==null){let F=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let W=!1;F.length!==O.cameras.length&&(O.cameras.length=0,W=!0);for(let mt=0;mt<F.length;mt++){let Mt=F[mt],ft=null;if(p!==null)ft=p.getViewport(Mt);else{let Z=u.getViewSubImage(f,Mt);ft=Z.viewport,mt===0&&(t.setRenderTargetTextures(v,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(v))}let Q=z[mt];Q===void 0&&(Q=new oi,Q.layers.enable(mt),Q.viewport=new en,z[mt]=Q),Q.matrix.fromArray(Mt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Mt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ft.x,ft.y,ft.width,ft.height),mt===0&&(O.matrix.copy(Q.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),W===!0&&O.cameras.push(Q)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let mt=u.getDepthInformation(F[0]);mt&&mt.isValid&&mt.texture&&m.init(mt,s.renderState)}if(j&&j.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let mt=0;mt<F.length;mt++){let Mt=F[mt].camera;if(Mt){let ft=g[Mt];ft||(ft=new Ma,g[Mt]=ft);let Q=u.getCameraImage(Mt);ft.sourceTexture=Q}}}}for(let F=0;F<I.length;F++){let W=w[F],j=I[F];W!==null&&j!==void 0&&j.update(W,H,c||o)}Y&&Y(N,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),d=null}let C=new _0;C.setAnimationLoop(S),this.setAnimationLoop=function(N){Y=N},this.dispose=function(){}}},Q2=new Be,C0=new Fe;C0.set(-1,0,0,0,1,0,0,0,1);function tb(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Cf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,T,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?a(m,g,y,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Qn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Qn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),T=y.envMap,v=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Q2.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(C0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function a(m,g,y,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eb(i,t,e,n){let s={},r={};function o(y,T){let v=T.program;n.uniformBlockBinding(y,v,s[y.id])}function l(y,T){let v=s[y.id];v===void 0&&(d(y),v=a(y),s[y.id]=v,y.addEventListener("dispose",m));let I=T.program;n.updateUBOMapping(y,I);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function a(y){let T=i.createBuffer(),v=y.__size,I=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,v,I),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],v=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,x=v.length;w<x;w++){let M=v[w];if(Array.isArray(M))for(let $=0,b=M.length;$<b;$++)h(M[$],w,$,I);else h(M,w,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,T,v,I){if(f(y,T,v,I)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let $=0;$<x.length;$++){let b=x[$],R=_(b,!0);u(b,y.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,T,v){typeof y=="number"||typeof y=="boolean"?T[v]=y:y.isMatrix3?(T[v]=y.elements[0],T[v+1]=y.elements[1],T[v+2]=y.elements[2],T[v+3]=0,T[v+4]=y.elements[3],T[v+5]=y.elements[4],T[v+6]=y.elements[5],T[v+7]=0,T[v+8]=y.elements[6],T[v+9]=y.elements[7],T[v+10]=y.elements[8],T[v+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-v),v):y.toArray(T,v)}function f(y,T,v,I){let w=y.value,x=T+"_"+v;if(Array.isArray(w)){I[x]===void 0&&(I[x]=[]);let M=I[x],$=!1;for(let b=0;b<w.length;b++)p(w[b],M,b)===!0&&($=!0);return $}return p(w,I,x)}function p(y,T,v){if(T[v]===void 0)return typeof y=="number"||typeof y=="boolean"?T[v]=y:ArrayBuffer.isView(y)?T[v]=y.slice():T[v]=y.clone(),!0;{let I=T[v];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return T[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(I.equals(y)===!1)return I.copy(y),!0}}return!1}function d(y){let T=y.uniforms,v=0,I=16;for(let x=0,M=T.length;x<M;x++){let $=Array.isArray(T[x])?T[x]:[T[x]];for(let b=0,R=$.length;b<R;b++){let z=$[b],O=Array.isArray(z.value)?z.value:[z.value],B=Array.isArray(T[x])||Array.isArray(z.value),A=v;for(let L=0,D=O.length;L<D;L++){let E=O[L],k=_(E,B),Y=v%I,S=Y%k.boundary,C=Y+S;v+=S,C!==0&&I-C<k.storage&&(v+=I-C),L===0&&(A=v),v+=k.storage}let P=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new P((v-A)/Float32Array.BYTES_PER_ELEMENT),z.__offset=A}}let w=v%I;return w>0&&(v+=I-w),y.__size=v,y.__cache={},this}function _(y,T){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Ae("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let T=y.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:l,dispose:g}}var nb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ys=null;function ib(){return ys===null&&(ys=new mi(nb,16,16,rr,Qi),ys.name="DFG_LUT",ys.minFilter=bn,ys.magFilter=bn,ys.wrapS=cs,ys.wrapT=cs,ys.generateMipmaps=!1,ys.needsUpdate=!0),ys}var Lh=class{constructor(t={}){let{canvas:e=kp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=bi}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let _=p,m=new Set([Zc,$c,Yc]),g=new Set([bi,Ji,Lo,Ir,Wc,Xc]),y=new Uint32Array(4),T=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,w=null,x=[],M=[],$=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,R=!1,z=null,O=null,B=null,A=null;this._outputColorSpace=pe;let P=0,L=0,D=null,E=-1,k=null,Y=new en,S=new en,C=null,N=new ae(0),H=0,F=e.width,W=e.height,j=1,ut=null,pt=null,mt=new en(0,0,F,W),Mt=new en(0,0,F,W),ft=!1,Q=new Zs,Z=new mc,U=!1,G=!1,it=new Be,q=new at,et=new en,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function xt(){return D===null?j:1}let tt=n;function kt(J,St){return e.getContext(J,St)}let Pt,It,Ft,$t,Yt,Qt,rt,V,ot,X,K,dt,ht,ct,vt,bt,Lt,st,yt,Dt,Gt,Tt,Zt;try{let J={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Et,!1),tt===null){let St="webgl2";if(tt=kt(St,J),tt===null)throw kt(St)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(J){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Re("WebGLRenderer: "+J.message),J}function Kt(){Pt=new pv(tt),Pt.init(),Gt=new j2(tt,Pt),It=new iv(tt,Pt,t,Gt),Ft=new $2(tt,Pt),It.reversedDepthBuffer&&f&&Ft.buffers.depth.setReversed(!0),O=tt.createFramebuffer(),B=tt.createFramebuffer(),A=tt.createFramebuffer(),$t=new xv(tt),Yt=new N2,Qt=new Z2(tt,Pt,Ft,Yt,It,Gt,$t),rt=new dv(b),V=new gx(tt),Tt=new ev(tt,V),ot=new mv(tt,V,$t,Tt),X=new _v(tt,ot,V,Tt,$t),st=new yv(tt,It,Qt),vt=new sv(Yt),K=new D2(b,rt,Pt,It,Tt,vt),dt=new tb(b,Yt),ht=new O2,ct=new G2(Pt),Lt=new tv(b,rt,Ft,X,d,a),bt=new Y2(b,X,It),Zt=new eb(tt,$t,It,Ft),yt=new nv(tt,Pt,$t),Dt=new gv(tt,Pt,$t),$t.programs=K.programs,b.capabilities=It,b.extensions=Pt,b.properties=Yt,b.renderLists=ht,b.shadowMap=bt,b.state=Ft,b.info=$t}_!==bi&&($=new bv(_,e.width,e.height,l,s,r));let Bt=new Vf(b,tt);this.xr=Bt,this.getContext=function(){return tt},this.getContextAttributes=function(){return tt.getContextAttributes()},this.forceContextLoss=function(){let J=Pt.get("WEBGL_lose_context");J&&J.loseContext()},this.forceContextRestore=function(){let J=Pt.get("WEBGL_lose_context");J&&J.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(J){J===void 0||J===j||(j=J,this.setSize(F,W,!1))},this.getSize=function(J){return J.set(F,W)},this.setSize=function(J,St,Wt=!0){if(Bt.isPresenting){Ae("WebGLRenderer: Can't change size while VR device is presenting.");return}F=J,W=St,e.width=Math.floor(J*j),e.height=Math.floor(St*j),Wt===!0&&(e.style.width=J+"px",e.style.height=St+"px"),$!==null&&$.setSize(e.width,e.height),this.setViewport(0,0,J,St)},this.getDrawingBufferSize=function(J){return J.set(F*j,W*j).floor()},this.setDrawingBufferSize=function(J,St,Wt){F=J,W=St,j=Wt,e.width=Math.floor(J*Wt),e.height=Math.floor(St*Wt),$!==null&&$.setSize(e.width,e.height),this.setViewport(0,0,J,St)},this.setEffects=function(J){if(_===bi){Re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(J){for(let St=0;St<J.length;St++)if(J[St].isOutputPass===!0){Ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}$.setEffects(J||[])},this.getCurrentViewport=function(J){return J.copy(Y)},this.getViewport=function(J){return J.copy(mt)},this.setViewport=function(J,St,Wt,Ot){J.isVector4?mt.set(J.x,J.y,J.z,J.w):mt.set(J,St,Wt,Ot),Ft.viewport(Y.copy(mt).multiplyScalar(xt()).round())},this.getScissor=function(J){return J.copy(Mt)},this.setScissor=function(J,St,Wt,Ot){J.isVector4?Mt.set(J.x,J.y,J.z,J.w):Mt.set(J,St,Wt,Ot),Ft.scissor(S.copy(Mt).multiplyScalar(xt()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(J){Ft.setScissorTest(ft=J)},this.setOpaqueSort=function(J){ut=J},this.setTransparentSort=function(J){pt=J},this.getClearColor=function(J){return J.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(J=!0,St=!0,Wt=!0){let Ot=0;if(J){let zt=!1;if(D!==null){let re=D.texture.format;zt=m.has(re)}if(zt){let re=D.texture.type,xe=g.has(re),te=Lt.getClearColor(),ue=Lt.getClearAlpha(),we=te.r,Pe=te.g,We=te.b;xe?(y[0]=we,y[1]=Pe,y[2]=We,y[3]=ue,tt.clearBufferuiv(tt.COLOR,0,y)):(T[0]=we,T[1]=Pe,T[2]=We,T[3]=ue,tt.clearBufferiv(tt.COLOR,0,T))}else Ot|=tt.COLOR_BUFFER_BIT}St&&(Ot|=tt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Wt&&(Ot|=tt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Ot!==0&&tt.clear(Ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(J){J.setRenderer(this),z=J},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),$!==null&&$.dispose(),Lt.dispose(),ht.dispose(),ct.dispose(),Qt.dispose(),Yt.dispose(),rt.dispose(),X.dispose(),ot.dispose(),Tt.dispose(),Zt.dispose(),K.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",Dn),Bt.removeEventListener("sessionend",Ri),Nn.stop()};function ee(J){J.preventDefault(),pa("WebGLRenderer: Context Lost."),R=!0}function ie(){pa("WebGLRenderer: Context Restored."),R=!1;let J=$t.autoReset,St=bt.enabled,Wt=bt.autoUpdate,Ot=bt.needsUpdate,zt=bt.type;Kt(),$t.autoReset=J,bt.enabled=St,bt.autoUpdate=Wt,bt.needsUpdate=Ot,bt.type=zt}function Et(J){Re("WebGLRenderer: A WebGL context could not be created. Reason: ",J.statusMessage)}function Xt(J){let St=J.target;St.removeEventListener("dispose",Xt),ce(St)}function ce(J){ne(J),Yt.remove(J)}function ne(J){let St=Yt.get(J).programs;St!==void 0&&(St.forEach(function(Wt){K.releaseProgram(Wt)}),(J.isShaderMaterial||J.isNodeMaterial)&&K.releaseShaderCache(J))}this.renderBufferDirect=function(J,St,Wt,Ot,zt,re){St===null&&(St=lt);let xe=zt.isMesh&&zt.matrixWorld.determinantAffine()<0,te=cu(J,St,Wt,Ot,zt);Ft.setMaterial(Ot,xe);let ue=Wt.index,we=1;if(Ot.wireframe===!0){if(ue=ot.getWireframeAttribute(Wt),ue===void 0)return;we=2}let Pe=Wt.drawRange,We=Wt.attributes.position,ge=Pe.start*we,Ve=(Pe.start+Pe.count)*we;re!==null&&(ge=Math.max(ge,re.start*we),Ve=Math.min(Ve,(re.start+re.count)*we)),ue!==null?(ge=Math.max(ge,0),Ve=Math.min(Ve,ue.count)):We!=null&&(ge=Math.max(ge,0),Ve=Math.min(Ve,We.count));let cn=Ve-ge;if(cn<0||cn===1/0)return;Tt.setup(zt,Ot,te,Wt,ue);let Ze,sn=yt;if(ue!==null&&(Ze=V.get(ue),sn=Dt,sn.setIndex(Ze)),zt.isMesh)Ot.wireframe===!0?(Ft.setLineWidth(Ot.wireframeLinewidth*xt()),sn.setMode(tt.LINES)):sn.setMode(tt.TRIANGLES);else if(zt.isLine){let zn=Ot.linewidth;zn===void 0&&(zn=1),Ft.setLineWidth(zn*xt()),zt.isLineSegments?sn.setMode(tt.LINES):zt.isLineLoop?sn.setMode(tt.LINE_LOOP):sn.setMode(tt.LINE_STRIP)}else zt.isPoints?sn.setMode(tt.POINTS):zt.isSprite&&sn.setMode(tt.TRIANGLES);if(zt.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))sn.renderMultiDraw(zt._multiDrawStarts,zt._multiDrawCounts,zt._multiDrawCount);else{let zn=zt._multiDrawStarts,me=zt._multiDrawCounts,Un=zt._multiDrawCount,je=ue?V.get(ue).bytesPerElement:1,Xi=Yt.get(Ot).currentProgram.getUniforms();for(let Hn=0;Hn<Un;Hn++)Xi.setValue(tt,"_gl_DrawID",Hn),sn.render(zn[Hn]/je,me[Hn])}else if(zt.isInstancedMesh)sn.renderInstances(ge,cn,zt.count);else if(Wt.isInstancedBufferGeometry){let zn=Wt._maxInstanceCount!==void 0?Wt._maxInstanceCount:1/0,me=Math.min(Wt.instanceCount,zn);sn.renderInstances(ge,cn,me)}else sn.render(ge,cn)};function De(J,St,Wt,Ot){z!==null&&J.isNodeMaterial&&z.setObject(Ot,J),U===!0&&vt.setState(J,Wt,!1),J.transparent===!0&&J.side===Ee&&J.forceSinglePass===!1?(J.side=Qn,J.needsUpdate=!0,xr(J,St,Ot),J.side=ir,J.needsUpdate=!0,xr(J,St,Ot),J.side=Ee):xr(J,St,Ot)}this.compile=function(J,St,Wt=null){Wt===null&&(Wt=J),z!==null&&z.renderStart(J,St,Wt),w=ct.get(Wt),w.init(St),M.push(w),Wt.traverseVisible(function(zt){zt.isLight&&zt.layers.test(St.layers)&&(w.pushLight(zt),zt.castShadow&&w.pushShadow(zt))}),J!==Wt&&J.traverseVisible(function(zt){zt.isLight&&zt.layers.test(St.layers)&&(w.pushLight(zt),zt.castShadow&&w.pushShadow(zt))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),G=this.localClippingEnabled,U=vt.init(this.clippingPlanes,G),U===!0&&vt.setGlobalState(this.clippingPlanes,St),z!==null&&bt.render(w.state.shadowsArray,Wt,St);let Ot=new Set;return J.traverse(function(zt){if(!(zt.isMesh||zt.isPoints||zt.isLine||zt.isSprite))return;let re=zt.material;if(re)if(Array.isArray(re))for(let xe=0;xe<re.length;xe++){let te=re[xe];De(te,Wt,St,zt),Ot.add(te)}else De(re,Wt,St,zt),Ot.add(re)}),w=M.pop(),z!==null&&z.renderEnd(),Ot},this.compileAsync=function(J,St,Wt=null){let Ot=this.compile(J,St,Wt);return new Promise(zt=>{function re(){if(Ot.forEach(function(xe){let ue=Yt.get(xe).currentProgram;(ue===void 0||ue.isReady())&&Ot.delete(xe)}),Ot.size===0){zt(J);return}setTimeout(re,10)}Pt.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Jt=null;function Mn(J){Jt&&Jt(J)}function Dn(){Nn.stop()}function Ri(){Nn.start()}let Nn=new _0;Nn.setAnimationLoop(Mn),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(J){Jt=J,Bt.setAnimationLoop(J),J===null?Nn.stop():Nn.start()},Bt.addEventListener("sessionstart",Dn),Bt.addEventListener("sessionend",Ri),this.render=function(J,St){if(St!==void 0&&St.isCamera!==!0){Re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;z!==null&&z.renderStart(J,St);let Wt=Bt.enabled===!0&&Bt.isPresenting===!0,Ot=$!==null&&(D===null||Wt)&&$.begin(b,D);if(J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),St.parent===null&&St.matrixWorldAutoUpdate===!0&&St.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&($===null||$.isCompositing()===!1)&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(St),St=Bt.getCamera()),J.isScene===!0&&J.onBeforeRender(b,J,St,D),w=ct.get(J,M.length),w.init(St),w.state.textureUnits=Qt.getTextureUnits(),M.push(w),it.multiplyMatrices(St.projectionMatrix,St.matrixWorldInverse),St.isArrayCamera?Z.setFromArrayCamera(St):Q.setFromProjectionMatrix(it,Bi,St.reversedDepth),G=this.localClippingEnabled,U=vt.init(this.clippingPlanes,G),I=ht.get(J,x.length),I.init(),x.push(I),this.info.render.frame++,Bt.enabled===!0&&Bt.isPresenting===!0){let xe=b.xr.getDepthSensingMesh();xe!==null&&Br(xe,St,-1/0,b.sortObjects)}Br(J,St,0,b.sortObjects),I.finish(),z!==null&&z.updateLights(w.state.lightsArray),b.sortObjects===!0&&I.sort(ut,pt),gt=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,gt&&Lt.addToRenderList(I,J),this.info.autoReset===!0&&this.info.reset(),U===!0&&vt.beginShadows();let zt=w.state.shadowsArray;if(bt.render(zt,J,St),U===!0&&vt.endShadows(),(Ot&&$.hasRenderPass())===!1){let xe=I.opaque,te=I.transmissive;if(w.setupLights(),St.isArrayCamera){let ue=St.cameras;if(te.length>0)for(let we=0,Pe=ue.length;we<Pe;we++){let We=ue[we];Vo(xe,te,J,We)}gt&&Lt.render(J);for(let we=0,Pe=ue.length;we<Pe;we++){let We=ue[we];Go(I,J,We,We.viewport)}}else te.length>0&&Vo(xe,te,J,St),gt&&Lt.render(J),Go(I,J,St)}D!==null&&L===0&&(Qt.updateMultisampleRenderTarget(D),Qt.updateRenderTargetMipmap(D)),Ot&&$.end(b),J.isScene===!0&&J.onAfterRender(b,J,St),Tt.resetDefaultState(),E=-1,k=null,M.pop(),M.length>0?(w=M[M.length-1],Qt.setTextureUnits(w.state.textureUnits),U===!0&&vt.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?I=x[x.length-1]:I=null,z!==null&&z.renderEnd()};function Br(J,St,Wt,Ot){if(J.visible===!1)return;if(J.layers.test(St.layers)){if(J.isGroup)Wt=J.renderOrder;else if(J.isLOD)J.autoUpdate===!0&&J.update(St);else if(J.isLight)w.pushLight(J),J.castShadow&&w.pushShadow(J);else if(J.isSprite){let xe=St.isArrayCamera?Z:Q;if(!J.frustumCulled||J.intersectsFrustum(xe)){Ot&&et.setFromMatrixPosition(J.matrixWorld).applyMatrix4(it);let te=X.update(J),ue=J.material;ue.visible&&I.push(J,te,ue,Wt,et.z,null,St)}}else if(J.isMesh||J.isLine||J.isPoints){let xe=St.isArrayCamera?Z:Q;if(!J.frustumCulled||J.intersectsFrustum(xe)){let te=X.update(J),ue=J.material;if(Ot&&(J.boundingSphere!==void 0?(J.boundingSphere===null&&J.computeBoundingSphere(),et.copy(J.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),et.copy(te.boundingSphere.center)),et.applyMatrix4(J.matrixWorld).applyMatrix4(it)),Array.isArray(ue)){let we=te.groups;for(let Pe=0,We=we.length;Pe<We;Pe++){let ge=we[Pe],Ve=ue[ge.materialIndex];Ve&&Ve.visible&&I.push(J,te,Ve,Wt,et.z,ge,St)}}else ue.visible&&I.push(J,te,ue,Wt,et.z,null,St)}}}let re=J.children;for(let xe=0,te=re.length;xe<te;xe++)Br(re[xe],St,Wt,Ot)}function Go(J,St,Wt,Ot){let{opaque:zt,transmissive:re,transparent:xe}=J;w.setupLightsView(Wt),U===!0&&vt.setGlobalState(b.clippingPlanes,Wt),Ot&&Ft.viewport(Y.copy(Ot)),zt.length>0&&Ms(zt,St,Wt),re.length>0&&Ms(re,St,Wt),xe.length>0&&Ms(xe,St,Wt),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function Vo(J,St,Wt,Ot){if((Wt.isScene===!0?Wt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Ot.id]===void 0){let ge=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Ot.id]=new ai(1,1,{generateMipmaps:!0,type:ge?Qi:bi,minFilter:gs,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let re=w.state.transmissionRenderTarget[Ot.id],xe=Ot.viewport||Y;re.setSize(xe.z*b.transmissionResolutionScale,xe.w*b.transmissionResolutionScale);let te=b.getRenderTarget(),ue=b.getActiveCubeFace(),we=b.getActiveMipmapLevel();b.setRenderTarget(re),b.getClearColor(N),H=b.getClearAlpha(),H<1&&b.setClearColor(16777215,.5),b.clear(),gt&&Lt.render(Wt);let Pe=b.toneMapping;b.toneMapping=ms;let We=Ot.viewport;if(Ot.viewport!==void 0&&(Ot.viewport=void 0),w.setupLightsView(Ot),U===!0&&vt.setGlobalState(b.clippingPlanes,Ot),Ms(J,Wt,Ot),Qt.updateMultisampleRenderTarget(re),Qt.updateRenderTargetMipmap(re),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let Ve=0,cn=St.length;Ve<cn;Ve++){let Ze=St[Ve],{object:sn,geometry:zn,material:me,group:Un}=Ze;if(me.side===Ee&&sn.layers.test(Ot.layers)){let je=me.side;me.side=Qn,me.needsUpdate=!0,gr(sn,Wt,Ot,zn,me,Un),me.side=je,me.needsUpdate=!0,ge=!0}}ge===!0&&(Qt.updateMultisampleRenderTarget(re),Qt.updateRenderTargetMipmap(re))}b.setRenderTarget(te,ue,we),b.setClearColor(N,H),We!==void 0&&(Ot.viewport=We),b.toneMapping=Pe}function Ms(J,St,Wt){let Ot=St.isScene===!0?St.overrideMaterial:null;for(let zt=0,re=J.length;zt<re;zt++){let xe=J[zt],{object:te,geometry:ue,group:we}=xe,Pe=xe.material;Pe.allowOverride===!0&&Ot!==null&&(Pe=Ot),te.layers.test(Wt.layers)&&gr(te,St,Wt,ue,Pe,we)}}function gr(J,St,Wt,Ot,zt,re){z!==null&&zt.isNodeMaterial&&z.setObject(J,zt),J.onBeforeRender(b,St,Wt,Ot,zt,re),J.modelViewMatrix.multiplyMatrices(Wt.matrixWorldInverse,J.matrixWorld),J.normalMatrix.getNormalMatrix(J.modelViewMatrix),zt.onBeforeRender(b,St,Wt,Ot,J,re),zt.transparent===!0&&zt.side===Ee&&zt.forceSinglePass===!1?(zt.side=Qn,zt.needsUpdate=!0,b.renderBufferDirect(Wt,St,Ot,zt,J,re),zt.side=ir,zt.needsUpdate=!0,b.renderBufferDirect(Wt,St,Ot,zt,J,re),zt.side=Ee):b.renderBufferDirect(Wt,St,Ot,zt,J,re),J.onAfterRender(b,St,Wt,Ot,zt,re)}function kr(J){let St=0;for(let Wt of J)Wt.texture!==null&&St++;return St}function xr(J,St,Wt){St.isScene!==!0&&(St=lt);let Ot=Yt.get(J),zt=w.state.lights,re=w.state.shadowsArray,xe=zt.state.version,te=K.getParameters(J,zt.state,re,St,Wt,w.state.lightProbeGridArray),ue=K.getProgramCacheKey(te),we=Ot.programs;Ot.environment=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?St.environment:null,Ot.fog=St.fog;let Pe=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap;Ot.envMap=rt.get(J.envMap||Ot.environment,Pe),Ot.envMapRotation=Ot.environment!==null&&J.envMap===null?St.environmentRotation:J.envMapRotation,we===void 0&&(J.addEventListener("dispose",Xt),we=new Map,Ot.programs=we,Ot.programVariants=new Map);let We=we.get(ue);if(We!==void 0){if(Ot.currentProgram===We&&Ot.lightsStateVersion===xe)return Xo(J,te),We}else te.uniforms=K.getUniforms(J),z!==null&&J.isNodeMaterial&&z.build(J,Wt,te),J.onBeforeCompile(te,b),We=K.acquireProgram(te,ue),we.set(ue,We),Ot.uniforms=te.uniforms;let ge=Ot.uniforms;return(!J.isShaderMaterial&&!J.isRawShaderMaterial||J.clipping===!0)&&(ge.clippingPlanes=vt.uniform),Xo(J,te),Ot.needsLights=hu(J),Ot.lightsStateVersion=xe,Ot.needsLights&&(ge.ambientLightColor.value=zt.state.ambient,ge.sunLights.value=zt.state.sun,ge.sunLightShadows.value=zt.state.sunShadow,ge.directionalLights.value=zt.state.directional,ge.directionalLightShadows.value=zt.state.directionalShadow,ge.spotLights.value=zt.state.spot,ge.spotLightShadows.value=zt.state.spotShadow,ge.rectAreaLights.value=zt.state.rectArea,ge.ltc_1.value=zt.state.rectAreaLTC1,ge.ltc_2.value=zt.state.rectAreaLTC2,ge.pointLights.value=zt.state.point,ge.pointLightShadows.value=zt.state.pointShadow,ge.hemisphereLights.value=zt.state.hemi,ge.sunShadowMatrix.value=zt.state.sunShadowMatrix,ge.sunShadowCascade.value=zt.state.sunShadowCascade,ge.directionalShadowMatrix.value=zt.state.directionalShadowMatrix,ge.spotLightMatrix.value=zt.state.spotLightMatrix,ge.spotLightMap.value=zt.state.spotLightMap,ge.pointShadowMatrix.value=zt.state.pointShadowMatrix),Ot.numLightProbeGrids=kr(w.state.lightProbeGridArray),Ot.currentProgram=We,Ot.uniformsList=null,We}function dl(J,St,Wt,Ot,zt){let re=Yt.get(J),xe=re.currentProgram.id+","+Ot+","+zt,te=re.programVariants.get(xe);return te===void 0?(te=xr(J,St,Wt),re.programVariants.set(xe,te)):(re.currentProgram=te,re.uniformsList=null,re.outputColorSpace=Ot,re.toneMapping=zt),te}function Wo(J){if(J.uniformsList===null){let St=J.currentProgram.getUniforms();J.uniformsList=Do.seqWithValue(St.seq,J.uniforms)}return J.uniformsList}function Xo(J,St){let Wt=Yt.get(J);Wt.outputColorSpace=St.outputColorSpace,Wt.batching=St.batching,Wt.batchingColor=St.batchingColor,Wt.instancing=St.instancing,Wt.instancingColor=St.instancingColor,Wt.instancingMorph=St.instancingMorph,Wt.skinning=St.skinning,Wt.morphTargets=St.morphTargets,Wt.morphNormals=St.morphNormals,Wt.morphColors=St.morphColors,Wt.morphTargetsCount=St.morphTargetsCount,Wt.numClippingPlanes=St.numClippingPlanes,Wt.numIntersection=St.numClipIntersection,Wt.vertexAlphas=St.vertexAlphas,Wt.vertexTangents=St.vertexTangents,Wt.toneMapping=St.toneMapping}function cu(J,St,Wt,Ot,zt){St.isScene!==!0&&(St=lt),Qt.resetTextureUnits();let re=St.fog,xe=Ot.isMeshStandardMaterial||Ot.isMeshLambertMaterial||Ot.isMeshPhongMaterial?St.environment:null,te=D===null?b.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:$e.workingColorSpace,ue=Ot.isMeshStandardMaterial||Ot.isMeshLambertMaterial&&!Ot.envMap||Ot.isMeshPhongMaterial&&!Ot.envMap,we=rt.get(Ot.envMap||xe,ue),Pe=Ot.vertexColors===!0&&!!Wt.attributes.color&&Wt.attributes.color.itemSize===4,We=!!Wt.attributes.tangent&&(!!Ot.normalMap||Ot.anisotropy>0),ge=!!Wt.morphAttributes.position,Ve=!!Wt.morphAttributes.normal,cn=!!Wt.morphAttributes.color,Ze=ms;Ot.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ze=b.toneMapping);let sn=Wt.morphAttributes.position||Wt.morphAttributes.normal||Wt.morphAttributes.color,zn=sn!==void 0?sn.length:0,me=Yt.get(Ot),Un=w.state.lights;if(U===!0&&(G===!0||J!==k)){let rn=J===k&&Ot.id===E;vt.setState(Ot,J,rn)}let je=!1,Xi=!1;Ot.version===me.__version?me.needsLights&&me.lightsStateVersion!==Un.state.version||zt.isBatchedMesh&&me.batching===!1||!zt.isBatchedMesh&&me.batching===!0||zt.isBatchedMesh&&me.batchingColor===!0&&zt._colorsTexture===null||zt.isBatchedMesh&&me.batchingColor===!1&&zt._colorsTexture!==null||zt.isInstancedMesh&&me.instancing===!1||!zt.isInstancedMesh&&me.instancing===!0||zt.isSkinnedMesh&&me.skinning===!1||!zt.isSkinnedMesh&&me.skinning===!0||zt.isInstancedMesh&&me.instancingColor===!0&&zt.instanceColor===null||zt.isInstancedMesh&&me.instancingColor===!1&&zt.instanceColor!==null||zt.isInstancedMesh&&me.instancingMorph===!0&&zt.morphTexture===null||zt.isInstancedMesh&&me.instancingMorph===!1&&zt.morphTexture!==null||me.envMap!==we||Ot.fog===!0&&me.fog!==re||me.numClippingPlanes!==void 0&&(me.numClippingPlanes!==vt.numPlanes||me.numIntersection!==vt.numIntersection)||me.vertexAlphas!==Pe||me.vertexTangents!==We||me.morphTargets!==ge||me.morphNormals!==Ve||me.morphColors!==cn||me.morphTargetsCount!==zn||me.numLightProbeGrids!==kr(w.state.lightProbeGridArray)?je=!0:(me.outputColorSpace!==te||me.toneMapping!==Ze)&&(Xi=!0):(je=!0,me.__version=Ot.version);let Hn=me.currentProgram;(je===!0||Xi===!0)&&(Hn=Xi===!0?dl(Ot,St,zt,te,Ze):xr(Ot,St,zt),z&&Ot.isNodeMaterial&&z.onUpdateProgram(Ot,Hn,me));let zr=!1,os=!1,ws=!1,Ke=Hn.getUniforms(),An=me.uniforms;if(Ft.useProgram(Hn.program)&&(zr=!0,os=!0,ws=!0),Ot.id!==E&&(E=Ot.id,os=!0),zr||k!==J){Ft.buffers.depth.getReversed()&&J.reversedDepth!==!0&&(J._reversedDepth=!0,J.updateProjectionMatrix()),Ke.setValue(tt,"projectionMatrix",J.projectionMatrix),Ke.setValue(tt,"viewMatrix",J.matrixWorldInverse);let Cn=Ke.map.cameraPosition;Cn!==void 0&&Cn.setValue(tt,q.setFromMatrixPosition(J.matrixWorld)),It.logarithmicDepthBuffer&&Ke.setValue(tt,"logDepthBufFC",2/(Math.log(J.far+1)/Math.LN2)),(Ot.isMeshPhongMaterial||Ot.isMeshToonMaterial||Ot.isMeshLambertMaterial||Ot.isMeshBasicMaterial||Ot.isMeshStandardMaterial||Ot.isShaderMaterial)&&Ke.setValue(tt,"isOrthographic",J.isOrthographicCamera===!0),k!==J&&(k=J,os=!0,ws=!0)}if(me.needsLights&&(Un.state.sunShadowMap.length>0&&Ke.setValue(tt,"sunShadowMap",Un.state.sunShadowMap,Qt),Un.state.directionalShadowMap.length>0&&Ke.setValue(tt,"directionalShadowMap",Un.state.directionalShadowMap,Qt),Un.state.spotShadowMap.length>0&&Ke.setValue(tt,"spotShadowMap",Un.state.spotShadowMap,Qt),Un.state.pointShadowMap.length>0&&Ke.setValue(tt,"pointShadowMap",Un.state.pointShadowMap,Qt)),zt.isSkinnedMesh){Ke.setOptional(tt,zt,"bindMatrix"),Ke.setOptional(tt,zt,"bindMatrixInverse");let rn=zt.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Ke.setValue(tt,"boneTexture",rn.boneTexture,Qt))}zt.isBatchedMesh&&(Ke.setOptional(tt,zt,"batchingTexture"),Ke.setValue(tt,"batchingTexture",zt._matricesTexture,Qt),Ke.setOptional(tt,zt,"batchingIdTexture"),Ke.setValue(tt,"batchingIdTexture",zt._indirectTexture,Qt),Ke.setOptional(tt,zt,"batchingColorTexture"),zt._colorsTexture!==null&&Ke.setValue(tt,"batchingColorTexture",zt._colorsTexture,Qt));let Ai=Wt.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&st.update(zt,Wt,Hn),(os||me.receiveShadow!==zt.receiveShadow)&&(me.receiveShadow=zt.receiveShadow,Ke.setValue(tt,"receiveShadow",zt.receiveShadow)),(Ot.isMeshStandardMaterial||Ot.isMeshLambertMaterial||Ot.isMeshPhongMaterial)&&Ot.envMap===null&&St.environment!==null&&(An.envMapIntensity.value=St.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=ib()),os){if(Ke.setValue(tt,"toneMappingExposure",b.toneMappingExposure),me.needsLights&&qo(An,ws),re&&Ot.fog===!0&&dt.refreshFogUniforms(An,re),dt.refreshMaterialUniforms(An,Ot,j,W,w.state.transmissionRenderTarget[J.id]),me.needsLights&&me.numLightProbeGrids>0){let rn=v,Cn=0;for(let Ci of w.state.lightProbeGridArray)Ci.texture!==null&&(rn.textures[Cn]=Ci.texture,rn.min[Cn]=Ci.boundingBox.min,rn.max[Cn]=Ci.boundingBox.max,rn.resolution[Cn]=Ci.resolution,rn.intensity[Cn]=Ci.intensity,Cn++);for(let Ci in rn)rn[Ci].length=Cn;An.probesSH.value=rn.textures,An.probesMin.value=rn.min,An.probesMax.value=rn.max,An.probesResolution.value=rn.resolution,An.probesIntensity.value=rn.intensity}Do.upload(tt,Wo(me),An,Qt)}if(Ot.isShaderMaterial&&Ot.uniformsNeedUpdate===!0&&(Do.upload(tt,Wo(me),An,Qt),Ot.uniformsNeedUpdate=!1),Ot.isSpriteMaterial&&Ke.setValue(tt,"center",zt.center),Ke.setValue(tt,"modelViewMatrix",zt.modelViewMatrix),Ke.setValue(tt,"normalMatrix",zt.normalMatrix),Ke.setValue(tt,"modelMatrix",zt.matrixWorld),Ot.uniformsGroups!==void 0){let rn=Ot.uniformsGroups;for(let Cn=0,Ci=rn.length;Cn<Ci;Cn++){let yr=rn[Cn];Zt.update(yr,Hn),Zt.bind(yr,Hn)}}return Hn}function qo(J,St){J.ambientLightColor.needsUpdate=St,J.sunLights.needsUpdate=St,J.sunLightShadows.needsUpdate=St,J.directionalLights.needsUpdate=St,J.directionalLightShadows.needsUpdate=St,J.pointLights.needsUpdate=St,J.pointLightShadows.needsUpdate=St,J.spotLights.needsUpdate=St,J.spotLightShadows.needsUpdate=St,J.rectAreaLights.needsUpdate=St,J.hemisphereLights.needsUpdate=St}function hu(J){return J.isMeshLambertMaterial||J.isMeshToonMaterial||J.isMeshPhongMaterial||J.isMeshStandardMaterial||J.isShadowMaterial||J.isShaderMaterial&&J.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(J,St,Wt){let Ot=Yt.get(J);Ot.__autoAllocateDepthBuffer=J.resolveDepthBuffer===!1,Ot.__autoAllocateDepthBuffer===!1&&(Ot.__useRenderToTexture=!1),Yt.get(J.texture).__webglTexture=St,Yt.get(J.depthTexture).__webglTexture=Ot.__autoAllocateDepthBuffer?void 0:Wt,Ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(J,St){let Wt=Yt.get(J);Wt.__webglFramebuffer=St,Wt.__useDefaultFramebuffer=St===void 0},this.setRenderTarget=function(J,St=0,Wt=0){D=J,P=St,L=Wt;let Ot=null,zt=!1,re=!1;if(J){let te=Yt.get(J);if(te.__useDefaultFramebuffer!==void 0){Ft.bindFramebuffer(tt.FRAMEBUFFER,te.__webglFramebuffer),Y.copy(J.viewport),S.copy(J.scissor),C=J.scissorTest,Ft.viewport(Y),Ft.scissor(S),Ft.setScissorTest(C),E=-1;return}else if(te.__webglFramebuffer===void 0)Qt.setupRenderTarget(J);else if(te.__hasExternalTextures)Qt.rebindTextures(J,Yt.get(J.texture).__webglTexture,Yt.get(J.depthTexture).__webglTexture);else if(J.depthBuffer){let Pe=J.depthTexture;if(te.__boundDepthTexture!==Pe){if(Pe!==null&&Yt.has(Pe)&&(J.width!==Pe.image.width||J.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(J)}}let ue=J.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(re=!0);let we=Yt.get(J).__webglFramebuffer;J.isWebGLCubeRenderTarget?(Array.isArray(we[St])?Ot=we[St][Wt]:Ot=we[St],zt=!0):J.samples>0&&Qt.useMultisampledRTT(J)===!1?Ot=Yt.get(J).__webglMultisampledFramebuffer:Array.isArray(we)?Ot=we[Wt]:Ot=we,Y.copy(J.viewport),S.copy(J.scissor),C=J.scissorTest}else Y.copy(mt).multiplyScalar(j).round(),S.copy(Mt).multiplyScalar(j).round(),C=ft;if(Wt!==0&&(Ot=O),Ft.bindFramebuffer(tt.FRAMEBUFFER,Ot)&&Ft.drawBuffers(J,Ot),Ft.viewport(Y),Ft.scissor(S),Ft.setScissorTest(C),zt){let te=Yt.get(J.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_CUBE_MAP_POSITIVE_X+St,te.__webglTexture,Wt)}else if(re){let te=St;for(let ue=0;ue<J.textures.length;ue++){let we=Yt.get(J.textures[ue]);tt.framebufferTextureLayer(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0+ue,we.__webglTexture,Wt,te)}}else if(J!==null&&Wt!==0){let te=Yt.get(J.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,te.__webglTexture,Wt)}E=-1};function Yo(J){let St=Yt.get(J);return(St.__readFormat!==J.format||St.__readType!==J.type)&&(St.__readFormat=J.format,St.__readType=J.type,St.__formatReadable=It.textureFormatReadable(J.format),St.__typeReadable=It.textureTypeReadable(J.type)),St}this.readRenderTargetPixels=function(J,St,Wt,Ot,zt,re,xe,te=0){if(!(J&&J.isWebGLRenderTarget)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=Yt.get(J).__webglFramebuffer;if(J.isWebGLCubeRenderTarget&&xe!==void 0&&(ue=ue[xe]),Array.isArray(ue)&&(ue=ue[0]),ue){let we=Ft.getBoundFramebuffer(tt.READ_FRAMEBUFFER);Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,ue);try{let Pe=J.textures[te],We=Pe.format,ge=Pe.type;J.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+te);let Ve=Yo(Pe);if(Ve.__formatReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}St>=0&&St<=J.width-Ot&&Wt>=0&&Wt<=J.height-zt&&tt.readPixels(St,Wt,Ot,zt,Gt.convert(We),Gt.convert(ge),re)}finally{Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(J,St,Wt,Ot,zt,re,xe,te=0){if(!(J&&J.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=Yt.get(J).__webglFramebuffer;if(J.isWebGLCubeRenderTarget&&xe!==void 0&&(ue=ue[xe]),Array.isArray(ue)&&(ue=ue[0]),ue)if(St>=0&&St<=J.width-Ot&&Wt>=0&&Wt<=J.height-zt){let we=Ft.getBoundFramebuffer(tt.READ_FRAMEBUFFER);Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,ue);let Pe=J.textures[te],We=Pe.format,ge=Pe.type;J.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+te);let Ve=Yo(Pe);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cn=tt.createBuffer();tt.bindBuffer(tt.PIXEL_PACK_BUFFER,cn),tt.bufferData(tt.PIXEL_PACK_BUFFER,re.byteLength,tt.STREAM_READ),tt.readPixels(St,Wt,Ot,zt,Gt.convert(We),Gt.convert(ge),0),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,we);let Ze=tt.fenceSync(tt.SYNC_GPU_COMMANDS_COMPLETE,0);return tt.flush(),await Hp(tt,Ze,4),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,cn),tt.getBufferSubData(tt.PIXEL_PACK_BUFFER,0,re),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),tt.deleteBuffer(cn),tt.deleteSync(Ze),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(J,St=null,Wt=0){let Ot=Math.pow(2,-Wt),zt=Math.floor(J.image.width*Ot),re=Math.floor(J.image.height*Ot),xe=St!==null?St.x:0,te=St!==null?St.y:0;Qt.setTexture2D(J,0),Ft.activeTexture(tt.TEXTURE0),tt.copyTexSubImage2D(tt.TEXTURE_2D,Wt,0,0,xe,te,zt,re),Ft.unbindTexture()},this.copyTextureToTexture=function(J,St,Wt=null,Ot=null,zt=0,re=0){let xe,te,ue,we,Pe,We,ge,Ve,cn,Ze=J.isCompressedTexture?J.mipmaps[re]:J.image;if(Wt!==null)xe=Wt.max.x-Wt.min.x,te=Wt.max.y-Wt.min.y,ue=Wt.isBox3?Wt.max.z-Wt.min.z:1,we=Wt.min.x,Pe=Wt.min.y,We=Wt.isBox3?Wt.min.z:0;else{let Ke=Math.pow(2,-zt);xe=Math.floor(J.width*Ke),te=Math.floor(J.height*Ke),J.isDataArrayTexture?ue=Ze.depth:J.isData3DTexture?ue=Math.floor(Ze.depth*Ke):ue=1,we=0,Pe=0,We=0}Ot!==null?(ge=Ot.x,Ve=Ot.y,cn=Ot.z):(ge=0,Ve=0,cn=0);let sn=Gt.convert(St.format),zn=Gt.convert(St.type),me;St.isData3DTexture?(Qt.setTexture3D(St,0),me=tt.TEXTURE_3D):St.isDataArrayTexture||St.isCompressedArrayTexture?(Qt.setTexture2DArray(St,0),me=tt.TEXTURE_2D_ARRAY):(Qt.setTexture2D(St,0),me=tt.TEXTURE_2D),Ft.activeTexture(tt.TEXTURE0),Ft.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,St.flipY),Ft.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,St.premultiplyAlpha),Ft.pixelStorei(tt.UNPACK_ALIGNMENT,St.unpackAlignment);let Un=Ft.getParameter(tt.UNPACK_ROW_LENGTH),je=Ft.getParameter(tt.UNPACK_IMAGE_HEIGHT),Xi=Ft.getParameter(tt.UNPACK_SKIP_PIXELS),Hn=Ft.getParameter(tt.UNPACK_SKIP_ROWS),zr=Ft.getParameter(tt.UNPACK_SKIP_IMAGES);Ft.pixelStorei(tt.UNPACK_ROW_LENGTH,Ze.width),Ft.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,Ze.height),Ft.pixelStorei(tt.UNPACK_SKIP_PIXELS,we),Ft.pixelStorei(tt.UNPACK_SKIP_ROWS,Pe),Ft.pixelStorei(tt.UNPACK_SKIP_IMAGES,We);let os=J.isDataArrayTexture||J.isData3DTexture,ws=St.isDataArrayTexture||St.isData3DTexture;if(J.isDepthTexture){let Ke=Yt.get(J),An=Yt.get(St),Ai=Yt.get(Ke.__renderTarget),rn=Yt.get(An.__renderTarget);Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,Ai.__webglFramebuffer),Ft.bindFramebuffer(tt.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let Cn=0;Cn<ue;Cn++)os&&(tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Yt.get(J).__webglTexture,zt,We+Cn),tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Yt.get(St).__webglTexture,re,cn+Cn)),tt.blitFramebuffer(we,Pe,we+xe,Pe+te,ge,Ve,ge+xe,Ve+te,tt.DEPTH_BUFFER_BIT,tt.NEAREST);Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else if(zt!==0||J.isRenderTargetTexture||Yt.has(J)){let Ke=Yt.get(J),An=Yt.get(St);Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,B),Ft.bindFramebuffer(tt.DRAW_FRAMEBUFFER,A);for(let Ai=0;Ai<ue;Ai++)os?tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Ke.__webglTexture,zt,We+Ai):tt.framebufferTexture2D(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,Ke.__webglTexture,zt),ws?tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,An.__webglTexture,re,cn+Ai):tt.framebufferTexture2D(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,An.__webglTexture,re),zt!==0?tt.blitFramebuffer(we,Pe,we+xe,Pe+te,ge,Ve,ge+xe,Ve+te,tt.COLOR_BUFFER_BIT,tt.NEAREST):ws?tt.copyTexSubImage3D(me,re,ge,Ve,cn+Ai,we,Pe,xe,te):tt.copyTexSubImage2D(me,re,ge,Ve,we,Pe,xe,te);Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else ws?J.isDataTexture||J.isData3DTexture?tt.texSubImage3D(me,re,ge,Ve,cn,xe,te,ue,sn,zn,Ze.data):St.isCompressedArrayTexture?tt.compressedTexSubImage3D(me,re,ge,Ve,cn,Ze.width,Ze.height,ue,sn,Ze.data):tt.texSubImage3D(me,re,ge,Ve,cn,xe,te,ue,sn,zn,Ze):J.isDataTexture?tt.texSubImage2D(tt.TEXTURE_2D,re,ge,Ve,xe,te,sn,zn,Ze.data):J.isCompressedTexture?tt.compressedTexSubImage2D(tt.TEXTURE_2D,re,ge,Ve,Ze.width,Ze.height,sn,Ze.data):tt.texSubImage2D(tt.TEXTURE_2D,re,ge,Ve,xe,te,sn,zn,Ze);Ft.pixelStorei(tt.UNPACK_ROW_LENGTH,Un),Ft.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,je),Ft.pixelStorei(tt.UNPACK_SKIP_PIXELS,Xi),Ft.pixelStorei(tt.UNPACK_SKIP_ROWS,Hn),Ft.pixelStorei(tt.UNPACK_SKIP_IMAGES,zr),re===0&&St.generateMipmaps===!0&&St.mipmapsAutoUpdate===!0&&tt.generateMipmap(me),Ft.unbindTexture()},this.initRenderTarget=function(J){Yt.get(J).__webglFramebuffer===void 0&&Qt.setupRenderTarget(J)},this.initTexture=function(J){J.isCubeTexture?Qt.setTextureCube(J,0):J.isData3DTexture?Qt.setTexture3D(J,0):J.isDataArrayTexture||J.isCompressedArrayTexture?Qt.setTexture2DArray(J,0):Qt.setTexture2D(J,0),Ft.unbindTexture()},this.resetState=function(){P=0,L=0,D=null,Ft.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(t),e.unpackColorSpace=$e._getUnpackColorSpace()}};var P0={type:"change"},Xf={type:"start"},L0={type:"end"},Uh=new Is,I0=new Kn,sb=Math.cos(70*Rn.DEG2RAD),Xn=new at,Mi=2*Math.PI,nn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wf=1e-6,Oh=class extends Ga{constructor(t,e=null){super(t,e),this.state=nn.NONE,this.target=new at,this.cursor=new at,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:er.ROTATE,MIDDLE:er.DOLLY,RIGHT:er.PAN},this.touches={ONE:nr.ROTATE,TWO:nr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new at,this._lastQuaternion=new pi,this._lastTargetPosition=new at,this._quat=new pi().setFromUnitVectors(t.up,new at(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new tr,this._sphericalDelta=new tr,this._scale=1,this._panOffset=new at,this._rotateStart=new Ut,this._rotateEnd=new Ut,this._rotateDelta=new Ut,this._panStart=new Ut,this._panEnd=new Ut,this._panDelta=new Ut,this._dollyStart=new Ut,this._dollyEnd=new Ut,this._dollyDelta=new Ut,this._dollyDirection=new at,this._mouse=new Ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ob.bind(this),this._onPointerDown=rb.bind(this),this._onPointerUp=ab.bind(this),this._onContextMenu=pb.bind(this),this._onMouseWheel=hb.bind(this),this._onKeyDown=ub.bind(this),this._onTouchStart=fb.bind(this),this._onTouchMove=db.bind(this),this._onMouseDown=lb.bind(this),this._onMouseMove=cb.bind(this),this._interceptControlDown=mb.bind(this),this._interceptControlUp=gb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=nn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(P0),this.update(),this.state=nn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Xn.copy(e).sub(this.target),Xn.applyQuaternion(this._quat),this._spherical.setFromVector3(Xn),this.autoRotate&&this.state===nn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Mi:n>Math.PI&&(n-=Mi),s<-Math.PI?s+=Mi:s>Math.PI&&(s-=Mi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Xn.setFromSpherical(this._spherical),Xn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Xn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let l=Xn.length();o=this._clampDistance(l*this._scale);let a=l-o;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),r=!!a}else if(this.object.isOrthographicCamera){let l=new at(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=a!==this.object.zoom;let c=new at(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),o=Xn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Uh.origin.copy(this.object.position),Uh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Uh.direction))<sb?this.object.lookAt(this.target):(I0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Uh.intersectPlane(I0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Wf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wf||this._lastTargetPosition.distanceToSquared(this.target)>Wf?(this.dispatchEvent(P0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Mi/60*this.autoRotateSpeed*t:Mi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Xn.setFromMatrixColumn(e,0),Xn.multiplyScalar(-t),this._panOffset.add(Xn)}_panUp(t,e){this.screenSpacePanning===!0?Xn.setFromMatrixColumn(e,1):(Xn.setFromMatrixColumn(e,0),Xn.crossVectors(this.object.up,Xn)),Xn.multiplyScalar(t),this._panOffset.add(Xn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Xn.copy(s).sub(this.target);let r=Xn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,l=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Mi*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Mi*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(o,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function rb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ob(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ab(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(L0),this.state=nn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function lb(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case er.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=nn.DOLLY;break;case er.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=nn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=nn.ROTATE}break;case er.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=nn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=nn.PAN}break;default:this.state=nn.NONE}this.state!==nn.NONE&&this.dispatchEvent(Xf)}function cb(i){switch(this.state){case nn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case nn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case nn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function hb(i){this.enabled===!1||this.enableZoom===!1||this.state!==nn.NONE||(i.preventDefault(),this.dispatchEvent(Xf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(L0))}function ub(i){this.enabled!==!1&&this._handleKeyDown(i)}function fb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case nr.ROTATE:if(this.enableRotate===!1){this.state=nn.NONE;break}this._handleTouchStartRotate(i),this.state=nn.TOUCH_ROTATE;break;case nr.PAN:if(this.enablePan===!1){this.state=nn.NONE;break}this._handleTouchStartPan(i),this.state=nn.TOUCH_PAN;break;default:this.state=nn.NONE}break;case 2:switch(this.touches.TWO){case nr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=nn.TOUCH_DOLLY_PAN;break;case nr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=nn.TOUCH_DOLLY_ROTATE;break;default:this.state=nn.NONE}break;default:this.state=nn.NONE}this.state!==nn.NONE&&this.dispatchEvent(Xf)}function db(i){switch(this._trackPointer(i),this.state){case nn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case nn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case nn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case nn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=nn.NONE}}function pb(i){this.enabled!==!1&&i.preventDefault()}function mb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function gb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ie={w:1316,d:944},ar=-28,Sn=205,Bh=260,kh=[[0,0,1316,32],[0,0,32,944],[1284,0,1316,944],[0,912,383.5,944],[351,862,383.5,944],[351,862,965.5,894],[932.5,862,965.5,944],[932.5,912,1316,944],[217,32,227,402],[217,364.5,227,552],[32,211.5,217,221.5],[557,32,567,364.5],[867,32,877,364.5],[217,364.5,877,392],[32,552,965.5,579],[351,579,361.5,912],[607.5,579,617.5,862],[804,579,814,862],[814,715.5,965.5,725],[954.5,552,965.5,862]],lr=[525,579,582,609.5],Dr=[[217,37,227,117],[217,402,227,492],[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579],[698,552,798.5,579],[814,552,903.5,579],[607.5,767,617.5,857],[804,730,814,800],[698.5,862,798,894]],Nr=[{id:"wejsciowe",hinge:[792.5,867],closed:[-1,0],swing:[0,-1],w:88.5,exterior:!0},{id:"kotlownia",hinge:[617.5,852],closed:[0,-1],swing:[1,0],w:80,glass:0},{id:"wiatrolap",hinge:[704,552],closed:[1,0],swing:[0,-1],w:89,glass:0},{id:"wc",hinge:[899,552],closed:[-1,0],swing:[0,-1],w:80.5,glass:2},{id:"pokoj_pd",hinge:[345.5,579],closed:[-1,0],swing:[0,1],w:80,glass:5},{id:"sypialnia",hinge:[266,364.5],closed:[1,0],swing:[0,-1],w:80,glass:5},{id:"pokoj_pn",hinge:[783,364.5],closed:[-1,0],swing:[0,-1],w:80,glass:5},{id:"garderoba",hinge:[227,42],closed:[0,1],swing:[1,0],w:70,glass:5},{id:"lazienka",hinge:[227,406.5],closed:[0,1],swing:[1,0],w:80,glass:2}],cr={id:"spizarnia",x:800,y0:726,y1:804,travel:72,open:.25,glass:5},ei=[{id:"sypialnia",rect:[297,0,437,32],z0:0,z1:230,outer:"n",depth:19,sashes:["sypialnia_l","sypialnia_p"]},{id:"pokoj_pn",rect:[637,0,777,32],z0:90,z1:230,outer:"n",depth:19,sashes:["pokoj_pn_l","pokoj_pn_p"]},{id:"salon",rect:[946,0,1215,32],z0:0,z1:230,outer:"n",depth:16,sashes:["salon",null],psk:!0},{id:"jadalnia",rect:[1284,426.5,1316,517],z0:0,z1:230,outer:"e",depth:19,sashes:["jadalnia"]},{id:"lazienka",rect:[0,301,32,421],z0:160,z1:230,outer:"w",depth:19,sashes:["lazienka"]},{id:"pokoj_pd",rect:[121.5,912,261.5,944],z0:90,z1:230,outer:"s",depth:19,sashes:["pokoj_pd_l","pokoj_pd_p"]},{id:"kotlownia",rect:[452.5,862,542.5,894],z0:90,z1:210,outer:"s",depth:19,sashes:["kotlownia"]},{id:"kuchnia",rect:[1054,912,1194,944],z0:93,z1:230,outer:"s",depth:19,sashes:["kuchnia_l","kuchnia_p"]}],wi=[{id:"garderoba",name:"Garderoba",floor:"panel",rect:[32,32,217,211.5],view:125,progi:[[217,37,227,117]]},{id:"lazienka",name:"Łazienka",floor:"jasny",rect:[32,221.5,217,552],label:[168,520],progi:[[217,402,227,492]]},{id:"sypialnia",name:"Sypialnia",floor:"panel",rect:[227,32,557,364.5],label:[318,335]},{id:"pokoj_pn",name:"Pokój",floor:"panel",rect:[567,32,867,364.5],label:[622,341]},{id:"salon",name:"Salon",floor:"gres",rect:[877,32,1284,364.5]},{id:"jadalnia",name:"Jadalnia",floor:"gres",rect:[877,364.5,1284,579],poly:[[877,364.5],[1284,364.5],[1284,579],[965.5,579],[965.5,552],[877,552]]},{id:"kuchnia",name:"Kuchnia",floor:"gres",rect:[965.5,579,1284,912],view:180},{id:"przedpokoj",name:"Przedpokój",floor:"gres",rect:[227,392,877,552],progi:[[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579]]},{id:"pokoj_pd",name:"Pokój",floor:"panel",rect:[32,579,351,912],label:[292,700]},{id:"kotlownia",name:"Kotłownia",floor:"beton",rect:[361.5,579,607.5,862]},{id:"wiatrolap",name:"Wiatrołap",floor:"marmur",rect:[617.5,579,804,862],label:[718,752],progi:[[698,552,798.5,579],[607.5,767,617.5,857]]},{id:"wc",name:"WC",floor:"bialy",rect:[814,579,954.5,715.5],label:[848,594],progi:[[814,552,903.5,579]]},{id:"spizarnia",name:"Spiżarnia",floor:"marmur",rect:[814,725,954.5,862],view:-125,progi:[[804,730,814,800]]}],N0=[{room:"wc",n:"s",at:579,span:[814,954.5],joint:879.5,door:[814,903.5]},{room:"wc",n:"n",at:715.5,span:[814,954.5],joint:889},{room:"wc",n:"e",at:814,span:[579,715.5],joint:640.5},{room:"wc",n:"w",at:954.5,span:[579,715.5],joint:640.5}],nl={room:"wc",rect:[936.5,579.4,954.1,667],h:120},Si={room:[814,579,954.5,715.5],toilet:{wall:936.5,y:635,len:52,width:36,top:43},flush:{w:24,h:17,z:102},vanity:{rect:[825,677.5,873,715.1],bottom:30,top:86},shelf:{rect:[920,687,951,713],h:78,trays:[10,38,66]},mirror:{x:851,z:171,r:24,hook:221,wall:715.5},plafon:{x:884,y:647,r:15},wallArt:{y:637,z:172,w:26,h:28}},ui={room:[227,32,557,364.5],walls:[{n:"s",at:32,span:[227,557],color:10984902,open:[297,437,230]},{n:"n",at:364.5,span:[227,557],color:10984902,open:[261.5,351]},{n:"e",at:227,span:[32,364.5],color:10984902,open:[37,117]},{n:"w",at:557,span:[32,364.5],color:10984902}],bed:{y:212,w:180,len:200,head:6},stand:{w:45,d:38,h:42},stands:[[336,1],[88,-1]],chest:{y0:146,y1:282,d:40,h:86},tv:{w:110,h:63},rug:[274,150,338,290],curtains:{rod:[250,492],z:244,panels:[[256,312],[424,486]]},picture:{x:462,z:165,w:23,h:31},switches:[[362,378],[388,396]],chandelier:{x:392,y:198,canopy:19,power2:25,power1:14,adapt:.02,pendants:{sypialnia_2:[[-11,8,82],[12,5,52]],sypialnia_1:[[0,-12,68]]}}},Je={room:[567,32,867,364.5],walls:[{n:"s",at:32,span:[567,867],color:10263714,open:[637,777,230,90]},{n:"n",at:364.5,span:[567,867],color:12826296,open:[698,788]},{n:"e",at:567,span:[32,364.5],color:12826296},{n:"w",at:867,span:[32,364.5],color:10263714}],sofa:[568.5,112,656,312],desk:{rect:[646,45,786,107],h:74},chair:{x:712,y:126},wardrobe:{rect:[815,34,865.5,124],h:185},trolley:{rect:[832,129,864,161],h:80},chest:{rect:[821,167,865.5,281],h:85},shelf:{rect:[826,284,865.5,362],h:130},rug:[680,158,768,312],tables:{x:724,ys:[193,239],a:45,h:42},blind:{rod:[617,797],z:246,span:[626,788],bottom:160},clock:{y:228,z:185,r:18},poster:{y:216,z:200,w:34,h:46},tiles:{x:605,z:180,a:15,cells:[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3]],power:7},switches:[[655,663],[672,680]],lamp:{x:717,y:198,r:21,top:235,bottom:197,power:34,adapt:.012}},ln={room:[32,579,351,912],walls:[{n:"s",at:579,span:[32,351],color:10726056,open:[261.5,351]},{n:"n",at:912,span:[32,351],color:10726056,open:[121.5,261.5,230,90]},{n:"e",at:32,span:[579,912],color:10726056},{n:"w",at:351,span:[579,912],color:2763056}],corner:{x:122,y:674,d:38,h:194},shelves:[[674.5,730],[821,876]],chest:{y0:730.5,y1:820.5,h:119.5},depth:37,tv:{w:85,h:56},desk:{rect:[122.5,581,241,657],h:72},chair:{x:193,y:678},posters:{xs:[156,188,220],z:168.3,w:29,h:40},switches:[[204,212],[227,235]],sofa:[242,766,350,911],graffiti:{y:826.5,z:160,w:100,h:70},rug:{x:172.5,y:830,r:51},table:{x:173,y:832,a:41,h:45},basket:{x:50,y:893},blind:{rod:[98,285],z:246,span:[110,273],bottom:160},strip:{x:349,y:910,power:9},lamp:{x:191.5,y:745,z:215,power:26,adapt:.012}},qn={room:[32,221.5,217,552],walls:[{n:"s",at:221.5,span:[32,217],joint:37},{n:"e",at:32,span:[221.5,456],joint:251,open:[301,421,230,160]},{n:"e",at:32,span:[456,552],joint:462,dark:!0},{n:"n",at:552,span:[32,128],joint:38,dark:!0},{n:"n",at:552,span:[128,217],joint:128},{n:"w",at:217,span:[221.5,552],joint:312,open:[402,492]}],band:120,bath:{rect:[33,222.5,208,297],h:57},mixer:{x:128,shower:104,z:86},vanity:{rect:[170,303,216.5,391],bottom:33,top:78},mirror:{y:352,z:155,w:72,h:50},switches:[[299,307],[307.4,315.4]],cistern:{rect:[32.5,328,53,388],h:108},toilet:{y:358,len:53,width:37,top:43},paper:{x:62,y:397},rack:{rect:[34,410,66,444],h:80},shower:{rect:[32.5,461.5,122.5,551.5],h:5,glass:195,column:76},rug:[92,316,150,416],pendants:[[128,292],[128,470]],lamp:{x:128,y:384,z:200,power:30,adapt:.022}},ni={room:[617.5,579,804,862],walls:[{n:"s",at:579,span:[617.5,804],color:8365499,open:[698,798.5]},{n:"n",at:862,span:[617.5,804],color:8365499,open:[698.5,798]},{n:"e",at:617.5,span:[579,862],color:8365499,open:[767,857]},{n:"w",at:804,span:[579,862],color:8365499,open:[730,800]}],cabinet:{rect:[618.5,581,656,627],h:206,split:166},bench:{y1:731,h:46,panel:204,rail:[160,177]},vase:{x:634,y:744},niche:[698.5,862,798,867],mats:{leaves:[710,584,788,626],entrance:[705.5,812,784.5,866.5]},charms:[[684,168],[658,163]],switches:[667,691],keys:{y0:818,y1:846,z:152},plafon:{x:711,y:712,r:21,power:32,adapt:.022}},il={room:[32,32,217,211.5],walls:[{n:"s",at:32,span:[32,217],color:11775655},{n:"n",at:211.5,span:[32,217],color:11775655},{n:"e",at:32,span:[32,211.5],color:11775655},{n:"w",at:217,span:[32,211.5],color:11775655,open:[37,117]}],facing:{rect:[32.5,33,91,133],h:201},left:{rect:[32.5,153,133,211],h:201},lamp:{x:146,y:104,z:203,power:26,adapt:.02}},zh={walls:[{n:"s",at:725,span:[814,954.5],color:10724776},{n:"n",at:862,span:[814,954.5],color:10724776},{n:"e",at:814,span:[725,862],color:10724776,open:[726,804]},{n:"w",at:954.5,span:[725,862],color:10724776}],racks:[{rect:[913,726.5,953,816.5],h:180,shelves:5,side:2},{rect:[863,820.5,953,860.5],h:180,shelves:5,side:3}],lamp:{x:884.25,y:793.5,power:1.05}},or=11710122,pn={walls:[{n:"s",at:579,span:[361.5,525],color:or},{n:"s",at:579,span:[582,607.5],color:or},{n:"s",at:609.5,span:[524.6,582.4],color:or,wall:[1,579]},{n:"w",at:525,span:[579,609.9],color:or,wall:[1,579]},{n:"e",at:582,span:[579,609.9],color:or,wall:[1,579]},{n:"n",at:862,span:[361.5,607.5],color:or,open:[452.5,542.5,210,90]},{n:"e",at:361.5,span:[579,862],color:or},{n:"w",at:607.5,span:[579,862],color:or,open:[767,857]}],boiler:{x:458,back:635,w:67.5,body:63.5,deep:58,doors:64.5,top:66,belly:73.8,h:171,split:82,slit:148,burner:51},flue:{y:594,z:64,to:525},tank:{x:397,y:650,r:33.5,h:110},blue:{x:380,y:598,r:16,z:[151,188]},grey:{x:584,y:636,r:18,h:52},racks:{x:[363.5,393.5],y:[[706,766],[766,826]],h:130},strips:[[207,839.5,[47,20,30,30,20]],[180,839.5,[47,20,30,30,20]]],fuses:{x:[408.5,437.5],z:[129,229]},soot:{x:[543.5,563.5],z:[30,60]},grille:{x:[558.5,573.5],z:[221,251]},water:{y:851,copper:61,white:53,from:513,split:446,meter:402,end:371},bins:{rect:[569,667,604,757],z:80,colors:[3116885,1722296,15779870]},lamp:{x:484.5,y:720.5,rim:201,power:1.1}},Oo=13026241,mn={room:[877,32,1284,364.5],walls:[{n:"s",at:32,span:[877,1284],color:8368560,open:[946,1215,230]},{n:"e",at:877,span:[32,392],color:8368560},{n:"w",at:1284,span:[32,426.5],color:Oo}],tv:{y:180,z:130,w:145,h:83},cabinet:{y0:72,y1:292,d:42,z0:8,h:40,splits:[[156,163],[218,225]]},speakers:[[879,295,914,321],[879,45.5,914,71.5]],aquarium:{rect:[880,326,915,361],h:84,tank:38},curtains:{rod:[890,1272],z:245,panels:[[899,948],[1213,1262]]},sofa:{x0:1078,x1:1282,y0:46,y1:300,d:98},table:{x:1124,y:204,w:80,l:80,h:42},rug:{x:1124,y:204,r:50},clock:{y:186,z:172,r:40},ac:{y0:246,y1:346,z0:214,z1:244},strip:{x:1279,y:37,h:200,power:6},under:{power:4},tree:{x:1010,y:92,r:50,h:165},plant:{x:1010,y:92,r:42,h:82,leaves:34,blooms:4},moose:[[932,61],[949,73]],gift:{x:938,y:104,w:21,h:21},bauble:{x:1e3,y:176,r:27},lamp:{x:1080,y:205,z:230,power:36,adapt:.008}},zs={walls:[{n:"w",at:1284,span:[426.5,579],color:Oo,open:[426.5,517,230]},{n:"e",at:965.5,span:[552,579],color:Oo},{n:"n",at:552,span:[877,965.5],color:10003376,open:[877,903.5]}],table:{x:1196,y:471.75,l:160,w:80,h:76},chairs:[1157,1235],seat:48,plant:{x:1196,y:471.75,r:21,h:27,leaves:22,blooms:1},pendants:{step:32,z:186,power2:.62,power1:.31}},un={room:[965.5,579,1284,912],walls:[{n:"w",at:1284,span:[579,912],color:Oo},{n:"e",at:965.5,span:[579,912],color:Oo},{n:"n",at:912,span:[965.5,1284],color:Oo,open:[1054,1194,230,93]}],depth:58,top:94.5,thick:3.8,plinth:10,drawers:[41.7,73.8],upper:{z0:151.4,z1:224,mid:189,depth:37},towerH:224,south:{filler:4,doors:[43.5,34.5,34.5,44.5,36.5]},east:{tower:[689.5,750],hob:[789,849],uppers:[750,789,849,911.5]},west:{end:689.5,split:789,sink:[974.6,795.2,1018.6,857.2],bowl:[978,798.5,1015,835.5],tap:[981.2,840.6],uppers:[689.5,737,788,849,911.5]},display:{rect:[1244,654.5,1283.5,689.3],h:224},fridge:{at:[966.5,594.8,686],h:179,d:69,split:645.3},tops:{airfryer:{x:1086,y:892,turn:180},kettle:{x:1046,y:895,turn:180},coffee:{x:1256,y:883,turn:225},thermomix:{x:996,y:891,turn:135},soda:{x:979,y:867.5,turn:90}},blind:{rod:[1023,1225],z:244,span:[1045,1204],bottom:163},stars:[[1049,196],[1072,150],[1095,199],[1118,151],[1141,201],[1164,149],[1187,197],[1210,152]].map(([i,t],e)=>[i,t,e%2===1]),pendant:{x:1124.75,y:744,z:186,a:8,h:50,power:.85},spots:{xs:[1032,1124.75,1217],y:872,power:.42}},U0=["plakat_1","plakat_2","plakat_3","obraz","szalik","koszulka"],Hh=["lustro_wc","sypialnia_2","sypialnia_1","panele_pn","pasek_pd","pasek_salon","pasek_rtv","choinka","domki","jadalnia_2","jadalnia_1","kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"],O0=[[383.5,894,932.5,951,-2.5],[383.5,951,932.5,979,-16.5]],D0=(([i,,t])=>(i+t)/2)(ei.find(i=>i.id==="salon").rect),ti={x:[D0-200,D0+200],depth:400,top:ar+14,board:14,gap:.5,thick:2.5},qf=Array.from({length:Math.floor(ti.depth/(ti.board+ti.gap))},(i,t)=>{let e=-ti.gap-t*(ti.board+ti.gap);return[e-ti.board,e]}),sl={x:[383.5,932.5],levels:[[894,952,0,-14,4],[952,981,-14,ar,2]],skirting:8},xi={over:60,soffit:Bh,fascia:297,pitch:30,chimney:[551,575,613,620],chimneyTop:596},Ln={x0:383.5,x1:932.5,y:894},Fh=(i,t,e)=>Array.from({length:e},(n,s)=>i+(t-i)*s/(e-1)),Ur=(()=>{let i=xi.over/2,t=Fh(-i,Ie.w+i,4),e=-i,n=Ie.d+i,s=Ie.d/2;return[[t[0],n],[t[1],n],[t[2],n],[t[3],n],[t[3],s],[t[3],e],[t[2],e],[t[1],e],[t[0],e],[t[0],s]].map(([r,o],l)=>({n:l+1,x:r,y:o,group:[0,3,5,8].includes(l)?"halogen_rogi":"halogen_srodki"}))})(),F0=(()=>{let t=Ie.d+15,e=Ln.y+15,n=Ln.x1-15,s=Ln.x0+15;return[...Fh(Ie.w+15,n,9).map(r=>({x:r,y:t})),...Fh(n,s,12).map(r=>({x:r,y:e})),...Fh(s,-15,9).map(r=>({x:r,y:t}))]})(),Gh=(()=>{let i=[29,33,25,34,38,25,33,27,39,32,40,32,26,23,40,31,28,38,33,25,39,34],t=xi.over+3,e=[[-t,-t],[Ie.w+t,-t],[Ie.w+t,Ie.d+t],[-t,Ie.d+t]],n=[];return e.forEach(([s,r],o)=>{let[l,a]=e[(o+1)%4],c=Math.round(Math.hypot(l-s,a-r)/20);for(let h=0;h<c;h++)n.push({x:s+(l-s)*h/c,y:r+(a-r)*h/c,len:i[n.length%i.length]})}),n})(),es=[{id:"taras",x:916,y:0,dir:-1,top:230},{id:"taras",x:1245,y:0,dir:-1,top:230},{id:"kinkiet_sypialnia",x:267,y:0,dir:-1,top:230},{id:"kinkiety_wejscie",x:668.5,y:894,dir:1,top:230},{id:"kinkiety_wejscie",x:828,y:894,dir:1,top:230}],rl=["halogen_rogi","halogen_srodki","led_front","sople","taras","kinkiet_sypialnia","kinkiety_wejscie"],Vh=["wc","garderoba","salon","jadalnia","kuchnia","sypialnia","pokoj_pn","pokoj_pd","lazienka","wiatrolap","spizarnia","kotlownia"];{let i=(n,s)=>{for(let[r,o]of s){if(!Le[n].includes(r))throw new Error(`Inna wersja three: ${n}`);Le[n]=Le[n].replaceAll(r,o)}},t="varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];",e=[["vPointShadowCoord[ i ]","( pointShadowMatrix[ i ] * vPointShadowWorld )"]];i("shadowmap_pars_vertex",[[t,"varying vec4 vPointShadowWorld;"]]),i("shadowmap_vertex",[["vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;","vPointShadowWorld = shadowWorldPosition;"]]),i("shadowmap_pars_fragment",[[t,`varying vec4 vPointShadowWorld;
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];`]]),i("lights_fragment_begin",e),i("shadowmask_pars_fragment",e)}function Zn(i,t,e,n){let s=new Ba(16777215,0,1100,.45);return s.position.set(t,e,n),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{near:10,far:1100}),s.shadow.bias=-1e-4,s.shadow.normalBias=1,s.shadow.radius=3,s.shadow.autoUpdate=!1,s.visible=!1,i.add(s),{tint(r,o){s.color.setRGB(...r.map(l=>l/255),pe),s.intensity=o},refresh(){s.shadow.needsUpdate=!0},set(r,o,l){s.visible=r,s.color.setRGB(...o.map(a=>a/255),pe),s.intensity=l,s.shadow.needsUpdate=!0}}}function Wh(i){let t;return e=>{t??=[...new Set(i())].map(n=>[n,n.color.clone()]);for(let[n,s]of t)n.color.copy(s).multiplyScalar(e)}}var Yf=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Gn(n);return s.colorSpace=pe,s.anisotropy=8,s};function B0({add:i,box:t,rod:e,mat:n}){let s=17,r=()=>(s=s*16807%2147483647)/2147483647,o=n(1776413,{roughness:.5}),l=n(13214546,{roughness:.3,metalness:.4}),a=(b,R,z,O,B,A,P)=>i(new _e(b,R,z,28),O,B,A+z/2,P),c=(b,R,z,O,B,A=1,P=1,L=1)=>i(new Me(b,24,16).scale(A,P,L),R,z,O,B),h=(b,R,z,O,[B,A],P,L,D)=>{let E=[];for(let Y=0;Y<O;Y++){let S=r()*Math.PI*2,C=B+r()*(A-B),N=P*(.2+r()*.8),H=-Math.sin(S),F=Math.cos(S),W=j=>[b+Math.cos(S)*(1+N*j*j),R+C*(j-.18*j*j*N/P),z+Math.sin(S)*(1+N*j*j)];for(let j=0;j<5;j++){let ut=W(j/5),pt=W((j+1)/5),mt=L*(1-j/5),Mt=L*(1-(j+1)/5),ft=[ut[0]-H*mt,ut[1],ut[2]-F*mt],Q=[ut[0]+H*mt,ut[1],ut[2]+F*mt],Z=[pt[0]+H*Mt,pt[1],pt[2]+F*Mt],U=[pt[0]-H*Mt,pt[1],pt[2]-F*Mt];E.push(...ft,...Q,...Z,...ft,...Z,...U)}}let k=new ke;k.setAttribute("position",new de(E,3)),k.computeVertexNormals(),i(k,D)},u=n(5073724,{side:Ee}),f=n(3360570,{side:Ee}),[p,d,_,m]=Si.shelf.rect,[g,y,T]=Si.shelf.trays.map(b=>b+1),v=(d+m)/2;{let b=_-11;a(6,5,12,o,b,T,v),h(b,T+11,v,70,[38,72],13,.45,u);for(let[R,z,O]of[[7,-8,74],[-10,-4,70]])e([b,T+11,v],[b+R,T+O-8,v+z],.25,n(12167288)),c(2.4,n(15128244,{roughness:1}),b+R*1.08,T+O,v+z*1.08,1,3.6,1)}{let b=p+7.5;a(3.6,3.6,9,n(10119989,{roughness:.5}),b,T,v-3),a(3.9,3.9,12,n(14674154,{transparent:!0,opacity:.35,roughness:.1,depthWrite:!1}),b,T,v-3).castShadow=!1,a(2.6,2.6,2,n(12159573),b,T+12,v-3)}t([p+5,d+3,_-5,m-3],y,y+.8,n(5600636,{roughness:1})),a(4.6,3.8,7,o,(p+_)/2,y+.8,v),h((p+_)/2,y+7.5,v,26,[6,10],5,.8,f);{let b=p+9,R=v-5;a(3.2,2.8,5,o,b,g,R),e([b,g+5,R],[b+1,g+13,R],.3,u);for(let[z,O,B]of[[0,13,0],[-3,11,1],[3.5,12,-1],[1,16,1]])c(2.3,n(14256796,{roughness:.9}),b+z,g+O,R+B,1,.7,1),c(.8,n(11026268),b+z,g+O+1,R+B)}{let b=_-9,R=v+3;a(3.6,3.6,.6,o,b,g,R),i(new gn(3.9,.3,8,40).rotateX(Math.PI/2),n(6253170,{roughness:.3}),b,g+1,R),c(5,n(3422011,{roughness:1}),b,g+4.9,R,1,.9,1)}{let{rect:[b,,R,z],top:O}=Si.vanity,B=(b+R)/2+12,A=z-5,P=new he({roughness:.3,map:Yf(256,256,(L,D,E)=>{L.fillStyle="#19181a",L.fillRect(0,0,D,E);for(let k=0;k<7;k++){let Y=r()*D,S=r()*E;L.beginPath(),L.moveTo(Y,S);for(let C=0;C<6;C++)L.lineTo(Y+=(r()-.3)*50,S+=(r()-.4)*50);L.strokeStyle=k%3?"#b98f45":"#d8d2c8",L.lineWidth=1.5+r()*2.5,L.stroke()}})});a(3.4,3.4,13,P,B,O,A),a(1.4,1.4,2,l,B,O+13,A),a(.5,.5,3,l,B,O+15,A),e([B,O+18,A+1],[B,O+17.6,A-4],.6,l)}let[I,w,x]=nl.rect,M=nl.h,$=(I+x)/2;{let b=w+11;a(6.2,6.2,9,l,$,M,b),a(6.5,6.5,2,l,$,M+8,b);let R=M+10;t([$-3,b-3,$+3,b+3],R+.4,R+3.5,n(12618302,{roughness:.4})),t([$-3.4,b-3.4,$+3.4,b+3.4],R,R+8.5,n(15199726,{transparent:!0,opacity:.4,roughness:.1,depthWrite:!1})).castShadow=!1,a(1.6,1.6,2.5,n(13225168,{roughness:.25,metalness:.35}),$,R+8.5,b);for(let[z,O]of[[-3,-6],[2,-4],[3,1],[-2,4],[1,7]])e([$,R+3,b],[$+z,R+22,b+O],.22,n(12618318))}{let b=w+26,R=42,z=20,O=x-7,B=[[0,6],[3,9.5],[0,13],[31,13],[31,17],[R,9.5],[31,2],[31,6]],A=new be(B.map(k=>new Ut(...k))),P=k=>k.rotateY(-Math.PI/2),L=n(12853279,{roughness:.5});i(P(new Ue(A,{depth:2,bevelEnabled:!1})),L,O,M,b),t([O-2,b+3,O,b+7],M,M+7,L),t([O-2,b+26,O,b+30],M,M+7,L);let D=new he({transparent:!0,roughness:.6,depthWrite:!1,map:Yf(840,400,k=>{k.textAlign="center",k.lineJoin="round",k.strokeStyle="#c4201f",k.fillStyle="#f4efe8",k.font="italic bold 170px Georgia, serif",k.lineWidth=34,k.strokeText("Santa",330,142),k.fillText("Santa",330,142),k.font="bold 84px Arial, sans-serif",k.fillText("Stop here!",350,228)})});i(P(new ze(R,z)),D,O-2.15,M+z/2,b+R/2).castShadow=!1;let E=n(16447212,{roughness:.3});for(let[k,Y]of[[5,6.7],[11,6.7],[17,6.7],[23,6.7],[29,6.7],[32.4,4.6],[35.6,7],[38.8,9.5],[35.6,12],[32.4,14.4]])c(.7,E,O-2.3,M+Y,b+k)}{let{y:b,z:R,w:z,h:O}=Si.wallArt,B=Si.room[0]+.5,A=new he({roughness:.8,map:Yf(520,560,(D,E,k)=>{D.fillStyle="#27474a",D.fillRect(0,0,E,k),D.fillStyle="#d9bd8e",D.fillRect(10,10,E-20,k-20);let Y=(N,H,F,W)=>{D.fillStyle=W;for(let j of[0,Math.PI/4])D.save(),D.translate(N,H),D.rotate(j),D.fillRect(-F,-F,2*F,2*F),D.restore()},S=46;for(let N=36;N<E-20;N+=S*.96)for(let H=36;H<k-20;H+=S*.97){if(N>80&&N<E-80&&H>80&&H<k-80)continue;let F=(Math.round(N/S)+Math.round(H/S))%2;Y(N,H,13,F?"#1f5a60":"#8a6a45"),Y(N,H,6,"#e7d1a8")}D.fillStyle="#e6cfa4",D.fillRect(74,74,E-148,k-148),D.strokeStyle="#9c7a4d",D.lineWidth=3,D.strokeRect(74,74,E-148,k-148);for(let N=130;N<k-100;N+=34)D.beginPath(),D.moveTo(78,N),D.lineTo(E-78,N),D.globalAlpha=.35,D.stroke(),D.globalAlpha=1;let C=E/2;D.beginPath(),D.moveTo(C-72,k-118),D.lineTo(C-72,250),D.arc(C,250,72,Math.PI,0),D.lineTo(C+72,k-118),D.closePath(),D.fillStyle="#b4c1c7",D.fill(),D.lineWidth=12,D.strokeStyle="#2c2a28",D.stroke(),D.fillStyle="#6b4c2c",D.font="bold 34px Georgia, serif",D.textAlign="center",D.fillText("TUNISIA",C,k-84)})}),P=D=>D*z/520,L=n(11571039);t([B,b-z/2,B+1.2,b+z/2],R-O/2,R+O/2,L),i(new ze(z,O).rotateY(Math.PI/2),A,B+1.3,R,b).castShadow=!1,t([B+1.2,b-P(115),B+3.4,b+P(115)],R+O/2-P(150),R+O/2-P(112),n(3116966,{roughness:.6}));for(let[D,E]of[[-1,10119740],[1,2382430]]){let k=i(new Ce(.4,P(250),P(72)).translate(0,0,D*P(36)),n(E),B+1.6,R-P(52),b+D*P(76));k.rotation.y=D*1.05}}}var xb=Array.from({length:13},(i,t)=>new ae().setHSL(t/12,1,.55)),yb=.62,_b=34;function k0({root:i,mat:t,wallHeight:e,ambient:n,surfaces:s=[]}){let r=new Map,o=(F,W)=>{let j=t(F,W);return r.has(j)||r.set(j,j.clone()),r.get(j)},l=new ve;l.userData.tap=["surface","wc"],i.add(l);let a=(F,W,j=0,ut=0,pt=0,mt=l)=>{let Mt=new Ge(F,W);return Mt.position.set(j,ut,pt),Mt.castShadow=Mt.receiveShadow=!0,mt.add(Mt),Mt},c=([F,W,j,ut],pt,mt,Mt,ft)=>a(new Ce(j-F,mt-pt,ut-W),Mt,(F+j)/2,(pt+mt)/2,(W+ut)/2,ft),h=([F,W,j,ut],[pt,mt,Mt,ft],Q,Z,U)=>{let G=new be([[F,-W],[j,-W],[j,-ut],[F,-ut]].map(it=>new Ut(...it)));return G.holes.push(new wn([[pt,-mt],[Mt,-mt],[Mt,-ft],[pt,-ft]].map(it=>new Ut(...it)))),a(new Ue(G,{depth:Z-Q,bevelEnabled:!1}).rotateX(-Math.PI/2),U,0,Q)},u=(F,W,j,ut,pt)=>{let mt=new at(...F),Mt=new at(...W),ft=a(new _e(j,j,mt.distanceTo(Mt),12),ut,0,0,0,pt);return ft.position.copy(mt).add(Mt).multiplyScalar(.5),ft.quaternion.setFromUnitVectors(new at(0,1,0),Mt.sub(mt).normalize()),ft},f=o(15987180,{roughness:.25}),p=o(13225168,{roughness:.25,metalness:.35}),d=o(1776413,{roughness:.5});{let{wall:F,y:W,len:j,width:ut,top:pt}=Si.toilet,mt=[],Mt=j*.45;mt.push([0,-ut*.46]);for(let et=0;et<=24;et++){let lt=-Math.PI/2+Math.PI*et/24;mt.push([Mt+Math.cos(lt)*(j-Mt),Math.sin(lt)*ut/2])}mt.push([0,ut*.46]);let ft=[[8,.5,.45],[14,.62,.62],[24,.82,.85],[32,.95,.97],[pt-5,.97,.98]],Q=mt.length,Z=[],U=[];for(let[et,lt,gt]of ft)for(let[xt,tt]of mt)Z.push(F-xt*lt,et,W+tt*gt);for(let et=0;et<ft.length-1;et++)for(let lt=0;lt<Q;lt++){let gt=et*Q+lt,xt=et*Q+(lt+1)%Q;U.push(gt,xt,gt+Q,xt,xt+Q,gt+Q)}for(let et=1;et<Q-1;et++)U.push(0,et+1,et);let G=new ke;G.setAttribute("position",new de(Z,3)),G.setIndex(U),G.computeVertexNormals(),a(G,o(15987180,{roughness:.25,side:Ee}));let it=(et,lt,gt)=>a(new Ue(new be(mt.map(([xt,tt])=>new Ut(F-1.5-xt*et,-(W+tt*et)))),{depth:gt,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}).rotateX(-Math.PI/2),f,0,lt);it(.96,pt-4.4,1.2),it(.97,pt-1.6,1.4);let q=Si.flush;c([F-1,W-q.w/2,F,W+q.w/2],q.z-q.h/2,q.z+q.h/2,p),c([F-1.5,W-q.w/2+2,F-1,W+2.6],q.z-q.h/2+2,q.z+q.h/2-2,d),c([F-1.5,W+3.2,F-1,W+q.w/2-2],q.z-q.h/2+2,q.z+q.h/2-2,d)}{let{rect:[F,W,j,ut],bottom:pt,top:mt}=Si.vanity,Mt=(F+j)/2,ft=[F+5,W+4.5,j-5,ut-10],Q=o(3420984,{roughness:.3});h([F+1,W+1,j-1,ut],ft,pt,mt-4,Q),h([F,W,j,ut],ft,mt-4,mt,f);let Z=new Ce(ft[2]-ft[0],11,ft[3]-ft[1]);a(Z,o(15987180,{roughness:.25,side:Qn}),(ft[0]+ft[2])/2,mt-5.6,(ft[1]+ft[3])/2).castShadow=!1,a(new _e(2.6,2.6,.8,24),p,Mt,mt-10.6,(ft[1]+ft[3])/2),c([F+1,W+.8,j-1,W+1.1],mt-16.3,mt-15.7,d),u([Mt-8,mt-19,W-1],[Mt+8,mt-19,W-1],.6,p);for(let U of[-7,7])u([Mt+U,mt-19,W-1],[Mt+U,mt-19,W+1],.4,p);a(new _e(2.2,2.4,9,20),p,Mt,mt+4.5,ut-5),u([Mt,mt+6,ut-5],[Mt,mt+5,ut-16],1.1,p),u([Mt,mt+9.5,ut-5],[Mt,mt+12,ut-11],.8,p)}{let{rect:[F,W,j,ut],h:pt,trays:mt}=Si.shelf,Mt=o(13082472,{roughness:.6}),ft=1.8;for(let Q of[F,j-ft])c([Q,W,Q+ft,W+ft],0,pt-ft,Mt),c([Q,ut-ft,Q+ft,ut],0,pt-ft,Mt),c([Q,W,Q+ft,ut],pt-ft,pt,Mt);for(let Q of mt){let Z=[F+ft,W+1,j-ft,ut-1];c(Z,Q,Q+1,d),h(Z,[Z[0]+1,Z[1]+1,Z[2]-1,Z[3]-1],Q+1,Q+6,d)}}let _=new ve;_.userData.tap=["lamp","lustro_wc"],_.userData.wall=[1,Si.mirror.wall],i.add(_);let{x:m,z:g,r:y,hook:T,wall:v}=Si.mirror,I=y-2.6,w=I-.7,x=2.4,M=5,$=F=>F.rotateY(Math.PI);a(new _e(y-.6,y-.6,x-.2,64).rotateX(Math.PI/2),d,m,g,v-x/2,_),a($(new Li(I,96)),o(11846087,{roughness:.12}),m,g,v-x,_);let b=new be().absarc(0,0,y,0,Math.PI*2);b.holes.push(new wn().absarc(0,0,I,0,Math.PI*2,!0)),a(new Ue(b,{depth:M-x+.2,bevelEnabled:!1,curveSegments:64}),d,m,g,v-M,_);let R=new _e(w,I,M-x-.3,96,1,!0).rotateX(Math.PI/2);R.setAttribute("color",new de(new Float32Array(R.attributes.position.count*3).fill(1),3)),a(R,new hn({vertexColors:!0,toneMapped:!1,side:Ee}),m,g,v-(M+x)/2+.1,_).castShadow=!1;for(let F of[-1,1])u([m,T,v-1.5],[m+F*y*.86,g+y*.5,v-1.5],.6,d,_);a(new _e(2.4,2.4,4,24).rotateX(Math.PI/2),d,m,T,v-2,_);let z=document.createElement("canvas");z.width=z.height=256;let O=z.getContext("2d"),B=new Gn(z);B.colorSpace=pe;let A=new Ge($(new Li(w,96)),new hn({map:B,transparent:!0,depthWrite:!1,toneMapped:!1}));A.position.set(m,g,v-x-.15),_.add(A);let P=(F,W,j=1)=>{let ut=W?[new ae().setRGB(...W.map(U=>U/255),pe)]:xb,pt=U=>{let G=U*(ut.length-1),it=Math.min(Math.floor(G),Math.max(0,ut.length-2));return ut.length===1?ut[0]:ut[it].clone().lerp(ut[it+1],G-it)},mt=R.attributes.color,Mt=R.attributes.position,ft=new ae(14276562);for(let U=0;U<mt.count;U++){let G=F?pt((Math.atan2(Mt.getY(U),Mt.getX(U))/(2*Math.PI)+1)%1):ft;mt.setXYZ(U,G.r,G.g,G.b)}if(mt.needsUpdate=!0,A.visible=F,!F)return;O.globalCompositeOperation="source-over",O.clearRect(0,0,256,256);let Q=O.createConicGradient(Math.PI,128,128);for(let U=0;U<=12;U++)Q.addColorStop(U/12,`#${pt(U/12).getHexString()}`);O.fillStyle=Q,O.fillRect(0,0,256,256),O.globalCompositeOperation="destination-in";let Z=O.createRadialGradient(128,128,0,128,128,128);Z.addColorStop(0,"rgba(0,0,0,.03)"),Z.addColorStop(.55,"rgba(0,0,0,.12)"),Z.addColorStop(.82,"rgba(0,0,0,.42)"),Z.addColorStop(1,"rgba(0,0,0,1)"),O.fillStyle=Z,O.fillRect(0,0,256,256),A.material.opacity=.35+.65*j,B.needsUpdate=!0};P(!1),B0({add:a,box:c,rod:u,mat:o});let{x:L,y:D,r:E}=Si.plafon,k=new he({color:16052974,roughness:.4,transparent:!0,opacity:.45,emissive:0}),Y=a(new _e(E,E-1.5,6,48),k,L,e-4,D);Y.castShadow=!1,Y.userData.tap=["room","wc"];let S=a(new gn(E,.9,10,64).rotateX(Math.PI/2),o(16052974,{roughness:.4}),L,e-1,D);S.castShadow=!1,S.userData.tap=["room","wc"];let C=Zn(i,L,e-12,D),N=Wh(()=>[...r.values(),...s]);return{setLamp:P,setPlafon:(F,W,j=1)=>{C.set(F,W,_b*(.3+.7*j)),N(F?n.eye("wc",1/yb-1):1),k.emissive.setRGB(...W.map(ut=>ut/255),pe),k.emissiveIntensity=F?.6+.6*j:0,k.opacity=F?.8:.45},refreshShadows:C.refresh}}var ol=new at;function Gi(i,t,e,n,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),a=Math.PI/4;ol.copy(t),ol[n]=0,ol.normalize();let c=.5*o/(o+l),h=1-ol.angleTo(i)/a;return Math.sign(ol[e])===1?h*c:l/(o+l)+c+c*(1-h)}var vs=class i extends Ce{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let a=new at,c=new at,h=new at(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,d=u.length/6,_=new at,m=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(a.x)+c.x*r,u[g+1]=h.y*Math.sign(a.y)+c.y*r,u[g+2]=h.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/d)){case 0:_.set(1,0,0),p[y+0]=Gi(_,c,"z","y",r,n),p[y+1]=1-Gi(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),p[y+0]=1-Gi(_,c,"z","y",r,n),p[y+1]=1-Gi(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),p[y+0]=1-Gi(_,c,"x","z",r,t),p[y+1]=Gi(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),p[y+0]=1-Gi(_,c,"x","z",r,t),p[y+1]=1-Gi(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),p[y+0]=1-Gi(_,c,"x","y",r,t),p[y+1]=1-Gi(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),p[y+0]=Gi(_,c,"x","y",r,t),p[y+1]=1-Gi(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function z0(i,t){try{let e=new Intl.DateTimeFormat("en-GB",{hour:"numeric",minute:"numeric",hourCycle:"h23",timeZone:t}).formatToParts(i);return["hour","minute"].map(n=>+e.find(s=>s.type===n).value)}catch{return[i.getHours(),i.getMinutes()]}}var H0=(i,t)=>[i,t].map(e=>String(e).padStart(2,"0")).join(":");var qe=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Gn(n);return s.colorSpace=pe,s.anisotropy=8,s},vb={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111",":":"000010000010000"},Oi=new hn({colorWrite:!1,depthWrite:!1});function jn({root:i,mat:t,wallHeight:e,room:n}){let s=new Map,r=[],o=(R,z)=>{let O=t(R,z);return s.has(O)||s.set(O,O.clone()),s.get(O)},l=(R,z={})=>{let O=new he({map:R,emissiveMap:R,emissive:0,roughness:.95,...z});return r.push(O),O},a=new ve;a.userData.tap=["surface",n],i.add(a);let c=(R,z,O=0,B=0,A=0,P=a)=>{let L=new Ge(R,z);return L.position.set(O,B,A),L.castShadow=L.receiveShadow=!0,P.add(L),L},h=(...R)=>{for(let z of R)z.userData.tap=["room",n],z.castShadow=!1},u=([R,z,O,B],A,P,L,D=0,E=a)=>c(D?new vs(O-R,P-A,B-z,4,D):new Ce(O-R,P-A,B-z),L,(R+O)/2,(A+P)/2,(z+B)/2,E),f=(R,z,O,B,A,P,L,D)=>c(new _e(R,z,O,28),B,A,P+O/2,L,D),p=(R,z,O,B,A)=>{let P=new at(...R),L=new at(...z),D=c(new _e(O,O,P.distanceTo(L),8),B,0,0,0,A);return D.position.copy(P).add(L).multiplyScalar(.5),D.quaternion.setFromUnitVectors(new at(0,1,0),L.sub(P).normalize()),D},d=(R,z,O,B,A,P,L,D)=>{let E=new Me(1,40,24),k=E.attributes.position,Y=C=>Math.sign(C)*Math.abs(C)**.45;for(let C=0;C<k.count;C++){let N=k.getX(C),H=k.getY(C),F=k.getZ(C),W=Math.hypot(N,F)||1,j=Math.max(Math.abs(N),Math.abs(F))/W||1,ut=N/W*W**.6/j**.8,pt=F/W*W**.6/j**.8;k.setXYZ(C,ut*R/2,Y(H)*Math.abs(H)**.35*O/2,pt*z/2),E.attributes.uv.setXY(C,ut/2+.5,pt/2+.5)}E.computeVertexNormals();let S=c(E,B,A,P,L);return S.rotation.z=D,S},_=([R,z,O,B],A,P,L,D,E,k)=>{let Y=(N,H,F)=>{let W=new N,[j,ut,pt,mt]=[R+H,z+H,O-H,B-H];return W.moveTo(j+F,ut),W.lineTo(pt-F,ut),W.quadraticCurveTo(pt,ut,pt,ut+F),W.lineTo(pt,mt-F),W.quadraticCurveTo(pt,mt,pt-F,mt),W.lineTo(j+F,mt),W.quadraticCurveTo(j,mt,j,mt-F),W.lineTo(j,ut+F),W.quadraticCurveTo(j,ut,j+F,ut),W},S=(N,H,F)=>c(new Ue(N,{depth:F-H,bevelEnabled:!1,curveSegments:10}).rotateX(Math.PI/2),k,0,F,0);S(Y(be,.4,E),A,L);let C=Y(be,0,E);return C.holes.push(Y(wn,D,Math.max(E-D*.4,1))),S(C,A,P)},m=R=>{let z=o(wi.find(O=>O.id===n)?.floor==="panel"?12237498:12169896,{roughness:.7});for(let{n:O,at:B,span:[A,P],open:L,color:D,tile:E,joint:k=A,wall:Y}of R){let S=E||o(D,{roughness:.95,side:Ee}),C=L?.[3]||0,N=O==="n"||O==="s",H=O==="s"||O==="e"?1:-1,F=e-.2,W=[[A,0]];L&&!C&&W.push([L[0],0],[L[0],L[2]??Sn],[L[1],L[2]??Sn],[L[1],0]),W.push([P,0],[P,F],[A,F]);let j=q=>q.map(et=>new Ut(...et)),ut=new be(j(W));C&&ut.holes.push(new wn(j([[L[0],C],[L[0],L[2]],[L[1],L[2]],[L[1],C]])));let pt=new Hi(ut),{position:mt,normal:Mt,uv:ft}=pt.attributes,Q=B+H*.4;for(let q=0;q<mt.count;q++){let et=mt.getX(q),lt=mt.getY(q);E&&ft.setXY(q,(et-k)/E.userData.w,lt/E.userData.h),N?(mt.setXYZ(q,et,lt,Q),Mt.setXYZ(q,0,0,H)):(mt.setXYZ(q,Q,lt,et),Mt.setXYZ(q,H,0,0))}(O==="n"||O==="e")&&pt.index.array.reverse();let Z=Y||[N?1:0,B],U=c(pt,S);U.castShadow=!1,U.userData.wall=Z;let G=(q,et,lt,gt,xt,tt)=>{let[kt,Pt]=[B,B+H*lt].sort((Ft,$t)=>Ft-$t),It=u(N?[q,kt,et,Pt]:[kt,q,Pt,et],gt,xt,tt);It.castShadow=!1,It.userData.wall=Z};if(G(A,P,2.5,e-5,e-.3,o(15855596,{roughness:.45})),E)continue;let it=8;for(let[q,et]of L&&!C?[[A,L[0]-it],[L[1]+it,P]]:[[A,P]])et>q&&G(q,et,1.4,.3,6,z)}},g=(R,z,O,B)=>c(new Ue(new be(R.map(A=>new Ut(...A))),{depth:O-z,bevelEnabled:!1}).rotateX(Math.PI/2),B,0,O,0),y=(R,z,O,B,A,P,L,D,E=1.5)=>{let k=R==="s"||R==="e"?1:-1,Y=R==="s"||R==="n",[S,C]=[z+k*.5,z+k*2].sort((F,W)=>F-W);u(Y?[O-A/2,S,O+A/2,C]:[S,O-A/2,C,O+A/2],B-P/2,B+P/2,L);let N=new ze(A-2*E,P-2*E).rotateY({s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[R]),H=z+k*2.1;c(N,D,Y?O:H,B,Y?H:O).castShadow=!1},T=(R,z)=>{let O=new ve;return O.userData.wall=[R,z],a.add(O),O},v=({rod:[R,z],z:O,span:[B,A],bottom:P},L,D,E,k)=>{let Y=T(1,L),S=L+D*9,C=O-9,N=(C-P)/3;p([R,O,S],[z,O,S],1.1,k,Y);for(let H of[R,z])c(new Me(2.4,14,10),k,H,O,S,Y);for(let H=0;H<9;H++){let F=B+3+(A-B-6)*H/8;u([F-2.5,S-1.3,F+2.5,S+1.3],C-.5,O+1.3,E,0,Y)}for(let H=0;H<3;H++)u([B,S-.6-H*.5,A,S+.6+H*.5],C-(H+1)*N+.4,C-H*N,E,0,Y);u([B,S-2.6,A,S+2.6],P-3,P+4,E,1.2,Y)},I=(R,z,O)=>{u([R-3,O-11,R+3,O+11],z,z+7.6,o(15855596,{roughness:.45}),1);let B=qe(128,40,()=>{});c(new ze(20,6).rotateY(Math.PI/2),new hn({map:B,toneMapped:!1}),R+3.1,z+3.8,O).castShadow=!1;let A=(P,L)=>{let D=B.image.getContext("2d");D.fillStyle="#05070c",D.fillRect(0,0,128,40),D.fillStyle="#31b8ff",[...H0(P,L)].forEach((E,k)=>[...vb[E]].forEach((Y,S)=>Y==="1"&&D.fillRect(16+k*20+S%3*5,7+Math.floor(S/3)*5,4,4))),D.fillStyle="#ff4a3d",D.fillRect(100,34,18,3),B.needsUpdate=!0};return A(12,0),A},w=(R,z,O,B,A=29)=>{for(let P=0;P<5;P++){let L=P*1.2566+.3,D=R+Math.cos(L)*A,E=z+Math.sin(L)*A;p([R,12,z],[D,7.5,E],1.8,O),c(new Me(3,12,10),B,D,3.4,E)}f(2.4,2.4,32,O,R,10,z)},x=()=>[...s.values(),...r],M;return{track:R=>(r.push(R),R),group:a,onWall:T,isLamp:h,mat:o,textured:l,add:c,tub:_,box:u,cyl:f,rod:p,cushion:d,prism:g,picture:y,blind:v,pixelClock:I,starBase:w,paintWalls:m,materials:x,respond:(R,z,O=[])=>{M??=[...x().map(B=>[B,B.color.clone(),!0]),...O.map(B=>[B,B.color.clone(),!1])];for(let[B,A,P]of M)B.color.copy(A).multiplyScalar(R),P&&B.emissive.copy(A).multiply(z)}}}var Vi=(i,t)=>{let e=new ae(0,0,0),n=new ae;for(let{on:s,rgb:r,power:o}of i)s&&e.add(n.setRGB(...r.map(l=>l/255),pe).multiplyScalar(o*t));return e};function G0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let{onWall:r,mat:o,textured:l,add:a,box:c,cyl:h,rod:u,cushion:f,paintWalls:p,pixelClock:d,materials:_}=jn({root:i,mat:t,wallHeight:e,room:"sypialnia"}),m=23,g=()=>(m=m*16807%2147483647)/2147483647,y=o(15855596,{roughness:.45}),T=o(4396863,{roughness:.12,metalness:.15}),v=o(12896203,{roughness:.3,metalness:.4}),I=o(1513242,{roughness:.35}),[w,x,M,$]=ui.room;p(ui.walls);{let{y:Y,w:S,len:C,head:N}=ui.bed,H=Y-S/2,F=Y+S/2,W=M-N,j=W-C;c([j-4,H-4,W,H],12,36,y),c([j-4,F,W,F+4],12,36,y),c([j-4,H,j,F],12,36,y),c([j+6,H+6,W-6,F-6],.3,12,I),c([j,H,W,F],20,50,o(8358540,{roughness:1}),5),c([W,H+9,M-1,F-9],12,96,T);for(let q of[H-5,F-9])c([W-1,q,M-.5,q+14],.3,98,y);let ut=(q,et,lt,gt)=>{q.fillStyle="#7d62a8";for(let xt=0;xt<6;xt++)q.save(),q.translate(et,lt),q.rotate(xt*Math.PI/3),q.beginPath(),q.ellipse(gt*.6,0,gt*.55,gt*.22,0,0,7),q.fill(),q.restore()},pt=q=>qe(1024,640,(et,lt,gt)=>{let xt=0;for(let[tt,kt,Pt]of q){et.fillStyle=kt,et.fillRect(xt*lt,0,(tt-xt)*lt+1,gt);let It=(tt-xt)*lt;if(Pt)for(let Ft=0;Ft<Pt;Ft++){let $t=xt*lt+It*(.15+g()*.7),Yt=gt*(Ft+.2+g()*.6)/Pt;et.strokeStyle=Pt>6?"rgba(70,52,92,.75)":"rgba(80,50,110,.6)",et.lineWidth=2,et.beginPath(),et.moveTo($t,Yt),et.quadraticCurveTo($t+(g()-.5)*90,Yt+60,xt*lt+It*(.2+g()*.6),Math.min(gt,Yt+130)),et.stroke(),Pt>6?ut(et,$t,Yt,20+g()*9):(et.fillStyle="#d9c9ea",et.beginPath(),et.ellipse($t,Yt,9,4,g()*3,0,7),et.fill())}xt=tt}et.globalAlpha=.025;for(let tt=0;tt<40;tt++)et.fillStyle=g()<.5?"#000":"#fff",et.beginPath(),et.ellipse(g()*lt,g()*gt,30+g()*130,6+g()*16,g()*3,0,7),et.fill();et.globalAlpha=1}),mt="#33285c",Mt="#a77fc0",Z=l(pt([[.1,mt],[.32,Mt,5],[.58,"#4c3a58"],[.86,"#e9e1da",9],[1,mt]])),U=W-38,G=j-3;for(let[q,et]of[[H-7,Y-.5],[Y+.5,F+7]]){let lt=U-G,gt=et-q,xt=new vs(lt,26,gt,6,7),tt=xt.attributes.position;for(let kt=0;kt<tt.count;kt++){let Pt=tt.getX(kt)/lt,It=tt.getZ(kt)/gt;xt.attributes.uv.setXY(kt,.5-Pt,.5-It)}a(xt,Z,(G+U)/2,48,(q+et)/2)}let it=l(qe(128,128,q=>{q.fillStyle=Mt,q.fillRect(0,0,128,128),q.fillStyle=mt,q.fillRect(0,78,128,50)}));for(let q of[-1,1])f(46,74,16,it,W-22,58,Y+q*45,.35)}let b=(Y,S,C,N)=>{let H=o(4864562),F=o(11545186,{roughness:.7,side:Ee});h(2.6,2,12,o(14279910,{transparent:!0,opacity:.5,roughness:.1,depthWrite:!1}),Y,S,C).castShadow=!1;let W=[Y,S+2,C];for(let j=1;j<=7;j++){let ut=[Y+Math.sin(j*.9)*3-j*.7,S+2+N*j/7,C+Math.cos(j*1.3)*3];if(u(W,ut,.3,H),W=ut,j>2)for(let pt=0;pt<5;pt++){let mt=pt*1.257+j;a(new Me(2,10,6).scale(1,.35,.7),F,ut[0]+Math.cos(mt)*2,ut[1],ut[2]+Math.sin(mt)*2).rotation.set(.4,-mt,.3)}}};for(let[Y,S]of ui.stands){let{w:C,d:N,h:H}=ui.stand,F=M-1-N,W=Y-C/2,j=Y+C/2;c([F+1.6,W,M-1,j],2,H-2,y),c([F-.5,W-.5,M-1,j+.5],H-2,H,y),c([F,W+.4,F+1.6,j-.4],H/2+.3,H-2.4,T),c([F,W+.4,F+1.6,j-.4],2.4,H/2-.3,y);for(let Mt of[H*.73,H*.28])u([F-1.6,Mt,Y-8],[F-1.6,Mt,Y+8],.6,v);let ut=M-17,pt=Y-S*3;h(5,5.5,1.5,y,ut,H,pt),h(.7,.7,7,v,ut,H+1.5,pt),h(8,5.5,13,o(15327437,{roughness:.9}),ut,H+8,pt),b(M-9,H,Y+S*15,34);let mt=c([M-32,Y+S*8-6,M-30.6,Y+S*8+6],H,H+17,S>0?o(15129796):o(3811874));if(mt.rotation.z=-.15,S<0){let Mt=M-27,ft=Y+14;h(3.6,3.6,.6,I,Mt,H,ft),a(new gn(3.9,.3,8,40).rotateX(Math.PI/2),o(6253170,{roughness:.3}),Mt,H+1,ft),a(new Me(5,28,18).scale(1,.9,1),o(3422011,{roughness:1}),Mt,H+4.9,ft)}}let R;{let{y0:Y,y1:S,d:C,h:N}=ui.chest,H=w+1.5,F=H+C,W=S-Y,j=W*.33;c([H,Y,F-1.8,S],2,N-2,y),c([H,Y-.6,F+.6,S+.6],N-2,N,y);for(let[Q,Z]of[[Y,Y+j],[S-j,S]]){c([F-1.8,Q+.3,F,Z-.3],2.4,N-2.4,y);let U=(Q+Z)/2;u([F+1.8,N-13,U-9],[F+1.8,N-13,U+9],.7,v)}let ut=(N-4.8)/4;for(let Q=0;Q<4;Q++){c([F-1.8,Y+j+.3,F,S-j-.3],2.4+Q*ut+.3,2.4+(Q+1)*ut-.3,T);let Z=2.4+(Q+.72)*ut,U=(Y+S)/2;u([F+1.8,Z,U-10],[F+1.8,Z,U+10],.7,v)}let pt=(Y+S)/2,mt=H+14,{w:Mt,h:ft}=ui.tv;c([mt-2,pt-Mt/2,mt+1.6,pt+Mt/2],N+7,N+7+ft,I),c([mt+1.6,pt-Mt/2+1,mt+1.8,pt+Mt/2-1],N+8.5,N+6+ft,o(723984,{roughness:.12}));for(let Q of[-1,1])u([mt,N+7,pt+Q*12],[mt+15,N+.8,pt+Q*30],.8,v),u([mt,N+7,pt+Q*12],[mt-9,N+.8,pt+Q*26],.8,v);c([F-25,pt-24,F-2,pt+24],N,N+.4,o(2828846,{roughness:1})),R=d(F-11,N+.4,pt)}{let Y=qe(256,512,(S,C,N)=>{S.fillStyle="#6d4660",S.fillRect(0,0,C,N);for(let H=0;H<9e3;H++)S.fillStyle=["rgba(150,108,134,.5)","rgba(62,34,54,.5)","rgba(112,72,98,.6)"][H%3],S.fillRect(g()*C,g()*N,2,3)});c(ui.rug,.4,2.2,l(Y,{roughness:1}),.8)}{let{rod:[Y,S],z:C,panels:N}=ui.curtains,H=r(1,x),F=x+11,W=o(15328993,{roughness:1,side:Ee});u([Y,C,F],[S,C,F],1.2,v,H);for(let j of[Y,S])a(new Me(2.2,16,12),v,j,C,F,H);for(let[j,ut]of N){let pt=Math.round((ut-j)/11),mt=new ze(ut-j,C+2,pt*10,1),Mt=mt.attributes.position;for(let ft=0;ft<Mt.count;ft++)Mt.setZ(ft,Math.sin((Mt.getX(ft)/(ut-j)+.5)*pt*Math.PI*2)*(Mt.getY(ft)>0?3.6:4.8));mt.computeVertexNormals(),a(mt,W,(j+ut)/2,(C+4)/2+1,F,H)}}{let{x:Y,z:S,w:C,h:N}=ui.picture,H=l(qe(128,176,F=>{F.fillStyle="#e6dcd0",F.fillRect(0,0,128,176),F.fillStyle="rgba(120,80,104,.8)";for(let[W,j,ut]of[[60,60,9],[34,104,12],[98,96,9],[84,136,12]])F.beginPath(),F.ellipse(W,j,ut,ut*.55,.3,0,7),F.fill()}));c([Y-C/2,$-2,Y+C/2,$-.5],S-N/2,S+N/2,o(11041605,{roughness:.4})),a(new ze(C-3,N-3).rotateY(Math.PI),H,Y,S,$-2.1).castShadow=!1;for(let[F,W]of ui.switches)c([F,$-1.6,W,$-.4],101,109,y)}let{x:z,y:O,canopy:B,pendants:A}=ui.chandelier,P=new he({color:10984075,roughness:.5,transparent:!0,opacity:.35,depthWrite:!1}),L=[a(new _e(B,B,3,48),P,z,e-3,O),a(new gn(B,.7,8,64).rotateX(Math.PI/2),o(10984075),z,e-3,O)];for(let Y of L)Y.castShadow=!1,Y.raycast=()=>{};let D=(()=>{let Y=[[-11,5.5],[-5,8],[2,8],[8,6],[11,3.5]],S=7,C=(H,F)=>{let W=(F+H%2/2)/S*Math.PI*2;return new at(Math.cos(W)*Y[H][1],Y[H][0],Math.sin(W)*Y[H][1])},N=[];for(let H=0;H<Y.length;H++)for(let F=0;F<S;F++)N.push([C(H,F),C(H,F+1)]),H+1<Y.length&&N.push([C(H,F),C(H+1,F)],[C(H,F),C(H+1,H%2?F+1:F-1)]);return N})(),E={};for(let[Y,S]of[["sypialnia_2",ui.chandelier.power2],["sypialnia_1",ui.chandelier.power1]]){let C=new ve;C.userData.tap=["lamp",Y],i.add(C);let N=new he({color:14203274,roughness:.4,emissive:0}),H=new he({color:15921128,roughness:.4,emissive:0}),F=A[Y];for(let[j,ut,pt]of F){let mt=z+j,Mt=O+ut,ft=e-pt;u([mt,e-4,Mt],[mt,ft+11,Mt],.25,o(13617858),C).castShadow=!1;let Q=new li(new _e(.38,.38,1,5),N,D.length),Z=new In;D.forEach(([U,G],it)=>{Z.position.copy(U).add(G).multiplyScalar(.5),Z.scale.set(1,U.distanceTo(G),1),Z.quaternion.setFromUnitVectors(new at(0,1,0),G.clone().sub(U).normalize()),Z.updateMatrix(),Q.setMatrixAt(it,Z.matrix)}),Q.position.set(mt,ft,Mt),C.add(Q),a(new Me(12,12,8),Oi,mt,ft,Mt,C).castShadow=!1,a(new Me(4.2,20,14),H,mt,ft,Mt,C).castShadow=!1}let W=j=>F.reduce((ut,pt)=>ut+pt[j],0)/F.length;E[Y]={bulb:Zn(i,z+W(0),e-W(2),O+W(1)),cage:N,glow:H,power:S,on:!1}}let k=Wh(()=>[..._(),s]);return{setTime:R,refreshShadows(){for(let Y of Object.values(E))Y.bulb.refresh()},setLamp(Y,S,C,N=1){let H=E[Y];H.on=S,H.bulb.set(S,C,H.power*(.3+.7*N)),H.glow.emissive.setRGB(...C.map(W=>W/255),pe),H.cage.emissive.copy(H.glow.emissive),H.glow.emissiveIntensity=S?1:0,H.cage.emissiveIntensity=S?.35:0;let F=Object.values(E).reduce((W,j)=>W+(j.on?j.power:0),0);k(F?n.eye("sypialnia",F*ui.chandelier.adapt):1)}}}var V0=["sypialnia_2","sypialnia_1"];function Wi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new ke;a.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+h);h+=i[f].attributes.position.count}a.setIndex(u)}for(let h in r){let u=W0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][f]);let d=W0(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(d)}}}return a}function W0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?gi:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),l=new vi(o,e,n),a=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=a/e;for(let f=0,p=h.count;f<p;f++)for(let d=0;d<e;d++){let _=h.getComponent(f,d);l.setComponent(f+u,d,_)}}else o.set(h.array,a);a+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var bb=new Float64Array(1),IE=new Int32Array(bb.buffer);function X0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=41,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:h,box:u,cyl:f,rod:p,cushion:d,picture:_,blind:m,starBase:g,paintWalls:y,respond:T}=jn({root:i,mat:t,wallHeight:e,room:"pokoj_pn"}),[v,I,w,x]=Je.room,M=a(15724011,{roughness:.5}),$=a(14924206,{roughness:.6}),b=a(1776672,{roughness:.55}),R=a(12172223,{roughness:.3,metalness:.4}),z=a(13608563,{roughness:.6});y(Je.walls);{let[ft,Q,Z,U]=Je.sofa,G=c(qe(64,128,(et,lt,gt)=>{for(let xt=0;xt<gt;xt++){let tt=Math.abs(Math.sin(xt/gt*Math.PI*4))**.6;et.fillStyle=`rgb(${34+44*tt},${40+48*tt},${52+54*tt})`,et.fillRect(0,xt,lt,1)}et.globalAlpha=.1;for(let xt=0;xt<40;xt++)et.fillStyle=o()<.5?"#000":"#cfd6e6",et.fillRect(o()*lt,o()*gt,12,5)}),{roughness:1});G.map.wrapS=G.map.wrapT=Pn;let it=et=>{let{position:lt,uv:gt}=et.geometry.attributes;for(let xt=0;xt<lt.count;xt++)gt.setXY(xt,lt.getZ(xt)/60,(lt.getX(xt)-lt.getY(xt))/13);return et};it(u([ft+2,Q,Z,U],2,42,G,4)),it(u([ft+2,Q+5,ft+17,U-5],40,74,G,5));let q=(Q+U)/2;for(let et of[-1,1])it(d(50,82,20,G,ft+27,63,q+et*42,-1.2)),it(h(new Tr(11,52,8,20).rotateZ(Math.PI/2),G,ft+52,52,q+et*((U-Q)/2-12)))}{let{rect:[ft,Q,Z,U],h:G}=Je.desk;u([ft,Q,Z,U],G-2.5,G,b,1);for(let It of[ft+20,Z-20])u([It-3.5,Q+2,It+3.5,U-2],.4,3.5,b),u([It-4,Q+25,It+4,Q+33],3,G-2,b);let it=ft+23,q=Q+28,et=17,lt=[];f(et+3,et+4,1.5,M,it,G,q),f(et,et-1,10,M,it,G+1.5,q);for(let It=0;It<14;It++){let Ft=It/14*Math.PI*2,$t=(Yt,Qt)=>new at(Math.cos(Ft)*Yt,Qt,Math.sin(Ft)*Yt);lt.push(new Tn(new Fn([$t(et-1,11),$t(et-1,28),$t(et-1,44),$t(et*.8,53),$t(et*.4,58),$t(1,60)]),14,.22,4))}for(let It=14;It<46;It+=4)lt.push(new gn(et-1,.18,4,32).rotateX(Math.PI/2).translate(0,It,0));h(Wi(lt.map(It=>It.toNonIndexed())),M,it,G,q),f(4,5,3,M,it,G+59,q),p([it-et+1,G+24,q],[it+et-1,G+24,q],.7,z);let gt=Z-38,xt=Q+22;f(7,7.5,1.5,M,gt,G,xt),p([gt,G+1,xt],[gt,G+32,xt],1,M),u([gt-20,xt-2.5,gt+2,xt+2.5],G+31,G+33,M,.8);let tt=It=>a(It,{transparent:!0,opacity:.85,roughness:.25});[15186123,15116740,10476754].forEach((It,Ft)=>u([Z-25,Q+4,Z-4,Q+32],G+Ft*9,G+Ft*9+8.4,tt(It),1));let kt=93,Pt=I-1;u([691,Pt-5,701,Pt+5],kt,kt+14,a(16053490,{transparent:!0,opacity:.8})),h(new Ds(8,7,4).rotateY(Math.PI/4),M,696,kt+17.5,Pt),f(.8,.8,8,z,724,kt,Pt);for(let It=0;It<4;It++)u([715+It*2,Pt-.8,733-It*2,Pt+.8],kt+7+It*6,kt+13+It*6,M);u([752,Pt-6,772,Pt+6],kt,kt+16,a(14258096)),[8367690,14205258,13194828,15328474].forEach((It,Ft)=>u([754+Ft*4,Pt-4,757+Ft*4,Pt+4],kt+1,kt+24-Ft*2,a(It)))}{let{x:ft,y:Q}=Je.chair;g(ft,Q,M,M),u([ft-22,Q-22,ft+22,Q+20],42,49,a(14258069,{roughness:.9}),3);let Z=u([ft-20,Q+20,ft+20,Q+24],56,96,M,1.9);Z.rotation.x=.12,u([ft-3,Q+14,ft+3,Q+24],42,60,M);for(let U of[-1,1])p([ft+U*21,45,Q],[ft+U*26,64,Q],1,M),u([ft+U*26-2.5,Q-12,ft+U*26+2.5,Q+10],64,66.5,M,1);h(new _e(14,11,34,28,1,!0),a(2237223,{side:Ee}),Je.desk.rect[2]-42,17.5,Je.desk.rect[1]+22)}let O=(ft,Q,Z)=>{p([ft,Q,Z],[ft-3,Q,Z],.8,$),h(new Me(2,14,10).scale(.6,1,1),M,ft-3.4,Q,Z)},B=([ft,Q,Z,U],G)=>{u([ft-1.5,Q-1,Z,U+1],G-2.5,G,$);for(let it of[Q,U-4])for(let q of[ft,Z-5])u([q,it,q+5,it+4],.3,G-2.5,M)},A=a(9276298),P=(ft,Q,Z,U,G)=>{u([ft+.5,Q,ft+1.5,Z],U,G,A),u([ft,Q+.4,ft+1.4,Z-.4],U+.4,G-.4,M)};{let ft=Je.wardrobe.rect,Q=Je.wardrobe.h,[Z,U,G,it]=ft,q=(U+it)/2;B(ft,Q),u([Z+1.5,U+1,G,it-1],9,Q-2.5,M),P(Z+.3,U+4,q,35,Q-6),P(Z+.3,q,it-4,35,Q-6),P(Z+.3,U+4,it-4,12,32),u([Z,U+4,Z+1.5,it-4],32,34,$);for(let et of[-1,1])O(Z,98,q+et*6),O(Z,22,q+et*26)}{let ft=Je.chest.rect,Q=Je.chest.h,[Z,U,G,it]=ft,q=(U+it)/2;B(ft,Q),u([Z+1.5,U+1,G,it-1],9,Q-2.5,M);for(let[tt,kt]of[[U+4,q],[q,it-4]])for(let[Pt,It]of[[31,55],[55,Q-4]])P(Z+.3,tt,kt,Pt,It),O(Z,(Pt+It)/2,(tt+kt)/2);P(Z+.3,U+4,it-4,11,28),u([Z,U+4,Z+1.5,it-4],28,30,$);for(let tt of[-1,1])O(Z,19,q+tt*28);let et=104,lt=new be;lt.moveTo(-et/2,0),lt.lineTo(et/2,0),lt.lineTo(et/2,62),lt.bezierCurveTo(et/2-14,74,34,62,24,72),lt.bezierCurveTo(12,84,-12,84,-24,72),lt.bezierCurveTo(-34,62,-et/2+14,74,-et/2,62),h(new Ue(lt,{depth:1.8,bevelEnabled:!1,curveSegments:20}).rotateY(-Math.PI/2),M,G-3,Q,q).userData.keep=!0;let gt=new Li(1,48).scale(17,23,1).rotateY(-Math.PI/2);h(gt,a(11450818,{roughness:.08,metalness:.35}),G-5,Q+40,q);let xt=[15316899,15785082,12034012,9422746,15986664,14252175];for(let tt of[-1,1]){u([G-18,q+tt*(et/2)-.8,G-4,q+tt*(et/2)+.8],Q,Q+60,M);for(let kt of[16,34,50]){h(new _e(13,13,1.4,20,1,!1,tt>0?Math.PI:-Math.PI/2,Math.PI/2),M,G-5,Q+kt,q+tt*(et/2-1));for(let Pt=0;Pt<2;Pt++){let It=7+o()*5;f(1.5,1.6,It,a(xt[Math.floor(o()*6)],{roughness:.4}),G-8-Pt*3,Q+kt+.7,q+tt*(et/2-4-Pt*3))}}}for(let[tt,kt]of[[-34,15255245],[4,2763310],[30,15044533]])u([G-28,q+tt-8,G-16,q+tt+8],Q,Q+7,a(kt),1)}{let ft=Je.shelf.rect,Q=Je.shelf.h,[Z,U,G,it]=ft;B(ft,Q),u([G-1.5,U,G,it],9,Q-2,M);for(let et of[U,it-1.8])u([Z,et,G,et+1.8],6,Q-2,M);for(let et of[30,62,84,106])u([Z+1,U,G,it],et-2,et,M);P(Z+.3,U+4,it-4,10,27);for(let et of[-1,1])O(Z,18,(U+it)/2+et*20);u([Z+5,U+5,G-4,U+36],30,52,a(2068374),2),u([Z+5,U+40,G-4,it-5],30,52,a(9083445),2);for(let et=0;et<13;et++){let lt=12+o()*7;u([G-22,U+6+et*3.4,G-4,U+9+et*3.4],62,62+lt,a([6000442,13589068,4157360,15058250,14253992][et%5]))}[[84,15380934,12],[84,15786692,40],[106,15770938,10],[106,6268632,38],[106,13208122,56]].forEach(([et,lt,gt])=>u([G-28,U+gt,G-6,U+gt+15],et,et+12,a(lt),1.5));let q=new ve;q.position.set(Z+20,Q,(U+it)/2),q.rotation.y=-.3,l.add(q),u([-1.5,-36,1.5,36],4,47,b,1,q),u([-7,-12,7,12],0,1,b,0,q),u([-1,-3,1,3],1,5,b,0,q),u([-1.8,-34.5,-1.5,34.5],6,45.5,a(723984,{roughness:.12}),0,q)}{let{rect:[ft,Q,Z,U],h:G}=Je.trolley;for(let it of[ft,Z-2])for(let q of[Q,U-2])u([it,q,it+2,q+2],.3,G,z);for(let it of[10,38,66]){u([ft+1,Q+1,Z-1,U-1],it,it+1.5,M);for(let q of[Q+1,U-2.4])u([ft+1,q,Z-1,q+1.4],it,it+10,M);for(let q of[ft+1,Z-2.4])u([q,Q+1,q+1.4,U-1],it,it+10,M)}u([ft+6,Q+5,Z-6,U-6],11.5,26,a(14197705),1),u([ft+6,Q+5,Z-6,U-6],39.5,52,a(14276826),1),[[15311807,9,9],[10121144,20,12],[15326411,13,22]].forEach(([it,q,et])=>h(new Me(6,18,14),a(it,{roughness:1}),ft+q,74,Q+et))}{let ft=c(qe(256,420,(xt,tt,kt)=>{xt.fillStyle="#a2a4a6",xt.fillRect(0,0,tt,kt);for(let Pt=0;Pt<700;Pt++)xt.fillStyle=Pt%2?"rgba(200,202,204,.13)":"rgba(112,115,119,.12)",xt.beginPath(),xt.ellipse(o()*tt,o()*kt,6+o()*14,3+o()*6,o()*3,0,7),xt.fill()}),{roughness:1});u(Je.rug,.4,3,ft,1.2);let{x:Q,ys:Z,a:U,h:G}=Je.tables,it=U/2,q=c(qe(256,256,xt=>{xt.fillStyle="#d9c3a4",xt.fillRect(0,0,256,256),xt.strokeStyle="rgba(140,110,78,.4)",xt.lineWidth=1.6;for(let tt=5;tt<128;tt+=6)xt.beginPath(),xt.arc(128,128,tt,0,7),xt.stroke()}));Z.forEach((xt,tt)=>{u([Q-it,xt-it,Q+it,xt+it],G-1.8,G,b),u([Q-it,xt-it,Q+it,xt+it],3,4.8,b);for(let Pt of[-1,1])u([Q-it,xt+Pt*(it-.9)-.9,Q+it,xt+Pt*(it-.9)+.9],3,G,b);let kt=tt?xt+it:xt-it;for(let Pt=0;Pt<9;Pt++)u([Q-it+1+Pt*5,kt-.7,Q-it+4+Pt*5,kt+.7],3.5,G-2,z);f(20,20,.7,q,Q,G,xt)});let et=Z[0]-2,lt=[10230847,13187688,11740238];f(3.4,2.8,15,a(14674670,{transparent:!0,opacity:.45,roughness:.1,depthWrite:!1}),Q,G+.7,et).castShadow=!1;for(let xt=0;xt<7;xt++){let tt=xt?6:0,kt=xt*1.047,Pt=Q+Math.cos(kt)*tt,It=et+Math.sin(kt)*tt,Ft=G+(xt?24:27);p([Q,G+3,et],[Pt,Ft,It],.3,a(5143109)),h(new Ar(4,1),a(lt[xt%3],{roughness:.9,flatShading:!0}),Pt,Ft,It)}let gt=c(qe(64,64,xt=>{xt.fillStyle="#f0ead9",xt.fillRect(0,0,64,64);for(let tt=0;tt<26;tt++){xt.fillStyle=["#2f62b5","#c23a3a","#2f9c77"][tt%3];let kt=tt*2.4,Pt=6+tt;xt.fillRect(29+Math.cos(kt)*Pt,29+Math.sin(kt)*Pt,6,6)}}));f(5.5,5.5,1.4,gt,Q,G+.7,Z[1])}let L={};{let ft=c(qe(512,128,(lt,gt,xt)=>{lt.fillStyle="#efe6e6",lt.fillRect(0,0,gt,xt);for(let tt=0;tt<15;tt++){let kt=18+tt*34,Pt=26+tt%3*36;if(lt.fillStyle=["#eba9b8","#cfe3dc","#f0d9b5"][tt%3],tt%3){lt.beginPath();for(let It=0;It<10;It++){let Ft=It*Math.PI/5,$t=It%2?4:9;lt.lineTo(kt+Math.sin(Ft)*$t,Pt-Math.cos(Ft)*$t)}lt.fill()}else lt.beginPath(),lt.moveTo(kt,Pt-12),lt.quadraticCurveTo(kt+4,Pt+2,kt+15,Pt+10),lt.lineTo(kt-15,Pt+10),lt.quadraticCurveTo(kt-4,Pt+2,kt,Pt-12),lt.fill()}}));m(Je.blind,I,1,ft,R);let{y:Q,z:Z,r:U}=Je.clock,G=a(13214285,{roughness:.3,metalness:.5}),it=c(qe(256,256,lt=>{for(let gt=0;gt<16;gt++)lt.fillStyle=gt%2?"#e3bcc0":"#f4efee",lt.fillRect(gt*16,0,16,256);lt.fillStyle="#a8843a",lt.font="600 26px system-ui, sans-serif",lt.textAlign="center",lt.textBaseline="middle";for(let gt=1;gt<=12;gt++)lt.fillText(gt,128+Math.sin(gt*Math.PI/6)*100,128-Math.cos(gt*Math.PI/6)*100)}));h(new Li(U-.6,48).rotateY(Math.PI/2),it,v+2.4,Z,Q).castShadow=!1,h(new _e(U,U,1.8,48).rotateZ(Math.PI/2),G,v+1.4,Z,Q),h(new gn(U,.9,10,56).rotateY(Math.PI/2),G,v+2.4,Z,Q);for(let[lt,gt]of[["h",8],["m",12.5]])L[lt]=h(new _e(.35,.35,gt,8).translate(0,gt/2,0),G,v+3,Z,Q);let q=Je.poster,et=c(qe(192,264,(lt,gt,xt)=>{lt.fillStyle="#efe3df",lt.fillRect(0,0,gt,xt),lt.fillStyle="#8d8763",lt.fillRect(16,18,gt-32,xt-36),lt.fillStyle="#241f1c";for(let tt=0;tt<150;tt++)lt.beginPath(),lt.ellipse(22+o()*(gt-44),24+o()*(xt-48),4+o()*4,3+o()*3,o()*3,0,7),lt.fill();lt.fillStyle="#e6b6cf",lt.font="700 27px system-ui, sans-serif",lt.textAlign="center",["MORE","AMOUR","AND","BISOUS","PLEASE"].forEach((tt,kt)=>lt.fillText(tt,gt/2,68+kt*38))}));_("w",w,q.y,q.z,q.w,q.h,a(14857908,{roughness:.6}),et,2.5);for(let[lt,gt]of Je.switches)u([lt,x-1.6,gt,x-.4],101,109,M)}let D=new ve;D.userData.tap=["lamp","panele_pn"],i.add(D);let E=new he({color:15329510,roughness:.5,emissive:0});for(let[ft,Q]of Je.tiles.cells){let{x:Z,z:U,a:G}=Je.tiles;u([Z+ft*G+.15,x-2.4,Z+(ft+1)*G-.15,x-.5],U+Q*G+.15,U+(Q+1)*G-.15,E,.4,D).castShadow=!1}u([Je.tiles.x+1,x-2.4,Je.tiles.x+7,x-.5],Je.tiles.z-4,Je.tiles.z,M);let{x:k,y:Y,r:S,top:C,bottom:N}=Je.lamp,H=new ve,F=a(15132650,{roughness:.5,side:Ee,flatShading:!0}),W=a(11777209,{roughness:.5,side:Ee,flatShading:!0});{i.add(H),H.userData.tap=["room","pokoj_pn"];let ft=14,Q=4,Z=(it,q)=>{let et=(it+q%2/2)/ft*Math.PI*2;return[Math.cos(et)*S,N+(C-N)*q/Q,Math.sin(et)*S]},U=[],G=[];for(let it=0;it<Q;it++)for(let q=0;q<ft;q++){let et=it%2;U.push(...Z(q,it),...Z(q+et,it+1),...Z(q+1,it)),G.push(...Z(q,it+1),...Z(q+1,it+1),...Z(q+1-et,it))}for(let[it,q]of[[U,F],[G,W]]){let et=new ke;et.setAttribute("position",new de(it,3)),et.computeVertexNormals(),h(et,q,k,0,Y,H)}f(4,4,7,M,k,e-7.5,Y,H).castShadow=!1,p([k,C-12,Y],[k,e-5,Y],.4,M,H).castShadow=!1}let j=new he({color:16052974,roughness:.4,emissive:0}),ut=N+13;h(new Me(4.5,20,14),j,k,ut,Y,H).castShadow=!1;let pt={bulb:Zn(i,k,ut,Y),on:!1,rgb:[255,255,255],power:0},mt={bulb:Zn(i,Je.tiles.x+28,Je.tiles.z+22,x-16),on:!1,rgb:[255,255,255],power:0},Mt=(ft,Q,Z,U,G,it)=>{Object.assign(ft,{on:U,rgb:G,power:Z*(.3+.7*it)}),ft.bulb.set(U,G,ft.power),Q.emissive.setRGB(...G.map(et=>et/255),pe),Q.emissiveIntensity=U?.4+.6*it:0;let q=[pt,mt].reduce((et,lt)=>et+(lt.on?lt.power:0),0);T(q?n.eye("pokoj_pn",q*Je.lamp.adapt):1,Vi([pt,mt],.006),[s])};return{setTime(ft,Q){L.m.rotation.x=-Q*Math.PI/30,L.h.rotation.x=-(ft%12+Q/60)*Math.PI/6},refreshShadows(){pt.bulb.refresh(),mt.bulb.refresh()},setCeiling(ft,Q,Z=1){Mt(pt,j,Je.lamp.power,ft,Q,Z)},setTiles(ft,Q,Z=1){Mt(mt,E,Je.tiles.power,ft,Q,Z)}}}function q0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=77,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:h,box:u,cyl:f,rod:p,prism:d,picture:_,blind:m,pixelClock:g,starBase:y,paintWalls:T,respond:v}=jn({root:i,mat:t,wallHeight:e,room:"pokoj_pd"}),[I,w,x,M]=ln.room,$=a(15526630,{roughness:.5}),b=a(5592410,{roughness:.6}),R=a(3618362,{roughness:.6}),z=a(1579292,{roughness:.5}),O=a(11117723,{roughness:.35,metalness:.4}),B=a(13181995,{roughness:.8}),A=a(2377375,{roughness:.8});T(ln.walls);let P={},L=new mi(new Uint8Array([214,212,207,255]),1,1);L.colorSpace=pe,L.needsUpdate=!0;let D=(Z,U)=>(P[Z]={material:c(L,U)}).material,E=I+.8,k=E+ln.depth;for(let[Z,[U,G]]of ln.shelves.entries()){let it=ln.corner.h,q=(U+G)/2;u([E,U,E+1.5,G],2,it-2,R);for(let lt of[U,G-1.8])u([E,lt,k-1.5,lt+1.8],.3,it-2,b);u([E,U-.4,k+.8,G+.4],it-2.5,it,b);let et=[42,78,122,155];for(let lt of et)u([E,U+1,k-2,G-1],lt-2,lt,b);u([k-2,U+.4,k,G-.4],2,40,$),u([k,q-15,k+2.4,q+15],30,36,R),et.forEach((lt,gt)=>{let xt=U+5;for(;xt<G-8;){let tt=Z?2+o()*2:5+o()*7,kt=Z?16+o()*8:5+o()*13;u([E+6,xt,E+(Z?20:17+o()*9),xt+tt],lt,lt+kt,a((Z?[2303534,13059901,15328474,3112847,14197306,3495055]:[7303799,5016133,9067062,3895216,14251823,12172480])[Math.floor(o()*6)])),xt+=tt+(Z?.3:2+o()*6),Z&&o()<.07*(gt+1)&&(xt+=9)}})}let Y,S=(Z,U,G,it,q,et,lt)=>{let gt=(U+G)/2,xt=(q-it)/et;for(let[tt,kt]of[[U,gt],[gt,G]])for(let Pt=0;Pt<et;Pt++)u([tt+.3,lt,kt-.3,lt+1.8],it+Pt*xt+.35,it+(Pt+1)*xt-.35,$,0,Z)},C=(Z,U,G)=>{let it=new ve;return it.position.set(Z,0,U),it.rotation.y=G,l.add(it),it};{let{y0:Z,y1:U,h:G}=ln.chest,it=(Z+U)/2,q=(U-Z)/2;u([E,Z,k-2,U],.3,G-2.5,R),u([E,Z,k+.8,U],G-2.5,G,b);let et=C(k-2,it,Math.PI/2);S(et,-q,q,2,G-3,3,0);for(let xt of[-1,1])u([xt*4-3.4,1.8,xt*4+3.4,4],61,93,R,0,et);let lt=E+14,gt=ln.tv;u([lt-2,it-gt.w/2,lt+1.6,it+gt.w/2],G+5,G+5+gt.h,z,1),u([lt-9,it-22,lt+11,it+22],G,G+1.2,z),u([lt-1.5,it-5,lt+1,it+5],G+1,G+6,z),u([lt+1.6,it-gt.w/2+3,lt+1.8,it+gt.w/2-3],G+9,G+2+gt.h,a(723984,{roughness:.1})),Y=g(k-9,G,it+2)}{let{x:Z,y:U,d:G,h:it}=ln.corner,q=I+.8,et=w+.8,lt=q+G,gt=[[q,et],[Z,et],[Z,et+G],[lt,U],[q,U]];d(gt,.3,it-2.5,R),d(gt.map(([Yt,Qt])=>[Yt+(Yt>q?.8:0),Qt]),it-2.5,it,b);let xt=lt,tt=U,kt=Z,Pt=et+G,It=Math.hypot(kt-xt,Pt-tt),Ft=C((xt+kt)/2,(tt+Pt)/2,Math.atan2(tt-Pt,kt-xt));S(Ft,-It/2+.6,It/2-.6,2,it-3,5,0);for(let Yt of[-1,1])u([Yt*4-3.4,1.8,Yt*4+3.4,4],62,93,R,0,Ft);let $t=(Yt,Qt,rt,V,ot,X)=>{let K=new ze(Qt,ot-V,24,1),dt=K.attributes.position;for(let ct=0;ct<dt.count;ct++)dt.setZ(ct,X(dt.getX(ct)+rt));K.computeVertexNormals();let ht=h(K,D(Yt,{alphaTest:.5,roughness:.9}),rt,(V+ot)/2,0,Ft);ht.castShadow=!1,ht.visible=!1,P[Yt].mesh=ht};$t("szalik",26,-It/2+21.5,104,194,()=>2.4),$t("koszulka",68,20,90,194,Yt=>2.6+3*Math.max(0,Math.cos((Yt-18)/30*Math.PI/2)))}{let{rect:[Z,U,G,it],h:q}=ln.desk;u([Z,U,G,it],q-2.5,q,z,1);for(let $t of[Z+14,G-14])u([$t-3.5,U+2,$t+3.5,it-2],.4,3.5,z),u([$t-4,U+22,$t+4,U+30],3,q-2,z);let et=Z+76;u([et-31,U+14,et+31,U+17],q+5,q+38,z,.8),u([et-30,U+17,et+30,U+17.3],q+6.5,q+37,a(789777,{roughness:.12})),u([et-12,U+6,et+12,U+24],q,q+1,R),u([et-2.5,U+12,et+2.5,U+15],q+1,q+12,R);let lt=a(4869460,{roughness:.4,metalness:.25}),gt=Z+25,xt=U+15,tt=q+2.4,kt=($t,Yt=.75)=>new hn({color:new ae().setHSL($t*.83,.9,.5).multiplyScalar(Yt)});u([gt-15,xt+1,gt+15,xt+23],q,tt,z,.8),u([gt-17.7,xt,gt+17.7,xt+25.9],tt,tt+2.2,lt,.7);for(let $t=0;$t<15;$t++){let Yt=gt-16+$t*2.15,Qt=kt($t/14);u([Yt,xt+6.2,Yt+2.1,xt+16.6],tt+2.2,tt+2.35,Qt).castShadow=!1;for(let rt=0;rt<5;rt++)u([Yt+.25,xt+6.4+rt*2.05,Yt+1.85,xt+8+rt*2.05],tt+2.35,tt+2.7,z);u([gt-17+$t*2.27,xt+25.7,gt-14.8+$t*2.27,xt+26.2],tt+.3,tt+1,kt($t/14,1)).castShadow=!1}u([gt-6,xt+17.8,gt+5,xt+24.4],tt+2.2,tt+2.35,a(3685185,{roughness:.3}));let Pt=new ve;Pt.position.set(gt,tt+2,xt+2.4),Pt.rotation.x=-.32,l.add(Pt);for(let[$t,Yt,Qt,rt,V]of[[35.4,23,.8,0,lt],[34.6,20.6,.2,.45,a(1316895,{roughness:.12})]])h(new Ce($t,Yt,Qt),V,0,12,rt,Pt);u([et-25,U+30,et+18,U+44],q,q+2.4,a(2368810),.8);for(let $t=0;$t<4;$t++)for(let Yt=0;Yt<14;Yt++)u([et-24+Yt*2.95,U+31+$t*3.1,et-21.6+Yt*2.95,U+33.5+$t*3.1],q+2.4,q+3,R);u([G-28,U+27,G-1,U+57],q,q+.4,B,0),u([G-27.2,U+27.8,G-1.8,U+56.2],q+.1,q+.6,a(2302246,{roughness:1})),h(new Me(1,16,10).scale(3,1.8,5),R,G-14,q+1.6,U+41);let It=Z+6,Ft=U+8;p([It,q,Ft],[It,q+52,Ft],1,z),p([It,q+52,Ft],[It+6,q+78,Ft+12],1,z),p([It+6,q+78,Ft+12],[It+20,q+74,Ft+34],1.4,z)}{let{x:Z,y:U}=ln.chair,G=a(1908001,{roughness:.4});y(Z,U,z,R,32),u([Z-26,U-26,Z+26,U+22],42,52,G,4);for(let q of[-1,1])u([Z+q*31-3.5,U-14,Z+q*31+3.5,U+12],64,67,z,1.2),p([Z+q*26,47,U],[Z+q*31,64,U],1.6,z);let it=q=>new be([[-18,0],[18,0],[25,26],[25,46],[16,58],[15,78],[9,84],[-9,84],[-15,78],[-16,58],[-25,46],[-25,26]].map(([et,lt])=>new Ut(et*q,42+(lt-42)*q)));for(let[q,et,lt,gt]of[[1,5,$,1.5],[.955,8,G,0]]){let xt=h(new Ue(it(q),{depth:et,bevelEnabled:!1}),lt,Z,48,U+19+gt);xt.rotation.x=.16}}{let{xs:Z,z:U,w:G,h:it}=ln.posters;Z.forEach((q,et)=>_("s",w,q,U,G,it,$,D(`plakat_${et+1}`,{roughness:.6}),.2));for(let[q,et]of ln.switches)u([q,w+.4,et,w+1.6],110,118,$)}{let[Z,U,G,it]=ln.sofa,q=a(10397101,{roughness:1}),et=7;for(let[gt,xt]of[[U,U+et],[it-et,it]])u([Z,gt,G-8,xt],1,60,q,3);u([Z+5,U+et,G-4,it-et],3,43,q,3);let lt=(it-U-2*et)/3;for(let gt=0;gt<3;gt++)for(let[xt,tt,kt]of[[43,60,0],[59,77,3]])u([G-24+kt,U+et+gt*lt,G-5,U+et+(gt+1)*lt],xt,tt,q,4);u([G-7,U+6,G-1,it-3],3,78,q,2),u([Z+3.5,U+et+2,G-22,it-et-1],30,45,a(3816769,{roughness:1}),2.5)}{let{y:Z,z:U,w:G,h:it}=ln.graffiti;_("w",x,Z,U,G,it,$,D("obraz",{roughness:.35}),.2)}{let Z=c(qe(256,256,xt=>{xt.fillStyle="#1c1c1f",xt.fillRect(0,0,256,256);for(let tt=0;tt<3e3;tt++)xt.fillStyle=tt%2?"rgba(70,70,76,.28)":"rgba(0,0,0,.3)",xt.fillRect(o()*256,o()*256,2,5)}),{roughness:1});f(ln.rug.r,ln.rug.r,2.6,Z,ln.rug.x,.4,ln.rug.y);let{x:U,y:G,a:it,h:q}=ln.table,et=it/2,lt=1.1;u([U-et,G-et,U+et,G+et],q-2.5,q,a(2303533,{roughness:.35}));for(let xt of[-1,1]){for(let tt of[-1,1])u([U+xt*(et-lt)-lt,G+tt*(et-lt)-lt,U+xt*(et-lt)+lt,G+tt*(et-lt)+lt],3,q-2,z);u([U-et,G+xt*(et-lt)-lt,U+et,G+xt*(et-lt)+lt],3,5,z),u([U+xt*(et-lt)-lt,G-et,U+xt*(et-lt)+lt,G+et],3,5,z)}let gt=c(qe(512,512,xt=>{xt.clearRect(0,0,512,512),xt.lineWidth=4;for(let tt=0;tt<150;tt++){let kt=o()*6.283,Pt=kt+.5+o()*1.3,It=60+o()*185,Ft=40+o()*205;xt.strokeStyle=tt%3?"#cbb8a6":"#efe8df",xt.beginPath(),xt.moveTo(256+Math.cos(kt)*It,256+Math.sin(kt)*It),xt.quadraticCurveTo(256+Math.cos((kt+Pt)/2)*235,256+Math.sin((kt+Pt)/2)*235,256+Math.cos(Pt)*Ft,256+Math.sin(Pt)*Ft),xt.stroke()}for(let tt of[40,120,190,246])xt.beginPath(),xt.arc(256,256,tt,0,7),xt.stroke()}),{alphaTest:.4,side:Ee});h(new Li(21,48).rotateX(-Math.PI/2),gt,U,q+.5,G).castShadow=!1,h(new _e(11.5,9.5,32,28,1,!0),a(2237223,{side:Ee}),ln.basket.x,16.4,ln.basket.y),m(ln.blind,M,-1,a(4880299,{roughness:1}),O)}let N=new ve;N.userData.tap=["lamp","pasek_pd"],i.add(N);let H=new he({color:15132392,roughness:.6,emissive:0});{let{x:Z,y:U}=ln.strip,G=e-.4,it=h(new Ce(1.6,G,2.6),H,Z,G/2+.2,U,N);it.rotation.y=Math.PI/4,it.castShadow=!1,h(new Ce(20,G,20),Oi,Z-7,G/2+.2,U-7,N).castShadow=!1}let F=ln.lamp,W=new ve;W.userData.tap=["room","pokoj_pd"],i.add(W);let j=new he({color:16052714,roughness:.4,emissive:0});{let Z=a(10719352,{roughness:.4,metalness:.35}),U=[];U.push(f(8,8,3.5,Z,F.x,e-4,F.y,W),p([F.x,F.z+34,F.y],[F.x,e-3,F.y],.5,O,W)),U.push(f(7.5,9,13,Z,F.x,F.z+20,F.y,W));for(let it=0;it<4;it++)U.push(h(new gn(8.6,.8,8,32).rotateX(Math.PI/2),Z,F.x,F.z+22+it*3,F.y,W));let G=[[0,-16],[7,-14.5],[12.5,-10],[15.5,-3],[15.5,3],[12.5,10],[9.5,15],[8.5,21]].map(it=>new Ut(...it));U.push(h(new Ni(new Us(G).getPoints(36),40),new he({color:15265778,transparent:!0,opacity:.28,roughness:.05,side:Ee,depthWrite:!1}),F.x,F.z,F.y,W));for(let it=0;it<26;it++){let q=()=>{let gt=o()*6.283,xt=o()*2-1,tt=11*Math.sqrt(1-xt*xt);return[F.x+Math.cos(gt)*tt,F.z+xt*11,F.y+Math.sin(gt)*tt]},et=q(),lt=q();U.push(p(et,et.map((gt,xt)=>gt+(lt[xt]-gt)*.45),.13,O,W))}U.push(h(new Me(5,20,16),j,F.x,F.z,F.y,W));for(let it of U)it.castShadow=!1}let ut={bulb:Zn(i,F.x,F.z,F.y),on:!1,rgb:[255,255,255],power:0},pt={bulb:Zn(i,ln.strip.x-13,e/2,ln.strip.y-13),on:!1,rgb:[255,255,255],power:0},mt=(Z,U,G,it,q,et)=>{Object.assign(Z,{on:it,rgb:q,power:G*(.3+.7*et)}),Z.bulb.set(it,q,Z.power),U.emissive.setRGB(...q.map(lt=>lt/255),pe),U.emissiveIntensity=it?.4+.6*et:0,Mt()},Mt=()=>{let Z=[ut,pt].reduce((U,G)=>U+(G.on?G.power:0),0);v(Z?n.eye("pokoj_pd",Z*F.adapt):1,Vi([ut,pt],.004),[s])},ft=null,Q=Z=>{ft?.image.height!==Z?.length&&(ft?.dispose(),ft=Z&&new mi(new Uint8Array(Z.length*4),1,Z.length),ft&&(ft.colorSpace=pe,ft.magFilter=ft.minFilter=bn),!H.emissiveMap!=!ft&&(H.needsUpdate=!0),H.emissiveMap=ft),H.color.set(Z?2763308:15132392),Z&&(Z.forEach((U,G)=>ft.image.data.set([...U,255],G*4)),ft.needsUpdate=!0)};return{setTime:Y,setPicture(Z,U){let{material:G,mesh:it}=P[Z];G.map=G.emissiveMap=U,it&&(it.visible=!0)},refreshShadows(){ut.bulb.refresh(),pt.bulb.refresh()},setCeiling(Z,U,G=1){mt(ut,j,F.power,Z,U,G)},adapt:Mt,setStrip(Z,U,G=1){Q(null),mt(pt,H,ln.strip.power,Z,U,G)},setLeds(Z){pt.on||mt(pt,H,ln.strip.power,!0,[255,255,255],1),Q(Z),H.emissive.set(16777215),H.emissiveIntensity=1;let U=[0,1,2].map(it=>Z.reduce((q,et)=>q+et[it],0)/Z.length),G=Math.max(...U);pt.rgb=G?U.map(it=>it*255/G):[0,0,0],pt.power=ln.strip.power*Math.min(1,G/128),pt.bulb.tint(pt.rgb,pt.power),Mt()}}}function Y0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=53,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,tub:h,box:u,cyl:f,rod:p,paintWalls:d,respond:_,isLamp:m}=jn({root:i,mat:t,wallHeight:e,room:"lazienka"}),[g,y,T,v]=qn.room,I=l(16118767,{roughness:.2}),w=l(15855596,{roughness:.3}),x=l(13027789,{roughness:.25,metalness:.3}),M=l(13672524,{roughness:.3,metalness:.25}),$=l(1842206,{roughness:.5}),b=l(13673062,{roughness:.6}),R=({base:S,joint:C,vein:N,waves:H})=>{let F=a(qe(1080,1620,(W,j,ut)=>{let pt=j/2,mt=ut/9;for(let Mt=0;Mt<2;Mt++)for(let ft=0;ft<9;ft++){let Q=Mt*pt,Z=ft*mt;W.save(),W.beginPath(),W.rect(Q,Z,pt,mt),W.clip(),W.fillStyle=S,W.fillRect(Q,Z,pt,mt);for(let U=0;U<10;U++){W.save(),W.translate(Q+o()*pt,Z+o()*mt),W.scale(pt*(.1+o()*.2),mt*(.2+o()*.4));let G=W.createRadialGradient(0,0,0,0,0,1),it=o()<.5?"60,50,46":"255,250,244";G.addColorStop(0,`rgba(${it},.05)`),G.addColorStop(1,`rgba(${it},0)`),W.fillStyle=G,W.fillRect(-1,-1,2,2),W.restore()}for(let U=0;U<N.n;U++){let G=Q+o()*pt,it=Z+o()*mt;W.strokeStyle=U%5?N.color:N.warm,W.lineWidth=.8+o()*1.6,W.beginPath(),W.moveTo(G,it);for(let q=0;q<7;q++)G+=8+o()*22,it+=o()*44-20,W.lineTo(G,it);W.stroke()}if(H)for(let U=0;U<8;U++){let G=Q+o()*pt,it=Z+mt*(.3+o()*.6);W.strokeStyle="rgba(120,112,106,.2)",W.lineWidth=4,W.beginPath(),W.moveTo(G-34,it+34),W.lineTo(G,it),W.lineTo(G+34,it+34),W.stroke()}W.restore()}W.fillStyle=C;for(let Mt=0;Mt<=9;Mt++)W.fillRect(0,Mt*mt-1.5,j,3);for(let Mt=0;Mt<=2;Mt++)W.fillRect(Mt*pt-1.5,0,3,ut)}),{roughness:.35,side:Ee});return F.map.wrapS=F.map.wrapT=Pn,F.userData={w:180,h:270},F},z={base:"#dedad5",joint:"#8d857d",vein:{n:2,color:"rgba(255,255,255,.5)",warm:"rgba(170,160,150,.35)"}},O=R(z),B=R({...z,waves:!0}),A=R({base:"#635957",joint:"#3d3634",vein:{n:7,color:"rgba(214,206,202,.42)",warm:"rgba(196,142,104,.55)"}});d(qn.walls.map(S=>({...S,tile:S.dark?A:S.n==="w"?B:O})));let P=l(9069895,{roughness:.25}),L=qn.band;for(let{n:S,at:C,span:[N,H],open:F}of qn.walls)for(let[W,j]of F&&!F[3]?[[N,F[0]-6],[F[1]+6,H]]:[[N,H]]){let ut=S==="s"||S==="e"?[C+.3,C+.9]:[C-.9,C-.3];u(S==="s"||S==="n"?[W,ut[0],j,ut[1]]:[ut[0],W,ut[1],j],L,L+2,P).castShadow=!1}let D=(S,C,N)=>{let H=u(S,C,N,O),{position:F,uv:W,normal:j}=H.geometry.attributes;for(let ut=0;ut<F.count;ut++)W.setXY(ut,((Math.abs(j.getX(ut))>.5?F.getZ(ut):F.getX(ut))+30)/180,(Math.abs(j.getY(ut))>.5?F.getZ(ut)+14:F.getY(ut)+(N-C)/2)/270);return H};{let{rect:[S,C,N,H],h:F}=qn.bath,W=[S,C,N,H];D([S,H-3,T-.5,H-.8],.3,F-3.4),D([N,C,T-.5,H-3],.3,F-2),h(W,6,F,17,6,9,I),f(3,3,.8,x,N-34,17,(C+H)/2);let j=c(new _e(3.4,3.4,1,24).rotateZ(Math.PI/2),x,S+6.4,F-11,(C+H)/2);j.castShadow=!1;let{x:ut,shower:pt,z:mt}=qn.mixer;u([ut-14,y+3,ut+14,y+8],mt-2.5,mt+2.5,M,.8);for(let ft of[-1,1])u([ut+ft*9-3,y+.5,ut+ft*9+3,y+4],mt-3,mt+3,M);u([ut-2,y+7,ut+2,y+19],mt-4.6,mt-2.6,M),u([pt-2,y+.5,pt+2,y+5],mt+4,mt+9,M),p([pt,mt-2,y+6],[pt,mt+20,y+9],1.1,M),u([pt-3,y+7,pt+3,y+11],mt+18,mt+27,M,1);let Mt=[[pt,mt-2,y+6],[pt-3,mt-26,y+14],[pt+2,F-34,y+26],[pt+15,F-33,y+28],[ut-4,mt-28,y+13],[ut-3,mt-3,y+6]];c(new Tn(new Fn(Mt.map(ft=>new at(...ft))),48,.7,8),M)}{let{rect:[S,C,N,H],bottom:F,top:W}=qn.vanity,j=(C+H)/2,ut=a(qe(256,256,Q=>{Q.fillStyle="#8f8a84",Q.fillRect(0,0,256,256);for(let Z=0;Z<400;Z++)Q.fillStyle=Z%2?"rgba(200,195,188,.12)":"rgba(70,64,58,.12)",Q.beginPath(),Q.ellipse(o()*256,o()*256,3+o()*16,2+o()*9,o()*3,0,7),Q.fill()}),{roughness:.7});u([S+2,C,N,H],F,W-3,ut),u([S-.5,C-.5,N,H+.5],W-3,W,ut);let pt=(F+W-3)/2;for(let[Q,Z]of[[F,pt-.4],[pt+.4,W-3.4]]){u([S,C+.3,S+2,H-.3],Q,Z,w);let U=Z-7;p([S-3,U,j-13],[S-3,U,j+13],.7,x);for(let G of[-12,12])u([S-3,j+G-1,S,j+G+1],U-.7,U+.7,x)}h([S+4,j-25,S+38,j+25],W,W+14,W+3,1.6,9,I),f(3,3,1,x,S+22,W+3,j),u([N-7,j-2.2,N-2.6,j+2.2],W,W+29,M,.4),u([N-20,j-2,N-3,j+2],W+21,W+23.4,M,.4),u([N-9,j-2,N-3,j+2],W+29.6,W+31,M,.4);let mt=H-9,Mt=N-14;f(4,4,12,l(12163682,{roughness:.2,transparent:!0,opacity:.85}),Mt,W,mt),f(1.4,2.2,3,M,Mt,W+12,mt),p([Mt,W+14,mt],[Mt,W+19,mt],.6,M),p([Mt,W+19,mt],[Mt-6,W+19,mt],.6,M);let ft=qn.mirror;u([T-3,ft.y-ft.w/2,T-.5,ft.y+ft.w/2],ft.z-ft.h/2,ft.z+ft.h/2,x),u([T-3.3,ft.y-ft.w/2+.4,T-3,ft.y+ft.w/2-.4],ft.z-ft.h/2+.4,ft.z+ft.h/2-.4,l(11977416,{roughness:.08}));for(let[Q,Z]of qn.switches)u([T-1.6,Q,T-.4,Z],101,109,w)}{let{rect:[S,C,N,H],h:F}=qn.cistern,{y:W,len:j,width:ut,top:pt}=qn.toilet;D([S,C,N,H],.3,F);for(let U of[C,H])u([N-.5,U-.5,N+.4,U+.5],.3,F,P);u([N-.5,C,N+.4,H],F-.6,F+.3,P),u([N,W-12,N+1,W+12],85,101,w,.4),u([N+1,W-8,N+1.4,W+4],91,95,I),u([N+1,W+4.6,N+1.4,W+8.6],91,95,I);let mt=j*.42,Mt=U=>{let G=new be;return G.moveTo(0,-ut*.46*U),G.lineTo(mt*U,-ut/2*U),G.absellipse(mt*U,0,(j-mt)*U,ut/2*U,-Math.PI/2,Math.PI/2),G.lineTo(0,ut*.46*U),G.closePath(),G},ft=(U,G,it,q)=>c(new Ue(Mt(U),{depth:it-G,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2),q,N+.6,it,W);for(let U=0;U<10;U++){let G=U/9;ft(.55+.43*Math.sin(G*Math.PI/2),9+G*27,12.2+G*27,I)}ft(1,pt-3.4,pt-1.8,w),ft(1.01,pt-1.4,pt+.6,w),f(5.5,5.5,7,l(11022922,{roughness:.3}),S+11,F+.3,W+4),f(5.8,5.8,1.2,M,S+11,F+7.3,W+4);let{x:Q,y:Z}=qn.paper;p([Q,1,Z],[Q,66,Z],.5,M),c(new gn(8,.5,8,28).rotateX(Math.PI/2),M,Q,1.4,Z),c(new gn(6.6,.4,8,28).rotateX(Math.PI/2),M,Q,32,Z),f(5.4,5.4,10,w,Q,2,Z),c(new _e(5.4,5.4,10,28).rotateX(Math.PI/2),w,Q+4,56,Z)}{let{rect:[S,C,N,H],h:F}=qn.rack;for(let Z of[S,N-2.4])for(let U of[C,H-2.4])u([Z,U,Z+2.4,U+2.4],.3,F,b);for(let Z of[14,46,F-2]){for(let U of[C+.4,H-2])u([S,U,N,U+1.6],Z-2.6,Z,b);for(let U=0;U<6;U++)u([S+1+U*5.2,C,S+4.4+U*5.2,H],Z,Z+1.4,b)}u([S+4,C+5,N-4,H-5],15.4,34,w,1);let W=(S+N)/2,j=(C+H)/2,ut=[];f(6.5,5,11,$,W,F-.6,j);for(let Z=0;Z<70;Z++){let U=o()*6.283,G=5+o()*17,it=30+o()*26,q=(et,lt)=>new at(Math.max(g+2-W,Math.cos(U)*G*et),lt*it,Math.sin(U)*G*et);ut.push(new Tn(new Fn([q(.12,0),q(.3,.55),q(1,1-G/90)]),6,.32,4))}c(Wi(ut),l(5929541,{roughness:.9}),W,F+9,j);let[pt,mt,Mt,ft]=qn.rug,Q=l(1918807,{roughness:1});u(qn.rug,.4,1.8,Q,.5);for(let Z=mt+2.6;Z<ft-1;Z+=4.2)u([pt+1,Z-1.7,Mt-1,Z+1.7],1,3,Q,.95)}{let{rect:[S,C,N,H],h:F,glass:W,column:j}=qn.shower;h([S,C,N,H],.3,F,2.4,4,3,I),f(5,5,.6,x,S+45,2.4,C+45);let ut=l(12572378,{transparent:!0,opacity:.2,roughness:.05,depthWrite:!1});for(let ft of[[N-2.4,C+2,N-1.8,H-2],[S+2,C+1.8,N-2,C+2.4]])u(ft,F+1,W,ut).castShadow=!1;for(let[ft,Q]of[[N-2,H-2],[S+1.4,C+2],[N-2,C+2]])u([ft-1.3,Q-1.3,ft+1.3,Q+1.3],F,W,x);let pt=(S+N)/2,mt=(C+H)/2;u([pt-.5,C+1.5,pt+.5,C+2.7],F+1,W,x),u([N-2.7,mt-.5,N-1.5,mt+.5],F+1,W,x);for(let ft of[0,1])u(ft?[N-3,C+1,N-1,H]:[S,C+1,N-1,C+3],F,F+1.6,x);c(new Me(1.8,16,12),x,N-.6,105,C+14),c(new Me(1.8,16,12),x,N-14,105,C+.4);let Mt=v-6;p([j,100,Mt],[j,212,Mt],1.1,x),u([j-14,Mt-2.2,j+14,Mt+2.2],98,102.4,x,1.6);for(let ft of[-8,8])p([j+ft,100,Mt],[j+ft,100,v-.5],1.6,x);c(new Tn(new Fn([[j,211,Mt],[j,219,Mt-5],[j,220,Mt-22],[j,217,Mt-33],[j,207,Mt-36]].map(ft=>new at(...ft))),24,1.1,10),x),f(12,12.5,1.4,x,j,205,Mt-36),p([j,190,Mt],[j,190,v-.5],1,x),p([j-2,124,Mt-3],[j+3,130,Mt-12],1.2,x),c(new _e(5,4.4,2,24).rotateX(1),x,j+3,129,Mt-14)}{let C=g-4,N=l(5583420,{roughness:.7}),H=l(5008198,{roughness:.8});f(5.5,4.6,10,$,C,163,366);for(let F=0;F<6;F++){let W=F*1.05,j=7+F%3*3;c(new Me(1,14,10).scale(6.5,.7,3.6),F%2?N:H,C+Math.cos(W)*4,177+j,366+Math.sin(W)*j).rotation.set(0,-W,.6),p([C,172,366],[C+Math.cos(W)*3,176+j,366+Math.sin(W)*(j-2)],.35,H)}f(5.2,5.2,11,w,C,163,342);for(let F=0;F<9;F++)c(new Ar(2.4,1),F%3?I:H,C+Math.cos(F*2.4)*3.6,163+12.5+F%2*1.5,342+Math.sin(F*2.4)*3.6);for(let F of[323,402]){f(3.8,3.4,6,w,C,163,F);for(let W=0;W<9;W++)p([C,168,F],[C+Math.cos(W*.7)*2.6,176+W%3*2,F+Math.sin(W*.7)*2.6],.5,W%3?l(9404334):H)}}let E=new he({color:16118508,roughness:.4,emissive:0});for(let[S,C]of qn.pendants){let N=[],H=[[4,0],[11,-17],[7.5,-25]];for(let j=0;j<12;j++){let ut=j/12*6.283,pt=([mt,Mt])=>new at(Math.cos(ut)*mt,Mt,Math.sin(ut)*mt);for(let mt=0;mt<2;mt++)N.push(new Tn(new Ns(pt(H[mt]),pt(H[mt+1])),1,.35,5))}for(let[j,ut]of[H[0],H[2]])N.push(new gn(j,.45,6,32).rotateX(Math.PI/2).translate(0,ut,0));let F=216,W=[c(Wi(N),M,S,F,C),f(3,3,9,M,S,F-8,C),p([S,F,C],[S,e-4,C],.5,$),f(6,6,3,$,S,e-4.5,C),c(new Me(4,20,16),E,S,F-14,C)];m(...W)}let k=qn.lamp,Y=Zn(i,k.x,k.z,k.y);return{refreshShadows:Y.refresh,setCeiling(S,C,N=1){let H=k.power*(.3+.7*N);Y.set(S,C,H),E.emissive.setRGB(...C.map(F=>F/255),pe),E.emissiveIntensity=S?.4+.6*N:0,_(S?n.eye("lazienka",H*k.adapt):1,Vi([{on:S,rgb:C,power:H}],.005),[s])}}}function $0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=87,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,box:h,cyl:u,rod:f,paintWalls:p,respond:d,isLamp:_}=jn({root:i,mat:t,wallHeight:e,room:"wiatrolap"}),[m,,g,y]=ni.room,T=l(3421755,{roughness:.6}),v=l(14931656,{roughness:.85}),I=l(13870438,{roughness:.6}),w=l(1710620,{roughness:.6});p(ni.walls);{let{rect:[b,R,z,O],h:B,split:A}=ni.cabinet,{y1:P,h:L,panel:D,rail:[E,k]}=ni.bench;h([b,R,z-2,O-3],.3,B-2,T);for(let S of[.3,A,B-2.2])h([b,R-.4,z+.4,O-2.4],S,S+2.2,I);h([z-2,R+.4,z,O-3],A+2.6,B-2.6,T),h([z-2,R+.4,z,O-3],2.8,A-.4,T),h([z,R+9,z+.4,O-11],16,A-19,l(11124939,{roughness:.08}));for(let[S,C]of[[L,80],[80,114],[114,146],[146,A],[A,B]])h([b+.5,O-3.4,z-.8,O],S+.2,C-.2,v,1.5);let Y=(O+P)/2;h([b,O,z-2,P],.3,L-6,T),h([b,O,z,P+.4],L-6,L-4.4,I),h([b,O,z,P+.4],.3,1.8,I);for(let[S,C]of[[O,Y],[Y,P]]){h([z-2,S+.3,z,C-.3],2.2,L-6.4,T),h([b,S+.15,z+.4,C-.15],L-4.4,L,v,1.6);for(let[N,H]of[[L,86],[86,124],[124,E],[k,D]])h([b,S+.15,b+4,C-.15],N+.2,H-.2,v,1.7)}h([b,O,b+3,P],E,k,I).userData.keep=!0;for(let S=0;S<6;S++){let C=O+9+S*(P-O-18)/5,N=b+3;h([N,C-.8,N+.6,C+.8],E+4,k-3,w),f([N,k-4,C],[N+4.5,k-1,C],.5,w),f([N,E+6,C],[N+3.5,E+7.5,C],.5,w),c(new Me(.9,10,8),w,N+4.5,k-1,C)}}{let{x:b,y:R}=ni.vase,z=[],O=[14865076,12160872];c(new Ni([[0,0],[6.5,0],[8,8],[7.4,20],[5.6,31],[6.2,34]].map(A=>new Ut(...A)),8),l(15855595,{roughness:.4,flatShading:!0,side:Ee}),b,.3,R);let B=[[],[]];for(let A=0;A<11;A++){let P=A*2.4,L=5+A%4*2.6,D=92-A%5*7,E=new at(Math.max(-11,Math.cos(P)*L),D,Math.sin(P)*L),k=new at(0,28,0);z.push(new Tn(new Ns(k,E),1,.3,5));for(let Y=0;Y<26;Y++){let S=.52+.5*Y/26,C=k.clone().lerp(E,S),N=Y*2.4,H=4.6*Math.sin(Math.PI*Math.min(1,(S-.46)/.62))+.8;B[A%3?0:1].push(new Tn(new Ns(C,C.clone().add(new at(Math.cos(N)*H,7,Math.sin(N)*H))),1,.55,4))}}c(Wi(z),l(13085548),b,0,R),B.forEach((A,P)=>c(Wi(A),l(O[P],{roughness:1}),b,0,R))}{let b=a(qe(512,280,(P,L,D)=>{P.fillStyle="#b9a67a",P.fillRect(0,0,L,D),P.strokeStyle="#ddd2ba",P.lineCap="round";for(let E=0;E<26;E++){P.save(),P.translate(E%7*82+Math.floor(E/7)%2*40,Math.floor(E/7)*82+30),P.rotate(o()*6.283),P.lineWidth=4,P.beginPath(),P.moveTo(-46,0),P.quadraticCurveTo(0,-8,46,0),P.stroke(),P.lineWidth=6;for(let k=-4;k<5;k++)for(let Y of[-1,1]){let S=26-Math.abs(k)*3.4;P.beginPath(),P.moveTo(k*10,-3),P.lineTo(k*10+12,Y*S-3),P.stroke()}P.restore()}}),{roughness:1}),R=([P,L,D,E],k,Y)=>{let S=c(new ze(D-P,E-L).rotateX(-Math.PI/2),Y,(P+D)/2,k,(L+E)/2);S.castShadow=!1};h(ni.mats.leaves,.4,1.2,l(12166778,{roughness:1})),R(ni.mats.leaves,1.3,b);{let[P,L,D,E]=ni.niche,k=l(ni.walls[1].color,{roughness:.9});h([P,L,D,E],0,.35,l(15131615,{roughness:.4})),h([P,L,P+.4,E],0,Sn,k),h([D-.4,L,D,E],0,Sn,k),h([P,L,D,E],Sn-.4,Sn,k)}h(ni.mats.entrance,.4,1.2,l(2105636,{roughness:1}));let[z,O,B,A]=ni.mats.entrance;h([z+3,O+3,B-3,A-3],1,1.6,l(2895153,{roughness:1}))}for(let[b,[R,z]]of ni.charms.entries())f([R,z+6,y-1.4],[R,z+22,y-1.4],.3,l(b?3108755:12169892)),c(new _e(6,6,1.4,b?9:28).rotateX(Math.PI/2),b?l(4166589,{roughness:.3}):l(14011318,{roughness:.3}),R,z,y-1.4),c(new _e(3.6,3.6,.6,28).rotateX(Math.PI/2),b?l(10474214,{roughness:.3}):l(10850146),R,z,y-2.3);h([ni.switches[0],y-1.6,ni.switches[1],y-.4],101,109,w),h([675,y-1.6,683,y-.4],26,34,w);{let{y0:b,y1:R,z}=ni.keys;h([g-1.6,b,g-.4,R],z,z+3,w);for(let O=b+3;O<R;O+=5)f([g-1.4,z,O],[g-3.4,z-2,O],.4,w)}let x=ni.plafon,M=new he({color:16052974,roughness:.4,transparent:!0,opacity:.4,emissive:0});_(u(x.r,x.r-2,6,M,x.x,e-7,x.y),c(new gn(x.r,.9,10,64).rotateX(Math.PI/2),l(16052974,{roughness:.4}),x.x,e-1,x.y));let $=Zn(i,x.x,e-12,x.y);return{refreshShadows:$.refresh,setCeiling(b,R,z=1){let O=x.power*(.3+.7*z);$.set(b,R,O),M.emissive.setRGB(...R.map(B=>B/255),pe),M.emissiveIntensity=b?.5+.5*z:0,M.opacity=b?.75:.4,d(b?n.eye("wiatrolap",O*x.adapt):1,Vi([{on:b,rgb:R,power:O}],.005),[s])}}}function Z0({root:i,mat:t,wallHeight:e,floor:n,ambient:s}){let{mat:r,add:o,box:l,cyl:a,rod:c,paintWalls:h,respond:u,isLamp:f}=jn({root:i,mat:t,wallHeight:e,room:"garderoba"}),p=r(15328993,{roughness:.85}),d=r(4396863,{roughness:.12,metalness:.15}),_=r(12172480,{roughness:.3,metalness:.4}),m=r(13617859,{roughness:.8});h(il.walls);{let{rect:[v,I,w,x],h:M}=il.facing,$=(I+x)/2;l([v,I,w-6,x],.3,7,m),l([v,I,w-2,x],7,M,p),l([w-1.8,I+.2,w,$-.2],7.4,M-.2,p),l([w-1.8,$+.2,w-.4,x-.2],7.4,M-.2,_),l([w-.4,$+.5,w,x-.5],7.8,M-.6,r(11124939,{roughness:.08})),l([w+1.6,$-5,w+2.8,$-3.6],78,146,_);for(let b of[82,142])c([w,b,$-4.3],[w+2,b,$-4.3],.5,_)}{let{rect:[v,I,w,x],h:M}=il.left,$=(v+w)/2;l([v,I+6,w,x],.3,7,m),l([v,I+2,w,x],7,M,p);for(let[b,R]of[[v,v+1.8],[w-1.8,w]])l([b,I,R,I+2],7,M,p);for(let[b,R]of[[v+2,$-.2],[$+.2,w-2]])l([b,I+.2,R,I+2],7.4,M-.2,d)}let g=il.lamp,y=new he({color:16184302,roughness:.4,emissive:0,side:Ee});f(a(5,5,3,p,g.x,e-4,g.y),c([g.x,g.z+24,g.y],[g.x,e-4,g.y],.3,_),o(new Ni([[2.2,24],[3.6,23],[6.4,16],[8.4,8],[9,2],[8.4,0]].map(v=>new Ut(...v)),40),y,g.x,g.z,g.y));let T=Zn(i,g.x,g.z+2,g.y);return{refreshShadows:T.refresh,setCeiling(v,I,w=1){let x=g.power*(.3+.7*w);T.set(v,I,x),y.emissive.setRGB(...I.map(M=>M/255),pe),y.emissiveIntensity=v?.5+.5*w:0,u(v?s.eye("garderoba",x*g.adapt):1,Vi([{on:v,rgb:I,power:x}],.005),[n])}}}function Fo(i,[t,e,n],s=[],{fade:r=.6,base:o=.16,open:l=!1,near:a=40}={}){let c={uLampInv:{value:new Be},uLampAt:{value:new at(t,n,e)},uLampColor:{value:new ae(0,0,0)}},h=p=>Number(p).toFixed(2),u=s.map(([p,d,_,m,g])=>`shade *= lampGap(vLampP, vec4(${h(p)}, ${h(d)}, ${h(_)}, ${h(m)}), ${h(g)});`).join(`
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
          }`)},p.customProgramCacheKey=()=>_+"|lamp"+u+r+l+a,p.needsUpdate=!0},set(p,d,_){c.uLampColor.value.setRGB(...d.map(m=>m/255),pe).multiplyScalar(p?_:0)}}}function j0({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,box:r,cyl:o,paintWalls:l,materials:a,isLamp:c}=jn({root:i,mat:t,wallHeight:e,room:"spizarnia"}),h=s(9409947,{roughness:.45,metalness:.35}),u=s(13216636,{roughness:.9}),f=s(1908257),p=[];l(zh.walls);for(let{rect:[T,v,I,w],h:x,shelves:M,side:$}of zh.racks){let z=(...O)=>{r(...O).userData.stands=$};for(let[O,B]of[[T,1],[I,-1]])for(let[A,P]of[[v,1],[w,-1]]){let L=(F,W,j)=>W>0?[F,F+j]:[F-j,F],[D,E]=L(O,B,3.5),[k,Y]=L(A,P,.35),[S,C]=L(O,B,.35),[N,H]=L(A,P,3.5);z([D,k,E,Y],1,x,h),z([S,N,C,H],1,x,h),z([D,N,E,H],.3,1,f)}for(let O=0;O<M;O++){let B=12+(x-13.2)*O/(M-1);for(let A of[v+.4,w-1.2])z([T+.4,A,I-.4,A+.8],B-4,B,h);for(let A of[T+.4,I-1.2])z([A,v+.4,A+.8,w-.4],B-4,B,h);z([T+1.3,v+1.3,I-1.3,w-1.3],B-1,B+.2,u),p.push([T,v,I,w,B])}}let{x:d,y:_,power:m}=zh.lamp,g=Fo(i,[d,_,e-6],p);for(let T of[...a(),n])g.patch(T);let y=new he({color:16052974,roughness:.4,emissive:0});return c(o(5.5,5.5,1.6,y,d,e-2,_),o(4,4,.6,y,d,e-2.5,_)),{setCeiling(T,v,I=1){g.set(T,v,m*(.3+.7*I)),y.emissive.setRGB(...v.map(w=>w/255),pe),y.emissiveIntensity=T?1:0}}}var qh=0,Mb=1,wb=new at,K0=new Ha,$f=new Kn,J0=new at,Xh=new $s,Yh=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new $h,this.unassigned=new $h,this.vertices=[]}setFromPoints(t){if(t.length>=4){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.vertices.push(new Zf(t[e]));this._compute()}return this}setFromObject(t){let e=[];return t.updateMatrixWorld(!0),t.traverse(function(n){let s=n.geometry;if(s!==void 0){let r=s.attributes.position;if(r!==void 0)for(let o=0,l=r.count;o<l;o++){let a=new at;a.fromBufferAttribute(r,o).applyMatrix4(n.matrixWorld),e.push(a)}}}),this.setFromPoints(e)}containsPoint(t){let e=this.faces;for(let n=0,s=e.length;n<s;n++)if(e[n].distanceToPoint(t)>this.tolerance)return!1;return!0}intersectRay(t,e){let n=this.faces,s=-1/0,r=1/0;for(let o=0,l=n.length;o<l;o++){let a=n[o],c=a.distanceToPoint(t.origin),h=a.normal.dot(t.direction);if(c>0&&h>=0)return null;let u=h!==0?-c/h:0;if(!(u<=0)&&(h>0?r=Math.min(u,r):s=Math.max(u,s),s>r))return null}return s!==-1/0?t.at(s,e):t.at(r,e),e}intersectsRay(t){return this.intersectRay(t,wb)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(t,e){return t.face=e,e.outside===null?this.assigned.append(t):this.assigned.insertBefore(e.outside,t),e.outside=t,this}_removeVertexFromFace(t,e){return t===e.outside&&(t.next!==null&&t.next.face===e?e.outside=t.next:e.outside=null),this.assigned.remove(t),this}_removeAllVerticesFromFace(t){if(t.outside!==null){let e=t.outside,n=t.outside;for(;n.next!==null&&n.next.face===t;)n=n.next;return this.assigned.removeSubList(e,n),e.prev=n.next=null,t.outside=null,e}}_deleteFaceVertices(t,e){let n=this._removeAllVerticesFromFace(t);if(n!==void 0)if(e===void 0)this.unassigned.appendChain(n);else{let s=n;do{let r=s.next;e.distanceToPoint(s.point)>this.tolerance?this._addVertexToFace(s,e):this.unassigned.append(s),s=r}while(s!==null)}return this}_resolveUnassignedPoints(t){if(this.unassigned.isEmpty()===!1){let e=this.unassigned.first();do{let n=e.next,s=this.tolerance,r=null;for(let o=0;o<t.length;o++){let l=t[o];if(l.mark===qh){let a=l.distanceToPoint(e.point);if(a>s&&(s=a,r=l),s>1e3*this.tolerance)break}}r!==null&&this._addVertexToFace(e,r),e=n}while(e!==null)}return this}_computeExtremes(){let t=new at,e=new at,n=[],s=[];for(let r=0;r<3;r++)n[r]=s[r]=this.vertices[0];t.copy(this.vertices[0].point),e.copy(this.vertices[0].point);for(let r=0,o=this.vertices.length;r<o;r++){let l=this.vertices[r],a=l.point;for(let c=0;c<3;c++)a.getComponent(c)<t.getComponent(c)&&(t.setComponent(c,a.getComponent(c)),n[c]=l);for(let c=0;c<3;c++)a.getComponent(c)>e.getComponent(c)&&(e.setComponent(c,a.getComponent(c)),s[c]=l)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(t.x),Math.abs(e.x))+Math.max(Math.abs(t.y),Math.abs(e.y))+Math.max(Math.abs(t.z),Math.abs(e.z))),{min:n,max:s}}_computeInitialHull(){let t=this.vertices,e=this._computeExtremes(),n=e.min,s=e.max,r=0,o=0;for(let f=0;f<3;f++){let p=s[f].point.getComponent(f)-n[f].point.getComponent(f);p>r&&(r=p,o=f)}let l=n[o],a=s[o],c,h;r=0,K0.set(l.point,a.point);for(let f=0,p=this.vertices.length;f<p;f++){let d=t[f];if(d!==l&&d!==a){K0.closestPointToPoint(d.point,!0,J0);let _=J0.distanceToSquared(d.point);_>r&&(r=_,c=d)}}r=-1,$f.setFromCoplanarPoints(l.point,a.point,c.point);for(let f=0,p=this.vertices.length;f<p;f++){let d=t[f];if(d!==l&&d!==a&&d!==c){let _=Math.abs($f.distanceToPoint(d.point));_>r&&(r=_,h=d)}}let u=[];if($f.distanceToPoint(h.point)<0){u.push(ns.create(l,a,c),ns.create(h,a,l),ns.create(h,c,a),ns.create(h,l,c));for(let f=0;f<3;f++){let p=(f+1)%3;u[f+1].getEdge(2).setTwin(u[0].getEdge(p)),u[f+1].getEdge(1).setTwin(u[p+1].getEdge(0))}}else{u.push(ns.create(l,c,a),ns.create(h,l,a),ns.create(h,a,c),ns.create(h,c,l));for(let f=0;f<3;f++){let p=(f+1)%3;u[f+1].getEdge(2).setTwin(u[0].getEdge((3-f)%3)),u[f+1].getEdge(0).setTwin(u[p+1].getEdge(1))}}for(let f=0;f<4;f++)this.faces.push(u[f]);for(let f=0,p=t.length;f<p;f++){let d=t[f];if(d!==l&&d!==a&&d!==c&&d!==h){r=this.tolerance;let _=null;for(let m=0;m<4;m++){let g=this.faces[m].distanceToPoint(d.point);g>r&&(r=g,_=this.faces[m])}_!==null&&this._addVertexToFace(d,_)}}return this}_reindexFaces(){let t=[];for(let e=0;e<this.faces.length;e++){let n=this.faces[e];n.mark===qh&&t.push(n)}return this.faces=t,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let t,e=0,n=this.assigned.first().face,s=n.outside;do{let r=n.distanceToPoint(s.point);r>e&&(e=r,t=s),s=s.next}while(s!==null&&s.face===n);return t}}_computeHorizon(t,e,n,s){this._deleteFaceVertices(n),n.mark=Mb;let r;e===null?r=e=n.getEdge(0):r=e.next;do{let o=r.twin,l=o.face;l.mark===qh&&(l.distanceToPoint(t)>this.tolerance?this._computeHorizon(t,o,l,s):s.push(r)),r=r.next}while(r!==e);return this}_addAdjoiningFace(t,e){let n=ns.create(t,e.tail(),e.head());return this.faces.push(n),n.getEdge(-1).setTwin(e.twin),n.getEdge(0)}_addNewFaces(t,e){this.newFaces=[];let n=null,s=null;for(let r=0;r<e.length;r++){let o=e[r],l=this._addAdjoiningFace(t,o);n===null?n=l:l.next.setTwin(s),this.newFaces.push(l.face),s=l}return n.next.setTwin(s),this}_addVertexToHull(t){let e=[];return this.unassigned.clear(),this._removeVertexFromFace(t,t.face),this._computeHorizon(t.point,null,t.face,e),this._addNewFaces(t,e),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let t;for(this._computeInitialHull();(t=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(t);return this._reindexFaces(),this._cleanup(),this}},ns=class i{constructor(){this.normal=new at,this.midpoint=new at,this.area=0,this.constant=0,this.outside=null,this.mark=qh,this.edge=null}static create(t,e,n){let s=new i,r=new al(t,s),o=new al(e,s),l=new al(n,s);return r.next=l.prev=o,o.next=r.prev=l,l.next=o.prev=r,s.edge=r,s.compute()}getEdge(t){let e=this.edge;for(;t>0;)e=e.next,t--;for(;t<0;)e=e.prev,t++;return e}compute(){let t=this.edge.tail(),e=this.edge.head(),n=this.edge.next.head();return Xh.set(t.point,e.point,n.point),Xh.getNormal(this.normal),Xh.getMidpoint(this.midpoint),this.area=Xh.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(t){return this.normal.dot(t)-this.constant}},al=class{constructor(t,e){this.vertex=t,this.prev=null,this.next=null,this.twin=null,this.face=e}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let t=this.head(),e=this.tail();return e!==null?e.point.distanceTo(t.point):-1}lengthSquared(){let t=this.head(),e=this.tail();return e!==null?e.point.distanceToSquared(t.point):-1}setTwin(t){return this.twin=t,t.twin=this,this}},Zf=class{constructor(t){this.point=t,this.prev=null,this.next=null,this.face=null}},$h=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(t,e){return e.prev=t.prev,e.next=t,e.prev===null?this.head=e:e.prev.next=e,t.prev=e,this}insertAfter(t,e){return e.prev=t,e.next=t.next,e.next===null?this.tail=e:e.next.prev=e,t.next=e,this}append(t){return this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail,t.next=null,this.tail=t,this}appendChain(t){for(this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail;t.next!==null;)t=t.next;return this.tail=t,this}remove(t){return t.prev===null?this.head=t.next:t.prev.next=t.next,t.next===null?this.tail=t.prev:t.next.prev=t.prev,this}removeSubList(t,e){return t.prev===null?this.head=e.next:t.prev.next=e.next,e.next===null?this.tail=t.prev:e.next.prev=t.prev,this}isEmpty(){return this.head===null}};var Zh=class extends ke{constructor(t=[]){super();let e=[],n=[],r=new Yh().setFromPoints(t).faces;for(let o=0;o<r.length;o++){let l=r[o],a=l.edge;do{let c=a.head().point;e.push(c.x,c.y,c.z),n.push(l.normal.x,l.normal.y,l.normal.z),a=a.next}while(a!==l.edge)}this.setAttribute("position",new de(e,3)),this.setAttribute("normal",new de(n,3))}};function Q0({add:i,mat:t,group:e,x:n,rows:[s,r],from:o}){let l=t(11844030,{roughness:.24,metalness:.5}),a=t(8685966,{roughness:.38,metalness:.45}),c=t(3882304,{roughness:.42,metalness:.35}),h=t(1776670,{roughness:.75}),u=t(10231579,{roughness:.5}),f=t(1454172,{roughness:.45}),p=t(12866586,{roughness:.5}),d=t(10121538,{roughness:.65}),_=t(7031352,{roughness:.8}),m=o,g=s,y=(S,C,N,H=0,F=[],W=.1)=>{let j=new be(S.map(ut=>new Ut(...ut)));for(let[ut,pt,mt,Mt=24]of F)j.holes.push(new wn(Array.from({length:Mt},(ft,Q)=>new Ut(ut+mt*Math.cos(Q/Mt*Math.PI*2),pt+mt*Math.sin(Q/Mt*Math.PI*2)))));return i(new Ue(j,{depth:Math.max(C-2*W,.02),bevelEnabled:W>0,bevelSize:W,bevelThickness:W,bevelOffset:-W,bevelSegments:2}).rotateY(Math.PI/2),N,n+H+W,g,m,e)},T=(S,C,N,H,F,W=20)=>i(new Ni(S.map(j=>new Ut(...j)),W),C,n+F,g+H,m-N,e),v=(S,C,N,H,F,W,j=18)=>i(new _e(N,N,H,j).rotateZ(Math.PI/2),F,n+W+H/2,g+C,m-S,e),I=(S,C,N,H,F=.75)=>{let W=new Fn(S.map(([U,G])=>new at(n+H,g+G,m-U))),j=22,ut=14,pt=new Tn(W,j,1,ut),mt=pt.attributes.position,Mt=pt.attributes.normal,ft=new at;for(let U=0;U<=j;U++){W.getPointAt(U/j,ft);let G=U/j*(C.length-1),it=Math.min(Math.floor(G),C.length-2),q=C[it]+(C[it+1]-C[it])*(G-it);for(let et=0;et<=ut;et++){let lt=U*(ut+1)+et;mt.setXYZ(lt,ft.x+Mt.getX(lt)*q*F,ft.y+Mt.getY(lt)*q,ft.z+Mt.getZ(lt)*q)}}pt.computeVertexNormals(),i(pt,N,0,0,0,e);let Q=W.getPointAt(1),Z=i(new Me(C.at(-1),14,10),N,Q.x,Q.y,Q.z,e);Z.scale.x=F},w=(S,C)=>S.map(([N,H])=>[N*Math.cos(C)-H*Math.sin(C),N*Math.sin(C)+H*Math.cos(C)]),x=S=>{let C=S*.098,N=C*.47,H=C*.4,F=[];for(let j=0;j<=26;j++){let ut=Math.PI*(.67+1.66*j/26);F.push([C*Math.cos(ut),C*Math.sin(ut)*1.05])}y(w([...F,[N,C*.1],[N*.55,-C*.28],[-N*.55,-C*.28],[-N,C*.1]],.26),.62,l);let W=-S+C*1.9;y([[-H*1.7,-C*.75],[-H*1.05,-C*1.7],[-H*.85,W+C*1.3],[-H*1.2,W+C*.55],[H*1.2,W+C*.55],[H*.85,W+C*1.3],[H*1.05,-C*1.7],[H*1.7,-C*.75]],.46,l,.08),y([[-H*.5,-C*2.2],[-H*.42,W+C*1.7],[H*.42,W+C*1.7],[H*.5,-C*2.2]],.04,a,.54,[],0),y(Array.from({length:30},(j,ut)=>[C*.84*Math.cos(ut/15*Math.PI),W+C*.84*Math.sin(ut/15*Math.PI)]),.78,l,0,[[0,W,C*.52,12]])},M=[[0,10.4],[.75,10.3],[1.2,9.7],[1.35,8.4],[1.3,6.6],[1.08,5],[1.22,3.4],[1.3,2.4],[.95,1.4],[.62,.5],[.5,0],[0,0]],$=(S,C,N,H=1)=>{T(M.map(([F,W])=>[F*H,W*H]),C,0,0,N),T([[1.33,8.7],[1.42,8.2],[1.37,6.7],[1.15,5.1],[1.1,5]].map(([F,W])=>[F*H,W*H]),h,0,0,N),T([[0,.2],[.32*H,.2],[.3*H,-S+1.6],[.12,-S],[0,-S]],l,0,0,N,12)},b=(S,C)=>{let N=[[0,-S],[0,-.9],[-.25,-.25],[-.9,0],[-S*.36,0]];I(N.map(([H,F])=>[H,F+1]),[C,C],c,C+.02,1)},R=({J:S,w:C,L:N,main:H,lean:F=0,spread:W=2.2})=>{for(let j of[-1,1])y(w([[.05,.3],[.05,S],[C*.32,S],[C*.62,S*.62],[C,S*.2],[C*1.12,-.5],[.85,-2.2],[.1,-2.3]],F).map(([ut,pt])=>[ut*j,pt]).map(ut=>j<0&&F?w([ut],2*F)[0]:ut),1,a,j>0?0:.03,[],.16),I([[j*.75,-1.6],[j*1.15,-3.2],[j*1.7,-4.8]],[.62,.5,.52],a,.55),I([[j*1.45,-4],[j*W,-7],[j*(W+.15),-N*.62],[j*(W-.35),-N]],[.72,.86,.9,.82,.74],h,.62),I([[j*(W+.12),-6.6],[j*(W+.3),-N*.62],[j*(W-.05),-N+1.2]],[.5,.72,.6],H,.72,.95);v(0,-.8,1.05,.25,a,.95),v(0,-.8,.55,.2,c,1.15)},z=S=>{y([[-1.9,2.4],[-2.3,1.4],[-2.2,-3.6],[-1.2,-4.6],[1.2,-4.6],[2.2,-3.6],[2.3,1.4],[1.9,2.4]],1.5,c,0,[],.25),y([[-1.2,1.5],[-1.2,-.3],[1.2,-.3],[1.2,1.5]],.12,a,1.45,[],0),v(-.9,-2.6,.55,.2,l,1.5),v(.9,-2.6,.55,.2,l,1.5);for(let C of[-1,1])I([[C*1.3,-4],[C*2.1,-7.4]],[.8,.75],c,.75),I([[C*1.95,-6.6],[C*2.7,-10.5],[C*2.6,-15],[C*2.2,-18.5]],[.95,1.08,1,1.05],S,.8)},O=()=>{y([[-5.4,1],[-4.2,1.2],[-2,.9],[-1.5,1.35],[1.5,1.35],[2.1,.75],[3.2,.85],[3.2,-.85],[2.1,-.75],[1.5,-1.35],[-1.5,-1.35],[-2.2,-.3],[-4,.1],[-5.6,.7]],2.2,c,0,[],.3),i(new _e(1.35,1.35,1.6,24).rotateX(Math.PI/2),a,n+1.1,g,m-3.7,e),I([[0,-1],[0,-7],[0,-15],[0,-21]],[.85,.72,.95,1.05],d,1.1,.8),I([[0,-11.5],[0,-17],[0,-23.5]],[.98,1.12,1.2],h,1.1,.82)},B=()=>{y(w([[-1,2.6],[-2.4,1.6],[-2.5,-.6],[-1.2,-2.4],[1.1,-2.6],[2.3,-1],[2.3,.3],[.9,.3],[.9,.7],[-.7,.7],[-.7,2.5]],.2),1.2,l,0,[],.16),y(w([[1,.9],[2.3,.9],[2,2.3],[1,2.4]],.2),.9,l,.12),i(new _e(.55,.55,1.1,16).rotateX(Math.PI/2),c,n+.9,g-.75,m-.95,e),y([[-1.1,-1.8],[-.85,-5],[-1.15,-18],[-.8,-19.6],[.8,-19.6],[1.15,-18],[.85,-5],[1.1,-1.8]],.75,l,.15,[[0,-18,.55]],.14),y([[-.45,-5.5],[-.6,-16],[.6,-16],[.45,-5.5]],.04,a,.9,[],0)},A=(S,C,N,H,F,W)=>Array.from({length:F*2+1},(j,ut)=>[S+(N-S)*ut/(2*F)-(ut%2?W:0),C+(H-C)*ut/(2*F)]),P=()=>{y([...A(-3.6,2,-4.4,-20,34,.32),[3.4,-20.4],[-1.6,2]],.12,a,.5,[],0),y([[-4.8,-18.6],[-1,-17.8],[3.9,-18.8],[4.4,-21],[3.6,-25.5],[3.9,-28.6],[2.6,-29.6],[.6,-28.8],[-2.6,-29.4],[-4.8,-28],[-5.2,-23]],1.7,h,0,[[-.7,-24.4,2.1]],.3),y([[-4.2,-19.4],[-1,-18.7],[3.3,-19.5],[3.6,-21],[1.8,-21.4],[-.7,-21],[-3.2,-22],[-4.4,-22.6]],.14,p,1.68,[],.05);for(let[C,N]of[[-2.7,-20.4],[2.4,-20.3]])v(C,N,.42,.15,l,1.8)},L=()=>{y([...A(-.9,1.5,-1.5,-14,24,.28),[1,-14],[-.2,1.5]],.14,a,.4,[],0),I([[0,-13.2],[.1,-17],[.5,-21],[1.2,-23.4]],[1.1,1.25,1.1,1.25],p,.9),I([[.02,-14.8],[.12,-17.5],[.4,-20.4]],[1.2,1.36,1.16],h,.95)},D=(S,C,N)=>{y([[-C,2],[-C,-S],[-.3,-S-1],[.3,-S-1],[C,-S],[C,2]],.45,N,0,[],.05);let H=g;g-=S+11.2,T(M.map(([F,W])=>[F*.92,10.4-W]),h,0,0,1.2),T([[1,.2],[1.22,1],[1.3,2.2]].map(([F,W])=>[F*.95,W]),u,0,0,1.2),g=H},E=(S,C,N)=>{T([[0,2],[C,2],[C,-2.5],[C*.72,-2.8],[C*.72,-S+C],[0,-S]],N,0,0,C,14);for(let H of[0,Math.PI]){let F=new Fn(Array.from({length:60},(W,j)=>{let ut=H+j*.55*(S/16);return new at(n+C+Math.cos(ut)*C*.72,g-2.6-(S-3)*j/59,m+Math.sin(ut)*C*.72)}));i(new Tn(F,120,C*.3,6),N,0,0,0,e)}};m=o-10,g=s,i(new Ce(3.4,1,17.5),h,n+1.7,g+.4,m,e),i(new Ce(.5,4,17.5),h,n+.25,g-.6,m,e),i(new Ce(.35,1.8,17.5),f,n+3.4,g+.2,m,e);let k=m;[15,13,12,10,9,8,7].forEach((S,C)=>{m=k+7.3-C*2.43,g=s+.9,$(S,f,1.8,.84)}),g=s,m=o-25;for(let S=0;S<9;S++){let C=22-S*1.35;g=s+1.2,x(C),m-=5.9-S*.28}g=s,m-=6.5,z(f),m-=10;for(let S=0;S<8;S++)b(13.5-S*1.15,.42-S*.034),m-=3.7-S*.12;m-=3.2,E(21,.6,_),m-=3,E(18,.5,c),m-=2.7,E(15,.42,a),m-=2.4,E(12.5,.35,a),m-=2.1,E(10,.28,a),m-=5,g=s+1.5,$(12,u,1.4,.95),m-=4.4,$(10,u,1.4,.95),g=r,m=o-7,R({J:4.2,w:1.7,L:19,main:u,lean:.35,spread:2}),m-=12,z(p),m-=12,R({J:2.3,w:1.7,L:14.5,main:u}),m-=10,R({J:5,w:1,L:14,main:f,spread:1.9}),m-=15,O(),m-=12,B(),m-=10.5,L(),m-=12,P(),m-=10.5,y([[-1.4,2.4],[1.4,2.4],[1.4,-27],[-1.4,-27]],.12,a,0,[[0,-25.7,.45]],0);for(let S=0;S<28;S++)i(new Ce(.02,.07,S%5?.6:1.1),c,n+.14,r+1.6-S,m+1.35-(S%5?.3:.55),e).castShadow=!1;m-=8,D(13,1.05,c),m-=4.6,D(11.5,.8,c),m-=4.3,D(10,.55,c);let Y=new Map;for(let S of[...e.children]){S.updateMatrix();let C=S.geometry.index?S.geometry.toNonIndexed():S.geometry.clone();C.clearGroups(),C.applyMatrix4(S.matrix),Y.has(S.material)||Y.set(S.material,[]),Y.get(S.material).push(C),S.geometry.dispose(),e.remove(S)}for(let[S,C]of Y)i(Wi(C),S,0,0,0,e)}function tm({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,onWall:h,paintWalls:u,materials:f,isLamp:p}=jn({root:i,mat:t,wallHeight:e,room:"kotlownia"}),d=s(13833490,{roughness:.4}),_=s(4146250,{roughness:.55}),m=s(1513498,{roughness:.6}),g=s(11843772,{roughness:.35,metalness:.4}),y=s(11569738,{roughness:.35,metalness:.4}),T=s(15657956,{roughness:.5}),v=(A,P,L,D,E=0)=>o(new Ni(A.map(k=>new Ut(...k)),48),P,L,E,D),I=(A,P,L,D,E,k)=>{let Y=L*.55,S=[];for(let C=0;C<=10;C++)S.push([L*Math.sin(C*Math.PI/20),D+Y-Y*Math.cos(C*Math.PI/20)]);for(let C=10;C>=0;C--)S.push([L*Math.sin(C*Math.PI/20),E-Y+Y*Math.cos(C*Math.PI/20)]);v(S,k,A,P)};u(pn.walls);{let A=h(1,lr[1]),P=e-.5;l(lr,0,P,s(pn.walls[0].color,{roughness:.95}),0,A),l(lr,P,e,s(4014924,{roughness:.9}),0,A)}{let A=h(1,lr[1]),P=lr[3]+.4,L=s(14276045,{roughness:.6});{let{x:[D,E],z:[k,Y]}=pn.soot;l([D,P,E,P+.8],k,Y,L,0,A),l([D+1.3,P+.8,E-1.3,P+1],k+1.3,Y-1.3,s(9275778,{roughness:.8}),0,A),l([D+1.6,P+.8,E-1.6,P+1.4],k+1.6,Y-1.6,L,0,A),l([E-4,P+1.4,E-2.8,P+1.8],(k+Y)/2-1.5,(k+Y)/2+1.5,g,0,A)}{let{x:[D,E],z:[k,Y]}=pn.grille,S=17,C=(Y-k-5)/S;l([D,P,E,P+.3],k,Y,s(3486511,{roughness:.9}),0,A);for(let N of[[D,D+2.5,k,Y],[E-2.5,E,k,Y],[D,E,k,k+2.5],[D,E,Y-2.5,Y]])l([N[0],P+.2,N[1],P+1.2],N[2],N[3],T,0,A);for(let N=0;N<S;N++)l([D+2.5,P+.3,E-2.5,P+.9],k+2.7+N*C,k+2.7+N*C+.75,T,0,A)}}{let{x:A,back:P,w:L,body:D,deep:E,doors:k,top:Y,belly:S,h:C,split:N,slit:H,burner:F}=pn.boiler,W=A+L/2,j=L/2,ut=D/2,pt=($t,Yt)=>o(new Zh($t.flatMap(([Qt,rt,V])=>[new at(W+Qt,V,P+rt),new at(W-Qt,V,P+rt)])),Yt),mt=($t,Yt,Qt,rt,V)=>l([W-$t,P+Yt[0],W+$t,P+Yt[1]],Qt,rt,V);for(let $t of[-ut+6,ut-6])for(let Yt of[7,E-7]){let Qt=W+$t,rt=P+Yt;a(.7,.7,5,g,Qt,1,rt),a(1.6,2.9,1.8,m,Qt,.3,rt)}mt(ut-2,[2,E-2],4.8,8.8,m),mt(ut,[0,E],8.8,N,d);for(let[$t,Yt]of[[10.5,41.5],[45.5,77]]){mt(28,[E,E+.6],$t-.7,Yt+.7,m),pt([[27,E,$t],[27,E,Yt],[27,k-2.4,$t],[27,k-2.4,Yt],[24.4,k,$t+2.6],[24.4,k,Yt-2.6]],_);let Qt=W-23.4,rt=P+k,V=($t+Yt)/2;l([Qt-.9,rt,Qt+.9,rt+2.6],V+2.5,V+4.7,m),l([Qt-1.1,rt+1.6,Qt+1.1,rt+3.2],V-8,V+4.7,m,.7)}pt([[j,0,H],[j,Y,H],[j,0,N+.1],[ut,E,N+.1],[j,Y,N+6],[26.5,S,N+7]],d),mt(j-1,[.5,Y-2.5],H,H+2,m),mt(j,[0,Y],H+2,C-1.4,d),mt(j-.8,[.8,Y-.8],C-1.4,C,_);for(let $t of[-8,8])l([W+$t-.7,P+32,W+$t+.7,P+33.4],C,C+3.6,m);l([W-8.7,P+31.7,W+8.7,P+33.7],C+3,C+4.5,m,.6);{let $t=A+L;l([$t,P+8,$t+.8,P+49],87,93.5,m);for(let Yt=0;Yt<5;Yt++)l([$t+.8,P+12+Yt*7.4,$t+1.6,P+15.5+Yt*7.4],88.8,91.6,_)}let Mt=H-N-7,ft=$t=>P+S-(S-Y)*($t-N-7)/Mt,Q=new ve;Q.position.set(W,124,ft(124)),Q.rotation.x=-Math.atan2(S-Y,Mt),Q.userData.tap=["surface","kotlownia"],i.add(Q),o(new Ce(21,13,1.4),m,0,0,.4,Q);let Z=qe(180,100,($t,Yt,Qt)=>{$t.fillStyle="#0d1116",$t.fillRect(0,0,Yt,Qt),$t.fillStyle="#d8dde2",$t.fillRect(66,34,48,20),$t.fillStyle="#e0563a",$t.fillRect(22,28,26,34),$t.fillStyle="#58626d";for(let rt=0;rt<4;rt++)$t.fillRect(20+rt*38,76,26,10)});o(new ze(14.5,8.4),r(Z,{roughness:.25}),1.6,0,1.2,Q).castShadow=!1;let U=k+F,[G,it,q,et,lt]=[16.5,10,10,27.5,38];pt([[G,k,q],[G,k,lt-7.5],[it,k,lt],[G,U-4,q],[G-4,U,q],[G,U-4,et],[G-4,U,et],[G,U-13,lt-7.5],[it,U-13,lt]],d);let gt=new be;gt.moveTo(-6.5,0),gt.lineTo(6.5,0),gt.lineTo(6.5,8.5),gt.absarc(0,8.5,6.5,0,Math.PI),gt.lineTo(-6.5,0),o(new Ue(gt,{depth:.5,bevelEnabled:!1,curveSegments:16}),_,W,q+.8,P+U),o(new _e(2.2,2.2,.4,20).rotateX(Math.PI/2),m,W,q+9.3,P+U+.6),l([W-7.5,P+k+1,W+7.5,P+k+27],lt-.2,lt+.5,_);let xt=P+80,tt=ft(N+10);l([W-5,xt-5,W+5,xt+5],lt+.5,lt+1.4,m),a(4,4,5,m,W,lt+1.4,xt),o(new _e(4.6,4.6,.5,28).rotateX(Math.PI/2),m,W,N+12.5,ft(N+12.5));let kt=new Fn([[W,N+13,tt-3],[W,N+12,tt+2],[W,N+7,xt-.5],[W,N-2,xt+1.5],[W,62,xt+1],[W,lt+5,xt]].map($t=>new at(...$t))),Pt=new Tn(kt,170,3.3,18),It=Pt.attributes.position,Ft=Pt.attributes.normal;for(let $t=0;$t<It.count;$t++){let Yt=.42*Math.sin(Math.floor($t/19)*1.05);It.setXYZ($t,It.getX($t)+Ft.getX($t)*Yt,It.getY($t)+Ft.getY($t)*Yt,It.getZ($t)+Ft.getZ($t)*Yt)}Pt.computeVertexNormals(),o(Pt,s(13086066,{roughness:.45})),c([W,pn.flue.z,P],[W,pn.flue.z,pn.flue.y-1],7.5,_),c([W-7,pn.flue.z,pn.flue.y],[pn.flue.to,pn.flue.z,pn.flue.y],7.5,_),o(new Me(7.6,20,14),_,W,pn.flue.z,pn.flue.y)}{let{y:A,copper:P,white:L,from:D,split:E,meter:k,end:Y}=pn.water,S=861.5,C=s(9065776,{roughness:.4,metalness:.35}),N=s(15328467,{roughness:.5}),H=s(1920926,{roughness:.45}),F=s(12067612,{roughness:.5}),W=(ut,pt,mt,Mt,ft=P,Q=A)=>o(new _e(pt,pt,mt,6).rotateZ(Math.PI/2),Mt,ut,ft,Q),j=A-2;c([D,P,S],[D,P,A],1.9,y),o(new Me(2.3,16,12),y,D,P,A),W(D-4,2.6,4,y),c([D,P,A],[E,P,A],1.75,C),c([D+1,L,S],[D+1,L,j],1.5,g),o(new Me(1.9,16,12),g,D+1,L,j),W(D-2,2.1,3.5,g,L,j),c([D,L,j],[E+3,L,j],1.6,N),W(E+1,2.3,4,g,L,j),W(E-3,1.9,5,g,L,j),c([E-3,L,j],[E-3,L-3,j-2.5],.5,H),l([E-6,j-4,E-1.5,j-2.4],L-3.8,L-2.8,H),c([E-5,L,j],[E-9,L,j],1.3,N),c([E-9,L,j],[E-9,P,A],1.8,y);for(let[ut,pt,mt]of[[E-1,2.7,4],[E-9,2.6,5],[E-14,2.3,4],[E-19,2.8,6],[E-24.5,2.4,4]])W(ut,pt,mt,y);c([E,P,A],[Y,P,A],1.6,y);{let ut=E-4.5;a(1.7,1.7,6,g,ut,P,A),a(2.4,2.4,4,g,ut,P+5,A),a(1.9,2.1,4,s(9405028),ut,P+9,A),c([ut,P+4,A],[ut+5,P+8,A-3],.7,g);let pt=new ve;pt.position.set(ut+6,P+10,A-3.6),pt.rotation.x=.25,pt.userData.tap=["surface","kotlownia"],i.add(pt),o(new _e(3.3,3.3,2.2,28).rotateX(Math.PI/2),m,0,0,0,pt);let mt=qe(128,128,(Mt,ft)=>{Mt.fillStyle="#f4f2ec",Mt.fillRect(0,0,ft,ft),Mt.strokeStyle="#222",Mt.lineWidth=3;for(let Q=0;Q<=10;Q++){let Z=Math.PI*(.75+.15*Q),U=Math.cos(Z),G=Math.sin(Z);Mt.beginPath(),Mt.moveTo(64+U*42,64+G*42),Mt.lineTo(64+U*54,64+G*54),Mt.stroke()}Mt.strokeStyle="#c3281f",Mt.lineWidth=5,Mt.beginPath(),Mt.moveTo(64,64),Mt.lineTo(38,40),Mt.stroke()});o(new Li(2.9,28).rotateY(Math.PI),r(mt,{roughness:.4}),0,0,-1.15,pt).castShadow=!1}{let ut=k+13;W(ut,2.7,6,y),a(.8,.8,3,y,ut,P+2,A),l([ut-9,A-1,ut+1,A+1],P+4.4,P+5.2,F,.35)}for(let ut of[k-9.5,k+7.5])l([ut-.3,A-2.6,ut+.3,S],P-2.6,P+2.6,H),W(ut+1.8,2.5,2.6,y);l([k-9.8,S-.5,k+7.8,S],P-2.6,P+2.6,H),a(3.6,3.2,6,y,k-1,P-3,A),a(4.1,4.1,2.2,H,k-1,P+3,A),a(3.9,3.9,1.4,m,k-1,P+5.2,A),o(new _e(3.9,3.9,.7,28),m,k-1,P+6.9,A),l([k-3.2,A-1,k+1.2,A+1],P+7.2,P+7.35,T),W(Y+7,2.6,5,y),o(new Me(2,16,12),y,Y,P,A),c([Y,P,A],[Y,.3,A],1.6,N),W(Y+3,2.2,3,y)}{let{x:A,y:P,r:L,h:D}=pn.tank,E=s(7172470,{roughness:.6}),k=s(11118238,{roughness:.6});a(L-2,L-2,4,m,A,.3,P),o(new _e(L,L,D-9,64),E,A,2+(D-9)/2,P),v([[L+.6,D-8],[L+.6,D-2.5],[L-.5,D-.6],[L-3,D],[0,D]],k,A,P),v([[L-.5,D-8],[L+.6,D-8]],k,A,P)}{let{x:A,y:P,r:L,z:[D,E]}=pn.blue,k=s(2058917,{roughness:.3}),Y=h(0,361.5);I(A,P,L,D,E,k),a(L+.25,L+.25,1.4,g,A,(D+E)/2-.7,P),a(1.6,2,2.4,m,A,E,P),l([361.9,P-3,A-L+.6,P+3],(D+E)/2-4,(D+E)/2+4,m,0,Y),a(1.3,1.3,D-118,y,A,118,P),a(2.2,2.2,4,y,A,D-13,P),l([A+2,P-.8,A+7,P+.8],D-12,D-10.6,s(12067612)),a(1,1,118,g,A,.3,P)}{let{x:A,y:P,r:L,h:D}=pn.grey,E=s(12895944,{roughness:.35});for(let k=0;k<3;k++){let Y=k*2.094+.5;l([A+Math.cos(Y)*(L-4)-1.2,P+Math.sin(Y)*(L-4)-1.2,A+Math.cos(Y)*(L-4)+1.2,P+Math.sin(Y)*(L-4)+1.2],.3,14,E)}I(A,P,L,5,D,E),a(L+.3,L+.3,1.2,E,A,5+(D-5)*.5,P),a(1.4,1.4,6,y,A,D-.5,P)}let w=[],x=s(2303015,{roughness:.65});{let{x:[A,P],y:L,h:D}=pn.racks,E=Y=>(Y.userData.stands=0,Y),k=r(qe(512,256,(Y,S,C)=>{Y.fillStyle="#26272a",Y.fillRect(0,0,S,C),Y.strokeStyle="#131416",Y.lineWidth=5;let N=44,H=N*Math.sqrt(3);for(let F=-1;F<9;F++)for(let W=-1;W<5;W++){Y.beginPath();for(let j=0;j<=6;j++)Y.lineTo(F*N*1.5+N*Math.cos(j*Math.PI/3),(W+(F&1)/2)*H+N*Math.sin(j*Math.PI/3));Y.stroke()}}),{roughness:.65});for(let[Y,S]of L){for(let C of[A+3.2,P-3.2])for(let N of[Y+3.4,S-3.4])E(a(2.5,2.5,D-3,x,C,2,N)),E(a(2.4,3.2,4.5,x,C,.3,N));for(let C of[10,50,90,D]){E(l([A,Y+.3,P,S-.3],C-4.5,C,x,.8));let N=E(o(new ze(S-Y-2,P-A-2).rotateX(-Math.PI/2).rotateY(Math.PI/2),k,(A+P)/2,C+.1,(Y+S)/2));N.castShadow=!1,w.push([A,Y,P,S,C])}}}{let A=h(0,361.5),P=s(1842464,{roughness:.5}),L=s(987154,{roughness:.5});for(let[D,E,k]of pn.strips){let Y=E;for(let S of k){l([361.9,Y-S+.2,363,Y-.2],D-1.3,D+1.3,L,0,A),l([363,Y-S+2.6,363.7,Y-2.6],D-1.05,D+1.05,P,0,A);for(let C of[Y-1.5,Y-S+1.5])o(new _e(.45,.45,.3,12).rotateZ(Math.PI/2),g,363.1,D,C,A);Y-=S}}}Q0({add:o,mat:s,group:h(0,361.5),x:363.75,rows:pn.strips.map(A=>A[0]),from:pn.strips[0][1]});{let{x:[A,P],y:[[L,D],[E,k]]}=pn.racks,Y=q=>(q.userData.stands=0,q),S=(q,et,lt,gt,xt=0)=>Y(l(q,et,lt,gt,xt)),C=P-1.5,N=s(8886330,{roughness:.55}),H=s(14674158,{roughness:.25,transparent:!0,opacity:.42}),F=s(2044755,{roughness:.5}),W=s(1918006,{roughness:.55}),j=s(3422011,{roughness:.6}),ut=s(9211795,{roughness:.35,metalness:.4}),pt=s(9053216,{roughness:.5}),mt=s(9278619,{roughness:.6}),Mt=s(12687976,{roughness:.9}),ft=(q,et,lt,gt,xt,tt,kt=24)=>{let Pt=C-kt,It=(q+et)/2,Ft=lt+gt*.66,$t=C-kt/2;S([Pt,q,C,et],lt+.2,Ft,xt,1.2),S([Pt-.4,q-.4,C+.4,et+.4],Ft,lt+gt,tt,1.4);for(let Yt of[It-(et-q)*.28,It+(et-q)*.28])S([C,Yt-2,C+1,Yt+2],Ft-3.4,Ft+2.6,ut,.4);for(let Yt of[It-7,It+7])S([$t-1,Yt-1,$t+1,Yt+1],lt+gt-.3,lt+gt+3,xt);S([$t-1.3,It-8,$t+1.3,It+8],lt+gt+2.4,lt+gt+4.4,xt,.9)},Q=(q,et,lt,gt,xt)=>{S([A+2.5,q,C-1,et],lt+.2,lt+gt,xt,1.1),S([A+2.3,q-.1,C-.9,et+.1],lt+gt/2-.3,lt+gt/2+.3,m);let tt=(q+et)/2;S([C-1.2,tt-6,C+.8,tt+6],lt+gt/2-1.2,lt+gt/2+1.2,m,.6);for(let kt of[q+5,et-5])S([C-1.2,kt-1.6,C-.4,kt+1.6],lt+gt/2-2,lt+gt/2+2,mt)},Z=(q,et,lt,gt)=>{S([A+3,q+.6,C-.8,et-.6],lt+.2,lt+gt-2,N,1.2),S([A+2.4,q,C,et],lt+gt-2.4,lt+gt,N,.8),S([C-.9,(q+et)/2-5,C-.4,(q+et)/2+5],lt+gt*.45,lt+gt*.45+5,T)},U=(q,et,lt,gt,xt)=>{S([A+4,q+1.6,C-2.2,et-1.6],lt+.8,lt+gt*.6,xt),S([A+3,q+.6,C-1,et-.6],lt+.2,lt+gt-1.8,H,1),S([A+2.4,q,C-.4,et],lt+gt-1.8,lt+gt,F,.8)},G=(q,et,lt,gt,xt,tt)=>{S([A+6,q,C-2,et],lt+.2,lt+tt,m,.5);let kt=(et-q-1.2)/gt,Pt=(tt-1.4)/xt,It=[mt,ut,j,Mt,mt,ut];for(let Ft=0;Ft<gt;Ft++)for(let $t=0;$t<xt;$t++){let Yt=q+.6+Ft*kt,Qt=lt+.8+$t*Pt;S([C-2.6,Yt+.6,C-1.9,Yt+kt-.6],Qt+.6,Qt+Pt*.55,It[(Ft*2+$t)%6]),S([C-2,Yt+.3,C-1.2,Yt+kt-.3],Qt+.3,Qt+Pt-.3,H),S([C-1.2,Yt+kt/2-1.2,C-.5,Yt+kt/2+1.2],Qt+Pt*.62,Qt+Pt*.62+.8,T)}},it=(q,et,lt,gt,xt,tt,kt)=>{Y(a(gt,gt,xt,tt,q,lt+.2,et)),Y(a(gt*.92,gt,1.2,kt,q,lt+xt,et))};ft(E+6,k-6,130,21,j,m),G(L+5,D-5,130,5,3,17),Z(E+4,E+29,90,22),Z(E+31,E+56,90,22),U(L+4,L+29,90,23,Mt),U(L+31,L+56,90,23,mt),Q(E+8,k-8,50,11,W),Q(E+8,k-8,61.2,11,j);for(let q=0;q<5;q++)it(C-6,L+7+q*7.6,50,3.1,17,[mt,j,pt,j,mt][q],q%2?pt:m);S([C-20,D-17,C-1,D-4],50.2,72,Mt,.4),ft(E+5,k-5,10,25,m,pt,26);for(let q=0;q<3;q++)it(C-9,L+12+q*18,10,7.6,17,T,mt)}{let{x:[A,P],z:[L,D]}=pn.fuses,E=h(1,862);l([A,860.8,P,861.6],L,D,T,0,E),l([A+2,860.6,P-2,861],L+2,D-2,s(9275778,{roughness:.8}),0,E),l([A+2.3,860,P-2.3,861],L+2.3,D-2.3,T,0,E),l([P-5,859.7,P-3.6,860.1],(L+D)/2-2.2,(L+D)/2+2.2,s(13618114,{roughness:.5}),0,E)}{let{rect:[A,P,L,D],z:E,colors:k}=pn.bins,Y=k.length,S=(D-P)/Y;for(let C of[A,L]){c([C,E,P],[C,E,D],1.1,g);for(let N of[P,D])c([C,E,N],[C===A?A-1:L,.6,N],1.1,g)}for(let C of[P,D])c([A,E,C],[L,E,C],1.1,g);k.forEach((C,N)=>{let H=P+N*S+1,F=H+S-2,W=s(C,{roughness:.35}),j=s(new ae(C).lerp(new ae(15263968),N===2?.55:.25).getHex(),{roughness:.3,transparent:!0,opacity:.78,side:Ee});l([A+1,H,L-1,F],E-1.2,E+1.6,m,.8);let ut=new _e(1,.86,E-5,40,12),pt=ut.attributes.position;for(let mt=0;mt<pt.count;mt++){let Mt=Math.atan2(pt.getZ(mt),pt.getX(mt)),ft=Math.hypot(pt.getX(mt),pt.getZ(mt)),Q=G=>Math.sign(G)*Math.abs(G)**.55,Z=.5-pt.getY(mt)/(E-5),U=1+.035*Z*Math.sin(Mt*9+N)+.02*Z*Math.sin(Mt*17);pt.setX(mt,Q(Math.cos(Mt))*ft*U*(L-A-6)/2),pt.setZ(mt,Q(Math.sin(Mt))*ft*U*(F-H-3)/2)}ut.computeVertexNormals(),o(ut,j,(A+L)/2,1.5+(E-5)/2,(H+F)/2),l([A-1.5,H+.5,L-1.5,F-.5],E+1.6,E+5.4,W,1.8);for(let mt=0;mt<3;mt++)l([A+5,H+7+mt*5.5,L-8,H+8+mt*5.5],E+5.2,E+5.7,W,.2)})}let{x:M,y:$,rim:b,power:R}=pn.lamp,z=Fo(i,[M,$,b+6],w);for(let A of[...f(),n])z.patch(A);let O=new he({color:15789542,roughness:.4,emissive:0,side:Ee});return p(v([[13.2,0],[12.9,5],[11.8,11],[9.8,17],[7,22],[4.2,25.5],[2,27],[1.2,33]],O,M,$,b),a(6.6,.9,9,T,M,e-9.2,$),a(.4,.4,e-9-b-32,T,M,b+32,$)),{setCeiling(A,P,L=1){z.set(A,P,R*(.3+.7*L)),O.emissive.setRGB(...P.map(D=>D/255),pe),O.emissiveIntensity=A?.95:0}}}function em(i,t,e){let n=t.length,s={uSoftInv:{value:new Be},uSoftOn:{value:!1},uSoftAt:{value:t.map(({at:[r,o,l],reach:a})=>new en(r,l,o,a))},uSoftColor:{value:t.map(()=>new at)}};return{patch(r){let o=r.onBeforeCompile,l=r.customProgramCacheKey();r.onBeforeCompile=(a,c)=>{o.call(r,a,c),i.updateWorldMatrix(!0,!1),s.uSoftInv.value.copy(i.matrixWorld).invert(),Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
            }`)},r.customProgramCacheKey=()=>l+"|soft"+n,r.needsUpdate=!0},set(r,o){o.forEach((l,a)=>s.uSoftColor.value[r+a].set(...l)),s.uSoftOn.value=s.uSoftColor.value.some(l=>l.lengthSq()>0)}}}var Sb=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);function Kf(i,t,e,n,s){return Array.from({length:t},(r,o)=>{let l=e+(n-e)*(o+.5)/t,a=[0,0,0];for(let h=0;h<i.length;h++){let u=Math.exp(-((((h+.5)/i.length-l)/s)**2));for(let f=0;f<3;f++)a[f]+=u*Sb(i[h][f])}let c=1/(s*Math.sqrt(Math.PI)*i.length);return a.map(h=>Math.min(1,h*c))})}var jf=48;function jh(i,t,{from:e=0,to:n=1,spread:s=.09,tint:r=16777215,strength:o=1}){let l=new mi(new Uint8Array(jf*4),1,jf),a=64,c=new Uint8Array(a*4);for(let f=0;f<a;f++)c.fill(255*Math.min(1,t((f+.5)/a)),f*4,f*4+4);let h=new mi(c,a,1);for(let f of[l,h])f.magFilter=f.minFilter=bn,f.needsUpdate=!0;let u=new Ge(i,new hn({map:l,alphaMap:h,transparent:!0,blending:ps,depthWrite:!1,toneMapped:!1,side:Ee,color:new ae(r).multiplyScalar(o)}));return u.visible=!1,u.raycast=()=>{},{mesh:u,show(f){u.visible=!!f,f&&(Kf(f,jf,e,n,s).forEach((p,d)=>l.image.data.set([...p.map(_=>_*255),255],d*4)),l.needsUpdate=!0)}}}var Eb=[[/netflix/i,"NETFLIX",["#4a0508","#070303"],"#e50914"],[/prime ?video|amazonvideo|avod/i,"prime video",["#1a98ff","#04244a"],"#ffffff"],[/spotify/i,"Spotify",["#1ed760","#06270f"],"#ffffff"],[/youtube/i,"YouTube",["#ff2a2a","#3a0505"],"#ffffff"],[/disney/i,"Disney+",["#0f58c8","#050c2e"],"#ffffff"],[/hbo|wbd|\bmax\b/i,"HBO Max",["#5a2be0","#0b0620"],"#ffffff"],[/skyshowtime/i,"SkyShowtime",["#7a2fd0","#12062a"],"#ffffff"],[/canal/i,"CANAL+",["#3a3a3e","#060607"],"#ffffff"],[/redlabs|tvn|^player$/i,"Player",["#ff7a1a","#3a1002"],"#ffffff"],[/polsat/i,"Polsat Box Go",["#ffb020","#5a1c00"],"#ffffff"],[/tvp/i,"TVP VOD",["#d3203a","#2a0610"],"#ffffff"],[/apple/i,"Apple TV+",["#4b4b52","#0a0a0c"],"#ffffff"],[/playtv|^tv$|watch tv/i,"TV",["#2f8fd8","#0a2f1c"],"#ffffff"],[/hdmi/i,"",["#3c4c66","#0c1018"],"#ffffff"]];function Tb(i){let t=String(i||"").trim(),[,e,n,s]=Eb.find(([r])=>r.test(t))??[0,"",["#3b5f8a","#0c1424"],"#ffffff"];return{text:e||t.slice(0,18)||"TV",colors:n,ink:s}}function nm(i){if(!i||["off","standby","unavailable","unknown"].includes(i.state))return null;let t=i.attributes||{};return t.app_name||t.source||t.app_id||"TV"}function im(i){let{text:t,colors:e,ink:n}=Tb(i),s=document.createElement("canvas");s.width=768,s.height=432;let r=s.getContext("2d"),o=r.createLinearGradient(0,0,500,432);o.addColorStop(0,e[0]),o.addColorStop(1,e[1]),r.fillStyle=o,r.fillRect(0,0,768,432);let l=r.createRadialGradient(170,40,0,170,40,460);l.addColorStop(0,"rgba(255,255,255,.22)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,768,432);let a=150;do r.font=`800 ${a-=6}px system-ui, sans-serif`;while(r.measureText(t).width>620);return r.fillStyle=n,r.textAlign="center",r.textBaseline="middle",r.fillText(t,384,216),s}function sm(i,t,e,[n,s]){let r=t.length,o=c=>Number(c).toFixed(2),l={uDownInv:{value:new Be},uDownOn:{value:!1},uDownAt:{value:t.map(({at:[c,h,u]})=>new at(c,u,h))},uDownCone:{value:t.map(({inner:c,outer:h})=>new Ut(h,c))},uDownColor:{value:t.map(()=>new at)}},a=e.map(c=>`k *= downGap(vDownP, uDownAt[i], vec4(${c.slice(0,4).map(o)}), ${o(c[4])});`).join(`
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
            }`)},c.customProgramCacheKey=()=>u+"|down"+r,c.needsUpdate=!0},set(c,h,u,f){let p=new ae().setRGB(...u.map(d=>d/255),pe).multiplyScalar(f);for(let d=c;d<c+h;d++)l.uDownColor.value[d].set(p.r,p.g,p.b);l.uDownOn.value=l.uDownColor.value.some(d=>d.lengthSq()>0)}}}function Rb(i,t=4,e=48){let n=[],s=[],r=([l,a,c,h])=>{for(let u=0;u<e;u++){let f=u/e*2*Math.PI,p=Math.cos(f),d=Math.sin(f),_=m=>Math.sign(m)*Math.abs(m)**(2/t);n.push(_(p)*a,l,(c+h)/2+_(d)*(h-c)/2)}};i.forEach(r);for(let l=0;l<i.length-1;l++)for(let a=0;a<e;a++){let c=l*e+a,h=l*e+(a+1)%e;s.push(c,c+e,h,h,c+e,h+e)}for(let[l,a]of[[i[0],!1],[i.at(-1),!0]]){let c=n.length/3;r(l);for(let h=1;h<e-1;h++)s.push(c,...a?[c+h+1,c+h]:[c+h,c+h+1])}let o=new ke;return o.setAttribute("position",new de(n,3)),o.setAttribute("uv",new de(new Float32Array(n.length/3*2),2)),o.setIndex(s),o.computeVertexNormals(),o}var Jf=(i,t,e,n=i/2)=>{let s=new be,r=i/2-n,o=t/2-n;return[[r,o],[-r,o],[-r,-o],[r,-o]].forEach(([l,a],c)=>s.absarc(l,a,n,c*Math.PI/2,(c+1)*Math.PI/2)),new Ue(s,{depth:e,bevelThickness:.3,bevelSize:.3,bevelSegments:2,curveSegments:12})};function rm({kit:i,room:t,top:e,tops:n,low:s,clear:r}){let{mat:o,add:l,box:a,cyl:c,rod:h}=i,u=({x:y,y:T,turn:v})=>{let I=(x=new ve)=>({g:x,b:(M,$,b,R,z=0)=>s(a(M,$,b,R,z,x)),c:(M,$,b,R,z,O,B)=>s(c(M,$,b,R,z,O,B,x)),r:(M,$,b,R)=>s(h(M,$,b,R,x)),a:(M,$,b=0,R=0,z=0)=>s(l(M,$,b,R,z,x)),l:(M,$,b)=>s(l(Rb(M,b),$,0,0,0,x)),face:(M,$,b,R)=>{let z=I();return z.g.position.set(M,$,b),z.g.rotation.x=-R,x.add(z.g),z}}),w=I();return w.g.position.set(y,e,T),w.g.rotation.y=v*Math.PI/180,t.add(w.g),w},f=o(1513242,{roughness:.4}),p=o(1052690,{roughness:.16}),d=o(658189,{roughness:.08}),_=o(12172480,{roughness:.25,metalness:.45}),m=o(13948634,{roughness:.18,metalness:.5}),g=o(15526367,{roughness:.35});{let y=u(n.airfryer),T=o(4144450,{roughness:.5}),v=o(12162668,{roughness:.28,metalness:.35}),I=(w,x,M)=>[w,x,-3-M,-3+M];y.l([I(.3,20.4,13.8),I(1.2,21.4,14.8),I(3,21.8,15.4)],f,5),y.l([I(3,21.8,15.4),I(17,22.1,15.7)],T,5),y.l([I(17,22.2,15.8),I(18.4,22.2,15.8)],p,5),y.l([I(18.4,22.1,15.7),I(26.4,21.1,14.7),I(28.2,20.5,14.1),I(29,19.4,13)],T,5),y.l([I(29,19.5,13.1),I(30.8,19.5,13.1),I(31.4,18.9,12.5)],d,5),y.b([-.12,12,.12,12.75],3,17,f);for(let w of[-10.6,10.6])y.a(new _e(2.1,2.5,4.6,20).rotateX(Math.PI/2),f,w,14.2,14.6),y.a(Jf(4.4,13.6,1.1),v,w,9.6,16.8)}{let y=u(n.coffee),T=-2.6;y.b([-11.8,-21.4,11.8,5],.4,34,p,1.2),y.b([-11.8,3,11.8,14.6],18.6,34,p,1.4),y.b([-11.8,4,-10.4,13],4,19.5,p,.4),y.b([10.4,4,11.8,13],4,19.5,p,.4),y.b([-11.8,4,11.8,21.4],.4,4.6,f,1),y.b([-10.2,6,10.2,20],4.6,4.9,_);for(let v=-9;v<=9;v+=1.5)y.b([v-.35,6.4,v+.35,19.6],4.9,5.05,f);y.a(Jf(9.4,15.4,.3,2),m,T,25.8,14.4),y.a(Jf(8.2,14.2,.4,1.5),d,T,25.8,14.6),y.b([T-3.2,15,T+3.2,15.4],27.4,31.6,o(5333098,{roughness:.25}),.1);for(let v of[-2,2])for(let I=0;I<4;I++)y.b([T+v-.8,15,T+v+.8,15.42],20.6+I*1.8,21.2+I*1.8,m);y.b([T-3,9.6,T+3,14],15.4,19,p,.8);for(let v of[-1.3,1.3])y.c(.55,.55,2.4,m,T+v,13.4,12.4);y.b([-10,-5,10,12.4],34,34.3,f,.1);for(let v=-4;v<=11.6;v+=1.7)y.b([-9.4,v-.3,9.4,v+.3],34.3,34.7,_,.1);y.b([-10,-20,10,-6.4],34,34.8,f,.35),y.b([-3,-8.6,3,-7.4],34.8,35.3,p,.2)}{let y=u(n.thermomix),T=o(16053490,{roughness:.16}),v=1.5;y.l([[.4,11,-11.5,12],[1.2,13.4,-14,14.8],[3,15,-15.6,16],[6,16,-16.2,15.6],[10,16.3,-16.3,13.8],[14,16.1,-16.3,11.2],[19,15.3,-16.1,7.6],[24,14,-15.6,4.2],[28,12.6,-14.7,1.8],[30.4,11.4,-13.6,.4],[31.4,10,-12.4,-.8]],T,3),y.l([[12,6.2,v-6.2,v+6.2],[30.2,9.9,v-9.9,v+9.9],[30.8,10.2,v-10.2,v+10.2]],_,2),y.l([[30.6,10.5,v-10.5,v+10.5],[31.8,10.5,v-10.5,v+10.5],[32.8,8.6,v-8.6,v+8.6],[33,4.4,v-4.4,v+4.4]],f,2),y.c(3.5,3.8,1.8,o(14672612,{roughness:.2}),0,32.8,v),y.c(2.6,2.6,.1,_,0,34.6,v),y.l([[14.5,1.5,v+6,v+8.4],[20,1.9,v+7,v+10.4],[27,2.4,v+8.4,v+12.4],[31,2.7,v+8.6,v+13],[32,2.2,v+8.6,v+12.4]],f,3);for(let x of[-11.4,11.4])y.r([x,31,-4],[x,31,5.5],1.35,f),y.a(new Me(1.35,14,10),f,x,31,5.5);let I=y.face(-1.6,7.6,14.9,.52);I.b([-8.4,-1.4,8.4,.7],-5.3,5.3,T,.6),I.b([-7.2,.2,7.2,.9],-4.4,4.4,d,.15);let w=y.face(10.2,7.8,13.6,.52);w.a(new _e(2.3,2.5,3.2,28).rotateX(Math.PI/2),m),w.a(new _e(1.9,1.9,.3,28).rotateX(Math.PI/2),T,0,0,1.7)}{let y=u(n.soda);y.b([-6.5,-10,6.5,0],.4,42,p,2.4),y.b([-6.5,-8,6.5,9],29,43,p,2.6),y.b([-6.5,-8,6.5,9],.4,2.4,p,.8),y.c(3.8,4.2,20,r,0,2.6,3.4),y.c(1.6,3.8,5.5,r,0,22.6,3.4)}{let y=u(n.kettle);y.c(8,8.3,2.6,g,0,.2,0),y.l([[3,7.9,-7.9,7.9],[12,7.4,-7.4,7.4],[21,6.7,-6.7,6.7],[22.4,6.2,-6.2,6.2],[23,5,-5,5]],g,2),y.c(4.6,5,.5,o(14276299,{roughness:.4}),0,22.9,0),y.b([-8.2,-1.8,-5,1.8],19.6,22,g,.8),y.a(new Tn(new Fn([[5.6,21],[9.4,21.4],[11.8,19.4],[12.2,12],[11.6,6.6],[9.6,5],[6.8,5.4]].map(([T,v])=>new at(T,v,0))),32,1.15,10),g),y.b([-2.1,6,2.1,7.5],15.6,18.4,new hn({color:4156415,toneMapped:!1}));for(let T of[-1.2,1.2])for(let v of[11.6,13.6])y.b([T-.6,6.4,T+.6,7.8],v,v+.6,_);y.b([-.8,7,.8,9.2],.9,2.2,f,.3)}}var om=["kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"];function am({root:i,kit:t,season:e,wallHeight:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,paintWalls:h}=t,u=19,f=()=>(u=u*16807%2147483647)/2147483647,p=(X,K,dt=i)=>{let ht=new ve;return ht.userData.tap=[X,K],dt.add(ht),ht},d=p("surface","kuchnia"),_=X=>(X.userData.stands=-1,X),m=t.track(new he({color:15855854,roughness:.1})),g=t.track(new he({color:723725,roughness:.08})),y=s(11118500,{roughness:.8}),T=s(15658475,{roughness:.3}),v=s(1315862,{roughness:.95}),I=s(1513242,{roughness:.4}),w=s(12172480,{roughness:.25,metalness:.45}),x=s(2500651,{roughness:.6}),M=s(3816255,{roughness:.45}),$=s(12618316,{roughness:.6});h(un.walls);let b=220,R=64,z=qe(1024,300,(X,K,dt)=>{X.fillStyle="#c99a62",X.fillRect(0,0,K,dt);for(let ct=0;ct<420;ct++)X.fillStyle=`rgba(${["150,100,52","226,184,126","178,126,70"][ct%3]},${.08+f()*.16})`,X.fillRect(f()*K-100,f()*dt,120+f()*420,1+f()*3);let ht=(ct,vt,bt,Lt,st)=>{X.strokeStyle=`rgba(74,44,20,${st})`,X.lineWidth=Lt,X.beginPath(),X.moveTo(ct,vt),X.bezierCurveTo(ct+bt*.3,vt+f()*8-4,ct+bt*.6,vt+f()*8-4,ct+bt,vt+f()*6-3),X.stroke()};for(let ct=0;ct<46;ct++)ht(f()*K,f()*dt,40+f()*160,.8+f()*1.6,.22+f()*.4);for(let ct=0;ct<7;ct++){let vt=f()*K,bt=20+f()*(dt-40);X.fillStyle="rgba(88,54,26,.55)",X.beginPath(),X.ellipse(vt,bt,7,4,0,0,7),X.fill();for(let Lt of[-7,7])ht(vt-40,bt+Lt,80,1,.3)}});z.wrapS=z.wrapT=Pn;let O=r(z,{roughness:.45}),B=(X,K,dt=d)=>{let{position:ht,normal:ct,uv:vt}=X.attributes;for(let bt=0;bt<ht.count;bt++){let Lt=[ht.getX(bt),ht.getZ(bt)],st=Math.abs(K?ct.getZ(bt):ct.getX(bt))>.7;vt.setXY(bt,(st?ht.getY(bt):Lt[K])/b,(Math.abs(ct.getY(bt))>.7||st?Lt[1-K]:ht.getY(bt))/R)}return o(X,O,0,0,0,dt)},A=([X,K,dt,ht],ct,vt)=>new Ce(dt-X,vt-ct,ht-K).translate((X+dt)/2,(ct+vt)/2,(K+ht)/2),[P,,L,D]=un.room,{depth:E,top:k,thick:Y,plinth:S,upper:C}=un,N=k-Y,H={e:(X,K,dt,ht)=>[L-ht,X,L-dt,K],w:(X,K,dt,ht)=>[P+dt,X,P+ht,K],s:(X,K,dt,ht)=>[X,D-ht,K,D-dt]},F=(X,K,dt,ht,ct,vt,bt=m)=>l(H[X](K+.2,dt-.2,vt-1.9,vt),ht,ct,bt,.3,d),W=(X,K,dt,ht,ct)=>ct.slice(1).forEach((vt,bt)=>_(F(X,K,dt,ct[bt]+.2,vt-(bt<ct.length-2?1.8:.4),ht))),j=(X,K,dt,ht=N)=>{_(l(H[X](K,dt,.5,E-2),S,ht,y,0,d)),_(B(A(H[X](K,dt,.5,E-6),.4,S),X==="s"?0:1))},ut=un.east,pt=un.west,mt=un.south,Mt=D-E;j("s",P+E-2,L-E+2),j("e",ut.tower[1],D-.5),j("w",pt.end,pt.bowl[1]-2),j("w",pt.bowl[1]-2,pt.bowl[3]+2,76),j("w",pt.bowl[3]+2,D-.5),_(l(H.w(pt.bowl[1]-2,pt.bowl[3]+2,.5,3),76,N,y,0,d)),_(l(H.w(pt.bowl[1]-2,pt.bowl[3]+2,E-6,E-2),76,N,y,0,d));let ft=[S+.3,N-2];{let X=L-E-mt.filler;for(let K of mt.doors)_(F("s",X-K,X,...ft,E)),X-=K;for(let[K,dt]of[[L-E-mt.filler,L-E],[P+E,X]])_(F("s",K,dt,...ft,E-.6))}for(let X of["e","w"])_(F(X,Mt-5,Mt,...ft,E-.6));_(F("e",ut.tower[1],ut.hob[0],...ft,E)),W("e",...ut.hob,E,[S,...un.drawers,N]),_(F("w",pt.split,Mt-5,...ft,E)),W("w",pt.end,pt.split,E,[S,...un.drawers,N]),_(l(H.w(pt.end-1.8,pt.end,.5,E),.4,N,T,.2,d));let Q=ei.find(X=>X.id==="kuchnia"),Z=E+2,U=pt.bowl,G=(X,K)=>{let dt=ct=>ct.map(vt=>new Ut(...vt)),ht=new be(dt(X));return K&&ht.holes.push(new wn(dt(K))),new Ue(ht,{depth:Y,bevelEnabled:!1}).rotateX(Math.PI/2).translate(0,k,0)},it=([X,K,dt,ht])=>[[X,K],[dt,K],[dt,ht],[X,ht]],q=D-.5;_(B(G(it([P+.5,pt.end-1.8,P+Z,q]),it([U[0]-.4,U[1]-.4,U[2]+.4,U[3]+.4])),1)),_(B(G(it([L-Z,ut.tower[1],L-.5,q])),1)),_(B(G(it([P+Z+.1,D-Z,L-Z-.1,q])),0)),B(G(it([Q.rect[0]+.2,q,Q.rect[2]-.2,Q.rect[3]-Q.depth-3.6])),0),B(A(H.e(ut.tower[1],q,.5,1.6),k,C.z0),1),B(A(H.w(pt.end,q,.5,1.6),k,C.z0),1);for(let[X,K]of[[P+1.6,Q.rect[0]],[Q.rect[2],L-1.6]])B(A(H.s(X,K,.5,1.6),k,C.z0),0);for(let[X,K]of[["e",ut.uppers],["w",pt.uppers]]){let dt=C.mid;l(H[X](K[0],K.at(-1),.5,C.depth-2),C.z0,C.z1,T,0,d),K.slice(1).forEach((ht,ct)=>{F(X,K[ct],ht,C.z0+.1,dt-1.8,C.depth),F(X,K[ct],ht,dt+.2,C.z1,C.depth)})}{let[X,K]=ut.tower,dt=un.towerH,ht=(Tt,Zt,Kt,Bt=E)=>F("e",X,K,Tt,Zt,Bt,Kt),ct=L-E;l(H.e(X,K,.5,E-2),S,dt,T,0,d),B(A(H.e(X,K,.5,E-6),.4,S),1),ht(S+.2,36.4,m),ht(38.3,65.4,m),ht(65.4,68.2,T,E-1.5);let vt=[68.7,128.2],bt=[129.7,169];ht(...vt,g,E+.4),ht(...bt,g,E+.4),ht(171.9,dt,m);let Lt=new hn({color:16722464,toneMapped:!1}),st=ct-.55,yt=(Tt,Zt,Kt,Bt,ee,ie=.2)=>{let Et=l([st-ie,Tt,st+.2,Zt],Kt,Bt,ee,0,d);return Et.castShadow=!1,Et},Dt=s(2500394,{roughness:.15}),Gt=s(3947841,{roughness:.4});yt(X+9,K-9,78.5,110.5,Dt),yt(X,K,116.7,117.2,Gt),yt(X+26,X+34,121.5,123.5,Lt,.25),l([ct-5,X+5,ct-3.4,K-5],113,114.5,I,.5,d);for(let Tt of[X+7,K-7])l([ct-3.6,Tt-1,ct,Tt+1],113.2,114.3,I,0,d);yt(X+11,K-23,139.5,154.5,Dt),yt(K-14.2,K-13.8,bt[0]+.5,bt[1]-.5,Gt),yt(K-10,K-4.5,160.5,162.7,Lt,.25);for(let Tt=0;Tt<6;Tt++)yt(K-8.5,K-6,140.5+Tt*2.8,140.9+Tt*2.8,Gt)}let et=new he({color:9407108,transparent:!0,opacity:.22,roughness:.05,depthWrite:!1}),lt=new he({color:14674154,transparent:!0,opacity:.38,roughness:.05,depthWrite:!1});{let[X,K,dt,ht]=un.display.rect,ct=un.display.h,vt=[92,130];for(let st of[[X,K+2,X+1.8,ht],[dt-1.8,K+2,dt,ht]])l(st,S,ct,T,0,d);l([X+1.8,ht-1.5,dt-1.8,ht],S,ct,$,0,d),l([X,K+2,dt,ht],ct-1.8,ct,T,0,d),B(A([X+1,K+6,dt,ht],.4,S),0);for(let st of[S,48,vt[0]-1.8,110,vt[1],160,190])B(A([X+1.8,K+2.4,dt-1.8,ht-1.5],st,st+1.8),0);B(A([(X+dt)/2-.9,K+2.4,(X+dt)/2+.9,ht-1.5],vt[0],vt[1]),0);for(let[st,yt]of[[S+.3,vt[0]-2],[vt[1]+2,ct]]){let Dt=(Tt,Zt,Kt,Bt)=>[[Tt,Zt],[Kt,Zt],[Kt,Bt],[Tt,Bt]].map(ee=>new Ut(...ee)),Gt=new be(Dt(X,st,dt,yt));Gt.holes.push(new wn(Dt(X+7,st+7,dt-7,yt-7))),o(new Ue(Gt,{depth:2,bevelEnabled:!1}),m,0,0,K,d),o(new ze(dt-X-14,yt-st-14).rotateY(Math.PI),et,(X+dt)/2,(st+yt)/2,K+1,d).castShadow=!1}let bt=(st,yt,Dt,Gt,Tt)=>{a(Gt,Gt*.8,Tt,lt,st,Dt,yt,d).castShadow=!1},Lt=(X+dt)/2;for(let st of[131.8,161.8,191.8])for(let yt of[-9,0,9])bt(Lt+yt,K+15,st,3.2,11);for(let[st,yt]of[[-9,111.8],[9,111.8]])bt(Lt+st,K+14,yt,4.2,14);[[3096362,1710620],[8014366,13213770],[2106410,10132898],[5909020,1710620]].forEach(([st,yt],Dt)=>{let Gt=Lt+(Dt%2?7:-7),Tt=Dt<2?S+1.8:49.8;a(3.6,3.6,17,s(st,{roughness:.15}),Gt,Tt,K+15,d),a(1.3,3.4,5,s(st,{roughness:.15}),Gt,Tt+17,K+15,d),a(1.4,1.4,5,s(yt,{roughness:.4}),Gt,Tt+22,K+15,d)})}{let[X,K,dt]=un.fridge.at,{h:ht,d:ct,split:vt}=un.fridge,bt=X+ct,Lt=6;l([X,K+.3,bt-7.5,dt-.3],2,ht-1,v,.5,d),l([bt-7,K+.5,bt-2,dt-.5],.4,Lt,I,0,d);for(let[Bt,ee]of[[K,vt-.3],[vt+.3,dt]])l([bt-7,Bt,bt,ee],Lt,ht,g,1.6,d);for(let Bt of[vt-4,vt+4]){l([bt+2.6,Bt-1.3,bt+4.6,Bt+1.3],66,142,g,.8,d);for(let ee of[69,139])l([bt-.5,Bt-1,bt+3,Bt+1],ee-1.5,ee+1.5,I,0,d)}let st=(Bt,ee,ie,Et,Xt,ce=.25)=>{let ne=l([bt-.4,Bt,bt+ce,ee],ie,Et,Xt,0,d);return ne.castShadow=!1,ne},[yt,Dt]=[vt+9,dt-5];st(yt,Dt,74,124,M,.35),st(yt+1.2,Dt-1.2,75.2,109,s(328966,{roughness:.6}),.45),st(yt+1.2,Dt-1.2,75.2,77.5,M,1.6);for(let Bt of[yt+8,Dt-8])st(Bt-2.6,Bt+2.6,98,108,w,.9);let Gt=new hn({color:3842303,toneMapped:!1});st((yt+Dt)/2+.4,(yt+Dt)/2+1.8,115,116.4,Gt,.5);let Tt=s(3816255,{roughness:.4}),[Zt,Kt]=[K+3.5,vt-7.5];for(let Bt of[90,124])st(Zt,Kt,Bt,Bt+.4,Tt);for(let Bt of[Zt,Kt])st(Bt-.2,Bt+.2,90,124.4,Tt);st(K+4,K+12,ht-9,ht-8,w)}_(l([L-56.8,(ut.hob[0]+ut.hob[1])/2-29.5,L-4.8,(ut.hob[0]+ut.hob[1])/2+29.5],k,k+.6,s(789518,{roughness:.35}),.2,d));{let[X,K,dt,ht]=pt.sink,[ct,vt]=pt.tap,bt=k+.9,Lt=s(13948634,{roughness:.18,metalness:.5}),st=s(1052947,{roughness:.6}),yt=new be(it(pt.sink).map(Xt=>new Ut(...Xt)));yt.holes.push(new wn(it([U[0]+.6,U[1]+.6,U[2]-.6,U[3]-.6]).map(Xt=>new Ut(...Xt)))),_(o(new Ue(yt,{depth:.9,bevelEnabled:!1}).rotateX(Math.PI/2),x,0,bt,0,d)),_(t.tub(U,77,bt-.1,78.6,.8,4,x));for(let Xt of[11,18.4,25.7,33])_(l([X+Xt-.8,U[3]+.4,X+Xt+.8,ht-3.3],bt-.2,bt+.35,x,.25,d));for(let[Xt,ce,ne,De]of[[X+3.3,ht-3.4,dt-3.3,ht-3.1],[X+3.2,U[3],X+3.5,ht-3.2],[dt-3.5,U[3],dt-3.2,ht-3.2]])_(l([Xt,ce,ne,De],bt,bt+.06,st,0,d));let Dt=(U[0]+U[2])/2,Gt=U[1]+26;_(a(5.7,5.7,.4,w,Dt,78.6,Gt,d)),_(a(3.9,3.9,.1,st,Dt,79,Gt,d)),_(a(1.9,1.9,.5,Lt,Dt,79,Gt,d)),_(a(2,2,.5,Lt,X+37.5,bt,vt,d));let Tt=new ve;Tt.position.set(ct,bt,vt),Tt.rotation.y=Math.atan2(vt-Gt,Dt-ct)+.25,d.add(Tt);let Zt=(...Xt)=>_(a(...Xt,Tt)),Kt=7.65,Bt=23.15;Zt(2.65,2.65,.9,Lt,0,0,0),Zt(2.25,2.25,8.4,x,0,.9,0),Zt(1.2,1.2,Bt-9.3,x,0,9.3,0);let ee=170*Math.PI/180;_(o(new gn(Kt,1.2,12,28,ee).rotateY(Math.PI),x,Kt,Bt,0,Tt));let ie=Kt-Math.cos(ee)*Kt,Et=Bt+Math.sin(ee)*Kt;_(c([ie,Et,0],[ie+Math.sin(Math.PI-ee)*1.8,Et-1.8,0],1.22,Lt,Tt)),_(c([0,4.4,0],[-6.8,4.4,0],2.05,x,Tt)),_(c([-5.7,5,0],[-5.7,11.9,0],.55,x,Tt))}rm({kit:t,room:d,top:k,tops:un.tops,low:_,clear:lt});let gt=s(15722972,{roughness:1});t.blind(un.blind,D,-1,gt,s(9077624,{roughness:.5,metalness:.3}));let xt=p("lamp","gwiazdy_kuchnia",e),tt=new he({color:13885168,transparent:!0,opacity:.75,roughness:.2,emissive:7317759,emissiveIntensity:0}),kt=new he({color:11126e3,roughness:.3,emissive:3112447,emissiveIntensity:0});xt.userData.wall=[1,D];let Pt=new hn({map:qe(64,64,(X,K)=>{let dt=X.createRadialGradient(K/2,K/2,0,K/2,K/2,K/2);dt.addColorStop(0,"rgba(214,232,255,1)"),dt.addColorStop(.22,"rgba(120,176,255,.75)"),dt.addColorStop(1,"rgba(120,176,255,0)"),X.fillStyle=dt,X.fillRect(0,0,K,K)}),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0});{let X=un.blind,K=D-4,dt=[],ht=yt=>(yt.castShadow=!1,xt.add(yt),yt);un.stars.forEach(([yt,Dt,Gt],Tt)=>{let Zt=Gt?11:6,Kt=Zt*.42,Bt=(Et,Xt)=>Array.from({length:10},(ce,ne)=>{let De=Math.PI/2+ne*Math.PI/5,Jt=ne%2?Xt:Et;return new Ut(Math.cos(De)*Jt,Math.sin(De)*Jt)}),ee=new be(Bt(Zt,Kt));Gt&&ee.holes.push(new wn(Bt(Zt*.72,Kt*.72)));let ie=ht(new Ge(new Ue(ee,{depth:1,bevelEnabled:!1}).translate(0,0,-.5),tt));ie.position.set(yt,Dt,K),ie.rotation.y=[.5,-.35,.1,.3,-.6,.15,-.3,.2][Tt%8];for(let Et=0;Et<10;Et++)if(Gt||Et%2===0){let Xt=Math.PI/2+Et*Math.PI/5,ce=(Et%2?Kt:Zt*(Gt?.8:.6))*(Gt?.88:1),ne=Math.cos(Xt)*ce;dt.push([yt+ne*Math.cos(ie.rotation.y),Dt+Math.sin(Xt)*ce,K-ne*Math.sin(ie.rotation.y)])}c([yt,Dt+Zt,K],[yt,X.z-2,K],.15,gt,xt).castShadow=!1;for(let Et=Dt+Zt+8,Xt=Tt;Et<X.z-4;Et+=10,Xt++)dt.push([yt+(Xt%2?1.6:-1.6),Et,K]);ht(new Ge(new Me(Gt?11:7,8,6),Oi)).position.set(yt,Dt,K)});let ct=new Be,vt=ht(new li(new Me(.75,8,6),kt,dt.length));dt.forEach(([yt,Dt,Gt],Tt)=>vt.setMatrixAt(Tt,ct.makeTranslation(yt,Dt,Gt)));let bt=D-12,Lt=dt.filter(([yt,Dt])=>yt>X.span[0]+3&&yt<X.span[1]-3&&Dt>X.bottom&&Dt<X.z-9),st=ht(new li(new ze(7,7).rotateY(Math.PI),Pt,Lt.length));st.raycast=()=>{},st.receiveShadow=!1,Lt.forEach(([yt,Dt],Gt)=>st.setMatrixAt(Gt,ct.makeTranslation(yt,Dt,bt)))}let It=un.pendant,Ft=s(15790060,{roughness:.5}),$t=s(12884554,{roughness:.3,metalness:.45}),Yt={},Qt=X=>X.traverse(K=>{K.isMesh&&(K.castShadow=!1)});{let X=p("lamp","kuchnia_sufit"),K=It.a/2,dt=ct=>[It.x-ct,It.y-ct,It.x+ct,It.y+ct],ht=Yt.kuchnia_sufit=new he({color:16052972,roughness:.4,emissive:0});l(dt(6),n-3.4,n-.4,Ft,.4,X),l(dt(3),n-4,n-3.4,$,0,X),c([It.x,n-4,It.y],[It.x,It.z+It.h,It.y],.3,Ft,X),l(dt(K),It.z,It.z+11,Ft,.2,X),l(dt(K+.1),It.z+11,It.z+14.5,$,0,X),l(dt(K),It.z+14.5,It.z+It.h,Ft,.2,X),o(new _e(K-.6,K-.6,.6,24),ht,It.x,It.z-.1,It.y,X),o(new Me(16,10,8).scale(1,1.6,1),Oi,It.x,It.z+18,It.y,X),Qt(X)}{let X=p("lamp","kuchnia_blat"),K=Yt.kuchnia_blat=new he({color:16052972,roughness:.4,emissive:0});for(let dt of un.spots.xs)a(4.8,4.8,11,Ft,dt,n-11.4,un.spots.y,X),a(4.2,4.2,.5,$t,dt,n-11.7,un.spots.y,X),a(2.9,2.9,.4,K,dt,n-11.95,un.spots.y,X),o(new Me(12,10,8),Oi,dt,n-7,un.spots.y,X);Qt(X)}let rt=sm(i,[{at:[It.x,It.y,It.z-.5],inner:.72,outer:.05},...un.spots.xs.map(X=>({at:[X,un.spots.y,n-12],inner:.93,outer:.5}))],[[P,pt.end,P+Z,D,k-.5],[L-Z,ut.tower[1],L,D,k-.5],[P,D-Z,L,D,k-.5],[P,pt.end,P+C.depth,D,C.z0+.5],[L-C.depth,ut.tower[1],L,D,C.z0+.5]],[P,552]),V=X=>{let K=X.onBeforeCompile,dt=X.customProgramCacheKey(),ht=ct=>ct.toFixed(2);X.onBeforeCompile=(ct,vt)=>{K.call(X,ct,vt),ct.fragmentShader=ct.fragmentShader.replace("#include <opaque_fragment>",`{
          vec3 eyeP = (uDownInv * vec4(cameraPosition, 1.0)).xyz, look = normalize(vDownP - eyeP), nrm = normalize(mat3(uDownInv) * inverseTransformDirection(normal, viewMatrix)), ray = reflect(look, nrm);
          float fres = 0.06 + 0.32 * pow(1.0 - clamp(-dot(look, nrm), 0.0, 1.0), 4.0);
          vec3 around = (reflectedLight.indirectDiffuse + reflectedLight.directDiffuse + totalEmissiveRadiance) / max(diffuseColor.rgb, vec3(0.003));
          vec3 env = mix(vec3(0.42, 0.40, 0.38), vec3(0.95), smoothstep(-0.25, 0.35, ray.y));
          float t = (${ht(D)} - vDownP.z) / max(ray.z, 0.001); vec3 q = vDownP + ray * t;
          if (ray.z > 0.001) env += 1.6 * smoothstep(${ht(Q.rect[0])}, ${ht(Q.rect[0]+6)}, q.x) * (1.0 - smoothstep(${ht(Q.rect[2]-6)}, ${ht(Q.rect[2])}, q.x)) * smoothstep(${ht(k)}, ${ht(k+6)}, q.y) * (1.0 - smoothstep(${ht(un.blind.bottom-6)}, ${ht(un.blind.bottom)}, q.y));
          env *= mix(1.0, 0.35, smoothstep(0.5, 0.9, nrm.y));                 // płyta: nad nią jest ciemny spód szafek
          outgoingLight += around * env * fres * 0.8;
          if (uDownOn) for (int i = 0; i < ${rt.n}; i++) {
            vec3 d = uDownAt[i] - vDownP; float along = dot(d, ray), miss = length(d - ray * along);
            if (along > 0.0) outgoingLight += uDownColor[i] * (0.9 * (1.0 - smoothstep(3.0, 5.0, miss)) + 0.10 * (1.0 - smoothstep(4.0, 26.0, miss)));
          }
        }
        #include <opaque_fragment>`)},X.customProgramCacheKey=()=>dt+"|lakier",X.needsUpdate=!0},ot={kuchnia_sufit:{power:It.power,first:0,count:1,on:!1,rgb:[255,255,255],level:0},kuchnia_blat:{power:un.spots.power,first:1,count:3,on:!1,rgb:[255,255,255],level:0}};return{patch(X){rt.patch(X),(X===m||X===g)&&V(X)},lamps:Object.values(ot),setLamp(X,K,dt=[255,255,255],ht=1){let ct=K?.3+.7*ht:0;if(X==="gwiazdy_kuchnia"){kt.emissiveIntensity=1.6*ct,tt.emissiveIntensity=.55*ct,Pt.opacity=.8*ct;return}let vt=ot[X];Object.assign(vt,{on:K,rgb:dt,level:vt.power*ct}),rt.set(vt.first,vt.count,dt,vt.level),Yt[X].emissive.setRGB(...dt.map(bt=>bt/255),pe),Yt[X].emissiveIntensity=ct}}}var lm=["jadalnia_2","jadalnia_1"];function cm({root:i,kit:t,season:e,everyday:n,plant:s,wallHeight:r}){let{mat:o,textured:l,add:a,box:c,cyl:h,rod:u,paintWalls:f}=t,p=77,d=()=>(p=p*16807%2147483647)/2147483647,_=(U,G,it=i)=>{let q=new ve;return q.userData.tap=[U,G],it.add(q),q},m=_("surface","jadalnia"),g=o(15921389,{roughness:.22}),y=o(1776414,{roughness:.42}),T=o(723725,{roughness:.7}),v=o(12172480,{roughness:.25,metalness:.45}),I=o(15000287,{roughness:.4});f(zs.walls);let{x:w,y:x,l:M,w:$,h:b}=zs.table,R=t.track(g.clone());R.roughness=.08;{let U=l(qe(64,256,(q,et,lt)=>{q.fillStyle="#b89d80",q.fillRect(0,0,et,lt);for(let gt=0;gt<90;gt++)q.fillStyle=`rgba(${d()<.5?"120,92,66":"214,190,162"},${.1+d()*.18})`,q.fillRect(d()*et,d()*lt,1+d()*2,30+d()*120)}),{roughness:.7});c([w-M/2,x-$/2,w+M/2,x+$/2],b-4,b,R,.4,m);let G=c([w-62,x-28,w+62,x+28],b-12,b-4,g,0,m).geometry.attributes.position;for(let q=0;q<G.count;q++)G.getY(q)<0&&G.setXYZ(q,G.getX(q)*.985,G.getY(q),G.getZ(q)*.96);c([w-55,x-27,w+55,x+27],.4,4.4,g,.3,m);let it=(q,et,lt)=>{let tt=new be([[-et*34-11,b-12],[-et*34+11,b-12],[et*34+11,4.4],[et*34-11,4.4]].map(It=>new Ut(...It))),kt=new Ue(tt,{depth:15,bevelEnabled:!1}),Pt=kt.attributes.uv;for(let It=0;It<Pt.count;It++)Pt.setXY(It,Pt.getX(It)/60,Pt.getY(It)/90);a(kt,lt,w,0,q,m)};it(x-16,1,U),it(x+1,-1,g)}let z=o(3107381,{roughness:.55,side:Ee}),O=o(4950591,{roughness:.55,side:Ee}),B=o(15987170,{roughness:.7,side:Ee}),A=(U,G,it,q,et,lt)=>{let gt=[],xt=[];for(let{a:Pt,reach:It,rise:Ft,sag:$t,width:Yt,from:Qt}of U){let rt=Math.cos(Pt),V=Math.sin(Pt),ot=K=>[It*K**1.25,Ft*Math.sin(K*$t)/Math.sin(Math.min($t,Math.PI/2))],X=gt.length/3;for(let K=0;K<=9;K++){let dt=K/9,[ht,ct]=ot(dt),vt=(dt-Qt)/(1-Qt),bt=vt<=0?.35:Math.max(.3*(1-vt),Yt/2*Math.sin(Math.PI*Math.min(1,vt)**.75));for(let Lt of[-1,0,1])gt.push(rt*ht-V*Lt*bt,ct+Math.abs(Lt)*bt*.28,V*ht+rt*Lt*bt);if(K<9)for(let Lt of[0,1]){let st=X+K*3+Lt;xt.push(st,st+3,st+1,st+1,st+3,st+4)}}}let kt=new ke;return kt.setAttribute("position",new de(gt,3)),kt.setIndex(xt),kt.computeVertexNormals(),a(kt,G,it,q,et,lt)},P=({x:U,y:G,r:it,h:q,leaves:et,blooms:lt},gt,xt=m)=>{let tt=Array.from({length:et},(kt,Pt)=>{let It=(Pt+.5)/et;return{a:Pt*2.4+d()*.3,reach:it*(.3+.7*It)*(.88+d()*.12),rise:q*(1-.5*It)*(.88+d()*.12),sag:1.45+It*.95,width:it*(.27+d()*.07),from:.4}});A(tt.filter((kt,Pt)=>Pt%3),z,U,gt,G,xt),A(tt.filter((kt,Pt)=>Pt%3===0),O,U,gt,G,xt),A(Array.from({length:lt},(kt,Pt)=>({a:.6+Pt*2.3,reach:it*.5,rise:q*1.12,sag:1.5,width:it*.2,from:.8})),B,U,gt,G,xt)};{let U=zs.plant,G=o(13213770,{roughness:.25,metalness:.45});h(5.6,5,7.5,y,U.x,b,U.y,m),h(5.7,5.6,4,G,U.x,b+7.5,U.y,m),P(U,b+10),h(17,13,28,o(9277588,{roughness:.6}),s.x,.4,s.y,n),h(15.5,15.5,.6,o(3812386,{roughness:1}),s.x,28,s.y,n),P(s,27,n)}let L=new ve;e.add(L);let D=o(12850716,{roughness:.95}),E=new he({transparent:!0,roughness:1,map:qe(256,256,Ab)});t.track(E);let k=43,Y=56,S=.13,C=H(),N=(U,G,it)=>{let q=kt=>{let Pt=new ve;return Pt.position.set(U,0,G),Pt.rotation.y=it,kt.add(Pt),Pt},et=q(m),lt=(kt,Pt,It,Ft,$t=0,Yt=et)=>a(kt,Pt,It,Ft,$t,Yt);lt(C.sled,v,0,.4),lt(C.legBack,I,0,0),lt(C.legFront,y,0,0),lt(C.seat,y,0,0);let gt=new ve;gt.position.set(-19,44,0),gt.rotation.z=S,et.add(gt),lt(C.pad,y,-2.2,0,0,gt),lt(C.shell,g,-4.2,0,0,gt);for(let kt of[10,17,24,31,38])lt(C.seam,T,1.85,kt,0,gt);lt(C.handle,v,-1,Y-1.6,0,gt);let xt=q(L),tt=new ve;tt.position.copy(gt.position),tt.rotation.copy(gt.rotation),xt.add(tt),lt(C.cover,D,-1.2,Y-21.6,0,tt),lt(C.print,E,-6.35,Y-23,0,tt).castShadow=!1};for(let U of zs.chairs)N(U,x-zs.seat,-Math.PI/2),N(U,x+zs.seat,Math.PI/2);function H(){let U=Yt=>new be(Yt.map(Qt=>new Ut(...Qt))),G=(Yt,Qt,rt)=>new Ue(Yt,{depth:Qt-2*rt,bevelEnabled:rt>0,bevelThickness:rt,bevelSize:rt,bevelOffset:-rt,bevelSegments:3,curveSegments:16}).translate(0,0,rt),it=k/2,q=k/2-3,et=U([[-q,0],[q,0],[it,Y],[8.5,Y]]);et.absarc(0,Y,8.5,0,Math.PI,!0),et.lineTo(-it,Y),et.closePath();let lt=(Yt,Qt=0)=>Yt.rotateY(Math.PI/2).translate(Qt,0,0),gt=[17,38],xt=[-19,3],tt=Math.hypot(gt[0]-xt[0],gt[1]-xt[1]),kt=Math.atan2(gt[0]-xt[0],gt[1]-xt[1]),Pt=(Yt,Qt)=>lt(G(U([[-10.5,0],[10.5,0],[19.5,tt],[-19.5,tt]]),Yt,0)).translate(Qt,0,0).rotateZ(-kt).translate(xt[0],xt[1],0),It=new be;It.moveTo(-21,40),It.lineTo(-21,47),It.quadraticCurveTo(0,45,14,47),It.absarc(15,40,7,Math.PI/2,-Math.PI/2,!0),It.lineTo(13,35),It.absarc(14,39.5,1.5,-Math.PI/2,Math.PI/2,!1),It.closePath();let Ft=new be;Ft.moveTo(24,-19),Ft.lineTo(-8,-19),Ft.absarc(-8,0,19,-Math.PI/2,Math.PI/2,!0),Ft.lineTo(24,19),Ft.lineTo(24,15.5),Ft.lineTo(-8,15.5),Ft.absarc(-8,0,15.5,Math.PI/2,-Math.PI/2,!1),Ft.lineTo(24,-15.5),Ft.closePath();let $t=U([[-it+1.5,-21],[it-1.5,-21],[it+1,23],[-it-1,23]]);return{pad:lt(G(et,4,1.4)),shell:lt(G(et,2,.4)),handle:new _e(1,1,18,14).rotateX(Math.PI/2),seam:new Ce(.2,.7,k-5),legBack:Pt(1.6,-1.6),legFront:Pt(2.2,0),seat:G(It,k-2,1).translate(0,0,-(k-2)/2),sled:new Ue(Ft,{depth:1.6,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2).translate(0,1.6,0),cover:lt(G($t,9.6,2.4),-4.8),print:new ze(38,38).rotateY(-Math.PI/2)}}let F=zs.pendants,W=o(2500138,{roughness:.35,metalness:.3}),j={},ut=c([w-F.step-5,x-4,w+F.step+5,x+4],r-3.5,r-.5,y,0,m);ut.castShadow=!1,ut.raycast=()=>{};let pt=new he({color:13620180,transparent:!0,opacity:.2,roughness:.05,depthWrite:!1}),mt=(()=>{let it=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([lt,gt])=>new at(lt*14.5,11.5,gt*14.5)),q=it.map(lt=>new at(lt.x*1.08,-11.5,lt.z*1.08)),et=new at(0,11.5-1.5,0);return it.flatMap((lt,gt)=>{let xt=(gt+1)%4,tt=lt.clone().add(it[xt]).multiplyScalar(.5).lerp(et,.45);return[[lt,q[xt]],[it[xt],q[gt]],[lt,tt],[tt,it[xt]]]})})();for(let[U,G,it]of[["jadalnia_2",[-F.step,F.step],F.power2],["jadalnia_1",[0],F.power1]]){let q=_("lamp",U),et=new he({color:16052972,roughness:.4,emissive:0});for(let lt of G){let gt=w+lt,xt=[u([gt,r-3,x],[gt,F.z+13,x],.35,W,q),h(1.3,1.3,4,W,gt,F.z+11,x,q),h(4.8,4.8,2.4,v,gt,F.z+8.6,x,q)],tt=new li(new _e(.42,.42,1,6),W,mt.length),kt=new In;mt.forEach(([Pt,It],Ft)=>{kt.position.copy(Pt).add(It).multiplyScalar(.5),kt.scale.set(1,Pt.distanceTo(It),1),kt.quaternion.setFromUnitVectors(new at(0,1,0),It.clone().sub(Pt).normalize()),kt.updateMatrix(),tt.setMatrixAt(Ft,kt.matrix)}),tt.position.set(gt,F.z,x),q.add(tt),xt.push(a(new Me(10,32,22),pt,gt,F.z,x,q),a(new Me(3.6,20,14),et,gt,F.z+.5,x,q),a(new Me(15,12,8),Oi,gt,F.z,x,q));for(let Pt of xt)Pt.castShadow=!1}j[U]={opal:et,power:it,on:!1,rgb:[255,255,255],level:0}}let Mt=Fo(i,[w,x,F.z],[[w-M/2,x-$/2,w+M/2,x+$/2,b-1]],{fade:1.25,base:.1,open:!0,near:190}),ft={value:[-F.step,0,F.step].map(U=>new en(w+U,F.z,x,0))},Q={value:new ae},Z=U=>{let G=U.onBeforeCompile,it=U.customProgramCacheKey(),q=gt=>gt.toFixed(2),et=ei.find(gt=>gt.id==="jadalnia"),lt=zs.plant;U.onBeforeCompile=(gt,xt)=>{G.call(U,gt,xt),Object.assign(gt.uniforms,{uShine:ft,uShineTint:Q}),gt.fragmentShader=gt.fragmentShader.replace("#include <common>",`#include <common>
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
          #include <opaque_fragment>`)},U.customProgramCacheKey=()=>it+"|gloss",U.needsUpdate=!0};return{patch(U){Mt.patch(U),U===R&&Z(U)},lamps:Object.values(j),setLamp(U,G,it,q=1){let et=j[U],lt=.3+.7*q;Object.assign(et,{on:G,rgb:it,level:et.power*lt}),et.opal.emissive.setRGB(...it.map(kt=>kt/255),pe),et.opal.emissiveIntensity=G?lt:0;let gt=Object.values(j).filter(kt=>kt.on),xt=gt.reduce((kt,Pt)=>kt+Pt.level,0),tt=xt?[0,1,2].map(kt=>gt.reduce((Pt,It)=>Pt+It.rgb[kt]*It.level,0)/xt):[0,0,0];Mt.set(xt>0,tt,xt),Q.value.setRGB(...tt.map(kt=>kt/255),pe),ft.value.forEach((kt,Pt)=>{let It=j[Pt===1?"jadalnia_1":"jadalnia_2"];kt.w=It.on?It.level/It.power:0})}}}function Ab(i){let t=(n,s,r,o,l=r)=>{i.fillStyle=o,i.beginPath(),i.ellipse(n,s,r,l,0,0,7),i.fill()},e=(n,s,r)=>{for(let o=0;o<6;o++)i.save(),i.translate(n,s),i.rotate(o*Math.PI/3),t(0,-r*.62,r*.26,"#f1efec",r*.42),i.restore()};e(42,40,20),e(214,92,20),e(190,226,17),t(70,84,13,"#f1efec");for(let n=0;n<16;n++){let s=n/16*Math.PI*2;t(126+Math.cos(s)*50,158+Math.sin(s)*42,15,"#f1efec")}t(126,158,54,"#f1efec",46),t(126,144,34,"#eab99b",22),i.fillStyle="#f1efec",i.fillRect(84,112,84,14),t(98,150,7,"#e39a86"),t(154,150,7,"#e39a86"),t(113,140,4,"#1a1a1a"),t(139,140,4,"#1a1a1a"),t(106,168,24,"#fbfaf8",10),t(146,168,24,"#fbfaf8",10),t(126,155,7,"#c4161c"),t(126,180,7,"#c4161c",4)}var hm=i=>{let t=[0,1,2].map(n=>i.reduce((s,r)=>s+r[n],0)/i.length),e=Math.max(...t);return{rgb:e?t.map(n=>n*255/e):[0,0,0],level:Math.min(1,e/128)}};function um({root:i,mat:t,wallHeight:e,ambient:n,floors:s}){let r=51,o=()=>(r=r*16807%2147483647)/2147483647,l=jn({root:i,mat:t,wallHeight:e,room:"salon"}),{group:a,onWall:c,mat:h,textured:u,add:f,box:p,cyl:d,rod:_,prism:m,paintWalls:g,respond:y,materials:T}=l,[v,I,w]=mn.room,x=h(15789802,{roughness:.3}),M=h(15525852,{roughness:.5}),$=h(1381914,{roughness:.45}),b=h(12172480,{roughness:.25,metalness:.45}),R=h(4934736,{roughness:1}),z=new he({color:12574940,transparent:!0,opacity:.3,roughness:.05,depthWrite:!1}),O=(ot,X,K=i)=>{let dt=new ve;return dt.userData.tap=[ot,X],K.add(dt),dt};g(mn.walls);let B=mn.cabinet,A=v+.8+B.d;{let ot=v+.8;p([ot,B.y0,A-2,B.y1],B.z0,B.h-1.8,x),p([ot,B.y0,A,B.y1],B.h-1.8,B.h,x);let X=[[B.y1,B.y1],...[...B.splits].reverse(),[B.y0,B.y0]];for(let K=0;K<3;K++){let[[dt,ht],[ct,vt]]=[X[K],X[K+1]],bt=.35,Lt=B.z0,st=B.h-2.1,yt=new be([[-(dt-bt),st],[-(ht-bt),Lt],[-(vt+bt),Lt],[-(ct+bt),st]].map(Dt=>new Ut(...Dt)));f(new Ue(yt,{depth:1.8,bevelEnabled:!1}).rotateY(Math.PI/2),x,A-1.9,0,0)}for(let K of[ot+4,A-6])for(let dt of[B.y0+5,(B.y0+B.y1)/2,B.y1-5])p([K-1.2,dt-1.2,K+1.2,dt+1.2],.3,B.z0,b);p([ot+6,mn.tv.y-42,ot+15,mn.tv.y+42],B.h,B.h+6,$,1);for(let K of mn.speakers)p(K,.3,41,$,.8)}let P=c(0,v);P.userData.tap=["tv","salon"];let L=mn.tv,D={y0:L.y-L.w/2,y1:L.y+L.w/2,z0:L.z-L.h/2,z1:L.z+L.h/2},E=h(658190,{roughness:.08}),k=new hn({toneMapped:!1});p([v+4,L.y-45,v+8,L.y+45],D.z0+12,D.z1-12,$,0,P),p([v+8,D.y0,v+11,D.y1],D.z0,D.z1,b,.6,P);let Y=f(new ze(L.w-1.6,L.h-3).rotateY(Math.PI/2),E,v+11.15,L.z+.7,L.y,P);Y.castShadow=!1;let S={margin:78,w:72,h:60},C=L.w+2*S.margin,N=L.h+2*S.margin,H=new mi(new Uint8Array(S.w*S.h*4),S.w,S.h);H.magFilter=H.minFilter=bn,H.colorSpace=pe;let F=f(new ze(C,N).rotateY(Math.PI/2),new hn({map:H,color:11854047,transparent:!0,blending:ps,depthWrite:!1,toneMapped:!1}),v+.95,L.z,L.y,P);F.castShadow=F.receiveShadow=F.visible=!1,F.raycast=()=>{};let W=ot=>{let X=H.image.data,K=[0,0,0],dt=0;for(let ht=0;ht<S.h;ht++)for(let ct=0;ct<S.w;ct++){let vt=(ct+.5)/S.w*C-S.margin,bt=(ht+.5)/S.h*N-S.margin,Lt=Math.min(L.w,Math.max(0,vt)),st=Math.min(L.h,Math.max(0,bt)),yt=Math.hypot(vt-Lt,bt-st)/S.margin,Dt=ot(Lt/L.w,st/L.h),Gt=Math.max(0,1-yt)**1.5;if(X.set([Dt[0]*Gt,Dt[1]*Gt,Dt[2]*Gt,255],(ht*S.w+ct)*4),!yt){dt++;for(let Tt=0;Tt<3;Tt++)K[Tt]+=Dt[Tt]}}return H.needsUpdate=!0,hm([K.map(ht=>ht/dt)])},j=O("aquarium","salon",a),ut=mn.aquarium,pt=new he({color:7313978,roughness:.8,emissive:8370234,emissiveIntensity:0}),mt=new he({color:14673642,roughness:.5,emissive:15268863,emissiveIntensity:0}),Mt=jh(new ze(1,1).rotateY(Math.PI/2),ot=>Math.sin(Math.PI*ot)**2,{from:-.9,to:1.9,spread:.35,tint:10478312,strength:.75});{let[ot,X,K,dt]=ut.rect,ht=ut.h,ct=ht+ut.tank;p([ot,X,K,dt],.3,ht-.4,x,0,j),p([ot+.5,X+.5,K-.5,dt-.5],ht,ht+5,h(1710877,{roughness:1}),0,j),p([ot+.1,X+.3,ot+.7,dt-.3],ht,ct-.4,$,0,j);let vt=30,bt=13,Lt=new li(new Ia(1,0).scale(2.3,.5,2.3),pt,vt*bt),st=new Be,yt=new pi,Dt=new Ki;for(let Kt=0;Kt<vt;Kt++){let Bt=ot+3+o()*20,ee=X+3.5+o()*(dt-X-7),ie=17+o()*13;for(let Et=0;Et<bt;Et++){Dt.set(o()*.8-.4,o()*6,o()*.8-.4);let Xt=.7+o()*.6;st.compose(new at(Bt+o()*2,ht+5+ie*(Et+1)/bt,ee+o()*2),yt.setFromEuler(Dt),new at(Xt,Xt,Xt)),Lt.setMatrixAt(Kt*bt+Et,st),Lt.setColorAt(Kt*bt+Et,new ae().setHSL(.21+o()*.08,.6,.35+o()*.3))}}Lt.castShadow=!1,Lt.receiveShadow=!0,j.add(Lt);let Gt=p([ot,X,K,dt],ht,ct,z,0,j);Gt.castShadow=!1;for(let Kt of[ot,K])for(let Bt of[X,dt])p([Kt-.25,Bt-.25,Kt+.25,Bt+.25],ht,ct,h(9418676,{roughness:.2}),0,j);p([ot+9,X+1,ot+21,dt-1],ct+4.4,ct+6.6,$,.5,j);let Tt=p([ot+10,X+2,ot+20,dt-2],ct+4,ct+4.4,mt,0,j);Tt.castShadow=!1;for(let Kt of[X+1.5,dt-1.5])p([ot+9,Kt-.4,ot+21,Kt+.4],ct,ct+5,$,0,j);let Zt=c(0,v);Mt.mesh.scale.set(1,72,100),Mt.mesh.position.set(v+.95,ct+12,(X+dt)/2),Zt.add(Mt.mesh)}{let{rod:[ot,X],z:K,panels:dt}=mn.curtains,ht=c(1,I),ct=I+11;_([ot,K,ct],[X,K,ct],1.2,b,ht);for(let bt of[ot,X])f(new Me(2.2,16,12),b,bt,K,ct,ht);let vt=u(qe(256,1024,(bt,Lt,st)=>{bt.fillStyle="#6d6762",bt.fillRect(0,0,Lt,st),bt.fillStyle="#f0efed",bt.fillRect(0,st*.26,Lt,st*.35);for(let yt=0;yt<9;yt++)for(let Dt=0;Dt<6;Dt++){let Gt=(Dt+.5)*Lt/6,Tt=st*.283+yt*st*.038;bt.fillStyle="#4b4844",bt.beginPath(),bt.arc(Gt,Tt,15,0,7),bt.fill(),bt.fillStyle="rgba(0,0,0,.25)",bt.beginPath(),bt.arc(Gt+10,Tt+7,15,0,7),bt.fill(),bt.fillStyle="#ffffff",bt.beginPath(),bt.arc(Gt+9,Tt+4,15,0,7),bt.fill()}for(let yt of[.23,.61])bt.fillStyle="#17171a",bt.fillRect(0,st*yt,Lt,st*.033),bt.fillStyle="#c9c9cc",bt.fillRect(0,st*(yt===.23?.228:.643),Lt,3)}),{side:Ee});for(let[bt,Lt]of dt){let yt=new ze(Lt-bt,K+2,50,1),Dt=yt.attributes.position;for(let Gt=0;Gt<Dt.count;Gt++)Dt.setZ(Gt,Math.sin((Dt.getX(Gt)/(Lt-bt)+.5)*5*Math.PI*2)*3.8);yt.computeVertexNormals(),f(yt,vt,(bt+Lt)/2,(K+4)/2+1,ct,ht)}}{let{x0:ot,x1:X,y0:K,y1:dt,d:ht}=mn.sofa,ct=dt-30,vt=27,bt=[22,45];m([[ot+2,K+1],[X-1,K+1],[X-1,dt-4],[X-ht+4,dt-4],[X-ht+4,K+ht-3],[ot+2,K+ht-3]],7,26,M);for(let[st,yt]of[[ot+14,K+14],[ot+14,K+ht-16],[X-ht+14,dt-16],[X-14,dt-16],[X-14,K+14]])p([st-6,yt-4,st+6,yt+4],.3,7,b);p([ot+2,K+vt-4,X-ht+1,K+ht-1],...bt,R,5),p([X-ht+1.5,K+vt-4,X-vt+4,K+ht-1],...bt,R,5);let Lt=(K+ht+ct)/2;for(let[st,yt]of[[K+ht-.5,Lt-.4],[Lt+.4,ct]])p([X-ht+2,st,X-vt+4,yt],...bt,R,5);p([ot+2,K,X,K+vt],24,67,R,6),p([X-vt,K+4,X,ct+3],24,67,R,6),p([ot+3,K+1,ot+78,K+18],60,88,R,6);for(let[st,yt]of[[Lt-74,Lt-.4],[Lt+.4,Lt+74]])p([X-18,st,X-1,yt],60,88,R,6);p([X-15,K+2,X,Lt-75],56,74,R,5),p([ot+79,K+1,X-4,K+15],56,74,R,5),p([X-ht,ct,X-1,dt],7,56,M,6),p([X-ht+6,ct-2,X-2,dt-1],50,64,R,5)}{let ot=u(qe(256,256,bt=>{bt.fillStyle="#17181c",bt.fillRect(0,0,256,256);for(let Lt=0;Lt<3e3;Lt++)bt.fillStyle=Lt%2?"rgba(66,68,78,.28)":"rgba(0,0,0,.3)",bt.fillRect(o()*256,o()*256,2,5)}),{roughness:1});d(mn.rug.r,mn.rug.r,2.4,ot,mn.rug.x,.4,mn.rug.y);let{x:X,y:K,w:dt,l:ht,h:ct}=mn.table;p([X-23,K-32,X+23,K+32],2.9,7,x),p([X-23,K+8,X+23,K+32],7,26,x),p([X-23,K-32,X+23,K+32],26,29,x);for(let bt of[-1,1])d(2.2,2.2,ct-30,b,X,29,K+bt*21);let vt=p([X-dt/2,K-ht/2,X+dt/2,K+ht/2],ct-1,ct,z);vt.castShadow=!1;for(let bt of[-1,1])p([X-dt/2,K+bt*ht/2-.2,X+dt/2,K+bt*ht/2+.2],ct-1,ct,h(8368296,{roughness:.2})),p([X+bt*dt/2-.2,K-ht/2,X+bt*dt/2+.2,K+ht/2],ct-1,ct,h(8368296,{roughness:.2}))}let ft={};{let{y:ot,z:X,r:K}=mn.clock,dt=c(0,w),ht=K*2+24,ct=512/ht,vt=new he({transparent:!0,depthWrite:!1,roughness:.4,map:qe(512,512,st=>{st.fillStyle="#4a4e55",st.textAlign="center",st.textBaseline="middle",["twelve","1","2","three","4","5","six","7","8","nine","10","11"].forEach((yt,Dt)=>{let Gt=Dt*Math.PI/6,Tt=yt.length>2;st.save(),st.translate(256+Math.sin(Gt)*K*ct,256-Math.cos(Gt)*K*ct),(Dt===0||Dt===6)&&st.rotate(-Math.PI/2),st.font=Tt?"700 34px system-ui, sans-serif":`700 ${yt==="7"?66:52}px Georgia, serif`,st.fillText(yt,0,0),st.restore()})})}),bt=f(new ze(ht,ht).rotateY(-Math.PI/2),vt,w-1.2,X,ot,dt);bt.castShadow=!1;let Lt=f(new _e(3.6,3.6,1.6,28).rotateZ(Math.PI/2),b,w-1.6,X,ot,dt);Lt.castShadow=!1;for(let[st,yt,Dt,Gt]of[["h",20,2.6,2.8],["m",31,1.7,3.4]]){let Tt=f(new Ce(.4,yt+6,Dt).translate(0,yt/2-3,0),h(4014150,{roughness:.3,metalness:.3}),w-Gt,X,ot,dt);Tt.castShadow=!1,ft[st]=Tt}}{let{y0:ot,y1:X,z0:K,z1:dt}=mn.ac,ht=c(0,w),ct=h(16053232,{roughness:.25});p([w-21,ot,w-.6,X],K+3,dt,ct,4,ht),p([w-16,ot+1,w-.6,X-1],K,K+8,ct,3,ht),p([w-21.2,ot+6,w-18,X-6],K+6.5,K+7.1,h(5593180),0,ht),p([w-19,ot+7,w-12,X-7],K+1.6,K+2.6,h(14277339),0,ht)}let Q={};{let ot=mn.strip,X=O("lamp","pasek_salon"),K=new he({color:15132392,roughness:.6,emissive:0}),dt=ct=>{ct.rotation.y=Math.PI/4,ct.castShadow=!1,ct.userData.keep=ct.userData.solid=!0};dt(f(new Ce(2,ot.h,1),b,ot.x-.7,ot.h/2+.3,ot.y+.7,X)),dt(f(new Ce(2.2,ot.h,1.4),K,ot.x,ot.h/2+.3,ot.y,X)),f(new Ce(20,ot.h,20),Oi,ot.x-7,ot.h/2+.3,ot.y+7,X).castShadow=!1;let ht=(ct,vt,bt)=>{let Lt=e-6,st=jh(new ze(ct,Lt),yt=>.12/(.12+(yt*ct/55)**2)*(1-yt)**1.2,{to:Lt/ot.h,spread:.075,tint:vt?14210772:11065558,strength:.95});return bt(st.mesh,ct,Lt),c(vt?0:1,vt?w:I).add(st.mesh),st};Q.pasek_salon={on:!1,rgb:[255,255,255],power:0,full:ot.power,tape:K,glows:[ht(68,0,(ct,vt,bt)=>{ct.scale.x=-1,ct.position.set(w-vt/2,bt/2,I+.95)}),ht(170,1,(ct,vt,bt)=>{ct.rotation.y=-Math.PI/2,ct.position.set(w-.95,bt/2,I+vt/2)})]}}{let ot=O("lamp","pasek_rtv"),X=new he({color:15132392,roughness:.6,emissive:0}),K=B.y1-B.y0,dt=f(new Ce(1.2,K-4,.6).rotateX(Math.PI/2),X,A-5,B.z0-.4,(B.y0+B.y1)/2,ot);dt.castShadow=!1,p([A-6,B.y0,A+20,B.y1],.4,B.z0-.5,Oi,0,ot).castShadow=!1;let ht=B.d+95,ct=45,vt=jh(new ze(ht,K+2*ct).rotateX(-Math.PI/2),bt=>{let Lt=bt*ht-(B.d-5);return Lt<0?.55+.45*Math.exp(-((Lt/16)**2)):1/(1+(Lt/20)**2)*(1-Lt/100)},{from:-ct/K,to:1+ct/K,spread:.07,tint:11775142,strength:1});vt.mesh.position.set(v+.8+ht/2,.75,(B.y0+B.y1)/2),ot.add(vt.mesh),Q.pasek_rtv={on:!1,rgb:[255,255,255],power:0,full:mn.under.power,tape:X,glows:[vt]}}let Z=mn.lamp,U=new he({color:16184302,roughness:.4,emissive:0});{let ot=O("room","salon"),X=[],K=ht=>Math.sin(ht*Math.PI)*9,dt=e-13;X.push(f(new _e(8,8,2.4,36),$,Z.x,e-2,Z.y,ot));for(let ht of[-3.5,3.5]){let ct=new Fn(Array.from({length:13},(vt,bt)=>{let Lt=bt/6-1;return new at(Z.x+Lt*48,dt,Z.y+K(Lt)+ht)}));X.push(f(new Tn(ct,40,.8,8),b,0,0,0,ot),_([Z.x+ht,dt,Z.y+ht*.8],[Z.x+ht,e-2,Z.y+ht*.8],.6,b,ot))}for(let ht of[-.84,-.28,.28,.84]){let ct=Z.x+ht*48,vt=Z.y+K(ht);X.push(p([ct-1.5,vt-6,ct+1.5,vt+6],dt-1,dt+1,$,0,ot),d(1.4,1.4,5,b,ct,dt-6,vt,ot)),X.push(d(4.4,4.4,17,U,ct,dt-23,vt,ot),d(5.6,5.6,19,z,ct,dt-24.5,vt,ot))}for(let ht of X)ht.castShadow=!1}let G=new ve;G.visible=!1,a.add(G);let it=new ve;a.add(it);let q={},et={};{let ot=mn.tree,X=O("lamp","choinka",G),K=h(2639930,{roughness:1,side:Ee,flatShading:!0});d(13,10,22,h(9182244,{roughness:.6}),ot.x,.4,ot.y,X),d(2.5,3,30,h(5915184),ot.x,20,ot.y,X);let dt=9,ht=26,ct=Tt=>ot.r*Math.max(.05,1-((Tt-ht)/(ot.h-ht))**1.15);for(let Tt=0;Tt<dt;Tt++){let Zt=ht+(ot.h-ht)*Tt/dt,Kt=ct(Zt),Bt=44,ee=new Ds(Kt,30-Tt*.9,Bt,1,!0),ie=ee.attributes.position;for(let Et=0;Et<ie.count;Et++)if(ie.getY(Et)<0){let Xt=Et%(Bt+1)%Bt,ce=(Xt%2?.74:1)*(.9+.1*Math.sin(Xt*2.7+Tt));ie.setXYZ(Et,ie.getX(Et)*ce,ie.getY(Et)+(Xt%2?4:-1.5),ie.getZ(Et)*ce)}ee.computeVertexNormals(),f(ee,K,ot.x,Zt+12,ot.y,X).rotation.y=Tt*1.3}let vt=(Tt,Zt,Kt=.93)=>[ot.x+Math.cos(Zt)*ct(Tt)*Kt,Tt,ot.y+Math.sin(Zt)*ct(Tt)*Kt],bt=[h(1911902,{roughness:.2,metalness:.3}),h(13225686,{roughness:.2,metalness:.4})];for(let Tt=0;Tt<34;Tt++){let Zt=ht+6+(ot.h-ht-24)*Tt/34,[Kt,Bt,ee]=vt(Zt,Tt*2.4);f(new Me(3,14,10),bt[Tt%2],Kt,Bt,ee,X)}for(let[Tt,Zt,Kt,Bt]of[[5,0,1.7,h(11450831,{roughness:.4,metalness:.3})]]){let ee=Array.from({length:90},(ie,Et)=>new at(...vt(ht+8+(ot.h-ht-20)*Et/89,Zt+Et/89*Tt*6.283,.95)));f(new Tn(new Fn(ee),260,Kt,6),Bt,0,0,0,X)}let Lt=130,st=[3101439,15266047].map(Tt=>{let Zt=new li(new Me(1.25,8,6),new hn({color:Tt,toneMapped:!1}),Lt/2);return Zt.visible=!1,X.add(Zt),Zt}),yt=new Be;for(let Tt=0;Tt<Lt;Tt++)st[Tt%2].setMatrixAt(Tt>>1,yt.makeTranslation(...vt(ht+4+(ot.h-ht-12)*Tt/Lt,Tt*2.39996,.99)));d(.2,1.6,12,bt[1],ot.x,ot.h,ot.y,X);let Dt=qe(32,32,Tt=>{let Zt=Tt.createRadialGradient(16,16,0,16,16,16);Zt.addColorStop(0,"rgba(255,255,255,.85)"),Zt.addColorStop(.3,"rgba(255,255,255,.3)"),Zt.addColorStop(1,"rgba(255,255,255,0)"),Tt.fillStyle=Zt,Tt.fillRect(0,0,32,32)}),Gt=[4877567,13622527].map((Tt,Zt)=>{let Kt=Array.from({length:Lt/2},(ie,Et)=>Et*2+Zt).flatMap(ie=>vt(ht+4+(ot.h-ht-12)*ie/Lt,ie*2.39996,1.03)),Bt=new ke;Bt.setAttribute("position",new de(Kt,3));let ee=new Er(Bt,new js({map:Dt,color:Tt,size:24,transparent:!0,depthWrite:!1,blending:ps,toneMapped:!1}));return ee.visible=!1,ee.raycast=()=>{},X.add(ee),ee});q.choinka=Tt=>{[...st,...Gt].forEach(Zt=>{Zt.visible=Tt}),Ft("choinka",Tt&&[[.2,.32,1.25],[.42,.57,1.25],[.37,.52,1.25]])}}{let ot=O("lamp","domki",G),X=h(15987697,{roughness:.9}),K=new he({color:8018490,emissive:16754240,emissiveIntensity:0}),dt=(Et,Xt,ce,ne,De,Jt)=>{let Mn=B.h+3;p([Et-ne/2,Xt-ce/2,Et+ne/2,Xt+ce/2],Mn,Mn+De,Jt,0,ot);let Dn=new be([[-ce/2-1,0],[ce/2+1,0],[0,ce*.55]].map(Ri=>new Ut(...Ri)));f(new Ue(Dn,{depth:ne+2,bevelEnabled:!1}).rotateY(Math.PI/2),X,Et-ne/2-1,Mn+De,Xt,ot);for(let Ri of ce>8?[-.25,.25]:[0]){let Nn=p([Et+ne/2,Xt+Ri*ce-1,Et+ne/2+.3,Xt+Ri*ce+1],Mn+De*.3,Mn+De*.75,K,0,ot);Nn.castShadow=!1}},ht=v+25,ct=h(11028538),vt=h(14203274);for(let Et of[B.y1-36,B.y0+18])p([ht-10,Et-12,ht+10,Et+12],B.h,B.h+3,X,1.2,ot);dt(ht-1,B.y1-36,15,11,8,ct),dt(ht-4,B.y0+12,9,8,7,vt),dt(ht+1,B.y0+21,8,8,6,ct),d(.3,2,12,ct,ht-4,B.h+3,B.y0+20,ot);for(let[Et,Xt]of[[ht+6,B.y1-27],[ht-5,B.y1-46],[ht+6,B.y0+9]])d(.1,2.6,9,h(3955272),Et,B.h+3,Xt,ot);q.domki=Et=>{K.emissiveIntensity=Et?1.4:0,Ft("domki",Et&&[[1,.42,.1],[1,.42,.1]])};let bt=h(12098140,{roughness:.45,metalness:.35}),Lt=h(15326388,{roughness:.5}),st=h(14605014,{roughness:1}),yt=h(4874568,{roughness:1}),Dt=new be(Array.from({length:72},(Et,Xt)=>{let ce=Xt/72*Math.PI*2,ne=Xt%6===0&&Math.abs(Math.cos(ce))<.9?.6:1;return new Ut(Math.cos(ce)*19*ne,Math.sin(ce)*10.5*ne)}));f(new Ue(Dt,{depth:.3,bevelEnabled:!1}).rotateX(-Math.PI/2).rotateY(Math.PI/2),bt,ht+5,B.h+.1,187,G);for(let[Et,Xt]of[[210,1],[163,-1]]){f(new Me(1,20,16).scale(4.6,5.6,5),st,ht,B.h+5.4,Et,G),f(new Me(1.1,12,10),h(14855574),ht+4.6,B.h+8.4,Et,G);for(let De of[-3,3])f(new Me(1.9,14,12),X,ht+6,B.h+1.9,Et+De,G);let ce=new Ds(4.9,20,20,8,!0),ne=ce.attributes.position;for(let De=0;De<ne.count;De++){let Jt=(ne.getY(De)+10)/20;ne.setZ(De,ne.getZ(De)+Xt*Jt*Jt*1.6)}ce.computeVertexNormals(),f(ce,X,ht,B.h+18.5,Et,G)}for(let[Et,Xt,ce]of[[195.5,9,9.5],[177,8.5,9]]){let ne=ht+4,De=B.h+.4;p([ne-Xt/2,Et-Xt/2,ne+Xt/2,Et+Xt/2],De,De+ce,bt,.4,G),p([ne-Xt/2-.15,Et-.8,ne+Xt/2+.15,Et+.8],De,De+ce+.15,Lt,0,G),p([ne-.8,Et-Xt/2-.15,ne+.8,Et+Xt/2+.15],De,De+ce+.15,Lt,0,G);for(let Jt of[-1,1])f(new gn(1.5,.4,8,18).rotateX(Jt*.7),Lt,ne,De+ce+1.4,Et+Jt*1.4,G).rotation.y=Math.PI/2;for(let Jt=0;Jt<9;Jt++)f(new Ds(.9,8,6).translate(0,4,0),yt,ne-3,De+ce-.5,Et,G).rotation.set((Jt-4)*.36,0,.25+Jt%3*.2)}for(let[Et,Xt,ce,ne]of[[1062,62,11542058,8198176],[1070,80,12172482,9277332]]){let De=h(ce,{roughness:1});for(let Jt of[-4,4])d(1.6,1.8,44,h(ne),Et+Jt,.4,Xt,G);f(new Me(1,18,14).scale(9,13,8),h(6974064),Et,54,Xt,G),f(new Me(6.5,16,12),X,Et,66,Xt+3,G),d(.6,7.5,46,De,Et,70,Xt,G)}let Gt=h(11102015,{roughness:1}),Tt=h(14997702,{roughness:1}),Zt=h(10194822,{roughness:1}),Kt=h(6175270,{roughness:1}),Bt=h(1513242,{roughness:.4}),ee=(Et,Xt,ce,ne,De,[Jt,Mn,Dn]=[1,1,1])=>f(new Me(Et,20,14).scale(Jt,Mn,Dn),Xt,ce,ne,De,G);mn.moose.forEach(([Et,Xt],ce)=>{let ne=62-ce*5,De=ce?1:-1;for(let Jt of[-3.4,3.4])_([Et+Jt,2,Xt],[Et+Jt,ne,Xt],1.3,Gt,G),ee(2.6,Bt,Et+Jt,2.2,Xt+1.4,[1,.8,1.5]);ee(8,ce?Tt:Gt,Et,ne+3,Xt,[1,.7,.85]);for(let Jt=0;Jt<4;Jt++)ee(8.6-Jt*.7,Tt,Et,ne+7+Jt*4.6,Xt,[1,.42,.85]);for(let Jt of[-1,1])_([Et+Jt*7,ne+20,Xt],[Et+Jt*11.5,ne+8,Xt+3],2.4,Tt,G),ee(2.4,Gt,Et+Jt*11.8,ne+6.4,Xt+3.2);for(let Jt of[0,1,2])ee(.8,Bt,Et,ne+8.4+Jt*4.6,Xt+7.2-Jt*.5);ee(6,Gt,Et,ne+28,Xt+1,[.95,1.1,.95]),ee(5.4,Gt,Et,ne+25,Xt+6,[1.15,.8,1]);for(let Jt of[-1,1])ee(1.4,X,Et+Jt*2.3,ne+31,Xt+5.8),ee(.7,Bt,Et+Jt*2.3,ne+31,Xt+7),_([Et+Jt*5,ne+31,Xt],[Et+Jt*11,ne+35,Xt],1,Kt,G),_([Et+Jt*8.5,ne+33.4,Xt],[Et+Jt*9.4,ne+39,Xt],.9,Kt,G);for(let Jt=0;Jt<7;Jt++)d(5.2-Jt*.68,5.6-Jt*.68,3.4,Jt%2?Zt:Tt,Et+De*Jt*Jt*.16,ne+32.5+Jt*3.2,Xt,G);ee(2.7,Tt,Et+De*7.5,ne+56,Xt)});{let{x:Et,y:Xt,w:ce,h:ne}=mn.gift,De=h(11866655,{roughness:.45}),Jt=ce/2;p([Et-Jt,Xt-Jt,Et+Jt,Xt+Jt],.4,ne,X,.3,G),p([Et-1.4,Xt-Jt-.2,Et+1.4,Xt+Jt+.2],.5,ne+.25,De,0,G),p([Et-Jt-.2,Xt-1.4,Et+Jt+.2,Xt+1.4],.5,ne+.25,De,0,G);for(let Mn of[-1,1])f(new gn(3,1,8,20).scale(1.3,.8,1.4),De,Et+Mn*4,ne+2.4,Xt,G).rotation.z=Mn*.35}{let{x:Et,y:Xt,r:ce}=mn.bauble,ne=h(12753466,{roughness:.3,metalness:.5}),De=h(12728870,{roughness:.8}),Jt=h(10246708,{roughness:.8}),Mn=h(15124900,{roughness:.8}),Dn=ee(ce,new he({color:15266552,transparent:!0,opacity:.17,roughness:.04,depthWrite:!1}),Et,ce+.6,Xt);Dn.castShadow=!1;let Ri=f(new Me(ce,40,28),new ci({transparent:!0,depthWrite:!1,clipping:!0,vertexShader:`#include <clipping_planes_pars_vertex>
varying vec3 n, v; void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-mvPosition.xyz); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`#include <clipping_planes_pars_fragment>
varying vec3 n, v; void main(){
#include <clipping_planes_fragment>
float k = pow(1. - abs(dot(normalize(n), normalize(v))), 3.); gl_FragColor = vec4(.82, .9, .96, k * .55); }`}),Et,ce+.6,Xt,G);Ri.castShadow=!1,d(5.4,5.8,7,ne,Et,ce*2-.6,Xt,G),f(new gn(2.4,.5,8,20),ne,Et,ce*2+8,Xt,G),d(12,13,1.6,X,Et,2.6,Xt,G),ee(8.6,De,Et,14,Xt,[1,1.25,.9]),ee(7.2,Jt,Et,29,Xt,[1,1.2,.95]),ee(4.6,Mn,Et,26.4,Xt+4.4,[1.1,.9,.8]),ee(2,De,Et,28.6,Xt+8),ee(2.6,Mn,Et,33.6,Xt+5,[.8,1.5,.7]);for(let Nn of[-1,1])ee(.9,Bt,Et+Nn*2.8,31.6,Xt+6.1),ee(2.4,Jt,Et+Nn*7.4,34.5,Xt,[1.3,.7,.5]),_([Et+Nn*3,36,Xt],[Et+Nn*6,43,Xt],.8,Kt,G),_([Et+Nn*4.6,39.6,Xt],[Et+Nn*8,41,Xt],.7,Kt,G);ee(3,h(5012026,{roughness:.9}),Et,13,Xt+7,[1.3,.6,.5])}let ie=c(1,I);G.add(ie);for(let[Et,Xt,ce]of[[1022,178,15921646],[1150,182,11739180]]){let ne=new be(Array.from({length:14},(De,Jt)=>{let Mn=Jt*Math.PI/7,Dn=Jt%2?9:27;return new Ut(Math.sin(Mn)*Dn,Math.cos(Mn)*Dn)}));f(new Ue(ne,{depth:1,bevelEnabled:!0,bevelThickness:3.5,bevelSize:.1,bevelOffset:-4,bevelSegments:1}),h(ce,{roughness:.9,flatShading:!0}),Et,Xt,I+20,ie),_([Et,Xt+24,I+20.5],[Et,228,I+20.5],.2,X,ie)}}let lt=cm({root:i,kit:l,season:G,everyday:it,plant:mn.plant,wallHeight:e}),gt=am({root:i,kit:l,season:G,wallHeight:e}),xt=mn.tree,tt=mn.strip,kt=ot=>(ot+.5)/4,Pt={pasek_salon:[0,1,2,3].map(ot=>({at:[tt.x-14,tt.y+14,tt.h*kt(ot)],reach:60})),pasek_rtv:[0,1,2,3].map(ot=>({at:[A+4,B.y1-(B.y1-B.y0)*kt(ot),7],reach:45})),choinka:[45,90,135].map(ot=>({at:[xt.x,xt.y,ot],reach:75})),domki:[B.y1-36,B.y0+18].map(ot=>({at:[v+38,ot,B.h+9],reach:22}))},It=em(i,Object.values(Pt).flat(),v-1);for(let ot of new Set([...T(),...s]))It.patch(ot),lt.patch(ot),gt.patch(ot);function Ft(ot,X){let K=Object.keys(Pt),dt=K.slice(0,K.indexOf(ot)).reduce((ht,ct)=>ht+Pt[ct].length,0);It.set(dt,Pt[ot].map((ht,ct)=>X?X[ct]:[0,0,0]))}let $t={bulb:Zn(i,Z.x,Z.z,Z.y),on:!1,rgb:[255,255,255],power:0},Yt={on:!1,rgb:[255,255,255],power:0},Qt=()=>{let ot=[$t,...Object.values(Q),Yt,...[...lt.lamps,...gt.lamps].map(X=>({...X,power:X.level*8}))];y($t.on?n.eye("salon",$t.power*Z.adapt):1,Vi(ot,.004),s)},rt=(ot,X)=>{ot==="pasek_rtv"&&(X&&=[...X].reverse());let K=Q[ot];K.on=!!X,Ft(ot,X&&Kf(X,4,0,1,.14).map(dt=>dt.map(ht=>ht*.9)));for(let dt of K.glows)dt.show(X);if(X){let{rgb:dt,level:ht}=hm(X);Object.assign(K,{rgb:dt,power:K.full*ht}),K.tape.emissive.setRGB(...dt.map(ct=>ct/255),pe),K.tape.emissiveIntensity=ht}else K.tape.emissiveIntensity=0;Qt()},V;return{refreshShadows:$t.bulb.refresh,adapt:Qt,setCeiling(ot,X,K=1){Object.assign($t,{on:ot,rgb:X,power:Z.power*(.3+.7*K)}),$t.bulb.set(ot,X,$t.power),U.emissive.setRGB(...X.map(dt=>dt/255),pe),U.emissiveIntensity=ot?.4+.6*K:0,Qt()},setLamp(ot,X,K,dt=1){lm.includes(ot)?(lt.setLamp(ot,X,K,dt),Qt()):om.includes(ot)?(gt.setLamp(ot,X,K,dt),Qt()):q[ot]?(et[ot]=X,q[ot](X&&G.visible)):rt(ot,X?Array(24).fill((K??[255,255,255]).map(ht=>ht*(.35+.65*dt))):null)},setLeds(ot,X){rt(ot,X)},setTv(ot,X){let K=JSON.stringify([ot,X]);if(K===V)return;V=K,k.map?.dispose();let dt=ot===null?null:im(ot);if(dt){let ht=new Gn(dt);ht.colorSpace=pe,ht.anisotropy=8,k.map||(k.needsUpdate=!0),k.map=ht}if(Y.material=dt?k:E,Yt.on=F.visible=!!(dt&&X),Yt.on){let ht=document.createElement("canvas");ht.width=16,ht.height=9,ht.getContext("2d").drawImage(dt,0,0,16,9);let ct=document.createElement("canvas");ct.width=96,ct.height=54;let vt=ct.getContext("2d");vt.drawImage(ht,0,0,96,54);let bt=vt.getImageData(0,0,96,54).data,Lt=Array.isArray(X)&&X,{rgb:st,level:yt}=W((Dt,Gt)=>{if(Lt)return Lt;let Tt=(Math.min(53,Math.floor((1-Gt)*54))*96+Math.min(95,Math.floor(Dt*96)))*4,Zt=[bt[Tt],bt[Tt+1],bt[Tt+2]];return Zt.map(Kt=>Kt*Math.min(2.2,200/Math.max(80,...Zt)))});Object.assign(Yt,{rgb:st,power:5*yt})}Qt()},setAquarium(ot,X=1){let K=ot?.35+.65*X:0;mt.emissiveIntensity=K,pt.emissiveIntensity=.7*K,Mt.show(ot?Array(8).fill([190,235,240].map(dt=>dt*K)):null)},setSeason(ot){if(G.visible===ot)return!1;G.visible=ot,it.visible=!ot;for(let X in q)q[X](ot&&!!et[X]);return $t.bulb.refresh(),!0},setTime(ot,X){let K=ot%12+X/60;ft.m.rotation.x=X*Math.PI/30,ft.h.rotation.x=K*Math.PI/6}}}var fm=[7,14,21].flatMap(i=>Array.from({length:8},(t,e)=>[Math.cos(e*Math.PI/4)*i,Math.sin(e*Math.PI/4)*i])),dm=i=>!!i&&["lamp","room","outdoor"].includes(i[0]),ll=i=>{for(;i;i=i.parent)if(i.userData.tap)return i.userData.tap;return null},pm=(i=400,t=40)=>{let e=null;return(n,s,r)=>{let o=!!e&&n!==void 0&&r-e[2]<=i&&Math.hypot(n-e[0],s-e[1])<=t;return e=o||n===void 0?null:[n,s,r],o}};var mm=[[5.5,0],[6,5],[8.1,11.2],[11.9,16.6],[16.6,19.8],[21.6,21.4]],Cb=[[6.5,0],[7,4.8],[9,10.4],[12.7,15.5],[17.1,18.7],[21.8,20.3]],Pb=[[21.3,22.1],[19.6,22.1],[16.6,21.3],[11.9,18.9],[7.3,14.6],[5,11.6],[3.1,10.7],[0,10.5]],Qf={w:8,d:21.8,h:22.1};function gm(i,t){let e=new he({color:3554624,roughness:.55}),n=a=>new Us(a.map(c=>new Ut(...c))).getPoints(28),s=(a,c)=>new Ue(new be([...a,...c]),{depth:Qf.w,bevelEnabled:!1}).translate(0,0,-Qf.w/2),r=s([new Ut(0,0),...n(mm)],n(Pb)),o=s(n(mm),n(Cb).reverse()),l={};for(let{id:a,x:c,y:h,dir:u,top:f}of es){l[a]??=new he({color:15330542,roughness:.35,emissive:0});let p=new ve;p.position.set(c,f-Qf.h,h),p.rotation.y=-u*Math.PI/2,p.userData.tap=["outdoor",a];for(let[d,_]of[[r,e],[o,l[a]]]){let m=new Ge(d,_);m.castShadow=m.receiveShadow=!0,p.add(m)}i.add(p)}return{set(a,c,h=[255,226,186],u=1){let f=l[a];if(!f)return;let p=new ae().setRGB(...h.map(_=>_/255),pe),d=c?.4+.6*u:0;f.emissive.copy(p),f.emissiveIntensity=d,es.forEach((_,m)=>{_.id===a&&t.uniforms.uSconceCol.value[m].copy(p).multiplyScalar(d*70)})}}}var hr=i=>i*Math.PI/180,Kh=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function ym(i,t,e=0){let n=hr(i-e),s=hr(t);return[Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)]}var Ib={sunny:0,"clear-night":0,windy:.2,partlycloudy:.45,"windy-variant":.6},Lb=["rainy","pouring","lightning","lightning-rainy","hail","snowy-rainy","fog"];function _m(i){if(!i||["unavailable","unknown"].includes(i.state))return{clouds:0,wet:!1};let t=i.attributes?.cloud_coverage;return{clouds:typeof t=="number"?t/100:Ib[i.state]??1,wet:Lb.includes(i.state)}}function vm(i,{clouds:t=0,wet:e=!1}={}){let n=Kh(-6,10,i);return{dusk:n,day:n*(e?.78:.95-.08*t),direct:Kh(-.6,7,i)*(1-Kh(.3,.95,t)),warm:1-Kh(1,22,i),clouds:t}}var fi=8,ur=16,Bn=Math.ceil((Ie.w+2*ur)/fi),is=Math.ceil((Ie.d+2*ur)/fi),Db=380,td=([i,t,e,n],s,r)=>s>=i&&s<e&&r>=t&&r<n,Nb=Dr.map(i=>Nr.find(({hinge:[t,e]})=>t>=i[0]&&t<=i[2]&&e>=i[1]&&e<=i[3])?.id??cr.id),Ub=0,bm=1,Jh=2,Mm=3,wm=4,Ob=(()=>{let i=new Uint8Array(Bn*is),t=new Uint8Array(Bn*is),e=new Uint8Array(Bn*is);for(let n=0;n<is;n++)for(let s=0;s<Bn;s++){let r=(s+.5)*fi-ur,o=(n+.5)*fi-ur,l=s+Bn*n,a=(u,f)=>u<0||f<0||u>Ie.w||f>Ie.d||u>Ln.x0&&u<Ln.x1&&f>Ln.y;if(a(r,o)){i[l]=Jh;continue}e[l]=[[-16,0],[16,0],[0,-16],[0,16]].some(([u,f])=>a(r+u,o+f))?1:0;let c=Dr.findIndex(u=>td(u,r,o)),h=ei.findIndex(u=>td(u.rect,r,o));c>=0?(i[l]=wm,t[l]=c):h>=0?(i[l]=Mm,t[l]=h):i[l]=[...kh,lr].some(u=>td(u,r,o))?Ub:bm}return{kind:i,ref:t,skin:e}})(),xm=null;function Sm(i={},t={}){let{kind:e,ref:n,skin:s}=Ob,r=Bn*is,o=xm??new Float32Array(r),l=new Float32Array(r),a=new Float32Array(r),c=(fi/Db)**2;for(let d=0;d<r;d++)if(e[d]===bm)l[d]=1;else if(e[d]===Mm){let _=ei[n[d]];l[d]=1,a[d]=.5*(1-(i[_.id]??0))*(_.z1-_.z0)/230}else if(e[d]===wm){let _=Nb[n[d]],m=t[_]??0;l[d]=m,_==="wejsciowe"&&(a[d]=.5*m)}let h=[];for(let d=0;d<r;d++)l[d]>0&&h.push(d);for(let d=0;d<500;d++){let _=0;for(let m of h){let g=l[m],y=Math.min(g,l[m-1]),T=Math.min(g,l[m+1]),v=Math.min(g,l[m-Bn]),I=Math.min(g,l[m+Bn]),w=a[m]+y*o[m-1]+T*o[m+1]+v*o[m-Bn]+I*o[m+Bn],x=a[m]+c+y+T+v+I,M=1.965*(w/x-o[m]);o[m]+=M,M>_?_=M:-M>_&&(_=-M)}if(_<2e-5)break}for(let d=0;d<r;d++)l[d]||(o[d]=0);xm=o;let u=new Float32Array(r),f=new Float32Array(r),p=new Uint8Array(r);for(let d=0;d<r;d++)(e[d]===Jh||s[d])&&(f[d]=1),l[d]>0&&(u[d]=Math.min(1,Math.max(0,o[d])**.75*1.12),p[d]=1),e[d]===Jh&&(u[d]=1);for(let d=0;d<4;d++){let _=[];for(let m=1;m<is-1;m++)for(let g=1;g<Bn-1;g++){let y=g+Bn*m;if(p[y]||e[y]===Jh)continue;let T=[y-1,y+1,y-Bn,y+Bn].filter(v=>p[v]);T.length&&_.push([y,T.reduce((v,I)=>v+u[I],0)/T.length])}for(let[m,g]of _)u[m]=g,p[m]=1}return{level:u,open:f}}function Em({level:i},[t,e,n,s]){let r=0,o=0;for(let l=e+fi;l<s-fi;l+=fi)for(let a=t+fi;a<n-fi;a+=fi)r+=i[Math.floor((a+ur)/fi)+Bn*Math.floor((l+ur)/fi)],o++;return r/o}function Tm(i,t,e){let n=i.getTime()/864e5-10957.5,s=n/36525,r=(280.46646+36000.76983*s)%360,o=hr(357.52911+35999.05029*s),l=(1.914602-.004817*s)*Math.sin(o)+.019993*Math.sin(2*o)+289e-6*Math.sin(3*o),a=hr(r+l-.00569),c=hr(23.439291-.0130042*s),h=Math.asin(Math.sin(c)*Math.sin(a)),u=Math.atan2(Math.cos(c)*Math.sin(a),Math.cos(a)),f=hr((280.46061837+360.98564736629*n+e)%360)-u,p=hr(t),d=Math.asin(Math.sin(p)*Math.sin(h)+Math.cos(p)*Math.cos(h)*Math.cos(f))/Math.PI*180,_=Math.atan2(-Math.sin(f)*Math.cos(h),Math.sin(h)*Math.cos(p)-Math.cos(h)*Math.cos(f)*Math.sin(p))/Math.PI*180,m=d>-1?1.02/Math.tan(hr(d+10.3/(d+5.11)))/60:0;return{azimuth:(_+360)%360,elevation:d+m}}function Rm(i,t){i.updateWorldMatrix(!0,!1);let e=new Uint8Array(Bn*is*4),n=new mi(e,Bn,is);n.magFilter=n.minFilter=bn;let s={uDayMap:{value:n},uDayInv:{value:i.matrixWorld.clone().invert()},uDayIn:{value:new ae},uDark:{value:new ae},uDayOut:{value:new ae}},r=f=>f.toFixed(1),o=new WeakSet,l=Le.lights_fragment_begin,a="irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );",c="getDirectionalLightInfo( directionalLight, directLight );";if(!l.includes(a)||!l.includes(c))throw new Error("Inna wersja three: lights_fragment_begin");let h=`vec3 dayN = mat3(uDayInv) * inverseTransformDirection(normal, viewMatrix);
    vec2 dayAt = texture2D(uDayMap, (vDay.xz + dayN.xz * 4.0 + ${r(ur)}) / vec2(${r(Bn*fi)}, ${r(is*fi)})).rg;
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
uniform mat4 uDayInv; uniform sampler2D uDayMap; uniform vec3 uDayIn, uDark, uDayOut; varying vec3 vDay;`).replace("#include <lights_fragment_begin>",h)},f.customProgramCacheKey=()=>d+"|day",f.needsUpdate=!0};return{uniforms:s,cover(f){f.traverse(p=>{for(let d of[p.material].flat())d&&u(d)})},fill({level:f,open:p}){for(let d=0;d<Bn*is;d++)e[d*4]=f[d]*255,e[d*4+1]=p[d]*255,e[d*4+3]=255;n.needsUpdate=!0}}}function Am(i,t){let e=19,n=()=>(e=e*16807%2147483647)/2147483647,s=6,r=qe(2048,s*96,(p,d,_)=>{let m=_/s;for(let g=0;g<s;g++){p.save(),p.beginPath(),p.rect(0,g*m,d,m),p.clip(),p.fillStyle=["#8c664b","#85604a","#916b4e","#7f5b44","#8a644c","#947052"][g],p.fillRect(0,g*m,d,m);for(let y=0;y<90;y++){let T=n()*d,v=(g+n())*m,I=d*(.08+n()*.3),w=n()*10-5;p.globalAlpha=.12+n()*.3,p.strokeStyle=n()<.62?"#4d3427":"#b18c70",p.lineWidth=.8+n()*(y%9?1.6:5),p.beginPath(),p.moveTo(T,v),p.bezierCurveTo(T+I*.3,v+w,T+I*.7,v-w,T+I,v),p.stroke()}p.restore()}});r.wrapS=Pn;let o=t.apply(new he({map:r,roughness:.75})),[l,a]=sl.x,c=(p,d,_,m,g,y,T=.4)=>{let v=m-p,I=g-d,w=y-_,x=new vs(v,w,I,3,T),{position:M,uv:$}=x.attributes,b=Math.floor(n()*s),R=n(),z=v>I,O=Math.max(z?I:v,w);for(let B=0;B<M.count;B++){let A=z?M.getX(B):M.getZ(B),P=(Math.max(z?I:v,w)===w?M.getY(B):z?M.getZ(B):M.getX(B))/O+.5;$.setXY(B,A/330+R,(b+.04+P*.92)/s)}i(x,o).position.set((p+m)/2,(_+y)/2,(d+g)/2)};for(let[p,d,_,m,g]of sl.levels){let y=(d-p)/g;for(let v=0;v<g;v++){let I=v===g-1;c(l,p+v*y+.25,_-(I?3.4:2.4),a,p+(v+1)*y-.25+(I?1.2:0),_,I?1.6:.4)}c(l,d-2,m,a,d-.4,_-3);let T=Math.max(p,Ie.d);for(let v of[l-.6,a-1])c(v,T,m,v+1.6,d-.4,_-2.6)}let h=Ln.y,u=sl.levels[0][2],f=u+sl.skirting;for(let[p,d]of[[l,698],[798.5,a]])c(p,h,u,d,h+1.8,f);c(l,h+1.8,u,l+1.8,Ie.d,f),c(a-1.8,h+1.8,u,a,Ie.d,f)}function Cm(i,t){let e=41,n=()=>(e=e*16807%2147483647)/2147483647,s=4,[r,o]=ti.x,l=o-r,a=qe(1024,s*256,(m,g)=>{for(let y=0;y<s;y++){let T=y*256;m.fillStyle=["#8f5a49","#895546","#94604e","#8c5848"][y],m.fillRect(0,T,g,256);for(let v=0;v<260;v++)m.globalAlpha=.05+n()*.12,m.fillStyle=n()<.5?"#5d372c":"#b98672",m.fillRect(n()*g,T+n()*256,30+n()*160,1+n()*2);m.globalAlpha=1;for(let v=0;v<17;v++){let I=T+11+v*6.3;m.fillStyle="#4a2a21",m.fillRect(0,I,g,2.6),m.fillStyle="rgba(214,166,146,.35)",m.fillRect(0,I+2.6,g,.9)}m.fillStyle="#24130e",m.fillRect(0,T,g,10),m.fillRect(0,T+118,g,12)}});a.wrapS=Pn,a.anisotropy=16;let c=t.apply(new he({map:a,roughness:.8})),h=t.apply(new he({color:1907224,roughness:1})),u=[],f=(m,g,y,T,v,I,w=.3)=>{let x=T-m,M=v-g,$=I-y,b=new vs(x,$,M,2,w),{position:R,normal:z,uv:O}=b.attributes,B=Math.floor(n()*s),A=n();for(let P=0;P<R.count;P++){let L=M>5&&x>5,E=(L?z.getY(P)>.9:Math.abs(z.getY(P))<.5)?.02+(L?R.getZ(P)/M+.5:R.getY(P)/$+.5)*.46:.6+(R.getY(P)/$+.5)*.3;O.setXY(P,(x>M?R.getX(P):R.getZ(P))/200+A,1-(B+E)/s)}u.push(b.translate((m+T)/2,(y+I)/2,(g+v)/2))};qf.forEach(([m,g])=>f(r,m,ti.top-ti.thick,o,g,ti.top));let p=qf.at(-1)[0],d=ti.gap,_=ti.thick;f(r-d-_,p-d-_,ar,o+d+_,p-d,ti.top);for(let m of[r-d-_,o+d])f(m,p-d,ar,m+_,-.2,ti.top);i(Wi(u),c),i(new Ce(l+2*d,1,d-p),h).position.set((r+o)/2,ti.top-_-3,(p-d)/2)}function Pm(i,t){let e=[...i,...t],n=(d,_)=>[...new Set(e.flatMap(m=>[m[d],m[_]]))].sort((m,g)=>m-g),s=n("x0","x1"),r=n("y0","y1"),o=n("z0","z1"),l=s.length-1,a=r.length-1,c=o.length-1,h=new Array(l*a*c).fill(null),u=(d,_,m)=>d<0||_<0||m<0||d>=l||_>=a||m>=c?null:h[d+l*(_+a*m)],f=(d,_)=>{let m=s.indexOf(d.x0),g=s.indexOf(d.x1),y=r.indexOf(d.y0),T=r.indexOf(d.y1),v=o.indexOf(d.z0),I=o.indexOf(d.z1);for(let w=v;w<I;w++)for(let x=y;x<T;x++)for(let M=m;M<g;M++)h[M+l*(x+a*w)]=_};i.forEach(d=>f(d,d.tag)),t.forEach(d=>f(d,null));let p=[];for(let d=0;d<c;d++)for(let _=0;_<a;_++)for(let m=0;m<l;m++){let g=u(m,_,d);if(g===null)continue;let[y,T,v,I,w,x]=[s[m],s[m+1],r[_],r[_+1],o[d],o[d+1]],M=($,b)=>{u(m+$[0],_+$[1],d+$[2])===null&&p.push({tag:g,dir:$,pts:b})};M([1,0,0],[[T,v,w],[T,I,w],[T,I,x],[T,v,x]]),M([-1,0,0],[[y,I,w],[y,v,w],[y,v,x],[y,I,x]]),M([0,1,0],[[T,I,w],[y,I,w],[y,I,x],[T,I,x]]),M([0,-1,0],[[y,v,w],[T,v,w],[T,v,x],[y,v,x]]),M([0,0,1],[[y,v,x],[T,v,x],[T,I,x],[y,I,x]]),M([0,0,-1],[[y,I,w],[T,I,w],[T,v,w],[y,v,w]])}return p}var cl=([i,t,e,n],s,r,o)=>({x0:i,y0:t,x1:e,y1:n,z0:s,z1:r,tag:o});function ed(i){let t=[[0,0,1316,862],[0,862,383.5,Ie.d],[383.5,862,932.5,894],[932.5,862,1316,Ie.d]],e=[...O0.map(([s,r,o,l,a])=>cl([s,r,o,l],ar,a,"deck")),...t.map(s=>cl(s,ar,0,"wall")),...kh.map(s=>cl(s,0,i,"wall"))],n=[...Dr.map(s=>cl(s,0,Sn,null)),...ei.map(s=>cl(s.rect,s.z0,s.z1,null))];return Pm(e,n)}var{over:Yn,soffit:yi}=xi,ii=Ie.w,$n=Ie.d,Bo=[...Ur,...F0],Qh=Bo.length,Im=([i,t,e])=>new ae().setRGB(i/255,t/255,e/255,pe);function Lm(i){i.updateWorldMatrix(!0,!1);let t={uOutside:{value:0},uPlanInv:{value:i.matrixWorld.clone().invert()},uLampPos:{value:Bo.map(n=>new at(n.x,yi,n.y))},uLampCol:{value:Bo.map(()=>new ae(0,0,0))},uIcicles:{value:0},uSconcePos:{value:es.map(n=>new at(n.x,n.top-7.5,n.y+n.dir*16))},uSconceCol:{value:es.map(()=>new ae(0,0,0))}};return{uniforms:t,apply:n=>(n.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uPlanInv; varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <project_vertex>",`#include <project_vertex>
          mat4 toPlan = uPlanInv * modelMatrix;
          vPlan = (toPlan * vec4(transformed, 1.0)).xyz; vPlanN = mat3(toPlan) * objectNormal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uOutside, uIcicles; uniform vec3 uLampPos[${Qh}]; uniform vec3 uLampCol[${Qh}];
          uniform vec3 uSconcePos[${es.length}]; uniform vec3 uSconceCol[${es.length}];
          varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          bool inRecess = vPlan.x > ${(Ln.x0-1).toFixed(1)} && vPlan.x < ${(Ln.x1+1).toFixed(1)} && vPlan.z > ${(Ln.y-20).toFixed(1)};
          bool outer = vPlan.x < 20.0 || vPlan.x > ${(ii-20).toFixed(1)} || vPlan.z < 20.0 || vPlan.z > ${($n-20).toFixed(1)} || inRecess;
          if (uOutside > 0.5 && outer && vPlan.y < ${yi.toFixed(1)}) {
            vec3 n = normalize(vPlanN), sum = vec3(0.0);
            for (int i = 0; i < ${Qh}; i++) {
              vec3 l = uLampPos[i] - vPlan; float d = length(l) + 0.001; l /= d;
              sum += uLampCol[i] * smoothstep(0.70, 0.97, l.y) * max(dot(n, l), 0.0) / (d + 25.0);
            }
            sum *= n.y > 0.5 ? 0.4 : 1.0;          // posadzka tarasu i ganku
            sum += vec3(0.62, 0.8, 1.0) * uIcicles * smoothstep(${(yi-173).toFixed(1)}, ${(yi-8).toFixed(1)}, vPlan.y) * (1.0 - abs(n.y));
            totalEmissiveRadiance += diffuseColor.rgb * sum;
          }
          // kinkiety: miękka plama na ścianie i na deskach przed nią, widoczna też w widoku wnętrza
          if (outer && vPlan.y < ${yi.toFixed(1)}) {
            vec3 n = normalize(vPlanN);
            for (int i = 0; i < ${es.length}; i++) {
              vec3 l = uSconcePos[i] - vPlan; float d = length(l) + 0.001;
              totalEmissiveRadiance += diffuseColor.rgb * uSconceCol[i] * max(dot(n, l / d), 0.0) / (d + 25.0) / (1.0 + d * d / 32000.0);
            }
          }`)},n.customProgramCacheKey=()=>"wash",n)}}function Dm({wash:i,oak:t,wallHeight:e}){let n=new ve,s=(D,E,k=!0)=>{let Y=new Ge(D,E);return Y.castShadow=Y.receiveShadow=k,n.add(Y),Y},r=(D,E,k)=>{let Y=document.createElement("canvas");Y.width=D,Y.height=E,k(Y.getContext("2d"));let S=new Gn(Y);return S.colorSpace=pe,S.wrapS=S.wrapT=Pn,S.anisotropy=16,S},o=new he({color:3488320,roughness:.6}),l=Math.max(xi.fascia,e-25),a=Math.tan(Rn.degToRad(xi.pitch)),c=Yn+6,h=$n/2+c,u=l-6*a+1,f=u+h*a,p=[-c,u,-c],d=[ii+c,u,-c],_=[ii+c,u,$n+c],m=[-c,u,$n+c],g=[-c+h,f,$n/2],y=[ii+c-h,f,$n/2];{let D=r(512,512,pt=>{let mt=11,Mt=()=>(mt=mt*16807%2147483647)/2147483647;for(let ft=0;ft<4;ft++)for(let Q=0;Q<4;Q++){let Z=Q*128,U=ft*128,G=(Mt()-.5)*7,it=pt.createLinearGradient(Z,0,Z+128,0);for(let[et,lt]of[[0,34],[.12,44],[.38,72],[.62,60],[.88,42],[1,32]])it.addColorStop(et,`rgb(${lt+G},${lt+4+G},${lt+10+G})`);pt.fillStyle=it,pt.fillRect(Z,U,128,128);let q=pt.createLinearGradient(0,U,0,U+128);q.addColorStop(0,"rgba(0,0,0,.55)"),q.addColorStop(.16,"rgba(0,0,0,.08)"),q.addColorStop(.85,"rgba(255,255,255,.03)"),q.addColorStop(1,"rgba(255,255,255,.14)"),pt.fillStyle=q,pt.fillRect(Z,U,128,128)}}),E=[],k=[],Y=Math.cos(Rn.degToRad(xi.pitch)),S=(pt,mt,Mt)=>{for(let ft=1;ft<pt.length-1;ft++)for(let Q of[pt[0],pt[ft],pt[ft+1]])E.push(...Q),k.push(mt(Q)/120,Mt(Q)/Y/140)};S([m,_,y,g],pt=>pt[0],pt=>$n+c-pt[2]),S([d,p,g,y],pt=>pt[0],pt=>pt[2]+c),S([p,m,g],pt=>pt[2],pt=>pt[0]+c),S([_,d,y],pt=>pt[2],pt=>ii+c-pt[0]);let C=new ke;C.setAttribute("position",new de(E,3)),C.setAttribute("uv",new de(k,2)),C.computeVertexNormals(),s(C,new he({map:D,roughness:.6,side:Ee,shadowSide:Ee}));for(let[pt,mt]of[[g,y],[p,g],[m,g],[d,y],[_,y]]){let Mt=new at(...pt),ft=new at(...mt),Q=Mt.distanceTo(ft),Z=s(new Tr(8,Q,4,12),o);Z.position.copy(Mt).add(ft).multiplyScalar(.5),Z.quaternion.setFromUnitVectors(new at(0,1,0),ft.sub(Mt).normalize())}let[N,H,F,W]=xi.chimney,j=Math.max(xi.chimneyTop,f+15),ut=(pt,mt,Mt,ft)=>s(new Ce(F-N+pt,mt,W-H+pt),ft).position.set((N+F)/2,Mt,(H+W)/2);ut(0,200,j-106,o),ut(8,6,j-3,o)}let T=(D,E)=>{let k=new D;return k.moveTo(-E,-E),k.lineTo(ii+E,-E),k.lineTo(ii+E,$n+E),k.lineTo(-E,$n+E),k.closePath(),k};{let D=T(be,Yn+2);D.holes.push(T(wn,Yn-.5)),s(new Ue(D,{depth:l-yi+1,bevelEnabled:!1}).rotateX(Math.PI/2),o).position.y=l}{let D=r(500,512,S=>{for(let C=0;C<5;C++)S.drawImage(t,C*37,0,100,256,C*100,0,100,512),S.fillStyle="rgba(60,32,8,.75)",S.fillRect(C*100,0,5,512),S.fillStyle="rgba(255,225,170,.25)",S.fillRect(C*100+5,0,3,512)}),E=new he({map:D,roughness:.6}),k=(S,C)=>{let N=new Hi(new be(S.map(W=>new Ut(...W)))).rotateX(Math.PI/2),H=N.attributes.position,F=N.attributes.uv;for(let W=0;W<H.count;W++){let j=H.getX(W),ut=H.getZ(W);F.setXY(W,(C?ut:j)/50,(C?j:ut)/200)}s(N,E).position.y=yi};k([[-Yn,-Yn],[ii+Yn,-Yn],[ii,0],[0,0]],!0),k([[0,$n],[Ln.x0,$n],[Ln.x0,Ln.y],[Ln.x1,Ln.y],[Ln.x1,$n],[ii,$n],[ii+Yn,$n+Yn],[-Yn,$n+Yn]],!0),k([[-Yn,-Yn],[0,0],[0,$n],[-Yn,$n+Yn]],!1),k([[ii,0],[ii+Yn,-Yn],[ii+Yn,$n+Yn],[ii,$n]],!1),s(new ze(ii-8,Ln.y-8).rotateX(Math.PI/2),new he({color:16052974,roughness:1}),!1).position.set(ii/2,e-1.5,Ln.y/2)}let v=new ae(10131600),I=new li(new _e(1,1,1,20),new hn,Qh),w=new li(new _e(6,6,1,24),o,Ur.length),x=new Be;Bo.forEach((D,E)=>{let k=E<Ur.length?4.4:2.4;I.setMatrixAt(E,x.makeScale(k,1.6,k).setPosition(D.x,yi-.6,D.y)),I.setColorAt(E,v),E<Ur.length&&w.setMatrixAt(E,x.makeTranslation(D.x,yi-.4,D.y))}),I.frustumCulled=w.frustumCulled=!1,n.add(I,w);let M=r(64,64,D=>{let E=D.createRadialGradient(32,32,0,32,32,32);E.addColorStop(0,"rgba(255,255,255,1)"),E.addColorStop(.18,"rgba(255,255,255,.75)"),E.addColorStop(.45,"rgba(255,255,255,.16)"),E.addColorStop(1,"rgba(255,255,255,0)"),D.fillStyle=E,D.fillRect(0,0,64,64)}),$=1/Math.tan(Rn.degToRad(12)),b=(D,E,k)=>{let Y=new ke().setAttribute("position",new de(D.flat(),3));k&&Y.setAttribute("color",new de(new Float32Array(D.length*3),3));let S=new Er(Y,new js({map:M,size:E*$,vertexColors:!!k,color:k?16777215:14281215,transparent:!0,depthWrite:!1,blending:ps}));return S.renderOrder=5,S},R=b(Bo.map(D=>[D.x,yi-3,D.y]),26,!0);n.add(R);let z=new ve,O=new ve;{let D=5,E=()=>(D=D*16807%2147483647)/2147483647,k=[],Y=[],S=[];Gh.forEach((C,N)=>{let H=Gh[(N+1)%Gh.length];k.push(C.x,yi,C.y,H.x,yi,H.y,C.x,yi,C.y,C.x,yi-C.len,C.y);for(let F=5;F<=C.len;F+=5.5)(E()<.1?S:Y).push([C.x+E()*2-1,yi-F,C.y+E()*2-1])}),z.add(new ya(new ke().setAttribute("position",new de(k,3)),new wo({color:12897492,transparent:!0,opacity:.55}))),O.add(b(Y,7),b(S,17)),z.add(O),n.add(z)}let B=(D,E,k,Y)=>{I.setColorAt(D,E?k.clone().lerp(new ae(1,1,1),.55):v),i.uniforms.uLampCol.value[D].copy(k).multiplyScalar(E?Y:0);let S=E?k:new ae(0,0,0);R.geometry.attributes.color.setXYZ(D,S.r,S.g,S.b)},A=()=>{I.instanceColor.needsUpdate=!0,R.geometry.attributes.color.needsUpdate=!0},P={season:!1,sople:!1},L=()=>{z.visible=P.season,O.visible=P.sople,i.uniforms.uIcicles.value=P.season&&P.sople?.18:0};return L(),{group:n,set(D,E,k=[255,214,165],Y=1){if(D==="sople"){P.sople=E,L();return}Bo.forEach((S,C)=>{let N=C<Ur.length;(N?S.group!==D:D!=="led_front")||B(C,E,Im(k),(N?190:260)*(.25+.75*Y))}),A()},setLeds(D){D.forEach((E,k)=>B(Ur.length+k,Math.max(...E)>6,Im(E),260)),A()},setSeason(D){P.season=D,L()}}}function nd(i,t,e=30){let n=null,s=e;for(let{id:r,rect:[o,l,a,c]}of wi){let h=Math.hypot(Math.max(o-i,0,i-a),Math.max(l-t,0,t-c));h<s&&(s=h,n=r)}return n}var Nm=["salon","jadalnia","kuchnia","przedpokoj"];function tu(i){let{rect:t}=wi.find(n=>n.id===i),e=[0,1,2,3].map(n=>{let s=n%2,r=1-s,o=n<2?-1:1,l=wi.filter(c=>c.id!==i&&c.rect[r]<t[r+2]&&c.rect[r+2]>t[r]).map(c=>o*(c.rect[(n+2)%4]-t[n])).filter(c=>c>=0),a=o<0?t[n]:(s?Ie.d:Ie.w)-t[n];return Math.abs(Math.min(32,a,...l))});return{rect:t,walls:e}}function Um(i,t,e,n,s){let r=0,o=1/0,l=null;for(let[a,c,h,u,f]of[[0,e[0],e[2],0,2],[1,e[1],e[3],1,3],[2,0,s,null,null]]){if(Math.abs(t[a])<1e-9){if(i[a]<c||i[a]>h)return!1;continue}let p=t[a]>0,d=((p?c:h)-i[a])/t[a],_=((p?h:c)-i[a])/t[a];r=Math.max(r,d),_<o&&(o=_,l=p?f:u)}return r<o&&(l===null||!n[l])}var hl=1100,Om=`
  precision highp float;
  uniform sampler2D tGeo; uniform vec2 px; uniform float u, uDist, uCm;
  varying vec2 vUv;
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y) * 2. - 1.; }
  // głębokość w cm; tło = daleko za domem
  float depthOf(vec4 g) { float d = g.b + g.a / 255.; return d > .998 ? uDist + ${hl}. : uDist + (d * 2. - 1.) * ${hl}.; }
  float depthAt(vec2 uv) { return depthOf(texture2D(tGeo, uv)); }
  vec3 normalOf(vec4 g) { vec2 n = g.rg * 2. - 1.; return vec3(n, sqrt(max(0., 1. - dot(n, n)))); }
  vec2 shaky(vec2 uv) { vec2 p = uv / px / u; return uv + vec2(noise(p / 60.), noise(p / 60. + 71.)) * 1.3 * u * px; }   // lekko drżąca ręka
`,Fb="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",Bb=Om+`
  vec2 edge(vec2 uv, float w) {        // x = uskok głębokości [cm], y = załamanie powierzchni
    vec2 dx = vec2(px.x * w, 0.), dy = vec2(0., px.y * w);
    vec4 c = texture2D(tGeo, uv), l = texture2D(tGeo, uv - dx), r = texture2D(tGeo, uv + dx), t = texture2D(tGeo, uv - dy), b = texture2D(tGeo, uv + dy);
    float d = depthOf(c);
    float e = max(abs(depthOf(l) + depthOf(r) - 2. * d), abs(depthOf(t) + depthOf(b) - 2. * d));
    return vec2(e, max(distance(normalOf(l), normalOf(r)), distance(normalOf(t), normalOf(b))));
  }
  void main() {
    vec2 uv = (floor(shaky(vUv) / px) + .5) * px, p = vUv / px / u;                        // równo w środki pikseli: skośna płaszczyzna nie daje fałszywych kresek
    vec2 thin = edge(uv, max(1., floor(.8 * u + .5))), fat = edge(uv, max(2., floor(2. * u + .5)));
    float press = clamp(.62 + .45 * noise(p / 70.), .25, 1.), s = clamp(uCm, .3, 1.4);     // nacisk pędzla; z bliska rysujemy też drobniejsze uskoki
    float ink = max(smoothstep(3. * s, 8. * s, thin.x), smoothstep(.4, .75, thin.y) * .85);
    ink = max(ink, smoothstep(26., 48., fat.x) * press);
    gl_FragColor = vec4(ink, 0., 0., 1.);
  }`,kb=Om+`
  uniform sampler2D tColor, tInk; uniform mat4 uEye; uniform vec2 uTan; uniform float uTop, uAspect;
  vec3 lin(vec3 c) { return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }
  vec3 gam(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
  vec3 f(vec3 t) { return mix(7.787 * t + 16. / 116., pow(max(t, 0.), vec3(1. / 3.)), step(.008856, t)); }
  vec3 fi(vec3 t) { return mix((t - 16. / 116.) / 7.787, t * t * t, step(.206893, t)); }
  vec3 toLab(vec3 c) { vec3 q = f(vec3(dot(lin(c), vec3(.4124, .3576, .1805)) / .9505, dot(lin(c), vec3(.2126, .7152, .0722)), dot(lin(c), vec3(.0193, .1192, .9505)) / 1.089)); return vec3(116. * q.y - 16., 500. * (q.x - q.y), 200. * (q.y - q.z)); }
  vec3 toRgb(vec3 l) { float y = (l.x + 16.) / 116.; vec3 q = fi(vec3(y + l.y / 500., y, y - l.z / 200.)) * vec3(.9505, 1., 1.089);
    return clamp(gam(vec3(dot(q, vec3(3.2406, -1.5372, -.4986)), dot(q, vec3(-.9689, 1.8758, .0415)), dot(q, vec3(.0557, -.2040, 1.0570)))), 0., 1.); }
  // plama farby: średnia z tej ćwiartki otoczenia, która jest najbardziej jednolita
  vec4 paint(vec2 uv) {
    vec4 best = vec4(0.); float least = 1e9;
    for (int i = 0; i < 4; i++) {
      vec2 s = vec2(i < 2 ? -1. : 1., (i == 0 || i == 2) ? -1. : 1.) * px * u; vec4 m = vec4(0.); float q = 0.;
      for (int k = 0; k < 4; k++) { vec4 c = textureLod(tColor, uv + s * vec2((k & 1) == 0 ? .3 : 1.7, k < 2 ? .3 : 1.7), 0.); m += c; q += dot(c, c); }
      m *= .25; q = q * .25 - dot(m, m);
      if (q < least) { least = q; best = m; }
    }
    return best;
  }
  void main() {
    vec2 uv = shaky(vUv); vec4 g = texture2D(tGeo, uv); float d = depthOf(g), a = d < uDist + ${hl-1}. ? 1. : 0.;
    vec4 c = paint(uv); vec3 lab = toLab(c.rgb / max(c.a, .02)); float l = lab.x;
    // tusz w kątach: ile sąsiednich punktów leży bliżej oka
    float ao = 0.;
    for (int i = 0; i < 12; i++) { float t = float(i) * 2.4 + .4, r = (i % 2 == 0 ? 14. : 42.) * u; ao += clamp((d - depthAt(uv + vec2(cos(t), sin(t)) * r * px)) / (i % 2 == 0 ? 130. : 200.), 0., 1.) * (i % 2 == 0 ? .55 : .4) / 6.; }
    float t = pow(clamp((l - 10.) / 74., 0., 1.), .62), s = t * 9., b = floor(s);
    t = mix((b + clamp((s - b - .5) / .2 + .5, 0., 1.)) / 9., t, .35);
    float lit = clamp((l - 44.) / 22., 0., 1.);
    t *= 1. - ao * (1. - .35 * lit);
    float k = 1.05 + .75 * lit, cool = (1. - lit) * clamp((-lab.z - 3.) / 6., 0., 1.);
    lab = vec3(5. + t * 93. * (1. - .17 * lit), lab.yz * k);
    lab.z += lit * 3. * clamp(1. - length(lab.yz) / 22., 0., 1.); lab.z *= 1. - .5 * cool;
    vec3 o = toRgb(lab);
    // raster tylko w cieniach
    vec2 q = vUv / px; q = vec2(q.x + q.y, q.x - q.y) * .7071; float p = 8. * u;
    o *= 1. - clamp(clamp((.46 - t) / .46, 0., 1.) * p * .4 - length(mod(q, p) - p * .5) + .5, 0., 1.) * .2;
    // poświata jasnych miejsc
    float haze = clamp((toLab(textureLod(tColor, vUv, log2(max(26. * u, 1.))).rgb).x - 74.) / 20., 0., 1.);
    o = 1. - (1. - o) * (1. - haze * .1);
    // wierzch ścian: płaski, prawie czarny
    vec3 at = (uEye * vec4((vUv * 2. - 1.) * uTan * d, -d, 1.)).xyz, up = (uEye * vec4(normalOf(g), 0.)).xyz;
    if (a > 0. && abs(at.y - uTop) < 4. && up.y > .8) o = vec3(.048, .052, .062);
    // tło z winietą, dookoła domu gruby obrys
    vec2 v = (vUv - vec2(.5, .45)) * vec2(1., 1.); float far = clamp(length(v) * 1.25, 0., 1.), rim = 0.;
    for (int i = 0; i < 8; i++) { float w = float(i) * .7854; rim = max(rim, depthAt(uv + vec2(cos(w), sin(w)) * 3.2 * u * px) < uDist + ${hl-1}. ? 1. : 0.); }
    vec4 soft = textureLod(tColor, vUv, log2(max(60. * u, 1.)));
    vec3 back = vec3(.137, .145, .165) * (1.12 - .75 * far) + soft.rgb * clamp((toLab(soft.rgb).x - 50.) / 30., 0., 1.) * .2;
    o = mix(mix(back, vec3(.03), rim), o, a);
    // kreska: wygładzona, a tam, gdzie robi się gęsto, słabsza, żeby drobiazgi nie zlały się w czarną plamę
    float ink = textureLod(tInk, vUv, 0.).r * .4;
    for (int i = 0; i < 4; i++) ink += textureLod(tInk, vUv + vec2(i < 2 ? -.6 : .6, (i == 0 || i == 2) ? -.6 : .6) * px, 0.).r * .15;
    ink *= 1. - clamp((textureLod(tInk, vUv, log2(max(12. * u, 1.))).r - .3) / .3, 0., 1.) * .6;
    o = mix(o, vec3(.03, .035, .045), clamp(ink * 1.15, 0., 1.));
    gl_FragColor = vec4(o * (1.03 - .33 * far * far), 1.);
  }`;function Fm({renderer:i,scene:t,camera:e,wallHeight:n,overlays:s}){let r={tColor:{value:null},tGeo:{value:null},tInk:{value:null},px:{value:new Ut},u:{value:1},uDist:{value:0},uCm:{value:1},uEye:{value:e.matrixWorld},uTan:{value:new Ut},uTop:{value:n}},o=T=>new ci({uniforms:r,vertexShader:Fb,fragmentShader:T,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=o(Bb),a=o(kb),c=new Ge(new ze(2,2),l);c.frustumCulled=!1;let h=new Ps;h.add(c);let u={minFilter:fn,magFilter:fn},f=new ai(1,1,u),p=new ai(1,1,{minFilter:gs,generateMipmaps:!0,depthBuffer:!1});r.tGeo.value=f.texture,r.tInk.value=p.texture;let d=new La({side:Ee,blending:Os});d.onBeforeCompile=T=>{T.uniforms.uDist=r.uDist,T.fragmentShader=`uniform float uDist;
${T.fragmentShader.replace(/}\s*$/,`
      float q = clamp(((1. / gl_FragCoord.w - uDist) / ${hl}. + 1.) * .5, 0., .997) * 255.;
      gl_FragColor = vec4(normalize(normal).xy * .5 + .5, floor(q) / 255., fract(q)); }`)}`};let _=new Ut,m=new ae,g=T=>T.transparent||T.colorWrite===!1,y=null;return{draw(T,{target:v,roofless:I,cm:w}){i.getDrawingBufferSize(_),(!y||y.image.width!==_.x||y.image.height!==_.y)&&(y?.dispose(),y=new _a(_.x,_.y),Object.assign(y,{magFilter:bn,minFilter:gs,generateMipmaps:!0}),r.tColor.value=y,f.setSize(_.x,_.y),p.setSize(_.x,_.y),r.px.value.set(1/_.x,1/_.y));let x=s.map(R=>R.visible);s.forEach(R=>{R.visible=!1}),T(),i.copyFramebufferToTexture(y),r.uDist.value=e.position.distanceTo(v),r.u.value=Math.max(.55,Math.min(_.x,_.y)/1500),r.uCm.value=w(_.y),r.uTan.value.set(e.aspect,1).multiplyScalar(Math.tan(Rn.degToRad(e.fov/2))),r.uTop.value=I?n:1e5;let M=[],$=i.shadowMap.autoUpdate,b=i.getClearAlpha();i.getClearColor(m),t.traverse(R=>{R.visible&&(R.isSprite||R.isPoints||R.isLine||R.isMesh&&[].concat(R.material).some(g))&&(M.push(R),R.visible=!1)}),i.shadowMap.autoUpdate=!1,i.setRenderTarget(f),i.setClearColor(16777215,1),T(d),i.setClearColor(m,b),M.forEach(R=>{R.visible=!0}),c.material=l,i.setRenderTarget(p),i.render(h,e),c.material=a,i.setRenderTarget(null),i.render(h,e),s.forEach((R,z)=>{R.visible=x[z]}),x.some(Boolean)&&(i.autoClear=!1,e.layers.set(2),s.forEach(R=>R.layers.set(2)),i.render(t,e),s.forEach(R=>R.layers.set(0)),e.layers.set(0),i.autoClear=!0),i.shadowMap.autoUpdate=$},dispose(){y?.dispose(),f.dispose(),p.dispose(),l.dispose(),a.dispose(),d.dispose(),c.geometry.dispose()}}}var fr=at,Bm=["pasek_salon","pasek_rtv","choinka","domki","jadalnia_2","jadalnia_1","kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"];for(let i of["clipping_planes_pars_vertex","clipping_planes_pars_fragment"])Le[i]=Le[i].replace(/(?<!centroid )varying vec3 vClipPosition/,"centroid varying vec3 vClipPosition");async function km(i){let t=await new Na().loadAsync(i);return t.colorSpace=pe,t.anisotropy=16,t}function zm(i,t){let{wallHeight:e,elevation:n,azimuth:s,labels:r,names:o={},mirror:l,interactive:a,onTap:c,onZoom:h,orientation:u}=t,f=new Lh({antialias:!0,alpha:!0});f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.shadowMap.enabled=!0,f.shadowMap.type=Cr,i.appendChild(f.domElement),f.domElement.style.display="block";let p=new Ps,d=new ve;d.position.set(-Ie.w/2,0,-Ie.d/2);let _=new ve;_.add(d),l&&(_.scale.x=-1),p.add(_);let m=Lm(d),g={},y={eye:(nt,_t)=>Math.min(1,1/((g[nt]??1)+_t))},T=new Map,v=(nt,_t={})=>{let wt=nt+JSON.stringify(_t);return T.has(wt)||T.set(wt,new he({color:nt,roughness:.8,..._t})),T.get(wt)},I=(nt,_t,wt=!0)=>{let Ct=new Ge(nt,_t);return Ct.castShadow=Ct.receiveShadow=wt,d.add(Ct),Ct};{let nt=[],_t=[],wt=[],Ct=new ae;for(let{tag:qt,dir:At,pts:Ht}of ed(e)){let Nt=Math.max(...Ht.map(jt=>jt[2]));qt==="deck"?Ct.set(At[2]>0?11117723:9209727):At[2]>0&&Nt===e?Ct.set(4014924):Nt===0&&At[2]>0?Ct.set(9402979):Nt<=0?Ct.set(10130570):Ct.set(15855336);let Vt=[Ht[0],Ht[3],Ht[2],Ht[1]];for(let jt of[0,1,2,0,2,3])nt.push(Vt[jt][0],Vt[jt][2],Vt[jt][1]),_t.push(At[0],At[2],At[1]),wt.push(Ct.r,Ct.g,Ct.b)}let Rt=new ke;Rt.setAttribute("position",new de(nt,3)),Rt.setAttribute("normal",new de(_t,3)),Rt.setAttribute("color",new de(wt,3)),I(Rt,m.apply(new he({vertexColors:!0,roughness:.9})))}let w=nt=>{let Rt=document.createElement("canvas");Rt.width=2*525,Rt.height=1750;let qt=Rt.getContext("2d"),At=31,Ht=()=>(At=At*16807%2147483647)/2147483647;for(let Vt=0;Vt<10;Vt++)for(let jt=0;jt<2;jt++){let se=jt*525,oe=(9-Vt)*175;qt.save(),qt.beginPath(),qt.rect(se,oe,525,175),qt.clip(),qt.fillStyle=nt.base,qt.fillRect(se,oe,525,175);for(let le=0;le<16;le++){qt.save(),qt.translate(se+Ht()*525,oe+Ht()*175),qt.scale(525*(.08+Ht()*.2),175*(.15+Ht()*.35));let ye=qt.createRadialGradient(0,0,0,0,0,1),Se=Ht()<.5?"120,114,108":"230,227,222";ye.addColorStop(0,`rgba(${Se},.16)`),ye.addColorStop(1,`rgba(${Se},0)`),qt.fillStyle=ye,qt.fillRect(-1,-1,2,2),qt.restore()}if(nt.waves==="all"||Vt>=4&&Vt<7)for(let le=0;le<9;le++){let ye=oe+(le+.5)*175/9,Se=3+Ht()*4,Ye=Ht()*6;for(let[Oe,tn]of[[0,"rgba(95,89,83,.28)"],[4,"rgba(255,253,248,.3)"]]){qt.beginPath();for(let Xe=0;Xe<=525;Xe+=15)qt.lineTo(se+Xe,ye+Oe+Math.sin(Xe/60+Ye)*Se+Math.sin(Xe/23+Ye*2)*1.5);qt.strokeStyle=tn,qt.lineWidth=3,qt.stroke()}}qt.restore()}qt.fillStyle=nt.joint;for(let Vt=0;Vt<=10;Vt++)qt.fillRect(0,Vt*175-2,2*525,4);for(let Vt=0;Vt<=2;Vt++)qt.fillRect(Vt*525-2,0,4,1750);let Nt=new Gn(Rt);return Nt.colorSpace=pe,Nt.wrapS=Nt.wrapT=Pn,Nt.anisotropy=8,Nt},x=nt=>new he({map:w(nt),roughness:.45,side:Ee}),M=x({base:"#dedbd6",joint:"#6f6962"}),$=x({base:"#aba7a2",joint:"#7c7771",waves:"all"}),b=({room:nt,n:_t,at:wt,span:[Ct,Rt],joint:qt,door:At,z:[Ht,Nt]=[0,e-.2],zJoint:Vt=0},jt)=>{let se=_t==="n"||_t==="s",oe=_t==="s"||_t==="e"?1:-1,le=At?[[At[1],Ht],[Rt,Ht],[Rt,Nt],[Ct,Nt],[Ct,Sn],[At[1],Sn]]:[[Ct,Ht],[Rt,Ht],[Rt,Nt],[Ct,Nt]],ye=new Hi(new be(le.map(([Te,on])=>new Ut(Te,on)))),{position:Se,uv:Ye,normal:Oe}=ye.attributes,tn=wt+oe*.4;for(let Te=0;Te<Se.count;Te++){let on=Se.getX(Te),He=Se.getY(Te);Ye.setXY(Te,(on-qt)/150,(He-Vt)/250),se?(Se.setXYZ(Te,on,He,tn),Oe.setXYZ(Te,0,0,oe)):(Se.setXYZ(Te,tn,He,on),Oe.setXYZ(Te,oe,0,0))}let Xe=I(ye,jt,!1);return Xe.receiveShadow=!0,Xe.userData.tap=["surface",nt],{m:Xe,wall:[se?1:0,wt]}};for(let nt of N0){let{m:_t,wall:wt}=b(nt,M);_t.userData.wall=wt}let R=[M,$];{let{room:nt,rect:[_t,wt,Ct,Rt],h:qt}=nl,At=I(new Ce(Ct-_t,qt,Rt-wt),v(10131089));At.position.set((_t+Ct)/2,qt/2,(wt+Rt)/2),At.userData.tap=["surface",nt],b({room:nt,n:"w",at:_t,span:[wt,Rt],joint:Rt-75,z:[0,qt],zJoint:qt},$),b({room:nt,n:"s",at:Rt,span:[_t,Ct],joint:_t,z:[0,qt],zJoint:qt},$);let Ht=$.clone();Ht.color.setScalar(.8);let Nt=new ze(Ct-_t,Rt-wt).rotateX(-Math.PI/2).translate((_t+Ct)/2,qt+.1,(wt+Rt)/2);for(let se=0,oe=Nt.attributes.position;se<oe.count;se++)Nt.attributes.uv.setXY(se,(oe.getZ(se)-(Rt-75))/150,(oe.getX(se)-_t+3)/250);R.push(Ht);let Vt=I(Nt,Ht,!1);Vt.receiveShadow=!0,Vt.userData.tap=["surface",nt],I(new Ce(1.2,1.2,Rt-wt),new he({color:14210252,roughness:.35,metalness:.3})).position.set(_t,qt,(wt+Rt)/2)}let z=k0({root:d,mat:v,wallHeight:e,ambient:y,surfaces:R}),O={gres:{seed:41,tones:["#a8a29e","#a19b97","#aea9a5","#9b9591","#a6a19e"],dark:"98,90,85",light:"205,201,197",grain:["#776d66","#dbd6d0"],knots:.25,joint:"#2c2322",jointPx:6},panel:{seed:97,tones:["#c1bfbb","#bab8b5","#c8c6c2","#b5b3b0","#bebcb8"],dark:"112,111,111",light:"224,224,222",grain:["#86837f","#e5e3df"],fine:380,knots:.55,joint:"#3b3a3b",jointPx:4}},B=240,A=(nt,_t)=>{let Ct=2048/B,Rt=document.createElement("canvas");Rt.width=Rt.height=2048;let qt=Rt.getContext("2d"),At=nt.seed,Ht=()=>(At=At*16807%2147483647)/2147483647,Nt=20*Ct,Vt=120*Ct,jt=nt.tones,se=document.createElement("canvas");se.width=Math.ceil(Nt),se.height=Math.ceil(Vt);let oe=se.getContext("2d");for(let le=0;le<12;le++)for(let ye=0;ye<2;ye++){oe.globalAlpha=1,oe.fillStyle=jt[Math.floor(Ht()*jt.length)],oe.fillRect(0,0,Nt,Vt);for(let Ye=0;Ye<(_t?0:9);Ye++){let Oe=Ht()*Nt,tn=Ht()*Vt,Xe=Nt*(.08+Ht()*.2),Te=Vt*(.12+Ht()*.3);oe.save(),oe.translate(Oe,tn),oe.scale(Xe,Te);let on=oe.createRadialGradient(0,0,0,0,0,1),He=Ht()<.62;on.addColorStop(0,`rgba(${He?nt.dark:nt.light},.22)`),on.addColorStop(1,`rgba(${He?nt.dark:nt.light},0)`),oe.fillStyle=on,oe.fillRect(-1,-1,2,2),oe.restore()}for(let Ye=0;Ye<(_t?0:nt.fine||170);Ye++){let Oe=Ht()*Nt,tn=Ht()*Vt,Xe=Vt*(.05+Ht()*.3),Te=Ht()*6-3;oe.globalAlpha=.08+Ht()*.18,oe.strokeStyle=nt.grain[Ht()<.7?0:1],oe.lineWidth=.6+Ht()*1.1,oe.beginPath(),oe.moveTo(Oe,tn),oe.quadraticCurveTo(Oe+Te,tn+Xe/2,Oe,tn+Xe),oe.stroke()}if(!_t&&Ht()<nt.knots){let Ye=Nt*(.25+Ht()*.5),Oe=Vt*(.1+Ht()*.8);for(let tn=4;tn>0;tn--)oe.globalAlpha=.08,oe.fillStyle="#5d524b",oe.beginPath(),oe.ellipse(Ye,Oe,tn*2.2,tn*5,0,0,7),oe.fill()}let Se=(le%2*40+ye*120)*Ct;for(let Ye of[Se,Se-2048])qt.drawImage(se,le*Nt,Ye),qt.fillStyle=nt.joint,qt.fillRect(le*Nt,Ye-nt.jointPx/2,Nt,nt.jointPx)}qt.fillStyle=nt.joint;for(let le=0;le<=12;le++)qt.fillRect(le*Nt-nt.jointPx/2,0,nt.jointPx,2048);return Rt},P={marmur:{seed:23,origin:[804,852],base:["#e9e5e0","#e6e2dd","#ebe8e3"],joint:"#6b645c",jointPx:5},beton:{seed:61,origin:[600,804],base:["#b4afa9","#b1aca6","#b7b2ac"],joint:"#4d4843",jointPx:5},jasny:{seed:13,origin:[152,312],base:["#d8d2c9","#d5cfc6","#dbd5cc"],joint:"#5a5048",jointPx:5},bialy:{seed:7,origin:[872,675.5],base:["#e8e5e0"],joint:"#4a3a30",jointPx:5}},L=(nt,_t,wt)=>{let qt=document.createElement("canvas");qt.width=qt.height=2048;let At=qt.getContext("2d"),Ht=_t.seed,Nt=()=>(Ht=Ht*16807%2147483647)/2147483647,Vt=(se,oe,le,ye,Se,Ye)=>{At.save(),At.translate(se,oe),At.scale(le,ye);let Oe=At.createRadialGradient(0,0,0,0,0,1);Oe.addColorStop(0,`rgba(${Se},${Ye})`),Oe.addColorStop(1,`rgba(${Se},0)`),At.fillStyle=Oe,At.fillRect(-1,-1,2,2),At.restore()},jt=(se,oe,le,ye,Se)=>{let Ye=le,Oe=[],tn=[],Xe=Math.ceil(ye/9);for(let Te=0;Te<=Xe;Te++){let on=Math.sin(Math.PI*Te/Xe),He=Se*on*(.35+Nt()*.65)+.6;le+=(Nt()-.5)*.7+(Ye-le)*.25,se+=Math.cos(le)*9,oe+=Math.sin(le)*9;let yn=-Math.sin(le),_n=Math.cos(le);Oe.push([se+yn*He,oe+_n*He]),tn.unshift([se-yn*He*.6,oe-_n*He*.6])}At.beginPath(),[...Oe,...tn].forEach(([Te,on],He)=>He?At.lineTo(Te,on):At.moveTo(Te,on)),At.closePath(),At.fillStyle="rgba(168,154,142,.55)",At.fill(),At.beginPath(),Oe.forEach(([Te,on],He)=>He?At.lineTo(Te,on):At.moveTo(Te,on)),At.strokeStyle="rgba(128,108,94,.6)",At.lineWidth=1.8,At.stroke()};for(let se=0;se<4;se++)for(let oe=0;oe<4;oe++){let le=se*512,ye=oe*512;if(At.save(),At.beginPath(),At.rect(le,ye,512,512),At.clip(),At.fillStyle=_t.base[Math.floor(Nt()*_t.base.length)],At.fillRect(le,ye,512,512),!wt){if(nt==="marmur"){let Se=(Nt()<.7?.95:2.2)+(Nt()-.5)*.4;jt(le+Nt()*512*.45,ye-10,Se,512*(.8+Nt()*.6),13),Nt()<.75&&jt(le+Nt()*512,ye+Nt()*512*.4,Se+.3,512*(.4+Nt()*.5),7);for(let Ye=0;Ye<2;Ye++)jt(le+Nt()*512,ye+Nt()*512,Se-.8+Nt(),512*(.2+Nt()*.4),1.5)}else if(nt==="beton"){for(let Se=0;Se<26;Se++)Vt(le+Nt()*512,ye+Nt()*512,512*(.08+Nt()*.25),512*(.06+Nt()*.18),Nt()<.5?"128,119,110":"214,208,199",.09);At.fillStyle="rgba(96,88,80,.22)";for(let Se=0;Se<160;Se++)At.fillRect(le+Nt()*512,ye+Nt()*512,1.5,1.5)}}At.restore()}At.fillStyle=_t.joint;for(let se=0;se<=4;se++)At.fillRect(se*512-_t.jointPx/2,0,_t.jointPx,2048),At.fillRect(0,se*512-_t.jointPx/2,2048,_t.jointPx);return qt},D=(nt,_t)=>O[nt]?A(O[nt],_t):L(nt,P[nt],_t),E=nt=>{let _t=new Gn(D(nt));return _t.colorSpace=pe,_t.wrapS=_t.wrapT=Pn,_t.anisotropy=8,_t},k=Object.fromEntries([...Object.keys(O),...Object.keys(P)].map(nt=>[nt,E(nt)])),Y=new Map;for(let nt of wi){let[_t,wt,Ct,Rt]=nt.rect,At=[nt.poly||[[_t,wt],[Ct,wt],[Ct,Rt],[_t,Rt]],...(nt.progi||[]).map(([Se,Ye,Oe,tn])=>[[Se,Ye],[Oe,Ye],[Oe,tn],[Se,tn]])],Ht=new Hi(At.map(Se=>new be(Se.map(([Ye,Oe])=>new Ut(Ye,-Oe))))).rotateX(-Math.PI/2),Nt=Ht.attributes.uv,Vt=Ht.attributes.position,jt=B,[se,oe]=P[nt.floor]?.origin||[0,0];for(let Se=0;Se<Nt.count;Se++)Nt.setXY(Se,(Vt.getX(Se)-se)/jt,(Vt.getZ(Se)-oe)/jt);let le=new he({map:k[nt.floor],roughness:.85}),ye=I(Ht,le,!1);ye.receiveShadow=!0,ye.position.y=.3,ye.userData.tap=["surface",nt.id],Y.set(nt.id,ye),nt.id==="wc"&&R.push(ye.material),r&&d.add(ft(o[nt.id]||nt.name,...nt.label||[(_t+Ct)/2,(wt+Rt)/2]))}let S=G0({root:d,mat:v,wallHeight:e,ambient:y,floor:Y.get("sypialnia").material}),C=X0({root:d,mat:v,wallHeight:e,ambient:y,floor:Y.get("pokoj_pn").material}),N=q0({root:d,mat:v,wallHeight:e,ambient:y,floor:Y.get("pokoj_pd").material}),H=Y0({root:d,mat:v,wallHeight:e,ambient:y,floor:Y.get("lazienka").material}),F=$0({root:d,mat:v,wallHeight:e,ambient:y,floor:Y.get("wiatrolap").material}),W=Z0({root:d,mat:v,wallHeight:e,ambient:y,floor:Y.get("garderoba").material}),j=j0({root:d,mat:v,wallHeight:e,floor:Y.get("spizarnia").material}),ut=tm({root:d,mat:v,wallHeight:e,floor:Y.get("kotlownia").material}),pt=um({root:d,mat:v,wallHeight:e,ambient:y,floors:["salon","jadalnia","kuchnia","przedpokoj"].map(nt=>Y.get(nt).material)});Am(I,m),Cm(I,m);let mt=gm(d,m),Mt=()=>{z.refreshShadows(),S.refreshShadows(),C.refreshShadows(),N.refreshShadows(),H.refreshShadows(),F.refreshShadows(),W.refreshShadows(),pt.refreshShadows()};function ft(nt,_t,wt){let Ct=document.createElement("canvas"),Rt=Ct.getContext("2d"),qt="600 40px system-ui, sans-serif";Rt.font=qt,Ct.width=Math.ceil(Rt.measureText(nt).width)+36,Ct.height=60,Rt.font=qt,Rt.fillStyle="rgba(25,30,38,.72)",Rt.beginPath(),Rt.roundRect(0,0,Ct.width,60,30),Rt.fill(),Rt.fillStyle="#fff",Rt.textAlign="center",Rt.textBaseline="middle",Rt.fillText(nt,Ct.width/2,32);let At=new Gn(Ct);At.colorSpace=pe;let Ht=new xa(new bo({map:At,depthTest:!1}));return Ht.position.set(_t,e,wt),Ht.scale.set(Ct.width*.42,Ct.height*.42,1),Ht.renderOrder=10,Ht}let Q=(nt,_t)=>{let wt=document.createElement("canvas");wt.width=wt.height=256;let Ct=wt.getContext("2d");Ct.fillStyle=nt,Ct.fillRect(0,0,256,256);let Rt=7,qt=()=>(Rt=Rt*16807%2147483647)/2147483647;for(let At=0;At<90;At++){let Ht=qt()*256,Nt=.6+qt()*2.2,Vt=qt()*6-3;Ct.strokeStyle=_t[At%_t.length],Ct.lineWidth=Nt,Ct.globalAlpha=.25+qt()*.5,Ct.beginPath(),Ct.moveTo(Ht,0),Ct.bezierCurveTo(Ht+Vt,80,Ht-Vt,170,Ht,256),Ct.stroke()}return wt},Z=[],U=(nt,_t)=>{let wt=new Gn(nt);return wt.colorSpace=pe,wt.wrapS=wt.wrapT=Pn,wt.repeat.set(..._t),nt===it&&Z.push(wt),new he({map:wt,roughness:.6})},G=Q("#b57d35",["#8a5418","#d29c4e","#70420f"]),it=(()=>{let _t=document.createElement("canvas");_t.width=_t.height=1024;let wt=_t.getContext("2d");wt.fillStyle="#d8d8d6",wt.fillRect(0,0,1024,1024);let Ct=11,Rt=()=>(Ct=Ct*16807%2147483647)/2147483647,qt=At=>{for(let Ht of[-1024,0,1024])wt.save(),wt.translate(Ht,0),At(),wt.restore()};for(let At=0;At<46;At++){let Ht=Rt()*1024,Nt=14+Rt()*60,Vt=Rt()<.5,jt=.12+Rt()*.2;qt(()=>{let se=wt.createLinearGradient(Ht-Nt,0,Ht+Nt,0),oe=Vt?"188,188,186":"236,236,234";se.addColorStop(0,`rgba(${oe},0)`),se.addColorStop(.5,`rgba(${oe},${jt*2})`),se.addColorStop(1,`rgba(${oe},0)`),wt.fillStyle=se,wt.fillRect(Ht-Nt,0,2*Nt,1024)})}for(let At=0;At<2600;At++){let Ht=Rt()*1024,Nt=Rt()*1024,Vt=60+Rt()*260,jt=(Rt()-.35)*Vt*.09,se=(Rt()-.5)*7,oe=Rt();wt.strokeStyle=oe<.55?"rgb(182,182,180)":oe<.6?"rgb(150,150,149)":"rgb(238,238,236)",wt.globalAlpha=.1+Rt()*.22,wt.lineWidth=.8+Rt()*1.4;for(let le of[0,-1024])qt(()=>{wt.beginPath(),wt.moveTo(Ht,Nt+le),wt.quadraticCurveTo(Ht+jt/2+se,Nt+le+Vt/2,Ht+jt,Nt+le+Vt),wt.stroke()})}wt.strokeStyle="rgb(160,160,161)",wt.lineWidth=1;for(let At=0;At<70;At++){let Ht=Rt()*1024,Nt=Rt()*1024,Vt=8+Rt()*22;for(let jt=0;jt<Vt;jt++){let se=Ht+(Rt()-.5)*20,oe=(Nt+jt*14+Rt()*10)%1024;wt.globalAlpha=.12+Rt()*.2,wt.beginPath(),wt.moveTo(se,oe),wt.lineTo(se,oe+4+Rt()*9),wt.stroke()}}return _t})(),q=m.apply(U(G,[1/90,1/90])),et=m.apply(U(G,[1,1])),lt=U(it,[1/100,1/100]),gt=v(11842480,{metalness:.15,roughness:.4}),xt=(nt,_t,wt,Ct,Rt,qt,At,Ht)=>{let Nt=new be;Nt.moveTo(_t,0),Nt.lineTo(_t,Sn),Nt.lineTo(wt,Sn),Nt.lineTo(wt,0),Nt.lineTo(Rt,0),Nt.lineTo(Rt,Sn-5),Nt.lineTo(Ct,Sn-5),Nt.lineTo(Ct,0),Nt.closePath();let Vt=new Ue(Nt,{depth:At-qt,bevelEnabled:!1}),jt=I(Vt,Ht);nt?jt.position.z=qt:(jt.rotation.y=-Math.PI/2,jt.position.x=At)},tt=(nt,_t,wt,Ct,Rt,qt,At)=>{let Ht=new be,Nt=5,Vt=Sn+Nt;Ht.moveTo(_t-Nt,0),Ht.lineTo(_t-Nt,Vt),Ht.lineTo(wt+Nt,Vt),Ht.lineTo(wt+Nt,0),Ht.lineTo(Rt,0),Ht.lineTo(Rt,Sn-5),Ht.lineTo(Ct,Sn-5),Ht.lineTo(Ct,0),Ht.closePath();let jt=I(new Ue(Ht,{depth:1.2,bevelEnabled:!1}),lt),se=At>0?qt:qt-1.2;jt.userData.wall=[nt?1:0,qt],nt?jt.position.z=se:(jt.rotation.y=-Math.PI/2,jt.position.x=se+1.2)},kt=Sn-6,Pt=.161,It=[.068,.911],Ft=[[.183,.21],[.331,.357],[.477,.502],[.624,.652],[.769,.797]],$t=new he({color:15923450,emissive:14675698,emissiveIntensity:.32,transparent:!0,opacity:.9,roughness:.3}),Yt=nt=>{let Ct=document.createElement("canvas");Ct.width=768,Ct.height=1920;let Rt=Ct.getContext("2d"),qt=Pt*768,At=it.width,Ht=[0,It[0],...Ft.map(([Vt,jt])=>(Vt+jt)/2),It[1],1].map(Vt=>Vt*1920);for(let Vt=0;Vt+1<Ht.length;Vt++){let jt=Ht[Vt+1]-Ht[Vt];Rt.save(),Rt.translate(0,Ht[Vt+1]),Rt.rotate(-Math.PI/2),Rt.drawImage(it,Vt*311%(At-jt),0,jt,At,0,0,jt,768*1.3),Rt.restore()}[0,768-qt].forEach((Vt,jt)=>{for(let se=0;se<1920;se+=At)Rt.drawImage(it,90+jt*480,0,qt,At,Vt,se,qt,At)});let Nt=(Vt,jt=.6,se=3)=>{Rt.fillStyle=`rgba(112,112,114,${jt})`,Rt.fillRect(qt,Vt,768-2*qt,se)};for(let Vt of It)Nt(Vt*1920);return Rt.fillStyle="rgba(112,112,114,.75)",Rt.fillRect(qt-1,0,3,1920),Rt.fillRect(768-qt-2,0,3,1920),Ft.slice(nt).forEach(([Vt,jt])=>{Rt.fillStyle="rgba(96,96,98,.08)",Rt.fillRect(qt,Vt*1920,768-2*qt,(jt-Vt)*1920),Nt(Vt*1920,.65,3),Nt(jt*1920,.65,3)}),Ct},Qt=new Map,rt=(nt,_t)=>{let wt=new ve,Ct=new be,Rt=Pt*nt;Ct.moveTo(0,0),Ct.lineTo(nt,0),Ct.lineTo(nt,kt),Ct.lineTo(0,kt),Ct.closePath();for(let[At,Ht]of Ft.slice(0,_t)){let Nt=kt*(1-At),Vt=kt*(1-Ht),jt=new wn;jt.moveTo(Rt,Vt),jt.lineTo(Rt,Nt),jt.lineTo(nt-Rt,Nt),jt.lineTo(nt-Rt,Vt),jt.closePath(),Ct.holes.push(jt);let se=new Ge(new Ce(nt-2*Rt,Nt-Vt,1.2),$t);se.position.set(nt/2,(Vt+Nt)/2,0),wt.add(se)}Qt.has(_t)||Qt.set(_t,Yt(_t));let qt=new Ge(new Ue(Ct,{depth:4,bevelEnabled:!1}).translate(0,0,-2),U(Qt.get(_t),[1/nt,1/kt]));return qt.material.map.anisotropy=8,qt.castShadow=qt.receiveShadow=!0,wt.add(qt),wt},V=(nt,_t,wt)=>(nt.userData.tap=[_t,wt],nt),ot=new Map;for(let nt of Nr){let _t=nt.closed[0]!==0,[wt,Ct]=nt.hinge,Rt=Dr.find(([Xe,Te,on,He])=>wt>=Xe&&wt<=on&&Ct>=Te&&Ct<=He),qt=_t?wt:Ct,At=qt+(_t?nt.closed[0]:nt.closed[1])*nt.w,Ht=_t?Ct:wt,Nt=-(_t?nt.swing[1]:nt.swing[0]),Vt=_t?Rt[3]-Rt[1]:Rt[2]-Rt[0],jt=nt.exterior?12:Vt,[se,oe]=[Ht,Ht+Nt*jt].sort((Xe,Te)=>Xe-Te),[le,ye]=_t?[Rt[0],Rt[2]]:[Rt[1],Rt[3]];if(xt(_t,le,ye,Math.min(qt,At),Math.max(qt,At),se,oe,nt.exterior?v(3093559):lt),!nt.exterior)for(let[Xe,Te]of[[se,-1],[oe,1]])tt(_t,le,ye,Math.min(qt,At),Math.max(qt,At),Xe,Te);let Se=V(new ve,"door",nt.id);Se.position.set(wt,0,Ct),Se.userData.wall=[_t?1:0,Ht],d.add(Se);let Ye=Math.atan2(-nt.closed[1],nt.closed[0]),Oe=-Math.sign(Math.sin(Ye)*nt.swing[0]+Math.cos(Ye)*nt.swing[1]),tn=(Xe,Te,on,He,yn)=>{let _n=new Ge(Xe,Te);_n.position.set(on,He,yn),_n.castShadow=_n.receiveShadow=!0,Se.add(_n)};if(nt.exterior){tn(new Ce(nt.w,kt,4),v(3685954),nt.w/2,kt/2+.8,Oe*2);let Xe=(He,yn,_n)=>tn(new Ue(new be(He.map(Hr=>new Ut(...Hr))),{depth:yn,bevelEnabled:!1}).translate(0,0,-yn/2),_n,0,0,Oe*2),Te=He=>30+22*((He-98)/68)**2,on=18;for(let[He,yn]of[[30,58],[63,93],[99,129],[136,166]])for(let[_n,Hr,$o]of[[0,4.8,v(12894909,{roughness:.4})],[3.2,5.2,v(11123910,{roughness:.12})]])Xe([[Te(He)+_n,He+_n],[Te(He)+on-_n,He+_n],[Te(yn)+on-_n,yn-_n],[Te(yn)+_n,yn-_n]],Hr,$o)}else{let Xe=rt(nt.w,nt.glass);Xe.position.set(0,.8,Oe*2),Se.add(Xe)}for(let Xe of[-1,1]){let Te=Oe*2+Xe*2.4;tn(new Ce(5,5,.8),gt,nt.w-6,105,Te),tn(new Ce(5,5,.8),gt,nt.w-6,98,Te),tn(new Ce(1.6,1.6,4),gt,nt.w-6,105,Te+Xe*2),tn(new Ce(13,1.6,1.4),gt,nt.w-11.7,105,Te+Xe*4)}ot.set(nt.id,Xe=>{let Te=Rn.degToRad(Xe),on=nt.closed[0]*Math.cos(Te)+nt.swing[0]*Math.sin(Te),He=nt.closed[1]*Math.cos(Te)+nt.swing[1]*Math.sin(Te);Se.rotation.y=Math.atan2(-He,on)})}{let nt=cr,_t=rt(nt.y1-nt.y0,nt.glass),wt=(nt.y1-nt.y0)/2;_t.rotation.y=-Math.PI/2,d.add(_t);let Ct=new ve;d.add(Ct);let Rt=(Vt,jt,se)=>{let oe=new Ge(new _e(Vt,Vt,jt,28).rotateZ(Math.PI/2),se);return Ct.add(oe),oe};Rt(2.9,4.5,gt),Rt(2.2,4.7,v(3816253,{roughness:.5}));for(let Vt of[-1,1])Rt(2.2,.2,gt).position.set(Vt*2.36,0,0),Ct.children.at(-1).scale.z=.35;let qt=nt.y1-nt.y0+nt.travel+6,At=U(it,[.13,qt/100]);At.map.center.set(.5,.5),At.map.rotation=Math.PI/2;let Ht=I(new Ce(7.5,13,qt),At);Ht.position.set(nt.x+.2,Sn+1,(nt.y0+nt.y1-nt.travel)/2),V(_t,"door",nt.id),_t.userData.wall=Ct.userData.wall=Ht.userData.wall=[0,nt.x];let Nt=[-1,1].map(Vt=>[Vt,I(new Ce(1.5,16,4),gt)]);for(let[,Vt]of Nt)Vt.userData.wall=[0,nt.x];ot.set(nt.id,Vt=>{let jt=(nt.y0+nt.y1)/2-Vt*nt.travel;_t.position.set(nt.x+1.8,4,jt-wt);for(let[se,oe]of Nt)oe.position.set(nt.x-.7,Sn-1,jt+se*28);Ct.position.set(nt.x+1.8,103,jt+wt-6)})}let X=new he({color:10474741,transparent:!0,opacity:.32,roughness:.1,depthWrite:!1}),K=v(15921388,{roughness:.4}),dt=(nt,_t,wt,Ct,Rt=[[wt,nt-wt]])=>{let qt=new be;qt.moveTo(0,0),qt.lineTo(nt,0),qt.lineTo(nt,_t),qt.lineTo(0,_t),qt.closePath();for(let[Ht,Nt]of Rt){let Vt=new wn;Vt.moveTo(Ht,wt),Vt.lineTo(Ht,_t-wt),Vt.lineTo(Nt,_t-wt),Vt.lineTo(Nt,wt),Vt.closePath(),qt.holes.push(Vt)}let At=new Ge(new Ue(qt,{depth:Ct,bevelEnabled:!1}).translate(0,0,-Ct/2),q);return At.castShadow=At.receiveShadow=!0,At},ht=(nt,_t)=>{let wt=new Ge(new ze(nt,_t),X);return wt.position.set(nt/2,_t/2,0),wt},ct=(nt,_t,wt,Ct,Rt,qt,At,Ht)=>{let Nt=new Ge(new Ce(_t,wt,Ct),Ht);return Nt.position.set(Rt,qt,At),Nt.castShadow=Nt.receiveShadow=!0,nt.add(Nt),Nt},vt=(()=>{let nt=document.createElement("canvas");nt.width=256,nt.height=32;let _t=nt.getContext("2d");return _t.drawImage(G,0,0,256,256,0,0,256,32),_t.fillStyle="rgba(255,230,180,.35)",_t.fillRect(0,2,256,5),_t.fillStyle="rgba(50,25,0,.55)",_t.fillRect(0,26,256,6),nt})();for(let nt of ei){let[_t,wt,Ct,Rt]=nt.rect,qt=nt.outer==="n"||nt.outer==="s",At=qt?Ct-_t:Rt-wt,Ht=nt.z1-nt.z0,Nt=V(new ve,"shutter",nt.id),[Vt,jt,se]={n:[_t,wt,0],s:[Ct,Rt,Math.PI],e:[Ct,wt,-Math.PI/2],w:[_t,Rt,Math.PI/2]}[nt.outer];Nt.position.set(Vt,nt.z0,jt),Nt.rotation.y=se,Nt.userData.wall=qt?[1,wt]:[0,_t],d.add(Nt);let oe=nt.outer==="s"||nt.outer==="w",le=nt.sashes.length,ye=At/le,Se=nt.sashes.map((He,yn)=>[yn*ye,(yn+1)*ye]),Ye=dt(At,Ht,6,7,Se.map(([He,yn],_n)=>[He+(_n?3:6),yn-(_n<le-1?3:6)]));Ye.position.z=nt.depth,Nt.add(Ye),nt.sashes.forEach((He,yn)=>{let[_n,Hr]=Se[oe?le-1-yn:yn],$o=_n+(_n===0?4:1),xd=Hr-(Hr===At?4:1),ml=xd-$o,gl=Ht-8;if(!He){let xl=ht(ml,gl);xl.position.set(($o+xd)/2,Ht/2,nt.depth),Nt.add(xl);return}let Zo=V(new ve,"window",He);Zo.position.set($o,4,nt.depth+(nt.psk?7.5:4.5));let Fg=dt(ml,gl,nt.psk?8:7,5);Zo.add(Fg,ht(ml,gl));let Bg=_n===0&&le>1?ml-3.5:3.5;ct(Zo,2,12,2.5,Bg,Math.min(gl*.45,100),4,gt),Nt.add(Zo),ot.set(`okno:${He}`,xl=>{Zo.rotation.x=Rn.degToRad(xl)})});let Oe=Math.min(17,Ht*.22),tn=nt.depth-4.5,Xe=V(new ve,"shutter",nt.id);ct(Xe,At,Oe,tn,At/2,Ht-Oe/2,tn/2,et);for(let He of[2,At-2])ct(Xe,4,Ht-Oe,5,He,(Ht-Oe)/2,6,et);let Te=new Gn(vt);Te.colorSpace=pe,Te.wrapS=Te.wrapT=Pn;let on=ct(Xe,At-6,1,2,At/2,0,6,m.apply(new he({map:Te,roughness:.6})));if(Nt.add(Xe),ot.set(`roleta:${nt.id}`,He=>{let yn=Math.max(0,Math.min(1,He))*(Ht-Oe);on.visible=yn>.5,on.scale.y=Math.max(yn,.5),on.position.y=Ht-Oe-yn/2,Te.repeat.set(1,yn/5.5)}),nt.z0>0&&nt.id!=="kuchnia"){let He=qt?Rt-wt:Ct-_t;ct(Nt,At+8,3,14,At/2,1.5,He+2,nt.id.startsWith("pokoj_")||nt.id==="kotlownia"?et:K)}}let bt=new Ua(16777215,10131087,1.9);p.add(bt);let Lt=new Ao(16774374,1.15);Lt.position.set(-600,1400,700),Lt.castShadow=!0,Lt.shadow.mapSize.set(2048,2048),Object.assign(Lt.shadow.camera,{left:-950,right:950,top:950,bottom:-950,near:200,far:3200}),Lt.shadow.bias=-4e-4,Lt.shadow.normalBias=1.2,p.add(Lt);let st=new Ao(16777215,.75);st.position.set(-350,1400,500),p.add(st);{let _t=[[2,2],[Ie.w-2,2],[Ie.w-2,Ie.d-2],[932.5,Ie.d-2],[932.5,892],[383.5,892],[383.5,Ie.d-2],[2,Ie.d-2]],wt=new Ge(new Hi(new be(_t.map(([Ct,Rt])=>new Ut(Ct,-Rt)))).rotateX(-Math.PI/2),new hn({colorWrite:!1,depthWrite:!1,side:Ee}));if(wt.position.set(-Ie.w/2,e-.8,-Ie.d/2),l&&(wt.scale.x=-1,wt.position.x*=-1),wt.castShadow=!0,p.add(wt),u!==void 0){let Ct=xi.over,Rt=new be([[-Ct,-Ct],[Ie.w+Ct,-Ct],[Ie.w+Ct,Ie.d+Ct],[-Ct,Ie.d+Ct]].map(([Nt,Vt])=>new Ut(Nt,-Vt)));Rt.holes.push(new wn(_t.map(([Nt,Vt])=>new Ut(Nt,-Vt))));let qt=new Ge(new Hi(Rt).rotateX(-Math.PI/2),wt.material);qt.position.copy(wt.position).setY(xi.soffit),qt.scale.copy(wt.scale),qt.castShadow=!0;let At=[];for(let{dir:Nt,pts:Vt}of ed(e)){let[jt,se]=[0,1].map(ye=>(Vt[0][ye]+Vt[2][ye])/2),oe=[jt+Nt[0]*5,se+Nt[1]*5];if(!Nt[2]&&Vt.some(ye=>ye[2]>0)&&(oe[0]<0||oe[1]<0||oe[0]>Ie.w||oe[1]>Ie.d||oe[0]>383.5&&oe[0]<932.5&&oe[1]>894))for(let ye of[0,1,2,0,2,3])At.push(Vt[ye][0]-Nt[0]*4,Vt[ye][2],Vt[ye][1]-Nt[1]*4)}let Ht=new Ge(new ke().setAttribute("position",new de(At,3)),wt.material);Ht.position.copy(wt.position).setY(0),Ht.scale.copy(wt.scale),Ht.castShadow=!0,p.add(qt,Ht)}}let yt=new oi(24,1,100,2e4),Dt=[];for(let nt of[-Ie.w/2,Ie.w/2])for(let _t of[-Ie.d/2-260,Ie.d/2+120])for(let wt of[-47,e])Dt.push(new fr(nt,wt,_t));let Gt=[];{let nt=Ie.w/2+xi.over+5,_t=Ie.d/2+xi.over+5;for(let wt of[-nt,nt])for(let Ct of[-_t,_t])for(let Rt of[-47,xi.fascia])Gt.push(new fr(wt,Rt,Ct));for(let wt of[-190,190])Gt.push(new fr(wt,627,0))}let Tt=!1,Zt=!1,Kt=new fr(0,0,-50),Bt=3e3,ee=(nt,_t)=>{let wt=Rn.degToRad(nt),Ct=Rn.degToRad(_t);yt.position.set(Math.sin(Ct)*Math.cos(wt),Math.sin(wt),Math.cos(Ct)*Math.cos(wt)).multiplyScalar(Bt).add(Kt),yt.lookAt(Kt),yt.updateMatrixWorld()},ie=50,Et=nt=>{let[_t,wt,Ct,Rt]=Jt.rect,qt=[];for(let At of[_t,Ct])for(let Ht of[wt,Rt])for(let Nt of[0,e])qt.push(d.localToWorld(new fr(At,Nt,Ht)));d.localToWorld(Kt.set((_t+Ct)/2,e*.36,(wt+Rt)/2)),Bt=1500;for(let At=0;At<6;At++){let Ht=0;for(let Nt=0;Nt<360;Nt+=30){ee(ie,Nt);for(let Vt of qt){let jt=Vt.clone().project(yt);Ht=Math.max(Ht,Math.abs(jt.x),Math.abs(jt.y))}}Bt*=Ht/.9}ee(ie,nt)},Xt=()=>{if(Jt)return Et(te.getAzimuthalAngle()*Rn.RAD2DEG);let nt=Tt?9:n,_t=Tt?24:s,wt=Tt?Gt:Dt;Kt.set(0,0,-50);for(let Ct=0;Ct<8;Ct++){ee(nt,_t);let Rt=wt.map(jt=>jt.clone().project(yt)),qt=Rt.map(jt=>jt.x),At=Rt.map(jt=>jt.y),Ht=(Math.max(...qt)+Math.min(...qt))/2,Nt=(Math.max(...At)+Math.min(...At))/2,Vt=Math.tan(Rn.degToRad(yt.fov/2))*Bt;Kt.addScaledVector(new fr().setFromMatrixColumn(yt.matrixWorld,0),Ht*Vt*yt.aspect),Kt.addScaledVector(new fr().setFromMatrixColumn(yt.matrixWorld,1),Nt*Vt),Bt*=Math.max((Math.max(...qt)-Math.min(...qt))/2,(Math.max(...At)-Math.min(...At))/2)/.96}ee(nt,_t)},ce=0,ne=()=>{ce||(ce=requestAnimationFrame(()=>{ce=0,zt()}))},De=d.children.filter(nt=>nt.isSprite),Jt=null,Mn=0,Dn=0;p.traverse(nt=>{nt.isLight&&nt.layers.enable(1)});let Ri=[[1,0],[0,1],[-1,0],[0,-1]].map(([nt,_t])=>new Kn(new fr(nt,0,_t),0)),Nn=new Ge(new ze(2,2),new ci({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{a:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float a;void main(){gl_FragColor=vec4(.035,.045,.06,a);}"}));Nn.frustumCulled=!1;let Br=new Ps;Br.add(Nn);let Go=[],Vo=[];d.updateWorldMatrix(!0,!0);{let nt=d.matrixWorld.clone().invert(),_t=new ki;d.traverse(Ct=>{Ct.isMesh&&!Ct.userData.solid&&(_t.setFromObject(Ct).applyMatrix4(nt),Vo.push({o:Ct,a:[_t.min.x,_t.min.z],z:[_t.min.y,_t.max.y],b:[_t.max.x,_t.max.z]}))});let wt=Ct=>{if(Ct.isMesh&&!Ct.userData.wall&&!Ct.userData.keep){let{min:Rt,max:qt}=_t.setFromObject(Ct).applyMatrix4(nt),At=Rt.y>20&&nd((Rt.x+qt.x)/2,(Rt.z+qt.z)/2,20),Ht=At&&tu(At).rect;Ht&&[[qt.x-Ht[0],Rt.x-Ht[0]],[qt.z-Ht[1],Rt.z-Ht[1]],[Ht[2]-Rt.x,Ht[2]-qt.x],[Ht[3]-Rt.z,Ht[3]-qt.z]].forEach(([Nt,Vt],jt)=>{Nt>0&&(Nt<3.95||Nt<12&&Nt+Vt<1)&&(Ct.userData.wall=[jt%2,Ht[jt]])})}Ct.userData.wall?Go.push(Ct):Ct.children.forEach(wt)};wt(d)}let Ms=new Ps,gr=Ms.add(new ve).children[0];gr.matrixAutoUpdate=!1,gr.matrix.copy(d.matrixWorld);let kr=[0,1,2,3].map(()=>{let nt=new Ge(new ze(1,e),new hn({color:4146509,side:Ee}));return nt.visible=!1,gr.add(nt),nt}),xr=[[903.5,965.5,0,e],[877,903.5,Sn,e]].map(([nt,_t,wt,Ct])=>{let Rt=new Ge(new ze(_t-nt,Ct-wt),kr[0].material);return Rt.position.set((nt+_t)/2,(wt+Ct)/2,578.85),Rt.visible=!1,gr.add(Rt),Rt}),dl=nt=>{let _t=nt.userData.wall;return _t&&[_t[0],_t[0]+2].some(wt=>Jt.near[wt]&&Math.abs(_t[1]-Jt.rect[wt])<40)},Wo=()=>{let nt=d.worldToLocal(yt.position.clone()),{rect:_t,walls:wt}=Jt;Jt.near=[],Jt.at=[],Ri.forEach((Ct,Rt)=>{let qt=Rt<2?-1:1,At=qt*((Rt%2?nt.z:nt.x)-_t[Rt])>0,Ht=_t[Rt]+qt*(At?-.2:wt[Rt]&&wt[Rt]-.3);Jt.near[Rt]=At,Jt.at[Rt]=Ht,Ct.normal.set(Rt%2?0:-qt,0,Rt%2?-qt:0),Ct.constant=qt*Ht,Ct.applyMatrix4(d.matrixWorld)})},Xo=66,cu=96,qo=new Map,hu=(nt,_t)=>{let wt=nt+_t,{rect:Ct,walls:Rt}=tu(nt),qt=_t%2;if(qo.has(wt))return qo.get(wt);let At=le=>_t<2?le.b[qt]-Ct[_t]:Ct[_t]-le.a[qt],Ht=le=>_t<2?le.a[qt]-Ct[_t]:Ct[_t]-le.b[qt],Nt=(le,ye)=>(le.a[ye]+le.b[ye])/2,Vt=(le,ye,Se)=>Math.min(le.b[Se],ye.b[Se])-Math.max(le.a[Se],ye.a[Se]),jt=Rt[_t]?Vo.filter(le=>(le.o.userData.stands??_t)===_t&&le.z[1]>4&&le.z[0]<215&&At(le)>0&&At(le)<=cu&&[0,1].every(ye=>Nt(le,ye)>Ct[ye]&&Nt(le,ye)<Ct[ye+2])):[],se=new Set(jt.filter(le=>le.z[1]>90&&le.z[0]<150&&(At(le)<=Xo||Ht(le)<8)));for(let le=!0;le;){le=!1;for(let ye of jt){if(se.has(ye))continue;let Se=Ye=>[0,1].every(Oe=>Nt(ye,Oe)>Ye.a[Oe]-3&&Nt(ye,Oe)<Ye.b[Oe]+3)||At(ye)<=Xo&&[0,1].every(Oe=>Vt(ye,Ye,Oe)>Math.min(1,(ye.b[Oe]-ye.a[Oe])/2));[...se].some(Se)&&(se.add(ye),le=!0)}}let oe=[...se].map(le=>le.o);return qo.set(wt,oe),oe},Yo=()=>new Set(Jt.near.flatMap((nt,_t)=>nt?hu(Jt.id,_t):[])),J=nt=>{let _t=[...new Set([...nt].flatMap(wt=>wt.material))].map(wt=>[wt,{blending:wt.blending,blendSrc:wt.blendSrc,blendDst:wt.blendDst,blendSrcAlpha:wt.blendSrcAlpha,blendDstAlpha:wt.blendDstAlpha,blendAlpha:wt.blendAlpha,colorWrite:wt.colorWrite,depthWrite:wt.depthWrite}]);yt.layers.set(1);for(let[wt]of _t)Object.assign(wt,{colorWrite:!1,depthWrite:!0});f.render(p,yt);for(let[wt,Ct]of _t)Object.assign(wt,{colorWrite:Ct.colorWrite,depthWrite:!1,blending:Fc,blendSrc:zc,blendDst:Hc,blendSrcAlpha:Bc,blendDstAlpha:kc,blendAlpha:.3});f.render(p,yt);for(let[wt,Ct]of _t)Object.assign(wt,Ct);yt.layers.set(0)},St=nt=>{if(p.overrideMaterial=Ms.overrideMaterial=nt??null,f.render(p,yt),!Jt||!Mn){p.overrideMaterial=null;return}Wo();let _t=f.shadowMap.autoUpdate;f.autoClear=!1,f.shadowMap.autoUpdate=!1,Nn.material.uniforms.a.value=.74*Mn,nt||f.render(Br,yt),f.clearDepth(),f.clippingPlanes=Ri;let wt=Go.filter(At=>At.visible&&dl(At));wt.forEach(At=>{At.visible=!1});let Ct=0;for(let At=0;At<4;At++)for(let Ht of[(At+1)%4,(At+3)%4]){if(Jt.near[At]||!Jt.walls[At]||!Jt.near[Ht]||!Jt.walls[Ht])continue;let Nt=kr[Ct++],Vt=At<2?-1:1,jt=Jt.rect[At]+Vt*(Jt.walls[At]-.8)/2,se=Jt.at[Ht]+(Ht<2?-.05:.05);Nt.scale.x=Jt.walls[At]+.8,Nt.rotation.y=At%2?Math.PI/2:0,Nt.position.set(At%2?se:jt,e/2,At%2?jt:se),Nt.visible=!0}let Rt=Jt.id==="jadalnia"&&Jt.near[3];for(let At of xr)At.visible=Rt;let qt=Yo();qt.forEach(At=>At.layers.set(1)),f.render(p,yt),qt.size&&!nt&&J(qt),qt.forEach(At=>At.layers.set(0));for(let At of wt)At.visible=!0;f.clippingPlanes=[],f.render(Ms,yt);for(let At of kr)At.visible=!1;f.autoClear=!0,f.shadowMap.autoUpdate=_t,p.overrideMaterial=Ms.overrideMaterial=null},Wt=null,Ot=!1,zt=()=>{if(!Wt)return St();let nt=Math.tan(Rn.degToRad(yt.fov/2))*yt.position.distanceTo(te.target);Wt.draw(St,{target:Dn?Kt:te.target,roofless:!Tt,cm:_t=>2*nt/_t})},re=null,xe=nt=>{if(nt!==Ot){Ot=nt,re??=[...Object.entries(k).map(([_t,wt])=>[[wt],wt.image,D(_t,!0)]),[Z,it,(()=>{let _t=document.createElement("canvas");_t.width=_t.height=it.width;let wt=_t.getContext("2d");return wt.fillStyle="#e4e4e2",wt.fillRect(0,0,_t.width,_t.height),_t})()]];for(let[_t,wt,Ct]of re)for(let Rt of _t)Rt.image=nt?Ct:wt,Rt.needsUpdate=!0}},te=new Oh(yt,f.domElement);te.enabled=a,te.enablePan=!1,te.minPolarAngle=.02,te.maxPolarAngle=Math.PI/2.6,te.addEventListener("change",ne);let ue=()=>{te.maxPolarAngle=Tt?Rn.degToRad(99):Jt?Rn.degToRad(84):Math.PI/2.6,te.minDistance=Jt?Bt*.35:0,te.maxDistance=Jt?Bt*1.4:1/0},we=()=>{let nt=new tr().setFromVector3(yt.position.clone().sub(te.target));return{t:te.target.clone(),r:nt.radius,el:90-nt.phi*Rn.RAD2DEG,az:nt.theta*Rn.RAD2DEG}},Pe=(nt,_t=!0)=>{cancelAnimationFrame(Dn),Dn=0;let wt=we(),Ct=Mn,Rt=nt?1:0,qt=Jt;Jt=nt?{id:nt,...tu(nt)}:null,ge=!1,Xt();let At={t:Kt.clone(),r:Bt,el:nt?ie:n,az:nt?wi.find(jt=>jt.id===nt).view??wt.az:s};At.az=wt.az+((At.az-wt.az+540)%360+360)%360-180,Jt??=qt,De.forEach(jt=>{jt.visible=!nt&&!Tt});let Ht=performance.now(),Nt=Rn.lerp,Vt=jt=>{let se=_t?Math.min(1,Math.max(0,jt-Ht)/650):1,oe=se*se*(3-2*se);if(Kt.lerpVectors(wt.t,At.t,oe),Bt=Nt(wt.r,At.r,oe),Mn=Nt(Ct,Rt,oe),ee(Nt(wt.el,At.el,oe),Nt(wt.az,At.az,oe)),se<1){te.enabled=!1,Dn=requestAnimationFrame(Vt),zt();return}Dn=0,nt||(Jt=null),te.target.copy(Kt),ue(),te.enabled=a,te.update(),ne()};Vt(Ht)},We=0,ge=!1;te.addEventListener("start",()=>{ge=!0});let Ve=()=>{let nt=i.clientWidth,_t=i.clientHeight;!nt||!_t||(f.setSize(nt,_t),yt.aspect=nt/_t,yt.updateProjectionMatrix(),!ge&&!Dn&&(Xt(),te.target.copy(Kt),ue(),te.update()),ne())},cn=Dm({wash:m,oak:G,wallHeight:e}),Ze=u===void 0?null:Rm(d,e),sn={},zn={},me=new Map,Un=null,je=null,Xi=!0;Ze&&(Ze.cover(d),Ze.cover(cn.group),Object.assign(Lt.shadow.camera,{left:-1010,right:1010,top:1010,bottom:-1010}));let Hn=new ae(10335452),zr=new ae(16777215),os=new ae(14673646),ws=new ae(15791615),Ke=()=>{let{azimuth:nt,elevation:_t,weather:wt}=Un,Ct=vm(_t,wt),Rt=Ze.uniforms;Xi&&(je=Sm(sn,zn),Ze.fill(je),Xi=!1);let qt=ws.clone().lerp(os,wt.clouds);if(Rt.uDark.value.copy(Hn).lerp(zr,Ct.dusk*.6).multiplyScalar(.33),Rt.uDayIn.value.copy(qt).multiplyScalar(Ct.day*.78),Rt.uDayOut.value.copy(Hn).multiplyScalar(.263*(1-Ct.dusk)).add(qt.multiplyScalar(Ct.day)),bt.intensity=1.9,bt.color.set(16777215),st.intensity=.75,$t.emissiveIntensity=.32*(.35+.65*Ct.day),_t>-.6){let[At,Ht,Nt]=ym(nt,Math.max(_t,.5),u);Lt.position.set(l?-At:At,Ht,Nt).multiplyScalar(1700),Lt.color.set(16774114).lerp(new ae(16751698),Ct.warm**2),Lt.intensity=2.3*Ct.direct}else Lt.position.set(-600,1400,700),Lt.color.set(11453678),Lt.intensity=.22*(1-Ct.dusk);for(let[At,Ht]of me){let Nt=wi.find(jt=>jt.id===At),Vt=.33+.78*Ct.day*Em(je,Nt.rect);if(Math.abs((g[At]??1)-Vt)>.02){g[At]=Vt;for(let jt of Ht.values())jt()}}},An=(nt,_t,wt)=>{Ze&&(me.has(nt)||me.set(nt,new Map),me.get(nt).set(_t,wt)),wt()},Ai={lustro_wc:"wc",sypialnia_1:"sypialnia",sypialnia_2:"sypialnia",panele_pn:"pokoj_pn",pasek_pd:"pokoj_pd"},rn=()=>{if(Un)return Ke();let nt=Tt&&Zt;bt.intensity=nt?.5:1.9,bt.color.set(nt?10335452:16777215),Lt.intensity=nt?.22:1.15,Lt.color.set(nt?11453678:16774374),st.intensity=nt?.1:.75},Cn=nt=>{nt!==Tt&&(Jt&&Pe(null,!1),Tt=nt,nt?d.add(cn.group):d.remove(cn.group),De.forEach(_t=>{_t.visible=!nt}),m.uniforms.uOutside.value=nt?1:0,Mt(),rn(),ge=!1,Ve())},Ci=new ResizeObserver(Ve);Ci.observe(i);let yr=new za,pl=null,md=0,gd=pm();return f.domElement.addEventListener("pointerdown",nt=>{pl=[nt.clientX,nt.clientY],md=nt.timeStamp}),f.domElement.addEventListener("pointerup",nt=>{if(!pl||Math.hypot(nt.clientX-pl[0],nt.clientY-pl[1])>6||Dn)return;let _t=f.domElement.getBoundingClientRect(),wt=([Vt,jt])=>yr.setFromCamera(new Ut((nt.clientX+Vt-_t.left)/_t.width*2-1,1-(nt.clientY+jt-_t.top)/_t.height*2),yt);Jt&&Wo();let Ct=Jt?Yo():null,Rt=Vt=>{if(Ct.has(Vt))return!0;for(;Vt;Vt=Vt.parent)if(dl(Vt))return!0;return!1},qt=Vt=>{for(;Vt;Vt=Vt.parent)if(!Vt.visible)return!1;return!0},At=Vt=>yr.intersectObjects(Vt,!0).find(jt=>!jt.object.isSprite&&qt(jt.object)&&(!Jt||Ri.every(se=>se.distanceToPoint(jt.point)>=0)&&!Rt(jt.object)));wt([0,0]);let Ht=At(d.children);if(Ht&&h&&!Tt&&!Jt&&nt.timeStamp-md<500){let Vt=Ht.point.clone();Ht.face&&Vt.addScaledVector(Ht.face.normal.clone().transformDirection(Ht.object.matrixWorld),20),d.worldToLocal(Vt);let jt=nd(Vt.x,Vt.z);jt&&h(jt);return}let Nt=ll(Ht?.object);if(!Nt||Nt[0]==="surface"){let Vt=[];d.traverse(jt=>{dm(jt.userData.tap)&&Vt.push(jt)});for(let jt of fm){wt(jt);let se=At(Vt);if(se&&ll(At(d.children)?.object)===ll(se.object)){Nt=ll(se.object);break}}}if(Jt&&nt.isPrimary&&!Ht&&!Nt){wt([0,0]);let Vt=d.worldToLocal(yr.ray.origin.clone()),jt=d.worldToLocal(yr.ray.at(1,new at)).sub(Vt);if(!Um([Vt.x,Vt.z,Vt.y],[jt.x,jt.z,jt.y],Jt.at,Jt.walls.map(se=>!se&&Nm.includes(Jt.id)),e)){gd(nt.clientX,nt.clientY,nt.timeStamp)&&h?.(null);return}}gd(),Nt&&c?.(...Nt)}),f.domElement.addEventListener("dblclick",()=>{ge=!1,Ve()}),{set(nt,_t){if(ot.get(nt)?.(_t),Mt(),Ze&&!nt.startsWith("okno:")){let wt=nt.startsWith("roleta:"),Ct=Nr.find(Rt=>Rt.id===nt);wt?sn[nt.slice(7)]=_t:zn[nt]=Math.min(1,.015*((Ct??cr).glass??0)+(Ct?_t/60:_t)),Xi=!0,Un&&!We&&(We=requestAnimationFrame(()=>{We=0,rn(),ne()}))}ne()},setNature(nt){Ze&&(Un=nt,rn(),ne())},setRoomLight(nt,_t,wt=[255,253,250],Ct=1){let Rt=Y.get(nt)?.material;if(!Rt)return;Rt.emissive.setRGB(wt[0]/255,wt[1]/255,wt[2]/255,pe),Rt.emissiveMap=Rt.map;let qt=_t?.25+.55*Ct:0;Rt.emissiveIntensity=qt*(Vh.includes(nt)?.08:1);let At={wc:z.setPlafon,spizarnia:j.setCeiling,kotlownia:ut.setCeiling,lazienka:H.setCeiling,wiatrolap:F.setCeiling,garderoba:W.setCeiling,salon:pt.setCeiling,pokoj_pd:N.setCeiling,pokoj_pn:C.setCeiling}[nt];At&&An(nt,"sufit",()=>At(_t,wt,Ct)),ne()},setLamp(nt,_t,wt,Ct){let Rt={lustro_wc:z.setLamp,panele_pn:C.setTiles,pasek_pd:N.setStrip}[nt]??(V0.includes(nt)&&((...qt)=>S.setLamp(nt,...qt)));Bm.includes(nt)?pt.setLamp(nt,_t,wt,Ct):nt==="pasek_pd"?(Rt(_t,wt,Ct),An("pokoj_pd",nt,N.adapt)):Rt&&An(Ai[nt],nt,()=>Rt(_t,wt,Ct)),ne()},setPicture(nt,_t){N.setPicture(nt,_t),ne()},setOutside:Cn,setComic(nt){nt!==!!Wt&&(nt?Wt=Fm({renderer:f,scene:p,camera:yt,wallHeight:e,overlays:De}):(Wt.dispose(),Wt=null),f.setPixelRatio(Math.min(nt?Math.max(window.devicePixelRatio,1.5):window.devicePixelRatio,2)),xe(nt),ne())},zoomTo(nt){Tt||Pe(nt)},setNight(nt){nt!==Zt&&(Zt=nt,rn(),ne())},setOutdoor(nt,_t,wt,Ct){(es.some(Rt=>Rt.id===nt)?mt:cn).set(nt,_t,wt,Ct),ne()},setLeds(nt,_t){Bm.includes(nt)?pt.setLeds(nt,_t):(nt==="pasek_pd"?N:cn).setLeds(_t),ne()},setTv(nt,_t){pt.setTv(nt,_t),ne()},setAquarium(nt,_t){pt.setAquarium(nt,_t),ne()},setTime(nt,_t){for(let wt of[pt,C,N,S])wt.setTime(nt,_t);ne()},setSeason(nt){cn.setSeason(nt),pt.setSeason(nt),ne()},dispose(){Ci.disconnect(),cancelAnimationFrame(ce),cancelAnimationFrame(We),cancelAnimationFrame(Dn),te.dispose(),Wt?.dispose(),f.dispose(),f.forceContextLoss(),f.domElement.remove()}}}var zb=i=>Math.round(Math.asin(9/i)*1800/Math.PI)/10,eu=[...Nr.map(i=>({id:i.id,key:i.id,kind:"door",open:15,idle:15})),{id:cr.id,key:cr.id,kind:"door",open:.25,idle:.25},...ei.flatMap(i=>i.sashes.filter(Boolean).map(t=>({id:t,key:`okno:${t}`,kind:"window",open:zb(i.z1-i.z0),idle:0})))],nu=ei.map(i=>i.id);function Hm(i,t,e){let n=e?.state;return n==="on"||n==="open"?t?.open_angle??t?.tilt_angle??i.open:n==="off"||n==="closed"||t?.entity?0:i.idle}function Gm(i){let t=i?.attributes?.current_position;return typeof t=="number"?1-t/100:i?.state==="closed"?1:0}function Vm(i){let t=i?.attributes||{};return t.effect&&!/^(none|off|solid)$/i.test(t.effect)?null:t.rgb_color??[255,214,170]}function Wm(i,t){return t[i?.season]?.state==="on"}function Hs(i,t){return t[i?.entity]?.state==="on"&&(!i.master||t[i.master]?.state==="on")}function Xm(i,t,e){let n=t[i?.entity]?.state;return n===void 0?e:n==="below_horizon"||n==="on"}function iu(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in i&&i.BYTES_PER_ELEMENT===1}var su=i=>i?`"${i}" `:"";function qm(i,t=""){if(typeof i!="boolean")throw new TypeError(su(t)+"expected boolean, got type="+typeof i);return i}function id(i,t=""){if(typeof i!="number")throw new TypeError(su(t)+"expected number, got "+typeof i);if(!Number.isSafeInteger(i)||i<0)throw new RangeError(su(t)+"expected integer >= 0, got "+i);return i}function Ei(i,t,e=""){if(iu(i)&&(t===void 0||i.length===t))return i;t!==void 0&&id(t,"length");let n=iu(i),s=t!==void 0?` of length ${t}`:"",r=n?`length=${i.length}`:`type=${typeof i}`,o=su(e)+"expected Uint8Array"+s+", got "+r;throw n?new RangeError(o):new TypeError(o)}function ru(i){return new Uint32Array(i.buffer,i.byteOffset,Math.floor(i.byteLength/4))}var dr=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Hb(i){return i<<24&4278190080|i<<8&16711680|i>>>8&65280|i>>>24&255}function Gb(i){for(let t=0;t<i.length;t++)i[t]=Hb(i[t]);return i}var ou=dr?i=>i:Gb;function Or(i,t){return!i.byteLength||!t.byteLength?!1:i.buffer===t.buffer&&i.byteOffset<t.byteOffset+t.byteLength&&t.byteOffset<i.byteOffset+i.byteLength}function Ym(i,t){if(i=Ei(i),t=Ei(t),i.length!==t.length)return!1;let e=0;for(let n=0;n<i.length;n++)e|=i[n]^t[n];return e===0}function sd(i,t,e=0){for(let n=e;n<i.length;n++)if(iu(i[n]))throw new TypeError(t?"AAD expected as a single argument":"AAD not supported")}function Vb(i){if(!i)return!0;let t=new Error("cannot encrypt() twice with same key + nonce");throw Object.defineProperty(t,"code",{value:"ERR_CIPHER_ENCRYPT_TWICE"}),t}var $m=(i,t)=>{function e(n,...s){if(Ei(n,void 0,"key"),i.nonceLength!==void 0){let u=s[0];Ei(u,i.varSizeNonce?void 0:i.nonceLength,"nonce"),s[0]=Km(u)}let r=i.tagLength,o=i.nonceLength!==void 0?1:0;i.withAAD||sd(s,!1,o),i.withAAD&&s[o]!==void 0&&Ei(s[o],void 0,"AAD");let l=t(n,...s),a=(u,f)=>{if(f!==void 0){if(u!==2)throw new TypeError("cipher output not supported");Ei(f,void 0,"output")}},c=!1;return{encrypt(u,f){return c=Vb(c),Ei(u,void 0,"data"),a(l.encrypt.length,f),l.encrypt(u,f)},decrypt(u,f){if(Ei(u,void 0,"data"),r&&u.length<r)throw new Error('"ciphertext" expected length >= tagLength='+r);return a(l.decrypt.length,f),l.decrypt(u,f)}}}return Object.assign(e,i),e};function Zm(i,t,e=!0){if(id(i,"expectedLength"),qm(e,"onlyAligned"),t===void 0)return new Uint8Array(i);if(Ei(t,i,"output"),e&&!jm(t))throw new Error("invalid output, must be aligned");return t}function jm(i){return i.byteOffset%4===0}function Km(i){Ei(i);let t=new Uint8Array(i.length);return t.set(i),t}function Qe(i,t){return i<<t|i>>>32-t}function rd(i,t,e,n,s){let r=Zm(i,t,!1);if(t&&(Or(r,e)||Or(r,n)))throw new RangeError("output overlapping key or nonce is not supported");if(t&&s&&Or(r,s))throw new RangeError("output overlapping AAD is not supported");return r}var Jm=4194304,Ti=1/4194304,Xb=1/4294967296;function Qm(i,t){let e=0;for(let r=0;r<5;r++){let o=i[t+r]+e;e=Math.floor(o*Ti),i[t+r]=o-e*Jm}let n=i[t+5]+e;e=Math.floor(n/1048576),i[t+5]=n-e*1048576;let s=i[t]+e*5;e=Math.floor(s*Ti),i[t]=s-e*Jm;for(let r=1;r<5;r++){let o=i[t+r]+e;e=o>>>22,i[t+r]=o&4194303}n=i[t+5]+e,e=n>>>20,i[t+5]=n&1048575,s=i[t]+e*5,e=s>>>22,i[t]=s&4194303,i[t+1]+=e}function qb(i){let t=i[6],e=i[7],n=i[8],s=i[9],r=i[10],o=i[11],l=20*e,a=20*n,c=20*s,h=20*r,u=20*o;i[12]=t*t+e*u+n*h+s*c+r*a+o*l,i[13]=t*e+e*t+n*u+s*h+r*c+o*a,i[14]=t*n+e*e+n*t+s*u+r*h+o*c,i[15]=t*s+e*n+n*e+s*t+r*u+o*h,i[16]=t*r+e*s+n*n+s*e+r*t+o*u,i[17]=t*o+e*r+n*s+s*n+r*e+o*t,Qm(i,12)}function od(i,t,e){let n=i[0],s=i[1],r=i[2],o=i[3],l=i[4],a=i[5],c=i[6],h=i[7],u=i[8],f=i[9],p=i[10],d=i[11],_=i[12],m=i[13],g=i[14],y=i[15],T=i[16],v=i[17],I=20*h,w=20*u,x=20*f,M=20*p,$=20*d,b=20*m,R=20*g,z=20*y,O=20*T,B=20*v;for(let A=0;A<e;A+=8){let P=t[A],L=t[A+1],D=t[A+2],E=t[A+3],k=t[A+4],Y=t[A+5],S=t[A+6],C=t[A+7];n+=P&4194303,s+=(P>>>22|L<<10)&4194303,r+=(L>>>12|D<<20)&4194303,o+=D>>>2&4194303,l+=(D>>>24|E<<8)&4194303,a+=E>>>14|262144;let N=k&4194303,H=(k>>>22|Y<<10)&4194303,F=(Y>>>12|S<<20)&4194303,W=S>>>2&4194303,j=(S>>>24|C<<8)&4194303,ut=C>>>14|262144,pt=n*_+s*B+r*O+o*z+l*R+a*b+N*c+H*$+F*M+W*x+j*w+ut*I,mt=n*m+s*_+r*B+o*O+l*z+a*R+N*h+H*c+F*$+W*M+j*x+ut*w,Mt=n*g+s*m+r*_+o*B+l*O+a*z+N*u+H*h+F*c+W*$+j*M+ut*x,ft=n*y+s*g+r*m+o*_+l*B+a*O+N*f+H*u+F*h+W*c+j*$+ut*M,Q=n*T+s*y+r*g+o*m+l*_+a*B+N*p+H*f+F*u+W*h+j*c+ut*$,Z=n*v+s*T+r*y+o*g+l*m+a*_+N*d+H*p+F*f+W*u+j*h+ut*c,U=pt*Ti|0,G=mt*Ti|0,it=Mt*Ti|0,q=ft*Ti|0,et=Q*Ti|0,lt=Z*Ti|0,gt=(pt&4194303)+lt*20,xt=(mt&4194303)+U,tt=(Mt&4194303)+G,kt=(ft&4194303)+it,Pt=(Q&4194303)+q,It=(Z&4194303)+et;n=(gt&4194303)+(It>>>22)*20,s=(xt&4194303)+(gt>>>22),r=(tt&4194303)+(xt>>>22),o=(kt&4194303)+(tt>>>22),l=(Pt&4194303)+(kt>>>22),a=(It&4194303)+(Pt>>>22)}i[0]=n,i[1]=s,i[2]=r,i[3]=o,i[4]=l,i[5]=a}function au(i,t,e,n,s,r=262144){let o=i[6],l=i[7],a=i[8],c=i[9],h=i[10],u=i[11],f=20*l,p=20*a,d=20*c,_=20*h,m=20*u,g=i[0]+(t&4194303),y=i[1]+((t>>>22|e<<10)&4194303),T=i[2]+((e>>>12|n<<20)&4194303),v=i[3]+(n>>>2&4194303),I=i[4]+((n>>>24|s<<8)&4194303),w=i[5]+(s>>>14|r),x=g*o+y*m+T*_+v*d+I*p+w*f,M=g*l+y*o+T*m+v*_+I*d+w*p,$=g*a+y*l+T*o+v*m+I*_+w*d,b=g*c+y*a+T*l+v*o+I*m+w*_,R=g*h+y*c+T*a+v*l+I*o+w*m,z=g*u+y*h+T*c+v*a+I*l+w*o,O=x*Ti|0,B=M*Ti|0,A=$*Ti|0,P=b*Ti|0,L=R*Ti|0,D=z*Ti|0,E=(x&4194303)+D*20,k=(M&4194303)+O,Y=($&4194303)+B,S=(b&4194303)+A,C=(R&4194303)+P,N=(z&4194303)+L;i[0]=(E&4194303)+(N>>>22)*20,i[1]=(k&4194303)+(E>>>22),i[2]=(Y&4194303)+(k>>>22),i[3]=(S&4194303)+(Y>>>22),i[4]=(C&4194303)+(S>>>22),i[5]=(N&4194303)+(C>>>22)}function ad(i,t,e,n,s,r){t&=268435455,e&=268435452,n&=268435452,s&=268435452,i.fill(0,0,6),i[6]=t&4194303,i[7]=(t>>>22|e<<10)&4194303,i[8]=(e>>>12|n<<20)&4194303,i[9]=n>>>2&4194303,i[10]=(n>>>24|s<<8)&4194303,i[11]=s>>>14,r&&qb(i)}function tg(i,t,e,n){Qm(i,0);let s=i[0],r=i[1],o=i[2],l=i[3],a=i[4],c=i[5],h=s+5,u=h>>>22;h&=4194303;let f=r+u;u=f>>>22,f&=4194303;let p=o+u;u=p>>>22,p&=4194303;let d=l+u;u=d>>>22,d&=4194303;let _=a+u;u=_>>>22,_&=4194303;let m=c+u;u=m>>>20,m&=1048575;let g=-u,y=~g;s=s&y|h&g,r=r&y|f&g,o=o&y|p&g,l=l&y|d&g,a=a&y|_&g,c=c&y|m&g;let T=0;for(let v=0;v<4;v++){T=(v===0?(s|r<<22)>>>0:v===1?(r>>>10|o<<12)>>>0:v===2?(o>>>20|l<<2|a<<24)>>>0:(a>>>8|c<<14)>>>0)+t[v]+Math.floor(T*Xb);let w=T|0;e[n+v*4]=w,e[n+v*4+1]=w>>>8,e[n+v*4+2]=w>>>16,e[n+v*4+3]=w>>>24}}function ul(i,t,e,n,s,r=20){let o=i[0],l=i[1],a=i[2],c=i[3],h=t[0],u=t[1],f=t[2],p=t[3],d=t[4],_=t[5],m=t[6],g=t[7],y=s,T=e[0],v=e[1],I=e[2],w=o,x=l,M=a,$=c,b=h,R=u,z=f,O=p,B=d,A=_,P=m,L=g,D=y,E=T,k=v,Y=I;for(let C=0;C<r;C+=2)w=w+b|0,D=Qe(D^w,16),B=B+D|0,b=Qe(b^B,12),w=w+b|0,D=Qe(D^w,8),B=B+D|0,b=Qe(b^B,7),x=x+R|0,E=Qe(E^x,16),A=A+E|0,R=Qe(R^A,12),x=x+R|0,E=Qe(E^x,8),A=A+E|0,R=Qe(R^A,7),M=M+z|0,k=Qe(k^M,16),P=P+k|0,z=Qe(z^P,12),M=M+z|0,k=Qe(k^M,8),P=P+k|0,z=Qe(z^P,7),$=$+O|0,Y=Qe(Y^$,16),L=L+Y|0,O=Qe(O^L,12),$=$+O|0,Y=Qe(Y^$,8),L=L+Y|0,O=Qe(O^L,7),w=w+R|0,Y=Qe(Y^w,16),P=P+Y|0,R=Qe(R^P,12),w=w+R|0,Y=Qe(Y^w,8),P=P+Y|0,R=Qe(R^P,7),x=x+z|0,D=Qe(D^x,16),L=L+D|0,z=Qe(z^L,12),x=x+z|0,D=Qe(D^x,8),L=L+D|0,z=Qe(z^L,7),M=M+O|0,E=Qe(E^M,16),B=B+E|0,O=Qe(O^B,12),M=M+O|0,E=Qe(E^M,8),B=B+E|0,O=Qe(O^B,7),$=$+b|0,k=Qe(k^$,16),A=A+k|0,b=Qe(b^A,12),$=$+b|0,k=Qe(k^$,8),A=A+k|0,b=Qe(b^A,7);let S=0;n[S++]=o+w|0,n[S++]=l+x|0,n[S++]=a+M|0,n[S++]=c+$|0,n[S++]=h+b|0,n[S++]=u+R|0,n[S++]=f+z|0,n[S++]=p+O|0,n[S++]=d+B|0,n[S++]=_+A|0,n[S++]=m+P|0,n[S++]=g+L|0,n[S++]=y+D|0,n[S++]=T+E|0,n[S++]=v+k|0,n[S++]=I+Y|0}var Gs=Uint32Array.of(1634760805,857760878,2036477234,1797285236),_i=new Uint32Array(8),ss=new Uint32Array(3),pr=new Uint32Array(4),Yb=pr.subarray(1),mr=new Uint8Array(64),xn=new Uint32Array(mr.buffer),cg=new Uint8Array(4096),eg=new Int32Array(cg.buffer),Vs=new Float64Array(18),Fr=new Uint32Array(4),ld=new Uint8Array(16);function kn(i,t){return i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24}var $b=4294967294*64;function ng(i){if(i>$b)throw new Error("arx: counter overflow")}function ig(i,t,e){i.length!==32&&Ei(i,32,"arx key");for(let n=0;n<8;n++)_i[n]=kn(i,n*4);if(e){if(t.length!==24)throw new Error("arx: extended nonce must be 24 bytes");for(let n=0;n<4;n++)pr[n]=kn(t,n*4);ul(Gs,_i,Yb,xn,pr[0]),_i[0]=xn[0]-Gs[0]|0,_i[1]=xn[1]-Gs[1]|0,_i[2]=xn[2]-Gs[2]|0,_i[3]=xn[3]-Gs[3]|0,_i[4]=xn[12]-pr[0]|0,_i[5]=xn[13]-pr[1]|0,_i[6]=xn[14]-pr[2]|0,_i[7]=xn[15]-pr[3]|0,ss[0]=0,ss[1]=kn(t,16),ss[2]=kn(t,20)}else{if(t.length!==12)throw new Error("arx: nonce must be 12 or 16 bytes");ss[0]=kn(t,0),ss[1]=kn(t,4),ss[2]=kn(t,8)}}function sg(i,t){let e=i.length,n=e-e%64,s=1;if(n>0)if(dr&&((i.byteOffset|t.byteOffset)&3)===0){let o=ru(i),l=ru(t),a=n/4;for(let c=0;c<a;c+=16,s++){ul(Gs,_i,ss,xn,s);for(let h=0;h<16;h++)l[c+h]=o[c+h]^xn[h]}}else for(let o=0;o<n;o+=64,s++){ul(Gs,_i,ss,xn,s),dr||ou(xn);for(let l=0;l<64;l++)t[o+l]=i[o+l]^mr[l]}let r=e-n;if(r>0){ul(Gs,_i,ss,xn,s),dr||ou(xn);for(let o=0;o<r;o++)t[n+o]=i[n+o]^mr[o]}}function rg(i){let t=i.length,e=0;if(t>=128&&dr){let r=t-t%32;if((i.byteOffset&3)===0)od(Vs,new Int32Array(i.buffer,i.byteOffset,r/4),r/4),e=r;else{for(;e<r;){let o=Math.min(4096,r-e);cg.set(i.subarray(e,e+o)),od(Vs,eg,o>>>2),e+=o}eg.fill(0)}}let n=t-t%16;for(;e<n;e+=16)au(Vs,kn(i,e),kn(i,e+4),kn(i,e+8),kn(i,e+12));let s=t-n;if(s>0){xn.fill(0,0,4);for(let r=0;r<s;r++)mr[r]=i[n+r];au(Vs,kn(mr,0),kn(mr,4),kn(mr,8),kn(mr,12))}}function og(i,t,e,n,s){let r=t?t.length:0,o=dr&&(i.length>=128||r>=128);if(s){for(let l=0;l<4;l++)Fr[l]=kn(s,16+l*4)>>>0;ad(Vs,kn(s,0),kn(s,4),kn(s,8),kn(s,12),o)}else ul(Gs,_i,ss,xn,0),Fr[0]=xn[4],Fr[1]=xn[5],Fr[2]=xn[6],Fr[3]=xn[7],ad(Vs,xn[0]|0,xn[1]|0,xn[2]|0,xn[3]|0,o);r>0&&rg(t),i.length>0&&rg(i),au(Vs,r|0,Math.floor(r/4294967296)|0,i.length|0,Math.floor(i.length/4294967296)|0),tg(Vs,Fr,e,n)}function ag(i){_i.fill(0),ss.fill(0),pr.fill(0),xn.fill(0),Vs.fill(0),Fr.fill(0),i&&ld.fill(0)}function lg(i){return i===void 0?void 0:Ei(i,void 0,"AAD").subarray(0,i.length)}function Zb(i){return(t,e,n,...s)=>(sd(s,!0),{encrypt(r,o){let l=lg(n),a=r.length;ng(a);let c=rd(a+16,o,t,e,l),h=c.subarray(0,a);try{ig(t,e,i);let u=r;return o&&Or(r,h)&&r.byteOffset<h.byteOffset&&(h.set(r),u=h),sg(u,h),og(h,l,c,a),c}finally{ag(!1)}},decrypt(r,o){let l=lg(n),a=r.length-16;ng(a);let c=rd(a,o,t,e),h=r.subarray(0,a),u=r.subarray(a);try{if(ig(t,e,i),og(h,l,ld,0),!Ym(u,ld))throw new Error("invalid tag");let f=h;return o&&Or(h,c)&&h.byteOffset<c.byteOffset&&(c.set(h),f=c),sg(f,c),c}finally{ag(!0)}}})}var hg=$m({blockSize:64,nonceLength:24,tagLength:16,withAAD:!0},Zb(!0));var ug=24,jb=i=>{if(!/^[0-9a-f]{64}$/i.test(i))throw new Error("pictures_key: 64 znaki szesnastkowe");return Uint8Array.from(i.match(/../g),t=>parseInt(t,16))};function fg(i,t){let e=new Uint8Array(i),n=t?hg(jb(t),e.subarray(0,ug)).decrypt(e.subarray(ug)):e;return JSON.parse(new TextDecoder().decode(n))}function dg(i,t){let e=[...String(i).matchAll(/rgb\((\d+),(\d+),(\d+)\)/g)].map(n=>[+n[1],+n[2],+n[3]]);return e.length?t?Array.from({length:t},(n,s)=>e[Math.min(e.length-1,Math.floor((s+.5)*e.length/t))]):e:null}var Kb=100,Jb=6e3;function pg(i,t){let e,n,s,r=0,o=!1,l=Date.now(),a=()=>{l=Date.now();let h=new URL(`/api/wled_ws/${encodeURIComponent(i)}`,location.href);h.protocol=h.protocol==="https:"?"wss:":"ws:";let u=e=new WebSocket(h);u.onmessage=f=>{o||u!==e||(l=Date.now(),n=f.data,r||(r=setTimeout(()=>{r=0,!o&&n!==s&&t(s=n)},Kb)))}},c=setInterval(()=>{if(document.hidden){l=0,e?.close();return}Date.now()-l<Jb||(s&&t(s=null),e?.close(),a())},2e3);return a(),()=>{o=!0,clearInterval(c),clearTimeout(r),e?.close()}}var Qb={light:["mdi:lightbulb-outline","💡"],input_boolean:["mdi:toggle-switch-outline","⚙️"],sensor:["mdi:thermometer","🌡️"],climate:["mdi:thermostat","🌡️"],switch:["mdi:power-plug-outline","🔌"],cover:["mdi:window-shutter","▤"]},tM=500,eM=700,nM=5*6e4,gg=1e3,iM={heat:"Grzanie",off:"Wył.",cool:"Chłodzenie",auto:"Auto",heat_cool:"Auto",dry:"Osuszanie",fan_only:"Nawiew"},sM={none:"Zwykły",away:"Poza domem",activity:"Aktywność",home:"W domu",eco:"Eko",comfort:"Komfort",sleep:"Sen",boost:"Boost"},rM={auto:"Auto",quiet:"Cichy",low:"Niski",medium_low:"Średnio niski",medium:"Średni",medium_high:"Średnio wysoki",high:"Wysoki",turbo:"Turbo"},ko=i=>typeof i=="string"?{entity:i}:i,oM=({kind:i,entity:t,slider:e,toggle:n,hold:s,modes:r})=>{if(i)return i;let o=t.split(".")[0];return s?"gate":o==="cover"?"cover":o==="climate"&&r?"modes":o==="light"?e?"slider":"switch":o==="climate"?"thermostat":o==="input_boolean"||o==="switch"&&n?"switch":o==="sensor"?"chip":"info"},mg=i=>String(i??"–").replace(".",","),bs=i=>!i||i.state==="unavailable"||i.state==="unknown",lu=i=>({opening:"otwiera się",closing:"zamyka się"})[i?.state];function fl(i,t,e){let n=!1,s;i.addEventListener("pointerdown",()=>{n=!1,clearTimeout(s),e&&(s=setTimeout(()=>{n=!0,e()},tM))});for(let r of["pointerup","pointerleave","pointercancel"])i.addEventListener(r,()=>clearTimeout(s));i.addEventListener("contextmenu",r=>r.preventDefault()),i.addEventListener("click",()=>{n||t(),n=!1})}function rs({entity:i,icon:t},e){let[n,s]=Qb[i?.split(".")[0]]??["mdi:circle-small","•"],r=customElements.get("ha-icon"),o=Object.assign(document.createElement(r?"ha-icon":"span"),{className:"icon"});r?o.setAttribute("icon",t||n):o.textContent=s,e.appendChild(o)}var aM=(i,t)=>i?.state==="active"&&i.attributes?.finishes_at?Math.max(0,Math.round((new Date(i.attributes.finishes_at)-t)/1e3)):0,lM=i=>[...i>=3600?[Math.floor(i/3600)]:[],Math.floor(i/60)%60,i%60].map((t,e)=>e?String(t).padStart(2,"0"):t).join(":"),cM=i=>String(i||"").split(":").reduce((t,e)=>t*60+ +e,0);function hM(i,t,e,n=96){let s=i.map(p=>[(p.lu??p.lc)*1e3,parseFloat(p.s)]).filter(p=>Number.isFinite(p[1])&&Number.isFinite(p[0]));if(!s.length)return null;let r=[],o=0,l=s[0][1];for(let p=0;p<n;p++){let d=t+(e-t)*(p+1)/n,_=0,m=0;for(;o<s.length&&s[o][0]<=d;)l=s[o++][1],_+=l,m++;r.push(m?_/m:l)}let a=Math.min(...r),c=Math.max(...r),h=Math.max(.1,(c-a)*.1),u=a-h,f=c+h;return{low:a,high:c,points:r.map((p,d)=>[d/(n-1),(p-u)/(f-u)])}}function cd(i,{onToggle:t,onMore:e,onCall:n,onHistory:s,onHide:r,dock:o=!1}){let l=i.appendChild(document.createElement("div"));l.className=o?"popup dock":"popup",l.hidden=!0;let a=(b,R,z,O={})=>z.appendChild(Object.assign(document.createElement(b),{className:R},O)),c=a("div","sheet",l),h=a("header","",c),u=a("b","",h),f=a("button","close",h,{type:"button",textContent:"✕"}),p=a("div","list",c);f.setAttribute("aria-label","Zamknij");let d=null,_=null,m=[],g=null,y=0,T=()=>{l.hidden=!0,clearInterval(g),m.forEach(b=>b.stop?.())};f.onclick=()=>{T(),r?.()},l.onclick=b=>{b.target===l&&T()};for(let b of["pointerdown","pointermove","keydown"])l.addEventListener(b,()=>{y=Date.now()});let v=({entity:b,name:R})=>R||_?.states[b]?.attributes?.friendly_name||b,I=bs,w=(b,R,z)=>fl(b,z,()=>e(R)),x=(b,R)=>{let z=a("div",`choice wide ${b}`,p),O=R&&a("small","",z,{textContent:R}),B=a("div","row",z),A=null,P=0,L,D=[];return{set(E,k,Y,S=!1){z.hidden=!E?.length,O&&(O.hidden=z.hidden);let C=JSON.stringify(E);C!==L&&(L=C,B.replaceChildren(),D=(E||[]).map(H=>{let F=a("button","option",B,{type:"button"});return H.icon&&rs({icon:H.icon},F),a("span","",F,{textContent:H.name}),F.onclick=()=>{A=H.value,P=Date.now()+4e3,N(),F.send(H.value)},F}));let N=()=>D.forEach((H,F)=>{let W=E[F].value===(A??k);H.classList.toggle("on",W),H.setAttribute("aria-pressed",W)});(A===k||Date.now()>P)&&(A=null),D.forEach(H=>{H.disabled=S,H.send=Y}),N()}}},M={chip(b){let R=a("button","chip",p,{type:"button"});rs(b,R);let z=a("span","",R);w(R,b.entity,()=>e(b.entity));let O=()=>{let B=_?.states[b.entity];z.textContent=I(B)?`${v(b)}: niedostępne`:`${B.state} ${B.attributes?.unit_of_measurement??""}`.trim(),R.title=v(b)};return b.graph?[{draw:O},M.graph(b)]:{draw:O}},graph(b){let R=a("button","tile wide graph",p,{type:"button"}),z=a("div","top",R),O=a("span","name",z),B=a("span","value",z),A=R.appendChild(document.createElementNS("http://www.w3.org/2000/svg","svg"));A.setAttribute("viewBox","0 0 300 70"),A.setAttribute("preserveAspectRatio","none");let[P,L]=["fill","line"].map(Y=>{let S=document.createElementNS("http://www.w3.org/2000/svg","path");return S.setAttribute("class",Y),A.appendChild(S),S});w(R,b.entity,()=>e(b.entity));let D=!0,E=async()=>{let Y=Date.now(),S=Y-24*36e5;try{let C=(await s(b.entity,new Date(S),new Date(Y)))?.[b.entity]||[],N=hM(C,S,Y);if(!D)return;if(!N){B.textContent="brak danych";return}let H=N.points.map(([F,W],j)=>`${j?"L":"M"}${(F*300).toFixed(1)} ${(68-W*64).toFixed(1)}`).join("");L.setAttribute("d",H),P.setAttribute("d",H+"L300 70L0 70Z"),B.textContent=`${N.low.toFixed(1)}–${N.high.toFixed(1)} ${_?.states[b.entity]?.attributes?.unit_of_measurement??""}`}catch{D&&(B.textContent="brak historii")}};E();let k=setInterval(E,nM);return{draw(){O.textContent=`${v(b)}, 24 h`},stop(){D=!1,clearInterval(k)}}},info(b){let R=a("button",`tile${b.wide?" wide":""}`,p,{type:"button"});rs(b,R);let z=a("span","name",R),O=a("span","value",R);return w(R,b.entity,()=>e(b.entity)),{draw(){let B=_?.states[b.entity];z.textContent=v(b),R.classList.toggle("on",B?.state==="on"),O.textContent=I(B)?"niedostępne":B.state==="on"?"wł.":B.state==="off"?"wył.":B.state}}},switch(b){let R=a("button",`tile${b.wide?" wide":""}`,p,{type:"button"});rs(b,R);let z=a("span","name",R),O=a("span","value",R);w(R,b.entity,()=>{I(_?.states[b.entity])||t(b.entity)});let B=b.timer&&a("div","timer wide",p),A=B&&a("i","",B),P=B&&a("span","",B),L=()=>{if(!B)return;let D=_?.states[b.timer],E=aM(D,Date.now()),k=cM(D?.attributes?.duration);B.hidden=_?.states[b.entity]?.state!=="on"||!E,P.textContent=`${v(b)}: zostało ${lM(E)}`,A.style.width=`${k?Math.min(100,E/k*100):0}%`};return{tick:L,draw(){let D=_?.states[b.entity],E=D?.state==="on",k=D?.attributes?.brightness;z.textContent=v(b),R.classList.toggle("on",E),R.disabled=I(D),O.textContent=I(D)?"niedostępne":E?k?`${Math.round(k/2.55)}%`:"wł.":"wył.",L()}}},slider(b){let R=a("div",`tile slider${b.wide?" wide":""}`,p),z=a("i","",R),O=a("span","name",R),B=a("span","value",R),A=a("input","",R,{type:"range",min:0,max:100,step:1}),P=a("button","power",R,{type:"button"});rs(b,P),A.setAttribute("aria-label",v(b)),P.setAttribute("aria-label",`${v(b)}: włącz lub wyłącz`);let L=0,D=k=>{z.style.width=`${k}%`,B.textContent=k?`${k}%`:"wył.",R.classList.toggle("on",k>0)};A.oninput=()=>{L=Date.now()+6e4,D(+A.value)},A.onchange=()=>{L=Date.now()+1500;let k=+A.value;n("light",k?"turn_on":"turn_off",{entity_id:b.entity,...k&&{brightness_pct:k}})},w(P,b.entity,()=>{L=0,t(b.entity)});let E=()=>{let k=_?.states[b.entity];if(O.textContent=v(b),A.disabled=P.disabled=I(k),I(k)){z.style.width=0,B.textContent="niedostępne";return}if(Date.now()<L)return;let Y=k.state==="on"?Math.max(1,Math.round((k.attributes?.brightness??255)/2.55)):0;A.value=Y,D(Y)};return{draw:E,tick:E}},thermostat(b){let R=a("div","tile wide thermostat",p);rs(b,R);let z=a("button","name",R,{type:"button"}),O=a("span","",z),B=a("small","",z),[A,P,L]=[a("button","step",R,{type:"button",textContent:"−"}),a("span","target",R),a("button","step",R,{type:"button",textContent:"+"})];A.setAttribute("aria-label","Zmniejsz temperaturę"),L.setAttribute("aria-label","Zwiększ temperaturę"),w(z,b.entity,()=>e(b.entity));let D=null,E=null,k=0,Y=C=>{let N=_?.states[b.entity]?.attributes||{},H=N.target_temp_step||.5,F=D??N.temperature;F!=null&&(D=+Math.min(N.max_temp??99,Math.max(N.min_temp??0,F+C*H)).toFixed(2),k=1/0,S(),clearTimeout(E),E=setTimeout(()=>{E=null,k=Date.now()+3e3,n("climate","set_temperature",{entity_id:b.entity,temperature:D})},eM))};A.onclick=()=>Y(-1),L.onclick=()=>Y(1);let S=()=>{let C=_?.states[b.entity],N=C?.attributes||{};D!==null&&(Date.now()>k||k!==1/0&&N.temperature===D)&&(D=null),O.textContent=b.modes?"Temperatura":v(b),A.disabled=L.disabled=I(C)||(N.temperature??null)===null,B.textContent=I(C)?"niedostępne":`teraz ${mg(N.current_temperature)} °C, ${C.state==="off"?"wyłączone":{heating:"grzeje",cooling:"chłodzi",drying:"osusza",fan:"wieje"}[N.hvac_action]||(C.state==="heat"?"nie grzeje":"czeka")}`,P.textContent=`${mg(D??N.temperature)} °C`};return{draw:S,tick:S}},modes(b){let R=M.thermostat(b),z=[["hvac_modes","",iM,"set_hvac_mode","hvac_mode"],["preset_modes","Program",sM,"set_preset_mode","preset_mode"],["fan_modes","Wentylator",rM,"set_fan_mode","fan_mode"]].map(([B,A,P,L,D])=>({row:x(B,A),key:B,names:P,service:L,field:D})),O=()=>{R.draw();let B=_?.states[b.entity],A=B?.attributes||{};for(let{row:P,key:L,names:D,service:E,field:k}of z)P.set((A[L]||[]).map(Y=>({value:Y,name:D[Y]||Y})),k==="hvac_mode"?B?.state:A[k],Y=>n("climate",E,{entity_id:b.entity,[k]:Y}),I(B))};return{draw:O,tick:O}},cover(b){let R=a("div","tile slider wide cover",p),z=a("i","",R),O=a("span","name",R,{textContent:"Otwarcie"}),B=a("span","value",R),A=a("input","",R,{type:"range",min:0,max:100,step:5});A.setAttribute("aria-label",`${v(b)}: otwarcie`);let P=a("div","row wide",p),L=0,D=(S,C)=>n("cover",S,{entity_id:b.entity,...C}),E=[["Otwórz","open_cover"],["Stop","stop_cover"],["Zamknij","close_cover"]].map(([S,C])=>a("button","option",P,{type:"button",textContent:S,onclick:()=>{L=0,D(C)}})),k=S=>{z.style.width=`${S}%`,B.textContent=S?`${S}%`:"zamknięta"};A.oninput=()=>{L=Date.now()+6e4,k(+A.value)},A.onchange=()=>{L=Date.now()+2e3,D("set_cover_position",{position:+A.value})};let Y=()=>{let S=_?.states[b.entity];if(A.disabled=I(S),E.forEach(N=>{N.disabled=I(S)}),O.textContent=lu(S)||"Otwarcie",I(S)){z.style.width=0,B.textContent="niedostępna";return}if(Date.now()<L)return;let C=S.attributes?.current_position??(S.state==="closed"?0:100);A.value=C,k(C)};return{draw:Y,tick:Y}},gate(b){let R=a("button","confirm wide",p,{type:"button"}),z=a("i","",R),O=a("span","",R),B=a("button","option wide",p,{type:"button",textContent:"Stop"}),A=!b.entity.startsWith("cover."),P=null,L=0,D=()=>{let S=_?.states[b.entity];P=null,R.classList.remove("go"),!I(S)&&(A?n("homeassistant","turn_on",{entity_id:b.entity}):n("cover",S.state==="closed"?"open_cover":"close_cover",{entity_id:b.entity}),L=Date.now()+2500,Y())},E=()=>{clearTimeout(P),P=null,R.classList.remove("go")},k=()=>{R.disabled||P||(R.classList.add("go"),P=setTimeout(D,gg))};R.addEventListener("pointerdown",k),R.addEventListener("contextmenu",S=>S.preventDefault()),R.addEventListener("keydown",S=>{(S.key===" "||S.key==="Enter")&&(S.preventDefault(),S.repeat||k())});for(let S of["pointerup","pointerleave","pointercancel","keyup","blur"])R.addEventListener(S,E);B.onclick=()=>n("cover","stop_cover",{entity_id:b.entity});let Y=()=>{let S=_?.states[b.entity],C=lu(S);B.hidden=A||!C,R.disabled=I(S)||!!C||Date.now()<L,O.textContent=I(S)?"Niedostępna":C?C[0].toUpperCase()+C.slice(1):Date.now()<L?"Wysłano":`Przytrzymaj, aby ${A||S.state==="closed"?"otworzyć":"zamknąć"}`};return{draw:Y,tick:Y,stop:E}},ventilation(b){let R=E=>_?.states[E],z=E=>R(E)?.state==="on",O=(E,k=1)=>{let Y=R(E);return I(Y)?"–":`${Number.isFinite(+Y.state)?(+Y.state).toFixed(k).replace(".",","):Y.state} ${Y.attributes?.unit_of_measurement??""}`.trim()},B=a("div","row wide vent",p),A=[["power","ON/OFF","mdi:power"],["bypass","Bypass","mdi:arrow-decision"],["winter","Zima","mdi:snowflake"],["auto","Auto","mdi:home-floor-a"]].filter(([E])=>b[E]).map(([E,k,Y])=>{let S=a("button","option",B,{type:"button"}),C=a("span","mark",S),N=a("span","",S),H;return w(S,b[E],()=>t(b[E])),()=>{let F=z(b[E]),W=E==="winter";S.disabled=I(R(b[E])),S.classList.toggle("on",F||W),S.classList.toggle("off",E==="power"&&!F);let j=W&&!F?"mdi:weather-sunny":Y;j!==H&&(H=j,C.replaceChildren(),rs({icon:j},C)),N.textContent=W&&!F?"Lato":k}}),P=a("div","flow wide",p);P.innerHTML=`<svg viewBox="0 0 360 212" role="img" aria-label="Przepływ powietrza przez rekuperator">
        <defs><linearGradient id="vent-in"><stop offset=".25" stop-color="#5aa9ff"/><stop offset=".75" stop-color="#ffb35c"/></linearGradient><linearGradient id="vent-out"><stop offset=".25" stop-color="#8fa3bd"/><stop offset=".75" stop-color="#ff7d66"/></linearGradient></defs>
        <rect class="unit" x="106" y="30" width="148" height="116" rx="12"/><path class="core" d="M180 42L226 88L180 134L134 88Z"/>
        <path class="pipe" stroke="url(#vent-in)" d="M8 54H132L228 122H352"/><path class="pipe" stroke="url(#vent-out)" d="M352 54H228L132 122H8"/>
        <path class="tip" fill="#ffb35c" d="M344 115L356 122L344 129Z"/><path class="tip" fill="#8fa3bd" d="M16 115L4 122L16 129Z"/>
        <g class="text"><text x="6" y="18">Czerpnia</text><text class="v" data-k="outdoor" x="6" y="42"/><text x="354" y="18" text-anchor="end">Wywiew</text><text class="v" data-k="extract" x="354" y="42" text-anchor="end"/>
        <text x="6" y="104">Wyrzutnia</text><text class="v" data-k="exhaust" x="6" y="148"/><text x="354" y="104" text-anchor="end">Nawiew</text><text class="v" data-k="supply" x="354" y="148" text-anchor="end"/>
        <text class="d" data-k="extract_flow" x="354" y="76" text-anchor="end"/><text class="d" data-k="supply_flow" x="354" y="166" text-anchor="end"/>
        <text x="180" y="18" text-anchor="middle" data-k="consumption"/><text class="flag" data-f="bypass_open" x="98" y="180" text-anchor="end">Bypass</text><text class="flag" data-f="frost" x="98" y="200" text-anchor="end">Ochrona FPX</text>
        <text class="v" data-k="recovered" x="180" y="172" text-anchor="middle"/><text data-k="efficiency" x="180" y="194" text-anchor="middle"/></g></svg>`;let L=(E,k)=>{P.querySelector(`[data-k=${E}]`).textContent=k},D=x("vent","");return{draw(){A.forEach(E=>E());for(let E of["outdoor","extract","supply","exhaust"])L(E,O(b[E]));for(let E of["supply","extract"])L(`${E}_flow`,`${O(b[`${E}_flow`],0)}${b[`${E}_speed`]?` · ${O(b[`${E}_speed`],0)}`:""}`);L("consumption",I(R(b.consumption))?"":`pobiera ${O(b.consumption,0)}`),L("recovered",`odzysk ${O(b.recovered,0)}`),L("efficiency",`sprawność ${O(b.efficiency)}`);for(let E of["bypass_open","frost"]){let k=R(b[E])?.state;P.querySelector(`[data-f=${E}]`).classList.toggle("lit",k==="on"||k==="1")}P.classList.toggle("run",b.running?z(b.running):z(b.power)),D.set((b.modes||[]).map(E=>typeof E=="string"?{value:E,name:E}:{value:E.option,name:E.name||E.option,icon:E.icon}),R(b.mode)?.state,E=>n("select","select_option",{entity_id:b.mode,option:E}),I(R(b.mode)))}}}},$=()=>{l.hidden||m.forEach(b=>b.draw())};return{open(b){T(),d=b,p.replaceChildren(),u.textContent=b.title||"Akwarium",m=(b.entities||[]).map(ko).flatMap(R=>M[oM(R)](R)),l.hidden=!1,c.scrollTop=0,y=Date.now(),$(),g=setInterval(()=>{m.forEach(R=>R.tick?.()),d.auto_close&&Date.now()-y>d.auto_close*1e3&&T()},1e3)},update(b){_=b,$()},hide:T,height:()=>l.hidden?0:c.offsetHeight+14}}var xg=`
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
  .popup .confirm i{position:absolute;inset:0;background:#a8641b;transform:scaleX(0);transform-origin:left}.popup .confirm.go i{transform:scaleX(1);transition:transform ${gg}ms linear}
  .popup .flow svg{height:auto;margin:4px 0}.popup .flow .unit{fill:#1a2436;stroke:rgba(var(--a),.35)}.popup .flow .core{fill:#0f1623;stroke:rgba(var(--a),.35)}
  .popup .flow .pipe{fill:none;stroke-width:9;stroke-linejoin:round;opacity:.35}.popup .flow.run .pipe{opacity:.95}.popup .flow text{fill:#b7c3d4;font-size:13px}.popup .flow .v{fill:#f4f7ff;font-size:17px;font-weight:650}.popup .flow .flag{opacity:.4}.popup .flow .flag.lit{opacity:1;fill:#ffa53c;font-weight:650}`;var zo=86,Ho=99,yg=Ho*.75,uM=56,_g=4,vg="43,2 84,26 84,73 43,97 2,73 2,26",fM={cover:"mdi:window-shutter",climate:"mdi:thermometer",light:"mdi:lightbulb-outline",script:"mdi:play-circle-outline",input_boolean:"mdi:toggle-switch-outline",switch:"mdi:power",media_player:"mdi:television",sensor:"mdi:gauge",binary_sensor:"mdi:window-open-variant"},ud=i=>i.entity?.split(".")[0],hd=i=>Number.isFinite(i)?`${i.toFixed(1).replace(".",",")}°`:"–";function dM(i){let t=[];for(let e=0;t.length<i;e++){let n=e%2?3:2,s=Math.min(n,i-t.length);for(let r=0;r<s;r++)t.push([r+(3-s)-(n===2?.5:0),e])}return t}var bg=(i,t)=>[...i.slice(0,_g),t,...i.slice(_g)],fd=(i,t)=>i.master?Hs(i,t):t[i.entity]?.state==="on",dd=i=>!bs(i)&&i.state!=="closed",pM=i=>i?.attributes?.current_position??(dd(i)?100:0);function Mg(i,t){let e=t[i.entity],n=e?.attributes||{},s=ud(i),r={label:i.name||n.friendly_name||i.entity,icon:i.icon||fM[s],tone:""};if(s==="script")return{...r,sub:e?.state==="on"?"trwa":i.hold?"otwórz":"uruchom"};if(bs(e))return{...r,sub:"brak",tone:"dead"};if(s==="cover"){let l=dd(e),a=lu(e);if(i.hold)return{...r,sub:a||(l?"otwarta":"zamknięta"),tone:l?"bad":""};let c=pM(e);return{...r,...c>0&&{big:`${c}%`,icon:null},sub:a||(l?i.all?"otwarte":"otwarta":i.all?"zamknięte":"zamknięta"),tone:l?"on":"",fill:1-c/100}}if(s==="climate"){let l=e.state==="off";return{...r,icon:null,big:hd(n.current_temperature),sub:l?"wył.":`cel ${hd(n.temperature)}`,tone:n.hvac_action==="heating"?"heat":l?"":n.hvac_action==="cooling"?"on":""}}if(s==="binary_sensor")return{...r,sub:e.state==="on"?i.text||"otwarte":"zamknięte",tone:e.state==="on"?"bad":""};if(s==="sensor")return{...r,big:e.state,icon:null,sub:n.unit_of_measurement||""};let o=s==="media_player"?e.state!=="off"&&e.state!=="standby":fd(i,t);return{...r,sub:o?"wł.":"wył.",tone:o?"on":""}}var mM=(i,t)=>(i||[]).map(ko).filter(e=>{let n=t[e.entity];return!bs(n)&&!["off","closed"].includes(n.state)});function gM(i,t){let e=mM(i,t),n={label:"Menu",icon:"mdi:menu",tone:""};if(!e.length)return n;if(e.length>1)return{...n,icon:"mdi:alert-outline",sub:`otwarte: ${e.length}`,tone:"bad"};let{label:s,icon:r,sub:o}=Mg({hold:!0,...e[0]},t);return{label:s,icon:r,sub:o,tone:"bad"}}function xM(i,t){let e=(i.items||[]).map(ko),n={label:i.name,icon:i.icon,tone:"",sub:""};if(i.popup){let a=t[i.entity];return{...n,sub:bs(a)?"":a.state}}let s=a=>e.filter(c=>ud(c)===a),r=s("cover"),o=s("climate"),l=s("light");if(r.length){let a=r.filter(c=>dd(t[c.entity])).length;return{...n,sub:a?`otwarte: ${a}`:"zamknięte",tone:a?i.hold?"bad":"on":""}}if(o.length)return{...n,sub:hd(t[o[0].entity]?.attributes?.current_temperature),tone:o.some(a=>t[a.entity]?.attributes?.hvac_action==="heating")?"heat":""};if(l.length){let a=[...l,...s("switch")].filter(c=>fd(c,t)).length;return{...n,sub:a?`świeci: ${a}`:"zgaszone",tone:a?"on":""}}return n}function wg(i,t,{onToggle:e,onOff:n,onMore:s,onPick:r,onUnpick:o,onPopup:l,onOpen:a}){let c=(A,P,L)=>L.appendChild(Object.assign(document.createElement(A),{className:P})),h=c("div","hive-dim",i),u=c("nav","hive",i);u.setAttribute("aria-label","Sterowanie domem");let f={},p=null,d=null,_=null,m=[],g=null,y=0,T=t.groups||[],v=()=>(t.rooms?.[p]||[]).map(ko),I=A=>({view:()=>Mg(A,f),item:A,hold:()=>s(A.entity),tap:()=>{let P=ud(A);["cover","climate"].includes(P)||A.hold?(_=A,r(A),$()):["light","switch","input_boolean","script"].includes(P)?bs(f[A.entity])||e(A):s(A.entity)}}),w=A=>()=>{d=A,M(),z(!0)},x=()=>{if(!d)return[{nav:!0,view:()=>gM(t.alerts,f),tap:w("home")}];if(d==="home"){let L=p?v():[],D=L.length?L.map(I):T.map(E=>({view:()=>xM(E,f),tap:E.popup?()=>{O(),l(E.popup)}:w(E)}));return bg(D,{nav:!0,view:()=>({label:"Zamknij",icon:"mdi:close"}),tap:w(null)})}let A=d.items.map(ko).map(L=>({...d.hold&&{hold:!0},...L})),P=[];return d.all&&P.push(I({entity:d.all,name:"Wszystkie",all:!0})),d.off&&P.push({view:()=>({label:"Zgaś",sub:"te światła",icon:"mdi:lightbulb-off-outline"}),tap:()=>{let L=A.filter(D=>fd(D,f));L.length&&n(L)}}),bg([...P,...A.map(I)],{nav:!0,view:()=>({label:"Wróć",icon:"mdi:chevron-left"}),tap:w("home")})},M=()=>{_&&(_=null,o())},$=()=>m.forEach(A=>A.node.classList.toggle("sel",!!_&&A.item?.entity===_.entity)),b=()=>{let A=i.getBoundingClientRect(),P=A.width<700,L=dM(m.length),E=(L.at(-1)?.[1]??0)*yg+Ho,k=(a(!!d)||2)+16,Y=A.height-12-(P?y||(d?uM:0):0),S=Math.max(.6,Math.min(1,(Y-k)/E));h.hidden=!d||!P,u.style.transform=`scale(${S})`,u.style.height=`${E}px`,u.style.top=`${Y-E*S}px`,m.forEach((C,N)=>{let[H,F]=d?L[N]:[2,0];C.node.style.left=`${H*zo}px`,C.node.style.top=`${F*yg}px`})},R=()=>{for(let A of m)A.draw()},z=A=>{u.replaceChildren(),m=x().map((P,L)=>{let D=c("button",`cell${P.nav?" nav":""}`,u);D.type="button",A?D.style.animationDelay=`${L*20}ms`:D.style.animation="none",D.innerHTML=`<svg viewBox="0 0 ${zo} ${Ho}" aria-hidden="true"><polygon class="face" points="${vg}"/><g class="slats"></g><polygon class="edge" points="${vg}"/></svg><span class="in"></span>`;let E=D.querySelector(".in"),k=D.querySelector(".slats"),Y;return fl(D,P.tap,P.hold),{...P,node:D,draw(){let S=P.view(),C=JSON.stringify(S);if(C===Y)return;Y=C;for(let H of["on","heat","bad","dead"])D.classList.toggle(H,S.tone===H);E.replaceChildren();let N=c("span","top",E);E.classList.toggle("short",!S.sub),S.big?c("b","",N).textContent=S.big:rs({entity:P.item?.entity,icon:S.icon},N),c("span","label",E).textContent=S.label,S.sub&&(c("small","sub",E).textContent=S.sub),k.innerHTML=S.fill>0?`<rect width="${zo}" height="${Ho*S.fill}"/>`+Array.from({length:9},(H,F)=>F*11+8).filter(H=>H<Ho*S.fill).map(H=>`<path d="M0 ${H}H${zo}"/>`).join(""):""}}}),R(),$(),b()},O=()=>{d=null,M(),z(!1)};h.onclick=O;let B=new ResizeObserver(b);return B.observe(i),z(!1),{update(A){A?.states!==g&&(g=A?.states,f=g||{},R())},show(A){A!==p&&(p=A,M(),d&&(d="home"),z(!!d))},open(A){let P=T.find(L=>L.name===A);P&&(M(),d=P,z(!0))},dock(A){y=A,A||(_=null),$(),b()},close:O,dispose:()=>B.disconnect()}}var Sg=`
  .hive{--a:var(--dom-accent-rgb,138,180,248);position:absolute;right:10px;width:${zo*3}px;transform-origin:100% 0;pointer-events:none;z-index:1;color:#eaf0f8;font:500 12px Manrope,system-ui,sans-serif}
  .hive-dim{position:absolute;inset:0;background:rgba(5,5,6,.45);z-index:1}.hive-dim[hidden]{display:none}
  .hive .cell{position:absolute;width:${zo}px;height:${Ho}px;padding:0;border:0;background:none;font:inherit;color:inherit;cursor:pointer;pointer-events:auto;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);animation:hive-in .24s both cubic-bezier(.2,.9,.3,1.2);-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}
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
  .hive b{font-size:19px;line-height:1.05;font-weight:650;font-variant-numeric:tabular-nums}.hive .label{line-height:1.1;max-width:74px;overflow-wrap:anywhere}.hive small{font-size:12px;line-height:1.1;color:#c3cfdf}`;var yM=(i,t)=>i.normal===void 0||!bs(t[i.entity])&&t[i.entity].state!==String(i.normal),_M=(i,t)=>new RegExp("^"+t.replaceAll(".","\\.").replaceAll("*",".*")+"$").test(i),Eg=(i,t,e=[])=>Object.keys(t).filter(n=>n.startsWith(i+".")&&!bs(t[n])&&!["off","closed"].includes(t[n].state)&&!e.some(s=>_M(n,s))).sort();function Tg(i,t,{onOpen:e,onMore:n,onToggle:s}){let r=i.appendChild(Object.assign(document.createElement("div"),{className:"badges",hidden:!0})),o=null,l=t.map(a=>{let c=r.appendChild(Object.assign(document.createElement("button"),{type:"button",className:a.normal===void 0?"":"alert",title:a.name||""}));c.setAttribute("aria-label",a.name||a.entity),rs(a,c);let h=0,u=a.double?()=>{h?(clearTimeout(h),h=0,s(a.double)):h=setTimeout(()=>{h=0,e(a)},280)}:()=>e(a);return fl(c,u,a.entity&&(()=>n(a.entity))),c.hidden=a.normal!==void 0,()=>{c.hidden=!yM(a,o)}});return{update(a){a?.states!==o&&(o=a?.states||{},l.forEach(c=>c()))},show(a){r.hidden=!a},height:()=>r.hidden?0:r.offsetHeight}}var Rg=`
.badges{position:absolute;left:10px;top:10px;right:10px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;pointer-events:none;z-index:1}
  .badges button{pointer-events:auto;display:flex;align-items:center;justify-content:center;width:38px;height:38px;padding:0;border-radius:50%;color:#b4b4b4;background:#2a2a2a;border:0;cursor:pointer;animation:hive-in .2s both;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  .badges[hidden],.badges button[hidden]{display:none}.badges .alert{color:#f00}.badges .icon{display:flex;--mdc-icon-size:21px}.badges button:active{background:#444}
  @media(prefers-reduced-motion:reduce){.badges button{animation:none}}@container (min-width:700px){.badges button{width:44px;height:44px}}`;var Ag=i=>eu.filter(t=>t.kind===i).map(t=>t.id),vM={rooms:["Pomieszczenie",wi.map(i=>i.id)],doors:["Drzwi",Ag("door")],windows:["Okno",Ag("window")],shutters:["Roleta",nu],lamps:["Lampa",Hh],outdoor:["Światło zewnętrzne",rl]},bM=/^[a-z_]+\.[a-z0-9_]+$/,MM=["type","name","title","icon","pictures","pictures_key","card_mod","visibility","navigate","text","exclude"];function Cg(i){let t={...i},e=[];for(let[n,[s,r]]of Object.entries(vM))i[n]&&(t[n]=Object.fromEntries(Object.entries(i[n]).filter(([o,l])=>r.includes(o)?!0:(e.push({kind:s,id:o,entity:l?.entity??l?.light}),!1))));return{config:t,unknown:e}}function Pg(i){let t=new Map,e=(n,s)=>{if(typeof n=="string")bM.test(n)&&!t.has(n)&&t.set(n,s.join(" › "));else if(n&&typeof n=="object")for(let[r,o]of Object.entries(n))MM.includes(r)||e(o,Array.isArray(n)?s:[...s,r])};return e(i,[]),[...t].map(([n,s])=>({entity:n,where:s}))}var Ig=(i,t)=>i.filter(({entity:e})=>!t[e]);function Lg(i,t){let e=i.appendChild(document.createElement("div"));e.className="popup problems",e.hidden=!0;let n=(h,u,f,p="")=>f.appendChild(Object.assign(document.createElement(h),{className:u,textContent:p})),s=n("div","sheet",e),r=n("header","",s),o=n("div","",s);n("b","",r,"Nieznane encje");let l=n("button","close",r,"✕");l.type="button",l.setAttribute("aria-label","Zamknij");let a=()=>{e.hidden=!0};l.onclick=a,e.onclick=h=>{h.target===e&&a()},t.onclick=()=>{e.hidden=!1};let c;return{hide:a,show(h,u){let f=JSON.stringify([h,u]),p=h.length+u.length;if(f===c)return;c=f,t.hidden=!p,t.textContent=`⚠ Nieznane: ${p}`,p||a();let d=(_,m,g)=>{if(g.length){n("h4","",o,_),n("small","",o,m);for(let[y,T]of g){let v=n("div","problem",o);n("b","",v,y),n("small","",v,T)}}};o.replaceChildren(),d("Nie ma ich w Home Assistant","Encja została usunięta, ma inną nazwę albo jej integracja jeszcze się nie uruchomiła.",u.map(_=>[_.entity,_.where])),d("Tej wersji karty nieznane","Zwykle znaczy to, że aplikacja trzyma w pamięci starszą wersję karty: zamknij ją całkiem i otwórz ponownie. Inaczej sprawdź pisownię.",h.map(_=>[`${_.kind}: ${_.id}`,_.entity||"bez encji"]))}}}var Dg=`
  .bar button.warn{background:#5a3d12;border-color:#c98a2b;color:#ffe2b0}
  .problems h4{margin:12px 4px 2px;font-size:16px}.problems small{margin:0 4px}
  .problems .problem{margin-top:8px;padding:9px 12px;border:1px solid rgba(var(--a),.2);border-radius:12px;overflow-wrap:anywhere}.problems .problem b{font-weight:600}.problems .problem small{margin:2px 0 0}`;var Ng=[255,253,250],Ug=(i,t)=>i.lamps?.[t]?.entity??(t.startsWith("sypialnia_")?i.rooms?.sypialnia?.light:void 0),wM={halogen_rogi:"Rogi",halogen_srodki:"Środki",led_front:"LED front",sople:"Sople",taras:"Taras",kinkiet_sypialnia:"Kinkiet",kinkiety_wejscie:"Wejście"},Og="floorplan-3d-card:styl",SM=["pasek_pd","pasek_salon","pasek_rtv"],pd=class extends HTMLElement{setConfig(t){if(t.view&&!["inside","outside"].includes(t.view))throw new Error("view: inside albo outside");if(t.style&&!["normal","comic"].includes(t.style))throw new Error("style: normal albo comic");if(t.daylight&&!Number.isFinite(t.daylight.orientation))throw new Error("daylight.orientation: azymut (stopnie), w który patrzy górna krawędź rzutu");let e=Cg(t);this._config=e.config,this._unknown=e.unknown,this._used=Pg(e.config),this._outside=t.view==="outside";let n;try{n=localStorage.getItem(Og)}catch{}this._comic=(t.style_switch!==!1&&n||t.style)==="comic",this._zoom=null,this._destroy(),this.isConnected&&this._build()}set hass(t){this._hass=t,this._sync()}connectedCallback(){this._config&&!this._scene&&this._build()}disconnectedCallback(){this._destroy()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8}}static getStubConfig(){return{}}_destroy(){this._zoom=null,clearInterval(this._clock),this._nature=null,this._stopLive(),this._hive?.dispose(),this._hive=this._dock=this._badges=null,this._scene?.dispose(),this._scene=null,this._last=null,this._shownTime=null}_build(){let t=this._config,e=this.shadowRoot||this.attachShadow({mode:"open"});e.innerHTML=`<style>
      :host{display:block;height:100%}
      ha-card,.wrap{display:block;width:100%;height:100%;overflow:hidden}
      .view{width:100%;height:100%;min-height:280px;aspect-ratio:${t.aspect_ratio||"4 / 3"};touch-action:none}
      ha-card{position:relative;container-type:inline-size}
      .bar{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 20px)}
      .bar button{font:500 13px system-ui,sans-serif;color:#e6ebf2;background:rgba(38,45,56,.86);border:1px solid #4a5569;border-radius:16px;padding:7px 13px;cursor:pointer}
      .bar button.on{background:#e8b04a;border-color:#e8b04a;color:#1d1a12}
      .bar button{align-self:center}
      .bar button[hidden],.room[hidden]{display:none}
      .room{align-self:center;margin-left:6px;pointer-events:none;font:600 17px system-ui,sans-serif;color:#e6ebf2;text-shadow:0 1px 4px #000}
      .bar .back{font-size:16px;padding:11px 20px;border-radius:22px}${xg}${Dg}${Sg}${Rg}
    </style><ha-card><div class="view"></div><div class="bar"></div></ha-card>`;let n=e.querySelector(".bar"),s=e.querySelector("ha-card"),r={onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a}),onMore:a=>this._moreInfo(a),onCall:(a,c,h)=>this._hass?.callService(a,c,h),onHistory:(a,c,h)=>this._hass.callWS({type:"history/history_during_period",start_time:c.toISOString(),end_time:h.toISOString(),entity_ids:[a],minimal_response:!0,no_attributes:!0})};t.menu&&(this._hive=wg(s,t.menu,{onToggle:a=>a.master?this._toggle(a):r.onToggle(a.entity),onOff:a=>this._hass?.callService("homeassistant","turn_off",{entity_id:a.map(c=>c.master||c.entity)}),onMore:a=>this._moreInfo(a),onPick:a=>{this._dock.open({title:a.name||this._hass?.states[a.entity]?.attributes?.friendly_name||a.entity,entities:[{...a,modes:!0}]}),this._hive.dock(this._dock.height())},onUnpick:()=>{this._dock.hide(),this._hive?.dock(0)},onPopup:a=>this._openPopup(a),onOpen:a=>(this._badges?.show(a),this._badges?.height()||0)}),t.menu.badges?.length&&(this._badges=Tg(s,t.menu.badges,{onOpen:a=>this._openBadge(a),onMore:a=>this._moreInfo(a),onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a})})),this._dock=cd(s,{...r,dock:!0,onHide:()=>this._hive.dock(0)})),this._popup=cd(s,r);let o=(a,c)=>n.appendChild(Object.assign(document.createElement("button"),{type:"button",textContent:a,onclick:c}));this._backButton=o("← Powrót",()=>this._zoomTo(null)),this._backButton.className="back",this._roomTitle=n.appendChild(Object.assign(document.createElement("div"),{className:"room"})),this._viewButton=o("",()=>{this._outside=!this._outside,this._showView()}),this._styleButton=o("Komiks",()=>{this._comic=!this._comic;try{localStorage.setItem(Og,this._comic?"comic":"normal")}catch{}this._showView()}),this._styleButton.hidden=t.style_switch===!1,this._chips=rl.filter(a=>t.outdoor?.[a]?.entity).map(a=>[a,o(wM[a],()=>this._toggle(t.outdoor[a]))]);let l=o("");l.className="warn",l.hidden=!0,this._problems=Lg(e.querySelector("ha-card"),l);try{this._scene=zm(e.querySelector(".view"),{wallHeight:Math.max(Bh,t.wall_height??Bh),elevation:t.elevation??70,azimuth:t.azimuth??0,labels:t.labels??!0,names:Object.fromEntries(Object.entries(t.rooms||{}).map(([a,c])=>[a,c.name])),mirror:t.mirror??!1,orientation:t.daylight?.orientation,interactive:t.interactive??!0,onZoom:t.room_zoom===!1?void 0:a=>this._zoomTo(a),onTap:(a,c)=>{let h=this._config;if(a==="surface"){if(Vh.includes(c))return;a="room"}if(a==="aquarium"&&h.aquarium){this._popup.open(h.aquarium);return}if(a==="lamp"&&h.lamps?.[c]?.master){this._toggle(h.lamps[c]);return}let u={room:h.rooms?.[c]?.light,door:h.doors?.[c]?.entity,window:h.windows?.[c]?.entity??h.shutters?.[ei.find(f=>f.sashes.includes(c))?.id]?.entity,shutter:h.shutters?.[c]?.entity,lamp:Ug(h,c),outdoor:h.outdoor?.[c]?.entity,tv:h.tv?.entity}[a];u&&(["room","lamp","outdoor"].includes(a)?this._hass?.callService("homeassistant","toggle",{entity_id:u}):this._moreInfo(u))}})}catch(a){console.error("floorplan-3d-card",a),n.remove(),this._sync();let c=e.querySelector(".view");c.style.cssText="display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)",c.textContent=`Nie udało się uruchomić widoku 3D: ${a.message}`;return}this._clock=setInterval(()=>{this._tick(),this._syncNature()},5e3),this._sync(),this._showView(),this._loadPictures(this._scene)}async _loadPictures(t){let e=this._config.pictures;if(e)try{let n=typeof e=="string"?await fetch(e):null;if(n&&!n.ok)throw new Error(`${e}: ${n.status}`);let s=n?fg(await n.arrayBuffer(),this._config.pictures_key):e;await Promise.all(U0.filter(r=>String(s[r]).startsWith("data:image/")).map(async r=>{let o=await km(s[r]);this._scene===t?t.setPicture(r,o):o.dispose()}))}catch(n){console.warn("floorplan-3d-card: nie wczytano obrazów",n)}}_tick(){let t=z0(new Date,this._hass?.config?.time_zone);t.join()!==this._shownTime&&(this._shownTime=t.join(),this._scene.setTime(...t))}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_openPopup(t){let e=this._config[t];e&&this._popup.open(t==="ventilation"?{title:e.title||"Rekuperacja",entities:[{...e,kind:"ventilation"}]}:e)}_navigate(t){history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}_openBadge(t){t.open?this._openPopup(t.open):t.group?this._hive.open(t.group):t.list?this._popup.open({title:t.name,entities:Eg(t.list,this._hass?.states||{},t.exclude)}):t.navigate?this._navigate(t.navigate):this._moreInfo(t.entity)}_toggle(t){this._hass?.callService("homeassistant",Hs(t,this._hass.states)?"turn_off":"turn_on",{entity_id:t.master||t.entity}),t.master&&this._hass?.states[t.entity]?.state==="off"&&this._hass.callService("homeassistant","turn_on",{entity_id:t.entity})}_zoomTo(t){this._popup.hide(),this._problems.hide(),this._zoom=t,this._hive?.show(t),this._scene.zoomTo(t),this._showView()}_showView(){this._scene.setOutside(this._outside),this._scene.setComic(this._comic),this._styleButton.classList.toggle("on",this._comic),this._styleButton.setAttribute("aria-pressed",this._comic),this._backButton.hidden=this._roomTitle.hidden=!this._zoom,this._roomTitle.textContent=this._zoom?this._config.rooms?.[this._zoom]?.name||wi.find(t=>t.id===this._zoom).name:"",this._viewButton.hidden=!!this._zoom||this._config.view_switch===!1,this._viewButton.textContent=this._outside?"Pokaż wnętrze":"Pokaż z zewnątrz";for(let[t,e]of this._chips)e.hidden=!this._outside||t==="sople"&&!this._season;this._syncLive()}_syncLive(){let t=this._config,e=this._hass?.states||{},n=t.outdoor?.led_front,s=r=>e[r.live]?.attributes?.entry_id;this._watch("led_front",this._outside&&Hs(n,e)?s(n):void 0,30);for(let r of SM)this._watch(r,!this._outside&&Hs(t.lamps?.[r],e)?s(t.lamps[r]):void 0)}_watch(t,e,n){let s=this._live[t];if(s?.entryId===e||(s?.end(),delete this._live[t],s?.leds&&this._plain(t),!e))return;let r=this._live[t]={entryId:e,leds:null};r.end=pg(e,o=>{r.leds=o&&dg(o,n),r.leds?this._scene.setLeds(t,r.leds):this._plain(t)})}_stopLive(){for(let t of Object.values(this._live||{}))t.end();this._live={}}_plain(t){t==="led_front"?this._plainLeds():this._plainLamp(t)}_plainLeds(){let t=this._config.outdoor?.led_front,e=this._hass?.states||{},n=e[t?.entity]?.attributes;this._scene.setOutdoor("led_front",Hs(t,e),n?.rgb_color??void 0,(n?.brightness??255)/255)}_plainLamp(t){let e=this._config,n=this._hass?.states[Ug(e,t)],s=e.lamps?.[t]?.master,r=t==="lustro_wc"?Vm(n):n?.attributes?.rgb_color??e.lamps?.[t]?.color??Ng;this._scene.setLamp(t,n?.state==="on"&&(!s||this._hass.states[s]?.state==="on"),r,(n?.attributes?.brightness??255)/255)}_syncNature(){let t=this._config.daylight,e=this._hass;if(!t||!e||!this._scene)return;let n=e.config,s=e.states[t.sun]?.attributes,r=Number.isFinite(n?.latitude)&&!t.sun?Tm(new Date,n.latitude,n.longitude):s;if(!Number.isFinite(r?.elevation))return;let o={azimuth:r.azimuth,elevation:r.elevation,weather:_m(e.states[t.weather])},l=this._nature;l&&Math.abs(l.azimuth-o.azimuth)<.5&&Math.abs(l.elevation-o.elevation)<.15&&l.weather.clouds===o.weather.clouds&&l.weather.wet===o.weather.wet||(this._nature=o,this._scene.setNature(o))}_sync(){for(let c of[this._popup,this._dock,this._badges,this._hive])c?.update(this._hass);if(!this._scene)return;this._tick(),this._syncNature(),this._problems.show(this._unknown,this._hass?Ig(this._used,this._hass.states):[]);let t=this._config,e=this._hass?.states||{},s=[...Object.values(t.rooms||{}).map(c=>c.light),...["doors","windows","shutters","lamps","outdoor"].flatMap(c=>Object.values(t[c]||{}).flatMap(h=>[h.entity,h.master,h.live])),t.outdoor?.sople?.season,t.night?.entity,t.tv?.entity,t.tv?.ambilight,t.aquarium?.light].map(c=>e[c]);if(this._last&&s.every((c,h)=>c===this._last[h]))return;this._last=s;for(let[c,{light:h,color:u}]of Object.entries(t.rooms||{})){let f=e[h];this._scene.setRoomLight(c,f?.state==="on",f?.attributes?.rgb_color??u??Ng,(f?.attributes?.brightness??255)/255)}for(let c of Hh)(!this._live[c]?.leds||!Hs(t.lamps[c],e))&&this._plainLamp(c);let r=e[t.tv?.ambilight],o=r?.attributes?.rgb_color,l=e[t.aquarium?.light];this._scene.setTv(nm(e[t.tv?.entity]),r?.state==="on"&&(o&&/manual|custom_color/i.test(r.attributes.effect||"")?[...o]:!0)),this._scene.setAquarium(l?.state==="on",(l?.attributes?.brightness??255)/255);let a=rl.map(c=>{let h=e[t.outdoor?.[c]?.entity],u=Hs(t.outdoor?.[c],e);return c==="led_front"?(!u||!this._live.led_front?.leds)&&this._plainLeds():this._scene.setOutdoor(c,u,h?.attributes?.rgb_color??void 0,(h?.attributes?.brightness??255)/255),this._chips.find(([f])=>f===c)?.[1].classList.toggle("on",u),u});this._season=Wm(t.outdoor?.sople,e),this._scene.setSeason(this._season),this._scene.setNight(Xm(t.night,e,a.some(Boolean))),this._showView();for(let c of eu){let h=(c.kind==="door"?t.doors:t.windows)?.[c.id];this._scene.set(c.key,Hm(c,h,e[h?.entity]))}for(let c of nu)this._scene.set(`roleta:${c}`,Gm(e[t.shutters?.[c]?.entity]))}};customElements.get("floorplan-3d-card")||(customElements.define("floorplan-3d-card",pd),window.customCards=window.customCards||[],window.customCards.push({type:"floorplan-3d-card",name:"Rzut domu 2,5D",description:"Własny widok domu z góry"}));})();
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
