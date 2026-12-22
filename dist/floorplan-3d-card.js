(()=>{var is={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ss={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bu=0,qc=1,zu=2;var Es=1,Hu=2,_r=3,rs=0,Mn=1,be=2,ws=0,xr=1,_o=2,Yc=3,Zc=4,ku=5;var Ts=100,Gu=101,Vu=102,Wu=103,Xu=104,qu=200,Yu=201,Zu=202,Ju=203,Jc=204,$c=205,$u=206,Ku=207,ju=208,Qu=209,td=210,ed=211,nd=212,id=213,sd=214,va=0,Sa=1,Ma=2,$s=3,ba=4,Ea=5,wa=6,Ta=7,Kc=0,rd=1,od=2,Ri=0,jc=1,Qc=2,th=3,eh=4,nh=5,ih=6,sh=7;var rh=300,Vi=301,os=302,xo=303,yo=304,yn=1e3,vi=1001,Aa=1002,sn=1003,el=1004;var oh=1005;var vn=1006,ad=1007;var As=1008;var kn=1009,ah=1010,lh=1011,yr=1012,nl=1013,pi=1014,Fn=1015,mi=1016,il=1017,sl=1018,Rs=1020,ch=35902,hh=35899,uh=1021,dh=1022,gi=1023,bi=1026,Ci=1027,rl=1028,ol=1029,as=1030,al=1031;var ll=1033,vo=33776,So=33777,Mo=33778,bo=33779,cl=35840,hl=35841,ul=35842,dl=35843,fl=36196,pl=37492,ml=37496,gl=37488,_l=37489,Eo=37490,xl=37491,yl=37808,vl=37809,Sl=37810,Ml=37811,bl=37812,El=37813,wl=37814,Tl=37815,Al=37816,Rl=37817,Cl=37818,Pl=37819,Il=37820,Ll=37821,Dl=36492,Nl=36494,Ul=36495,Ol=36283,Fl=36284,wo=36285,Bl=36286;var Hr=2300,Ra=2301,xa=2302,Dc=2303,Nc=2400,Uc=2401,Oc=2402;var ld=3200;var zl=0,cd=1,Wi="",me="srgb",kr="srgb-linear",Gr="linear",Ge="srgb";var ya=7680;var hd=519,ud=512,dd=513,fd=514,fh=515,pd=516,md=517,ph=518,mh=519,gh=35044;var _h="300 es",ti=2e3,Ks=2001;function zf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Hf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hf.Float16Array=Float16Array);function kf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gd(){let i=Vr("canvas");return i.style.display="block",i}var qh={},js=null;function Wr(...i){let t="THREE."+i.shift();js?js("log",t,...i):console.log(t,...i)}function _d(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function le(...i){i=_d(i);let t="THREE."+i.shift();if(js)js("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ae(...i){i=_d(i);let t="THREE."+i.shift();if(js)js("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Si(...i){let t=i.join(" ");t in qh||(qh[t]=!0,le(...i))}function xd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var yd={[va]:va,[Ma]:wa,[ba]:ba,[$s]:Ea,[Sa]:Sa,[wa]:Ma,[Ta]:Ta,[Ea]:$s},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yh=1234567,Or=Math.PI/180,Qs=180/Math.PI;function Xi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function xh(i,t){return(i%t+t)%t}function Gf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Vf(i,t,e){return i!==t?(e-i)/(t-i):0}function Fr(i,t,e){return(1-e)*i+e*t}function Wf(i,t,e,n){return Fr(i,t,1-Math.exp(-e*n))}function Xf(i,t=1){return t-Math.abs(xh(i,t*2)-t)}function qf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Yf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Zf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Jf(i,t){return i+Math.random()*(t-i)}function $f(i){return i*(.5-Math.random())}function Kf(i){i!==void 0&&(Yh=i);let t=Yh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jf(i){return i*Or}function Qf(i){return i*Qs}function tp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ep(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function To(i){return Math.pow(2,Math.floor(Math.log2(i)))}function np(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function vh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bn={DEG2RAD:Or,RAD2DEG:Qs,generateUUID:Xi,clamp:ve,euclideanModulo:xh,mapLinear:Gf,inverseLerp:Vf,lerp:Fr,damp:Wf,pingpong:Xf,smoothstep:qf,smootherstep:Yf,randInt:Zf,randFloat:Jf,randFloatSpread:$f,seededRandom:Kf,degToRad:jf,radToDeg:Qf,isPowerOfTwo:tp,ceilPowerOfTwo:ep,floorPowerOfTwo:To,setQuaternionFromProperEuler:np,normalize:vh,denormalize:yh},vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(d!==y||l!==u||c!==p||h!==g){let f=l*u+c*p+h*g+d*y;f<0&&(u=-u,p=-p,g=-g,y=-y,f=-f);let m=1-a;if(f<.9995){let v=Math.acos(f),E=Math.sin(v);m=Math.sin(m*v)/E,a=Math.sin(a*v)/E,l=l*m+u*a,c=c*m+p*a,h=h*m+g*a,d=d*m+y*a}else{l=l*m+u*a,c=c*m+p*a,h=h*m+g*a,d=d*m+y*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*p-c*u,t[e+1]=l*g+h*u+c*d-a*p,t[e+2]=c*g+h*p+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oc.copy(this).projectOnVector(t),this.sub(oc)}reflect(t){return this.sub(oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new $,Zh=new Yn,ge=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],y=s[0],f=s[3],m=s[6],v=s[1],E=s[4],M=s[7],R=s[2],b=s[5],_=s[8];return r[0]=o*y+a*v+l*R,r[3]=o*f+a*E+l*b,r[6]=o*m+a*M+l*_,r[1]=c*y+h*v+d*R,r[4]=c*f+h*E+d*b,r[7]=c*m+h*M+d*_,r[2]=u*y+p*v+g*R,r[5]=u*f+p*E+g*b,r[8]=u*m+p*M+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,p=c*r-o*l,g=e*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(t,e)),this}rotate(t){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-t)),this}translate(t,e){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ac=new ge,Jh=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ip(){let i={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ge&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ge&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kr]:{primaries:t,whitePoint:n,transfer:Gr,toXYZ:Jh,fromXYZ:$h,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:me},outputColorSpaceConfig:{drawingBufferColorSpace:me}},[me]:{primaries:t,whitePoint:n,transfer:Ge,toXYZ:Jh,fromXYZ:$h,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:me}}}),i}var Ce=ip();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Is,Ca=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Is===void 0&&(Is=Vr("canvas")),Is.width=t.width,Is.height=t.height;let s=Is.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sp=0,tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lc(s[o].image)):r.push(lc(s[o]))}else r=lc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}var rp=0,cc=new $,Un=class i extends hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=vn,o=As,a=gi,l=kn,c=i.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Xi(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cc).x}get height(){return this.source.getSize(cc).y}get depth(){return this.source.getSize(cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yn:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yn:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=rh;Un.DEFAULT_ANISOTROPY=1;var $e=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],y=l[2],f=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(p+1)/2,R=(m+1)/2,b=(h+u)/4,_=(d+y)/4,x=(g+f)/4;return E>M&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=_/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=x/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=x/r),this.set(n,s,r,e),this}let v=Math.sqrt((f-g)*(f-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(f-g)/v,this.y=(d-y)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pa=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Pa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ia=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ue=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,u,p,g,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,p,g,y,f)}set(t,e,n,s,r,o,a,l,c,h,d,u,p,g,y,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=g,m[11]=y,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ls.setFromMatrixColumn(t,0).length(),r=1/Ls.setFromMatrixColumn(t,1).length(),o=1/Ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*d,g=a*h,y=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,g=c*h,y=c*d;e[0]=u+y*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,g=c*h,y=c*d;e[0]=u-y*a,e[4]=-o*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*d,g=a*h,y=a*d;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-u*d,e[8]=g*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+g,e[10]=u-y*d}else if(t.order==="XZY"){let u=o*l,p=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=o*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(op,t,ap)}lookAt(t,e,n){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Zi.crossVectors(n,Wn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Zi.crossVectors(n,Wn)),Zi.normalize(),Fo.crossVectors(Wn,Zi),s[0]=Zi.x,s[4]=Fo.x,s[8]=Wn.x,s[1]=Zi.y,s[5]=Fo.y,s[9]=Wn.y,s[2]=Zi.z,s[6]=Fo.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],y=n[6],f=n[10],m=n[14],v=n[3],E=n[7],M=n[11],R=n[15],b=s[0],_=s[4],x=s[8],N=s[12],S=s[1],L=s[5],X=s[9],O=s[13],V=s[2],et=s[6],it=s[10],st=s[14],Z=s[3],H=s[7],I=s[11],k=s[15];return r[0]=o*b+a*S+l*V+c*Z,r[4]=o*_+a*L+l*et+c*H,r[8]=o*x+a*X+l*it+c*I,r[12]=o*N+a*O+l*st+c*k,r[1]=h*b+d*S+u*V+p*Z,r[5]=h*_+d*L+u*et+p*H,r[9]=h*x+d*X+u*it+p*I,r[13]=h*N+d*O+u*st+p*k,r[2]=g*b+y*S+f*V+m*Z,r[6]=g*_+y*L+f*et+m*H,r[10]=g*x+y*X+f*it+m*I,r[14]=g*N+y*O+f*st+m*k,r[3]=v*b+E*S+M*V+R*Z,r[7]=v*_+E*L+M*et+R*H,r[11]=v*x+E*X+M*it+R*I,r[15]=v*N+E*O+M*st+R*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],y=t[7],f=t[11],m=t[15],v=l*p-c*u,E=a*p-c*d,M=a*u-l*d,R=o*p-c*h,b=o*u-l*h,_=o*d-a*h;return e*(y*v-f*E+m*M)-n*(g*v-f*R+m*b)+s*(g*E-y*R+m*_)-r*(g*M-y*b+f*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],y=t[13],f=t[14],m=t[15],v=e*a-n*o,E=e*l-s*o,M=e*c-r*o,R=n*l-s*a,b=n*c-r*a,_=s*c-r*l,x=h*y-d*g,N=h*f-u*g,S=h*m-p*g,L=d*f-u*y,X=d*m-p*y,O=u*m-p*f,V=v*O-E*X+M*L+R*S-b*N+_*x;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let et=1/V;return t[0]=(a*O-l*X+c*L)*et,t[1]=(s*X-n*O-r*L)*et,t[2]=(y*_-f*b+m*R)*et,t[3]=(u*b-d*_-p*R)*et,t[4]=(l*S-o*O-c*N)*et,t[5]=(e*O-s*S+r*N)*et,t[6]=(f*M-g*_-m*E)*et,t[7]=(h*_-u*M+p*E)*et,t[8]=(o*X-a*S+c*x)*et,t[9]=(n*S-e*X-r*x)*et,t[10]=(g*b-y*M+m*v)*et,t[11]=(d*M-h*b-p*v)*et,t[12]=(a*N-o*L-l*x)*et,t[13]=(e*L-n*N+s*x)*et,t[14]=(y*E-g*R-f*v)*et,t[15]=(h*R-d*E+u*v)*et,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,p=r*h,g=r*d,y=o*h,f=o*d,m=a*d,v=l*c,E=l*h,M=l*d,R=n.x,b=n.y,_=n.z;return s[0]=(1-(y+m))*R,s[1]=(p+M)*R,s[2]=(g-E)*R,s[3]=0,s[4]=(p-M)*b,s[5]=(1-(u+m))*b,s[6]=(f+v)*b,s[7]=0,s[8]=(g+E)*_,s[9]=(f-v)*_,s[10]=(1-(u+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ls.set(s[0],s[1],s[2]).length(),a=Ls.set(s[4],s[5],s[6]).length(),l=Ls.set(s[8],s[9],s[10]).length();r<0&&(o=-o),oi.copy(this);let c=1/o,h=1/a,d=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,e.setFromRotationMatrix(oi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ti,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===ti)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ks)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ti,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===ti)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Ks)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ls=new $,oi=new Ue,op=new $(0,0,0),ap=new $(1,1,1),Zi=new $,Fo=new $,Wn=new $,Kh=new Ue,jh=new Yn,zi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jh.setFromEuler(this),this.setFromQuaternion(jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lp=0,Qh=new $,Ds=new Yn,Di=new Ue,Bo=new $,wr=new $,cp=new $,hp=new Yn,tu=new $(1,0,0),eu=new $(0,1,0),nu=new $(0,0,1),iu={type:"added"},up={type:"removed"},Ns={type:"childadded",child:null},hc={type:"childremoved",child:null},uc=!0,dc=!0,hn=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new $,e=new zi,n=new Yn,s=new $(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new ge}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=uc,this.matrixWorldAutoUpdate=dc,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(tu,t)}rotateY(t){return this.rotateOnAxis(eu,t)}rotateZ(t){return this.rotateOnAxis(nu,t)}translateOnAxis(t,e){return Qh.copy(t).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tu,t)}translateY(t){return this.translateOnAxis(eu,t)}translateZ(t){return this.translateOnAxis(nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bo.copy(t):Bo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(wr,Bo,this.up):Di.lookAt(Bo,wr,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(Di),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(iu),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(up),hc.child=t,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(iu),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dc=t}};hn.DEFAULT_UP=new $(0,1,0);var Ne=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},dp={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let f=e.getJointPose(y,n),m=this._getHandJoint(c,y);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},fs={h:0,s:0,l:0};function fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=xh(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=fc(o,r,t+1/3),this.g=fc(o,r,t),this.b=fc(o,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=me){function n(r){r!==void 0&&parseFloat(r)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){let n=vd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return Ce.workingToColorSpace(Rn.copy(this),t),Math.round(ve(Rn.r*255,0,255))*65536+Math.round(ve(Rn.g*255,0,255))*256+Math.round(ve(Rn.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(Rn.copy(this),e);let n=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=me){Ce.workingToColorSpace(Rn.copy(this),t);let e=Rn.r,n=Rn.g,s=Rn.b;return t!==me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(fs),ai.s===0&&(ai.h=fs.h),fs.s===0&&(fs.h=ai.h);let n=Fr(ai.h,fs.h,e),s=Fr(ai.s,fs.s,e),r=Fr(ai.l,fs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new re;re.NAMES=vd;var qr=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new $,Ni=new $,pc=new $,Ui=new $,Us=new $,Os=new $,su=new $,mc=new $,gc=new $,_c=new $,xc=new $e,yc=new $e,vc=new $e,ir=class i{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),Ni.subVectors(n,e),pc.subVectors(t,e);let o=li.dot(li),a=li.dot(Ni),l=li.dot(pc),c=Ni.dot(Ni),h=Ni.dot(pc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return xc.setScalar(0),yc.setScalar(0),vc.setScalar(0),xc.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,n),vc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xc,r.x),o.addScaledVector(yc,r.y),o.addScaledVector(vc,r.z),o}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),Ni.subVectors(t,e),li.cross(Ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),li.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Us.subVectors(s,n),Os.subVectors(r,n),mc.subVectors(t,n);let l=Us.dot(mc),c=Os.dot(mc);if(l<=0&&c<=0)return e.copy(n);gc.subVectors(t,s);let h=Us.dot(gc),d=Os.dot(gc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Us,o);_c.subVectors(t,r);let p=Us.dot(_c),g=Os.dot(_c);if(g>=0&&p<=g)return e.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Os,a);let f=h*g-p*d;if(f<=0&&d-h>=0&&p-g>=0)return su.subVectors(r,s),a=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(su,a);let m=1/(f+y+u);return o=y*m,a=u*m,e.copy(n).addScaledVector(Us,o).addScaledVector(Os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(t.matrixWorld),this.union(zo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Tr),Ho.subVectors(this.max,Tr),Fs.subVectors(t.a,Tr),Bs.subVectors(t.b,Tr),zs.subVectors(t.c,Tr),!Sc(fp,Fs,Bs,zs,Ho)))return!1;Ji.subVectors(Bs,Fs),$i.subVectors(zs,Bs),ps.subVectors(Fs,zs);let e=[0,-Ji.z,Ji.y,0,-$i.z,$i.y,0,-ps.z,ps.y,Ji.z,0,-Ji.x,$i.z,0,-$i.x,ps.z,0,-ps.x,-Ji.y,Ji.x,0,-$i.y,$i.x,0,-ps.y,ps.x,0];return Sc(e,Fs,Bs,zs,Ho)?(ko.crossVectors(Ji,$i),e=[ko.x,ko.y,ko.z],Sc(e,Fs,Bs,zs,Ho)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new $,new $,new $,new $,new $,new $,new $,new $],ci=new $,zo=new Ei,Fs=new $,Bs=new $,zs=new $,Ji=new $,$i=new $,ps=new $,Tr=new $,Ho=new $,ko=new $,ms=new $,fp=[1,0,0,0,1,0,0,0,1];function Sc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ms.fromArray(i,r);let a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ln=new $,Go=new vt,pp=0,Hn=class extends hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?Hl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Go.fromBufferAttribute(this,e),Go.applyMatrix3(t),this.setXY(e,Go.x,Go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vh(t,this.array)}};var sr=class extends Hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rr=class extends Hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends Hn{constructor(t,e,n){super(new Float32Array(t),e,n)}},mp=new Ei,Ar=new $,Mc=new $,wi=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(Mc)),this.expandByPoint(Ar.copy(t.center).sub(Mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gp=0,Qn=new Ue,bc=new hn,Hs=new $,Xn=new Ei,Rr=new Ei,xi=new $,Vo=new $,Wo=new $,Le=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zf(t)?rr:sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return bc.lookAt(t),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vo.addVectors(this.boundingBox.min,Xn.min),Wo.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(Vo),this.boundingBox.expandByPoint(Wo)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Vo.addVectors(Xn.min,Rr.min),Wo.addVectors(Xn.max,Rr.max),Xn.expandByPoint(Vo),Xn.expandByPoint(Wo)):(Xn.expandByPoint(Rr.min),Xn.expandByPoint(Rr.max))}Xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)xi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xi.fromBufferAttribute(a,c),l&&(Hs.fromBufferAttribute(t,c),xi.add(Hs)),s=Math.max(s,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new $,l[N]=new $;let h=new $,d=new $,u=new $,p=new vt,g=new vt,y=new vt,f=new $,m=new $;function v(N,S,L){c[N]=c[S]=c[L]=1,h.fromBufferAttribute(n,N),d.fromBufferAttribute(n,S),u.fromBufferAttribute(n,L),p.fromBufferAttribute(r,N),g.fromBufferAttribute(r,S),y.fromBufferAttribute(r,L),d.sub(h),u.sub(h),g.sub(p),y.sub(p);let X=1/(g.x*y.y-y.x*g.y);isFinite(X)&&(f.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(X),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(X),a[N].add(f),a[S].add(f),a[L].add(f),l[N].add(m),l[S].add(m),l[L].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let N=0,S=E.length;N<S;++N){let L=E[N],X=L.start,O=L.count;for(let V=X,et=Math.min(t.count,X+O);V<et;V+=3)v(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let M=new $,R=new $,b=new $,_=new $;function x(N){b.fromBufferAttribute(s,N),_.copy(b);let S=a[N];M.copy(S),M.sub(b.multiplyScalar(b.dot(S))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),R.crossVectors(_,S);let X=R.dot(l[N])<0?-1:1;o.setXYZW(N,M.x,M.y,M.z,X)}for(let N=0,S=n.count;N<S;++N)c[N]&&x(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,h=new $,d=new $;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),y=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,f),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,f),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xi.fromBufferAttribute(t,e),xi.normalize(),t.setXYZ(e,xi.x,xi.y,xi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let y=0,f=l.length;y<f;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let m=0;m<h;m++)u[g++]=c[p++]}return new Hn(u,h,d)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gh,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ru(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ru(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ru(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Nn=new $,or=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Hl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vh(t,this.data.array)}},Ec=new $,_p=new $,xp=new ge,qn=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ec.subVectors(n,e).cross(_p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xp.getNormalMatrix(t),s=this.coplanarPoint(Ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yp=0,ui=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=xr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=$c,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ya,this.stencilZFail=ya,this.stencilZPass=ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ar=class extends ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ks,Cr=new $,Gs=new $,Vs=new $,Ws=new vt,Pr=new vt,Sd=new Ue,Xo=new $,Ir=new $,qo=new $,ou=new vt,wc=new vt,au=new vt,Zr=class extends hn{constructor(t=new ar){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new Le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yr(e,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new or(n,3,0,!1)),ks.setAttribute("uv",new or(n,2,3,!1))}this.geometry=ks,this.material=t,this.center=new vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ae('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),Sd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Vs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Yo(Xo.set(-.5,-.5,0),Vs,o,Gs,s,r),Yo(Ir.set(.5,-.5,0),Vs,o,Gs,s,r),Yo(qo.set(.5,.5,0),Vs,o,Gs,s,r),ou.set(0,0),wc.set(1,0),au.set(1,1);let a=t.ray.intersectTriangle(Xo,Ir,qo,!1,Cr);if(a===null&&(Yo(Ir.set(-.5,.5,0),Vs,o,Gs,s,r),wc.set(0,1),a=t.ray.intersectTriangle(Xo,qo,Ir,!1,Cr),a===null))return;let l=t.ray.origin.distanceTo(Cr);l<t.near||l>t.far||e.push({distance:l,point:Cr.clone(),uv:ir.getInterpolation(Cr,Xo,Ir,qo,ou,wc,au,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Yo(i,t,e,n,s,r){Ws.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Pr.x=r*Ws.x-s*Ws.y,Pr.y=s*Ws.x+r*Ws.y):Pr.copy(Ws),i.copy(t),i.x+=Pr.x,i.y+=Pr.y,i.applyMatrix4(Sd)}var Fi=new $,Tc=new $,Zo=new $,Jo=new $,Hi=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tc.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),Jo.copy(this.origin).sub(Tc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Zo),a=Jo.dot(this.direction),l=-Jo.dot(Zo),c=Jo.lengthSq(),h=Math.abs(1-o*o),d,u,p,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Tc).addScaledVector(Zo,u),p}intersectSphere(t,e){if(t.radius<0)return null;Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,p=t.z-o.z,g=e.x-o.x,y=e.y-o.y,f=e.z-o.z,m=n.x-o.x,v=n.y-o.y,E=n.z-o.z,M=Math.abs(l),R=Math.abs(c),b=Math.abs(h),_,x,N,S,L,X,O,V,et,it,st,Z;if(M>=R&&M>=b?(N=l,X=d,et=g,Z=m,l>=0?(_=c,x=h,S=u,L=p,O=y,V=f,it=v,st=E):(_=h,x=c,S=p,L=u,O=f,V=y,it=E,st=v)):R>=b?(N=c,X=u,et=y,Z=v,c>=0?(_=h,x=l,S=p,L=d,O=f,V=g,it=E,st=m):(_=l,x=h,S=d,L=p,O=g,V=f,it=m,st=E)):(N=h,X=p,et=f,Z=E,h>=0?(_=l,x=c,S=d,L=u,O=g,V=y,it=m,st=v):(_=c,x=l,S=u,L=d,O=y,V=g,it=v,st=m)),N===0)return null;let H=_/N,I=x/N,k=1/N,Y=S-H*X,j=L-I*X,C=O-H*et,B=V-I*et,Q=it-H*Z,at=st-I*Z,rt=Q*B-at*C,lt=Y*at-j*Q,K=C*j-B*Y;if(s){if(rt<0||lt<0||K<0)return null}else if((rt<0||lt<0||K<0)&&(rt>0||lt>0||K>0))return null;let D=rt+lt+K;if(D===0)return null;let U=k*(rt*X+lt*et+K*Z);return(D>0?U<0:U>0)?null:this.at(U/D,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},On=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lu=new Ue,gs=new Hi,$o=new wi,cu=new $,Ko=new $,jo=new $,Qo=new $,hu=new $,uu=new $,du=new $,ta=new vt,ea=new vt,na=new vt,Ac=new $e,ia=new $e,fu=new $,sa=new $,Ze=class extends hn{constructor(t=new Le,e=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ia.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Ac.fromBufferAttribute(o[c],e),a?ia.addScaledVector(Ac,d):ia.addScaledVector(Ac.sub(n),d))}n.add(ia)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!($o.containsPoint(gs.origin)===!1&&(gs.intersectSphere($o,cu)===null||gs.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(lu.copy(r).invert(),gs.copy(t.ray).applyMatrix4(lu),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let f=u[g],m=o[f.materialIndex],v=Math.max(f.start,p.start),E=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let M=v,R=E;M<R;M+=3){let b=a.getX(M),_=a.getX(M+1),x=a.getX(M+2);s=ra(this,m,t,n,c,h,d,b,_,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let f=g,m=y;f<m;f+=3){let v=a.getX(f),E=a.getX(f+1),M=a.getX(f+2);s=ra(this,o,t,n,c,h,d,v,E,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let f=u[g],m=o[f.materialIndex],v=Math.max(f.start,p.start),E=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let M=v,R=E;M<R;M+=3){let b=M,_=M+1,x=M+2;s=ra(this,m,t,n,c,h,d,b,_,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let f=g,m=y;f<m;f+=3){let v=f,E=f+1,M=f+2;s=ra(this,o,t,n,c,h,d,v,E,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function vp(i,t,e,n,s,r,o,a){let l;if(t.side===Mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===rs,a),l===null)return null;sa.copy(a),sa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(sa);return c<e.near||c>e.far?null:{distance:c,point:sa.clone(),object:i}}function ra(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ko),i.getVertexAttribute("position",l,jo),i.getVertexAttribute("position",c,Qo);let h=vp(i,t,e,n,Ko,jo,Qo,fu);if(h){let d=new $;ir.getBarycoord(fu,Ko,jo,Qo,d),s&&(i.getVertexAttribute("uv",a,ta),i.getVertexAttribute("uv",l,ea),i.getVertexAttribute("uv",c,na),h.uv=new vt().addScaledVector(ta,d.x).addScaledVector(ea,d.y).addScaledVector(na,d.z)),r&&(i.getVertexAttribute("uv1",a,ta),i.getVertexAttribute("uv1",l,ea),i.getVertexAttribute("uv1",c,na),h.uv1=new vt().addScaledVector(ta,d.x).addScaledVector(ea,d.y).addScaledVector(na,d.z)),o&&(i.getVertexAttribute("normal",a,hu),i.getVertexAttribute("normal",l,uu),i.getVertexAttribute("normal",c,du),h.normal=new $().addScaledVector(hu,d.x).addScaledVector(uu,d.y).addScaledVector(du,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new $,materialIndex:0};ir.getNormal(Ko,jo,Qo,u.normal),h.face=u,h.barycoord=d}return h}var xs=class extends Un{constructor(t=null,e=1,n=1,s,r,o,a,l,c=sn,h=sn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class extends Hn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xs=new Ue,pu=new Ue,oa=[],mu=new Ei,Sp=new Ue,Lr=new Ze,Dr=new wi,ji=class extends Ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),mu.copy(t.boundingBox).applyMatrix4(Xs),this.boundingBox.union(mu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),Dr.copy(t.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),t.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),pu.multiplyMatrices(n,Xs),Lr.matrixWorld=pu,Lr.raycast(t,oa);for(let o=0,a=oa.length;o<a;o++){let l=oa[o];l.instanceId=r,l.object=this,e.push(l)}oa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xs(new Float32Array(s*this.count),s,this.count,rl,Fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new wi,Mp=new vt(.5,.5),aa=new $,Qi=class{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],g=r[8],y=r[9],f=r[10],m=r[11],v=r[12],E=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-o,p-h,m-g,R-v).normalize(),s[1].setComponents(c+o,p+h,m+g,R+v).normalize(),s[2].setComponents(c+a,p+d,m+y,R+E).normalize(),s[3].setComponents(c-a,p-d,m-y,R-E).normalize(),n)s[4].setComponents(l,u,f,M).normalize(),s[5].setComponents(c-l,p-u,m-f,R-M).normalize();else if(s[4].setComponents(c-l,p-u,m-f,R-M).normalize(),e===ti)s[5].setComponents(c+l,p+u,m+f,R+M).normalize();else if(e===Ks)s[5].setComponents(l,u,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=Mp.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(aa.x=s.normal.x>0?t.max.x:t.min.x,aa.y=s.normal.y>0?t.max.y:t.min.y,aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gu=new Ue,La=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(gu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var cr=class extends ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Da=new $,Na=new $,_u=new Ue,Nr=new Hi,la=new wi,Rc=new $,xu=new $,Ua=class extends hn{constructor(t=new Le,e=new cr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Da.fromBufferAttribute(e,s-1),Na.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Da.distanceTo(Na);t.setAttribute("lineDistance",new ne(n,1))}else le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(s),la.radius+=r,t.ray.intersectsSphere(la)===!1)return;_u.copy(s).invert(),Nr.copy(t.ray).applyMatrix4(_u);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=p,f=g-1;y<f;y+=c){let m=h.getX(y),v=h.getX(y+1),E=ca(this,t,Nr,l,m,v,y);E&&e.push(E)}if(this.isLineLoop){let y=h.getX(g-1),f=h.getX(p),m=ca(this,t,Nr,l,y,f,g-1);m&&e.push(m)}}else{let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=p,f=g-1;y<f;y+=c){let m=ca(this,t,Nr,l,y,y+1,y);m&&e.push(m)}if(this.isLineLoop){let y=ca(this,t,Nr,l,g-1,p,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ca(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Da.fromBufferAttribute(a,s),Na.fromBufferAttribute(a,r),e.distanceSqToSegment(Da,Na,Rc,xu)>n)return;Rc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Rc);if(!(c<t.near||c>t.far))return{distance:c,point:xu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var yu=new $,vu=new $,Jr=class extends Ua{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)yu.fromBufferAttribute(e,s),vu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+yu.distanceTo(vu);t.setAttribute("lineDistance",new ne(n,1))}else le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var hr=class extends ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Su=new Ue,Fc=new Hi,ha=new wi,ua=new $,$r=class extends hn{constructor(t=new Le,e=new hr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(s),ha.radius+=r,t.ray.intersectsSphere(ha)===!1)return;Su.copy(s).invert(),Fc.copy(t.ray).applyMatrix4(Su);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=u,y=p;g<y;g++){let f=c.getX(g);ua.fromBufferAttribute(d,f),Mu(ua,f,l,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=u,y=p;g<y;g++)ua.fromBufferAttribute(d,g),Mu(ua,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mu(i,t,e,n,s,r,o){let a=Fc.distanceSqToPoint(i);if(a<e){let l=new $;Fc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Kr=class extends Un{constructor(t=[],e=Vi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sn=class extends Un{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends Un{constructor(t,e,n=pi,s,r,o,a=sn,l=sn,c,h=bi,d=1){if(h!==bi&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},jr=class extends ki{constructor(t,e=pi,n=Vi,s,r,o=sn,a=sn,l,c=bi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qr=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ze=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2));function g(y,f,m,v,E,M,R,b,_,x,N){let S=M/_,L=R/x,X=M/2,O=R/2,V=b/2,et=_+1,it=x+1,st=0,Z=0,H=new $;for(let I=0;I<it;I++){let k=I*L-O;for(let Y=0;Y<et;Y++){let j=Y*S-X;H[y]=j*v,H[f]=k*E,H[m]=V,c.push(H.x,H.y,H.z),H[y]=0,H[f]=0,H[m]=b>0?1:-1,h.push(H.x,H.y,H.z),d.push(Y/_),d.push(1-I/x),st+=1}}for(let I=0;I<x;I++)for(let k=0;k<_;k++){let Y=u+k+et*I,j=u+k+et*(I+1),C=u+(k+1)+et*(I+1),B=u+(k+1)+et*I;l.push(Y,j,B),l.push(j,C,B),Z+=6}a.addGroup(p,Z,N),p+=Z,u+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ys=class i extends Le{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,p=2*d+u,g=n*2+r,y=s+1,f=new $,m=new $;for(let v=0;v<=g;v++){let E=0,M=0,R=0,b=0;if(v<=n){let N=v/n,S=N*Math.PI/2;M=-h-t*Math.cos(S),R=t*Math.sin(S),b=-t*Math.cos(S),E=N*d}else if(v<=n+r){let N=(v-n)/r;M=-h+N*e,R=t,b=0,E=d+N*u}else{let N=(v-n-r)/n,S=N*Math.PI/2;M=h+t*Math.sin(S),R=t*Math.cos(S),b=t*Math.sin(S),E=d+u+N*d}let _=Math.max(0,Math.min(1,E/p)),x=0;v===0?x=-.5/s:v===g&&(x=.5/s);for(let N=0;N<=s;N++){let S=N/s,L=S*Math.PI*2,X=Math.sin(L),O=Math.cos(L);m.x=-R*O,m.y=M,m.z=R*X,a.push(m.x,m.y,m.z),f.set(-R*O,b,R*X),f.normalize(),l.push(f.x,f.y,f.z),c.push(S+x,_)}if(v>0){let N=(v-1)*y;for(let S=0;S<s;S++){let L=N+S,X=N+S+1,O=v*y+S,V=v*y+S+1;o.push(L,X,O),o.push(X,V,O)}}}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},di=class i extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new $,h=new vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let p=n+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pe=class i extends Le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],g=0,y=[],f=n/2,m=0;v(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(p,2));function v(){let M=new $,R=new $,b=0,_=(e-t)/n;for(let x=0;x<=r;x++){let N=[],S=x/r,L=S*(e-t)+t;for(let X=0;X<=s;X++){let O=X/s,V=O*l+a,et=Math.sin(V),it=Math.cos(V);R.x=L*et,R.y=-S*n+f,R.z=L*it,d.push(R.x,R.y,R.z),M.set(et,_,it).normalize(),u.push(M.x,M.y,M.z),p.push(O,1-S),N.push(g++)}y.push(N)}for(let x=0;x<s;x++)for(let N=0;N<r;N++){let S=y[N][x],L=y[N+1][x],X=y[N+1][x+1],O=y[N][x+1];(t>0||N!==0)&&(h.push(S,L,O),b+=3),(e>0||N!==r-1)&&(h.push(L,X,O),b+=3)}c.addGroup(m,b,0),m+=b}function E(M){let R=g,b=new vt,_=new $,x=0,N=M===!0?t:e,S=M===!0?1:-1;for(let X=1;X<=s;X++)d.push(0,f*S,0),u.push(0,S,0),p.push(.5,.5),g++;let L=g;for(let X=0;X<=s;X++){let V=X/s*l+a,et=Math.cos(V),it=Math.sin(V);_.x=N*it,_.y=f*S,_.z=N*et,d.push(_.x,_.y,_.z),u.push(0,S,0),b.x=et*.5+.5,b.y=it*.5*S+.5,p.push(b.x,b.y),g++}for(let X=0;X<s;X++){let O=R+X,V=L+X;M===!0?h.push(V,V+1,O):h.push(V+1,V,O),x+=3}c.addGroup(m,x,M===!0?1:2),m+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},to=class i extends Pe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oa=class i extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let E=new $,M=new $,R=new $;for(let b=0;b<e.length;b+=3)p(e[b+0],E),p(e[b+1],M),p(e[b+2],R),l(E,M,R,v)}function l(v,E,M,R){let b=R+1,_=[];for(let x=0;x<=b;x++){_[x]=[];let N=v.clone().lerp(M,x/b),S=E.clone().lerp(M,x/b),L=b-x;for(let X=0;X<=L;X++)X===0&&x===b?_[x][X]=N:_[x][X]=N.clone().lerp(S,X/L)}for(let x=0;x<b;x++)for(let N=0;N<2*(b-x)-1;N++){let S=Math.floor(N/2);N%2===0?(u(_[x][S+1]),u(_[x+1][S]),u(_[x][S])):(u(_[x][S+1]),u(_[x+1][S+1]),u(_[x+1][S]))}}function c(v){let E=new $;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(v),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){let v=new $;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let M=f(v)/2/Math.PI+.5,R=m(v)/Math.PI+.5;o.push(M,1-R)}g(),d()}function d(){for(let v=0;v<o.length;v+=6){let E=o[v+0],M=o[v+2],R=o[v+4],b=Math.max(E,M,R),_=Math.min(E,M,R);b>.9&&_<.1&&(E<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),R<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,E){let M=v*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function g(){let v=new $,E=new $,M=new $,R=new $,b=new vt,_=new vt,x=new vt;for(let N=0,S=0;N<r.length;N+=9,S+=6){v.set(r[N+0],r[N+1],r[N+2]),E.set(r[N+3],r[N+4],r[N+5]),M.set(r[N+6],r[N+7],r[N+8]),b.set(o[S+0],o[S+1]),_.set(o[S+2],o[S+3]),x.set(o[S+4],o[S+5]),R.copy(v).add(E).add(M).divideScalar(3);let L=f(R);y(b,S+0,v,L),y(_,S+2,E,L),y(x,S+4,M,L)}}function y(v,E,M,R){R<0&&v.x===1&&(o[E]=v.x-1),M.x===0&&M.z===0&&(o[E]=R/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){le("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new vt:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new $,s=[],r=[],o=[],a=new $,l=new Ue;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new $)}r[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ve(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ve(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ur=class extends Jn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fa=class extends ur{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var bu=new $,Eu=new $,Cc=new Sh,Pc=new Sh,Ic=new Sh,Ti=class extends Jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new $){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Eu.subVectors(s[0],s[1]).add(s[0]),c=Eu);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(bu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),f<1e-4&&(f=y),Cc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,f),Pc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,f),Ic.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,f)}else this.curveType==="catmullrom"&&(Cc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Pc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ic.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Cc.calc(l),Pc.calc(l),Ic.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function bp(i,t){let e=1-i;return e*e*t}function Ep(i,t){return 2*(1-i)*i*t}function wp(i,t){return i*i*t}function Br(i,t,e,n){return bp(i,t)+Ep(i,e)+wp(i,n)}function Tp(i,t){let e=1-i;return e*e*e*t}function Ap(i,t){let e=1-i;return 3*e*e*i*t}function Rp(i,t){return 3*(1-i)*i*i*t}function Cp(i,t){return i*i*i*t}function zr(i,t,e,n,s){return Tp(i,t)+Ap(i,e)+Rp(i,n)+Cp(i,s)}var eo=class extends Jn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zr(t,s.x,r.x,o.x,a.x),zr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ba=class extends Jn{constructor(t=new $,e=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zr(t,s.x,r.x,o.x,a.x),zr(t,s.y,r.y,o.y,a.y),zr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},no=class extends Jn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gi=class extends Jn{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends Jn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Br(t,s.x,r.x,o.x),Br(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends Jn{constructor(t=new $,e=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Br(t,s.x,r.x,o.x),Br(t,s.y,r.y,o.y),Br(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vs=class extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(wu(a,l.x,c.x,h.x,d.x),wu(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},za=Object.freeze({__proto__:null,ArcCurve:Fa,CatmullRomCurve3:Ti,CubicBezierCurve:eo,CubicBezierCurve3:Ba,EllipseCurve:ur,LineCurve:no,LineCurve3:Gi,QuadraticBezierCurve:io,QuadraticBezierCurve3:so,SplineCurve:vs}),Ha=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new za[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new za[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Pn=class extends Ha{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new no(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new io(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new eo(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new vs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ur(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},De=class extends Pn{constructor(t){super(t),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Pn().fromJSON(s))}return this}};function Pp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Md(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Up(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let u=e;u<s;u+=e){let p=i[u],g=i[u+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return ro(r,o,e,a,l,c,0),o}function Md(i,t,e,n,s){let r;if(s===qp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Tu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Tu(o/n|0,i[o],i[o+1],r);return r&&dr(r,r.next)&&(ao(r),r=r.next),r}function Ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(dr(e,e.next)||nn(e.prev,e,e.next)===0)){if(ao(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ro(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Hp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Lp(i,n,s,r):Ip(i)){t.push(l.i,i.i,c.i),ao(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Dp(Ss(i),t),ro(i,t,e,n,s,r,2)):o===2&&Np(i,t,e,n,s,r):ro(Ss(i),t,e,n,s,r,1);break}}}function Ip(i){let t=i.prev,e=i,n=i.next;if(nn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&Ur(s,a,r,l,o,c,g.x,g.y)&&nn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Lp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(nn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,p=Math.min(a,l,c),g=Math.min(h,d,u),y=Math.max(a,l,c),f=Math.max(h,d,u),m=Bc(p,g,t,e,n),v=Bc(y,f,t,e,n),E=i.prevZ,M=i.nextZ;for(;E&&E.z>=m&&M&&M.z<=v;){if(E.x>=p&&E.x<=y&&E.y>=g&&E.y<=f&&E!==s&&E!==o&&Ur(a,h,l,d,c,u,E.x,E.y)&&nn(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=p&&M.x<=y&&M.y>=g&&M.y<=f&&M!==s&&M!==o&&Ur(a,h,l,d,c,u,M.x,M.y)&&nn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=m;){if(E.x>=p&&E.x<=y&&E.y>=g&&E.y<=f&&E!==s&&E!==o&&Ur(a,h,l,d,c,u,E.x,E.y)&&nn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=y&&M.y>=g&&M.y<=f&&M!==s&&M!==o&&Ur(a,h,l,d,c,u,M.x,M.y)&&nn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Dp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!dr(n,s)&&Ed(n,e,e.next,s)&&oo(n,s)&&oo(s,n)&&(t.push(n.i,e.i,s.i),ao(e),ao(e.next),e=i=s),e=e.next}while(e!==i);return Ss(e)}function Np(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vp(o,a)){let l=wd(o,a);o=Ss(o,o.next),l=Ss(l,l.next),ro(o,t,e,n,s,r,0),ro(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Up(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Md(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Gp(c))}s.sort(Op);for(let r=0;r<s.length;r++)e=Fp(s[r],e);return e}function Op(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Fp(i,t){let e=Bp(i,t);if(!e)return t;let n=wd(e,i);return Ss(n,n.next),Ss(e,e.next)}function Bp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(dr(i,e))return e;do{if(dr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&bd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);oo(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&zp(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function zp(i,t){return nn(i.prev,i,t.prev)<0&&nn(t.next,i,i.next)<0}function Hp(i,t,e,n){let s=i;do s.z===0&&(s.z=Bc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kp(s)}function kp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Bc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Gp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ur(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&bd(i,t,e,n,s,r,o,a)}function Vp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Wp(i,t)&&(oo(i,t)&&oo(t,i)&&Xp(i,t)&&(nn(i.prev,i,t.prev)||nn(i,t.prev,t))||dr(i,t)&&nn(i.prev,i,i.next)>0&&nn(t.prev,t,t.next)>0)}function nn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function dr(i,t){return i.x===t.x&&i.y===t.y}function Ed(i,t,e,n){let s=fa(nn(i,t,e)),r=fa(nn(i,t,n)),o=fa(nn(e,n,i)),a=fa(nn(e,n,t));return!!(s!==r&&o!==a||s===0&&da(i,e,t)||r===0&&da(i,n,t)||o===0&&da(e,i,n)||a===0&&da(e,t,n))}function da(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function fa(i){return i>0?1:i<0?-1:0}function Wp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ed(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function oo(i,t){return nn(i.prev,i,i.next)<0?nn(i,t,i.next)>=0&&nn(i,i.prev,t)>=0:nn(i,t,i.prev)<0||nn(i,i.next,t)<0}function Xp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wd(i,t){let e=zc(i.i,i.x,i.y),n=zc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Tu(i,t,e,n){let s=zc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Hc=class{static triangulate(t,e,n=2){return Pp(t,e,n)}},Mi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Au(t),Ru(n,t);let o=t.length;e.forEach(Au);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ru(n,e[l]);let a=Hc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Au(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ru(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ke=class i extends Le{constructor(t=new De([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Yp,E,M=!1,R,b,_,x;if(m){E=m.getSpacedPoints(h),M=!0,u=!1;let w=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(h,w),b=new $,_=new $,x=new $}u||(f=0,p=0,g=0,y=0);let N=a.extractPoints(c),S=N.shape,L=N.holes;!Mi.isClockWise(S)&&(S=S.reverse());for(let w=0,P=L.length;w<P;w++){let q=L[w];Mi.isClockWise(q)&&(L[w]=q.reverse())}function O(w){let q=10000000000000001e-36,nt=w[0];for(let z=1;z<=w.length;z++){let ct=z%w.length,mt=w[ct],pt=mt.x-nt.x,wt=mt.y-nt.y,It=pt*pt+wt*wt,J=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs(nt.x),Math.abs(nt.y)),Gt=q*J*J;if(It<=Gt){w.splice(ct,1),z--;continue}nt=mt}}O(S),L.forEach(O);let V=L.length,et=S;for(let w=0;w<V;w++){let P=L[w];S=S.concat(P)}function it(w,P,q){return P||ae("ExtrudeGeometry: vec does not exist"),w.clone().addScaledVector(P,q)}let st=S.length;function Z(w,P,q){let nt,z,ct,mt=w.x-P.x,pt=w.y-P.y,wt=q.x-w.x,It=q.y-w.y,J=mt*mt+pt*pt,Gt=mt*It-pt*wt;if(Math.abs(Gt)>Number.EPSILON){let Jt=Math.sqrt(J),Qt=Math.sqrt(wt*wt+It*It),Lt=P.x-pt/Jt,Xe=P.y+mt/Jt,te=q.x-It/Qt,ce=q.y+wt/Qt,G=((te-Lt)*It-(ce-Xe)*wt)/(mt*It-pt*wt);nt=Lt+mt*G-w.x,z=Xe+pt*G-w.y;let A=nt*nt+z*z;if(A<=2)return new vt(nt,z);ct=Math.sqrt(A/2)}else{let Jt=!1;mt>Number.EPSILON?wt>Number.EPSILON&&(Jt=!0):mt<-Number.EPSILON?wt<-Number.EPSILON&&(Jt=!0):Math.sign(pt)===Math.sign(It)&&(Jt=!0),Jt?(nt=-pt,z=mt,ct=Math.sqrt(J)):(nt=mt,z=pt,ct=Math.sqrt(J/2))}return new vt(nt/ct,z/ct)}let H=[];for(let w=0,P=et.length,q=P-1,nt=w+1;w<P;w++,q++,nt++)q===P&&(q=0),nt===P&&(nt=0),H[w]=Z(et[w],et[q],et[nt]);let I=[],k,Y=H.concat();for(let w=0,P=V;w<P;w++){let q=L[w];k=[];for(let nt=0,z=q.length,ct=z-1,mt=nt+1;nt<z;nt++,ct++,mt++)ct===z&&(ct=0),mt===z&&(mt=0),k[nt]=Z(q[nt],q[ct],q[mt]);I.push(k),Y=Y.concat(k)}let j;if(f===0)j=Mi.triangulateShape(et,L);else{let w=[],P=[];for(let q=0;q<f;q++){let nt=q/f,z=p*Math.cos(nt*Math.PI/2),ct=g*Math.sin(nt*Math.PI/2)+y;for(let mt=0,pt=et.length;mt<pt;mt++){let wt=it(et[mt],H[mt],ct);lt(wt.x,wt.y,-z),nt===0&&w.push(wt)}for(let mt=0,pt=V;mt<pt;mt++){let wt=L[mt];k=I[mt];let It=[];for(let J=0,Gt=wt.length;J<Gt;J++){let Jt=it(wt[J],k[J],ct);lt(Jt.x,Jt.y,-z),nt===0&&It.push(Jt)}nt===0&&P.push(It)}}j=Mi.triangulateShape(w,P)}let C=j.length,B=g+y;for(let w=0;w<st;w++){let P=u?it(S[w],Y[w],B):S[w];M?(_.copy(R.normals[0]).multiplyScalar(P.x),b.copy(R.binormals[0]).multiplyScalar(P.y),x.copy(E[0]).add(_).add(b),lt(x.x,x.y,x.z)):lt(P.x,P.y,0)}for(let w=1;w<=h;w++)for(let P=0;P<st;P++){let q=u?it(S[P],Y[P],B):S[P];M?(_.copy(R.normals[w]).multiplyScalar(q.x),b.copy(R.binormals[w]).multiplyScalar(q.y),x.copy(E[w]).add(_).add(b),lt(x.x,x.y,x.z)):lt(q.x,q.y,d/h*w)}for(let w=f-1;w>=0;w--){let P=w/f,q=p*Math.cos(P*Math.PI/2),nt=g*Math.sin(P*Math.PI/2)+y;for(let z=0,ct=et.length;z<ct;z++){let mt=it(et[z],H[z],nt);lt(mt.x,mt.y,d+q)}for(let z=0,ct=L.length;z<ct;z++){let mt=L[z];k=I[z];for(let pt=0,wt=mt.length;pt<wt;pt++){let It=it(mt[pt],k[pt],nt);M?lt(It.x,It.y+E[h-1].y,E[h-1].x+q):lt(It.x,It.y,d+q)}}}Q(),at();function Q(){let w=s.length/3;if(u){let P=0,q=st*P;for(let nt=0;nt<C;nt++){let z=j[nt];K(z[2]+q,z[1]+q,z[0]+q)}P=h+f*2,q=st*P;for(let nt=0;nt<C;nt++){let z=j[nt];K(z[0]+q,z[1]+q,z[2]+q)}}else{for(let P=0;P<C;P++){let q=j[P];K(q[2],q[1],q[0])}for(let P=0;P<C;P++){let q=j[P];K(q[0]+st*h,q[1]+st*h,q[2]+st*h)}}n.addGroup(w,s.length/3-w,0)}function at(){let w=s.length/3,P=0;rt(et,P),P+=et.length;for(let q=0,nt=L.length;q<nt;q++){let z=L[q];rt(z,P),P+=z.length}n.addGroup(w,s.length/3-w,1)}function rt(w,P){let q=w.length;for(;--q>=0;){let nt=q,z=q-1;z<0&&(z=w.length-1);for(let ct=0,mt=h+f*2;ct<mt;ct++){let pt=st*ct,wt=st*(ct+1),It=P+nt+pt,J=P+z+pt,Gt=P+z+wt,Jt=P+nt+wt;D(It,J,Gt,Jt)}}}function lt(w,P,q){l.push(w),l.push(P),l.push(q)}function K(w,P,q){U(w),U(P),U(q);let nt=s.length/3,z=v.generateTopUV(n,s,nt-3,nt-2,nt-1);W(z[0]),W(z[1]),W(z[2])}function D(w,P,q,nt){U(w),U(P),U(nt),U(P),U(q),U(nt);let z=s.length/3,ct=v.generateSideWallUV(n,s,z-6,z-3,z-2,z-1);W(ct[0]),W(ct[1]),W(ct[3]),W(ct[1]),W(ct[2]),W(ct[3])}function U(w){s.push(l[w*3+0]),s.push(l[w*3+1]),s.push(l[w*3+2])}function W(w){r.push(w.x),r.push(w.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Zp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new za[s.type]().fromJSON(s)),new i(n,t.options)}},Yp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,o),new vt(a,l),new vt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],y=t[r*3],f=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new vt(o,1-l),new vt(c,1-d),new vt(u,1-g),new vt(y,1-m)]:[new vt(a,1-l),new vt(h,1-d),new vt(p,1-g),new vt(f,1-m)]}};function Zp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ms=class i extends Oa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},bs=class i extends Le{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ve(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new $,u=new vt,p=new $,g=new $,y=new $,f=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:f=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-f,p.z=m*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:f=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-f,p.z=m*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let v=0;v<=e;v++){let E=n+v*h*s,M=Math.sin(E),R=Math.cos(E);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*M,d.y=t[b].y,d.z=t[b].x*R,o.push(d.x,d.y,d.z),u.x=v/e,u.y=b/(t.length-1),a.push(u.x,u.y);let _=l[3*b+0]*M,x=l[3*b+1],N=l[3*b+0]*R;c.push(_,x,N)}}for(let v=0;v<e;v++)for(let E=0;E<t.length-1;E++){let M=E+v*t.length,R=M,b=M+t.length,_=M+t.length+1,x=M+1;r.push(R,b,x),r.push(_,x,b)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var on=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,p=[],g=[],y=[],f=[];for(let m=0;m<h;m++){let v=m*u-o;for(let E=0;E<c;E++){let M=E*d-r;g.push(M,-v,0),y.push(0,0,1),f.push(E/a),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let E=v+c*m,M=v+c*(m+1),R=v+1+c*(m+1),b=v+1+c*m;p.push(E,M,b),p.push(M,R,b)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(y,3)),this.setAttribute("uv",new ne(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var fi=class i extends Le{constructor(t=new De([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(o,2));function c(h){let d=s.length/3,u=h.extractPoints(e),p=u.shape,g=u.holes;Mi.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,m=g.length;f<m;f++){let v=g[f];Mi.isClockWise(v)===!0&&(g[f]=v.reverse())}let y=Mi.triangulateShape(p,g);for(let f=0,m=g.length;f<m;f++){let v=g[f];p=p.concat(v)}for(let f=0,m=p.length;f<m;f++){let v=p[f];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let f=0,m=y.length;f<m;f++){let v=y[f],E=v[0]+d,M=v[1]+d,R=v[2]+d;n.push(E,M,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Jp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Jp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var We=class i extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new $,u=new $,p=[],g=[],y=[],f=[];for(let m=0;m<=n;m++){let v=[],E=m/n,M=o+E*a,R=t*Math.cos(M),b=Math.sqrt(t*t-R*R),_=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let x=0;x<=e;x++){let N=x/e,S=s+N*r;d.x=-b*Math.cos(S),d.y=R,d.z=b*Math.sin(S),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),f.push(N+_,1-E),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let E=h[m][v+1],M=h[m][v],R=h[m+1][v],b=h[m+1][v+1];(m!==0||o>0)&&p.push(E,M,b),(m!==n-1||l<Math.PI)&&p.push(M,R,b)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(y,3)),this.setAttribute("uv",new ne(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var an=class i extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new $,p=new $,g=new $;for(let y=0;y<=n;y++){let f=o+y/n*a;for(let m=0;m<=s;m++){let v=m/s*r;p.x=(t+e*Math.cos(f))*Math.cos(v),p.y=(t+e*Math.cos(f))*Math.sin(v),p.z=e*Math.sin(f),c.push(p.x,p.y,p.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(p,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let f=1;f<=s;f++){let m=(s+1)*y+f-1,v=(s+1)*(y-1)+f-1,E=(s+1)*(y-1)+f,M=(s+1)*y+f;l.push(m,v,M),l.push(v,E,M)}this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var $n=class i extends Le{constructor(t=new so(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new $,l=new $,c=new vt,h=new $,d=[],u=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(p,2));function y(){for(let E=0;E<e;E++)f(E);f(r===!1?e:0),v(),m()}function f(E){h=t.getPointAt(E/e,h);let M=o.normals[E],R=o.binormals[E];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,x=Math.sin(_),N=-Math.cos(_);l.x=N*M.x+x*R.x,l.y=N*M.y+x*R.y,l.z=N*M.z+x*R.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let E=1;E<=e;E++)for(let M=1;M<=s;M++){let R=(s+1)*(E-1)+(M-1),b=(s+1)*E+(M-1),_=(s+1)*E+M,x=(s+1)*(E-1)+M;g.push(R,b,x),g.push(b,_,x)}}function v(){for(let E=0;E<=e;E++)for(let M=0;M<=s;M++)c.x=E/e,c.y=M/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new za[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Cu(s))s.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Cu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function In(i){let t={};for(let e=0;e<i.length;e++){let n=Cs(i[e]);for(let s in n)t[s]=n[s]}return t}function Cu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $p(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var Td={clone:Cs,merge:In},Kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ai=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=$p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ka=class extends Ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ye=class extends ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ga=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Va=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wa=class extends ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uc:r=t,a=2*e-n;break;case Oc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uc:o=t,l=2*n-e;break;case Oc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),y=g*g,f=y*g,m=-u*f+2*u*y-u*g,v=(1+u)*f+(-1.5-2*u)*y+(-.5+u)*g+1,E=(-1-p)*f+(1.5+p)*y+.5*g,M=p*f-p*y;for(let R=0;R!==a;++R)r[R]=m*o[h+R]+v*o[c+R]+E*o[l+R]+M*o[d+R];return r}},Xa=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},qa=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ya=class extends ts{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),y=1-g;for(let f=0;f!==a;++f)r[f]=o[c+f]*y+o[l+f]*g;return r}let u=a*2,p=t-1;for(let g=0;g!==a;++g){let y=o[c+g],f=o[l+g],m=p*u+g*2,v=d[m],E=d[m+1],M=t*u+g*2,R=h[M],b=h[M+1],_=tm(n,e,v,R,s);r[g]=Ad(_,y,E,b,f)}return r}};function Ad(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Qp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function tm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Ad(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Qp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),pa(t.settings)&&(n.settings={inTangents:qs(t.settings.inTangents,Array),outTangents:qs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ya(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Hr:e=this.InterpolantFactoryMethodDiscrete;break;case Ra:e=this.InterpolantFactoryMethodLinear;break;case xa:e=this.InterpolantFactoryMethodSmooth;break;case Dc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return le("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return Ra;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;pa(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;pa(this.settings)&&(Iu(this.settings.inTangents,t),Iu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ae("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ae("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&kf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ae("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let y=e[d+g];if(y!==e[u+g]||y!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Iu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Ra;var es=class extends Kn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Hr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};Za.prototype.ValueTypeName="color";var Ja=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};Ja.prototype.ValueTypeName="number";var $a=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Yn.slerpFlat(r,0,o,c-a,o,c,l);return r}},lo=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $a(this.times,this.values,this.getValueSize(),t)}};lo.prototype.ValueTypeName="quaternion";lo.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Kn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Hr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};Ka.prototype.ValueTypeName="vector";var ja=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rd=new ja,Qa=class{constructor(t){this.manager=t!==void 0?t:Rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},co=class extends fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Lc=new Ue,Lu=new $,Du=new $,ho=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lu),Du.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Du),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Lc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ks||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ma=new $,ga=new Yn,yi=new $,uo=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ma,ga,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ma,ga,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ki=new $,Nu=new vt,Uu=new vt,Cn=class extends uo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Nu,Uu),e.subVectors(Uu,Nu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Or*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var kc=class extends ho{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0}},fo=class extends fr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},po=class extends uo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gc=class extends ho{constructor(){super(new po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Gc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ys=-90,Zs=1,mr=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(Ys,Zs,t,e);s.layers=this.layers,this.add(s);let r=new Cn(Ys,Zs,t,e);r.layers=this.layers,this.add(r);let o=new Cn(Ys,Zs,t,e);o.layers=this.layers,this.add(o);let a=new Cn(Ys,Zs,t,e);a.layers=this.layers,this.add(a);let l=new Cn(Ys,Zs,t,e);l.layers=this.layers,this.add(l);let c=new Cn(Ys,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},tl=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bh="\\[\\]\\.:\\/",em=new RegExp("["+bh+"]","g"),Eh="[^"+bh+"]",nm="[^"+bh.replace("\\.","")+"]",im=/((?:WC+[\/:])*)/.source.replace("WC",Eh),sm=/(WCOD+)?/.source.replace("WCOD",nm),rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),am=new RegExp("^"+im+sm+rm+om+"$"),lm=["material","materials","bones","map"],_a=["__proto__","constructor","prototype"],Vc=class{constructor(t,e,n){let s=n||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},en=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(em,"")}static parseTrackName(t){let e=am.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(_a.includes(n)||_a.includes(e.objectIndex)||_a.includes(s)||_a.includes(r)){ae("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ae("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Vc;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var by=new Float32Array(1);var Ou=new Ue,mo=class{constructor(t,e,n=0,s=1/0){this.ray=new Hi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ae("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ou.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ou),this}intersectObject(t,e=!0,n=[]){return Wc(t,this,n,e),n.sort(Fu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Wc(t[s],this,n,e);return n.sort(Fu),n}};function Fu(i,t){return i.distance-t.distance}function Wc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Wc(r[o],t,e,!0)}}var gr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Xc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var go=class extends hi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function wh(i,t,e,n){let s=cm(n);switch(e){case uh:return i*t;case rl:return i*t/s.components*s.byteLength;case ol:return i*t/s.components*s.byteLength;case as:return i*t*2/s.components*s.byteLength;case al:return i*t*2/s.components*s.byteLength;case dh:return i*t*3/s.components*s.byteLength;case gi:return i*t*4/s.components*s.byteLength;case ll:return i*t*4/s.components*s.byteLength;case vo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mo:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:case dl:return Math.max(i,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(i,8)*Math.max(t,8)/2;case fl:case pl:case gl:case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ml:case Eo:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Dl:case Nl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ol:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wo:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cm(i){switch(i){case kn:case ah:return{byteLength:1,components:1};case yr:case lh:case mi:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case pi:case nl:case Fn:return{byteLength:4,components:1};case ch:case hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $d(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pm(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let y=u[p],f=u[g];f.start<=y.start+y.count+1?y.count=Math.max(y.count,f.start+f.count-y.start):(++p,u[p]=f)}u.length=p+1;for(let g=0,y=u.length;g<y;g++){let f=u[g];i.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gm=`#ifdef USE_ALPHAHASH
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
#endif`,_m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,Em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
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
#endif`,Cm=`#ifdef USE_BUMPMAP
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bm=`#define PI 3.141592653589793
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
} // validated`,zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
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
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,o0=`#ifdef USE_ANISOTROPY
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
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
#endif`,d0=`uniform sampler2D dfgLUT;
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
}`,f0=`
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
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
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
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
#endif`,I0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q0=`float getShadowMask() {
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
}`,tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mg=`uniform sampler2D t2D;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform float backgroundBlurriness;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Pg=`#define LAMBERT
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
}`,Ig=`#define LAMBERT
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
}`,Lg=`#define MATCAP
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
}`,Dg=`#define MATCAP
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
}`,Ng=`#define NORMAL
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
}`,Ug=`#define NORMAL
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
}`,Og=`#define PHONG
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
}`,Fg=`#define PHONG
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
}`,Bg=`#define STANDARD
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
}`,zg=`#define STANDARD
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
}`,Hg=`#define TOON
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
}`,Gg=`uniform float size;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,Xg=`uniform vec3 color;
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
}`,qg=`uniform float rotation;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:mm,alphahash_pars_fragment:gm,alphamap_fragment:_m,alphamap_pars_fragment:xm,alphatest_fragment:ym,alphatest_pars_fragment:vm,aomap_fragment:Sm,aomap_pars_fragment:Mm,batching_pars_vertex:bm,batching_vertex:Em,begin_vertex:wm,beginnormal_vertex:Tm,bsdfs:Am,iridescence_fragment:Rm,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Pm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Dm,color_fragment:Nm,color_pars_fragment:Um,color_pars_vertex:Om,color_vertex:Fm,common:Bm,defaultnormal_vertex:zm,displacementmap_pars_vertex:Hm,displacementmap_vertex:km,emissivemap_fragment:Gm,emissivemap_pars_fragment:Vm,colorspace_fragment:Wm,colorspace_pars_fragment:Xm,envmap_fragment:qm,envmap_common_pars_fragment:Ym,envmap_pars_fragment:Zm,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:o0,envmap_vertex:$m,fog_vertex:Km,fog_pars_vertex:jm,fog_fragment:Qm,fog_pars_fragment:t0,gradientmap_pars_fragment:e0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:s0,lights_pars_begin:r0,lights_toon_fragment:a0,lights_toon_pars_fragment:l0,lights_phong_fragment:c0,lights_phong_pars_fragment:h0,lights_physical_fragment:u0,lights_physical_pars_fragment:d0,lights_fragment_begin:f0,lights_fragment_maps:p0,lights_fragment_end:m0,lightprobes_pars_fragment:g0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:y0,logdepthbuf_vertex:v0,map_fragment:S0,map_pars_fragment:M0,map_particle_fragment:b0,map_particle_pars_fragment:E0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:T0,morphinstance_vertex:A0,morphcolor_vertex:R0,morphnormal_vertex:C0,morphtarget_pars_vertex:P0,morphtarget_vertex:I0,normal_fragment_begin:L0,normal_fragment_maps:D0,normal_pars_fragment:N0,normal_pars_vertex:U0,normal_vertex:O0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:z0,clearcoat_pars_fragment:H0,iridescence_pars_fragment:k0,opaque_fragment:G0,packing:V0,premultiplied_alpha_fragment:W0,project_vertex:X0,dithering_fragment:q0,dithering_pars_fragment:Y0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:K0,shadowmap_vertex:j0,shadowmask_pars_fragment:Q0,skinbase_vertex:tg,skinning_pars_vertex:eg,skinning_vertex:ng,skinnormal_vertex:ig,specularmap_fragment:sg,specularmap_pars_fragment:rg,tonemapping_fragment:og,tonemapping_pars_fragment:ag,transmission_fragment:lg,transmission_pars_fragment:cg,uv_pars_fragment:hg,uv_pars_vertex:ug,uv_vertex:dg,worldpos_vertex:fg,background_vert:pg,background_frag:mg,backgroundCube_vert:gg,backgroundCube_frag:_g,cube_vert:xg,cube_frag:yg,depth_vert:vg,depth_frag:Sg,distance_vert:Mg,distance_frag:bg,equirect_vert:Eg,equirect_frag:wg,linedashed_vert:Tg,linedashed_frag:Ag,meshbasic_vert:Rg,meshbasic_frag:Cg,meshlambert_vert:Pg,meshlambert_frag:Ig,meshmatcap_vert:Lg,meshmatcap_frag:Dg,meshnormal_vert:Ng,meshnormal_frag:Ug,meshphong_vert:Og,meshphong_frag:Fg,meshphysical_vert:Bg,meshphysical_frag:zg,meshtoon_vert:Hg,meshtoon_frag:kg,points_vert:Gg,points_frag:Vg,shadow_vert:Wg,shadow_frag:Xg,sprite_vert:qg,sprite_frag:Yg},Co=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ze(5,5,5),r=new Ai({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:ws});r.uniforms.tEquirect.value=e;let o=new Ze(s,r),a=e.minFilter;return e.minFilter===As&&(e.minFilter=vn),new mr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Vl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mr(1,10,null),this._boxMesh=new Ze(new ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Vi||t.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wl(i,t,e){return new Co(i,{minFilter:As,generateMipmaps:t,type:mi,colorSpace:kr,depthBuffer:e})}function Sr(i,t,e){return new Ai({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:Mn,blending:ws,depthTest:!1,depthWrite:!1})}function Cd(i){return Sr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pd(i){return Sr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zg=256,Id=256,Jg=512,Rh=class{constructor(t){this._cubeMapGenerator=new Vl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(To(6/r),16),Zg),a=Math.min(2*o,Id),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Wl(o,!1,!1),n.texture.minFilter=vn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$g());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Vi||t.mapping===os?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(To(s),Id),Jg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $g(){return Sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Ii={basic:{uniforms:In([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:In([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:In([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:In([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:In([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new re(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:In([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:In([Xt.points,Xt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:In([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:In([Xt.common,Xt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:In([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:In([Xt.sprite,Xt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:In([Xt.common,Xt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:In([Xt.lights,Xt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Ii.physical={uniforms:In([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var kl={r:0,b:0,g:0},Kg=new Ue,Kd=new ge;Kd.set(-1,0,0,0,1,0,0,0,1);function jg(i,t,e,n,s,r){let o=new re(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,g=null;function y(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let _=b.mapping;(_===Vi||_===os||_===xo||_===yo)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=f(R):b=t.get(b)}return b}function f(R){let b=R.background,_=p.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(R,_));let x=R.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==x){let N=b.image;if(!(N&&(b.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;g===null&&(g=new Rh(i)),_.renderTarget=g.fromTexture(b,x,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=x}return _.renderTarget.texture}function m(R){let b=!1,_=y(R);_===null?E(o,a):_&&_.isColor&&(E(_,1),b=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?e.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(R,b){let _=y(b);_&&_.isCubeTexture?(c===void 0&&(c=new Ze(new ze(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:Cs(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,N,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kd),c.material.toneMapped=Ce.getTransfer(_.colorSpace)!==Ge,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ze(new on(2,2),new Ai({name:"BackgroundMaterial",uniforms:Cs(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(_.colorSpace)!==Ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function E(R,b){R.getRGB(kl,Mh(i)),e.buffers.color.setClear(kl.r,kl.g,kl.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(R,b=1){o.set(R),a=b,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,E(o,a)},render:m,addToRenderList:v,dispose:M}}function Qg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(L,X,O,V,et){let it=!1,st=d(L,V,O,X);r!==st&&(r=st,c(r.object)),it=p(L,V,O,et),it&&g(L,V,O,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(it||o)&&(o=!1,M(L,X,O,V),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,X,O,V){let et=V.wireframe===!0,it=n[X.id];it===void 0&&(it={},n[X.id]=it);let st=L.isInstancedMesh===!0?L.id:0,Z=it[st];Z===void 0&&(Z={},it[st]=Z);let H=Z[O.id];H===void 0&&(H={},Z[O.id]=H);let I=H[et];return I===void 0&&(I=u(l()),H[et]=I),I}function u(L){let X=[],O=[],V=[];for(let et=0;et<e;et++)X[et]=0,O[et]=0,V[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:O,attributeDivisors:V,object:L,attributes:{},index:null}}function p(L,X,O,V){let et=r.attributes,it=X.attributes,st=0,Z=O.getAttributes();for(let H in Z)if(Z[H].location>=0){let k=et[H],Y=it[H];if(Y===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),k===void 0||k.attribute!==Y||Y&&k.data!==Y.data)return!0;st++}return r.attributesNum!==st||r.index!==V}function g(L,X,O,V){let et={},it=X.attributes,st=0,Z=O.getAttributes();for(let H in Z)if(Z[H].location>=0){let k=it[H];k===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(k=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(k=L.instanceColor));let Y={};Y.attribute=k,k&&k.data&&(Y.data=k.data),et[H]=Y,st++}r.attributes=et,r.attributesNum=st,r.index=V}function y(){let L=r.newAttributes;for(let X=0,O=L.length;X<O;X++)L[X]=0}function f(L){m(L,0)}function m(L,X){let O=r.newAttributes,V=r.enabledAttributes,et=r.attributeDivisors;O[L]=1,V[L]===0&&(i.enableVertexAttribArray(L),V[L]=1),et[L]!==X&&(i.vertexAttribDivisor(L,X),et[L]=X)}function v(){let L=r.newAttributes,X=r.enabledAttributes;for(let O=0,V=X.length;O<V;O++)X[O]!==L[O]&&(i.disableVertexAttribArray(O),X[O]=0)}function E(L,X,O,V,et,it,st){st===!0?i.vertexAttribIPointer(L,X,O,et,it):i.vertexAttribPointer(L,X,O,V,et,it)}function M(L,X,O,V){y();let et=V.attributes,it=O.getAttributes(),st=X.defaultAttributeValues;for(let Z in it){let H=it[Z];if(H.location>=0){let I=et[Z];if(I===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(I=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(I=L.instanceColor)),I!==void 0){let k=I.normalized,Y=I.itemSize,j=t.get(I);if(j===void 0)continue;let C=j.buffer,B=j.type,Q=j.bytesPerElement,at=B===i.INT||B===i.UNSIGNED_INT||I.gpuType===nl;if(I.isInterleavedBufferAttribute){let rt=I.data,lt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,K=I.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let D=0;D<H.locationSize;D++)m(H.location+D,rt.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let D=0;D<H.locationSize;D++)f(H.location+D);i.bindBuffer(i.ARRAY_BUFFER,C);for(let D=0;D<H.locationSize;D++)E(H.location+D,Y/H.locationSize,B,k,lt*Q,(K+Y/H.locationSize*D)*Q,at)}else{if(I.isInstancedBufferAttribute){for(let rt=0;rt<H.locationSize;rt++)m(H.location+rt,I.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let rt=0;rt<H.locationSize;rt++)f(H.location+rt);i.bindBuffer(i.ARRAY_BUFFER,C);for(let rt=0;rt<H.locationSize;rt++)E(H.location+rt,Y/H.locationSize,B,k,Y*Q,Y/H.locationSize*rt*Q,at)}}else if(st!==void 0){let k=st[Z];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(H.location,k);break;case 3:i.vertexAttrib3fv(H.location,k);break;case 4:i.vertexAttrib4fv(H.location,k);break;default:i.vertexAttrib1fv(H.location,k)}}}}v()}function R(){N();for(let L in n){let X=n[L];for(let O in X){let V=X[O];for(let et in V){let it=V[et];for(let st in it)h(it[st].object),delete it[st];delete V[et]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let X=n[L.id];for(let O in X){let V=X[O];for(let et in V){let it=V[et];for(let st in it)h(it[st].object),delete it[st];delete V[et]}}delete n[L.id]}function _(L){for(let X in n){let O=n[X];for(let V in O){let et=O[V];if(et[L.id]===void 0)continue;let it=et[L.id];for(let st in it)h(it[st].object),delete it[st];delete et[L.id]}}}function x(L){for(let X in n){let O=n[X],V=L.isInstancedMesh===!0?L.id:0,et=O[V];if(et!==void 0){for(let it in et){let st=et[it];for(let Z in st)h(st[Z].object),delete st[Z];delete et[it]}delete O[V],Object.keys(O).length===0&&delete n[X]}}}function N(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:f,disableUnusedAttributes:v}}function t_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function e_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==gi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let x=_===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==kn&&_!==Fn&&!x&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:M,maxSamples:R,samples:b}}function n_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new qn,a=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,y=d.clipIntersection,f=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let v=r?0:n,E=v*4,M=m.clippingState||null;l.value=M,M=h(g,u,E,p);for(let R=0;R!==E;++R)M[R]=e[R];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,g){let y=d!==null?d.length:0,f=null;if(y!==0){if(f=l.value,g!==!0||f===null){let m=p+y*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let E=0,M=p;E!==y;++E,M+=4)o.copy(d[E]).applyMatrix4(v,a),o.normal.toArray(f,M),f[M+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,f}}var Ld=256,i_=3,s_=20,jd=256,Qd=16,r_=3,o_=new $,a_=new re,Xl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=o_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(a_));let f=new mr(n,s,h);return f.position.copy(a),f.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ld,To(t))}_fromTexture(t,e){t.mapping===Vi||t.mapping===os?this._setSize(t.image.length===0?Ld:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Wl(t,!1,!1),n=Math.log2(t)-i_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=l_(),this._integrationMaterial=c_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-r_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(jd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=h_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function l_(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jd}u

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
	`)}function c_(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qd}},`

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
	`)}function h_(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s_}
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
	`)}function u_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===xo||p===yo)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new Co(g.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===xo||p===yo,y=p===Vi||p===os;if(g||y){let f=e.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Xl(i)),f=g?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let v=u.image;return g&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Xl(i)),f=g?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function a(u,p){return p===xo?u.mapping=Vi:p===yo&&(u.mapping=os),u}function l(u){let p=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function d_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Si("WebGLRenderer: "+n+" extension not supported."),s}}}function f_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let f in y)t.update(y[f],i.ARRAY_BUFFER)}function d(g){let y=g.index,f=g.attributes.position,m=0;if(f===void 0)return;let v=y!==null?y.count:f.count-1,E=f.count>=65535?rr:sr,M=new E(Math.ceil(v/3)*6,1),R=M.array;if(y!==null){let _=y.array;m=y.version;for(let x=0,N=0;x<v;x+=3){let S=_[x+0],L=_[x+1],X=_[x+2];R[N++]=S,R[N++]=L,R[N++]=L,R[N++]=X,R[N++]=X,R[N++]=S}}else{m=f.version;for(let _=0,x=0;_<v;_+=3){let N=_+0,S=_+1,L=_+2;R[x++]=N,R[x++]=S,R[x++]=S,R[x++]=L,R[x++]=L,R[x++]=N}}M.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,M)}function u(g){let y=r.get(g);if(y){let f=g.index;f!==null&&y.version<f.version&&d(g)}else d(g);return r.get(g)}function p(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function p_(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*o,p),e.update(u,n,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let y=0;for(let f=0;f<p;f++)y+=u[f];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function m_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ae("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g_(i,t,e){let n=new WeakMap,s=new $e;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let N=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let M=a.attributes.position.count*E,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*R*4*d),_=new Xr(b,M,R,d);_.type=Fn,_.needsUpdate=!0;let x=E*4;for(let S=0;S<d;S++){let L=f[S],X=m[S],O=v[S],V=M*R*4*S;for(let et=0;et<L.count;et++){let it=et*x;p===!0&&(s.fromBufferAttribute(L,et),b[V+it+0]=s.x,b[V+it+1]=s.y,b[V+it+2]=s.z,b[V+it+3]=0),g===!0&&(s.fromBufferAttribute(X,et),b[V+it+4]=s.x,b[V+it+5]=s.y,b[V+it+6]=s.z,b[V+it+7]=0),y===!0&&(s.fromBufferAttribute(O,et),b[V+it+8]=s.x,b[V+it+9]=s.y,b[V+it+10]=s.z,b[V+it+11]=O.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new vt(M,R)},n.set(a,u),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function __(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var x_={[jc]:"LINEAR_TONE_MAPPING",[Qc]:"REINHARD_TONE_MAPPING",[th]:"CINEON_TONE_MAPPING",[eh]:"ACES_FILMIC_TONE_MAPPING",[ih]:"AGX_TONE_MAPPING",[sh]:"NEUTRAL_TONE_MAPPING",[nh]:"CUSTOM_TONE_MAPPING"};function y_(i,t,e,n,s,r){let o=new Zn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Le;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let d=new ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ze(h,d),p=new po(-1,1,1,-1,0,1),g=null,y=null,f=!1,m,v=null,E=[],M=!1,R=performance.now();this.setSize=function(b,_){o.setSize(b,_),a!==null&&a.setSize(b,_),l!==null&&l.setSize(b,_);for(let x=0;x<E.length;x++){let N=E[x];N.setSize&&N.setSize(b,_)}},this.setEffects=function(b){E=b,M=E.length>0&&E[0].isRenderPass===!0;let _=o.width,x=o.height;E.length>0&&a===null&&(a=new Zn(_,x,{type:mi,depthBuffer:!1,stencilBuffer:!1}),l=new Zn(_,x,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&E.some(S=>S.needsDepthTexture===!0);N!==(o.depthTexture!==null)&&(N===!0&&c===null&&(c=new ki(_,x),r===!0&&(c.format=Ci,c.type=Rs)),o.dispose(),o.depthTexture=N?c:null,o.resolveDepthBuffer=N,o.storeMultisampledDepthBuffer=N);for(let S=0;S<E.length;S++){let L=E[S];L.setSize&&L.setSize(_,x),N&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,_){if(f||b.toneMapping===Ri&&E.length===0)return!1;if(v=_,_!==null){let x=_.width,N=_.height;(o.width!==x||o.height!==N)&&this.setSize(x,N)}return M===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=Ri,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=m,f=!0;let _=performance.now(),x=(_-R)/1e3;R=_;let N=o,S=a;for(let L=0;L<E.length;L++){let X=E[L];X.enabled!==!1&&(X.render(b,S,N,x),X.needsSwap!==!1&&(N=S,S=S===a?l:a))}if(g!==b.outputColorSpace||y!==b.toneMapping){g=b.outputColorSpace,y=b.toneMapping,d.defines={},Ce.getTransfer(g)===Ge&&(d.defines.SRGB_TRANSFER="");let L=x_[y];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,b.setRenderTarget(v),b.render(u,p),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var tf=new Un,ef=new ki(1,1),nf=new jr(1),sf=new Xr,rf=new Ia,of=new Kr,Dd=[],Nd=[],Ud=new Float32Array(16),Od=new Float32Array(9),Fd=new Float32Array(4);function Mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Dd[s];if(r===void 0&&(r=new Float32Array(s),Dd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function dn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yl(i,t){let e=Nd[t];e===void 0&&(e=new Int32Array(t),Nd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2fv(this.addr,t),dn(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;i.uniform3fv(this.addr,t),dn(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4fv(this.addr,t),dn(e,t)}}function E_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(un(e,n))return;Fd.set(n),i.uniformMatrix2fv(this.addr,!1,Fd),dn(e,n)}}function w_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(un(e,n))return;Od.set(n),i.uniformMatrix3fv(this.addr,!1,Od),dn(e,n)}}function T_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(un(e,n))return;Ud.set(n),i.uniformMatrix4fv(this.addr,!1,Ud),dn(e,n)}}function A_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2iv(this.addr,t),dn(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3iv(this.addr,t),dn(e,t)}}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4iv(this.addr,t),dn(e,t)}}function I_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2uiv(this.addr,t),dn(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3uiv(this.addr,t),dn(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4uiv(this.addr,t),dn(e,t)}}function Zl(i){return i.version===0&&(i.compareFunction=mh,i.needsUpdate=!0),i}function U_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zl(ef):r=tf,e.setTexture2D(t||r,s)}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||rf,s)}function F_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zl(nf):r=of,e.setTextureCube(t||r,s)}function B_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sf,s)}function z_(i){switch(i){case 5126:return v_;case 35664:return S_;case 35665:return M_;case 35666:return b_;case 35674:return E_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return A_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return P_;case 5125:return I_;case 36294:return L_;case 36295:return D_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return B_}}function H_(i,t){i.uniform1fv(this.addr,t)}function k_(i,t){let e=Mr(t,this.size,2);i.uniform2fv(this.addr,e)}function G_(i,t){let e=Mr(t,this.size,3);i.uniform3fv(this.addr,e)}function V_(i,t){let e=Mr(t,this.size,4);i.uniform4fv(this.addr,e)}function W_(i,t){let e=Mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X_(i,t){let e=Mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q_(i,t){let e=Mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y_(i,t){i.uniform1iv(this.addr,t)}function Z_(i,t){i.uniform2iv(this.addr,t)}function J_(i,t){i.uniform3iv(this.addr,t)}function $_(i,t){i.uniform4iv(this.addr,t)}function K_(i,t){i.uniform1uiv(this.addr,t)}function j_(i,t){i.uniform2uiv(this.addr,t)}function Q_(i,t){i.uniform3uiv(this.addr,t)}function tx(i,t){i.uniform4uiv(this.addr,t)}function ex(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Zl(ef):o=tf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function nx(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||rf,r[o])}function ix(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Zl(nf):o=of;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function sx(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||sf,r[o])}function rx(i){switch(i){case 5126:return H_;case 35664:return k_;case 35665:return G_;case 35666:return V_;case 35674:return W_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return Y_;case 35667:case 35671:return Z_;case 35668:case 35672:return J_;case 35669:case 35673:return $_;case 5125:return K_;case 36294:return j_;case 36295:return Q_;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}var Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=z_(e.type)}},Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rx(e.type)}},Ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function Bd(i,t){i.seq.push(t),i.map[t.id]=t}function ox(i,t,e){let n=i.name,s=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),o=Th.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Bd(e,c===void 0?new Ch(a,i,t):new Ph(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Ih(a),Bd(e,d)),e=d}}}var vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);ox(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function zd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ax=37297,lx=0;function cx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Hd=new ge;function hx(i){Ce._getMatrix(Hd,Ce.workingColorSpace,i);let t=`mat3( ${Hd.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case Gr:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+cx(i.getShaderSource(t),a)}else return r}function ux(i,t){let e=hx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dx={[jc]:"Linear",[Qc]:"Reinhard",[th]:"Cineon",[eh]:"ACESFilmic",[ih]:"AgX",[sh]:"Neutral",[nh]:"Custom"};function fx(i,t){let e=dx[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gl=new $;function px(){Ce.getLuminanceCoefficients(Gl);let i=Gl.x.toFixed(4),t=Gl.y.toFixed(4),e=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function gx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _x(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ro(i){return i!==""}function Gd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(i){return i.replace(xx,yx)}function yx(i,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lh(e)}var vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(i){return i.replace(vx,Sx)}function Sx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Mx={[Es]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function bx(i){return Mx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ex={[os]:"ENVMAP_MODE_REFRACTION"};function wx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ex[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tx={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[rd]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function Ax(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Tx[i.combine]||"ENVMAP_BLENDING_NONE"}function Rx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=bx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wx(e),d=Ax(e),u=mx(e),p=gx(r),g=s.createProgram(),y,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ro).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ro).join(`
`),f.length>0&&(f+=`
`)):(y=[Xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),f=[Xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?xe.tonemapping_pars_fragment:"",e.toneMapping!==Ri?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,ux("linearToOutputTexel",e.outputColorSpace),px(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ro).join(`
`)),o=Lh(o),o=Gd(o,e),o=Vd(o,e),a=Lh(a),a=Gd(a,e),a=Vd(a,e),o=Wd(o),a=Wd(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",e.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=m+y+o,E=m+f+a,M=zd(s,s.VERTEX_SHADER,v),R=zd(s,s.FRAGMENT_SHADER,E);s.attachShader(g,M),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(S){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",X=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(R)||"",V=L.trim(),et=X.trim(),it=O.trim(),st=!0,Z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(st=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,R);else{let H=kd(s,M,"vertex"),I=kd(s,R,"fragment");ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+V+`
`+H+`
`+I)}else V!==""?le("WebGLProgram: Program Info Log:",V):(et===""||it==="")&&(Z=!1);Z&&(S.diagnostics={runnable:st,programLog:V,vertexShader:{log:et,prefix:y},fragmentShader:{log:it,prefix:f}})}s.deleteShader(M),s.deleteShader(R),_=new vr(s,g),x=_x(s,g)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let x;this.getAttributes=function(){return x===void 0&&b(this),x};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,ax)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=R,this}var Cx=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nh(t),e.set(t,n)),n}},Nh=class{constructor(t){this.id=Cx++,this.code=t,this.usedTimes=0}};function Px(i){return i===as||i===Eo||i===wo}function Ix(i,t,e,n,s,r){let o=new er,a=new Dh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,x,N,S,L,X){let O=S.fog,V=L.geometry,et=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?S.environment:null,it=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,st=t.get(_.envMap||et,it),Z=u[_.type],H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&le("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let I=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,k=I!==void 0?I.length:0,Y=0;V.morphAttributes.position!==void 0&&(Y=1),V.morphAttributes.normal!==void 0&&(Y=2),V.morphAttributes.color!==void 0&&(Y=3);let j,C,B,Q;if(Z){let F=Ii[Z];j=F.vertexShader,C=F.fragmentShader}else{j=_.vertexShader,C=_.fragmentShader;let F=a.getVertexShaderStage(_),ht=a.getFragmentShaderStage(_);a.update(_,F,ht),B=F.id,Q=ht.id}let at=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),lt=L.isInstancedMesh===!0,K=L.isBatchedMesh===!0,D=!!_.map,U=!!_.matcap,W=!!st,w=W&&st.isPMREMTexture===!0,P=!!_.aoMap,q=!!_.lightMap,nt=!!_.bumpMap&&_.wireframe===!1,z=!!_.normalMap,ct=!!_.displacementMap,mt=!!_.emissiveMap,pt=!!_.metalnessMap,wt=!!_.roughnessMap,It=_.anisotropy>0,J=_.clearcoat>0,Gt=_.diffuseRoughness>0,Jt=_.dispersion>0,Qt=_.retroreflectivity>0,Lt=_.iridescence>0,Xe=_.sheen>0,te=_.transmission>0,ce=It&&!!_.anisotropyMap,G=J&&!!_.clearcoatMap,A=J&&!!_.clearcoatNormalMap,ut=J&&!!_.clearcoatRoughnessMap,Rt=Gt&&!!_.diffuseRoughnessMap,Et=Lt&&!!_.iridescenceMap,Nt=Lt&&!!_.iridescenceThicknessMap,zt=Xe&&!!_.sheenColorMap,Mt=Xe&&!!_.sheenRoughnessMap,bt=!!_.specularMap,Ot=!!_.specularColorMap,qt=!!_.specularIntensityMap,tt=te&&!!_.transmissionMap,xt=te&&!!_.thicknessMap,Ct=!!_.gradientMap,Dt=!!_.alphaMap,kt=_.alphaTest>0,Vt=!!_.alphaHash,he=!!_.extensions,Pt=Ri;_.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Pt=i.toneMapping);let _e=w?st.isCompressedCubeTexture?st.image[0].mipmaps:st.mipmaps:null,$t={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:j,fragmentShader:C,defines:_.defines,customVertexShaderID:B,customFragmentShaderID:Q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:K,batchingColor:K&&L._colorsTexture!==null,instancing:lt,instancingColor:lt&&L.instanceColor!==null,instancingMorph:lt&&L.morphTexture!==null,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:D,matcap:U,envMap:W,envMapMode:W&&st.mapping,envMapPMREM:w,envMapMaxLod:w?_e.length-1:null,envMapSize:w?_e[0].width:null,aoMap:P,lightMap:q,bumpMap:nt,normalMap:z,displacementMap:ct,emissiveMap:mt,normalMapObjectSpace:z&&_.normalMapType===cd,normalMapTangentSpace:z&&_.normalMapType===zl,packedNormalMap:z&&_.normalMapType===zl&&Px(_.normalMap.format),metalnessMap:pt,roughnessMap:wt,anisotropy:It,anisotropyMap:ce,clearcoat:J,clearcoatMap:G,clearcoatNormalMap:A,clearcoatRoughnessMap:ut,diffuseRoughness:Gt,diffuseRoughnessMap:Rt,dispersion:Jt,retroreflection:Qt,iridescence:Lt,iridescenceMap:Et,iridescenceThicknessMap:Nt,sheen:Xe,sheenColorMap:zt,sheenRoughnessMap:Mt,specularMap:bt,specularColorMap:Ot,specularIntensityMap:qt,transmission:te,transmissionMap:tt,thicknessMap:xt,gradientMap:Ct,opaque:_.transparent===!1&&_.blending===xr&&_.alphaToCoverage===!1,alphaMap:Dt,alphaTest:kt,alphaHash:Vt,combine:_.combine,mapUv:D&&p(_.map.channel),aoMapUv:P&&p(_.aoMap.channel),lightMapUv:q&&p(_.lightMap.channel),bumpMapUv:nt&&p(_.bumpMap.channel),normalMapUv:z&&p(_.normalMap.channel),displacementMapUv:ct&&p(_.displacementMap.channel),emissiveMapUv:mt&&p(_.emissiveMap.channel),metalnessMapUv:pt&&p(_.metalnessMap.channel),roughnessMapUv:wt&&p(_.roughnessMap.channel),anisotropyMapUv:ce&&p(_.anisotropyMap.channel),clearcoatMapUv:G&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Rt&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:Et&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&p(_.sheenRoughnessMap.channel),specularMapUv:bt&&p(_.specularMap.channel),specularColorMapUv:Ot&&p(_.specularColorMap.channel),specularIntensityMapUv:qt&&p(_.specularIntensityMap.channel),transmissionMapUv:tt&&p(_.transmissionMap.channel),thicknessMapUv:xt&&p(_.thicknessMap.channel),alphaMapUv:Dt&&p(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(z||It),vertexNormals:!!V.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(D||Dt),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||V.attributes.normal===void 0&&z===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:rt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:Y,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(F=>F.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pt,decodeVideoTexture:D&&_.map.isVideoTexture===!0&&Ce.getTransfer(_.map.colorSpace)===Ge,decodeVideoTextureEmissive:mt&&_.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(_.emissiveMap.colorSpace)===Ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===be,flipSided:_.side===Mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:he&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&_.extensions.multiDraw===!0||K)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function y(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)x.push(N),x.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(f(x,_),m(x,_)),x.push(_.customProgramCacheKey),x.join()}function f(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapPMREM),_.push(x.envMapMaxLod),_.push(x.envMapSize),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.diffuseRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.numSunLights),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numSunLightShadows),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbeGrids),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function m(_,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let x=u[_.type],N;if(x){let S=Ii[x];N=Td.clone(S.uniforms)}else N=_.uniforms;return N}function E(_,x){let N=h.get(x);return N!==void 0?++N.usedTimes:(N=new Rx(i,x,_,s),c.push(N),h.set(x,N)),N}function M(_){if(--_.usedTimes===0){let x=c.indexOf(_);c[x]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){a.remove(_)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:b}}function Lx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function qd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,g,y,f,m){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:p,material:g,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:f,group:m},i[t]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=g,v.materialVariant=o(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=f,v.group=m),t++,v}function l(u,p,g,y,f,m,v){v.reversedDepth===!0&&(f=-f);let E=a(u,p,g,y,f,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(u,p,g,y,f,m){let v=a(u,p,g,y,f,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,p){e.length>1&&e.sort(u||Dx),n.length>1&&n.sort(p||qd),s.length>1&&s.sort(p||qd)}function d(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Nx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Yd,i.set(n,[o])):s>=r.length?(o=new Yd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new re};break;case"SpotLight":e={position:new $,direction:new $,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new $,halfWidth:new $,halfHeight:new $};break}return i[t.id]=e,e}}}function Ox(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fx=0;function Bx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zx(i){let t=new Ux,e=Ox(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new Ue,o=new Ue;function a(c){let h=0,d=0,u=0,p=0,g=0,y=0,f=0,m=0,v=0,E=0,M=0,R=0,b=0,_=0,x=0,N=0;c.sort(Bx);for(let L=0,X=c.length;L<X;L++){let O=c[L],V=O.color,et=O.intensity,it=O.distance,st=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===as?st=O.shadow.map.texture:st=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=V.r*et,d+=V.g*et,u+=V.b*et;else if(O.isSunLight){let Z=t.get(O);if(Z.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let H=O.shadow,I=e.get(O);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=I,n.sunShadowMap[g]=st;let k=H.getViewportCount();for(let Y=0;Y<k;Y++)n.sunShadowMatrix[y+Y]=H.getMatrix(Y),n.sunShadowCascade[y+Y]=H._cascadeData[Y];y+=k,g++}n.sun[p]=Z,p++}else if(O.isDirectionalLight){let Z=t.get(O);if(Z.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let H=O.shadow,I=e.get(O);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,n.directionalShadow[f]=I,n.directionalShadowMap[f]=st,n.directionalShadowMatrix[f]=O.shadow.matrix,R++}n.directional[f]=Z,f++}else if(O.isSpotLight){let Z=t.get(O);Z.position.setFromMatrixPosition(O.matrixWorld),Z.color.copy(V).multiplyScalar(et),Z.distance=it,Z.coneCos=Math.cos(O.angle),Z.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),Z.decay=O.decay,n.spot[v]=Z;let H=O.shadow;if(O.map&&(n.spotLightMap[x]=O.map,x++,H.updateMatrices(O),O.castShadow&&N++),n.spotLightMatrix[v]=H.matrix,O.castShadow){let I=e.get(O);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,n.spotShadow[v]=I,n.spotShadowMap[v]=st,_++}v++}else if(O.isRectAreaLight){let Z=t.get(O);Z.color.copy(V).multiplyScalar(et),Z.halfWidth.set(O.width*.5,0,0),Z.halfHeight.set(0,O.height*.5,0),n.rectArea[E]=Z,E++}else if(O.isPointLight){let Z=t.get(O);if(Z.color.copy(O.color).multiplyScalar(O.intensity),Z.distance=O.distance,Z.decay=O.decay,O.castShadow){let H=O.shadow,I=e.get(O);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,I.shadowCameraNear=H.camera.near,I.shadowCameraFar=H.camera.far,n.pointShadow[m]=I,n.pointShadowMap[m]=st,n.pointShadowMatrix[m]=O.shadow.matrix,b++}n.point[m]=Z,m++}else if(O.isHemisphereLight){let Z=t.get(O);Z.skyColor.copy(O.color).multiplyScalar(et),Z.groundColor.copy(O.groundColor).multiplyScalar(et),n.hemi[M]=Z,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xt.LTC_FLOAT_1,n.rectAreaLTC2=Xt.LTC_FLOAT_2):(n.rectAreaLTC1=Xt.LTC_HALF_1,n.rectAreaLTC2=Xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let S=n.hash;(S.sunLength!==p||S.directionalLength!==f||S.pointLength!==m||S.spotLength!==v||S.rectAreaLength!==E||S.hemiLength!==M||S.numSunShadows!==g||S.numDirectionalShadows!==R||S.numPointShadows!==b||S.numSpotShadows!==_||S.numSpotMaps!==x)&&(n.sun.length=p,n.directional.length=f,n.spot.length=v,n.rectArea.length=E,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+x-N,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=N,S.sunLength=p,S.directionalLength=f,S.pointLength=m,S.spotLength=v,S.rectAreaLength=E,S.hemiLength=M,S.numSunShadows=g,S.numDirectionalShadows=R,S.numPointShadows=b,S.numSpotShadows=_,S.numSpotMaps=x,n.version=Fx++)}function l(c,h){let d=0,u=0,p=0,g=0,y=0,f=0,m=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let M=c[v];if(M.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),u++}else if(M.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let R=n.hemi[f];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),f++}}}return{setup:a,setupView:l,state:n}}function Zd(i){let t=new zx(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Hx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Zd(i),t.set(s,[a])):r>=o.length?(a=new Zd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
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
}`,Vx=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],Wx=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Jd=new Ue,Ao=new $,Ah=new $;function Xx(i,t,e){let n=new Qi,s=new vt,r=new vt,o=new $e,a=new Ga,l=new Va,c={},h=e.maxTextureSize,d={[rs]:Mn,[Mn]:rs,[be]:be},u=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:kx,fragmentShader:Gx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Le;g.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ze(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let m=this.type;this.render=function(b,_,x){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;this.type===Hu&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let N=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),X=i.state;X.setBlending(ws),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let O=m!==this.type;O&&_.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(et=>et.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,et=b.length;V<et;V++){let it=b[V],st=it.shadow;if(st===void 0){le("WebGLShadowMap:",it,"has no shadow.");continue}if(st.autoUpdate===!1&&st.needsUpdate===!1)continue;s.copy(st.mapSize);let Z=st.getFrameExtents();s.multiply(Z),r.copy(st.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,st.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,st.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(st.camera._reversedDepth=H,st.map===null||O===!0){if(st.map!==null&&(st.map.depthTexture!==null&&(st.map.depthTexture.dispose(),st.map.depthTexture=null),st.map.dispose()),this.type===_r){if(it.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}st.map=new Zn(s.x,s.y,{format:as,type:mi,minFilter:vn,magFilter:vn,generateMipmaps:!1}),st.map.texture.name=it.name+".shadowMap",st.map.depthTexture=new ki(s.x,s.y,Fn),st.map.depthTexture.name=it.name+".shadowMapDepth",st.map.depthTexture.format=bi,st.map.depthTexture.compareFunction=null,st.map.depthTexture.minFilter=sn,st.map.depthTexture.magFilter=sn}else it.isPointLight?(st.map=new Co(s.x),st.map.depthTexture=new jr(s.x,pi)):(st.map=new Zn(s.x,s.y),st.map.depthTexture=new ki(s.x,s.y,pi)),st.map.depthTexture.name=it.name+".shadowMap",st.map.depthTexture.format=bi,this.type===Es?(st.map.depthTexture.compareFunction=H?ph:fh,st.map.depthTexture.minFilter=vn,st.map.depthTexture.magFilter=vn):(st.map.depthTexture.compareFunction=null,st.map.depthTexture.minFilter=sn,st.map.depthTexture.magFilter=sn);st.camera.updateProjectionMatrix()}st.map.isWebGLCubeRenderTarget!==!0&&(st.map.width!==s.x||st.map.height!==s.y)&&st.map.setSize(s.x,s.y);let I=st.map.isWebGLCubeRenderTarget?6:st.getViewportCount();it.isPointLight!==!0&&st.updateMatrices(it,x);let k=(st.camera.layers.mask&4294967294)!==0?st.camera.layers:x.layers;for(let Y=0;Y<I;Y++){let j=st.getCamera(Y);if(it.isPointLight){let C=st.camera,B=st.matrix,Q=it.distance||C.far;Q!==C.far&&(C.far=Q,C.updateProjectionMatrix()),Ao.setFromMatrixPosition(it.matrixWorld),C.position.copy(Ao),Ah.copy(C.position),Ah.add(Vx[Y]),C.up.copy(Wx[Y]),C.lookAt(Ah),C.updateMatrixWorld(),B.makeTranslation(-Ao.x,-Ao.y,-Ao.z),Jd.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),st._frustum.setFromProjectionMatrix(Jd,C.coordinateSystem,C.reversedDepth)}if(st.map.isWebGLCubeRenderTarget)i.setRenderTarget(st.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(st.map),i.clear());let C=st.getViewport(Y);o.set(r.x*C.x,r.y*C.y,r.x*C.z,r.y*C.w),X.viewport(o)}n=st.getFrustum(Y),M(_,x,j,it,k,this.type)}st.isPointLightShadow!==!0&&this.type===_r&&v(st,x),st.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(N,S,L)};function v(b,_){let x=t.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Zn(s.x,s.y,{format:as,type:mi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,x,u,y,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,x,p,y,null)}function E(b,_,x,N){let S=null,L=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)S=L;else if(S=x.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let X=S.uuid,O=_.uuid,V=c[X];V===void 0&&(V={},c[X]=V);let et=V[O];et===void 0&&(et=S.clone(),V[O]=et,_.addEventListener("dispose",R)),S=et}if(S.visible=_.visible,S.wireframe=_.wireframe,N===_r?S.side=_.shadowSide!==null?_.shadowSide:_.side:S.side=_.shadowSide!==null?_.shadowSide:d[_.side],S.alphaMap=_.alphaMap,S.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,S.map=_.map,S.clipShadows=_.clipShadows,S.clippingPlanes=_.clippingPlanes,S.clipIntersection=_.clipIntersection,S.displacementMap=_.displacementMap,S.displacementScale=_.displacementScale,S.displacementBias=_.displacementBias,S.wireframeLinewidth=_.wireframeLinewidth,S.linewidth=_.linewidth,x.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let X=i.properties.get(S);X.light=x}return S}function M(b,_,x,N,S,L){if(b.visible===!1)return;if(b.layers.test(S)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===_r)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);let V=t.update(b),et=b.material;if(Array.isArray(et)){let it=V.groups;for(let st=0,Z=it.length;st<Z;st++){let H=it[st],I=et[H.materialIndex];if(I&&I.visible){let k=E(b,I,N,L);b.onBeforeShadow(i,b,_,x,V,k,H),i.renderBufferDirect(x,null,V,k,b,H),b.onAfterShadow(i,b,_,x,V,k,H)}}}else if(et.visible){let it=E(b,et,N,L);b.onBeforeShadow(i,b,_,x,V,it,null),i.renderBufferDirect(x,null,V,it,b,null),b.onAfterShadow(i,b,_,x,V,it,null)}}let O=b.children;for(let V=0,et=O.length;V<et;V++)M(O[V],_,x,N,S,L)}function R(b){b.target.removeEventListener("dispose",R);for(let x in c){let N=c[x],S=b.target.uuid;S in N&&(N[S].dispose(),delete N[S])}}}function qx(i,t){function e(){let tt=!1,xt=new $e,Ct=null,Dt=new $e(0,0,0,0);return{setMask:function(kt){Ct!==kt&&!tt&&(i.colorMask(kt,kt,kt,kt),Ct=kt)},setLocked:function(kt){tt=kt},setClear:function(kt,Vt,he,Pt,_e){_e===!0&&(kt*=Pt,Vt*=Pt,he*=Pt),xt.set(kt,Vt,he,Pt),Dt.equals(xt)===!1&&(i.clearColor(kt,Vt,he,Pt),Dt.copy(xt))},reset:function(){tt=!1,Ct=null,Dt.set(-1,0,0,0)}}}function n(){let tt=!1,xt=!1,Ct=null,Dt=null,kt=null;return{setReversed:function(Vt){if(xt!==Vt){let he=t.get("EXT_clip_control");Vt?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),xt=Vt;let Pt=kt;kt=null,this.setClear(Pt)}},getReversed:function(){return xt},setTest:function(Vt){Vt?rt(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(Vt){Ct!==Vt&&!tt&&(i.depthMask(Vt),Ct=Vt)},setFunc:function(Vt){if(xt&&(Vt=yd[Vt]),Dt!==Vt){switch(Vt){case va:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case Ma:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case ba:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case wa:i.depthFunc(i.GREATER);break;case Ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Dt=Vt}},setLocked:function(Vt){tt=Vt},setClear:function(Vt){kt!==Vt&&(kt=Vt,xt&&(Vt=1-Vt),i.clearDepth(Vt))},reset:function(){tt=!1,Ct=null,Dt=null,kt=null,xt=!1}}}function s(){let tt=!1,xt=null,Ct=null,Dt=null,kt=null,Vt=null,he=null,Pt=null,_e=null;return{setTest:function($t){tt||($t?rt(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function($t){xt!==$t&&!tt&&(i.stencilMask($t),xt=$t)},setFunc:function($t,F,ht){(Ct!==$t||Dt!==F||kt!==ht)&&(i.stencilFunc($t,F,ht),Ct=$t,Dt=F,kt=ht)},setOp:function($t,F,ht){(Vt!==$t||he!==F||Pt!==ht)&&(i.stencilOp($t,F,ht),Vt=$t,he=F,Pt=ht)},setLocked:function($t){tt=$t},setClear:function($t){_e!==$t&&(i.clearStencil($t),_e=$t)},reset:function(){tt=!1,xt=null,Ct=null,Dt=null,kt=null,Vt=null,he=null,Pt=null,_e=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,g=[],y=null,f=!1,m=null,v=null,E=null,M=null,R=null,b=null,_=null,x=new re(0,0,0),N=0,S=!1,L=null,X=null,O=null,V=null,et=null,it=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),st=!1,Z=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),st=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),st=Z>=2);let I=null,k={},Y=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),C=new $e().fromArray(Y),B=new $e().fromArray(j);function Q(tt,xt,Ct,Dt){let kt=new Uint8Array(4),Vt=i.createTexture();i.bindTexture(tt,Vt),i.texParameteri(tt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(tt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let he=0;he<Ct;he++)tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,kt):i.texImage2D(xt+he,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,kt);return Vt}let at={};at[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc($s),z(!1),ct(qc),rt(i.CULL_FACE),q(ws);function rt(tt){h[tt]!==!0&&(i.enable(tt),h[tt]=!0)}function lt(tt){h[tt]!==!1&&(i.disable(tt),h[tt]=!1)}function K(tt,xt){return tt===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===xt&&u[i.READ_FRAMEBUFFER]===xt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,xt),u[i.DRAW_FRAMEBUFFER]=xt,u[i.READ_FRAMEBUFFER]=xt,!0):u[tt]===xt?!1:(i.bindFramebuffer(tt,xt),u[tt]=xt,!0)}function D(tt){return tt===i.FRAMEBUFFER&&(tt=i.DRAW_FRAMEBUFFER),u[tt]||null}function U(tt,xt){let Ct=g,Dt=!1;if(tt){Ct=p.get(xt),Ct===void 0&&(Ct=[],p.set(xt,Ct));let kt=tt.textures;if(Ct.length!==kt.length||Ct[0]!==i.COLOR_ATTACHMENT0){for(let Vt=0,he=kt.length;Vt<he;Vt++)Ct[Vt]=i.COLOR_ATTACHMENT0+Vt;Ct.length=kt.length,Dt=!0}}else Ct[0]!==i.BACK&&(Ct[0]=i.BACK,Dt=!0);Dt&&i.drawBuffers(Ct)}function W(tt){return y!==tt?(i.useProgram(tt),y=tt,!0):!1}let w={[Ts]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[Vu]:i.FUNC_REVERSE_SUBTRACT};w[Wu]=i.MIN,w[Xu]=i.MAX;let P={[qu]:i.ZERO,[Yu]:i.ONE,[Zu]:i.SRC_COLOR,[Jc]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[ju]:i.DST_COLOR,[$u]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[$c]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function q(tt,xt,Ct,Dt,kt,Vt,he,Pt,_e,$t){if(tt===ws){f===!0&&(lt(i.BLEND),f=!1);return}if(f===!1&&(rt(i.BLEND),f=!0),tt!==ku){if(tt!==m||$t!==S){if((v!==Ts||R!==Ts)&&(i.blendEquation(i.FUNC_ADD),v=Ts,R=Ts),$t)switch(tt){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ae("WebGLState: Invalid blending: ",tt);break}else switch(tt){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yc:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zc:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",tt);break}E=null,M=null,b=null,_=null,x.set(0,0,0),N=0,m=tt,S=$t}return}kt=kt||xt,Vt=Vt||Ct,he=he||Dt,(xt!==v||kt!==R)&&(i.blendEquationSeparate(w[xt],w[kt]),v=xt,R=kt),(Ct!==E||Dt!==M||Vt!==b||he!==_)&&(i.blendFuncSeparate(P[Ct],P[Dt],P[Vt],P[he]),E=Ct,M=Dt,b=Vt,_=he),(Pt.equals(x)===!1||_e!==N)&&(i.blendColor(Pt.r,Pt.g,Pt.b,_e),x.copy(Pt),N=_e),m=tt,S=!1}function nt(tt,xt){tt.side===be?lt(i.CULL_FACE):rt(i.CULL_FACE);let Ct=tt.side===Mn;xt&&(Ct=!Ct),z(Ct),tt.blending===xr&&tt.transparent===!1?q(ws):q(tt.blending,tt.blendEquation,tt.blendSrc,tt.blendDst,tt.blendEquationAlpha,tt.blendSrcAlpha,tt.blendDstAlpha,tt.blendColor,tt.blendAlpha,tt.premultipliedAlpha),o.setFunc(tt.depthFunc),o.setTest(tt.depthTest),o.setMask(tt.depthWrite),r.setMask(tt.colorWrite);let Dt=tt.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(tt.stencilWriteMask),a.setFunc(tt.stencilFunc,tt.stencilRef,tt.stencilFuncMask),a.setOp(tt.stencilFail,tt.stencilZFail,tt.stencilZPass)),pt(tt.polygonOffset,tt.polygonOffsetFactor,tt.polygonOffsetUnits),tt.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function z(tt){L!==tt&&(tt?i.frontFace(i.CW):i.frontFace(i.CCW),L=tt)}function ct(tt){tt!==Bu?(rt(i.CULL_FACE),tt!==X&&(tt===qc?i.cullFace(i.BACK):tt===zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),X=tt}function mt(tt){tt!==O&&(st&&i.lineWidth(tt),O=tt)}function pt(tt,xt,Ct){tt?(rt(i.POLYGON_OFFSET_FILL),(V!==xt||et!==Ct)&&(V=xt,et=Ct,o.getReversed()&&(xt=-xt,Ct=-Ct),i.polygonOffset(xt,Ct))):lt(i.POLYGON_OFFSET_FILL)}function wt(tt){tt?rt(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function It(tt){tt===void 0&&(tt=i.TEXTURE0+it-1),I!==tt&&(i.activeTexture(tt),I=tt)}function J(tt,xt,Ct){Ct===void 0&&(I===null?Ct=i.TEXTURE0+it-1:Ct=I);let Dt=k[Ct];Dt===void 0&&(Dt={type:void 0,texture:void 0},k[Ct]=Dt),(Dt.type!==tt||Dt.texture!==xt)&&(I!==Ct&&(i.activeTexture(Ct),I=Ct),i.bindTexture(tt,xt||at[tt]),Dt.type=tt,Dt.texture=xt)}function Gt(){let tt=k[I];tt!==void 0&&tt.type!==void 0&&(i.bindTexture(tt.type,null),tt.type=void 0,tt.texture=void 0)}function Jt(){try{i.compressedTexImage2D(...arguments)}catch(tt){ae("WebGLState:",tt)}}function Qt(){try{i.compressedTexImage3D(...arguments)}catch(tt){ae("WebGLState:",tt)}}function Lt(){try{i.texSubImage2D(...arguments)}catch(tt){ae("WebGLState:",tt)}}function Xe(){try{i.texSubImage3D(...arguments)}catch(tt){ae("WebGLState:",tt)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(tt){ae("WebGLState:",tt)}}function ce(){try{i.compressedTexSubImage3D(...arguments)}catch(tt){ae("WebGLState:",tt)}}function G(){try{i.texStorage2D(...arguments)}catch(tt){ae("WebGLState:",tt)}}function A(){try{i.texStorage3D(...arguments)}catch(tt){ae("WebGLState:",tt)}}function ut(){try{i.texImage2D(...arguments)}catch(tt){ae("WebGLState:",tt)}}function Rt(){try{i.texImage3D(...arguments)}catch(tt){ae("WebGLState:",tt)}}function Et(tt){return d[tt]!==void 0?d[tt]:i.getParameter(tt)}function Nt(tt,xt){d[tt]!==xt&&(i.pixelStorei(tt,xt),d[tt]=xt)}function zt(tt){C.equals(tt)===!1&&(i.scissor(tt.x,tt.y,tt.z,tt.w),C.copy(tt))}function Mt(tt){B.equals(tt)===!1&&(i.viewport(tt.x,tt.y,tt.z,tt.w),B.copy(tt))}function bt(tt,xt){let Ct=c.get(xt);Ct===void 0&&(Ct=new WeakMap,c.set(xt,Ct));let Dt=Ct.get(tt);Dt===void 0&&(Dt=i.getUniformBlockIndex(xt,tt.name),i.uniformBlockBinding(xt,Dt,Dt),Ct.set(tt,Dt))}function Ot(tt,xt,Ct){let kt=c.get(xt).get(tt);l[kt]!==Ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,kt,Ct),l[kt]=Ct)}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},I=null,k={},u={},l={},p=new WeakMap,g=[],y=null,f=!1,m=null,v=null,E=null,M=null,R=null,b=null,_=null,x=new re(0,0,0),N=0,S=!1,L=null,X=null,O=null,V=null,et=null,C.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:lt,bindFramebuffer:K,getBoundFramebuffer:D,drawBuffers:U,useProgram:W,setBlending:q,setMaterial:nt,setFlipSided:z,setCullFace:ct,setLineWidth:mt,setPolygonOffset:pt,setScissorTest:wt,activeTexture:It,bindTexture:J,unbindTexture:Gt,compressedTexImage2D:Jt,compressedTexImage3D:Qt,texImage2D:ut,texImage3D:Rt,pixelStorei:Nt,getParameter:Et,updateUBOMapping:bt,uniformBlockBinding:Ot,texStorage2D:G,texStorage3D:A,texSubImage2D:Lt,texSubImage3D:Xe,compressedTexSubImage2D:te,compressedTexSubImage3D:ce,scissor:zt,viewport:Mt,reset:qt}}function Yx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,y=new FinalizationRegistry(G=>g.delete(G)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(G,A){return f?new OffscreenCanvas(G,A):Vr("canvas")}function v(G,A,ut){let Rt=1,Et=ce(G);if((Et.width>ut||Et.height>ut)&&(Rt=ut/Math.max(Et.width,Et.height)),Rt<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let Nt=Math.floor(Rt*Et.width),zt=Math.floor(Rt*Et.height);u===void 0&&(u=m(Nt,zt));let Mt=A?m(Nt,zt):u;return Mt.width=Nt,Mt.height=zt,Mt.getContext("2d").drawImage(G,0,0,Nt,zt),le("WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+Nt+"x"+zt+")."),Mt}else return"data"in G&&le("WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),G;return G}function E(G){return G.type===Fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:G.generateMipmaps}function M(G){i.generateMipmap(G)}function R(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(G,A,ut,Rt,Et,Nt=!1){if(G!==null){if(i[G]!==void 0)return i[G];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let zt;Rt&&(zt=t.get("EXT_texture_norm16"),zt||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Mt=A;if(A===i.RED&&(ut===i.FLOAT&&(Mt=i.R32F),ut===i.HALF_FLOAT&&(Mt=i.R16F),ut===i.UNSIGNED_BYTE&&(Mt=i.R8),ut===i.UNSIGNED_SHORT&&zt&&(Mt=zt.R16_EXT),ut===i.SHORT&&zt&&(Mt=zt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(ut===i.UNSIGNED_BYTE&&(Mt=i.R8UI),ut===i.UNSIGNED_SHORT&&(Mt=i.R16UI),ut===i.UNSIGNED_INT&&(Mt=i.R32UI),ut===i.BYTE&&(Mt=i.R8I),ut===i.SHORT&&(Mt=i.R16I),ut===i.INT&&(Mt=i.R32I)),A===i.RG&&(ut===i.FLOAT&&(Mt=i.RG32F),ut===i.HALF_FLOAT&&(Mt=i.RG16F),ut===i.UNSIGNED_BYTE&&(Mt=i.RG8),ut===i.UNSIGNED_SHORT&&zt&&(Mt=zt.RG16_EXT),ut===i.SHORT&&zt&&(Mt=zt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(ut===i.UNSIGNED_BYTE&&(Mt=i.RG8UI),ut===i.UNSIGNED_SHORT&&(Mt=i.RG16UI),ut===i.UNSIGNED_INT&&(Mt=i.RG32UI),ut===i.BYTE&&(Mt=i.RG8I),ut===i.SHORT&&(Mt=i.RG16I),ut===i.INT&&(Mt=i.RG32I)),A===i.RGB_INTEGER&&(ut===i.UNSIGNED_BYTE&&(Mt=i.RGB8UI),ut===i.UNSIGNED_SHORT&&(Mt=i.RGB16UI),ut===i.UNSIGNED_INT&&(Mt=i.RGB32UI),ut===i.BYTE&&(Mt=i.RGB8I),ut===i.SHORT&&(Mt=i.RGB16I),ut===i.INT&&(Mt=i.RGB32I)),A===i.RGBA_INTEGER&&(ut===i.UNSIGNED_BYTE&&(Mt=i.RGBA8UI),ut===i.UNSIGNED_SHORT&&(Mt=i.RGBA16UI),ut===i.UNSIGNED_INT&&(Mt=i.RGBA32UI),ut===i.BYTE&&(Mt=i.RGBA8I),ut===i.SHORT&&(Mt=i.RGBA16I),ut===i.INT&&(Mt=i.RGBA32I)),A===i.RGB&&(ut===i.UNSIGNED_SHORT&&zt&&(Mt=zt.RGB16_EXT),ut===i.SHORT&&zt&&(Mt=zt.RGB16_SNORM_EXT),ut===i.UNSIGNED_INT_5_9_9_9_REV&&(Mt=i.RGB9_E5),ut===i.UNSIGNED_INT_10F_11F_11F_REV&&(Mt=i.R11F_G11F_B10F)),A===i.RGBA){let bt=Nt?Gr:Ce.getTransfer(Et);ut===i.FLOAT&&(Mt=i.RGBA32F),ut===i.HALF_FLOAT&&(Mt=i.RGBA16F),ut===i.UNSIGNED_BYTE&&(Mt=bt===Ge?i.SRGB8_ALPHA8:i.RGBA8),ut===i.UNSIGNED_SHORT&&zt&&(Mt=zt.RGBA16_EXT),ut===i.SHORT&&zt&&(Mt=zt.RGBA16_SNORM_EXT),ut===i.UNSIGNED_SHORT_4_4_4_4&&(Mt=i.RGBA4),ut===i.UNSIGNED_SHORT_5_5_5_1&&(Mt=i.RGB5_A1)}return(Mt===i.R16F||Mt===i.R32F||Mt===i.RG16F||Mt===i.RG32F||Mt===i.RGBA16F||Mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Mt}function _(G,A){let ut;return G?A===null||A===pi||A===Rs?ut=i.DEPTH24_STENCIL8:A===Fn?ut=i.DEPTH32F_STENCIL8:A===yr&&(ut=i.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===pi||A===Rs?ut=i.DEPTH_COMPONENT24:A===Fn?ut=i.DEPTH_COMPONENT32F:A===yr&&(ut=i.DEPTH_COMPONENT16),ut}function x(G,A){return E(G)===!0||G.isFramebufferTexture&&G.minFilter!==sn&&G.minFilter!==vn?Math.log2(Math.max(A.width,A.height))+1:G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?A.mipmaps.length:1}function N(G){let A=new WeakRef(G);n.get(G).__ref=A,g.add(A),y.register(G,A,A)}function S(G){let A=n.get(G).__ref;A!==void 0&&(g.delete(A),y.unregister(A))}function L(G){O(G.target)}function X(G){V(G.target)}function O(G){G.removeEventListener("dispose",L),S(G),it(G),G.isVideoTexture&&h.delete(G),G.isHTMLTexture&&d.delete(G)}function V(G){G.removeEventListener("dispose",X),S(G),Z(G)}function et(){for(let G of g){let A=G.deref();A!==void 0&&(A.isRenderTarget===!0?V(A):O(A))}g.clear(),d.clear()}function it(G){let A=n.get(G);if(A.__webglInit===void 0)return;let ut=G.source,Rt=p.get(ut);if(Rt){let Et=Rt[A.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&st(G),Object.keys(Rt).length===0&&p.delete(ut)}n.remove(G)}function st(G){let A=n.get(G);i.deleteTexture(A.__webglTexture);let ut=G.source,Rt=p.get(ut);delete Rt[A.__cacheKey],o.memory.textures--}function Z(G){let A=n.get(G);A.__depthDisposeCallback&&A.__depthDisposeCallback();let ut=G.depthTexture;if(ut&&ut.renderTarget===G&&O(ut),G.isWebGLCubeRenderTarget)for(let Et=0;Et<6;Et++){if(Array.isArray(A.__webglFramebuffer[Et]))for(let Nt=0;Nt<A.__webglFramebuffer[Et].length;Nt++)i.deleteFramebuffer(A.__webglFramebuffer[Et][Nt]);else i.deleteFramebuffer(A.__webglFramebuffer[Et]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Et])}else{if(Array.isArray(A.__webglFramebuffer))for(let Et=0;Et<A.__webglFramebuffer.length;Et++)i.deleteFramebuffer(A.__webglFramebuffer[Et]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Et=0;Et<A.__webglColorRenderbuffer.length;Et++)A.__webglColorRenderbuffer[Et]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Et]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Rt=G.textures;for(let Et=0,Nt=Rt.length;Et<Nt;Et++){let zt=n.get(Rt[Et]);zt.__webglTexture&&(i.deleteTexture(zt.__webglTexture),o.memory.textures--),n.remove(Rt[Et])}n.remove(G)}let H=0;function I(){H=0}function k(){return H}function Y(G){H=G}function j(){let G=H;return G>=s.maxTextures&&le("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,G}function C(G){let A=[];return A.push(G.wrapS),A.push(G.wrapT),A.push(G.wrapR||0),A.push(G.magFilter),A.push(G.minFilter),A.push(G.anisotropy),A.push(G.internalFormat),A.push(G.format),A.push(G.type),A.push(G.generateMipmaps),A.push(G.mipmapsAutoUpdate),A.push(G.premultiplyAlpha),A.push(G.flipY),A.push(G.unpackAlignment),A.push(G.colorSpace),A.join()}function B(G,A){let ut=n.get(G);if(G.isVideoTexture&&Xe(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&ut.__version!==G.version){let Rt=G.image;if(Rt===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(Rt.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{q(ut,G,A);return}}else G.isExternalTexture&&(ut.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture,i.TEXTURE0+A)}function Q(G,A){let ut=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ut.__version!==G.version){q(ut,G,A);return}else G.isExternalTexture&&(ut.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ut.__webglTexture,i.TEXTURE0+A)}function at(G,A){let ut=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ut.__version!==G.version){q(ut,G,A);return}e.bindTexture(i.TEXTURE_3D,ut.__webglTexture,i.TEXTURE0+A)}function rt(G,A){let ut=n.get(G);if(G.version>0&&ut.__version!==G.version){nt(ut,G,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture,i.TEXTURE0+A)}let lt={[yn]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Aa]:i.MIRRORED_REPEAT},K={[sn]:i.NEAREST,[el]:i.NEAREST_MIPMAP_NEAREST,[oh]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[ad]:i.LINEAR_MIPMAP_NEAREST,[As]:i.LINEAR_MIPMAP_LINEAR},D={[ud]:i.NEVER,[mh]:i.ALWAYS,[dd]:i.LESS,[fh]:i.LEQUAL,[fd]:i.EQUAL,[ph]:i.GEQUAL,[pd]:i.GREATER,[md]:i.NOTEQUAL};function U(G,A){let ut=A.magFilter,Rt=A.minFilter;if(A.type===Fn&&A.format!==bi&&A.format!==Ci&&t.has("OES_texture_float_linear")===!1&&((ut!==sn||Rt!==sn&&Rt!==el)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ut=sn,Rt=Rt!==sn&&Rt!==vn&&A.mipmaps.length>0?el:sn),i.texParameteri(G,i.TEXTURE_WRAP_S,lt[A.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,lt[A.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,lt[A.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,K[ut]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,K[Rt]),A.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,D[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===sn||A.minFilter!==oh&&A.minFilter!==As||A.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(G,Et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function W(G,A){let ut=!1;G.__webglInit===void 0&&(G.__webglInit=!0,A.addEventListener("dispose",L),N(A));let Rt=A.source,Et=p.get(Rt);Et===void 0&&(Et={},p.set(Rt,Et));let Nt=C(A);if(Nt!==G.__cacheKey){Et[Nt]===void 0&&(Et[Nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ut=!0),Et[Nt].usedTimes++;let zt=Et[G.__cacheKey];zt!==void 0&&(Et[G.__cacheKey].usedTimes--,zt.usedTimes===0&&st(A)),G.__cacheKey=Nt,G.__webglTexture=Et[Nt].texture}return ut}function w(G,A,ut){return Math.floor(Math.floor(G/ut)/A)}function P(G,A,ut,Rt){let Nt=G.updateRanges;if(Nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,ut,Rt,A.data);else{Nt.sort((qt,tt)=>qt.start-tt.start);let zt=0;for(let qt=1;qt<Nt.length;qt++){let tt=Nt[zt],xt=Nt[qt],Ct=tt.start+tt.count,Dt=w(xt.start,A.width,4),kt=w(tt.start,A.width,4);xt.start<=Ct+1&&Dt===kt&&w(xt.start+xt.count-1,A.width,4)===Dt?tt.count=Math.max(tt.count,xt.start+xt.count-tt.start):(++zt,Nt[zt]=xt)}Nt.length=zt+1;let Mt=e.getParameter(i.UNPACK_ROW_LENGTH),bt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let qt=0,tt=Nt.length;qt<tt;qt++){let xt=Nt[qt],Ct=Math.floor(xt.start/4),Dt=Math.ceil(xt.count/4),kt=Ct%A.width,Vt=Math.floor(Ct/A.width),he=Dt,Pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(i.TEXTURE_2D,0,kt,Vt,he,Pt,ut,Rt,A.data)}G.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ot)}}function q(G,A,ut){let Rt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Rt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Rt=i.TEXTURE_3D);let Et=W(G,A),Nt=A.source;e.bindTexture(Rt,G.__webglTexture,i.TEXTURE0+ut);let zt=n.get(Nt);if(Nt.version!==zt.__version||Et===!0){if(e.activeTexture(i.TEXTURE0+ut),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Pt=Ce.getPrimaries(Ce.workingColorSpace),_e=A.colorSpace===Wi?null:Ce.getPrimaries(A.colorSpace),$t=A.colorSpace===Wi||Pt===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let bt=v(A.image,!1,s.maxTextureSize);bt=te(A,bt);let Ot=r.convert(A.format,A.colorSpace),qt=r.convert(A.type),tt=b(A.internalFormat,Ot,qt,A.normalized,A.colorSpace,A.isVideoTexture);U(Rt,A);let xt,Ct=A.mipmaps,Dt=A.isVideoTexture!==!0,kt=zt.__version===void 0||Et===!0,Vt=Nt.dataReady,he=x(A,bt);if(A.isDepthTexture)tt=_(A.format===Ci,A.type),kt&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,tt,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,tt,bt.width,bt.height,0,Ot,qt,null));else if(A.isDataTexture)if(Ct.length>0){Dt&&kt&&e.texStorage2D(i.TEXTURE_2D,he,tt,Ct[0].width,Ct[0].height);for(let Pt=0,_e=Ct.length;Pt<_e;Pt++)xt=Ct[Pt],Dt?Vt&&e.texSubImage2D(i.TEXTURE_2D,Pt,0,0,xt.width,xt.height,Ot,qt,xt.data):e.texImage2D(i.TEXTURE_2D,Pt,tt,xt.width,xt.height,0,Ot,qt,xt.data);A.generateMipmaps=!1}else Dt?(kt&&e.texStorage2D(i.TEXTURE_2D,he,tt,bt.width,bt.height),Vt&&P(A,bt,Ot,qt)):e.texImage2D(i.TEXTURE_2D,0,tt,bt.width,bt.height,0,Ot,qt,bt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Dt&&kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,he,tt,Ct[0].width,Ct[0].height,bt.depth);for(let Pt=0,_e=Ct.length;Pt<_e;Pt++)if(xt=Ct[Pt],A.format!==gi)if(Ot!==null)if(Dt){if(Vt)if(A.layerUpdates.size>0){let $t=wh(xt.width,xt.height,A.format,A.type);for(let F of A.layerUpdates){let ht=xt.data.subarray(F*$t/xt.data.BYTES_PER_ELEMENT,(F+1)*$t/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pt,0,0,F,xt.width,xt.height,1,Ot,ht)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pt,0,0,0,xt.width,xt.height,bt.depth,Ot,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Pt,tt,xt.width,xt.height,bt.depth,0,xt.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?Vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Pt,0,0,0,xt.width,xt.height,bt.depth,Ot,qt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Pt,tt,xt.width,xt.height,bt.depth,0,Ot,qt,xt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Dt&&kt&&e.texStorage2D(i.TEXTURE_2D,he,tt,Ct[0].width,Ct[0].height);for(let Pt=0,_e=Ct.length;Pt<_e;Pt++)xt=Ct[Pt],A.format!==gi?Ot!==null?Dt?Vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Pt,0,0,xt.width,xt.height,Ot,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,Pt,tt,xt.width,xt.height,0,xt.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?Vt&&e.texSubImage2D(i.TEXTURE_2D,Pt,0,0,xt.width,xt.height,Ot,qt,xt.data):e.texImage2D(i.TEXTURE_2D,Pt,tt,xt.width,xt.height,0,Ot,qt,xt.data)}else if(A.isDataArrayTexture)if(Dt){if(kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,he,tt,bt.width,bt.height,bt.depth),Vt)if(A.layerUpdates.size>0){let Pt=wh(bt.width,bt.height,A.format,A.type);for(let _e of A.layerUpdates){let $t=bt.data.subarray(_e*Pt/bt.data.BYTES_PER_ELEMENT,(_e+1)*Pt/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,bt.width,bt.height,1,Ot,qt,$t)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Ot,qt,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,bt.width,bt.height,bt.depth,0,Ot,qt,bt.data);else if(A.isData3DTexture)Dt?(kt&&e.texStorage3D(i.TEXTURE_3D,he,tt,bt.width,bt.height,bt.depth),Vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Ot,qt,bt.data)):e.texImage3D(i.TEXTURE_3D,0,tt,bt.width,bt.height,bt.depth,0,Ot,qt,bt.data);else if(A.isFramebufferTexture){if(kt)if(Dt)e.texStorage2D(i.TEXTURE_2D,he,tt,bt.width,bt.height);else{let Pt=bt.width,_e=bt.height;for(let $t=0;$t<he;$t++)e.texImage2D(i.TEXTURE_2D,$t,tt,Pt,_e,0,Ot,qt,null),Pt>>=1,_e>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Pt=i.canvas;if(Pt.getAttribute("content")!=="drawable"&&Pt.setAttribute("content","drawable"),bt.hasAttribute("drawable")||bt.setAttribute("drawable",""),bt.parentNode!==Pt){Pt.appendChild(bt),d.add(A),Pt.onpaint=ht=>{let _t=ht.changedElements;for(let yt of d)_t.includes(yt.image)&&(yt.needsUpdate=!0)},Pt.requestPaint();return}let _e;try{_e=Pt.getElementImageDefaultSize(bt)}catch(ht){if(ht.name!=="InvalidStateError")throw ht;Pt.requestPaint();return}let $t=Math.ceil(_e.width),F=Math.ceil(_e.height);if($t===0||F===0)return;(kt||G.__width!==$t||G.__height!==F)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$t,F,0,i.RGBA,i.UNSIGNED_BYTE,null),G.__width=$t,G.__height=F),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,bt,{width:$t,height:F}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(Dt&&kt){let Pt=ce(Ct[0]);e.texStorage2D(i.TEXTURE_2D,he,tt,Pt.width,Pt.height)}for(let Pt=0,_e=Ct.length;Pt<_e;Pt++)xt=Ct[Pt],Dt?Vt&&e.texSubImage2D(i.TEXTURE_2D,Pt,0,0,Ot,qt,xt):e.texImage2D(i.TEXTURE_2D,Pt,tt,Ot,qt,xt);A.generateMipmaps=!1}else if(Dt){if(kt){let Pt=ce(bt);e.texStorage2D(i.TEXTURE_2D,he,tt,Pt.width,Pt.height)}Vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,qt,bt)}else e.texImage2D(i.TEXTURE_2D,0,tt,Ot,qt,bt);E(A)&&A.mipmapsAutoUpdate===!0&&M(Rt),zt.__version=Nt.version,A.onUpdate&&A.onUpdate(A)}G.__version=A.version}function nt(G,A,ut){if(A.image.length!==6)return;let Rt=W(G,A),Et=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+ut);let Nt=n.get(Et);if(Et.version!==Nt.__version||Rt===!0){e.activeTexture(i.TEXTURE0+ut);let zt=Ce.getPrimaries(Ce.workingColorSpace),Mt=A.colorSpace===Wi?null:Ce.getPrimaries(A.colorSpace),bt=A.colorSpace===Wi||zt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Ot=A.isCompressedTexture||A.image[0].isCompressedTexture,qt=A.image[0]&&A.image[0].isDataTexture,tt=[];for(let F=0;F<6;F++)!Ot&&!qt?tt[F]=v(A.image[F],!0,s.maxCubemapSize):tt[F]=qt?A.image[F].image:A.image[F],tt[F]=te(A,tt[F]);let xt=tt[0],Ct=r.convert(A.format,A.colorSpace),Dt=r.convert(A.type),kt=b(A.internalFormat,Ct,Dt,A.normalized,A.colorSpace),Vt=A.isVideoTexture!==!0,he=Nt.__version===void 0||Rt===!0,Pt=Et.dataReady,_e=x(A,xt);U(i.TEXTURE_CUBE_MAP,A);let $t;if(A.isDepthTexture){if(kt=_(A.format===Ci,A.type),he)if(Vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,kt,xt.width,xt.height);else for(let F=0;F<6;F++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,kt,xt.width,xt.height,0,Ct,Dt,null)}else if(Ot){Vt&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_e,kt,xt.width,xt.height);for(let F=0;F<6;F++){$t=tt[F].mipmaps;for(let ht=0;ht<$t.length;ht++){let _t=$t[ht];A.format!==gi?Ct!==null?Vt?Pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,ht,0,0,_t.width,_t.height,Ct,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,ht,kt,_t.width,_t.height,0,_t.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,ht,0,0,_t.width,_t.height,Ct,Dt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,ht,kt,_t.width,_t.height,0,Ct,Dt,_t.data)}}}else{if($t=A.mipmaps,Vt&&he){$t.length>0&&_e++;let F=ce(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_e,kt,F.width,F.height)}for(let F=0;F<6;F++)if(qt){Vt?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,tt[F].width,tt[F].height,Ct,Dt,tt[F].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,kt,tt[F].width,tt[F].height,0,Ct,Dt,tt[F].data);for(let ht=0;ht<$t.length;ht++){let yt=$t[ht].image[F].image;Vt?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,ht+1,0,0,yt.width,yt.height,Ct,Dt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,ht+1,kt,yt.width,yt.height,0,Ct,Dt,yt.data)}}else{Vt?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,Ct,Dt,tt[F]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,kt,Ct,Dt,tt[F]);for(let ht=0;ht<$t.length;ht++){let _t=$t[ht];Vt?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,ht+1,0,0,Ct,Dt,_t.image[F]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,ht+1,kt,Ct,Dt,_t.image[F])}}}E(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Nt.__version=Et.version,A.onUpdate&&A.onUpdate(A)}G.__version=A.version}function z(G,A,ut,Rt,Et,Nt){let zt=r.convert(ut.format,ut.colorSpace),Mt=r.convert(ut.type),bt=b(ut.internalFormat,zt,Mt,ut.normalized,ut.colorSpace),Ot=n.get(A),qt=n.get(ut);if(qt.__renderTarget=A,!Ot.__hasExternalTextures){let tt=Math.max(1,A.width>>Nt),xt=Math.max(1,A.height>>Nt);Et===i.TEXTURE_3D||Et===i.TEXTURE_2D_ARRAY?e.texImage3D(Et,Nt,bt,tt,xt,A.depth,0,zt,Mt,null):e.texImage2D(Et,Nt,bt,tt,xt,0,zt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,G),Lt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,Et,qt.__webglTexture,0,Qt(A)):(Et===i.TEXTURE_2D||Et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Rt,Et,qt.__webglTexture,Nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(G,A,ut){if(i.bindRenderbuffer(i.RENDERBUFFER,G),A.depthBuffer){let Rt=A.depthTexture,Et=Rt&&Rt.isDepthTexture?Rt.type:null,Nt=_(A.stencilBuffer,Et),zt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Lt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(A),Nt,A.width,A.height):ut?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(A),Nt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,G)}else{let Rt=A.textures;for(let Et=0;Et<Rt.length;Et++){let Nt=Rt[Et],zt=r.convert(Nt.format,Nt.colorSpace),Mt=r.convert(Nt.type),bt=b(Nt.internalFormat,zt,Mt,Nt.normalized,Nt.colorSpace);Lt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(A),bt,A.width,A.height):ut?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(A),bt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,bt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(G,A,ut){let Rt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,G),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Et=n.get(A.depthTexture);Et.__renderTarget=A;let Nt=Rt?A.depthTexture.image[0]:A.depthTexture.image;(!Et.__webglTexture||Nt.width!==A.width||Nt.height!==A.height)&&(Nt.width=A.width,Nt.height=A.height,A.depthTexture.needsUpdate=!0),Rt?rt(A.depthTexture,0):B(A.depthTexture,0);let zt=Et.__webglTexture,Mt=Qt(A),bt=Rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ut:i.TEXTURE_2D,Ot=A.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===bi)Lt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,bt,zt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,Ot,bt,zt,0);else if(A.depthTexture.format===Ci)Lt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,bt,zt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,Ot,bt,zt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(G){let A=n.get(G),ut=G.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==G.depthTexture){let Rt=G.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Rt){let Et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Rt.removeEventListener("dispose",Et)};Rt.addEventListener("dispose",Et),A.__depthDisposeCallback=Et}A.__boundDepthTexture=Rt}if(G.depthTexture&&!A.__autoAllocateDepthBuffer)if(ut)for(let Rt=0;Rt<6;Rt++)mt(A.__webglFramebuffer[Rt],G,Rt);else G.texture.mipmaps.length>0?mt(A.__webglFramebuffer[0],G,0):mt(A.__webglFramebuffer,G,0);else if(ut){A.__webglDepthbuffer=[];for(let Rt=0;Rt<6;Rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Rt]),A.__webglDepthbuffer[Rt]===void 0)A.__webglDepthbuffer[Rt]=i.createRenderbuffer(),ct(A.__webglDepthbuffer[Rt],G,!1);else{let Et=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=A.__webglDepthbuffer[Rt];i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,Nt)}}else if(G.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ct(A.__webglDepthbuffer,G,!1);else{let Et=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,Nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(G,A,ut){let Rt=n.get(G);A!==void 0&&z(Rt.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ut!==void 0&&pt(G)}function It(G){let A=G.texture,ut=n.get(G),Rt=n.get(A);G.addEventListener("dispose",X),N(G);let Et=G.textures,Nt=G.isWebGLCubeRenderTarget===!0,zt=Et.length>1;if(zt||(Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture()),Rt.__version=A.version,o.memory.textures++),Nt){ut.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(A.mipmaps.length>0){ut.__webglFramebuffer[Mt]=[];for(let bt=0;bt<A.mipmaps.length;bt++)ut.__webglFramebuffer[Mt][bt]=i.createFramebuffer()}else ut.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(A.mipmaps.length>0){ut.__webglFramebuffer=[];for(let Mt=0;Mt<A.mipmaps.length;Mt++)ut.__webglFramebuffer[Mt]=i.createFramebuffer()}else ut.__webglFramebuffer=i.createFramebuffer();if(zt)for(let Mt=0,bt=Et.length;Mt<bt;Mt++){let Ot=n.get(Et[Mt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),o.memory.textures++)}if(G.samples>0&&Lt(G)===!1){ut.__webglMultisampledFramebuffer=i.createFramebuffer(),ut.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer);for(let Mt=0;Mt<Et.length;Mt++){let bt=Et[Mt];ut.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ut.__webglColorRenderbuffer[Mt]);let Ot=r.convert(bt.format,bt.colorSpace),qt=r.convert(bt.type),tt=b(bt.internalFormat,Ot,qt,bt.normalized,bt.colorSpace,G.isXRRenderTarget===!0),xt=Qt(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,tt,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(ut.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(ut.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(i.TEXTURE_CUBE_MAP,Rt.__webglTexture),U(i.TEXTURE_CUBE_MAP,A);for(let Mt=0;Mt<6;Mt++)if(A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)z(ut.__webglFramebuffer[Mt][bt],G,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,bt);else z(ut.__webglFramebuffer[Mt],G,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);E(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(zt){for(let Mt=0,bt=Et.length;Mt<bt;Mt++){let Ot=Et[Mt],qt=n.get(Ot),tt=i.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(tt=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,qt.__webglTexture),U(tt,Ot),z(ut.__webglFramebuffer,G,Ot,i.COLOR_ATTACHMENT0+Mt,tt,0),E(Ot)&&M(tt)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Mt=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,Rt.__webglTexture),U(Mt,A),A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)z(ut.__webglFramebuffer[bt],G,A,i.COLOR_ATTACHMENT0,Mt,bt);else z(ut.__webglFramebuffer,G,A,i.COLOR_ATTACHMENT0,Mt,0);E(A)?M(Mt):A.mipmaps.length>0&&i.texParameteri(Mt,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}G.depthBuffer&&pt(G)}function J(G){let A=G.textures;for(let ut=0,Rt=A.length;ut<Rt;ut++){let Et=A[ut];if(E(Et)&&Et.mipmapsAutoUpdate===!0){let Nt=R(G),zt=n.get(Et).__webglTexture;e.bindTexture(Nt,zt),M(Nt),e.unbindTexture()}}}let Gt=[];function Jt(G){if(G.samples>0){if(Lt(G)===!1){let A=G.textures,ut=G.width,Rt=G.height,Et=i.COLOR_BUFFER_BIT,Nt=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(G),Mt=A.length>1;if(Mt)for(let Ot=0;Ot<A.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ot=0;Ot<A.length;Ot++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(Et|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(Et|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ot]);let qt=n.get(A[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,ut,Rt,0,0,ut,Rt,Et,i.NEAREST),l===!0&&(Gt.length=0,Gt.push(i.COLOR_ATTACHMENT0+Ot),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&Gt.push(Nt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Ot=0;Ot<A.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ot]);let qt=n.get(A[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&l){let A=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Qt(G){return Math.min(s.maxSamples,G.samples)}function Lt(G){let A=n.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Xe(G){let A=o.render.frame;h.get(G)!==A&&(h.set(G,A),G.update())}function te(G,A){let ut=G.colorSpace,Rt=G.format,Et=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||ut!==kr&&ut!==Wi&&(Ce.getTransfer(ut)===Ge?(Rt!==gi||Et!==kn)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",ut)),A}function ce(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(c.width=G.naturalWidth||G.width,c.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(c.width=G.displayWidth,c.height=G.displayHeight):(c.width=G.width,c.height=G.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=I,this.getTextureUnits=k,this.setTextureUnits=Y,this.setTexture2D=B,this.setTexture2DArray=Q,this.setTexture3D=at,this.setTextureCube=rt,this.rebindTextures=wt,this.setupRenderTarget=It,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=z,this.useMultisampledRTT=Lt,this.dispose=et}function Zx(i,t){function e(n,s=Wi){let r,o=Ce.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ah)return i.BYTE;if(n===lh)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===uh)return i.ALPHA;if(n===dh)return i.RGB;if(n===gi)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===rl)return i.RED;if(n===ol)return i.RED_INTEGER;if(n===as)return i.RG;if(n===al)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===vo||n===So||n===Mo||n===bo)if(o===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===pl||n===ml||n===gl||n===_l||n===Eo||n===xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fl||n===pl)return o===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gl)return r.COMPRESSED_R11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Eo)return r.COMPRESSED_RG11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yl||n===vl||n===Sl||n===Ml||n===bl||n===El||n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yl)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Al)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dl||n===Nl||n===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dl)return o===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ol||n===Fl||n===wo||n===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ai({vertexShader:Jx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ze(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends hi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,y=typeof XRWebGLBinding<"u",f=new Uh,m={},v=e.getContextAttributes(),E=null,M=null,R=[],b=[],_=new vt,x=null,N=null,S=new Cn;S.viewport=new $e;let L=new Cn;L.viewport=new $e;let X=[S,L],O=new tl,V=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let B=R[C];return B===void 0&&(B=new nr,R[C]=B),B.getTargetRaySpace()},this.getControllerGrip=function(C){let B=R[C];return B===void 0&&(B=new nr,R[C]=B),B.getGripSpace()},this.getHand=function(C){let B=R[C];return B===void 0&&(B=new nr,R[C]=B),B.getHandSpace()};function it(C){let B=b.indexOf(C.inputSource);if(B===-1)return;let Q=R[B];Q!==void 0&&(Q.update(C.inputSource,C.frame,c||o),Q.dispatchEvent({type:C.type,data:C.inputSource}))}function st(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",st),s.removeEventListener("inputsourceschange",Z);for(let C=0;C<R.length;C++){let B=b[C];B!==null&&(b[C]=null,R[C].disconnect(B))}V=null,et=null,f.reset();for(let C in m)delete m[C];if(t.setRenderTarget(E),p=null,u=null,d=null,s=null,M=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(_.width,_.height,!1),N!==null){let C=N.camera;C.fov=N.fov,C.zoom=N.zoom,C.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){r=C,n.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){a=C,n.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(C){c=C},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(C){if(s=C,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",st),s.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,at=null,rt=null;v.depth&&(rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=v.stencil?Ci:bi,at=v.stencil?Rs:pi);let lt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Zn(u.textureWidth,u.textureHeight,{format:gi,type:kn,depthTexture:new ki(u.textureWidth,u.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Q={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Zn(p.framebufferWidth,p.framebufferHeight,{format:gi,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Z(C){for(let B=0;B<C.removed.length;B++){let Q=C.removed[B],at=b.indexOf(Q);at>=0&&(b[at]=null,R[at].disconnect(Q))}for(let B=0;B<C.added.length;B++){let Q=C.added[B],at=b.indexOf(Q);if(at===-1){for(let lt=0;lt<R.length;lt++)if(lt>=b.length){b.push(Q),at=lt;break}else if(b[lt]===null){b[lt]=Q,at=lt;break}if(at===-1)break}let rt=R[at];rt&&rt.connect(Q)}}function H(C,B){B===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(B.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(s===null)return;let B=C.near,Q=C.far;f.texture!==null&&(f.depthNear>0&&(B=f.depthNear),f.depthFar>0&&(Q=f.depthFar)),O.near=L.near=S.near=B,O.far=L.far=S.far=Q,(V!==O.near||et!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),V=O.near,et=O.far),O.layers.mask=C.layers.mask|6,S.layers.mask=O.layers.mask&-5,L.layers.mask=O.layers.mask&-3;let at=C.parent,rt=O.cameras;H(O,at);for(let lt=0;lt<rt.length;lt++)H(rt[lt],at);O.projectionMatrix.copy(S.projectionMatrix),O.projectionMatrixInverse.copy(S.projectionMatrixInverse),N===null&&C.isPerspectiveCamera&&(N={camera:C,fov:C.fov,zoom:C.zoom}),I(C,O,at)};function I(C,B,Q){Q===null?C.matrix.copy(B.matrixWorld):(C.matrix.copy(Q.matrixWorld),C.matrix.invert(),C.matrix.multiply(B.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(B.projectionMatrix),C.projectionMatrixInverse.copy(B.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=Qs*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(C){l=C,u!==null&&(u.fixedFoveation=C),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=C)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(O)},this.getCameraTexture=function(C){return m[C]};let k=null;function Y(C,B){if(h=B.getViewerPose(c||o),g=B,h!==null){let Q=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let at=!1;Q.length!==O.cameras.length&&(O.cameras.length=0,at=!0);for(let D=0;D<Q.length;D++){let U=Q[D],W=null;if(p!==null)W=p.getViewport(U);else{let P=d.getViewSubImage(u,U);W=P.viewport,D===0&&(t.setRenderTargetTextures(M,P.colorTexture,P.depthStencilTexture),t.setRenderTarget(M))}let w=X[D];w===void 0&&(w=new Cn,w.layers.enable(D),w.viewport=new $e,X[D]=w),w.matrix.fromArray(U.transform.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale),w.projectionMatrix.fromArray(U.projectionMatrix),w.projectionMatrixInverse.copy(w.projectionMatrix).invert(),w.viewport.set(W.x,W.y,W.width,W.height),D===0&&(O.matrix.copy(w.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),at===!0&&O.cameras.push(w)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let D=d.getDepthInformation(Q[0]);D&&D.isValid&&D.texture&&f.init(D,s.renderState)}if(rt&&rt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let D=0;D<Q.length;D++){let U=Q[D].camera;if(U){let W=m[U];W||(W=new Qr,m[U]=W);let w=d.getCameraImage(U);W.sourceTexture=w}}}}for(let Q=0;Q<R.length;Q++){let at=b[Q],rt=R[Q];at!==null&&rt!==void 0&&rt.update(at,B,c||o)}k&&k(C,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),g=null}let j=new $d;j.setAnimationLoop(Y),this.setAnimationLoop=function(C){k=C},this.dispose=function(){}}},Kx=new Ue,af=new ge;af.set(-1,0,0,0,1,0,0,0,1);function jx(i,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Mh(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,v,E,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),d(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,M)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),y(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?l(f,m,v,E):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Mn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Mn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let v=t.get(m),E=v.envMap,M=v.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(af),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,v,E){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*v,f.scale.value=E*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,v){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function y(f,m){let v=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qx(i,t,e,n){let s={},r={};function o(v,E){let M=E.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,E){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",f));let R=E.program;n.updateUBOMapping(v,R);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let E=i.createBuffer(),M=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],M=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,_=M.length;b<_;b++){let x=M[b];if(Array.isArray(x))for(let N=0,S=x.length;N<S;N++)h(x[N],b,N,R);else h(x,b,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,M,R){if(u(v,E,M,R)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let x=0;for(let N=0;N<_.length;N++){let S=_[N],L=y(S,!0);d(S,v.__data,x),x+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function d(v,E,M){typeof v=="number"||typeof v=="boolean"?E[M]=v:v.isMatrix3?(E[M]=v.elements[0],E[M+1]=v.elements[1],E[M+2]=v.elements[2],E[M+3]=0,E[M+4]=v.elements[3],E[M+5]=v.elements[4],E[M+6]=v.elements[5],E[M+7]=0,E[M+8]=v.elements[6],E[M+9]=v.elements[7],E[M+10]=v.elements[8],E[M+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-M),M):v.toArray(E,M)}function u(v,E,M,R){let b=v.value,_=E+"_"+M;if(Array.isArray(b)){R[_]===void 0&&(R[_]=[]);let x=R[_],N=!1;for(let S=0;S<b.length;S++)p(b[S],x,S)===!0&&(N=!0);return N}return p(b,R,_)}function p(v,E,M){if(E[M]===void 0)return typeof v=="number"||typeof v=="boolean"?E[M]=v:ArrayBuffer.isView(v)?E[M]=v.slice():E[M]=v.clone(),!0;{let R=E[M];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return E[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function g(v){let E=v.uniforms,M=0,R=16;for(let _=0,x=E.length;_<x;_++){let N=Array.isArray(E[_])?E[_]:[E[_]];for(let S=0,L=N.length;S<L;S++){let X=N[S],O=Array.isArray(X.value)?X.value:[X.value],V=Array.isArray(E[_])||Array.isArray(X.value),et=M;for(let st=0,Z=O.length;st<Z;st++){let H=O[st],I=y(H,V),k=M%R,Y=k%I.boundary,j=k+Y;M+=Y,j!==0&&R-j<I.storage&&(M+=R-j),st===0&&(et=M),M+=I.storage}let it=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new it((M-et)/Float32Array.BYTES_PER_ELEMENT),X.__offset=et}}let b=M%R;return b>0&&(M+=R-b),v.__size=M,v.__cache={},this}function y(v,E){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):le("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(v){let E=v.target;E.removeEventListener("dispose",f),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function ey(){return Pi===null&&(Pi=new xs(ty,16,16,as,mi),Pi.name="DFG_LUT",Pi.minFilter=vn,Pi.magFilter=vn,Pi.wrapS=vi,Pi.wrapT=vi,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var ql=class{constructor(t={}){let{canvas:e=gd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=kn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=p,f=new Set([ll,al,ol]),m=new Set([kn,pi,yr,Rs,il,sl]),v=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,_=[],x=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,L=!1,X=null,O=null,V=null,et=null;this._outputColorSpace=me;let it=0,st=0,Z=null,H=-1,I=null,k=new $e,Y=new $e,j=null,C=new re(0),B=0,Q=e.width,at=e.height,rt=1,lt=null,K=null,D=new $e(0,0,Q,at),U=new $e(0,0,Q,at),W=!1,w=new Qi,P=new La,q=!1,nt=!1,z=new Ue,ct=new $,mt=new $e,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function It(){return Z===null?rt:1}let J=n;function Gt(T,ot){return e.getContext(T,ot)}let Jt,Qt,Lt,Xe,te,ce,G,A,ut,Rt,Et,Nt,zt,Mt,bt,Ot,qt,tt,xt,Ct,Dt,kt,Vt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",_e,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",F,!1),J===null){let ot="webgl2";if(J=Gt(ot,T),J===null)throw Gt(ot)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(T){throw e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",F,!1),ae("WebGLRenderer: "+T.message),T}function he(){Jt=new d_(J),Jt.init(),Dt=new Zx(J,Jt),Qt=new e_(J,Jt,t,Dt),Lt=new qx(J,Jt),Qt.reversedDepthBuffer&&u&&Lt.buffers.depth.setReversed(!0),O=J.createFramebuffer(),V=J.createFramebuffer(),et=J.createFramebuffer(),Xe=new m_(J),te=new Lx,ce=new Yx(J,Jt,Lt,te,Qt,Dt,Xe),G=new u_(S),A=new pm(J),kt=new Qg(J,A),ut=new f_(J,A,Xe,kt),Rt=new __(J,ut,A,kt,Xe),tt=new g_(J,Qt,ce),bt=new n_(te),Et=new Ix(S,G,Jt,Qt,kt,bt),Nt=new jx(S,te),zt=new Nx,Mt=new Hx(Jt),qt=new jg(S,G,Lt,Rt,g,l),Ot=new Xx(S,Rt,Qt),Vt=new Qx(J,Xe,Qt,Lt),xt=new t_(J,Jt,Xe),Ct=new p_(J,Jt,Xe),Xe.programs=Et.programs,S.capabilities=Qt,S.extensions=Jt,S.properties=te,S.renderLists=zt,S.shadowMap=Ot,S.state=Lt,S.info=Xe}y!==kn&&(N=new y_(y,e.width,e.height,a,s,r));let Pt=new Oh(S,J);this.xr=Pt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let T=Jt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Jt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(T){T===void 0||T===rt||(rt=T,this.setSize(Q,at,!1))},this.getSize=function(T){return T.set(Q,at)},this.setSize=function(T,ot,gt=!0){if(Pt.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=T,at=ot,e.width=Math.floor(T*rt),e.height=Math.floor(ot*rt),gt===!0&&(e.style.width=T+"px",e.style.height=ot+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,T,ot)},this.getDrawingBufferSize=function(T){return T.set(Q*rt,at*rt).floor()},this.setDrawingBufferSize=function(T,ot,gt){Q=T,at=ot,rt=gt,e.width=Math.floor(T*gt),e.height=Math.floor(ot*gt),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,T,ot)},this.setEffects=function(T){if(y===kn){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let ot=0;ot<T.length;ot++)if(T[ot].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(k)},this.getViewport=function(T){return T.copy(D)},this.setViewport=function(T,ot,gt,dt){T.isVector4?D.set(T.x,T.y,T.z,T.w):D.set(T,ot,gt,dt),Lt.viewport(k.copy(D).multiplyScalar(It()).round())},this.getScissor=function(T){return T.copy(U)},this.setScissor=function(T,ot,gt,dt){T.isVector4?U.set(T.x,T.y,T.z,T.w):U.set(T,ot,gt,dt),Lt.scissor(Y.copy(U).multiplyScalar(It()).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(T){Lt.setScissorTest(W=T)},this.setOpaqueSort=function(T){lt=T},this.setTransparentSort=function(T){K=T},this.getClearColor=function(T){return T.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(T=!0,ot=!0,gt=!0){let dt=0;if(T){let ft=!1;if(Z!==null){let Bt=Z.texture.format;ft=f.has(Bt)}if(ft){let Bt=Z.texture.type,Zt=m.has(Bt),Ht=qt.getClearColor(),Wt=qt.getClearAlpha(),se=Ht.r,pe=Ht.g,Re=Ht.b;Zt?(v[0]=se,v[1]=pe,v[2]=Re,v[3]=Wt,J.clearBufferuiv(J.COLOR,0,v)):(E[0]=se,E[1]=pe,E[2]=Re,E[3]=Wt,J.clearBufferiv(J.COLOR,0,E))}else dt|=J.COLOR_BUFFER_BIT}ot&&(dt|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),gt&&(dt|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),dt!==0&&J.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),X=T},this.dispose=function(){e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",F,!1),N!==null&&N.dispose(),qt.dispose(),zt.dispose(),Mt.dispose(),ce.dispose(),te.dispose(),G.dispose(),Rt.dispose(),ut.dispose(),kt.dispose(),Vt.dispose(),Et.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",Tt),Pt.removeEventListener("sessionend",Ft),Yt.stop()};function _e(T){T.preventDefault(),Wr("WebGLRenderer: Context Lost."),L=!0}function $t(){Wr("WebGLRenderer: Context Restored."),L=!1;let T=Xe.autoReset,ot=Ot.enabled,gt=Ot.autoUpdate,dt=Ot.needsUpdate,ft=Ot.type;he(),Xe.autoReset=T,Ot.enabled=ot,Ot.autoUpdate=gt,Ot.needsUpdate=dt,Ot.type=ft}function F(T){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ht(T){let ot=T.target;ot.removeEventListener("dispose",ht),_t(ot)}function _t(T){yt(T),te.remove(T)}function yt(T){let ot=te.get(T).programs;ot!==void 0&&(ot.forEach(function(gt){Et.releaseProgram(gt)}),(T.isShaderMaterial||T.isNodeMaterial)&&Et.releaseShaderCache(T))}this.renderBufferDirect=function(T,ot,gt,dt,ft,Bt){ot===null&&(ot=pt);let Zt=ft.isMesh&&ft.matrixWorld.determinantAffine()<0,Ht=oe(T,ot,gt,dt,ft);Lt.setMaterial(dt,Zt);let Wt=gt.index,se=1;if(dt.wireframe===!0){if(Wt=ut.getWireframeAttribute(gt),Wt===void 0)return;se=2}let pe=gt.drawRange,Re=gt.attributes.position,ie=pe.start*se,Ee=(pe.start+pe.count)*se;Bt!==null&&(ie=Math.max(ie,Bt.start*se),Ee=Math.min(Ee,(Bt.start+Bt.count)*se)),Wt!==null?(ie=Math.max(ie,0),Ee=Math.min(Ee,Wt.count)):Re!=null&&(ie=Math.max(ie,0),Ee=Math.min(Ee,Re.count));let rn=Ee-ie;if(rn<0||rn===1/0)return;kt.setup(ft,dt,Ht,gt,Wt);let je,Je=xt;if(Wt!==null&&(je=A.get(Wt),Je=Ct,Je.setIndex(je)),ft.isMesh)dt.wireframe===!0?(Lt.setLineWidth(dt.wireframeLinewidth*It()),Je.setMode(J.LINES)):Je.setMode(J.TRIANGLES);else if(ft.isLine){let wn=dt.linewidth;wn===void 0&&(wn=1),Lt.setLineWidth(wn*It()),ft.isLineSegments?Je.setMode(J.LINES):ft.isLineLoop?Je.setMode(J.LINE_LOOP):Je.setMode(J.LINE_STRIP)}else ft.isPoints?Je.setMode(J.POINTS):ft.isSprite&&Je.setMode(J.TRIANGLES);if(ft.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))Je.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{let wn=ft._multiDrawStarts,jt=ft._multiDrawCounts,Dn=ft._multiDrawCount,He=Wt?A.get(Wt).bytesPerElement:1,us=te.get(dt).currentProgram.getUniforms();for(let Tn=0;Tn<Dn;Tn++)us.setValue(J,"_gl_DrawID",Tn),Je.render(wn[Tn]/He,jt[Tn])}else if(ft.isInstancedMesh)Je.renderInstances(ie,rn,ft.count);else if(gt.isInstancedBufferGeometry){let wn=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,jt=Math.min(gt.instanceCount,wn);Je.renderInstances(ie,rn,jt)}else Je.render(ie,rn)};function At(T,ot,gt,dt){X!==null&&T.isNodeMaterial&&X.setObject(dt,T),q===!0&&bt.setState(T,gt,!1),T.transparent===!0&&T.side===be&&T.forceSinglePass===!1?(T.side=Mn,T.needsUpdate=!0,we(T,ot,dt),T.side=rs,T.needsUpdate=!0,we(T,ot,dt),T.side=be):we(T,ot,dt)}this.compile=function(T,ot,gt=null){gt===null&&(gt=T),X!==null&&X.renderStart(T,ot,gt),b=Mt.get(gt),b.init(ot),x.push(b),gt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(ot.layers)&&(b.pushLight(ft),ft.castShadow&&b.pushShadow(ft))}),T!==gt&&T.traverseVisible(function(ft){ft.isLight&&ft.layers.test(ot.layers)&&(b.pushLight(ft),ft.castShadow&&b.pushShadow(ft))}),b.setupLights(),X!==null&&X.updateLights(b.state.lightsArray),nt=this.localClippingEnabled,q=bt.init(this.clippingPlanes,nt),q===!0&&bt.setGlobalState(this.clippingPlanes,ot),X!==null&&Ot.render(b.state.shadowsArray,gt,ot);let dt=new Set;return T.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;let Bt=ft.material;if(Bt)if(Array.isArray(Bt))for(let Zt=0;Zt<Bt.length;Zt++){let Ht=Bt[Zt];At(Ht,gt,ot,ft),dt.add(Ht)}else At(Bt,gt,ot,ft),dt.add(Bt)}),b=x.pop(),X!==null&&X.renderEnd(),dt},this.compileAsync=function(T,ot,gt=null){let dt=this.compile(T,ot,gt);return new Promise(ft=>{function Bt(){if(dt.forEach(function(Zt){let Wt=te.get(Zt).currentProgram;(Wt===void 0||Wt.isReady())&&dt.delete(Zt)}),dt.size===0){ft(T);return}setTimeout(Bt,10)}Jt.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let St=null;function Ut(T){St&&St(T)}function Tt(){Yt.stop()}function Ft(){Yt.start()}let Yt=new $d;Yt.setAnimationLoop(Ut),typeof self<"u"&&Yt.setContext(self),this.setAnimationLoop=function(T){St=T,Pt.setAnimationLoop(T),T===null?Yt.stop():Yt.start()},Pt.addEventListener("sessionstart",Tt),Pt.addEventListener("sessionend",Ft),this.render=function(T,ot){if(ot!==void 0&&ot.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;X!==null&&X.renderStart(T,ot);let gt=Pt.enabled===!0&&Pt.isPresenting===!0,dt=N!==null&&(Z===null||gt)&&N.begin(S,Z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),ot.parent===null&&ot.matrixWorldAutoUpdate===!0&&ot.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(ot),ot=Pt.getCamera()),T.isScene===!0&&T.onBeforeRender(S,T,ot,Z),b=Mt.get(T,x.length),b.init(ot),b.state.textureUnits=ce.getTextureUnits(),x.push(b),z.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),ot.isArrayCamera?P.setFromArrayCamera(ot):w.setFromProjectionMatrix(z,ti,ot.reversedDepth),nt=this.localClippingEnabled,q=bt.init(this.clippingPlanes,nt),R=zt.get(T,_.length),R.init(),_.push(R),this.info.render.frame++,Pt.enabled===!0&&Pt.isPresenting===!0){let Zt=S.xr.getDepthSensingMesh();Zt!==null&&Kt(Zt,ot,-1/0,S.sortObjects)}Kt(T,ot,0,S.sortObjects),R.finish(),X!==null&&X.updateLights(b.state.lightsArray),S.sortObjects===!0&&R.sort(lt,K),wt=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,wt&&qt.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),q===!0&&bt.beginShadows();let ft=b.state.shadowsArray;if(Ot.render(ft,T,ot),q===!0&&bt.endShadows(),(dt&&N.hasRenderPass())===!1){let Zt=R.opaque,Ht=R.transmissive;if(b.setupLights(),ot.isArrayCamera){let Wt=ot.cameras;if(Ht.length>0)for(let se=0,pe=Wt.length;se<pe;se++){let Re=Wt[se];de(Zt,Ht,T,Re)}wt&&qt.render(T);for(let se=0,pe=Wt.length;se<pe;se++){let Re=Wt[se];ee(R,T,Re,Re.viewport)}}else Ht.length>0&&de(Zt,Ht,T,ot),wt&&qt.render(T),ee(R,T,ot)}Z!==null&&st===0&&(ce.updateMultisampleRenderTarget(Z),ce.updateRenderTargetMipmap(Z)),dt&&N.end(S),T.isScene===!0&&T.onAfterRender(S,T,ot),kt.resetDefaultState(),H=-1,I=null,x.pop(),x.length>0?(b=x[x.length-1],ce.setTextureUnits(b.state.textureUnits),q===!0&&bt.setGlobalState(S.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,X!==null&&X.renderEnd()};function Kt(T,ot,gt,dt){if(T.visible===!1)return;if(T.layers.test(ot.layers)){if(T.isGroup)gt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(ot);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Zt=ot.isArrayCamera?P:w;if(!T.frustumCulled||T.intersectsFrustum(Zt)){dt&&mt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(z);let Ht=Rt.update(T),Wt=T.material;Wt.visible&&R.push(T,Ht,Wt,gt,mt.z,null,ot)}}else if(T.isMesh||T.isLine||T.isPoints){let Zt=ot.isArrayCamera?P:w;if(!T.frustumCulled||T.intersectsFrustum(Zt)){let Ht=Rt.update(T),Wt=T.material;if(dt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),mt.copy(T.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),mt.copy(Ht.boundingSphere.center)),mt.applyMatrix4(T.matrixWorld).applyMatrix4(z)),Array.isArray(Wt)){let se=Ht.groups;for(let pe=0,Re=se.length;pe<Re;pe++){let ie=se[pe],Ee=Wt[ie.materialIndex];Ee&&Ee.visible&&R.push(T,Ht,Ee,gt,mt.z,ie,ot)}}else Wt.visible&&R.push(T,Ht,Wt,gt,mt.z,null,ot)}}}let Bt=T.children;for(let Zt=0,Ht=Bt.length;Zt<Ht;Zt++)Kt(Bt[Zt],ot,gt,dt)}function ee(T,ot,gt,dt){let{opaque:ft,transmissive:Bt,transparent:Zt}=T;b.setupLightsView(gt),q===!0&&bt.setGlobalState(S.clippingPlanes,gt),dt&&Lt.viewport(k.copy(dt)),ft.length>0&&Me(ft,ot,gt),Bt.length>0&&Me(Bt,ot,gt),Zt.length>0&&Me(Zt,ot,gt),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function de(T,ot,gt,dt){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[dt.id]===void 0){let ie=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[dt.id]=new Zn(1,1,{generateMipmaps:!0,type:ie?mi:kn,minFilter:As,samples:Math.max(4,Qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let Bt=b.state.transmissionRenderTarget[dt.id],Zt=dt.viewport||k;Bt.setSize(Zt.z*S.transmissionResolutionScale,Zt.w*S.transmissionResolutionScale);let Ht=S.getRenderTarget(),Wt=S.getActiveCubeFace(),se=S.getActiveMipmapLevel();S.setRenderTarget(Bt),S.getClearColor(C),B=S.getClearAlpha(),B<1&&S.setClearColor(16777215,.5),S.clear(),wt&&qt.render(gt);let pe=S.toneMapping;S.toneMapping=Ri;let Re=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),b.setupLightsView(dt),q===!0&&bt.setGlobalState(S.clippingPlanes,dt),Me(T,gt,dt),ce.updateMultisampleRenderTarget(Bt),ce.updateRenderTargetMipmap(Bt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Ee=0,rn=ot.length;Ee<rn;Ee++){let je=ot[Ee],{object:Je,geometry:wn,material:jt,group:Dn}=je;if(jt.side===be&&Je.layers.test(dt.layers)){let He=jt.side;jt.side=Mn,jt.needsUpdate=!0,Se(Je,gt,dt,wn,jt,Dn),jt.side=He,jt.needsUpdate=!0,ie=!0}}ie===!0&&(ce.updateMultisampleRenderTarget(Bt),ce.updateRenderTargetMipmap(Bt))}S.setRenderTarget(Ht,Wt,se),S.setClearColor(C,B),Re!==void 0&&(dt.viewport=Re),S.toneMapping=pe}function Me(T,ot,gt){let dt=ot.isScene===!0?ot.overrideMaterial:null;for(let ft=0,Bt=T.length;ft<Bt;ft++){let Zt=T[ft],{object:Ht,geometry:Wt,group:se}=Zt,pe=Zt.material;pe.allowOverride===!0&&dt!==null&&(pe=dt),Ht.layers.test(gt.layers)&&Se(Ht,ot,gt,Wt,pe,se)}}function Se(T,ot,gt,dt,ft,Bt){X!==null&&ft.isNodeMaterial&&X.setObject(T,ft),T.onBeforeRender(S,ot,gt,dt,ft,Bt),T.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ft.onBeforeRender(S,ot,gt,dt,T,Bt),ft.transparent===!0&&ft.side===be&&ft.forceSinglePass===!1?(ft.side=Mn,ft.needsUpdate=!0,S.renderBufferDirect(gt,ot,dt,ft,T,Bt),ft.side=rs,ft.needsUpdate=!0,S.renderBufferDirect(gt,ot,dt,ft,T,Bt),ft.side=be):S.renderBufferDirect(gt,ot,dt,ft,T,Bt),T.onAfterRender(S,ot,gt,dt,ft,Bt)}function ue(T){let ot=0;for(let gt of T)gt.texture!==null&&ot++;return ot}function we(T,ot,gt){ot.isScene!==!0&&(ot=pt);let dt=te.get(T),ft=b.state.lights,Bt=b.state.shadowsArray,Zt=ft.state.version,Ht=Et.getParameters(T,ft.state,Bt,ot,gt,b.state.lightProbeGridArray),Wt=Et.getProgramCacheKey(Ht),se=dt.programs;dt.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?ot.environment:null,dt.fog=ot.fog;let pe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;dt.envMap=G.get(T.envMap||dt.environment,pe),dt.envMapRotation=dt.environment!==null&&T.envMap===null?ot.environmentRotation:T.envMapRotation,se===void 0&&(T.addEventListener("dispose",ht),se=new Map,dt.programs=se,dt.programVariants=new Map);let Re=se.get(Wt);if(Re!==void 0){if(dt.currentProgram===Re&&dt.lightsStateVersion===Zt)return fe(T,Ht),Re}else Ht.uniforms=Et.getUniforms(T),X!==null&&T.isNodeMaterial&&X.build(T,gt,Ht),T.onBeforeCompile(Ht,S),Re=Et.acquireProgram(Ht,Wt),se.set(Wt,Re),dt.uniforms=Ht.uniforms;let ie=dt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ie.clippingPlanes=bt.uniform),fe(T,Ht),dt.needsLights=Ae(T),dt.lightsStateVersion=Zt,dt.needsLights&&(ie.ambientLightColor.value=ft.state.ambient,ie.sunLights.value=ft.state.sun,ie.sunLightShadows.value=ft.state.sunShadow,ie.directionalLights.value=ft.state.directional,ie.directionalLightShadows.value=ft.state.directionalShadow,ie.spotLights.value=ft.state.spot,ie.spotLightShadows.value=ft.state.spotShadow,ie.rectAreaLights.value=ft.state.rectArea,ie.ltc_1.value=ft.state.rectAreaLTC1,ie.ltc_2.value=ft.state.rectAreaLTC2,ie.pointLights.value=ft.state.point,ie.pointLightShadows.value=ft.state.pointShadow,ie.hemisphereLights.value=ft.state.hemi,ie.sunShadowMatrix.value=ft.state.sunShadowMatrix,ie.sunShadowCascade.value=ft.state.sunShadowCascade,ie.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,ie.spotLightMatrix.value=ft.state.spotLightMatrix,ie.spotLightMap.value=ft.state.spotLightMap,ie.pointShadowMatrix.value=ft.state.pointShadowMatrix),dt.numLightProbeGrids=ue(b.state.lightProbeGridArray),dt.currentProgram=Re,dt.uniformsList=null,Re}function Te(T,ot,gt,dt,ft){let Bt=te.get(T),Zt=Bt.currentProgram.id+","+dt+","+ft,Ht=Bt.programVariants.get(Zt);return Ht===void 0?(Ht=we(T,ot,gt),Bt.programVariants.set(Zt,Ht)):(Bt.currentProgram=Ht,Bt.uniformsList=null,Bt.outputColorSpace=dt,Bt.toneMapping=ft),Ht}function qe(T){if(T.uniformsList===null){let ot=T.currentProgram.getUniforms();T.uniformsList=vr.seqWithValue(ot.seq,T.uniforms)}return T.uniformsList}function fe(T,ot){let gt=te.get(T);gt.outputColorSpace=ot.outputColorSpace,gt.batching=ot.batching,gt.batchingColor=ot.batchingColor,gt.instancing=ot.instancing,gt.instancingColor=ot.instancingColor,gt.instancingMorph=ot.instancingMorph,gt.skinning=ot.skinning,gt.morphTargets=ot.morphTargets,gt.morphNormals=ot.morphNormals,gt.morphColors=ot.morphColors,gt.morphTargetsCount=ot.morphTargetsCount,gt.numClippingPlanes=ot.numClippingPlanes,gt.numIntersection=ot.numClipIntersection,gt.vertexAlphas=ot.vertexAlphas,gt.vertexTangents=ot.vertexTangents,gt.toneMapping=ot.toneMapping}function oe(T,ot,gt,dt,ft){ot.isScene!==!0&&(ot=pt),ce.resetTextureUnits();let Bt=ot.fog,Zt=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial?ot.environment:null,Ht=Z===null?S.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ce.workingColorSpace,Wt=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial&&!dt.envMap||dt.isMeshPhongMaterial&&!dt.envMap,se=G.get(dt.envMap||Zt,Wt),pe=dt.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,Re=!!gt.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),ie=!!gt.morphAttributes.position,Ee=!!gt.morphAttributes.normal,rn=!!gt.morphAttributes.color,je=Ri;dt.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(je=S.toneMapping);let Je=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,wn=Je!==void 0?Je.length:0,jt=te.get(dt),Dn=b.state.lights;if(q===!0&&(nt===!0||T!==I)){let tn=T===I&&dt.id===H;bt.setState(dt,T,tn)}let He=!1,us=!1;dt.version===jt.__version?jt.needsLights&&jt.lightsStateVersion!==Dn.state.version||ft.isBatchedMesh&&jt.batching===!1||!ft.isBatchedMesh&&jt.batching===!0||ft.isBatchedMesh&&jt.batchingColor===!0&&ft._colorsTexture===null||ft.isBatchedMesh&&jt.batchingColor===!1&&ft._colorsTexture!==null||ft.isInstancedMesh&&jt.instancing===!1||!ft.isInstancedMesh&&jt.instancing===!0||ft.isSkinnedMesh&&jt.skinning===!1||!ft.isSkinnedMesh&&jt.skinning===!0||ft.isInstancedMesh&&jt.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&jt.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&jt.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&jt.instancingMorph===!1&&ft.morphTexture!==null||jt.envMap!==se||dt.fog===!0&&jt.fog!==Bt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==bt.numPlanes||jt.numIntersection!==bt.numIntersection)||jt.vertexAlphas!==pe||jt.vertexTangents!==Re||jt.morphTargets!==ie||jt.morphNormals!==Ee||jt.morphColors!==rn||jt.morphTargetsCount!==wn||jt.numLightProbeGrids!==ue(b.state.lightProbeGridArray)?He=!0:(jt.outputColorSpace!==Ht||jt.toneMapping!==je)&&(us=!0):(He=!0,jt.__version=dt.version);let Tn=jt.currentProgram;(He===!0||us===!0)&&(Tn=us===!0?Te(dt,ot,ft,Ht,je):we(dt,ot,ft),X&&dt.isNodeMaterial&&X.onUpdateProgram(dt,Tn,jt));let Oo=!1,Yi=!1,ds=!1,Oe=Tn.getUniforms(),_n=jt.uniforms;if(Lt.useProgram(Tn.program)&&(Oo=!0,Yi=!0,ds=!0),dt.id!==H&&(H=dt.id,Yi=!0),Oo||I!==T){Lt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Oe.setValue(J,"projectionMatrix",T.projectionMatrix),Oe.setValue(J,"viewMatrix",T.matrixWorldInverse);let cn=Oe.map.cameraPosition;cn!==void 0&&cn.setValue(J,ct.setFromMatrixPosition(T.matrixWorld)),Qt.logarithmicDepthBuffer&&Oe.setValue(J,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Oe.setValue(J,"isOrthographic",T.isOrthographicCamera===!0),I!==T&&(I=T,Yi=!0,ds=!0)}if(jt.needsLights&&(Dn.state.sunShadowMap.length>0&&Oe.setValue(J,"sunShadowMap",Dn.state.sunShadowMap,ce),Dn.state.directionalShadowMap.length>0&&Oe.setValue(J,"directionalShadowMap",Dn.state.directionalShadowMap,ce),Dn.state.spotShadowMap.length>0&&Oe.setValue(J,"spotShadowMap",Dn.state.spotShadowMap,ce),Dn.state.pointShadowMap.length>0&&Oe.setValue(J,"pointShadowMap",Dn.state.pointShadowMap,ce)),ft.isSkinnedMesh){Oe.setOptional(J,ft,"bindMatrix"),Oe.setOptional(J,ft,"bindMatrixInverse");let tn=ft.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Oe.setValue(J,"boneTexture",tn.boneTexture,ce))}ft.isBatchedMesh&&(Oe.setOptional(J,ft,"batchingTexture"),Oe.setValue(J,"batchingTexture",ft._matricesTexture,ce),Oe.setOptional(J,ft,"batchingIdTexture"),Oe.setValue(J,"batchingIdTexture",ft._indirectTexture,ce),Oe.setOptional(J,ft,"batchingColorTexture"),ft._colorsTexture!==null&&Oe.setValue(J,"batchingColorTexture",ft._colorsTexture,ce));let ri=gt.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&tt.update(ft,gt,Tn),(Yi||jt.receiveShadow!==ft.receiveShadow)&&(jt.receiveShadow=ft.receiveShadow,Oe.setValue(J,"receiveShadow",ft.receiveShadow)),(dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial)&&dt.envMap===null&&ot.environment!==null&&(_n.envMapIntensity.value=ot.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=ey()),Yi){if(Oe.setValue(J,"toneMappingExposure",S.toneMappingExposure),jt.needsLights&&Be(_n,ds),Bt&&dt.fog===!0&&Nt.refreshFogUniforms(_n,Bt),Nt.refreshMaterialUniforms(_n,dt,rt,at,b.state.transmissionRenderTarget[T.id]),jt.needsLights&&jt.numLightProbeGrids>0){let tn=M,cn=0;for(let _i of b.state.lightProbeGridArray)_i.texture!==null&&(tn.textures[cn]=_i.texture,tn.min[cn]=_i.boundingBox.min,tn.max[cn]=_i.boundingBox.max,tn.resolution[cn]=_i.resolution,tn.intensity[cn]=_i.intensity,cn++);for(let _i in tn)tn[_i].length=cn;_n.probesSH.value=tn.textures,_n.probesMin.value=tn.min,_n.probesMax.value=tn.max,_n.probesResolution.value=tn.resolution,_n.probesIntensity.value=tn.intensity}vr.upload(J,qe(jt),_n,ce)}if(dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(vr.upload(J,qe(jt),_n,ce),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Oe.setValue(J,"center",ft.center),Oe.setValue(J,"modelViewMatrix",ft.modelViewMatrix),Oe.setValue(J,"normalMatrix",ft.normalMatrix),Oe.setValue(J,"modelMatrix",ft.matrixWorld),dt.uniformsGroups!==void 0){let tn=dt.uniformsGroups;for(let cn=0,_i=tn.length;cn<_i;cn++){let Xh=tn[cn];Vt.update(Xh,Tn),Vt.bind(Xh,Tn)}}return Tn}function Be(T,ot){T.ambientLightColor.needsUpdate=ot,T.sunLights.needsUpdate=ot,T.sunLightShadows.needsUpdate=ot,T.directionalLights.needsUpdate=ot,T.directionalLightShadows.needsUpdate=ot,T.pointLights.needsUpdate=ot,T.pointLightShadows.needsUpdate=ot,T.spotLights.needsUpdate=ot,T.spotLightShadows.needsUpdate=ot,T.rectAreaLights.needsUpdate=ot,T.hemisphereLights.needsUpdate=ot}function Ae(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return st},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(T,ot,gt){let dt=te.get(T);dt.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),te.get(T.texture).__webglTexture=ot,te.get(T.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:gt,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,ot){let gt=te.get(T);gt.__webglFramebuffer=ot,gt.__useDefaultFramebuffer=ot===void 0},this.setRenderTarget=function(T,ot=0,gt=0){Z=T,it=ot,st=gt;let dt=null,ft=!1,Bt=!1;if(T){let Ht=te.get(T);if(Ht.__useDefaultFramebuffer!==void 0){Lt.bindFramebuffer(J.FRAMEBUFFER,Ht.__webglFramebuffer),k.copy(T.viewport),Y.copy(T.scissor),j=T.scissorTest,Lt.viewport(k),Lt.scissor(Y),Lt.setScissorTest(j),H=-1;return}else if(Ht.__webglFramebuffer===void 0)ce.setupRenderTarget(T);else if(Ht.__hasExternalTextures)ce.rebindTextures(T,te.get(T.texture).__webglTexture,te.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let pe=T.depthTexture;if(Ht.__boundDepthTexture!==pe){if(pe!==null&&te.has(pe)&&(T.width!==pe.image.width||T.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(T)}}let Wt=T.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Bt=!0);let se=te.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(se[ot])?dt=se[ot][gt]:dt=se[ot],ft=!0):T.samples>0&&ce.useMultisampledRTT(T)===!1?dt=te.get(T).__webglMultisampledFramebuffer:Array.isArray(se)?dt=se[gt]:dt=se,k.copy(T.viewport),Y.copy(T.scissor),j=T.scissorTest}else k.copy(D).multiplyScalar(rt).round(),Y.copy(U).multiplyScalar(rt).round(),j=W;if(gt!==0&&(dt=O),Lt.bindFramebuffer(J.FRAMEBUFFER,dt)&&Lt.drawBuffers(T,dt),Lt.viewport(k),Lt.scissor(Y),Lt.setScissorTest(j),ft){let Ht=te.get(T.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ht.__webglTexture,gt)}else if(Bt){let Ht=ot;for(let Wt=0;Wt<T.textures.length;Wt++){let se=te.get(T.textures[Wt]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Wt,se.__webglTexture,gt,Ht)}}else if(T!==null&&gt!==0){let Ht=te.get(T.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ht.__webglTexture,gt)}H=-1};function Ye(T){let ot=te.get(T);return(ot.__readFormat!==T.format||ot.__readType!==T.type)&&(ot.__readFormat=T.format,ot.__readType=T.type,ot.__formatReadable=Qt.textureFormatReadable(T.format),ot.__typeReadable=Qt.textureTypeReadable(T.type)),ot}this.readRenderTargetPixels=function(T,ot,gt,dt,ft,Bt,Zt,Ht=0){if(!(T&&T.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=te.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Zt!==void 0&&(Wt=Wt[Zt]),Array.isArray(Wt)&&(Wt=Wt[0]),Wt){let se=Lt.getBoundFramebuffer(J.READ_FRAMEBUFFER);Lt.bindFramebuffer(J.READ_FRAMEBUFFER,Wt);try{let pe=T.textures[Ht],Re=pe.format,ie=pe.type;T.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Ht);let Ee=Ye(pe);if(Ee.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ot>=0&&ot<=T.width-dt&&gt>=0&&gt<=T.height-ft&&J.readPixels(ot,gt,dt,ft,Dt.convert(Re),Dt.convert(ie),Bt)}finally{Lt.bindFramebuffer(J.READ_FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(T,ot,gt,dt,ft,Bt,Zt,Ht=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=te.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Zt!==void 0&&(Wt=Wt[Zt]),Array.isArray(Wt)&&(Wt=Wt[0]),Wt)if(ot>=0&&ot<=T.width-dt&&gt>=0&&gt<=T.height-ft){let se=Lt.getBoundFramebuffer(J.READ_FRAMEBUFFER);Lt.bindFramebuffer(J.READ_FRAMEBUFFER,Wt);let pe=T.textures[Ht],Re=pe.format,ie=pe.type;T.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Ht);let Ee=Ye(pe);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rn=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,rn),J.bufferData(J.PIXEL_PACK_BUFFER,Bt.byteLength,J.STREAM_READ),J.readPixels(ot,gt,dt,ft,Dt.convert(Re),Dt.convert(ie),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),Lt.bindFramebuffer(J.READ_FRAMEBUFFER,se);let je=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await xd(J,je,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,rn),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Bt),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(rn),J.deleteSync(je),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,ot=null,gt=0){let dt=Math.pow(2,-gt),ft=Math.floor(T.image.width*dt),Bt=Math.floor(T.image.height*dt),Zt=ot!==null?ot.x:0,Ht=ot!==null?ot.y:0;ce.setTexture2D(T,0),Lt.activeTexture(J.TEXTURE0),J.copyTexSubImage2D(J.TEXTURE_2D,gt,0,0,Zt,Ht,ft,Bt),Lt.unbindTexture()},this.copyTextureToTexture=function(T,ot,gt=null,dt=null,ft=0,Bt=0){let Zt,Ht,Wt,se,pe,Re,ie,Ee,rn,je=T.isCompressedTexture?T.mipmaps[Bt]:T.image;if(gt!==null)Zt=gt.max.x-gt.min.x,Ht=gt.max.y-gt.min.y,Wt=gt.isBox3?gt.max.z-gt.min.z:1,se=gt.min.x,pe=gt.min.y,Re=gt.isBox3?gt.min.z:0;else{let Oe=Math.pow(2,-ft);Zt=Math.floor(T.width*Oe),Ht=Math.floor(T.height*Oe),T.isDataArrayTexture?Wt=je.depth:T.isData3DTexture?Wt=Math.floor(je.depth*Oe):Wt=1,se=0,pe=0,Re=0}dt!==null?(ie=dt.x,Ee=dt.y,rn=dt.z):(ie=0,Ee=0,rn=0);let Je=Dt.convert(ot.format),wn=Dt.convert(ot.type),jt;ot.isData3DTexture?(ce.setTexture3D(ot,0),jt=J.TEXTURE_3D):ot.isDataArrayTexture||ot.isCompressedArrayTexture?(ce.setTexture2DArray(ot,0),jt=J.TEXTURE_2D_ARRAY):(ce.setTexture2D(ot,0),jt=J.TEXTURE_2D),Lt.activeTexture(J.TEXTURE0),Lt.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,ot.flipY),Lt.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ot.premultiplyAlpha),Lt.pixelStorei(J.UNPACK_ALIGNMENT,ot.unpackAlignment);let Dn=Lt.getParameter(J.UNPACK_ROW_LENGTH),He=Lt.getParameter(J.UNPACK_IMAGE_HEIGHT),us=Lt.getParameter(J.UNPACK_SKIP_PIXELS),Tn=Lt.getParameter(J.UNPACK_SKIP_ROWS),Oo=Lt.getParameter(J.UNPACK_SKIP_IMAGES);Lt.pixelStorei(J.UNPACK_ROW_LENGTH,je.width),Lt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,je.height),Lt.pixelStorei(J.UNPACK_SKIP_PIXELS,se),Lt.pixelStorei(J.UNPACK_SKIP_ROWS,pe),Lt.pixelStorei(J.UNPACK_SKIP_IMAGES,Re);let Yi=T.isDataArrayTexture||T.isData3DTexture,ds=ot.isDataArrayTexture||ot.isData3DTexture;if(T.isDepthTexture){let Oe=te.get(T),_n=te.get(ot),ri=te.get(Oe.__renderTarget),tn=te.get(_n.__renderTarget);Lt.bindFramebuffer(J.READ_FRAMEBUFFER,ri.__webglFramebuffer),Lt.bindFramebuffer(J.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let cn=0;cn<Wt;cn++)Yi&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,te.get(T).__webglTexture,ft,Re+cn),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,te.get(ot).__webglTexture,Bt,rn+cn)),J.blitFramebuffer(se,pe,se+Zt,pe+Ht,ie,Ee,ie+Zt,Ee+Ht,J.DEPTH_BUFFER_BIT,J.NEAREST);Lt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(ft!==0||T.isRenderTargetTexture||te.has(T)){let Oe=te.get(T),_n=te.get(ot);Lt.bindFramebuffer(J.READ_FRAMEBUFFER,V),Lt.bindFramebuffer(J.DRAW_FRAMEBUFFER,et);for(let ri=0;ri<Wt;ri++)Yi?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Oe.__webglTexture,ft,Re+ri):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Oe.__webglTexture,ft),ds?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,_n.__webglTexture,Bt,rn+ri):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,_n.__webglTexture,Bt),ft!==0?J.blitFramebuffer(se,pe,se+Zt,pe+Ht,ie,Ee,ie+Zt,Ee+Ht,J.COLOR_BUFFER_BIT,J.NEAREST):ds?J.copyTexSubImage3D(jt,Bt,ie,Ee,rn+ri,se,pe,Zt,Ht):J.copyTexSubImage2D(jt,Bt,ie,Ee,se,pe,Zt,Ht);Lt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else ds?T.isDataTexture||T.isData3DTexture?J.texSubImage3D(jt,Bt,ie,Ee,rn,Zt,Ht,Wt,Je,wn,je.data):ot.isCompressedArrayTexture?J.compressedTexSubImage3D(jt,Bt,ie,Ee,rn,je.width,je.height,Wt,Je,je.data):J.texSubImage3D(jt,Bt,ie,Ee,rn,Zt,Ht,Wt,Je,wn,je):T.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Bt,ie,Ee,Zt,Ht,Je,wn,je.data):T.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Bt,ie,Ee,je.width,je.height,Je,je.data):J.texSubImage2D(J.TEXTURE_2D,Bt,ie,Ee,Zt,Ht,Je,wn,je);Lt.pixelStorei(J.UNPACK_ROW_LENGTH,Dn),Lt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,He),Lt.pixelStorei(J.UNPACK_SKIP_PIXELS,us),Lt.pixelStorei(J.UNPACK_SKIP_ROWS,Tn),Lt.pixelStorei(J.UNPACK_SKIP_IMAGES,Oo),Bt===0&&ot.generateMipmaps===!0&&ot.mipmapsAutoUpdate===!0&&J.generateMipmap(jt),Lt.unbindTexture()},this.initRenderTarget=function(T){te.get(T).__webglFramebuffer===void 0&&ce.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ce.setTextureCube(T,0):T.isData3DTexture?ce.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ce.setTexture2DArray(T,0):ce.setTexture2D(T,0),Lt.unbindTexture()},this.resetState=function(){it=0,st=0,Z=null,Lt.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var lf={type:"change"},Bh={type:"start"},hf={type:"end"},Jl=new Hi,cf=new qn,ny=Math.cos(70*Bn.DEG2RAD),fn=new $,Gn=2*Math.PI,ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fh=1e-6,$l=class extends go{constructor(t,e=null){super(t,e),this.state=ke.NONE,this.target=new $,this.cursor=new $,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:is.ROTATE,MIDDLE:is.DOLLY,RIGHT:is.PAN},this.touches={ONE:ss.ROTATE,TWO:ss.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new $,this._lastQuaternion=new Yn,this._lastTargetPosition=new $,this._quat=new Yn().setFromUnitVectors(t.up,new $(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gr,this._sphericalDelta=new gr,this._scale=1,this._panOffset=new $,this._rotateStart=new vt,this._rotateEnd=new vt,this._rotateDelta=new vt,this._panStart=new vt,this._panEnd=new vt,this._panDelta=new vt,this._dollyStart=new vt,this._dollyEnd=new vt,this._dollyDelta=new vt,this._dollyDirection=new $,this._mouse=new vt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=sy.bind(this),this._onPointerDown=iy.bind(this),this._onPointerUp=ry.bind(this),this._onContextMenu=dy.bind(this),this._onMouseWheel=ly.bind(this),this._onKeyDown=cy.bind(this),this._onTouchStart=hy.bind(this),this._onTouchMove=uy.bind(this),this._onMouseDown=oy.bind(this),this._onMouseMove=ay.bind(this),this._interceptControlDown=fy.bind(this),this._interceptControlUp=py.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ke.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(lf),this.update(),this.state=ke.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;fn.copy(e).sub(this.target),fn.applyQuaternion(this._quat),this._spherical.setFromVector3(fn),this.autoRotate&&this.state===ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Gn:n>Math.PI&&(n-=Gn),s<-Math.PI?s+=Gn:s>Math.PI&&(s-=Gn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(fn.setFromSpherical(this._spherical),fn.applyQuaternion(this._quatInverse),e.copy(this.target).add(fn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=fn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new $(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new $(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=fn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Jl.origin.copy(this.object.position),Jl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Jl.direction))<ny?this.object.lookAt(this.target):(cf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Jl.intersectPlane(cf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Fh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fh||this._lastTargetPosition.distanceToSquared(this.target)>Fh?(this.dispatchEvent(lf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Gn/60*this.autoRotateSpeed*t:Gn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){fn.setFromMatrixColumn(e,0),fn.multiplyScalar(-t),this._panOffset.add(fn)}_panUp(t,e){this.screenSpacePanning===!0?fn.setFromMatrixColumn(e,1):(fn.setFromMatrixColumn(e,0),fn.crossVectors(this.object.up,fn)),fn.multiplyScalar(t),this._panOffset.add(fn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;fn.copy(s).sub(this.target);let r=fn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new vt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function iy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function sy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ry(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hf),this.state=ke.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function oy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case is.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ke.DOLLY;break;case is.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ke.ROTATE}break;case is.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ke.PAN}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(Bh)}function ay(i){switch(this.state){case ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ly(i){this.enabled===!1||this.enableZoom===!1||this.state!==ke.NONE||(i.preventDefault(),this.dispatchEvent(Bh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(hf))}function cy(i){this.enabled!==!1&&this._handleKeyDown(i)}function hy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ss.ROTATE:if(this.enableRotate===!1){this.state=ke.NONE;break}this._handleTouchStartRotate(i),this.state=ke.TOUCH_ROTATE;break;case ss.PAN:if(this.enablePan===!1){this.state=ke.NONE;break}this._handleTouchStartPan(i),this.state=ke.TOUCH_PAN;break;default:this.state=ke.NONE}break;case 2:switch(this.touches.TWO){case ss.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ke.TOUCH_DOLLY_PAN;break;case ss.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ke.TOUCH_DOLLY_ROTATE;break;default:this.state=ke.NONE}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(Bh)}function uy(i){switch(this._trackPointer(i),this.state){case ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ke.NONE}}function dy(i){this.enabled!==!1&&i.preventDefault()}function fy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function py(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ie={w:1316,d:944},jl=-31,xn=205,uf=260,df=[[0,0,1316,32],[0,0,32,944],[1284,0,1316,944],[0,912,383.5,944],[351,862,383.5,944],[351,862,965.5,894],[932.5,862,965.5,944],[932.5,912,1316,944],[217,32,227,402],[217,364.5,227,552],[32,211.5,217,221.5],[557,32,567,364.5],[867,32,877,364.5],[217,364.5,877,392],[32,552,965.5,579],[351,579,361.5,912],[607.5,579,617.5,862],[804,579,814,862],[814,715.5,965.5,725],[954.5,552,965.5,862],[556,579,607.5,616]],Ql=[[217,37,227,117],[217,402,227,492],[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579],[698,552,798.5,579],[814,552,903.5,579],[607.5,767,617.5,857],[804,730,814,800],[698.5,862,798,894]],tc=[{id:"wejsciowe",hinge:[792.5,862],closed:[-1,0],swing:[0,-1],w:88.5,exterior:!0},{id:"kotlownia",hinge:[617.5,852],closed:[0,-1],swing:[1,0],w:80,glass:0},{id:"wiatrolap",hinge:[704,552],closed:[1,0],swing:[0,-1],w:89,glass:0},{id:"wc",hinge:[899,552],closed:[-1,0],swing:[0,-1],w:80.5,glass:2},{id:"pokoj_pd",hinge:[345.5,579],closed:[-1,0],swing:[0,1],w:80,glass:5},{id:"sypialnia",hinge:[266,364.5],closed:[1,0],swing:[0,-1],w:80,glass:5},{id:"pokoj_pn",hinge:[783,364.5],closed:[-1,0],swing:[0,-1],w:80,glass:5},{id:"garderoba",hinge:[227,42],closed:[0,1],swing:[1,0],w:70,glass:5},{id:"lazienka",hinge:[227,406.5],closed:[0,1],swing:[1,0],w:80,glass:2}],Po={id:"spizarnia",x:800,y0:726,y1:804,travel:72,open:.25,glass:5},qi=[{id:"sypialnia",rect:[297,0,437,32],z0:0,z1:230,outer:"n",depth:19,sashes:["sypialnia_l","sypialnia_p"]},{id:"pokoj_pn",rect:[637,0,777,32],z0:90,z1:230,outer:"n",depth:19,sashes:["pokoj_pn_l","pokoj_pn_p"]},{id:"salon",rect:[946,0,1215,32],z0:0,z1:230,outer:"n",depth:16,sashes:["salon",null],psk:!0},{id:"jadalnia",rect:[1284,426.5,1316,517],z0:0,z1:230,outer:"e",depth:19,sashes:["jadalnia"]},{id:"lazienka",rect:[0,301,32,421],z0:160,z1:230,outer:"w",depth:19,sashes:["lazienka"]},{id:"pokoj_pd",rect:[121.5,912,261.5,944],z0:90,z1:230,outer:"s",depth:19,sashes:["pokoj_pd_l","pokoj_pd_p"]},{id:"kotlownia",rect:[452.5,862,542.5,894],z0:90,z1:210,outer:"s",depth:19,sashes:["kotlownia"]},{id:"kuchnia",rect:[1054,912,1194,944],z0:90,z1:230,outer:"s",depth:19,sashes:["kuchnia_l","kuchnia_p"]}],ec=[{id:"garderoba",name:"Garderoba",floor:"panel",rect:[32,32,217,211.5],progi:[[217,37,227,117]]},{id:"lazienka",name:"Łazienka",floor:"jasny",rect:[32,221.5,217,552],label:[168,520],progi:[[217,402,227,492]]},{id:"sypialnia",name:"Sypialnia",floor:"panel",rect:[227,32,557,364.5],label:[318,335]},{id:"pokoj_pn",name:"Pokój",floor:"panel",rect:[567,32,867,364.5],label:[622,341]},{id:"salon",name:"Salon",floor:"gres",rect:[877,32,1284,364.5]},{id:"jadalnia",name:"Jadalnia",floor:"gres",rect:[877,364.5,1284,579],poly:[[877,364.5],[1284,364.5],[1284,579],[965.5,579],[965.5,552],[877,552]]},{id:"kuchnia",name:"Kuchnia",floor:"gres",rect:[965.5,579,1284,912]},{id:"przedpokoj",name:"Przedpokój",floor:"gres",rect:[227,392,877,552],progi:[[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579]]},{id:"pokoj_pd",name:"Pokój",floor:"panel",rect:[32,579,351,912],label:[292,700]},{id:"kotlownia",name:"Kotłownia",floor:"beton",rect:[361.5,579,607.5,862]},{id:"wiatrolap",name:"Wiatrołap",floor:"marmur",rect:[617.5,579,804,862],label:[718,752],progi:[[698,552,798.5,579],[607.5,767,617.5,857]]},{id:"wc",name:"WC",floor:"bialy",rect:[814,579,954.5,715.5],label:[848,594],progi:[[814,552,903.5,579]]},{id:"spizarnia",name:"Spiżarnia",floor:"marmur",rect:[814,725,954.5,862],progi:[[804,730,814,800]]}],ff=[{room:"wc",n:"s",at:579,span:[814,954.5],joint:879.5,door:[814,903.5]},{room:"wc",n:"n",at:715.5,span:[814,954.5],joint:889},{room:"wc",n:"e",at:814,span:[579,715.5],joint:640.5},{room:"wc",n:"w",at:954.5,span:[579,715.5],joint:640.5}],Io={room:"wc",rect:[936.5,579,954.5,667],h:120},jn={room:[814,579,954.5,715.5],toilet:{wall:936.5,y:635,len:52,width:36,top:43},flush:{w:24,h:17,z:102},vanity:{rect:[825,677.5,873,715.5],bottom:30,top:86},shelf:{rect:[920,687,951,713],h:78,trays:[10,38,66]},mirror:{x:851,z:171,r:24,hook:221,wall:715.5},plafon:{x:884,y:647,r:15},wallArt:{y:637,z:172,w:26,h:28}},Ln={room:[227,32,557,364.5],walls:[{n:"s",at:32,span:[227,557],color:10984902,open:[297,437,230]},{n:"n",at:364.5,span:[227,557],color:10984902,open:[261.5,351]},{n:"e",at:227,span:[32,364.5],color:10984902,open:[37,117]},{n:"w",at:557,span:[32,364.5],color:10984902}],bed:{y:212,w:180,len:200,head:6},stand:{w:45,d:38,h:42},stands:[[336,1],[88,-1]],chest:{y0:146,y1:282,d:40,h:86},tv:{w:110,h:63},rug:[274,150,338,290],curtains:{rod:[250,492],z:244,panels:[[256,312],[424,486]]},picture:{x:462,z:165,w:23,h:31},switches:[[362,378],[388,396]],chandelier:{x:392,y:198,canopy:19,power2:25,power1:14,adapt:.02,pendants:{sypialnia_2:[[-11,8,82],[12,5,52]],sypialnia_1:[[0,-12,68]]}}},Fe={room:[567,32,867,364.5],walls:[{n:"s",at:32,span:[567,867],color:10263714,open:[637,777,230,90]},{n:"n",at:364.5,span:[567,867],color:12826296,open:[698,788]},{n:"e",at:567,span:[32,364.5],color:12826296},{n:"w",at:867,span:[32,364.5],color:10263714}],sofa:[568.5,112,656,312],desk:{rect:[646,45,786,107],h:74},chair:{x:712,y:126},wardrobe:{rect:[815,34,865.5,124],h:185},trolley:{rect:[832,129,864,161],h:80},chest:{rect:[821,167,865.5,281],h:85},shelf:{rect:[826,284,865.5,362],h:130},rug:[680,158,768,312],tables:{x:724,ys:[193,239],a:45,h:42},blind:{rod:[617,797],z:246,span:[626,788],bottom:160},clock:{y:228,z:185,r:18},poster:{y:216,z:200,w:34,h:46},tiles:{x:605,z:180,a:15,cells:[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3]],power:7},switches:[[655,663],[672,680]],lamp:{x:717,y:198,r:21,top:235,bottom:197,power:34,adapt:.012}},Ve={room:[32,579,351,912],walls:[{n:"s",at:579,span:[32,351],color:10726056,open:[261.5,351]},{n:"n",at:912,span:[32,351],color:10726056,open:[121.5,261.5,230,90]},{n:"e",at:32,span:[579,912],color:10726056},{n:"w",at:351,span:[579,912],color:2763056}],corner:{x:127,y:674,d:40,h:182},shelves:[[674.5,730],[831,888]],chest:{y0:731,y1:830,h:104},depth:40,tv:{w:92,h:55},desk:{rect:[130,581,250,641],h:74},chair:{x:196,y:672},posters:{xs:[155,188.5,222],z:173,w:30,h:42},switches:[[204,212],[227,235]],sofa:[246,745,350,911],graffiti:{y:800,z:160,w:100,h:70},rug:{x:164,y:822,r:56},table:{x:164,y:850,a:45,h:45},basket:{x:50,y:900},blind:{rod:[98,285],z:246,span:[110,273],bottom:160},strip:{x:349,y:910,power:9},lamp:{x:191.5,y:745,z:196,power:26,adapt:.012}},pn={room:[32,221.5,217,552],walls:[{n:"s",at:221.5,span:[32,217],joint:37},{n:"e",at:32,span:[221.5,456],joint:251,open:[301,421,230,160]},{n:"e",at:32,span:[456,552],joint:462,dark:!0},{n:"n",at:552,span:[32,128],joint:38,dark:!0},{n:"n",at:552,span:[128,217],joint:128},{n:"w",at:217,span:[221.5,552],joint:312,open:[402,492]}],band:120,bath:{rect:[33,222.5,208,297],h:57},mixer:{x:128,shower:104,z:86},vanity:{rect:[170,303,216.5,391],bottom:33,top:78},mirror:{y:352,z:155,w:72,h:50},switches:[[299,307],[307.4,315.4]],cistern:{rect:[32.5,328,53,388],h:108},toilet:{y:358,len:53,width:37,top:43},paper:{x:62,y:397},rack:{rect:[34,410,66,444],h:80},shower:{rect:[33,462,123,551],h:5,glass:195,column:76},rug:[92,316,150,416],pendants:[[128,292],[128,470]],lamp:{x:128,y:384,z:200,power:30,adapt:.022}},zn={room:[617.5,579,804,862],walls:[{n:"s",at:579,span:[617.5,804],color:8365499,open:[698,798.5]},{n:"n",at:862,span:[617.5,804],color:8365499,open:[698.5,798]},{n:"e",at:617.5,span:[579,862],color:8365499,open:[767,857]},{n:"w",at:804,span:[579,862],color:8365499,open:[730,800]}],cabinet:{rect:[618.5,581,656,627],h:206,split:166},bench:{y1:731,h:46,panel:204,rail:[160,177]},vase:{x:634,y:744},mats:{leaves:[710,584,788,626],entrance:[704,803,784,857]},charms:[[684,168],[658,163]],switches:[667,691],keys:{y0:818,y1:846,z:152},plafon:{x:711,y:712,r:21,power:32,adapt:.022}},zh=["lustro_wc","sypialnia_2","sypialnia_1","panele_pn","pasek_pd"],pf=[[826,-190,1266,0,-2],[826,-225,1266,-190,-11.5],[826,-260,1266,-225,-21],[383.5,894,932.5,951,-4.5],[383.5,951,932.5,979,-19]],Lo={x:[383.5,932.5],levels:[[894,952,-2,-16.5,4],[952,981,-16.5,jl,2]],skirting:8},ni={over:60,soffit:233,fascia:270,pitch:30,chimney:[551,575,613,620],chimneyTop:596},bn={x0:383.5,x1:932.5,y:894},Kl=(i,t,e)=>Array.from({length:e},(n,s)=>i+(t-i)*s/(e-1)),Ps=(()=>{let i=ni.over/2,t=Kl(-i,Ie.w+i,4),e=-i,n=Ie.d+i,s=Ie.d/2;return[[t[0],n],[t[1],n],[t[2],n],[t[3],n],[t[3],s],[t[3],e],[t[2],e],[t[1],e],[t[0],e],[t[0],s]].map(([r,o],a)=>({n:a+1,x:r,y:o,group:[0,3,5,8].includes(a)?"halogen_rogi":"halogen_srodki"}))})(),mf=(()=>{let t=Ie.d+15,e=bn.y+15,n=bn.x1-15,s=bn.x0+15;return[...Kl(Ie.w+15,n,9).map(r=>({x:r,y:t})),...Kl(n,s,12).map(r=>({x:r,y:e})),...Kl(s,-15,9).map(r=>({x:r,y:t}))]})(),nc=(()=>{let i=[29,33,25,34,38,25,33,27,39,32,40,32,26,23,40,31,28,38,33,25,39,34],t=ni.over+3,e=[[-t,-t],[Ie.w+t,-t],[Ie.w+t,Ie.d+t],[-t,Ie.d+t]],n=[];return e.forEach(([s,r],o)=>{let[a,l]=e[(o+1)%4],c=Math.round(Math.hypot(a-s,l-r)/20);for(let h=0;h<c;h++)n.push({x:s+(a-s)*h/c,y:r+(l-r)*h/c,len:i[n.length%i.length]})}),n})(),ic=["halogen_rogi","halogen_srodki","led_front","sople"];{let i=(n,s)=>{for(let[r,o]of s){if(!xe[n].includes(r))throw new Error(`Inna wersja three: ${n}`);xe[n]=xe[n].replaceAll(r,o)}},t="varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];",e=[["vPointShadowCoord[ i ]","( pointShadowMatrix[ i ] * vPointShadowWorld )"]];i("shadowmap_pars_vertex",[[t,"varying vec4 vPointShadowWorld;"]]),i("shadowmap_vertex",[["vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;","vPointShadowWorld = shadowWorldPosition;"]]),i("shadowmap_pars_fragment",[[t,`varying vec4 vPointShadowWorld;
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];`]]),i("lights_fragment_begin",e),i("shadowmask_pars_fragment",e)}function Vn(i,t,e,n){let s=new fo(16777215,0,1100,.45);return s.position.set(t,e,n),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{near:10,far:1100}),s.shadow.bias=-1e-4,s.shadow.normalBias=1,s.shadow.radius=3,s.shadow.autoUpdate=!1,s.visible=!1,i.add(s),{tint(r,o){s.color.setRGB(...r.map(a=>a/255),me),s.intensity=o},refresh(){s.shadow.needsUpdate=!0},set(r,o,a){s.visible=r,s.color.setRGB(...o.map(l=>l/255),me),s.intensity=a,s.shadow.needsUpdate=!0}}}function sc(i){let t;return e=>{t??=[...new Set(i())].map(n=>[n,n.color.clone()]);for(let[n,s]of t)n.color.copy(s).multiplyScalar(e)}}var Hh=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Sn(n);return s.colorSpace=me,s.anisotropy=8,s};function gf({add:i,box:t,rod:e,mat:n}){let s=17,r=()=>(s=s*16807%2147483647)/2147483647,o=n(1776413,{roughness:.5}),a=n(13214546,{roughness:.3,metalness:.4}),l=(S,L,X,O,V,et,it)=>i(new Pe(S,L,X,28),O,V,et+X/2,it),c=(S,L,X,O,V,et=1,it=1,st=1)=>i(new We(S,24,16).scale(et,it,st),L,X,O,V),h=(S,L,X,O,[V,et],it,st,Z)=>{let H=[];for(let k=0;k<O;k++){let Y=r()*Math.PI*2,j=V+r()*(et-V),C=it*(.2+r()*.8),B=-Math.sin(Y),Q=Math.cos(Y),at=rt=>[S+Math.cos(Y)*(1+C*rt*rt),L+j*(rt-.18*rt*rt*C/it),X+Math.sin(Y)*(1+C*rt*rt)];for(let rt=0;rt<5;rt++){let lt=at(rt/5),K=at((rt+1)/5),D=st*(1-rt/5),U=st*(1-(rt+1)/5),W=[lt[0]-B*D,lt[1],lt[2]-Q*D],w=[lt[0]+B*D,lt[1],lt[2]+Q*D],P=[K[0]+B*U,K[1],K[2]+Q*U],q=[K[0]-B*U,K[1],K[2]-Q*U];H.push(...W,...w,...P,...W,...P,...q)}}let I=new Le;I.setAttribute("position",new ne(H,3)),I.computeVertexNormals(),i(I,Z)},d=n(5073724,{side:be}),u=n(3360570,{side:be}),[p,g,y,f]=jn.shelf.rect,[m,v,E]=jn.shelf.trays.map(S=>S+1),M=(g+f)/2;{let S=y-11;l(6,5,12,o,S,E,M),h(S,E+11,M,70,[38,72],13,.45,d);for(let[L,X,O]of[[7,-8,74],[-10,-4,70]])e([S,E+11,M],[S+L,E+O-8,M+X],.25,n(12167288)),c(2.4,n(15128244,{roughness:1}),S+L*1.08,E+O,M+X*1.08,1,3.6,1)}{let S=p+7.5;l(3.6,3.6,9,n(10119989,{roughness:.5}),S,E,M-3),l(3.9,3.9,12,n(14674154,{transparent:!0,opacity:.35,roughness:.1,depthWrite:!1}),S,E,M-3).castShadow=!1,l(2.6,2.6,2,n(12159573),S,E+12,M-3)}t([p+5,g+3,y-5,f-3],v,v+.8,n(5600636,{roughness:1})),l(4.6,3.8,7,o,(p+y)/2,v+.8,M),h((p+y)/2,v+7.5,M,26,[6,10],5,.8,u);{let S=p+9,L=M-5;l(3.2,2.8,5,o,S,m,L),e([S,m+5,L],[S+1,m+13,L],.3,d);for(let[X,O,V]of[[0,13,0],[-3,11,1],[3.5,12,-1],[1,16,1]])c(2.3,n(14256796,{roughness:.9}),S+X,m+O,L+V,1,.7,1),c(.8,n(11026268),S+X,m+O+1,L+V)}{let S=y-9,L=M+3;l(3.6,3.6,.6,o,S,m,L),i(new an(3.9,.3,8,40).rotateX(Math.PI/2),n(6253170,{roughness:.3}),S,m+1,L),c(5,n(3422011,{roughness:1}),S,m+4.9,L,1,.9,1)}{let{rect:[S,,L,X],top:O}=jn.vanity,V=(S+L)/2+12,et=X-5,it=new ye({roughness:.3,map:Hh(256,256,(st,Z,H)=>{st.fillStyle="#19181a",st.fillRect(0,0,Z,H);for(let I=0;I<7;I++){let k=r()*Z,Y=r()*H;st.beginPath(),st.moveTo(k,Y);for(let j=0;j<6;j++)st.lineTo(k+=(r()-.3)*50,Y+=(r()-.4)*50);st.strokeStyle=I%3?"#b98f45":"#d8d2c8",st.lineWidth=1.5+r()*2.5,st.stroke()}})});l(3.4,3.4,13,it,V,O,et),l(1.4,1.4,2,a,V,O+13,et),l(.5,.5,3,a,V,O+15,et),e([V,O+18,et+1],[V,O+17.6,et-4],.6,a)}let[R,b,_]=Io.rect,x=Io.h,N=(R+_)/2;{let S=b+11;l(6.2,6.2,9,a,N,x,S),l(6.5,6.5,2,a,N,x+8,S);let L=x+10;t([N-3,S-3,N+3,S+3],L+.4,L+3.5,n(12618302,{roughness:.4})),t([N-3.4,S-3.4,N+3.4,S+3.4],L,L+8.5,n(15199726,{transparent:!0,opacity:.4,roughness:.1,depthWrite:!1})).castShadow=!1,l(1.6,1.6,2.5,n(13225168,{roughness:.25,metalness:.35}),N,L+8.5,S);for(let[X,O]of[[-3,-6],[2,-4],[3,1],[-2,4],[1,7]])e([N,L+3,S],[N+X,L+22,S+O],.22,n(12618318))}{let S=b+26,L=42,X=20,O=_-7,V=[[0,6],[3,9.5],[0,13],[31,13],[31,17],[L,9.5],[31,2],[31,6]],et=new De(V.map(I=>new vt(...I))),it=I=>I.rotateY(-Math.PI/2),st=n(12853279,{roughness:.5});i(it(new Ke(et,{depth:2,bevelEnabled:!1})),st,O,x,S),t([O-2,S+3,O,S+7],x,x+7,st),t([O-2,S+26,O,S+30],x,x+7,st);let Z=new ye({transparent:!0,roughness:.6,depthWrite:!1,map:Hh(840,400,I=>{I.textAlign="center",I.lineJoin="round",I.strokeStyle="#c4201f",I.fillStyle="#f4efe8",I.font="italic bold 170px Georgia, serif",I.lineWidth=34,I.strokeText("Santa",330,142),I.fillText("Santa",330,142),I.font="bold 84px Arial, sans-serif",I.fillText("Stop here!",350,228)})});i(it(new on(L,X)),Z,O-2.15,x+X/2,S+L/2).castShadow=!1;let H=n(16447212,{roughness:.3});for(let[I,k]of[[5,6.7],[11,6.7],[17,6.7],[23,6.7],[29,6.7],[32.4,4.6],[35.6,7],[38.8,9.5],[35.6,12],[32.4,14.4]])c(.7,H,O-2.3,x+k,S+I)}{let{y:S,z:L,w:X,h:O}=jn.wallArt,V=jn.room[0]+.5,et=new ye({roughness:.8,map:Hh(520,560,(Z,H,I)=>{Z.fillStyle="#27474a",Z.fillRect(0,0,H,I),Z.fillStyle="#d9bd8e",Z.fillRect(10,10,H-20,I-20);let k=(C,B,Q,at)=>{Z.fillStyle=at;for(let rt of[0,Math.PI/4])Z.save(),Z.translate(C,B),Z.rotate(rt),Z.fillRect(-Q,-Q,2*Q,2*Q),Z.restore()},Y=46;for(let C=36;C<H-20;C+=Y*.96)for(let B=36;B<I-20;B+=Y*.97){if(C>80&&C<H-80&&B>80&&B<I-80)continue;let Q=(Math.round(C/Y)+Math.round(B/Y))%2;k(C,B,13,Q?"#1f5a60":"#8a6a45"),k(C,B,6,"#e7d1a8")}Z.fillStyle="#e6cfa4",Z.fillRect(74,74,H-148,I-148),Z.strokeStyle="#9c7a4d",Z.lineWidth=3,Z.strokeRect(74,74,H-148,I-148);for(let C=130;C<I-100;C+=34)Z.beginPath(),Z.moveTo(78,C),Z.lineTo(H-78,C),Z.globalAlpha=.35,Z.stroke(),Z.globalAlpha=1;let j=H/2;Z.beginPath(),Z.moveTo(j-72,I-118),Z.lineTo(j-72,250),Z.arc(j,250,72,Math.PI,0),Z.lineTo(j+72,I-118),Z.closePath(),Z.fillStyle="#b4c1c7",Z.fill(),Z.lineWidth=12,Z.strokeStyle="#2c2a28",Z.stroke(),Z.fillStyle="#6b4c2c",Z.font="bold 34px Georgia, serif",Z.textAlign="center",Z.fillText("TUNISIA",j,I-84)})}),it=Z=>Z*X/520,st=n(11571039);t([V,S-X/2,V+1.2,S+X/2],L-O/2,L+O/2,st),i(new on(X,O).rotateY(Math.PI/2),et,V+1.3,L,S).castShadow=!1,t([V+1.2,S-it(115),V+3.4,S+it(115)],L+O/2-it(150),L+O/2-it(112),n(3116966,{roughness:.6}));for(let[Z,H]of[[-1,10119740],[1,2382430]]){let I=i(new ze(.4,it(250),it(72)).translate(0,0,Z*it(36)),n(H),V+1.6,L-it(52),S+Z*it(76));I.rotation.y=Z*1.05}}}var my=Array.from({length:13},(i,t)=>new re().setHSL(t/12,1,.55)),gy=.62,_y=34;function _f({root:i,mat:t,wallHeight:e,surfaces:n=[]}){let s=new Map,r=(C,B)=>{let Q=t(C,B);return s.has(Q)||s.set(Q,Q.clone()),s.get(Q)},o=new Ne;o.userData.tap=["room","wc"],i.add(o);let a=(C,B,Q=0,at=0,rt=0,lt=o)=>{let K=new Ze(C,B);return K.position.set(Q,at,rt),K.castShadow=K.receiveShadow=!0,lt.add(K),K},l=([C,B,Q,at],rt,lt,K,D)=>a(new ze(Q-C,lt-rt,at-B),K,(C+Q)/2,(rt+lt)/2,(B+at)/2,D),c=([C,B,Q,at],[rt,lt,K,D],U,W,w)=>{let P=new De([[C,-B],[Q,-B],[Q,-at],[C,-at]].map(q=>new vt(...q)));return P.holes.push(new Pn([[rt,-lt],[K,-lt],[K,-D],[rt,-D]].map(q=>new vt(...q)))),a(new Ke(P,{depth:W-U,bevelEnabled:!1}).rotateX(-Math.PI/2),w,0,U)},h=(C,B,Q,at,rt)=>{let lt=new $(...C),K=new $(...B),D=a(new Pe(Q,Q,lt.distanceTo(K),12),at,0,0,0,rt);return D.position.copy(lt).add(K).multiplyScalar(.5),D.quaternion.setFromUnitVectors(new $(0,1,0),K.sub(lt).normalize()),D},d=r(15987180,{roughness:.25}),u=r(13225168,{roughness:.25,metalness:.35}),p=r(1776413,{roughness:.5});{let{wall:C,y:B,len:Q,width:at,top:rt}=jn.toilet,lt=[],K=Q*.45;lt.push([0,-at*.46]);for(let z=0;z<=24;z++){let ct=-Math.PI/2+Math.PI*z/24;lt.push([K+Math.cos(ct)*(Q-K),Math.sin(ct)*at/2])}lt.push([0,at*.46]);let D=[[8,.5,.45],[14,.62,.62],[24,.82,.85],[32,.95,.97],[rt-5,.97,.98]],U=lt.length,W=[],w=[];for(let[z,ct,mt]of D)for(let[pt,wt]of lt)W.push(C-pt*ct,z,B+wt*mt);for(let z=0;z<D.length-1;z++)for(let ct=0;ct<U;ct++){let mt=z*U+ct,pt=z*U+(ct+1)%U;w.push(mt,pt,mt+U,pt,pt+U,mt+U)}for(let z=1;z<U-1;z++)w.push(0,z+1,z);let P=new Le;P.setAttribute("position",new ne(W,3)),P.setIndex(w),P.computeVertexNormals(),a(P,r(15987180,{roughness:.25,side:be}));let q=(z,ct,mt)=>a(new Ke(new De(lt.map(([pt,wt])=>new vt(C-1.5-pt*z,-(B+wt*z)))),{depth:mt,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}).rotateX(-Math.PI/2),d,0,ct);q(.96,rt-4.4,1.2),q(.97,rt-1.6,1.4);let nt=jn.flush;l([C-1,B-nt.w/2,C,B+nt.w/2],nt.z-nt.h/2,nt.z+nt.h/2,u),l([C-1.5,B-nt.w/2+2,C-1,B+2.6],nt.z-nt.h/2+2,nt.z+nt.h/2-2,p),l([C-1.5,B+3.2,C-1,B+nt.w/2-2],nt.z-nt.h/2+2,nt.z+nt.h/2-2,p)}{let{rect:[C,B,Q,at],bottom:rt,top:lt}=jn.vanity,K=(C+Q)/2,D=[C+5,B+4.5,Q-5,at-10],U=r(3420984,{roughness:.3});c([C+1,B+1,Q-1,at],D,rt,lt-4,U),c([C,B,Q,at],D,lt-4,lt,d);let W=new ze(D[2]-D[0],11,D[3]-D[1]);a(W,r(15987180,{roughness:.25,side:Mn}),(D[0]+D[2])/2,lt-5.6,(D[1]+D[3])/2).castShadow=!1,a(new Pe(2.6,2.6,.8,24),u,K,lt-10.6,(D[1]+D[3])/2),l([C+1,B+.8,Q-1,B+1.1],lt-16.3,lt-15.7,p),h([K-8,lt-19,B-1],[K+8,lt-19,B-1],.6,u);for(let w of[-7,7])h([K+w,lt-19,B-1],[K+w,lt-19,B+1],.4,u);a(new Pe(2.2,2.4,9,20),u,K,lt+4.5,at-5),h([K,lt+6,at-5],[K,lt+5,at-16],1.1,u),h([K,lt+9.5,at-5],[K,lt+12,at-11],.8,u)}{let{rect:[C,B,Q,at],h:rt,trays:lt}=jn.shelf,K=r(13082472,{roughness:.6}),D=1.8;for(let U of[C,Q-D])l([U,B,U+D,B+D],0,rt-D,K),l([U,at-D,U+D,at],0,rt-D,K),l([U,B,U+D,at],rt-D,rt,K);for(let U of lt){let W=[C+D,B+1,Q-D,at-1];l(W,U,U+1,p),c(W,[W[0]+1,W[1]+1,W[2]-1,W[3]-1],U+1,U+6,p)}}let g=new Ne;g.userData.tap=["lamp","lustro_wc"],i.add(g);let{x:y,z:f,r:m,hook:v,wall:E}=jn.mirror,M=m-2.6,R=M-.7,b=2.4,_=5,x=C=>C.rotateY(Math.PI);a(new Pe(m-.6,m-.6,b-.2,64).rotateX(Math.PI/2),p,y,f,E-b/2,g),a(x(new di(M,96)),r(11846087,{roughness:.12}),y,f,E-b,g);let N=new De().absarc(0,0,m,0,Math.PI*2);N.holes.push(new Pn().absarc(0,0,M,0,Math.PI*2,!0)),a(new Ke(N,{depth:_-b+.2,bevelEnabled:!1,curveSegments:64}),p,y,f,E-_,g);let S=new Pe(R,M,_-b-.3,96,1,!0).rotateX(Math.PI/2);S.setAttribute("color",new ne(new Float32Array(S.attributes.position.count*3).fill(1),3)),a(S,new On({vertexColors:!0,toneMapped:!1,side:be}),y,f,E-(_+b)/2+.1,g).castShadow=!1;for(let C of[-1,1])h([y,v,E-1.5],[y+C*m*.86,f+m*.5,E-1.5],.6,p,g);a(new Pe(2.4,2.4,4,24).rotateX(Math.PI/2),p,y,v,E-2,g);let L=document.createElement("canvas");L.width=L.height=256;let X=L.getContext("2d"),O=new Sn(L);O.colorSpace=me;let V=new Ze(x(new di(R,96)),new On({map:O,transparent:!0,depthWrite:!1,toneMapped:!1}));V.position.set(y,f,E-b-.15),g.add(V);let et=(C,B,Q=1)=>{let at=B?[new re().setRGB(...B.map(w=>w/255),me)]:my,rt=w=>{let P=w*(at.length-1),q=Math.min(Math.floor(P),Math.max(0,at.length-2));return at.length===1?at[0]:at[q].clone().lerp(at[q+1],P-q)},lt=S.attributes.color,K=S.attributes.position,D=new re(14276562);for(let w=0;w<lt.count;w++){let P=C?rt((Math.atan2(K.getY(w),K.getX(w))/(2*Math.PI)+1)%1):D;lt.setXYZ(w,P.r,P.g,P.b)}if(lt.needsUpdate=!0,V.visible=C,!C)return;X.globalCompositeOperation="source-over",X.clearRect(0,0,256,256);let U=X.createConicGradient(Math.PI,128,128);for(let w=0;w<=12;w++)U.addColorStop(w/12,`#${rt(w/12).getHexString()}`);X.fillStyle=U,X.fillRect(0,0,256,256),X.globalCompositeOperation="destination-in";let W=X.createRadialGradient(128,128,0,128,128,128);W.addColorStop(0,"rgba(0,0,0,.03)"),W.addColorStop(.55,"rgba(0,0,0,.12)"),W.addColorStop(.82,"rgba(0,0,0,.42)"),W.addColorStop(1,"rgba(0,0,0,1)"),X.fillStyle=W,X.fillRect(0,0,256,256),V.material.opacity=.35+.65*Q,O.needsUpdate=!0};et(!1),gf({add:a,box:l,rod:h,mat:r});let{x:it,y:st,r:Z}=jn.plafon,H=new ye({color:16052974,roughness:.4,transparent:!0,opacity:.45,emissive:0}),I=a(new Pe(Z,Z-1.5,6,48),H,it,e-4,st);I.castShadow=!1,a(new an(Z,.9,10,64).rotateX(Math.PI/2),r(16052974,{roughness:.4}),it,e-1,st).castShadow=!1;let k=Vn(i,it,e-12,st),Y=sc(()=>[...s.values(),...n]);return{setLamp:et,setPlafon:(C,B,Q=1)=>{k.set(C,B,_y*(.3+.7*Q)),Y(C?gy:1),H.emissive.setRGB(...B.map(at=>at/255),me),H.emissiveIntensity=C?.6+.6*Q:0,H.opacity=C?.8:.45},refreshShadows:k.refresh}}var Do=new $;function ii(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Do.copy(t),Do[n]=0,Do.normalize();let c=.5*o/(o+a),h=1-Do.angleTo(i)/l;return Math.sign(Do[e])===1?h*c:a/(o+a)+c+c*(1-h)}var ls=class i extends ze{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new $,c=new $,h=new $(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=d.length/6,y=new $,f=.5/o;for(let m=0,v=0;m<d.length;m+=3,v+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*f,c.y-=Math.sign(c.y)*f,c.z-=Math.sign(c.z)*f,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*r,d[m+1]=h.y*Math.sign(l.y)+c.y*r,d[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/g)){case 0:y.set(1,0,0),p[v+0]=ii(y,c,"z","y",r,n),p[v+1]=1-ii(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),p[v+0]=1-ii(y,c,"z","y",r,n),p[v+1]=1-ii(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),p[v+0]=1-ii(y,c,"x","z",r,t),p[v+1]=ii(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),p[v+0]=1-ii(y,c,"x","z",r,t),p[v+1]=1-ii(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),p[v+0]=1-ii(y,c,"x","y",r,t),p[v+1]=1-ii(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),p[v+0]=ii(y,c,"x","y",r,t),p[v+1]=1-ii(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Qe=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Sn(n);return s.colorSpace=me,s.anisotropy=8,s};function Li({root:i,mat:t,wallHeight:e,room:n}){let s=new Map,r=[],o=(x,N)=>{let S=t(x,N);return s.has(S)||s.set(S,S.clone()),s.get(S)},a=(x,N={})=>{let S=new ye({map:x,emissiveMap:x,emissive:0,roughness:.95,...N});return r.push(S),S},l=new Ne;l.userData.tap=["room",n],i.add(l);let c=(x,N,S=0,L=0,X=0,O=l)=>{let V=new Ze(x,N);return V.position.set(S,L,X),V.castShadow=V.receiveShadow=!0,O.add(V),V},h=([x,N,S,L],X,O,V,et=0,it=l)=>c(et?new ls(S-x,O-X,L-N,4,et):new ze(S-x,O-X,L-N),V,(x+S)/2,(X+O)/2,(N+L)/2,it),d=(x,N,S,L,X,O,V,et)=>c(new Pe(x,N,S,28),L,X,O+S/2,V,et),u=(x,N,S,L,X)=>{let O=new $(...x),V=new $(...N),et=c(new Pe(S,S,O.distanceTo(V),8),L,0,0,0,X);return et.position.copy(O).add(V).multiplyScalar(.5),et.quaternion.setFromUnitVectors(new $(0,1,0),V.sub(O).normalize()),et},p=(x,N,S,L,X,O,V,et)=>{let it=new We(1,40,24),st=it.attributes.position,Z=I=>Math.sign(I)*Math.abs(I)**.45;for(let I=0;I<st.count;I++){let k=st.getX(I),Y=st.getY(I),j=st.getZ(I),C=Math.hypot(k,j)||1,B=Math.max(Math.abs(k),Math.abs(j))/C||1,Q=k/C*C**.6/B**.8,at=j/C*C**.6/B**.8;st.setXYZ(I,Q*x/2,Z(Y)*Math.abs(Y)**.35*S/2,at*N/2),it.attributes.uv.setXY(I,Q/2+.5,at/2+.5)}it.computeVertexNormals();let H=c(it,L,X,O,V);return H.rotation.z=et,H},g=([x,N,S,L],X,O,V,et,it,st)=>{let Z=(k,Y,j)=>{let C=new k,[B,Q,at,rt]=[x+Y,N+Y,S-Y,L-Y];return C.moveTo(B+j,Q),C.lineTo(at-j,Q),C.quadraticCurveTo(at,Q,at,Q+j),C.lineTo(at,rt-j),C.quadraticCurveTo(at,rt,at-j,rt),C.lineTo(B+j,rt),C.quadraticCurveTo(B,rt,B,rt-j),C.lineTo(B,Q+j),C.quadraticCurveTo(B,Q,B+j,Q),C},H=(k,Y,j)=>c(new Ke(k,{depth:j-Y,bevelEnabled:!1,curveSegments:10}).rotateX(Math.PI/2),st,0,j,0);H(Z(De,0,it),X,V);let I=Z(De,0,it);I.holes.push(Z(Pn,et,Math.max(it-et*.4,1))),H(I,V,O)},y=x=>{let N=o(12169896,{roughness:.7});for(let{n:S,at:L,span:[X,O],open:V,color:et,tile:it,joint:st=X}of x){let Z=it||o(et,{roughness:.95,side:be}),H=V?.[3]||0,I=S==="n"||S==="s",k=S==="s"||S==="e"?1:-1,Y=e-.2,j=[[X,0]];V&&!H&&j.push([V[0],0],[V[0],V[2]??xn],[V[1],V[2]??xn],[V[1],0]),j.push([O,0],[O,Y],[X,Y]);let C=W=>W.map(w=>new vt(...w)),B=new De(C(j));H&&B.holes.push(new Pn(C([[V[0],H],[V[0],V[2]],[V[1],V[2]],[V[1],H]])));let Q=new fi(B),{position:at,normal:rt,uv:lt}=Q.attributes,K=L+k*.4;for(let W=0;W<at.count;W++){let w=at.getX(W),P=at.getY(W);it&&lt.setXY(W,(w-st)/it.userData.w,P/it.userData.h),I?(at.setXYZ(W,w,P,K),rt.setXYZ(W,0,0,k)):(at.setXYZ(W,K,P,w),rt.setXYZ(W,k,0,0))}c(Q,Z).castShadow=!1;let D=(W,w,P,q,nt,z)=>{let[ct,mt]=[L,L+k*P].sort((pt,wt)=>pt-wt);h(I?[W,ct,w,mt]:[ct,W,mt,w],q,nt,z).castShadow=!1};if(D(X,O,2.5,e-5,e-.3,o(15855596,{roughness:.45})),it)continue;let U=8;for(let[W,w]of V&&!H?[[X,V[0]-U],[V[1]+U,O]]:[[X,O]])w>W&&D(W,w,1.4,.3,6,N)}},f=(x,N,S,L)=>c(new Ke(new De(x.map(X=>new vt(...X))),{depth:S-N,bevelEnabled:!1}).rotateX(Math.PI/2),L,0,S,0),m=(x,N,S,L,X,O,V,et,it=1.5)=>{let st=x==="s"||x==="e"?1:-1,Z=x==="s"||x==="n",[H,I]=[N+st*.5,N+st*2].sort((j,C)=>j-C);h(Z?[S-X/2,H,S+X/2,I]:[H,S-X/2,I,S+X/2],L-O/2,L+O/2,V);let k=new on(X-2*it,O-2*it).rotateY({s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[x]),Y=N+st*2.1;c(k,et,Z?S:Y,L,Z?Y:S).castShadow=!1},v=({rod:[x,N],z:S,span:[L,X],bottom:O},V,et,it,st)=>{let Z=V+et*9,H=S-9,I=(H-O)/3;u([x,S,Z],[N,S,Z],1.1,st);for(let k of[x,N])c(new We(2.4,14,10),st,k,S,Z);for(let k=0;k<9;k++){let Y=L+3+(X-L-6)*k/8;h([Y-2.5,Z-1.3,Y+2.5,Z+1.3],H-.5,S+1.3,it)}for(let k=0;k<3;k++)h([L,Z-.6-k*.5,X,Z+.6+k*.5],H-(k+1)*I+.4,H-k*I,it);h([L,Z-2.6,X,Z+2.6],O-3,O+4,it,1.2)},E=(x,N,S)=>{h([x-3,S-11,x+3,S+11],N,N+7.6,o(15855596,{roughness:.45}),1);let L=Qe(128,40,X=>{X.fillStyle="#05070c",X.fillRect(0,0,128,40),X.fillStyle="#31b8ff",["111101101101111","010110010010111","000010000010000","111001111100111","111101111001111"].forEach((O,V)=>[...O].forEach((et,it)=>et==="1"&&X.fillRect(16+V*20+it%3*5,7+Math.floor(it/3)*5,4,4))),X.fillStyle="#ff4a3d",X.fillRect(100,34,18,3)});c(new on(20,6).rotateY(Math.PI/2),new On({map:L,toneMapped:!1}),x+3.1,N+3.8,S).castShadow=!1},M=(x,N,S,L,X=29)=>{for(let O=0;O<5;O++){let V=O*1.2566+.3,et=x+Math.cos(V)*X,it=N+Math.sin(V)*X;u([x,12,N],[et,7.5,it],1.8,S),c(new We(3,12,10),L,et,3.4,it)}d(2.4,2.4,32,S,x,10,N)},R=()=>[...s.values(),...r],b;return{group:l,mat:o,textured:a,add:c,tub:g,box:h,cyl:d,rod:u,cushion:p,prism:f,picture:m,blind:v,pixelClock:E,starBase:M,paintWalls:y,materials:R,respond:(x,N,S=[])=>{b??=[...R().map(L=>[L,L.color.clone(),!0]),...S.map(L=>[L,L.color.clone(),!1])];for(let[L,X,O]of b)L.color.copy(X).multiplyScalar(x),O&&L.emissive.copy(X).multiply(N)}}}var cs=(i,t)=>{let e=new re(0,0,0),n=new re;for(let{on:s,rgb:r,power:o}of i)s&&e.add(n.setRGB(...r.map(a=>a/255),me).multiplyScalar(o*t));return e};function xf({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,textured:r,add:o,box:a,cyl:l,rod:c,cushion:h,paintWalls:d,pixelClock:u,materials:p}=Li({root:i,mat:t,wallHeight:e,room:"sypialnia"}),g=23,y=()=>(g=g*16807%2147483647)/2147483647,f=s(15855596,{roughness:.45}),m=s(4396863,{roughness:.12,metalness:.15}),v=s(12896203,{roughness:.3,metalness:.4}),E=s(1513242,{roughness:.35}),[M,R,b,_]=Ln.room;d(Ln.walls);{let{y:H,w:I,len:k,head:Y}=Ln.bed,j=H-I/2,C=H+I/2,B=b-Y,Q=B-k;a([Q-4,j-4,B,j],12,36,f),a([Q-4,C,B,C+4],12,36,f),a([Q-4,j,Q,C],12,36,f),a([Q+6,j+6,B-6,C-6],.3,12,E),a([Q,j,B,C],20,50,s(8358540,{roughness:1}),5),a([B,j+9,b-1,C-9],12,96,m);for(let nt of[j-5,C-9])a([B-1,nt,b-.5,nt+14],.3,98,f);let at=(nt,z,ct,mt)=>{nt.fillStyle="#7d62a8";for(let pt=0;pt<6;pt++)nt.save(),nt.translate(z,ct),nt.rotate(pt*Math.PI/3),nt.beginPath(),nt.ellipse(mt*.6,0,mt*.55,mt*.22,0,0,7),nt.fill(),nt.restore()},rt=nt=>Qe(1024,640,(z,ct,mt)=>{let pt=0;for(let[wt,It,J]of nt){z.fillStyle=It,z.fillRect(pt*ct,0,(wt-pt)*ct+1,mt);let Gt=(wt-pt)*ct;if(J)for(let Jt=0;Jt<J;Jt++){let Qt=pt*ct+Gt*(.15+y()*.7),Lt=mt*(Jt+.2+y()*.6)/J;z.strokeStyle=J>6?"rgba(70,52,92,.75)":"rgba(80,50,110,.6)",z.lineWidth=2,z.beginPath(),z.moveTo(Qt,Lt),z.quadraticCurveTo(Qt+(y()-.5)*90,Lt+60,pt*ct+Gt*(.2+y()*.6),Math.min(mt,Lt+130)),z.stroke(),J>6?at(z,Qt,Lt,20+y()*9):(z.fillStyle="#d9c9ea",z.beginPath(),z.ellipse(Qt,Lt,9,4,y()*3,0,7),z.fill())}pt=wt}z.globalAlpha=.025;for(let wt=0;wt<40;wt++)z.fillStyle=y()<.5?"#000":"#fff",z.beginPath(),z.ellipse(y()*ct,y()*mt,30+y()*130,6+y()*16,y()*3,0,7),z.fill();z.globalAlpha=1}),lt="#33285c",K="#a77fc0",W=r(rt([[.1,lt],[.32,K,5],[.58,"#4c3a58"],[.86,"#e9e1da",9],[1,lt]])),w=B-38,P=Q-3;for(let[nt,z]of[[j-7,H-.5],[H+.5,C+7]]){let ct=w-P,mt=z-nt,pt=new ls(ct,26,mt,6,7),wt=pt.attributes.position;for(let It=0;It<wt.count;It++){let J=wt.getX(It)/ct,Gt=wt.getZ(It)/mt;pt.attributes.uv.setXY(It,.5-J,.5-Gt)}o(pt,W,(P+w)/2,48,(nt+z)/2)}let q=r(Qe(128,128,nt=>{nt.fillStyle=K,nt.fillRect(0,0,128,128),nt.fillStyle=lt,nt.fillRect(0,78,128,50)}));for(let nt of[-1,1])h(46,74,16,q,B-22,58,H+nt*45,.35)}let x=(H,I,k,Y)=>{let j=s(4864562),C=s(11545186,{roughness:.7,side:be});l(2.6,2,12,s(14279910,{transparent:!0,opacity:.5,roughness:.1,depthWrite:!1}),H,I,k).castShadow=!1;let B=[H,I+2,k];for(let Q=1;Q<=7;Q++){let at=[H+Math.sin(Q*.9)*3-Q*.7,I+2+Y*Q/7,k+Math.cos(Q*1.3)*3];if(c(B,at,.3,j),B=at,Q>2)for(let rt=0;rt<5;rt++){let lt=rt*1.257+Q;o(new We(2,10,6).scale(1,.35,.7),C,at[0]+Math.cos(lt)*2,at[1],at[2]+Math.sin(lt)*2).rotation.set(.4,-lt,.3)}}};for(let[H,I]of Ln.stands){let{w:k,d:Y,h:j}=Ln.stand,C=b-1-Y,B=H-k/2,Q=H+k/2;a([C+1.6,B,b-1,Q],2,j-2,f),a([C-.5,B-.5,b-1,Q+.5],j-2,j,f),a([C,B+.4,C+1.6,Q-.4],j/2+.3,j-2.4,m),a([C,B+.4,C+1.6,Q-.4],2.4,j/2-.3,f);for(let K of[j*.73,j*.28])c([C-1.6,K,H-8],[C-1.6,K,H+8],.6,v);let at=b-17,rt=H-I*3;l(5,5.5,1.5,f,at,j,rt),l(.7,.7,7,v,at,j+1.5,rt),l(8,5.5,13,s(15327437,{roughness:.9}),at,j+8,rt),x(b-9,j,H+I*15,34);let lt=a([b-32,H+I*8-6,b-30.6,H+I*8+6],j,j+17,I>0?s(15129796):s(3811874));if(lt.rotation.z=-.15,I<0){let K=b-27,D=H+14;l(3.6,3.6,.6,E,K,j,D),o(new an(3.9,.3,8,40).rotateX(Math.PI/2),s(6253170,{roughness:.3}),K,j+1,D),o(new We(5,28,18).scale(1,.9,1),s(3422011,{roughness:1}),K,j+4.9,D)}}{let{y0:H,y1:I,d:k,h:Y}=Ln.chest,j=M+1.5,C=j+k,B=I-H,Q=B*.33;a([j,H,C-1.8,I],2,Y-2,f),a([j,H-.6,C+.6,I+.6],Y-2,Y,f);for(let[U,W]of[[H,H+Q],[I-Q,I]]){a([C-1.8,U+.3,C,W-.3],2.4,Y-2.4,f);let w=(U+W)/2;c([C+1.8,Y-13,w-9],[C+1.8,Y-13,w+9],.7,v)}let at=(Y-4.8)/4;for(let U=0;U<4;U++){a([C-1.8,H+Q+.3,C,I-Q-.3],2.4+U*at+.3,2.4+(U+1)*at-.3,m);let W=2.4+(U+.72)*at,w=(H+I)/2;c([C+1.8,W,w-10],[C+1.8,W,w+10],.7,v)}let rt=(H+I)/2,lt=j+14,{w:K,h:D}=Ln.tv;a([lt-2,rt-K/2,lt+1.6,rt+K/2],Y+7,Y+7+D,E),a([lt+1.6,rt-K/2+1,lt+1.8,rt+K/2-1],Y+8.5,Y+6+D,s(723984,{roughness:.12}));for(let U of[-1,1])c([lt,Y+7,rt+U*12],[lt+15,Y+.8,rt+U*30],.8,v),c([lt,Y+7,rt+U*12],[lt-9,Y+.8,rt+U*26],.8,v);a([C-25,rt-24,C-2,rt+24],Y,Y+.4,s(2828846,{roughness:1})),u(C-11,Y+.4,rt)}{let H=Qe(256,512,(I,k,Y)=>{I.fillStyle="#6d4660",I.fillRect(0,0,k,Y);for(let j=0;j<9e3;j++)I.fillStyle=["rgba(150,108,134,.5)","rgba(62,34,54,.5)","rgba(112,72,98,.6)"][j%3],I.fillRect(y()*k,y()*Y,2,3)});a(Ln.rug,.4,2.2,r(H,{roughness:1}),.8)}{let{rod:[H,I],z:k,panels:Y}=Ln.curtains,j=R+11,C=s(15328993,{roughness:1,side:be});c([H,k,j],[I,k,j],1.2,v);for(let B of[H,I])o(new We(2.2,16,12),v,B,k,j);for(let[B,Q]of Y){let at=Math.round((Q-B)/11),rt=new on(Q-B,k+2,at*10,1),lt=rt.attributes.position;for(let K=0;K<lt.count;K++)lt.setZ(K,Math.sin((lt.getX(K)/(Q-B)+.5)*at*Math.PI*2)*(lt.getY(K)>0?3.6:4.8));rt.computeVertexNormals(),o(rt,C,(B+Q)/2,(k+4)/2+1,j)}}{let{x:H,z:I,w:k,h:Y}=Ln.picture,j=r(Qe(128,176,C=>{C.fillStyle="#e6dcd0",C.fillRect(0,0,128,176),C.fillStyle="rgba(120,80,104,.8)";for(let[B,Q,at]of[[60,60,9],[34,104,12],[98,96,9],[84,136,12]])C.beginPath(),C.ellipse(B,Q,at,at*.55,.3,0,7),C.fill()}));a([H-k/2,_-2,H+k/2,_-.5],I-Y/2,I+Y/2,s(11041605,{roughness:.4})),o(new on(k-3,Y-3).rotateY(Math.PI),j,H,I,_-2.1).castShadow=!1;for(let[C,B]of Ln.switches)a([C,_-1.6,B,_-.4],101,109,f)}let{x:N,y:S,canopy:L,pendants:X}=Ln.chandelier,O=new ye({color:10984075,roughness:.5,transparent:!0,opacity:.35,depthWrite:!1}),V=[o(new Pe(L,L,3,48),O,N,e-3,S),o(new an(L,.7,8,64).rotateX(Math.PI/2),s(10984075),N,e-3,S)];for(let H of V)H.castShadow=!1,H.raycast=()=>{};let et=(()=>{let H=[[-11,5.5],[-5,8],[2,8],[8,6],[11,3.5]],I=7,k=(j,C)=>{let B=(C+j%2/2)/I*Math.PI*2;return new $(Math.cos(B)*H[j][1],H[j][0],Math.sin(B)*H[j][1])},Y=[];for(let j=0;j<H.length;j++)for(let C=0;C<I;C++)Y.push([k(j,C),k(j,C+1)]),j+1<H.length&&Y.push([k(j,C),k(j+1,C)],[k(j,C),k(j+1,j%2?C+1:C-1)]);return Y})(),it={},st=new On({colorWrite:!1,depthWrite:!1});for(let[H,I]of[["sypialnia_2",Ln.chandelier.power2],["sypialnia_1",Ln.chandelier.power1]]){let k=new Ne;k.userData.tap=["lamp",H],i.add(k);let Y=new ye({color:14203274,roughness:.4,emissive:0}),j=new ye({color:15921128,roughness:.4,emissive:0}),C=X[H];for(let[Q,at,rt]of C){let lt=N+Q,K=S+at,D=e-rt;c([lt,e-4,K],[lt,D+11,K],.25,s(13617858),k).castShadow=!1;let U=new ji(new Pe(.38,.38,1,5),Y,et.length),W=new hn;et.forEach(([w,P],q)=>{W.position.copy(w).add(P).multiplyScalar(.5),W.scale.set(1,w.distanceTo(P),1),W.quaternion.setFromUnitVectors(new $(0,1,0),P.clone().sub(w).normalize()),W.updateMatrix(),U.setMatrixAt(q,W.matrix)}),U.position.set(lt,D,K),k.add(U),o(new We(12,12,8),st,lt,D,K,k).castShadow=!1,o(new We(4.2,20,14),j,lt,D,K,k).castShadow=!1}let B=Q=>C.reduce((at,rt)=>at+rt[Q],0)/C.length;it[H]={bulb:Vn(i,N+B(0),e-B(2),S+B(1)),cage:Y,glow:j,power:I,on:!1}}let Z=sc(()=>[...p(),n]);return{refreshShadows(){for(let H of Object.values(it))H.bulb.refresh()},setLamp(H,I,k,Y=1){let j=it[H];j.on=I,j.bulb.set(I,k,j.power*(.3+.7*Y)),j.glow.emissive.setRGB(...k.map(B=>B/255),me),j.cage.emissive.copy(j.glow.emissive),j.glow.emissiveIntensity=I?1:0,j.cage.emissiveIntensity=I?.35:0;let C=Object.values(it).reduce((B,Q)=>B+(Q.on?Q.power:0),0);Z(1/(1+C*Ln.chandelier.adapt))}}}var yf=["sypialnia_2","sypialnia_1"];function hs(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Le;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(d.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=vf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let y=0;y<o[h].length;++y)p.push(o[h][y][u]);let g=vf(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function vf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Fn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Hn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,p=h.count;u<p;u++)for(let g=0;g<e;g++){let y=h.getComponent(u,g);a.setComponent(u+d,g,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var xy=new Float64Array(1),NS=new Int32Array(xy.buffer);function Sf({root:i,mat:t,wallHeight:e,floor:n}){let s=41,r=()=>(s=s*16807%2147483647)/2147483647,{group:o,mat:a,textured:l,add:c,box:h,cyl:d,rod:u,cushion:p,picture:g,blind:y,starBase:f,paintWalls:m,respond:v}=Li({root:i,mat:t,wallHeight:e,room:"pokoj_pn"}),[E,M,R,b]=Fe.room,_=a(15724011,{roughness:.5}),x=a(14924206,{roughness:.6}),N=a(1776672,{roughness:.55}),S=a(12172223,{roughness:.3,metalness:.4}),L=a(13608563,{roughness:.6});m(Fe.walls);{let[D,U,W,w]=Fe.sofa,P=l(Qe(64,128,(z,ct,mt)=>{for(let pt=0;pt<mt;pt++){let wt=Math.abs(Math.sin(pt/mt*Math.PI*4))**.6;z.fillStyle=`rgb(${34+44*wt},${40+48*wt},${52+54*wt})`,z.fillRect(0,pt,ct,1)}z.globalAlpha=.1;for(let pt=0;pt<40;pt++)z.fillStyle=r()<.5?"#000":"#cfd6e6",z.fillRect(r()*ct,r()*mt,12,5)}),{roughness:1});P.map.wrapS=P.map.wrapT=yn;let q=z=>{let{position:ct,uv:mt}=z.geometry.attributes;for(let pt=0;pt<ct.count;pt++)mt.setXY(pt,ct.getZ(pt)/60,(ct.getX(pt)-ct.getY(pt))/13);return z};q(h([D+2,U,W,w],2,42,P,4)),q(h([D+2,U+5,D+17,w-5],40,74,P,5));let nt=(U+w)/2;for(let z of[-1,1])q(p(50,82,20,P,D+27,63,nt+z*42,-1.2)),q(c(new ys(11,52,8,20).rotateZ(Math.PI/2),P,D+52,52,nt+z*((w-U)/2-12)))}{let{rect:[D,U,W,w],h:P}=Fe.desk;h([D,U,W,w],P-2.5,P,N,1);for(let Gt of[D+20,W-20])h([Gt-3.5,U+2,Gt+3.5,w-2],.4,3.5,N),h([Gt-4,U+25,Gt+4,U+33],3,P-2,N);let q=D+23,nt=U+28,z=17,ct=[];d(z+3,z+4,1.5,_,q,P,nt),d(z,z-1,10,_,q,P+1.5,nt);for(let Gt=0;Gt<14;Gt++){let Jt=Gt/14*Math.PI*2,Qt=(Lt,Xe)=>new $(Math.cos(Jt)*Lt,Xe,Math.sin(Jt)*Lt);ct.push(new $n(new Ti([Qt(z-1,11),Qt(z-1,28),Qt(z-1,44),Qt(z*.8,53),Qt(z*.4,58),Qt(1,60)]),14,.22,4))}for(let Gt=14;Gt<46;Gt+=4)ct.push(new an(z-1,.18,4,32).rotateX(Math.PI/2).translate(0,Gt,0));c(hs(ct.map(Gt=>Gt.toNonIndexed())),_,q,P,nt),d(4,5,3,_,q,P+59,nt),u([q-z+1,P+24,nt],[q+z-1,P+24,nt],.7,L);let mt=W-38,pt=U+22;d(7,7.5,1.5,_,mt,P,pt),u([mt,P+1,pt],[mt,P+32,pt],1,_),h([mt-20,pt-2.5,mt+2,pt+2.5],P+31,P+33,_,.8);let wt=Gt=>a(Gt,{transparent:!0,opacity:.85,roughness:.25});[15186123,15116740,10476754].forEach((Gt,Jt)=>h([W-25,U+4,W-4,U+32],P+Jt*9,P+Jt*9+8.4,wt(Gt),1));let It=93,J=M-1;h([691,J-5,701,J+5],It,It+14,a(16053490,{transparent:!0,opacity:.8})),c(new to(8,7,4).rotateY(Math.PI/4),_,696,It+17.5,J),d(.8,.8,8,L,724,It,J);for(let Gt=0;Gt<4;Gt++)h([715+Gt*2,J-.8,733-Gt*2,J+.8],It+7+Gt*6,It+13+Gt*6,_);h([752,J-6,772,J+6],It,It+16,a(14258096)),[8367690,14205258,13194828,15328474].forEach((Gt,Jt)=>h([754+Jt*4,J-4,757+Jt*4,J+4],It+1,It+24-Jt*2,a(Gt)))}{let{x:D,y:U}=Fe.chair;f(D,U,_,_),h([D-22,U-22,D+22,U+20],42,49,a(14258069,{roughness:.9}),3);let W=h([D-20,U+20,D+20,U+24],56,96,_,1.9);W.rotation.x=.12,h([D-3,U+14,D+3,U+24],42,60,_);for(let w of[-1,1])u([D+w*21,45,U],[D+w*26,64,U],1,_),h([D+w*26-2.5,U-12,D+w*26+2.5,U+10],64,66.5,_,1);c(new Pe(14,11,34,28,1,!0),a(2237223,{side:be}),Fe.desk.rect[2]-42,17.5,Fe.desk.rect[1]+22)}let X=(D,U,W)=>{u([D,U,W],[D-3,U,W],.8,x),c(new We(2,14,10).scale(.6,1,1),_,D-3.4,U,W)},O=([D,U,W,w],P)=>{h([D-1.5,U-1,W,w+1],P-2.5,P,x);for(let q of[U,w-4])for(let nt of[D,W-5])h([nt,q,nt+5,q+4],.3,P-2.5,_)},V=a(9276298),et=(D,U,W,w,P)=>{h([D+.5,U,D+1.5,W],w,P,V),h([D,U+.4,D+1.4,W-.4],w+.4,P-.4,_)};{let D=Fe.wardrobe.rect,U=Fe.wardrobe.h,[W,w,P,q]=D,nt=(w+q)/2;O(D,U),h([W+1.5,w+1,P,q-1],9,U-2.5,_),et(W+.3,w+4,nt,35,U-6),et(W+.3,nt,q-4,35,U-6),et(W+.3,w+4,q-4,12,32),h([W,w+4,W+1.5,q-4],32,34,x);for(let z of[-1,1])X(W,98,nt+z*6),X(W,22,nt+z*26)}{let D=Fe.chest.rect,U=Fe.chest.h,[W,w,P,q]=D,nt=(w+q)/2;O(D,U),h([W+1.5,w+1,P,q-1],9,U-2.5,_);for(let[wt,It]of[[w+4,nt],[nt,q-4]])for(let[J,Gt]of[[31,55],[55,U-4]])et(W+.3,wt,It,J,Gt),X(W,(J+Gt)/2,(wt+It)/2);et(W+.3,w+4,q-4,11,28),h([W,w+4,W+1.5,q-4],28,30,x);for(let wt of[-1,1])X(W,19,nt+wt*28);let z=104,ct=new De;ct.moveTo(-z/2,0),ct.lineTo(z/2,0),ct.lineTo(z/2,62),ct.bezierCurveTo(z/2-14,74,34,62,24,72),ct.bezierCurveTo(12,84,-12,84,-24,72),ct.bezierCurveTo(-34,62,-z/2+14,74,-z/2,62),c(new Ke(ct,{depth:1.8,bevelEnabled:!1,curveSegments:20}).rotateY(-Math.PI/2),_,P-3,U,nt);let mt=new di(1,48).scale(17,23,1).rotateY(-Math.PI/2);c(mt,a(11450818,{roughness:.08,metalness:.35}),P-5,U+40,nt);let pt=[15316899,15785082,12034012,9422746,15986664,14252175];for(let wt of[-1,1]){h([P-18,nt+wt*(z/2)-.8,P-4,nt+wt*(z/2)+.8],U,U+60,_);for(let It of[16,34,50]){c(new Pe(13,13,1.4,20,1,!1,wt>0?Math.PI:-Math.PI/2,Math.PI/2),_,P-5,U+It,nt+wt*(z/2-1));for(let J=0;J<2;J++){let Gt=7+r()*5;d(1.5,1.6,Gt,a(pt[Math.floor(r()*6)],{roughness:.4}),P-8-J*3,U+It+.7,nt+wt*(z/2-4-J*3))}}}for(let[wt,It]of[[-34,15255245],[4,2763310],[30,15044533]])h([P-28,nt+wt-8,P-16,nt+wt+8],U,U+7,a(It),1)}{let D=Fe.shelf.rect,U=Fe.shelf.h,[W,w,P,q]=D;O(D,U),h([P-1.5,w,P,q],9,U-2,_);for(let z of[w,q-1.8])h([W,z,P,z+1.8],6,U-2,_);for(let z of[30,62,84,106])h([W+1,w,P,q],z-2,z,_);et(W+.3,w+4,q-4,10,27);for(let z of[-1,1])X(W,18,(w+q)/2+z*20);h([W+5,w+5,P-4,w+36],30,52,a(2068374),2),h([W+5,w+40,P-4,q-5],30,52,a(9083445),2);for(let z=0;z<13;z++){let ct=12+r()*7;h([P-22,w+6+z*3.4,P-4,w+9+z*3.4],62,62+ct,a([6000442,13589068,4157360,15058250,14253992][z%5]))}[[84,15380934,12],[84,15786692,40],[106,15770938,10],[106,6268632,38],[106,13208122,56]].forEach(([z,ct,mt])=>h([P-28,w+mt,P-6,w+mt+15],z,z+12,a(ct),1.5));let nt=new Ne;nt.position.set(W+20,U,(w+q)/2),nt.rotation.y=-.3,o.add(nt),h([-1.5,-36,1.5,36],4,47,N,1,nt),h([-7,-12,7,12],0,1,N,0,nt),h([-1,-3,1,3],1,5,N,0,nt),h([-1.8,-34.5,-1.5,34.5],6,45.5,a(723984,{roughness:.12}),0,nt)}{let{rect:[D,U,W,w],h:P}=Fe.trolley;for(let q of[D,W-2])for(let nt of[U,w-2])h([q,nt,q+2,nt+2],.3,P,L);for(let q of[10,38,66]){h([D+1,U+1,W-1,w-1],q,q+1.5,_);for(let nt of[U+1,w-2.4])h([D+1,nt,W-1,nt+1.4],q,q+10,_);for(let nt of[D+1,W-2.4])h([nt,U+1,nt+1.4,w-1],q,q+10,_)}h([D+6,U+5,W-6,w-6],11.5,26,a(14197705),1),h([D+6,U+5,W-6,w-6],39.5,52,a(14276826),1),[[15311807,9,9],[10121144,20,12],[15326411,13,22]].forEach(([q,nt,z])=>c(new We(6,18,14),a(q,{roughness:1}),D+nt,74,U+z))}{let D=l(Qe(256,420,(pt,wt,It)=>{pt.fillStyle="#a2a4a6",pt.fillRect(0,0,wt,It);for(let J=0;J<700;J++)pt.fillStyle=J%2?"rgba(200,202,204,.13)":"rgba(112,115,119,.12)",pt.beginPath(),pt.ellipse(r()*wt,r()*It,6+r()*14,3+r()*6,r()*3,0,7),pt.fill()}),{roughness:1});h(Fe.rug,.4,3,D,1.2);let{x:U,ys:W,a:w,h:P}=Fe.tables,q=w/2,nt=l(Qe(256,256,pt=>{pt.fillStyle="#d9c3a4",pt.fillRect(0,0,256,256),pt.strokeStyle="rgba(140,110,78,.4)",pt.lineWidth=1.6;for(let wt=5;wt<128;wt+=6)pt.beginPath(),pt.arc(128,128,wt,0,7),pt.stroke()}));W.forEach((pt,wt)=>{h([U-q,pt-q,U+q,pt+q],P-1.8,P,N),h([U-q,pt-q,U+q,pt+q],3,4.8,N);for(let J of[-1,1])h([U-q,pt+J*(q-.9)-.9,U+q,pt+J*(q-.9)+.9],3,P,N);let It=wt?pt+q:pt-q;for(let J=0;J<9;J++)h([U-q+1+J*5,It-.7,U-q+4+J*5,It+.7],3.5,P-2,L);d(20,20,.7,nt,U,P,pt)});let z=W[0]-2,ct=[10230847,13187688,11740238];d(3.4,2.8,15,a(14674670,{transparent:!0,opacity:.45,roughness:.1,depthWrite:!1}),U,P+.7,z).castShadow=!1;for(let pt=0;pt<7;pt++){let wt=pt?6:0,It=pt*1.047,J=U+Math.cos(It)*wt,Gt=z+Math.sin(It)*wt,Jt=P+(pt?24:27);u([U,P+3,z],[J,Jt,Gt],.3,a(5143109)),c(new Ms(4,1),a(ct[pt%3],{roughness:.9,flatShading:!0}),J,Jt,Gt)}let mt=l(Qe(64,64,pt=>{pt.fillStyle="#f0ead9",pt.fillRect(0,0,64,64);for(let wt=0;wt<26;wt++){pt.fillStyle=["#2f62b5","#c23a3a","#2f9c77"][wt%3];let It=wt*2.4,J=6+wt;pt.fillRect(29+Math.cos(It)*J,29+Math.sin(It)*J,6,6)}}));d(5.5,5.5,1.4,mt,U,P+.7,W[1])}{let D=l(Qe(512,128,(ct,mt,pt)=>{ct.fillStyle="#efe6e6",ct.fillRect(0,0,mt,pt);for(let wt=0;wt<15;wt++){let It=18+wt*34,J=26+wt%3*36;if(ct.fillStyle=["#eba9b8","#cfe3dc","#f0d9b5"][wt%3],wt%3){ct.beginPath();for(let Gt=0;Gt<10;Gt++){let Jt=Gt*Math.PI/5,Qt=Gt%2?4:9;ct.lineTo(It+Math.sin(Jt)*Qt,J-Math.cos(Jt)*Qt)}ct.fill()}else ct.beginPath(),ct.moveTo(It,J-12),ct.quadraticCurveTo(It+4,J+2,It+15,J+10),ct.lineTo(It-15,J+10),ct.quadraticCurveTo(It-4,J+2,It,J-12),ct.fill()}}));y(Fe.blind,M,1,D,S);let{y:U,z:W,r:w}=Fe.clock,P=a(13214285,{roughness:.3,metalness:.5}),q=l(Qe(256,256,ct=>{for(let mt=0;mt<16;mt++)ct.fillStyle=mt%2?"#e3bcc0":"#f4efee",ct.fillRect(mt*16,0,16,256);ct.fillStyle="#a8843a",ct.font="600 26px system-ui, sans-serif",ct.textAlign="center",ct.textBaseline="middle";for(let mt=1;mt<=12;mt++)ct.fillText(mt,128+Math.sin(mt*Math.PI/6)*100,128-Math.cos(mt*Math.PI/6)*100)}));c(new di(w-.6,48).rotateY(Math.PI/2),q,E+2.4,W,U).castShadow=!1,c(new Pe(w,w,1.8,48).rotateZ(Math.PI/2),P,E+1.4,W,U),c(new an(w,.9,10,56).rotateY(Math.PI/2),P,E+2.4,W,U);for(let[ct,mt]of[[4.35,8],[2.1,12.5]])u([E+3,W,U],[E+3,W+Math.cos(ct)*mt,U-Math.sin(ct)*mt],.35,P);let nt=Fe.poster,z=l(Qe(192,264,(ct,mt,pt)=>{ct.fillStyle="#efe3df",ct.fillRect(0,0,mt,pt),ct.fillStyle="#8d8763",ct.fillRect(16,18,mt-32,pt-36),ct.fillStyle="#241f1c";for(let wt=0;wt<150;wt++)ct.beginPath(),ct.ellipse(22+r()*(mt-44),24+r()*(pt-48),4+r()*4,3+r()*3,r()*3,0,7),ct.fill();ct.fillStyle="#e6b6cf",ct.font="700 27px system-ui, sans-serif",ct.textAlign="center",["MORE","AMOUR","AND","BISOUS","PLEASE"].forEach((wt,It)=>ct.fillText(wt,mt/2,68+It*38))}));g("w",R,nt.y,nt.z,nt.w,nt.h,a(14857908,{roughness:.6}),z,2.5);for(let[ct,mt]of Fe.switches)h([ct,b-1.6,mt,b-.4],101,109,_)}let it=new Ne;it.userData.tap=["lamp","panele_pn"],i.add(it);let st=new ye({color:15329510,roughness:.5,emissive:0});for(let[D,U]of Fe.tiles.cells){let{x:W,z:w,a:P}=Fe.tiles;h([W+D*P+.15,b-2.4,W+(D+1)*P-.15,b-.5],w+U*P+.15,w+(U+1)*P-.15,st,.4,it).castShadow=!1}h([Fe.tiles.x+1,b-2.4,Fe.tiles.x+7,b-.5],Fe.tiles.z-4,Fe.tiles.z,_);let{x:Z,y:H,r:I,top:k,bottom:Y}=Fe.lamp,j=new Ne,C=a(15132650,{roughness:.5,side:be,flatShading:!0}),B=a(11777209,{roughness:.5,side:be,flatShading:!0});{i.add(j),j.userData.tap=["room","pokoj_pn"];let D=14,U=4,W=(q,nt)=>{let z=(q+nt%2/2)/D*Math.PI*2;return[Math.cos(z)*I,Y+(k-Y)*nt/U,Math.sin(z)*I]},w=[],P=[];for(let q=0;q<U;q++)for(let nt=0;nt<D;nt++){let z=q%2;w.push(...W(nt,q),...W(nt+z,q+1),...W(nt+1,q)),P.push(...W(nt,q+1),...W(nt+1,q+1),...W(nt+1-z,q))}for(let[q,nt]of[[w,C],[P,B]]){let z=new Le;z.setAttribute("position",new ne(q,3)),z.computeVertexNormals(),c(z,nt,Z,0,H,j)}d(4,4,7,_,Z,e-7.5,H,j).castShadow=!1,u([Z,k-12,H],[Z,e-5,H],.4,_,j).castShadow=!1}let Q=new ye({color:16052974,roughness:.4,emissive:0}),at=Y+13;c(new We(4.5,20,14),Q,Z,at,H,j).castShadow=!1;let rt={bulb:Vn(i,Z,at,H),on:!1,rgb:[255,255,255],power:0},lt={bulb:Vn(i,Fe.tiles.x+28,Fe.tiles.z+22,b-16),on:!1,rgb:[255,255,255],power:0},K=(D,U,W,w,P,q)=>{Object.assign(D,{on:w,rgb:P,power:W*(.3+.7*q)}),D.bulb.set(w,P,D.power),U.emissive.setRGB(...P.map(z=>z/255),me),U.emissiveIntensity=w?.4+.6*q:0;let nt=[rt,lt].reduce((z,ct)=>z+(ct.on?ct.power:0),0);v(1/(1+nt*Fe.lamp.adapt),cs([rt,lt],.006),[n])};return{refreshShadows(){rt.bulb.refresh(),lt.bulb.refresh()},setCeiling(D,U,W=1){K(rt,Q,Fe.lamp.power,D,U,W)},setTiles(D,U,W=1){K(lt,st,Fe.tiles.power,D,U,W)}}}function Mf({root:i,mat:t,wallHeight:e,floor:n}){let s=77,r=()=>(s=s*16807%2147483647)/2147483647,{group:o,mat:a,textured:l,add:c,box:h,cyl:d,rod:u,prism:p,picture:g,blind:y,pixelClock:f,starBase:m,paintWalls:v,respond:E}=Li({root:i,mat:t,wallHeight:e,room:"pokoj_pd"}),[M,R,b,_]=Ve.room,x=a(15526630,{roughness:.5}),N=a(5592410,{roughness:.6}),S=a(3618362,{roughness:.6}),L=a(1579292,{roughness:.5}),X=a(11117723,{roughness:.35,metalness:.4}),O=a(13181995,{roughness:.8}),V=a(2377375,{roughness:.8});v(Ve.walls);let et=M+.8,it=et+Ve.depth;for(let[K,[D,U]]of Ve.shelves.entries()){let W=Ve.corner.h,w=(D+U)/2;h([et,D,et+1.5,U],2,W-2,S);for(let q of[D,U-1.8])h([et,q,it-1.5,q+1.8],.3,W-2,N);h([et,D-.4,it+.8,U+.4],W-2.5,W,N);let P=[42,78,112,146];for(let q of P)h([et,D+1,it-2,U-1],q-2,q,N);h([it-2,D+.4,it,U-.4],2,40,x),h([it,w-15,it+2.4,w+15],30,36,S),P.forEach((q,nt)=>{let z=D+5;for(;z<U-8;){let ct=K?2+r()*2:5+r()*7,mt=K?16+r()*8:5+r()*13;h([et+6,z,et+(K?20:17+r()*9),z+ct],q,q+mt,a((K?[2303534,13059901,15328474,3112847,14197306,3495055]:[7303799,5016133,9067062,3895216,14251823,12172480])[Math.floor(r()*6)])),z+=ct+(K?.3:2+r()*6),K&&r()<.07*(nt+1)&&(z+=9)}})}let st=(K,D,U,W,w,P,q)=>{let nt=(D+U)/2,z=(w-W)/P;for(let[ct,mt]of[[D,nt],[nt,U]])for(let pt=0;pt<P;pt++)h([ct+.3,q,mt-.3,q+1.8],W+pt*z+.35,W+(pt+1)*z-.35,x,0,K)},Z=(K,D,U)=>{let W=new Ne;return W.position.set(K,0,D),W.rotation.y=U,o.add(W),W};{let{y0:K,y1:D,h:U}=Ve.chest,W=(K+D)/2,w=(D-K)/2;h([et,K,it-2,D],.3,U-2.5,S),h([et,K,it+.8,D],U-2.5,U,N);let P=Z(it-2,W,Math.PI/2);st(P,-w,w,2,U-3,3,0);for(let z of[-1,1])h([z*4-3.4,1.8,z*4+3.4,4],58,86,S,0,P);let q=et+14,nt=Ve.tv;h([q-2,W-nt.w/2,q+1.6,W+nt.w/2],U+5,U+5+nt.h,L,1),h([q-9,W-22,q+11,W+22],U,U+1.2,L),h([q-1.5,W-5,q+1,W+5],U+1,U+6,L),h([q+1.6,W-nt.w/2+3,q+1.8,W+nt.w/2-3],U+9,U+2+nt.h,a(723984,{roughness:.1})),f(it-9,U,W+2)}{let{x:K,y:D,d:U,h:W}=Ve.corner,w=M+.8,P=R+.8,q=w+U,nt=[[w,P],[K,P],[K,P+U],[q,D],[w,D]];p(nt,.3,W-2.5,S),p(nt.map(([Qt,Lt])=>[Qt+(Qt>w?.8:0),Lt]),W-2.5,W,N);let z=q,ct=D,mt=K,pt=P+U,wt=Math.hypot(mt-z,pt-ct),It=Z((z+mt)/2,(ct+pt)/2,Math.atan2(ct-pt,mt-z));st(It,-wt/2+.6,wt/2-.6,2,W-3,5,0);for(let Qt of[-1,1])h([Qt*4-3.4,1.8,Qt*4+3.4,4],72,102,S,0,It);let J=-wt/4-2;h([J-8,1.9,J+8,3],98,W,O,0,It);for(let Qt of[-1,1])h([J+Qt*7-1.2,2,J+Qt*7+1.2,3.2],98,W,V,0,It);h([J-8,1.9,J+8,3.1],92,104,x,0,It);let Gt=wt/4+1,Jt=new De([[-17,0],[17,0],[17,46],[24,40],[29,50],[17,64],[7,67],[0,62],[-7,67],[-17,64],[-29,50],[-24,40],[-17,46]].map(Qt=>new vt(...Qt)));c(new Ke(Jt,{depth:1.2,bevelEnabled:!1}).scale(.72,1,1),x,Gt,101,2.4,It),h([Gt-3.5,3.7,Gt,4],101,164,V,0,It),h([Gt,3.7,Gt+3.5,4],101,164,O,0,It),u([Gt-8,168,3],[Gt+8,168,3],.7,a(12159566),It)}{let{rect:[K,D,U,W],h:w}=Ve.desk;h([K,D,U,W],w-2.5,w,L,1);for(let z of[K+14,U-14])h([z-3.5,D+2,z+3.5,W-2],.4,3.5,L),h([z-4,D+22,z+4,D+30],3,w-2,L);let P=K+76;h([P-31,D+14,P+31,D+17],w+9,w+45,L,.8),h([P-30,D+17,P+30,D+17.3],w+11,w+44,a(789777,{roughness:.12})),h([P-12,D+6,P+12,D+24],w,w+1,S),h([P-2.5,D+12,P+2.5,D+15],w+1,w+12,S),h([K+7,D+13,K+42,D+38],w+3,w+5.4,a(2961204,{roughness:.4}),.8),h([K+9,D+15,K+40,D+36],w,w+3,L),h([P-25,D+30,P+18,D+44],w,w+2.4,a(2368810),.8);for(let z=0;z<4;z++)for(let ct=0;ct<14;ct++)h([P-24+ct*2.95,D+31+z*3.1,P-21.6+ct*2.95,D+33.5+z*3.1],w+2.4,w+3,S);h([U-28,D+27,U-1,D+57],w,w+.4,O,0),h([U-27.2,D+27.8,U-1.8,D+56.2],w+.1,w+.6,a(2302246,{roughness:1})),c(new We(1,16,10).scale(3,1.8,5),S,U-14,w+1.6,D+41);let q=K+6,nt=D+8;u([q,w,nt],[q,w+52,nt],1,L),u([q,w+52,nt],[q+6,w+78,nt+12],1,L),u([q+6,w+78,nt+12],[q+20,w+74,nt+34],1.4,L)}{let{x:K,y:D}=Ve.chair,U=a(1908001,{roughness:.4});m(K,D,L,S,32),h([K-26,D-26,K+26,D+22],42,52,U,4);for(let w of[-1,1])h([K+w*31-3.5,D-14,K+w*31+3.5,D+12],64,67,L,1.2),u([K+w*26,47,D],[K+w*31,64,D],1.6,L);let W=w=>new De([[-18,0],[18,0],[25,26],[25,46],[16,58],[15,78],[9,84],[-9,84],[-15,78],[-16,58],[-25,46],[-25,26]].map(([P,q])=>new vt(P*w,42+(q-42)*w)));for(let[w,P,q,nt]of[[1,5,x,1.5],[.955,8,U,0]]){let z=c(new Ke(W(w),{depth:P,bevelEnabled:!1}),q,K,48,D+19+nt);z.rotation.x=.16}}{let{xs:K,z:D,w:U,h:W}=Ve.posters,w=180,P=252,q=(z,ct,mt,pt,wt)=>{for(let It=0;It<mt;It++)z.fillStyle=ct[It%ct.length],z.globalAlpha=.25+r()*.6,z.beginPath(),z.ellipse(pt+(wt-pt)*r()**1.6,r()*P,1+r()*14,1+r()*5,r()*3,0,7),z.fill();z.globalAlpha=1},nt=[z=>{z.fillStyle="#d3262b",z.fillRect(0,0,w,P),q(z,["#e8766c","#f3c9b4"],26,w,w*.6)},z=>{z.fillStyle="#d3262b",z.fillRect(0,0,w,P),z.save(),z.beginPath(),z.moveTo(8,62),z.lineTo(w-4,40),z.lineTo(w*.62,P-8),z.closePath(),z.clip(),z.fillStyle="#f3f1ee",z.fillRect(0,0,w*.55,P),z.fillStyle="#2446a8",z.fillRect(w*.55,0,w,P),z.restore(),q(z,["#f0a24a","#f3f1ee","#d3262b"],40,0,w)},z=>{z.fillStyle="#2446a8",z.fillRect(0,0,w,P),q(z,["#cfd3ee","#8f9ade","#e4793f","#f1f1f6"],70,0,w*.75)}];K.forEach((z,ct)=>g("s",R,z,D,U,W,x,l(Qe(w,P,nt[ct]),{roughness:.6}),.2));for(let[z,ct]of Ve.switches)h([z,R+.4,ct,R+1.6],124,132,x)}{let[K,D,U,W]=Ve.sofa,w=a(10397101,{roughness:1}),P=9;for(let[nt,z]of[[D,D+P],[W-P,W]])h([K,nt,U-8,z],1,62,w,4);h([K+5,D+P,U-4,W-P],3,43,w,3);let q=(W-D-2*P)/3;for(let nt=0;nt<3;nt++)for(let[z,ct,mt]of[[43,63,0],[62,88,3]])h([U-24+mt,D+P+nt*q,U-5,D+P+(nt+1)*q],z,ct,w,4);h([U-7,D+6,U-1,W-3],3,90,w,2),h([K+3.5,D+P+2,U-22,W-P-1],30,45,a(3816769,{roughness:1}),2.5)}{let K=l(Qe(512,360,(P,q,nt)=>{P.fillStyle="#e9e4da",P.fillRect(0,0,q,nt),P.strokeStyle="rgba(150,140,126,.35)";for(let mt=0;mt<nt;mt+=12)P.beginPath(),P.moveTo(0,mt),P.lineTo(q,mt),P.stroke();let z=(mt,pt,wt,It,J,Gt)=>{P.fillStyle=mt;for(let Jt=0;Jt<Gt;Jt++){let Qt=Jt/Gt*6.283;P.beginPath(),P.arc(pt+Math.cos(Qt)*It,wt+Math.sin(Qt)*J,26,0,7),P.fill()}P.beginPath(),P.ellipse(pt,wt,It,J,0,0,7),P.fill()};z("#7fb7dc",95,150,62,88,14),z("#1c1a1d",335,190,142,108,40),z("#ef8a2a",335,190,128,94,40),z("#f6c445",335,195,96,62,30),P.font="900 104px Impact, system-ui, sans-serif",P.textAlign="center",P.lineJoin="round",P.save(),P.translate(335,232),P.rotate(-.12),P.lineWidth=18,P.strokeStyle="#1c1a1d",P.strokeText("SKATE",0,0,230);let ct=P.createLinearGradient(0,-80,0,6);ct.addColorStop(.45,"#6fa9d8"),ct.addColorStop(.5,"#f3f1ee"),ct.addColorStop(.58,"#d8412f"),P.fillStyle=ct,P.fillText("SKATE",0,0,230),P.restore(),P.save(),P.translate(130,226),P.rotate(.7),P.fillStyle="#1f3f7d",P.beginPath(),P.ellipse(0,0,86,34,0,0,7),P.fill(),P.fillStyle="#f2b632",P.beginPath(),P.ellipse(0,0,76,26,0,0,7),P.fill();for(let[mt,pt]of[[-46,-30],[-46,30],[46,-30],[46,30]])P.fillStyle="#d9c98a",P.beginPath(),P.arc(mt,pt,15,0,7),P.fill();P.restore()}),{roughness:.4}),{y:D,z:U,w:W,h:w}=Ve.graffiti;g("w",b,D,U,W,w,x,K,.2)}{let K=l(Qe(256,256,z=>{z.fillStyle="#1c1c1f",z.fillRect(0,0,256,256);for(let ct=0;ct<3e3;ct++)z.fillStyle=ct%2?"rgba(70,70,76,.28)":"rgba(0,0,0,.3)",z.fillRect(r()*256,r()*256,2,5)}),{roughness:1});d(Ve.rug.r,Ve.rug.r,2.6,K,Ve.rug.x,.4,Ve.rug.y);let{x:D,y:U,a:W,h:w}=Ve.table,P=W/2,q=1.1;h([D-P,U-P,D+P,U+P],w-2.5,w,a(2303533,{roughness:.35}));for(let z of[-1,1]){for(let ct of[-1,1])h([D+z*(P-q)-q,U+ct*(P-q)-q,D+z*(P-q)+q,U+ct*(P-q)+q],3,w-2,L);h([D-P,U+z*(P-q)-q,D+P,U+z*(P-q)+q],3,5,L),h([D+z*(P-q)-q,U-P,D+z*(P-q)+q,U+P],3,5,L)}let nt=l(Qe(512,512,z=>{z.clearRect(0,0,512,512),z.lineWidth=4;for(let ct=0;ct<150;ct++){let mt=r()*6.283,pt=mt+.5+r()*1.3,wt=60+r()*185,It=40+r()*205;z.strokeStyle=ct%3?"#cbb8a6":"#efe8df",z.beginPath(),z.moveTo(256+Math.cos(mt)*wt,256+Math.sin(mt)*wt),z.quadraticCurveTo(256+Math.cos((mt+pt)/2)*235,256+Math.sin((mt+pt)/2)*235,256+Math.cos(pt)*It,256+Math.sin(pt)*It),z.stroke()}for(let ct of[40,120,190,246])z.beginPath(),z.arc(256,256,ct,0,7),z.stroke()}),{alphaTest:.4,side:be});c(new di(21,48).rotateX(-Math.PI/2),nt,D,w+.5,U).castShadow=!1,c(new Pe(11.5,9.5,32,28,1,!0),a(2237223,{side:be}),Ve.basket.x,16.4,Ve.basket.y),y(Ve.blind,_,-1,a(4880299,{roughness:1}),X)}let H=new Ne;H.userData.tap=["lamp","pasek_pd"],i.add(H);let I=new ye({color:15132392,roughness:.6,emissive:0});{let{x:K,y:D}=Ve.strip,U=e-.4,W=c(new ze(1.6,U,2.6),I,K,U/2+.2,D,H);W.rotation.y=Math.PI/4,W.castShadow=!1}let k=Ve.lamp,Y=new Ne;Y.userData.tap=["room","pokoj_pd"],i.add(Y);let j=new ye({color:16052714,roughness:.4,emissive:0});{let K=a(10719352,{roughness:.4,metalness:.35}),D=[];D.push(d(8,8,3.5,K,k.x,e-4,k.y,Y),u([k.x,k.z+34,k.y],[k.x,e-3,k.y],.5,X,Y)),D.push(d(7.5,9,13,K,k.x,k.z+20,k.y,Y));for(let W=0;W<4;W++)D.push(c(new an(8.6,.8,8,32).rotateX(Math.PI/2),K,k.x,k.z+22+W*3,k.y,Y));let U=[[0,-16],[7,-14.5],[12.5,-10],[15.5,-3],[15.5,3],[12.5,10],[9.5,15],[8.5,21]].map(W=>new vt(...W));D.push(c(new bs(new vs(U).getPoints(36),40),new ye({color:15265778,transparent:!0,opacity:.28,roughness:.05,side:be,depthWrite:!1}),k.x,k.z,k.y,Y));for(let W=0;W<26;W++){let w=()=>{let nt=r()*6.283,z=r()*2-1,ct=11*Math.sqrt(1-z*z);return[k.x+Math.cos(nt)*ct,k.z+z*11,k.y+Math.sin(nt)*ct]},P=w(),q=w();D.push(u(P,P.map((nt,z)=>nt+(q[z]-nt)*.45),.13,X,Y))}D.push(c(new We(5,20,16),j,k.x,k.z,k.y,Y));for(let W of D)W.castShadow=!1}let C={bulb:Vn(i,k.x,k.z,k.y),on:!1,rgb:[255,255,255],power:0},B={bulb:Vn(i,Ve.strip.x-13,e/2,Ve.strip.y-13),on:!1,rgb:[255,255,255],power:0},Q=(K,D,U,W,w,P)=>{Object.assign(K,{on:W,rgb:w,power:U*(.3+.7*P)}),K.bulb.set(W,w,K.power),D.emissive.setRGB(...w.map(q=>q/255),me),D.emissiveIntensity=W?.4+.6*P:0,at()},at=()=>{let K=[C,B].reduce((D,U)=>D+(U.on?U.power:0),0);E(1/(1+K*k.adapt),cs([C,B],.004),[n])},rt=null,lt=K=>{rt?.image.height!==K?.length&&(rt?.dispose(),rt=K&&new xs(new Uint8Array(K.length*4),1,K.length),rt&&(rt.colorSpace=me,rt.magFilter=rt.minFilter=vn),!I.emissiveMap!=!rt&&(I.needsUpdate=!0),I.emissiveMap=rt),I.color.set(K?2763308:15132392),K&&(K.forEach((D,U)=>rt.image.data.set([...D,255],U*4)),rt.needsUpdate=!0)};return{refreshShadows(){C.bulb.refresh(),B.bulb.refresh()},setCeiling(K,D,U=1){Q(C,j,k.power,K,D,U)},setStrip(K,D,U=1){lt(null),Q(B,I,Ve.strip.power,K,D,U)},setLeds(K){B.on||Q(B,I,Ve.strip.power,!0,[255,255,255],1),lt(K),I.emissive.set(16777215),I.emissiveIntensity=1;let D=[0,1,2].map(W=>K.reduce((w,P)=>w+P[W],0)/K.length),U=Math.max(...D);B.rgb=U?D.map(W=>W*255/U):[0,0,0],B.power=Ve.strip.power*Math.min(1,U/128),B.bulb.tint(B.rgb,B.power),at()}}}function bf({root:i,mat:t,wallHeight:e,floor:n}){let s=53,r=()=>(s=s*16807%2147483647)/2147483647,{mat:o,textured:a,add:l,tub:c,box:h,cyl:d,rod:u,paintWalls:p,respond:g}=Li({root:i,mat:t,wallHeight:e,room:"lazienka"}),[y,f,m,v]=pn.room,E=o(16118767,{roughness:.2}),M=o(15855596,{roughness:.3}),R=o(13027789,{roughness:.25,metalness:.3}),b=o(13672524,{roughness:.3,metalness:.25}),_=o(1842206,{roughness:.5}),x=o(13673062,{roughness:.6}),N=({base:I,joint:k,vein:Y,waves:j})=>{let C=a(Qe(1080,1620,(B,Q,at)=>{let rt=Q/2,lt=at/9;for(let K=0;K<2;K++)for(let D=0;D<9;D++){let U=K*rt,W=D*lt;B.save(),B.beginPath(),B.rect(U,W,rt,lt),B.clip(),B.fillStyle=I,B.fillRect(U,W,rt,lt);for(let w=0;w<10;w++){B.save(),B.translate(U+r()*rt,W+r()*lt),B.scale(rt*(.1+r()*.2),lt*(.2+r()*.4));let P=B.createRadialGradient(0,0,0,0,0,1),q=r()<.5?"60,50,46":"255,250,244";P.addColorStop(0,`rgba(${q},.05)`),P.addColorStop(1,`rgba(${q},0)`),B.fillStyle=P,B.fillRect(-1,-1,2,2),B.restore()}for(let w=0;w<Y.n;w++){let P=U+r()*rt,q=W+r()*lt;B.strokeStyle=w%5?Y.color:Y.warm,B.lineWidth=.8+r()*1.6,B.beginPath(),B.moveTo(P,q);for(let nt=0;nt<7;nt++)P+=8+r()*22,q+=r()*44-20,B.lineTo(P,q);B.stroke()}if(j)for(let w=0;w<8;w++){let P=U+r()*rt,q=W+lt*(.3+r()*.6);B.strokeStyle="rgba(120,112,106,.2)",B.lineWidth=4,B.beginPath(),B.moveTo(P-34,q+34),B.lineTo(P,q),B.lineTo(P+34,q+34),B.stroke()}B.restore()}B.fillStyle=k;for(let K=0;K<=9;K++)B.fillRect(0,K*lt-1.5,Q,3);for(let K=0;K<=2;K++)B.fillRect(K*rt-1.5,0,3,at)}),{roughness:.35,side:be});return C.map.wrapS=C.map.wrapT=yn,C.userData={w:180,h:270},C},S={base:"#dedad5",joint:"#8d857d",vein:{n:2,color:"rgba(255,255,255,.5)",warm:"rgba(170,160,150,.35)"}},L=N(S),X=N({...S,waves:!0}),O=N({base:"#635957",joint:"#3d3634",vein:{n:7,color:"rgba(214,206,202,.42)",warm:"rgba(196,142,104,.55)"}});p(pn.walls.map(I=>({...I,tile:I.dark?O:I.n==="w"?X:L})));let V=o(9069895,{roughness:.25}),et=pn.band;for(let{n:I,at:k,span:[Y,j],open:C}of pn.walls)for(let[B,Q]of C&&!C[3]?[[Y,C[0]-6],[C[1]+6,j]]:[[Y,j]]){let at=I==="s"||I==="e"?[k+.3,k+.9]:[k-.9,k-.3];h(I==="s"||I==="n"?[B,at[0],Q,at[1]]:[at[0],B,at[1],Q],et,et+2,V).castShadow=!1}let it=(I,k,Y)=>{let j=h(I,k,Y,L),{position:C,uv:B,normal:Q}=j.geometry.attributes;for(let at=0;at<C.count;at++)B.setXY(at,((Math.abs(Q.getX(at))>.5?C.getZ(at):C.getX(at))+30)/180,(Math.abs(Q.getY(at))>.5?C.getZ(at)+14:C.getY(at)+(Y-k)/2)/270);return j};{let{rect:[I,k,Y,j],h:C}=pn.bath,B=[I,k,Y,j];it([I,j-3,m-.5,j-.8],.3,C-3.4),it([Y,k,m-.5,j-3],.3,C-2),c(B,6,C,17,6,9,E),d(3,3,.8,R,Y-34,17,(k+j)/2);let Q=l(new Pe(3.4,3.4,1,24).rotateZ(Math.PI/2),R,I+6.4,C-11,(k+j)/2);Q.castShadow=!1;let{x:at,shower:rt,z:lt}=pn.mixer;h([at-14,f+3,at+14,f+8],lt-2.5,lt+2.5,b,.8);for(let D of[-1,1])h([at+D*9-3,f+.5,at+D*9+3,f+4],lt-3,lt+3,b);h([at-2,f+7,at+2,f+19],lt-4.6,lt-2.6,b),h([rt-2,f+.5,rt+2,f+5],lt+4,lt+9,b),u([rt,lt-2,f+6],[rt,lt+20,f+9],1.1,b),h([rt-3,f+7,rt+3,f+11],lt+18,lt+27,b,1);let K=[[rt,lt-2,f+6],[rt-3,lt-26,f+14],[rt+2,C-34,f+26],[rt+15,C-33,f+28],[at-4,lt-28,f+13],[at-3,lt-3,f+6]];l(new $n(new Ti(K.map(D=>new $(...D))),48,.7,8),b)}{let{rect:[I,k,Y,j],bottom:C,top:B}=pn.vanity,Q=(k+j)/2,at=a(Qe(256,256,U=>{U.fillStyle="#8f8a84",U.fillRect(0,0,256,256);for(let W=0;W<400;W++)U.fillStyle=W%2?"rgba(200,195,188,.12)":"rgba(70,64,58,.12)",U.beginPath(),U.ellipse(r()*256,r()*256,3+r()*16,2+r()*9,r()*3,0,7),U.fill()}),{roughness:.7});h([I+2,k,Y,j],C,B-3,at),h([I-.5,k-.5,Y,j+.5],B-3,B,at);let rt=(C+B-3)/2;for(let[U,W]of[[C,rt-.4],[rt+.4,B-3.4]]){h([I,k+.3,I+2,j-.3],U,W,M);let w=W-7;u([I-3,w,Q-13],[I-3,w,Q+13],.7,R);for(let P of[-12,12])h([I-3,Q+P-1,I,Q+P+1],w-.7,w+.7,R)}c([I+4,Q-25,I+38,Q+25],B,B+14,B+3,1.6,9,E),d(3,3,1,R,I+22,B+3,Q),h([Y-7,Q-2.2,Y-2.6,Q+2.2],B,B+29,b,.4),h([Y-20,Q-2,Y-3,Q+2],B+21,B+23.4,b,.4),h([Y-9,Q-2,Y-3,Q+2],B+29.6,B+31,b,.4);let lt=j-9,K=Y-14;d(4,4,12,o(12163682,{roughness:.2,transparent:!0,opacity:.85}),K,B,lt),d(1.4,2.2,3,b,K,B+12,lt),u([K,B+14,lt],[K,B+19,lt],.6,b),u([K,B+19,lt],[K-6,B+19,lt],.6,b);let D=pn.mirror;h([m-3,D.y-D.w/2,m-.5,D.y+D.w/2],D.z-D.h/2,D.z+D.h/2,R),h([m-3.3,D.y-D.w/2+.4,m-3,D.y+D.w/2-.4],D.z-D.h/2+.4,D.z+D.h/2-.4,o(11977416,{roughness:.08}));for(let[U,W]of pn.switches)h([m-1.6,U,m-.4,W],101,109,M)}{let{rect:[I,k,Y,j],h:C}=pn.cistern,{y:B,len:Q,width:at,top:rt}=pn.toilet;it([I,k,Y,j],.3,C);for(let w of[k,j])h([Y-.5,w-.5,Y+.4,w+.5],.3,C,V);h([Y-.5,k,Y+.4,j],C-.6,C+.3,V),h([Y,B-12,Y+1,B+12],85,101,M,.4),h([Y+1,B-8,Y+1.4,B+4],91,95,E),h([Y+1,B+4.6,Y+1.4,B+8.6],91,95,E);let lt=Q*.42,K=w=>{let P=new De;return P.moveTo(0,-at*.46*w),P.lineTo(lt*w,-at/2*w),P.absellipse(lt*w,0,(Q-lt)*w,at/2*w,-Math.PI/2,Math.PI/2),P.lineTo(0,at*.46*w),P.closePath(),P},D=(w,P,q,nt)=>l(new Ke(K(w),{depth:q-P,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2),nt,Y+.6,q,B);for(let w=0;w<10;w++){let P=w/9;D(.55+.43*Math.sin(P*Math.PI/2),9+P*27,12.2+P*27,E)}D(1,rt-3.4,rt-1.8,M),D(1.01,rt-1.4,rt+.6,M),d(5.5,5.5,7,o(11022922,{roughness:.3}),I+11,C+.3,B+4),d(5.8,5.8,1.2,b,I+11,C+7.3,B+4);let{x:U,y:W}=pn.paper;u([U,1,W],[U,66,W],.5,b),l(new an(8,.5,8,28).rotateX(Math.PI/2),b,U,1.4,W),l(new an(6.6,.4,8,28).rotateX(Math.PI/2),b,U,32,W),d(5.4,5.4,10,M,U,2,W),l(new Pe(5.4,5.4,10,28).rotateX(Math.PI/2),M,U+4,56,W)}{let{rect:[I,k,Y,j],h:C}=pn.rack;for(let W of[I,Y-2.4])for(let w of[k,j-2.4])h([W,w,W+2.4,w+2.4],.3,C,x);for(let W of[14,46,C-2]){for(let w of[k+.4,j-2])h([I,w,Y,w+1.6],W-2.6,W,x);for(let w=0;w<6;w++)h([I+1+w*5.2,k,I+4.4+w*5.2,j],W,W+1.4,x)}h([I+4,k+5,Y-4,j-5],15.4,34,M,1);let B=(I+Y)/2,Q=(k+j)/2,at=[];d(6.5,5,11,_,B,C-.6,Q);for(let W=0;W<70;W++){let w=r()*6.283,P=5+r()*17,q=30+r()*26,nt=(z,ct)=>new $(Math.max(y+2-B,Math.cos(w)*P*z),ct*q,Math.sin(w)*P*z);at.push(new $n(new Ti([nt(.12,0),nt(.3,.55),nt(1,1-P/90)]),6,.32,4))}l(hs(at),o(5929541,{roughness:.9}),B,C+9,Q);let[rt,lt,K,D]=pn.rug,U=o(1918807,{roughness:1});h(pn.rug,.4,1.8,U,.5);for(let W=lt+2.6;W<D-1;W+=4.2)h([rt+1,W-1.7,K-1,W+1.7],1,3,U,.95)}{let{rect:[I,k,Y,j],h:C,glass:B,column:Q}=pn.shower;c([I,k,Y,j],.3,C,2.4,4,3,E),d(5,5,.6,R,I+45,2.4,k+45);let at=o(12572378,{transparent:!0,opacity:.2,roughness:.05,depthWrite:!1});for(let D of[[Y-2.4,k+2,Y-1.8,j-2],[I+2,k+1.8,Y-2,k+2.4]])h(D,C+1,B,at).castShadow=!1;for(let[D,U]of[[Y-2,j-2],[I+1.4,k+2],[Y-2,k+2]])h([D-1.3,U-1.3,D+1.3,U+1.3],C,B,R);let rt=(I+Y)/2,lt=(k+j)/2;h([rt-.5,k+1.5,rt+.5,k+2.7],C+1,B,R),h([Y-2.7,lt-.5,Y-1.5,lt+.5],C+1,B,R);for(let D of[0,1])h(D?[Y-3,k+1,Y-1,j]:[I,k+1,Y-1,k+3],C,C+1.6,R);l(new We(1.8,16,12),R,Y-.6,105,k+14),l(new We(1.8,16,12),R,Y-14,105,k+.4);let K=v-6;u([Q,100,K],[Q,212,K],1.1,R),h([Q-14,K-2.2,Q+14,K+2.2],98,102.4,R,1.6);for(let D of[-8,8])u([Q+D,100,K],[Q+D,100,v-.5],1.6,R);l(new $n(new Ti([[Q,211,K],[Q,219,K-5],[Q,220,K-22],[Q,217,K-33],[Q,207,K-36]].map(D=>new $(...D))),24,1.1,10),R),d(12,12.5,1.4,R,Q,205,K-36),u([Q,190,K],[Q,190,v-.5],1,R),u([Q-2,124,K-3],[Q+3,130,K-12],1.2,R),l(new Pe(5,4.4,2,24).rotateX(1),R,Q+3,129,K-14)}{let k=y-4,Y=o(5583420,{roughness:.7}),j=o(5008198,{roughness:.8});d(5.5,4.6,10,_,k,163,366);for(let C=0;C<6;C++){let B=C*1.05,Q=7+C%3*3;l(new We(1,14,10).scale(6.5,.7,3.6),C%2?Y:j,k+Math.cos(B)*4,177+Q,366+Math.sin(B)*Q).rotation.set(0,-B,.6),u([k,172,366],[k+Math.cos(B)*3,176+Q,366+Math.sin(B)*(Q-2)],.35,j)}d(5.2,5.2,11,M,k,163,342);for(let C=0;C<9;C++)l(new Ms(2.4,1),C%3?E:j,k+Math.cos(C*2.4)*3.6,163+12.5+C%2*1.5,342+Math.sin(C*2.4)*3.6);for(let C of[323,402]){d(3.8,3.4,6,M,k,163,C);for(let B=0;B<9;B++)u([k,168,C],[k+Math.cos(B*.7)*2.6,176+B%3*2,C+Math.sin(B*.7)*2.6],.5,B%3?o(9404334):j)}}let st=new ye({color:16118508,roughness:.4,emissive:0});for(let[I,k]of pn.pendants){let Y=[],j=[[4,0],[11,-17],[7.5,-25]];for(let Q=0;Q<12;Q++){let at=Q/12*6.283,rt=([lt,K])=>new $(Math.cos(at)*lt,K,Math.sin(at)*lt);for(let lt=0;lt<2;lt++)Y.push(new $n(new Gi(rt(j[lt]),rt(j[lt+1])),1,.35,5))}for(let[Q,at]of[j[0],j[2]])Y.push(new an(Q,.45,6,32).rotateX(Math.PI/2).translate(0,at,0));let C=216,B=[l(hs(Y),b,I,C,k),d(3,3,9,b,I,C-8,k),u([I,C,k],[I,e-4,k],.5,_),d(6,6,3,_,I,e-4.5,k),l(new We(4,20,16),st,I,C-14,k)];for(let Q of B)Q.castShadow=!1}let Z=pn.lamp,H=Vn(i,Z.x,Z.z,Z.y);return{refreshShadows:H.refresh,setCeiling(I,k,Y=1){let j=Z.power*(.3+.7*Y);H.set(I,k,j),st.emissive.setRGB(...k.map(C=>C/255),me),st.emissiveIntensity=I?.4+.6*Y:0,g(I?1/(1+j*Z.adapt):1,cs([{on:I,rgb:k,power:j}],.005),[n])}}}function Ef({root:i,mat:t,wallHeight:e,floor:n}){let s=87,r=()=>(s=s*16807%2147483647)/2147483647,{mat:o,textured:a,add:l,box:c,cyl:h,rod:d,paintWalls:u,respond:p}=Li({root:i,mat:t,wallHeight:e,room:"wiatrolap"}),[g,,y,f]=zn.room,m=o(3421755,{roughness:.6}),v=o(14931656,{roughness:.85}),E=o(13870438,{roughness:.6}),M=o(1710620,{roughness:.6});u(zn.walls);{let{rect:[x,N,S,L],h:X,split:O}=zn.cabinet,{y1:V,h:et,panel:it,rail:[st,Z]}=zn.bench;c([x,N,S-2,L-3],.3,X-2,m);for(let I of[.3,O,X-2.2])c([x,N-.4,S+.4,L-2.4],I,I+2.2,E);c([S-2,N+.4,S,L-3],O+2.6,X-2.6,m),c([S-2,N+.4,S,L-3],2.8,O-.4,m),c([S,N+9,S+.4,L-11],16,O-19,o(11124939,{roughness:.08}));for(let[I,k]of[[et,80],[80,114],[114,146],[146,O],[O,X]])c([x+.5,L-3.4,S-.8,L],I+.2,k-.2,v,1.5);let H=(L+V)/2;c([x,L,S-2,V],.3,et-6,m),c([x,L,S,V+.4],et-6,et-4.4,E),c([x,L,S,V+.4],.3,1.8,E);for(let[I,k]of[[L,H],[H,V]]){c([S-2,I+.3,S,k-.3],2.2,et-6.4,m),c([x,I+.15,S+.4,k-.15],et-4.4,et,v,1.6);for(let[Y,j]of[[et,86],[86,124],[124,st],[Z,it]])c([x,I+.15,x+4,k-.15],Y+.2,j-.2,v,1.7)}c([x,L,x+3,V],st,Z,E);for(let I=0;I<6;I++){let k=L+9+I*(V-L-18)/5,Y=x+3;c([Y,k-.8,Y+.6,k+.8],st+4,Z-3,M),d([Y,Z-4,k],[Y+4.5,Z-1,k],.5,M),d([Y,st+6,k],[Y+3.5,st+7.5,k],.5,M),l(new We(.9,10,8),M,Y+4.5,Z-1,k)}}{let{x,y:N}=zn.vase,S=[],L=[14865076,12160872];l(new bs([[0,0],[6.5,0],[8,8],[7.4,20],[5.6,31],[6.2,34]].map(O=>new vt(...O)),8),o(15855595,{roughness:.4,flatShading:!0,side:be}),x,.3,N);let X=[[],[]];for(let O=0;O<11;O++){let V=O*2.4,et=5+O%4*2.6,it=92-O%5*7,st=new $(Math.max(-11,Math.cos(V)*et),it,Math.sin(V)*et),Z=new $(0,28,0);S.push(new $n(new Gi(Z,st),1,.3,5));for(let H=0;H<26;H++){let I=.52+.5*H/26,k=Z.clone().lerp(st,I),Y=H*2.4,j=4.6*Math.sin(Math.PI*Math.min(1,(I-.46)/.62))+.8;X[O%3?0:1].push(new $n(new Gi(k,k.clone().add(new $(Math.cos(Y)*j,7,Math.sin(Y)*j))),1,.55,4))}}l(hs(S),o(13085548),x,0,N),X.forEach((O,V)=>l(hs(O),o(L[V],{roughness:1}),x,0,N))}{let x=a(Qe(512,280,(V,et,it)=>{V.fillStyle="#b9a67a",V.fillRect(0,0,et,it),V.strokeStyle="#ddd2ba",V.lineCap="round";for(let st=0;st<26;st++){V.save(),V.translate(st%7*82+Math.floor(st/7)%2*40,Math.floor(st/7)*82+30),V.rotate(r()*6.283),V.lineWidth=4,V.beginPath(),V.moveTo(-46,0),V.quadraticCurveTo(0,-8,46,0),V.stroke(),V.lineWidth=6;for(let Z=-4;Z<5;Z++)for(let H of[-1,1]){let I=26-Math.abs(Z)*3.4;V.beginPath(),V.moveTo(Z*10,-3),V.lineTo(Z*10+12,H*I-3),V.stroke()}V.restore()}}),{roughness:1}),N=([V,et,it,st],Z,H)=>{let I=l(new on(it-V,st-et).rotateX(-Math.PI/2),H,(V+it)/2,Z,(et+st)/2);I.castShadow=!1};c(zn.mats.leaves,.4,1.2,o(12166778,{roughness:1})),N(zn.mats.leaves,1.3,x),c(zn.mats.entrance,.4,1.2,o(2105636,{roughness:1}));let[S,L,X,O]=zn.mats.entrance;c([S+3,L+3,X-3,O-3],1,1.6,o(2895153,{roughness:1}))}for(let[x,[N,S]]of zn.charms.entries())d([N,S+6,f-1.4],[N,S+22,f-1.4],.3,o(x?3108755:12169892)),l(new Pe(6,6,1.4,x?9:28).rotateX(Math.PI/2),x?o(4166589,{roughness:.3}):o(14011318,{roughness:.3}),N,S,f-1.4),l(new Pe(3.6,3.6,.6,28).rotateX(Math.PI/2),x?o(10474214,{roughness:.3}):o(10850146),N,S,f-2.3);c([zn.switches[0],f-1.6,zn.switches[1],f-.4],101,109,M),c([675,f-1.6,683,f-.4],26,34,M);{let{y0:x,y1:N,z:S}=zn.keys;c([y-1.6,x,y-.4,N],S,S+3,M);for(let L=x+3;L<N;L+=5)d([y-1.4,S,L],[y-3.4,S-2,L],.4,M)}let R=zn.plafon,b=new ye({color:16052974,roughness:.4,transparent:!0,opacity:.4,emissive:0});h(R.r,R.r-2,6,b,R.x,e-7,R.y).castShadow=!1,l(new an(R.r,.9,10,64).rotateX(Math.PI/2),o(16052974,{roughness:.4}),R.x,e-1,R.y).castShadow=!1;let _=Vn(i,R.x,e-12,R.y);return{refreshShadows:_.refresh,setCeiling(x,N,S=1){let L=R.power*(.3+.7*S);_.set(x,N,L),b.emissive.setRGB(...N.map(X=>X/255),me),b.emissiveIntensity=x?.5+.5*S:0,b.opacity=x?.75:.4,p(x?1/(1+L*R.adapt):1,cs([{on:x,rgb:N,power:L}],.005),[n])}}}function wf(i,t){let e=19,n=()=>(e=e*16807%2147483647)/2147483647,s=6,r=Qe(2048,s*96,(p,g,y)=>{let f=y/s;for(let m=0;m<s;m++){p.save(),p.beginPath(),p.rect(0,m*f,g,f),p.clip(),p.fillStyle=["#8c664b","#85604a","#916b4e","#7f5b44","#8a644c","#947052"][m],p.fillRect(0,m*f,g,f);for(let v=0;v<90;v++){let E=n()*g,M=(m+n())*f,R=g*(.08+n()*.3),b=n()*10-5;p.globalAlpha=.12+n()*.3,p.strokeStyle=n()<.62?"#4d3427":"#b18c70",p.lineWidth=.8+n()*(v%9?1.6:5),p.beginPath(),p.moveTo(E,M),p.bezierCurveTo(E+R*.3,M+b,E+R*.7,M-b,E+R,M),p.stroke()}p.restore()}});r.wrapS=yn;let o=t.apply(new ye({map:r,roughness:.75})),[a,l]=Lo.x,c=(p,g,y,f,m,v,E=.4)=>{let M=f-p,R=m-g,b=v-y,_=new ls(M,b,R,3,E),{position:x,uv:N}=_.attributes,S=Math.floor(n()*s),L=n(),X=M>R,O=Math.max(X?R:M,b);for(let V=0;V<x.count;V++){let et=X?x.getX(V):x.getZ(V),it=(Math.max(X?R:M,b)===b?x.getY(V):X?x.getZ(V):x.getX(V))/O+.5;N.setXY(V,et/330+L,(S+.04+it*.92)/s)}i(_,o).position.set((p+f)/2,(y+v)/2,(g+m)/2)};for(let[p,g,y,f,m]of Lo.levels){let v=(g-p)/m;for(let M=0;M<m;M++){let R=M===m-1;c(a,p+M*v+.25,y-(R?3.4:2.4),l,p+(M+1)*v-.25+(R?1.2:0),y,R?1.6:.4)}c(a,g-2,f,l,g-.4,y-3);let E=Math.max(p,Ie.d);for(let M of[a-.6,l-1])c(M,E,f,M+1.6,g-.4,y-2.6)}let h=bn.y,d=Lo.levels[0][2],u=d+Lo.skirting;for(let[p,g]of[[a,698],[798.5,l]])c(p,h,d,g,h+1.8,u);c(a,h+1.8,d,a+1.8,Ie.d,u),c(l-1.8,h+1.8,d,l,Ie.d,u)}function Tf(i,t){let e=[...i,...t],n=(g,y)=>[...new Set(e.flatMap(f=>[f[g],f[y]]))].sort((f,m)=>f-m),s=n("x0","x1"),r=n("y0","y1"),o=n("z0","z1"),a=s.length-1,l=r.length-1,c=o.length-1,h=new Array(a*l*c).fill(null),d=(g,y,f)=>g<0||y<0||f<0||g>=a||y>=l||f>=c?null:h[g+a*(y+l*f)],u=(g,y)=>{let f=s.indexOf(g.x0),m=s.indexOf(g.x1),v=r.indexOf(g.y0),E=r.indexOf(g.y1),M=o.indexOf(g.z0),R=o.indexOf(g.z1);for(let b=M;b<R;b++)for(let _=v;_<E;_++)for(let x=f;x<m;x++)h[x+a*(_+l*b)]=y};i.forEach(g=>u(g,g.tag)),t.forEach(g=>u(g,null));let p=[];for(let g=0;g<c;g++)for(let y=0;y<l;y++)for(let f=0;f<a;f++){let m=d(f,y,g);if(m===null)continue;let[v,E,M,R,b,_]=[s[f],s[f+1],r[y],r[y+1],o[g],o[g+1]],x=(N,S)=>{d(f+N[0],y+N[1],g+N[2])===null&&p.push({tag:m,dir:N,pts:S})};x([1,0,0],[[E,M,b],[E,R,b],[E,R,_],[E,M,_]]),x([-1,0,0],[[v,R,b],[v,M,b],[v,M,_],[v,R,_]]),x([0,1,0],[[E,R,b],[v,R,b],[v,R,_],[E,R,_]]),x([0,-1,0],[[v,M,b],[E,M,b],[E,M,_],[v,M,_]]),x([0,0,1],[[v,M,_],[E,M,_],[E,R,_],[v,R,_]]),x([0,0,-1],[[v,R,b],[E,R,b],[E,M,b],[v,M,b]])}return p}var No=([i,t,e,n],s,r,o)=>({x0:i,y0:t,x1:e,y1:n,z0:s,z1:r,tag:o});function Af(i){let t=[[0,0,1316,862],[0,862,383.5,Ie.d],[383.5,862,932.5,894],[932.5,862,1316,Ie.d]],e=[...pf.map(([s,r,o,a,l])=>No([s,r,o,a],jl,l,"deck")),...t.map(s=>No(s,jl,0,"wall")),...df.map(s=>No(s,0,i,"wall"))],n=[...Ql.map(s=>No(s,0,xn,null)),...qi.map(s=>No(s.rect,s.z0,s.z1,null))];return Tf(e,n)}var{over:mn,soffit:si}=ni,En=Ie.w,gn=Ie.d,br=[...Ps,...mf],rc=br.length,Rf=([i,t,e])=>new re().setRGB(i/255,t/255,e/255,me);function Cf(i){i.updateWorldMatrix(!0,!1);let t={uOutside:{value:0},uPlanInv:{value:i.matrixWorld.clone().invert()},uLampPos:{value:br.map(n=>new $(n.x,si,n.y))},uLampCol:{value:br.map(()=>new re(0,0,0))},uIcicles:{value:0}};return{uniforms:t,apply:n=>(n.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uPlanInv; varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <project_vertex>",`#include <project_vertex>
          mat4 toPlan = uPlanInv * modelMatrix;
          vPlan = (toPlan * vec4(transformed, 1.0)).xyz; vPlanN = mat3(toPlan) * objectNormal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uOutside, uIcicles; uniform vec3 uLampPos[${rc}]; uniform vec3 uLampCol[${rc}];
          varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          bool inRecess = vPlan.x > ${(bn.x0-1).toFixed(1)} && vPlan.x < ${(bn.x1+1).toFixed(1)} && vPlan.z > ${(bn.y-20).toFixed(1)};
          bool outer = vPlan.x < 20.0 || vPlan.x > ${(En-20).toFixed(1)} || vPlan.z < 20.0 || vPlan.z > ${(gn-20).toFixed(1)} || inRecess;
          if (uOutside > 0.5 && outer && vPlan.y < ${si.toFixed(1)}) {
            vec3 n = normalize(vPlanN), sum = vec3(0.0);
            for (int i = 0; i < ${rc}; i++) {
              vec3 l = uLampPos[i] - vPlan; float d = length(l) + 0.001; l /= d;
              sum += uLampCol[i] * smoothstep(0.70, 0.97, l.y) * max(dot(n, l), 0.0) / (d + 25.0);
            }
            sum *= n.y > 0.5 ? 0.4 : 1.0;          // posadzka tarasu i ganku
            sum += vec3(0.62, 0.8, 1.0) * uIcicles * smoothstep(60.0, 225.0, vPlan.y) * (1.0 - abs(n.y));
            totalEmissiveRadiance += diffuseColor.rgb * sum;
          }`)},n.customProgramCacheKey=()=>"wash",n)}}function Pf({wash:i,oak:t,wallHeight:e}){let n=new Ne,s=(Z,H,I=!0)=>{let k=new Ze(Z,H);return k.castShadow=k.receiveShadow=I,n.add(k),k},r=(Z,H,I)=>{let k=document.createElement("canvas");k.width=Z,k.height=H,I(k.getContext("2d"));let Y=new Sn(k);return Y.colorSpace=me,Y.wrapS=Y.wrapT=yn,Y.anisotropy=16,Y},o=new ye({color:3488320,roughness:.6}),a=Math.max(ni.fascia,e-25),l=Math.tan(Bn.degToRad(ni.pitch)),c=mn+6,h=gn/2+c,d=a-6*l+1,u=d+h*l,p=[-c,d,-c],g=[En+c,d,-c],y=[En+c,d,gn+c],f=[-c,d,gn+c],m=[-c+h,u,gn/2],v=[En+c-h,u,gn/2];{let Z=r(512,512,K=>{let D=11,U=()=>(D=D*16807%2147483647)/2147483647;for(let W=0;W<4;W++)for(let w=0;w<4;w++){let P=w*128,q=W*128,nt=(U()-.5)*7,z=K.createLinearGradient(P,0,P+128,0);for(let[mt,pt]of[[0,34],[.12,44],[.38,72],[.62,60],[.88,42],[1,32]])z.addColorStop(mt,`rgb(${pt+nt},${pt+4+nt},${pt+10+nt})`);K.fillStyle=z,K.fillRect(P,q,128,128);let ct=K.createLinearGradient(0,q,0,q+128);ct.addColorStop(0,"rgba(0,0,0,.55)"),ct.addColorStop(.16,"rgba(0,0,0,.08)"),ct.addColorStop(.85,"rgba(255,255,255,.03)"),ct.addColorStop(1,"rgba(255,255,255,.14)"),K.fillStyle=ct,K.fillRect(P,q,128,128)}}),H=[],I=[],k=Math.cos(Bn.degToRad(ni.pitch)),Y=(K,D,U)=>{for(let W=1;W<K.length-1;W++)for(let w of[K[0],K[W],K[W+1]])H.push(...w),I.push(D(w)/120,U(w)/k/140)};Y([f,y,v,m],K=>K[0],K=>gn+c-K[2]),Y([g,p,m,v],K=>K[0],K=>K[2]+c),Y([p,f,m],K=>K[2],K=>K[0]+c),Y([y,g,v],K=>K[2],K=>En+c-K[0]);let j=new Le;j.setAttribute("position",new ne(H,3)),j.setAttribute("uv",new ne(I,2)),j.computeVertexNormals(),s(j,new ye({map:Z,roughness:.6,side:be,shadowSide:be}));for(let[K,D]of[[m,v],[p,m],[f,m],[g,v],[y,v]]){let U=new $(...K),W=new $(...D),w=U.distanceTo(W),P=s(new ys(8,w,4,12),o);P.position.copy(U).add(W).multiplyScalar(.5),P.quaternion.setFromUnitVectors(new $(0,1,0),W.sub(U).normalize())}let[C,B,Q,at]=ni.chimney,rt=Math.max(ni.chimneyTop,u+15),lt=(K,D,U,W)=>s(new ze(Q-C+K,D,at-B+K),W).position.set((C+Q)/2,U,(B+at)/2);lt(0,200,rt-106,o),lt(8,6,rt-3,o)}let E=(Z,H)=>{let I=new Z;return I.moveTo(-H,-H),I.lineTo(En+H,-H),I.lineTo(En+H,gn+H),I.lineTo(-H,gn+H),I.closePath(),I};{let Z=E(De,mn+2);Z.holes.push(E(Pn,mn-.5)),s(new Ke(Z,{depth:a-si+1,bevelEnabled:!1}).rotateX(Math.PI/2),o).position.y=a}{let Z=r(500,512,Y=>{for(let j=0;j<5;j++)Y.drawImage(t,j*37,0,100,256,j*100,0,100,512),Y.fillStyle="rgba(60,32,8,.75)",Y.fillRect(j*100,0,5,512),Y.fillStyle="rgba(255,225,170,.25)",Y.fillRect(j*100+5,0,3,512)}),H=new ye({map:Z,roughness:.6}),I=(Y,j)=>{let C=new fi(new De(Y.map(at=>new vt(...at)))).rotateX(Math.PI/2),B=C.attributes.position,Q=C.attributes.uv;for(let at=0;at<B.count;at++){let rt=B.getX(at),lt=B.getZ(at);Q.setXY(at,(j?lt:rt)/50,(j?rt:lt)/200)}s(C,H).position.y=si};I([[-mn,-mn],[En+mn,-mn],[En,0],[0,0]],!0),I([[0,gn],[bn.x0,gn],[bn.x0,bn.y],[bn.x1,bn.y],[bn.x1,gn],[En,gn],[En+mn,gn+mn],[-mn,gn+mn]],!0),I([[-mn,-mn],[0,0],[0,gn],[-mn,gn+mn]],!1),I([[En,0],[En+mn,-mn],[En+mn,gn+mn],[En,gn]],!1),s(new on(En-8,bn.y-8).rotateX(Math.PI/2),new ye({color:16052974,roughness:1}),!1).position.set(En/2,e-1.5,bn.y/2)}let M=new re(10131600),R=new ji(new Pe(1,1,1,20),new On,rc),b=new ji(new Pe(6,6,1,24),o,Ps.length),_=new Ue;br.forEach((Z,H)=>{let I=H<Ps.length?4.4:2.4;R.setMatrixAt(H,_.makeScale(I,1.6,I).setPosition(Z.x,si-.6,Z.y)),R.setColorAt(H,M),H<Ps.length&&b.setMatrixAt(H,_.makeTranslation(Z.x,si-.4,Z.y))}),R.frustumCulled=b.frustumCulled=!1,n.add(R,b);let x=r(64,64,Z=>{let H=Z.createRadialGradient(32,32,0,32,32,32);H.addColorStop(0,"rgba(255,255,255,1)"),H.addColorStop(.18,"rgba(255,255,255,.75)"),H.addColorStop(.45,"rgba(255,255,255,.16)"),H.addColorStop(1,"rgba(255,255,255,0)"),Z.fillStyle=H,Z.fillRect(0,0,64,64)}),N=1/Math.tan(Bn.degToRad(12)),S=(Z,H,I)=>{let k=new Le().setAttribute("position",new ne(Z.flat(),3));I&&k.setAttribute("color",new ne(new Float32Array(Z.length*3),3));let Y=new $r(k,new hr({map:x,size:H*N,vertexColors:!!I,color:I?16777215:14281215,transparent:!0,depthWrite:!1,blending:_o}));return Y.renderOrder=5,Y},L=S(br.map(Z=>[Z.x,si-3,Z.y]),26,!0);n.add(L);let X=new Ne,O=new Ne;{let Z=5,H=()=>(Z=Z*16807%2147483647)/2147483647,I=[],k=[],Y=[];nc.forEach((j,C)=>{let B=nc[(C+1)%nc.length];I.push(j.x,si,j.y,B.x,si,B.y,j.x,si,j.y,j.x,si-j.len,j.y);for(let Q=5;Q<=j.len;Q+=5.5)(H()<.1?Y:k).push([j.x+H()*2-1,si-Q,j.y+H()*2-1])}),X.add(new Jr(new Le().setAttribute("position",new ne(I,3)),new cr({color:12897492,transparent:!0,opacity:.55}))),O.add(S(k,7),S(Y,17)),X.add(O),n.add(X)}let V=(Z,H,I,k)=>{R.setColorAt(Z,H?I.clone().lerp(new re(1,1,1),.55):M),i.uniforms.uLampCol.value[Z].copy(I).multiplyScalar(H?k:0);let Y=H?I:new re(0,0,0);L.geometry.attributes.color.setXYZ(Z,Y.r,Y.g,Y.b)},et=()=>{R.instanceColor.needsUpdate=!0,L.geometry.attributes.color.needsUpdate=!0},it={season:!1,sople:!1},st=()=>{X.visible=it.season,O.visible=it.sople,i.uniforms.uIcicles.value=it.season&&it.sople?.18:0};return st(),{group:n,set(Z,H,I=[255,214,165],k=1){if(Z==="sople"){it.sople=H,st();return}br.forEach((Y,j)=>{let C=j<Ps.length;(C?Y.group!==Z:Z!=="led_front")||V(j,H,Rf(I),(C?190:260)*(.25+.75*k))}),et()},setLeds(Z){Z.forEach((H,I)=>V(Ps.length+I,Math.max(...H)>6,Rf(H),260)),et()},setSeason(Z){it.season=Z,st()}}}var Er=$;function If(i,t){let{wallHeight:e,elevation:n,azimuth:s,labels:r,names:o={},mirror:a,interactive:l,onTap:c}=t,h=new ql({antialias:!0,alpha:!0});h.setPixelRatio(Math.min(window.devicePixelRatio,2)),h.shadowMap.enabled=!0,h.shadowMap.type=Es,i.appendChild(h.domElement),h.domElement.style.display="block";let d=new qr,u=new Ne;u.position.set(-Ie.w/2,0,-Ie.d/2);let p=new Ne;p.add(u),a&&(p.scale.x=-1),d.add(p);let g=Cf(u),y=new Map,f=(F,ht={})=>{let _t=F+JSON.stringify(ht);return y.has(_t)||y.set(_t,new ye({color:F,roughness:.8,...ht})),y.get(_t)},m=(F,ht,_t=!0)=>{let yt=new Ze(F,ht);return yt.castShadow=yt.receiveShadow=_t,u.add(yt),yt};{let F=[],ht=[],_t=[],yt=new re;for(let{tag:St,dir:Ut,pts:Tt}of Af(e)){let Ft=Math.max(...Tt.map(Kt=>Kt[2]));St==="deck"?yt.set(Ut[2]>0?11117723:9209727):Ut[2]>0&&Ft===e?yt.set(4014924):Ft===0&&Ut[2]>0?yt.set(9402979):Ft<=0?yt.set(10130570):yt.set(15855336);let Yt=[Tt[0],Tt[3],Tt[2],Tt[1]];for(let Kt of[0,1,2,0,2,3])F.push(Yt[Kt][0],Yt[Kt][2],Yt[Kt][1]),ht.push(Ut[0],Ut[2],Ut[1]),_t.push(yt.r,yt.g,yt.b)}let At=new Le;At.setAttribute("position",new ne(F,3)),At.setAttribute("normal",new ne(ht,3)),At.setAttribute("color",new ne(_t,3)),m(At,g.apply(new ye({vertexColors:!0,roughness:.9})))}let v=F=>{let At=document.createElement("canvas");At.width=2*525,At.height=1750;let St=At.getContext("2d"),Ut=31,Tt=()=>(Ut=Ut*16807%2147483647)/2147483647;for(let Yt=0;Yt<10;Yt++)for(let Kt=0;Kt<2;Kt++){let ee=Kt*525,de=(9-Yt)*175;St.save(),St.beginPath(),St.rect(ee,de,525,175),St.clip(),St.fillStyle=F.base,St.fillRect(ee,de,525,175);for(let Me=0;Me<16;Me++){St.save(),St.translate(ee+Tt()*525,de+Tt()*175),St.scale(525*(.08+Tt()*.2),175*(.15+Tt()*.35));let Se=St.createRadialGradient(0,0,0,0,0,1),ue=Tt()<.5?"120,114,108":"230,227,222";Se.addColorStop(0,`rgba(${ue},.16)`),Se.addColorStop(1,`rgba(${ue},0)`),St.fillStyle=Se,St.fillRect(-1,-1,2,2),St.restore()}if(F.waves==="all"||Yt>=4&&Yt<7)for(let Me=0;Me<9;Me++){let Se=de+(Me+.5)*175/9,ue=3+Tt()*4,we=Tt()*6;for(let[Te,qe]of[[0,"rgba(95,89,83,.28)"],[4,"rgba(255,253,248,.3)"]]){St.beginPath();for(let fe=0;fe<=525;fe+=15)St.lineTo(ee+fe,Se+Te+Math.sin(fe/60+we)*ue+Math.sin(fe/23+we*2)*1.5);St.strokeStyle=qe,St.lineWidth=3,St.stroke()}}St.restore()}St.fillStyle=F.joint;for(let Yt=0;Yt<=10;Yt++)St.fillRect(0,Yt*175-2,2*525,4);for(let Yt=0;Yt<=2;Yt++)St.fillRect(Yt*525-2,0,4,1750);let Ft=new Sn(At);return Ft.colorSpace=me,Ft.wrapS=Ft.wrapT=yn,Ft.anisotropy=8,Ft},E=F=>new ye({map:v(F),roughness:.45,side:be}),M=E({base:"#dedbd6",joint:"#6f6962"}),R=E({base:"#aba7a2",joint:"#7c7771",waves:"all"}),b=({room:F,n:ht,at:_t,span:[yt,At],joint:St,door:Ut,z:[Tt,Ft]=[0,e-.2],zJoint:Yt=0},Kt)=>{let ee=ht==="n"||ht==="s",de=ht==="s"||ht==="e"?1:-1,Me=Ut?[[Ut[1],Tt],[At,Tt],[At,Ft],[yt,Ft],[yt,xn],[Ut[1],xn]]:[[yt,Tt],[At,Tt],[At,Ft],[yt,Ft]],Se=new fi(new De(Me.map(([oe,Be])=>new vt(oe,Be)))),{position:ue,uv:we,normal:Te}=Se.attributes,qe=_t+de*.4;for(let oe=0;oe<ue.count;oe++){let Be=ue.getX(oe),Ae=ue.getY(oe);we.setXY(oe,(Be-St)/150,(Ae-Yt)/250),ee?(ue.setXYZ(oe,Be,Ae,qe),Te.setXYZ(oe,0,0,de)):(ue.setXYZ(oe,qe,Ae,Be),Te.setXYZ(oe,de,0,0))}let fe=m(Se,Kt,!1);fe.receiveShadow=!0,fe.userData.tap=["room",F]};for(let F of ff)b(F,M);let _=[M,R];{let{room:F,rect:[ht,_t,yt,At],h:St}=Io,Ut=m(new ze(yt-ht,St,At-_t),f(10131089));Ut.position.set((ht+yt)/2,St/2,(_t+At)/2),Ut.userData.tap=["room",F],b({room:F,n:"w",at:ht,span:[_t,At],joint:At-75,z:[0,St],zJoint:St},R),b({room:F,n:"s",at:At,span:[ht,yt],joint:ht,z:[0,St],zJoint:St},R);let Tt=R.clone();Tt.color.setScalar(.8);let Ft=new on(yt-ht,At-_t).rotateX(-Math.PI/2).translate((ht+yt)/2,St+.1,(_t+At)/2);for(let ee=0,de=Ft.attributes.position;ee<de.count;ee++)Ft.attributes.uv.setXY(ee,(de.getZ(ee)-(At-75))/150,(de.getX(ee)-ht+3)/250);_.push(Tt);let Yt=m(Ft,Tt,!1);Yt.receiveShadow=!0,Yt.userData.tap=["room",F],m(new ze(1.2,1.2,At-_t),new ye({color:14210252,roughness:.35,metalness:.3})).position.set(ht,St,(_t+At)/2)}let x=_f({root:u,mat:f,wallHeight:e,surfaces:_}),N={gres:{seed:41,tones:["#a8a29e","#a19b97","#aea9a5","#9b9591","#a6a19e"],dark:"98,90,85",light:"205,201,197",grain:["#776d66","#dbd6d0"],knots:.25,joint:"#2c2322",jointPx:6},panel:{seed:97,tones:["#c3bbb0","#bdb5aa","#c9c1b6","#b8b0a5","#c1b9ae"],dark:"118,107,95",light:"226,220,211",grain:["#8b7f72","#e6e0d6"],knots:.55,joint:"#4a4139",jointPx:4}},S=240,L=F=>{let _t=2048/S,yt=document.createElement("canvas");yt.width=yt.height=2048;let At=yt.getContext("2d"),St=F.seed,Ut=()=>(St=St*16807%2147483647)/2147483647,Tt=20*_t,Ft=120*_t,Yt=F.tones,Kt=document.createElement("canvas");Kt.width=Math.ceil(Tt),Kt.height=Math.ceil(Ft);let ee=Kt.getContext("2d");for(let de=0;de<12;de++)for(let Me=0;Me<2;Me++){ee.globalAlpha=1,ee.fillStyle=Yt[Math.floor(Ut()*Yt.length)],ee.fillRect(0,0,Tt,Ft);for(let ue=0;ue<9;ue++){let we=Ut()*Tt,Te=Ut()*Ft,qe=Tt*(.08+Ut()*.2),fe=Ft*(.12+Ut()*.3);ee.save(),ee.translate(we,Te),ee.scale(qe,fe);let oe=ee.createRadialGradient(0,0,0,0,0,1),Be=Ut()<.62;oe.addColorStop(0,`rgba(${Be?F.dark:F.light},.22)`),oe.addColorStop(1,`rgba(${Be?F.dark:F.light},0)`),ee.fillStyle=oe,ee.fillRect(-1,-1,2,2),ee.restore()}for(let ue=0;ue<170;ue++){let we=Ut()*Tt,Te=Ut()*Ft,qe=Ft*(.05+Ut()*.3),fe=Ut()*6-3;ee.globalAlpha=.08+Ut()*.18,ee.strokeStyle=F.grain[Ut()<.7?0:1],ee.lineWidth=.6+Ut()*1.1,ee.beginPath(),ee.moveTo(we,Te),ee.quadraticCurveTo(we+fe,Te+qe/2,we,Te+qe),ee.stroke()}if(Ut()<F.knots){let ue=Tt*(.25+Ut()*.5),we=Ft*(.1+Ut()*.8);for(let Te=4;Te>0;Te--)ee.globalAlpha=.08,ee.fillStyle="#5d524b",ee.beginPath(),ee.ellipse(ue,we,Te*2.2,Te*5,0,0,7),ee.fill()}let Se=(de%2*40+Me*120)*_t;for(let ue of[Se,Se-2048])At.drawImage(Kt,de*Tt,ue),At.fillStyle=F.joint,At.fillRect(de*Tt,ue-F.jointPx/2,Tt,F.jointPx)}At.fillStyle=F.joint;for(let de=0;de<=12;de++)At.fillRect(de*Tt-F.jointPx/2,0,F.jointPx,2048);return yt},X={marmur:{seed:23,origin:[804,852],base:["#e9e5e0","#e6e2dd","#ebe8e3"],joint:"#6b645c",jointPx:5},beton:{seed:61,origin:[600,804],base:["#b4afa9","#b1aca6","#b7b2ac"],joint:"#4d4843",jointPx:5},jasny:{seed:13,origin:[152,312],base:["#d8d2c9","#d5cfc6","#dbd5cc"],joint:"#5a5048",jointPx:5},bialy:{seed:7,origin:[872,675.5],base:["#e8e5e0"],joint:"#4a3a30",jointPx:5}},O=(F,ht)=>{let At=document.createElement("canvas");At.width=At.height=2048;let St=At.getContext("2d"),Ut=ht.seed,Tt=()=>(Ut=Ut*16807%2147483647)/2147483647,Ft=(Kt,ee,de,Me,Se,ue)=>{St.save(),St.translate(Kt,ee),St.scale(de,Me);let we=St.createRadialGradient(0,0,0,0,0,1);we.addColorStop(0,`rgba(${Se},${ue})`),we.addColorStop(1,`rgba(${Se},0)`),St.fillStyle=we,St.fillRect(-1,-1,2,2),St.restore()},Yt=(Kt,ee,de,Me,Se)=>{let ue=de,we=[],Te=[],qe=Math.ceil(Me/9);for(let fe=0;fe<=qe;fe++){let oe=Math.sin(Math.PI*fe/qe),Be=Se*oe*(.35+Tt()*.65)+.6;de+=(Tt()-.5)*.7+(ue-de)*.25,Kt+=Math.cos(de)*9,ee+=Math.sin(de)*9;let Ae=-Math.sin(de),Ye=Math.cos(de);we.push([Kt+Ae*Be,ee+Ye*Be]),Te.unshift([Kt-Ae*Be*.6,ee-Ye*Be*.6])}St.beginPath(),[...we,...Te].forEach(([fe,oe],Be)=>Be?St.lineTo(fe,oe):St.moveTo(fe,oe)),St.closePath(),St.fillStyle="rgba(168,154,142,.55)",St.fill(),St.beginPath(),we.forEach(([fe,oe],Be)=>Be?St.lineTo(fe,oe):St.moveTo(fe,oe)),St.strokeStyle="rgba(128,108,94,.6)",St.lineWidth=1.8,St.stroke()};for(let Kt=0;Kt<4;Kt++)for(let ee=0;ee<4;ee++){let de=Kt*512,Me=ee*512;if(St.save(),St.beginPath(),St.rect(de,Me,512,512),St.clip(),St.fillStyle=ht.base[Math.floor(Tt()*ht.base.length)],St.fillRect(de,Me,512,512),F==="marmur"){let Se=(Tt()<.7?.95:2.2)+(Tt()-.5)*.4;Yt(de+Tt()*512*.45,Me-10,Se,512*(.8+Tt()*.6),13),Tt()<.75&&Yt(de+Tt()*512,Me+Tt()*512*.4,Se+.3,512*(.4+Tt()*.5),7);for(let ue=0;ue<2;ue++)Yt(de+Tt()*512,Me+Tt()*512,Se-.8+Tt(),512*(.2+Tt()*.4),1.5)}else if(F==="beton"){for(let Se=0;Se<26;Se++)Ft(de+Tt()*512,Me+Tt()*512,512*(.08+Tt()*.25),512*(.06+Tt()*.18),Tt()<.5?"128,119,110":"214,208,199",.09);St.fillStyle="rgba(96,88,80,.22)";for(let Se=0;Se<160;Se++)St.fillRect(de+Tt()*512,Me+Tt()*512,1.5,1.5)}St.restore()}St.fillStyle=ht.joint;for(let Kt=0;Kt<=4;Kt++)St.fillRect(Kt*512-ht.jointPx/2,0,ht.jointPx,2048),St.fillRect(0,Kt*512-ht.jointPx/2,2048,ht.jointPx);return At},V=F=>{let ht=new Sn(N[F]?L(N[F]):O(F,X[F]));return ht.colorSpace=me,ht.wrapS=ht.wrapT=yn,ht.anisotropy=8,ht},et=Object.fromEntries([...Object.keys(N),...Object.keys(X)].map(F=>[F,V(F)])),it=new Map;for(let F of ec){let[ht,_t,yt,At]=F.rect,Ut=[F.poly||[[ht,_t],[yt,_t],[yt,At],[ht,At]],...(F.progi||[]).map(([ue,we,Te,qe])=>[[ue,we],[Te,we],[Te,qe],[ue,qe]])],Tt=new fi(Ut.map(ue=>new De(ue.map(([we,Te])=>new vt(we,-Te))))).rotateX(-Math.PI/2),Ft=Tt.attributes.uv,Yt=Tt.attributes.position,Kt=S,[ee,de]=X[F.floor]?.origin||[0,0];for(let ue=0;ue<Ft.count;ue++)Ft.setXY(ue,(Yt.getX(ue)-ee)/Kt,(Yt.getZ(ue)-de)/Kt);let Me=new ye({map:et[F.floor],roughness:.85}),Se=m(Tt,Me,!1);Se.receiveShadow=!0,Se.position.y=.3,Se.userData.tap=["room",F.id],it.set(F.id,Se),F.id==="wc"&&_.push(Se.material),r&&u.add(j(o[F.id]||F.name,...F.label||[(ht+yt)/2,(_t+At)/2]))}let st=xf({root:u,mat:f,wallHeight:e,floor:it.get("sypialnia").material}),Z=Sf({root:u,mat:f,wallHeight:e,floor:it.get("pokoj_pn").material}),H=Mf({root:u,mat:f,wallHeight:e,floor:it.get("pokoj_pd").material}),I=bf({root:u,mat:f,wallHeight:e,floor:it.get("lazienka").material}),k=Ef({root:u,mat:f,wallHeight:e,floor:it.get("wiatrolap").material});wf(m,g);let Y=()=>{x.refreshShadows(),st.refreshShadows(),Z.refreshShadows(),H.refreshShadows(),I.refreshShadows(),k.refreshShadows()};function j(F,ht,_t){let yt=document.createElement("canvas"),At=yt.getContext("2d"),St="600 40px system-ui, sans-serif";At.font=St,yt.width=Math.ceil(At.measureText(F).width)+36,yt.height=60,At.font=St,At.fillStyle="rgba(25,30,38,.72)",At.beginPath(),At.roundRect(0,0,yt.width,60,30),At.fill(),At.fillStyle="#fff",At.textAlign="center",At.textBaseline="middle",At.fillText(F,yt.width/2,32);let Ut=new Sn(yt);Ut.colorSpace=me;let Tt=new Zr(new ar({map:Ut,depthTest:!1}));return Tt.position.set(ht,e,_t),Tt.scale.set(yt.width*.42,yt.height*.42,1),Tt.renderOrder=10,Tt}let C=(F,ht)=>{let _t=document.createElement("canvas");_t.width=_t.height=256;let yt=_t.getContext("2d");yt.fillStyle=F,yt.fillRect(0,0,256,256);let At=7,St=()=>(At=At*16807%2147483647)/2147483647;for(let Ut=0;Ut<90;Ut++){let Tt=St()*256,Ft=.6+St()*2.2,Yt=St()*6-3;yt.strokeStyle=ht[Ut%ht.length],yt.lineWidth=Ft,yt.globalAlpha=.25+St()*.5,yt.beginPath(),yt.moveTo(Tt,0),yt.bezierCurveTo(Tt+Yt,80,Tt-Yt,170,Tt,256),yt.stroke()}return _t},B=(F,ht)=>{let _t=new Sn(F);return _t.colorSpace=me,_t.wrapS=_t.wrapT=yn,_t.repeat.set(...ht),new ye({map:_t,roughness:.6})},Q=C("#b57d35",["#8a5418","#d29c4e","#70420f"]),at=C("#f3f0ec",["#dfdad4","#fcfbf9","#cdc7c0"]),rt=g.apply(B(Q,[1/90,1/90])),lt=g.apply(B(Q,[1,1])),K=B(at,[1/100,1/100]),D=f(11842480,{metalness:.15,roughness:.4}),U=(F,ht,_t,yt,At,St,Ut,Tt)=>{let Ft=new De;Ft.moveTo(ht,0),Ft.lineTo(ht,xn),Ft.lineTo(_t,xn),Ft.lineTo(_t,0),Ft.lineTo(At,0),Ft.lineTo(At,xn-5),Ft.lineTo(yt,xn-5),Ft.lineTo(yt,0),Ft.closePath();let Yt=new Ke(Ft,{depth:Ut-St,bevelEnabled:!1}),Kt=m(Yt,Tt);F?Kt.position.z=St:(Kt.rotation.y=-Math.PI/2,Kt.position.x=Ut)},W=(F,ht,_t,yt,At,St,Ut)=>{let Tt=new De,Ft=5,Yt=xn+Ft;Tt.moveTo(ht-Ft,0),Tt.lineTo(ht-Ft,Yt),Tt.lineTo(_t+Ft,Yt),Tt.lineTo(_t+Ft,0),Tt.lineTo(At,0),Tt.lineTo(At,xn-5),Tt.lineTo(yt,xn-5),Tt.lineTo(yt,0),Tt.closePath();let Kt=m(new Ke(Tt,{depth:1.2,bevelEnabled:!1}),K),ee=Ut>0?St:St-1.2;F?Kt.position.z=ee:(Kt.rotation.y=-Math.PI/2,Kt.position.x=ee+1.2)},w=xn-6,P=.155,q=[[.179,.206],[.327,.353],[.472,.501],[.619,.649],[.766,.797]],nt=new ye({color:15923450,emissive:14675698,emissiveIntensity:.32,transparent:!0,opacity:.9,roughness:.3}),z=F=>{let yt=document.createElement("canvas");yt.width=512,yt.height=1280;let At=yt.getContext("2d"),St=P*512;for(let Tt=0;Tt<1280;Tt+=160)At.save(),At.translate(0,Tt+160),At.rotate(-Math.PI/2),At.drawImage(at,0,0,160,512),At.restore();for(let Tt of[0,512-St])At.drawImage(at,0,0,80,256,Tt,0,St,1280);let Ut=(Tt,Ft=.45,Yt=2)=>{At.fillStyle=`rgba(70,64,58,${Ft})`,At.fillRect(St,Tt,512-2*St,Yt)};return Ut(.061*1280),Ut(.916*1280),At.fillStyle="rgba(60,55,50,.7)",At.fillRect(St-1,0,3,1280),At.fillRect(512-St-2,0,3,1280),q.slice(F).forEach(([Tt,Ft])=>{At.fillStyle="rgba(95,86,78,.10)",At.fillRect(St,Tt*1280,512-2*St,(Ft-Tt)*1280),Ut(Tt*1280,.65,3),Ut(Ft*1280,.65,3)}),yt},ct=new Map,mt=(F,ht)=>{let _t=new Ne,yt=new De,At=P*F;yt.moveTo(0,0),yt.lineTo(F,0),yt.lineTo(F,w),yt.lineTo(0,w),yt.closePath();for(let[Ut,Tt]of q.slice(0,ht)){let Ft=w*(1-Ut),Yt=w*(1-Tt),Kt=new Pn;Kt.moveTo(At,Yt),Kt.lineTo(At,Ft),Kt.lineTo(F-At,Ft),Kt.lineTo(F-At,Yt),Kt.closePath(),yt.holes.push(Kt);let ee=new Ze(new ze(F-2*At,Ft-Yt,1.2),nt);ee.position.set(F/2,(Yt+Ft)/2,0),_t.add(ee)}ct.has(ht)||ct.set(ht,z(ht));let St=new Ze(new Ke(yt,{depth:4,bevelEnabled:!1}).translate(0,0,-2),B(ct.get(ht),[1/F,1/w]));return St.material.map.anisotropy=8,St.castShadow=St.receiveShadow=!0,_t.add(St),_t},pt=(F,ht,_t)=>(F.userData.tap=[ht,_t],F),wt=new Map;for(let F of tc){let ht=F.closed[0]!==0,[_t,yt]=F.hinge,At=Ql.find(([fe,oe,Be,Ae])=>_t>=fe&&_t<=Be&&yt>=oe&&yt<=Ae),St=ht?_t:yt,Ut=St+(ht?F.closed[0]:F.closed[1])*F.w,Tt=ht?yt:_t,Ft=-(ht?F.swing[1]:F.swing[0]),Yt=ht?At[3]-At[1]:At[2]-At[0],Kt=F.exterior?12:Yt,[ee,de]=[Tt,Tt+Ft*Kt].sort((fe,oe)=>fe-oe),[Me,Se]=ht?[At[0],At[2]]:[At[1],At[3]];if(U(ht,Me,Se,Math.min(St,Ut),Math.max(St,Ut),ee,de,F.exterior?f(3093559):K),!F.exterior)for(let[fe,oe]of[[ee,-1],[de,1]])W(ht,Me,Se,Math.min(St,Ut),Math.max(St,Ut),fe,oe);let ue=pt(new Ne,"door",F.id);ue.position.set(_t,0,yt),u.add(ue);let we=Math.atan2(-F.closed[1],F.closed[0]),Te=-Math.sign(Math.sin(we)*F.swing[0]+Math.cos(we)*F.swing[1]),qe=(fe,oe,Be,Ae,Ye)=>{let T=new Ze(fe,oe);T.position.set(Be,Ae,Ye),T.castShadow=T.receiveShadow=!0,ue.add(T)};if(F.exterior){qe(new ze(F.w,w,4),f(3685954),F.w/2,w/2+.8,Te*2);let fe=(Ae,Ye,T)=>qe(new Ke(new De(Ae.map(ot=>new vt(...ot))),{depth:Ye,bevelEnabled:!1}).translate(0,0,-Ye/2),T,0,0,Te*2),oe=Ae=>30+22*((Ae-98)/68)**2,Be=18;for(let[Ae,Ye]of[[30,58],[63,93],[99,129],[136,166]])for(let[T,ot,gt]of[[0,4.8,f(12894909,{roughness:.4})],[3.2,5.2,f(11123910,{roughness:.12})]])fe([[oe(Ae)+T,Ae+T],[oe(Ae)+Be-T,Ae+T],[oe(Ye)+Be-T,Ye-T],[oe(Ye)+T,Ye-T]],ot,gt)}else{let fe=mt(F.w,F.glass);fe.position.set(0,.8,Te*2),ue.add(fe)}for(let fe of[-1,1]){let oe=Te*2+fe*2.4;qe(new ze(5,5,.8),D,F.w-6,105,oe),qe(new ze(5,5,.8),D,F.w-6,98,oe),qe(new ze(1.6,1.6,4),D,F.w-6,105,oe+fe*2),qe(new ze(13,1.6,1.4),D,F.w-11.7,105,oe+fe*4)}wt.set(F.id,fe=>{let oe=Bn.degToRad(fe),Be=F.closed[0]*Math.cos(oe)+F.swing[0]*Math.sin(oe),Ae=F.closed[1]*Math.cos(oe)+F.swing[1]*Math.sin(oe);ue.rotation.y=Math.atan2(-Ae,Be)})}{let F=Po,ht=mt(F.y1-F.y0,F.glass),_t=(F.y1-F.y0)/2;ht.rotation.y=-Math.PI/2,u.add(ht);let yt=m(new ze(2,30,3),D);m(new ze(7.5,13,F.y1-F.y0+F.travel+6),K).position.set(F.x+.2,xn+6,(F.y0+F.y1-F.travel)/2),pt(ht,"door",F.id);let At=[-1,1].map(St=>[St,m(new ze(1.5,16,4),D)]);wt.set(F.id,St=>{let Ut=(F.y0+F.y1)/2-St*F.travel;ht.position.set(F.x+1.8,4,Ut-_t);for(let[Tt,Ft]of At)Ft.position.set(F.x-.7,xn-1,Ut+Tt*28);yt.position.set(F.x-1,103,Ut+_t-6)})}let It=new ye({color:10474741,transparent:!0,opacity:.32,roughness:.1,depthWrite:!1}),J=f(15921388,{roughness:.4}),Gt=(F,ht,_t,yt,At=[[_t,F-_t]])=>{let St=new De;St.moveTo(0,0),St.lineTo(F,0),St.lineTo(F,ht),St.lineTo(0,ht),St.closePath();for(let[Tt,Ft]of At){let Yt=new Pn;Yt.moveTo(Tt,_t),Yt.lineTo(Tt,ht-_t),Yt.lineTo(Ft,ht-_t),Yt.lineTo(Ft,_t),Yt.closePath(),St.holes.push(Yt)}let Ut=new Ze(new Ke(St,{depth:yt,bevelEnabled:!1}).translate(0,0,-yt/2),rt);return Ut.castShadow=Ut.receiveShadow=!0,Ut},Jt=(F,ht)=>{let _t=new Ze(new on(F,ht),It);return _t.position.set(F/2,ht/2,0),_t},Qt=(F,ht,_t,yt,At,St,Ut,Tt)=>{let Ft=new Ze(new ze(ht,_t,yt),Tt);return Ft.position.set(At,St,Ut),Ft.castShadow=Ft.receiveShadow=!0,F.add(Ft),Ft},Lt=(()=>{let F=document.createElement("canvas");F.width=256,F.height=32;let ht=F.getContext("2d");return ht.drawImage(Q,0,0,256,256,0,0,256,32),ht.fillStyle="rgba(255,230,180,.35)",ht.fillRect(0,2,256,5),ht.fillStyle="rgba(50,25,0,.55)",ht.fillRect(0,26,256,6),F})();for(let F of qi){let[ht,_t,yt,At]=F.rect,St=F.outer==="n"||F.outer==="s",Ut=St?yt-ht:At-_t,Tt=F.z1-F.z0,Ft=pt(new Ne,"shutter",F.id),[Yt,Kt,ee]={n:[ht,_t,0],s:[yt,At,Math.PI],e:[yt,_t,-Math.PI/2],w:[ht,At,Math.PI/2]}[F.outer];Ft.position.set(Yt,F.z0,Kt),Ft.rotation.y=ee,u.add(Ft);let de=F.outer==="s"||F.outer==="w",Me=F.sashes.length,Se=Ut/Me,ue=F.sashes.map((Ae,Ye)=>[Ye*Se,(Ye+1)*Se]),we=Gt(Ut,Tt,6,7,ue.map(([Ae,Ye],T)=>[Ae+(T?3:6),Ye-(T<Me-1?3:6)]));we.position.z=F.depth,Ft.add(we),F.sashes.forEach((Ae,Ye)=>{let[T,ot]=ue[de?Me-1-Ye:Ye],gt=T+(T===0?4:1),dt=ot-(ot===Ut?4:1),ft=dt-gt,Bt=Tt-8;if(!Ae){let se=Jt(ft,Bt);se.position.set((gt+dt)/2,Tt/2,F.depth),Ft.add(se);return}let Zt=pt(new Ne,"window",Ae);Zt.position.set(gt,4,F.depth+(F.psk?7.5:4.5));let Ht=Gt(ft,Bt,F.psk?8:7,5);Zt.add(Ht,Jt(ft,Bt));let Wt=T===0&&Me>1?ft-3.5:3.5;Qt(Zt,2,12,2.5,Wt,Math.min(Bt*.45,100),4,D),Ft.add(Zt),wt.set(`okno:${Ae}`,se=>{Zt.rotation.x=Bn.degToRad(se)})});let Te=Math.min(17,Tt*.22),qe=F.depth-4.5,fe=pt(new Ne,"shutter",F.id);Qt(fe,Ut,Te,qe,Ut/2,Tt-Te/2,qe/2,lt);for(let Ae of[2,Ut-2])Qt(fe,4,Tt-Te,5,Ae,(Tt-Te)/2,6,lt);let oe=new Sn(Lt);oe.colorSpace=me,oe.wrapS=oe.wrapT=yn;let Be=Qt(fe,Ut-6,1,2,Ut/2,0,6,g.apply(new ye({map:oe,roughness:.6})));if(Ft.add(fe),wt.set(`roleta:${F.id}`,Ae=>{let Ye=Math.max(0,Math.min(1,Ae))*(Tt-Te);Be.visible=Ye>.5,Be.scale.y=Math.max(Ye,.5),Be.position.y=Tt-Te-Ye/2,oe.repeat.set(1,Ye/5.5)}),F.z0>0){let Ae=St?At-_t:yt-ht;Qt(Ft,Ut+8,3,14,Ut/2,1.5,Ae+2,F.id.startsWith("pokoj_")?lt:J)}}let Xe=new co(16777215,10131087,1.9);d.add(Xe);let te=new pr(16774374,1.15);te.position.set(-600,1400,700),te.castShadow=!0,te.shadow.mapSize.set(2048,2048),Object.assign(te.shadow.camera,{left:-950,right:950,top:950,bottom:-950,near:200,far:3200}),te.shadow.bias=-4e-4,te.shadow.normalBias=1.2,d.add(te);let ce=new pr(16777215,.75);ce.position.set(-350,1400,500),d.add(ce);{let ht=[[2,2],[Ie.w-2,2],[Ie.w-2,Ie.d-2],[932.5,Ie.d-2],[932.5,892],[383.5,892],[383.5,Ie.d-2],[2,Ie.d-2]],_t=new Ze(new fi(new De(ht.map(([yt,At])=>new vt(yt,-At)))).rotateX(-Math.PI/2),new On({colorWrite:!1,depthWrite:!1,side:be}));_t.position.set(-Ie.w/2,e-.8,-Ie.d/2),a&&(_t.scale.x=-1,_t.position.x*=-1),_t.castShadow=!0,d.add(_t)}let G=new Cn(24,1,100,2e4),A=[];for(let F of[-Ie.w/2,Ie.w/2])for(let ht of[-Ie.d/2-260,Ie.d/2+120])for(let _t of[-47,e])A.push(new Er(F,_t,ht));let ut=[];{let F=Ie.w/2+ni.over+5,ht=Ie.d/2+ni.over+5;for(let _t of[-F,F])for(let yt of[-ht,ht])for(let At of[-47,270])ut.push(new Er(_t,At,yt));for(let _t of[-190,190])ut.push(new Er(_t,600,0))}let Rt=!1,Et=!1,Nt=new Er(0,0,-50),zt=3e3,Mt=(F,ht)=>{let _t=Bn.degToRad(F),yt=Bn.degToRad(ht);G.position.set(Math.sin(yt)*Math.cos(_t),Math.sin(_t),Math.cos(yt)*Math.cos(_t)).multiplyScalar(zt).add(Nt),G.lookAt(Nt),G.updateMatrixWorld()},bt=()=>{let F=Rt?9:n,ht=Rt?24:s,_t=Rt?ut:A;Nt.set(0,0,-50);for(let yt=0;yt<8;yt++){Mt(F,ht);let At=_t.map(Kt=>Kt.clone().project(G)),St=At.map(Kt=>Kt.x),Ut=At.map(Kt=>Kt.y),Tt=(Math.max(...St)+Math.min(...St))/2,Ft=(Math.max(...Ut)+Math.min(...Ut))/2,Yt=Math.tan(Bn.degToRad(G.fov/2))*zt;Nt.addScaledVector(new Er().setFromMatrixColumn(G.matrixWorld,0),Tt*Yt*G.aspect),Nt.addScaledVector(new Er().setFromMatrixColumn(G.matrixWorld,1),Ft*Yt),zt*=Math.max((Math.max(...St)-Math.min(...St))/2,(Math.max(...Ut)-Math.min(...Ut))/2)/.96}Mt(F,ht)},Ot=0,qt=()=>{Ot||(Ot=requestAnimationFrame(()=>{Ot=0,h.render(d,G)}))},tt=new $l(G,h.domElement);tt.enabled=l,tt.enablePan=!1,tt.minPolarAngle=.02,tt.maxPolarAngle=Math.PI/2.6,tt.addEventListener("change",qt);let xt=!1;tt.addEventListener("start",()=>{xt=!0});let Ct=()=>{let F=i.clientWidth,ht=i.clientHeight;!F||!ht||(h.setSize(F,ht),G.aspect=F/ht,G.updateProjectionMatrix(),xt||(bt(),tt.target.copy(Nt),tt.update()),qt())},Dt=Pf({wash:g,oak:Q,wallHeight:e}),kt=u.children.filter(F=>F.isSprite),Vt=()=>{let F=Rt&&Et;Xe.intensity=F?.5:1.9,Xe.color.set(F?10335452:16777215),te.intensity=F?.22:1.15,te.color.set(F?11453678:16774374),ce.intensity=F?.1:.75},he=F=>{F!==Rt&&(Rt=F,F?u.add(Dt.group):u.remove(Dt.group),kt.forEach(ht=>{ht.visible=!F}),g.uniforms.uOutside.value=F?1:0,tt.maxPolarAngle=F?Bn.degToRad(99):Math.PI/2.6,Y(),Vt(),xt=!1,Ct())},Pt=new ResizeObserver(Ct);Pt.observe(i);let _e=new mo,$t=null;return h.domElement.addEventListener("pointerdown",F=>{$t=[F.clientX,F.clientY]}),h.domElement.addEventListener("pointerup",F=>{if(!$t||Math.hypot(F.clientX-$t[0],F.clientY-$t[1])>6)return;let ht=h.domElement.getBoundingClientRect();_e.setFromCamera(new vt((F.clientX-ht.left)/ht.width*2-1,1-(F.clientY-ht.top)/ht.height*2),G);let _t=_e.intersectObjects(u.children,!0).find(yt=>!yt.object.isSprite&&yt.object.visible);for(let yt=_t?.object;yt;yt=yt.parent)if(yt.userData.tap){c?.(...yt.userData.tap);break}}),h.domElement.addEventListener("dblclick",()=>{xt=!1,Ct()}),{set(F,ht){wt.get(F)?.(ht),Y(),qt()},setRoomLight(F,ht,_t=[255,196,110],yt=1){let At=it.get(F)?.material;if(!At)return;At.emissive.setRGB(_t[0]/255,_t[1]/255,_t[2]/255,me),At.emissiveMap=At.map;let St=ht?.25+.55*yt:0;At.emissiveIntensity=St*(["wc","sypialnia","pokoj_pn","pokoj_pd","lazienka","wiatrolap"].includes(F)?.08:1),F==="wc"&&x.setPlafon(ht,_t,yt),F==="lazienka"&&I.setCeiling(ht,_t,yt),F==="wiatrolap"&&k.setCeiling(ht,_t,yt),F==="pokoj_pd"&&H.setCeiling(ht,_t,yt),F==="pokoj_pn"&&Z.setCeiling(ht,_t,yt),qt()},setLamp(F,ht,_t,yt){F==="lustro_wc"?x.setLamp(ht,_t,yt):yf.includes(F)?st.setLamp(F,ht,_t,yt):F==="panele_pn"?Z.setTiles(ht,_t,yt):F==="pasek_pd"&&H.setStrip(ht,_t,yt),qt()},setOutside:he,setNight(F){F!==Et&&(Et=F,Vt(),qt())},setOutdoor(F,ht,_t,yt){Dt.set(F,ht,_t,yt),qt()},setLeds(F,ht){(F==="pasek_pd"?H:Dt).setLeds(ht),qt()},setSeason(F){Dt.setSeason(F),qt()},dispose(){Pt.disconnect(),cancelAnimationFrame(Ot),tt.dispose(),h.dispose(),h.forceContextLoss(),h.domElement.remove()}}}var kh=[...tc.map(i=>({id:i.id,key:i.id,kind:"door",open:15,idle:15})),{id:Po.id,key:Po.id,kind:"door",open:.25,idle:.25},...qi.flatMap(i=>i.sashes.filter(Boolean).map(t=>({id:t,key:`okno:${t}`,kind:"window",open:i.z1-i.z0>=200?8:13,idle:0})))],Gh=qi.map(i=>i.id);function Lf(i,t,e){let n=e?.state;return n==="on"||n==="open"?t?.open_angle??t?.tilt_angle??i.open:n==="off"||n==="closed"?0:i.idle}function Df(i){let t=i?.attributes?.current_position;return typeof t=="number"?1-t/100:i?.state==="closed"?1:0}function Nf(i){let t=i?.attributes||{};return t.effect&&!/^(none|off|solid)$/i.test(t.effect)?null:t.rgb_color??[255,214,170]}function Uf(i,t){return t[i?.season]?.state==="on"}function Uo(i,t){return t[i?.entity]?.state==="on"&&(!i.master||t[i.master]?.state==="on")}function Of(i,t,e){let n=t[i?.entity]?.state;return n===void 0?e:n==="below_horizon"||n==="on"}function Ff(i,t){let e=[...String(i).matchAll(/rgb\((\d+),(\d+),(\d+)\)/g)].map(n=>[+n[1],+n[2],+n[3]]);return e.length?t?Array.from({length:t},(n,s)=>e[Math.min(e.length-1,Math.floor((s+.5)*e.length/t))]):e:null}var yy=100,vy=6e3;function Bf(i,t){let e,n,s,r=0,o=!1,a=Date.now(),l=()=>{a=Date.now();let h=new URL(`/api/wled_ws/${encodeURIComponent(i)}`,location.href);h.protocol=h.protocol==="https:"?"wss:":"ws:";let d=e=new WebSocket(h);d.onmessage=u=>{o||d!==e||(a=Date.now(),n=u.data,r||(r=setTimeout(()=>{r=0,!o&&n!==s&&t(s=n)},yy)))}},c=setInterval(()=>{if(document.hidden){a=0,e?.close();return}Date.now()-a<vy||(s&&t(s=null),e?.close(),l())},2e3);return l(),()=>{o=!0,clearInterval(c),clearTimeout(r),e?.close()}}var Sy=[255,253,250],Vh=(i,t)=>i.lamps?.[t]?.entity??(t.startsWith("sypialnia_")?i.rooms?.sypialnia?.light:void 0),My={halogen_rogi:"Rogi",halogen_srodki:"Środki",led_front:"LED front",sople:"Sople"},Wh=class extends HTMLElement{setConfig(t){for(let e of Object.keys(t.rooms||{}))if(!ec.some(n=>n.id===e))throw new Error(`Nieznane pomieszczenie: ${e}`);for(let[e,n]of[["doors","door"],["windows","window"]])for(let s of Object.keys(t[e]||{}))if(!kh.some(r=>r.id===s&&r.kind===n))throw new Error(`Nieznane ${e}: ${s}`);for(let e of Object.keys(t.shutters||{}))if(!Gh.includes(e))throw new Error(`Nieznana roleta: ${e}`);for(let e of Object.keys(t.lamps||{}))if(!zh.includes(e))throw new Error(`Nieznana lampa: ${e}`);for(let e of Object.keys(t.outdoor||{}))if(!ic.includes(e))throw new Error(`Nieznane światło zewnętrzne: ${e}`);if(t.view&&!["inside","outside"].includes(t.view))throw new Error("view: inside albo outside");this._config=t,this._outside=t.view==="outside",this._destroy(),this.isConnected&&this._build()}set hass(t){this._hass=t,this._sync()}connectedCallback(){this._config&&!this._scene&&this._build()}disconnectedCallback(){this._destroy()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8}}static getStubConfig(){return{}}_destroy(){this._stopLive(),this._scene?.dispose(),this._scene=null,this._last=null}_build(){let t=this._config,e=this.shadowRoot||this.attachShadow({mode:"open"});e.innerHTML=`<style>
      :host{display:block;height:100%}
      ha-card,.wrap{display:block;width:100%;height:100%;overflow:hidden}
      .view{width:100%;height:100%;min-height:280px;aspect-ratio:${t.aspect_ratio||"4 / 3"};touch-action:none}
      ha-card{position:relative}
      .bar{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 20px)}
      .bar button{font:500 13px system-ui,sans-serif;color:#e6ebf2;background:rgba(38,45,56,.86);border:1px solid #4a5569;border-radius:16px;padding:7px 13px;cursor:pointer}
      .bar button.on{background:#e8b04a;border-color:#e8b04a;color:#1d1a12}
      .bar button[hidden]{display:none}
    </style><ha-card><div class="view"></div><div class="bar"></div></ha-card>`;let n=e.querySelector(".bar"),s=(r,o)=>n.appendChild(Object.assign(document.createElement("button"),{type:"button",textContent:r,onclick:o}));this._viewButton=s("",()=>{this._outside=!this._outside,this._showView()}),this._viewButton.hidden=t.view_switch===!1,this._chips=ic.filter(r=>t.outdoor?.[r]?.entity).map(r=>[r,s(My[r],()=>{let o=t.outdoor[r];this._hass?.callService("homeassistant",Uo(o,this._hass.states)?"turn_off":"turn_on",{entity_id:o.master||o.entity}),o.master&&this._hass?.states[o.entity]?.state==="off"&&this._hass.callService("homeassistant","turn_on",{entity_id:o.entity})})]);try{this._scene=If(e.querySelector(".view"),{wallHeight:Math.max(235,t.wall_height??uf),elevation:t.elevation??70,azimuth:t.azimuth??0,labels:t.labels??!0,names:Object.fromEntries(Object.entries(t.rooms||{}).map(([r,o])=>[r,o.name])),mirror:t.mirror??!1,interactive:t.interactive??!0,onTap:(r,o)=>{let a=this._config,l={room:a.rooms?.[o]?.light,door:a.doors?.[o]?.entity,window:a.windows?.[o]?.entity??a.shutters?.[qi.find(c=>c.sashes.includes(o))?.id]?.entity,shutter:a.shutters?.[o]?.entity,lamp:Vh(a,o)}[r];l&&(r==="room"||r==="lamp"?this._hass?.callService("homeassistant","toggle",{entity_id:l}):this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:l},bubbles:!0,composed:!0})))}})}catch(r){console.error("floorplan-3d-card",r),n.remove();let o=e.querySelector(".view");o.style.cssText="display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)",o.textContent=`Nie udało się uruchomić widoku 3D: ${r.message}`;return}this._sync(),this._showView()}_showView(){this._scene.setOutside(this._outside),this._viewButton.textContent=this._outside?"Pokaż wnętrze":"Pokaż z zewnątrz";for(let[t,e]of this._chips)e.hidden=!this._outside||t==="sople"&&!this._season;this._syncLive()}_syncLive(){let t=this._config,e=this._hass?.states||{},n=t.outdoor?.led_front,s=t.lamps?.pasek_pd,r=o=>e[o.live]?.attributes?.entry_id;this._watch("led_front",this._outside&&Uo(n,e)?r(n):void 0,30),this._watch("pasek_pd",!this._outside&&s&&e[s.entity]?.state==="on"?r(s):void 0)}_watch(t,e,n){let s=this._live[t];if(s?.entryId===e||(s?.end(),delete this._live[t],s?.leds&&this._plain(t),!e))return;let r=this._live[t]={entryId:e,leds:null};r.end=Bf(e,o=>{r.leds=o&&Ff(o,n),r.leds?this._scene.setLeds(t,r.leds):this._plain(t)})}_stopLive(){for(let t of Object.values(this._live||{}))t.end();this._live={}}_plain(t){t==="led_front"?this._plainLeds():this._plainLamp(t)}_plainLeds(){let t=this._config.outdoor?.led_front,e=this._hass?.states||{},n=e[t?.entity]?.attributes;this._scene.setOutdoor("led_front",Uo(t,e),n?.rgb_color??void 0,(n?.brightness??255)/255)}_plainLamp(t){let e=this._config,n=this._hass?.states[Vh(e,t)],s=t==="lustro_wc"?Nf(n):n?.attributes?.rgb_color??e.lamps?.[t]?.color??Sy;this._scene.setLamp(t,n?.state==="on",s,(n?.attributes?.brightness??255)/255)}_sync(){if(!this._scene)return;let t=this._config,e=this._hass?.states||{},s=[...Object.values(t.rooms||{}).map(o=>o.light),...["doors","windows","shutters","lamps","outdoor"].flatMap(o=>Object.values(t[o]||{}).flatMap(a=>[a.entity,a.master,a.live])),t.outdoor?.sople?.season,t.night?.entity].map(o=>e[o]);if(this._last&&s.every((o,a)=>o===this._last[a]))return;this._last=s;for(let[o,{light:a,color:l}]of Object.entries(t.rooms||{})){let c=e[a];this._scene.setRoomLight(o,c?.state==="on",c?.attributes?.rgb_color??l,(c?.attributes?.brightness??255)/255)}for(let o of zh)(!this._live[o]?.leds||e[Vh(t,o)]?.state!=="on")&&this._plainLamp(o);let r=ic.map(o=>{let a=e[t.outdoor?.[o]?.entity],l=Uo(t.outdoor?.[o],e);return o==="led_front"?(!l||!this._live.led_front?.leds)&&this._plainLeds():this._scene.setOutdoor(o,l,a?.attributes?.rgb_color??void 0,(a?.attributes?.brightness??255)/255),this._chips.find(([c])=>c===o)?.[1].classList.toggle("on",l),l});this._season=Uf(t.outdoor?.sople,e),this._scene.setSeason(this._season),this._scene.setNight(Of(t.night,e,r.some(Boolean))),this._showView();for(let o of kh){let a=(o.kind==="door"?t.doors:t.windows)?.[o.id];this._scene.set(o.key,Lf(o,a,e[a?.entity]))}for(let o of Gh)this._scene.set(`roleta:${o}`,Df(e[t.shutters?.[o]?.entity]))}};customElements.get("floorplan-3d-card")||(customElements.define("floorplan-3d-card",Wh),window.customCards=window.customCards||[],window.customCards.push({type:"floorplan-3d-card",name:"Rzut domu 2,5D",description:"Własny widok domu z góry"}));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
