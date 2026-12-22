(()=>{var tr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},er={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fp=0,Ju=1,dp=2;var Ar=1,pp=2,Po=3,nr=0,Kn=1,Se=2,Os=0,Io=1,ds=2,Qu=3,tf=4,Fc=5;var Cr=100,mp=101,gp=102,xp=103,yp=104,Bc=200,kc=201,_p=202,vp=203,ef=204,nf=205,bp=206,Mp=207,wp=208,Sp=209,Ep=210,Tp=211,Rp=212,zc=213,Hc=214,ic=0,sc=1,rc=2,ho=3,oc=4,ac=5,lc=6,cc=7,sf=0,Ap=1,Cp=2,ps=0,rf=1,of=2,af=3,lf=4,cf=5,hf=6,uf=7;var ff=300,Fs=301,ir=302,Va=303,Wa=304,Cn=1e3,ls=1001,hc=1002,fn=1003,Gc=1004;var df=1005;var bn=1006,Pp=1007;var ms=1008;var _i=1009,pf=1010,mf=1011,Lo=1012,Vc=1013,Ki=1014,pi=1015,Ji=1016,Wc=1017,Xc=1018,Pr=1020,gf=35902,xf=35899,yf=1021,_f=1022,Qi=1023,us=1026,gs=1027,qc=1028,Yc=1029,sr=1030,$c=1031;var Zc=1033,Xa=33776,qa=33777,Ya=33778,$a=33779,jc=35840,Kc=35841,Jc=35842,Qc=35843,th=36196,eh=37492,nh=37496,ih=37488,sh=37489,Za=37490,rh=37491,oh=37808,ah=37809,lh=37810,ch=37811,hh=37812,uh=37813,fh=37814,dh=37815,ph=37816,mh=37817,gh=37818,xh=37819,yh=37820,_h=37821,vh=36492,bh=36494,Mh=36495,wh=36283,Sh=36284,ja=36285,Eh=36286;var ua=2300,uc=2301,tc=2302,ku=2303,zu=2400,Hu=2401,Gu=2402;var Ip=3200;var Ka=0,Lp=1,Bs="",de="srgb",fa="srgb-linear",da="linear",on="srgb";var ec=7680;var Dp=519,Np=512,Up=513,Op=514,vf=515,Fp=516,Bp=517,bf=518,Mf=519,wf=35044;var Sf="300 es",Oi=2e3,uo=2001;function kg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var zg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zg.Float16Array=Float16Array);function Hg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kp(){let i=fo("canvas");return i.style.display="block",i}var yd={},po=null;function pa(...i){let t="THREE."+i.shift();po?po("log",t,...i):console.log(t,...i)}function zp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ae(...i){i=zp(i);let t="THREE."+i.shift();if(po)po("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Re(...i){i=zp(i);let t="THREE."+i.shift();if(po)po("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function cs(...i){let t=i.join(" ");t in yd||(yd[t]=!0,Ae(...i))}function Hp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gp={[ic]:ic,[rc]:lc,[oc]:oc,[ho]:ac,[sc]:sc,[lc]:rc,[cc]:cc,[ac]:ho},Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_d=1234567,aa=Math.PI/180,mo=180/Math.PI;function ks(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]+"-"+ni[t&255]+ni[t>>8&255]+"-"+ni[t>>16&15|64]+ni[t>>24&255]+"-"+ni[e&63|128]+ni[e>>8&255]+"-"+ni[e>>16&255]+ni[e>>24&255]+ni[n&255]+ni[n>>8&255]+ni[n>>16&255]+ni[n>>24&255]).toLowerCase()}function De(i,t,e){return Math.max(t,Math.min(e,i))}function Ef(i,t){return(i%t+t)%t}function Gg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Vg(i,t,e){return i!==t?(e-i)/(t-i):0}function la(i,t,e){return(1-e)*i+e*t}function Wg(i,t,e,n){return la(i,t,1-Math.exp(-e*n))}function Xg(i,t=1){return t-Math.abs(Ef(i,t*2)-t)}function qg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Yg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function $g(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Zg(i,t){return i+Math.random()*(t-i)}function jg(i){return i*(.5-Math.random())}function Kg(i){i!==void 0&&(_d=i);let t=_d+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jg(i){return i*aa}function Qg(i){return i*mo}function t1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function e1(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ja(i){return Math.pow(2,Math.floor(Math.log2(i)))}function n1(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),a=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(l*h,a*u,a*f,l*c);break;case"YZY":i.set(a*f,l*h,a*u,l*c);break;case"ZXZ":i.set(a*u,a*f,l*h,l*c);break;case"XZX":i.set(l*h,a*d,a*p,l*c);break;case"YXY":i.set(a*p,l*h,a*d,l*c);break;case"ZYZ":i.set(a*d,a*p,l*h,l*c);break;default:Ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Tn={DEG2RAD:aa,RAD2DEG:mo,generateUUID:ks,clamp:De,euclideanModulo:Ef,mapLinear:Gg,inverseLerp:Vg,lerp:la,damp:Wg,pingpong:Xg,smoothstep:qg,smootherstep:Yg,randInt:$g,randFloat:Zg,randFloatSpread:jg,seededRandom:Kg,degToRad:Jg,radToDeg:Qg,isPowerOfTwo:t1,ceilPowerOfTwo:e1,floorPowerOfTwo:Ja,setQuaternionFromProperEuler:n1,normalize:Rf,denormalize:Tf},It=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],d=r[o+2],_=r[o+3];if(u!==_||a!==f||c!==p||h!==d){let m=a*f+c*p+h*d+u*_;m<0&&(f=-f,p=-p,d=-d,_=-_,m=-m);let g=1-l;if(m<.9995){let y=Math.acos(m),R=Math.sin(y);g=Math.sin(g*y)/R,l=Math.sin(l*y)/R,a=a*g+f*l,c=c*g+p*l,h=h*g+d*l,u=u*g+_*l}else{a=a*g+f*l,c=c*g+p*l,h=h*g+d*l,u=u*g+_*l;let y=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=y,c*=y,h*=y,u*=y}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return t[e]=l*d+h*u+a*p-c*f,t[e+1]=a*d+h*f+c*u-l*p,t[e+2]=c*d+h*p+l*f-a*u,t[e+3]=h*d-l*u-a*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),f=a(n/2),p=a(s/2),d=a(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Ae("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-a)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>l&&n>u){let p=2*Math.sqrt(1+n-l-u);this._w=(h-a)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(l>u){let p=2*Math.sqrt(1+l-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(a+h)/p}else{let p=2*Math.sqrt(1+u-n-l);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(a+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ot=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),h=2*(l*e-r*s),u=2*(r*n-o*e);return this.x=e+a*c+o*u-l*h,this.y=n+a*h+l*c-r*u,this.z=s+a*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uu.copy(this).projectOnVector(t),this.sub(uu)}reflect(t){return this.sub(uu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uu=new ot,vd=new fi,Oe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],_=s[0],m=s[3],g=s[6],y=s[1],R=s[4],v=s[7],A=s[2],S=s[5],x=s[8];return r[0]=o*_+l*y+a*A,r[3]=o*m+l*R+a*S,r[6]=o*g+l*v+a*x,r[1]=c*_+h*y+u*A,r[4]=c*m+h*R+u*S,r[7]=c*g+h*v+u*x,r[2]=f*_+p*y+d*A,r[5]=f*m+p*R+d*S,r[8]=f*g+p*v+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=h*o-l*c,f=l*a-h*r,p=c*r-o*a,d=e*u+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(l*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*a)*_,t[5]=(s*r-l*e)*_,t[6]=p*_,t[7]=(n*a-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fu.makeScale(t,e)),this}rotate(t){return cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fu.makeRotation(-t)),this}translate(t,e){return cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fu=new Oe,bd=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i1(){let i={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===on&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===on&&(s.r=co(s.r),s.g=co(s.g),s.b=co(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bs?da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fa]:{primaries:t,whitePoint:n,transfer:da,toXYZ:bd,fromXYZ:Md,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:de},outputColorSpaceConfig:{drawingBufferColorSpace:de}},[de]:{primaries:t,whitePoint:n,transfer:on,toXYZ:bd,fromXYZ:Md,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:de}}}),i}var Ye=i1();function Cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function co(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gr,fc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gr===void 0&&(Gr=fo("canvas")),Gr.width=t.width,Gr.height=t.height;let s=Gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Gr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cs(e[n]/255)*255):e[n]=Cs(e[n]);return{data:e,width:t.width,height:t.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},s1=0,wr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(du(s[o].image)):r.push(du(s[o]))}else r=du(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function du(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}var r1=0,pu=new ot,jn=class i extends Zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ls,s=ls,r=bn,o=ms,l=Qi,a=_i,c=i.DEFAULT_ANISOTROPY,h=Bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=ks(),this.name="",this.source=new wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pu).x}get height(){return this.source.getSize(pu).y}get depth(){return this.source.getSize(pu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ff)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cn:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cn:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=ff;jn.DEFAULT_ANISOTROPY=1;var tn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=De(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],u=a[8],f=a[1],p=a[5],d=a[9],_=a[2],m=a[6],g=a[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,v=(p+1)/2,A=(g+1)/2,S=(h+f)/4,x=(u+_)/4,M=(d+m)/4;return R>v&&R>A?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=S/n,r=x/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-d)*(m-d)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-d)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this.w=De(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this.w=De(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dc=class extends Zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new jn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends dc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ma=class extends jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pc=class extends jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,a,c,h,u,f,p,d,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,h,u,f,p,d,_,m)}set(t,e,n,s,r,o,l,a,c,h,u,f,p,d,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Vr.setFromMatrixColumn(t,0).length(),r=1/Vr.setFromMatrixColumn(t,1).length(),o=1/Vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,d=l*h,_=l*u;e[0]=a*h,e[4]=-a*u,e[8]=c,e[1]=p+d*c,e[5]=f-_*c,e[9]=-l*a,e[2]=_-f*c,e[6]=d+p*c,e[10]=o*a}else if(t.order==="YXZ"){let f=a*h,p=a*u,d=c*h,_=c*u;e[0]=f+_*l,e[4]=d*l-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=p*l-d,e[6]=_+f*l,e[10]=o*a}else if(t.order==="ZXY"){let f=a*h,p=a*u,d=c*h,_=c*u;e[0]=f-_*l,e[4]=-o*u,e[8]=d+p*l,e[1]=p+d*l,e[5]=o*h,e[9]=_-f*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let f=o*h,p=o*u,d=l*h,_=l*u;e[0]=a*h,e[4]=d*c-p,e[8]=f*c+_,e[1]=a*u,e[5]=_*c+f,e[9]=p*c-d,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let f=o*a,p=o*c,d=l*a,_=l*c;e[0]=a*h,e[4]=_-f*u,e[8]=d*u+p,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*a,p=o*c,d=l*a,_=l*c;e[0]=a*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=l*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(o1,t,a1)}lookAt(t,e,n){let s=this.elements;return Ai.subVectors(t,e),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),Vs.crossVectors(n,Ai),Vs.lengthSq()===0&&(Math.abs(n.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),Vs.crossVectors(n,Ai)),Vs.normalize(),yl.crossVectors(Ai,Vs),s[0]=Vs.x,s[4]=yl.x,s[8]=Ai.x,s[1]=Vs.y,s[5]=yl.y,s[9]=Ai.y,s[2]=Vs.z,s[6]=yl.z,s[10]=Ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],_=n[6],m=n[10],g=n[14],y=n[3],R=n[7],v=n[11],A=n[15],S=s[0],x=s[4],M=s[8],j=s[12],b=s[1],C=s[5],H=s[9],F=s[13],k=s[2],P=s[6],I=s[10],N=s[14],O=s[3],T=s[7],G=s[11],$=s[15];return r[0]=o*S+l*b+a*k+c*O,r[4]=o*x+l*C+a*P+c*T,r[8]=o*M+l*H+a*I+c*G,r[12]=o*j+l*F+a*N+c*$,r[1]=h*S+u*b+f*k+p*O,r[5]=h*x+u*C+f*P+p*T,r[9]=h*M+u*H+f*I+p*G,r[13]=h*j+u*F+f*N+p*$,r[2]=d*S+_*b+m*k+g*O,r[6]=d*x+_*C+m*P+g*T,r[10]=d*M+_*H+m*I+g*G,r[14]=d*j+_*F+m*N+g*$,r[3]=y*S+R*b+v*k+A*O,r[7]=y*x+R*C+v*P+A*T,r[11]=y*M+R*H+v*I+A*G,r[15]=y*j+R*F+v*N+A*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],_=t[7],m=t[11],g=t[15],y=a*p-c*f,R=l*p-c*u,v=l*f-a*u,A=o*p-c*h,S=o*f-a*h,x=o*u-l*h;return e*(_*y-m*R+g*v)-n*(d*y-m*A+g*S)+s*(d*R-_*A+g*x)-r*(d*v-_*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],_=t[13],m=t[14],g=t[15],y=e*l-n*o,R=e*a-s*o,v=e*c-r*o,A=n*a-s*l,S=n*c-r*l,x=s*c-r*a,M=h*_-u*d,j=h*m-f*d,b=h*g-p*d,C=u*m-f*_,H=u*g-p*_,F=f*g-p*m,k=y*F-R*H+v*C+A*b-S*j+x*M;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/k;return t[0]=(l*F-a*H+c*C)*P,t[1]=(s*H-n*F-r*C)*P,t[2]=(_*x-m*S+g*A)*P,t[3]=(f*S-u*x-p*A)*P,t[4]=(a*b-o*F-c*j)*P,t[5]=(e*F-s*b+r*j)*P,t[6]=(m*v-d*x-g*R)*P,t[7]=(h*x-f*v+p*R)*P,t[8]=(o*H-l*b+c*M)*P,t[9]=(n*b-e*H-r*M)*P,t[10]=(d*S-_*v+g*y)*P,t[11]=(u*v-h*S-p*y)*P,t[12]=(l*j-o*C-a*M)*P,t[13]=(e*C-n*j+s*M)*P,t[14]=(_*R-d*A-m*y)*P,t[15]=(h*A-u*R+f*y)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,u=l+l,f=r*c,p=r*h,d=r*u,_=o*h,m=o*u,g=l*u,y=a*c,R=a*h,v=a*u,A=n.x,S=n.y,x=n.z;return s[0]=(1-(_+g))*A,s[1]=(p+v)*A,s[2]=(d-R)*A,s[3]=0,s[4]=(p-v)*S,s[5]=(1-(f+g))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(d+R)*x,s[9]=(m-y)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Vr.set(s[0],s[1],s[2]).length(),l=Vr.set(s[4],s[5],s[6]).length(),a=Vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xi.copy(this);let c=1/o,h=1/l,u=1/a;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=h,Xi.elements[5]*=h,Xi.elements[6]*=h,Xi.elements[8]*=u,Xi.elements[9]*=u,Xi.elements[10]*=u,e.setFromRotationMatrix(Xi),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=Oi,a=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),d,_;if(a)d=r/(o-r),_=o*r/(o-r);else if(l===Oi)d=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===uo)d=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=Oi,a=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),d,_;if(a)d=1/(o-r),_=o/(o-r);else if(l===Oi)d=-2/(o-r),_=-(o+r)/(o-r);else if(l===uo)d=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vr=new ot,Xi=new Fe,o1=new ot(0,0,0),a1=new ot(1,1,1),Vs=new ot,yl=new ot,Ai=new ot,wd=new Fe,Sd=new fi,ji=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ji.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},l1=0,Ed=new ot,Wr=new fi,Ss=new Fe,_l=new ot,jo=new ot,c1=new ot,h1=new fi,Td=new ot(1,0,0),Rd=new ot(0,1,0),Ad=new ot(0,0,1),Cd={type:"added"},u1={type:"removed"},Xr={type:"childadded",child:null},mu={type:"childremoved",child:null},gu=!0,xu=!0,Pn=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ot,e=new ji,n=new fi,s=new ot(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Oe}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=gu,this.matrixWorldAutoUpdate=xu,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis(Td,t)}rotateY(t){return this.rotateOnAxis(Rd,t)}rotateZ(t){return this.rotateOnAxis(Ad,t)}translateOnAxis(t,e){return Ed.copy(t).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Td,t)}translateY(t){return this.translateOnAxis(Rd,t)}translateZ(t){return this.translateOnAxis(Ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_l.copy(t):_l.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(jo,_l,this.up):Ss.lookAt(_l,jo,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(Ss),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cd),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):Re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(u1),mu.child=t,this.dispatchEvent(mu),mu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cd),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,t,c1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,h1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];r(t.shapes,u)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),d=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return cs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){cs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return cs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){cs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xu=t}};Pn.DEFAULT_UP=new ot(0,1,0);var be=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},f1={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(f1)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},yr={h:0,s:0,l:0};function yu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=de){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ye.workingColorSpace){if(t=Ef(t,1),e=De(e,0,1),n=De(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=yu(o,r,t+1/3),this.g=yu(o,r,t),this.b=yu(o,r,t-1/3)}return Ye.colorSpaceToWorking(this,s),this}setStyle(t,e=de){function n(r){r!==void 0&&parseFloat(r)<1&&Ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=de){let n=Vp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=co(t.r),this.g=co(t.g),this.b=co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=de){return Ye.workingToColorSpace(ii.copy(this),t),Math.round(De(ii.r*255,0,255))*65536+Math.round(De(ii.g*255,0,255))*256+Math.round(De(ii.b*255,0,255))}getHexString(t=de){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ye.workingColorSpace){Ye.workingToColorSpace(ii.copy(this),e);let n=ii.r,s=ii.g,r=ii.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case n:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-n)/u+2;break;case r:a=(n-s)/u+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=Ye.workingColorSpace){return Ye.workingToColorSpace(ii.copy(this),e),t.r=ii.r,t.g=ii.g,t.b=ii.b,t}getStyle(t=de){Ye.workingToColorSpace(ii.copy(this),t);let e=ii.r,n=ii.g,s=ii.b;return t!==de?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(yr),qi.s===0&&(qi.h=yr.h),yr.s===0&&(yr.h=qi.h);let n=la(qi.h,yr.h,e),s=la(qi.s,yr.s,e),r=la(qi.l,yr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new oe;oe.NAMES=Vp;var Ps=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yi=new ot,Es=new ot,_u=new ot,Ts=new ot,qr=new ot,Yr=new ot,Pd=new ot,vu=new ot,bu=new ot,Mu=new ot,wu=new tn,Su=new tn,Eu=new tn,Ys=class i{constructor(t=new ot,e=new ot,n=new ot){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yi.subVectors(t,e),s.cross(Yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yi.subVectors(s,e),Es.subVectors(n,e),_u.subVectors(t,e);let o=Yi.dot(Yi),l=Yi.dot(Es),a=Yi.dot(_u),c=Es.dot(Es),h=Es.dot(_u),u=o*c-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*a-l*h)*f,d=(o*h-l*a)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,Ts)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Ts.x),a.addScaledVector(o,Ts.y),a.addScaledVector(l,Ts.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return wu.setScalar(0),Su.setScalar(0),Eu.setScalar(0),wu.fromBufferAttribute(t,e),Su.fromBufferAttribute(t,n),Eu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wu,r.x),o.addScaledVector(Su,r.y),o.addScaledVector(Eu,r.z),o}static isFrontFacing(t,e,n,s){return Yi.subVectors(n,e),Es.subVectors(t,e),Yi.cross(Es).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Yi.cross(Es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;qr.subVectors(s,n),Yr.subVectors(r,n),vu.subVectors(t,n);let a=qr.dot(vu),c=Yr.dot(vu);if(a<=0&&c<=0)return e.copy(n);bu.subVectors(t,s);let h=qr.dot(bu),u=Yr.dot(bu);if(h>=0&&u<=h)return e.copy(s);let f=a*u-h*c;if(f<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(n).addScaledVector(qr,o);Mu.subVectors(t,r);let p=qr.dot(Mu),d=Yr.dot(Mu);if(d>=0&&p<=d)return e.copy(r);let _=p*c-a*d;if(_<=0&&c>=0&&d<=0)return l=c/(c-d),e.copy(n).addScaledVector(Yr,l);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return Pd.subVectors(r,s),l=(u-h)/(u-h+(p-d)),e.copy(s).addScaledVector(Pd,l);let g=1/(m+_+f);return o=_*g,l=f*g,e.copy(n).addScaledVector(qr,o).addScaledVector(Yr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fi=class{constructor(t=new ot(1/0,1/0,1/0),e=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,$i):$i.fromBufferAttribute(r,o),$i.applyMatrix4(t.matrixWorld),this.expandByPoint($i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vl.copy(n.boundingBox)),vl.applyMatrix4(t.matrixWorld),this.union(vl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,$i),$i.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ko),bl.subVectors(this.max,Ko),$r.subVectors(t.a,Ko),Zr.subVectors(t.b,Ko),jr.subVectors(t.c,Ko),!Tu(d1,$r,Zr,jr,bl)))return!1;Ws.subVectors(Zr,$r),Xs.subVectors(jr,Zr),_r.subVectors($r,jr);let e=[0,-Ws.z,Ws.y,0,-Xs.z,Xs.y,0,-_r.z,_r.y,Ws.z,0,-Ws.x,Xs.z,0,-Xs.x,_r.z,0,-_r.x,-Ws.y,Ws.x,0,-Xs.y,Xs.x,0,-_r.y,_r.x,0];return Tu(e,$r,Zr,jr,bl)?(Ml.crossVectors(Ws,Xs),e=[Ml.x,Ml.y,Ml.z],Tu(e,$r,Zr,jr,bl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Rs=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],$i=new ot,vl=new Fi,$r=new ot,Zr=new ot,jr=new ot,Ws=new ot,Xs=new ot,_r=new ot,Ko=new ot,bl=new ot,Ml=new ot,vr=new ot,d1=[1,0,0,0,1,0,0,0,1];function Tu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vr.fromArray(i,r);let l=s.x*Math.abs(vr.x)+s.y*Math.abs(vr.y)+s.z*Math.abs(vr.z),a=t.dot(vr),c=e.dot(vr),h=n.dot(vr);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var Nn=new ot,wl=new It,p1=0,yi=class extends Zi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wf,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=t!==void 0?Th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wl.fromBufferAttribute(this,e),wl.applyMatrix3(t),this.setXY(e,wl.x,wl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix3(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rf(t,this.array)}};var yo=class extends yi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _o=class extends yi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends yi{constructor(t,e,n){super(new Float32Array(t),e,n)}},m1=new Fi,Jo=new ot,Ru=new ot,fs=class{constructor(t=new ot,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):m1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jo.subVectors(t,this.center);let e=Jo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Jo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ru.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jo.copy(t.center).add(Ru)),this.expandByPoint(Jo.copy(t.center).sub(Ru))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},g1=0,Ui=new Fe,Au=new Pn,Kr=new ot,Ci=new Fi,Qo=new Fi,os=new ot,Sl=new ot,El=new ot,Be=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kg(t)?_o:yo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,e,n){return Ui.makeTranslation(t,e,n),this.applyMatrix4(Ui),this}scale(t,e,n){return Ui.makeScale(t,e,n),this.applyMatrix4(Ui),this}lookAt(t){return Au.lookAt(t),Au.updateMatrix(),this.applyMatrix4(Au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Sl.addVectors(this.boundingBox.min,Ci.min),El.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Sl),this.boundingBox.expandByPoint(El)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(t){let n=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];Qo.setFromBufferAttribute(l),this.morphTargetsRelative?(Sl.addVectors(Ci.min,Qo.min),El.addVectors(Ci.max,Qo.max),Ci.expandByPoint(Sl),Ci.expandByPoint(El)):(Ci.expandByPoint(Qo.min),Ci.expandByPoint(Qo.max))}Ci.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)os.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(os));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)os.fromBufferAttribute(l,c),a&&(Kr.fromBufferAttribute(t,c),os.add(Kr)),s=Math.max(s,n.distanceToSquared(os))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new yi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let j=0;j<n.count;j++)l[j]=new ot,a[j]=new ot;let h=new ot,u=new ot,f=new ot,p=new It,d=new It,_=new It,m=new ot,g=new ot;function y(j,b,C){c[j]=c[b]=c[C]=1,h.fromBufferAttribute(n,j),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,C),p.fromBufferAttribute(r,j),d.fromBufferAttribute(r,b),_.fromBufferAttribute(r,C),u.sub(h),f.sub(h),d.sub(p),_.sub(p);let H=1/(d.x*_.y-_.x*d.y);isFinite(H)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-d.y).multiplyScalar(H),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(H),l[j].add(m),l[b].add(m),l[C].add(m),a[j].add(g),a[b].add(g),a[C].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let j=0,b=R.length;j<b;++j){let C=R[j],H=C.start,F=C.count;for(let k=H,P=Math.min(t.count,H+F);k<P;k+=3)y(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let v=new ot,A=new ot,S=new ot,x=new ot;function M(j){S.fromBufferAttribute(s,j),x.copy(S);let b=l[j];v.copy(b),v.sub(S.multiplyScalar(S.dot(b))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),A.crossVectors(x,b);let H=A.dot(a[j])<0?-1:1;o.setXYZW(j,v.x,v.y,v.z,H)}for(let j=0,b=n.count;j<b;++j)c[j]&&M(j);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new yi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new ot,r=new ot,o=new ot,l=new ot,a=new ot,c=new ot,h=new ot,u=new ot;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,d),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),l.add(h),a.add(h),c.add(h),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)os.fromBufferAttribute(t,e),os.normalize(),t.setXYZ(e,os.x,os.y,os.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(a.length*h),p=0,d=0;for(let _=0,m=a.length;_<m;_++){l.isInterleavedBufferAttribute?p=a[_]*l.data.stride+l.offset:p=a[_]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new yi(f,h,u)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);a.push(p)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ga=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wf,this.updateRanges=[],this.version=0,this.uuid=ks()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Id(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Id(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Id(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ks()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ui=new ot,vo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Th(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ui.fromBufferAttribute(this,e),ui.applyMatrix4(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ui.fromBufferAttribute(this,e),ui.applyNormalMatrix(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ui.fromBufferAttribute(this,e),ui.transformDirection(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new yi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rf(t,this.data.array)}},Cu=new ot,x1=new ot,y1=new Oe,Zn=class{constructor(t=new ot(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cu.subVectors(n,e).cross(x1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Cu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||y1.getNormalMatrix(t),s=this.coplanarPoint(Cu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_1=0,Bi=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Io,this.side=nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ef,this.blendDst=nf,this.blendEquation=Cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ec,this.stencilZFail=ec,this.stencilZPass=ec,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},bo=class extends Bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jr,ta=new ot,Qr=new ot,to=new ot,eo=new It,ea=new It,Wp=new Fe,Tl=new ot,na=new ot,Rl=new ot,Ld=new It,Pu=new It,Dd=new It,xa=class extends Pn{constructor(t=new bo){if(super(),this.isSprite=!0,this.type="Sprite",Jr===void 0){Jr=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ga(e,5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute("position",new vo(n,3,0,!1)),Jr.setAttribute("uv",new vo(n,2,3,!1))}this.geometry=Jr,this.material=t,this.center=new It(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Re('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qr.setFromMatrixScale(this.matrixWorld),Wp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),to.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qr.multiplyScalar(-to.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Al(Tl.set(-.5,-.5,0),to,o,Qr,s,r),Al(na.set(.5,-.5,0),to,o,Qr,s,r),Al(Rl.set(.5,.5,0),to,o,Qr,s,r),Ld.set(0,0),Pu.set(1,0),Dd.set(1,1);let l=t.ray.intersectTriangle(Tl,na,Rl,!1,ta);if(l===null&&(Al(na.set(-.5,.5,0),to,o,Qr,s,r),Pu.set(0,1),l=t.ray.intersectTriangle(Tl,Rl,na,!1,ta),l===null))return;let a=t.ray.origin.distanceTo(ta);a<t.near||a>t.far||e.push({distance:a,point:ta.clone(),uv:Ys.getInterpolation(ta,Tl,na,Rl,Ld,Pu,Dd,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Al(i,t,e,n,s,r){eo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ea.x=r*eo.x-s*eo.y,ea.y=s*eo.x+r*eo.y):ea.copy(eo),i.copy(t),i.x+=ea.x,i.y+=ea.y,i.applyMatrix4(Wp)}var As=new ot,Iu=new ot,Cl=new ot,Pl=new ot,Is=class{constructor(t=new ot,e=new ot(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,As)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=As.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(As.copy(this.origin).addScaledVector(this.direction,e),As.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Iu.copy(t).add(e).multiplyScalar(.5),Cl.copy(e).sub(t).normalize(),Pl.copy(this.origin).sub(Iu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Cl),l=Pl.dot(this.direction),a=-Pl.dot(Cl),c=Pl.lengthSq(),h=Math.abs(1-o*o),u,f,p,d;if(h>0)if(u=o*a-l,f=o*l-a,d=r*h,u>=0)if(f>=-d)if(f<=d){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*l)+f*(o*u+f+2*a)+c}else f=r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;else f=-r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;else f<=-d?(u=Math.max(0,-(-o*r+l)),f=u>0?-r:Math.min(Math.max(-r,-a),r),p=-u*u+f*(f+2*a)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-a),r),p=f*(f+2*a)+c):(u=Math.max(0,-(o*r+l)),f=u>0?r:Math.min(Math.max(-r,-a),r),p=-u*u+f*(f+2*a)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Iu).addScaledVector(Cl,f),p}intersectSphere(t,e){if(t.radius<0)return null;As.subVectors(t.center,this.origin);let n=As.dot(this.direction),s=As.dot(As)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-f.z)*u,a=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,a=(t.min.z-f.z)*u),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,As)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,u=t.x-o.x,f=t.y-o.y,p=t.z-o.z,d=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,R=n.z-o.z,v=Math.abs(a),A=Math.abs(c),S=Math.abs(h),x,M,j,b,C,H,F,k,P,I,N,O;if(v>=A&&v>=S?(j=a,H=u,P=d,O=g,a>=0?(x=c,M=h,b=f,C=p,F=_,k=m,I=y,N=R):(x=h,M=c,b=p,C=f,F=m,k=_,I=R,N=y)):A>=S?(j=c,H=f,P=_,O=y,c>=0?(x=h,M=a,b=p,C=u,F=m,k=d,I=R,N=g):(x=a,M=h,b=u,C=p,F=d,k=m,I=g,N=R)):(j=h,H=p,P=m,O=R,h>=0?(x=a,M=c,b=u,C=f,F=d,k=_,I=g,N=y):(x=c,M=a,b=f,C=u,F=_,k=d,I=y,N=g)),j===0)return null;let T=x/j,G=M/j,$=1/j,E=b-T*H,L=C-G*H,U=F-T*P,W=k-G*P,z=I-T*O,Y=N-G*O,tt=z*W-Y*U,ht=E*Y-L*z,mt=U*L-W*E;if(s){if(tt<0||ht<0||mt<0)return null}else if((tt<0||ht<0||mt<0)&&(tt>0||ht>0||mt>0))return null;let pt=tt+ht+mt;if(pt===0)return null;let vt=$*(tt*H+ht*P+mt*O);return(pt>0?vt<0:vt>0)?null:this.at(vt/pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hn=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nd=new Fe,br=new Is,Il=new fs,Ud=new ot,Ll=new ot,Dl=new ot,Nl=new ot,Od=new ot,Fd=new ot,Bd=new ot,Ul=new It,Ol=new It,Fl=new It,Lu=new tn,Bl=new tn,kd=new ot,kl=new ot,He=class extends Pn{constructor(t=new Be,e=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){Bl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=a[c];u!==0&&(Lu.fromBufferAttribute(o[c],e),l?Bl.addScaledVector(Lu,u):Bl.addScaledVector(Lu.sub(n),u))}n.add(Bl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(r),br.copy(t.ray).recast(t.near),!(Il.containsPoint(br.origin)===!1&&(br.intersectSphere(Il,Ud)===null||br.origin.distanceToSquared(Ud)>(t.far-t.near)**2))&&(Nd.copy(r).invert(),br.copy(t.ray).applyMatrix4(Nd),!(n.boundingBox!==null&&br.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,br)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let d=0,_=f.length;d<_;d++){let m=f[d],g=o[m.materialIndex],y=Math.max(m.start,p.start),R=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,A=R;v<A;v+=3){let S=l.getX(v),x=l.getX(v+1),M=l.getX(v+2);s=zl(this,g,t,n,c,h,u,S,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=d,g=_;m<g;m+=3){let y=l.getX(m),R=l.getX(m+1),v=l.getX(m+2);s=zl(this,o,t,n,c,h,u,y,R,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let d=0,_=f.length;d<_;d++){let m=f[d],g=o[m.materialIndex],y=Math.max(m.start,p.start),R=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,A=R;v<A;v+=3){let S=v,x=v+1,M=v+2;s=zl(this,g,t,n,c,h,u,S,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=d,g=_;m<g;m+=3){let y=m,R=m+1,v=m+2;s=zl(this,o,t,n,c,h,u,y,R,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function v1(i,t,e,n,s,r,o,l){let a;if(t.side===Kn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===nr,l),a===null)return null;kl.copy(l),kl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(kl);return c<e.near||c>e.far?null:{distance:c,point:kl.clone(),object:i}}function zl(i,t,e,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,Ll),i.getVertexAttribute("position",a,Dl),i.getVertexAttribute("position",c,Nl);let h=v1(i,t,e,n,Ll,Dl,Nl,kd);if(h){let u=new ot;Ys.getBarycoord(kd,Ll,Dl,Nl,u),s&&(i.getVertexAttribute("uv",l,Ul),i.getVertexAttribute("uv",a,Ol),i.getVertexAttribute("uv",c,Fl),h.uv=new It().addScaledVector(Ul,u.x).addScaledVector(Ol,u.y).addScaledVector(Fl,u.z)),r&&(i.getVertexAttribute("uv1",l,Ul),i.getVertexAttribute("uv1",a,Ol),i.getVertexAttribute("uv1",c,Fl),h.uv1=new It().addScaledVector(Ul,u.x).addScaledVector(Ol,u.y).addScaledVector(Fl,u.z)),o&&(i.getVertexAttribute("normal",l,Od),i.getVertexAttribute("normal",a,Fd),i.getVertexAttribute("normal",c,Bd),h.normal=new ot().addScaledVector(Od,u.x).addScaledVector(Fd,u.y).addScaledVector(Bd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new ot,materialIndex:0};Ys.getNormal(Ll,Dl,Nl,f.normal),h.face=f,h.barycoord=u}return h}var di=class extends jn{constructor(t=null,e=1,n=1,s,r,o,l,a,c=fn,h=fn,u,f){super(null,o,l,a,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mo=class extends yi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},no=new Fe,zd=new Fe,Hl=[],Hd=new Fi,b1=new Fe,ia=new He,sa=new fs,oi=class extends He{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,b1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,no),Hd.copy(t.boundingBox).applyMatrix4(no),this.boundingBox.union(Hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,no),sa.copy(t.boundingSphere).applyMatrix4(no),this.boundingSphere.union(sa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(n),t.ray.intersectsSphere(sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,no),zd.multiplyMatrices(n,no),ia.matrixWorld=zd,ia.raycast(t,Hl);for(let o=0,l=Hl.length;o<l;o++){let a=Hl[o];a.instanceId=r,a.object=this,e.push(a)}Hl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new di(new Float32Array(s*this.count),s,this.count,qc,pi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Mr=new fs,M1=new It(.5,.5),Gl=new ot,$s=class{constructor(t=new Zn,e=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Oi,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],_=r[9],m=r[10],g=r[11],y=r[12],R=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-o,p-h,g-d,A-y).normalize(),s[1].setComponents(c+o,p+h,g+d,A+y).normalize(),s[2].setComponents(c+l,p+u,g+_,A+R).normalize(),s[3].setComponents(c-l,p-u,g-_,A-R).normalize(),n)s[4].setComponents(a,f,m,v).normalize(),s[5].setComponents(c-a,p-f,g-m,A-v).normalize();else if(s[4].setComponents(c-a,p-f,g-m,A-v).normalize(),e===Oi)s[5].setComponents(c+a,p+f,g+m,A+v).normalize();else if(e===uo)s[5].setComponents(a,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(t){Mr.center.set(0,0,0);let e=M1.distanceTo(t.center);return Mr.radius=.7071067811865476+e,Mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Gl.x=s.normal.x>0?t.max.x:t.min.x,Gl.y=s.normal.y>0?t.max.y:t.min.y,Gl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gd=new Fe,mc=class i{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $s),n[s].setFromProjectionMatrix(Gd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $s),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var wo=class extends Bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},gc=new ot,xc=new ot,Vd=new Fe,ra=new Is,Vl=new fs,Du=new ot,Wd=new ot,yc=class extends Pn{constructor(t=new Be,e=new wo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)gc.fromBufferAttribute(e,s-1),xc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=gc.distanceTo(xc);t.setAttribute("lineDistance",new ue(n,1))}else Ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(s),Vl.radius+=r,t.ray.intersectsSphere(Vl)===!1)return;Vd.copy(s).invert(),ra.copy(t.ray).applyMatrix4(Vd);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=p,m=d-1;_<m;_+=c){let g=h.getX(_),y=h.getX(_+1),R=Wl(this,t,ra,a,g,y,_);R&&e.push(R)}if(this.isLineLoop){let _=h.getX(d-1),m=h.getX(p),g=Wl(this,t,ra,a,_,m,d-1);g&&e.push(g)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let _=p,m=d-1;_<m;_+=c){let g=Wl(this,t,ra,a,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=Wl(this,t,ra,a,d-1,p,d-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Wl(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if(gc.fromBufferAttribute(l,s),xc.fromBufferAttribute(l,r),e.distanceSqToSegment(gc,xc,Du,Wd)>n)return;Du.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Du);if(!(c<t.near||c>t.far))return{distance:c,point:Wd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Xd=new ot,qd=new ot,ya=class extends yc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Xd.fromBufferAttribute(e,s),qd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xd.distanceTo(qd);t.setAttribute("lineDistance",new ue(n,1))}else Ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Zs=class extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yd=new Fe,Vu=new Is,Xl=new fs,ql=new ot,Sr=class extends Pn{constructor(t=new Be,e=new Zs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xl.copy(n.boundingSphere),Xl.applyMatrix4(s),Xl.radius+=r,t.ray.intersectsSphere(Xl)===!1)return;Yd.copy(s).invert(),Vu.copy(t.ray).applyMatrix4(Yd);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=f,_=p;d<_;d++){let m=c.getX(d);ql.fromBufferAttribute(u,m),$d(ql,m,a,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let d=f,_=p;d<_;d++)ql.fromBufferAttribute(u,d),$d(ql,d,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function $d(i,t,e,n,s,r,o){let l=Vu.distanceSqToPoint(i);if(l<e){let a=new ot;Vu.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _a=class extends jn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=fn,this.minFilter=fn,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new wr(Object.assign({},t.image)),this}};var va=class extends jn{constructor(t=[],e=Fs,n,s,r,o,l,a,c,h){super(t,e,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zn=class extends jn{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ls=class extends jn{constructor(t,e,n=Ki,s,r,o,l=fn,a=fn,c,h=us,u=1){if(h!==us&&h!==gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ba=class extends Ls{constructor(t,e=Ki,n=Fs,s,r,o=fn,l=fn,a,c=us){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,a,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ma=class extends jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ce=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function d(_,m,g,y,R,v,A,S,x,M,j){let b=v/x,C=A/M,H=v/2,F=A/2,k=S/2,P=x+1,I=M+1,N=0,O=0,T=new ot;for(let G=0;G<I;G++){let $=G*C-F;for(let E=0;E<P;E++){let L=E*b-H;T[_]=L*y,T[m]=$*R,T[g]=k,c.push(T.x,T.y,T.z),T[_]=0,T[m]=0,T[g]=S>0?1:-1,h.push(T.x,T.y,T.z),u.push(E/x),u.push(1-G/M),N+=1}}for(let G=0;G<M;G++)for(let $=0;$<x;$++){let E=f+$+P*G,L=f+$+P*(G+1),U=f+($+1)+P*(G+1),W=f+($+1)+P*G;a.push(E,L,W),a.push(L,U,W),O+=6}l.addGroup(p,O,j),p+=O,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Er=class i extends Be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],a=[],c=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,d=n*2+r,_=s+1,m=new ot,g=new ot;for(let y=0;y<=d;y++){let R=0,v=0,A=0,S=0;if(y<=n){let j=y/n,b=j*Math.PI/2;v=-h-t*Math.cos(b),A=t*Math.sin(b),S=-t*Math.cos(b),R=j*u}else if(y<=n+r){let j=(y-n)/r;v=-h+j*e,A=t,S=0,R=u+j*f}else{let j=(y-n-r)/n,b=j*Math.PI/2;v=h+t*Math.sin(b),A=t*Math.cos(b),S=t*Math.sin(b),R=u+f+j*u}let x=Math.max(0,Math.min(1,R/p)),M=0;y===0?M=-.5/s:y===d&&(M=.5/s);for(let j=0;j<=s;j++){let b=j/s,C=b*Math.PI*2,H=Math.sin(C),F=Math.cos(C);g.x=-A*F,g.y=v,g.z=A*H,l.push(g.x,g.y,g.z),m.set(-A*F,S,A*H),m.normalize(),a.push(m.x,m.y,m.z),c.push(b+M,x)}if(y>0){let j=(y-1)*_;for(let b=0;b<s;b++){let C=j+b,H=j+b+1,F=y*_+b,k=y*_+b+1;o.push(C,H,F),o.push(H,k,F)}}}this.setIndex(o),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(a,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Pi=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],a=[],c=new ot,h=new It;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,a.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ye=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,_=[],m=n/2,g=0;y(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(f,3)),this.setAttribute("uv",new ue(p,2));function y(){let v=new ot,A=new ot,S=0,x=(e-t)/n;for(let M=0;M<=r;M++){let j=[],b=M/r,C=b*(e-t)+t;for(let H=0;H<=s;H++){let F=H/s,k=F*a+l,P=Math.sin(k),I=Math.cos(k);A.x=C*P,A.y=-b*n+m,A.z=C*I,u.push(A.x,A.y,A.z),v.set(P,x,I).normalize(),f.push(v.x,v.y,v.z),p.push(F,1-b),j.push(d++)}_.push(j)}for(let M=0;M<s;M++)for(let j=0;j<r;j++){let b=_[j][M],C=_[j+1][M],H=_[j+1][M+1],F=_[j][M+1];(t>0||j!==0)&&(h.push(b,C,F),S+=3),(e>0||j!==r-1)&&(h.push(C,H,F),S+=3)}c.addGroup(g,S,0),g+=S}function R(v){let A=d,S=new It,x=new ot,M=0,j=v===!0?t:e,b=v===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),d++;let C=d;for(let H=0;H<=s;H++){let k=H/s*a+l,P=Math.cos(k),I=Math.sin(k);x.x=j*I,x.y=m*b,x.z=j*P,u.push(x.x,x.y,x.z),f.push(0,b,0),S.x=P*.5+.5,S.y=I*.5*b+.5,p.push(S.x,S.y),d++}for(let H=0;H<s;H++){let F=A+H,k=C+H;v===!0?h.push(k,k+1,F):h.push(k+1,k,F),M+=3}c.addGroup(g,M,v===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ds=class i extends ye{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wa=class i extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let R=new ot,v=new ot,A=new ot;for(let S=0;S<e.length;S+=3)p(e[S+0],R),p(e[S+1],v),p(e[S+2],A),a(R,v,A,y)}function a(y,R,v,A){let S=A+1,x=[];for(let M=0;M<=S;M++){x[M]=[];let j=y.clone().lerp(v,M/S),b=R.clone().lerp(v,M/S),C=S-M;for(let H=0;H<=C;H++)H===0&&M===S?x[M][H]=j:x[M][H]=j.clone().lerp(b,H/C)}for(let M=0;M<S;M++)for(let j=0;j<2*(S-M)-1;j++){let b=Math.floor(j/2);j%2===0?(f(x[M][b+1]),f(x[M+1][b]),f(x[M][b])):(f(x[M][b+1]),f(x[M+1][b+1]),f(x[M+1][b]))}}function c(y){let R=new ot;for(let v=0;v<r.length;v+=3)R.x=r[v+0],R.y=r[v+1],R.z=r[v+2],R.normalize().multiplyScalar(y),r[v+0]=R.x,r[v+1]=R.y,r[v+2]=R.z}function h(){let y=new ot;for(let R=0;R<r.length;R+=3){y.x=r[R+0],y.y=r[R+1],y.z=r[R+2];let v=m(y)/2/Math.PI+.5,A=g(y)/Math.PI+.5;o.push(v,1-A)}d(),u()}function u(){for(let y=0;y<o.length;y+=6){let R=o[y+0],v=o[y+2],A=o[y+4],S=Math.max(R,v,A),x=Math.min(R,v,A);S>.9&&x<.1&&(R<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,R){let v=y*3;R.x=t[v+0],R.y=t[v+1],R.z=t[v+2]}function d(){let y=new ot,R=new ot,v=new ot,A=new ot,S=new It,x=new It,M=new It;for(let j=0,b=0;j<r.length;j+=9,b+=6){y.set(r[j+0],r[j+1],r[j+2]),R.set(r[j+3],r[j+4],r[j+5]),v.set(r[j+6],r[j+7],r[j+8]),S.set(o[b+0],o[b+1]),x.set(o[b+2],o[b+3]),M.set(o[b+4],o[b+5]),A.copy(y).add(R).add(v).divideScalar(3);let C=m(A);_(S,b+0,y,C),_(x,b+2,R,C),_(M,b+4,v,C)}}function _(y,R,v,A){A<0&&y.x===1&&(o[R]=y.x-1),v.x===0&&v.z===0&&(o[R]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=e||(o.isVector2?new It:new ot);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new ot,s=[],r=[],o=[],l=new ot,a=new Fe;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new ot)}r[0]=new ot,o[0]=new ot;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let d=Math.acos(De(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(a.makeRotationAxis(l,d))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(De(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(a.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},So=class extends Ii{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new It){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=a-this.aX,p=c-this.aY;a=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_c=class extends So{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Af(){let i=0,t=0,e=0,n=0;function s(r,o,l,a){i=r,t=l,e=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,h,u){let f=(o-r)/c-(l-r)/(c+h)+(l-o)/h,p=(l-o)/h-(a-o)/(h+u)+(a-l)/u;f*=h,p*=h,s(o,l,f,p)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var Zd=new ot,jd=new ot,Nu=new Af,Uu=new Af,Ou=new Af,Un=class extends Ii{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new ot){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(jd.subVectors(s[0],s[1]).add(s[0]),c=jd);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Zd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),d<1e-4&&(d=_),m<1e-4&&(m=_),Nu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,d,_,m),Uu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,d,_,m),Ou.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,d,_,m)}else this.curveType==="catmullrom"&&(Nu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Uu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ou.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Nu.calc(a),Uu.calc(a),Ou.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,a=i*l;return(2*e-2*n+r+o)*a+(-3*e+3*n-2*r-o)*l+r*i+e}function w1(i,t){let e=1-i;return e*e*t}function S1(i,t){return 2*(1-i)*i*t}function E1(i,t){return i*i*t}function ca(i,t,e,n){return w1(i,t)+S1(i,e)+E1(i,n)}function T1(i,t){let e=1-i;return e*e*e*t}function R1(i,t){let e=1-i;return 3*e*e*i*t}function A1(i,t){return 3*(1-i)*i*i*t}function C1(i,t){return i*i*i*t}function ha(i,t,e,n,s){return T1(i,t)+R1(i,e)+A1(i,n)+C1(i,s)}var Sa=class extends Ii{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(ha(t,s.x,r.x,o.x,l.x),ha(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vc=class extends Ii{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(ha(t,s.x,r.x,o.x,l.x),ha(t,s.y,r.y,o.y,l.y),ha(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ea=class extends Ii{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ns=class extends Ii{constructor(t=new ot,e=new ot){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends Ii{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ca(t,s.x,r.x,o.x),ca(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends Ii{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ca(t,s.x,r.x,o.x),ca(t,s.y,r.y,o.y),ca(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Us=class extends Ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Kd(l,a.x,c.x,h.x,u.x),Kd(l,a.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},bc=Object.freeze({__proto__:null,ArcCurve:_c,CatmullRomCurve3:Un,CubicBezierCurve:Sa,CubicBezierCurve3:vc,EllipseCurve:So,LineCurve:Ea,LineCurve3:Ns,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:Ra,SplineCurve:Us}),Mc=class extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(l);for(let c=0;c<a.length;c++){let h=a[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new bc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Mn=class extends Mc{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ea(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ta(this.currentPoint.clone(),new It(t,e),new It(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let l=new Sa(this.currentPoint.clone(),new It(t,e),new It(n,s),new It(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Us(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+l,e+a,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,l,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,l,a),this}absellipse(t,e,n,s,r,o,l,a){let c=new So(t,e,n,s,r,o,l,a);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},_e=class extends Mn{constructor(t){super(t),this.uuid=ks(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Mn().fromJSON(s))}return this}};function P1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Xp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=U1(i,t,r,e)),i.length>80*e){l=i[0],a=i[1];let h=l,u=a;for(let f=e;f<s;f+=e){let p=i[f],d=i[f+1];p<l&&(l=p),d<a&&(a=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-l,u-a),c=c!==0?32767/c:0}return Aa(r,o,e,l,a,c,0),o}function Xp(i,t,e,n,s){let r;if(s===q1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Jd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Jd(o/n|0,i[o],i[o+1],r);return r&&Eo(r,r.next)&&(Pa(r),r=r.next),r}function Tr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Eo(e,e.next)||Sn(e.prev,e,e.next)===0)){if(Pa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Aa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&z1(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?L1(i,n,s,r):I1(i)){t.push(a.i,i.i,c.i),Pa(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=D1(Tr(i),t),Aa(i,t,e,n,s,r,2)):o===2&&N1(i,t,e,n,s,r):Aa(Tr(i),t,e,n,s,r,1);break}}}function I1(i){let t=i.prev,e=i,n=i.next;if(Sn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,l=t.y,a=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(l,a,c),f=Math.max(s,r,o),p=Math.max(l,a,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&oa(s,l,r,a,o,c,d.x,d.y)&&Sn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function L1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Sn(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(l,a,c),d=Math.min(h,u,f),_=Math.max(l,a,c),m=Math.max(h,u,f),g=Wu(p,d,t,e,n),y=Wu(_,m,t,e,n),R=i.prevZ,v=i.nextZ;for(;R&&R.z>=g&&v&&v.z<=y;){if(R.x>=p&&R.x<=_&&R.y>=d&&R.y<=m&&R!==s&&R!==o&&oa(l,h,a,u,c,f,R.x,R.y)&&Sn(R.prev,R,R.next)>=0||(R=R.prevZ,v.x>=p&&v.x<=_&&v.y>=d&&v.y<=m&&v!==s&&v!==o&&oa(l,h,a,u,c,f,v.x,v.y)&&Sn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;R&&R.z>=g;){if(R.x>=p&&R.x<=_&&R.y>=d&&R.y<=m&&R!==s&&R!==o&&oa(l,h,a,u,c,f,R.x,R.y)&&Sn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=_&&v.y>=d&&v.y<=m&&v!==s&&v!==o&&oa(l,h,a,u,c,f,v.x,v.y)&&Sn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function D1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Eo(n,s)&&Yp(n,e,e.next,s)&&Ca(n,s)&&Ca(s,n)&&(t.push(n.i,e.i,s.i),Pa(e),Pa(e.next),e=i=s),e=e.next}while(e!==i);return Tr(e)}function N1(i,t,e,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&V1(o,l)){let a=$p(o,l);o=Tr(o,o.next),a=Tr(a,a.next),Aa(o,t,e,n,s,r,0),Aa(a,t,e,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function U1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let l=t[r]*n,a=r<o-1?t[r+1]*n:i.length,c=Xp(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(G1(c))}s.sort(O1);for(let r=0;r<s.length;r++)e=F1(s[r],e);return e}function O1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function F1(i,t){let e=B1(i,t);if(!e)return t;let n=$p(e,i);return Tr(n,n.next),Tr(e,e.next)}function B1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Eo(i,e))return e;do{if(Eo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,a=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=a&&n!==e.x&&qp(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Ca(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&k1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==l);return o}function k1(i,t){return Sn(i.prev,i,t.prev)<0&&Sn(t.next,i,i.next)<0}function z1(i,t,e,n){let s=i;do s.z===0&&(s.z=Wu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,H1(s)}function H1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,l=0;for(let c=0;c<e&&(l++,o=o.nextZ,!!o);c++);let a=e;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Wu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function G1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qp(i,t,e,n,s,r,o,l){return(s-o)*(t-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(n-l)}function oa(i,t,e,n,s,r,o,l){return!(i===o&&t===l)&&qp(i,t,e,n,s,r,o,l)}function V1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!W1(i,t)&&(Ca(i,t)&&Ca(t,i)&&X1(i,t)&&(Sn(i.prev,i,t.prev)||Sn(i,t.prev,t))||Eo(i,t)&&Sn(i.prev,i,i.next)>0&&Sn(t.prev,t,t.next)>0)}function Sn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Eo(i,t){return i.x===t.x&&i.y===t.y}function Yp(i,t,e,n){let s=$l(Sn(i,t,e)),r=$l(Sn(i,t,n)),o=$l(Sn(e,n,i)),l=$l(Sn(e,n,t));return!!(s!==r&&o!==l||s===0&&Yl(i,e,t)||r===0&&Yl(i,n,t)||o===0&&Yl(e,i,n)||l===0&&Yl(e,t,n))}function Yl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $l(i){return i>0?1:i<0?-1:0}function W1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Yp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ca(i,t){return Sn(i.prev,i,i.next)<0?Sn(i,t,i.next)>=0&&Sn(i,i.prev,t)>=0:Sn(i,t,i.prev)<0||Sn(i,i.next,t)<0}function X1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $p(i,t){let e=Xu(i.i,i.x,i.y),n=Xu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jd(i,t,e,n){let s=Xu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function q1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var qu=class{static triangulate(t,e,n=2){return P1(t,e,n)}},hs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Qd(t),tp(n,t);let o=t.length;e.forEach(Qd);for(let a=0;a<e.length;a++)s.push(o),o+=e[a].length,tp(n,e[a]);let l=qu.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function Qd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function tp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ne=class i extends Be{constructor(t=new _e([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,a=t.length;l<a;l++){let c=t[l];o(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function o(l){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Y1,R,v=!1,A,S,x,M;if(g){R=g.getSpacedPoints(h),v=!0,f=!1;let X=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,X),S=new ot,x=new ot,M=new ot}f||(m=0,p=0,d=0,_=0);let j=l.extractPoints(c),b=j.shape,C=j.holes;!hs.isClockWise(b)&&(b=b.reverse());for(let X=0,q=C.length;X<q;X++){let B=C[X];hs.isClockWise(B)&&(C[X]=B.reverse())}function F(X){let B=10000000000000001e-36,V=X[0];for(let nt=1;nt<=X.length;nt++){let Z=nt%X.length,J=X[Z],ct=J.x-V.x,yt=J.y-V.y,dt=ct*ct+yt*yt,K=Math.max(Math.abs(J.x),Math.abs(J.y),Math.abs(V.x),Math.abs(V.y)),zt=B*K*K;if(dt<=zt){X.splice(Z,1),nt--;continue}V=J}}F(b),C.forEach(F);let k=C.length,P=b;for(let X=0;X<k;X++){let q=C[X];b=b.concat(q)}function I(X,q,B){return q||Re("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(q,B)}let N=b.length;function O(X,q,B){let V,nt,Z,J=X.x-q.x,ct=X.y-q.y,yt=B.x-X.x,dt=B.y-X.y,K=J*J+ct*ct,zt=J*dt-ct*yt;if(Math.abs(zt)>Number.EPSILON){let Bt=Math.sqrt(K),Ht=Math.sqrt(yt*yt+dt*dt),Dt=q.x-ct/Bt,$t=q.y+J/Bt,Zt=B.x-dt/Ht,ne=B.y+yt/Ht,D=((Zt-Dt)*dt-(ne-$t)*yt)/(J*dt-ct*yt);V=Dt+J*D-X.x,nt=$t+ct*D-X.y;let w=V*V+nt*nt;if(w<=2)return new It(V,nt);Z=Math.sqrt(w/2)}else{let Bt=!1;J>Number.EPSILON?yt>Number.EPSILON&&(Bt=!0):J<-Number.EPSILON?yt<-Number.EPSILON&&(Bt=!0):Math.sign(ct)===Math.sign(dt)&&(Bt=!0),Bt?(V=-ct,nt=J,Z=Math.sqrt(K)):(V=J,nt=ct,Z=Math.sqrt(K/2))}return new It(V/Z,nt/Z)}let T=[];for(let X=0,q=P.length,B=q-1,V=X+1;X<q;X++,B++,V++)B===q&&(B=0),V===q&&(V=0),T[X]=O(P[X],P[B],P[V]);let G=[],$,E=T.concat();for(let X=0,q=k;X<q;X++){let B=C[X];$=[];for(let V=0,nt=B.length,Z=nt-1,J=V+1;V<nt;V++,Z++,J++)Z===nt&&(Z=0),J===nt&&(J=0),$[V]=O(B[V],B[Z],B[J]);G.push($),E=E.concat($)}let L;if(m===0)L=hs.triangulateShape(P,C);else{let X=[],q=[];for(let B=0;B<m;B++){let V=B/m,nt=p*Math.cos(V*Math.PI/2),Z=d*Math.sin(V*Math.PI/2)+_;for(let J=0,ct=P.length;J<ct;J++){let yt=I(P[J],T[J],Z);ht(yt.x,yt.y,-nt),V===0&&X.push(yt)}for(let J=0,ct=k;J<ct;J++){let yt=C[J];$=G[J];let dt=[];for(let K=0,zt=yt.length;K<zt;K++){let Bt=I(yt[K],$[K],Z);ht(Bt.x,Bt.y,-nt),V===0&&dt.push(Bt)}V===0&&q.push(dt)}}L=hs.triangulateShape(X,q)}let U=L.length,W=d+_;for(let X=0;X<N;X++){let q=f?I(b[X],E[X],W):b[X];v?(x.copy(A.normals[0]).multiplyScalar(q.x),S.copy(A.binormals[0]).multiplyScalar(q.y),M.copy(R[0]).add(x).add(S),ht(M.x,M.y,M.z)):ht(q.x,q.y,0)}for(let X=1;X<=h;X++)for(let q=0;q<N;q++){let B=f?I(b[q],E[q],W):b[q];v?(x.copy(A.normals[X]).multiplyScalar(B.x),S.copy(A.binormals[X]).multiplyScalar(B.y),M.copy(R[X]).add(x).add(S),ht(M.x,M.y,M.z)):ht(B.x,B.y,u/h*X)}for(let X=m-1;X>=0;X--){let q=X/m,B=p*Math.cos(q*Math.PI/2),V=d*Math.sin(q*Math.PI/2)+_;for(let nt=0,Z=P.length;nt<Z;nt++){let J=I(P[nt],T[nt],V);ht(J.x,J.y,u+B)}for(let nt=0,Z=C.length;nt<Z;nt++){let J=C[nt];$=G[nt];for(let ct=0,yt=J.length;ct<yt;ct++){let dt=I(J[ct],$[ct],V);v?ht(dt.x,dt.y+R[h-1].y,R[h-1].x+B):ht(dt.x,dt.y,u+B)}}}z(),Y();function z(){let X=s.length/3;if(f){let q=0,B=N*q;for(let V=0;V<U;V++){let nt=L[V];mt(nt[2]+B,nt[1]+B,nt[0]+B)}q=h+m*2,B=N*q;for(let V=0;V<U;V++){let nt=L[V];mt(nt[0]+B,nt[1]+B,nt[2]+B)}}else{for(let q=0;q<U;q++){let B=L[q];mt(B[2],B[1],B[0])}for(let q=0;q<U;q++){let B=L[q];mt(B[0]+N*h,B[1]+N*h,B[2]+N*h)}}n.addGroup(X,s.length/3-X,0)}function Y(){let X=s.length/3,q=0;tt(P,q),q+=P.length;for(let B=0,V=C.length;B<V;B++){let nt=C[B];tt(nt,q),q+=nt.length}n.addGroup(X,s.length/3-X,1)}function tt(X,q){let B=X.length;for(;--B>=0;){let V=B,nt=B-1;nt<0&&(nt=X.length-1);for(let Z=0,J=h+m*2;Z<J;Z++){let ct=N*Z,yt=N*(Z+1),dt=q+V+ct,K=q+nt+ct,zt=q+nt+yt,Bt=q+V+yt;pt(dt,K,zt,Bt)}}}function ht(X,q,B){a.push(X),a.push(q),a.push(B)}function mt(X,q,B){vt(X),vt(q),vt(B);let V=s.length/3,nt=y.generateTopUV(n,s,V-3,V-2,V-1);ut(nt[0]),ut(nt[1]),ut(nt[2])}function pt(X,q,B,V){vt(X),vt(q),vt(V),vt(q),vt(B),vt(V);let nt=s.length/3,Z=y.generateSideWallUV(n,s,nt-6,nt-3,nt-2,nt-1);ut(Z[0]),ut(Z[1]),ut(Z[3]),ut(Z[1]),ut(Z[2]),ut(Z[3])}function vt(X){s.push(a[X*3+0]),s.push(a[X*3+1]),s.push(a[X*3+2])}function ut(X){r.push(X.x),r.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new bc[s.type]().fromJSON(s)),new i(n,t.options)}},Y1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],l=t[n*3],a=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new It(r,o),new It(l,a),new It(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],l=t[e*3+1],a=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],d=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(l-h)<Math.abs(o-c)?[new It(o,1-a),new It(c,1-u),new It(f,1-d),new It(_,1-g)]:[new It(l,1-a),new It(h,1-u),new It(p,1-d),new It(m,1-g)]}};function $1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Rr=class i extends wa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Li=class i extends Be{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=De(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],h=1/e,u=new ot,f=new It,p=new ot,d=new ot,_=new ot,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,p.x=g*1,p.y=-m,p.z=g*0,_.copy(p),p.normalize(),a.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),a.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),a.push(p.x,p.y,p.z),_.copy(d)}for(let y=0;y<=e;y++){let R=n+y*h*s,v=Math.sin(R),A=Math.cos(R);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*v,u.y=t[S].y,u.z=t[S].x*A,o.push(u.x,u.y,u.z),f.x=y/e,f.y=S/(t.length-1),l.push(f.x,f.y);let x=a[3*S+0]*v,M=a[3*S+1],j=a[3*S+0]*A;c.push(x,M,j)}}for(let y=0;y<e;y++)for(let R=0;R<t.length-1;R++){let v=R+y*t.length,A=v,S=v+t.length,x=v+t.length+1,M=v+1;r.push(A,S,M),r.push(x,M,S)}this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("uv",new ue(l,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ia=class i extends wa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ke=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,u=t/l,f=e/a,p=[],d=[],_=[],m=[];for(let g=0;g<h;g++){let y=g*f-o;for(let R=0;R<c;R++){let v=R*u-r;d.push(v,-y,0),_.push(0,0,1),m.push(R/l),m.push(1-g/a)}}for(let g=0;g<a;g++)for(let y=0;y<l;y++){let R=y+c*g,v=y+c*(g+1),A=y+1+c*(g+1),S=y+1+c*g;p.push(R,v,S),p.push(v,A,S)}this.setIndex(p),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ki=class i extends Be{constructor(t=new _e([new It(0,.5),new It(-.5,-.5),new It(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],l=0,a=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(l,a,h),l+=a,a=0;this.setIndex(n),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(r,3)),this.setAttribute("uv",new ue(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),p=f.shape,d=f.holes;hs.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let y=d[m];hs.isClockWise(y)===!0&&(d[m]=y.reverse())}let _=hs.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let y=d[m];p=p.concat(y)}for(let m=0,g=p.length;m<g;m++){let y=p[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=_.length;m<g;m++){let y=_[m],R=y[0]+u,v=y[1]+u,A=y[2]+u;n.push(R,v,A),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Z1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Z1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ve=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new ot,f=new ot,p=[],d=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],R=g/n,v=o+R*l,A=t*Math.cos(v),S=Math.sqrt(t*t-A*A),x=0;g===0&&o===0?x=.5/e:g===n&&a===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let j=M/e,b=s+j*r;u.x=-S*Math.cos(b),u.y=A,u.z=S*Math.sin(b),d.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(j+x,1-R),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let R=h[g][y+1],v=h[g][y],A=h[g+1][y],S=h[g+1][y+1];(g!==0||o>0)&&p.push(R,v,S),(g!==n-1||a<Math.PI)&&p.push(v,A,S)}this.setIndex(p),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mn=class i extends Be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],h=[],u=[],f=new ot,p=new ot,d=new ot;for(let _=0;_<=n;_++){let m=o+_/n*l;for(let g=0;g<=s;g++){let y=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(y),p.y=(t+e*Math.cos(m))*Math.sin(y),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,R=(s+1)*(_-1)+m,v=(s+1)*_+m;a.push(g,y,v),a.push(y,R,v)}this.setIndex(a),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var En=class i extends Be{constructor(t=new Ra(new ot(-1,-1,0),new ot(-1,1,0),new ot(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new ot,a=new ot,c=new It,h=new ot,u=[],f=[],p=[],d=[];_(),this.setIndex(d),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(f,3)),this.setAttribute("uv",new ue(p,2));function _(){for(let R=0;R<e;R++)m(R);m(r===!1?e:0),y(),g()}function m(R){h=t.getPointAt(R/e,h);let v=o.normals[R],A=o.binormals[R];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,M=Math.sin(x),j=-Math.cos(x);a.x=j*v.x+M*A.x,a.y=j*v.y+M*A.y,a.z=j*v.z+M*A.z,a.normalize(),f.push(a.x,a.y,a.z),l.x=h.x+n*a.x,l.y=h.y+n*a.y,l.z=h.z+n*a.z,u.push(l.x,l.y,l.z)}}function g(){for(let R=1;R<=e;R++)for(let v=1;v<=s;v++){let A=(s+1)*(R-1)+(v-1),S=(s+1)*R+(v-1),x=(s+1)*R+v,M=(s+1)*(R-1)+v;d.push(A,S,M),d.push(S,x,M)}}function y(){for(let R=0;R<=e;R++)for(let v=0;v<=s;v++)c.x=R/e,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new bc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ep(s))s.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ep(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function li(i){let t={};for(let e=0;e<i.length;e++){let n=Ir(i[e]);for(let s in n)t[s]=n[s]}return t}function ep(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function j1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ye.workingColorSpace}var Zp={clone:Ir,merge:li},K1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K1,this.fragmentShader=J1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ir(t.uniforms),this.uniformsGroups=j1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new It().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"v4":this.uniforms[n].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wc=class extends ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},le=class extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ka,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var La=class extends Bi{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ka,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var Sc=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ec=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function io(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Zl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var js=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tc=class extends js{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zu,endingEnd:zu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Hu:r=t,l=2*e-n;break;case Gu:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Hu:o=t,a=2*n-e;break;case Gu:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),_=d*d,m=_*d,g=-f*m+2*f*_-f*d,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*d+1,R=(-1-p)*m+(1.5+p)*_+.5*d,v=p*m-p*_;for(let A=0;A!==l;++A)r[A]=g*o[h+A]+y*o[c+A]+R*o[a+A]+v*o[u+A];return r}},Rc=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=o[c+f]*u+o[a+f]*h;return r}},Ac=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cc=class extends js{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(s-e),_=1-d;for(let m=0;m!==l;++m)r[m]=o[c+m]*_+o[a+m]*d;return r}let f=l*2,p=t-1;for(let d=0;d!==l;++d){let _=o[c+d],m=o[a+d],g=p*f+d*2,y=u[g],R=u[g+1],v=t*f+d*2,A=h[v],S=h[v+1],x=tx(n,e,y,A,s);r[d]=jp(x,_,R,S,m)}return r}};function jp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Q1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function tx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=jp(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=Q1(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var Di=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=io(e,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:io(t.times,Array),values:io(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Zl(t.settings)&&(n.settings={inTangents:io(t.settings.inTangents,Array),outTangents:io(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Cc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case uc:e=this.InterpolantFactoryMethodLinear;break;case tc:e=this.InterpolantFactoryMethodSmooth;break;case ku:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return uc;case this.InterpolantFactoryMethodSmooth:return tc;case this.InterpolantFactoryMethodBezier:return ku}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Zl(this.settings)&&(np(this.settings.inTangents,t),np(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Zl(this.settings)&&(ip(this.settings.inTangents,t),ip(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Re("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){Re("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&Hg(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){Re("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tc,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let u=l*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let _=e[u+d];if(_!==e[f+d]||_!==e[p+d]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let u=l*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Zl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function np(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ip(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=uc;var Ks=class extends Di{constructor(t,e,n){super(t,e,n)}};Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=ua;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}};Pc.prototype.ValueTypeName="color";var Ic=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}};Ic.prototype.ValueTypeName="number";var Lc=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)fi.slerpFlat(r,0,o,c-l,o,c,a);return r}},Da=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Lc(this.times,this.values,this.getValueSize(),t)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends Di{constructor(t,e,n){super(t,e,n)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=ua;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}};Dc.prototype.ValueTypeName="vector";var nc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(sp(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!sp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function sp(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Nc=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kp=new Nc,To=class{constructor(t){this.manager=t!==void 0?t:Kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=new WeakMap,Uc=class extends To{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=nc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=so.get(o);u===void 0&&(u=[],so.set(o,u)),u.push({onLoad:e,onError:s})}return o}let l=fo("img");function a(){h(),e&&e(this);let u=so.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}so.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),nc.remove(`image:${t}`);let f=so.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}so.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),nc.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var Na=class extends To{constructor(t){super(t)}load(t,e,n,s){let r=new jn,o=new Uc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ro=class extends Pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ua=class extends Ro{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Fu=new Fe,rp=new ot,op=new ot,Oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;rp.setFromMatrixPosition(t.matrixWorld),e.position.copy(rp),op.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(op),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Fu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===uo||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Fu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},jl=new ot,Kl=new fi,as=new ot,Fa=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(jl,Kl,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,Kl,as.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(jl,Kl,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,Kl,as.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qs=new ot,ap=new It,lp=new It,si=class extends Fa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qs.x,qs.y).multiplyScalar(-t/qs.z),qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qs.x,qs.y).multiplyScalar(-t/qs.z)}getViewSize(t,e){return this.getViewBounds(t,ap,lp),e.subVectors(lp,ap)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(aa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yu=class extends Oa{constructor(){super(new si(90,1,.5,500)),this.isPointLightShadow=!0}},Ba=class extends Ro{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ka=class extends Fa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$u=class extends Oa{constructor(){super(new ka(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ao=class extends Ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new $u}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ro=-90,oo=1,Co=class extends Pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new si(ro,oo,t,e);s.layers=this.layers,this.add(s);let r=new si(ro,oo,t,e);r.layers=this.layers,this.add(r);let o=new si(ro,oo,t,e);o.layers=this.layers,this.add(o);let l=new si(ro,oo,t,e);l.layers=this.layers,this.add(l);let a=new si(ro,oo,t,e);a.layers=this.layers,this.add(a);let c=new si(ro,oo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Oc=class extends si{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Pf="\\[\\]\\.:\\/",ex=new RegExp("["+Pf+"]","g"),If="[^"+Pf+"]",nx="[^"+Pf.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",If),sx=/(WCOD+)?/.source.replace("WCOD",nx),rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",If),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",If),ax=new RegExp("^"+ix+sx+rx+ox+"$"),lx=["material","materials","bones","map"],Jl=["__proto__","constructor","prototype"],Zu=class{constructor(t,e,n){let s=n||vn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},vn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ex,"")}static parseTrackName(t){let e=ax.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(Jl.includes(n)||Jl.includes(e.objectIndex)||Jl.includes(s)||Jl.includes(r)){Re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vn.Composite=Zu;vn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vn.prototype.GetterByBindingType=[vn.prototype._getValue_direct,vn.prototype._getValue_array,vn.prototype._getValue_arrayElement,vn.prototype._getValue_toArray];vn.prototype.SetterByBindingTypeAndVersioning=[[vn.prototype._setValue_direct,vn.prototype._setValue_direct_setNeedsUpdate,vn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_array,vn.prototype._setValue_array_setNeedsUpdate,vn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_arrayElement,vn.prototype._setValue_arrayElement_setNeedsUpdate,vn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_fromArray,vn.prototype._setValue_fromArray_setNeedsUpdate,vn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var EM=new Float32Array(1);var cp=new Fe,za=class{constructor(t,e,n=0,s=1/0){this.ray=new Is(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new go,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cp),this}intersectObject(t,e=!0,n=[]){return ju(t,this,n,e),n.sort(hp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ju(t[s],this,n,e);return n.sort(hp),n}};function hp(i,t){return i.distance-t.distance}function ju(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)ju(r[o],t,e,!0)}}var Qs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=De(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(De(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ku=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var up=new ot,Ql=new ot,ao=new ot,lo=new ot,Bu=new ot,cx=new ot,hx=new ot,Ha=class{constructor(t=new ot,e=new ot){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){up.subVectors(t,this.start),Ql.subVectors(this.end,this.start);let n=Ql.dot(Ql);if(n===0)return 0;let r=Ql.dot(up)/n;return e&&(r=De(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=cx,n=hx){let s=10000000000000001e-32,r,o,l=this.start,a=t.start,c=this.end,h=t.end;ao.subVectors(c,l),lo.subVectors(h,a),Bu.subVectors(l,a);let u=ao.dot(ao),f=lo.dot(lo),p=lo.dot(Bu);if(u<=s&&f<=s)return e.copy(l),n.copy(a),e.distanceToSquared(n);if(u<=s)r=0,o=p/f,o=De(o,0,1);else{let d=ao.dot(Bu);if(f<=s)o=0,r=De(-d/u,0,1);else{let _=ao.dot(lo),m=u*f-_*_;m!==0?r=De((_*p-d*f)/m,0,1):r=0,o=(_*r+p)/f,o<0?(o=0,r=De(-d/u,0,1)):o>1&&(o=1,r=De((_-d)/u,0,1))}}return e.copy(l).addScaledVector(ao,r),n.copy(a).addScaledVector(lo,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Ga=class extends Zi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Lf(i,t,e,n){let s=ux(n);switch(e){case yf:return i*t;case qc:return i*t/s.components*s.byteLength;case Yc:return i*t/s.components*s.byteLength;case sr:return i*t*2/s.components*s.byteLength;case $c:return i*t*2/s.components*s.byteLength;case _f:return i*t*3/s.components*s.byteLength;case Qi:return i*t*4/s.components*s.byteLength;case Zc:return i*t*4/s.components*s.byteLength;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ya:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:case Qc:return Math.max(i,16)*Math.max(t,8)/4;case jc:case Jc:return Math.max(i,8)*Math.max(t,8)/2;case th:case eh:case ih:case sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nh:case Za:case rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ah:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case lh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ch:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case uh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ph:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case mh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _h:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vh:case bh:case Mh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wh:case Sh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ja:case Eh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ux(i){switch(i){case _i:case pf:return{byteLength:1,components:1};case Lo:case mf:case Ji:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case Ki:case Vc:case pi:return{byteLength:4,components:1};case gf:case xf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gx(i){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),a.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let p=0;for(let d=1;d<f.length;d++){let _=f[p],m=f[d];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++p,f[p]=m)}f.length=p+1;for(let d=0,_=f.length;d<_;d++){let m=f[d];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:r,remove:o,update:l}}var xx=`#ifdef USE_ALPHAHASH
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
}`,Le={alphahash_fragment:xx,alphahash_pars_fragment:yx,alphamap_fragment:_x,alphamap_pars_fragment:vx,alphatest_fragment:bx,alphatest_pars_fragment:Mx,aomap_fragment:wx,aomap_pars_fragment:Sx,batching_pars_vertex:Ex,batching_vertex:Tx,begin_vertex:Rx,beginnormal_vertex:Ax,bsdfs:Cx,iridescence_fragment:Px,bumpmap_pars_fragment:Ix,clipping_planes_fragment:Lx,clipping_planes_pars_fragment:Dx,clipping_planes_pars_vertex:Nx,clipping_planes_vertex:Ux,color_fragment:Ox,color_pars_fragment:Fx,color_pars_vertex:Bx,color_vertex:kx,common:zx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:Gx,displacementmap_vertex:Vx,emissivemap_fragment:Wx,emissivemap_pars_fragment:Xx,colorspace_fragment:qx,colorspace_pars_fragment:Yx,envmap_fragment:$x,envmap_common_pars_fragment:Zx,envmap_pars_fragment:jx,envmap_pars_vertex:Kx,envmap_physical_pars_fragment:ly,envmap_vertex:Jx,fog_vertex:Qx,fog_pars_vertex:ty,fog_fragment:ey,fog_pars_fragment:ny,gradientmap_pars_fragment:iy,lightmap_pars_fragment:sy,lights_lambert_fragment:ry,lights_lambert_pars_fragment:oy,lights_pars_begin:ay,lights_toon_fragment:cy,lights_toon_pars_fragment:hy,lights_phong_fragment:uy,lights_phong_pars_fragment:fy,lights_physical_fragment:dy,lights_physical_pars_fragment:py,lights_fragment_begin:my,lights_fragment_maps:gy,lights_fragment_end:xy,lightprobes_pars_fragment:yy,logdepthbuf_fragment:_y,logdepthbuf_pars_fragment:vy,logdepthbuf_pars_vertex:by,logdepthbuf_vertex:My,map_fragment:wy,map_pars_fragment:Sy,map_particle_fragment:Ey,map_particle_pars_fragment:Ty,metalnessmap_fragment:Ry,metalnessmap_pars_fragment:Ay,morphinstance_vertex:Cy,morphcolor_vertex:Py,morphnormal_vertex:Iy,morphtarget_pars_vertex:Ly,morphtarget_vertex:Dy,normal_fragment_begin:Ny,normal_fragment_maps:Uy,normal_pars_fragment:Oy,normal_pars_vertex:Fy,normal_vertex:By,normalmap_pars_fragment:ky,clearcoat_normal_fragment_begin:zy,clearcoat_normal_fragment_maps:Hy,clearcoat_pars_fragment:Gy,iridescence_pars_fragment:Vy,opaque_fragment:Wy,packing:Xy,premultiplied_alpha_fragment:qy,project_vertex:Yy,dithering_fragment:$y,dithering_pars_fragment:Zy,roughnessmap_fragment:jy,roughnessmap_pars_fragment:Ky,shadowmap_pars_fragment:Jy,shadowmap_pars_vertex:Qy,shadowmap_vertex:t_,shadowmask_pars_fragment:e_,skinbase_vertex:n_,skinning_pars_vertex:i_,skinning_vertex:s_,skinnormal_vertex:r_,specularmap_fragment:o_,specularmap_pars_fragment:a_,tonemapping_fragment:l_,tonemapping_pars_fragment:c_,transmission_fragment:h_,transmission_pars_fragment:u_,uv_pars_fragment:f_,uv_pars_vertex:d_,uv_vertex:p_,worldpos_vertex:m_,background_vert:g_,background_frag:x_,backgroundCube_vert:y_,backgroundCube_frag:__,cube_vert:v_,cube_frag:b_,depth_vert:M_,depth_frag:w_,distance_vert:S_,distance_frag:E_,equirect_vert:T_,equirect_frag:R_,linedashed_vert:A_,linedashed_frag:C_,meshbasic_vert:P_,meshbasic_frag:I_,meshlambert_vert:L_,meshlambert_frag:D_,meshmatcap_vert:N_,meshmatcap_frag:U_,meshnormal_vert:O_,meshnormal_frag:F_,meshphong_vert:B_,meshphong_frag:k_,meshphysical_vert:z_,meshphysical_frag:H_,meshtoon_vert:G_,meshtoon_frag:V_,points_vert:W_,points_frag:X_,shadow_vert:q_,shadow_frag:Y_,sprite_vert:$_,sprite_frag:Z_},el=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new va(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ce(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kn,blending:Os});r.uniforms.tEquirect.value=e;let o=new He(s,r),l=e.minFilter;return e.minFilter===ms&&(e.minFilter=bn),new Co(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ch=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Co(1,10,null),this._boxMesh=new He(new Ce(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fs||t.mapping===ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ph(i,t,e){return new el(i,{minFilter:ms,generateMipmaps:t,type:Ji,colorSpace:fa,depthBuffer:e})}function No(i,t,e){return new ai({name:i,uniforms:t,vertexShader:Le.cube_vert,fragmentShader:e,side:Kn,blending:Os,depthTest:!1,depthWrite:!1})}function Jp(i){return No(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var j_=256,t0=256,K_=512,Uf=class{constructor(t){this._cubeMapGenerator=new Ch(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ja(6/r),16),j_),l=Math.min(2*o,t0),a=2/l,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ph(o,!1,!1),n.texture.minFilter=bn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=J_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fs||t.mapping===ir?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ja(s),t0),K_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ph(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function J_(){return No("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var he={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},ys={basic:{uniforms:li([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:li([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:li([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:li([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:li([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new oe(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:li([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:li([he.points,he.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:li([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:li([he.common,he.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:li([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:li([he.sprite,he.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:li([he.common,he.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:li([he.lights,he.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};ys.physical={uniforms:li([ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var Rh={r:0,b:0,g:0},Q_=new Fe,v0=new Oe;v0.set(-1,0,0,0,1,0,0,0,1);function tv(i,t,e,n,s,r){let o=new oe(0),l=s===!0?0:1,a,c,h=null,u=0,f=null,p=new WeakMap,d=null;function _(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Fs||x===ir||x===Va||x===Wa)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=t.get(S)}return S}function m(A){let S=A.background,x=p.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(A,x));let M=A.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==M){let j=S.image;if(!(j&&(S.isCubeTexture===!0?j.length===6&&j.includes(void 0)===!1:j.height>0)))return null;d===null&&(d=new Uf(i)),x.renderTarget=d.fromTexture(S,M,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(A){let S=!1,x=_(A);x===null?R(o,l):x&&x.isColor&&(R(x,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new He(new Ce(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Ir(ys.backgroundCube.uniforms),vertexShader:ys.backgroundCube.vertexShader,fragmentShader:ys.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,j,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(v0),c.material.toneMapped=Ye.getTransfer(x.colorSpace)!==on,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(a===void 0&&(a=new He(new ke(2,2),new ai({name:"BackgroundMaterial",uniforms:Ir(ys.background.uniforms),vertexShader:ys.background.vertexShader,fragmentShader:ys.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=x,a.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,a.material.toneMapped=Ye.getTransfer(x.colorSpace)!==on,x.matrixAutoUpdate===!0&&x.updateMatrix(),a.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),a.layers.enableAll(),A.unshift(a,a.geometry,a.material,0,0,null))}function R(A,S){A.getRGB(Rh,Cf(i)),e.buffers.color.setClear(Rh.r,Rh.g,Rh.b,S,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(A,S=1){o.set(A),l=S,R(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,R(o,l)},render:g,addToRenderList:y,dispose:v}}function ev(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(C,H,F,k,P){let I=!1,N=u(C,k,F,H);r!==N&&(r=N,c(r.object)),I=p(C,k,F,P),I&&d(C,k,F,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,v(C,H,F,k),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function a(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,H,F,k){let P=k.wireframe===!0,I=n[H.id];I===void 0&&(I={},n[H.id]=I);let N=C.isInstancedMesh===!0?C.id:0,O=I[N];O===void 0&&(O={},I[N]=O);let T=O[F.id];T===void 0&&(T={},O[F.id]=T);let G=T[P];return G===void 0&&(G=f(a()),T[P]=G),G}function f(C){let H=[],F=[],k=[];for(let P=0;P<e;P++)H[P]=0,F[P]=0,k[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:F,attributeDivisors:k,object:C,attributes:{},index:null}}function p(C,H,F,k){let P=r.attributes,I=H.attributes,N=0,O=F.getAttributes();for(let T in O)if(O[T].location>=0){let $=P[T],E=I[T];if(E===void 0&&(T==="instanceMatrix"&&C.instanceMatrix&&(E=C.instanceMatrix),T==="instanceColor"&&C.instanceColor&&(E=C.instanceColor)),$===void 0||$.attribute!==E||E&&$.data!==E.data)return!0;N++}return r.attributesNum!==N||r.index!==k}function d(C,H,F,k){let P={},I=H.attributes,N=0,O=F.getAttributes();for(let T in O)if(O[T].location>=0){let $=I[T];$===void 0&&(T==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),T==="instanceColor"&&C.instanceColor&&($=C.instanceColor));let E={};E.attribute=$,$&&$.data&&(E.data=$.data),P[T]=E,N++}r.attributes=P,r.attributesNum=N,r.index=k}function _(){let C=r.newAttributes;for(let H=0,F=C.length;H<F;H++)C[H]=0}function m(C){g(C,0)}function g(C,H){let F=r.newAttributes,k=r.enabledAttributes,P=r.attributeDivisors;F[C]=1,k[C]===0&&(i.enableVertexAttribArray(C),k[C]=1),P[C]!==H&&(i.vertexAttribDivisor(C,H),P[C]=H)}function y(){let C=r.newAttributes,H=r.enabledAttributes;for(let F=0,k=H.length;F<k;F++)H[F]!==C[F]&&(i.disableVertexAttribArray(F),H[F]=0)}function R(C,H,F,k,P,I,N){N===!0?i.vertexAttribIPointer(C,H,F,P,I):i.vertexAttribPointer(C,H,F,k,P,I)}function v(C,H,F,k){_();let P=k.attributes,I=F.getAttributes(),N=H.defaultAttributeValues;for(let O in I){let T=I[O];if(T.location>=0){let G=P[O];if(G===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(G=C.instanceColor)),G!==void 0){let $=G.normalized,E=G.itemSize,L=t.get(G);if(L===void 0)continue;let U=L.buffer,W=L.type,z=L.bytesPerElement,Y=W===i.INT||W===i.UNSIGNED_INT||G.gpuType===Vc;if(G.isInterleavedBufferAttribute){let tt=G.data,ht=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,mt=G.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let pt=0;pt<T.locationSize;pt++)g(T.location+pt,tt.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let pt=0;pt<T.locationSize;pt++)m(T.location+pt);i.bindBuffer(i.ARRAY_BUFFER,U);for(let pt=0;pt<T.locationSize;pt++)R(T.location+pt,E/T.locationSize,W,$,ht*z,(mt+E/T.locationSize*pt)*z,Y)}else{if(G.isInstancedBufferAttribute){for(let tt=0;tt<T.locationSize;tt++)g(T.location+tt,G.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let tt=0;tt<T.locationSize;tt++)m(T.location+tt);i.bindBuffer(i.ARRAY_BUFFER,U);for(let tt=0;tt<T.locationSize;tt++)R(T.location+tt,E/T.locationSize,W,$,E*z,E/T.locationSize*tt*z,Y)}}else if(N!==void 0){let $=N[O];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(T.location,$);break;case 3:i.vertexAttrib3fv(T.location,$);break;case 4:i.vertexAttrib4fv(T.location,$);break;default:i.vertexAttrib1fv(T.location,$)}}}}y()}function A(){j();for(let C in n){let H=n[C];for(let F in H){let k=H[F];for(let P in k){let I=k[P];for(let N in I)h(I[N].object),delete I[N];delete k[P]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let H=n[C.id];for(let F in H){let k=H[F];for(let P in k){let I=k[P];for(let N in I)h(I[N].object),delete I[N];delete k[P]}}delete n[C.id]}function x(C){for(let H in n){let F=n[H];for(let k in F){let P=F[k];if(P[C.id]===void 0)continue;let I=P[C.id];for(let N in I)h(I[N].object),delete I[N];delete P[C.id]}}}function M(C){for(let H in n){let F=n[H],k=C.isInstancedMesh===!0?C.id:0,P=F[k];if(P!==void 0){for(let I in P){let N=P[I];for(let O in N)h(N[O].object),delete N[O];delete P[I]}delete F[k],Object.keys(F).length===0&&delete n[H]}}}function j(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:j,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function nv(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),e.update(c,n,h))}function l(a,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function iv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Qi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let M=x===Ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==_i&&x!==pi&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(Ae("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:v,maxSamples:A,samples:S}}function sv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Zn,l=new Oe,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,R=y*4,v=g.clippingState||null;a.value=v,v=h(d,f,R,p);for(let A=0;A!==R;++A)v[A]=e[A];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,d){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=a.value,d!==!0||m===null){let g=p+_*4,y=f.matrixWorldInverse;l.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let R=0,v=p;R!==_;++R,v+=4)o.copy(u[R]).applyMatrix4(y,l),o.normal.toArray(m,v),m[v+3]=o.constant}a.value=m,a.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var e0=256,rv=3,ov=20,b0=256,M0=16,av=3,lv=new ot,cv=new oe,Ih=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ch(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=lv}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=a.autoClear,f=a.autoClearColor,p=a.autoClearDepth,d=a.autoClearStencil,_=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null&&(t.background=a.getClearColor(cv));let m=new Co(n,s,h);return m.position.copy(l),m.update(a,t),a.autoClear=u,a.autoClearColor=f,a.autoClearDepth=p,a.autoClearStencil=d,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(e0,Ja(t))}_fromTexture(t,e){t.mapping===Fs||t.mapping===ir?this._setSize(t.image.length===0?e0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ph(t,!1,!1),n=Math.log2(t)-rv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ph(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hv(),this._integrationMaterial=uv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/M0);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-av)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(b0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function hv(){return No("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function dv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Va||p===Wa)if(t.has(f)){let d=t.get(f).texture;return l(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let _=new el(d.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),l(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===Va||p===Wa,_=p===Fs||p===ir;if(d||_){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ih(i)),m=d?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return d&&y&&y.height>0||_&&y&&a(y)?(n===null&&(n=new Ih(i)),m=d?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function l(f,p){return p===Va?f.mapping=Fs:p===Wa&&(f.mapping=ir),f}function a(f){let p=0,d=6;for(let _=0;_<d;_++)f[_]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function pv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&cs("WebGLRenderer: "+n+" extension not supported."),s}}}function mv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function l(d){a(d.target)}function a(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",l),delete s[d.id],o.unregister(d);let _=r.get(d);_&&(t.remove(_),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(d){let _=d.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(d){let _=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,R=m.count>=65535?_o:yo,v=new R(Math.ceil(y/3)*6,1),A=v.array;if(_!==null){let x=_.array;g=_.version;for(let M=0,j=0;M<y;M+=3){let b=x[M+0],C=x[M+1],H=x[M+2];A[j++]=b,A[j++]=C,A[j++]=C,A[j++]=H,A[j++]=H,A[j++]=b}}else{g=m.version;for(let x=0,M=0;x<y;x+=3){let j=x+0,b=x+1,C=x+2;A[M++]=j,A[M++]=b,A[M++]=b,A[M++]=C,A[M++]=C,A[M++]=j}}v.version=g;let S=r.get(d);S&&t.remove(S),r.set(d,v)}function f(d){let _=r.get(d);if(_){let m=d.index;m!==null&&_.version<m.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in s){let _=s[d].deref();_!==void 0&&a(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function gv(i,t,e){let n;function s(u){n=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function a(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let _=0;for(let m=0;m<p;m++)_+=f[m];e.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function xv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Re("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function yv(i,t,e){let n=new WeakMap,s=new tn;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let j=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",j)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,d=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],R=0;p===!0&&(R=1),d===!0&&(R=2),_===!0&&(R=3);let v=l.attributes.position.count*R,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*A*4*u),x=new ma(S,v,A,u);x.type=pi,x.needsUpdate=!0;let M=R*4;for(let b=0;b<u;b++){let C=m[b],H=g[b],F=y[b],k=v*A*4*b;for(let P=0;P<C.count;P++){let I=P*M;p===!0&&(s.fromBufferAttribute(C,P),S[k+I+0]=s.x,S[k+I+1]=s.y,S[k+I+2]=s.z,S[k+I+3]=0),d===!0&&(s.fromBufferAttribute(H,P),S[k+I+4]=s.x,S[k+I+5]=s.y,S[k+I+6]=s.z,S[k+I+7]=0),_===!0&&(s.fromBufferAttribute(F,P),S[k+I+8]=s.x,S[k+I+9]=s.y,S[k+I+10]=s.z,S[k+I+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new It(v,A)},n.set(l,f),l.addEventListener("dispose",j)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let d=l.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",d),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function _v(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var vv={[rf]:"LINEAR_TONE_MAPPING",[of]:"REINHARD_TONE_MAPPING",[af]:"CINEON_TONE_MAPPING",[lf]:"ACES_FILMIC_TONE_MAPPING",[hf]:"AGX_TONE_MAPPING",[uf]:"NEUTRAL_TONE_MAPPING",[cf]:"CUSTOM_TONE_MAPPING"};function bv(i,t,e,n,s,r){let o=new ri(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new Be;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));let u=new wc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new He(h,u),p=new ka(-1,1,1,-1,0,1),d=null,_=null,m=!1,g,y=null,R=[],v=!1,A=performance.now();this.setSize=function(S,x){o.setSize(S,x),l!==null&&l.setSize(S,x),a!==null&&a.setSize(S,x);for(let M=0;M<R.length;M++){let j=R[M];j.setSize&&j.setSize(S,x)}},this.setEffects=function(S){R=S,v=R.length>0&&R[0].isRenderPass===!0;let x=o.width,M=o.height;R.length>0&&l===null&&(l=new ri(x,M,{type:Ji,depthBuffer:!1,stencilBuffer:!1}),a=new ri(x,M,{type:Ji,depthBuffer:!1,stencilBuffer:!1}));let j=s===!0&&R.some(b=>b.needsDepthTexture===!0);j!==(o.depthTexture!==null)&&(j===!0&&c===null&&(c=new Ls(x,M),r===!0&&(c.format=gs,c.type=Pr)),o.dispose(),o.depthTexture=j?c:null,o.resolveDepthBuffer=j,o.storeMultisampledDepthBuffer=j);for(let b=0;b<R.length;b++){let C=R[b];C.setSize&&C.setSize(x,M),j&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===ps&&R.length===0)return!1;if(y=x,x!==null){let M=x.width,j=x.height;(o.width!==M||o.height!==j)&&this.setSize(M,j)}return v===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=ps,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),M=(x-A)/1e3;A=x;let j=o,b=l;for(let C=0;C<R.length;C++){let H=R[C];H.enabled!==!1&&(H.render(S,b,j,M),H.needsSwap!==!1&&(j=b,b=b===l?a:l))}if(d!==S.outputColorSpace||_!==S.toneMapping){d=S.outputColorSpace,_=S.toneMapping,u.defines={},Ye.getTransfer(d)===on&&(u.defines.SRGB_TRANSFER="");let C=vv[_];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=j.texture,S.setRenderTarget(y),S.render(f,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var w0=new jn,S0=new Ls(1,1),E0=new ba(1),T0=new ma,R0=new pc,A0=new va,n0=[],i0=[],s0=new Float32Array(16),r0=new Float32Array(9),o0=new Float32Array(4);function Uo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=n0[s];if(r===void 0&&(r=new Float32Array(s),n0[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Hn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dh(i,t){let e=i0[t];e===void 0&&(e=new Int32Array(t),i0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;i.uniform2fv(this.addr,t),Gn(e,t)}}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Hn(e,t))return;i.uniform3fv(this.addr,t),Gn(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;i.uniform4fv(this.addr,t),Gn(e,t)}}function Tv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Gn(e,t)}else{if(Hn(e,n))return;o0.set(n),i.uniformMatrix2fv(this.addr,!1,o0),Gn(e,n)}}function Rv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Gn(e,t)}else{if(Hn(e,n))return;r0.set(n),i.uniformMatrix3fv(this.addr,!1,r0),Gn(e,n)}}function Av(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Gn(e,t)}else{if(Hn(e,n))return;s0.set(n),i.uniformMatrix4fv(this.addr,!1,s0),Gn(e,n)}}function Cv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;i.uniform2iv(this.addr,t),Gn(e,t)}}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;i.uniform3iv(this.addr,t),Gn(e,t)}}function Lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;i.uniform4iv(this.addr,t),Gn(e,t)}}function Dv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;i.uniform2uiv(this.addr,t),Gn(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;i.uniform3uiv(this.addr,t),Gn(e,t)}}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;i.uniform4uiv(this.addr,t),Gn(e,t)}}function Nh(i){return i.version===0&&(i.compareFunction=Mf,i.needsUpdate=!0),i}function Fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nh(S0):r=w0,e.setTexture2D(t||r,s)}function Bv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||R0,s)}function kv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nh(E0):r=A0,e.setTextureCube(t||r,s)}function zv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||T0,s)}function Hv(i){switch(i){case 5126:return Mv;case 35664:return wv;case 35665:return Sv;case 35666:return Ev;case 35674:return Tv;case 35675:return Rv;case 35676:return Av;case 5124:case 35670:return Cv;case 35667:case 35671:return Pv;case 35668:case 35672:return Iv;case 35669:case 35673:return Lv;case 5125:return Dv;case 36294:return Nv;case 36295:return Uv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return zv}}function Gv(i,t){i.uniform1fv(this.addr,t)}function Vv(i,t){let e=Uo(t,this.size,2);i.uniform2fv(this.addr,e)}function Wv(i,t){let e=Uo(t,this.size,3);i.uniform3fv(this.addr,e)}function Xv(i,t){let e=Uo(t,this.size,4);i.uniform4fv(this.addr,e)}function qv(i,t){let e=Uo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Yv(i,t){let e=Uo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $v(i,t){let e=Uo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zv(i,t){i.uniform1iv(this.addr,t)}function jv(i,t){i.uniform2iv(this.addr,t)}function Kv(i,t){i.uniform3iv(this.addr,t)}function Jv(i,t){i.uniform4iv(this.addr,t)}function Qv(i,t){i.uniform1uiv(this.addr,t)}function t2(i,t){i.uniform2uiv(this.addr,t)}function e2(i,t){i.uniform3uiv(this.addr,t)}function n2(i,t){i.uniform4uiv(this.addr,t)}function i2(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Nh(S0):o=w0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function s2(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||R0,r[o])}function r2(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Nh(E0):o=A0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function o2(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||T0,r[o])}function a2(i){switch(i){case 5126:return Gv;case 35664:return Vv;case 35665:return Wv;case 35666:return Xv;case 35674:return qv;case 35675:return Yv;case 35676:return $v;case 5124:case 35670:return Zv;case 35667:case 35671:return jv;case 35668:case 35672:return Kv;case 35669:case 35673:return Jv;case 5125:return Qv;case 36294:return t2;case 36295:return e2;case 36296:return n2;case 35678:case 36198:case 36298:case 36306:case 35682:return i2;case 35679:case 36299:case 36307:return s2;case 35680:case 36300:case 36308:case 36293:return r2;case 36289:case 36303:case 36311:case 36292:return o2}}var Of=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Hv(e.type)}},Ff=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a2(e.type)}},Bf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Df=/(\w+)(\])?(\[|\.)?/g;function a0(i,t){i.seq.push(t),i.map[t.id]=t}function l2(i,t,e){let n=i.name,s=n.length;for(Df.lastIndex=0;;){let r=Df.exec(n),o=Df.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){a0(e,c===void 0?new Of(l,i,t):new Ff(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new Bf(l),a0(e,u)),e=u}}}var Do=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);l2(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function l0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var c2=37297,h2=0;function u2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var c0=new Oe;function f2(i){Ye._getMatrix(c0,Ye.workingColorSpace,i);let t=`mat3( ${c0.elements.map(e=>e.toFixed(4))} )`;switch(Ye.getTransfer(i)){case da:return[t,"LinearTransferOETF"];case on:return[t,"sRGBTransferOETF"];default:return Ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function h0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+u2(i.getShaderSource(t),l)}else return r}function d2(i,t){let e=f2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var p2={[rf]:"Linear",[of]:"Reinhard",[af]:"Cineon",[lf]:"ACESFilmic",[hf]:"AgX",[uf]:"Neutral",[cf]:"Custom"};function m2(i,t){let e=p2[t];return e===void 0?(Ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ah=new ot;function g2(){Ye.getLuminanceCoefficients(Ah);let i=Ah.x.toFixed(4),t=Ah.y.toFixed(4),e=Ah.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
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
#define LOW_PRECISION`),t}var S2={[Ar]:"SHADOWMAP_TYPE_PCF",[Po]:"SHADOWMAP_TYPE_VSM"};function E2(i){return S2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var T2={[ir]:"ENVMAP_MODE_REFRACTION"};function R2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":T2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var A2={[sf]:"ENVMAP_BLENDING_MULTIPLY",[Ap]:"ENVMAP_BLENDING_MIX",[Cp]:"ENVMAP_BLENDING_ADD"};function C2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":A2[i.combine]||"ENVMAP_BLENDING_NONE"}function P2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=E2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=R2(e),u=C2(e),f=x2(e),p=y2(r),d=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(tl).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(tl).join(`
`),m.length>0&&(m+=`
`)):(_=[p0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tl).join(`
`),m=[p0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ps?"#define TONE_MAPPING":"",e.toneMapping!==ps?Le.tonemapping_pars_fragment:"",e.toneMapping!==ps?m2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,d2("linearToOutputTexel",e.outputColorSpace),g2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tl).join(`
`)),o=kf(o),o=u0(o,e),o=f0(o,e),l=kf(l),l=u0(l,e),l=f0(l,e),o=d0(o),l=d0(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+o,R=g+m+l,v=l0(s,s.VERTEX_SHADER,y),A=l0(s,s.FRAGMENT_SHADER,R);s.attachShader(d,v),s.attachShader(d,A),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function S(b){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(d)||"",H=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(A)||"",k=C.trim(),P=H.trim(),I=F.trim(),N=!0,O=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,v,A);else{let T=h0(s,v,"vertex"),G=h0(s,A,"fragment");Re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+k+`
`+T+`
`+G)}else k!==""?Ae("WebGLProgram: Program Info Log:",k):(P===""||I==="")&&(O=!1);O&&(b.diagnostics={runnable:N,programLog:k,vertexShader:{log:P,prefix:_},fragmentShader:{log:I,prefix:m}})}s.deleteShader(v),s.deleteShader(A),x=new Do(s,d),M=_2(s,d)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let j=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return j===!1&&(j=s.getProgramParameter(d,c2)),j},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h2++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=A,this}var I2=0,zf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hf(t),e.set(t,n)),n}},Hf=class{constructor(t){this.id=I2++,this.code=t,this.usedTimes=0}};function L2(i){return i===sr||i===Za||i===ja}function D2(i,t,e,n,s,r){let o=new go,l=new zf,a=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return a.add(x),x===0?"uv":`uv${x}`}function d(x,M,j,b,C,H){let F=b.fog,k=C.geometry,P=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=t.get(x.envMap||P,I),O=f[x.type],T=n.precision;x.precision!==null&&(T=n.getMaxPrecision(x.precision),T!==x.precision&&Ae("WebGLProgram.getParameters:",x.precision,"not supported, using",T,"instead."));let G=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,$=G!==void 0?G.length:0,E=0;k.morphAttributes.position!==void 0&&(E=1),k.morphAttributes.normal!==void 0&&(E=2),k.morphAttributes.color!==void 0&&(E=3);let L,U,W,z;if(O){let Yt=ys[O];L=Yt.vertexShader,U=Yt.fragmentShader}else{L=x.vertexShader,U=x.fragmentShader;let Yt=l.getVertexShaderStage(x),Kt=l.getFragmentShaderStage(x);l.update(x,Yt,Kt),W=Yt.id,z=Kt.id}let Y=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),ht=C.isInstancedMesh===!0,mt=C.isBatchedMesh===!0,pt=!!x.map,vt=!!x.matcap,ut=!!N,X=ut&&N.isPMREMTexture===!0,q=!!x.aoMap,B=!!x.lightMap,V=!!x.bumpMap&&x.wireframe===!1,nt=!!x.normalMap,Z=!!x.displacementMap,J=!!x.emissiveMap,ct=!!x.metalnessMap,yt=!!x.roughnessMap,dt=x.anisotropy>0,K=x.clearcoat>0,zt=x.diffuseRoughness>0,Bt=x.dispersion>0,Ht=x.retroreflectivity>0,Dt=x.iridescence>0,$t=x.sheen>0,Zt=x.transmission>0,ne=dt&&!!x.anisotropyMap,D=K&&!!x.clearcoatMap,w=K&&!!x.clearcoatNormalMap,at=K&&!!x.clearcoatRoughnessMap,st=zt&&!!x.diffuseRoughnessMap,et=Dt&&!!x.iridescenceMap,ft=Dt&&!!x.iridescenceThicknessMap,bt=$t&&!!x.sheenColorMap,lt=$t&&!!x.sheenRoughnessMap,gt=!!x.specularMap,Et=!!x.specularColorMap,qt=!!x.specularIntensityMap,rt=Zt&&!!x.transmissionMap,xt=Zt&&!!x.thicknessMap,St=!!x.gradientMap,Gt=!!x.alphaMap,kt=x.alphaTest>0,jt=!!x.alphaHash,Qt=!!x.extensions,Nt=ps;x.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Nt=i.toneMapping);let Ct=X?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Ut={shaderID:O,shaderType:x.type,shaderName:x.name,vertexShader:L,fragmentShader:U,defines:x.defines,customVertexShaderID:W,customFragmentShaderID:z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:T,batching:mt,batchingColor:mt&&C._colorsTexture!==null,instancing:ht,instancingColor:ht&&C.instanceColor!==null,instancingMorph:ht&&C.morphTexture!==null,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:pt,matcap:vt,envMap:ut,envMapMode:ut&&N.mapping,envMapPMREM:X,envMapMaxLod:X?Ct.length-1:null,envMapSize:X?Ct[0].width:null,aoMap:q,lightMap:B,bumpMap:V,normalMap:nt,displacementMap:Z,emissiveMap:J,normalMapObjectSpace:nt&&x.normalMapType===Lp,normalMapTangentSpace:nt&&x.normalMapType===Ka,packedNormalMap:nt&&x.normalMapType===Ka&&L2(x.normalMap.format),metalnessMap:ct,roughnessMap:yt,anisotropy:dt,anisotropyMap:ne,clearcoat:K,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:at,diffuseRoughness:zt,diffuseRoughnessMap:st,dispersion:Bt,retroreflection:Ht,iridescence:Dt,iridescenceMap:et,iridescenceThicknessMap:ft,sheen:$t,sheenColorMap:bt,sheenRoughnessMap:lt,specularMap:gt,specularColorMap:Et,specularIntensityMap:qt,transmission:Zt,transmissionMap:rt,thicknessMap:xt,gradientMap:St,opaque:x.transparent===!1&&x.blending===Io&&x.alphaToCoverage===!1,alphaMap:Gt,alphaTest:kt,alphaHash:jt,combine:x.combine,mapUv:pt&&p(x.map.channel),aoMapUv:q&&p(x.aoMap.channel),lightMapUv:B&&p(x.lightMap.channel),bumpMapUv:V&&p(x.bumpMap.channel),normalMapUv:nt&&p(x.normalMap.channel),displacementMapUv:Z&&p(x.displacementMap.channel),emissiveMapUv:J&&p(x.emissiveMap.channel),metalnessMapUv:ct&&p(x.metalnessMap.channel),roughnessMapUv:yt&&p(x.roughnessMap.channel),anisotropyMapUv:ne&&p(x.anisotropyMap.channel),clearcoatMapUv:D&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:lt&&p(x.sheenRoughnessMap.channel),specularMapUv:gt&&p(x.specularMap.channel),specularColorMapUv:Et&&p(x.specularColorMap.channel),specularIntensityMapUv:qt&&p(x.specularIntensityMap.channel),transmissionMapUv:rt&&p(x.transmissionMap.channel),thicknessMapUv:xt&&p(x.thicknessMap.channel),alphaMapUv:Gt&&p(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(nt||dt),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!k.attributes.uv&&(pt||Gt),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&nt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:tt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:E,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Yt=>Yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:pt&&x.map.isVideoTexture===!0&&Ye.getTransfer(x.map.colorSpace)===on,decodeVideoTextureEmissive:J&&x.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(x.emissiveMap.colorSpace)===on,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Se,flipSided:x.side===Kn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&x.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ut.vertexUv1s=a.has(1),Ut.vertexUv2s=a.has(2),Ut.vertexUv3s=a.has(3),a.clear(),Ut}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let j in x.defines)M.push(j),M.push(x.defines[j]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let M=f[x.type],j;if(M){let b=ys[M];j=Zp.clone(b.uniforms)}else j=x.uniforms;return j}function R(x,M){let j=h.get(M);return j!==void 0?++j.usedTimes:(j=new P2(i,M,x,s),c.push(j),h.set(M,j)),j}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){l.remove(x)}function S(){l.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:y,acquireProgram:R,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:S}}function N2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function U2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function m0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function g0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,d,_,m,g){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:p,material:d,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},i[t]=y):(y.id=f.id,y.object=f,y.geometry=p,y.material=d,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function a(f,p,d,_,m,g,y){y.reversedDepth===!0&&(m=-m);let R=l(f,p,d,_,m,g);d.transmission>0?n.push(R):d.transparent===!0?s.push(R):e.push(R)}function c(f,p,d,_,m,g){let y=l(f,p,d,_,m,g);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,p){e.length>1&&e.sort(f||U2),n.length>1&&n.sort(p||m0),s.length>1&&s.sort(p||m0)}function u(){for(let f=t,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function O2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new g0,i.set(n,[o])):s>=r.length?(o=new g0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function F2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new ot,color:new oe};break;case"SpotLight":e={position:new ot,direction:new ot,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ot,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ot,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return i[t.id]=e,e}}}function B2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var k2=0;function z2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function H2(i){let t=new F2,e=B2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ot,r=new Fe,o=new Fe;function l(c){let h=0,u=0,f=0,p=0,d=0,_=0,m=0,g=0,y=0,R=0,v=0,A=0,S=0,x=0,M=0,j=0;c.sort(z2);for(let C=0,H=c.length;C<H;C++){let F=c[C],k=F.color,P=F.intensity,I=F.distance,N=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===sr?N=F.shadow.map.texture:N=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=k.r*P,u+=k.g*P,f+=k.b*P;else if(F.isSunLight){let O=t.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let T=F.shadow,G=e.get(F);G.shadowIntensity=T.intensity,G.shadowBias=T.bias,G.shadowNormalBias=T.normalBias,G.shadowRadius=T.radius,G.shadowMapSize.copy(T.mapSize).multiply(T.getFrameExtents()),n.sunShadow[d]=G,n.sunShadowMap[d]=N;let $=T.getViewportCount();for(let E=0;E<$;E++)n.sunShadowMatrix[_+E]=T.getMatrix(E),n.sunShadowCascade[_+E]=T._cascadeData[E];_+=$,d++}n.sun[p]=O,p++}else if(F.isDirectionalLight){let O=t.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let T=F.shadow,G=e.get(F);G.shadowIntensity=T.intensity,G.shadowBias=T.bias,G.shadowNormalBias=T.normalBias,G.shadowRadius=T.radius,G.shadowMapSize=T.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=F.shadow.matrix,A++}n.directional[m]=O,m++}else if(F.isSpotLight){let O=t.get(F);O.position.setFromMatrixPosition(F.matrixWorld),O.color.copy(k).multiplyScalar(P),O.distance=I,O.coneCos=Math.cos(F.angle),O.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),O.decay=F.decay,n.spot[y]=O;let T=F.shadow;if(F.map&&(n.spotLightMap[M]=F.map,M++,T.updateMatrices(F),F.castShadow&&j++),n.spotLightMatrix[y]=T.matrix,F.castShadow){let G=e.get(F);G.shadowIntensity=T.intensity,G.shadowBias=T.bias,G.shadowNormalBias=T.normalBias,G.shadowRadius=T.radius,G.shadowMapSize=T.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=N,x++}y++}else if(F.isRectAreaLight){let O=t.get(F);O.color.copy(k).multiplyScalar(P),O.halfWidth.set(F.width*.5,0,0),O.halfHeight.set(0,F.height*.5,0),n.rectArea[R]=O,R++}else if(F.isPointLight){let O=t.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),O.distance=F.distance,O.decay=F.decay,F.castShadow){let T=F.shadow,G=e.get(F);G.shadowIntensity=T.intensity,G.shadowBias=T.bias,G.shadowNormalBias=T.normalBias,G.shadowRadius=T.radius,G.shadowMapSize=T.mapSize,G.shadowCameraNear=T.camera.near,G.shadowCameraFar=T.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=F.shadow.matrix,S++}n.point[g]=O,g++}else if(F.isHemisphereLight){let O=t.get(F);O.skyColor.copy(F.color).multiplyScalar(P),O.groundColor.copy(F.groundColor).multiplyScalar(P),n.hemi[v]=O,v++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let b=n.hash;(b.sunLength!==p||b.directionalLength!==m||b.pointLength!==g||b.spotLength!==y||b.rectAreaLength!==R||b.hemiLength!==v||b.numSunShadows!==d||b.numDirectionalShadows!==A||b.numPointShadows!==S||b.numSpotShadows!==x||b.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=R,n.point.length=g,n.hemi.length=v,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-j,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=j,b.sunLength=p,b.directionalLength=m,b.pointLength=g,b.spotLength=y,b.rectAreaLength=R,b.hemiLength=v,b.numSunShadows=d,b.numDirectionalShadows=A,b.numPointShadows=S,b.numSpotShadows=x,b.numSpotMaps=M,n.version=k2++)}function a(c,h){let u=0,f=0,p=0,d=0,_=0,m=0,g=h.matrixWorldInverse;for(let y=0,R=c.length;y<R;y++){let v=c[y];if(v.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(v.isSpotLight){let A=n.spot[d];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),p++}else if(v.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:l,setupView:a,state:n}}function x0(i){let t=new H2(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function a(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function G2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new x0(i),t.set(s,[l])):r>=o.length?(l=new x0(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var V2=`void main() {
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
}`,X2=[new ot(1,0,0),new ot(-1,0,0),new ot(0,1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1)],q2=[new ot(0,-1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1),new ot(0,-1,0),new ot(0,-1,0)],y0=new Fe,Qa=new ot,Nf=new ot;function Y2(i,t,e){let n=new $s,s=new It,r=new It,o=new tn,l=new Sc,a=new Ec,c={},h=e.maxTextureSize,u={[nr]:Kn,[Kn]:nr,[Se]:Se},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:V2,fragmentShader:W2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new Be;d.setAttribute("position",new yi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new He(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ar;let g=this.type;this.render=function(S,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===pp&&(Ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ar);let j=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Os),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let F=g!==this.type;F&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(P=>P.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,P=S.length;k<P;k++){let I=S[k],N=I.shadow;if(N===void 0){Ae("WebGLShadowMap:",I,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let O=N.getFrameExtents();s.multiply(O),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,N.mapSize.y=r.y));let T=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=T,N.map===null||F===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Po){if(I.isPointLight){Ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new ri(s.x,s.y,{format:sr,type:Ji,minFilter:bn,magFilter:bn,generateMipmaps:!1}),N.map.texture.name=I.name+".shadowMap",N.map.depthTexture=new Ls(s.x,s.y,pi),N.map.depthTexture.name=I.name+".shadowMapDepth",N.map.depthTexture.format=us,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=fn,N.map.depthTexture.magFilter=fn}else I.isPointLight?(N.map=new el(s.x),N.map.depthTexture=new ba(s.x,Ki)):(N.map=new ri(s.x,s.y),N.map.depthTexture=new Ls(s.x,s.y,Ki)),N.map.depthTexture.name=I.name+".shadowMap",N.map.depthTexture.format=us,this.type===Ar?(N.map.depthTexture.compareFunction=T?bf:vf,N.map.depthTexture.minFilter=bn,N.map.depthTexture.magFilter=bn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=fn,N.map.depthTexture.magFilter=fn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let G=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();I.isPointLight!==!0&&N.updateMatrices(I,M);let $=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:M.layers;for(let E=0;E<G;E++){let L=N.getCamera(E);if(I.isPointLight){let U=N.camera,W=N.matrix,z=I.distance||U.far;z!==U.far&&(U.far=z,U.updateProjectionMatrix()),Qa.setFromMatrixPosition(I.matrixWorld),U.position.copy(Qa),Nf.copy(U.position),Nf.add(X2[E]),U.up.copy(q2[E]),U.lookAt(Nf),U.updateMatrixWorld(),W.makeTranslation(-Qa.x,-Qa.y,-Qa.z),y0.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),N._frustum.setFromProjectionMatrix(y0,U.coordinateSystem,U.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,E),i.clear();else{E===0&&(i.setRenderTarget(N.map),i.clear());let U=N.getViewport(E);o.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),H.viewport(o)}n=N.getFrustum(E),v(x,M,L,I,$,this.type)}N.isPointLightShadow!==!0&&this.type===Po&&y(N,M),N.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(j,b,C)};function y(S,x){let M=t.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new ri(s.x,s.y,{format:sr,type:Ji}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,M,f,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,M,p,_,null)}function R(S,x,M,j){let b=null,C=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)b=C;else if(b=M.isPointLight===!0?a:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let H=b.uuid,F=x.uuid,k=c[H];k===void 0&&(k={},c[H]=k);let P=k[F];P===void 0&&(P=b.clone(),k[F]=P,x.addEventListener("dispose",A)),b=P}if(b.visible=x.visible,b.wireframe=x.wireframe,j===Po?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:u[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let H=i.properties.get(b);H.light=M}return b}function v(S,x,M,j,b,C){if(S.visible===!1)return;if(S.layers.test(b)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Po)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let k=t.update(S),P=S.material;if(Array.isArray(P)){let I=k.groups;for(let N=0,O=I.length;N<O;N++){let T=I[N],G=P[T.materialIndex];if(G&&G.visible){let $=R(S,G,j,C);S.onBeforeShadow(i,S,x,M,k,$,T),i.renderBufferDirect(M,null,k,$,S,T),S.onAfterShadow(i,S,x,M,k,$,T)}}}else if(P.visible){let I=R(S,P,j,C);S.onBeforeShadow(i,S,x,M,k,I,null),i.renderBufferDirect(M,null,k,I,S,null),S.onAfterShadow(i,S,x,M,k,I,null)}}let F=S.children;for(let k=0,P=F.length;k<P;k++)v(F[k],x,M,j,b,C)}function A(S){S.target.removeEventListener("dispose",A);for(let M in c){let j=c[M],b=S.target.uuid;b in j&&(j[b].dispose(),delete j[b])}}}function $2(i,t){function e(){let rt=!1,xt=new tn,St=null,Gt=new tn(0,0,0,0);return{setMask:function(kt){St!==kt&&!rt&&(i.colorMask(kt,kt,kt,kt),St=kt)},setLocked:function(kt){rt=kt},setClear:function(kt,jt,Qt,Nt,Ct){Ct===!0&&(kt*=Nt,jt*=Nt,Qt*=Nt),xt.set(kt,jt,Qt,Nt),Gt.equals(xt)===!1&&(i.clearColor(kt,jt,Qt,Nt),Gt.copy(xt))},reset:function(){rt=!1,St=null,Gt.set(-1,0,0,0)}}}function n(){let rt=!1,xt=!1,St=null,Gt=null,kt=null;return{setReversed:function(jt){if(xt!==jt){let Qt=t.get("EXT_clip_control");jt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),xt=jt;let Nt=kt;kt=null,this.setClear(Nt)}},getReversed:function(){return xt},setTest:function(jt){jt?tt(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(jt){St!==jt&&!rt&&(i.depthMask(jt),St=jt)},setFunc:function(jt){if(xt&&(jt=Gp[jt]),Gt!==jt){switch(jt){case ic:i.depthFunc(i.NEVER);break;case sc:i.depthFunc(i.ALWAYS);break;case rc:i.depthFunc(i.LESS);break;case ho:i.depthFunc(i.LEQUAL);break;case oc:i.depthFunc(i.EQUAL);break;case ac:i.depthFunc(i.GEQUAL);break;case lc:i.depthFunc(i.GREATER);break;case cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Gt=jt}},setLocked:function(jt){rt=jt},setClear:function(jt){kt!==jt&&(kt=jt,xt&&(jt=1-jt),i.clearDepth(jt))},reset:function(){rt=!1,St=null,Gt=null,kt=null,xt=!1}}}function s(){let rt=!1,xt=null,St=null,Gt=null,kt=null,jt=null,Qt=null,Nt=null,Ct=null;return{setTest:function(Ut){rt||(Ut?tt(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(Ut){xt!==Ut&&!rt&&(i.stencilMask(Ut),xt=Ut)},setFunc:function(Ut,Yt,Kt){(St!==Ut||Gt!==Yt||kt!==Kt)&&(i.stencilFunc(Ut,Yt,Kt),St=Ut,Gt=Yt,kt=Kt)},setOp:function(Ut,Yt,Kt){(jt!==Ut||Qt!==Yt||Nt!==Kt)&&(i.stencilOp(Ut,Yt,Kt),jt=Ut,Qt=Yt,Nt=Kt)},setLocked:function(Ut){rt=Ut},setClear:function(Ut){Ct!==Ut&&(i.clearStencil(Ut),Ct=Ut)},reset:function(){rt=!1,xt=null,St=null,Gt=null,kt=null,jt=null,Qt=null,Nt=null,Ct=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],_=null,m=!1,g=null,y=null,R=null,v=null,A=null,S=null,x=null,M=new oe(0,0,0),j=0,b=!1,C=null,H=null,F=null,k=null,P=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,O=0,T=i.getParameter(i.VERSION);T.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(T)[1]),N=O>=1):T.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),N=O>=2);let G=null,$={},E=i.getParameter(i.SCISSOR_BOX),L=i.getParameter(i.VIEWPORT),U=new tn().fromArray(E),W=new tn().fromArray(L);function z(rt,xt,St,Gt){let kt=new Uint8Array(4),jt=i.createTexture();i.bindTexture(rt,jt),i.texParameteri(rt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(rt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<St;Qt++)rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,Gt,0,i.RGBA,i.UNSIGNED_BYTE,kt):i.texImage2D(xt+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,kt);return jt}let Y={};Y[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),tt(i.DEPTH_TEST),o.setFunc(ho),nt(!1),Z(Ju),tt(i.CULL_FACE),B(Os);function tt(rt){h[rt]!==!0&&(i.enable(rt),h[rt]=!0)}function ht(rt){h[rt]!==!1&&(i.disable(rt),h[rt]=!1)}function mt(rt,xt){return rt===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===xt&&f[i.READ_FRAMEBUFFER]===xt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,xt),f[i.DRAW_FRAMEBUFFER]=xt,f[i.READ_FRAMEBUFFER]=xt,!0):f[rt]===xt?!1:(i.bindFramebuffer(rt,xt),f[rt]=xt,!0)}function pt(rt){return rt===i.FRAMEBUFFER&&(rt=i.DRAW_FRAMEBUFFER),f[rt]||null}function vt(rt,xt){let St=d,Gt=!1;if(rt){St=p.get(xt),St===void 0&&(St=[],p.set(xt,St));let kt=rt.textures;if(St.length!==kt.length||St[0]!==i.COLOR_ATTACHMENT0){for(let jt=0,Qt=kt.length;jt<Qt;jt++)St[jt]=i.COLOR_ATTACHMENT0+jt;St.length=kt.length,Gt=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,Gt=!0);Gt&&i.drawBuffers(St)}function ut(rt){return _!==rt?(i.useProgram(rt),_=rt,!0):!1}let X={[Cr]:i.FUNC_ADD,[mp]:i.FUNC_SUBTRACT,[gp]:i.FUNC_REVERSE_SUBTRACT};X[xp]=i.MIN,X[yp]=i.MAX;let q={[Bc]:i.ZERO,[kc]:i.ONE,[_p]:i.SRC_COLOR,[ef]:i.SRC_ALPHA,[Ep]:i.SRC_ALPHA_SATURATE,[wp]:i.DST_COLOR,[bp]:i.DST_ALPHA,[vp]:i.ONE_MINUS_SRC_COLOR,[nf]:i.ONE_MINUS_SRC_ALPHA,[Sp]:i.ONE_MINUS_DST_COLOR,[Mp]:i.ONE_MINUS_DST_ALPHA,[Tp]:i.CONSTANT_COLOR,[Rp]:i.ONE_MINUS_CONSTANT_COLOR,[zc]:i.CONSTANT_ALPHA,[Hc]:i.ONE_MINUS_CONSTANT_ALPHA};function B(rt,xt,St,Gt,kt,jt,Qt,Nt,Ct,Ut){if(rt===Os){m===!0&&(ht(i.BLEND),m=!1);return}if(m===!1&&(tt(i.BLEND),m=!0),rt!==Fc){if(rt!==g||Ut!==b){if((y!==Cr||A!==Cr)&&(i.blendEquation(i.FUNC_ADD),y=Cr,A=Cr),Ut)switch(rt){case Io:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ds:i.blendFunc(i.ONE,i.ONE);break;case Qu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Re("WebGLState: Invalid blending: ",rt);break}else switch(rt){case Io:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qu:Re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tf:Re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Re("WebGLState: Invalid blending: ",rt);break}R=null,v=null,S=null,x=null,M.set(0,0,0),j=0,g=rt,b=Ut}return}kt=kt||xt,jt=jt||St,Qt=Qt||Gt,(xt!==y||kt!==A)&&(i.blendEquationSeparate(X[xt],X[kt]),y=xt,A=kt),(St!==R||Gt!==v||jt!==S||Qt!==x)&&(i.blendFuncSeparate(q[St],q[Gt],q[jt],q[Qt]),R=St,v=Gt,S=jt,x=Qt),(Nt.equals(M)===!1||Ct!==j)&&(i.blendColor(Nt.r,Nt.g,Nt.b,Ct),M.copy(Nt),j=Ct),g=rt,b=!1}function V(rt,xt){rt.side===Se?ht(i.CULL_FACE):tt(i.CULL_FACE);let St=rt.side===Kn;xt&&(St=!St),nt(St),rt.blending===Io&&rt.transparent===!1?B(Os):B(rt.blending,rt.blendEquation,rt.blendSrc,rt.blendDst,rt.blendEquationAlpha,rt.blendSrcAlpha,rt.blendDstAlpha,rt.blendColor,rt.blendAlpha,rt.premultipliedAlpha),o.setFunc(rt.depthFunc),o.setTest(rt.depthTest),o.setMask(rt.depthWrite),r.setMask(rt.colorWrite);let Gt=rt.stencilWrite;l.setTest(Gt),Gt&&(l.setMask(rt.stencilWriteMask),l.setFunc(rt.stencilFunc,rt.stencilRef,rt.stencilFuncMask),l.setOp(rt.stencilFail,rt.stencilZFail,rt.stencilZPass)),ct(rt.polygonOffset,rt.polygonOffsetFactor,rt.polygonOffsetUnits),rt.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(rt){C!==rt&&(rt?i.frontFace(i.CW):i.frontFace(i.CCW),C=rt)}function Z(rt){rt!==fp?(tt(i.CULL_FACE),rt!==H&&(rt===Ju?i.cullFace(i.BACK):rt===dp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),H=rt}function J(rt){rt!==F&&(N&&i.lineWidth(rt),F=rt)}function ct(rt,xt,St){rt?(tt(i.POLYGON_OFFSET_FILL),(k!==xt||P!==St)&&(k=xt,P=St,o.getReversed()&&(xt=-xt,St=-St),i.polygonOffset(xt,St))):ht(i.POLYGON_OFFSET_FILL)}function yt(rt){rt?tt(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function dt(rt){rt===void 0&&(rt=i.TEXTURE0+I-1),G!==rt&&(i.activeTexture(rt),G=rt)}function K(rt,xt,St){St===void 0&&(G===null?St=i.TEXTURE0+I-1:St=G);let Gt=$[St];Gt===void 0&&(Gt={type:void 0,texture:void 0},$[St]=Gt),(Gt.type!==rt||Gt.texture!==xt)&&(G!==St&&(i.activeTexture(St),G=St),i.bindTexture(rt,xt||Y[rt]),Gt.type=rt,Gt.texture=xt)}function zt(){let rt=$[G];rt!==void 0&&rt.type!==void 0&&(i.bindTexture(rt.type,null),rt.type=void 0,rt.texture=void 0)}function Bt(){try{i.compressedTexImage2D(...arguments)}catch(rt){Re("WebGLState:",rt)}}function Ht(){try{i.compressedTexImage3D(...arguments)}catch(rt){Re("WebGLState:",rt)}}function Dt(){try{i.texSubImage2D(...arguments)}catch(rt){Re("WebGLState:",rt)}}function $t(){try{i.texSubImage3D(...arguments)}catch(rt){Re("WebGLState:",rt)}}function Zt(){try{i.compressedTexSubImage2D(...arguments)}catch(rt){Re("WebGLState:",rt)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(rt){Re("WebGLState:",rt)}}function D(){try{i.texStorage2D(...arguments)}catch(rt){Re("WebGLState:",rt)}}function w(){try{i.texStorage3D(...arguments)}catch(rt){Re("WebGLState:",rt)}}function at(){try{i.texImage2D(...arguments)}catch(rt){Re("WebGLState:",rt)}}function st(){try{i.texImage3D(...arguments)}catch(rt){Re("WebGLState:",rt)}}function et(rt){return u[rt]!==void 0?u[rt]:i.getParameter(rt)}function ft(rt,xt){u[rt]!==xt&&(i.pixelStorei(rt,xt),u[rt]=xt)}function bt(rt){U.equals(rt)===!1&&(i.scissor(rt.x,rt.y,rt.z,rt.w),U.copy(rt))}function lt(rt){W.equals(rt)===!1&&(i.viewport(rt.x,rt.y,rt.z,rt.w),W.copy(rt))}function gt(rt,xt){let St=c.get(xt);St===void 0&&(St=new WeakMap,c.set(xt,St));let Gt=St.get(rt);Gt===void 0&&(Gt=i.getUniformBlockIndex(xt,rt.name),i.uniformBlockBinding(xt,Gt,Gt),St.set(rt,Gt))}function Et(rt,xt,St){let kt=c.get(xt).get(rt);a[kt]!==St&&(i.bindBufferBase(i.UNIFORM_BUFFER,kt,St),a[kt]=St)}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},G=null,$={},f={},a={},p=new WeakMap,d=[],_=null,m=!1,g=null,y=null,R=null,v=null,A=null,S=null,x=null,M=new oe(0,0,0),j=0,b=!1,C=null,H=null,F=null,k=null,P=null,U.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:tt,disable:ht,bindFramebuffer:mt,getBoundFramebuffer:pt,drawBuffers:vt,useProgram:ut,setBlending:B,setMaterial:V,setFlipSided:nt,setCullFace:Z,setLineWidth:J,setPolygonOffset:ct,setScissorTest:yt,activeTexture:dt,bindTexture:K,unbindTexture:zt,compressedTexImage2D:Bt,compressedTexImage3D:Ht,texImage2D:at,texImage3D:st,pixelStorei:ft,getParameter:et,updateUBOMapping:gt,uniformBlockBinding:Et,texStorage2D:D,texStorage3D:w,texSubImage2D:Dt,texSubImage3D:$t,compressedTexSubImage2D:Zt,compressedTexSubImage3D:ne,scissor:bt,viewport:lt,reset:qt}}function Z2(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,_=new FinalizationRegistry(D=>d.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return m?new OffscreenCanvas(D,w):fo("canvas")}function y(D,w,at){let st=1,et=ne(D);if((et.width>at||et.height>at)&&(st=at/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ft=Math.floor(st*et.width),bt=Math.floor(st*et.height);f===void 0&&(f=g(ft,bt));let lt=w?g(ft,bt):f;return lt.width=ft,lt.height=bt,lt.getContext("2d").drawImage(D,0,0,ft,bt),Ae("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ft+"x"+bt+")."),lt}else return"data"in D&&Ae("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),D;return D}function R(D){return D.type===pi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function v(D){i.generateMipmap(D)}function A(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(D,w,at,st,et,ft=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let bt;st&&(bt=t.get("EXT_texture_norm16"),bt||Ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=w;if(w===i.RED&&(at===i.FLOAT&&(lt=i.R32F),at===i.HALF_FLOAT&&(lt=i.R16F),at===i.UNSIGNED_BYTE&&(lt=i.R8),at===i.UNSIGNED_SHORT&&bt&&(lt=bt.R16_EXT),at===i.SHORT&&bt&&(lt=bt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(lt=i.R8UI),at===i.UNSIGNED_SHORT&&(lt=i.R16UI),at===i.UNSIGNED_INT&&(lt=i.R32UI),at===i.BYTE&&(lt=i.R8I),at===i.SHORT&&(lt=i.R16I),at===i.INT&&(lt=i.R32I)),w===i.RG&&(at===i.FLOAT&&(lt=i.RG32F),at===i.HALF_FLOAT&&(lt=i.RG16F),at===i.UNSIGNED_BYTE&&(lt=i.RG8),at===i.UNSIGNED_SHORT&&bt&&(lt=bt.RG16_EXT),at===i.SHORT&&bt&&(lt=bt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(lt=i.RG8UI),at===i.UNSIGNED_SHORT&&(lt=i.RG16UI),at===i.UNSIGNED_INT&&(lt=i.RG32UI),at===i.BYTE&&(lt=i.RG8I),at===i.SHORT&&(lt=i.RG16I),at===i.INT&&(lt=i.RG32I)),w===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),at===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),at===i.UNSIGNED_INT&&(lt=i.RGB32UI),at===i.BYTE&&(lt=i.RGB8I),at===i.SHORT&&(lt=i.RGB16I),at===i.INT&&(lt=i.RGB32I)),w===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),at===i.UNSIGNED_INT&&(lt=i.RGBA32UI),at===i.BYTE&&(lt=i.RGBA8I),at===i.SHORT&&(lt=i.RGBA16I),at===i.INT&&(lt=i.RGBA32I)),w===i.RGB&&(at===i.UNSIGNED_SHORT&&bt&&(lt=bt.RGB16_EXT),at===i.SHORT&&bt&&(lt=bt.RGB16_SNORM_EXT),at===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),at===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),w===i.RGBA){let gt=ft?da:Ye.getTransfer(et);at===i.FLOAT&&(lt=i.RGBA32F),at===i.HALF_FLOAT&&(lt=i.RGBA16F),at===i.UNSIGNED_BYTE&&(lt=gt===on?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT&&bt&&(lt=bt.RGBA16_EXT),at===i.SHORT&&bt&&(lt=bt.RGBA16_SNORM_EXT),at===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function x(D,w){let at;return D?w===null||w===Ki||w===Pr?at=i.DEPTH24_STENCIL8:w===pi?at=i.DEPTH32F_STENCIL8:w===Lo&&(at=i.DEPTH24_STENCIL8,Ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ki||w===Pr?at=i.DEPTH_COMPONENT24:w===pi?at=i.DEPTH_COMPONENT32F:w===Lo&&(at=i.DEPTH_COMPONENT16),at}function M(D,w){return R(D)===!0||D.isFramebufferTexture&&D.minFilter!==fn&&D.minFilter!==bn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function j(D){let w=new WeakRef(D);n.get(D).__ref=w,d.add(w),_.register(D,w,w)}function b(D){let w=n.get(D).__ref;w!==void 0&&(d.delete(w),_.unregister(w))}function C(D){F(D.target)}function H(D){k(D.target)}function F(D){D.removeEventListener("dispose",C),b(D),I(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function k(D){D.removeEventListener("dispose",H),b(D),O(D)}function P(){for(let D of d){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?k(w):F(w))}d.clear(),u.clear()}function I(D){let w=n.get(D);if(w.__webglInit===void 0)return;let at=D.source,st=p.get(at);if(st){let et=st[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&N(D),Object.keys(st).length===0&&p.delete(at)}n.remove(D)}function N(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let at=D.source,st=p.get(at);delete st[w.__cacheKey],o.memory.textures--}function O(D){let w=n.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let at=D.depthTexture;if(at&&at.renderTarget===D&&F(at),D.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(w.__webglFramebuffer[et]))for(let ft=0;ft<w.__webglFramebuffer[et].length;ft++)i.deleteFramebuffer(w.__webglFramebuffer[et][ft]);else i.deleteFramebuffer(w.__webglFramebuffer[et]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[et])}else{if(Array.isArray(w.__webglFramebuffer))for(let et=0;et<w.__webglFramebuffer.length;et++)i.deleteFramebuffer(w.__webglFramebuffer[et]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let et=0;et<w.__webglColorRenderbuffer.length;et++)w.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[et]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let st=D.textures;for(let et=0,ft=st.length;et<ft;et++){let bt=n.get(st[et]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove(st[et])}n.remove(D)}let T=0;function G(){T=0}function $(){return T}function E(D){T=D}function L(){let D=T;return D>=s.maxTextures&&Ae("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),T+=1,D}function U(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function W(D,w){let at=n.get(D);if(D.isVideoTexture&&$t(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&at.__version!==D.version){let st=D.image;if(st===null)Ae("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ae("WebGLRenderer: Texture marked for update but image is incomplete");else{B(at,D,w);return}}else D.isExternalTexture&&(at.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+w)}function z(D,w){let at=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&at.__version!==D.version){B(at,D,w);return}else D.isExternalTexture&&(at.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+w)}function Y(D,w){let at=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&at.__version!==D.version){B(at,D,w);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+w)}function tt(D,w){let at=n.get(D);if(D.version>0&&at.__version!==D.version){V(at,D,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+w)}let ht={[Cn]:i.REPEAT,[ls]:i.CLAMP_TO_EDGE,[hc]:i.MIRRORED_REPEAT},mt={[fn]:i.NEAREST,[Gc]:i.NEAREST_MIPMAP_NEAREST,[df]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Pp]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},pt={[Np]:i.NEVER,[Mf]:i.ALWAYS,[Up]:i.LESS,[vf]:i.LEQUAL,[Op]:i.EQUAL,[bf]:i.GEQUAL,[Fp]:i.GREATER,[Bp]:i.NOTEQUAL};function vt(D,w){let at=w.magFilter,st=w.minFilter;if(w.type===pi&&w.format!==us&&w.format!==gs&&t.has("OES_texture_float_linear")===!1&&((at!==fn||st!==fn&&st!==Gc)&&cs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),at=fn,st=st!==fn&&st!==bn&&w.mipmaps.length>0?Gc:fn),i.texParameteri(D,i.TEXTURE_WRAP_S,ht[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ht[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ht[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,mt[at]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,mt[st]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,pt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===fn||w.minFilter!==df&&w.minFilter!==ms||w.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ut(D,w){let at=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",C),j(w));let st=w.source,et=p.get(st);et===void 0&&(et={},p.set(st,et));let ft=U(w);if(ft!==D.__cacheKey){et[ft]===void 0&&(et[ft]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,at=!0),et[ft].usedTimes++;let bt=et[D.__cacheKey];bt!==void 0&&(et[D.__cacheKey].usedTimes--,bt.usedTimes===0&&N(w)),D.__cacheKey=ft,D.__webglTexture=et[ft].texture}return at}function X(D,w,at){return Math.floor(Math.floor(D/at)/w)}function q(D,w,at,st){let ft=D.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,at,st,w.data);else{ft.sort((qt,rt)=>qt.start-rt.start);let bt=0;for(let qt=1;qt<ft.length;qt++){let rt=ft[bt],xt=ft[qt],St=rt.start+rt.count,Gt=X(xt.start,w.width,4),kt=X(rt.start,w.width,4);xt.start<=St+1&&Gt===kt&&X(xt.start+xt.count-1,w.width,4)===Gt?rt.count=Math.max(rt.count,xt.start+xt.count-rt.start):(++bt,ft[bt]=xt)}ft.length=bt+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let qt=0,rt=ft.length;qt<rt;qt++){let xt=ft[qt],St=Math.floor(xt.start/4),Gt=Math.ceil(xt.count/4),kt=St%w.width,jt=Math.floor(St/w.width),Qt=Gt,Nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(i.UNPACK_SKIP_ROWS,jt),e.texSubImage2D(i.TEXTURE_2D,0,kt,jt,Qt,Nt,at,st,w.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function B(D,w,at){let st=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(st=i.TEXTURE_3D);let et=ut(D,w),ft=w.source;e.bindTexture(st,D.__webglTexture,i.TEXTURE0+at);let bt=n.get(ft);if(ft.version!==bt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+at),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Nt=Ye.getPrimaries(Ye.workingColorSpace),Ct=w.colorSpace===Bs?null:Ye.getPrimaries(w.colorSpace),Ut=w.colorSpace===Bs||Nt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let gt=y(w.image,!1,s.maxTextureSize);gt=Zt(w,gt);let Et=r.convert(w.format,w.colorSpace),qt=r.convert(w.type),rt=S(w.internalFormat,Et,qt,w.normalized,w.colorSpace,w.isVideoTexture);vt(st,w);let xt,St=w.mipmaps,Gt=w.isVideoTexture!==!0,kt=bt.__version===void 0||et===!0,jt=ft.dataReady,Qt=M(w,gt);if(w.isDepthTexture)rt=x(w.format===gs,w.type),kt&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,rt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,rt,gt.width,gt.height,0,Et,qt,null));else if(w.isDataTexture)if(St.length>0){Gt&&kt&&e.texStorage2D(i.TEXTURE_2D,Qt,rt,St[0].width,St[0].height);for(let Nt=0,Ct=St.length;Nt<Ct;Nt++)xt=St[Nt],Gt?jt&&e.texSubImage2D(i.TEXTURE_2D,Nt,0,0,xt.width,xt.height,Et,qt,xt.data):e.texImage2D(i.TEXTURE_2D,Nt,rt,xt.width,xt.height,0,Et,qt,xt.data);w.generateMipmaps=!1}else Gt?(kt&&e.texStorage2D(i.TEXTURE_2D,Qt,rt,gt.width,gt.height),jt&&q(w,gt,Et,qt)):e.texImage2D(i.TEXTURE_2D,0,rt,gt.width,gt.height,0,Et,qt,gt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Gt&&kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,rt,St[0].width,St[0].height,gt.depth);for(let Nt=0,Ct=St.length;Nt<Ct;Nt++)if(xt=St[Nt],w.format!==Qi)if(Et!==null)if(Gt){if(jt)if(w.layerUpdates.size>0){let Ut=Lf(xt.width,xt.height,w.format,w.type);for(let Yt of w.layerUpdates){let Kt=xt.data.subarray(Yt*Ut/xt.data.BYTES_PER_ELEMENT,(Yt+1)*Ut/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Nt,0,0,Yt,xt.width,xt.height,1,Et,Kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Nt,0,0,0,xt.width,xt.height,gt.depth,Et,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Nt,rt,xt.width,xt.height,gt.depth,0,xt.data,0,0);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?jt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Nt,0,0,0,xt.width,xt.height,gt.depth,Et,qt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Nt,rt,xt.width,xt.height,gt.depth,0,Et,qt,xt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Gt&&kt&&e.texStorage2D(i.TEXTURE_2D,Qt,rt,St[0].width,St[0].height);for(let Nt=0,Ct=St.length;Nt<Ct;Nt++)xt=St[Nt],w.format!==Qi?Et!==null?Gt?jt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Nt,0,0,xt.width,xt.height,Et,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,Nt,rt,xt.width,xt.height,0,xt.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?jt&&e.texSubImage2D(i.TEXTURE_2D,Nt,0,0,xt.width,xt.height,Et,qt,xt.data):e.texImage2D(i.TEXTURE_2D,Nt,rt,xt.width,xt.height,0,Et,qt,xt.data)}else if(w.isDataArrayTexture)if(Gt){if(kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,rt,gt.width,gt.height,gt.depth),jt)if(w.layerUpdates.size>0){let Nt=Lf(gt.width,gt.height,w.format,w.type);for(let Ct of w.layerUpdates){let Ut=gt.data.subarray(Ct*Nt/gt.data.BYTES_PER_ELEMENT,(Ct+1)*Nt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ct,gt.width,gt.height,1,Et,qt,Ut)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Et,qt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,gt.width,gt.height,gt.depth,0,Et,qt,gt.data);else if(w.isData3DTexture)Gt?(kt&&e.texStorage3D(i.TEXTURE_3D,Qt,rt,gt.width,gt.height,gt.depth),jt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Et,qt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,rt,gt.width,gt.height,gt.depth,0,Et,qt,gt.data);else if(w.isFramebufferTexture){if(kt)if(Gt)e.texStorage2D(i.TEXTURE_2D,Qt,rt,gt.width,gt.height);else{let Nt=gt.width,Ct=gt.height;for(let Ut=0;Ut<Qt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,rt,Nt,Ct,0,Et,qt,null),Nt>>=1,Ct>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Nt=i.canvas;if(Nt.getAttribute("content")!=="drawable"&&Nt.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==Nt){Nt.appendChild(gt),u.add(w),Nt.onpaint=Kt=>{let fe=Kt.changedElements;for(let te of u)fe.includes(te.image)&&(te.needsUpdate=!0)},Nt.requestPaint();return}let Ct;try{Ct=Nt.getElementImageDefaultSize(gt)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;Nt.requestPaint();return}let Ut=Math.ceil(Ct.width),Yt=Math.ceil(Ct.height);if(Ut===0||Yt===0)return;(kt||D.__width!==Ut||D.__height!==Yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ut,Yt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Ut,D.__height=Yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,gt,{width:Ut,height:Yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(Gt&&kt){let Nt=ne(St[0]);e.texStorage2D(i.TEXTURE_2D,Qt,rt,Nt.width,Nt.height)}for(let Nt=0,Ct=St.length;Nt<Ct;Nt++)xt=St[Nt],Gt?jt&&e.texSubImage2D(i.TEXTURE_2D,Nt,0,0,Et,qt,xt):e.texImage2D(i.TEXTURE_2D,Nt,rt,Et,qt,xt);w.generateMipmaps=!1}else if(Gt){if(kt){let Nt=ne(gt);e.texStorage2D(i.TEXTURE_2D,Qt,rt,Nt.width,Nt.height)}jt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,qt,gt)}else e.texImage2D(i.TEXTURE_2D,0,rt,Et,qt,gt);R(w)&&w.mipmapsAutoUpdate===!0&&v(st),bt.__version=ft.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function V(D,w,at){if(w.image.length!==6)return;let st=ut(D,w),et=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+at);let ft=n.get(et);if(et.version!==ft.__version||st===!0){e.activeTexture(i.TEXTURE0+at);let bt=Ye.getPrimaries(Ye.workingColorSpace),lt=w.colorSpace===Bs?null:Ye.getPrimaries(w.colorSpace),gt=w.colorSpace===Bs||bt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Et=w.isCompressedTexture||w.image[0].isCompressedTexture,qt=w.image[0]&&w.image[0].isDataTexture,rt=[];for(let Yt=0;Yt<6;Yt++)!Et&&!qt?rt[Yt]=y(w.image[Yt],!0,s.maxCubemapSize):rt[Yt]=qt?w.image[Yt].image:w.image[Yt],rt[Yt]=Zt(w,rt[Yt]);let xt=rt[0],St=r.convert(w.format,w.colorSpace),Gt=r.convert(w.type),kt=S(w.internalFormat,St,Gt,w.normalized,w.colorSpace),jt=w.isVideoTexture!==!0,Qt=ft.__version===void 0||st===!0,Nt=et.dataReady,Ct=M(w,xt);vt(i.TEXTURE_CUBE_MAP,w);let Ut;if(w.isDepthTexture){if(kt=x(w.format===gs,w.type),Qt)if(jt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,kt,xt.width,xt.height);else for(let Yt=0;Yt<6;Yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,kt,xt.width,xt.height,0,St,Gt,null)}else if(Et){jt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,kt,xt.width,xt.height);for(let Yt=0;Yt<6;Yt++){Ut=rt[Yt].mipmaps;for(let Kt=0;Kt<Ut.length;Kt++){let fe=Ut[Kt];w.format!==Qi?St!==null?jt?Nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Kt,0,0,fe.width,fe.height,St,fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Kt,kt,fe.width,fe.height,0,fe.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Kt,0,0,fe.width,fe.height,St,Gt,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Kt,kt,fe.width,fe.height,0,St,Gt,fe.data)}}}else{if(Ut=w.mipmaps,jt&&Qt){Ut.length>0&&Ct++;let Yt=ne(rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,kt,Yt.width,Yt.height)}for(let Yt=0;Yt<6;Yt++)if(qt){jt?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,0,0,rt[Yt].width,rt[Yt].height,St,Gt,rt[Yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,kt,rt[Yt].width,rt[Yt].height,0,St,Gt,rt[Yt].data);for(let Kt=0;Kt<Ut.length;Kt++){let te=Ut[Kt].image[Yt].image;jt?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Kt+1,0,0,te.width,te.height,St,Gt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Kt+1,kt,te.width,te.height,0,St,Gt,te.data)}}else{jt?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,0,0,St,Gt,rt[Yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,kt,St,Gt,rt[Yt]);for(let Kt=0;Kt<Ut.length;Kt++){let fe=Ut[Kt];jt?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Kt+1,0,0,St,Gt,fe.image[Yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Kt+1,kt,St,Gt,fe.image[Yt])}}}R(w)&&w.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ft.__version=et.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function nt(D,w,at,st,et,ft){let bt=r.convert(at.format,at.colorSpace),lt=r.convert(at.type),gt=S(at.internalFormat,bt,lt,at.normalized,at.colorSpace),Et=n.get(w),qt=n.get(at);if(qt.__renderTarget=w,!Et.__hasExternalTextures){let rt=Math.max(1,w.width>>ft),xt=Math.max(1,w.height>>ft);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ft,gt,rt,xt,w.depth,0,bt,lt,null):e.texImage2D(et,ft,gt,rt,xt,0,bt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Dt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,et,qt.__webglTexture,0,Ht(w)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,et,qt.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(D,w,at){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let st=w.depthTexture,et=st&&st.isDepthTexture?st.type:null,ft=x(w.stencilBuffer,et),bt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Dt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(w),ft,w.width,w.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(w),ft,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ft,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,D)}else{let st=w.textures;for(let et=0;et<st.length;et++){let ft=st[et],bt=r.convert(ft.format,ft.colorSpace),lt=r.convert(ft.type),gt=S(ft.internalFormat,bt,lt,ft.normalized,ft.colorSpace);Dt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(w),gt,w.width,w.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(w),gt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,gt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function J(D,w,at){let st=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(w.depthTexture);et.__renderTarget=w;let ft=st?w.depthTexture.image[0]:w.depthTexture.image;(!et.__webglTexture||ft.width!==w.width||ft.height!==w.height)&&(ft.width=w.width,ft.height=w.height,w.depthTexture.needsUpdate=!0),st?tt(w.depthTexture,0):W(w.depthTexture,0);let bt=et.__webglTexture,lt=Ht(w),gt=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+at:i.TEXTURE_2D,Et=w.depthTexture.format===gs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===us)Dt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,gt,bt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Et,gt,bt,0);else if(w.depthTexture.format===gs)Dt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,gt,bt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Et,gt,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ct(D){let w=n.get(D),at=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let st=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),st){let et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=st}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(at)for(let st=0;st<6;st++)J(w.__webglFramebuffer[st],D,st);else D.texture.mipmaps.length>0?J(w.__webglFramebuffer[0],D,0):J(w.__webglFramebuffer,D,0);else if(at){w.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[st]),w.__webglDepthbuffer[st]===void 0)w.__webglDepthbuffer[st]=i.createRenderbuffer(),Z(w.__webglDepthbuffer[st],D,!1);else{let et=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=w.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ft)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Z(w.__webglDepthbuffer,D,!1);else{let et=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(D,w,at){let st=n.get(D);w!==void 0&&nt(st.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&ct(D)}function dt(D){let w=D.texture,at=n.get(D),st=n.get(w);D.addEventListener("dispose",H),j(D);let et=D.textures,ft=D.isWebGLCubeRenderTarget===!0,bt=et.length>1;if(bt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=w.version,o.memory.textures++),ft){at.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(w.mipmaps.length>0){at.__webglFramebuffer[lt]=[];for(let gt=0;gt<w.mipmaps.length;gt++)at.__webglFramebuffer[lt][gt]=i.createFramebuffer()}else at.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){at.__webglFramebuffer=[];for(let lt=0;lt<w.mipmaps.length;lt++)at.__webglFramebuffer[lt]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(bt)for(let lt=0,gt=et.length;lt<gt;lt++){let Et=n.get(et[lt]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Dt(D)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let lt=0;lt<et.length;lt++){let gt=et[lt];at.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[lt]);let Et=r.convert(gt.format,gt.colorSpace),qt=r.convert(gt.type),rt=S(gt.internalFormat,Et,qt,gt.normalized,gt.colorSpace,D.isXRRenderTarget===!0),xt=Ht(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,rt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,at.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(at.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),vt(i.TEXTURE_CUBE_MAP,w);for(let lt=0;lt<6;lt++)if(w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)nt(at.__webglFramebuffer[lt][gt],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,gt);else nt(at.__webglFramebuffer[lt],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);R(w)?v(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let lt=0,gt=et.length;lt<gt;lt++){let Et=et[lt],qt=n.get(Et),rt=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(rt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,qt.__webglTexture),vt(rt,Et),nt(at.__webglFramebuffer,D,Et,i.COLOR_ATTACHMENT0+lt,rt,0),R(Et)&&v(rt)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(lt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,st.__webglTexture),vt(lt,w),w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)nt(at.__webglFramebuffer[gt],D,w,i.COLOR_ATTACHMENT0,lt,gt);else nt(at.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,lt,0);R(w)?v(lt):w.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&ct(D)}function K(D){let w=D.textures;for(let at=0,st=w.length;at<st;at++){let et=w[at];if(R(et)&&et.mipmapsAutoUpdate===!0){let ft=A(D),bt=n.get(et).__webglTexture;e.bindTexture(ft,bt),v(ft),e.unbindTexture()}}}let zt=[];function Bt(D){if(D.samples>0){if(Dt(D)===!1){let w=D.textures,at=D.width,st=D.height,et=i.COLOR_BUFFER_BIT,ft=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(D),lt=w.length>1;if(lt)for(let Et=0;Et<w.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Et=0;Et<w.length;Et++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Et]);let qt=n.get(w[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,at,st,0,0,at,st,et,i.NEAREST),a===!0&&(zt.length=0,zt.push(i.COLOR_ATTACHMENT0+Et),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&zt.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Et=0;Et<w.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Et]);let qt=n.get(w[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&a){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ht(D){return Math.min(s.maxSamples,D.samples)}function Dt(D){let w=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function $t(D){let w=o.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function Zt(D,w){let at=D.colorSpace,st=D.format,et=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||at!==fa&&at!==Bs&&(Ye.getTransfer(at)===on?(st!==Qi||et!==_i)&&Ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Re("WebGLTextures: Unsupported texture color space:",at)),w}function ne(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=G,this.getTextureUnits=$,this.setTextureUnits=E,this.setTexture2D=W,this.setTexture2DArray=z,this.setTexture3D=Y,this.setTextureCube=tt,this.rebindTextures=yt,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Dt,this.dispose=P}function j2(i,t){function e(n,s=Bs){let r,o=Ye.getTransfer(s);if(n===_i)return i.UNSIGNED_BYTE;if(n===Wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pf)return i.BYTE;if(n===mf)return i.SHORT;if(n===Lo)return i.UNSIGNED_SHORT;if(n===Vc)return i.INT;if(n===Ki)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===Ji)return i.HALF_FLOAT;if(n===yf)return i.ALPHA;if(n===_f)return i.RGB;if(n===Qi)return i.RGBA;if(n===us)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===qc)return i.RED;if(n===Yc)return i.RED_INTEGER;if(n===sr)return i.RG;if(n===$c)return i.RG_INTEGER;if(n===Zc)return i.RGBA_INTEGER;if(n===Xa||n===qa||n===Ya||n===$a)if(o===on)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jc||n===Kc||n===Jc||n===Qc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===th||n===eh||n===nh||n===ih||n===sh||n===Za||n===rh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===th||n===eh)return o===on?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nh)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ih)return r.COMPRESSED_R11_EAC;if(n===sh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Za)return r.COMPRESSED_RG11_EAC;if(n===rh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oh||n===ah||n===lh||n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===yh||n===_h)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oh)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ah)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lh)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ch)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hh)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uh)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fh)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dh)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ph)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mh)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gh)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xh)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yh)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_h)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vh||n===bh||n===Mh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vh)return o===on?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wh||n===Sh||n===ja||n===Eh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var K2=`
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

}`,Gf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ai({vertexShader:K2,fragmentShader:J2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vf=class extends Zi{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,f=null,p=null,d=null,_=typeof XRWebGLBinding<"u",m=new Gf,g={},y=e.getContextAttributes(),R=null,v=null,A=[],S=[],x=new It,M=null,j=null,b=new si;b.viewport=new tn;let C=new si;C.viewport=new tn;let H=[b,C],F=new Oc,k=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let W=A[U];return W===void 0&&(W=new xo,A[U]=W),W.getTargetRaySpace()},this.getControllerGrip=function(U){let W=A[U];return W===void 0&&(W=new xo,A[U]=W),W.getGripSpace()},this.getHand=function(U){let W=A[U];return W===void 0&&(W=new xo,A[U]=W),W.getHandSpace()};function I(U){let W=S.indexOf(U.inputSource);if(W===-1)return;let z=A[W];z!==void 0&&(z.update(U.inputSource,U.frame,c||o),z.dispatchEvent({type:U.type,data:U.inputSource}))}function N(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",O);for(let U=0;U<A.length;U++){let W=S[U];W!==null&&(S[U]=null,A[U].disconnect(W))}k=null,P=null,m.reset();for(let U in g)delete g[U];if(t.setRenderTarget(R),p=null,f=null,u=null,s=null,v=null,L.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),j!==null){let U=j.camera;U.fov=j.fov,U.zoom=j.zoom,U.updateProjectionMatrix(),j=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&Ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){l=U,n.isPresenting===!0&&Ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",N),s.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,Y=null,tt=null;y.depth&&(tt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=y.stencil?gs:us,Y=y.stencil?Pr:Ki);let ht={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new ri(f.textureWidth,f.textureHeight,{format:Qi,type:_i,depthTexture:new Ls(f.textureWidth,f.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let z={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new ri(p.framebufferWidth,p.framebufferHeight,{format:Qi,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),L.setContext(s),L.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(U){for(let W=0;W<U.removed.length;W++){let z=U.removed[W],Y=S.indexOf(z);Y>=0&&(S[Y]=null,A[Y].disconnect(z))}for(let W=0;W<U.added.length;W++){let z=U.added[W],Y=S.indexOf(z);if(Y===-1){for(let ht=0;ht<A.length;ht++)if(ht>=S.length){S.push(z),Y=ht;break}else if(S[ht]===null){S[ht]=z,Y=ht;break}if(Y===-1)break}let tt=A[Y];tt&&tt.connect(z)}}function T(U,W){W===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(W.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let W=U.near,z=U.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(z=m.depthFar)),F.near=C.near=b.near=W,F.far=C.far=b.far=z,(k!==F.near||P!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,P=F.far),F.layers.mask=U.layers.mask|6,b.layers.mask=F.layers.mask&-5,C.layers.mask=F.layers.mask&-3;let Y=U.parent,tt=F.cameras;T(F,Y);for(let ht=0;ht<tt.length;ht++)T(tt[ht],Y);F.projectionMatrix.copy(b.projectionMatrix),F.projectionMatrixInverse.copy(b.projectionMatrixInverse),j===null&&U.isPerspectiveCamera&&(j={camera:U,fov:U.fov,zoom:U.zoom}),G(U,F,Y)};function G(U,W,z){z===null?U.matrix.copy(W.matrixWorld):(U.matrix.copy(z.matrixWorld),U.matrix.invert(),U.matrix.multiply(W.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(W.projectionMatrix),U.projectionMatrixInverse.copy(W.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=mo*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&p===null))return a},this.setFoveation=function(U){a=U,f!==null&&(f.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(U){return g[U]};let $=null;function E(U,W){if(h=W.getViewerPose(c||o),d=W,h!==null){let z=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let Y=!1;z.length!==F.cameras.length&&(F.cameras.length=0,Y=!0);for(let pt=0;pt<z.length;pt++){let vt=z[pt],ut=null;if(p!==null)ut=p.getViewport(vt);else{let q=u.getViewSubImage(f,vt);ut=q.viewport,pt===0&&(t.setRenderTargetTextures(v,q.colorTexture,q.depthStencilTexture),t.setRenderTarget(v))}let X=H[pt];X===void 0&&(X=new si,X.layers.enable(pt),X.viewport=new tn,H[pt]=X),X.matrix.fromArray(vt.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(vt.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(ut.x,ut.y,ut.width,ut.height),pt===0&&(F.matrix.copy(X.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Y===!0&&F.cameras.push(X)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let pt=u.getDepthInformation(z[0]);pt&&pt.isValid&&pt.texture&&m.init(pt,s.renderState)}if(tt&&tt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let pt=0;pt<z.length;pt++){let vt=z[pt].camera;if(vt){let ut=g[vt];ut||(ut=new Ma,g[vt]=ut);let X=u.getCameraImage(vt);ut.sourceTexture=X}}}}for(let z=0;z<A.length;z++){let Y=S[z],tt=A[z];Y!==null&&tt!==void 0&&tt.update(Y,W,c||o)}$&&$(U,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),d=null}let L=new _0;L.setAnimationLoop(E),this.setAnimationLoop=function(U){$=U},this.dispose=function(){}}},Q2=new Fe,C0=new Oe;C0.set(-1,0,0,0,1,0,0,0,1);function tb(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Cf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,R,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?a(m,g,y,R):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Kn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Kn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),R=y.envMap,v=y.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(Q2.makeRotationFromEuler(v)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(C0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function a(m,g,y,R){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=R*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Kn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eb(i,t,e,n){let s={},r={};function o(y,R){let v=R.program;n.uniformBlockBinding(y,v,s[y.id])}function l(y,R){let v=s[y.id];v===void 0&&(d(y),v=a(y),s[y.id]=v,y.addEventListener("dispose",m));let A=R.program;n.updateUBOMapping(y,A);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function a(y){let R=i.createBuffer(),v=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,v,A),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(y){let R=s[y.id],v=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let S=0,x=v.length;S<x;S++){let M=v[S];if(Array.isArray(M))for(let j=0,b=M.length;j<b;j++)h(M[j],S,j,A);else h(M,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,R,v,A){if(f(y,R,v,A)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let j=0;j<x.length;j++){let b=x[j],C=_(b,!0);u(b,y.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function u(y,R,v){typeof y=="number"||typeof y=="boolean"?R[v]=y:y.isMatrix3?(R[v]=y.elements[0],R[v+1]=y.elements[1],R[v+2]=y.elements[2],R[v+3]=0,R[v+4]=y.elements[3],R[v+5]=y.elements[4],R[v+6]=y.elements[5],R[v+7]=0,R[v+8]=y.elements[6],R[v+9]=y.elements[7],R[v+10]=y.elements[8],R[v+11]=0):ArrayBuffer.isView(y)?R.set(y.subarray(0,R.length-v),v):y.toArray(R,v)}function f(y,R,v,A){let S=y.value,x=R+"_"+v;if(Array.isArray(S)){A[x]===void 0&&(A[x]=[]);let M=A[x],j=!1;for(let b=0;b<S.length;b++)p(S[b],M,b)===!0&&(j=!0);return j}return p(S,A,x)}function p(y,R,v){if(R[v]===void 0)return typeof y=="number"||typeof y=="boolean"?R[v]=y:ArrayBuffer.isView(y)?R[v]=y.slice():R[v]=y.clone(),!0;{let A=R[v];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return R[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function d(y){let R=y.uniforms,v=0,A=16;for(let x=0,M=R.length;x<M;x++){let j=Array.isArray(R[x])?R[x]:[R[x]];for(let b=0,C=j.length;b<C;b++){let H=j[b],F=Array.isArray(H.value)?H.value:[H.value],k=Array.isArray(R[x])||Array.isArray(H.value),P=v;for(let N=0,O=F.length;N<O;N++){let T=F[N],G=_(T,k),$=v%A,E=$%G.boundary,L=$+E;v+=E,L!==0&&A-L<G.storage&&(v+=A-L),N===0&&(P=v),v+=G.storage}let I=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new I((v-P)/Float32Array.BYTES_PER_ELEMENT),H.__offset=P}}let S=v%A;return S>0&&(v+=A-S),y.__size=v,y.__cache={},this}function _(y,R){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Ae("WebGLRenderer: Unsupported uniform value type.",y),R===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let R=y.target;R.removeEventListener("dispose",m),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:l,dispose:g}}var nb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xs=null;function ib(){return xs===null&&(xs=new di(nb,16,16,sr,Ji),xs.name="DFG_LUT",xs.minFilter=bn,xs.magFilter=bn,xs.wrapS=ls,xs.wrapT=ls,xs.generateMipmaps=!1,xs.needsUpdate=!0),xs}var Lh=class{constructor(t={}){let{canvas:e=kp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=_i}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let _=p,m=new Set([Zc,$c,Yc]),g=new Set([_i,Ki,Lo,Pr,Wc,Xc]),y=new Uint32Array(4),R=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,x=[],M=[],j=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,C=!1,H=null,F=null,k=null,P=null;this._outputColorSpace=de;let I=0,N=0,O=null,T=-1,G=null,$=new tn,E=new tn,L=null,U=new oe(0),W=0,z=e.width,Y=e.height,tt=1,ht=null,mt=null,pt=new tn(0,0,z,Y),vt=new tn(0,0,z,Y),ut=!1,X=new $s,q=new mc,B=!1,V=!1,nt=new Fe,Z=new ot,J=new tn,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function dt(){return O===null?tt:1}let K=n;function zt(Q,wt){return e.getContext(Q,wt)}let Bt,Ht,Dt,$t,Zt,ne,D,w,at,st,et,ft,bt,lt,gt,Et,qt,rt,xt,St,Gt,kt,jt;try{let Q={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Yt,!1),K===null){let wt="webgl2";if(K=zt(wt,Q),K===null)throw zt(wt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(Q){throw e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),Re("WebGLRenderer: "+Q.message),Q}function Qt(){Bt=new pv(K),Bt.init(),Gt=new j2(K,Bt),Ht=new iv(K,Bt,t,Gt),Dt=new $2(K,Bt),Ht.reversedDepthBuffer&&f&&Dt.buffers.depth.setReversed(!0),F=K.createFramebuffer(),k=K.createFramebuffer(),P=K.createFramebuffer(),$t=new xv(K),Zt=new N2,ne=new Z2(K,Bt,Dt,Zt,Ht,Gt,$t),D=new dv(b),w=new gx(K),kt=new ev(K,w),at=new mv(K,w,$t,kt),st=new _v(K,at,w,kt,$t),rt=new yv(K,Ht,ne),gt=new sv(Zt),et=new D2(b,D,Bt,Ht,kt,gt),ft=new tb(b,Zt),bt=new O2,lt=new G2(Bt),qt=new tv(b,D,Dt,st,d,a),Et=new Y2(b,st,Ht),jt=new eb(K,$t,Ht,Dt),xt=new nv(K,Bt,$t),St=new gv(K,Bt,$t),$t.programs=et.programs,b.capabilities=Ht,b.extensions=Bt,b.properties=Zt,b.renderLists=bt,b.shadowMap=Et,b.state=Dt,b.info=$t}_!==_i&&(j=new bv(_,e.width,e.height,l,s,r));let Nt=new Vf(b,K);this.xr=Nt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let Q=Bt.get("WEBGL_lose_context");Q&&Q.loseContext()},this.forceContextRestore=function(){let Q=Bt.get("WEBGL_lose_context");Q&&Q.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(Q){Q===void 0||Q===tt||(tt=Q,this.setSize(z,Y,!1))},this.getSize=function(Q){return Q.set(z,Y)},this.setSize=function(Q,wt,Wt=!0){if(Nt.isPresenting){Ae("WebGLRenderer: Can't change size while VR device is presenting.");return}z=Q,Y=wt,e.width=Math.floor(Q*tt),e.height=Math.floor(wt*tt),Wt===!0&&(e.style.width=Q+"px",e.style.height=wt+"px"),j!==null&&j.setSize(e.width,e.height),this.setViewport(0,0,Q,wt)},this.getDrawingBufferSize=function(Q){return Q.set(z*tt,Y*tt).floor()},this.setDrawingBufferSize=function(Q,wt,Wt){z=Q,Y=wt,tt=Wt,e.width=Math.floor(Q*Wt),e.height=Math.floor(wt*Wt),j!==null&&j.setSize(e.width,e.height),this.setViewport(0,0,Q,wt)},this.setEffects=function(Q){if(_===_i){Re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(Q){for(let wt=0;wt<Q.length;wt++)if(Q[wt].isOutputPass===!0){Ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}j.setEffects(Q||[])},this.getCurrentViewport=function(Q){return Q.copy($)},this.getViewport=function(Q){return Q.copy(pt)},this.setViewport=function(Q,wt,Wt,Lt){Q.isVector4?pt.set(Q.x,Q.y,Q.z,Q.w):pt.set(Q,wt,Wt,Lt),Dt.viewport($.copy(pt).multiplyScalar(dt()).round())},this.getScissor=function(Q){return Q.copy(vt)},this.setScissor=function(Q,wt,Wt,Lt){Q.isVector4?vt.set(Q.x,Q.y,Q.z,Q.w):vt.set(Q,wt,Wt,Lt),Dt.scissor(E.copy(vt).multiplyScalar(dt()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(Q){Dt.setScissorTest(ut=Q)},this.setOpaqueSort=function(Q){ht=Q},this.setTransparentSort=function(Q){mt=Q},this.getClearColor=function(Q){return Q.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(Q=!0,wt=!0,Wt=!0){let Lt=0;if(Q){let Ot=!1;if(O!==null){let se=O.texture.format;Ot=m.has(se)}if(Ot){let se=O.texture.type,ge=g.has(se),ee=qt.getClearColor(),ce=qt.getClearAlpha(),Me=ee.r,Pe=ee.g,Ve=ee.b;ge?(y[0]=Me,y[1]=Pe,y[2]=Ve,y[3]=ce,K.clearBufferuiv(K.COLOR,0,y)):(R[0]=Me,R[1]=Pe,R[2]=Ve,R[3]=ce,K.clearBufferiv(K.COLOR,0,R))}else Lt|=K.COLOR_BUFFER_BIT}wt&&(Lt|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Wt&&(Lt|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Lt!==0&&K.clear(Lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(Q){Q.setRenderer(this),H=Q},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),j!==null&&j.dispose(),qt.dispose(),bt.dispose(),lt.dispose(),ne.dispose(),Zt.dispose(),D.dispose(),st.dispose(),at.dispose(),kt.dispose(),jt.dispose(),et.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",Ln),Nt.removeEventListener("sessionend",Fr),Vi.stop()};function Ct(Q){Q.preventDefault(),pa("WebGLRenderer: Context Lost."),C=!0}function Ut(){pa("WebGLRenderer: Context Restored."),C=!1;let Q=$t.autoReset,wt=Et.enabled,Wt=Et.autoUpdate,Lt=Et.needsUpdate,Ot=Et.type;Qt(),$t.autoReset=Q,Et.enabled=wt,Et.autoUpdate=Wt,Et.needsUpdate=Lt,Et.type=Ot}function Yt(Q){Re("WebGLRenderer: A WebGL context could not be created. Reason: ",Q.statusMessage)}function Kt(Q){let wt=Q.target;wt.removeEventListener("dispose",Kt),fe(wt)}function fe(Q){te(Q),Zt.remove(Q)}function te(Q){let wt=Zt.get(Q).programs;wt!==void 0&&(wt.forEach(function(Wt){et.releaseProgram(Wt)}),(Q.isShaderMaterial||Q.isNodeMaterial)&&et.releaseShaderCache(Q))}this.renderBufferDirect=function(Q,wt,Wt,Lt,Ot,se){wt===null&&(wt=ct);let ge=Ot.isMesh&&Ot.matrixWorld.determinantAffine()<0,ee=cu(Q,wt,Wt,Lt,Ot);Dt.setMaterial(Lt,ge);let ce=Wt.index,Me=1;if(Lt.wireframe===!0){if(ce=at.getWireframeAttribute(Wt),ce===void 0)return;Me=2}let Pe=Wt.drawRange,Ve=Wt.attributes.position,me=Pe.start*Me,Ge=(Pe.start+Pe.count)*Me;se!==null&&(me=Math.max(me,se.start*Me),Ge=Math.min(Ge,(se.start+se.count)*Me)),ce!==null?(me=Math.max(me,0),Ge=Math.min(Ge,ce.count)):Ve!=null&&(me=Math.max(me,0),Ge=Math.min(Ge,Ve.count));let cn=Ge-me;if(cn<0||cn===1/0)return;kt.setup(Ot,Lt,ee,Wt,ce);let $e,nn=xt;if(ce!==null&&($e=w.get(ce),nn=St,nn.setIndex($e)),Ot.isMesh)Lt.wireframe===!0?(Dt.setLineWidth(Lt.wireframeLinewidth*dt()),nn.setMode(K.LINES)):nn.setMode(K.TRIANGLES);else if(Ot.isLine){let Bn=Lt.linewidth;Bn===void 0&&(Bn=1),Dt.setLineWidth(Bn*dt()),Ot.isLineSegments?nn.setMode(K.LINES):Ot.isLineLoop?nn.setMode(K.LINE_LOOP):nn.setMode(K.LINE_STRIP)}else Ot.isPoints?nn.setMode(K.POINTS):Ot.isSprite&&nn.setMode(K.TRIANGLES);if(Ot.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))nn.renderMultiDraw(Ot._multiDrawStarts,Ot._multiDrawCounts,Ot._multiDrawCount);else{let Bn=Ot._multiDrawStarts,pe=Ot._multiDrawCounts,Dn=Ot._multiDrawCount,Ze=ce?w.get(ce).bytesPerElement:1,Wi=Zt.get(Lt).currentProgram.getUniforms();for(let kn=0;kn<Dn;kn++)Wi.setValue(K,"_gl_DrawID",kn),nn.render(Bn[kn]/Ze,pe[kn])}else if(Ot.isInstancedMesh)nn.renderInstances(me,cn,Ot.count);else if(Wt.isInstancedBufferGeometry){let Bn=Wt._maxInstanceCount!==void 0?Wt._maxInstanceCount:1/0,pe=Math.min(Wt.instanceCount,Bn);nn.renderInstances(me,cn,pe)}else nn.render(me,cn)};function ln(Q,wt,Wt,Lt){H!==null&&Q.isNodeMaterial&&H.setObject(Lt,Q),B===!0&&gt.setState(Q,Wt,!1),Q.transparent===!0&&Q.side===Se&&Q.forceSinglePass===!1?(Q.side=Kn,Q.needsUpdate=!0,gr(Q,wt,Lt),Q.side=nr,Q.needsUpdate=!0,gr(Q,wt,Lt),Q.side=Se):gr(Q,wt,Lt)}this.compile=function(Q,wt,Wt=null){Wt===null&&(Wt=Q),H!==null&&H.renderStart(Q,wt,Wt),S=lt.get(Wt),S.init(wt),M.push(S),Wt.traverseVisible(function(Ot){Ot.isLight&&Ot.layers.test(wt.layers)&&(S.pushLight(Ot),Ot.castShadow&&S.pushShadow(Ot))}),Q!==Wt&&Q.traverseVisible(function(Ot){Ot.isLight&&Ot.layers.test(wt.layers)&&(S.pushLight(Ot),Ot.castShadow&&S.pushShadow(Ot))}),S.setupLights(),H!==null&&H.updateLights(S.state.lightsArray),V=this.localClippingEnabled,B=gt.init(this.clippingPlanes,V),B===!0&&gt.setGlobalState(this.clippingPlanes,wt),H!==null&&Et.render(S.state.shadowsArray,Wt,wt);let Lt=new Set;return Q.traverse(function(Ot){if(!(Ot.isMesh||Ot.isPoints||Ot.isLine||Ot.isSprite))return;let se=Ot.material;if(se)if(Array.isArray(se))for(let ge=0;ge<se.length;ge++){let ee=se[ge];ln(ee,Wt,wt,Ot),Lt.add(ee)}else ln(se,Wt,wt,Ot),Lt.add(se)}),S=M.pop(),H!==null&&H.renderEnd(),Lt},this.compileAsync=function(Q,wt,Wt=null){let Lt=this.compile(Q,wt,Wt);return new Promise(Ot=>{function se(){if(Lt.forEach(function(ge){let ce=Zt.get(ge).currentProgram;(ce===void 0||ce.isReady())&&Lt.delete(ge)}),Lt.size===0){Ot(Q);return}setTimeout(se,10)}Bt.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Ee=null;function Ei(Q){Ee&&Ee(Q)}function Ln(){Vi.stop()}function Fr(){Vi.start()}let Vi=new _0;Vi.setAnimationLoop(Ei),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(Q){Ee=Q,Nt.setAnimationLoop(Q),Q===null?Vi.stop():Vi.start()},Nt.addEventListener("sessionstart",Ln),Nt.addEventListener("sessionend",Fr),this.render=function(Q,wt){if(wt!==void 0&&wt.isCamera!==!0){Re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;H!==null&&H.renderStart(Q,wt);let Wt=Nt.enabled===!0&&Nt.isPresenting===!0,Lt=j!==null&&(O===null||Wt)&&j.begin(b,O);if(Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),wt.parent===null&&wt.matrixWorldAutoUpdate===!0&&wt.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(wt),wt=Nt.getCamera()),Q.isScene===!0&&Q.onBeforeRender(b,Q,wt,O),S=lt.get(Q,M.length),S.init(wt),S.state.textureUnits=ne.getTextureUnits(),M.push(S),nt.multiplyMatrices(wt.projectionMatrix,wt.matrixWorldInverse),wt.isArrayCamera?q.setFromArrayCamera(wt):X.setFromProjectionMatrix(nt,Oi,wt.reversedDepth),V=this.localClippingEnabled,B=gt.init(this.clippingPlanes,V),A=bt.get(Q,x.length),A.init(),x.push(A),this.info.render.frame++,Nt.enabled===!0&&Nt.isPresenting===!0){let ge=b.xr.getDepthSensingMesh();ge!==null&&Br(ge,wt,-1/0,b.sortObjects)}Br(Q,wt,0,b.sortObjects),A.finish(),H!==null&&H.updateLights(S.state.lightsArray),b.sortObjects===!0&&A.sort(ht,mt),yt=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,yt&&qt.addToRenderList(A,Q),this.info.autoReset===!0&&this.info.reset(),B===!0&&gt.beginShadows();let Ot=S.state.shadowsArray;if(Et.render(Ot,Q,wt),B===!0&&gt.endShadows(),(Lt&&j.hasRenderPass())===!1){let ge=A.opaque,ee=A.transmissive;if(S.setupLights(),wt.isArrayCamera){let ce=wt.cameras;if(ee.length>0)for(let Me=0,Pe=ce.length;Me<Pe;Me++){let Ve=ce[Me];Vo(ge,ee,Q,Ve)}yt&&qt.render(Q);for(let Me=0,Pe=ce.length;Me<Pe;Me++){let Ve=ce[Me];Go(A,Q,Ve,Ve.viewport)}}else ee.length>0&&Vo(ge,ee,Q,wt),yt&&qt.render(Q),Go(A,Q,wt)}O!==null&&N===0&&(ne.updateMultisampleRenderTarget(O),ne.updateRenderTargetMipmap(O)),Lt&&j.end(b),Q.isScene===!0&&Q.onAfterRender(b,Q,wt),kt.resetDefaultState(),T=-1,G=null,M.pop(),M.length>0?(S=M[M.length-1],ne.setTextureUnits(S.state.textureUnits),B===!0&&gt.setGlobalState(b.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,H!==null&&H.renderEnd()};function Br(Q,wt,Wt,Lt){if(Q.visible===!1)return;if(Q.layers.test(wt.layers)){if(Q.isGroup)Wt=Q.renderOrder;else if(Q.isLOD)Q.autoUpdate===!0&&Q.update(wt);else if(Q.isLight)S.pushLight(Q),Q.castShadow&&S.pushShadow(Q);else if(Q.isSprite){let ge=wt.isArrayCamera?q:X;if(!Q.frustumCulled||Q.intersectsFrustum(ge)){Lt&&J.setFromMatrixPosition(Q.matrixWorld).applyMatrix4(nt);let ee=st.update(Q),ce=Q.material;ce.visible&&A.push(Q,ee,ce,Wt,J.z,null,wt)}}else if(Q.isMesh||Q.isLine||Q.isPoints){let ge=wt.isArrayCamera?q:X;if(!Q.frustumCulled||Q.intersectsFrustum(ge)){let ee=st.update(Q),ce=Q.material;if(Lt&&(Q.boundingSphere!==void 0?(Q.boundingSphere===null&&Q.computeBoundingSphere(),J.copy(Q.boundingSphere.center)):(ee.boundingSphere===null&&ee.computeBoundingSphere(),J.copy(ee.boundingSphere.center)),J.applyMatrix4(Q.matrixWorld).applyMatrix4(nt)),Array.isArray(ce)){let Me=ee.groups;for(let Pe=0,Ve=Me.length;Pe<Ve;Pe++){let me=Me[Pe],Ge=ce[me.materialIndex];Ge&&Ge.visible&&A.push(Q,ee,Ge,Wt,J.z,me,wt)}}else ce.visible&&A.push(Q,ee,ce,Wt,J.z,null,wt)}}}let se=Q.children;for(let ge=0,ee=se.length;ge<ee;ge++)Br(se[ge],wt,Wt,Lt)}function Go(Q,wt,Wt,Lt){let{opaque:Ot,transmissive:se,transparent:ge}=Q;S.setupLightsView(Wt),B===!0&&gt.setGlobalState(b.clippingPlanes,Wt),Lt&&Dt.viewport($.copy(Lt)),Ot.length>0&&Ms(Ot,wt,Wt),se.length>0&&Ms(se,wt,Wt),ge.length>0&&Ms(ge,wt,Wt),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function Vo(Q,wt,Wt,Lt){if((Wt.isScene===!0?Wt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Lt.id]===void 0){let me=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Lt.id]=new ri(1,1,{generateMipmaps:!0,type:me?Ji:_i,minFilter:ms,samples:Math.max(4,Ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}let se=S.state.transmissionRenderTarget[Lt.id],ge=Lt.viewport||$;se.setSize(ge.z*b.transmissionResolutionScale,ge.w*b.transmissionResolutionScale);let ee=b.getRenderTarget(),ce=b.getActiveCubeFace(),Me=b.getActiveMipmapLevel();b.setRenderTarget(se),b.getClearColor(U),W=b.getClearAlpha(),W<1&&b.setClearColor(16777215,.5),b.clear(),yt&&qt.render(Wt);let Pe=b.toneMapping;b.toneMapping=ps;let Ve=Lt.viewport;if(Lt.viewport!==void 0&&(Lt.viewport=void 0),S.setupLightsView(Lt),B===!0&&gt.setGlobalState(b.clippingPlanes,Lt),Ms(Q,Wt,Lt),ne.updateMultisampleRenderTarget(se),ne.updateRenderTargetMipmap(se),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let me=!1;for(let Ge=0,cn=wt.length;Ge<cn;Ge++){let $e=wt[Ge],{object:nn,geometry:Bn,material:pe,group:Dn}=$e;if(pe.side===Se&&nn.layers.test(Lt.layers)){let Ze=pe.side;pe.side=Kn,pe.needsUpdate=!0,mr(nn,Wt,Lt,Bn,pe,Dn),pe.side=Ze,pe.needsUpdate=!0,me=!0}}me===!0&&(ne.updateMultisampleRenderTarget(se),ne.updateRenderTargetMipmap(se))}b.setRenderTarget(ee,ce,Me),b.setClearColor(U,W),Ve!==void 0&&(Lt.viewport=Ve),b.toneMapping=Pe}function Ms(Q,wt,Wt){let Lt=wt.isScene===!0?wt.overrideMaterial:null;for(let Ot=0,se=Q.length;Ot<se;Ot++){let ge=Q[Ot],{object:ee,geometry:ce,group:Me}=ge,Pe=ge.material;Pe.allowOverride===!0&&Lt!==null&&(Pe=Lt),ee.layers.test(Wt.layers)&&mr(ee,wt,Wt,ce,Pe,Me)}}function mr(Q,wt,Wt,Lt,Ot,se){H!==null&&Ot.isNodeMaterial&&H.setObject(Q,Ot),Q.onBeforeRender(b,wt,Wt,Lt,Ot,se),Q.modelViewMatrix.multiplyMatrices(Wt.matrixWorldInverse,Q.matrixWorld),Q.normalMatrix.getNormalMatrix(Q.modelViewMatrix),Ot.onBeforeRender(b,wt,Wt,Lt,Q,se),Ot.transparent===!0&&Ot.side===Se&&Ot.forceSinglePass===!1?(Ot.side=Kn,Ot.needsUpdate=!0,b.renderBufferDirect(Wt,wt,Lt,Ot,Q,se),Ot.side=nr,Ot.needsUpdate=!0,b.renderBufferDirect(Wt,wt,Lt,Ot,Q,se),Ot.side=Se):b.renderBufferDirect(Wt,wt,Lt,Ot,Q,se),Q.onAfterRender(b,wt,Wt,Lt,Ot,se)}function kr(Q){let wt=0;for(let Wt of Q)Wt.texture!==null&&wt++;return wt}function gr(Q,wt,Wt){wt.isScene!==!0&&(wt=ct);let Lt=Zt.get(Q),Ot=S.state.lights,se=S.state.shadowsArray,ge=Ot.state.version,ee=et.getParameters(Q,Ot.state,se,wt,Wt,S.state.lightProbeGridArray),ce=et.getProgramCacheKey(ee),Me=Lt.programs;Lt.environment=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?wt.environment:null,Lt.fog=wt.fog;let Pe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap;Lt.envMap=D.get(Q.envMap||Lt.environment,Pe),Lt.envMapRotation=Lt.environment!==null&&Q.envMap===null?wt.environmentRotation:Q.envMapRotation,Me===void 0&&(Q.addEventListener("dispose",Kt),Me=new Map,Lt.programs=Me,Lt.programVariants=new Map);let Ve=Me.get(ce);if(Ve!==void 0){if(Lt.currentProgram===Ve&&Lt.lightsStateVersion===ge)return Xo(Q,ee),Ve}else ee.uniforms=et.getUniforms(Q),H!==null&&Q.isNodeMaterial&&H.build(Q,Wt,ee),Q.onBeforeCompile(ee,b),Ve=et.acquireProgram(ee,ce),Me.set(ce,Ve),Lt.uniforms=ee.uniforms;let me=Lt.uniforms;return(!Q.isShaderMaterial&&!Q.isRawShaderMaterial||Q.clipping===!0)&&(me.clippingPlanes=gt.uniform),Xo(Q,ee),Lt.needsLights=hu(Q),Lt.lightsStateVersion=ge,Lt.needsLights&&(me.ambientLightColor.value=Ot.state.ambient,me.sunLights.value=Ot.state.sun,me.sunLightShadows.value=Ot.state.sunShadow,me.directionalLights.value=Ot.state.directional,me.directionalLightShadows.value=Ot.state.directionalShadow,me.spotLights.value=Ot.state.spot,me.spotLightShadows.value=Ot.state.spotShadow,me.rectAreaLights.value=Ot.state.rectArea,me.ltc_1.value=Ot.state.rectAreaLTC1,me.ltc_2.value=Ot.state.rectAreaLTC2,me.pointLights.value=Ot.state.point,me.pointLightShadows.value=Ot.state.pointShadow,me.hemisphereLights.value=Ot.state.hemi,me.sunShadowMatrix.value=Ot.state.sunShadowMatrix,me.sunShadowCascade.value=Ot.state.sunShadowCascade,me.directionalShadowMatrix.value=Ot.state.directionalShadowMatrix,me.spotLightMatrix.value=Ot.state.spotLightMatrix,me.spotLightMap.value=Ot.state.spotLightMap,me.pointShadowMatrix.value=Ot.state.pointShadowMatrix),Lt.numLightProbeGrids=kr(S.state.lightProbeGridArray),Lt.currentProgram=Ve,Lt.uniformsList=null,Ve}function dl(Q,wt,Wt,Lt,Ot){let se=Zt.get(Q),ge=se.currentProgram.id+","+Lt+","+Ot,ee=se.programVariants.get(ge);return ee===void 0?(ee=gr(Q,wt,Wt),se.programVariants.set(ge,ee)):(se.currentProgram=ee,se.uniformsList=null,se.outputColorSpace=Lt,se.toneMapping=Ot),ee}function Wo(Q){if(Q.uniformsList===null){let wt=Q.currentProgram.getUniforms();Q.uniformsList=Do.seqWithValue(wt.seq,Q.uniforms)}return Q.uniformsList}function Xo(Q,wt){let Wt=Zt.get(Q);Wt.outputColorSpace=wt.outputColorSpace,Wt.batching=wt.batching,Wt.batchingColor=wt.batchingColor,Wt.instancing=wt.instancing,Wt.instancingColor=wt.instancingColor,Wt.instancingMorph=wt.instancingMorph,Wt.skinning=wt.skinning,Wt.morphTargets=wt.morphTargets,Wt.morphNormals=wt.morphNormals,Wt.morphColors=wt.morphColors,Wt.morphTargetsCount=wt.morphTargetsCount,Wt.numClippingPlanes=wt.numClippingPlanes,Wt.numIntersection=wt.numClipIntersection,Wt.vertexAlphas=wt.vertexAlphas,Wt.vertexTangents=wt.vertexTangents,Wt.toneMapping=wt.toneMapping}function cu(Q,wt,Wt,Lt,Ot){wt.isScene!==!0&&(wt=ct),ne.resetTextureUnits();let se=wt.fog,ge=Lt.isMeshStandardMaterial||Lt.isMeshLambertMaterial||Lt.isMeshPhongMaterial?wt.environment:null,ee=O===null?b.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ye.workingColorSpace,ce=Lt.isMeshStandardMaterial||Lt.isMeshLambertMaterial&&!Lt.envMap||Lt.isMeshPhongMaterial&&!Lt.envMap,Me=D.get(Lt.envMap||ge,ce),Pe=Lt.vertexColors===!0&&!!Wt.attributes.color&&Wt.attributes.color.itemSize===4,Ve=!!Wt.attributes.tangent&&(!!Lt.normalMap||Lt.anisotropy>0),me=!!Wt.morphAttributes.position,Ge=!!Wt.morphAttributes.normal,cn=!!Wt.morphAttributes.color,$e=ps;Lt.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&($e=b.toneMapping);let nn=Wt.morphAttributes.position||Wt.morphAttributes.normal||Wt.morphAttributes.color,Bn=nn!==void 0?nn.length:0,pe=Zt.get(Lt),Dn=S.state.lights;if(B===!0&&(V===!0||Q!==G)){let sn=Q===G&&Lt.id===T;gt.setState(Lt,Q,sn)}let Ze=!1,Wi=!1;Lt.version===pe.__version?pe.needsLights&&pe.lightsStateVersion!==Dn.state.version||Ot.isBatchedMesh&&pe.batching===!1||!Ot.isBatchedMesh&&pe.batching===!0||Ot.isBatchedMesh&&pe.batchingColor===!0&&Ot._colorsTexture===null||Ot.isBatchedMesh&&pe.batchingColor===!1&&Ot._colorsTexture!==null||Ot.isInstancedMesh&&pe.instancing===!1||!Ot.isInstancedMesh&&pe.instancing===!0||Ot.isSkinnedMesh&&pe.skinning===!1||!Ot.isSkinnedMesh&&pe.skinning===!0||Ot.isInstancedMesh&&pe.instancingColor===!0&&Ot.instanceColor===null||Ot.isInstancedMesh&&pe.instancingColor===!1&&Ot.instanceColor!==null||Ot.isInstancedMesh&&pe.instancingMorph===!0&&Ot.morphTexture===null||Ot.isInstancedMesh&&pe.instancingMorph===!1&&Ot.morphTexture!==null||pe.envMap!==Me||Lt.fog===!0&&pe.fog!==se||pe.numClippingPlanes!==void 0&&(pe.numClippingPlanes!==gt.numPlanes||pe.numIntersection!==gt.numIntersection)||pe.vertexAlphas!==Pe||pe.vertexTangents!==Ve||pe.morphTargets!==me||pe.morphNormals!==Ge||pe.morphColors!==cn||pe.morphTargetsCount!==Bn||pe.numLightProbeGrids!==kr(S.state.lightProbeGridArray)?Ze=!0:(pe.outputColorSpace!==ee||pe.toneMapping!==$e)&&(Wi=!0):(Ze=!0,pe.__version=Lt.version);let kn=pe.currentProgram;(Ze===!0||Wi===!0)&&(kn=Wi===!0?dl(Lt,wt,Ot,ee,$e):gr(Lt,wt,Ot),H&&Lt.isNodeMaterial&&H.onUpdateProgram(Lt,kn,pe));let zr=!1,rs=!1,ws=!1,je=kn.getUniforms(),Rn=pe.uniforms;if(Dt.useProgram(kn.program)&&(zr=!0,rs=!0,ws=!0),Lt.id!==T&&(T=Lt.id,rs=!0),zr||G!==Q){Dt.buffers.depth.getReversed()&&Q.reversedDepth!==!0&&(Q._reversedDepth=!0,Q.updateProjectionMatrix()),je.setValue(K,"projectionMatrix",Q.projectionMatrix),je.setValue(K,"viewMatrix",Q.matrixWorldInverse);let An=je.map.cameraPosition;An!==void 0&&An.setValue(K,Z.setFromMatrixPosition(Q.matrixWorld)),Ht.logarithmicDepthBuffer&&je.setValue(K,"logDepthBufFC",2/(Math.log(Q.far+1)/Math.LN2)),(Lt.isMeshPhongMaterial||Lt.isMeshToonMaterial||Lt.isMeshLambertMaterial||Lt.isMeshBasicMaterial||Lt.isMeshStandardMaterial||Lt.isShaderMaterial)&&je.setValue(K,"isOrthographic",Q.isOrthographicCamera===!0),G!==Q&&(G=Q,rs=!0,ws=!0)}if(pe.needsLights&&(Dn.state.sunShadowMap.length>0&&je.setValue(K,"sunShadowMap",Dn.state.sunShadowMap,ne),Dn.state.directionalShadowMap.length>0&&je.setValue(K,"directionalShadowMap",Dn.state.directionalShadowMap,ne),Dn.state.spotShadowMap.length>0&&je.setValue(K,"spotShadowMap",Dn.state.spotShadowMap,ne),Dn.state.pointShadowMap.length>0&&je.setValue(K,"pointShadowMap",Dn.state.pointShadowMap,ne)),Ot.isSkinnedMesh){je.setOptional(K,Ot,"bindMatrix"),je.setOptional(K,Ot,"bindMatrixInverse");let sn=Ot.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),je.setValue(K,"boneTexture",sn.boneTexture,ne))}Ot.isBatchedMesh&&(je.setOptional(K,Ot,"batchingTexture"),je.setValue(K,"batchingTexture",Ot._matricesTexture,ne),je.setOptional(K,Ot,"batchingIdTexture"),je.setValue(K,"batchingIdTexture",Ot._indirectTexture,ne),je.setOptional(K,Ot,"batchingColorTexture"),Ot._colorsTexture!==null&&je.setValue(K,"batchingColorTexture",Ot._colorsTexture,ne));let Ti=Wt.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&rt.update(Ot,Wt,kn),(rs||pe.receiveShadow!==Ot.receiveShadow)&&(pe.receiveShadow=Ot.receiveShadow,je.setValue(K,"receiveShadow",Ot.receiveShadow)),(Lt.isMeshStandardMaterial||Lt.isMeshLambertMaterial||Lt.isMeshPhongMaterial)&&Lt.envMap===null&&wt.environment!==null&&(Rn.envMapIntensity.value=wt.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=ib()),rs){if(je.setValue(K,"toneMappingExposure",b.toneMappingExposure),pe.needsLights&&qo(Rn,ws),se&&Lt.fog===!0&&ft.refreshFogUniforms(Rn,se),ft.refreshMaterialUniforms(Rn,Lt,tt,Y,S.state.transmissionRenderTarget[Q.id]),pe.needsLights&&pe.numLightProbeGrids>0){let sn=v,An=0;for(let Ri of S.state.lightProbeGridArray)Ri.texture!==null&&(sn.textures[An]=Ri.texture,sn.min[An]=Ri.boundingBox.min,sn.max[An]=Ri.boundingBox.max,sn.resolution[An]=Ri.resolution,sn.intensity[An]=Ri.intensity,An++);for(let Ri in sn)sn[Ri].length=An;Rn.probesSH.value=sn.textures,Rn.probesMin.value=sn.min,Rn.probesMax.value=sn.max,Rn.probesResolution.value=sn.resolution,Rn.probesIntensity.value=sn.intensity}Do.upload(K,Wo(pe),Rn,ne)}if(Lt.isShaderMaterial&&Lt.uniformsNeedUpdate===!0&&(Do.upload(K,Wo(pe),Rn,ne),Lt.uniformsNeedUpdate=!1),Lt.isSpriteMaterial&&je.setValue(K,"center",Ot.center),je.setValue(K,"modelViewMatrix",Ot.modelViewMatrix),je.setValue(K,"normalMatrix",Ot.normalMatrix),je.setValue(K,"modelMatrix",Ot.matrixWorld),Lt.uniformsGroups!==void 0){let sn=Lt.uniformsGroups;for(let An=0,Ri=sn.length;An<Ri;An++){let xr=sn[An];jt.update(xr,kn),jt.bind(xr,kn)}}return kn}function qo(Q,wt){Q.ambientLightColor.needsUpdate=wt,Q.sunLights.needsUpdate=wt,Q.sunLightShadows.needsUpdate=wt,Q.directionalLights.needsUpdate=wt,Q.directionalLightShadows.needsUpdate=wt,Q.pointLights.needsUpdate=wt,Q.pointLightShadows.needsUpdate=wt,Q.spotLights.needsUpdate=wt,Q.spotLightShadows.needsUpdate=wt,Q.rectAreaLights.needsUpdate=wt,Q.hemisphereLights.needsUpdate=wt}function hu(Q){return Q.isMeshLambertMaterial||Q.isMeshToonMaterial||Q.isMeshPhongMaterial||Q.isMeshStandardMaterial||Q.isShadowMaterial||Q.isShaderMaterial&&Q.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(Q,wt,Wt){let Lt=Zt.get(Q);Lt.__autoAllocateDepthBuffer=Q.resolveDepthBuffer===!1,Lt.__autoAllocateDepthBuffer===!1&&(Lt.__useRenderToTexture=!1),Zt.get(Q.texture).__webglTexture=wt,Zt.get(Q.depthTexture).__webglTexture=Lt.__autoAllocateDepthBuffer?void 0:Wt,Lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(Q,wt){let Wt=Zt.get(Q);Wt.__webglFramebuffer=wt,Wt.__useDefaultFramebuffer=wt===void 0},this.setRenderTarget=function(Q,wt=0,Wt=0){O=Q,I=wt,N=Wt;let Lt=null,Ot=!1,se=!1;if(Q){let ee=Zt.get(Q);if(ee.__useDefaultFramebuffer!==void 0){Dt.bindFramebuffer(K.FRAMEBUFFER,ee.__webglFramebuffer),$.copy(Q.viewport),E.copy(Q.scissor),L=Q.scissorTest,Dt.viewport($),Dt.scissor(E),Dt.setScissorTest(L),T=-1;return}else if(ee.__webglFramebuffer===void 0)ne.setupRenderTarget(Q);else if(ee.__hasExternalTextures)ne.rebindTextures(Q,Zt.get(Q.texture).__webglTexture,Zt.get(Q.depthTexture).__webglTexture);else if(Q.depthBuffer){let Pe=Q.depthTexture;if(ee.__boundDepthTexture!==Pe){if(Pe!==null&&Zt.has(Pe)&&(Q.width!==Pe.image.width||Q.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(Q)}}let ce=Q.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(se=!0);let Me=Zt.get(Q).__webglFramebuffer;Q.isWebGLCubeRenderTarget?(Array.isArray(Me[wt])?Lt=Me[wt][Wt]:Lt=Me[wt],Ot=!0):Q.samples>0&&ne.useMultisampledRTT(Q)===!1?Lt=Zt.get(Q).__webglMultisampledFramebuffer:Array.isArray(Me)?Lt=Me[Wt]:Lt=Me,$.copy(Q.viewport),E.copy(Q.scissor),L=Q.scissorTest}else $.copy(pt).multiplyScalar(tt).round(),E.copy(vt).multiplyScalar(tt).round(),L=ut;if(Wt!==0&&(Lt=F),Dt.bindFramebuffer(K.FRAMEBUFFER,Lt)&&Dt.drawBuffers(Q,Lt),Dt.viewport($),Dt.scissor(E),Dt.setScissorTest(L),Ot){let ee=Zt.get(Q.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ee.__webglTexture,Wt)}else if(se){let ee=wt;for(let ce=0;ce<Q.textures.length;ce++){let Me=Zt.get(Q.textures[ce]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+ce,Me.__webglTexture,Wt,ee)}}else if(Q!==null&&Wt!==0){let ee=Zt.get(Q.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,ee.__webglTexture,Wt)}T=-1};function Yo(Q){let wt=Zt.get(Q);return(wt.__readFormat!==Q.format||wt.__readType!==Q.type)&&(wt.__readFormat=Q.format,wt.__readType=Q.type,wt.__formatReadable=Ht.textureFormatReadable(Q.format),wt.__typeReadable=Ht.textureTypeReadable(Q.type)),wt}this.readRenderTargetPixels=function(Q,wt,Wt,Lt,Ot,se,ge,ee=0){if(!(Q&&Q.isWebGLRenderTarget)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ce=Zt.get(Q).__webglFramebuffer;if(Q.isWebGLCubeRenderTarget&&ge!==void 0&&(ce=ce[ge]),Array.isArray(ce)&&(ce=ce[0]),ce){let Me=Dt.getBoundFramebuffer(K.READ_FRAMEBUFFER);Dt.bindFramebuffer(K.READ_FRAMEBUFFER,ce);try{let Pe=Q.textures[ee],Ve=Pe.format,me=Pe.type;Q.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+ee);let Ge=Yo(Pe);if(Ge.__formatReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}wt>=0&&wt<=Q.width-Lt&&Wt>=0&&Wt<=Q.height-Ot&&K.readPixels(wt,Wt,Lt,Ot,Gt.convert(Ve),Gt.convert(me),se)}finally{Dt.bindFramebuffer(K.READ_FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(Q,wt,Wt,Lt,Ot,se,ge,ee=0){if(!(Q&&Q.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ce=Zt.get(Q).__webglFramebuffer;if(Q.isWebGLCubeRenderTarget&&ge!==void 0&&(ce=ce[ge]),Array.isArray(ce)&&(ce=ce[0]),ce)if(wt>=0&&wt<=Q.width-Lt&&Wt>=0&&Wt<=Q.height-Ot){let Me=Dt.getBoundFramebuffer(K.READ_FRAMEBUFFER);Dt.bindFramebuffer(K.READ_FRAMEBUFFER,ce);let Pe=Q.textures[ee],Ve=Pe.format,me=Pe.type;Q.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+ee);let Ge=Yo(Pe);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cn=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,cn),K.bufferData(K.PIXEL_PACK_BUFFER,se.byteLength,K.STREAM_READ),K.readPixels(wt,Wt,Lt,Ot,Gt.convert(Ve),Gt.convert(me),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),Dt.bindFramebuffer(K.READ_FRAMEBUFFER,Me);let $e=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Hp(K,$e,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,cn),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,se),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(cn),K.deleteSync($e),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(Q,wt=null,Wt=0){let Lt=Math.pow(2,-Wt),Ot=Math.floor(Q.image.width*Lt),se=Math.floor(Q.image.height*Lt),ge=wt!==null?wt.x:0,ee=wt!==null?wt.y:0;ne.setTexture2D(Q,0),Dt.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,Wt,0,0,ge,ee,Ot,se),Dt.unbindTexture()},this.copyTextureToTexture=function(Q,wt,Wt=null,Lt=null,Ot=0,se=0){let ge,ee,ce,Me,Pe,Ve,me,Ge,cn,$e=Q.isCompressedTexture?Q.mipmaps[se]:Q.image;if(Wt!==null)ge=Wt.max.x-Wt.min.x,ee=Wt.max.y-Wt.min.y,ce=Wt.isBox3?Wt.max.z-Wt.min.z:1,Me=Wt.min.x,Pe=Wt.min.y,Ve=Wt.isBox3?Wt.min.z:0;else{let je=Math.pow(2,-Ot);ge=Math.floor(Q.width*je),ee=Math.floor(Q.height*je),Q.isDataArrayTexture?ce=$e.depth:Q.isData3DTexture?ce=Math.floor($e.depth*je):ce=1,Me=0,Pe=0,Ve=0}Lt!==null?(me=Lt.x,Ge=Lt.y,cn=Lt.z):(me=0,Ge=0,cn=0);let nn=Gt.convert(wt.format),Bn=Gt.convert(wt.type),pe;wt.isData3DTexture?(ne.setTexture3D(wt,0),pe=K.TEXTURE_3D):wt.isDataArrayTexture||wt.isCompressedArrayTexture?(ne.setTexture2DArray(wt,0),pe=K.TEXTURE_2D_ARRAY):(ne.setTexture2D(wt,0),pe=K.TEXTURE_2D),Dt.activeTexture(K.TEXTURE0),Dt.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,wt.flipY),Dt.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,wt.premultiplyAlpha),Dt.pixelStorei(K.UNPACK_ALIGNMENT,wt.unpackAlignment);let Dn=Dt.getParameter(K.UNPACK_ROW_LENGTH),Ze=Dt.getParameter(K.UNPACK_IMAGE_HEIGHT),Wi=Dt.getParameter(K.UNPACK_SKIP_PIXELS),kn=Dt.getParameter(K.UNPACK_SKIP_ROWS),zr=Dt.getParameter(K.UNPACK_SKIP_IMAGES);Dt.pixelStorei(K.UNPACK_ROW_LENGTH,$e.width),Dt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,$e.height),Dt.pixelStorei(K.UNPACK_SKIP_PIXELS,Me),Dt.pixelStorei(K.UNPACK_SKIP_ROWS,Pe),Dt.pixelStorei(K.UNPACK_SKIP_IMAGES,Ve);let rs=Q.isDataArrayTexture||Q.isData3DTexture,ws=wt.isDataArrayTexture||wt.isData3DTexture;if(Q.isDepthTexture){let je=Zt.get(Q),Rn=Zt.get(wt),Ti=Zt.get(je.__renderTarget),sn=Zt.get(Rn.__renderTarget);Dt.bindFramebuffer(K.READ_FRAMEBUFFER,Ti.__webglFramebuffer),Dt.bindFramebuffer(K.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let An=0;An<ce;An++)rs&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Zt.get(Q).__webglTexture,Ot,Ve+An),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Zt.get(wt).__webglTexture,se,cn+An)),K.blitFramebuffer(Me,Pe,Me+ge,Pe+ee,me,Ge,me+ge,Ge+ee,K.DEPTH_BUFFER_BIT,K.NEAREST);Dt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(Ot!==0||Q.isRenderTargetTexture||Zt.has(Q)){let je=Zt.get(Q),Rn=Zt.get(wt);Dt.bindFramebuffer(K.READ_FRAMEBUFFER,k),Dt.bindFramebuffer(K.DRAW_FRAMEBUFFER,P);for(let Ti=0;Ti<ce;Ti++)rs?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,je.__webglTexture,Ot,Ve+Ti):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,je.__webglTexture,Ot),ws?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Rn.__webglTexture,se,cn+Ti):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Rn.__webglTexture,se),Ot!==0?K.blitFramebuffer(Me,Pe,Me+ge,Pe+ee,me,Ge,me+ge,Ge+ee,K.COLOR_BUFFER_BIT,K.NEAREST):ws?K.copyTexSubImage3D(pe,se,me,Ge,cn+Ti,Me,Pe,ge,ee):K.copyTexSubImage2D(pe,se,me,Ge,Me,Pe,ge,ee);Dt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else ws?Q.isDataTexture||Q.isData3DTexture?K.texSubImage3D(pe,se,me,Ge,cn,ge,ee,ce,nn,Bn,$e.data):wt.isCompressedArrayTexture?K.compressedTexSubImage3D(pe,se,me,Ge,cn,$e.width,$e.height,ce,nn,$e.data):K.texSubImage3D(pe,se,me,Ge,cn,ge,ee,ce,nn,Bn,$e):Q.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,se,me,Ge,ge,ee,nn,Bn,$e.data):Q.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,se,me,Ge,$e.width,$e.height,nn,$e.data):K.texSubImage2D(K.TEXTURE_2D,se,me,Ge,ge,ee,nn,Bn,$e);Dt.pixelStorei(K.UNPACK_ROW_LENGTH,Dn),Dt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ze),Dt.pixelStorei(K.UNPACK_SKIP_PIXELS,Wi),Dt.pixelStorei(K.UNPACK_SKIP_ROWS,kn),Dt.pixelStorei(K.UNPACK_SKIP_IMAGES,zr),se===0&&wt.generateMipmaps===!0&&wt.mipmapsAutoUpdate===!0&&K.generateMipmap(pe),Dt.unbindTexture()},this.initRenderTarget=function(Q){Zt.get(Q).__webglFramebuffer===void 0&&ne.setupRenderTarget(Q)},this.initTexture=function(Q){Q.isCubeTexture?ne.setTextureCube(Q,0):Q.isData3DTexture?ne.setTexture3D(Q,0):Q.isDataArrayTexture||Q.isCompressedArrayTexture?ne.setTexture2DArray(Q,0):ne.setTexture2D(Q,0),Dt.unbindTexture()},this.resetState=function(){I=0,N=0,O=null,Dt.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ye._getUnpackColorSpace()}};var P0={type:"change"},Xf={type:"start"},L0={type:"end"},Uh=new Is,I0=new Zn,sb=Math.cos(70*Tn.DEG2RAD),Vn=new ot,vi=2*Math.PI,en={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wf=1e-6,Oh=class extends Ga{constructor(t,e=null){super(t,e),this.state=en.NONE,this.target=new ot,this.cursor=new ot,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:tr.ROTATE,MIDDLE:tr.DOLLY,RIGHT:tr.PAN},this.touches={ONE:er.ROTATE,TWO:er.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new ot,this._lastQuaternion=new fi,this._lastTargetPosition=new ot,this._quat=new fi().setFromUnitVectors(t.up,new ot(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Qs,this._sphericalDelta=new Qs,this._scale=1,this._panOffset=new ot,this._rotateStart=new It,this._rotateEnd=new It,this._rotateDelta=new It,this._panStart=new It,this._panEnd=new It,this._panDelta=new It,this._dollyStart=new It,this._dollyEnd=new It,this._dollyDelta=new It,this._dollyDirection=new ot,this._mouse=new It,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ob.bind(this),this._onPointerDown=rb.bind(this),this._onPointerUp=ab.bind(this),this._onContextMenu=pb.bind(this),this._onMouseWheel=hb.bind(this),this._onKeyDown=ub.bind(this),this._onTouchStart=fb.bind(this),this._onTouchMove=db.bind(this),this._onMouseDown=lb.bind(this),this._onMouseMove=cb.bind(this),this._interceptControlDown=mb.bind(this),this._interceptControlUp=gb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=en.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(P0),this.update(),this.state=en.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Vn.copy(e).sub(this.target),Vn.applyQuaternion(this._quat),this._spherical.setFromVector3(Vn),this.autoRotate&&this.state===en.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=vi:n>Math.PI&&(n-=vi),s<-Math.PI?s+=vi:s>Math.PI&&(s-=vi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Vn.setFromSpherical(this._spherical),Vn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let l=Vn.length();o=this._clampDistance(l*this._scale);let a=l-o;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),r=!!a}else if(this.object.isOrthographicCamera){let l=new ot(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=a!==this.object.zoom;let c=new ot(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),o=Vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Uh.origin.copy(this.object.position),Uh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Uh.direction))<sb?this.object.lookAt(this.target):(I0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Uh.intersectPlane(I0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Wf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wf||this._lastTargetPosition.distanceToSquared(this.target)>Wf?(this.dispatchEvent(P0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?vi/60*this.autoRotateSpeed*t:vi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Vn.setFromMatrixColumn(e,0),Vn.multiplyScalar(-t),this._panOffset.add(Vn)}_panUp(t,e){this.screenSpacePanning===!0?Vn.setFromMatrixColumn(e,1):(Vn.setFromMatrixColumn(e,0),Vn.crossVectors(this.object.up,Vn)),Vn.multiplyScalar(t),this._panOffset.add(Vn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Vn.copy(s).sub(this.target);let r=Vn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,l=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(vi*this._rotateDelta.x/e.clientHeight),this._rotateUp(vi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(vi*this._rotateDelta.x/e.clientHeight),this._rotateUp(vi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(o,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new It,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function rb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ob(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ab(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(L0),this.state=en.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function lb(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case tr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=en.DOLLY;break;case tr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=en.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=en.ROTATE}break;case tr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=en.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=en.PAN}break;default:this.state=en.NONE}this.state!==en.NONE&&this.dispatchEvent(Xf)}function cb(i){switch(this.state){case en.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case en.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case en.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function hb(i){this.enabled===!1||this.enableZoom===!1||this.state!==en.NONE||(i.preventDefault(),this.dispatchEvent(Xf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(L0))}function ub(i){this.enabled!==!1&&this._handleKeyDown(i)}function fb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case er.ROTATE:if(this.enableRotate===!1){this.state=en.NONE;break}this._handleTouchStartRotate(i),this.state=en.TOUCH_ROTATE;break;case er.PAN:if(this.enablePan===!1){this.state=en.NONE;break}this._handleTouchStartPan(i),this.state=en.TOUCH_PAN;break;default:this.state=en.NONE}break;case 2:switch(this.touches.TWO){case er.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=en.TOUCH_DOLLY_PAN;break;case er.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=en.TOUCH_DOLLY_ROTATE;break;default:this.state=en.NONE}break;default:this.state=en.NONE}this.state!==en.NONE&&this.dispatchEvent(Xf)}function db(i){switch(this._trackPointer(i),this.state){case en.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case en.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case en.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case en.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=en.NONE}}function pb(i){this.enabled!==!1&&i.preventDefault()}function mb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function gb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ie={w:1316,d:944},or=-28,wn=205,Bh=260,kh=[[0,0,1316,32],[0,0,32,944],[1284,0,1316,944],[0,912,383.5,944],[351,862,383.5,944],[351,862,965.5,894],[932.5,862,965.5,944],[932.5,912,1316,944],[217,32,227,402],[217,364.5,227,552],[32,211.5,217,221.5],[557,32,567,364.5],[867,32,877,364.5],[217,364.5,877,392],[32,552,965.5,579],[351,579,361.5,912],[607.5,579,617.5,862],[804,579,814,862],[814,715.5,965.5,725],[954.5,552,965.5,862]],ar=[525,579,582,609.5],Lr=[[217,37,227,117],[217,402,227,492],[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579],[698,552,798.5,579],[814,552,903.5,579],[607.5,767,617.5,857],[804,730,814,800],[698.5,862,798,894]],Dr=[{id:"wejsciowe",hinge:[792.5,867],closed:[-1,0],swing:[0,-1],w:88.5,exterior:!0},{id:"kotlownia",hinge:[617.5,852],closed:[0,-1],swing:[1,0],w:80,glass:0},{id:"wiatrolap",hinge:[704,552],closed:[1,0],swing:[0,-1],w:89,glass:0},{id:"wc",hinge:[899,552],closed:[-1,0],swing:[0,-1],w:80.5,glass:2},{id:"pokoj_pd",hinge:[345.5,579],closed:[-1,0],swing:[0,1],w:80,glass:5},{id:"sypialnia",hinge:[266,364.5],closed:[1,0],swing:[0,-1],w:80,glass:5},{id:"pokoj_pn",hinge:[783,364.5],closed:[-1,0],swing:[0,-1],w:80,glass:5},{id:"garderoba",hinge:[227,42],closed:[0,1],swing:[1,0],w:70,glass:5},{id:"lazienka",hinge:[227,406.5],closed:[0,1],swing:[1,0],w:80,glass:2}],lr={id:"spizarnia",x:800,y0:726,y1:804,travel:72,open:.25,glass:5},Qn=[{id:"sypialnia",rect:[297,0,437,32],z0:0,z1:230,outer:"n",depth:19,sashes:["sypialnia_l","sypialnia_p"]},{id:"pokoj_pn",rect:[637,0,777,32],z0:90,z1:230,outer:"n",depth:19,sashes:["pokoj_pn_l","pokoj_pn_p"]},{id:"salon",rect:[946,0,1215,32],z0:0,z1:230,outer:"n",depth:16,sashes:["salon",null],psk:!0},{id:"jadalnia",rect:[1284,426.5,1316,517],z0:0,z1:230,outer:"e",depth:19,sashes:["jadalnia"]},{id:"lazienka",rect:[0,301,32,421],z0:160,z1:230,outer:"w",depth:19,sashes:["lazienka"]},{id:"pokoj_pd",rect:[121.5,912,261.5,944],z0:90,z1:230,outer:"s",depth:19,sashes:["pokoj_pd_l","pokoj_pd_p"]},{id:"kotlownia",rect:[452.5,862,542.5,894],z0:90,z1:210,outer:"s",depth:19,sashes:["kotlownia"]},{id:"kuchnia",rect:[1054,912,1194,944],z0:93,z1:230,outer:"s",depth:19,sashes:["kuchnia_l","kuchnia_p"]}],bi=[{id:"garderoba",name:"Garderoba",floor:"panel",rect:[32,32,217,211.5],view:125,progi:[[217,37,227,117]]},{id:"lazienka",name:"Łazienka",floor:"jasny",rect:[32,221.5,217,552],label:[168,520],progi:[[217,402,227,492]]},{id:"sypialnia",name:"Sypialnia",floor:"panel",rect:[227,32,557,364.5],label:[318,335]},{id:"pokoj_pn",name:"Pokój",floor:"panel",rect:[567,32,867,364.5],label:[622,341]},{id:"salon",name:"Salon",floor:"gres",rect:[877,32,1284,364.5]},{id:"jadalnia",name:"Jadalnia",floor:"gres",rect:[877,364.5,1284,579],poly:[[877,364.5],[1284,364.5],[1284,579],[965.5,579],[965.5,552],[877,552]]},{id:"kuchnia",name:"Kuchnia",floor:"gres",rect:[965.5,579,1284,912],view:180},{id:"przedpokoj",name:"Przedpokój",floor:"gres",rect:[227,392,877,552],progi:[[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579]]},{id:"pokoj_pd",name:"Pokój",floor:"panel",rect:[32,579,351,912],label:[292,700]},{id:"kotlownia",name:"Kotłownia",floor:"beton",rect:[361.5,579,607.5,862]},{id:"wiatrolap",name:"Wiatrołap",floor:"marmur",rect:[617.5,579,804,862],label:[718,752],progi:[[698,552,798.5,579],[607.5,767,617.5,857]]},{id:"wc",name:"WC",floor:"bialy",rect:[814,579,954.5,715.5],label:[848,594],progi:[[814,552,903.5,579]]},{id:"spizarnia",name:"Spiżarnia",floor:"marmur",rect:[814,725,954.5,862],view:-125,progi:[[804,730,814,800]]}],N0=[{room:"wc",n:"s",at:579,span:[814,954.5],joint:879.5,door:[814,903.5]},{room:"wc",n:"n",at:715.5,span:[814,954.5],joint:889},{room:"wc",n:"e",at:814,span:[579,715.5],joint:640.5},{room:"wc",n:"w",at:954.5,span:[579,715.5],joint:640.5}],nl={room:"wc",rect:[936.5,579.4,954.1,667],h:120},Mi={room:[814,579,954.5,715.5],toilet:{wall:936.5,y:635,len:52,width:36,top:43},flush:{w:24,h:17,z:102},vanity:{rect:[825,677.5,873,715.1],bottom:30,top:86},shelf:{rect:[920,687,951,713],h:78,trays:[10,38,66]},mirror:{x:851,z:171,r:24,hook:221,wall:715.5},plafon:{x:884,y:647,r:15},wallArt:{y:637,z:172,w:26,h:28}},ci={room:[227,32,557,364.5],walls:[{n:"s",at:32,span:[227,557],color:10984902,open:[297,437,230]},{n:"n",at:364.5,span:[227,557],color:10984902,open:[261.5,351]},{n:"e",at:227,span:[32,364.5],color:10984902,open:[37,117]},{n:"w",at:557,span:[32,364.5],color:10984902}],bed:{y:212,w:180,len:200,head:6},stand:{w:45,d:38,h:42},stands:[[336,1],[88,-1]],chest:{y0:146,y1:282,d:40,h:86},tv:{w:110,h:63},rug:[274,150,338,290],curtains:{rod:[250,492],z:244,panels:[[256,312],[424,486]]},picture:{x:462,z:165,w:23,h:31},switches:[[362,378],[388,396]],chandelier:{x:392,y:198,canopy:19,power2:25,power1:14,adapt:.02,pendants:{sypialnia_2:[[-11,8,82],[12,5,52]],sypialnia_1:[[0,-12,68]]}}},Ke={room:[567,32,867,364.5],walls:[{n:"s",at:32,span:[567,867],color:10263714,open:[637,777,230,90]},{n:"n",at:364.5,span:[567,867],color:12826296,open:[698,788]},{n:"e",at:567,span:[32,364.5],color:12826296},{n:"w",at:867,span:[32,364.5],color:10263714}],sofa:[568.5,112,656,312],desk:{rect:[646,45,786,107],h:74},chair:{x:712,y:126},wardrobe:{rect:[815,34,865.5,124],h:185},trolley:{rect:[832,129,864,161],h:80},chest:{rect:[821,167,865.5,281],h:85},shelf:{rect:[826,284,865.5,362],h:130},rug:[680,158,768,312],tables:{x:724,ys:[193,239],a:45,h:42},blind:{rod:[617,797],z:246,span:[626,788],bottom:160},clock:{y:228,z:185,r:18},poster:{y:216,z:200,w:34,h:46},tiles:{x:605,z:180,a:15,cells:[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3]],power:7},switches:[[655,663],[672,680]],lamp:{x:717,y:198,r:21,top:235,bottom:197,power:34,adapt:.012}},an={room:[32,579,351,912],walls:[{n:"s",at:579,span:[32,351],color:10726056,open:[261.5,351]},{n:"n",at:912,span:[32,351],color:10726056,open:[121.5,261.5,230,90]},{n:"e",at:32,span:[579,912],color:10726056},{n:"w",at:351,span:[579,912],color:2763056}],corner:{x:122,y:674,d:38,h:194},shelves:[[674.5,730],[821,876]],chest:{y0:730.5,y1:820.5,h:119.5},depth:37,tv:{w:85,h:56},desk:{rect:[122.5,581,241,657],h:72},chair:{x:193,y:678},posters:{xs:[156,188,220],z:168.3,w:29,h:40},switches:[[204,212],[227,235]],sofa:[242,766,350,911],graffiti:{y:826.5,z:160,w:100,h:70},rug:{x:172.5,y:830,r:51},table:{x:173,y:832,a:41,h:45},basket:{x:50,y:893},blind:{rod:[98,285],z:246,span:[110,273],bottom:160},strip:{x:349,y:910,power:9},lamp:{x:191.5,y:745,z:215,power:26,adapt:.012}},Wn={room:[32,221.5,217,552],walls:[{n:"s",at:221.5,span:[32,217],joint:37},{n:"e",at:32,span:[221.5,456],joint:251,open:[301,421,230,160]},{n:"e",at:32,span:[456,552],joint:462,dark:!0},{n:"n",at:552,span:[32,128],joint:38,dark:!0},{n:"n",at:552,span:[128,217],joint:128},{n:"w",at:217,span:[221.5,552],joint:312,open:[402,492]}],band:120,bath:{rect:[33,222.5,208,297],h:57},mixer:{x:128,shower:104,z:86},vanity:{rect:[170,303,216.5,391],bottom:33,top:78},mirror:{y:352,z:155,w:72,h:50},switches:[[299,307],[307.4,315.4]],cistern:{rect:[32.5,328,53,388],h:108},toilet:{y:358,len:53,width:37,top:43},paper:{x:62,y:397},rack:{rect:[34,410,66,444],h:80},shower:{rect:[32.5,461.5,122.5,551.5],h:5,glass:195,column:76},rug:[92,316,150,416],pendants:[[128,292],[128,470]],lamp:{x:128,y:384,z:200,power:30,adapt:.022}},ti={room:[617.5,579,804,862],walls:[{n:"s",at:579,span:[617.5,804],color:8365499,open:[698,798.5]},{n:"n",at:862,span:[617.5,804],color:8365499,open:[698.5,798]},{n:"e",at:617.5,span:[579,862],color:8365499,open:[767,857]},{n:"w",at:804,span:[579,862],color:8365499,open:[730,800]}],cabinet:{rect:[618.5,581,656,627],h:206,split:166},bench:{y1:731,h:46,panel:204,rail:[160,177]},vase:{x:634,y:744},niche:[698.5,862,798,867],mats:{leaves:[710,584,788,626],entrance:[705.5,812,784.5,866.5]},charms:[[684,168],[658,163]],switches:[667,691],keys:{y0:818,y1:846,z:152},plafon:{x:711,y:712,r:21,power:32,adapt:.022}},il={room:[32,32,217,211.5],walls:[{n:"s",at:32,span:[32,217],color:11775655},{n:"n",at:211.5,span:[32,217],color:11775655},{n:"e",at:32,span:[32,211.5],color:11775655},{n:"w",at:217,span:[32,211.5],color:11775655,open:[37,117]}],facing:{rect:[32.5,33,91,133],h:201},left:{rect:[32.5,153,133,211],h:201},lamp:{x:146,y:104,z:203,power:26,adapt:.02}},zh={walls:[{n:"s",at:725,span:[814,954.5],color:10724776},{n:"n",at:862,span:[814,954.5],color:10724776},{n:"e",at:814,span:[725,862],color:10724776,open:[726,804]},{n:"w",at:954.5,span:[725,862],color:10724776}],racks:[{rect:[913,726.5,953,816.5],h:180,shelves:5,side:2},{rect:[863,820.5,953,860.5],h:180,shelves:5,side:3}],lamp:{x:884.25,y:793.5,power:1.05}},rr=11710122,pn={walls:[{n:"s",at:579,span:[361.5,525],color:rr},{n:"s",at:579,span:[582,607.5],color:rr},{n:"s",at:609.5,span:[524.6,582.4],color:rr,wall:[1,579]},{n:"w",at:525,span:[579,609.9],color:rr,wall:[1,579]},{n:"e",at:582,span:[579,609.9],color:rr,wall:[1,579]},{n:"n",at:862,span:[361.5,607.5],color:rr,open:[452.5,542.5,210,90]},{n:"e",at:361.5,span:[579,862],color:rr},{n:"w",at:607.5,span:[579,862],color:rr,open:[767,857]}],boiler:{x:458,back:635,w:67.5,body:63.5,deep:58,doors:64.5,top:66,belly:73.8,h:171,split:82,slit:148,burner:51},flue:{y:594,z:64,to:525},tank:{x:397,y:650,r:33.5,h:110},blue:{x:380,y:598,r:16,z:[151,188]},grey:{x:584,y:636,r:18,h:52},racks:{x:[363.5,393.5],y:[[706,766],[766,826]],h:130},strips:[[207,839.5,[47,20,30,30,20]],[180,839.5,[47,20,30,30,20]]],fuses:{x:[408.5,437.5],z:[129,229]},soot:{x:[543.5,563.5],z:[30,60]},grille:{x:[558.5,573.5],z:[221,251]},water:{y:851,copper:61,white:53,from:513,split:446,meter:402,end:371},bins:{rect:[569,667,604,757],z:80,colors:[3116885,1722296,15779870]},lamp:{x:484.5,y:720.5,rim:201,power:1.1}},Oo=13026241,gn={room:[877,32,1284,364.5],walls:[{n:"s",at:32,span:[877,1284],color:8368560,open:[946,1215,230]},{n:"e",at:877,span:[32,392],color:8368560},{n:"w",at:1284,span:[32,426.5],color:Oo}],tv:{y:180,z:130,w:145,h:83},cabinet:{y0:72,y1:292,d:42,z0:8,h:40,splits:[[156,163],[218,225]]},speakers:[[879,295,914,321],[879,45.5,914,71.5]],aquarium:{rect:[880,326,915,361],h:84,tank:38},curtains:{rod:[890,1272],z:245,panels:[[899,948],[1213,1262]]},sofa:{x0:1078,x1:1282,y0:46,y1:300,d:98},table:{x:1124,y:204,w:80,l:80,h:42},rug:{x:1124,y:204,r:50},clock:{y:186,z:172,r:40},ac:{y0:246,y1:346,z0:214,z1:244},strip:{x:1279,y:37,h:200,power:6},under:{power:4},tree:{x:1010,y:92,r:50,h:165},moose:[[932,61],[949,73]],gift:{x:938,y:104,w:21,h:21},bauble:{x:1e3,y:176,r:27},lamp:{x:1080,y:205,z:230,power:36,adapt:.008}},_s={walls:[{n:"w",at:1284,span:[426.5,579],color:Oo,open:[426.5,517,230]},{n:"e",at:965.5,span:[552,579],color:Oo},{n:"n",at:552,span:[877,965.5],color:10003376,open:[877,903.5]}],table:{x:1196,y:471.75,l:160,w:80,h:76},chairs:[1157,1235],seat:48,plant:{x:1196,y:471.75,r:21,h:27,leaves:22,blooms:1},floorPlant:{x:1200,y:624,r:42,h:82,leaves:34,blooms:4},pendants:{step:32,z:186,power2:.62,power1:.31}},un={room:[965.5,579,1284,912],walls:[{n:"w",at:1284,span:[579,912],color:Oo},{n:"e",at:965.5,span:[579,912],color:Oo},{n:"n",at:912,span:[965.5,1284],color:Oo,open:[1054,1194,230,93]}],depth:58,top:94.5,thick:3.8,plinth:10,drawers:[41.7,73.8],upper:{z0:151.4,z1:224,mid:189,depth:37},towerH:224,south:{filler:4,doors:[43.5,34.5,34.5,44.5,36.5]},east:{tower:[689.5,750],hob:[789,849],uppers:[750,789,849,911.5]},west:{end:689.5,split:789,sink:[974.6,795.2,1018.6,857.2],bowl:[978,798.5,1015,835.5],tap:[981.2,840.6],uppers:[689.5,737,788,849,911.5]},display:{rect:[1244,654.5,1283.5,689.3],h:224},fridge:{at:[966.5,594.8,686],h:179,d:69,split:645.3},tops:{airfryer:{x:1086,y:892,turn:180},kettle:{x:1046,y:895,turn:180},coffee:{x:1256,y:883,turn:225},thermomix:{x:996,y:891,turn:135},soda:{x:979,y:867.5,turn:90}},blind:{rod:[1023,1225],z:244,span:[1045,1204],bottom:163},stars:[[1049,196],[1072,150],[1095,199],[1118,151],[1141,201],[1164,149],[1187,197],[1210,152]].map(([i,t],e)=>[i,t,e%2===1]),pendant:{x:1124.75,y:744,z:186,a:8,h:50,power:.85},spots:{xs:[1032,1124.75,1217],y:872,power:.42}},U0=["plakat_1","plakat_2","plakat_3","obraz","szalik","koszulka"],Hh=["lustro_wc","sypialnia_2","sypialnia_1","panele_pn","pasek_pd","pasek_salon","pasek_rtv","choinka","domki","jadalnia_2","jadalnia_1","kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"],O0=[[383.5,894,932.5,951,-2.5],[383.5,951,932.5,979,-16.5]],D0=(([i,,t])=>(i+t)/2)(Qn.find(i=>i.id==="salon").rect),Jn={x:[D0-200,D0+200],depth:400,top:or+14,board:14,gap:.5,thick:2.5},qf=Array.from({length:Math.floor(Jn.depth/(Jn.board+Jn.gap))},(i,t)=>{let e=-Jn.gap-t*(Jn.board+Jn.gap);return[e-Jn.board,e]}),sl={x:[383.5,932.5],levels:[[894,952,0,-14,4],[952,981,-14,or,2]],skirting:8},mi={over:60,soffit:Bh,fascia:297,pitch:30,chimney:[551,575,613,620],chimneyTop:596},In={x0:383.5,x1:932.5,y:894},Fh=(i,t,e)=>Array.from({length:e},(n,s)=>i+(t-i)*s/(e-1)),Nr=(()=>{let i=mi.over/2,t=Fh(-i,Ie.w+i,4),e=-i,n=Ie.d+i,s=Ie.d/2;return[[t[0],n],[t[1],n],[t[2],n],[t[3],n],[t[3],s],[t[3],e],[t[2],e],[t[1],e],[t[0],e],[t[0],s]].map(([r,o],l)=>({n:l+1,x:r,y:o,group:[0,3,5,8].includes(l)?"halogen_rogi":"halogen_srodki"}))})(),F0=(()=>{let t=Ie.d+15,e=In.y+15,n=In.x1-15,s=In.x0+15;return[...Fh(Ie.w+15,n,9).map(r=>({x:r,y:t})),...Fh(n,s,12).map(r=>({x:r,y:e})),...Fh(s,-15,9).map(r=>({x:r,y:t}))]})(),Gh=(()=>{let i=[29,33,25,34,38,25,33,27,39,32,40,32,26,23,40,31,28,38,33,25,39,34],t=mi.over+3,e=[[-t,-t],[Ie.w+t,-t],[Ie.w+t,Ie.d+t],[-t,Ie.d+t]],n=[];return e.forEach(([s,r],o)=>{let[l,a]=e[(o+1)%4],c=Math.round(Math.hypot(l-s,a-r)/20);for(let h=0;h<c;h++)n.push({x:s+(l-s)*h/c,y:r+(a-r)*h/c,len:i[n.length%i.length]})}),n})(),ts=[{id:"taras",x:916,y:0,dir:-1,top:230},{id:"taras",x:1245,y:0,dir:-1,top:230},{id:"kinkiet_sypialnia",x:267,y:0,dir:-1,top:230},{id:"kinkiety_wejscie",x:668.5,y:894,dir:1,top:230},{id:"kinkiety_wejscie",x:828,y:894,dir:1,top:230}],rl=["halogen_rogi","halogen_srodki","led_front","sople","taras","kinkiet_sypialnia","kinkiety_wejscie"],Vh=["wc","garderoba","salon","jadalnia","kuchnia","sypialnia","pokoj_pn","pokoj_pd","lazienka","wiatrolap","spizarnia","kotlownia"];{let i=(n,s)=>{for(let[r,o]of s){if(!Le[n].includes(r))throw new Error(`Inna wersja three: ${n}`);Le[n]=Le[n].replaceAll(r,o)}},t="varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];",e=[["vPointShadowCoord[ i ]","( pointShadowMatrix[ i ] * vPointShadowWorld )"]];i("shadowmap_pars_vertex",[[t,"varying vec4 vPointShadowWorld;"]]),i("shadowmap_vertex",[["vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;","vPointShadowWorld = shadowWorldPosition;"]]),i("shadowmap_pars_fragment",[[t,`varying vec4 vPointShadowWorld;
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];`]]),i("lights_fragment_begin",e),i("shadowmask_pars_fragment",e)}function Yn(i,t,e,n){let s=new Ba(16777215,0,1100,.45);return s.position.set(t,e,n),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{near:10,far:1100}),s.shadow.bias=-1e-4,s.shadow.normalBias=1,s.shadow.radius=3,s.shadow.autoUpdate=!1,s.visible=!1,i.add(s),{tint(r,o){s.color.setRGB(...r.map(l=>l/255),de),s.intensity=o},refresh(){s.shadow.needsUpdate=!0},set(r,o,l){s.visible=r,s.color.setRGB(...o.map(a=>a/255),de),s.intensity=l,s.shadow.needsUpdate=!0}}}function Wh(i){let t;return e=>{t??=[...new Set(i())].map(n=>[n,n.color.clone()]);for(let[n,s]of t)n.color.copy(s).multiplyScalar(e)}}var Yf=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new zn(n);return s.colorSpace=de,s.anisotropy=8,s};function B0({add:i,box:t,rod:e,mat:n}){let s=17,r=()=>(s=s*16807%2147483647)/2147483647,o=n(1776413,{roughness:.5}),l=n(13214546,{roughness:.3,metalness:.4}),a=(b,C,H,F,k,P,I)=>i(new ye(b,C,H,28),F,k,P+H/2,I),c=(b,C,H,F,k,P=1,I=1,N=1)=>i(new ve(b,24,16).scale(P,I,N),C,H,F,k),h=(b,C,H,F,[k,P],I,N,O)=>{let T=[];for(let $=0;$<F;$++){let E=r()*Math.PI*2,L=k+r()*(P-k),U=I*(.2+r()*.8),W=-Math.sin(E),z=Math.cos(E),Y=tt=>[b+Math.cos(E)*(1+U*tt*tt),C+L*(tt-.18*tt*tt*U/I),H+Math.sin(E)*(1+U*tt*tt)];for(let tt=0;tt<5;tt++){let ht=Y(tt/5),mt=Y((tt+1)/5),pt=N*(1-tt/5),vt=N*(1-(tt+1)/5),ut=[ht[0]-W*pt,ht[1],ht[2]-z*pt],X=[ht[0]+W*pt,ht[1],ht[2]+z*pt],q=[mt[0]+W*vt,mt[1],mt[2]+z*vt],B=[mt[0]-W*vt,mt[1],mt[2]-z*vt];T.push(...ut,...X,...q,...ut,...q,...B)}}let G=new Be;G.setAttribute("position",new ue(T,3)),G.computeVertexNormals(),i(G,O)},u=n(5073724,{side:Se}),f=n(3360570,{side:Se}),[p,d,_,m]=Mi.shelf.rect,[g,y,R]=Mi.shelf.trays.map(b=>b+1),v=(d+m)/2;{let b=_-11;a(6,5,12,o,b,R,v),h(b,R+11,v,70,[38,72],13,.45,u);for(let[C,H,F]of[[7,-8,74],[-10,-4,70]])e([b,R+11,v],[b+C,R+F-8,v+H],.25,n(12167288)),c(2.4,n(15128244,{roughness:1}),b+C*1.08,R+F,v+H*1.08,1,3.6,1)}{let b=p+7.5;a(3.6,3.6,9,n(10119989,{roughness:.5}),b,R,v-3),a(3.9,3.9,12,n(14674154,{transparent:!0,opacity:.35,roughness:.1,depthWrite:!1}),b,R,v-3).castShadow=!1,a(2.6,2.6,2,n(12159573),b,R+12,v-3)}t([p+5,d+3,_-5,m-3],y,y+.8,n(5600636,{roughness:1})),a(4.6,3.8,7,o,(p+_)/2,y+.8,v),h((p+_)/2,y+7.5,v,26,[6,10],5,.8,f);{let b=p+9,C=v-5;a(3.2,2.8,5,o,b,g,C),e([b,g+5,C],[b+1,g+13,C],.3,u);for(let[H,F,k]of[[0,13,0],[-3,11,1],[3.5,12,-1],[1,16,1]])c(2.3,n(14256796,{roughness:.9}),b+H,g+F,C+k,1,.7,1),c(.8,n(11026268),b+H,g+F+1,C+k)}{let b=_-9,C=v+3;a(3.6,3.6,.6,o,b,g,C),i(new mn(3.9,.3,8,40).rotateX(Math.PI/2),n(6253170,{roughness:.3}),b,g+1,C),c(5,n(3422011,{roughness:1}),b,g+4.9,C,1,.9,1)}{let{rect:[b,,C,H],top:F}=Mi.vanity,k=(b+C)/2+12,P=H-5,I=new le({roughness:.3,map:Yf(256,256,(N,O,T)=>{N.fillStyle="#19181a",N.fillRect(0,0,O,T);for(let G=0;G<7;G++){let $=r()*O,E=r()*T;N.beginPath(),N.moveTo($,E);for(let L=0;L<6;L++)N.lineTo($+=(r()-.3)*50,E+=(r()-.4)*50);N.strokeStyle=G%3?"#b98f45":"#d8d2c8",N.lineWidth=1.5+r()*2.5,N.stroke()}})});a(3.4,3.4,13,I,k,F,P),a(1.4,1.4,2,l,k,F+13,P),a(.5,.5,3,l,k,F+15,P),e([k,F+18,P+1],[k,F+17.6,P-4],.6,l)}let[A,S,x]=nl.rect,M=nl.h,j=(A+x)/2;{let b=S+11;a(6.2,6.2,9,l,j,M,b),a(6.5,6.5,2,l,j,M+8,b);let C=M+10;t([j-3,b-3,j+3,b+3],C+.4,C+3.5,n(12618302,{roughness:.4})),t([j-3.4,b-3.4,j+3.4,b+3.4],C,C+8.5,n(15199726,{transparent:!0,opacity:.4,roughness:.1,depthWrite:!1})).castShadow=!1,a(1.6,1.6,2.5,n(13225168,{roughness:.25,metalness:.35}),j,C+8.5,b);for(let[H,F]of[[-3,-6],[2,-4],[3,1],[-2,4],[1,7]])e([j,C+3,b],[j+H,C+22,b+F],.22,n(12618318))}{let b=S+26,C=42,H=20,F=x-7,k=[[0,6],[3,9.5],[0,13],[31,13],[31,17],[C,9.5],[31,2],[31,6]],P=new _e(k.map(G=>new It(...G))),I=G=>G.rotateY(-Math.PI/2),N=n(12853279,{roughness:.5});i(I(new Ne(P,{depth:2,bevelEnabled:!1})),N,F,M,b),t([F-2,b+3,F,b+7],M,M+7,N),t([F-2,b+26,F,b+30],M,M+7,N);let O=new le({transparent:!0,roughness:.6,depthWrite:!1,map:Yf(840,400,G=>{G.textAlign="center",G.lineJoin="round",G.strokeStyle="#c4201f",G.fillStyle="#f4efe8",G.font="italic bold 170px Georgia, serif",G.lineWidth=34,G.strokeText("Santa",330,142),G.fillText("Santa",330,142),G.font="bold 84px Arial, sans-serif",G.fillText("Stop here!",350,228)})});i(I(new ke(C,H)),O,F-2.15,M+H/2,b+C/2).castShadow=!1;let T=n(16447212,{roughness:.3});for(let[G,$]of[[5,6.7],[11,6.7],[17,6.7],[23,6.7],[29,6.7],[32.4,4.6],[35.6,7],[38.8,9.5],[35.6,12],[32.4,14.4]])c(.7,T,F-2.3,M+$,b+G)}{let{y:b,z:C,w:H,h:F}=Mi.wallArt,k=Mi.room[0]+.5,P=new le({roughness:.8,map:Yf(520,560,(O,T,G)=>{O.fillStyle="#27474a",O.fillRect(0,0,T,G),O.fillStyle="#d9bd8e",O.fillRect(10,10,T-20,G-20);let $=(U,W,z,Y)=>{O.fillStyle=Y;for(let tt of[0,Math.PI/4])O.save(),O.translate(U,W),O.rotate(tt),O.fillRect(-z,-z,2*z,2*z),O.restore()},E=46;for(let U=36;U<T-20;U+=E*.96)for(let W=36;W<G-20;W+=E*.97){if(U>80&&U<T-80&&W>80&&W<G-80)continue;let z=(Math.round(U/E)+Math.round(W/E))%2;$(U,W,13,z?"#1f5a60":"#8a6a45"),$(U,W,6,"#e7d1a8")}O.fillStyle="#e6cfa4",O.fillRect(74,74,T-148,G-148),O.strokeStyle="#9c7a4d",O.lineWidth=3,O.strokeRect(74,74,T-148,G-148);for(let U=130;U<G-100;U+=34)O.beginPath(),O.moveTo(78,U),O.lineTo(T-78,U),O.globalAlpha=.35,O.stroke(),O.globalAlpha=1;let L=T/2;O.beginPath(),O.moveTo(L-72,G-118),O.lineTo(L-72,250),O.arc(L,250,72,Math.PI,0),O.lineTo(L+72,G-118),O.closePath(),O.fillStyle="#b4c1c7",O.fill(),O.lineWidth=12,O.strokeStyle="#2c2a28",O.stroke(),O.fillStyle="#6b4c2c",O.font="bold 34px Georgia, serif",O.textAlign="center",O.fillText("TUNISIA",L,G-84)})}),I=O=>O*H/520,N=n(11571039);t([k,b-H/2,k+1.2,b+H/2],C-F/2,C+F/2,N),i(new ke(H,F).rotateY(Math.PI/2),P,k+1.3,C,b).castShadow=!1,t([k+1.2,b-I(115),k+3.4,b+I(115)],C+F/2-I(150),C+F/2-I(112),n(3116966,{roughness:.6}));for(let[O,T]of[[-1,10119740],[1,2382430]]){let G=i(new Ce(.4,I(250),I(72)).translate(0,0,O*I(36)),n(T),k+1.6,C-I(52),b+O*I(76));G.rotation.y=O*1.05}}}var xb=Array.from({length:13},(i,t)=>new oe().setHSL(t/12,1,.55)),yb=.62,_b=34;function k0({root:i,mat:t,wallHeight:e,ambient:n,surfaces:s=[]}){let r=new Map,o=(z,Y)=>{let tt=t(z,Y);return r.has(tt)||r.set(tt,tt.clone()),r.get(tt)},l=new be;l.userData.tap=["surface","wc"],i.add(l);let a=(z,Y,tt=0,ht=0,mt=0,pt=l)=>{let vt=new He(z,Y);return vt.position.set(tt,ht,mt),vt.castShadow=vt.receiveShadow=!0,pt.add(vt),vt},c=([z,Y,tt,ht],mt,pt,vt,ut)=>a(new Ce(tt-z,pt-mt,ht-Y),vt,(z+tt)/2,(mt+pt)/2,(Y+ht)/2,ut),h=([z,Y,tt,ht],[mt,pt,vt,ut],X,q,B)=>{let V=new _e([[z,-Y],[tt,-Y],[tt,-ht],[z,-ht]].map(nt=>new It(...nt)));return V.holes.push(new Mn([[mt,-pt],[vt,-pt],[vt,-ut],[mt,-ut]].map(nt=>new It(...nt)))),a(new Ne(V,{depth:q-X,bevelEnabled:!1}).rotateX(-Math.PI/2),B,0,X)},u=(z,Y,tt,ht,mt)=>{let pt=new ot(...z),vt=new ot(...Y),ut=a(new ye(tt,tt,pt.distanceTo(vt),12),ht,0,0,0,mt);return ut.position.copy(pt).add(vt).multiplyScalar(.5),ut.quaternion.setFromUnitVectors(new ot(0,1,0),vt.sub(pt).normalize()),ut},f=o(15987180,{roughness:.25}),p=o(13225168,{roughness:.25,metalness:.35}),d=o(1776413,{roughness:.5});{let{wall:z,y:Y,len:tt,width:ht,top:mt}=Mi.toilet,pt=[],vt=tt*.45;pt.push([0,-ht*.46]);for(let J=0;J<=24;J++){let ct=-Math.PI/2+Math.PI*J/24;pt.push([vt+Math.cos(ct)*(tt-vt),Math.sin(ct)*ht/2])}pt.push([0,ht*.46]);let ut=[[8,.5,.45],[14,.62,.62],[24,.82,.85],[32,.95,.97],[mt-5,.97,.98]],X=pt.length,q=[],B=[];for(let[J,ct,yt]of ut)for(let[dt,K]of pt)q.push(z-dt*ct,J,Y+K*yt);for(let J=0;J<ut.length-1;J++)for(let ct=0;ct<X;ct++){let yt=J*X+ct,dt=J*X+(ct+1)%X;B.push(yt,dt,yt+X,dt,dt+X,yt+X)}for(let J=1;J<X-1;J++)B.push(0,J+1,J);let V=new Be;V.setAttribute("position",new ue(q,3)),V.setIndex(B),V.computeVertexNormals(),a(V,o(15987180,{roughness:.25,side:Se}));let nt=(J,ct,yt)=>a(new Ne(new _e(pt.map(([dt,K])=>new It(z-1.5-dt*J,-(Y+K*J)))),{depth:yt,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}).rotateX(-Math.PI/2),f,0,ct);nt(.96,mt-4.4,1.2),nt(.97,mt-1.6,1.4);let Z=Mi.flush;c([z-1,Y-Z.w/2,z,Y+Z.w/2],Z.z-Z.h/2,Z.z+Z.h/2,p),c([z-1.5,Y-Z.w/2+2,z-1,Y+2.6],Z.z-Z.h/2+2,Z.z+Z.h/2-2,d),c([z-1.5,Y+3.2,z-1,Y+Z.w/2-2],Z.z-Z.h/2+2,Z.z+Z.h/2-2,d)}{let{rect:[z,Y,tt,ht],bottom:mt,top:pt}=Mi.vanity,vt=(z+tt)/2,ut=[z+5,Y+4.5,tt-5,ht-10],X=o(3420984,{roughness:.3});h([z+1,Y+1,tt-1,ht],ut,mt,pt-4,X),h([z,Y,tt,ht],ut,pt-4,pt,f);let q=new Ce(ut[2]-ut[0],11,ut[3]-ut[1]);a(q,o(15987180,{roughness:.25,side:Kn}),(ut[0]+ut[2])/2,pt-5.6,(ut[1]+ut[3])/2).castShadow=!1,a(new ye(2.6,2.6,.8,24),p,vt,pt-10.6,(ut[1]+ut[3])/2),c([z+1,Y+.8,tt-1,Y+1.1],pt-16.3,pt-15.7,d),u([vt-8,pt-19,Y-1],[vt+8,pt-19,Y-1],.6,p);for(let B of[-7,7])u([vt+B,pt-19,Y-1],[vt+B,pt-19,Y+1],.4,p);a(new ye(2.2,2.4,9,20),p,vt,pt+4.5,ht-5),u([vt,pt+6,ht-5],[vt,pt+5,ht-16],1.1,p),u([vt,pt+9.5,ht-5],[vt,pt+12,ht-11],.8,p)}{let{rect:[z,Y,tt,ht],h:mt,trays:pt}=Mi.shelf,vt=o(13082472,{roughness:.6}),ut=1.8;for(let X of[z,tt-ut])c([X,Y,X+ut,Y+ut],0,mt-ut,vt),c([X,ht-ut,X+ut,ht],0,mt-ut,vt),c([X,Y,X+ut,ht],mt-ut,mt,vt);for(let X of pt){let q=[z+ut,Y+1,tt-ut,ht-1];c(q,X,X+1,d),h(q,[q[0]+1,q[1]+1,q[2]-1,q[3]-1],X+1,X+6,d)}}let _=new be;_.userData.tap=["lamp","lustro_wc"],_.userData.wall=[1,Mi.mirror.wall],i.add(_);let{x:m,z:g,r:y,hook:R,wall:v}=Mi.mirror,A=y-2.6,S=A-.7,x=2.4,M=5,j=z=>z.rotateY(Math.PI);a(new ye(y-.6,y-.6,x-.2,64).rotateX(Math.PI/2),d,m,g,v-x/2,_),a(j(new Pi(A,96)),o(11846087,{roughness:.12}),m,g,v-x,_);let b=new _e().absarc(0,0,y,0,Math.PI*2);b.holes.push(new Mn().absarc(0,0,A,0,Math.PI*2,!0)),a(new Ne(b,{depth:M-x+.2,bevelEnabled:!1,curveSegments:64}),d,m,g,v-M,_);let C=new ye(S,A,M-x-.3,96,1,!0).rotateX(Math.PI/2);C.setAttribute("color",new ue(new Float32Array(C.attributes.position.count*3).fill(1),3)),a(C,new hn({vertexColors:!0,toneMapped:!1,side:Se}),m,g,v-(M+x)/2+.1,_).castShadow=!1;for(let z of[-1,1])u([m,R,v-1.5],[m+z*y*.86,g+y*.5,v-1.5],.6,d,_);a(new ye(2.4,2.4,4,24).rotateX(Math.PI/2),d,m,R,v-2,_);let H=document.createElement("canvas");H.width=H.height=256;let F=H.getContext("2d"),k=new zn(H);k.colorSpace=de;let P=new He(j(new Pi(S,96)),new hn({map:k,transparent:!0,depthWrite:!1,toneMapped:!1}));P.position.set(m,g,v-x-.15),_.add(P);let I=(z,Y,tt=1)=>{let ht=Y?[new oe().setRGB(...Y.map(B=>B/255),de)]:xb,mt=B=>{let V=B*(ht.length-1),nt=Math.min(Math.floor(V),Math.max(0,ht.length-2));return ht.length===1?ht[0]:ht[nt].clone().lerp(ht[nt+1],V-nt)},pt=C.attributes.color,vt=C.attributes.position,ut=new oe(14276562);for(let B=0;B<pt.count;B++){let V=z?mt((Math.atan2(vt.getY(B),vt.getX(B))/(2*Math.PI)+1)%1):ut;pt.setXYZ(B,V.r,V.g,V.b)}if(pt.needsUpdate=!0,P.visible=z,!z)return;F.globalCompositeOperation="source-over",F.clearRect(0,0,256,256);let X=F.createConicGradient(Math.PI,128,128);for(let B=0;B<=12;B++)X.addColorStop(B/12,`#${mt(B/12).getHexString()}`);F.fillStyle=X,F.fillRect(0,0,256,256),F.globalCompositeOperation="destination-in";let q=F.createRadialGradient(128,128,0,128,128,128);q.addColorStop(0,"rgba(0,0,0,.03)"),q.addColorStop(.55,"rgba(0,0,0,.12)"),q.addColorStop(.82,"rgba(0,0,0,.42)"),q.addColorStop(1,"rgba(0,0,0,1)"),F.fillStyle=q,F.fillRect(0,0,256,256),P.material.opacity=.35+.65*tt,k.needsUpdate=!0};I(!1),B0({add:a,box:c,rod:u,mat:o});let{x:N,y:O,r:T}=Mi.plafon,G=new le({color:16052974,roughness:.4,transparent:!0,opacity:.45,emissive:0}),$=a(new ye(T,T-1.5,6,48),G,N,e-4,O);$.castShadow=!1,$.userData.tap=["room","wc"];let E=a(new mn(T,.9,10,64).rotateX(Math.PI/2),o(16052974,{roughness:.4}),N,e-1,O);E.castShadow=!1,E.userData.tap=["room","wc"];let L=Yn(i,N,e-12,O),U=Wh(()=>[...r.values(),...s]);return{setLamp:I,setPlafon:(z,Y,tt=1)=>{L.set(z,Y,_b*(.3+.7*tt)),U(z?n.eye("wc",1/yb-1):1),G.emissive.setRGB(...Y.map(ht=>ht/255),de),G.emissiveIntensity=z?.6+.6*tt:0,G.opacity=z?.8:.45},refreshShadows:L.refresh}}var ol=new ot;function zi(i,t,e,n,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),a=Math.PI/4;ol.copy(t),ol[n]=0,ol.normalize();let c=.5*o/(o+l),h=1-ol.angleTo(i)/a;return Math.sign(ol[e])===1?h*c:l/(o+l)+c+c*(1-h)}var vs=class i extends Ce{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let a=new ot,c=new ot,h=new ot(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,d=u.length/6,_=new ot,m=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(a.x)+c.x*r,u[g+1]=h.y*Math.sign(a.y)+c.y*r,u[g+2]=h.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/d)){case 0:_.set(1,0,0),p[y+0]=zi(_,c,"z","y",r,n),p[y+1]=1-zi(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),p[y+0]=1-zi(_,c,"z","y",r,n),p[y+1]=1-zi(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),p[y+0]=1-zi(_,c,"x","z",r,t),p[y+1]=zi(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),p[y+0]=1-zi(_,c,"x","z",r,t),p[y+1]=1-zi(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),p[y+0]=1-zi(_,c,"x","y",r,t),p[y+1]=1-zi(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),p[y+0]=zi(_,c,"x","y",r,t),p[y+1]=1-zi(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function z0(i,t){try{let e=new Intl.DateTimeFormat("en-GB",{hour:"numeric",minute:"numeric",hourCycle:"h23",timeZone:t}).formatToParts(i);return["hour","minute"].map(n=>+e.find(s=>s.type===n).value)}catch{return[i.getHours(),i.getMinutes()]}}var H0=(i,t)=>[i,t].map(e=>String(e).padStart(2,"0")).join(":");var Xe=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new zn(n);return s.colorSpace=de,s.anisotropy=8,s},vb={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111",":":"000010000010000"},Ni=new hn({colorWrite:!1,depthWrite:!1});function $n({root:i,mat:t,wallHeight:e,room:n}){let s=new Map,r=[],o=(C,H)=>{let F=t(C,H);return s.has(F)||s.set(F,F.clone()),s.get(F)},l=(C,H={})=>{let F=new le({map:C,emissiveMap:C,emissive:0,roughness:.95,...H});return r.push(F),F},a=new be;a.userData.tap=["surface",n],i.add(a);let c=(C,H,F=0,k=0,P=0,I=a)=>{let N=new He(C,H);return N.position.set(F,k,P),N.castShadow=N.receiveShadow=!0,I.add(N),N},h=(...C)=>{for(let H of C)H.userData.tap=["room",n],H.castShadow=!1},u=([C,H,F,k],P,I,N,O=0,T=a)=>c(O?new vs(F-C,I-P,k-H,4,O):new Ce(F-C,I-P,k-H),N,(C+F)/2,(P+I)/2,(H+k)/2,T),f=(C,H,F,k,P,I,N,O)=>c(new ye(C,H,F,28),k,P,I+F/2,N,O),p=(C,H,F,k,P)=>{let I=new ot(...C),N=new ot(...H),O=c(new ye(F,F,I.distanceTo(N),8),k,0,0,0,P);return O.position.copy(I).add(N).multiplyScalar(.5),O.quaternion.setFromUnitVectors(new ot(0,1,0),N.sub(I).normalize()),O},d=(C,H,F,k,P,I,N,O)=>{let T=new ve(1,40,24),G=T.attributes.position,$=L=>Math.sign(L)*Math.abs(L)**.45;for(let L=0;L<G.count;L++){let U=G.getX(L),W=G.getY(L),z=G.getZ(L),Y=Math.hypot(U,z)||1,tt=Math.max(Math.abs(U),Math.abs(z))/Y||1,ht=U/Y*Y**.6/tt**.8,mt=z/Y*Y**.6/tt**.8;G.setXYZ(L,ht*C/2,$(W)*Math.abs(W)**.35*F/2,mt*H/2),T.attributes.uv.setXY(L,ht/2+.5,mt/2+.5)}T.computeVertexNormals();let E=c(T,k,P,I,N);return E.rotation.z=O,E},_=([C,H,F,k],P,I,N,O,T,G)=>{let $=(U,W,z)=>{let Y=new U,[tt,ht,mt,pt]=[C+W,H+W,F-W,k-W];return Y.moveTo(tt+z,ht),Y.lineTo(mt-z,ht),Y.quadraticCurveTo(mt,ht,mt,ht+z),Y.lineTo(mt,pt-z),Y.quadraticCurveTo(mt,pt,mt-z,pt),Y.lineTo(tt+z,pt),Y.quadraticCurveTo(tt,pt,tt,pt-z),Y.lineTo(tt,ht+z),Y.quadraticCurveTo(tt,ht,tt+z,ht),Y},E=(U,W,z)=>c(new Ne(U,{depth:z-W,bevelEnabled:!1,curveSegments:10}).rotateX(Math.PI/2),G,0,z,0);E($(_e,.4,T),P,N);let L=$(_e,0,T);return L.holes.push($(Mn,O,Math.max(T-O*.4,1))),E(L,P,I)},m=C=>{let H=o(bi.find(F=>F.id===n)?.floor==="panel"?12237498:12169896,{roughness:.7});for(let{n:F,at:k,span:[P,I],open:N,color:O,tile:T,joint:G=P,wall:$}of C){let E=T||o(O,{roughness:.95,side:Se}),L=N?.[3]||0,U=F==="n"||F==="s",W=F==="s"||F==="e"?1:-1,z=e-.2,Y=[[P,0]];N&&!L&&Y.push([N[0],0],[N[0],N[2]??wn],[N[1],N[2]??wn],[N[1],0]),Y.push([I,0],[I,z],[P,z]);let tt=Z=>Z.map(J=>new It(...J)),ht=new _e(tt(Y));L&&ht.holes.push(new Mn(tt([[N[0],L],[N[0],N[2]],[N[1],N[2]],[N[1],L]])));let mt=new ki(ht),{position:pt,normal:vt,uv:ut}=mt.attributes,X=k+W*.4;for(let Z=0;Z<pt.count;Z++){let J=pt.getX(Z),ct=pt.getY(Z);T&&ut.setXY(Z,(J-G)/T.userData.w,ct/T.userData.h),U?(pt.setXYZ(Z,J,ct,X),vt.setXYZ(Z,0,0,W)):(pt.setXYZ(Z,X,ct,J),vt.setXYZ(Z,W,0,0))}(F==="n"||F==="e")&&mt.index.array.reverse();let q=$||[U?1:0,k],B=c(mt,E);B.castShadow=!1,B.userData.wall=q;let V=(Z,J,ct,yt,dt,K)=>{let[zt,Bt]=[k,k+W*ct].sort((Dt,$t)=>Dt-$t),Ht=u(U?[Z,zt,J,Bt]:[zt,Z,Bt,J],yt,dt,K);Ht.castShadow=!1,Ht.userData.wall=q};if(V(P,I,2.5,e-5,e-.3,o(15855596,{roughness:.45})),T)continue;let nt=8;for(let[Z,J]of N&&!L?[[P,N[0]-nt],[N[1]+nt,I]]:[[P,I]])J>Z&&V(Z,J,1.4,.3,6,H)}},g=(C,H,F,k)=>c(new Ne(new _e(C.map(P=>new It(...P))),{depth:F-H,bevelEnabled:!1}).rotateX(Math.PI/2),k,0,F,0),y=(C,H,F,k,P,I,N,O,T=1.5)=>{let G=C==="s"||C==="e"?1:-1,$=C==="s"||C==="n",[E,L]=[H+G*.5,H+G*2].sort((z,Y)=>z-Y);u($?[F-P/2,E,F+P/2,L]:[E,F-P/2,L,F+P/2],k-I/2,k+I/2,N);let U=new ke(P-2*T,I-2*T).rotateY({s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[C]),W=H+G*2.1;c(U,O,$?F:W,k,$?W:F).castShadow=!1},R=(C,H)=>{let F=new be;return F.userData.wall=[C,H],a.add(F),F},v=({rod:[C,H],z:F,span:[k,P],bottom:I},N,O,T,G)=>{let $=R(1,N),E=N+O*9,L=F-9,U=(L-I)/3;p([C,F,E],[H,F,E],1.1,G,$);for(let W of[C,H])c(new ve(2.4,14,10),G,W,F,E,$);for(let W=0;W<9;W++){let z=k+3+(P-k-6)*W/8;u([z-2.5,E-1.3,z+2.5,E+1.3],L-.5,F+1.3,T,0,$)}for(let W=0;W<3;W++)u([k,E-.6-W*.5,P,E+.6+W*.5],L-(W+1)*U+.4,L-W*U,T,0,$);u([k,E-2.6,P,E+2.6],I-3,I+4,T,1.2,$)},A=(C,H,F)=>{u([C-3,F-11,C+3,F+11],H,H+7.6,o(15855596,{roughness:.45}),1);let k=Xe(128,40,()=>{});c(new ke(20,6).rotateY(Math.PI/2),new hn({map:k,toneMapped:!1}),C+3.1,H+3.8,F).castShadow=!1;let P=(I,N)=>{let O=k.image.getContext("2d");O.fillStyle="#05070c",O.fillRect(0,0,128,40),O.fillStyle="#31b8ff",[...H0(I,N)].forEach((T,G)=>[...vb[T]].forEach(($,E)=>$==="1"&&O.fillRect(16+G*20+E%3*5,7+Math.floor(E/3)*5,4,4))),O.fillStyle="#ff4a3d",O.fillRect(100,34,18,3),k.needsUpdate=!0};return P(12,0),P},S=(C,H,F,k,P=29)=>{for(let I=0;I<5;I++){let N=I*1.2566+.3,O=C+Math.cos(N)*P,T=H+Math.sin(N)*P;p([C,12,H],[O,7.5,T],1.8,F),c(new ve(3,12,10),k,O,3.4,T)}f(2.4,2.4,32,F,C,10,H)},x=()=>[...s.values(),...r],M;return{track:C=>(r.push(C),C),group:a,onWall:R,isLamp:h,mat:o,textured:l,add:c,tub:_,box:u,cyl:f,rod:p,cushion:d,prism:g,picture:y,blind:v,pixelClock:A,starBase:S,paintWalls:m,materials:x,respond:(C,H,F=[])=>{M??=[...x().map(k=>[k,k.color.clone(),!0]),...F.map(k=>[k,k.color.clone(),!1])];for(let[k,P,I]of M)k.color.copy(P).multiplyScalar(C),I&&k.emissive.copy(P).multiply(H)}}}var Hi=(i,t)=>{let e=new oe(0,0,0),n=new oe;for(let{on:s,rgb:r,power:o}of i)s&&e.add(n.setRGB(...r.map(l=>l/255),de).multiplyScalar(o*t));return e};function G0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let{onWall:r,mat:o,textured:l,add:a,box:c,cyl:h,rod:u,cushion:f,paintWalls:p,pixelClock:d,materials:_}=$n({root:i,mat:t,wallHeight:e,room:"sypialnia"}),m=23,g=()=>(m=m*16807%2147483647)/2147483647,y=o(15855596,{roughness:.45}),R=o(4396863,{roughness:.12,metalness:.15}),v=o(12896203,{roughness:.3,metalness:.4}),A=o(1513242,{roughness:.35}),[S,x,M,j]=ci.room;p(ci.walls);{let{y:$,w:E,len:L,head:U}=ci.bed,W=$-E/2,z=$+E/2,Y=M-U,tt=Y-L;c([tt-4,W-4,Y,W],12,36,y),c([tt-4,z,Y,z+4],12,36,y),c([tt-4,W,tt,z],12,36,y),c([tt+6,W+6,Y-6,z-6],.3,12,A),c([tt,W,Y,z],20,50,o(8358540,{roughness:1}),5),c([Y,W+9,M-1,z-9],12,96,R);for(let Z of[W-5,z-9])c([Y-1,Z,M-.5,Z+14],.3,98,y);let ht=(Z,J,ct,yt)=>{Z.fillStyle="#7d62a8";for(let dt=0;dt<6;dt++)Z.save(),Z.translate(J,ct),Z.rotate(dt*Math.PI/3),Z.beginPath(),Z.ellipse(yt*.6,0,yt*.55,yt*.22,0,0,7),Z.fill(),Z.restore()},mt=Z=>Xe(1024,640,(J,ct,yt)=>{let dt=0;for(let[K,zt,Bt]of Z){J.fillStyle=zt,J.fillRect(dt*ct,0,(K-dt)*ct+1,yt);let Ht=(K-dt)*ct;if(Bt)for(let Dt=0;Dt<Bt;Dt++){let $t=dt*ct+Ht*(.15+g()*.7),Zt=yt*(Dt+.2+g()*.6)/Bt;J.strokeStyle=Bt>6?"rgba(70,52,92,.75)":"rgba(80,50,110,.6)",J.lineWidth=2,J.beginPath(),J.moveTo($t,Zt),J.quadraticCurveTo($t+(g()-.5)*90,Zt+60,dt*ct+Ht*(.2+g()*.6),Math.min(yt,Zt+130)),J.stroke(),Bt>6?ht(J,$t,Zt,20+g()*9):(J.fillStyle="#d9c9ea",J.beginPath(),J.ellipse($t,Zt,9,4,g()*3,0,7),J.fill())}dt=K}J.globalAlpha=.025;for(let K=0;K<40;K++)J.fillStyle=g()<.5?"#000":"#fff",J.beginPath(),J.ellipse(g()*ct,g()*yt,30+g()*130,6+g()*16,g()*3,0,7),J.fill();J.globalAlpha=1}),pt="#33285c",vt="#a77fc0",q=l(mt([[.1,pt],[.32,vt,5],[.58,"#4c3a58"],[.86,"#e9e1da",9],[1,pt]])),B=Y-38,V=tt-3;for(let[Z,J]of[[W-7,$-.5],[$+.5,z+7]]){let ct=B-V,yt=J-Z,dt=new vs(ct,26,yt,6,7),K=dt.attributes.position;for(let zt=0;zt<K.count;zt++){let Bt=K.getX(zt)/ct,Ht=K.getZ(zt)/yt;dt.attributes.uv.setXY(zt,.5-Bt,.5-Ht)}a(dt,q,(V+B)/2,48,(Z+J)/2)}let nt=l(Xe(128,128,Z=>{Z.fillStyle=vt,Z.fillRect(0,0,128,128),Z.fillStyle=pt,Z.fillRect(0,78,128,50)}));for(let Z of[-1,1])f(46,74,16,nt,Y-22,58,$+Z*45,.35)}let b=($,E,L,U)=>{let W=o(4864562),z=o(11545186,{roughness:.7,side:Se});h(2.6,2,12,o(14279910,{transparent:!0,opacity:.5,roughness:.1,depthWrite:!1}),$,E,L).castShadow=!1;let Y=[$,E+2,L];for(let tt=1;tt<=7;tt++){let ht=[$+Math.sin(tt*.9)*3-tt*.7,E+2+U*tt/7,L+Math.cos(tt*1.3)*3];if(u(Y,ht,.3,W),Y=ht,tt>2)for(let mt=0;mt<5;mt++){let pt=mt*1.257+tt;a(new ve(2,10,6).scale(1,.35,.7),z,ht[0]+Math.cos(pt)*2,ht[1],ht[2]+Math.sin(pt)*2).rotation.set(.4,-pt,.3)}}};for(let[$,E]of ci.stands){let{w:L,d:U,h:W}=ci.stand,z=M-1-U,Y=$-L/2,tt=$+L/2;c([z+1.6,Y,M-1,tt],2,W-2,y),c([z-.5,Y-.5,M-1,tt+.5],W-2,W,y),c([z,Y+.4,z+1.6,tt-.4],W/2+.3,W-2.4,R),c([z,Y+.4,z+1.6,tt-.4],2.4,W/2-.3,y);for(let vt of[W*.73,W*.28])u([z-1.6,vt,$-8],[z-1.6,vt,$+8],.6,v);let ht=M-17,mt=$-E*3;h(5,5.5,1.5,y,ht,W,mt),h(.7,.7,7,v,ht,W+1.5,mt),h(8,5.5,13,o(15327437,{roughness:.9}),ht,W+8,mt),b(M-9,W,$+E*15,34);let pt=c([M-32,$+E*8-6,M-30.6,$+E*8+6],W,W+17,E>0?o(15129796):o(3811874));if(pt.rotation.z=-.15,E<0){let vt=M-27,ut=$+14;h(3.6,3.6,.6,A,vt,W,ut),a(new mn(3.9,.3,8,40).rotateX(Math.PI/2),o(6253170,{roughness:.3}),vt,W+1,ut),a(new ve(5,28,18).scale(1,.9,1),o(3422011,{roughness:1}),vt,W+4.9,ut)}}let C;{let{y0:$,y1:E,d:L,h:U}=ci.chest,W=S+1.5,z=W+L,Y=E-$,tt=Y*.33;c([W,$,z-1.8,E],2,U-2,y),c([W,$-.6,z+.6,E+.6],U-2,U,y);for(let[X,q]of[[$,$+tt],[E-tt,E]]){c([z-1.8,X+.3,z,q-.3],2.4,U-2.4,y);let B=(X+q)/2;u([z+1.8,U-13,B-9],[z+1.8,U-13,B+9],.7,v)}let ht=(U-4.8)/4;for(let X=0;X<4;X++){c([z-1.8,$+tt+.3,z,E-tt-.3],2.4+X*ht+.3,2.4+(X+1)*ht-.3,R);let q=2.4+(X+.72)*ht,B=($+E)/2;u([z+1.8,q,B-10],[z+1.8,q,B+10],.7,v)}let mt=($+E)/2,pt=W+14,{w:vt,h:ut}=ci.tv;c([pt-2,mt-vt/2,pt+1.6,mt+vt/2],U+7,U+7+ut,A),c([pt+1.6,mt-vt/2+1,pt+1.8,mt+vt/2-1],U+8.5,U+6+ut,o(723984,{roughness:.12}));for(let X of[-1,1])u([pt,U+7,mt+X*12],[pt+15,U+.8,mt+X*30],.8,v),u([pt,U+7,mt+X*12],[pt-9,U+.8,mt+X*26],.8,v);c([z-25,mt-24,z-2,mt+24],U,U+.4,o(2828846,{roughness:1})),C=d(z-11,U+.4,mt)}{let $=Xe(256,512,(E,L,U)=>{E.fillStyle="#6d4660",E.fillRect(0,0,L,U);for(let W=0;W<9e3;W++)E.fillStyle=["rgba(150,108,134,.5)","rgba(62,34,54,.5)","rgba(112,72,98,.6)"][W%3],E.fillRect(g()*L,g()*U,2,3)});c(ci.rug,.4,2.2,l($,{roughness:1}),.8)}{let{rod:[$,E],z:L,panels:U}=ci.curtains,W=r(1,x),z=x+11,Y=o(15328993,{roughness:1,side:Se});u([$,L,z],[E,L,z],1.2,v,W);for(let tt of[$,E])a(new ve(2.2,16,12),v,tt,L,z,W);for(let[tt,ht]of U){let mt=Math.round((ht-tt)/11),pt=new ke(ht-tt,L+2,mt*10,1),vt=pt.attributes.position;for(let ut=0;ut<vt.count;ut++)vt.setZ(ut,Math.sin((vt.getX(ut)/(ht-tt)+.5)*mt*Math.PI*2)*(vt.getY(ut)>0?3.6:4.8));pt.computeVertexNormals(),a(pt,Y,(tt+ht)/2,(L+4)/2+1,z,W)}}{let{x:$,z:E,w:L,h:U}=ci.picture,W=l(Xe(128,176,z=>{z.fillStyle="#e6dcd0",z.fillRect(0,0,128,176),z.fillStyle="rgba(120,80,104,.8)";for(let[Y,tt,ht]of[[60,60,9],[34,104,12],[98,96,9],[84,136,12]])z.beginPath(),z.ellipse(Y,tt,ht,ht*.55,.3,0,7),z.fill()}));c([$-L/2,j-2,$+L/2,j-.5],E-U/2,E+U/2,o(11041605,{roughness:.4})),a(new ke(L-3,U-3).rotateY(Math.PI),W,$,E,j-2.1).castShadow=!1;for(let[z,Y]of ci.switches)c([z,j-1.6,Y,j-.4],101,109,y)}let{x:H,y:F,canopy:k,pendants:P}=ci.chandelier,I=new le({color:10984075,roughness:.5,transparent:!0,opacity:.35,depthWrite:!1}),N=[a(new ye(k,k,3,48),I,H,e-3,F),a(new mn(k,.7,8,64).rotateX(Math.PI/2),o(10984075),H,e-3,F)];for(let $ of N)$.castShadow=!1,$.raycast=()=>{};let O=(()=>{let $=[[-11,5.5],[-5,8],[2,8],[8,6],[11,3.5]],E=7,L=(W,z)=>{let Y=(z+W%2/2)/E*Math.PI*2;return new ot(Math.cos(Y)*$[W][1],$[W][0],Math.sin(Y)*$[W][1])},U=[];for(let W=0;W<$.length;W++)for(let z=0;z<E;z++)U.push([L(W,z),L(W,z+1)]),W+1<$.length&&U.push([L(W,z),L(W+1,z)],[L(W,z),L(W+1,W%2?z+1:z-1)]);return U})(),T={};for(let[$,E]of[["sypialnia_2",ci.chandelier.power2],["sypialnia_1",ci.chandelier.power1]]){let L=new be;L.userData.tap=["lamp",$],i.add(L);let U=new le({color:14203274,roughness:.4,emissive:0}),W=new le({color:15921128,roughness:.4,emissive:0}),z=P[$];for(let[tt,ht,mt]of z){let pt=H+tt,vt=F+ht,ut=e-mt;u([pt,e-4,vt],[pt,ut+11,vt],.25,o(13617858),L).castShadow=!1;let X=new oi(new ye(.38,.38,1,5),U,O.length),q=new Pn;O.forEach(([B,V],nt)=>{q.position.copy(B).add(V).multiplyScalar(.5),q.scale.set(1,B.distanceTo(V),1),q.quaternion.setFromUnitVectors(new ot(0,1,0),V.clone().sub(B).normalize()),q.updateMatrix(),X.setMatrixAt(nt,q.matrix)}),X.position.set(pt,ut,vt),L.add(X),a(new ve(12,12,8),Ni,pt,ut,vt,L).castShadow=!1,a(new ve(4.2,20,14),W,pt,ut,vt,L).castShadow=!1}let Y=tt=>z.reduce((ht,mt)=>ht+mt[tt],0)/z.length;T[$]={bulb:Yn(i,H+Y(0),e-Y(2),F+Y(1)),cage:U,glow:W,power:E,on:!1}}let G=Wh(()=>[..._(),s]);return{setTime:C,refreshShadows(){for(let $ of Object.values(T))$.bulb.refresh()},setLamp($,E,L,U=1){let W=T[$];W.on=E,W.bulb.set(E,L,W.power*(.3+.7*U)),W.glow.emissive.setRGB(...L.map(Y=>Y/255),de),W.cage.emissive.copy(W.glow.emissive),W.glow.emissiveIntensity=E?1:0,W.cage.emissiveIntensity=E?.35:0;let z=Object.values(T).reduce((Y,tt)=>Y+(tt.on?tt.power:0),0);G(z?n.eye("sypialnia",z*ci.chandelier.adapt):1)}}}var V0=["sypialnia_2","sypialnia_1"];function Gi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new Be;a.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+h);h+=i[f].attributes.position.count}a.setIndex(u)}for(let h in r){let u=W0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][f]);let d=W0(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(d)}}}return a}function W0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?pi:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),l=new yi(o,e,n),a=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=a/e;for(let f=0,p=h.count;f<p;f++)for(let d=0;d<e;d++){let _=h.getComponent(f,d);l.setComponent(f+u,d,_)}}else o.set(h.array,a);a+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var bb=new Float64Array(1),IE=new Int32Array(bb.buffer);function X0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=41,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:h,box:u,cyl:f,rod:p,cushion:d,picture:_,blind:m,starBase:g,paintWalls:y,respond:R}=$n({root:i,mat:t,wallHeight:e,room:"pokoj_pn"}),[v,A,S,x]=Ke.room,M=a(15724011,{roughness:.5}),j=a(14924206,{roughness:.6}),b=a(1776672,{roughness:.55}),C=a(12172223,{roughness:.3,metalness:.4}),H=a(13608563,{roughness:.6});y(Ke.walls);{let[ut,X,q,B]=Ke.sofa,V=c(Xe(64,128,(J,ct,yt)=>{for(let dt=0;dt<yt;dt++){let K=Math.abs(Math.sin(dt/yt*Math.PI*4))**.6;J.fillStyle=`rgb(${34+44*K},${40+48*K},${52+54*K})`,J.fillRect(0,dt,ct,1)}J.globalAlpha=.1;for(let dt=0;dt<40;dt++)J.fillStyle=o()<.5?"#000":"#cfd6e6",J.fillRect(o()*ct,o()*yt,12,5)}),{roughness:1});V.map.wrapS=V.map.wrapT=Cn;let nt=J=>{let{position:ct,uv:yt}=J.geometry.attributes;for(let dt=0;dt<ct.count;dt++)yt.setXY(dt,ct.getZ(dt)/60,(ct.getX(dt)-ct.getY(dt))/13);return J};nt(u([ut+2,X,q,B],2,42,V,4)),nt(u([ut+2,X+5,ut+17,B-5],40,74,V,5));let Z=(X+B)/2;for(let J of[-1,1])nt(d(50,82,20,V,ut+27,63,Z+J*42,-1.2)),nt(h(new Er(11,52,8,20).rotateZ(Math.PI/2),V,ut+52,52,Z+J*((B-X)/2-12)))}{let{rect:[ut,X,q,B],h:V}=Ke.desk;u([ut,X,q,B],V-2.5,V,b,1);for(let Ht of[ut+20,q-20])u([Ht-3.5,X+2,Ht+3.5,B-2],.4,3.5,b),u([Ht-4,X+25,Ht+4,X+33],3,V-2,b);let nt=ut+23,Z=X+28,J=17,ct=[];f(J+3,J+4,1.5,M,nt,V,Z),f(J,J-1,10,M,nt,V+1.5,Z);for(let Ht=0;Ht<14;Ht++){let Dt=Ht/14*Math.PI*2,$t=(Zt,ne)=>new ot(Math.cos(Dt)*Zt,ne,Math.sin(Dt)*Zt);ct.push(new En(new Un([$t(J-1,11),$t(J-1,28),$t(J-1,44),$t(J*.8,53),$t(J*.4,58),$t(1,60)]),14,.22,4))}for(let Ht=14;Ht<46;Ht+=4)ct.push(new mn(J-1,.18,4,32).rotateX(Math.PI/2).translate(0,Ht,0));h(Gi(ct.map(Ht=>Ht.toNonIndexed())),M,nt,V,Z),f(4,5,3,M,nt,V+59,Z),p([nt-J+1,V+24,Z],[nt+J-1,V+24,Z],.7,H);let yt=q-38,dt=X+22;f(7,7.5,1.5,M,yt,V,dt),p([yt,V+1,dt],[yt,V+32,dt],1,M),u([yt-20,dt-2.5,yt+2,dt+2.5],V+31,V+33,M,.8);let K=Ht=>a(Ht,{transparent:!0,opacity:.85,roughness:.25});[15186123,15116740,10476754].forEach((Ht,Dt)=>u([q-25,X+4,q-4,X+32],V+Dt*9,V+Dt*9+8.4,K(Ht),1));let zt=93,Bt=A-1;u([691,Bt-5,701,Bt+5],zt,zt+14,a(16053490,{transparent:!0,opacity:.8})),h(new Ds(8,7,4).rotateY(Math.PI/4),M,696,zt+17.5,Bt),f(.8,.8,8,H,724,zt,Bt);for(let Ht=0;Ht<4;Ht++)u([715+Ht*2,Bt-.8,733-Ht*2,Bt+.8],zt+7+Ht*6,zt+13+Ht*6,M);u([752,Bt-6,772,Bt+6],zt,zt+16,a(14258096)),[8367690,14205258,13194828,15328474].forEach((Ht,Dt)=>u([754+Dt*4,Bt-4,757+Dt*4,Bt+4],zt+1,zt+24-Dt*2,a(Ht)))}{let{x:ut,y:X}=Ke.chair;g(ut,X,M,M),u([ut-22,X-22,ut+22,X+20],42,49,a(14258069,{roughness:.9}),3);let q=u([ut-20,X+20,ut+20,X+24],56,96,M,1.9);q.rotation.x=.12,u([ut-3,X+14,ut+3,X+24],42,60,M);for(let B of[-1,1])p([ut+B*21,45,X],[ut+B*26,64,X],1,M),u([ut+B*26-2.5,X-12,ut+B*26+2.5,X+10],64,66.5,M,1);h(new ye(14,11,34,28,1,!0),a(2237223,{side:Se}),Ke.desk.rect[2]-42,17.5,Ke.desk.rect[1]+22)}let F=(ut,X,q)=>{p([ut,X,q],[ut-3,X,q],.8,j),h(new ve(2,14,10).scale(.6,1,1),M,ut-3.4,X,q)},k=([ut,X,q,B],V)=>{u([ut-1.5,X-1,q,B+1],V-2.5,V,j);for(let nt of[X,B-4])for(let Z of[ut,q-5])u([Z,nt,Z+5,nt+4],.3,V-2.5,M)},P=a(9276298),I=(ut,X,q,B,V)=>{u([ut+.5,X,ut+1.5,q],B,V,P),u([ut,X+.4,ut+1.4,q-.4],B+.4,V-.4,M)};{let ut=Ke.wardrobe.rect,X=Ke.wardrobe.h,[q,B,V,nt]=ut,Z=(B+nt)/2;k(ut,X),u([q+1.5,B+1,V,nt-1],9,X-2.5,M),I(q+.3,B+4,Z,35,X-6),I(q+.3,Z,nt-4,35,X-6),I(q+.3,B+4,nt-4,12,32),u([q,B+4,q+1.5,nt-4],32,34,j);for(let J of[-1,1])F(q,98,Z+J*6),F(q,22,Z+J*26)}{let ut=Ke.chest.rect,X=Ke.chest.h,[q,B,V,nt]=ut,Z=(B+nt)/2;k(ut,X),u([q+1.5,B+1,V,nt-1],9,X-2.5,M);for(let[K,zt]of[[B+4,Z],[Z,nt-4]])for(let[Bt,Ht]of[[31,55],[55,X-4]])I(q+.3,K,zt,Bt,Ht),F(q,(Bt+Ht)/2,(K+zt)/2);I(q+.3,B+4,nt-4,11,28),u([q,B+4,q+1.5,nt-4],28,30,j);for(let K of[-1,1])F(q,19,Z+K*28);let J=104,ct=new _e;ct.moveTo(-J/2,0),ct.lineTo(J/2,0),ct.lineTo(J/2,62),ct.bezierCurveTo(J/2-14,74,34,62,24,72),ct.bezierCurveTo(12,84,-12,84,-24,72),ct.bezierCurveTo(-34,62,-J/2+14,74,-J/2,62),h(new Ne(ct,{depth:1.8,bevelEnabled:!1,curveSegments:20}).rotateY(-Math.PI/2),M,V-3,X,Z).userData.keep=!0;let yt=new Pi(1,48).scale(17,23,1).rotateY(-Math.PI/2);h(yt,a(11450818,{roughness:.08,metalness:.35}),V-5,X+40,Z);let dt=[15316899,15785082,12034012,9422746,15986664,14252175];for(let K of[-1,1]){u([V-18,Z+K*(J/2)-.8,V-4,Z+K*(J/2)+.8],X,X+60,M);for(let zt of[16,34,50]){h(new ye(13,13,1.4,20,1,!1,K>0?Math.PI:-Math.PI/2,Math.PI/2),M,V-5,X+zt,Z+K*(J/2-1));for(let Bt=0;Bt<2;Bt++){let Ht=7+o()*5;f(1.5,1.6,Ht,a(dt[Math.floor(o()*6)],{roughness:.4}),V-8-Bt*3,X+zt+.7,Z+K*(J/2-4-Bt*3))}}}for(let[K,zt]of[[-34,15255245],[4,2763310],[30,15044533]])u([V-28,Z+K-8,V-16,Z+K+8],X,X+7,a(zt),1)}{let ut=Ke.shelf.rect,X=Ke.shelf.h,[q,B,V,nt]=ut;k(ut,X),u([V-1.5,B,V,nt],9,X-2,M);for(let J of[B,nt-1.8])u([q,J,V,J+1.8],6,X-2,M);for(let J of[30,62,84,106])u([q+1,B,V,nt],J-2,J,M);I(q+.3,B+4,nt-4,10,27);for(let J of[-1,1])F(q,18,(B+nt)/2+J*20);u([q+5,B+5,V-4,B+36],30,52,a(2068374),2),u([q+5,B+40,V-4,nt-5],30,52,a(9083445),2);for(let J=0;J<13;J++){let ct=12+o()*7;u([V-22,B+6+J*3.4,V-4,B+9+J*3.4],62,62+ct,a([6000442,13589068,4157360,15058250,14253992][J%5]))}[[84,15380934,12],[84,15786692,40],[106,15770938,10],[106,6268632,38],[106,13208122,56]].forEach(([J,ct,yt])=>u([V-28,B+yt,V-6,B+yt+15],J,J+12,a(ct),1.5));let Z=new be;Z.position.set(q+20,X,(B+nt)/2),Z.rotation.y=-.3,l.add(Z),u([-1.5,-36,1.5,36],4,47,b,1,Z),u([-7,-12,7,12],0,1,b,0,Z),u([-1,-3,1,3],1,5,b,0,Z),u([-1.8,-34.5,-1.5,34.5],6,45.5,a(723984,{roughness:.12}),0,Z)}{let{rect:[ut,X,q,B],h:V}=Ke.trolley;for(let nt of[ut,q-2])for(let Z of[X,B-2])u([nt,Z,nt+2,Z+2],.3,V,H);for(let nt of[10,38,66]){u([ut+1,X+1,q-1,B-1],nt,nt+1.5,M);for(let Z of[X+1,B-2.4])u([ut+1,Z,q-1,Z+1.4],nt,nt+10,M);for(let Z of[ut+1,q-2.4])u([Z,X+1,Z+1.4,B-1],nt,nt+10,M)}u([ut+6,X+5,q-6,B-6],11.5,26,a(14197705),1),u([ut+6,X+5,q-6,B-6],39.5,52,a(14276826),1),[[15311807,9,9],[10121144,20,12],[15326411,13,22]].forEach(([nt,Z,J])=>h(new ve(6,18,14),a(nt,{roughness:1}),ut+Z,74,X+J))}{let ut=c(Xe(256,420,(dt,K,zt)=>{dt.fillStyle="#a2a4a6",dt.fillRect(0,0,K,zt);for(let Bt=0;Bt<700;Bt++)dt.fillStyle=Bt%2?"rgba(200,202,204,.13)":"rgba(112,115,119,.12)",dt.beginPath(),dt.ellipse(o()*K,o()*zt,6+o()*14,3+o()*6,o()*3,0,7),dt.fill()}),{roughness:1});u(Ke.rug,.4,3,ut,1.2);let{x:X,ys:q,a:B,h:V}=Ke.tables,nt=B/2,Z=c(Xe(256,256,dt=>{dt.fillStyle="#d9c3a4",dt.fillRect(0,0,256,256),dt.strokeStyle="rgba(140,110,78,.4)",dt.lineWidth=1.6;for(let K=5;K<128;K+=6)dt.beginPath(),dt.arc(128,128,K,0,7),dt.stroke()}));q.forEach((dt,K)=>{u([X-nt,dt-nt,X+nt,dt+nt],V-1.8,V,b),u([X-nt,dt-nt,X+nt,dt+nt],3,4.8,b);for(let Bt of[-1,1])u([X-nt,dt+Bt*(nt-.9)-.9,X+nt,dt+Bt*(nt-.9)+.9],3,V,b);let zt=K?dt+nt:dt-nt;for(let Bt=0;Bt<9;Bt++)u([X-nt+1+Bt*5,zt-.7,X-nt+4+Bt*5,zt+.7],3.5,V-2,H);f(20,20,.7,Z,X,V,dt)});let J=q[0]-2,ct=[10230847,13187688,11740238];f(3.4,2.8,15,a(14674670,{transparent:!0,opacity:.45,roughness:.1,depthWrite:!1}),X,V+.7,J).castShadow=!1;for(let dt=0;dt<7;dt++){let K=dt?6:0,zt=dt*1.047,Bt=X+Math.cos(zt)*K,Ht=J+Math.sin(zt)*K,Dt=V+(dt?24:27);p([X,V+3,J],[Bt,Dt,Ht],.3,a(5143109)),h(new Rr(4,1),a(ct[dt%3],{roughness:.9,flatShading:!0}),Bt,Dt,Ht)}let yt=c(Xe(64,64,dt=>{dt.fillStyle="#f0ead9",dt.fillRect(0,0,64,64);for(let K=0;K<26;K++){dt.fillStyle=["#2f62b5","#c23a3a","#2f9c77"][K%3];let zt=K*2.4,Bt=6+K;dt.fillRect(29+Math.cos(zt)*Bt,29+Math.sin(zt)*Bt,6,6)}}));f(5.5,5.5,1.4,yt,X,V+.7,q[1])}let N={};{let ut=c(Xe(512,128,(ct,yt,dt)=>{ct.fillStyle="#efe6e6",ct.fillRect(0,0,yt,dt);for(let K=0;K<15;K++){let zt=18+K*34,Bt=26+K%3*36;if(ct.fillStyle=["#eba9b8","#cfe3dc","#f0d9b5"][K%3],K%3){ct.beginPath();for(let Ht=0;Ht<10;Ht++){let Dt=Ht*Math.PI/5,$t=Ht%2?4:9;ct.lineTo(zt+Math.sin(Dt)*$t,Bt-Math.cos(Dt)*$t)}ct.fill()}else ct.beginPath(),ct.moveTo(zt,Bt-12),ct.quadraticCurveTo(zt+4,Bt+2,zt+15,Bt+10),ct.lineTo(zt-15,Bt+10),ct.quadraticCurveTo(zt-4,Bt+2,zt,Bt-12),ct.fill()}}));m(Ke.blind,A,1,ut,C);let{y:X,z:q,r:B}=Ke.clock,V=a(13214285,{roughness:.3,metalness:.5}),nt=c(Xe(256,256,ct=>{for(let yt=0;yt<16;yt++)ct.fillStyle=yt%2?"#e3bcc0":"#f4efee",ct.fillRect(yt*16,0,16,256);ct.fillStyle="#a8843a",ct.font="600 26px system-ui, sans-serif",ct.textAlign="center",ct.textBaseline="middle";for(let yt=1;yt<=12;yt++)ct.fillText(yt,128+Math.sin(yt*Math.PI/6)*100,128-Math.cos(yt*Math.PI/6)*100)}));h(new Pi(B-.6,48).rotateY(Math.PI/2),nt,v+2.4,q,X).castShadow=!1,h(new ye(B,B,1.8,48).rotateZ(Math.PI/2),V,v+1.4,q,X),h(new mn(B,.9,10,56).rotateY(Math.PI/2),V,v+2.4,q,X);for(let[ct,yt]of[["h",8],["m",12.5]])N[ct]=h(new ye(.35,.35,yt,8).translate(0,yt/2,0),V,v+3,q,X);let Z=Ke.poster,J=c(Xe(192,264,(ct,yt,dt)=>{ct.fillStyle="#efe3df",ct.fillRect(0,0,yt,dt),ct.fillStyle="#8d8763",ct.fillRect(16,18,yt-32,dt-36),ct.fillStyle="#241f1c";for(let K=0;K<150;K++)ct.beginPath(),ct.ellipse(22+o()*(yt-44),24+o()*(dt-48),4+o()*4,3+o()*3,o()*3,0,7),ct.fill();ct.fillStyle="#e6b6cf",ct.font="700 27px system-ui, sans-serif",ct.textAlign="center",["MORE","AMOUR","AND","BISOUS","PLEASE"].forEach((K,zt)=>ct.fillText(K,yt/2,68+zt*38))}));_("w",S,Z.y,Z.z,Z.w,Z.h,a(14857908,{roughness:.6}),J,2.5);for(let[ct,yt]of Ke.switches)u([ct,x-1.6,yt,x-.4],101,109,M)}let O=new be;O.userData.tap=["lamp","panele_pn"],i.add(O);let T=new le({color:15329510,roughness:.5,emissive:0});for(let[ut,X]of Ke.tiles.cells){let{x:q,z:B,a:V}=Ke.tiles;u([q+ut*V+.15,x-2.4,q+(ut+1)*V-.15,x-.5],B+X*V+.15,B+(X+1)*V-.15,T,.4,O).castShadow=!1}u([Ke.tiles.x+1,x-2.4,Ke.tiles.x+7,x-.5],Ke.tiles.z-4,Ke.tiles.z,M);let{x:G,y:$,r:E,top:L,bottom:U}=Ke.lamp,W=new be,z=a(15132650,{roughness:.5,side:Se,flatShading:!0}),Y=a(11777209,{roughness:.5,side:Se,flatShading:!0});{i.add(W),W.userData.tap=["room","pokoj_pn"];let ut=14,X=4,q=(nt,Z)=>{let J=(nt+Z%2/2)/ut*Math.PI*2;return[Math.cos(J)*E,U+(L-U)*Z/X,Math.sin(J)*E]},B=[],V=[];for(let nt=0;nt<X;nt++)for(let Z=0;Z<ut;Z++){let J=nt%2;B.push(...q(Z,nt),...q(Z+J,nt+1),...q(Z+1,nt)),V.push(...q(Z,nt+1),...q(Z+1,nt+1),...q(Z+1-J,nt))}for(let[nt,Z]of[[B,z],[V,Y]]){let J=new Be;J.setAttribute("position",new ue(nt,3)),J.computeVertexNormals(),h(J,Z,G,0,$,W)}f(4,4,7,M,G,e-7.5,$,W).castShadow=!1,p([G,L-12,$],[G,e-5,$],.4,M,W).castShadow=!1}let tt=new le({color:16052974,roughness:.4,emissive:0}),ht=U+13;h(new ve(4.5,20,14),tt,G,ht,$,W).castShadow=!1;let mt={bulb:Yn(i,G,ht,$),on:!1,rgb:[255,255,255],power:0},pt={bulb:Yn(i,Ke.tiles.x+28,Ke.tiles.z+22,x-16),on:!1,rgb:[255,255,255],power:0},vt=(ut,X,q,B,V,nt)=>{Object.assign(ut,{on:B,rgb:V,power:q*(.3+.7*nt)}),ut.bulb.set(B,V,ut.power),X.emissive.setRGB(...V.map(J=>J/255),de),X.emissiveIntensity=B?.4+.6*nt:0;let Z=[mt,pt].reduce((J,ct)=>J+(ct.on?ct.power:0),0);R(Z?n.eye("pokoj_pn",Z*Ke.lamp.adapt):1,Hi([mt,pt],.006),[s])};return{setTime(ut,X){N.m.rotation.x=-X*Math.PI/30,N.h.rotation.x=-(ut%12+X/60)*Math.PI/6},refreshShadows(){mt.bulb.refresh(),pt.bulb.refresh()},setCeiling(ut,X,q=1){vt(mt,tt,Ke.lamp.power,ut,X,q)},setTiles(ut,X,q=1){vt(pt,T,Ke.tiles.power,ut,X,q)}}}function q0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=77,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:h,box:u,cyl:f,rod:p,prism:d,picture:_,blind:m,pixelClock:g,starBase:y,paintWalls:R,respond:v}=$n({root:i,mat:t,wallHeight:e,room:"pokoj_pd"}),[A,S,x,M]=an.room,j=a(15526630,{roughness:.5}),b=a(5592410,{roughness:.6}),C=a(3618362,{roughness:.6}),H=a(1579292,{roughness:.5}),F=a(11117723,{roughness:.35,metalness:.4}),k=a(13181995,{roughness:.8}),P=a(2377375,{roughness:.8});R(an.walls);let I={},N=new di(new Uint8Array([214,212,207,255]),1,1);N.colorSpace=de,N.needsUpdate=!0;let O=(q,B)=>(I[q]={material:c(N,B)}).material,T=A+.8,G=T+an.depth;for(let[q,[B,V]]of an.shelves.entries()){let nt=an.corner.h,Z=(B+V)/2;u([T,B,T+1.5,V],2,nt-2,C);for(let ct of[B,V-1.8])u([T,ct,G-1.5,ct+1.8],.3,nt-2,b);u([T,B-.4,G+.8,V+.4],nt-2.5,nt,b);let J=[42,78,122,155];for(let ct of J)u([T,B+1,G-2,V-1],ct-2,ct,b);u([G-2,B+.4,G,V-.4],2,40,j),u([G,Z-15,G+2.4,Z+15],30,36,C),J.forEach((ct,yt)=>{let dt=B+5;for(;dt<V-8;){let K=q?2+o()*2:5+o()*7,zt=q?16+o()*8:5+o()*13;u([T+6,dt,T+(q?20:17+o()*9),dt+K],ct,ct+zt,a((q?[2303534,13059901,15328474,3112847,14197306,3495055]:[7303799,5016133,9067062,3895216,14251823,12172480])[Math.floor(o()*6)])),dt+=K+(q?.3:2+o()*6),q&&o()<.07*(yt+1)&&(dt+=9)}})}let $,E=(q,B,V,nt,Z,J,ct)=>{let yt=(B+V)/2,dt=(Z-nt)/J;for(let[K,zt]of[[B,yt],[yt,V]])for(let Bt=0;Bt<J;Bt++)u([K+.3,ct,zt-.3,ct+1.8],nt+Bt*dt+.35,nt+(Bt+1)*dt-.35,j,0,q)},L=(q,B,V)=>{let nt=new be;return nt.position.set(q,0,B),nt.rotation.y=V,l.add(nt),nt};{let{y0:q,y1:B,h:V}=an.chest,nt=(q+B)/2,Z=(B-q)/2;u([T,q,G-2,B],.3,V-2.5,C),u([T,q,G+.8,B],V-2.5,V,b);let J=L(G-2,nt,Math.PI/2);E(J,-Z,Z,2,V-3,3,0);for(let dt of[-1,1])u([dt*4-3.4,1.8,dt*4+3.4,4],61,93,C,0,J);let ct=T+14,yt=an.tv;u([ct-2,nt-yt.w/2,ct+1.6,nt+yt.w/2],V+5,V+5+yt.h,H,1),u([ct-9,nt-22,ct+11,nt+22],V,V+1.2,H),u([ct-1.5,nt-5,ct+1,nt+5],V+1,V+6,H),u([ct+1.6,nt-yt.w/2+3,ct+1.8,nt+yt.w/2-3],V+9,V+2+yt.h,a(723984,{roughness:.1})),$=g(G-9,V,nt+2)}{let{x:q,y:B,d:V,h:nt}=an.corner,Z=A+.8,J=S+.8,ct=Z+V,yt=[[Z,J],[q,J],[q,J+V],[ct,B],[Z,B]];d(yt,.3,nt-2.5,C),d(yt.map(([Zt,ne])=>[Zt+(Zt>Z?.8:0),ne]),nt-2.5,nt,b);let dt=ct,K=B,zt=q,Bt=J+V,Ht=Math.hypot(zt-dt,Bt-K),Dt=L((dt+zt)/2,(K+Bt)/2,Math.atan2(K-Bt,zt-dt));E(Dt,-Ht/2+.6,Ht/2-.6,2,nt-3,5,0);for(let Zt of[-1,1])u([Zt*4-3.4,1.8,Zt*4+3.4,4],62,93,C,0,Dt);let $t=(Zt,ne,D,w,at,st)=>{let et=new ke(ne,at-w,24,1),ft=et.attributes.position;for(let lt=0;lt<ft.count;lt++)ft.setZ(lt,st(ft.getX(lt)+D));et.computeVertexNormals();let bt=h(et,O(Zt,{alphaTest:.5,roughness:.9}),D,(w+at)/2,0,Dt);bt.castShadow=!1,bt.visible=!1,I[Zt].mesh=bt};$t("szalik",26,-Ht/2+21.5,104,194,()=>2.4),$t("koszulka",68,20,90,194,Zt=>2.6+3*Math.max(0,Math.cos((Zt-18)/30*Math.PI/2)))}{let{rect:[q,B,V,nt],h:Z}=an.desk;u([q,B,V,nt],Z-2.5,Z,H,1);for(let $t of[q+14,V-14])u([$t-3.5,B+2,$t+3.5,nt-2],.4,3.5,H),u([$t-4,B+22,$t+4,B+30],3,Z-2,H);let J=q+76;u([J-31,B+14,J+31,B+17],Z+5,Z+38,H,.8),u([J-30,B+17,J+30,B+17.3],Z+6.5,Z+37,a(789777,{roughness:.12})),u([J-12,B+6,J+12,B+24],Z,Z+1,C),u([J-2.5,B+12,J+2.5,B+15],Z+1,Z+12,C);let ct=a(4869460,{roughness:.4,metalness:.25}),yt=q+25,dt=B+15,K=Z+2.4,zt=($t,Zt=.75)=>new hn({color:new oe().setHSL($t*.83,.9,.5).multiplyScalar(Zt)});u([yt-15,dt+1,yt+15,dt+23],Z,K,H,.8),u([yt-17.7,dt,yt+17.7,dt+25.9],K,K+2.2,ct,.7);for(let $t=0;$t<15;$t++){let Zt=yt-16+$t*2.15,ne=zt($t/14);u([Zt,dt+6.2,Zt+2.1,dt+16.6],K+2.2,K+2.35,ne).castShadow=!1;for(let D=0;D<5;D++)u([Zt+.25,dt+6.4+D*2.05,Zt+1.85,dt+8+D*2.05],K+2.35,K+2.7,H);u([yt-17+$t*2.27,dt+25.7,yt-14.8+$t*2.27,dt+26.2],K+.3,K+1,zt($t/14,1)).castShadow=!1}u([yt-6,dt+17.8,yt+5,dt+24.4],K+2.2,K+2.35,a(3685185,{roughness:.3}));let Bt=new be;Bt.position.set(yt,K+2,dt+2.4),Bt.rotation.x=-.32,l.add(Bt);for(let[$t,Zt,ne,D,w]of[[35.4,23,.8,0,ct],[34.6,20.6,.2,.45,a(1316895,{roughness:.12})]])h(new Ce($t,Zt,ne),w,0,12,D,Bt);u([J-25,B+30,J+18,B+44],Z,Z+2.4,a(2368810),.8);for(let $t=0;$t<4;$t++)for(let Zt=0;Zt<14;Zt++)u([J-24+Zt*2.95,B+31+$t*3.1,J-21.6+Zt*2.95,B+33.5+$t*3.1],Z+2.4,Z+3,C);u([V-28,B+27,V-1,B+57],Z,Z+.4,k,0),u([V-27.2,B+27.8,V-1.8,B+56.2],Z+.1,Z+.6,a(2302246,{roughness:1})),h(new ve(1,16,10).scale(3,1.8,5),C,V-14,Z+1.6,B+41);let Ht=q+6,Dt=B+8;p([Ht,Z,Dt],[Ht,Z+52,Dt],1,H),p([Ht,Z+52,Dt],[Ht+6,Z+78,Dt+12],1,H),p([Ht+6,Z+78,Dt+12],[Ht+20,Z+74,Dt+34],1.4,H)}{let{x:q,y:B}=an.chair,V=a(1908001,{roughness:.4});y(q,B,H,C,32),u([q-26,B-26,q+26,B+22],42,52,V,4);for(let Z of[-1,1])u([q+Z*31-3.5,B-14,q+Z*31+3.5,B+12],64,67,H,1.2),p([q+Z*26,47,B],[q+Z*31,64,B],1.6,H);let nt=Z=>new _e([[-18,0],[18,0],[25,26],[25,46],[16,58],[15,78],[9,84],[-9,84],[-15,78],[-16,58],[-25,46],[-25,26]].map(([J,ct])=>new It(J*Z,42+(ct-42)*Z)));for(let[Z,J,ct,yt]of[[1,5,j,1.5],[.955,8,V,0]]){let dt=h(new Ne(nt(Z),{depth:J,bevelEnabled:!1}),ct,q,48,B+19+yt);dt.rotation.x=.16}}{let{xs:q,z:B,w:V,h:nt}=an.posters;q.forEach((Z,J)=>_("s",S,Z,B,V,nt,j,O(`plakat_${J+1}`,{roughness:.6}),.2));for(let[Z,J]of an.switches)u([Z,S+.4,J,S+1.6],110,118,j)}{let[q,B,V,nt]=an.sofa,Z=a(10397101,{roughness:1}),J=7;for(let[yt,dt]of[[B,B+J],[nt-J,nt]])u([q,yt,V-8,dt],1,60,Z,3);u([q+5,B+J,V-4,nt-J],3,43,Z,3);let ct=(nt-B-2*J)/3;for(let yt=0;yt<3;yt++)for(let[dt,K,zt]of[[43,60,0],[59,77,3]])u([V-24+zt,B+J+yt*ct,V-5,B+J+(yt+1)*ct],dt,K,Z,4);u([V-7,B+6,V-1,nt-3],3,78,Z,2),u([q+3.5,B+J+2,V-22,nt-J-1],30,45,a(3816769,{roughness:1}),2.5)}{let{y:q,z:B,w:V,h:nt}=an.graffiti;_("w",x,q,B,V,nt,j,O("obraz",{roughness:.35}),.2)}{let q=c(Xe(256,256,dt=>{dt.fillStyle="#1c1c1f",dt.fillRect(0,0,256,256);for(let K=0;K<3e3;K++)dt.fillStyle=K%2?"rgba(70,70,76,.28)":"rgba(0,0,0,.3)",dt.fillRect(o()*256,o()*256,2,5)}),{roughness:1});f(an.rug.r,an.rug.r,2.6,q,an.rug.x,.4,an.rug.y);let{x:B,y:V,a:nt,h:Z}=an.table,J=nt/2,ct=1.1;u([B-J,V-J,B+J,V+J],Z-2.5,Z,a(2303533,{roughness:.35}));for(let dt of[-1,1]){for(let K of[-1,1])u([B+dt*(J-ct)-ct,V+K*(J-ct)-ct,B+dt*(J-ct)+ct,V+K*(J-ct)+ct],3,Z-2,H);u([B-J,V+dt*(J-ct)-ct,B+J,V+dt*(J-ct)+ct],3,5,H),u([B+dt*(J-ct)-ct,V-J,B+dt*(J-ct)+ct,V+J],3,5,H)}let yt=c(Xe(512,512,dt=>{dt.clearRect(0,0,512,512),dt.lineWidth=4;for(let K=0;K<150;K++){let zt=o()*6.283,Bt=zt+.5+o()*1.3,Ht=60+o()*185,Dt=40+o()*205;dt.strokeStyle=K%3?"#cbb8a6":"#efe8df",dt.beginPath(),dt.moveTo(256+Math.cos(zt)*Ht,256+Math.sin(zt)*Ht),dt.quadraticCurveTo(256+Math.cos((zt+Bt)/2)*235,256+Math.sin((zt+Bt)/2)*235,256+Math.cos(Bt)*Dt,256+Math.sin(Bt)*Dt),dt.stroke()}for(let K of[40,120,190,246])dt.beginPath(),dt.arc(256,256,K,0,7),dt.stroke()}),{alphaTest:.4,side:Se});h(new Pi(21,48).rotateX(-Math.PI/2),yt,B,Z+.5,V).castShadow=!1,h(new ye(11.5,9.5,32,28,1,!0),a(2237223,{side:Se}),an.basket.x,16.4,an.basket.y),m(an.blind,M,-1,a(4880299,{roughness:1}),F)}let U=new be;U.userData.tap=["lamp","pasek_pd"],i.add(U);let W=new le({color:15132392,roughness:.6,emissive:0});{let{x:q,y:B}=an.strip,V=e-.4,nt=h(new Ce(1.6,V,2.6),W,q,V/2+.2,B,U);nt.rotation.y=Math.PI/4,nt.castShadow=!1,h(new Ce(20,V,20),Ni,q-7,V/2+.2,B-7,U).castShadow=!1}let z=an.lamp,Y=new be;Y.userData.tap=["room","pokoj_pd"],i.add(Y);let tt=new le({color:16052714,roughness:.4,emissive:0});{let q=a(10719352,{roughness:.4,metalness:.35}),B=[];B.push(f(8,8,3.5,q,z.x,e-4,z.y,Y),p([z.x,z.z+34,z.y],[z.x,e-3,z.y],.5,F,Y)),B.push(f(7.5,9,13,q,z.x,z.z+20,z.y,Y));for(let nt=0;nt<4;nt++)B.push(h(new mn(8.6,.8,8,32).rotateX(Math.PI/2),q,z.x,z.z+22+nt*3,z.y,Y));let V=[[0,-16],[7,-14.5],[12.5,-10],[15.5,-3],[15.5,3],[12.5,10],[9.5,15],[8.5,21]].map(nt=>new It(...nt));B.push(h(new Li(new Us(V).getPoints(36),40),new le({color:15265778,transparent:!0,opacity:.28,roughness:.05,side:Se,depthWrite:!1}),z.x,z.z,z.y,Y));for(let nt=0;nt<26;nt++){let Z=()=>{let yt=o()*6.283,dt=o()*2-1,K=11*Math.sqrt(1-dt*dt);return[z.x+Math.cos(yt)*K,z.z+dt*11,z.y+Math.sin(yt)*K]},J=Z(),ct=Z();B.push(p(J,J.map((yt,dt)=>yt+(ct[dt]-yt)*.45),.13,F,Y))}B.push(h(new ve(5,20,16),tt,z.x,z.z,z.y,Y));for(let nt of B)nt.castShadow=!1}let ht={bulb:Yn(i,z.x,z.z,z.y),on:!1,rgb:[255,255,255],power:0},mt={bulb:Yn(i,an.strip.x-13,e/2,an.strip.y-13),on:!1,rgb:[255,255,255],power:0},pt=(q,B,V,nt,Z,J)=>{Object.assign(q,{on:nt,rgb:Z,power:V*(.3+.7*J)}),q.bulb.set(nt,Z,q.power),B.emissive.setRGB(...Z.map(ct=>ct/255),de),B.emissiveIntensity=nt?.4+.6*J:0,vt()},vt=()=>{let q=[ht,mt].reduce((B,V)=>B+(V.on?V.power:0),0);v(q?n.eye("pokoj_pd",q*z.adapt):1,Hi([ht,mt],.004),[s])},ut=null,X=q=>{ut?.image.height!==q?.length&&(ut?.dispose(),ut=q&&new di(new Uint8Array(q.length*4),1,q.length),ut&&(ut.colorSpace=de,ut.magFilter=ut.minFilter=bn),!W.emissiveMap!=!ut&&(W.needsUpdate=!0),W.emissiveMap=ut),W.color.set(q?2763308:15132392),q&&(q.forEach((B,V)=>ut.image.data.set([...B,255],V*4)),ut.needsUpdate=!0)};return{setTime:$,setPicture(q,B){let{material:V,mesh:nt}=I[q];V.map=V.emissiveMap=B,nt&&(nt.visible=!0)},refreshShadows(){ht.bulb.refresh(),mt.bulb.refresh()},setCeiling(q,B,V=1){pt(ht,tt,z.power,q,B,V)},adapt:vt,setStrip(q,B,V=1){X(null),pt(mt,W,an.strip.power,q,B,V)},setLeds(q){mt.on||pt(mt,W,an.strip.power,!0,[255,255,255],1),X(q),W.emissive.set(16777215),W.emissiveIntensity=1;let B=[0,1,2].map(nt=>q.reduce((Z,J)=>Z+J[nt],0)/q.length),V=Math.max(...B);mt.rgb=V?B.map(nt=>nt*255/V):[0,0,0],mt.power=an.strip.power*Math.min(1,V/128),mt.bulb.tint(mt.rgb,mt.power),vt()}}}function Y0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=53,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,tub:h,box:u,cyl:f,rod:p,paintWalls:d,respond:_,isLamp:m}=$n({root:i,mat:t,wallHeight:e,room:"lazienka"}),[g,y,R,v]=Wn.room,A=l(16118767,{roughness:.2}),S=l(15855596,{roughness:.3}),x=l(13027789,{roughness:.25,metalness:.3}),M=l(13672524,{roughness:.3,metalness:.25}),j=l(1842206,{roughness:.5}),b=l(13673062,{roughness:.6}),C=({base:E,joint:L,vein:U,waves:W})=>{let z=a(Xe(1080,1620,(Y,tt,ht)=>{let mt=tt/2,pt=ht/9;for(let vt=0;vt<2;vt++)for(let ut=0;ut<9;ut++){let X=vt*mt,q=ut*pt;Y.save(),Y.beginPath(),Y.rect(X,q,mt,pt),Y.clip(),Y.fillStyle=E,Y.fillRect(X,q,mt,pt);for(let B=0;B<10;B++){Y.save(),Y.translate(X+o()*mt,q+o()*pt),Y.scale(mt*(.1+o()*.2),pt*(.2+o()*.4));let V=Y.createRadialGradient(0,0,0,0,0,1),nt=o()<.5?"60,50,46":"255,250,244";V.addColorStop(0,`rgba(${nt},.05)`),V.addColorStop(1,`rgba(${nt},0)`),Y.fillStyle=V,Y.fillRect(-1,-1,2,2),Y.restore()}for(let B=0;B<U.n;B++){let V=X+o()*mt,nt=q+o()*pt;Y.strokeStyle=B%5?U.color:U.warm,Y.lineWidth=.8+o()*1.6,Y.beginPath(),Y.moveTo(V,nt);for(let Z=0;Z<7;Z++)V+=8+o()*22,nt+=o()*44-20,Y.lineTo(V,nt);Y.stroke()}if(W)for(let B=0;B<8;B++){let V=X+o()*mt,nt=q+pt*(.3+o()*.6);Y.strokeStyle="rgba(120,112,106,.2)",Y.lineWidth=4,Y.beginPath(),Y.moveTo(V-34,nt+34),Y.lineTo(V,nt),Y.lineTo(V+34,nt+34),Y.stroke()}Y.restore()}Y.fillStyle=L;for(let vt=0;vt<=9;vt++)Y.fillRect(0,vt*pt-1.5,tt,3);for(let vt=0;vt<=2;vt++)Y.fillRect(vt*mt-1.5,0,3,ht)}),{roughness:.35,side:Se});return z.map.wrapS=z.map.wrapT=Cn,z.userData={w:180,h:270},z},H={base:"#dedad5",joint:"#8d857d",vein:{n:2,color:"rgba(255,255,255,.5)",warm:"rgba(170,160,150,.35)"}},F=C(H),k=C({...H,waves:!0}),P=C({base:"#635957",joint:"#3d3634",vein:{n:7,color:"rgba(214,206,202,.42)",warm:"rgba(196,142,104,.55)"}});d(Wn.walls.map(E=>({...E,tile:E.dark?P:E.n==="w"?k:F})));let I=l(9069895,{roughness:.25}),N=Wn.band;for(let{n:E,at:L,span:[U,W],open:z}of Wn.walls)for(let[Y,tt]of z&&!z[3]?[[U,z[0]-6],[z[1]+6,W]]:[[U,W]]){let ht=E==="s"||E==="e"?[L+.3,L+.9]:[L-.9,L-.3];u(E==="s"||E==="n"?[Y,ht[0],tt,ht[1]]:[ht[0],Y,ht[1],tt],N,N+2,I).castShadow=!1}let O=(E,L,U)=>{let W=u(E,L,U,F),{position:z,uv:Y,normal:tt}=W.geometry.attributes;for(let ht=0;ht<z.count;ht++)Y.setXY(ht,((Math.abs(tt.getX(ht))>.5?z.getZ(ht):z.getX(ht))+30)/180,(Math.abs(tt.getY(ht))>.5?z.getZ(ht)+14:z.getY(ht)+(U-L)/2)/270);return W};{let{rect:[E,L,U,W],h:z}=Wn.bath,Y=[E,L,U,W];O([E,W-3,R-.5,W-.8],.3,z-3.4),O([U,L,R-.5,W-3],.3,z-2),h(Y,6,z,17,6,9,A),f(3,3,.8,x,U-34,17,(L+W)/2);let tt=c(new ye(3.4,3.4,1,24).rotateZ(Math.PI/2),x,E+6.4,z-11,(L+W)/2);tt.castShadow=!1;let{x:ht,shower:mt,z:pt}=Wn.mixer;u([ht-14,y+3,ht+14,y+8],pt-2.5,pt+2.5,M,.8);for(let ut of[-1,1])u([ht+ut*9-3,y+.5,ht+ut*9+3,y+4],pt-3,pt+3,M);u([ht-2,y+7,ht+2,y+19],pt-4.6,pt-2.6,M),u([mt-2,y+.5,mt+2,y+5],pt+4,pt+9,M),p([mt,pt-2,y+6],[mt,pt+20,y+9],1.1,M),u([mt-3,y+7,mt+3,y+11],pt+18,pt+27,M,1);let vt=[[mt,pt-2,y+6],[mt-3,pt-26,y+14],[mt+2,z-34,y+26],[mt+15,z-33,y+28],[ht-4,pt-28,y+13],[ht-3,pt-3,y+6]];c(new En(new Un(vt.map(ut=>new ot(...ut))),48,.7,8),M)}{let{rect:[E,L,U,W],bottom:z,top:Y}=Wn.vanity,tt=(L+W)/2,ht=a(Xe(256,256,X=>{X.fillStyle="#8f8a84",X.fillRect(0,0,256,256);for(let q=0;q<400;q++)X.fillStyle=q%2?"rgba(200,195,188,.12)":"rgba(70,64,58,.12)",X.beginPath(),X.ellipse(o()*256,o()*256,3+o()*16,2+o()*9,o()*3,0,7),X.fill()}),{roughness:.7});u([E+2,L,U,W],z,Y-3,ht),u([E-.5,L-.5,U,W+.5],Y-3,Y,ht);let mt=(z+Y-3)/2;for(let[X,q]of[[z,mt-.4],[mt+.4,Y-3.4]]){u([E,L+.3,E+2,W-.3],X,q,S);let B=q-7;p([E-3,B,tt-13],[E-3,B,tt+13],.7,x);for(let V of[-12,12])u([E-3,tt+V-1,E,tt+V+1],B-.7,B+.7,x)}h([E+4,tt-25,E+38,tt+25],Y,Y+14,Y+3,1.6,9,A),f(3,3,1,x,E+22,Y+3,tt),u([U-7,tt-2.2,U-2.6,tt+2.2],Y,Y+29,M,.4),u([U-20,tt-2,U-3,tt+2],Y+21,Y+23.4,M,.4),u([U-9,tt-2,U-3,tt+2],Y+29.6,Y+31,M,.4);let pt=W-9,vt=U-14;f(4,4,12,l(12163682,{roughness:.2,transparent:!0,opacity:.85}),vt,Y,pt),f(1.4,2.2,3,M,vt,Y+12,pt),p([vt,Y+14,pt],[vt,Y+19,pt],.6,M),p([vt,Y+19,pt],[vt-6,Y+19,pt],.6,M);let ut=Wn.mirror;u([R-3,ut.y-ut.w/2,R-.5,ut.y+ut.w/2],ut.z-ut.h/2,ut.z+ut.h/2,x),u([R-3.3,ut.y-ut.w/2+.4,R-3,ut.y+ut.w/2-.4],ut.z-ut.h/2+.4,ut.z+ut.h/2-.4,l(11977416,{roughness:.08}));for(let[X,q]of Wn.switches)u([R-1.6,X,R-.4,q],101,109,S)}{let{rect:[E,L,U,W],h:z}=Wn.cistern,{y:Y,len:tt,width:ht,top:mt}=Wn.toilet;O([E,L,U,W],.3,z);for(let B of[L,W])u([U-.5,B-.5,U+.4,B+.5],.3,z,I);u([U-.5,L,U+.4,W],z-.6,z+.3,I),u([U,Y-12,U+1,Y+12],85,101,S,.4),u([U+1,Y-8,U+1.4,Y+4],91,95,A),u([U+1,Y+4.6,U+1.4,Y+8.6],91,95,A);let pt=tt*.42,vt=B=>{let V=new _e;return V.moveTo(0,-ht*.46*B),V.lineTo(pt*B,-ht/2*B),V.absellipse(pt*B,0,(tt-pt)*B,ht/2*B,-Math.PI/2,Math.PI/2),V.lineTo(0,ht*.46*B),V.closePath(),V},ut=(B,V,nt,Z)=>c(new Ne(vt(B),{depth:nt-V,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2),Z,U+.6,nt,Y);for(let B=0;B<10;B++){let V=B/9;ut(.55+.43*Math.sin(V*Math.PI/2),9+V*27,12.2+V*27,A)}ut(1,mt-3.4,mt-1.8,S),ut(1.01,mt-1.4,mt+.6,S),f(5.5,5.5,7,l(11022922,{roughness:.3}),E+11,z+.3,Y+4),f(5.8,5.8,1.2,M,E+11,z+7.3,Y+4);let{x:X,y:q}=Wn.paper;p([X,1,q],[X,66,q],.5,M),c(new mn(8,.5,8,28).rotateX(Math.PI/2),M,X,1.4,q),c(new mn(6.6,.4,8,28).rotateX(Math.PI/2),M,X,32,q),f(5.4,5.4,10,S,X,2,q),c(new ye(5.4,5.4,10,28).rotateX(Math.PI/2),S,X+4,56,q)}{let{rect:[E,L,U,W],h:z}=Wn.rack;for(let q of[E,U-2.4])for(let B of[L,W-2.4])u([q,B,q+2.4,B+2.4],.3,z,b);for(let q of[14,46,z-2]){for(let B of[L+.4,W-2])u([E,B,U,B+1.6],q-2.6,q,b);for(let B=0;B<6;B++)u([E+1+B*5.2,L,E+4.4+B*5.2,W],q,q+1.4,b)}u([E+4,L+5,U-4,W-5],15.4,34,S,1);let Y=(E+U)/2,tt=(L+W)/2,ht=[];f(6.5,5,11,j,Y,z-.6,tt);for(let q=0;q<70;q++){let B=o()*6.283,V=5+o()*17,nt=30+o()*26,Z=(J,ct)=>new ot(Math.max(g+2-Y,Math.cos(B)*V*J),ct*nt,Math.sin(B)*V*J);ht.push(new En(new Un([Z(.12,0),Z(.3,.55),Z(1,1-V/90)]),6,.32,4))}c(Gi(ht),l(5929541,{roughness:.9}),Y,z+9,tt);let[mt,pt,vt,ut]=Wn.rug,X=l(1918807,{roughness:1});u(Wn.rug,.4,1.8,X,.5);for(let q=pt+2.6;q<ut-1;q+=4.2)u([mt+1,q-1.7,vt-1,q+1.7],1,3,X,.95)}{let{rect:[E,L,U,W],h:z,glass:Y,column:tt}=Wn.shower;h([E,L,U,W],.3,z,2.4,4,3,A),f(5,5,.6,x,E+45,2.4,L+45);let ht=l(12572378,{transparent:!0,opacity:.2,roughness:.05,depthWrite:!1});for(let ut of[[U-2.4,L+2,U-1.8,W-2],[E+2,L+1.8,U-2,L+2.4]])u(ut,z+1,Y,ht).castShadow=!1;for(let[ut,X]of[[U-2,W-2],[E+1.4,L+2],[U-2,L+2]])u([ut-1.3,X-1.3,ut+1.3,X+1.3],z,Y,x);let mt=(E+U)/2,pt=(L+W)/2;u([mt-.5,L+1.5,mt+.5,L+2.7],z+1,Y,x),u([U-2.7,pt-.5,U-1.5,pt+.5],z+1,Y,x);for(let ut of[0,1])u(ut?[U-3,L+1,U-1,W]:[E,L+1,U-1,L+3],z,z+1.6,x);c(new ve(1.8,16,12),x,U-.6,105,L+14),c(new ve(1.8,16,12),x,U-14,105,L+.4);let vt=v-6;p([tt,100,vt],[tt,212,vt],1.1,x),u([tt-14,vt-2.2,tt+14,vt+2.2],98,102.4,x,1.6);for(let ut of[-8,8])p([tt+ut,100,vt],[tt+ut,100,v-.5],1.6,x);c(new En(new Un([[tt,211,vt],[tt,219,vt-5],[tt,220,vt-22],[tt,217,vt-33],[tt,207,vt-36]].map(ut=>new ot(...ut))),24,1.1,10),x),f(12,12.5,1.4,x,tt,205,vt-36),p([tt,190,vt],[tt,190,v-.5],1,x),p([tt-2,124,vt-3],[tt+3,130,vt-12],1.2,x),c(new ye(5,4.4,2,24).rotateX(1),x,tt+3,129,vt-14)}{let L=g-4,U=l(5583420,{roughness:.7}),W=l(5008198,{roughness:.8});f(5.5,4.6,10,j,L,163,366);for(let z=0;z<6;z++){let Y=z*1.05,tt=7+z%3*3;c(new ve(1,14,10).scale(6.5,.7,3.6),z%2?U:W,L+Math.cos(Y)*4,177+tt,366+Math.sin(Y)*tt).rotation.set(0,-Y,.6),p([L,172,366],[L+Math.cos(Y)*3,176+tt,366+Math.sin(Y)*(tt-2)],.35,W)}f(5.2,5.2,11,S,L,163,342);for(let z=0;z<9;z++)c(new Rr(2.4,1),z%3?A:W,L+Math.cos(z*2.4)*3.6,163+12.5+z%2*1.5,342+Math.sin(z*2.4)*3.6);for(let z of[323,402]){f(3.8,3.4,6,S,L,163,z);for(let Y=0;Y<9;Y++)p([L,168,z],[L+Math.cos(Y*.7)*2.6,176+Y%3*2,z+Math.sin(Y*.7)*2.6],.5,Y%3?l(9404334):W)}}let T=new le({color:16118508,roughness:.4,emissive:0});for(let[E,L]of Wn.pendants){let U=[],W=[[4,0],[11,-17],[7.5,-25]];for(let tt=0;tt<12;tt++){let ht=tt/12*6.283,mt=([pt,vt])=>new ot(Math.cos(ht)*pt,vt,Math.sin(ht)*pt);for(let pt=0;pt<2;pt++)U.push(new En(new Ns(mt(W[pt]),mt(W[pt+1])),1,.35,5))}for(let[tt,ht]of[W[0],W[2]])U.push(new mn(tt,.45,6,32).rotateX(Math.PI/2).translate(0,ht,0));let z=216,Y=[c(Gi(U),M,E,z,L),f(3,3,9,M,E,z-8,L),p([E,z,L],[E,e-4,L],.5,j),f(6,6,3,j,E,e-4.5,L),c(new ve(4,20,16),T,E,z-14,L)];m(...Y)}let G=Wn.lamp,$=Yn(i,G.x,G.z,G.y);return{refreshShadows:$.refresh,setCeiling(E,L,U=1){let W=G.power*(.3+.7*U);$.set(E,L,W),T.emissive.setRGB(...L.map(z=>z/255),de),T.emissiveIntensity=E?.4+.6*U:0,_(E?n.eye("lazienka",W*G.adapt):1,Hi([{on:E,rgb:L,power:W}],.005),[s])}}}function $0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=87,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,box:h,cyl:u,rod:f,paintWalls:p,respond:d,isLamp:_}=$n({root:i,mat:t,wallHeight:e,room:"wiatrolap"}),[m,,g,y]=ti.room,R=l(3421755,{roughness:.6}),v=l(14931656,{roughness:.85}),A=l(13870438,{roughness:.6}),S=l(1710620,{roughness:.6});p(ti.walls);{let{rect:[b,C,H,F],h:k,split:P}=ti.cabinet,{y1:I,h:N,panel:O,rail:[T,G]}=ti.bench;h([b,C,H-2,F-3],.3,k-2,R);for(let E of[.3,P,k-2.2])h([b,C-.4,H+.4,F-2.4],E,E+2.2,A);h([H-2,C+.4,H,F-3],P+2.6,k-2.6,R),h([H-2,C+.4,H,F-3],2.8,P-.4,R),h([H,C+9,H+.4,F-11],16,P-19,l(11124939,{roughness:.08}));for(let[E,L]of[[N,80],[80,114],[114,146],[146,P],[P,k]])h([b+.5,F-3.4,H-.8,F],E+.2,L-.2,v,1.5);let $=(F+I)/2;h([b,F,H-2,I],.3,N-6,R),h([b,F,H,I+.4],N-6,N-4.4,A),h([b,F,H,I+.4],.3,1.8,A);for(let[E,L]of[[F,$],[$,I]]){h([H-2,E+.3,H,L-.3],2.2,N-6.4,R),h([b,E+.15,H+.4,L-.15],N-4.4,N,v,1.6);for(let[U,W]of[[N,86],[86,124],[124,T],[G,O]])h([b,E+.15,b+4,L-.15],U+.2,W-.2,v,1.7)}h([b,F,b+3,I],T,G,A).userData.keep=!0;for(let E=0;E<6;E++){let L=F+9+E*(I-F-18)/5,U=b+3;h([U,L-.8,U+.6,L+.8],T+4,G-3,S),f([U,G-4,L],[U+4.5,G-1,L],.5,S),f([U,T+6,L],[U+3.5,T+7.5,L],.5,S),c(new ve(.9,10,8),S,U+4.5,G-1,L)}}{let{x:b,y:C}=ti.vase,H=[],F=[14865076,12160872];c(new Li([[0,0],[6.5,0],[8,8],[7.4,20],[5.6,31],[6.2,34]].map(P=>new It(...P)),8),l(15855595,{roughness:.4,flatShading:!0,side:Se}),b,.3,C);let k=[[],[]];for(let P=0;P<11;P++){let I=P*2.4,N=5+P%4*2.6,O=92-P%5*7,T=new ot(Math.max(-11,Math.cos(I)*N),O,Math.sin(I)*N),G=new ot(0,28,0);H.push(new En(new Ns(G,T),1,.3,5));for(let $=0;$<26;$++){let E=.52+.5*$/26,L=G.clone().lerp(T,E),U=$*2.4,W=4.6*Math.sin(Math.PI*Math.min(1,(E-.46)/.62))+.8;k[P%3?0:1].push(new En(new Ns(L,L.clone().add(new ot(Math.cos(U)*W,7,Math.sin(U)*W))),1,.55,4))}}c(Gi(H),l(13085548),b,0,C),k.forEach((P,I)=>c(Gi(P),l(F[I],{roughness:1}),b,0,C))}{let b=a(Xe(512,280,(I,N,O)=>{I.fillStyle="#b9a67a",I.fillRect(0,0,N,O),I.strokeStyle="#ddd2ba",I.lineCap="round";for(let T=0;T<26;T++){I.save(),I.translate(T%7*82+Math.floor(T/7)%2*40,Math.floor(T/7)*82+30),I.rotate(o()*6.283),I.lineWidth=4,I.beginPath(),I.moveTo(-46,0),I.quadraticCurveTo(0,-8,46,0),I.stroke(),I.lineWidth=6;for(let G=-4;G<5;G++)for(let $ of[-1,1]){let E=26-Math.abs(G)*3.4;I.beginPath(),I.moveTo(G*10,-3),I.lineTo(G*10+12,$*E-3),I.stroke()}I.restore()}}),{roughness:1}),C=([I,N,O,T],G,$)=>{let E=c(new ke(O-I,T-N).rotateX(-Math.PI/2),$,(I+O)/2,G,(N+T)/2);E.castShadow=!1};h(ti.mats.leaves,.4,1.2,l(12166778,{roughness:1})),C(ti.mats.leaves,1.3,b);{let[I,N,O,T]=ti.niche,G=l(ti.walls[1].color,{roughness:.9});h([I,N,O,T],0,.35,l(15131615,{roughness:.4})),h([I,N,I+.4,T],0,wn,G),h([O-.4,N,O,T],0,wn,G),h([I,N,O,T],wn-.4,wn,G)}h(ti.mats.entrance,.4,1.2,l(2105636,{roughness:1}));let[H,F,k,P]=ti.mats.entrance;h([H+3,F+3,k-3,P-3],1,1.6,l(2895153,{roughness:1}))}for(let[b,[C,H]]of ti.charms.entries())f([C,H+6,y-1.4],[C,H+22,y-1.4],.3,l(b?3108755:12169892)),c(new ye(6,6,1.4,b?9:28).rotateX(Math.PI/2),b?l(4166589,{roughness:.3}):l(14011318,{roughness:.3}),C,H,y-1.4),c(new ye(3.6,3.6,.6,28).rotateX(Math.PI/2),b?l(10474214,{roughness:.3}):l(10850146),C,H,y-2.3);h([ti.switches[0],y-1.6,ti.switches[1],y-.4],101,109,S),h([675,y-1.6,683,y-.4],26,34,S);{let{y0:b,y1:C,z:H}=ti.keys;h([g-1.6,b,g-.4,C],H,H+3,S);for(let F=b+3;F<C;F+=5)f([g-1.4,H,F],[g-3.4,H-2,F],.4,S)}let x=ti.plafon,M=new le({color:16052974,roughness:.4,transparent:!0,opacity:.4,emissive:0});_(u(x.r,x.r-2,6,M,x.x,e-7,x.y),c(new mn(x.r,.9,10,64).rotateX(Math.PI/2),l(16052974,{roughness:.4}),x.x,e-1,x.y));let j=Yn(i,x.x,e-12,x.y);return{refreshShadows:j.refresh,setCeiling(b,C,H=1){let F=x.power*(.3+.7*H);j.set(b,C,F),M.emissive.setRGB(...C.map(k=>k/255),de),M.emissiveIntensity=b?.5+.5*H:0,M.opacity=b?.75:.4,d(b?n.eye("wiatrolap",F*x.adapt):1,Hi([{on:b,rgb:C,power:F}],.005),[s])}}}function Z0({root:i,mat:t,wallHeight:e,floor:n,ambient:s}){let{mat:r,add:o,box:l,cyl:a,rod:c,paintWalls:h,respond:u,isLamp:f}=$n({root:i,mat:t,wallHeight:e,room:"garderoba"}),p=r(15328993,{roughness:.85}),d=r(4396863,{roughness:.12,metalness:.15}),_=r(12172480,{roughness:.3,metalness:.4}),m=r(13617859,{roughness:.8});h(il.walls);{let{rect:[v,A,S,x],h:M}=il.facing,j=(A+x)/2;l([v,A,S-6,x],.3,7,m),l([v,A,S-2,x],7,M,p),l([S-1.8,A+.2,S,j-.2],7.4,M-.2,p),l([S-1.8,j+.2,S-.4,x-.2],7.4,M-.2,_),l([S-.4,j+.5,S,x-.5],7.8,M-.6,r(11124939,{roughness:.08})),l([S+1.6,j-5,S+2.8,j-3.6],78,146,_);for(let b of[82,142])c([S,b,j-4.3],[S+2,b,j-4.3],.5,_)}{let{rect:[v,A,S,x],h:M}=il.left,j=(v+S)/2;l([v,A+6,S,x],.3,7,m),l([v,A+2,S,x],7,M,p);for(let[b,C]of[[v,v+1.8],[S-1.8,S]])l([b,A,C,A+2],7,M,p);for(let[b,C]of[[v+2,j-.2],[j+.2,S-2]])l([b,A+.2,C,A+2],7.4,M-.2,d)}let g=il.lamp,y=new le({color:16184302,roughness:.4,emissive:0,side:Se});f(a(5,5,3,p,g.x,e-4,g.y),c([g.x,g.z+24,g.y],[g.x,e-4,g.y],.3,_),o(new Li([[2.2,24],[3.6,23],[6.4,16],[8.4,8],[9,2],[8.4,0]].map(v=>new It(...v)),40),y,g.x,g.z,g.y));let R=Yn(i,g.x,g.z+2,g.y);return{refreshShadows:R.refresh,setCeiling(v,A,S=1){let x=g.power*(.3+.7*S);R.set(v,A,x),y.emissive.setRGB(...A.map(M=>M/255),de),y.emissiveIntensity=v?.5+.5*S:0,u(v?s.eye("garderoba",x*g.adapt):1,Hi([{on:v,rgb:A,power:x}],.005),[n])}}}function Fo(i,[t,e,n],s=[],{fade:r=.6,base:o=.16,open:l=!1,near:a=40}={}){let c={uLampInv:{value:new Fe},uLampAt:{value:new ot(t,n,e)},uLampColor:{value:new oe(0,0,0)}},h=p=>Number(p).toFixed(2),u=s.map(([p,d,_,m,g])=>`shade *= lampGap(vLampP, vec4(${h(p)}, ${h(d)}, ${h(_)}, ${h(m)}), ${h(g)});`).join(`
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
          }`)},p.customProgramCacheKey=()=>_+"|lamp"+u+r+l+a,p.needsUpdate=!0},set(p,d,_){c.uLampColor.value.setRGB(...d.map(m=>m/255),de).multiplyScalar(p?_:0)}}}function j0({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,box:r,cyl:o,paintWalls:l,materials:a,isLamp:c}=$n({root:i,mat:t,wallHeight:e,room:"spizarnia"}),h=s(9409947,{roughness:.45,metalness:.35}),u=s(13216636,{roughness:.9}),f=s(1908257),p=[];l(zh.walls);for(let{rect:[R,v,A,S],h:x,shelves:M,side:j}of zh.racks){let H=(...F)=>{r(...F).userData.stands=j};for(let[F,k]of[[R,1],[A,-1]])for(let[P,I]of[[v,1],[S,-1]]){let N=(z,Y,tt)=>Y>0?[z,z+tt]:[z-tt,z],[O,T]=N(F,k,3.5),[G,$]=N(P,I,.35),[E,L]=N(F,k,.35),[U,W]=N(P,I,3.5);H([O,G,T,$],1,x,h),H([E,U,L,W],1,x,h),H([O,U,T,W],.3,1,f)}for(let F=0;F<M;F++){let k=12+(x-13.2)*F/(M-1);for(let P of[v+.4,S-1.2])H([R+.4,P,A-.4,P+.8],k-4,k,h);for(let P of[R+.4,A-1.2])H([P,v+.4,P+.8,S-.4],k-4,k,h);H([R+1.3,v+1.3,A-1.3,S-1.3],k-1,k+.2,u),p.push([R,v,A,S,k])}}let{x:d,y:_,power:m}=zh.lamp,g=Fo(i,[d,_,e-6],p);for(let R of[...a(),n])g.patch(R);let y=new le({color:16052974,roughness:.4,emissive:0});return c(o(5.5,5.5,1.6,y,d,e-2,_),o(4,4,.6,y,d,e-2.5,_)),{setCeiling(R,v,A=1){g.set(R,v,m*(.3+.7*A)),y.emissive.setRGB(...v.map(S=>S/255),de),y.emissiveIntensity=R?1:0}}}var qh=0,Mb=1,wb=new ot,K0=new Ha,$f=new Zn,J0=new ot,Xh=new Ys,Yh=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new $h,this.unassigned=new $h,this.vertices=[]}setFromPoints(t){if(t.length>=4){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.vertices.push(new Zf(t[e]));this._compute()}return this}setFromObject(t){let e=[];return t.updateMatrixWorld(!0),t.traverse(function(n){let s=n.geometry;if(s!==void 0){let r=s.attributes.position;if(r!==void 0)for(let o=0,l=r.count;o<l;o++){let a=new ot;a.fromBufferAttribute(r,o).applyMatrix4(n.matrixWorld),e.push(a)}}}),this.setFromPoints(e)}containsPoint(t){let e=this.faces;for(let n=0,s=e.length;n<s;n++)if(e[n].distanceToPoint(t)>this.tolerance)return!1;return!0}intersectRay(t,e){let n=this.faces,s=-1/0,r=1/0;for(let o=0,l=n.length;o<l;o++){let a=n[o],c=a.distanceToPoint(t.origin),h=a.normal.dot(t.direction);if(c>0&&h>=0)return null;let u=h!==0?-c/h:0;if(!(u<=0)&&(h>0?r=Math.min(u,r):s=Math.max(u,s),s>r))return null}return s!==-1/0?t.at(s,e):t.at(r,e),e}intersectsRay(t){return this.intersectRay(t,wb)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(t,e){return t.face=e,e.outside===null?this.assigned.append(t):this.assigned.insertBefore(e.outside,t),e.outside=t,this}_removeVertexFromFace(t,e){return t===e.outside&&(t.next!==null&&t.next.face===e?e.outside=t.next:e.outside=null),this.assigned.remove(t),this}_removeAllVerticesFromFace(t){if(t.outside!==null){let e=t.outside,n=t.outside;for(;n.next!==null&&n.next.face===t;)n=n.next;return this.assigned.removeSubList(e,n),e.prev=n.next=null,t.outside=null,e}}_deleteFaceVertices(t,e){let n=this._removeAllVerticesFromFace(t);if(n!==void 0)if(e===void 0)this.unassigned.appendChain(n);else{let s=n;do{let r=s.next;e.distanceToPoint(s.point)>this.tolerance?this._addVertexToFace(s,e):this.unassigned.append(s),s=r}while(s!==null)}return this}_resolveUnassignedPoints(t){if(this.unassigned.isEmpty()===!1){let e=this.unassigned.first();do{let n=e.next,s=this.tolerance,r=null;for(let o=0;o<t.length;o++){let l=t[o];if(l.mark===qh){let a=l.distanceToPoint(e.point);if(a>s&&(s=a,r=l),s>1e3*this.tolerance)break}}r!==null&&this._addVertexToFace(e,r),e=n}while(e!==null)}return this}_computeExtremes(){let t=new ot,e=new ot,n=[],s=[];for(let r=0;r<3;r++)n[r]=s[r]=this.vertices[0];t.copy(this.vertices[0].point),e.copy(this.vertices[0].point);for(let r=0,o=this.vertices.length;r<o;r++){let l=this.vertices[r],a=l.point;for(let c=0;c<3;c++)a.getComponent(c)<t.getComponent(c)&&(t.setComponent(c,a.getComponent(c)),n[c]=l);for(let c=0;c<3;c++)a.getComponent(c)>e.getComponent(c)&&(e.setComponent(c,a.getComponent(c)),s[c]=l)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(t.x),Math.abs(e.x))+Math.max(Math.abs(t.y),Math.abs(e.y))+Math.max(Math.abs(t.z),Math.abs(e.z))),{min:n,max:s}}_computeInitialHull(){let t=this.vertices,e=this._computeExtremes(),n=e.min,s=e.max,r=0,o=0;for(let f=0;f<3;f++){let p=s[f].point.getComponent(f)-n[f].point.getComponent(f);p>r&&(r=p,o=f)}let l=n[o],a=s[o],c,h;r=0,K0.set(l.point,a.point);for(let f=0,p=this.vertices.length;f<p;f++){let d=t[f];if(d!==l&&d!==a){K0.closestPointToPoint(d.point,!0,J0);let _=J0.distanceToSquared(d.point);_>r&&(r=_,c=d)}}r=-1,$f.setFromCoplanarPoints(l.point,a.point,c.point);for(let f=0,p=this.vertices.length;f<p;f++){let d=t[f];if(d!==l&&d!==a&&d!==c){let _=Math.abs($f.distanceToPoint(d.point));_>r&&(r=_,h=d)}}let u=[];if($f.distanceToPoint(h.point)<0){u.push(es.create(l,a,c),es.create(h,a,l),es.create(h,c,a),es.create(h,l,c));for(let f=0;f<3;f++){let p=(f+1)%3;u[f+1].getEdge(2).setTwin(u[0].getEdge(p)),u[f+1].getEdge(1).setTwin(u[p+1].getEdge(0))}}else{u.push(es.create(l,c,a),es.create(h,l,a),es.create(h,a,c),es.create(h,c,l));for(let f=0;f<3;f++){let p=(f+1)%3;u[f+1].getEdge(2).setTwin(u[0].getEdge((3-f)%3)),u[f+1].getEdge(0).setTwin(u[p+1].getEdge(1))}}for(let f=0;f<4;f++)this.faces.push(u[f]);for(let f=0,p=t.length;f<p;f++){let d=t[f];if(d!==l&&d!==a&&d!==c&&d!==h){r=this.tolerance;let _=null;for(let m=0;m<4;m++){let g=this.faces[m].distanceToPoint(d.point);g>r&&(r=g,_=this.faces[m])}_!==null&&this._addVertexToFace(d,_)}}return this}_reindexFaces(){let t=[];for(let e=0;e<this.faces.length;e++){let n=this.faces[e];n.mark===qh&&t.push(n)}return this.faces=t,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let t,e=0,n=this.assigned.first().face,s=n.outside;do{let r=n.distanceToPoint(s.point);r>e&&(e=r,t=s),s=s.next}while(s!==null&&s.face===n);return t}}_computeHorizon(t,e,n,s){this._deleteFaceVertices(n),n.mark=Mb;let r;e===null?r=e=n.getEdge(0):r=e.next;do{let o=r.twin,l=o.face;l.mark===qh&&(l.distanceToPoint(t)>this.tolerance?this._computeHorizon(t,o,l,s):s.push(r)),r=r.next}while(r!==e);return this}_addAdjoiningFace(t,e){let n=es.create(t,e.tail(),e.head());return this.faces.push(n),n.getEdge(-1).setTwin(e.twin),n.getEdge(0)}_addNewFaces(t,e){this.newFaces=[];let n=null,s=null;for(let r=0;r<e.length;r++){let o=e[r],l=this._addAdjoiningFace(t,o);n===null?n=l:l.next.setTwin(s),this.newFaces.push(l.face),s=l}return n.next.setTwin(s),this}_addVertexToHull(t){let e=[];return this.unassigned.clear(),this._removeVertexFromFace(t,t.face),this._computeHorizon(t.point,null,t.face,e),this._addNewFaces(t,e),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let t;for(this._computeInitialHull();(t=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(t);return this._reindexFaces(),this._cleanup(),this}},es=class i{constructor(){this.normal=new ot,this.midpoint=new ot,this.area=0,this.constant=0,this.outside=null,this.mark=qh,this.edge=null}static create(t,e,n){let s=new i,r=new al(t,s),o=new al(e,s),l=new al(n,s);return r.next=l.prev=o,o.next=r.prev=l,l.next=o.prev=r,s.edge=r,s.compute()}getEdge(t){let e=this.edge;for(;t>0;)e=e.next,t--;for(;t<0;)e=e.prev,t++;return e}compute(){let t=this.edge.tail(),e=this.edge.head(),n=this.edge.next.head();return Xh.set(t.point,e.point,n.point),Xh.getNormal(this.normal),Xh.getMidpoint(this.midpoint),this.area=Xh.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(t){return this.normal.dot(t)-this.constant}},al=class{constructor(t,e){this.vertex=t,this.prev=null,this.next=null,this.twin=null,this.face=e}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let t=this.head(),e=this.tail();return e!==null?e.point.distanceTo(t.point):-1}lengthSquared(){let t=this.head(),e=this.tail();return e!==null?e.point.distanceToSquared(t.point):-1}setTwin(t){return this.twin=t,t.twin=this,this}},Zf=class{constructor(t){this.point=t,this.prev=null,this.next=null,this.face=null}},$h=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(t,e){return e.prev=t.prev,e.next=t,e.prev===null?this.head=e:e.prev.next=e,t.prev=e,this}insertAfter(t,e){return e.prev=t,e.next=t.next,e.next===null?this.tail=e:e.next.prev=e,t.next=e,this}append(t){return this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail,t.next=null,this.tail=t,this}appendChain(t){for(this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail;t.next!==null;)t=t.next;return this.tail=t,this}remove(t){return t.prev===null?this.head=t.next:t.prev.next=t.next,t.next===null?this.tail=t.prev:t.next.prev=t.prev,this}removeSubList(t,e){return t.prev===null?this.head=e.next:t.prev.next=e.next,e.next===null?this.tail=t.prev:e.next.prev=t.prev,this}isEmpty(){return this.head===null}};var Zh=class extends Be{constructor(t=[]){super();let e=[],n=[],r=new Yh().setFromPoints(t).faces;for(let o=0;o<r.length;o++){let l=r[o],a=l.edge;do{let c=a.head().point;e.push(c.x,c.y,c.z),n.push(l.normal.x,l.normal.y,l.normal.z),a=a.next}while(a!==l.edge)}this.setAttribute("position",new ue(e,3)),this.setAttribute("normal",new ue(n,3))}};function Q0({add:i,mat:t,group:e,x:n,rows:[s,r],from:o}){let l=t(11844030,{roughness:.24,metalness:.5}),a=t(8685966,{roughness:.38,metalness:.45}),c=t(3882304,{roughness:.42,metalness:.35}),h=t(1776670,{roughness:.75}),u=t(10231579,{roughness:.5}),f=t(1454172,{roughness:.45}),p=t(12866586,{roughness:.5}),d=t(10121538,{roughness:.65}),_=t(7031352,{roughness:.8}),m=o,g=s,y=(E,L,U,W=0,z=[],Y=.1)=>{let tt=new _e(E.map(ht=>new It(...ht)));for(let[ht,mt,pt,vt=24]of z)tt.holes.push(new Mn(Array.from({length:vt},(ut,X)=>new It(ht+pt*Math.cos(X/vt*Math.PI*2),mt+pt*Math.sin(X/vt*Math.PI*2)))));return i(new Ne(tt,{depth:Math.max(L-2*Y,.02),bevelEnabled:Y>0,bevelSize:Y,bevelThickness:Y,bevelOffset:-Y,bevelSegments:2}).rotateY(Math.PI/2),U,n+W+Y,g,m,e)},R=(E,L,U,W,z,Y=20)=>i(new Li(E.map(tt=>new It(...tt)),Y),L,n+z,g+W,m-U,e),v=(E,L,U,W,z,Y,tt=18)=>i(new ye(U,U,W,tt).rotateZ(Math.PI/2),z,n+Y+W/2,g+L,m-E,e),A=(E,L,U,W,z=.75)=>{let Y=new Un(E.map(([B,V])=>new ot(n+W,g+V,m-B))),tt=22,ht=14,mt=new En(Y,tt,1,ht),pt=mt.attributes.position,vt=mt.attributes.normal,ut=new ot;for(let B=0;B<=tt;B++){Y.getPointAt(B/tt,ut);let V=B/tt*(L.length-1),nt=Math.min(Math.floor(V),L.length-2),Z=L[nt]+(L[nt+1]-L[nt])*(V-nt);for(let J=0;J<=ht;J++){let ct=B*(ht+1)+J;pt.setXYZ(ct,ut.x+vt.getX(ct)*Z*z,ut.y+vt.getY(ct)*Z,ut.z+vt.getZ(ct)*Z)}}mt.computeVertexNormals(),i(mt,U,0,0,0,e);let X=Y.getPointAt(1),q=i(new ve(L.at(-1),14,10),U,X.x,X.y,X.z,e);q.scale.x=z},S=(E,L)=>E.map(([U,W])=>[U*Math.cos(L)-W*Math.sin(L),U*Math.sin(L)+W*Math.cos(L)]),x=E=>{let L=E*.098,U=L*.47,W=L*.4,z=[];for(let tt=0;tt<=26;tt++){let ht=Math.PI*(.67+1.66*tt/26);z.push([L*Math.cos(ht),L*Math.sin(ht)*1.05])}y(S([...z,[U,L*.1],[U*.55,-L*.28],[-U*.55,-L*.28],[-U,L*.1]],.26),.62,l);let Y=-E+L*1.9;y([[-W*1.7,-L*.75],[-W*1.05,-L*1.7],[-W*.85,Y+L*1.3],[-W*1.2,Y+L*.55],[W*1.2,Y+L*.55],[W*.85,Y+L*1.3],[W*1.05,-L*1.7],[W*1.7,-L*.75]],.46,l,.08),y([[-W*.5,-L*2.2],[-W*.42,Y+L*1.7],[W*.42,Y+L*1.7],[W*.5,-L*2.2]],.04,a,.54,[],0),y(Array.from({length:30},(tt,ht)=>[L*.84*Math.cos(ht/15*Math.PI),Y+L*.84*Math.sin(ht/15*Math.PI)]),.78,l,0,[[0,Y,L*.52,12]])},M=[[0,10.4],[.75,10.3],[1.2,9.7],[1.35,8.4],[1.3,6.6],[1.08,5],[1.22,3.4],[1.3,2.4],[.95,1.4],[.62,.5],[.5,0],[0,0]],j=(E,L,U,W=1)=>{R(M.map(([z,Y])=>[z*W,Y*W]),L,0,0,U),R([[1.33,8.7],[1.42,8.2],[1.37,6.7],[1.15,5.1],[1.1,5]].map(([z,Y])=>[z*W,Y*W]),h,0,0,U),R([[0,.2],[.32*W,.2],[.3*W,-E+1.6],[.12,-E],[0,-E]],l,0,0,U,12)},b=(E,L)=>{let U=[[0,-E],[0,-.9],[-.25,-.25],[-.9,0],[-E*.36,0]];A(U.map(([W,z])=>[W,z+1]),[L,L],c,L+.02,1)},C=({J:E,w:L,L:U,main:W,lean:z=0,spread:Y=2.2})=>{for(let tt of[-1,1])y(S([[.05,.3],[.05,E],[L*.32,E],[L*.62,E*.62],[L,E*.2],[L*1.12,-.5],[.85,-2.2],[.1,-2.3]],z).map(([ht,mt])=>[ht*tt,mt]).map(ht=>tt<0&&z?S([ht],2*z)[0]:ht),1,a,tt>0?0:.03,[],.16),A([[tt*.75,-1.6],[tt*1.15,-3.2],[tt*1.7,-4.8]],[.62,.5,.52],a,.55),A([[tt*1.45,-4],[tt*Y,-7],[tt*(Y+.15),-U*.62],[tt*(Y-.35),-U]],[.72,.86,.9,.82,.74],h,.62),A([[tt*(Y+.12),-6.6],[tt*(Y+.3),-U*.62],[tt*(Y-.05),-U+1.2]],[.5,.72,.6],W,.72,.95);v(0,-.8,1.05,.25,a,.95),v(0,-.8,.55,.2,c,1.15)},H=E=>{y([[-1.9,2.4],[-2.3,1.4],[-2.2,-3.6],[-1.2,-4.6],[1.2,-4.6],[2.2,-3.6],[2.3,1.4],[1.9,2.4]],1.5,c,0,[],.25),y([[-1.2,1.5],[-1.2,-.3],[1.2,-.3],[1.2,1.5]],.12,a,1.45,[],0),v(-.9,-2.6,.55,.2,l,1.5),v(.9,-2.6,.55,.2,l,1.5);for(let L of[-1,1])A([[L*1.3,-4],[L*2.1,-7.4]],[.8,.75],c,.75),A([[L*1.95,-6.6],[L*2.7,-10.5],[L*2.6,-15],[L*2.2,-18.5]],[.95,1.08,1,1.05],E,.8)},F=()=>{y([[-5.4,1],[-4.2,1.2],[-2,.9],[-1.5,1.35],[1.5,1.35],[2.1,.75],[3.2,.85],[3.2,-.85],[2.1,-.75],[1.5,-1.35],[-1.5,-1.35],[-2.2,-.3],[-4,.1],[-5.6,.7]],2.2,c,0,[],.3),i(new ye(1.35,1.35,1.6,24).rotateX(Math.PI/2),a,n+1.1,g,m-3.7,e),A([[0,-1],[0,-7],[0,-15],[0,-21]],[.85,.72,.95,1.05],d,1.1,.8),A([[0,-11.5],[0,-17],[0,-23.5]],[.98,1.12,1.2],h,1.1,.82)},k=()=>{y(S([[-1,2.6],[-2.4,1.6],[-2.5,-.6],[-1.2,-2.4],[1.1,-2.6],[2.3,-1],[2.3,.3],[.9,.3],[.9,.7],[-.7,.7],[-.7,2.5]],.2),1.2,l,0,[],.16),y(S([[1,.9],[2.3,.9],[2,2.3],[1,2.4]],.2),.9,l,.12),i(new ye(.55,.55,1.1,16).rotateX(Math.PI/2),c,n+.9,g-.75,m-.95,e),y([[-1.1,-1.8],[-.85,-5],[-1.15,-18],[-.8,-19.6],[.8,-19.6],[1.15,-18],[.85,-5],[1.1,-1.8]],.75,l,.15,[[0,-18,.55]],.14),y([[-.45,-5.5],[-.6,-16],[.6,-16],[.45,-5.5]],.04,a,.9,[],0)},P=(E,L,U,W,z,Y)=>Array.from({length:z*2+1},(tt,ht)=>[E+(U-E)*ht/(2*z)-(ht%2?Y:0),L+(W-L)*ht/(2*z)]),I=()=>{y([...P(-3.6,2,-4.4,-20,34,.32),[3.4,-20.4],[-1.6,2]],.12,a,.5,[],0),y([[-4.8,-18.6],[-1,-17.8],[3.9,-18.8],[4.4,-21],[3.6,-25.5],[3.9,-28.6],[2.6,-29.6],[.6,-28.8],[-2.6,-29.4],[-4.8,-28],[-5.2,-23]],1.7,h,0,[[-.7,-24.4,2.1]],.3),y([[-4.2,-19.4],[-1,-18.7],[3.3,-19.5],[3.6,-21],[1.8,-21.4],[-.7,-21],[-3.2,-22],[-4.4,-22.6]],.14,p,1.68,[],.05);for(let[L,U]of[[-2.7,-20.4],[2.4,-20.3]])v(L,U,.42,.15,l,1.8)},N=()=>{y([...P(-.9,1.5,-1.5,-14,24,.28),[1,-14],[-.2,1.5]],.14,a,.4,[],0),A([[0,-13.2],[.1,-17],[.5,-21],[1.2,-23.4]],[1.1,1.25,1.1,1.25],p,.9),A([[.02,-14.8],[.12,-17.5],[.4,-20.4]],[1.2,1.36,1.16],h,.95)},O=(E,L,U)=>{y([[-L,2],[-L,-E],[-.3,-E-1],[.3,-E-1],[L,-E],[L,2]],.45,U,0,[],.05);let W=g;g-=E+11.2,R(M.map(([z,Y])=>[z*.92,10.4-Y]),h,0,0,1.2),R([[1,.2],[1.22,1],[1.3,2.2]].map(([z,Y])=>[z*.95,Y]),u,0,0,1.2),g=W},T=(E,L,U)=>{R([[0,2],[L,2],[L,-2.5],[L*.72,-2.8],[L*.72,-E+L],[0,-E]],U,0,0,L,14);for(let W of[0,Math.PI]){let z=new Un(Array.from({length:60},(Y,tt)=>{let ht=W+tt*.55*(E/16);return new ot(n+L+Math.cos(ht)*L*.72,g-2.6-(E-3)*tt/59,m+Math.sin(ht)*L*.72)}));i(new En(z,120,L*.3,6),U,0,0,0,e)}};m=o-10,g=s,i(new Ce(3.4,1,17.5),h,n+1.7,g+.4,m,e),i(new Ce(.5,4,17.5),h,n+.25,g-.6,m,e),i(new Ce(.35,1.8,17.5),f,n+3.4,g+.2,m,e);let G=m;[15,13,12,10,9,8,7].forEach((E,L)=>{m=G+7.3-L*2.43,g=s+.9,j(E,f,1.8,.84)}),g=s,m=o-25;for(let E=0;E<9;E++){let L=22-E*1.35;g=s+1.2,x(L),m-=5.9-E*.28}g=s,m-=6.5,H(f),m-=10;for(let E=0;E<8;E++)b(13.5-E*1.15,.42-E*.034),m-=3.7-E*.12;m-=3.2,T(21,.6,_),m-=3,T(18,.5,c),m-=2.7,T(15,.42,a),m-=2.4,T(12.5,.35,a),m-=2.1,T(10,.28,a),m-=5,g=s+1.5,j(12,u,1.4,.95),m-=4.4,j(10,u,1.4,.95),g=r,m=o-7,C({J:4.2,w:1.7,L:19,main:u,lean:.35,spread:2}),m-=12,H(p),m-=12,C({J:2.3,w:1.7,L:14.5,main:u}),m-=10,C({J:5,w:1,L:14,main:f,spread:1.9}),m-=15,F(),m-=12,k(),m-=10.5,N(),m-=12,I(),m-=10.5,y([[-1.4,2.4],[1.4,2.4],[1.4,-27],[-1.4,-27]],.12,a,0,[[0,-25.7,.45]],0);for(let E=0;E<28;E++)i(new Ce(.02,.07,E%5?.6:1.1),c,n+.14,r+1.6-E,m+1.35-(E%5?.3:.55),e).castShadow=!1;m-=8,O(13,1.05,c),m-=4.6,O(11.5,.8,c),m-=4.3,O(10,.55,c);let $=new Map;for(let E of[...e.children]){E.updateMatrix();let L=E.geometry.index?E.geometry.toNonIndexed():E.geometry.clone();L.clearGroups(),L.applyMatrix4(E.matrix),$.has(E.material)||$.set(E.material,[]),$.get(E.material).push(L),E.geometry.dispose(),e.remove(E)}for(let[E,L]of $)i(Gi(L),E,0,0,0,e)}function tm({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,onWall:h,paintWalls:u,materials:f,isLamp:p}=$n({root:i,mat:t,wallHeight:e,room:"kotlownia"}),d=s(13833490,{roughness:.4}),_=s(4146250,{roughness:.55}),m=s(1513498,{roughness:.6}),g=s(11843772,{roughness:.35,metalness:.4}),y=s(11569738,{roughness:.35,metalness:.4}),R=s(15657956,{roughness:.5}),v=(P,I,N,O,T=0)=>o(new Li(P.map(G=>new It(...G)),48),I,N,T,O),A=(P,I,N,O,T,G)=>{let $=N*.55,E=[];for(let L=0;L<=10;L++)E.push([N*Math.sin(L*Math.PI/20),O+$-$*Math.cos(L*Math.PI/20)]);for(let L=10;L>=0;L--)E.push([N*Math.sin(L*Math.PI/20),T-$+$*Math.cos(L*Math.PI/20)]);v(E,G,P,I)};u(pn.walls);{let P=h(1,ar[1]),I=e-.5;l(ar,0,I,s(pn.walls[0].color,{roughness:.95}),0,P),l(ar,I,e,s(4014924,{roughness:.9}),0,P)}{let P=h(1,ar[1]),I=ar[3]+.4,N=s(14276045,{roughness:.6});{let{x:[O,T],z:[G,$]}=pn.soot;l([O,I,T,I+.8],G,$,N,0,P),l([O+1.3,I+.8,T-1.3,I+1],G+1.3,$-1.3,s(9275778,{roughness:.8}),0,P),l([O+1.6,I+.8,T-1.6,I+1.4],G+1.6,$-1.6,N,0,P),l([T-4,I+1.4,T-2.8,I+1.8],(G+$)/2-1.5,(G+$)/2+1.5,g,0,P)}{let{x:[O,T],z:[G,$]}=pn.grille,E=17,L=($-G-5)/E;l([O,I,T,I+.3],G,$,s(3486511,{roughness:.9}),0,P);for(let U of[[O,O+2.5,G,$],[T-2.5,T,G,$],[O,T,G,G+2.5],[O,T,$-2.5,$]])l([U[0],I+.2,U[1],I+1.2],U[2],U[3],R,0,P);for(let U=0;U<E;U++)l([O+2.5,I+.3,T-2.5,I+.9],G+2.7+U*L,G+2.7+U*L+.75,R,0,P)}}{let{x:P,back:I,w:N,body:O,deep:T,doors:G,top:$,belly:E,h:L,split:U,slit:W,burner:z}=pn.boiler,Y=P+N/2,tt=N/2,ht=O/2,mt=($t,Zt)=>o(new Zh($t.flatMap(([ne,D,w])=>[new ot(Y+ne,w,I+D),new ot(Y-ne,w,I+D)])),Zt),pt=($t,Zt,ne,D,w)=>l([Y-$t,I+Zt[0],Y+$t,I+Zt[1]],ne,D,w);for(let $t of[-ht+6,ht-6])for(let Zt of[7,T-7]){let ne=Y+$t,D=I+Zt;a(.7,.7,5,g,ne,1,D),a(1.6,2.9,1.8,m,ne,.3,D)}pt(ht-2,[2,T-2],4.8,8.8,m),pt(ht,[0,T],8.8,U,d);for(let[$t,Zt]of[[10.5,41.5],[45.5,77]]){pt(28,[T,T+.6],$t-.7,Zt+.7,m),mt([[27,T,$t],[27,T,Zt],[27,G-2.4,$t],[27,G-2.4,Zt],[24.4,G,$t+2.6],[24.4,G,Zt-2.6]],_);let ne=Y-23.4,D=I+G,w=($t+Zt)/2;l([ne-.9,D,ne+.9,D+2.6],w+2.5,w+4.7,m),l([ne-1.1,D+1.6,ne+1.1,D+3.2],w-8,w+4.7,m,.7)}mt([[tt,0,W],[tt,$,W],[tt,0,U+.1],[ht,T,U+.1],[tt,$,U+6],[26.5,E,U+7]],d),pt(tt-1,[.5,$-2.5],W,W+2,m),pt(tt,[0,$],W+2,L-1.4,d),pt(tt-.8,[.8,$-.8],L-1.4,L,_);for(let $t of[-8,8])l([Y+$t-.7,I+32,Y+$t+.7,I+33.4],L,L+3.6,m);l([Y-8.7,I+31.7,Y+8.7,I+33.7],L+3,L+4.5,m,.6);{let $t=P+N;l([$t,I+8,$t+.8,I+49],87,93.5,m);for(let Zt=0;Zt<5;Zt++)l([$t+.8,I+12+Zt*7.4,$t+1.6,I+15.5+Zt*7.4],88.8,91.6,_)}let vt=W-U-7,ut=$t=>I+E-(E-$)*($t-U-7)/vt,X=new be;X.position.set(Y,124,ut(124)),X.rotation.x=-Math.atan2(E-$,vt),X.userData.tap=["surface","kotlownia"],i.add(X),o(new Ce(21,13,1.4),m,0,0,.4,X);let q=Xe(180,100,($t,Zt,ne)=>{$t.fillStyle="#0d1116",$t.fillRect(0,0,Zt,ne),$t.fillStyle="#d8dde2",$t.fillRect(66,34,48,20),$t.fillStyle="#e0563a",$t.fillRect(22,28,26,34),$t.fillStyle="#58626d";for(let D=0;D<4;D++)$t.fillRect(20+D*38,76,26,10)});o(new ke(14.5,8.4),r(q,{roughness:.25}),1.6,0,1.2,X).castShadow=!1;let B=G+z,[V,nt,Z,J,ct]=[16.5,10,10,27.5,38];mt([[V,G,Z],[V,G,ct-7.5],[nt,G,ct],[V,B-4,Z],[V-4,B,Z],[V,B-4,J],[V-4,B,J],[V,B-13,ct-7.5],[nt,B-13,ct]],d);let yt=new _e;yt.moveTo(-6.5,0),yt.lineTo(6.5,0),yt.lineTo(6.5,8.5),yt.absarc(0,8.5,6.5,0,Math.PI),yt.lineTo(-6.5,0),o(new Ne(yt,{depth:.5,bevelEnabled:!1,curveSegments:16}),_,Y,Z+.8,I+B),o(new ye(2.2,2.2,.4,20).rotateX(Math.PI/2),m,Y,Z+9.3,I+B+.6),l([Y-7.5,I+G+1,Y+7.5,I+G+27],ct-.2,ct+.5,_);let dt=I+80,K=ut(U+10);l([Y-5,dt-5,Y+5,dt+5],ct+.5,ct+1.4,m),a(4,4,5,m,Y,ct+1.4,dt),o(new ye(4.6,4.6,.5,28).rotateX(Math.PI/2),m,Y,U+12.5,ut(U+12.5));let zt=new Un([[Y,U+13,K-3],[Y,U+12,K+2],[Y,U+7,dt-.5],[Y,U-2,dt+1.5],[Y,62,dt+1],[Y,ct+5,dt]].map($t=>new ot(...$t))),Bt=new En(zt,170,3.3,18),Ht=Bt.attributes.position,Dt=Bt.attributes.normal;for(let $t=0;$t<Ht.count;$t++){let Zt=.42*Math.sin(Math.floor($t/19)*1.05);Ht.setXYZ($t,Ht.getX($t)+Dt.getX($t)*Zt,Ht.getY($t)+Dt.getY($t)*Zt,Ht.getZ($t)+Dt.getZ($t)*Zt)}Bt.computeVertexNormals(),o(Bt,s(13086066,{roughness:.45})),c([Y,pn.flue.z,I],[Y,pn.flue.z,pn.flue.y-1],7.5,_),c([Y-7,pn.flue.z,pn.flue.y],[pn.flue.to,pn.flue.z,pn.flue.y],7.5,_),o(new ve(7.6,20,14),_,Y,pn.flue.z,pn.flue.y)}{let{y:P,copper:I,white:N,from:O,split:T,meter:G,end:$}=pn.water,E=861.5,L=s(9065776,{roughness:.4,metalness:.35}),U=s(15328467,{roughness:.5}),W=s(1920926,{roughness:.45}),z=s(12067612,{roughness:.5}),Y=(ht,mt,pt,vt,ut=I,X=P)=>o(new ye(mt,mt,pt,6).rotateZ(Math.PI/2),vt,ht,ut,X),tt=P-2;c([O,I,E],[O,I,P],1.9,y),o(new ve(2.3,16,12),y,O,I,P),Y(O-4,2.6,4,y),c([O,I,P],[T,I,P],1.75,L),c([O+1,N,E],[O+1,N,tt],1.5,g),o(new ve(1.9,16,12),g,O+1,N,tt),Y(O-2,2.1,3.5,g,N,tt),c([O,N,tt],[T+3,N,tt],1.6,U),Y(T+1,2.3,4,g,N,tt),Y(T-3,1.9,5,g,N,tt),c([T-3,N,tt],[T-3,N-3,tt-2.5],.5,W),l([T-6,tt-4,T-1.5,tt-2.4],N-3.8,N-2.8,W),c([T-5,N,tt],[T-9,N,tt],1.3,U),c([T-9,N,tt],[T-9,I,P],1.8,y);for(let[ht,mt,pt]of[[T-1,2.7,4],[T-9,2.6,5],[T-14,2.3,4],[T-19,2.8,6],[T-24.5,2.4,4]])Y(ht,mt,pt,y);c([T,I,P],[$,I,P],1.6,y);{let ht=T-4.5;a(1.7,1.7,6,g,ht,I,P),a(2.4,2.4,4,g,ht,I+5,P),a(1.9,2.1,4,s(9405028),ht,I+9,P),c([ht,I+4,P],[ht+5,I+8,P-3],.7,g);let mt=new be;mt.position.set(ht+6,I+10,P-3.6),mt.rotation.x=.25,mt.userData.tap=["surface","kotlownia"],i.add(mt),o(new ye(3.3,3.3,2.2,28).rotateX(Math.PI/2),m,0,0,0,mt);let pt=Xe(128,128,(vt,ut)=>{vt.fillStyle="#f4f2ec",vt.fillRect(0,0,ut,ut),vt.strokeStyle="#222",vt.lineWidth=3;for(let X=0;X<=10;X++){let q=Math.PI*(.75+.15*X),B=Math.cos(q),V=Math.sin(q);vt.beginPath(),vt.moveTo(64+B*42,64+V*42),vt.lineTo(64+B*54,64+V*54),vt.stroke()}vt.strokeStyle="#c3281f",vt.lineWidth=5,vt.beginPath(),vt.moveTo(64,64),vt.lineTo(38,40),vt.stroke()});o(new Pi(2.9,28).rotateY(Math.PI),r(pt,{roughness:.4}),0,0,-1.15,mt).castShadow=!1}{let ht=G+13;Y(ht,2.7,6,y),a(.8,.8,3,y,ht,I+2,P),l([ht-9,P-1,ht+1,P+1],I+4.4,I+5.2,z,.35)}for(let ht of[G-9.5,G+7.5])l([ht-.3,P-2.6,ht+.3,E],I-2.6,I+2.6,W),Y(ht+1.8,2.5,2.6,y);l([G-9.8,E-.5,G+7.8,E],I-2.6,I+2.6,W),a(3.6,3.2,6,y,G-1,I-3,P),a(4.1,4.1,2.2,W,G-1,I+3,P),a(3.9,3.9,1.4,m,G-1,I+5.2,P),o(new ye(3.9,3.9,.7,28),m,G-1,I+6.9,P),l([G-3.2,P-1,G+1.2,P+1],I+7.2,I+7.35,R),Y($+7,2.6,5,y),o(new ve(2,16,12),y,$,I,P),c([$,I,P],[$,.3,P],1.6,U),Y($+3,2.2,3,y)}{let{x:P,y:I,r:N,h:O}=pn.tank,T=s(7172470,{roughness:.6}),G=s(11118238,{roughness:.6});a(N-2,N-2,4,m,P,.3,I),o(new ye(N,N,O-9,64),T,P,2+(O-9)/2,I),v([[N+.6,O-8],[N+.6,O-2.5],[N-.5,O-.6],[N-3,O],[0,O]],G,P,I),v([[N-.5,O-8],[N+.6,O-8]],G,P,I)}{let{x:P,y:I,r:N,z:[O,T]}=pn.blue,G=s(2058917,{roughness:.3}),$=h(0,361.5);A(P,I,N,O,T,G),a(N+.25,N+.25,1.4,g,P,(O+T)/2-.7,I),a(1.6,2,2.4,m,P,T,I),l([361.9,I-3,P-N+.6,I+3],(O+T)/2-4,(O+T)/2+4,m,0,$),a(1.3,1.3,O-118,y,P,118,I),a(2.2,2.2,4,y,P,O-13,I),l([P+2,I-.8,P+7,I+.8],O-12,O-10.6,s(12067612)),a(1,1,118,g,P,.3,I)}{let{x:P,y:I,r:N,h:O}=pn.grey,T=s(12895944,{roughness:.35});for(let G=0;G<3;G++){let $=G*2.094+.5;l([P+Math.cos($)*(N-4)-1.2,I+Math.sin($)*(N-4)-1.2,P+Math.cos($)*(N-4)+1.2,I+Math.sin($)*(N-4)+1.2],.3,14,T)}A(P,I,N,5,O,T),a(N+.3,N+.3,1.2,T,P,5+(O-5)*.5,I),a(1.4,1.4,6,y,P,O-.5,I)}let S=[],x=s(2303015,{roughness:.65});{let{x:[P,I],y:N,h:O}=pn.racks,T=$=>($.userData.stands=0,$),G=r(Xe(512,256,($,E,L)=>{$.fillStyle="#26272a",$.fillRect(0,0,E,L),$.strokeStyle="#131416",$.lineWidth=5;let U=44,W=U*Math.sqrt(3);for(let z=-1;z<9;z++)for(let Y=-1;Y<5;Y++){$.beginPath();for(let tt=0;tt<=6;tt++)$.lineTo(z*U*1.5+U*Math.cos(tt*Math.PI/3),(Y+(z&1)/2)*W+U*Math.sin(tt*Math.PI/3));$.stroke()}}),{roughness:.65});for(let[$,E]of N){for(let L of[P+3.2,I-3.2])for(let U of[$+3.4,E-3.4])T(a(2.5,2.5,O-3,x,L,2,U)),T(a(2.4,3.2,4.5,x,L,.3,U));for(let L of[10,50,90,O]){T(l([P,$+.3,I,E-.3],L-4.5,L,x,.8));let U=T(o(new ke(E-$-2,I-P-2).rotateX(-Math.PI/2).rotateY(Math.PI/2),G,(P+I)/2,L+.1,($+E)/2));U.castShadow=!1,S.push([P,$,I,E,L])}}}{let P=h(0,361.5),I=s(1842464,{roughness:.5}),N=s(987154,{roughness:.5});for(let[O,T,G]of pn.strips){let $=T;for(let E of G){l([361.9,$-E+.2,363,$-.2],O-1.3,O+1.3,N,0,P),l([363,$-E+2.6,363.7,$-2.6],O-1.05,O+1.05,I,0,P);for(let L of[$-1.5,$-E+1.5])o(new ye(.45,.45,.3,12).rotateZ(Math.PI/2),g,363.1,O,L,P);$-=E}}}Q0({add:o,mat:s,group:h(0,361.5),x:363.75,rows:pn.strips.map(P=>P[0]),from:pn.strips[0][1]});{let{x:[P,I],y:[[N,O],[T,G]]}=pn.racks,$=Z=>(Z.userData.stands=0,Z),E=(Z,J,ct,yt,dt=0)=>$(l(Z,J,ct,yt,dt)),L=I-1.5,U=s(8886330,{roughness:.55}),W=s(14674158,{roughness:.25,transparent:!0,opacity:.42}),z=s(2044755,{roughness:.5}),Y=s(1918006,{roughness:.55}),tt=s(3422011,{roughness:.6}),ht=s(9211795,{roughness:.35,metalness:.4}),mt=s(9053216,{roughness:.5}),pt=s(9278619,{roughness:.6}),vt=s(12687976,{roughness:.9}),ut=(Z,J,ct,yt,dt,K,zt=24)=>{let Bt=L-zt,Ht=(Z+J)/2,Dt=ct+yt*.66,$t=L-zt/2;E([Bt,Z,L,J],ct+.2,Dt,dt,1.2),E([Bt-.4,Z-.4,L+.4,J+.4],Dt,ct+yt,K,1.4);for(let Zt of[Ht-(J-Z)*.28,Ht+(J-Z)*.28])E([L,Zt-2,L+1,Zt+2],Dt-3.4,Dt+2.6,ht,.4);for(let Zt of[Ht-7,Ht+7])E([$t-1,Zt-1,$t+1,Zt+1],ct+yt-.3,ct+yt+3,dt);E([$t-1.3,Ht-8,$t+1.3,Ht+8],ct+yt+2.4,ct+yt+4.4,dt,.9)},X=(Z,J,ct,yt,dt)=>{E([P+2.5,Z,L-1,J],ct+.2,ct+yt,dt,1.1),E([P+2.3,Z-.1,L-.9,J+.1],ct+yt/2-.3,ct+yt/2+.3,m);let K=(Z+J)/2;E([L-1.2,K-6,L+.8,K+6],ct+yt/2-1.2,ct+yt/2+1.2,m,.6);for(let zt of[Z+5,J-5])E([L-1.2,zt-1.6,L-.4,zt+1.6],ct+yt/2-2,ct+yt/2+2,pt)},q=(Z,J,ct,yt)=>{E([P+3,Z+.6,L-.8,J-.6],ct+.2,ct+yt-2,U,1.2),E([P+2.4,Z,L,J],ct+yt-2.4,ct+yt,U,.8),E([L-.9,(Z+J)/2-5,L-.4,(Z+J)/2+5],ct+yt*.45,ct+yt*.45+5,R)},B=(Z,J,ct,yt,dt)=>{E([P+4,Z+1.6,L-2.2,J-1.6],ct+.8,ct+yt*.6,dt),E([P+3,Z+.6,L-1,J-.6],ct+.2,ct+yt-1.8,W,1),E([P+2.4,Z,L-.4,J],ct+yt-1.8,ct+yt,z,.8)},V=(Z,J,ct,yt,dt,K)=>{E([P+6,Z,L-2,J],ct+.2,ct+K,m,.5);let zt=(J-Z-1.2)/yt,Bt=(K-1.4)/dt,Ht=[pt,ht,tt,vt,pt,ht];for(let Dt=0;Dt<yt;Dt++)for(let $t=0;$t<dt;$t++){let Zt=Z+.6+Dt*zt,ne=ct+.8+$t*Bt;E([L-2.6,Zt+.6,L-1.9,Zt+zt-.6],ne+.6,ne+Bt*.55,Ht[(Dt*2+$t)%6]),E([L-2,Zt+.3,L-1.2,Zt+zt-.3],ne+.3,ne+Bt-.3,W),E([L-1.2,Zt+zt/2-1.2,L-.5,Zt+zt/2+1.2],ne+Bt*.62,ne+Bt*.62+.8,R)}},nt=(Z,J,ct,yt,dt,K,zt)=>{$(a(yt,yt,dt,K,Z,ct+.2,J)),$(a(yt*.92,yt,1.2,zt,Z,ct+dt,J))};ut(T+6,G-6,130,21,tt,m),V(N+5,O-5,130,5,3,17),q(T+4,T+29,90,22),q(T+31,T+56,90,22),B(N+4,N+29,90,23,vt),B(N+31,N+56,90,23,pt),X(T+8,G-8,50,11,Y),X(T+8,G-8,61.2,11,tt);for(let Z=0;Z<5;Z++)nt(L-6,N+7+Z*7.6,50,3.1,17,[pt,tt,mt,tt,pt][Z],Z%2?mt:m);E([L-20,O-17,L-1,O-4],50.2,72,vt,.4),ut(T+5,G-5,10,25,m,mt,26);for(let Z=0;Z<3;Z++)nt(L-9,N+12+Z*18,10,7.6,17,R,pt)}{let{x:[P,I],z:[N,O]}=pn.fuses,T=h(1,862);l([P,860.8,I,861.6],N,O,R,0,T),l([P+2,860.6,I-2,861],N+2,O-2,s(9275778,{roughness:.8}),0,T),l([P+2.3,860,I-2.3,861],N+2.3,O-2.3,R,0,T),l([I-5,859.7,I-3.6,860.1],(N+O)/2-2.2,(N+O)/2+2.2,s(13618114,{roughness:.5}),0,T)}{let{rect:[P,I,N,O],z:T,colors:G}=pn.bins,$=G.length,E=(O-I)/$;for(let L of[P,N]){c([L,T,I],[L,T,O],1.1,g);for(let U of[I,O])c([L,T,U],[L===P?P-1:N,.6,U],1.1,g)}for(let L of[I,O])c([P,T,L],[N,T,L],1.1,g);G.forEach((L,U)=>{let W=I+U*E+1,z=W+E-2,Y=s(L,{roughness:.35}),tt=s(new oe(L).lerp(new oe(15263968),U===2?.55:.25).getHex(),{roughness:.3,transparent:!0,opacity:.78,side:Se});l([P+1,W,N-1,z],T-1.2,T+1.6,m,.8);let ht=new ye(1,.86,T-5,40,12),mt=ht.attributes.position;for(let pt=0;pt<mt.count;pt++){let vt=Math.atan2(mt.getZ(pt),mt.getX(pt)),ut=Math.hypot(mt.getX(pt),mt.getZ(pt)),X=V=>Math.sign(V)*Math.abs(V)**.55,q=.5-mt.getY(pt)/(T-5),B=1+.035*q*Math.sin(vt*9+U)+.02*q*Math.sin(vt*17);mt.setX(pt,X(Math.cos(vt))*ut*B*(N-P-6)/2),mt.setZ(pt,X(Math.sin(vt))*ut*B*(z-W-3)/2)}ht.computeVertexNormals(),o(ht,tt,(P+N)/2,1.5+(T-5)/2,(W+z)/2),l([P-1.5,W+.5,N-1.5,z-.5],T+1.6,T+5.4,Y,1.8);for(let pt=0;pt<3;pt++)l([P+5,W+7+pt*5.5,N-8,W+8+pt*5.5],T+5.2,T+5.7,Y,.2)})}let{x:M,y:j,rim:b,power:C}=pn.lamp,H=Fo(i,[M,j,b+6],S);for(let P of[...f(),n])H.patch(P);let F=new le({color:15789542,roughness:.4,emissive:0,side:Se});return p(v([[13.2,0],[12.9,5],[11.8,11],[9.8,17],[7,22],[4.2,25.5],[2,27],[1.2,33]],F,M,j,b),a(6.6,.9,9,R,M,e-9.2,j),a(.4,.4,e-9-b-32,R,M,b+32,j)),{setCeiling(P,I,N=1){H.set(P,I,C*(.3+.7*N)),F.emissive.setRGB(...I.map(O=>O/255),de),F.emissiveIntensity=P?.95:0}}}function em(i,t,e){let n=t.length,s={uSoftInv:{value:new Fe},uSoftOn:{value:!1},uSoftAt:{value:t.map(({at:[r,o,l],reach:a})=>new tn(r,l,o,a))},uSoftColor:{value:t.map(()=>new ot)}};return{patch(r){let o=r.onBeforeCompile,l=r.customProgramCacheKey();r.onBeforeCompile=(a,c)=>{o.call(r,a,c),i.updateWorldMatrix(!0,!1),s.uSoftInv.value.copy(i.matrixWorld).invert(),Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
            }`)},r.customProgramCacheKey=()=>l+"|soft"+n,r.needsUpdate=!0},set(r,o){o.forEach((l,a)=>s.uSoftColor.value[r+a].set(...l)),s.uSoftOn.value=s.uSoftColor.value.some(l=>l.lengthSq()>0)}}}var Sb=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);function Kf(i,t,e,n,s){return Array.from({length:t},(r,o)=>{let l=e+(n-e)*(o+.5)/t,a=[0,0,0];for(let h=0;h<i.length;h++){let u=Math.exp(-((((h+.5)/i.length-l)/s)**2));for(let f=0;f<3;f++)a[f]+=u*Sb(i[h][f])}let c=1/(s*Math.sqrt(Math.PI)*i.length);return a.map(h=>Math.min(1,h*c))})}var jf=48;function jh(i,t,{from:e=0,to:n=1,spread:s=.09,tint:r=16777215,strength:o=1}){let l=new di(new Uint8Array(jf*4),1,jf),a=64,c=new Uint8Array(a*4);for(let f=0;f<a;f++)c.fill(255*Math.min(1,t((f+.5)/a)),f*4,f*4+4);let h=new di(c,a,1);for(let f of[l,h])f.magFilter=f.minFilter=bn,f.needsUpdate=!0;let u=new He(i,new hn({map:l,alphaMap:h,transparent:!0,blending:ds,depthWrite:!1,toneMapped:!1,side:Se,color:new oe(r).multiplyScalar(o)}));return u.visible=!1,u.raycast=()=>{},{mesh:u,show(f){u.visible=!!f,f&&(Kf(f,jf,e,n,s).forEach((p,d)=>l.image.data.set([...p.map(_=>_*255),255],d*4)),l.needsUpdate=!0)}}}var Eb=[[/netflix/i,"NETFLIX",["#4a0508","#070303"],"#e50914"],[/prime ?video|amazonvideo|avod/i,"prime video",["#1a98ff","#04244a"],"#ffffff"],[/spotify/i,"Spotify",["#1ed760","#06270f"],"#ffffff"],[/youtube/i,"YouTube",["#ff2a2a","#3a0505"],"#ffffff"],[/disney/i,"Disney+",["#0f58c8","#050c2e"],"#ffffff"],[/hbo|wbd|\bmax\b/i,"HBO Max",["#5a2be0","#0b0620"],"#ffffff"],[/skyshowtime/i,"SkyShowtime",["#7a2fd0","#12062a"],"#ffffff"],[/canal/i,"CANAL+",["#3a3a3e","#060607"],"#ffffff"],[/redlabs|tvn|^player$/i,"Player",["#ff7a1a","#3a1002"],"#ffffff"],[/polsat/i,"Polsat Box Go",["#ffb020","#5a1c00"],"#ffffff"],[/tvp/i,"TVP VOD",["#d3203a","#2a0610"],"#ffffff"],[/apple/i,"Apple TV+",["#4b4b52","#0a0a0c"],"#ffffff"],[/playtv|^tv$|watch tv/i,"TV",["#2f8fd8","#0a2f1c"],"#ffffff"],[/hdmi/i,"",["#3c4c66","#0c1018"],"#ffffff"]];function Tb(i){let t=String(i||"").trim(),[,e,n,s]=Eb.find(([r])=>r.test(t))??[0,"",["#3b5f8a","#0c1424"],"#ffffff"];return{text:e||t.slice(0,18)||"TV",colors:n,ink:s}}function nm(i){if(!i||["off","standby","unavailable","unknown"].includes(i.state))return null;let t=i.attributes||{};return t.app_name||t.source||t.app_id||"TV"}function im(i){let{text:t,colors:e,ink:n}=Tb(i),s=document.createElement("canvas");s.width=768,s.height=432;let r=s.getContext("2d"),o=r.createLinearGradient(0,0,500,432);o.addColorStop(0,e[0]),o.addColorStop(1,e[1]),r.fillStyle=o,r.fillRect(0,0,768,432);let l=r.createRadialGradient(170,40,0,170,40,460);l.addColorStop(0,"rgba(255,255,255,.22)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,768,432);let a=150;do r.font=`800 ${a-=6}px system-ui, sans-serif`;while(r.measureText(t).width>620);return r.fillStyle=n,r.textAlign="center",r.textBaseline="middle",r.fillText(t,384,216),s}function sm(i,t,e,[n,s]){let r=t.length,o=c=>Number(c).toFixed(2),l={uDownInv:{value:new Fe},uDownOn:{value:!1},uDownAt:{value:t.map(({at:[c,h,u]})=>new ot(c,u,h))},uDownCone:{value:t.map(({inner:c,outer:h})=>new It(h,c))},uDownColor:{value:t.map(()=>new ot)}},a=e.map(c=>`k *= downGap(vDownP, uDownAt[i], vec4(${c.slice(0,4).map(o)}), ${o(c[4])});`).join(`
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
            }`)},c.customProgramCacheKey=()=>u+"|down"+r,c.needsUpdate=!0},set(c,h,u,f){let p=new oe().setRGB(...u.map(d=>d/255),de).multiplyScalar(f);for(let d=c;d<c+h;d++)l.uDownColor.value[d].set(p.r,p.g,p.b);l.uDownOn.value=l.uDownColor.value.some(d=>d.lengthSq()>0)}}}function Rb(i,t=4,e=48){let n=[],s=[],r=([l,a,c,h])=>{for(let u=0;u<e;u++){let f=u/e*2*Math.PI,p=Math.cos(f),d=Math.sin(f),_=m=>Math.sign(m)*Math.abs(m)**(2/t);n.push(_(p)*a,l,(c+h)/2+_(d)*(h-c)/2)}};i.forEach(r);for(let l=0;l<i.length-1;l++)for(let a=0;a<e;a++){let c=l*e+a,h=l*e+(a+1)%e;s.push(c,c+e,h,h,c+e,h+e)}for(let[l,a]of[[i[0],!1],[i.at(-1),!0]]){let c=n.length/3;r(l);for(let h=1;h<e-1;h++)s.push(c,...a?[c+h+1,c+h]:[c+h,c+h+1])}let o=new Be;return o.setAttribute("position",new ue(n,3)),o.setAttribute("uv",new ue(new Float32Array(n.length/3*2),2)),o.setIndex(s),o.computeVertexNormals(),o}var Jf=(i,t,e,n=i/2)=>{let s=new _e,r=i/2-n,o=t/2-n;return[[r,o],[-r,o],[-r,-o],[r,-o]].forEach(([l,a],c)=>s.absarc(l,a,n,c*Math.PI/2,(c+1)*Math.PI/2)),new Ne(s,{depth:e,bevelThickness:.3,bevelSize:.3,bevelSegments:2,curveSegments:12})};function rm({kit:i,room:t,top:e,tops:n,low:s,clear:r}){let{mat:o,add:l,box:a,cyl:c,rod:h}=i,u=({x:y,y:R,turn:v})=>{let A=(x=new be)=>({g:x,b:(M,j,b,C,H=0)=>s(a(M,j,b,C,H,x)),c:(M,j,b,C,H,F,k)=>s(c(M,j,b,C,H,F,k,x)),r:(M,j,b,C)=>s(h(M,j,b,C,x)),a:(M,j,b=0,C=0,H=0)=>s(l(M,j,b,C,H,x)),l:(M,j,b)=>s(l(Rb(M,b),j,0,0,0,x)),face:(M,j,b,C)=>{let H=A();return H.g.position.set(M,j,b),H.g.rotation.x=-C,x.add(H.g),H}}),S=A();return S.g.position.set(y,e,R),S.g.rotation.y=v*Math.PI/180,t.add(S.g),S},f=o(1513242,{roughness:.4}),p=o(1052690,{roughness:.16}),d=o(658189,{roughness:.08}),_=o(12172480,{roughness:.25,metalness:.45}),m=o(13948634,{roughness:.18,metalness:.5}),g=o(15526367,{roughness:.35});{let y=u(n.airfryer),R=o(4144450,{roughness:.5}),v=o(12162668,{roughness:.28,metalness:.35}),A=(S,x,M)=>[S,x,-3-M,-3+M];y.l([A(.3,20.4,13.8),A(1.2,21.4,14.8),A(3,21.8,15.4)],f,5),y.l([A(3,21.8,15.4),A(17,22.1,15.7)],R,5),y.l([A(17,22.2,15.8),A(18.4,22.2,15.8)],p,5),y.l([A(18.4,22.1,15.7),A(26.4,21.1,14.7),A(28.2,20.5,14.1),A(29,19.4,13)],R,5),y.l([A(29,19.5,13.1),A(30.8,19.5,13.1),A(31.4,18.9,12.5)],d,5),y.b([-.12,12,.12,12.75],3,17,f);for(let S of[-10.6,10.6])y.a(new ye(2.1,2.5,4.6,20).rotateX(Math.PI/2),f,S,14.2,14.6),y.a(Jf(4.4,13.6,1.1),v,S,9.6,16.8)}{let y=u(n.coffee),R=-2.6;y.b([-11.8,-21.4,11.8,5],.4,34,p,1.2),y.b([-11.8,3,11.8,14.6],18.6,34,p,1.4),y.b([-11.8,4,-10.4,13],4,19.5,p,.4),y.b([10.4,4,11.8,13],4,19.5,p,.4),y.b([-11.8,4,11.8,21.4],.4,4.6,f,1),y.b([-10.2,6,10.2,20],4.6,4.9,_);for(let v=-9;v<=9;v+=1.5)y.b([v-.35,6.4,v+.35,19.6],4.9,5.05,f);y.a(Jf(9.4,15.4,.3,2),m,R,25.8,14.4),y.a(Jf(8.2,14.2,.4,1.5),d,R,25.8,14.6),y.b([R-3.2,15,R+3.2,15.4],27.4,31.6,o(5333098,{roughness:.25}),.1);for(let v of[-2,2])for(let A=0;A<4;A++)y.b([R+v-.8,15,R+v+.8,15.42],20.6+A*1.8,21.2+A*1.8,m);y.b([R-3,9.6,R+3,14],15.4,19,p,.8);for(let v of[-1.3,1.3])y.c(.55,.55,2.4,m,R+v,13.4,12.4);y.b([-10,-5,10,12.4],34,34.3,f,.1);for(let v=-4;v<=11.6;v+=1.7)y.b([-9.4,v-.3,9.4,v+.3],34.3,34.7,_,.1);y.b([-10,-20,10,-6.4],34,34.8,f,.35),y.b([-3,-8.6,3,-7.4],34.8,35.3,p,.2)}{let y=u(n.thermomix),R=o(16053490,{roughness:.16}),v=1.5;y.l([[.4,11,-11.5,12],[1.2,13.4,-14,14.8],[3,15,-15.6,16],[6,16,-16.2,15.6],[10,16.3,-16.3,13.8],[14,16.1,-16.3,11.2],[19,15.3,-16.1,7.6],[24,14,-15.6,4.2],[28,12.6,-14.7,1.8],[30.4,11.4,-13.6,.4],[31.4,10,-12.4,-.8]],R,3),y.l([[12,6.2,v-6.2,v+6.2],[30.2,9.9,v-9.9,v+9.9],[30.8,10.2,v-10.2,v+10.2]],_,2),y.l([[30.6,10.5,v-10.5,v+10.5],[31.8,10.5,v-10.5,v+10.5],[32.8,8.6,v-8.6,v+8.6],[33,4.4,v-4.4,v+4.4]],f,2),y.c(3.5,3.8,1.8,o(14672612,{roughness:.2}),0,32.8,v),y.c(2.6,2.6,.1,_,0,34.6,v),y.l([[14.5,1.5,v+6,v+8.4],[20,1.9,v+7,v+10.4],[27,2.4,v+8.4,v+12.4],[31,2.7,v+8.6,v+13],[32,2.2,v+8.6,v+12.4]],f,3);for(let x of[-11.4,11.4])y.r([x,31,-4],[x,31,5.5],1.35,f),y.a(new ve(1.35,14,10),f,x,31,5.5);let A=y.face(-1.6,7.6,14.9,.52);A.b([-8.4,-1.4,8.4,.7],-5.3,5.3,R,.6),A.b([-7.2,.2,7.2,.9],-4.4,4.4,d,.15);let S=y.face(10.2,7.8,13.6,.52);S.a(new ye(2.3,2.5,3.2,28).rotateX(Math.PI/2),m),S.a(new ye(1.9,1.9,.3,28).rotateX(Math.PI/2),R,0,0,1.7)}{let y=u(n.soda);y.b([-6.5,-10,6.5,0],.4,42,p,2.4),y.b([-6.5,-8,6.5,9],29,43,p,2.6),y.b([-6.5,-8,6.5,9],.4,2.4,p,.8),y.c(3.8,4.2,20,r,0,2.6,3.4),y.c(1.6,3.8,5.5,r,0,22.6,3.4)}{let y=u(n.kettle);y.c(8,8.3,2.6,g,0,.2,0),y.l([[3,7.9,-7.9,7.9],[12,7.4,-7.4,7.4],[21,6.7,-6.7,6.7],[22.4,6.2,-6.2,6.2],[23,5,-5,5]],g,2),y.c(4.6,5,.5,o(14276299,{roughness:.4}),0,22.9,0),y.b([-8.2,-1.8,-5,1.8],19.6,22,g,.8),y.a(new En(new Un([[5.6,21],[9.4,21.4],[11.8,19.4],[12.2,12],[11.6,6.6],[9.6,5],[6.8,5.4]].map(([R,v])=>new ot(R,v,0))),32,1.15,10),g),y.b([-2.1,6,2.1,7.5],15.6,18.4,new hn({color:4156415,toneMapped:!1}));for(let R of[-1.2,1.2])for(let v of[11.6,13.6])y.b([R-.6,6.4,R+.6,7.8],v,v+.6,_);y.b([-.8,7,.8,9.2],.9,2.2,f,.3)}}var om=["kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"];function am({root:i,kit:t,season:e,wallHeight:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,paintWalls:h}=t,u=19,f=()=>(u=u*16807%2147483647)/2147483647,p=(st,et,ft=i)=>{let bt=new be;return bt.userData.tap=[st,et],ft.add(bt),bt},d=p("surface","kuchnia"),_=st=>(st.userData.stands=-1,st),m=t.track(new le({color:15855854,roughness:.1})),g=t.track(new le({color:723725,roughness:.08})),y=s(11118500,{roughness:.8}),R=s(15658475,{roughness:.3}),v=s(1315862,{roughness:.95}),A=s(1513242,{roughness:.4}),S=s(12172480,{roughness:.25,metalness:.45}),x=s(2500651,{roughness:.6}),M=s(3816255,{roughness:.45}),j=s(12618316,{roughness:.6});h(un.walls);let b=220,C=64,H=Xe(1024,300,(st,et,ft)=>{st.fillStyle="#c99a62",st.fillRect(0,0,et,ft);for(let lt=0;lt<420;lt++)st.fillStyle=`rgba(${["150,100,52","226,184,126","178,126,70"][lt%3]},${.08+f()*.16})`,st.fillRect(f()*et-100,f()*ft,120+f()*420,1+f()*3);let bt=(lt,gt,Et,qt,rt)=>{st.strokeStyle=`rgba(74,44,20,${rt})`,st.lineWidth=qt,st.beginPath(),st.moveTo(lt,gt),st.bezierCurveTo(lt+Et*.3,gt+f()*8-4,lt+Et*.6,gt+f()*8-4,lt+Et,gt+f()*6-3),st.stroke()};for(let lt=0;lt<46;lt++)bt(f()*et,f()*ft,40+f()*160,.8+f()*1.6,.22+f()*.4);for(let lt=0;lt<7;lt++){let gt=f()*et,Et=20+f()*(ft-40);st.fillStyle="rgba(88,54,26,.55)",st.beginPath(),st.ellipse(gt,Et,7,4,0,0,7),st.fill();for(let qt of[-7,7])bt(gt-40,Et+qt,80,1,.3)}});H.wrapS=H.wrapT=Cn;let F=r(H,{roughness:.45}),k=(st,et,ft=d)=>{let{position:bt,normal:lt,uv:gt}=st.attributes;for(let Et=0;Et<bt.count;Et++){let qt=[bt.getX(Et),bt.getZ(Et)],rt=Math.abs(et?lt.getZ(Et):lt.getX(Et))>.7;gt.setXY(Et,(rt?bt.getY(Et):qt[et])/b,(Math.abs(lt.getY(Et))>.7||rt?qt[1-et]:bt.getY(Et))/C)}return o(st,F,0,0,0,ft)},P=([st,et,ft,bt],lt,gt)=>new Ce(ft-st,gt-lt,bt-et).translate((st+ft)/2,(lt+gt)/2,(et+bt)/2),[I,,N,O]=un.room,{depth:T,top:G,thick:$,plinth:E,upper:L}=un,U=G-$,W={e:(st,et,ft,bt)=>[N-bt,st,N-ft,et],w:(st,et,ft,bt)=>[I+ft,st,I+bt,et],s:(st,et,ft,bt)=>[st,O-bt,et,O-ft]},z=(st,et,ft,bt,lt,gt,Et=m)=>l(W[st](et+.2,ft-.2,gt-1.9,gt),bt,lt,Et,.3,d),Y=(st,et,ft,bt,lt)=>lt.slice(1).forEach((gt,Et)=>_(z(st,et,ft,lt[Et]+.2,gt-(Et<lt.length-2?1.8:.4),bt))),tt=(st,et,ft,bt=U)=>{_(l(W[st](et,ft,.5,T-2),E,bt,y,0,d)),_(k(P(W[st](et,ft,.5,T-6),.4,E),st==="s"?0:1))},ht=un.east,mt=un.west,pt=un.south,vt=O-T;tt("s",I+T-2,N-T+2),tt("e",ht.tower[1],O-.5),tt("w",mt.end,mt.bowl[1]-2),tt("w",mt.bowl[1]-2,mt.bowl[3]+2,76),tt("w",mt.bowl[3]+2,O-.5),_(l(W.w(mt.bowl[1]-2,mt.bowl[3]+2,.5,3),76,U,y,0,d));let ut=[E+.3,U-2];{let st=N-T-pt.filler;for(let et of pt.doors)_(z("s",st-et,st,...ut,T)),st-=et;for(let[et,ft]of[[N-T-pt.filler,N-T],[I+T,st]])_(z("s",et,ft,...ut,T-.6))}for(let st of["e","w"])_(z(st,vt-5,vt,...ut,T-.6));_(z("e",ht.tower[1],ht.hob[0],...ut,T)),Y("e",...ht.hob,T,[E,...un.drawers,U]),_(z("w",mt.split,vt-5,...ut,T)),Y("w",mt.end,mt.split,T,[E,...un.drawers,U]),_(l(W.w(mt.end-1.8,mt.end,.5,T),.4,U,R,.2,d));let X=Qn.find(st=>st.id==="kuchnia"),q=T+2,B=mt.bowl,V=(st,et)=>{let ft=lt=>lt.map(gt=>new It(...gt)),bt=new _e(ft(st));return et&&bt.holes.push(new Mn(ft(et))),new Ne(bt,{depth:$,bevelEnabled:!1}).rotateX(Math.PI/2).translate(0,G,0)},nt=([st,et,ft,bt])=>[[st,et],[ft,et],[ft,bt],[st,bt]],Z=O-.5;_(k(V(nt([I+.5,mt.end-1.8,I+q,Z]),nt([B[0]+1,B[1]+1,B[2]-1,B[3]-1])),1)),_(k(V(nt([N-q,ht.tower[1],N-.5,Z])),1)),_(k(V(nt([I+q+.1,O-q,N-q-.1,Z])),0)),k(V(nt([X.rect[0]+.2,Z,X.rect[2]-.2,X.rect[3]-X.depth-3.6])),0),k(P(W.e(ht.tower[1],Z,.5,1.6),G,L.z0),1),k(P(W.w(mt.end,Z,.5,1.6),G,L.z0),1);for(let[st,et]of[[I+1.6,X.rect[0]],[X.rect[2],N-1.6]])k(P(W.s(st,et,.5,1.6),G,L.z0),0);for(let[st,et]of[["e",ht.uppers],["w",mt.uppers]]){let ft=L.mid;l(W[st](et[0],et.at(-1),.5,L.depth-2),L.z0,L.z1,R,0,d),et.slice(1).forEach((bt,lt)=>{z(st,et[lt],bt,L.z0+.1,ft-1.8,L.depth),z(st,et[lt],bt,ft+.2,L.z1,L.depth)})}{let[st,et]=ht.tower,ft=un.towerH,bt=(kt,jt,Qt,Nt=T)=>z("e",st,et,kt,jt,Nt,Qt),lt=N-T;l(W.e(st,et,.5,T-2),E,ft,R,0,d),k(P(W.e(st,et,.5,T-6),.4,E),1),bt(E+.2,36.4,m),bt(38.3,65.4,m),bt(65.4,68.2,R,T-1.5);let gt=[68.7,128.2],Et=[129.7,169];bt(...gt,g,T+.4),bt(...Et,g,T+.4),bt(171.9,ft,m);let qt=new hn({color:16722464,toneMapped:!1}),rt=lt-.55,xt=(kt,jt,Qt,Nt,Ct,Ut=.2)=>{let Yt=l([rt-Ut,kt,rt+.2,jt],Qt,Nt,Ct,0,d);return Yt.castShadow=!1,Yt},St=s(2500394,{roughness:.15}),Gt=s(3947841,{roughness:.4});xt(st+9,et-9,78.5,110.5,St),xt(st,et,116.7,117.2,Gt),xt(st+26,st+34,121.5,123.5,qt,.25),l([lt-5,st+5,lt-3.4,et-5],113,114.5,A,.5,d);for(let kt of[st+7,et-7])l([lt-3.6,kt-1,lt,kt+1],113.2,114.3,A,0,d);xt(st+11,et-23,139.5,154.5,St),xt(et-14.2,et-13.8,Et[0]+.5,Et[1]-.5,Gt),xt(et-10,et-4.5,160.5,162.7,qt,.25);for(let kt=0;kt<6;kt++)xt(et-8.5,et-6,140.5+kt*2.8,140.9+kt*2.8,Gt)}let J=new le({color:9407108,transparent:!0,opacity:.22,roughness:.05,depthWrite:!1}),ct=new le({color:14674154,transparent:!0,opacity:.38,roughness:.05,depthWrite:!1});{let[st,et,ft,bt]=un.display.rect,lt=un.display.h,gt=[92,130];for(let rt of[[st,et+2,st+1.8,bt],[ft-1.8,et+2,ft,bt]])l(rt,E,lt,R,0,d);l([st+1.8,bt-1.5,ft-1.8,bt],E,lt,j,0,d),l([st,et+2,ft,bt],lt-1.8,lt,R,0,d),k(P([st+1,et+6,ft,bt],.4,E),0);for(let rt of[E,48,gt[0]-1.8,110,gt[1],160,190])k(P([st+1.8,et+2.4,ft-1.8,bt-1.5],rt,rt+1.8),0);k(P([(st+ft)/2-.9,et+2.4,(st+ft)/2+.9,bt-1.5],gt[0],gt[1]),0);for(let[rt,xt]of[[E+.3,gt[0]-2],[gt[1]+2,lt]]){let St=(kt,jt,Qt,Nt)=>[[kt,jt],[Qt,jt],[Qt,Nt],[kt,Nt]].map(Ct=>new It(...Ct)),Gt=new _e(St(st,rt,ft,xt));Gt.holes.push(new Mn(St(st+7,rt+7,ft-7,xt-7))),o(new Ne(Gt,{depth:2,bevelEnabled:!1}),m,0,0,et,d),o(new ke(ft-st-14,xt-rt-14).rotateY(Math.PI),J,(st+ft)/2,(rt+xt)/2,et+1,d).castShadow=!1}let Et=(rt,xt,St,Gt,kt)=>{a(Gt,Gt*.8,kt,ct,rt,St,xt,d).castShadow=!1},qt=(st+ft)/2;for(let rt of[131.8,161.8,191.8])for(let xt of[-9,0,9])Et(qt+xt,et+15,rt,3.2,11);for(let[rt,xt]of[[-9,111.8],[9,111.8]])Et(qt+rt,et+14,xt,4.2,14);[[3096362,1710620],[8014366,13213770],[2106410,10132898],[5909020,1710620]].forEach(([rt,xt],St)=>{let Gt=qt+(St%2?7:-7),kt=St<2?E+1.8:49.8;a(3.6,3.6,17,s(rt,{roughness:.15}),Gt,kt,et+15,d),a(1.3,3.4,5,s(rt,{roughness:.15}),Gt,kt+17,et+15,d),a(1.4,1.4,5,s(xt,{roughness:.4}),Gt,kt+22,et+15,d)})}{let[st,et,ft]=un.fridge.at,{h:bt,d:lt,split:gt}=un.fridge,Et=st+lt,qt=6;l([st,et+.3,Et-7.5,ft-.3],2,bt-1,v,.5,d),l([Et-7,et+.5,Et-2,ft-.5],.4,qt,A,0,d);for(let[Nt,Ct]of[[et,gt-.3],[gt+.3,ft]])l([Et-7,Nt,Et,Ct],qt,bt,g,1.6,d);for(let Nt of[gt-4,gt+4]){l([Et+2.6,Nt-1.3,Et+4.6,Nt+1.3],66,142,g,.8,d);for(let Ct of[69,139])l([Et-.5,Nt-1,Et+3,Nt+1],Ct-1.5,Ct+1.5,A,0,d)}let rt=(Nt,Ct,Ut,Yt,Kt,fe=.25)=>{let te=l([Et-.4,Nt,Et+fe,Ct],Ut,Yt,Kt,0,d);return te.castShadow=!1,te},[xt,St]=[gt+9,ft-5];rt(xt,St,74,124,M,.35),rt(xt+1.2,St-1.2,75.2,109,s(328966,{roughness:.6}),.45),rt(xt+1.2,St-1.2,75.2,77.5,M,1.6);for(let Nt of[xt+8,St-8])rt(Nt-2.6,Nt+2.6,98,108,S,.9);let Gt=new hn({color:3842303,toneMapped:!1});rt((xt+St)/2+.4,(xt+St)/2+1.8,115,116.4,Gt,.5);let kt=s(3816255,{roughness:.4}),[jt,Qt]=[et+3.5,gt-7.5];for(let Nt of[90,124])rt(jt,Qt,Nt,Nt+.4,kt);for(let Nt of[jt,Qt])rt(Nt-.2,Nt+.2,90,124.4,kt);rt(et+4,et+12,bt-9,bt-8,S)}_(l([N-56.8,(ht.hob[0]+ht.hob[1])/2-29.5,N-4.8,(ht.hob[0]+ht.hob[1])/2+29.5],G,G+.6,s(789518,{roughness:.35}),.2,d));{let[st,et,ft,bt]=mt.sink,[lt,gt]=mt.tap,Et=G+.9,qt=s(13948634,{roughness:.18,metalness:.5}),rt=s(1052947,{roughness:.6}),xt=new _e(nt(mt.sink).map(Kt=>new It(...Kt)));xt.holes.push(new Mn(nt([B[0]+.6,B[1]+.6,B[2]-.6,B[3]-.6]).map(Kt=>new It(...Kt)))),_(o(new Ne(xt,{depth:.9,bevelEnabled:!1}).rotateX(Math.PI/2),x,0,Et,0,d)),_(t.tub(B,77,Et-.1,78.6,.8,4,x));for(let Kt of[11,18.4,25.7,33])_(l([st+Kt-.8,B[3]+.4,st+Kt+.8,bt-3.3],Et-.2,Et+.35,x,.25,d));for(let[Kt,fe,te,ln]of[[st+3.3,bt-3.4,ft-3.3,bt-3.1],[st+3.2,B[3],st+3.5,bt-3.2],[ft-3.5,B[3],ft-3.2,bt-3.2]])_(l([Kt,fe,te,ln],Et,Et+.06,rt,0,d));let St=(B[0]+B[2])/2,Gt=B[1]+26;_(a(5.7,5.7,.4,S,St,78.6,Gt,d)),_(a(3.9,3.9,.1,rt,St,79,Gt,d)),_(a(1.9,1.9,.5,qt,St,79,Gt,d)),_(a(2,2,.5,qt,st+37.5,Et,gt,d));let kt=new be;kt.position.set(lt,Et,gt),kt.rotation.y=Math.atan2(gt-Gt,St-lt)+.25,d.add(kt);let jt=(...Kt)=>_(a(...Kt,kt)),Qt=7.65,Nt=23.15;jt(2.65,2.65,.9,qt,0,0,0),jt(2.25,2.25,8.4,x,0,.9,0),jt(1.2,1.2,Nt-9.3,x,0,9.3,0);let Ct=170*Math.PI/180;_(o(new mn(Qt,1.2,12,28,Ct).rotateY(Math.PI),x,Qt,Nt,0,kt));let Ut=Qt-Math.cos(Ct)*Qt,Yt=Nt+Math.sin(Ct)*Qt;_(c([Ut,Yt,0],[Ut+Math.sin(Math.PI-Ct)*1.8,Yt-1.8,0],1.22,qt,kt)),_(c([0,4.4,0],[-6.8,4.4,0],2.05,x,kt)),_(c([-5.7,5,0],[-5.7,11.9,0],.55,x,kt))}rm({kit:t,room:d,top:G,tops:un.tops,low:_,clear:ct});let yt=s(15722972,{roughness:1});t.blind(un.blind,O,-1,yt,s(9077624,{roughness:.5,metalness:.3}));let dt=p("lamp","gwiazdy_kuchnia",e),K=new le({color:13885168,transparent:!0,opacity:.75,roughness:.2,emissive:7317759,emissiveIntensity:0}),zt=new le({color:11126e3,roughness:.3,emissive:3112447,emissiveIntensity:0});dt.userData.wall=[1,O];let Bt=new hn({map:Xe(64,64,(st,et)=>{let ft=st.createRadialGradient(et/2,et/2,0,et/2,et/2,et/2);ft.addColorStop(0,"rgba(214,232,255,1)"),ft.addColorStop(.22,"rgba(120,176,255,.75)"),ft.addColorStop(1,"rgba(120,176,255,0)"),st.fillStyle=ft,st.fillRect(0,0,et,et)}),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0});{let st=un.blind,et=O-4,ft=[],bt=xt=>(xt.castShadow=!1,dt.add(xt),xt);un.stars.forEach(([xt,St,Gt],kt)=>{let jt=Gt?11:6,Qt=jt*.42,Nt=(Yt,Kt)=>Array.from({length:10},(fe,te)=>{let ln=Math.PI/2+te*Math.PI/5,Ee=te%2?Kt:Yt;return new It(Math.cos(ln)*Ee,Math.sin(ln)*Ee)}),Ct=new _e(Nt(jt,Qt));Gt&&Ct.holes.push(new Mn(Nt(jt*.72,Qt*.72)));let Ut=bt(new He(new Ne(Ct,{depth:1,bevelEnabled:!1}).translate(0,0,-.5),K));Ut.position.set(xt,St,et),Ut.rotation.y=[.5,-.35,.1,.3,-.6,.15,-.3,.2][kt%8];for(let Yt=0;Yt<10;Yt++)if(Gt||Yt%2===0){let Kt=Math.PI/2+Yt*Math.PI/5,fe=(Yt%2?Qt:jt*(Gt?.8:.6))*(Gt?.88:1),te=Math.cos(Kt)*fe;ft.push([xt+te*Math.cos(Ut.rotation.y),St+Math.sin(Kt)*fe,et-te*Math.sin(Ut.rotation.y)])}c([xt,St+jt,et],[xt,st.z-2,et],.15,yt,dt).castShadow=!1;for(let Yt=St+jt+8,Kt=kt;Yt<st.z-4;Yt+=10,Kt++)ft.push([xt+(Kt%2?1.6:-1.6),Yt,et]);bt(new He(new ve(Gt?11:7,8,6),Ni)).position.set(xt,St,et)});let lt=new Fe,gt=bt(new oi(new ve(.75,8,6),zt,ft.length));ft.forEach(([xt,St,Gt],kt)=>gt.setMatrixAt(kt,lt.makeTranslation(xt,St,Gt)));let Et=O-12,qt=ft.filter(([xt,St])=>xt>st.span[0]+3&&xt<st.span[1]-3&&St>st.bottom&&St<st.z-9),rt=bt(new oi(new ke(7,7).rotateY(Math.PI),Bt,qt.length));rt.raycast=()=>{},rt.receiveShadow=!1,qt.forEach(([xt,St],Gt)=>rt.setMatrixAt(Gt,lt.makeTranslation(xt,St,Et)))}let Ht=un.pendant,Dt=s(15790060,{roughness:.5}),$t=s(12884554,{roughness:.3,metalness:.45}),Zt={},ne=st=>st.traverse(et=>{et.isMesh&&(et.castShadow=!1)});{let st=p("lamp","kuchnia_sufit"),et=Ht.a/2,ft=lt=>[Ht.x-lt,Ht.y-lt,Ht.x+lt,Ht.y+lt],bt=Zt.kuchnia_sufit=new le({color:16052972,roughness:.4,emissive:0});l(ft(6),n-3.4,n-.4,Dt,.4,st),l(ft(3),n-4,n-3.4,j,0,st),c([Ht.x,n-4,Ht.y],[Ht.x,Ht.z+Ht.h,Ht.y],.3,Dt,st),l(ft(et),Ht.z,Ht.z+11,Dt,.2,st),l(ft(et+.1),Ht.z+11,Ht.z+14.5,j,0,st),l(ft(et),Ht.z+14.5,Ht.z+Ht.h,Dt,.2,st),o(new ye(et-.6,et-.6,.6,24),bt,Ht.x,Ht.z-.1,Ht.y,st),o(new ve(16,10,8).scale(1,1.6,1),Ni,Ht.x,Ht.z+18,Ht.y,st),ne(st)}{let st=p("lamp","kuchnia_blat"),et=Zt.kuchnia_blat=new le({color:16052972,roughness:.4,emissive:0});for(let ft of un.spots.xs)a(4.8,4.8,11,Dt,ft,n-11.4,un.spots.y,st),a(4.2,4.2,.5,$t,ft,n-11.7,un.spots.y,st),a(2.9,2.9,.4,et,ft,n-11.95,un.spots.y,st),o(new ve(12,10,8),Ni,ft,n-7,un.spots.y,st);ne(st)}let D=sm(i,[{at:[Ht.x,Ht.y,Ht.z-.5],inner:.72,outer:.05},...un.spots.xs.map(st=>({at:[st,un.spots.y,n-12],inner:.93,outer:.5}))],[[I,mt.end,I+q,O,G-.5],[N-q,ht.tower[1],N,O,G-.5],[I,O-q,N,O,G-.5],[I,mt.end,I+L.depth,O,L.z0+.5],[N-L.depth,ht.tower[1],N,O,L.z0+.5]],[I,552]),w=st=>{let et=st.onBeforeCompile,ft=st.customProgramCacheKey(),bt=lt=>lt.toFixed(2);st.onBeforeCompile=(lt,gt)=>{et.call(st,lt,gt),lt.fragmentShader=lt.fragmentShader.replace("#include <opaque_fragment>",`{
          vec3 eyeP = (uDownInv * vec4(cameraPosition, 1.0)).xyz, look = normalize(vDownP - eyeP), nrm = normalize(mat3(uDownInv) * inverseTransformDirection(normal, viewMatrix)), ray = reflect(look, nrm);
          float fres = 0.06 + 0.32 * pow(1.0 - clamp(-dot(look, nrm), 0.0, 1.0), 4.0);
          vec3 around = (reflectedLight.indirectDiffuse + reflectedLight.directDiffuse + totalEmissiveRadiance) / max(diffuseColor.rgb, vec3(0.003));
          vec3 env = mix(vec3(0.42, 0.40, 0.38), vec3(0.95), smoothstep(-0.25, 0.35, ray.y));
          float t = (${bt(O)} - vDownP.z) / max(ray.z, 0.001); vec3 q = vDownP + ray * t;
          if (ray.z > 0.001) env += 1.6 * smoothstep(${bt(X.rect[0])}, ${bt(X.rect[0]+6)}, q.x) * (1.0 - smoothstep(${bt(X.rect[2]-6)}, ${bt(X.rect[2])}, q.x)) * smoothstep(${bt(G)}, ${bt(G+6)}, q.y) * (1.0 - smoothstep(${bt(un.blind.bottom-6)}, ${bt(un.blind.bottom)}, q.y));
          env *= mix(1.0, 0.35, smoothstep(0.5, 0.9, nrm.y));                 // płyta: nad nią jest ciemny spód szafek
          outgoingLight += around * env * fres * 0.8;
          if (uDownOn) for (int i = 0; i < ${D.n}; i++) {
            vec3 d = uDownAt[i] - vDownP; float along = dot(d, ray), miss = length(d - ray * along);
            if (along > 0.0) outgoingLight += uDownColor[i] * (0.9 * (1.0 - smoothstep(3.0, 5.0, miss)) + 0.10 * (1.0 - smoothstep(4.0, 26.0, miss)));
          }
        }
        #include <opaque_fragment>`)},st.customProgramCacheKey=()=>ft+"|lakier",st.needsUpdate=!0},at={kuchnia_sufit:{power:Ht.power,first:0,count:1,on:!1,rgb:[255,255,255],level:0},kuchnia_blat:{power:un.spots.power,first:1,count:3,on:!1,rgb:[255,255,255],level:0}};return{patch(st){D.patch(st),(st===m||st===g)&&w(st)},lamps:Object.values(at),setLamp(st,et,ft=[255,255,255],bt=1){let lt=et?.3+.7*bt:0;if(st==="gwiazdy_kuchnia"){zt.emissiveIntensity=1.6*lt,K.emissiveIntensity=.55*lt,Bt.opacity=.8*lt;return}let gt=at[st];Object.assign(gt,{on:et,rgb:ft,level:gt.power*lt}),D.set(gt.first,gt.count,ft,gt.level),Zt[st].emissive.setRGB(...ft.map(Et=>Et/255),de),Zt[st].emissiveIntensity=lt}}}var lm=["jadalnia_2","jadalnia_1"];function cm({root:i,kit:t,season:e,wallHeight:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,paintWalls:h}=t,u=77,f=()=>(u=u*16807%2147483647)/2147483647,p=(X,q,B=i)=>{let V=new be;return V.userData.tap=[X,q],B.add(V),V},d=p("surface","jadalnia"),_=s(15921389,{roughness:.22}),m=s(1776414,{roughness:.42}),g=s(723725,{roughness:.7}),y=s(12172480,{roughness:.25,metalness:.45}),R=s(15000287,{roughness:.4});h(_s.walls);let{x:v,y:A,l:S,w:x,h:M}=_s.table,j=t.track(_.clone());j.roughness=.08;{let X=r(Xe(64,256,(V,nt,Z)=>{V.fillStyle="#b89d80",V.fillRect(0,0,nt,Z);for(let J=0;J<90;J++)V.fillStyle=`rgba(${f()<.5?"120,92,66":"214,190,162"},${.1+f()*.18})`,V.fillRect(f()*nt,f()*Z,1+f()*2,30+f()*120)}),{roughness:.7});l([v-S/2,A-x/2,v+S/2,A+x/2],M-4,M,j,.4,d);let q=l([v-62,A-28,v+62,A+28],M-12,M-4,_,0,d).geometry.attributes.position;for(let V=0;V<q.count;V++)q.getY(V)<0&&q.setXYZ(V,q.getX(V)*.985,q.getY(V),q.getZ(V)*.96);l([v-55,A-27,v+55,A+27],.4,4.4,_,.3,d);let B=(V,nt,Z)=>{let yt=new _e([[-nt*34-11,M-12],[-nt*34+11,M-12],[nt*34+11,4.4],[nt*34-11,4.4]].map(zt=>new It(...zt))),dt=new Ne(yt,{depth:15,bevelEnabled:!1}),K=dt.attributes.uv;for(let zt=0;zt<K.count;zt++)K.setXY(zt,K.getX(zt)/60,K.getY(zt)/90);o(dt,Z,v,0,V,d)};B(A-16,1,X),B(A+1,-1,_)}let b=s(3107381,{roughness:.55,side:Se}),C=s(4950591,{roughness:.55,side:Se}),H=s(15987170,{roughness:.7,side:Se}),F=(X,q,B,V,nt)=>{let Z=[],J=[];for(let{a:dt,reach:K,rise:zt,sag:Bt,width:Ht,from:Dt}of X){let $t=Math.cos(dt),Zt=Math.sin(dt),ne=w=>[K*w**1.25,zt*Math.sin(w*Bt)/Math.sin(Math.min(Bt,Math.PI/2))],D=Z.length/3;for(let w=0;w<=9;w++){let at=w/9,[st,et]=ne(at),ft=(at-Dt)/(1-Dt),bt=ft<=0?.35:Math.max(.3*(1-ft),Ht/2*Math.sin(Math.PI*Math.min(1,ft)**.75));for(let lt of[-1,0,1])Z.push($t*st-Zt*lt*bt,et+Math.abs(lt)*bt*.28,Zt*st+$t*lt*bt);if(w<9)for(let lt of[0,1]){let gt=D+w*3+lt;J.push(gt,gt+3,gt+1,gt+1,gt+3,gt+4)}}}let yt=new Be;return yt.setAttribute("position",new ue(Z,3)),yt.setIndex(J),yt.computeVertexNormals(),o(yt,q,B,V,nt,d)},k=({x:X,y:q,r:B,h:V,leaves:nt,blooms:Z},J)=>{let ct=Array.from({length:nt},(yt,dt)=>{let K=(dt+.5)/nt;return{a:dt*2.4+f()*.3,reach:B*(.3+.7*K)*(.88+f()*.12),rise:V*(1-.5*K)*(.88+f()*.12),sag:1.45+K*.95,width:B*(.27+f()*.07),from:.4}});F(ct.filter((yt,dt)=>dt%3),b,X,J,q),F(ct.filter((yt,dt)=>dt%3===0),C,X,J,q),F(Array.from({length:Z},(yt,dt)=>({a:.6+dt*2.3,reach:B*.5,rise:V*1.12,sag:1.5,width:B*.2,from:.8})),H,X,J,q)};{let X=_s.plant,q=s(13213770,{roughness:.25,metalness:.45});a(5.6,5,7.5,m,X.x,M,X.y,d),a(5.7,5.6,4,q,X.x,M+7.5,X.y,d),k(X,M+10);let B=_s.floorPlant;a(17,13,28,s(9277588,{roughness:.6}),B.x,.4,B.y,d),a(15.5,15.5,.6,s(3812386,{roughness:1}),B.x,28,B.y,d),k(B,27)}let P=new be;e.add(P);let I=s(12850716,{roughness:.95}),N=new le({transparent:!0,roughness:1,map:Xe(256,256,Ab)});t.track(N);let O=43,T=56,G=.13,$=L(),E=(X,q,B)=>{let V=dt=>{let K=new be;return K.position.set(X,0,q),K.rotation.y=B,dt.add(K),K},nt=V(d),Z=(dt,K,zt,Bt,Ht=0,Dt=nt)=>o(dt,K,zt,Bt,Ht,Dt);Z($.sled,y,0,.4),Z($.legBack,R,0,0),Z($.legFront,m,0,0),Z($.seat,m,0,0);let J=new be;J.position.set(-19,44,0),J.rotation.z=G,nt.add(J),Z($.pad,m,-2.2,0,0,J),Z($.shell,_,-4.2,0,0,J);for(let dt of[10,17,24,31,38])Z($.seam,g,1.85,dt,0,J);Z($.handle,y,-1,T-1.6,0,J);let ct=V(P),yt=new be;yt.position.copy(J.position),yt.rotation.copy(J.rotation),ct.add(yt),Z($.cover,I,-1.2,T-21.6,0,yt),Z($.print,N,-6.35,T-23,0,yt).castShadow=!1};for(let X of _s.chairs)E(X,A-_s.seat,-Math.PI/2),E(X,A+_s.seat,Math.PI/2);function L(){let X=Dt=>new _e(Dt.map($t=>new It(...$t))),q=(Dt,$t,Zt)=>new Ne(Dt,{depth:$t-2*Zt,bevelEnabled:Zt>0,bevelThickness:Zt,bevelSize:Zt,bevelOffset:-Zt,bevelSegments:3,curveSegments:16}).translate(0,0,Zt),B=O/2,V=O/2-3,nt=X([[-V,0],[V,0],[B,T],[8.5,T]]);nt.absarc(0,T,8.5,0,Math.PI,!0),nt.lineTo(-B,T),nt.closePath();let Z=(Dt,$t=0)=>Dt.rotateY(Math.PI/2).translate($t,0,0),J=[17,38],ct=[-19,3],yt=Math.hypot(J[0]-ct[0],J[1]-ct[1]),dt=Math.atan2(J[0]-ct[0],J[1]-ct[1]),K=(Dt,$t)=>Z(q(X([[-10.5,0],[10.5,0],[19.5,yt],[-19.5,yt]]),Dt,0)).translate($t,0,0).rotateZ(-dt).translate(ct[0],ct[1],0),zt=new _e;zt.moveTo(-21,40),zt.lineTo(-21,47),zt.quadraticCurveTo(0,45,14,47),zt.absarc(15,40,7,Math.PI/2,-Math.PI/2,!0),zt.lineTo(13,35),zt.absarc(14,39.5,1.5,-Math.PI/2,Math.PI/2,!1),zt.closePath();let Bt=new _e;Bt.moveTo(24,-19),Bt.lineTo(-8,-19),Bt.absarc(-8,0,19,-Math.PI/2,Math.PI/2,!0),Bt.lineTo(24,19),Bt.lineTo(24,15.5),Bt.lineTo(-8,15.5),Bt.absarc(-8,0,15.5,Math.PI/2,-Math.PI/2,!1),Bt.lineTo(24,-15.5),Bt.closePath();let Ht=X([[-B+1.5,-21],[B-1.5,-21],[B+1,23],[-B-1,23]]);return{pad:Z(q(nt,4,1.4)),shell:Z(q(nt,2,.4)),handle:new ye(1,1,18,14).rotateX(Math.PI/2),seam:new Ce(.2,.7,O-5),legBack:K(1.6,-1.6),legFront:K(2.2,0),seat:q(zt,O-2,1).translate(0,0,-(O-2)/2),sled:new Ne(Bt,{depth:1.6,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2).translate(0,1.6,0),cover:Z(q(Ht,9.6,2.4),-4.8),print:new ke(38,38).rotateY(-Math.PI/2)}}let U=_s.pendants,W=s(2500138,{roughness:.35,metalness:.3}),z={},Y=l([v-U.step-5,A-4,v+U.step+5,A+4],n-3.5,n-.5,m,0,d);Y.castShadow=!1,Y.raycast=()=>{};let tt=new le({color:13620180,transparent:!0,opacity:.2,roughness:.05,depthWrite:!1}),ht=(()=>{let B=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Z,J])=>new ot(Z*14.5,11.5,J*14.5)),V=B.map(Z=>new ot(Z.x*1.08,-11.5,Z.z*1.08)),nt=new ot(0,11.5-1.5,0);return B.flatMap((Z,J)=>{let ct=(J+1)%4,yt=Z.clone().add(B[ct]).multiplyScalar(.5).lerp(nt,.45);return[[Z,V[ct]],[B[ct],V[J]],[Z,yt],[yt,B[ct]]]})})();for(let[X,q,B]of[["jadalnia_2",[-U.step,U.step],U.power2],["jadalnia_1",[0],U.power1]]){let V=p("lamp",X),nt=new le({color:16052972,roughness:.4,emissive:0});for(let Z of q){let J=v+Z,ct=[c([J,n-3,A],[J,U.z+13,A],.35,W,V),a(1.3,1.3,4,W,J,U.z+11,A,V),a(4.8,4.8,2.4,y,J,U.z+8.6,A,V)],yt=new oi(new ye(.42,.42,1,6),W,ht.length),dt=new Pn;ht.forEach(([K,zt],Bt)=>{dt.position.copy(K).add(zt).multiplyScalar(.5),dt.scale.set(1,K.distanceTo(zt),1),dt.quaternion.setFromUnitVectors(new ot(0,1,0),zt.clone().sub(K).normalize()),dt.updateMatrix(),yt.setMatrixAt(Bt,dt.matrix)}),yt.position.set(J,U.z,A),V.add(yt),ct.push(o(new ve(10,32,22),tt,J,U.z,A,V),o(new ve(3.6,20,14),nt,J,U.z+.5,A,V),o(new ve(15,12,8),Ni,J,U.z,A,V));for(let K of ct)K.castShadow=!1}z[X]={opal:nt,power:B,on:!1,rgb:[255,255,255],level:0}}let mt=Fo(i,[v,A,U.z],[[v-S/2,A-x/2,v+S/2,A+x/2,M-1]],{fade:1.25,base:.1,open:!0,near:190}),pt={value:[-U.step,0,U.step].map(X=>new tn(v+X,U.z,A,0))},vt={value:new oe},ut=X=>{let q=X.onBeforeCompile,B=X.customProgramCacheKey(),V=J=>J.toFixed(2),nt=Qn.find(J=>J.id==="jadalnia"),Z=_s.plant;X.onBeforeCompile=(J,ct)=>{q.call(X,J,ct),Object.assign(J.uniforms,{uShine:pt,uShineTint:vt}),J.fragmentShader=J.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uShine[3]; uniform vec3 uShineTint;`).replace("#include <opaque_fragment>",`if (vLampP.y > ${V(M-.3)}) {
            vec3 ray = normalize(vLampP - (uLampInv * vec4(cameraPosition, 1.0)).xyz); float grazing = pow(1.0 - abs(ray.y), 2.0); ray.y = abs(ray.y);
            vec3 lit = outgoingLight;
            float t = (${V(nt.rect[0])} - vLampP.x) / max(ray.x, 0.001); vec3 q = vLampP + ray * t;                         // jasne okno na wschodniej ścianie
            if (ray.x > 0.001) outgoingLight += lit * (0.1 + 0.5 * grazing) * smoothstep(${V(nt.rect[1])}, ${V(nt.rect[1]+9)}, q.z) * (1.0 - smoothstep(${V(nt.rect[3]-9)}, ${V(nt.rect[3])}, q.z)) * (1.0 - smoothstep(${V(nt.z1-9)}, ${V(nt.z1)}, q.y));
            vec3 c = vec3(${V(Z.x)}, ${V(M+22)}, ${V(Z.y)}) - vLampP, away = (c - ray * max(dot(c, ray), 0.0)) / vec3(17.0, 12.0, 17.0);       // liście
            outgoingLight = mix(outgoingLight, lit * vec3(0.42, 0.6, 0.42), (0.16 + 0.5 * grazing) * (1.0 - smoothstep(0.55, 1.1, length(away))));
            for (int i = 0; i < 3; i++) {                       // kule: ostry środek i miękka poświata
              vec3 d = uShine[i].xyz - vLampP; float miss = length(d - ray * dot(d, ray));
              outgoingLight += uShineTint * uShine[i].w * (0.75 * (1.0 - smoothstep(3.0, 5.0, miss)) + 0.16 * (1.0 - smoothstep(4.0, 20.0, miss)));
            }
          }
          #include <opaque_fragment>`)},X.customProgramCacheKey=()=>B+"|gloss",X.needsUpdate=!0};return{patch(X){mt.patch(X),X===j&&ut(X)},lamps:Object.values(z),setLamp(X,q,B,V=1){let nt=z[X],Z=.3+.7*V;Object.assign(nt,{on:q,rgb:B,level:nt.power*Z}),nt.opal.emissive.setRGB(...B.map(dt=>dt/255),de),nt.opal.emissiveIntensity=q?Z:0;let J=Object.values(z).filter(dt=>dt.on),ct=J.reduce((dt,K)=>dt+K.level,0),yt=ct?[0,1,2].map(dt=>J.reduce((K,zt)=>K+zt.rgb[dt]*zt.level,0)/ct):[0,0,0];mt.set(ct>0,yt,ct),vt.value.setRGB(...yt.map(dt=>dt/255),de),pt.value.forEach((dt,K)=>{let zt=z[K===1?"jadalnia_1":"jadalnia_2"];dt.w=zt.on?zt.level/zt.power:0})}}}function Ab(i){let t=(n,s,r,o,l=r)=>{i.fillStyle=o,i.beginPath(),i.ellipse(n,s,r,l,0,0,7),i.fill()},e=(n,s,r)=>{for(let o=0;o<6;o++)i.save(),i.translate(n,s),i.rotate(o*Math.PI/3),t(0,-r*.62,r*.26,"#f1efec",r*.42),i.restore()};e(42,40,20),e(214,92,20),e(190,226,17),t(70,84,13,"#f1efec");for(let n=0;n<16;n++){let s=n/16*Math.PI*2;t(126+Math.cos(s)*50,158+Math.sin(s)*42,15,"#f1efec")}t(126,158,54,"#f1efec",46),t(126,144,34,"#eab99b",22),i.fillStyle="#f1efec",i.fillRect(84,112,84,14),t(98,150,7,"#e39a86"),t(154,150,7,"#e39a86"),t(113,140,4,"#1a1a1a"),t(139,140,4,"#1a1a1a"),t(106,168,24,"#fbfaf8",10),t(146,168,24,"#fbfaf8",10),t(126,155,7,"#c4161c"),t(126,180,7,"#c4161c",4)}var hm=i=>{let t=[0,1,2].map(n=>i.reduce((s,r)=>s+r[n],0)/i.length),e=Math.max(...t);return{rgb:e?t.map(n=>n*255/e):[0,0,0],level:Math.min(1,e/128)}};function um({root:i,mat:t,wallHeight:e,ambient:n,floors:s}){let r=51,o=()=>(r=r*16807%2147483647)/2147483647,l=$n({root:i,mat:t,wallHeight:e,room:"salon"}),{group:a,onWall:c,mat:h,textured:u,add:f,box:p,cyl:d,rod:_,prism:m,paintWalls:g,respond:y,materials:R}=l,[v,A,S]=gn.room,x=h(15789802,{roughness:.3}),M=h(15525852,{roughness:.5}),j=h(1381914,{roughness:.45}),b=h(12172480,{roughness:.25,metalness:.45}),C=h(4934736,{roughness:1}),H=new le({color:12574940,transparent:!0,opacity:.3,roughness:.05,depthWrite:!1}),F=(D,w,at=i)=>{let st=new be;return st.userData.tap=[D,w],at.add(st),st};g(gn.walls);let k=gn.cabinet,P=v+.8+k.d;{let D=v+.8;p([D,k.y0,P-2,k.y1],k.z0,k.h-1.8,x),p([D,k.y0,P,k.y1],k.h-1.8,k.h,x);let w=[[k.y1,k.y1],...[...k.splits].reverse(),[k.y0,k.y0]];for(let at=0;at<3;at++){let[[st,et],[ft,bt]]=[w[at],w[at+1]],lt=.35,gt=k.z0,Et=k.h-2.1,qt=new _e([[-(st-lt),Et],[-(et-lt),gt],[-(bt+lt),gt],[-(ft+lt),Et]].map(rt=>new It(...rt)));f(new Ne(qt,{depth:1.8,bevelEnabled:!1}).rotateY(Math.PI/2),x,P-1.9,0,0)}for(let at of[D+4,P-6])for(let st of[k.y0+5,(k.y0+k.y1)/2,k.y1-5])p([at-1.2,st-1.2,at+1.2,st+1.2],.3,k.z0,b);p([D+6,gn.tv.y-42,D+15,gn.tv.y+42],k.h,k.h+6,j,1);for(let at of gn.speakers)p(at,.3,41,j,.8)}let I=c(0,v);I.userData.tap=["tv","salon"];let N=gn.tv,O={y0:N.y-N.w/2,y1:N.y+N.w/2,z0:N.z-N.h/2,z1:N.z+N.h/2},T=h(658190,{roughness:.08}),G=new hn({toneMapped:!1});p([v+4,N.y-45,v+8,N.y+45],O.z0+12,O.z1-12,j,0,I),p([v+8,O.y0,v+11,O.y1],O.z0,O.z1,b,.6,I);let $=f(new ke(N.w-1.6,N.h-3).rotateY(Math.PI/2),T,v+11.15,N.z+.7,N.y,I);$.castShadow=!1;let E={margin:78,w:72,h:60},L=N.w+2*E.margin,U=N.h+2*E.margin,W=new di(new Uint8Array(E.w*E.h*4),E.w,E.h);W.magFilter=W.minFilter=bn,W.colorSpace=de;let z=f(new ke(L,U).rotateY(Math.PI/2),new hn({map:W,color:11854047,transparent:!0,blending:ds,depthWrite:!1,toneMapped:!1}),v+.95,N.z,N.y,I);z.castShadow=z.receiveShadow=z.visible=!1,z.raycast=()=>{};let Y=D=>{let w=W.image.data,at=[0,0,0],st=0;for(let et=0;et<E.h;et++)for(let ft=0;ft<E.w;ft++){let bt=(ft+.5)/E.w*L-E.margin,lt=(et+.5)/E.h*U-E.margin,gt=Math.min(N.w,Math.max(0,bt)),Et=Math.min(N.h,Math.max(0,lt)),qt=Math.hypot(bt-gt,lt-Et)/E.margin,rt=D(gt/N.w,Et/N.h),xt=Math.max(0,1-qt)**1.5;if(w.set([rt[0]*xt,rt[1]*xt,rt[2]*xt,255],(et*E.w+ft)*4),!qt){st++;for(let St=0;St<3;St++)at[St]+=rt[St]}}return W.needsUpdate=!0,hm([at.map(et=>et/st)])},tt=F("aquarium","salon",a),ht=gn.aquarium,mt=new le({color:7313978,roughness:.8,emissive:8370234,emissiveIntensity:0}),pt=new le({color:14673642,roughness:.5,emissive:15268863,emissiveIntensity:0}),vt=jh(new ke(1,1).rotateY(Math.PI/2),D=>Math.sin(Math.PI*D)**2,{from:-.9,to:1.9,spread:.35,tint:10478312,strength:.75});{let[D,w,at,st]=ht.rect,et=ht.h,ft=et+ht.tank;p([D,w,at,st],.3,et-.4,x,0,tt),p([D+.5,w+.5,at-.5,st-.5],et,et+5,h(1710877,{roughness:1}),0,tt),p([D+.1,w+.3,D+.7,st-.3],et,ft-.4,j,0,tt);let bt=30,lt=13,gt=new oi(new Ia(1,0).scale(2.3,.5,2.3),mt,bt*lt),Et=new Fe,qt=new fi,rt=new ji;for(let kt=0;kt<bt;kt++){let jt=D+3+o()*20,Qt=w+3.5+o()*(st-w-7),Nt=17+o()*13;for(let Ct=0;Ct<lt;Ct++){rt.set(o()*.8-.4,o()*6,o()*.8-.4);let Ut=.7+o()*.6;Et.compose(new ot(jt+o()*2,et+5+Nt*(Ct+1)/lt,Qt+o()*2),qt.setFromEuler(rt),new ot(Ut,Ut,Ut)),gt.setMatrixAt(kt*lt+Ct,Et),gt.setColorAt(kt*lt+Ct,new oe().setHSL(.21+o()*.08,.6,.35+o()*.3))}}gt.castShadow=!1,gt.receiveShadow=!0,tt.add(gt);let xt=p([D,w,at,st],et,ft,H,0,tt);xt.castShadow=!1;for(let kt of[D,at])for(let jt of[w,st])p([kt-.25,jt-.25,kt+.25,jt+.25],et,ft,h(9418676,{roughness:.2}),0,tt);p([D+9,w+1,D+21,st-1],ft+4.4,ft+6.6,j,.5,tt);let St=p([D+10,w+2,D+20,st-2],ft+4,ft+4.4,pt,0,tt);St.castShadow=!1;for(let kt of[w+1.5,st-1.5])p([D+9,kt-.4,D+21,kt+.4],ft,ft+5,j,0,tt);let Gt=c(0,v);vt.mesh.scale.set(1,72,100),vt.mesh.position.set(v+.95,ft+12,(w+st)/2),Gt.add(vt.mesh)}{let{rod:[D,w],z:at,panels:st}=gn.curtains,et=c(1,A),ft=A+11;_([D,at,ft],[w,at,ft],1.2,b,et);for(let lt of[D,w])f(new ve(2.2,16,12),b,lt,at,ft,et);let bt=u(Xe(256,1024,(lt,gt,Et)=>{lt.fillStyle="#6d6762",lt.fillRect(0,0,gt,Et),lt.fillStyle="#f0efed",lt.fillRect(0,Et*.26,gt,Et*.35);for(let qt=0;qt<9;qt++)for(let rt=0;rt<6;rt++){let xt=(rt+.5)*gt/6,St=Et*.283+qt*Et*.038;lt.fillStyle="#4b4844",lt.beginPath(),lt.arc(xt,St,15,0,7),lt.fill(),lt.fillStyle="rgba(0,0,0,.25)",lt.beginPath(),lt.arc(xt+10,St+7,15,0,7),lt.fill(),lt.fillStyle="#ffffff",lt.beginPath(),lt.arc(xt+9,St+4,15,0,7),lt.fill()}for(let qt of[.23,.61])lt.fillStyle="#17171a",lt.fillRect(0,Et*qt,gt,Et*.033),lt.fillStyle="#c9c9cc",lt.fillRect(0,Et*(qt===.23?.228:.643),gt,3)}),{side:Se});for(let[lt,gt]of st){let qt=new ke(gt-lt,at+2,50,1),rt=qt.attributes.position;for(let xt=0;xt<rt.count;xt++)rt.setZ(xt,Math.sin((rt.getX(xt)/(gt-lt)+.5)*5*Math.PI*2)*3.8);qt.computeVertexNormals(),f(qt,bt,(lt+gt)/2,(at+4)/2+1,ft,et)}}{let{x0:D,x1:w,y0:at,y1:st,d:et}=gn.sofa,ft=st-30,bt=27,lt=[22,45];m([[D+2,at+1],[w-1,at+1],[w-1,st-4],[w-et+4,st-4],[w-et+4,at+et-3],[D+2,at+et-3]],7,26,M);for(let[Et,qt]of[[D+14,at+14],[D+14,at+et-16],[w-et+14,st-16],[w-14,st-16],[w-14,at+14]])p([Et-6,qt-4,Et+6,qt+4],.3,7,b);p([D+2,at+bt-4,w-et+1,at+et-1],...lt,C,5),p([w-et+1.5,at+bt-4,w-bt+4,at+et-1],...lt,C,5);let gt=(at+et+ft)/2;for(let[Et,qt]of[[at+et-.5,gt-.4],[gt+.4,ft]])p([w-et+2,Et,w-bt+4,qt],...lt,C,5);p([D+2,at,w,at+bt],24,67,C,6),p([w-bt,at+4,w,ft+3],24,67,C,6),p([D+3,at+1,D+78,at+18],60,88,C,6);for(let[Et,qt]of[[gt-74,gt-.4],[gt+.4,gt+74]])p([w-18,Et,w-1,qt],60,88,C,6);p([w-15,at+2,w,gt-75],56,74,C,5),p([D+79,at+1,w-4,at+15],56,74,C,5),p([w-et,ft,w-1,st],7,56,M,6),p([w-et+6,ft-2,w-2,st-1],50,64,C,5)}{let D=u(Xe(256,256,lt=>{lt.fillStyle="#17181c",lt.fillRect(0,0,256,256);for(let gt=0;gt<3e3;gt++)lt.fillStyle=gt%2?"rgba(66,68,78,.28)":"rgba(0,0,0,.3)",lt.fillRect(o()*256,o()*256,2,5)}),{roughness:1});d(gn.rug.r,gn.rug.r,2.4,D,gn.rug.x,.4,gn.rug.y);let{x:w,y:at,w:st,l:et,h:ft}=gn.table;p([w-23,at-32,w+23,at+32],2.9,7,x),p([w-23,at+8,w+23,at+32],7,26,x),p([w-23,at-32,w+23,at+32],26,29,x);for(let lt of[-1,1])d(2.2,2.2,ft-30,b,w,29,at+lt*21);let bt=p([w-st/2,at-et/2,w+st/2,at+et/2],ft-1,ft,H);bt.castShadow=!1;for(let lt of[-1,1])p([w-st/2,at+lt*et/2-.2,w+st/2,at+lt*et/2+.2],ft-1,ft,h(8368296,{roughness:.2})),p([w+lt*st/2-.2,at-et/2,w+lt*st/2+.2,at+et/2],ft-1,ft,h(8368296,{roughness:.2}))}let ut={};{let{y:D,z:w,r:at}=gn.clock,st=c(0,S),et=at*2+24,ft=512/et,bt=new le({transparent:!0,depthWrite:!1,roughness:.4,map:Xe(512,512,Et=>{Et.fillStyle="#4a4e55",Et.textAlign="center",Et.textBaseline="middle",["twelve","1","2","three","4","5","six","7","8","nine","10","11"].forEach((qt,rt)=>{let xt=rt*Math.PI/6,St=qt.length>2;Et.save(),Et.translate(256+Math.sin(xt)*at*ft,256-Math.cos(xt)*at*ft),(rt===0||rt===6)&&Et.rotate(-Math.PI/2),Et.font=St?"700 34px system-ui, sans-serif":`700 ${qt==="7"?66:52}px Georgia, serif`,Et.fillText(qt,0,0),Et.restore()})})}),lt=f(new ke(et,et).rotateY(-Math.PI/2),bt,S-1.2,w,D,st);lt.castShadow=!1;let gt=f(new ye(3.6,3.6,1.6,28).rotateZ(Math.PI/2),b,S-1.6,w,D,st);gt.castShadow=!1;for(let[Et,qt,rt,xt]of[["h",20,2.6,2.8],["m",31,1.7,3.4]]){let St=f(new Ce(.4,qt+6,rt).translate(0,qt/2-3,0),h(4014150,{roughness:.3,metalness:.3}),S-xt,w,D,st);St.castShadow=!1,ut[Et]=St}}{let{y0:D,y1:w,z0:at,z1:st}=gn.ac,et=c(0,S),ft=h(16053232,{roughness:.25});p([S-21,D,S-.6,w],at+3,st,ft,4,et),p([S-16,D+1,S-.6,w-1],at,at+8,ft,3,et),p([S-21.2,D+6,S-18,w-6],at+6.5,at+7.1,h(5593180),0,et),p([S-19,D+7,S-12,w-7],at+1.6,at+2.6,h(14277339),0,et)}let X={};{let D=gn.strip,w=F("lamp","pasek_salon"),at=new le({color:15132392,roughness:.6,emissive:0}),st=ft=>{ft.rotation.y=Math.PI/4,ft.castShadow=!1,ft.userData.keep=ft.userData.solid=!0};st(f(new Ce(2,D.h,1),b,D.x-.7,D.h/2+.3,D.y+.7,w)),st(f(new Ce(2.2,D.h,1.4),at,D.x,D.h/2+.3,D.y,w)),f(new Ce(20,D.h,20),Ni,D.x-7,D.h/2+.3,D.y+7,w).castShadow=!1;let et=(ft,bt,lt)=>{let gt=e-6,Et=jh(new ke(ft,gt),qt=>.12/(.12+(qt*ft/55)**2)*(1-qt)**1.2,{to:gt/D.h,spread:.075,tint:bt?14210772:11065558,strength:.95});return lt(Et.mesh,ft,gt),c(bt?0:1,bt?S:A).add(Et.mesh),Et};X.pasek_salon={on:!1,rgb:[255,255,255],power:0,full:D.power,tape:at,glows:[et(68,0,(ft,bt,lt)=>{ft.scale.x=-1,ft.position.set(S-bt/2,lt/2,A+.95)}),et(170,1,(ft,bt,lt)=>{ft.rotation.y=-Math.PI/2,ft.position.set(S-.95,lt/2,A+bt/2)})]}}{let D=F("lamp","pasek_rtv"),w=new le({color:15132392,roughness:.6,emissive:0}),at=k.y1-k.y0,st=f(new Ce(1.2,at-4,.6).rotateX(Math.PI/2),w,P-5,k.z0-.4,(k.y0+k.y1)/2,D);st.castShadow=!1,p([P-6,k.y0,P+20,k.y1],.4,k.z0-.5,Ni,0,D).castShadow=!1;let et=k.d+95,ft=45,bt=jh(new ke(et,at+2*ft).rotateX(-Math.PI/2),lt=>{let gt=lt*et-(k.d-5);return gt<0?.55+.45*Math.exp(-((gt/16)**2)):1/(1+(gt/20)**2)*(1-gt/100)},{from:-ft/at,to:1+ft/at,spread:.07,tint:11775142,strength:1});bt.mesh.position.set(v+.8+et/2,.75,(k.y0+k.y1)/2),D.add(bt.mesh),X.pasek_rtv={on:!1,rgb:[255,255,255],power:0,full:gn.under.power,tape:w,glows:[bt]}}let q=gn.lamp,B=new le({color:16184302,roughness:.4,emissive:0});{let D=F("room","salon"),w=[],at=et=>Math.sin(et*Math.PI)*9,st=e-13;w.push(f(new ye(8,8,2.4,36),j,q.x,e-2,q.y,D));for(let et of[-3.5,3.5]){let ft=new Un(Array.from({length:13},(bt,lt)=>{let gt=lt/6-1;return new ot(q.x+gt*48,st,q.y+at(gt)+et)}));w.push(f(new En(ft,40,.8,8),b,0,0,0,D),_([q.x+et,st,q.y+et*.8],[q.x+et,e-2,q.y+et*.8],.6,b,D))}for(let et of[-.84,-.28,.28,.84]){let ft=q.x+et*48,bt=q.y+at(et);w.push(p([ft-1.5,bt-6,ft+1.5,bt+6],st-1,st+1,j,0,D),d(1.4,1.4,5,b,ft,st-6,bt,D)),w.push(d(4.4,4.4,17,B,ft,st-23,bt,D),d(5.6,5.6,19,H,ft,st-24.5,bt,D))}for(let et of w)et.castShadow=!1}let V=new be;V.visible=!1,a.add(V);let nt={};{let D=gn.tree,w=F("lamp","choinka",V),at=h(2639930,{roughness:1,side:Se,flatShading:!0});d(13,10,22,h(9182244,{roughness:.6}),D.x,.4,D.y,w),d(2.5,3,30,h(5915184),D.x,20,D.y,w);let st=9,et=26,ft=St=>D.r*Math.max(.05,1-((St-et)/(D.h-et))**1.15);for(let St=0;St<st;St++){let Gt=et+(D.h-et)*St/st,kt=ft(Gt),jt=44,Qt=new Ds(kt,30-St*.9,jt,1,!0),Nt=Qt.attributes.position;for(let Ct=0;Ct<Nt.count;Ct++)if(Nt.getY(Ct)<0){let Ut=Ct%(jt+1)%jt,Yt=(Ut%2?.74:1)*(.9+.1*Math.sin(Ut*2.7+St));Nt.setXYZ(Ct,Nt.getX(Ct)*Yt,Nt.getY(Ct)+(Ut%2?4:-1.5),Nt.getZ(Ct)*Yt)}Qt.computeVertexNormals(),f(Qt,at,D.x,Gt+12,D.y,w).rotation.y=St*1.3}let bt=(St,Gt,kt=.93)=>[D.x+Math.cos(Gt)*ft(St)*kt,St,D.y+Math.sin(Gt)*ft(St)*kt],lt=[h(1911902,{roughness:.2,metalness:.3}),h(13225686,{roughness:.2,metalness:.4})];for(let St=0;St<34;St++){let Gt=et+6+(D.h-et-24)*St/34,[kt,jt,Qt]=bt(Gt,St*2.4);f(new ve(3,14,10),lt[St%2],kt,jt,Qt,w)}for(let[St,Gt,kt,jt]of[[5,0,1.7,h(11450831,{roughness:.4,metalness:.3})]]){let Qt=Array.from({length:90},(Nt,Ct)=>new ot(...bt(et+8+(D.h-et-20)*Ct/89,Gt+Ct/89*St*6.283,.95)));f(new En(new Un(Qt),260,kt,6),jt,0,0,0,w)}let gt=130,Et=[3101439,15266047].map(St=>{let Gt=new oi(new ve(1.25,8,6),new hn({color:St,toneMapped:!1}),gt/2);return Gt.visible=!1,w.add(Gt),Gt}),qt=new Fe;for(let St=0;St<gt;St++)Et[St%2].setMatrixAt(St>>1,qt.makeTranslation(...bt(et+4+(D.h-et-12)*St/gt,St*2.39996,.99)));d(.2,1.6,12,lt[1],D.x,D.h,D.y,w);let rt=Xe(32,32,St=>{let Gt=St.createRadialGradient(16,16,0,16,16,16);Gt.addColorStop(0,"rgba(255,255,255,.85)"),Gt.addColorStop(.3,"rgba(255,255,255,.3)"),Gt.addColorStop(1,"rgba(255,255,255,0)"),St.fillStyle=Gt,St.fillRect(0,0,32,32)}),xt=[4877567,13622527].map((St,Gt)=>{let kt=Array.from({length:gt/2},(Nt,Ct)=>Ct*2+Gt).flatMap(Nt=>bt(et+4+(D.h-et-12)*Nt/gt,Nt*2.39996,1.03)),jt=new Be;jt.setAttribute("position",new ue(kt,3));let Qt=new Sr(jt,new Zs({map:rt,color:St,size:24,transparent:!0,depthWrite:!1,blending:ds,toneMapped:!1}));return Qt.visible=!1,Qt.raycast=()=>{},w.add(Qt),Qt});nt.choinka=St=>{[...Et,...xt].forEach(Gt=>{Gt.visible=St}),Bt("choinka",St&&[[.2,.32,1.25],[.42,.57,1.25],[.37,.52,1.25]])}}{let D=F("lamp","domki",V),w=h(15987697,{roughness:.9}),at=new le({color:8018490,emissive:16754240,emissiveIntensity:0}),st=(Ct,Ut,Yt,Kt,fe,te)=>{let ln=k.h+3;p([Ct-Kt/2,Ut-Yt/2,Ct+Kt/2,Ut+Yt/2],ln,ln+fe,te,0,D);let Ee=new _e([[-Yt/2-1,0],[Yt/2+1,0],[0,Yt*.55]].map(Ei=>new It(...Ei)));f(new Ne(Ee,{depth:Kt+2,bevelEnabled:!1}).rotateY(Math.PI/2),w,Ct-Kt/2-1,ln+fe,Ut,D);for(let Ei of Yt>8?[-.25,.25]:[0]){let Ln=p([Ct+Kt/2,Ut+Ei*Yt-1,Ct+Kt/2+.3,Ut+Ei*Yt+1],ln+fe*.3,ln+fe*.75,at,0,D);Ln.castShadow=!1}},et=v+25,ft=h(11028538),bt=h(14203274);for(let Ct of[k.y1-36,k.y0+18])p([et-10,Ct-12,et+10,Ct+12],k.h,k.h+3,w,1.2,D);st(et-1,k.y1-36,15,11,8,ft),st(et-4,k.y0+12,9,8,7,bt),st(et+1,k.y0+21,8,8,6,ft),d(.3,2,12,ft,et-4,k.h+3,k.y0+20,D);for(let[Ct,Ut]of[[et+6,k.y1-27],[et-5,k.y1-46],[et+6,k.y0+9]])d(.1,2.6,9,h(3955272),Ct,k.h+3,Ut,D);nt.domki=Ct=>{at.emissiveIntensity=Ct?1.4:0,Bt("domki",Ct&&[[1,.42,.1],[1,.42,.1]])};let lt=h(12098140,{roughness:.45,metalness:.35}),gt=h(15326388,{roughness:.5}),Et=h(14605014,{roughness:1}),qt=h(4874568,{roughness:1}),rt=new _e(Array.from({length:72},(Ct,Ut)=>{let Yt=Ut/72*Math.PI*2,Kt=Ut%6===0&&Math.abs(Math.cos(Yt))<.9?.6:1;return new It(Math.cos(Yt)*19*Kt,Math.sin(Yt)*10.5*Kt)}));f(new Ne(rt,{depth:.3,bevelEnabled:!1}).rotateX(-Math.PI/2).rotateY(Math.PI/2),lt,et+5,k.h+.1,187,V);for(let[Ct,Ut]of[[210,1],[163,-1]]){f(new ve(1,20,16).scale(4.6,5.6,5),Et,et,k.h+5.4,Ct,V),f(new ve(1.1,12,10),h(14855574),et+4.6,k.h+8.4,Ct,V);for(let fe of[-3,3])f(new ve(1.9,14,12),w,et+6,k.h+1.9,Ct+fe,V);let Yt=new Ds(4.9,20,20,8,!0),Kt=Yt.attributes.position;for(let fe=0;fe<Kt.count;fe++){let te=(Kt.getY(fe)+10)/20;Kt.setZ(fe,Kt.getZ(fe)+Ut*te*te*1.6)}Yt.computeVertexNormals(),f(Yt,w,et,k.h+18.5,Ct,V)}for(let[Ct,Ut,Yt]of[[195.5,9,9.5],[177,8.5,9]]){let Kt=et+4,fe=k.h+.4;p([Kt-Ut/2,Ct-Ut/2,Kt+Ut/2,Ct+Ut/2],fe,fe+Yt,lt,.4,V),p([Kt-Ut/2-.15,Ct-.8,Kt+Ut/2+.15,Ct+.8],fe,fe+Yt+.15,gt,0,V),p([Kt-.8,Ct-Ut/2-.15,Kt+.8,Ct+Ut/2+.15],fe,fe+Yt+.15,gt,0,V);for(let te of[-1,1])f(new mn(1.5,.4,8,18).rotateX(te*.7),gt,Kt,fe+Yt+1.4,Ct+te*1.4,V).rotation.y=Math.PI/2;for(let te=0;te<9;te++)f(new Ds(.9,8,6).translate(0,4,0),qt,Kt-3,fe+Yt-.5,Ct,V).rotation.set((te-4)*.36,0,.25+te%3*.2)}for(let[Ct,Ut,Yt,Kt]of[[1062,62,11542058,8198176],[1070,80,12172482,9277332]]){let fe=h(Yt,{roughness:1});for(let te of[-4,4])d(1.6,1.8,44,h(Kt),Ct+te,.4,Ut,V);f(new ve(1,18,14).scale(9,13,8),h(6974064),Ct,54,Ut,V),f(new ve(6.5,16,12),w,Ct,66,Ut+3,V),d(.6,7.5,46,fe,Ct,70,Ut,V)}let xt=h(11102015,{roughness:1}),St=h(14997702,{roughness:1}),Gt=h(10194822,{roughness:1}),kt=h(6175270,{roughness:1}),jt=h(1513242,{roughness:.4}),Qt=(Ct,Ut,Yt,Kt,fe,[te,ln,Ee]=[1,1,1])=>f(new ve(Ct,20,14).scale(te,ln,Ee),Ut,Yt,Kt,fe,V);gn.moose.forEach(([Ct,Ut],Yt)=>{let Kt=62-Yt*5,fe=Yt?1:-1;for(let te of[-3.4,3.4])_([Ct+te,2,Ut],[Ct+te,Kt,Ut],1.3,xt,V),Qt(2.6,jt,Ct+te,2.2,Ut+1.4,[1,.8,1.5]);Qt(8,Yt?St:xt,Ct,Kt+3,Ut,[1,.7,.85]);for(let te=0;te<4;te++)Qt(8.6-te*.7,St,Ct,Kt+7+te*4.6,Ut,[1,.42,.85]);for(let te of[-1,1])_([Ct+te*7,Kt+20,Ut],[Ct+te*11.5,Kt+8,Ut+3],2.4,St,V),Qt(2.4,xt,Ct+te*11.8,Kt+6.4,Ut+3.2);for(let te of[0,1,2])Qt(.8,jt,Ct,Kt+8.4+te*4.6,Ut+7.2-te*.5);Qt(6,xt,Ct,Kt+28,Ut+1,[.95,1.1,.95]),Qt(5.4,xt,Ct,Kt+25,Ut+6,[1.15,.8,1]);for(let te of[-1,1])Qt(1.4,w,Ct+te*2.3,Kt+31,Ut+5.8),Qt(.7,jt,Ct+te*2.3,Kt+31,Ut+7),_([Ct+te*5,Kt+31,Ut],[Ct+te*11,Kt+35,Ut],1,kt,V),_([Ct+te*8.5,Kt+33.4,Ut],[Ct+te*9.4,Kt+39,Ut],.9,kt,V);for(let te=0;te<7;te++)d(5.2-te*.68,5.6-te*.68,3.4,te%2?Gt:St,Ct+fe*te*te*.16,Kt+32.5+te*3.2,Ut,V);Qt(2.7,St,Ct+fe*7.5,Kt+56,Ut)});{let{x:Ct,y:Ut,w:Yt,h:Kt}=gn.gift,fe=h(11866655,{roughness:.45}),te=Yt/2;p([Ct-te,Ut-te,Ct+te,Ut+te],.4,Kt,w,.3,V),p([Ct-1.4,Ut-te-.2,Ct+1.4,Ut+te+.2],.5,Kt+.25,fe,0,V),p([Ct-te-.2,Ut-1.4,Ct+te+.2,Ut+1.4],.5,Kt+.25,fe,0,V);for(let ln of[-1,1])f(new mn(3,1,8,20).scale(1.3,.8,1.4),fe,Ct+ln*4,Kt+2.4,Ut,V).rotation.z=ln*.35}{let{x:Ct,y:Ut,r:Yt}=gn.bauble,Kt=h(12753466,{roughness:.3,metalness:.5}),fe=h(12728870,{roughness:.8}),te=h(10246708,{roughness:.8}),ln=h(15124900,{roughness:.8}),Ee=Qt(Yt,new le({color:15266552,transparent:!0,opacity:.17,roughness:.04,depthWrite:!1}),Ct,Yt+.6,Ut);Ee.castShadow=!1;let Ei=f(new ve(Yt,40,28),new ai({transparent:!0,depthWrite:!1,clipping:!0,vertexShader:`#include <clipping_planes_pars_vertex>
varying vec3 n, v; void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-mvPosition.xyz); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`#include <clipping_planes_pars_fragment>
varying vec3 n, v; void main(){
#include <clipping_planes_fragment>
float k = pow(1. - abs(dot(normalize(n), normalize(v))), 3.); gl_FragColor = vec4(.82, .9, .96, k * .55); }`}),Ct,Yt+.6,Ut,V);Ei.castShadow=!1,d(5.4,5.8,7,Kt,Ct,Yt*2-.6,Ut,V),f(new mn(2.4,.5,8,20),Kt,Ct,Yt*2+8,Ut,V),d(12,13,1.6,w,Ct,2.6,Ut,V),Qt(8.6,fe,Ct,14,Ut,[1,1.25,.9]),Qt(7.2,te,Ct,29,Ut,[1,1.2,.95]),Qt(4.6,ln,Ct,26.4,Ut+4.4,[1.1,.9,.8]),Qt(2,fe,Ct,28.6,Ut+8),Qt(2.6,ln,Ct,33.6,Ut+5,[.8,1.5,.7]);for(let Ln of[-1,1])Qt(.9,jt,Ct+Ln*2.8,31.6,Ut+6.1),Qt(2.4,te,Ct+Ln*7.4,34.5,Ut,[1.3,.7,.5]),_([Ct+Ln*3,36,Ut],[Ct+Ln*6,43,Ut],.8,kt,V),_([Ct+Ln*4.6,39.6,Ut],[Ct+Ln*8,41,Ut],.7,kt,V);Qt(3,h(5012026,{roughness:.9}),Ct,13,Ut+7,[1.3,.6,.5])}let Nt=c(1,A);V.add(Nt);for(let[Ct,Ut,Yt]of[[1022,178,15921646],[1150,182,11739180]]){let Kt=new _e(Array.from({length:14},(fe,te)=>{let ln=te*Math.PI/7,Ee=te%2?9:27;return new It(Math.sin(ln)*Ee,Math.cos(ln)*Ee)}));f(new Ne(Kt,{depth:1,bevelEnabled:!0,bevelThickness:3.5,bevelSize:.1,bevelOffset:-4,bevelSegments:1}),h(Yt,{roughness:.9,flatShading:!0}),Ct,Ut,A+20,Nt),_([Ct,Ut+24,A+20.5],[Ct,228,A+20.5],.2,w,Nt)}}let Z=cm({root:i,kit:l,season:V,wallHeight:e}),J=am({root:i,kit:l,season:V,wallHeight:e}),ct=gn.tree,yt=gn.strip,dt=D=>(D+.5)/4,K={pasek_salon:[0,1,2,3].map(D=>({at:[yt.x-14,yt.y+14,yt.h*dt(D)],reach:60})),pasek_rtv:[0,1,2,3].map(D=>({at:[P+4,k.y1-(k.y1-k.y0)*dt(D),7],reach:45})),choinka:[45,90,135].map(D=>({at:[ct.x,ct.y,D],reach:75})),domki:[k.y1-36,k.y0+18].map(D=>({at:[v+38,D,k.h+9],reach:22}))},zt=em(i,Object.values(K).flat(),v-1);for(let D of new Set([...R(),...s]))zt.patch(D),Z.patch(D),J.patch(D);function Bt(D,w){let at=Object.keys(K),st=at.slice(0,at.indexOf(D)).reduce((et,ft)=>et+K[ft].length,0);zt.set(st,K[D].map((et,ft)=>w?w[ft]:[0,0,0]))}let Ht={bulb:Yn(i,q.x,q.z,q.y),on:!1,rgb:[255,255,255],power:0},Dt={on:!1,rgb:[255,255,255],power:0},$t=()=>{let D=[Ht,...Object.values(X),Dt,...[...Z.lamps,...J.lamps].map(w=>({...w,power:w.level*8}))];y(Ht.on?n.eye("salon",Ht.power*q.adapt):1,Hi(D,.004),s)},Zt=(D,w)=>{D==="pasek_rtv"&&(w&&=[...w].reverse());let at=X[D];at.on=!!w,Bt(D,w&&Kf(w,4,0,1,.14).map(st=>st.map(et=>et*.9)));for(let st of at.glows)st.show(w);if(w){let{rgb:st,level:et}=hm(w);Object.assign(at,{rgb:st,power:at.full*et}),at.tape.emissive.setRGB(...st.map(ft=>ft/255),de),at.tape.emissiveIntensity=et}else at.tape.emissiveIntensity=0;$t()},ne;return{refreshShadows:Ht.bulb.refresh,adapt:$t,setCeiling(D,w,at=1){Object.assign(Ht,{on:D,rgb:w,power:q.power*(.3+.7*at)}),Ht.bulb.set(D,w,Ht.power),B.emissive.setRGB(...w.map(st=>st/255),de),B.emissiveIntensity=D?.4+.6*at:0,$t()},setLamp(D,w,at,st=1){lm.includes(D)?(Z.setLamp(D,w,at,st),$t()):om.includes(D)?(J.setLamp(D,w,at,st),$t()):nt[D]?nt[D](w):Zt(D,w?Array(24).fill((at??[255,255,255]).map(et=>et*(.35+.65*st))):null)},setLeds(D,w){Zt(D,w)},setTv(D,w){let at=JSON.stringify([D,w]);if(at===ne)return;ne=at,G.map?.dispose();let st=D===null?null:im(D);if(st){let et=new zn(st);et.colorSpace=de,et.anisotropy=8,G.map||(G.needsUpdate=!0),G.map=et}if($.material=st?G:T,Dt.on=z.visible=!!(st&&w),Dt.on){let et=document.createElement("canvas");et.width=16,et.height=9,et.getContext("2d").drawImage(st,0,0,16,9);let ft=document.createElement("canvas");ft.width=96,ft.height=54;let bt=ft.getContext("2d");bt.drawImage(et,0,0,96,54);let lt=bt.getImageData(0,0,96,54).data,gt=Array.isArray(w)&&w,{rgb:Et,level:qt}=Y((rt,xt)=>{if(gt)return gt;let St=(Math.min(53,Math.floor((1-xt)*54))*96+Math.min(95,Math.floor(rt*96)))*4,Gt=[lt[St],lt[St+1],lt[St+2]];return Gt.map(kt=>kt*Math.min(2.2,200/Math.max(80,...Gt)))});Object.assign(Dt,{rgb:Et,power:5*qt})}$t()},setAquarium(D,w=1){let at=D?.35+.65*w:0;pt.emissiveIntensity=at,mt.emissiveIntensity=.7*at,vt.show(D?Array(8).fill([190,235,240].map(st=>st*at)):null)},setSeason(D){return V.visible===D?!1:(V.visible=D,Ht.bulb.refresh(),!0)},setTime(D,w){let at=D%12+w/60;ut.m.rotation.x=w*Math.PI/30,ut.h.rotation.x=at*Math.PI/6}}}var fm=[7,14,21].flatMap(i=>Array.from({length:8},(t,e)=>[Math.cos(e*Math.PI/4)*i,Math.sin(e*Math.PI/4)*i])),dm=i=>!!i&&["lamp","room","outdoor"].includes(i[0]),ll=i=>{for(;i;i=i.parent)if(i.userData.tap)return i.userData.tap;return null},pm=(i=400,t=40)=>{let e=null;return(n,s,r)=>{let o=!!e&&n!==void 0&&r-e[2]<=i&&Math.hypot(n-e[0],s-e[1])<=t;return e=o||n===void 0?null:[n,s,r],o}};var mm=[[5.5,0],[6,5],[8.1,11.2],[11.9,16.6],[16.6,19.8],[21.6,21.4]],Cb=[[6.5,0],[7,4.8],[9,10.4],[12.7,15.5],[17.1,18.7],[21.8,20.3]],Pb=[[21.3,22.1],[19.6,22.1],[16.6,21.3],[11.9,18.9],[7.3,14.6],[5,11.6],[3.1,10.7],[0,10.5]],Qf={w:8,d:21.8,h:22.1};function gm(i,t){let e=new le({color:3554624,roughness:.55}),n=a=>new Us(a.map(c=>new It(...c))).getPoints(28),s=(a,c)=>new Ne(new _e([...a,...c]),{depth:Qf.w,bevelEnabled:!1}).translate(0,0,-Qf.w/2),r=s([new It(0,0),...n(mm)],n(Pb)),o=s(n(mm),n(Cb).reverse()),l={};for(let{id:a,x:c,y:h,dir:u,top:f}of ts){l[a]??=new le({color:15330542,roughness:.35,emissive:0});let p=new be;p.position.set(c,f-Qf.h,h),p.rotation.y=-u*Math.PI/2,p.userData.tap=["outdoor",a];for(let[d,_]of[[r,e],[o,l[a]]]){let m=new He(d,_);m.castShadow=m.receiveShadow=!0,p.add(m)}i.add(p)}return{set(a,c,h=[255,226,186],u=1){let f=l[a];if(!f)return;let p=new oe().setRGB(...h.map(_=>_/255),de),d=c?.4+.6*u:0;f.emissive.copy(p),f.emissiveIntensity=d,ts.forEach((_,m)=>{_.id===a&&t.uniforms.uSconceCol.value[m].copy(p).multiplyScalar(d*70)})}}}var cr=i=>i*Math.PI/180,Kh=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function ym(i,t,e=0){let n=cr(i-e),s=cr(t);return[Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)]}var Ib={sunny:0,"clear-night":0,windy:.2,partlycloudy:.45,"windy-variant":.6},Lb=["rainy","pouring","lightning","lightning-rainy","hail","snowy-rainy","fog"];function _m(i){if(!i||["unavailable","unknown"].includes(i.state))return{clouds:0,wet:!1};let t=i.attributes?.cloud_coverage;return{clouds:typeof t=="number"?t/100:Ib[i.state]??1,wet:Lb.includes(i.state)}}function vm(i,{clouds:t=0,wet:e=!1}={}){let n=Kh(-6,10,i);return{dusk:n,day:n*(e?.78:.95-.08*t),direct:Kh(-.6,7,i)*(1-Kh(.3,.95,t)),warm:1-Kh(1,22,i),clouds:t}}var hi=8,hr=16,On=Math.ceil((Ie.w+2*hr)/hi),ns=Math.ceil((Ie.d+2*hr)/hi),Db=380,td=([i,t,e,n],s,r)=>s>=i&&s<e&&r>=t&&r<n,Nb=Lr.map(i=>Dr.find(({hinge:[t,e]})=>t>=i[0]&&t<=i[2]&&e>=i[1]&&e<=i[3])?.id??lr.id),Ub=0,bm=1,Jh=2,Mm=3,wm=4,Ob=(()=>{let i=new Uint8Array(On*ns),t=new Uint8Array(On*ns),e=new Uint8Array(On*ns);for(let n=0;n<ns;n++)for(let s=0;s<On;s++){let r=(s+.5)*hi-hr,o=(n+.5)*hi-hr,l=s+On*n,a=(u,f)=>u<0||f<0||u>Ie.w||f>Ie.d||u>In.x0&&u<In.x1&&f>In.y;if(a(r,o)){i[l]=Jh;continue}e[l]=[[-16,0],[16,0],[0,-16],[0,16]].some(([u,f])=>a(r+u,o+f))?1:0;let c=Lr.findIndex(u=>td(u,r,o)),h=Qn.findIndex(u=>td(u.rect,r,o));c>=0?(i[l]=wm,t[l]=c):h>=0?(i[l]=Mm,t[l]=h):i[l]=[...kh,ar].some(u=>td(u,r,o))?Ub:bm}return{kind:i,ref:t,skin:e}})(),xm=null;function Sm(i={},t={}){let{kind:e,ref:n,skin:s}=Ob,r=On*ns,o=xm??new Float32Array(r),l=new Float32Array(r),a=new Float32Array(r),c=(hi/Db)**2;for(let d=0;d<r;d++)if(e[d]===bm)l[d]=1;else if(e[d]===Mm){let _=Qn[n[d]];l[d]=1,a[d]=.5*(1-(i[_.id]??0))*(_.z1-_.z0)/230}else if(e[d]===wm){let _=Nb[n[d]],m=t[_]??0;l[d]=m,_==="wejsciowe"&&(a[d]=.5*m)}let h=[];for(let d=0;d<r;d++)l[d]>0&&h.push(d);for(let d=0;d<500;d++){let _=0;for(let m of h){let g=l[m],y=Math.min(g,l[m-1]),R=Math.min(g,l[m+1]),v=Math.min(g,l[m-On]),A=Math.min(g,l[m+On]),S=a[m]+y*o[m-1]+R*o[m+1]+v*o[m-On]+A*o[m+On],x=a[m]+c+y+R+v+A,M=1.965*(S/x-o[m]);o[m]+=M,M>_?_=M:-M>_&&(_=-M)}if(_<2e-5)break}for(let d=0;d<r;d++)l[d]||(o[d]=0);xm=o;let u=new Float32Array(r),f=new Float32Array(r),p=new Uint8Array(r);for(let d=0;d<r;d++)(e[d]===Jh||s[d])&&(f[d]=1),l[d]>0&&(u[d]=Math.min(1,Math.max(0,o[d])**.75*1.12),p[d]=1),e[d]===Jh&&(u[d]=1);for(let d=0;d<4;d++){let _=[];for(let m=1;m<ns-1;m++)for(let g=1;g<On-1;g++){let y=g+On*m;if(p[y]||e[y]===Jh)continue;let R=[y-1,y+1,y-On,y+On].filter(v=>p[v]);R.length&&_.push([y,R.reduce((v,A)=>v+u[A],0)/R.length])}for(let[m,g]of _)u[m]=g,p[m]=1}return{level:u,open:f}}function Em({level:i},[t,e,n,s]){let r=0,o=0;for(let l=e+hi;l<s-hi;l+=hi)for(let a=t+hi;a<n-hi;a+=hi)r+=i[Math.floor((a+hr)/hi)+On*Math.floor((l+hr)/hi)],o++;return r/o}function Tm(i,t,e){let n=i.getTime()/864e5-10957.5,s=n/36525,r=(280.46646+36000.76983*s)%360,o=cr(357.52911+35999.05029*s),l=(1.914602-.004817*s)*Math.sin(o)+.019993*Math.sin(2*o)+289e-6*Math.sin(3*o),a=cr(r+l-.00569),c=cr(23.439291-.0130042*s),h=Math.asin(Math.sin(c)*Math.sin(a)),u=Math.atan2(Math.cos(c)*Math.sin(a),Math.cos(a)),f=cr((280.46061837+360.98564736629*n+e)%360)-u,p=cr(t),d=Math.asin(Math.sin(p)*Math.sin(h)+Math.cos(p)*Math.cos(h)*Math.cos(f))/Math.PI*180,_=Math.atan2(-Math.sin(f)*Math.cos(h),Math.sin(h)*Math.cos(p)-Math.cos(h)*Math.cos(f)*Math.sin(p))/Math.PI*180,m=d>-1?1.02/Math.tan(cr(d+10.3/(d+5.11)))/60:0;return{azimuth:(_+360)%360,elevation:d+m}}function Rm(i,t){i.updateWorldMatrix(!0,!1);let e=new Uint8Array(On*ns*4),n=new di(e,On,ns);n.magFilter=n.minFilter=bn;let s={uDayMap:{value:n},uDayInv:{value:i.matrixWorld.clone().invert()},uDayIn:{value:new oe},uDark:{value:new oe},uDayOut:{value:new oe}},r=f=>f.toFixed(1),o=new WeakSet,l=Le.lights_fragment_begin,a="irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );",c="getDirectionalLightInfo( directionalLight, directLight );";if(!l.includes(a)||!l.includes(c))throw new Error("Inna wersja three: lights_fragment_begin");let h=`vec3 dayN = mat3(uDayInv) * inverseTransformDirection(normal, viewMatrix);
    vec2 dayAt = texture2D(uDayMap, (vDay.xz + dayN.xz * 4.0 + ${r(hr)}) / vec2(${r(On*hi)}, ${r(ns*hi)})).rg;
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
uniform mat4 uDayInv; uniform sampler2D uDayMap; uniform vec3 uDayIn, uDark, uDayOut; varying vec3 vDay;`).replace("#include <lights_fragment_begin>",h)},f.customProgramCacheKey=()=>d+"|day",f.needsUpdate=!0};return{uniforms:s,cover(f){f.traverse(p=>{for(let d of[p.material].flat())d&&u(d)})},fill({level:f,open:p}){for(let d=0;d<On*ns;d++)e[d*4]=f[d]*255,e[d*4+1]=p[d]*255,e[d*4+3]=255;n.needsUpdate=!0}}}function Am(i,t){let e=19,n=()=>(e=e*16807%2147483647)/2147483647,s=6,r=Xe(2048,s*96,(p,d,_)=>{let m=_/s;for(let g=0;g<s;g++){p.save(),p.beginPath(),p.rect(0,g*m,d,m),p.clip(),p.fillStyle=["#8c664b","#85604a","#916b4e","#7f5b44","#8a644c","#947052"][g],p.fillRect(0,g*m,d,m);for(let y=0;y<90;y++){let R=n()*d,v=(g+n())*m,A=d*(.08+n()*.3),S=n()*10-5;p.globalAlpha=.12+n()*.3,p.strokeStyle=n()<.62?"#4d3427":"#b18c70",p.lineWidth=.8+n()*(y%9?1.6:5),p.beginPath(),p.moveTo(R,v),p.bezierCurveTo(R+A*.3,v+S,R+A*.7,v-S,R+A,v),p.stroke()}p.restore()}});r.wrapS=Cn;let o=t.apply(new le({map:r,roughness:.75})),[l,a]=sl.x,c=(p,d,_,m,g,y,R=.4)=>{let v=m-p,A=g-d,S=y-_,x=new vs(v,S,A,3,R),{position:M,uv:j}=x.attributes,b=Math.floor(n()*s),C=n(),H=v>A,F=Math.max(H?A:v,S);for(let k=0;k<M.count;k++){let P=H?M.getX(k):M.getZ(k),I=(Math.max(H?A:v,S)===S?M.getY(k):H?M.getZ(k):M.getX(k))/F+.5;j.setXY(k,P/330+C,(b+.04+I*.92)/s)}i(x,o).position.set((p+m)/2,(_+y)/2,(d+g)/2)};for(let[p,d,_,m,g]of sl.levels){let y=(d-p)/g;for(let v=0;v<g;v++){let A=v===g-1;c(l,p+v*y+.25,_-(A?3.4:2.4),a,p+(v+1)*y-.25+(A?1.2:0),_,A?1.6:.4)}c(l,d-2,m,a,d-.4,_-3);let R=Math.max(p,Ie.d);for(let v of[l-.6,a-1])c(v,R,m,v+1.6,d-.4,_-2.6)}let h=In.y,u=sl.levels[0][2],f=u+sl.skirting;for(let[p,d]of[[l,698],[798.5,a]])c(p,h,u,d,h+1.8,f);c(l,h+1.8,u,l+1.8,Ie.d,f),c(a-1.8,h+1.8,u,a,Ie.d,f)}function Cm(i,t){let e=41,n=()=>(e=e*16807%2147483647)/2147483647,s=4,[r,o]=Jn.x,l=o-r,a=Xe(1024,s*256,(m,g)=>{for(let y=0;y<s;y++){let R=y*256;m.fillStyle=["#8f5a49","#895546","#94604e","#8c5848"][y],m.fillRect(0,R,g,256);for(let v=0;v<260;v++)m.globalAlpha=.05+n()*.12,m.fillStyle=n()<.5?"#5d372c":"#b98672",m.fillRect(n()*g,R+n()*256,30+n()*160,1+n()*2);m.globalAlpha=1;for(let v=0;v<17;v++){let A=R+11+v*6.3;m.fillStyle="#4a2a21",m.fillRect(0,A,g,2.6),m.fillStyle="rgba(214,166,146,.35)",m.fillRect(0,A+2.6,g,.9)}m.fillStyle="#24130e",m.fillRect(0,R,g,10),m.fillRect(0,R+118,g,12)}});a.wrapS=Cn,a.anisotropy=16;let c=t.apply(new le({map:a,roughness:.8})),h=t.apply(new le({color:1907224,roughness:1})),u=[],f=(m,g,y,R,v,A,S=.3)=>{let x=R-m,M=v-g,j=A-y,b=new vs(x,j,M,2,S),{position:C,normal:H,uv:F}=b.attributes,k=Math.floor(n()*s),P=n();for(let I=0;I<C.count;I++){let N=M>5&&x>5,T=(N?H.getY(I)>.9:Math.abs(H.getY(I))<.5)?.02+(N?C.getZ(I)/M+.5:C.getY(I)/j+.5)*.46:.6+(C.getY(I)/j+.5)*.3;F.setXY(I,(x>M?C.getX(I):C.getZ(I))/200+P,1-(k+T)/s)}u.push(b.translate((m+R)/2,(y+A)/2,(g+v)/2))};qf.forEach(([m,g])=>f(r,m,Jn.top-Jn.thick,o,g,Jn.top));let p=qf.at(-1)[0],d=Jn.gap,_=Jn.thick;f(r-d-_,p-d-_,or,o+d+_,p-d,Jn.top);for(let m of[r-d-_,o+d])f(m,p-d,or,m+_,-.2,Jn.top);i(Gi(u),c),i(new Ce(l+2*d,1,d-p),h).position.set((r+o)/2,Jn.top-_-3,(p-d)/2)}function Pm(i,t){let e=[...i,...t],n=(d,_)=>[...new Set(e.flatMap(m=>[m[d],m[_]]))].sort((m,g)=>m-g),s=n("x0","x1"),r=n("y0","y1"),o=n("z0","z1"),l=s.length-1,a=r.length-1,c=o.length-1,h=new Array(l*a*c).fill(null),u=(d,_,m)=>d<0||_<0||m<0||d>=l||_>=a||m>=c?null:h[d+l*(_+a*m)],f=(d,_)=>{let m=s.indexOf(d.x0),g=s.indexOf(d.x1),y=r.indexOf(d.y0),R=r.indexOf(d.y1),v=o.indexOf(d.z0),A=o.indexOf(d.z1);for(let S=v;S<A;S++)for(let x=y;x<R;x++)for(let M=m;M<g;M++)h[M+l*(x+a*S)]=_};i.forEach(d=>f(d,d.tag)),t.forEach(d=>f(d,null));let p=[];for(let d=0;d<c;d++)for(let _=0;_<a;_++)for(let m=0;m<l;m++){let g=u(m,_,d);if(g===null)continue;let[y,R,v,A,S,x]=[s[m],s[m+1],r[_],r[_+1],o[d],o[d+1]],M=(j,b)=>{u(m+j[0],_+j[1],d+j[2])===null&&p.push({tag:g,dir:j,pts:b})};M([1,0,0],[[R,v,S],[R,A,S],[R,A,x],[R,v,x]]),M([-1,0,0],[[y,A,S],[y,v,S],[y,v,x],[y,A,x]]),M([0,1,0],[[R,A,S],[y,A,S],[y,A,x],[R,A,x]]),M([0,-1,0],[[y,v,S],[R,v,S],[R,v,x],[y,v,x]]),M([0,0,1],[[y,v,x],[R,v,x],[R,A,x],[y,A,x]]),M([0,0,-1],[[y,A,S],[R,A,S],[R,v,S],[y,v,S]])}return p}var cl=([i,t,e,n],s,r,o)=>({x0:i,y0:t,x1:e,y1:n,z0:s,z1:r,tag:o});function ed(i){let t=[[0,0,1316,862],[0,862,383.5,Ie.d],[383.5,862,932.5,894],[932.5,862,1316,Ie.d]],e=[...O0.map(([s,r,o,l,a])=>cl([s,r,o,l],or,a,"deck")),...t.map(s=>cl(s,or,0,"wall")),...kh.map(s=>cl(s,0,i,"wall"))],n=[...Lr.map(s=>cl(s,0,wn,null)),...Qn.map(s=>cl(s.rect,s.z0,s.z1,null))];return Pm(e,n)}var{over:Xn,soffit:gi}=mi,ei=Ie.w,qn=Ie.d,Bo=[...Nr,...F0],Qh=Bo.length,Im=([i,t,e])=>new oe().setRGB(i/255,t/255,e/255,de);function Lm(i){i.updateWorldMatrix(!0,!1);let t={uOutside:{value:0},uPlanInv:{value:i.matrixWorld.clone().invert()},uLampPos:{value:Bo.map(n=>new ot(n.x,gi,n.y))},uLampCol:{value:Bo.map(()=>new oe(0,0,0))},uIcicles:{value:0},uSconcePos:{value:ts.map(n=>new ot(n.x,n.top-7.5,n.y+n.dir*16))},uSconceCol:{value:ts.map(()=>new oe(0,0,0))}};return{uniforms:t,apply:n=>(n.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uPlanInv; varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <project_vertex>",`#include <project_vertex>
          mat4 toPlan = uPlanInv * modelMatrix;
          vPlan = (toPlan * vec4(transformed, 1.0)).xyz; vPlanN = mat3(toPlan) * objectNormal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uOutside, uIcicles; uniform vec3 uLampPos[${Qh}]; uniform vec3 uLampCol[${Qh}];
          uniform vec3 uSconcePos[${ts.length}]; uniform vec3 uSconceCol[${ts.length}];
          varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          bool inRecess = vPlan.x > ${(In.x0-1).toFixed(1)} && vPlan.x < ${(In.x1+1).toFixed(1)} && vPlan.z > ${(In.y-20).toFixed(1)};
          bool outer = vPlan.x < 20.0 || vPlan.x > ${(ei-20).toFixed(1)} || vPlan.z < 20.0 || vPlan.z > ${(qn-20).toFixed(1)} || inRecess;
          if (uOutside > 0.5 && outer && vPlan.y < ${gi.toFixed(1)}) {
            vec3 n = normalize(vPlanN), sum = vec3(0.0);
            for (int i = 0; i < ${Qh}; i++) {
              vec3 l = uLampPos[i] - vPlan; float d = length(l) + 0.001; l /= d;
              sum += uLampCol[i] * smoothstep(0.70, 0.97, l.y) * max(dot(n, l), 0.0) / (d + 25.0);
            }
            sum *= n.y > 0.5 ? 0.4 : 1.0;          // posadzka tarasu i ganku
            sum += vec3(0.62, 0.8, 1.0) * uIcicles * smoothstep(${(gi-173).toFixed(1)}, ${(gi-8).toFixed(1)}, vPlan.y) * (1.0 - abs(n.y));
            totalEmissiveRadiance += diffuseColor.rgb * sum;
          }
          // kinkiety: miękka plama na ścianie i na deskach przed nią, widoczna też w widoku wnętrza
          if (outer && vPlan.y < ${gi.toFixed(1)}) {
            vec3 n = normalize(vPlanN);
            for (int i = 0; i < ${ts.length}; i++) {
              vec3 l = uSconcePos[i] - vPlan; float d = length(l) + 0.001;
              totalEmissiveRadiance += diffuseColor.rgb * uSconceCol[i] * max(dot(n, l / d), 0.0) / (d + 25.0) / (1.0 + d * d / 32000.0);
            }
          }`)},n.customProgramCacheKey=()=>"wash",n)}}function Dm({wash:i,oak:t,wallHeight:e}){let n=new be,s=(O,T,G=!0)=>{let $=new He(O,T);return $.castShadow=$.receiveShadow=G,n.add($),$},r=(O,T,G)=>{let $=document.createElement("canvas");$.width=O,$.height=T,G($.getContext("2d"));let E=new zn($);return E.colorSpace=de,E.wrapS=E.wrapT=Cn,E.anisotropy=16,E},o=new le({color:3488320,roughness:.6}),l=Math.max(mi.fascia,e-25),a=Math.tan(Tn.degToRad(mi.pitch)),c=Xn+6,h=qn/2+c,u=l-6*a+1,f=u+h*a,p=[-c,u,-c],d=[ei+c,u,-c],_=[ei+c,u,qn+c],m=[-c,u,qn+c],g=[-c+h,f,qn/2],y=[ei+c-h,f,qn/2];{let O=r(512,512,mt=>{let pt=11,vt=()=>(pt=pt*16807%2147483647)/2147483647;for(let ut=0;ut<4;ut++)for(let X=0;X<4;X++){let q=X*128,B=ut*128,V=(vt()-.5)*7,nt=mt.createLinearGradient(q,0,q+128,0);for(let[J,ct]of[[0,34],[.12,44],[.38,72],[.62,60],[.88,42],[1,32]])nt.addColorStop(J,`rgb(${ct+V},${ct+4+V},${ct+10+V})`);mt.fillStyle=nt,mt.fillRect(q,B,128,128);let Z=mt.createLinearGradient(0,B,0,B+128);Z.addColorStop(0,"rgba(0,0,0,.55)"),Z.addColorStop(.16,"rgba(0,0,0,.08)"),Z.addColorStop(.85,"rgba(255,255,255,.03)"),Z.addColorStop(1,"rgba(255,255,255,.14)"),mt.fillStyle=Z,mt.fillRect(q,B,128,128)}}),T=[],G=[],$=Math.cos(Tn.degToRad(mi.pitch)),E=(mt,pt,vt)=>{for(let ut=1;ut<mt.length-1;ut++)for(let X of[mt[0],mt[ut],mt[ut+1]])T.push(...X),G.push(pt(X)/120,vt(X)/$/140)};E([m,_,y,g],mt=>mt[0],mt=>qn+c-mt[2]),E([d,p,g,y],mt=>mt[0],mt=>mt[2]+c),E([p,m,g],mt=>mt[2],mt=>mt[0]+c),E([_,d,y],mt=>mt[2],mt=>ei+c-mt[0]);let L=new Be;L.setAttribute("position",new ue(T,3)),L.setAttribute("uv",new ue(G,2)),L.computeVertexNormals(),s(L,new le({map:O,roughness:.6,side:Se,shadowSide:Se}));for(let[mt,pt]of[[g,y],[p,g],[m,g],[d,y],[_,y]]){let vt=new ot(...mt),ut=new ot(...pt),X=vt.distanceTo(ut),q=s(new Er(8,X,4,12),o);q.position.copy(vt).add(ut).multiplyScalar(.5),q.quaternion.setFromUnitVectors(new ot(0,1,0),ut.sub(vt).normalize())}let[U,W,z,Y]=mi.chimney,tt=Math.max(mi.chimneyTop,f+15),ht=(mt,pt,vt,ut)=>s(new Ce(z-U+mt,pt,Y-W+mt),ut).position.set((U+z)/2,vt,(W+Y)/2);ht(0,200,tt-106,o),ht(8,6,tt-3,o)}let R=(O,T)=>{let G=new O;return G.moveTo(-T,-T),G.lineTo(ei+T,-T),G.lineTo(ei+T,qn+T),G.lineTo(-T,qn+T),G.closePath(),G};{let O=R(_e,Xn+2);O.holes.push(R(Mn,Xn-.5)),s(new Ne(O,{depth:l-gi+1,bevelEnabled:!1}).rotateX(Math.PI/2),o).position.y=l}{let O=r(500,512,E=>{for(let L=0;L<5;L++)E.drawImage(t,L*37,0,100,256,L*100,0,100,512),E.fillStyle="rgba(60,32,8,.75)",E.fillRect(L*100,0,5,512),E.fillStyle="rgba(255,225,170,.25)",E.fillRect(L*100+5,0,3,512)}),T=new le({map:O,roughness:.6}),G=(E,L)=>{let U=new ki(new _e(E.map(Y=>new It(...Y)))).rotateX(Math.PI/2),W=U.attributes.position,z=U.attributes.uv;for(let Y=0;Y<W.count;Y++){let tt=W.getX(Y),ht=W.getZ(Y);z.setXY(Y,(L?ht:tt)/50,(L?tt:ht)/200)}s(U,T).position.y=gi};G([[-Xn,-Xn],[ei+Xn,-Xn],[ei,0],[0,0]],!0),G([[0,qn],[In.x0,qn],[In.x0,In.y],[In.x1,In.y],[In.x1,qn],[ei,qn],[ei+Xn,qn+Xn],[-Xn,qn+Xn]],!0),G([[-Xn,-Xn],[0,0],[0,qn],[-Xn,qn+Xn]],!1),G([[ei,0],[ei+Xn,-Xn],[ei+Xn,qn+Xn],[ei,qn]],!1),s(new ke(ei-8,In.y-8).rotateX(Math.PI/2),new le({color:16052974,roughness:1}),!1).position.set(ei/2,e-1.5,In.y/2)}let v=new oe(10131600),A=new oi(new ye(1,1,1,20),new hn,Qh),S=new oi(new ye(6,6,1,24),o,Nr.length),x=new Fe;Bo.forEach((O,T)=>{let G=T<Nr.length?4.4:2.4;A.setMatrixAt(T,x.makeScale(G,1.6,G).setPosition(O.x,gi-.6,O.y)),A.setColorAt(T,v),T<Nr.length&&S.setMatrixAt(T,x.makeTranslation(O.x,gi-.4,O.y))}),A.frustumCulled=S.frustumCulled=!1,n.add(A,S);let M=r(64,64,O=>{let T=O.createRadialGradient(32,32,0,32,32,32);T.addColorStop(0,"rgba(255,255,255,1)"),T.addColorStop(.18,"rgba(255,255,255,.75)"),T.addColorStop(.45,"rgba(255,255,255,.16)"),T.addColorStop(1,"rgba(255,255,255,0)"),O.fillStyle=T,O.fillRect(0,0,64,64)}),j=1/Math.tan(Tn.degToRad(12)),b=(O,T,G)=>{let $=new Be().setAttribute("position",new ue(O.flat(),3));G&&$.setAttribute("color",new ue(new Float32Array(O.length*3),3));let E=new Sr($,new Zs({map:M,size:T*j,vertexColors:!!G,color:G?16777215:14281215,transparent:!0,depthWrite:!1,blending:ds}));return E.renderOrder=5,E},C=b(Bo.map(O=>[O.x,gi-3,O.y]),26,!0);n.add(C);let H=new be,F=new be;{let O=5,T=()=>(O=O*16807%2147483647)/2147483647,G=[],$=[],E=[];Gh.forEach((L,U)=>{let W=Gh[(U+1)%Gh.length];G.push(L.x,gi,L.y,W.x,gi,W.y,L.x,gi,L.y,L.x,gi-L.len,L.y);for(let z=5;z<=L.len;z+=5.5)(T()<.1?E:$).push([L.x+T()*2-1,gi-z,L.y+T()*2-1])}),H.add(new ya(new Be().setAttribute("position",new ue(G,3)),new wo({color:12897492,transparent:!0,opacity:.55}))),F.add(b($,7),b(E,17)),H.add(F),n.add(H)}let k=(O,T,G,$)=>{A.setColorAt(O,T?G.clone().lerp(new oe(1,1,1),.55):v),i.uniforms.uLampCol.value[O].copy(G).multiplyScalar(T?$:0);let E=T?G:new oe(0,0,0);C.geometry.attributes.color.setXYZ(O,E.r,E.g,E.b)},P=()=>{A.instanceColor.needsUpdate=!0,C.geometry.attributes.color.needsUpdate=!0},I={season:!1,sople:!1},N=()=>{H.visible=I.season,F.visible=I.sople,i.uniforms.uIcicles.value=I.season&&I.sople?.18:0};return N(),{group:n,set(O,T,G=[255,214,165],$=1){if(O==="sople"){I.sople=T,N();return}Bo.forEach((E,L)=>{let U=L<Nr.length;(U?E.group!==O:O!=="led_front")||k(L,T,Im(G),(U?190:260)*(.25+.75*$))}),P()},setLeds(O){O.forEach((T,G)=>k(Nr.length+G,Math.max(...T)>6,Im(T),260)),P()},setSeason(O){I.season=O,N()}}}function nd(i,t,e=30){let n=null,s=e;for(let{id:r,rect:[o,l,a,c]}of bi){let h=Math.hypot(Math.max(o-i,0,i-a),Math.max(l-t,0,t-c));h<s&&(s=h,n=r)}return n}var Nm=["salon","jadalnia","kuchnia","przedpokoj"];function tu(i){let{rect:t}=bi.find(n=>n.id===i),e=[0,1,2,3].map(n=>{let s=n%2,r=1-s,o=n<2?-1:1,l=bi.filter(c=>c.id!==i&&c.rect[r]<t[r+2]&&c.rect[r+2]>t[r]).map(c=>o*(c.rect[(n+2)%4]-t[n])).filter(c=>c>=0),a=o<0?t[n]:(s?Ie.d:Ie.w)-t[n];return Math.abs(Math.min(32,a,...l))});return{rect:t,walls:e}}function Um(i,t,e,n,s){let r=0,o=1/0,l=null;for(let[a,c,h,u,f]of[[0,e[0],e[2],0,2],[1,e[1],e[3],1,3],[2,0,s,null,null]]){if(Math.abs(t[a])<1e-9){if(i[a]<c||i[a]>h)return!1;continue}let p=t[a]>0,d=((p?c:h)-i[a])/t[a],_=((p?h:c)-i[a])/t[a];r=Math.max(r,d),_<o&&(o=_,l=p?f:u)}return r<o&&(l===null||!n[l])}var hl=1100,Om=`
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
  }`;function Fm({renderer:i,scene:t,camera:e,wallHeight:n,overlays:s}){let r={tColor:{value:null},tGeo:{value:null},tInk:{value:null},px:{value:new It},u:{value:1},uDist:{value:0},uCm:{value:1},uEye:{value:e.matrixWorld},uTan:{value:new It},uTop:{value:n}},o=R=>new ai({uniforms:r,vertexShader:Fb,fragmentShader:R,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=o(Bb),a=o(kb),c=new He(new ke(2,2),l);c.frustumCulled=!1;let h=new Ps;h.add(c);let u={minFilter:fn,magFilter:fn},f=new ri(1,1,u),p=new ri(1,1,{minFilter:ms,generateMipmaps:!0,depthBuffer:!1});r.tGeo.value=f.texture,r.tInk.value=p.texture;let d=new La({side:Se,blending:Os});d.onBeforeCompile=R=>{R.uniforms.uDist=r.uDist,R.fragmentShader=`uniform float uDist;
${R.fragmentShader.replace(/}\s*$/,`
      float q = clamp(((1. / gl_FragCoord.w - uDist) / ${hl}. + 1.) * .5, 0., .997) * 255.;
      gl_FragColor = vec4(normalize(normal).xy * .5 + .5, floor(q) / 255., fract(q)); }`)}`};let _=new It,m=new oe,g=R=>R.transparent||R.colorWrite===!1,y=null;return{draw(R,{target:v,roofless:A,cm:S}){i.getDrawingBufferSize(_),(!y||y.image.width!==_.x||y.image.height!==_.y)&&(y?.dispose(),y=new _a(_.x,_.y),Object.assign(y,{magFilter:bn,minFilter:ms,generateMipmaps:!0}),r.tColor.value=y,f.setSize(_.x,_.y),p.setSize(_.x,_.y),r.px.value.set(1/_.x,1/_.y));let x=s.map(C=>C.visible);s.forEach(C=>{C.visible=!1}),R(),i.copyFramebufferToTexture(y),r.uDist.value=e.position.distanceTo(v),r.u.value=Math.max(.55,Math.min(_.x,_.y)/1500),r.uCm.value=S(_.y),r.uTan.value.set(e.aspect,1).multiplyScalar(Math.tan(Tn.degToRad(e.fov/2))),r.uTop.value=A?n:1e5;let M=[],j=i.shadowMap.autoUpdate,b=i.getClearAlpha();i.getClearColor(m),t.traverse(C=>{C.visible&&(C.isSprite||C.isPoints||C.isLine||C.isMesh&&[].concat(C.material).some(g))&&(M.push(C),C.visible=!1)}),i.shadowMap.autoUpdate=!1,i.setRenderTarget(f),i.setClearColor(16777215,1),R(d),i.setClearColor(m,b),M.forEach(C=>{C.visible=!0}),c.material=l,i.setRenderTarget(p),i.render(h,e),c.material=a,i.setRenderTarget(null),i.render(h,e),s.forEach((C,H)=>{C.visible=x[H]}),x.some(Boolean)&&(i.autoClear=!1,e.layers.set(2),s.forEach(C=>C.layers.set(2)),i.render(t,e),s.forEach(C=>C.layers.set(0)),e.layers.set(0),i.autoClear=!0),i.shadowMap.autoUpdate=j},dispose(){y?.dispose(),f.dispose(),p.dispose(),l.dispose(),a.dispose(),d.dispose(),c.geometry.dispose()}}}var ur=ot,Bm=["pasek_salon","pasek_rtv","choinka","domki","jadalnia_2","jadalnia_1","kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"];for(let i of["clipping_planes_pars_vertex","clipping_planes_pars_fragment"])Le[i]=Le[i].replace(/(?<!centroid )varying vec3 vClipPosition/,"centroid varying vec3 vClipPosition");async function km(i){let t=await new Na().loadAsync(i);return t.colorSpace=de,t.anisotropy=16,t}function zm(i,t){let{wallHeight:e,elevation:n,azimuth:s,labels:r,names:o={},mirror:l,interactive:a,onTap:c,onZoom:h,orientation:u}=t,f=new Lh({antialias:!0,alpha:!0});f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.shadowMap.enabled=!0,f.shadowMap.type=Ar,i.appendChild(f.domElement),f.domElement.style.display="block";let p=new Ps,d=new be;d.position.set(-Ie.w/2,0,-Ie.d/2);let _=new be;_.add(d),l&&(_.scale.x=-1),p.add(_);let m=Lm(d),g={},y={eye:(it,_t)=>Math.min(1,1/((g[it]??1)+_t))},R=new Map,v=(it,_t={})=>{let Mt=it+JSON.stringify(_t);return R.has(Mt)||R.set(Mt,new le({color:it,roughness:.8,..._t})),R.get(Mt)},A=(it,_t,Mt=!0)=>{let At=new He(it,_t);return At.castShadow=At.receiveShadow=Mt,d.add(At),At};{let it=[],_t=[],Mt=[],At=new oe;for(let{tag:Xt,dir:Rt,pts:Ft}of ed(e)){let Pt=Math.max(...Ft.map(Jt=>Jt[2]));Xt==="deck"?At.set(Rt[2]>0?11117723:9209727):Rt[2]>0&&Pt===e?At.set(4014924):Pt===0&&Rt[2]>0?At.set(9402979):Pt<=0?At.set(10130570):At.set(15855336);let Vt=[Ft[0],Ft[3],Ft[2],Ft[1]];for(let Jt of[0,1,2,0,2,3])it.push(Vt[Jt][0],Vt[Jt][2],Vt[Jt][1]),_t.push(Rt[0],Rt[2],Rt[1]),Mt.push(At.r,At.g,At.b)}let Tt=new Be;Tt.setAttribute("position",new ue(it,3)),Tt.setAttribute("normal",new ue(_t,3)),Tt.setAttribute("color",new ue(Mt,3)),A(Tt,m.apply(new le({vertexColors:!0,roughness:.9})))}let S=it=>{let Tt=document.createElement("canvas");Tt.width=2*525,Tt.height=1750;let Xt=Tt.getContext("2d"),Rt=31,Ft=()=>(Rt=Rt*16807%2147483647)/2147483647;for(let Vt=0;Vt<10;Vt++)for(let Jt=0;Jt<2;Jt++){let ie=Jt*525,re=(9-Vt)*175;Xt.save(),Xt.beginPath(),Xt.rect(ie,re,525,175),Xt.clip(),Xt.fillStyle=it.base,Xt.fillRect(ie,re,525,175);for(let ae=0;ae<16;ae++){Xt.save(),Xt.translate(ie+Ft()*525,re+Ft()*175),Xt.scale(525*(.08+Ft()*.2),175*(.15+Ft()*.35));let xe=Xt.createRadialGradient(0,0,0,0,0,1),we=Ft()<.5?"120,114,108":"230,227,222";xe.addColorStop(0,`rgba(${we},.16)`),xe.addColorStop(1,`rgba(${we},0)`),Xt.fillStyle=xe,Xt.fillRect(-1,-1,2,2),Xt.restore()}if(it.waves==="all"||Vt>=4&&Vt<7)for(let ae=0;ae<9;ae++){let xe=re+(ae+.5)*175/9,we=3+Ft()*4,qe=Ft()*6;for(let[Ue,Qe]of[[0,"rgba(95,89,83,.28)"],[4,"rgba(255,253,248,.3)"]]){Xt.beginPath();for(let We=0;We<=525;We+=15)Xt.lineTo(ie+We,xe+Ue+Math.sin(We/60+qe)*we+Math.sin(We/23+qe*2)*1.5);Xt.strokeStyle=Qe,Xt.lineWidth=3,Xt.stroke()}}Xt.restore()}Xt.fillStyle=it.joint;for(let Vt=0;Vt<=10;Vt++)Xt.fillRect(0,Vt*175-2,2*525,4);for(let Vt=0;Vt<=2;Vt++)Xt.fillRect(Vt*525-2,0,4,1750);let Pt=new zn(Tt);return Pt.colorSpace=de,Pt.wrapS=Pt.wrapT=Cn,Pt.anisotropy=8,Pt},x=it=>new le({map:S(it),roughness:.45,side:Se}),M=x({base:"#dedbd6",joint:"#6f6962"}),j=x({base:"#aba7a2",joint:"#7c7771",waves:"all"}),b=({room:it,n:_t,at:Mt,span:[At,Tt],joint:Xt,door:Rt,z:[Ft,Pt]=[0,e-.2],zJoint:Vt=0},Jt)=>{let ie=_t==="n"||_t==="s",re=_t==="s"||_t==="e"?1:-1,ae=Rt?[[Rt[1],Ft],[Tt,Ft],[Tt,Pt],[At,Pt],[At,wn],[Rt[1],wn]]:[[At,Ft],[Tt,Ft],[Tt,Pt],[At,Pt]],xe=new ki(new _e(ae.map(([Te,rn])=>new It(Te,rn)))),{position:we,uv:qe,normal:Ue}=xe.attributes,Qe=Mt+re*.4;for(let Te=0;Te<we.count;Te++){let rn=we.getX(Te),ze=we.getY(Te);qe.setXY(Te,(rn-Xt)/150,(ze-Vt)/250),ie?(we.setXYZ(Te,rn,ze,Qe),Ue.setXYZ(Te,0,0,re)):(we.setXYZ(Te,Qe,ze,rn),Ue.setXYZ(Te,re,0,0))}let We=A(xe,Jt,!1);return We.receiveShadow=!0,We.userData.tap=["surface",it],{m:We,wall:[ie?1:0,Mt]}};for(let it of N0){let{m:_t,wall:Mt}=b(it,M);_t.userData.wall=Mt}let C=[M,j];{let{room:it,rect:[_t,Mt,At,Tt],h:Xt}=nl,Rt=A(new Ce(At-_t,Xt,Tt-Mt),v(10131089));Rt.position.set((_t+At)/2,Xt/2,(Mt+Tt)/2),Rt.userData.tap=["surface",it],b({room:it,n:"w",at:_t,span:[Mt,Tt],joint:Tt-75,z:[0,Xt],zJoint:Xt},j),b({room:it,n:"s",at:Tt,span:[_t,At],joint:_t,z:[0,Xt],zJoint:Xt},j);let Ft=j.clone();Ft.color.setScalar(.8);let Pt=new ke(At-_t,Tt-Mt).rotateX(-Math.PI/2).translate((_t+At)/2,Xt+.1,(Mt+Tt)/2);for(let ie=0,re=Pt.attributes.position;ie<re.count;ie++)Pt.attributes.uv.setXY(ie,(re.getZ(ie)-(Tt-75))/150,(re.getX(ie)-_t+3)/250);C.push(Ft);let Vt=A(Pt,Ft,!1);Vt.receiveShadow=!0,Vt.userData.tap=["surface",it],A(new Ce(1.2,1.2,Tt-Mt),new le({color:14210252,roughness:.35,metalness:.3})).position.set(_t,Xt,(Mt+Tt)/2)}let H=k0({root:d,mat:v,wallHeight:e,ambient:y,surfaces:C}),F={gres:{seed:41,tones:["#a8a29e","#a19b97","#aea9a5","#9b9591","#a6a19e"],dark:"98,90,85",light:"205,201,197",grain:["#776d66","#dbd6d0"],knots:.25,joint:"#2c2322",jointPx:6},panel:{seed:97,tones:["#c1bfbb","#bab8b5","#c8c6c2","#b5b3b0","#bebcb8"],dark:"112,111,111",light:"224,224,222",grain:["#86837f","#e5e3df"],fine:380,knots:.55,joint:"#3b3a3b",jointPx:4}},k=240,P=(it,_t)=>{let At=2048/k,Tt=document.createElement("canvas");Tt.width=Tt.height=2048;let Xt=Tt.getContext("2d"),Rt=it.seed,Ft=()=>(Rt=Rt*16807%2147483647)/2147483647,Pt=20*At,Vt=120*At,Jt=it.tones,ie=document.createElement("canvas");ie.width=Math.ceil(Pt),ie.height=Math.ceil(Vt);let re=ie.getContext("2d");for(let ae=0;ae<12;ae++)for(let xe=0;xe<2;xe++){re.globalAlpha=1,re.fillStyle=Jt[Math.floor(Ft()*Jt.length)],re.fillRect(0,0,Pt,Vt);for(let qe=0;qe<(_t?0:9);qe++){let Ue=Ft()*Pt,Qe=Ft()*Vt,We=Pt*(.08+Ft()*.2),Te=Vt*(.12+Ft()*.3);re.save(),re.translate(Ue,Qe),re.scale(We,Te);let rn=re.createRadialGradient(0,0,0,0,0,1),ze=Ft()<.62;rn.addColorStop(0,`rgba(${ze?it.dark:it.light},.22)`),rn.addColorStop(1,`rgba(${ze?it.dark:it.light},0)`),re.fillStyle=rn,re.fillRect(-1,-1,2,2),re.restore()}for(let qe=0;qe<(_t?0:it.fine||170);qe++){let Ue=Ft()*Pt,Qe=Ft()*Vt,We=Vt*(.05+Ft()*.3),Te=Ft()*6-3;re.globalAlpha=.08+Ft()*.18,re.strokeStyle=it.grain[Ft()<.7?0:1],re.lineWidth=.6+Ft()*1.1,re.beginPath(),re.moveTo(Ue,Qe),re.quadraticCurveTo(Ue+Te,Qe+We/2,Ue,Qe+We),re.stroke()}if(!_t&&Ft()<it.knots){let qe=Pt*(.25+Ft()*.5),Ue=Vt*(.1+Ft()*.8);for(let Qe=4;Qe>0;Qe--)re.globalAlpha=.08,re.fillStyle="#5d524b",re.beginPath(),re.ellipse(qe,Ue,Qe*2.2,Qe*5,0,0,7),re.fill()}let we=(ae%2*40+xe*120)*At;for(let qe of[we,we-2048])Xt.drawImage(ie,ae*Pt,qe),Xt.fillStyle=it.joint,Xt.fillRect(ae*Pt,qe-it.jointPx/2,Pt,it.jointPx)}Xt.fillStyle=it.joint;for(let ae=0;ae<=12;ae++)Xt.fillRect(ae*Pt-it.jointPx/2,0,it.jointPx,2048);return Tt},I={marmur:{seed:23,origin:[804,852],base:["#e9e5e0","#e6e2dd","#ebe8e3"],joint:"#6b645c",jointPx:5},beton:{seed:61,origin:[600,804],base:["#b4afa9","#b1aca6","#b7b2ac"],joint:"#4d4843",jointPx:5},jasny:{seed:13,origin:[152,312],base:["#d8d2c9","#d5cfc6","#dbd5cc"],joint:"#5a5048",jointPx:5},bialy:{seed:7,origin:[872,675.5],base:["#e8e5e0"],joint:"#4a3a30",jointPx:5}},N=(it,_t,Mt)=>{let Xt=document.createElement("canvas");Xt.width=Xt.height=2048;let Rt=Xt.getContext("2d"),Ft=_t.seed,Pt=()=>(Ft=Ft*16807%2147483647)/2147483647,Vt=(ie,re,ae,xe,we,qe)=>{Rt.save(),Rt.translate(ie,re),Rt.scale(ae,xe);let Ue=Rt.createRadialGradient(0,0,0,0,0,1);Ue.addColorStop(0,`rgba(${we},${qe})`),Ue.addColorStop(1,`rgba(${we},0)`),Rt.fillStyle=Ue,Rt.fillRect(-1,-1,2,2),Rt.restore()},Jt=(ie,re,ae,xe,we)=>{let qe=ae,Ue=[],Qe=[],We=Math.ceil(xe/9);for(let Te=0;Te<=We;Te++){let rn=Math.sin(Math.PI*Te/We),ze=we*rn*(.35+Pt()*.65)+.6;ae+=(Pt()-.5)*.7+(qe-ae)*.25,ie+=Math.cos(ae)*9,re+=Math.sin(ae)*9;let yn=-Math.sin(ae),_n=Math.cos(ae);Ue.push([ie+yn*ze,re+_n*ze]),Qe.unshift([ie-yn*ze*.6,re-_n*ze*.6])}Rt.beginPath(),[...Ue,...Qe].forEach(([Te,rn],ze)=>ze?Rt.lineTo(Te,rn):Rt.moveTo(Te,rn)),Rt.closePath(),Rt.fillStyle="rgba(168,154,142,.55)",Rt.fill(),Rt.beginPath(),Ue.forEach(([Te,rn],ze)=>ze?Rt.lineTo(Te,rn):Rt.moveTo(Te,rn)),Rt.strokeStyle="rgba(128,108,94,.6)",Rt.lineWidth=1.8,Rt.stroke()};for(let ie=0;ie<4;ie++)for(let re=0;re<4;re++){let ae=ie*512,xe=re*512;if(Rt.save(),Rt.beginPath(),Rt.rect(ae,xe,512,512),Rt.clip(),Rt.fillStyle=_t.base[Math.floor(Pt()*_t.base.length)],Rt.fillRect(ae,xe,512,512),!Mt){if(it==="marmur"){let we=(Pt()<.7?.95:2.2)+(Pt()-.5)*.4;Jt(ae+Pt()*512*.45,xe-10,we,512*(.8+Pt()*.6),13),Pt()<.75&&Jt(ae+Pt()*512,xe+Pt()*512*.4,we+.3,512*(.4+Pt()*.5),7);for(let qe=0;qe<2;qe++)Jt(ae+Pt()*512,xe+Pt()*512,we-.8+Pt(),512*(.2+Pt()*.4),1.5)}else if(it==="beton"){for(let we=0;we<26;we++)Vt(ae+Pt()*512,xe+Pt()*512,512*(.08+Pt()*.25),512*(.06+Pt()*.18),Pt()<.5?"128,119,110":"214,208,199",.09);Rt.fillStyle="rgba(96,88,80,.22)";for(let we=0;we<160;we++)Rt.fillRect(ae+Pt()*512,xe+Pt()*512,1.5,1.5)}}Rt.restore()}Rt.fillStyle=_t.joint;for(let ie=0;ie<=4;ie++)Rt.fillRect(ie*512-_t.jointPx/2,0,_t.jointPx,2048),Rt.fillRect(0,ie*512-_t.jointPx/2,2048,_t.jointPx);return Xt},O=(it,_t)=>F[it]?P(F[it],_t):N(it,I[it],_t),T=it=>{let _t=new zn(O(it));return _t.colorSpace=de,_t.wrapS=_t.wrapT=Cn,_t.anisotropy=8,_t},G=Object.fromEntries([...Object.keys(F),...Object.keys(I)].map(it=>[it,T(it)])),$=new Map;for(let it of bi){let[_t,Mt,At,Tt]=it.rect,Rt=[it.poly||[[_t,Mt],[At,Mt],[At,Tt],[_t,Tt]],...(it.progi||[]).map(([we,qe,Ue,Qe])=>[[we,qe],[Ue,qe],[Ue,Qe],[we,Qe]])],Ft=new ki(Rt.map(we=>new _e(we.map(([qe,Ue])=>new It(qe,-Ue))))).rotateX(-Math.PI/2),Pt=Ft.attributes.uv,Vt=Ft.attributes.position,Jt=k,[ie,re]=I[it.floor]?.origin||[0,0];for(let we=0;we<Pt.count;we++)Pt.setXY(we,(Vt.getX(we)-ie)/Jt,(Vt.getZ(we)-re)/Jt);let ae=new le({map:G[it.floor],roughness:.85}),xe=A(Ft,ae,!1);xe.receiveShadow=!0,xe.position.y=.3,xe.userData.tap=["surface",it.id],$.set(it.id,xe),it.id==="wc"&&C.push(xe.material),r&&d.add(ut(o[it.id]||it.name,...it.label||[(_t+At)/2,(Mt+Tt)/2]))}let E=G0({root:d,mat:v,wallHeight:e,ambient:y,floor:$.get("sypialnia").material}),L=X0({root:d,mat:v,wallHeight:e,ambient:y,floor:$.get("pokoj_pn").material}),U=q0({root:d,mat:v,wallHeight:e,ambient:y,floor:$.get("pokoj_pd").material}),W=Y0({root:d,mat:v,wallHeight:e,ambient:y,floor:$.get("lazienka").material}),z=$0({root:d,mat:v,wallHeight:e,ambient:y,floor:$.get("wiatrolap").material}),Y=Z0({root:d,mat:v,wallHeight:e,ambient:y,floor:$.get("garderoba").material}),tt=j0({root:d,mat:v,wallHeight:e,floor:$.get("spizarnia").material}),ht=tm({root:d,mat:v,wallHeight:e,floor:$.get("kotlownia").material}),mt=um({root:d,mat:v,wallHeight:e,ambient:y,floors:["salon","jadalnia","kuchnia","przedpokoj"].map(it=>$.get(it).material)});Am(A,m),Cm(A,m);let pt=gm(d,m),vt=()=>{H.refreshShadows(),E.refreshShadows(),L.refreshShadows(),U.refreshShadows(),W.refreshShadows(),z.refreshShadows(),Y.refreshShadows(),mt.refreshShadows()};function ut(it,_t,Mt){let At=document.createElement("canvas"),Tt=At.getContext("2d"),Xt="600 40px system-ui, sans-serif";Tt.font=Xt,At.width=Math.ceil(Tt.measureText(it).width)+36,At.height=60,Tt.font=Xt,Tt.fillStyle="rgba(25,30,38,.72)",Tt.beginPath(),Tt.roundRect(0,0,At.width,60,30),Tt.fill(),Tt.fillStyle="#fff",Tt.textAlign="center",Tt.textBaseline="middle",Tt.fillText(it,At.width/2,32);let Rt=new zn(At);Rt.colorSpace=de;let Ft=new xa(new bo({map:Rt,depthTest:!1}));return Ft.position.set(_t,e,Mt),Ft.scale.set(At.width*.42,At.height*.42,1),Ft.renderOrder=10,Ft}let X=(it,_t)=>{let Mt=document.createElement("canvas");Mt.width=Mt.height=256;let At=Mt.getContext("2d");At.fillStyle=it,At.fillRect(0,0,256,256);let Tt=7,Xt=()=>(Tt=Tt*16807%2147483647)/2147483647;for(let Rt=0;Rt<90;Rt++){let Ft=Xt()*256,Pt=.6+Xt()*2.2,Vt=Xt()*6-3;At.strokeStyle=_t[Rt%_t.length],At.lineWidth=Pt,At.globalAlpha=.25+Xt()*.5,At.beginPath(),At.moveTo(Ft,0),At.bezierCurveTo(Ft+Vt,80,Ft-Vt,170,Ft,256),At.stroke()}return Mt},q=[],B=(it,_t)=>{let Mt=new zn(it);return Mt.colorSpace=de,Mt.wrapS=Mt.wrapT=Cn,Mt.repeat.set(..._t),it===nt&&q.push(Mt),new le({map:Mt,roughness:.6})},V=X("#b57d35",["#8a5418","#d29c4e","#70420f"]),nt=(()=>{let _t=document.createElement("canvas");_t.width=_t.height=1024;let Mt=_t.getContext("2d");Mt.fillStyle="#d8d8d6",Mt.fillRect(0,0,1024,1024);let At=11,Tt=()=>(At=At*16807%2147483647)/2147483647,Xt=Rt=>{for(let Ft of[-1024,0,1024])Mt.save(),Mt.translate(Ft,0),Rt(),Mt.restore()};for(let Rt=0;Rt<46;Rt++){let Ft=Tt()*1024,Pt=14+Tt()*60,Vt=Tt()<.5,Jt=.12+Tt()*.2;Xt(()=>{let ie=Mt.createLinearGradient(Ft-Pt,0,Ft+Pt,0),re=Vt?"188,188,186":"236,236,234";ie.addColorStop(0,`rgba(${re},0)`),ie.addColorStop(.5,`rgba(${re},${Jt*2})`),ie.addColorStop(1,`rgba(${re},0)`),Mt.fillStyle=ie,Mt.fillRect(Ft-Pt,0,2*Pt,1024)})}for(let Rt=0;Rt<2600;Rt++){let Ft=Tt()*1024,Pt=Tt()*1024,Vt=60+Tt()*260,Jt=(Tt()-.35)*Vt*.09,ie=(Tt()-.5)*7,re=Tt();Mt.strokeStyle=re<.55?"rgb(182,182,180)":re<.6?"rgb(150,150,149)":"rgb(238,238,236)",Mt.globalAlpha=.1+Tt()*.22,Mt.lineWidth=.8+Tt()*1.4;for(let ae of[0,-1024])Xt(()=>{Mt.beginPath(),Mt.moveTo(Ft,Pt+ae),Mt.quadraticCurveTo(Ft+Jt/2+ie,Pt+ae+Vt/2,Ft+Jt,Pt+ae+Vt),Mt.stroke()})}Mt.strokeStyle="rgb(160,160,161)",Mt.lineWidth=1;for(let Rt=0;Rt<70;Rt++){let Ft=Tt()*1024,Pt=Tt()*1024,Vt=8+Tt()*22;for(let Jt=0;Jt<Vt;Jt++){let ie=Ft+(Tt()-.5)*20,re=(Pt+Jt*14+Tt()*10)%1024;Mt.globalAlpha=.12+Tt()*.2,Mt.beginPath(),Mt.moveTo(ie,re),Mt.lineTo(ie,re+4+Tt()*9),Mt.stroke()}}return _t})(),Z=m.apply(B(V,[1/90,1/90])),J=m.apply(B(V,[1,1])),ct=B(nt,[1/100,1/100]),yt=v(11842480,{metalness:.15,roughness:.4}),dt=(it,_t,Mt,At,Tt,Xt,Rt,Ft)=>{let Pt=new _e;Pt.moveTo(_t,0),Pt.lineTo(_t,wn),Pt.lineTo(Mt,wn),Pt.lineTo(Mt,0),Pt.lineTo(Tt,0),Pt.lineTo(Tt,wn-5),Pt.lineTo(At,wn-5),Pt.lineTo(At,0),Pt.closePath();let Vt=new Ne(Pt,{depth:Rt-Xt,bevelEnabled:!1}),Jt=A(Vt,Ft);it?Jt.position.z=Xt:(Jt.rotation.y=-Math.PI/2,Jt.position.x=Rt)},K=(it,_t,Mt,At,Tt,Xt,Rt)=>{let Ft=new _e,Pt=5,Vt=wn+Pt;Ft.moveTo(_t-Pt,0),Ft.lineTo(_t-Pt,Vt),Ft.lineTo(Mt+Pt,Vt),Ft.lineTo(Mt+Pt,0),Ft.lineTo(Tt,0),Ft.lineTo(Tt,wn-5),Ft.lineTo(At,wn-5),Ft.lineTo(At,0),Ft.closePath();let Jt=A(new Ne(Ft,{depth:1.2,bevelEnabled:!1}),ct),ie=Rt>0?Xt:Xt-1.2;Jt.userData.wall=[it?1:0,Xt],it?Jt.position.z=ie:(Jt.rotation.y=-Math.PI/2,Jt.position.x=ie+1.2)},zt=wn-6,Bt=.161,Ht=[.068,.911],Dt=[[.183,.21],[.331,.357],[.477,.502],[.624,.652],[.769,.797]],$t=new le({color:15923450,emissive:14675698,emissiveIntensity:.32,transparent:!0,opacity:.9,roughness:.3}),Zt=it=>{let At=document.createElement("canvas");At.width=768,At.height=1920;let Tt=At.getContext("2d"),Xt=Bt*768,Rt=nt.width,Ft=[0,Ht[0],...Dt.map(([Vt,Jt])=>(Vt+Jt)/2),Ht[1],1].map(Vt=>Vt*1920);for(let Vt=0;Vt+1<Ft.length;Vt++){let Jt=Ft[Vt+1]-Ft[Vt];Tt.save(),Tt.translate(0,Ft[Vt+1]),Tt.rotate(-Math.PI/2),Tt.drawImage(nt,Vt*311%(Rt-Jt),0,Jt,Rt,0,0,Jt,768*1.3),Tt.restore()}[0,768-Xt].forEach((Vt,Jt)=>{for(let ie=0;ie<1920;ie+=Rt)Tt.drawImage(nt,90+Jt*480,0,Xt,Rt,Vt,ie,Xt,Rt)});let Pt=(Vt,Jt=.6,ie=3)=>{Tt.fillStyle=`rgba(112,112,114,${Jt})`,Tt.fillRect(Xt,Vt,768-2*Xt,ie)};for(let Vt of Ht)Pt(Vt*1920);return Tt.fillStyle="rgba(112,112,114,.75)",Tt.fillRect(Xt-1,0,3,1920),Tt.fillRect(768-Xt-2,0,3,1920),Dt.slice(it).forEach(([Vt,Jt])=>{Tt.fillStyle="rgba(96,96,98,.08)",Tt.fillRect(Xt,Vt*1920,768-2*Xt,(Jt-Vt)*1920),Pt(Vt*1920,.65,3),Pt(Jt*1920,.65,3)}),At},ne=new Map,D=(it,_t)=>{let Mt=new be,At=new _e,Tt=Bt*it;At.moveTo(0,0),At.lineTo(it,0),At.lineTo(it,zt),At.lineTo(0,zt),At.closePath();for(let[Rt,Ft]of Dt.slice(0,_t)){let Pt=zt*(1-Rt),Vt=zt*(1-Ft),Jt=new Mn;Jt.moveTo(Tt,Vt),Jt.lineTo(Tt,Pt),Jt.lineTo(it-Tt,Pt),Jt.lineTo(it-Tt,Vt),Jt.closePath(),At.holes.push(Jt);let ie=new He(new Ce(it-2*Tt,Pt-Vt,1.2),$t);ie.position.set(it/2,(Vt+Pt)/2,0),Mt.add(ie)}ne.has(_t)||ne.set(_t,Zt(_t));let Xt=new He(new Ne(At,{depth:4,bevelEnabled:!1}).translate(0,0,-2),B(ne.get(_t),[1/it,1/zt]));return Xt.material.map.anisotropy=8,Xt.castShadow=Xt.receiveShadow=!0,Mt.add(Xt),Mt},w=(it,_t,Mt)=>(it.userData.tap=[_t,Mt],it),at=new Map;for(let it of Dr){let _t=it.closed[0]!==0,[Mt,At]=it.hinge,Tt=Lr.find(([We,Te,rn,ze])=>Mt>=We&&Mt<=rn&&At>=Te&&At<=ze),Xt=_t?Mt:At,Rt=Xt+(_t?it.closed[0]:it.closed[1])*it.w,Ft=_t?At:Mt,Pt=-(_t?it.swing[1]:it.swing[0]),Vt=_t?Tt[3]-Tt[1]:Tt[2]-Tt[0],Jt=it.exterior?12:Vt,[ie,re]=[Ft,Ft+Pt*Jt].sort((We,Te)=>We-Te),[ae,xe]=_t?[Tt[0],Tt[2]]:[Tt[1],Tt[3]];if(dt(_t,ae,xe,Math.min(Xt,Rt),Math.max(Xt,Rt),ie,re,it.exterior?v(3093559):ct),!it.exterior)for(let[We,Te]of[[ie,-1],[re,1]])K(_t,ae,xe,Math.min(Xt,Rt),Math.max(Xt,Rt),We,Te);let we=w(new be,"door",it.id);we.position.set(Mt,0,At),we.userData.wall=[_t?1:0,Ft],d.add(we);let qe=Math.atan2(-it.closed[1],it.closed[0]),Ue=-Math.sign(Math.sin(qe)*it.swing[0]+Math.cos(qe)*it.swing[1]),Qe=(We,Te,rn,ze,yn)=>{let _n=new He(We,Te);_n.position.set(rn,ze,yn),_n.castShadow=_n.receiveShadow=!0,we.add(_n)};if(it.exterior){Qe(new Ce(it.w,zt,4),v(3685954),it.w/2,zt/2+.8,Ue*2);let We=(ze,yn,_n)=>Qe(new Ne(new _e(ze.map(Hr=>new It(...Hr))),{depth:yn,bevelEnabled:!1}).translate(0,0,-yn/2),_n,0,0,Ue*2),Te=ze=>30+22*((ze-98)/68)**2,rn=18;for(let[ze,yn]of[[30,58],[63,93],[99,129],[136,166]])for(let[_n,Hr,$o]of[[0,4.8,v(12894909,{roughness:.4})],[3.2,5.2,v(11123910,{roughness:.12})]])We([[Te(ze)+_n,ze+_n],[Te(ze)+rn-_n,ze+_n],[Te(yn)+rn-_n,yn-_n],[Te(yn)+_n,yn-_n]],Hr,$o)}else{let We=D(it.w,it.glass);We.position.set(0,.8,Ue*2),we.add(We)}for(let We of[-1,1]){let Te=Ue*2+We*2.4;Qe(new Ce(5,5,.8),yt,it.w-6,105,Te),Qe(new Ce(5,5,.8),yt,it.w-6,98,Te),Qe(new Ce(1.6,1.6,4),yt,it.w-6,105,Te+We*2),Qe(new Ce(13,1.6,1.4),yt,it.w-11.7,105,Te+We*4)}at.set(it.id,We=>{let Te=Tn.degToRad(We),rn=it.closed[0]*Math.cos(Te)+it.swing[0]*Math.sin(Te),ze=it.closed[1]*Math.cos(Te)+it.swing[1]*Math.sin(Te);we.rotation.y=Math.atan2(-ze,rn)})}{let it=lr,_t=D(it.y1-it.y0,it.glass),Mt=(it.y1-it.y0)/2;_t.rotation.y=-Math.PI/2,d.add(_t);let At=new be;d.add(At);let Tt=(Vt,Jt,ie)=>{let re=new He(new ye(Vt,Vt,Jt,28).rotateZ(Math.PI/2),ie);return At.add(re),re};Tt(2.9,4.5,yt),Tt(2.2,4.7,v(3816253,{roughness:.5}));for(let Vt of[-1,1])Tt(2.2,.2,yt).position.set(Vt*2.36,0,0),At.children.at(-1).scale.z=.35;let Xt=it.y1-it.y0+it.travel+6,Rt=B(nt,[.13,Xt/100]);Rt.map.center.set(.5,.5),Rt.map.rotation=Math.PI/2;let Ft=A(new Ce(7.5,13,Xt),Rt);Ft.position.set(it.x+.2,wn+1,(it.y0+it.y1-it.travel)/2),w(_t,"door",it.id),_t.userData.wall=At.userData.wall=Ft.userData.wall=[0,it.x];let Pt=[-1,1].map(Vt=>[Vt,A(new Ce(1.5,16,4),yt)]);for(let[,Vt]of Pt)Vt.userData.wall=[0,it.x];at.set(it.id,Vt=>{let Jt=(it.y0+it.y1)/2-Vt*it.travel;_t.position.set(it.x+1.8,4,Jt-Mt);for(let[ie,re]of Pt)re.position.set(it.x-.7,wn-1,Jt+ie*28);At.position.set(it.x+1.8,103,Jt+Mt-6)})}let st=new le({color:10474741,transparent:!0,opacity:.32,roughness:.1,depthWrite:!1}),et=v(15921388,{roughness:.4}),ft=(it,_t,Mt,At,Tt=[[Mt,it-Mt]])=>{let Xt=new _e;Xt.moveTo(0,0),Xt.lineTo(it,0),Xt.lineTo(it,_t),Xt.lineTo(0,_t),Xt.closePath();for(let[Ft,Pt]of Tt){let Vt=new Mn;Vt.moveTo(Ft,Mt),Vt.lineTo(Ft,_t-Mt),Vt.lineTo(Pt,_t-Mt),Vt.lineTo(Pt,Mt),Vt.closePath(),Xt.holes.push(Vt)}let Rt=new He(new Ne(Xt,{depth:At,bevelEnabled:!1}).translate(0,0,-At/2),Z);return Rt.castShadow=Rt.receiveShadow=!0,Rt},bt=(it,_t)=>{let Mt=new He(new ke(it,_t),st);return Mt.position.set(it/2,_t/2,0),Mt},lt=(it,_t,Mt,At,Tt,Xt,Rt,Ft)=>{let Pt=new He(new Ce(_t,Mt,At),Ft);return Pt.position.set(Tt,Xt,Rt),Pt.castShadow=Pt.receiveShadow=!0,it.add(Pt),Pt},gt=(()=>{let it=document.createElement("canvas");it.width=256,it.height=32;let _t=it.getContext("2d");return _t.drawImage(V,0,0,256,256,0,0,256,32),_t.fillStyle="rgba(255,230,180,.35)",_t.fillRect(0,2,256,5),_t.fillStyle="rgba(50,25,0,.55)",_t.fillRect(0,26,256,6),it})();for(let it of Qn){let[_t,Mt,At,Tt]=it.rect,Xt=it.outer==="n"||it.outer==="s",Rt=Xt?At-_t:Tt-Mt,Ft=it.z1-it.z0,Pt=w(new be,"shutter",it.id),[Vt,Jt,ie]={n:[_t,Mt,0],s:[At,Tt,Math.PI],e:[At,Mt,-Math.PI/2],w:[_t,Tt,Math.PI/2]}[it.outer];Pt.position.set(Vt,it.z0,Jt),Pt.rotation.y=ie,Pt.userData.wall=Xt?[1,Mt]:[0,_t],d.add(Pt);let re=it.outer==="s"||it.outer==="w",ae=it.sashes.length,xe=Rt/ae,we=it.sashes.map((ze,yn)=>[yn*xe,(yn+1)*xe]),qe=ft(Rt,Ft,6,7,we.map(([ze,yn],_n)=>[ze+(_n?3:6),yn-(_n<ae-1?3:6)]));qe.position.z=it.depth,Pt.add(qe),it.sashes.forEach((ze,yn)=>{let[_n,Hr]=we[re?ae-1-yn:yn],$o=_n+(_n===0?4:1),xd=Hr-(Hr===Rt?4:1),ml=xd-$o,gl=Ft-8;if(!ze){let xl=bt(ml,gl);xl.position.set(($o+xd)/2,Ft/2,it.depth),Pt.add(xl);return}let Zo=w(new be,"window",ze);Zo.position.set($o,4,it.depth+(it.psk?7.5:4.5));let Fg=ft(ml,gl,it.psk?8:7,5);Zo.add(Fg,bt(ml,gl));let Bg=_n===0&&ae>1?ml-3.5:3.5;lt(Zo,2,12,2.5,Bg,Math.min(gl*.45,100),4,yt),Pt.add(Zo),at.set(`okno:${ze}`,xl=>{Zo.rotation.x=Tn.degToRad(xl)})});let Ue=Math.min(17,Ft*.22),Qe=it.depth-4.5,We=w(new be,"shutter",it.id);lt(We,Rt,Ue,Qe,Rt/2,Ft-Ue/2,Qe/2,J);for(let ze of[2,Rt-2])lt(We,4,Ft-Ue,5,ze,(Ft-Ue)/2,6,J);let Te=new zn(gt);Te.colorSpace=de,Te.wrapS=Te.wrapT=Cn;let rn=lt(We,Rt-6,1,2,Rt/2,0,6,m.apply(new le({map:Te,roughness:.6})));if(Pt.add(We),at.set(`roleta:${it.id}`,ze=>{let yn=Math.max(0,Math.min(1,ze))*(Ft-Ue);rn.visible=yn>.5,rn.scale.y=Math.max(yn,.5),rn.position.y=Ft-Ue-yn/2,Te.repeat.set(1,yn/5.5)}),it.z0>0&&it.id!=="kuchnia"){let ze=Xt?Tt-Mt:At-_t;lt(Pt,Rt+8,3,14,Rt/2,1.5,ze+2,it.id.startsWith("pokoj_")||it.id==="kotlownia"?J:et)}}let Et=new Ua(16777215,10131087,1.9);p.add(Et);let qt=new Ao(16774374,1.15);qt.position.set(-600,1400,700),qt.castShadow=!0,qt.shadow.mapSize.set(2048,2048),Object.assign(qt.shadow.camera,{left:-950,right:950,top:950,bottom:-950,near:200,far:3200}),qt.shadow.bias=-4e-4,qt.shadow.normalBias=1.2,p.add(qt);let rt=new Ao(16777215,.75);rt.position.set(-350,1400,500),p.add(rt);{let _t=[[2,2],[Ie.w-2,2],[Ie.w-2,Ie.d-2],[932.5,Ie.d-2],[932.5,892],[383.5,892],[383.5,Ie.d-2],[2,Ie.d-2]],Mt=new He(new ki(new _e(_t.map(([At,Tt])=>new It(At,-Tt)))).rotateX(-Math.PI/2),new hn({colorWrite:!1,depthWrite:!1,side:Se}));if(Mt.position.set(-Ie.w/2,e-.8,-Ie.d/2),l&&(Mt.scale.x=-1,Mt.position.x*=-1),Mt.castShadow=!0,p.add(Mt),u!==void 0){let At=mi.over,Tt=new _e([[-At,-At],[Ie.w+At,-At],[Ie.w+At,Ie.d+At],[-At,Ie.d+At]].map(([Pt,Vt])=>new It(Pt,-Vt)));Tt.holes.push(new Mn(_t.map(([Pt,Vt])=>new It(Pt,-Vt))));let Xt=new He(new ki(Tt).rotateX(-Math.PI/2),Mt.material);Xt.position.copy(Mt.position).setY(mi.soffit),Xt.scale.copy(Mt.scale),Xt.castShadow=!0;let Rt=[];for(let{dir:Pt,pts:Vt}of ed(e)){let[Jt,ie]=[0,1].map(xe=>(Vt[0][xe]+Vt[2][xe])/2),re=[Jt+Pt[0]*5,ie+Pt[1]*5];if(!Pt[2]&&Vt.some(xe=>xe[2]>0)&&(re[0]<0||re[1]<0||re[0]>Ie.w||re[1]>Ie.d||re[0]>383.5&&re[0]<932.5&&re[1]>894))for(let xe of[0,1,2,0,2,3])Rt.push(Vt[xe][0]-Pt[0]*4,Vt[xe][2],Vt[xe][1]-Pt[1]*4)}let Ft=new He(new Be().setAttribute("position",new ue(Rt,3)),Mt.material);Ft.position.copy(Mt.position).setY(0),Ft.scale.copy(Mt.scale),Ft.castShadow=!0,p.add(Xt,Ft)}}let xt=new si(24,1,100,2e4),St=[];for(let it of[-Ie.w/2,Ie.w/2])for(let _t of[-Ie.d/2-260,Ie.d/2+120])for(let Mt of[-47,e])St.push(new ur(it,Mt,_t));let Gt=[];{let it=Ie.w/2+mi.over+5,_t=Ie.d/2+mi.over+5;for(let Mt of[-it,it])for(let At of[-_t,_t])for(let Tt of[-47,mi.fascia])Gt.push(new ur(Mt,Tt,At));for(let Mt of[-190,190])Gt.push(new ur(Mt,627,0))}let kt=!1,jt=!1,Qt=new ur(0,0,-50),Nt=3e3,Ct=(it,_t)=>{let Mt=Tn.degToRad(it),At=Tn.degToRad(_t);xt.position.set(Math.sin(At)*Math.cos(Mt),Math.sin(Mt),Math.cos(At)*Math.cos(Mt)).multiplyScalar(Nt).add(Qt),xt.lookAt(Qt),xt.updateMatrixWorld()},Ut=50,Yt=it=>{let[_t,Mt,At,Tt]=Ee.rect,Xt=[];for(let Rt of[_t,At])for(let Ft of[Mt,Tt])for(let Pt of[0,e])Xt.push(d.localToWorld(new ur(Rt,Pt,Ft)));d.localToWorld(Qt.set((_t+At)/2,e*.36,(Mt+Tt)/2)),Nt=1500;for(let Rt=0;Rt<6;Rt++){let Ft=0;for(let Pt=0;Pt<360;Pt+=30){Ct(Ut,Pt);for(let Vt of Xt){let Jt=Vt.clone().project(xt);Ft=Math.max(Ft,Math.abs(Jt.x),Math.abs(Jt.y))}}Nt*=Ft/.9}Ct(Ut,it)},Kt=()=>{if(Ee)return Yt(ee.getAzimuthalAngle()*Tn.RAD2DEG);let it=kt?9:n,_t=kt?24:s,Mt=kt?Gt:St;Qt.set(0,0,-50);for(let At=0;At<8;At++){Ct(it,_t);let Tt=Mt.map(Jt=>Jt.clone().project(xt)),Xt=Tt.map(Jt=>Jt.x),Rt=Tt.map(Jt=>Jt.y),Ft=(Math.max(...Xt)+Math.min(...Xt))/2,Pt=(Math.max(...Rt)+Math.min(...Rt))/2,Vt=Math.tan(Tn.degToRad(xt.fov/2))*Nt;Qt.addScaledVector(new ur().setFromMatrixColumn(xt.matrixWorld,0),Ft*Vt*xt.aspect),Qt.addScaledVector(new ur().setFromMatrixColumn(xt.matrixWorld,1),Pt*Vt),Nt*=Math.max((Math.max(...Xt)-Math.min(...Xt))/2,(Math.max(...Rt)-Math.min(...Rt))/2)/.96}Ct(it,_t)},fe=0,te=()=>{fe||(fe=requestAnimationFrame(()=>{fe=0,Ot()}))},ln=d.children.filter(it=>it.isSprite),Ee=null,Ei=0,Ln=0;p.traverse(it=>{it.isLight&&it.layers.enable(1)});let Fr=[[1,0],[0,1],[-1,0],[0,-1]].map(([it,_t])=>new Zn(new ur(it,0,_t),0)),Vi=new He(new ke(2,2),new ai({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{a:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float a;void main(){gl_FragColor=vec4(.035,.045,.06,a);}"}));Vi.frustumCulled=!1;let Br=new Ps;Br.add(Vi);let Go=[],Vo=[];d.updateWorldMatrix(!0,!0);{let it=d.matrixWorld.clone().invert(),_t=new Fi;d.traverse(At=>{At.isMesh&&!At.userData.solid&&(_t.setFromObject(At).applyMatrix4(it),Vo.push({o:At,a:[_t.min.x,_t.min.z],z:[_t.min.y,_t.max.y],b:[_t.max.x,_t.max.z]}))});let Mt=At=>{if(At.isMesh&&!At.userData.wall&&!At.userData.keep){let{min:Tt,max:Xt}=_t.setFromObject(At).applyMatrix4(it),Rt=Tt.y>20&&nd((Tt.x+Xt.x)/2,(Tt.z+Xt.z)/2,20),Ft=Rt&&tu(Rt).rect;Ft&&[[Xt.x-Ft[0],Tt.x-Ft[0]],[Xt.z-Ft[1],Tt.z-Ft[1]],[Ft[2]-Tt.x,Ft[2]-Xt.x],[Ft[3]-Tt.z,Ft[3]-Xt.z]].forEach(([Pt,Vt],Jt)=>{Pt>0&&(Pt<3.95||Pt<12&&Pt+Vt<1)&&(At.userData.wall=[Jt%2,Ft[Jt]])})}At.userData.wall?Go.push(At):At.children.forEach(Mt)};Mt(d)}let Ms=new Ps,mr=Ms.add(new be).children[0];mr.matrixAutoUpdate=!1,mr.matrix.copy(d.matrixWorld);let kr=[0,1,2,3].map(()=>{let it=new He(new ke(1,e),new hn({color:4146509,side:Se}));return it.visible=!1,mr.add(it),it}),gr=[[903.5,965.5,0,e],[877,903.5,wn,e]].map(([it,_t,Mt,At])=>{let Tt=new He(new ke(_t-it,At-Mt),kr[0].material);return Tt.position.set((it+_t)/2,(Mt+At)/2,578.85),Tt.visible=!1,mr.add(Tt),Tt}),dl=it=>{let _t=it.userData.wall;return _t&&[_t[0],_t[0]+2].some(Mt=>Ee.near[Mt]&&Math.abs(_t[1]-Ee.rect[Mt])<40)},Wo=()=>{let it=d.worldToLocal(xt.position.clone()),{rect:_t,walls:Mt}=Ee;Ee.near=[],Ee.at=[],Fr.forEach((At,Tt)=>{let Xt=Tt<2?-1:1,Rt=Xt*((Tt%2?it.z:it.x)-_t[Tt])>0,Ft=_t[Tt]+Xt*(Rt?-.2:Mt[Tt]&&Mt[Tt]-.3);Ee.near[Tt]=Rt,Ee.at[Tt]=Ft,At.normal.set(Tt%2?0:-Xt,0,Tt%2?-Xt:0),At.constant=Xt*Ft,At.applyMatrix4(d.matrixWorld)})},Xo=66,cu=96,qo=new Map,hu=(it,_t)=>{let Mt=it+_t,{rect:At,walls:Tt}=tu(it),Xt=_t%2;if(qo.has(Mt))return qo.get(Mt);let Rt=ae=>_t<2?ae.b[Xt]-At[_t]:At[_t]-ae.a[Xt],Ft=ae=>_t<2?ae.a[Xt]-At[_t]:At[_t]-ae.b[Xt],Pt=(ae,xe)=>(ae.a[xe]+ae.b[xe])/2,Vt=(ae,xe,we)=>Math.min(ae.b[we],xe.b[we])-Math.max(ae.a[we],xe.a[we]),Jt=Tt[_t]?Vo.filter(ae=>(ae.o.userData.stands??_t)===_t&&ae.z[1]>4&&ae.z[0]<215&&Rt(ae)>0&&Rt(ae)<=cu&&[0,1].every(xe=>Pt(ae,xe)>At[xe]&&Pt(ae,xe)<At[xe+2])):[],ie=new Set(Jt.filter(ae=>ae.z[1]>90&&ae.z[0]<150&&(Rt(ae)<=Xo||Ft(ae)<8)));for(let ae=!0;ae;){ae=!1;for(let xe of Jt){if(ie.has(xe))continue;let we=qe=>[0,1].every(Ue=>Pt(xe,Ue)>qe.a[Ue]-3&&Pt(xe,Ue)<qe.b[Ue]+3)||Rt(xe)<=Xo&&[0,1].every(Ue=>Vt(xe,qe,Ue)>Math.min(1,(xe.b[Ue]-xe.a[Ue])/2));[...ie].some(we)&&(ie.add(xe),ae=!0)}}let re=[...ie].map(ae=>ae.o);return qo.set(Mt,re),re},Yo=()=>new Set(Ee.near.flatMap((it,_t)=>it?hu(Ee.id,_t):[])),Q=it=>{let _t=[...new Set([...it].flatMap(Mt=>Mt.material))].map(Mt=>[Mt,{blending:Mt.blending,blendSrc:Mt.blendSrc,blendDst:Mt.blendDst,blendSrcAlpha:Mt.blendSrcAlpha,blendDstAlpha:Mt.blendDstAlpha,blendAlpha:Mt.blendAlpha,colorWrite:Mt.colorWrite,depthWrite:Mt.depthWrite}]);xt.layers.set(1);for(let[Mt]of _t)Object.assign(Mt,{colorWrite:!1,depthWrite:!0});f.render(p,xt);for(let[Mt,At]of _t)Object.assign(Mt,{colorWrite:At.colorWrite,depthWrite:!1,blending:Fc,blendSrc:zc,blendDst:Hc,blendSrcAlpha:Bc,blendDstAlpha:kc,blendAlpha:.3});f.render(p,xt);for(let[Mt,At]of _t)Object.assign(Mt,At);xt.layers.set(0)},wt=it=>{if(p.overrideMaterial=Ms.overrideMaterial=it??null,f.render(p,xt),!Ee||!Ei){p.overrideMaterial=null;return}Wo();let _t=f.shadowMap.autoUpdate;f.autoClear=!1,f.shadowMap.autoUpdate=!1,Vi.material.uniforms.a.value=.74*Ei,it||f.render(Br,xt),f.clearDepth(),f.clippingPlanes=Fr;let Mt=Go.filter(Rt=>Rt.visible&&dl(Rt));Mt.forEach(Rt=>{Rt.visible=!1});let At=0;for(let Rt=0;Rt<4;Rt++)for(let Ft of[(Rt+1)%4,(Rt+3)%4]){if(Ee.near[Rt]||!Ee.walls[Rt]||!Ee.near[Ft]||!Ee.walls[Ft])continue;let Pt=kr[At++],Vt=Rt<2?-1:1,Jt=Ee.rect[Rt]+Vt*(Ee.walls[Rt]-.8)/2,ie=Ee.at[Ft]+(Ft<2?-.05:.05);Pt.scale.x=Ee.walls[Rt]+.8,Pt.rotation.y=Rt%2?Math.PI/2:0,Pt.position.set(Rt%2?ie:Jt,e/2,Rt%2?Jt:ie),Pt.visible=!0}let Tt=Ee.id==="jadalnia"&&Ee.near[3];for(let Rt of gr)Rt.visible=Tt;let Xt=Yo();Xt.forEach(Rt=>Rt.layers.set(1)),f.render(p,xt),Xt.size&&!it&&Q(Xt),Xt.forEach(Rt=>Rt.layers.set(0));for(let Rt of Mt)Rt.visible=!0;f.clippingPlanes=[],f.render(Ms,xt);for(let Rt of kr)Rt.visible=!1;f.autoClear=!0,f.shadowMap.autoUpdate=_t,p.overrideMaterial=Ms.overrideMaterial=null},Wt=null,Lt=!1,Ot=()=>{if(!Wt)return wt();let it=Math.tan(Tn.degToRad(xt.fov/2))*xt.position.distanceTo(ee.target);Wt.draw(wt,{target:Ln?Qt:ee.target,roofless:!kt,cm:_t=>2*it/_t})},se=null,ge=it=>{if(it!==Lt){Lt=it,se??=[...Object.entries(G).map(([_t,Mt])=>[[Mt],Mt.image,O(_t,!0)]),[q,nt,(()=>{let _t=document.createElement("canvas");_t.width=_t.height=nt.width;let Mt=_t.getContext("2d");return Mt.fillStyle="#e4e4e2",Mt.fillRect(0,0,_t.width,_t.height),_t})()]];for(let[_t,Mt,At]of se)for(let Tt of _t)Tt.image=it?At:Mt,Tt.needsUpdate=!0}},ee=new Oh(xt,f.domElement);ee.enabled=a,ee.enablePan=!1,ee.minPolarAngle=.02,ee.maxPolarAngle=Math.PI/2.6,ee.addEventListener("change",te);let ce=()=>{ee.maxPolarAngle=kt?Tn.degToRad(99):Ee?Tn.degToRad(84):Math.PI/2.6,ee.minDistance=Ee?Nt*.35:0,ee.maxDistance=Ee?Nt*1.4:1/0},Me=()=>{let it=new Qs().setFromVector3(xt.position.clone().sub(ee.target));return{t:ee.target.clone(),r:it.radius,el:90-it.phi*Tn.RAD2DEG,az:it.theta*Tn.RAD2DEG}},Pe=(it,_t=!0)=>{cancelAnimationFrame(Ln),Ln=0;let Mt=Me(),At=Ei,Tt=it?1:0,Xt=Ee;Ee=it?{id:it,...tu(it)}:null,me=!1,Kt();let Rt={t:Qt.clone(),r:Nt,el:it?Ut:n,az:it?bi.find(Jt=>Jt.id===it).view??Mt.az:s};Rt.az=Mt.az+((Rt.az-Mt.az+540)%360+360)%360-180,Ee??=Xt,ln.forEach(Jt=>{Jt.visible=!it&&!kt});let Ft=performance.now(),Pt=Tn.lerp,Vt=Jt=>{let ie=_t?Math.min(1,Math.max(0,Jt-Ft)/650):1,re=ie*ie*(3-2*ie);if(Qt.lerpVectors(Mt.t,Rt.t,re),Nt=Pt(Mt.r,Rt.r,re),Ei=Pt(At,Tt,re),Ct(Pt(Mt.el,Rt.el,re),Pt(Mt.az,Rt.az,re)),ie<1){ee.enabled=!1,Ln=requestAnimationFrame(Vt),Ot();return}Ln=0,it||(Ee=null),ee.target.copy(Qt),ce(),ee.enabled=a,ee.update(),te()};Vt(Ft)},Ve=0,me=!1;ee.addEventListener("start",()=>{me=!0});let Ge=()=>{let it=i.clientWidth,_t=i.clientHeight;!it||!_t||(f.setSize(it,_t),xt.aspect=it/_t,xt.updateProjectionMatrix(),!me&&!Ln&&(Kt(),ee.target.copy(Qt),ce(),ee.update()),te())},cn=Dm({wash:m,oak:V,wallHeight:e}),$e=u===void 0?null:Rm(d,e),nn={},Bn={},pe=new Map,Dn=null,Ze=null,Wi=!0;$e&&($e.cover(d),$e.cover(cn.group),Object.assign(qt.shadow.camera,{left:-1010,right:1010,top:1010,bottom:-1010}));let kn=new oe(10335452),zr=new oe(16777215),rs=new oe(14673646),ws=new oe(15791615),je=()=>{let{azimuth:it,elevation:_t,weather:Mt}=Dn,At=vm(_t,Mt),Tt=$e.uniforms;Wi&&(Ze=Sm(nn,Bn),$e.fill(Ze),Wi=!1);let Xt=ws.clone().lerp(rs,Mt.clouds);if(Tt.uDark.value.copy(kn).lerp(zr,At.dusk*.6).multiplyScalar(.33),Tt.uDayIn.value.copy(Xt).multiplyScalar(At.day*.78),Tt.uDayOut.value.copy(kn).multiplyScalar(.263*(1-At.dusk)).add(Xt.multiplyScalar(At.day)),Et.intensity=1.9,Et.color.set(16777215),rt.intensity=.75,$t.emissiveIntensity=.32*(.35+.65*At.day),_t>-.6){let[Rt,Ft,Pt]=ym(it,Math.max(_t,.5),u);qt.position.set(l?-Rt:Rt,Ft,Pt).multiplyScalar(1700),qt.color.set(16774114).lerp(new oe(16751698),At.warm**2),qt.intensity=2.3*At.direct}else qt.position.set(-600,1400,700),qt.color.set(11453678),qt.intensity=.22*(1-At.dusk);for(let[Rt,Ft]of pe){let Pt=bi.find(Jt=>Jt.id===Rt),Vt=.33+.78*At.day*Em(Ze,Pt.rect);if(Math.abs((g[Rt]??1)-Vt)>.02){g[Rt]=Vt;for(let Jt of Ft.values())Jt()}}},Rn=(it,_t,Mt)=>{$e&&(pe.has(it)||pe.set(it,new Map),pe.get(it).set(_t,Mt)),Mt()},Ti={lustro_wc:"wc",sypialnia_1:"sypialnia",sypialnia_2:"sypialnia",panele_pn:"pokoj_pn",pasek_pd:"pokoj_pd"},sn=()=>{if(Dn)return je();let it=kt&&jt;Et.intensity=it?.5:1.9,Et.color.set(it?10335452:16777215),qt.intensity=it?.22:1.15,qt.color.set(it?11453678:16774374),rt.intensity=it?.1:.75},An=it=>{it!==kt&&(Ee&&Pe(null,!1),kt=it,it?d.add(cn.group):d.remove(cn.group),ln.forEach(_t=>{_t.visible=!it}),m.uniforms.uOutside.value=it?1:0,vt(),sn(),me=!1,Ge())},Ri=new ResizeObserver(Ge);Ri.observe(i);let xr=new za,pl=null,md=0,gd=pm();return f.domElement.addEventListener("pointerdown",it=>{pl=[it.clientX,it.clientY],md=it.timeStamp}),f.domElement.addEventListener("pointerup",it=>{if(!pl||Math.hypot(it.clientX-pl[0],it.clientY-pl[1])>6||Ln)return;let _t=f.domElement.getBoundingClientRect(),Mt=([Vt,Jt])=>xr.setFromCamera(new It((it.clientX+Vt-_t.left)/_t.width*2-1,1-(it.clientY+Jt-_t.top)/_t.height*2),xt);Ee&&Wo();let At=Ee?Yo():null,Tt=Vt=>{if(At.has(Vt))return!0;for(;Vt;Vt=Vt.parent)if(dl(Vt))return!0;return!1},Xt=Vt=>{for(;Vt;Vt=Vt.parent)if(!Vt.visible)return!1;return!0},Rt=Vt=>xr.intersectObjects(Vt,!0).find(Jt=>!Jt.object.isSprite&&Xt(Jt.object)&&(!Ee||Fr.every(ie=>ie.distanceToPoint(Jt.point)>=0)&&!Tt(Jt.object)));Mt([0,0]);let Ft=Rt(d.children);if(Ft&&h&&!kt&&!Ee&&it.timeStamp-md<500){let Vt=Ft.point.clone();Ft.face&&Vt.addScaledVector(Ft.face.normal.clone().transformDirection(Ft.object.matrixWorld),20),d.worldToLocal(Vt);let Jt=nd(Vt.x,Vt.z);Jt&&h(Jt);return}let Pt=ll(Ft?.object);if(!Pt||Pt[0]==="surface"){let Vt=[];d.traverse(Jt=>{dm(Jt.userData.tap)&&Vt.push(Jt)});for(let Jt of fm){Mt(Jt);let ie=Rt(Vt);if(ie&&ll(Rt(d.children)?.object)===ll(ie.object)){Pt=ll(ie.object);break}}}if(Ee&&it.isPrimary&&!Ft&&!Pt){Mt([0,0]);let Vt=d.worldToLocal(xr.ray.origin.clone()),Jt=d.worldToLocal(xr.ray.at(1,new ot)).sub(Vt);if(!Um([Vt.x,Vt.z,Vt.y],[Jt.x,Jt.z,Jt.y],Ee.at,Ee.walls.map(ie=>!ie&&Nm.includes(Ee.id)),e)){gd(it.clientX,it.clientY,it.timeStamp)&&h?.(null);return}}gd(),Pt&&c?.(...Pt)}),f.domElement.addEventListener("dblclick",()=>{me=!1,Ge()}),{set(it,_t){if(at.get(it)?.(_t),vt(),$e&&!it.startsWith("okno:")){let Mt=it.startsWith("roleta:"),At=Dr.find(Tt=>Tt.id===it);Mt?nn[it.slice(7)]=_t:Bn[it]=Math.min(1,.015*((At??lr).glass??0)+(At?_t/60:_t)),Wi=!0,Dn&&!Ve&&(Ve=requestAnimationFrame(()=>{Ve=0,sn(),te()}))}te()},setNature(it){$e&&(Dn=it,sn(),te())},setRoomLight(it,_t,Mt=[255,253,250],At=1){let Tt=$.get(it)?.material;if(!Tt)return;Tt.emissive.setRGB(Mt[0]/255,Mt[1]/255,Mt[2]/255,de),Tt.emissiveMap=Tt.map;let Xt=_t?.25+.55*At:0;Tt.emissiveIntensity=Xt*(Vh.includes(it)?.08:1);let Rt={wc:H.setPlafon,spizarnia:tt.setCeiling,kotlownia:ht.setCeiling,lazienka:W.setCeiling,wiatrolap:z.setCeiling,garderoba:Y.setCeiling,salon:mt.setCeiling,pokoj_pd:U.setCeiling,pokoj_pn:L.setCeiling}[it];Rt&&Rn(it,"sufit",()=>Rt(_t,Mt,At)),te()},setLamp(it,_t,Mt,At){let Tt={lustro_wc:H.setLamp,panele_pn:L.setTiles,pasek_pd:U.setStrip}[it]??(V0.includes(it)&&((...Xt)=>E.setLamp(it,...Xt)));Bm.includes(it)?mt.setLamp(it,_t,Mt,At):it==="pasek_pd"?(Tt(_t,Mt,At),Rn("pokoj_pd",it,U.adapt)):Tt&&Rn(Ti[it],it,()=>Tt(_t,Mt,At)),te()},setPicture(it,_t){U.setPicture(it,_t),te()},setOutside:An,setComic(it){it!==!!Wt&&(it?Wt=Fm({renderer:f,scene:p,camera:xt,wallHeight:e,overlays:ln}):(Wt.dispose(),Wt=null),f.setPixelRatio(Math.min(it?Math.max(window.devicePixelRatio,1.5):window.devicePixelRatio,2)),ge(it),te())},zoomTo(it){kt||Pe(it)},setNight(it){it!==jt&&(jt=it,sn(),te())},setOutdoor(it,_t,Mt,At){(ts.some(Tt=>Tt.id===it)?pt:cn).set(it,_t,Mt,At),te()},setLeds(it,_t){Bm.includes(it)?mt.setLeds(it,_t):(it==="pasek_pd"?U:cn).setLeds(_t),te()},setTv(it,_t){mt.setTv(it,_t),te()},setAquarium(it,_t){mt.setAquarium(it,_t),te()},setTime(it,_t){for(let Mt of[mt,L,U,E])Mt.setTime(it,_t);te()},setSeason(it){cn.setSeason(it),mt.setSeason(it),te()},dispose(){Ri.disconnect(),cancelAnimationFrame(fe),cancelAnimationFrame(Ve),cancelAnimationFrame(Ln),ee.dispose(),Wt?.dispose(),f.dispose(),f.forceContextLoss(),f.domElement.remove()}}}var zb=i=>Math.round(Math.asin(9/i)*1800/Math.PI)/10,eu=[...Dr.map(i=>({id:i.id,key:i.id,kind:"door",open:15,idle:15})),{id:lr.id,key:lr.id,kind:"door",open:.25,idle:.25},...Qn.flatMap(i=>i.sashes.filter(Boolean).map(t=>({id:t,key:`okno:${t}`,kind:"window",open:zb(i.z1-i.z0),idle:0})))],nu=Qn.map(i=>i.id);function Hm(i,t,e){let n=e?.state;return n==="on"||n==="open"?t?.open_angle??t?.tilt_angle??i.open:n==="off"||n==="closed"||t?.entity?0:i.idle}function Gm(i){let t=i?.attributes?.current_position;return typeof t=="number"?1-t/100:i?.state==="closed"?1:0}function Vm(i){let t=i?.attributes||{};return t.effect&&!/^(none|off|solid)$/i.test(t.effect)?null:t.rgb_color??[255,214,170]}function Wm(i,t){return t[i?.season]?.state==="on"}function zs(i,t){return t[i?.entity]?.state==="on"&&(!i.master||t[i.master]?.state==="on")}function Xm(i,t,e){let n=t[i?.entity]?.state;return n===void 0?e:n==="below_horizon"||n==="on"}function iu(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in i&&i.BYTES_PER_ELEMENT===1}var su=i=>i?`"${i}" `:"";function qm(i,t=""){if(typeof i!="boolean")throw new TypeError(su(t)+"expected boolean, got type="+typeof i);return i}function id(i,t=""){if(typeof i!="number")throw new TypeError(su(t)+"expected number, got "+typeof i);if(!Number.isSafeInteger(i)||i<0)throw new RangeError(su(t)+"expected integer >= 0, got "+i);return i}function wi(i,t,e=""){if(iu(i)&&(t===void 0||i.length===t))return i;t!==void 0&&id(t,"length");let n=iu(i),s=t!==void 0?` of length ${t}`:"",r=n?`length=${i.length}`:`type=${typeof i}`,o=su(e)+"expected Uint8Array"+s+", got "+r;throw n?new RangeError(o):new TypeError(o)}function ru(i){return new Uint32Array(i.buffer,i.byteOffset,Math.floor(i.byteLength/4))}var fr=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Hb(i){return i<<24&4278190080|i<<8&16711680|i>>>8&65280|i>>>24&255}function Gb(i){for(let t=0;t<i.length;t++)i[t]=Hb(i[t]);return i}var ou=fr?i=>i:Gb;function Ur(i,t){return!i.byteLength||!t.byteLength?!1:i.buffer===t.buffer&&i.byteOffset<t.byteOffset+t.byteLength&&t.byteOffset<i.byteOffset+i.byteLength}function Ym(i,t){if(i=wi(i),t=wi(t),i.length!==t.length)return!1;let e=0;for(let n=0;n<i.length;n++)e|=i[n]^t[n];return e===0}function sd(i,t,e=0){for(let n=e;n<i.length;n++)if(iu(i[n]))throw new TypeError(t?"AAD expected as a single argument":"AAD not supported")}function Vb(i){if(!i)return!0;let t=new Error("cannot encrypt() twice with same key + nonce");throw Object.defineProperty(t,"code",{value:"ERR_CIPHER_ENCRYPT_TWICE"}),t}var $m=(i,t)=>{function e(n,...s){if(wi(n,void 0,"key"),i.nonceLength!==void 0){let u=s[0];wi(u,i.varSizeNonce?void 0:i.nonceLength,"nonce"),s[0]=Km(u)}let r=i.tagLength,o=i.nonceLength!==void 0?1:0;i.withAAD||sd(s,!1,o),i.withAAD&&s[o]!==void 0&&wi(s[o],void 0,"AAD");let l=t(n,...s),a=(u,f)=>{if(f!==void 0){if(u!==2)throw new TypeError("cipher output not supported");wi(f,void 0,"output")}},c=!1;return{encrypt(u,f){return c=Vb(c),wi(u,void 0,"data"),a(l.encrypt.length,f),l.encrypt(u,f)},decrypt(u,f){if(wi(u,void 0,"data"),r&&u.length<r)throw new Error('"ciphertext" expected length >= tagLength='+r);return a(l.decrypt.length,f),l.decrypt(u,f)}}}return Object.assign(e,i),e};function Zm(i,t,e=!0){if(id(i,"expectedLength"),qm(e,"onlyAligned"),t===void 0)return new Uint8Array(i);if(wi(t,i,"output"),e&&!jm(t))throw new Error("invalid output, must be aligned");return t}function jm(i){return i.byteOffset%4===0}function Km(i){wi(i);let t=new Uint8Array(i.length);return t.set(i),t}function Je(i,t){return i<<t|i>>>32-t}function rd(i,t,e,n,s){let r=Zm(i,t,!1);if(t&&(Ur(r,e)||Ur(r,n)))throw new RangeError("output overlapping key or nonce is not supported");if(t&&s&&Ur(r,s))throw new RangeError("output overlapping AAD is not supported");return r}var Jm=4194304,Si=1/4194304,Xb=1/4294967296;function Qm(i,t){let e=0;for(let r=0;r<5;r++){let o=i[t+r]+e;e=Math.floor(o*Si),i[t+r]=o-e*Jm}let n=i[t+5]+e;e=Math.floor(n/1048576),i[t+5]=n-e*1048576;let s=i[t]+e*5;e=Math.floor(s*Si),i[t]=s-e*Jm;for(let r=1;r<5;r++){let o=i[t+r]+e;e=o>>>22,i[t+r]=o&4194303}n=i[t+5]+e,e=n>>>20,i[t+5]=n&1048575,s=i[t]+e*5,e=s>>>22,i[t]=s&4194303,i[t+1]+=e}function qb(i){let t=i[6],e=i[7],n=i[8],s=i[9],r=i[10],o=i[11],l=20*e,a=20*n,c=20*s,h=20*r,u=20*o;i[12]=t*t+e*u+n*h+s*c+r*a+o*l,i[13]=t*e+e*t+n*u+s*h+r*c+o*a,i[14]=t*n+e*e+n*t+s*u+r*h+o*c,i[15]=t*s+e*n+n*e+s*t+r*u+o*h,i[16]=t*r+e*s+n*n+s*e+r*t+o*u,i[17]=t*o+e*r+n*s+s*n+r*e+o*t,Qm(i,12)}function od(i,t,e){let n=i[0],s=i[1],r=i[2],o=i[3],l=i[4],a=i[5],c=i[6],h=i[7],u=i[8],f=i[9],p=i[10],d=i[11],_=i[12],m=i[13],g=i[14],y=i[15],R=i[16],v=i[17],A=20*h,S=20*u,x=20*f,M=20*p,j=20*d,b=20*m,C=20*g,H=20*y,F=20*R,k=20*v;for(let P=0;P<e;P+=8){let I=t[P],N=t[P+1],O=t[P+2],T=t[P+3],G=t[P+4],$=t[P+5],E=t[P+6],L=t[P+7];n+=I&4194303,s+=(I>>>22|N<<10)&4194303,r+=(N>>>12|O<<20)&4194303,o+=O>>>2&4194303,l+=(O>>>24|T<<8)&4194303,a+=T>>>14|262144;let U=G&4194303,W=(G>>>22|$<<10)&4194303,z=($>>>12|E<<20)&4194303,Y=E>>>2&4194303,tt=(E>>>24|L<<8)&4194303,ht=L>>>14|262144,mt=n*_+s*k+r*F+o*H+l*C+a*b+U*c+W*j+z*M+Y*x+tt*S+ht*A,pt=n*m+s*_+r*k+o*F+l*H+a*C+U*h+W*c+z*j+Y*M+tt*x+ht*S,vt=n*g+s*m+r*_+o*k+l*F+a*H+U*u+W*h+z*c+Y*j+tt*M+ht*x,ut=n*y+s*g+r*m+o*_+l*k+a*F+U*f+W*u+z*h+Y*c+tt*j+ht*M,X=n*R+s*y+r*g+o*m+l*_+a*k+U*p+W*f+z*u+Y*h+tt*c+ht*j,q=n*v+s*R+r*y+o*g+l*m+a*_+U*d+W*p+z*f+Y*u+tt*h+ht*c,B=mt*Si|0,V=pt*Si|0,nt=vt*Si|0,Z=ut*Si|0,J=X*Si|0,ct=q*Si|0,yt=(mt&4194303)+ct*20,dt=(pt&4194303)+B,K=(vt&4194303)+V,zt=(ut&4194303)+nt,Bt=(X&4194303)+Z,Ht=(q&4194303)+J;n=(yt&4194303)+(Ht>>>22)*20,s=(dt&4194303)+(yt>>>22),r=(K&4194303)+(dt>>>22),o=(zt&4194303)+(K>>>22),l=(Bt&4194303)+(zt>>>22),a=(Ht&4194303)+(Bt>>>22)}i[0]=n,i[1]=s,i[2]=r,i[3]=o,i[4]=l,i[5]=a}function au(i,t,e,n,s,r=262144){let o=i[6],l=i[7],a=i[8],c=i[9],h=i[10],u=i[11],f=20*l,p=20*a,d=20*c,_=20*h,m=20*u,g=i[0]+(t&4194303),y=i[1]+((t>>>22|e<<10)&4194303),R=i[2]+((e>>>12|n<<20)&4194303),v=i[3]+(n>>>2&4194303),A=i[4]+((n>>>24|s<<8)&4194303),S=i[5]+(s>>>14|r),x=g*o+y*m+R*_+v*d+A*p+S*f,M=g*l+y*o+R*m+v*_+A*d+S*p,j=g*a+y*l+R*o+v*m+A*_+S*d,b=g*c+y*a+R*l+v*o+A*m+S*_,C=g*h+y*c+R*a+v*l+A*o+S*m,H=g*u+y*h+R*c+v*a+A*l+S*o,F=x*Si|0,k=M*Si|0,P=j*Si|0,I=b*Si|0,N=C*Si|0,O=H*Si|0,T=(x&4194303)+O*20,G=(M&4194303)+F,$=(j&4194303)+k,E=(b&4194303)+P,L=(C&4194303)+I,U=(H&4194303)+N;i[0]=(T&4194303)+(U>>>22)*20,i[1]=(G&4194303)+(T>>>22),i[2]=($&4194303)+(G>>>22),i[3]=(E&4194303)+($>>>22),i[4]=(L&4194303)+(E>>>22),i[5]=(U&4194303)+(L>>>22)}function ad(i,t,e,n,s,r){t&=268435455,e&=268435452,n&=268435452,s&=268435452,i.fill(0,0,6),i[6]=t&4194303,i[7]=(t>>>22|e<<10)&4194303,i[8]=(e>>>12|n<<20)&4194303,i[9]=n>>>2&4194303,i[10]=(n>>>24|s<<8)&4194303,i[11]=s>>>14,r&&qb(i)}function tg(i,t,e,n){Qm(i,0);let s=i[0],r=i[1],o=i[2],l=i[3],a=i[4],c=i[5],h=s+5,u=h>>>22;h&=4194303;let f=r+u;u=f>>>22,f&=4194303;let p=o+u;u=p>>>22,p&=4194303;let d=l+u;u=d>>>22,d&=4194303;let _=a+u;u=_>>>22,_&=4194303;let m=c+u;u=m>>>20,m&=1048575;let g=-u,y=~g;s=s&y|h&g,r=r&y|f&g,o=o&y|p&g,l=l&y|d&g,a=a&y|_&g,c=c&y|m&g;let R=0;for(let v=0;v<4;v++){R=(v===0?(s|r<<22)>>>0:v===1?(r>>>10|o<<12)>>>0:v===2?(o>>>20|l<<2|a<<24)>>>0:(a>>>8|c<<14)>>>0)+t[v]+Math.floor(R*Xb);let S=R|0;e[n+v*4]=S,e[n+v*4+1]=S>>>8,e[n+v*4+2]=S>>>16,e[n+v*4+3]=S>>>24}}function ul(i,t,e,n,s,r=20){let o=i[0],l=i[1],a=i[2],c=i[3],h=t[0],u=t[1],f=t[2],p=t[3],d=t[4],_=t[5],m=t[6],g=t[7],y=s,R=e[0],v=e[1],A=e[2],S=o,x=l,M=a,j=c,b=h,C=u,H=f,F=p,k=d,P=_,I=m,N=g,O=y,T=R,G=v,$=A;for(let L=0;L<r;L+=2)S=S+b|0,O=Je(O^S,16),k=k+O|0,b=Je(b^k,12),S=S+b|0,O=Je(O^S,8),k=k+O|0,b=Je(b^k,7),x=x+C|0,T=Je(T^x,16),P=P+T|0,C=Je(C^P,12),x=x+C|0,T=Je(T^x,8),P=P+T|0,C=Je(C^P,7),M=M+H|0,G=Je(G^M,16),I=I+G|0,H=Je(H^I,12),M=M+H|0,G=Je(G^M,8),I=I+G|0,H=Je(H^I,7),j=j+F|0,$=Je($^j,16),N=N+$|0,F=Je(F^N,12),j=j+F|0,$=Je($^j,8),N=N+$|0,F=Je(F^N,7),S=S+C|0,$=Je($^S,16),I=I+$|0,C=Je(C^I,12),S=S+C|0,$=Je($^S,8),I=I+$|0,C=Je(C^I,7),x=x+H|0,O=Je(O^x,16),N=N+O|0,H=Je(H^N,12),x=x+H|0,O=Je(O^x,8),N=N+O|0,H=Je(H^N,7),M=M+F|0,T=Je(T^M,16),k=k+T|0,F=Je(F^k,12),M=M+F|0,T=Je(T^M,8),k=k+T|0,F=Je(F^k,7),j=j+b|0,G=Je(G^j,16),P=P+G|0,b=Je(b^P,12),j=j+b|0,G=Je(G^j,8),P=P+G|0,b=Je(b^P,7);let E=0;n[E++]=o+S|0,n[E++]=l+x|0,n[E++]=a+M|0,n[E++]=c+j|0,n[E++]=h+b|0,n[E++]=u+C|0,n[E++]=f+H|0,n[E++]=p+F|0,n[E++]=d+k|0,n[E++]=_+P|0,n[E++]=m+I|0,n[E++]=g+N|0,n[E++]=y+O|0,n[E++]=R+T|0,n[E++]=v+G|0,n[E++]=A+$|0}var Hs=Uint32Array.of(1634760805,857760878,2036477234,1797285236),xi=new Uint32Array(8),is=new Uint32Array(3),dr=new Uint32Array(4),Yb=dr.subarray(1),pr=new Uint8Array(64),xn=new Uint32Array(pr.buffer),cg=new Uint8Array(4096),eg=new Int32Array(cg.buffer),Gs=new Float64Array(18),Or=new Uint32Array(4),ld=new Uint8Array(16);function Fn(i,t){return i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24}var $b=4294967294*64;function ng(i){if(i>$b)throw new Error("arx: counter overflow")}function ig(i,t,e){i.length!==32&&wi(i,32,"arx key");for(let n=0;n<8;n++)xi[n]=Fn(i,n*4);if(e){if(t.length!==24)throw new Error("arx: extended nonce must be 24 bytes");for(let n=0;n<4;n++)dr[n]=Fn(t,n*4);ul(Hs,xi,Yb,xn,dr[0]),xi[0]=xn[0]-Hs[0]|0,xi[1]=xn[1]-Hs[1]|0,xi[2]=xn[2]-Hs[2]|0,xi[3]=xn[3]-Hs[3]|0,xi[4]=xn[12]-dr[0]|0,xi[5]=xn[13]-dr[1]|0,xi[6]=xn[14]-dr[2]|0,xi[7]=xn[15]-dr[3]|0,is[0]=0,is[1]=Fn(t,16),is[2]=Fn(t,20)}else{if(t.length!==12)throw new Error("arx: nonce must be 12 or 16 bytes");is[0]=Fn(t,0),is[1]=Fn(t,4),is[2]=Fn(t,8)}}function sg(i,t){let e=i.length,n=e-e%64,s=1;if(n>0)if(fr&&((i.byteOffset|t.byteOffset)&3)===0){let o=ru(i),l=ru(t),a=n/4;for(let c=0;c<a;c+=16,s++){ul(Hs,xi,is,xn,s);for(let h=0;h<16;h++)l[c+h]=o[c+h]^xn[h]}}else for(let o=0;o<n;o+=64,s++){ul(Hs,xi,is,xn,s),fr||ou(xn);for(let l=0;l<64;l++)t[o+l]=i[o+l]^pr[l]}let r=e-n;if(r>0){ul(Hs,xi,is,xn,s),fr||ou(xn);for(let o=0;o<r;o++)t[n+o]=i[n+o]^pr[o]}}function rg(i){let t=i.length,e=0;if(t>=128&&fr){let r=t-t%32;if((i.byteOffset&3)===0)od(Gs,new Int32Array(i.buffer,i.byteOffset,r/4),r/4),e=r;else{for(;e<r;){let o=Math.min(4096,r-e);cg.set(i.subarray(e,e+o)),od(Gs,eg,o>>>2),e+=o}eg.fill(0)}}let n=t-t%16;for(;e<n;e+=16)au(Gs,Fn(i,e),Fn(i,e+4),Fn(i,e+8),Fn(i,e+12));let s=t-n;if(s>0){xn.fill(0,0,4);for(let r=0;r<s;r++)pr[r]=i[n+r];au(Gs,Fn(pr,0),Fn(pr,4),Fn(pr,8),Fn(pr,12))}}function og(i,t,e,n,s){let r=t?t.length:0,o=fr&&(i.length>=128||r>=128);if(s){for(let l=0;l<4;l++)Or[l]=Fn(s,16+l*4)>>>0;ad(Gs,Fn(s,0),Fn(s,4),Fn(s,8),Fn(s,12),o)}else ul(Hs,xi,is,xn,0),Or[0]=xn[4],Or[1]=xn[5],Or[2]=xn[6],Or[3]=xn[7],ad(Gs,xn[0]|0,xn[1]|0,xn[2]|0,xn[3]|0,o);r>0&&rg(t),i.length>0&&rg(i),au(Gs,r|0,Math.floor(r/4294967296)|0,i.length|0,Math.floor(i.length/4294967296)|0),tg(Gs,Or,e,n)}function ag(i){xi.fill(0),is.fill(0),dr.fill(0),xn.fill(0),Gs.fill(0),Or.fill(0),i&&ld.fill(0)}function lg(i){return i===void 0?void 0:wi(i,void 0,"AAD").subarray(0,i.length)}function Zb(i){return(t,e,n,...s)=>(sd(s,!0),{encrypt(r,o){let l=lg(n),a=r.length;ng(a);let c=rd(a+16,o,t,e,l),h=c.subarray(0,a);try{ig(t,e,i);let u=r;return o&&Ur(r,h)&&r.byteOffset<h.byteOffset&&(h.set(r),u=h),sg(u,h),og(h,l,c,a),c}finally{ag(!1)}},decrypt(r,o){let l=lg(n),a=r.length-16;ng(a);let c=rd(a,o,t,e),h=r.subarray(0,a),u=r.subarray(a);try{if(ig(t,e,i),og(h,l,ld,0),!Ym(u,ld))throw new Error("invalid tag");let f=h;return o&&Ur(h,c)&&h.byteOffset<c.byteOffset&&(c.set(h),f=c),sg(f,c),c}finally{ag(!0)}}})}var hg=$m({blockSize:64,nonceLength:24,tagLength:16,withAAD:!0},Zb(!0));var ug=24,jb=i=>{if(!/^[0-9a-f]{64}$/i.test(i))throw new Error("pictures_key: 64 znaki szesnastkowe");return Uint8Array.from(i.match(/../g),t=>parseInt(t,16))};function fg(i,t){let e=new Uint8Array(i),n=t?hg(jb(t),e.subarray(0,ug)).decrypt(e.subarray(ug)):e;return JSON.parse(new TextDecoder().decode(n))}function dg(i,t){let e=[...String(i).matchAll(/rgb\((\d+),(\d+),(\d+)\)/g)].map(n=>[+n[1],+n[2],+n[3]]);return e.length?t?Array.from({length:t},(n,s)=>e[Math.min(e.length-1,Math.floor((s+.5)*e.length/t))]):e:null}var Kb=100,Jb=6e3;function pg(i,t){let e,n,s,r=0,o=!1,l=Date.now(),a=()=>{l=Date.now();let h=new URL(`/api/wled_ws/${encodeURIComponent(i)}`,location.href);h.protocol=h.protocol==="https:"?"wss:":"ws:";let u=e=new WebSocket(h);u.onmessage=f=>{o||u!==e||(l=Date.now(),n=f.data,r||(r=setTimeout(()=>{r=0,!o&&n!==s&&t(s=n)},Kb)))}},c=setInterval(()=>{if(document.hidden){l=0,e?.close();return}Date.now()-l<Jb||(s&&t(s=null),e?.close(),a())},2e3);return a(),()=>{o=!0,clearInterval(c),clearTimeout(r),e?.close()}}var Qb={light:["mdi:lightbulb-outline","💡"],input_boolean:["mdi:toggle-switch-outline","⚙️"],sensor:["mdi:thermometer","🌡️"],climate:["mdi:thermostat","🌡️"],switch:["mdi:power-plug-outline","🔌"],cover:["mdi:window-shutter","▤"]},tM=500,eM=700,nM=5*6e4,gg=1e3,iM={heat:"Grzanie",off:"Wył.",cool:"Chłodzenie",auto:"Auto",heat_cool:"Auto",dry:"Osuszanie",fan_only:"Nawiew"},sM={none:"Zwykły",away:"Poza domem",activity:"Aktywność",home:"W domu",eco:"Eko",comfort:"Komfort",sleep:"Sen",boost:"Boost"},rM={auto:"Auto",quiet:"Cichy",low:"Niski",medium_low:"Średnio niski",medium:"Średni",medium_high:"Średnio wysoki",high:"Wysoki",turbo:"Turbo"},ko=i=>typeof i=="string"?{entity:i}:i,oM=({kind:i,entity:t,slider:e,toggle:n,hold:s,modes:r})=>{if(i)return i;let o=t.split(".")[0];return s?"gate":o==="cover"?"cover":o==="climate"&&r?"modes":o==="light"?e?"slider":"switch":o==="climate"?"thermostat":o==="input_boolean"||o==="switch"&&n?"switch":o==="sensor"?"chip":"info"},mg=i=>String(i??"–").replace(".",","),bs=i=>!i||i.state==="unavailable"||i.state==="unknown",lu=i=>({opening:"otwiera się",closing:"zamyka się"})[i?.state];function fl(i,t,e){let n=!1,s;i.addEventListener("pointerdown",()=>{n=!1,clearTimeout(s),e&&(s=setTimeout(()=>{n=!0,e()},tM))});for(let r of["pointerup","pointerleave","pointercancel"])i.addEventListener(r,()=>clearTimeout(s));i.addEventListener("contextmenu",r=>r.preventDefault()),i.addEventListener("click",()=>{n||t(),n=!1})}function ss({entity:i,icon:t},e){let[n,s]=Qb[i?.split(".")[0]]??["mdi:circle-small","•"],r=customElements.get("ha-icon"),o=Object.assign(document.createElement(r?"ha-icon":"span"),{className:"icon"});r?o.setAttribute("icon",t||n):o.textContent=s,e.appendChild(o)}var aM=(i,t)=>i?.state==="active"&&i.attributes?.finishes_at?Math.max(0,Math.round((new Date(i.attributes.finishes_at)-t)/1e3)):0,lM=i=>[...i>=3600?[Math.floor(i/3600)]:[],Math.floor(i/60)%60,i%60].map((t,e)=>e?String(t).padStart(2,"0"):t).join(":"),cM=i=>String(i||"").split(":").reduce((t,e)=>t*60+ +e,0);function hM(i,t,e,n=96){let s=i.map(p=>[(p.lu??p.lc)*1e3,parseFloat(p.s)]).filter(p=>Number.isFinite(p[1])&&Number.isFinite(p[0]));if(!s.length)return null;let r=[],o=0,l=s[0][1];for(let p=0;p<n;p++){let d=t+(e-t)*(p+1)/n,_=0,m=0;for(;o<s.length&&s[o][0]<=d;)l=s[o++][1],_+=l,m++;r.push(m?_/m:l)}let a=Math.min(...r),c=Math.max(...r),h=Math.max(.1,(c-a)*.1),u=a-h,f=c+h;return{low:a,high:c,points:r.map((p,d)=>[d/(n-1),(p-u)/(f-u)])}}function cd(i,{onToggle:t,onMore:e,onCall:n,onHistory:s,onHide:r,dock:o=!1}){let l=i.appendChild(document.createElement("div"));l.className=o?"popup dock":"popup",l.hidden=!0;let a=(b,C,H,F={})=>H.appendChild(Object.assign(document.createElement(b),{className:C},F)),c=a("div","sheet",l),h=a("header","",c),u=a("b","",h),f=a("button","close",h,{type:"button",textContent:"✕"}),p=a("div","list",c);f.setAttribute("aria-label","Zamknij");let d=null,_=null,m=[],g=null,y=0,R=()=>{l.hidden=!0,clearInterval(g),m.forEach(b=>b.stop?.())};f.onclick=()=>{R(),r?.()},l.onclick=b=>{b.target===l&&R()};for(let b of["pointerdown","pointermove","keydown"])l.addEventListener(b,()=>{y=Date.now()});let v=({entity:b,name:C})=>C||_?.states[b]?.attributes?.friendly_name||b,A=bs,S=(b,C,H)=>fl(b,H,()=>e(C)),x=(b,C)=>{let H=a("div",`choice wide ${b}`,p),F=C&&a("small","",H,{textContent:C}),k=a("div","row",H),P=null,I=0,N,O=[];return{set(T,G,$,E=!1){H.hidden=!T?.length,F&&(F.hidden=H.hidden);let L=JSON.stringify(T);L!==N&&(N=L,k.replaceChildren(),O=(T||[]).map(W=>{let z=a("button","option",k,{type:"button"});return W.icon&&ss({icon:W.icon},z),a("span","",z,{textContent:W.name}),z.onclick=()=>{P=W.value,I=Date.now()+4e3,U(),z.send(W.value)},z}));let U=()=>O.forEach((W,z)=>{let Y=T[z].value===(P??G);W.classList.toggle("on",Y),W.setAttribute("aria-pressed",Y)});(P===G||Date.now()>I)&&(P=null),O.forEach(W=>{W.disabled=E,W.send=$}),U()}}},M={chip(b){let C=a("button","chip",p,{type:"button"});ss(b,C);let H=a("span","",C);S(C,b.entity,()=>e(b.entity));let F=()=>{let k=_?.states[b.entity];H.textContent=A(k)?`${v(b)}: niedostępne`:`${k.state} ${k.attributes?.unit_of_measurement??""}`.trim(),C.title=v(b)};return b.graph?[{draw:F},M.graph(b)]:{draw:F}},graph(b){let C=a("button","tile wide graph",p,{type:"button"}),H=a("div","top",C),F=a("span","name",H),k=a("span","value",H),P=C.appendChild(document.createElementNS("http://www.w3.org/2000/svg","svg"));P.setAttribute("viewBox","0 0 300 70"),P.setAttribute("preserveAspectRatio","none");let[I,N]=["fill","line"].map($=>{let E=document.createElementNS("http://www.w3.org/2000/svg","path");return E.setAttribute("class",$),P.appendChild(E),E});S(C,b.entity,()=>e(b.entity));let O=!0,T=async()=>{let $=Date.now(),E=$-24*36e5;try{let L=(await s(b.entity,new Date(E),new Date($)))?.[b.entity]||[],U=hM(L,E,$);if(!O)return;if(!U){k.textContent="brak danych";return}let W=U.points.map(([z,Y],tt)=>`${tt?"L":"M"}${(z*300).toFixed(1)} ${(68-Y*64).toFixed(1)}`).join("");N.setAttribute("d",W),I.setAttribute("d",W+"L300 70L0 70Z"),k.textContent=`${U.low.toFixed(1)}–${U.high.toFixed(1)} ${_?.states[b.entity]?.attributes?.unit_of_measurement??""}`}catch{O&&(k.textContent="brak historii")}};T();let G=setInterval(T,nM);return{draw(){F.textContent=`${v(b)}, 24 h`},stop(){O=!1,clearInterval(G)}}},info(b){let C=a("button",`tile${b.wide?" wide":""}`,p,{type:"button"});ss(b,C);let H=a("span","name",C),F=a("span","value",C);return S(C,b.entity,()=>e(b.entity)),{draw(){let k=_?.states[b.entity];H.textContent=v(b),C.classList.toggle("on",k?.state==="on"),F.textContent=A(k)?"niedostępne":k.state==="on"?"wł.":k.state==="off"?"wył.":k.state}}},switch(b){let C=a("button",`tile${b.wide?" wide":""}`,p,{type:"button"});ss(b,C);let H=a("span","name",C),F=a("span","value",C);S(C,b.entity,()=>{A(_?.states[b.entity])||t(b.entity)});let k=b.timer&&a("div","timer wide",p),P=k&&a("i","",k),I=k&&a("span","",k),N=()=>{if(!k)return;let O=_?.states[b.timer],T=aM(O,Date.now()),G=cM(O?.attributes?.duration);k.hidden=_?.states[b.entity]?.state!=="on"||!T,I.textContent=`${v(b)}: zostało ${lM(T)}`,P.style.width=`${G?Math.min(100,T/G*100):0}%`};return{tick:N,draw(){let O=_?.states[b.entity],T=O?.state==="on",G=O?.attributes?.brightness;H.textContent=v(b),C.classList.toggle("on",T),C.disabled=A(O),F.textContent=A(O)?"niedostępne":T?G?`${Math.round(G/2.55)}%`:"wł.":"wył.",N()}}},slider(b){let C=a("div",`tile slider${b.wide?" wide":""}`,p),H=a("i","",C),F=a("span","name",C),k=a("span","value",C),P=a("input","",C,{type:"range",min:0,max:100,step:1}),I=a("button","power",C,{type:"button"});ss(b,I),P.setAttribute("aria-label",v(b)),I.setAttribute("aria-label",`${v(b)}: włącz lub wyłącz`);let N=0,O=G=>{H.style.width=`${G}%`,k.textContent=G?`${G}%`:"wył.",C.classList.toggle("on",G>0)};P.oninput=()=>{N=Date.now()+6e4,O(+P.value)},P.onchange=()=>{N=Date.now()+1500;let G=+P.value;n("light",G?"turn_on":"turn_off",{entity_id:b.entity,...G&&{brightness_pct:G}})},S(I,b.entity,()=>{N=0,t(b.entity)});let T=()=>{let G=_?.states[b.entity];if(F.textContent=v(b),P.disabled=I.disabled=A(G),A(G)){H.style.width=0,k.textContent="niedostępne";return}if(Date.now()<N)return;let $=G.state==="on"?Math.max(1,Math.round((G.attributes?.brightness??255)/2.55)):0;P.value=$,O($)};return{draw:T,tick:T}},thermostat(b){let C=a("div","tile wide thermostat",p);ss(b,C);let H=a("button","name",C,{type:"button"}),F=a("span","",H),k=a("small","",H),[P,I,N]=[a("button","step",C,{type:"button",textContent:"−"}),a("span","target",C),a("button","step",C,{type:"button",textContent:"+"})];P.setAttribute("aria-label","Zmniejsz temperaturę"),N.setAttribute("aria-label","Zwiększ temperaturę"),S(H,b.entity,()=>e(b.entity));let O=null,T=null,G=0,$=L=>{let U=_?.states[b.entity]?.attributes||{},W=U.target_temp_step||.5,z=O??U.temperature;z!=null&&(O=+Math.min(U.max_temp??99,Math.max(U.min_temp??0,z+L*W)).toFixed(2),G=1/0,E(),clearTimeout(T),T=setTimeout(()=>{T=null,G=Date.now()+3e3,n("climate","set_temperature",{entity_id:b.entity,temperature:O})},eM))};P.onclick=()=>$(-1),N.onclick=()=>$(1);let E=()=>{let L=_?.states[b.entity],U=L?.attributes||{};O!==null&&(Date.now()>G||G!==1/0&&U.temperature===O)&&(O=null),F.textContent=b.modes?"Temperatura":v(b),P.disabled=N.disabled=A(L)||(U.temperature??null)===null,k.textContent=A(L)?"niedostępne":`teraz ${mg(U.current_temperature)} °C, ${L.state==="off"?"wyłączone":{heating:"grzeje",cooling:"chłodzi",drying:"osusza",fan:"wieje"}[U.hvac_action]||(L.state==="heat"?"nie grzeje":"czeka")}`,I.textContent=`${mg(O??U.temperature)} °C`};return{draw:E,tick:E}},modes(b){let C=M.thermostat(b),H=[["hvac_modes","",iM,"set_hvac_mode","hvac_mode"],["preset_modes","Program",sM,"set_preset_mode","preset_mode"],["fan_modes","Wentylator",rM,"set_fan_mode","fan_mode"]].map(([k,P,I,N,O])=>({row:x(k,P),key:k,names:I,service:N,field:O})),F=()=>{C.draw();let k=_?.states[b.entity],P=k?.attributes||{};for(let{row:I,key:N,names:O,service:T,field:G}of H)I.set((P[N]||[]).map($=>({value:$,name:O[$]||$})),G==="hvac_mode"?k?.state:P[G],$=>n("climate",T,{entity_id:b.entity,[G]:$}),A(k))};return{draw:F,tick:F}},cover(b){let C=a("div","tile slider wide cover",p),H=a("i","",C),F=a("span","name",C,{textContent:"Otwarcie"}),k=a("span","value",C),P=a("input","",C,{type:"range",min:0,max:100,step:5});P.setAttribute("aria-label",`${v(b)}: otwarcie`);let I=a("div","row wide",p),N=0,O=(E,L)=>n("cover",E,{entity_id:b.entity,...L}),T=[["Otwórz","open_cover"],["Stop","stop_cover"],["Zamknij","close_cover"]].map(([E,L])=>a("button","option",I,{type:"button",textContent:E,onclick:()=>{N=0,O(L)}})),G=E=>{H.style.width=`${E}%`,k.textContent=E?`${E}%`:"zamknięta"};P.oninput=()=>{N=Date.now()+6e4,G(+P.value)},P.onchange=()=>{N=Date.now()+2e3,O("set_cover_position",{position:+P.value})};let $=()=>{let E=_?.states[b.entity];if(P.disabled=A(E),T.forEach(U=>{U.disabled=A(E)}),F.textContent=lu(E)||"Otwarcie",A(E)){H.style.width=0,k.textContent="niedostępna";return}if(Date.now()<N)return;let L=E.attributes?.current_position??(E.state==="closed"?0:100);P.value=L,G(L)};return{draw:$,tick:$}},gate(b){let C=a("button","confirm wide",p,{type:"button"}),H=a("i","",C),F=a("span","",C),k=a("button","option wide",p,{type:"button",textContent:"Stop"}),P=!b.entity.startsWith("cover."),I=null,N=0,O=()=>{let E=_?.states[b.entity];I=null,C.classList.remove("go"),!A(E)&&(P?n("homeassistant","turn_on",{entity_id:b.entity}):n("cover",E.state==="closed"?"open_cover":"close_cover",{entity_id:b.entity}),N=Date.now()+2500,$())},T=()=>{clearTimeout(I),I=null,C.classList.remove("go")},G=()=>{C.disabled||I||(C.classList.add("go"),I=setTimeout(O,gg))};C.addEventListener("pointerdown",G),C.addEventListener("contextmenu",E=>E.preventDefault()),C.addEventListener("keydown",E=>{(E.key===" "||E.key==="Enter")&&(E.preventDefault(),E.repeat||G())});for(let E of["pointerup","pointerleave","pointercancel","keyup","blur"])C.addEventListener(E,T);k.onclick=()=>n("cover","stop_cover",{entity_id:b.entity});let $=()=>{let E=_?.states[b.entity],L=lu(E);k.hidden=P||!L,C.disabled=A(E)||!!L||Date.now()<N,F.textContent=A(E)?"Niedostępna":L?L[0].toUpperCase()+L.slice(1):Date.now()<N?"Wysłano":`Przytrzymaj, aby ${P||E.state==="closed"?"otworzyć":"zamknąć"}`};return{draw:$,tick:$,stop:T}},ventilation(b){let C=T=>_?.states[T],H=T=>C(T)?.state==="on",F=(T,G=1)=>{let $=C(T);return A($)?"–":`${Number.isFinite(+$.state)?(+$.state).toFixed(G).replace(".",","):$.state} ${$.attributes?.unit_of_measurement??""}`.trim()},k=a("div","row wide vent",p),P=[["power","ON/OFF","mdi:power"],["bypass","Bypass","mdi:arrow-decision"],["winter","Zima","mdi:snowflake"],["auto","Auto","mdi:home-floor-a"]].filter(([T])=>b[T]).map(([T,G,$])=>{let E=a("button","option",k,{type:"button"}),L=a("span","mark",E),U=a("span","",E),W;return S(E,b[T],()=>t(b[T])),()=>{let z=H(b[T]),Y=T==="winter";E.disabled=A(C(b[T])),E.classList.toggle("on",z||Y),E.classList.toggle("off",T==="power"&&!z);let tt=Y&&!z?"mdi:weather-sunny":$;tt!==W&&(W=tt,L.replaceChildren(),ss({icon:tt},L)),U.textContent=Y&&!z?"Lato":G}}),I=a("div","flow wide",p);I.innerHTML=`<svg viewBox="0 0 360 212" role="img" aria-label="Przepływ powietrza przez rekuperator">
        <defs><linearGradient id="vent-in"><stop offset=".25" stop-color="#5aa9ff"/><stop offset=".75" stop-color="#ffb35c"/></linearGradient><linearGradient id="vent-out"><stop offset=".25" stop-color="#8fa3bd"/><stop offset=".75" stop-color="#ff7d66"/></linearGradient></defs>
        <rect class="unit" x="106" y="30" width="148" height="116" rx="12"/><path class="core" d="M180 42L226 88L180 134L134 88Z"/>
        <path class="pipe" stroke="url(#vent-in)" d="M8 54H132L228 122H352"/><path class="pipe" stroke="url(#vent-out)" d="M352 54H228L132 122H8"/>
        <path class="tip" fill="#ffb35c" d="M344 115L356 122L344 129Z"/><path class="tip" fill="#8fa3bd" d="M16 115L4 122L16 129Z"/>
        <g class="text"><text x="6" y="18">Czerpnia</text><text class="v" data-k="outdoor" x="6" y="42"/><text x="354" y="18" text-anchor="end">Wywiew</text><text class="v" data-k="extract" x="354" y="42" text-anchor="end"/>
        <text x="6" y="104">Wyrzutnia</text><text class="v" data-k="exhaust" x="6" y="148"/><text x="354" y="104" text-anchor="end">Nawiew</text><text class="v" data-k="supply" x="354" y="148" text-anchor="end"/>
        <text class="d" data-k="extract_flow" x="354" y="76" text-anchor="end"/><text class="d" data-k="supply_flow" x="354" y="166" text-anchor="end"/>
        <text x="180" y="18" text-anchor="middle" data-k="consumption"/><text class="flag" data-f="bypass_open" x="98" y="180" text-anchor="end">Bypass</text><text class="flag" data-f="frost" x="98" y="200" text-anchor="end">Ochrona FPX</text>
        <text class="v" data-k="recovered" x="180" y="172" text-anchor="middle"/><text data-k="efficiency" x="180" y="194" text-anchor="middle"/></g></svg>`;let N=(T,G)=>{I.querySelector(`[data-k=${T}]`).textContent=G},O=x("vent","");return{draw(){P.forEach(T=>T());for(let T of["outdoor","extract","supply","exhaust"])N(T,F(b[T]));for(let T of["supply","extract"])N(`${T}_flow`,`${F(b[`${T}_flow`],0)}${b[`${T}_speed`]?` · ${F(b[`${T}_speed`],0)}`:""}`);N("consumption",A(C(b.consumption))?"":`pobiera ${F(b.consumption,0)}`),N("recovered",`odzysk ${F(b.recovered,0)}`),N("efficiency",`sprawność ${F(b.efficiency)}`);for(let T of["bypass_open","frost"]){let G=C(b[T])?.state;I.querySelector(`[data-f=${T}]`).classList.toggle("lit",G==="on"||G==="1")}I.classList.toggle("run",b.running?H(b.running):H(b.power)),O.set((b.modes||[]).map(T=>typeof T=="string"?{value:T,name:T}:{value:T.option,name:T.name||T.option,icon:T.icon}),C(b.mode)?.state,T=>n("select","select_option",{entity_id:b.mode,option:T}),A(C(b.mode)))}}}},j=()=>{l.hidden||m.forEach(b=>b.draw())};return{open(b){R(),d=b,p.replaceChildren(),u.textContent=b.title||"Akwarium",m=(b.entities||[]).map(ko).flatMap(C=>M[oM(C)](C)),l.hidden=!1,c.scrollTop=0,y=Date.now(),j(),g=setInterval(()=>{m.forEach(C=>C.tick?.()),d.auto_close&&Date.now()-y>d.auto_close*1e3&&R()},1e3)},update(b){_=b,j()},hide:R,height:()=>l.hidden?0:c.offsetHeight+14}}var xg=`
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
  .popup .flow .pipe{fill:none;stroke-width:9;stroke-linejoin:round;opacity:.35}.popup .flow.run .pipe{opacity:.95}.popup .flow text{fill:#b7c3d4;font-size:13px}.popup .flow .v{fill:#f4f7ff;font-size:17px;font-weight:650}.popup .flow .flag{opacity:.4}.popup .flow .flag.lit{opacity:1;fill:#ffa53c;font-weight:650}`;var zo=86,Ho=99,yg=Ho*.75,uM=56,_g=4,vg="43,2 84,26 84,73 43,97 2,73 2,26",fM={cover:"mdi:window-shutter",climate:"mdi:thermometer",light:"mdi:lightbulb-outline",script:"mdi:play-circle-outline",input_boolean:"mdi:toggle-switch-outline",switch:"mdi:power",media_player:"mdi:television",sensor:"mdi:gauge",binary_sensor:"mdi:window-open-variant"},ud=i=>i.entity?.split(".")[0],hd=i=>Number.isFinite(i)?`${i.toFixed(1).replace(".",",")}°`:"–";function dM(i){let t=[];for(let e=0;t.length<i;e++){let n=e%2?3:2,s=Math.min(n,i-t.length);for(let r=0;r<s;r++)t.push([r+(3-s)-(n===2?.5:0),e])}return t}var bg=(i,t)=>[...i.slice(0,_g),t,...i.slice(_g)],fd=(i,t)=>i.master?zs(i,t):t[i.entity]?.state==="on",dd=i=>!bs(i)&&i.state!=="closed",pM=i=>i?.attributes?.current_position??(dd(i)?100:0);function Mg(i,t){let e=t[i.entity],n=e?.attributes||{},s=ud(i),r={label:i.name||n.friendly_name||i.entity,icon:i.icon||fM[s],tone:""};if(s==="script")return{...r,sub:e?.state==="on"?"trwa":i.hold?"otwórz":"uruchom"};if(bs(e))return{...r,sub:"brak",tone:"dead"};if(s==="cover"){let l=dd(e),a=lu(e);if(i.hold)return{...r,sub:a||(l?"otwarta":"zamknięta"),tone:l?"bad":""};let c=pM(e);return{...r,...c>0&&{big:`${c}%`,icon:null},sub:a||(l?i.all?"otwarte":"otwarta":i.all?"zamknięte":"zamknięta"),tone:l?"on":"",fill:1-c/100}}if(s==="climate"){let l=e.state==="off";return{...r,icon:null,big:hd(n.current_temperature),sub:l?"wył.":`cel ${hd(n.temperature)}`,tone:n.hvac_action==="heating"?"heat":l?"":n.hvac_action==="cooling"?"on":""}}if(s==="binary_sensor")return{...r,sub:e.state==="on"?i.text||"otwarte":"zamknięte",tone:e.state==="on"?"bad":""};if(s==="sensor")return{...r,big:e.state,icon:null,sub:n.unit_of_measurement||""};let o=s==="media_player"?e.state!=="off"&&e.state!=="standby":fd(i,t);return{...r,sub:o?"wł.":"wył.",tone:o?"on":""}}var mM=(i,t)=>(i||[]).map(ko).filter(e=>{let n=t[e.entity];return!bs(n)&&!["off","closed"].includes(n.state)});function gM(i,t){let e=mM(i,t),n={label:"Menu",icon:"mdi:menu",tone:""};if(!e.length)return n;if(e.length>1)return{...n,icon:"mdi:alert-outline",sub:`otwarte: ${e.length}`,tone:"bad"};let{label:s,icon:r,sub:o}=Mg({hold:!0,...e[0]},t);return{label:s,icon:r,sub:o,tone:"bad"}}function xM(i,t){let e=(i.items||[]).map(ko),n={label:i.name,icon:i.icon,tone:"",sub:""};if(i.popup){let a=t[i.entity];return{...n,sub:bs(a)?"":a.state}}let s=a=>e.filter(c=>ud(c)===a),r=s("cover"),o=s("climate"),l=s("light");if(r.length){let a=r.filter(c=>dd(t[c.entity])).length;return{...n,sub:a?`otwarte: ${a}`:"zamknięte",tone:a?i.hold?"bad":"on":""}}if(o.length)return{...n,sub:hd(t[o[0].entity]?.attributes?.current_temperature),tone:o.some(a=>t[a.entity]?.attributes?.hvac_action==="heating")?"heat":""};if(l.length){let a=[...l,...s("switch")].filter(c=>fd(c,t)).length;return{...n,sub:a?`świeci: ${a}`:"zgaszone",tone:a?"on":""}}return n}function wg(i,t,{onToggle:e,onOff:n,onMore:s,onPick:r,onUnpick:o,onPopup:l,onOpen:a}){let c=(P,I,N)=>N.appendChild(Object.assign(document.createElement(P),{className:I})),h=c("div","hive-dim",i),u=c("nav","hive",i);u.setAttribute("aria-label","Sterowanie domem");let f={},p=null,d=null,_=null,m=[],g=null,y=0,R=t.groups||[],v=()=>(t.rooms?.[p]||[]).map(ko),A=P=>({view:()=>Mg(P,f),item:P,hold:()=>s(P.entity),tap:()=>{let I=ud(P);["cover","climate"].includes(I)||P.hold?(_=P,r(P),j()):["light","switch","input_boolean","script"].includes(I)?bs(f[P.entity])||e(P):s(P.entity)}}),S=P=>()=>{d=P,M(),H(!0)},x=()=>{if(!d)return[{nav:!0,view:()=>gM(t.alerts,f),tap:S("home")}];if(d==="home"){let N=p?v():[],O=N.length?N.map(A):R.map(T=>({view:()=>xM(T,f),tap:T.popup?()=>{F(),l(T.popup)}:S(T)}));return bg(O,{nav:!0,view:()=>({label:"Zamknij",icon:"mdi:close"}),tap:S(null)})}let P=d.items.map(ko).map(N=>({...d.hold&&{hold:!0},...N})),I=[];return d.all&&I.push(A({entity:d.all,name:"Wszystkie",all:!0})),d.off&&I.push({view:()=>({label:"Zgaś",sub:"te światła",icon:"mdi:lightbulb-off-outline"}),tap:()=>{let N=P.filter(O=>fd(O,f));N.length&&n(N)}}),bg([...I,...P.map(A)],{nav:!0,view:()=>({label:"Wróć",icon:"mdi:chevron-left"}),tap:S("home")})},M=()=>{_&&(_=null,o())},j=()=>m.forEach(P=>P.node.classList.toggle("sel",!!_&&P.item?.entity===_.entity)),b=()=>{let P=i.getBoundingClientRect(),I=P.width<700,N=dM(m.length),T=(N.at(-1)?.[1]??0)*yg+Ho,G=(a(!!d)||2)+16,$=P.height-12-(I?y||(d?uM:0):0),E=Math.max(.6,Math.min(1,($-G)/T));h.hidden=!d||!I,u.style.transform=`scale(${E})`,u.style.height=`${T}px`,u.style.top=`${$-T*E}px`,m.forEach((L,U)=>{let[W,z]=d?N[U]:[2,0];L.node.style.left=`${W*zo}px`,L.node.style.top=`${z*yg}px`})},C=()=>{for(let P of m)P.draw()},H=P=>{u.replaceChildren(),m=x().map((I,N)=>{let O=c("button",`cell${I.nav?" nav":""}`,u);O.type="button",P?O.style.animationDelay=`${N*20}ms`:O.style.animation="none",O.innerHTML=`<svg viewBox="0 0 ${zo} ${Ho}" aria-hidden="true"><polygon class="face" points="${vg}"/><g class="slats"></g><polygon class="edge" points="${vg}"/></svg><span class="in"></span>`;let T=O.querySelector(".in"),G=O.querySelector(".slats"),$;return fl(O,I.tap,I.hold),{...I,node:O,draw(){let E=I.view(),L=JSON.stringify(E);if(L===$)return;$=L;for(let W of["on","heat","bad","dead"])O.classList.toggle(W,E.tone===W);T.replaceChildren();let U=c("span","top",T);T.classList.toggle("short",!E.sub),E.big?c("b","",U).textContent=E.big:ss({entity:I.item?.entity,icon:E.icon},U),c("span","label",T).textContent=E.label,E.sub&&(c("small","sub",T).textContent=E.sub),G.innerHTML=E.fill>0?`<rect width="${zo}" height="${Ho*E.fill}"/>`+Array.from({length:9},(W,z)=>z*11+8).filter(W=>W<Ho*E.fill).map(W=>`<path d="M0 ${W}H${zo}"/>`).join(""):""}}}),C(),j(),b()},F=()=>{d=null,M(),H(!1)};h.onclick=F;let k=new ResizeObserver(b);return k.observe(i),H(!1),{update(P){P?.states!==g&&(g=P?.states,f=g||{},C())},show(P){P!==p&&(p=P,M(),d&&(d="home"),H(!!d))},open(P){let I=R.find(N=>N.name===P);I&&(M(),d=I,H(!0))},dock(P){y=P,P||(_=null),j(),b()},close:F,dispose:()=>k.disconnect()}}var Sg=`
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
  .hive b{font-size:19px;line-height:1.05;font-weight:650;font-variant-numeric:tabular-nums}.hive .label{line-height:1.1;max-width:74px;overflow-wrap:anywhere}.hive small{font-size:12px;line-height:1.1;color:#c3cfdf}`;var yM=(i,t)=>i.normal===void 0||!bs(t[i.entity])&&t[i.entity].state!==String(i.normal),_M=(i,t)=>new RegExp("^"+t.replaceAll(".","\\.").replaceAll("*",".*")+"$").test(i),Eg=(i,t,e=[])=>Object.keys(t).filter(n=>n.startsWith(i+".")&&!bs(t[n])&&!["off","closed"].includes(t[n].state)&&!e.some(s=>_M(n,s))).sort();function Tg(i,t,{onOpen:e,onMore:n,onToggle:s}){let r=i.appendChild(Object.assign(document.createElement("div"),{className:"badges",hidden:!0})),o=null,l=t.map(a=>{let c=r.appendChild(Object.assign(document.createElement("button"),{type:"button",className:a.normal===void 0?"":"alert",title:a.name||""}));c.setAttribute("aria-label",a.name||a.entity),ss(a,c);let h=0,u=a.double?()=>{h?(clearTimeout(h),h=0,s(a.double)):h=setTimeout(()=>{h=0,e(a)},280)}:()=>e(a);return fl(c,u,a.entity&&(()=>n(a.entity))),c.hidden=a.normal!==void 0,()=>{c.hidden=!yM(a,o)}});return{update(a){a?.states!==o&&(o=a?.states||{},l.forEach(c=>c()))},show(a){r.hidden=!a},height:()=>r.hidden?0:r.offsetHeight}}var Rg=`
.badges{position:absolute;left:10px;top:10px;right:10px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;pointer-events:none;z-index:1}
  .badges button{pointer-events:auto;display:flex;align-items:center;justify-content:center;width:38px;height:38px;padding:0;border-radius:50%;color:#b4b4b4;background:#2a2a2a;border:0;cursor:pointer;animation:hive-in .2s both;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  .badges[hidden],.badges button[hidden]{display:none}.badges .alert{color:#f00}.badges .icon{display:flex;--mdc-icon-size:21px}.badges button:active{background:#444}
  @media(prefers-reduced-motion:reduce){.badges button{animation:none}}@container (min-width:700px){.badges button{width:44px;height:44px}}`;var Ag=i=>eu.filter(t=>t.kind===i).map(t=>t.id),vM={rooms:["Pomieszczenie",bi.map(i=>i.id)],doors:["Drzwi",Ag("door")],windows:["Okno",Ag("window")],shutters:["Roleta",nu],lamps:["Lampa",Hh],outdoor:["Światło zewnętrzne",rl]},bM=/^[a-z_]+\.[a-z0-9_]+$/,MM=["type","name","title","icon","pictures","pictures_key","card_mod","visibility","navigate","text","exclude"];function Cg(i){let t={...i},e=[];for(let[n,[s,r]]of Object.entries(vM))i[n]&&(t[n]=Object.fromEntries(Object.entries(i[n]).filter(([o,l])=>r.includes(o)?!0:(e.push({kind:s,id:o,entity:l?.entity??l?.light}),!1))));return{config:t,unknown:e}}function Pg(i){let t=new Map,e=(n,s)=>{if(typeof n=="string")bM.test(n)&&!t.has(n)&&t.set(n,s.join(" › "));else if(n&&typeof n=="object")for(let[r,o]of Object.entries(n))MM.includes(r)||e(o,Array.isArray(n)?s:[...s,r])};return e(i,[]),[...t].map(([n,s])=>({entity:n,where:s}))}var Ig=(i,t)=>i.filter(({entity:e})=>!t[e]);function Lg(i,t){let e=i.appendChild(document.createElement("div"));e.className="popup problems",e.hidden=!0;let n=(h,u,f,p="")=>f.appendChild(Object.assign(document.createElement(h),{className:u,textContent:p})),s=n("div","sheet",e),r=n("header","",s),o=n("div","",s);n("b","",r,"Nieznane encje");let l=n("button","close",r,"✕");l.type="button",l.setAttribute("aria-label","Zamknij");let a=()=>{e.hidden=!0};l.onclick=a,e.onclick=h=>{h.target===e&&a()},t.onclick=()=>{e.hidden=!1};let c;return{hide:a,show(h,u){let f=JSON.stringify([h,u]),p=h.length+u.length;if(f===c)return;c=f,t.hidden=!p,t.textContent=`⚠ Nieznane: ${p}`,p||a();let d=(_,m,g)=>{if(g.length){n("h4","",o,_),n("small","",o,m);for(let[y,R]of g){let v=n("div","problem",o);n("b","",v,y),n("small","",v,R)}}};o.replaceChildren(),d("Nie ma ich w Home Assistant","Encja została usunięta, ma inną nazwę albo jej integracja jeszcze się nie uruchomiła.",u.map(_=>[_.entity,_.where])),d("Tej wersji karty nieznane","Zwykle znaczy to, że aplikacja trzyma w pamięci starszą wersję karty: zamknij ją całkiem i otwórz ponownie. Inaczej sprawdź pisownię.",h.map(_=>[`${_.kind}: ${_.id}`,_.entity||"bez encji"]))}}}var Dg=`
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
    </style><ha-card><div class="view"></div><div class="bar"></div></ha-card>`;let n=e.querySelector(".bar"),s=e.querySelector("ha-card"),r={onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a}),onMore:a=>this._moreInfo(a),onCall:(a,c,h)=>this._hass?.callService(a,c,h),onHistory:(a,c,h)=>this._hass.callWS({type:"history/history_during_period",start_time:c.toISOString(),end_time:h.toISOString(),entity_ids:[a],minimal_response:!0,no_attributes:!0})};t.menu&&(this._hive=wg(s,t.menu,{onToggle:a=>a.master?this._toggle(a):r.onToggle(a.entity),onOff:a=>this._hass?.callService("homeassistant","turn_off",{entity_id:a.map(c=>c.master||c.entity)}),onMore:a=>this._moreInfo(a),onPick:a=>{this._dock.open({title:a.name||this._hass?.states[a.entity]?.attributes?.friendly_name||a.entity,entities:[{...a,modes:!0}]}),this._hive.dock(this._dock.height())},onUnpick:()=>{this._dock.hide(),this._hive?.dock(0)},onPopup:a=>this._openPopup(a),onOpen:a=>(this._badges?.show(a),this._badges?.height()||0)}),t.menu.badges?.length&&(this._badges=Tg(s,t.menu.badges,{onOpen:a=>this._openBadge(a),onMore:a=>this._moreInfo(a),onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a})})),this._dock=cd(s,{...r,dock:!0,onHide:()=>this._hive.dock(0)})),this._popup=cd(s,r);let o=(a,c)=>n.appendChild(Object.assign(document.createElement("button"),{type:"button",textContent:a,onclick:c}));this._backButton=o("← Powrót",()=>this._zoomTo(null)),this._backButton.className="back",this._roomTitle=n.appendChild(Object.assign(document.createElement("div"),{className:"room"})),this._viewButton=o("",()=>{this._outside=!this._outside,this._showView()}),this._styleButton=o("Komiks",()=>{this._comic=!this._comic;try{localStorage.setItem(Og,this._comic?"comic":"normal")}catch{}this._showView()}),this._styleButton.hidden=t.style_switch===!1,this._chips=rl.filter(a=>t.outdoor?.[a]?.entity).map(a=>[a,o(wM[a],()=>this._toggle(t.outdoor[a]))]);let l=o("");l.className="warn",l.hidden=!0,this._problems=Lg(e.querySelector("ha-card"),l);try{this._scene=zm(e.querySelector(".view"),{wallHeight:Math.max(Bh,t.wall_height??Bh),elevation:t.elevation??70,azimuth:t.azimuth??0,labels:t.labels??!0,names:Object.fromEntries(Object.entries(t.rooms||{}).map(([a,c])=>[a,c.name])),mirror:t.mirror??!1,orientation:t.daylight?.orientation,interactive:t.interactive??!0,onZoom:t.room_zoom===!1?void 0:a=>this._zoomTo(a),onTap:(a,c)=>{let h=this._config;if(a==="surface"){if(Vh.includes(c))return;a="room"}if(a==="aquarium"&&h.aquarium){this._popup.open(h.aquarium);return}if(a==="lamp"&&h.lamps?.[c]?.master){this._toggle(h.lamps[c]);return}let u={room:h.rooms?.[c]?.light,door:h.doors?.[c]?.entity,window:h.windows?.[c]?.entity??h.shutters?.[Qn.find(f=>f.sashes.includes(c))?.id]?.entity,shutter:h.shutters?.[c]?.entity,lamp:Ug(h,c),outdoor:h.outdoor?.[c]?.entity,tv:h.tv?.entity}[a];u&&(["room","lamp","outdoor"].includes(a)?this._hass?.callService("homeassistant","toggle",{entity_id:u}):this._moreInfo(u))}})}catch(a){console.error("floorplan-3d-card",a),n.remove(),this._sync();let c=e.querySelector(".view");c.style.cssText="display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)",c.textContent=`Nie udało się uruchomić widoku 3D: ${a.message}`;return}this._clock=setInterval(()=>{this._tick(),this._syncNature()},5e3),this._sync(),this._showView(),this._loadPictures(this._scene)}async _loadPictures(t){let e=this._config.pictures;if(e)try{let n=typeof e=="string"?await fetch(e):null;if(n&&!n.ok)throw new Error(`${e}: ${n.status}`);let s=n?fg(await n.arrayBuffer(),this._config.pictures_key):e;await Promise.all(U0.filter(r=>String(s[r]).startsWith("data:image/")).map(async r=>{let o=await km(s[r]);this._scene===t?t.setPicture(r,o):o.dispose()}))}catch(n){console.warn("floorplan-3d-card: nie wczytano obrazów",n)}}_tick(){let t=z0(new Date,this._hass?.config?.time_zone);t.join()!==this._shownTime&&(this._shownTime=t.join(),this._scene.setTime(...t))}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_openPopup(t){let e=this._config[t];e&&this._popup.open(t==="ventilation"?{title:e.title||"Rekuperacja",entities:[{...e,kind:"ventilation"}]}:e)}_navigate(t){history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}_openBadge(t){t.open?this._openPopup(t.open):t.group?this._hive.open(t.group):t.list?this._popup.open({title:t.name,entities:Eg(t.list,this._hass?.states||{},t.exclude)}):t.navigate?this._navigate(t.navigate):this._moreInfo(t.entity)}_toggle(t){this._hass?.callService("homeassistant",zs(t,this._hass.states)?"turn_off":"turn_on",{entity_id:t.master||t.entity}),t.master&&this._hass?.states[t.entity]?.state==="off"&&this._hass.callService("homeassistant","turn_on",{entity_id:t.entity})}_zoomTo(t){this._popup.hide(),this._problems.hide(),this._zoom=t,this._hive?.show(t),this._scene.zoomTo(t),this._showView()}_showView(){this._scene.setOutside(this._outside),this._scene.setComic(this._comic),this._styleButton.classList.toggle("on",this._comic),this._styleButton.setAttribute("aria-pressed",this._comic),this._backButton.hidden=this._roomTitle.hidden=!this._zoom,this._roomTitle.textContent=this._zoom?this._config.rooms?.[this._zoom]?.name||bi.find(t=>t.id===this._zoom).name:"",this._viewButton.hidden=!!this._zoom||this._config.view_switch===!1,this._viewButton.textContent=this._outside?"Pokaż wnętrze":"Pokaż z zewnątrz";for(let[t,e]of this._chips)e.hidden=!this._outside||t==="sople"&&!this._season;this._syncLive()}_syncLive(){let t=this._config,e=this._hass?.states||{},n=t.outdoor?.led_front,s=r=>e[r.live]?.attributes?.entry_id;this._watch("led_front",this._outside&&zs(n,e)?s(n):void 0,30);for(let r of SM)this._watch(r,!this._outside&&zs(t.lamps?.[r],e)?s(t.lamps[r]):void 0)}_watch(t,e,n){let s=this._live[t];if(s?.entryId===e||(s?.end(),delete this._live[t],s?.leds&&this._plain(t),!e))return;let r=this._live[t]={entryId:e,leds:null};r.end=pg(e,o=>{r.leds=o&&dg(o,n),r.leds?this._scene.setLeds(t,r.leds):this._plain(t)})}_stopLive(){for(let t of Object.values(this._live||{}))t.end();this._live={}}_plain(t){t==="led_front"?this._plainLeds():this._plainLamp(t)}_plainLeds(){let t=this._config.outdoor?.led_front,e=this._hass?.states||{},n=e[t?.entity]?.attributes;this._scene.setOutdoor("led_front",zs(t,e),n?.rgb_color??void 0,(n?.brightness??255)/255)}_plainLamp(t){let e=this._config,n=this._hass?.states[Ug(e,t)],s=e.lamps?.[t]?.master,r=t==="lustro_wc"?Vm(n):n?.attributes?.rgb_color??e.lamps?.[t]?.color??Ng;this._scene.setLamp(t,n?.state==="on"&&(!s||this._hass.states[s]?.state==="on"),r,(n?.attributes?.brightness??255)/255)}_syncNature(){let t=this._config.daylight,e=this._hass;if(!t||!e||!this._scene)return;let n=e.config,s=e.states[t.sun]?.attributes,r=Number.isFinite(n?.latitude)&&!t.sun?Tm(new Date,n.latitude,n.longitude):s;if(!Number.isFinite(r?.elevation))return;let o={azimuth:r.azimuth,elevation:r.elevation,weather:_m(e.states[t.weather])},l=this._nature;l&&Math.abs(l.azimuth-o.azimuth)<.5&&Math.abs(l.elevation-o.elevation)<.15&&l.weather.clouds===o.weather.clouds&&l.weather.wet===o.weather.wet||(this._nature=o,this._scene.setNature(o))}_sync(){for(let c of[this._popup,this._dock,this._badges,this._hive])c?.update(this._hass);if(!this._scene)return;this._tick(),this._syncNature(),this._problems.show(this._unknown,this._hass?Ig(this._used,this._hass.states):[]);let t=this._config,e=this._hass?.states||{},s=[...Object.values(t.rooms||{}).map(c=>c.light),...["doors","windows","shutters","lamps","outdoor"].flatMap(c=>Object.values(t[c]||{}).flatMap(h=>[h.entity,h.master,h.live])),t.outdoor?.sople?.season,t.night?.entity,t.tv?.entity,t.tv?.ambilight,t.aquarium?.light].map(c=>e[c]);if(this._last&&s.every((c,h)=>c===this._last[h]))return;this._last=s;for(let[c,{light:h,color:u}]of Object.entries(t.rooms||{})){let f=e[h];this._scene.setRoomLight(c,f?.state==="on",f?.attributes?.rgb_color??u??Ng,(f?.attributes?.brightness??255)/255)}for(let c of Hh)(!this._live[c]?.leds||!zs(t.lamps[c],e))&&this._plainLamp(c);let r=e[t.tv?.ambilight],o=r?.attributes?.rgb_color,l=e[t.aquarium?.light];this._scene.setTv(nm(e[t.tv?.entity]),r?.state==="on"&&(o&&/manual|custom_color/i.test(r.attributes.effect||"")?[...o]:!0)),this._scene.setAquarium(l?.state==="on",(l?.attributes?.brightness??255)/255);let a=rl.map(c=>{let h=e[t.outdoor?.[c]?.entity],u=zs(t.outdoor?.[c],e);return c==="led_front"?(!u||!this._live.led_front?.leds)&&this._plainLeds():this._scene.setOutdoor(c,u,h?.attributes?.rgb_color??void 0,(h?.attributes?.brightness??255)/255),this._chips.find(([f])=>f===c)?.[1].classList.toggle("on",u),u});this._season=Wm(t.outdoor?.sople,e),this._scene.setSeason(this._season),this._scene.setNight(Xm(t.night,e,a.some(Boolean))),this._showView();for(let c of eu){let h=(c.kind==="door"?t.doors:t.windows)?.[c.id];this._scene.set(c.key,Hm(c,h,e[h?.entity]))}for(let c of nu)this._scene.set(`roleta:${c}`,Gm(e[t.shutters?.[c]?.entity]))}};customElements.get("floorplan-3d-card")||(customElements.define("floorplan-3d-card",pd),window.customCards=window.customCards||[],window.customCards.push({type:"floorplan-3d-card",name:"Rzut domu 2,5D",description:"Własny widok domu z góry"}));})();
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
