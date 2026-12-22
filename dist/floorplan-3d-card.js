(()=>{var ls={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},cs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xf=0,gh=1,yf=2;var Is=1,vf=2,Pr=3,hs=0,mn=1,ye=2,Ls=0,Ir=1,Do=2,_h=3,xh=4,Sf=5;var Ds=100,Mf=101,bf=102,Ef=103,wf=104,Tf=200,Af=201,Rf=202,Cf=203,yh=204,vh=205,Pf=206,If=207,Lf=208,Df=209,Nf=210,Uf=211,Of=212,Ff=213,Bf=214,ka=0,Ha=1,Ga=2,ar=3,Va=4,Wa=5,Xa=6,qa=7,Sh=0,zf=1,kf=2,Ti=0,Mh=1,bh=2,Eh=3,wh=4,Th=5,Ah=6,Rh=7;var Ch=300,Vi=301,us=302,No=303,Uo=304,fn=1e3,vi=1001,Ya=1002,$e=1003,Sl=1004;var Ph=1005;var dn=1006,Hf=1007;var Ns=1008;var Nn=1009,Ih=1010,Lh=1011,Lr=1012,Ml=1013,ui=1014,Rn=1015,fi=1016,bl=1017,El=1018,Us=1020,Dh=35902,Nh=35899,Uh=1021,Oh=1022,di=1023,bi=1026,Ai=1027,wl=1028,Tl=1029,fs=1030,Al=1031;var Rl=1033,Oo=33776,Fo=33777,Bo=33778,zo=33779,Cl=35840,Pl=35841,Il=35842,Ll=35843,Dl=36196,Nl=37492,Ul=37496,Ol=37488,Fl=37489,ko=37490,Bl=37491,zl=37808,kl=37809,Hl=37810,Gl=37811,Vl=37812,Wl=37813,Xl=37814,ql=37815,Yl=37816,Zl=37817,$l=37818,Jl=37819,Kl=37820,jl=37821,Ql=36492,tc=36494,ec=36495,nc=36283,ic=36284,Ho=36285,sc=36286;var io=2300,Za=2301,Fa=2302,ih=2303,sh=2400,rh=2401,oh=2402;var Gf=3200;var rc=0,Vf=1,Wi="",ue="srgb",so="srgb-linear",ro="linear",Ne="srgb";var Ba=7680;var Wf=519,Xf=512,qf=513,Yf=514,Fh=515,Zf=516,$f=517,Bh=518,zh=519,kh=35044;var Hh="300 es",$n=2e3,lr=2001;function Hp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Gp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gp.Float16Array=Float16Array);function Vp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jf(){let i=cr("canvas");return i.style.display="block",i}var Eu={},hr=null;function oo(...i){let t="THREE."+i.shift();hr?hr("log",t,...i):console.log(t,...i)}function Kf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ce(...i){i=Kf(i);let t="THREE."+i.shift();if(hr)hr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function le(...i){i=Kf(i);let t="THREE."+i.shift();if(hr)hr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Si(...i){let t=i.join(" ");t in Eu||(Eu[t]=!0,ce(...i))}function jf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Qf={[ka]:ka,[Ga]:Xa,[Va]:Va,[ar]:Wa,[Ha]:Ha,[Xa]:Ga,[qa]:qa,[Wa]:ar},ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wu=1234567,Qr=Math.PI/180,ur=180/Math.PI;function Xi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function Gh(i,t){return(i%t+t)%t}function Wp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Xp(i,t,e){return i!==t?(e-i)/(t-i):0}function to(i,t,e){return(1-e)*i+e*t}function qp(i,t,e,n){return to(i,t,1-Math.exp(-e*n))}function Yp(i,t=1){return t-Math.abs(Gh(i,t*2)-t)}function Zp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $p(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Jp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Kp(i,t){return i+Math.random()*(t-i)}function jp(i){return i*(.5-Math.random())}function Qp(i){i!==void 0&&(wu=i);let t=wu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tm(i){return i*Qr}function em(i){return i*ur}function nm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function im(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Go(i){return Math.pow(2,Math.floor(Math.log2(i)))}function sm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*_,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*_,a*c);break;case"ZYZ":i.set(l*_,l*d,a*h,a*c);break;default:ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Wh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var tn={DEG2RAD:Qr,RAD2DEG:ur,generateUUID:Xi,clamp:xe,euclideanModulo:Gh,mapLinear:Wp,inverseLerp:Xp,lerp:to,damp:qp,pingpong:Yp,smoothstep:Zp,smootherstep:$p,randInt:Jp,randFloat:Kp,randFloatSpread:jp,seededRandom:Qp,degToRad:tm,radToDeg:em,isPowerOfTwo:nm,ceilPowerOfTwo:im,floorPowerOfTwo:Go,setQuaternionFromProperEuler:sm,normalize:Wh,denormalize:Vh},Tt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],_=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==d||h!==_){let p=l*f+c*d+h*_+u*v;p<0&&(f=-f,d=-d,_=-_,v=-v,p=-p);let m=1-a;if(p<.9995){let x=Math.acos(p),w=Math.sin(x);m=Math.sin(m*x)/w,a=Math.sin(a*x)/w,l=l*m+f*a,c=c*m+d*a,h=h*m+_*a,u=u*m+v*a}else{l=l*m+f*a,c=c*m+d*a,h=h*m+_*a,u=u*m+v*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],_=r[o+3];return t[e]=a*_+h*u+l*d-c*f,t[e+1]=l*_+h*f+c*u-a*d,t[e+2]=c*_+h*d+a*f-l*u,t[e+3]=h*_-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"YXZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"ZXY":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"ZYX":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"YZX":this._x=f*h*u+c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u-f*d*_;break;case"XZY":this._x=f*h*u-c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u+f*d*_;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pc.copy(this).projectOnVector(t),this.sub(Pc)}reflect(t){return this.sub(Pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pc=new Q,Tu=new Vn,de=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],_=n[8],v=s[0],p=s[3],m=s[6],x=s[1],w=s[4],S=s[7],I=s[2],E=s[5],g=s[8];return r[0]=o*v+a*x+l*I,r[3]=o*p+a*w+l*E,r[6]=o*m+a*S+l*g,r[1]=c*v+h*x+u*I,r[4]=c*p+h*w+u*E,r[7]=c*m+h*S+u*g,r[2]=f*v+d*x+_*I,r[5]=f*p+d*w+_*E,r[8]=f*m+d*S+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,_=e*u+n*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ic.makeScale(t,e)),this}rotate(t){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ic.makeRotation(-t)),this}translate(t,e){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ic=new de,Au=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rm(){let i={enabled:!0,workingColorSpace:so,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[so]:{primaries:t,whitePoint:n,transfer:ro,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ue},outputColorSpaceConfig:{drawingBufferColorSpace:ue}},[ue]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ue}}}),i}var be=rm();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,$a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hs===void 0&&(Hs=cr("canvas")),Hs.width=t.width,Hs.height=t.height;let s=Hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},om=0,fr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lc(s[o].image)):r.push(Lc(s[o]))}else r=Lc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var am=0,Dc=new Q,Sn=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=dn,o=Ns,a=di,l=Nn,c=i.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Xi(),this.name="",this.source=new fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ch)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fn:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fn:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Ch;Sn.DEFAULT_ANISOTROPY=1;var Be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],_=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(_+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,S=(d+1)/2,I=(m+1)/2,E=(h+f)/4,g=(u+v)/4,b=(_+p)/4;return w>S&&w>I?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=g/n):S>I?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=b/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=g/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-_)*(p-_)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(p-_)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Ja{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ao=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Re=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,_,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,_,v,p)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,_,v,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=_,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),o=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,_=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+_*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=_+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,_=c*h,v=c*u;e[0]=f+v*a,e[4]=_*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-_,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,_=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=_+d*a,e[1]=d+_*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,_=a*h,v=a*u;e[0]=l*h,e[4]=_*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,_=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=_*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+_,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,d=o*c,_=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-_,e[2]=_*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lm,t,cm)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Ki.crossVectors(n,Hn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Ki.crossVectors(n,Hn)),Ki.normalize(),na.crossVectors(Hn,Ki),s[0]=Ki.x,s[4]=na.x,s[8]=Hn.x,s[1]=Ki.y,s[5]=na.y,s[9]=Hn.y,s[2]=Ki.z,s[6]=na.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],_=n[2],v=n[6],p=n[10],m=n[14],x=n[3],w=n[7],S=n[11],I=n[15],E=s[0],g=s[4],b=s[8],L=s[12],M=s[1],C=s[5],B=s[9],U=s[13],F=s[2],q=s[6],ot=s[10],J=s[14],H=s[3],Y=s[7],P=s[11],k=s[15];return r[0]=o*E+a*M+l*F+c*H,r[4]=o*g+a*C+l*q+c*Y,r[8]=o*b+a*B+l*ot+c*P,r[12]=o*L+a*U+l*J+c*k,r[1]=h*E+u*M+f*F+d*H,r[5]=h*g+u*C+f*q+d*Y,r[9]=h*b+u*B+f*ot+d*P,r[13]=h*L+u*U+f*J+d*k,r[2]=_*E+v*M+p*F+m*H,r[6]=_*g+v*C+p*q+m*Y,r[10]=_*b+v*B+p*ot+m*P,r[14]=_*L+v*U+p*J+m*k,r[3]=x*E+w*M+S*F+I*H,r[7]=x*g+w*C+S*q+I*Y,r[11]=x*b+w*B+S*ot+I*P,r[15]=x*L+w*U+S*J+I*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],_=t[3],v=t[7],p=t[11],m=t[15],x=l*d-c*f,w=a*d-c*u,S=a*f-l*u,I=o*d-c*h,E=o*f-l*h,g=o*u-a*h;return e*(v*x-p*w+m*S)-n*(_*x-p*I+m*E)+s*(_*w-v*I+m*g)-r*(_*S-v*E+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],_=t[12],v=t[13],p=t[14],m=t[15],x=e*a-n*o,w=e*l-s*o,S=e*c-r*o,I=n*l-s*a,E=n*c-r*a,g=s*c-r*l,b=h*v-u*_,L=h*p-f*_,M=h*m-d*_,C=u*p-f*v,B=u*m-d*v,U=f*m-d*p,F=x*U-w*B+S*C+I*M-E*L+g*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/F;return t[0]=(a*U-l*B+c*C)*q,t[1]=(s*B-n*U-r*C)*q,t[2]=(v*g-p*E+m*I)*q,t[3]=(f*E-u*g-d*I)*q,t[4]=(l*M-o*U-c*L)*q,t[5]=(e*U-s*M+r*L)*q,t[6]=(p*S-_*g-m*w)*q,t[7]=(h*g-f*S+d*w)*q,t[8]=(o*B-a*M+c*b)*q,t[9]=(n*M-e*B-r*b)*q,t[10]=(_*E-v*S+m*x)*q,t[11]=(u*S-h*E-d*x)*q,t[12]=(a*L-o*C-l*b)*q,t[13]=(e*C-n*L+s*b)*q,t[14]=(v*w-_*I-p*x)*q,t[15]=(h*I-u*w+f*x)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,_=r*u,v=o*h,p=o*u,m=a*u,x=l*c,w=l*h,S=l*u,I=n.x,E=n.y,g=n.z;return s[0]=(1-(v+m))*I,s[1]=(d+S)*I,s[2]=(_-w)*I,s[3]=0,s[4]=(d-S)*E,s[5]=(1-(f+m))*E,s[6]=(p+x)*E,s[7]=0,s[8]=(_+w)*g,s[9]=(p-x)*g,s[10]=(1-(f+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Gs.set(s[0],s[1],s[2]).length(),a=Gs.set(s[4],s[5],s[6]).length(),l=Gs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ii.copy(this);let c=1/o,h=1/a,u=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,e.setFromRotationMatrix(ii),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=$n,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),_,v;if(l)_=r/(o-r),v=o*r/(o-r);else if(a===$n)_=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===lr)_=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=$n,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),_,v;if(l)_=1/(o-r),v=o/(o-r);else if(a===$n)_=-2/(o-r),v=-(o+r)/(o-r);else if(a===lr)_=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Gs=new Q,ii=new Re,lm=new Q(0,0,0),cm=new Q(1,1,1),Ki=new Q,na=new Q,Hn=new Q,Cu=new Re,Pu=new Vn,zi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hm=0,Iu=new Q,Vs=new Vn,Di=new Re,ia=new Q,Gr=new Q,um=new Q,fm=new Vn,Lu=new Q(1,0,0),Du=new Q(0,1,0),Nu=new Q(0,0,1),Uu={type:"added"},dm={type:"removed"},Ws={type:"childadded",child:null},Nc={type:"childremoved",child:null},Uc=!0,Oc=!0,sn=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Q,e=new zi,n=new Vn,s=new Q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new de}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=Uc,this.matrixWorldAutoUpdate=Oc,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(Lu,t)}rotateY(t){return this.rotateOnAxis(Du,t)}rotateZ(t){return this.rotateOnAxis(Nu,t)}translateOnAxis(t,e){return Iu.copy(t).applyQuaternion(this.quaternion),this.position.add(Iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lu,t)}translateY(t){return this.translateOnAxis(Du,t)}translateZ(t){return this.translateOnAxis(Nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ia.copy(t):ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Gr,ia,this.up):Di.lookAt(ia,Gr,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(Di),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dm),Nc.child=t,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,um),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,fm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc=t}};sn.DEFAULT_UP=new Q(0,1,0);var Te=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},pm={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function Fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=Gh(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Fc(o,r,t+1/3),this.g=Fc(o,r,t),this.b=Fc(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=ue){function n(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ue){let n=td[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return be.workingToColorSpace(yn.copy(this),t),Math.round(xe(yn.r*255,0,255))*65536+Math.round(xe(yn.g*255,0,255))*256+Math.round(xe(yn.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(yn.copy(this),e);let n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=ue){be.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,s=yn.b;return t!==ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(Ss),si.s===0&&(si.h=Ss.h),Ss.s===0&&(Ss.h=si.h);let n=to(si.h,Ss.h,e),s=to(si.s,Ss.s,e),r=to(si.l,Ss.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new ae;ae.NAMES=td;var mr=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new Q,Ni=new Q,Bc=new Q,Ui=new Q,Xs=new Q,qs=new Q,Ou=new Q,zc=new Q,kc=new Q,Hc=new Q,Gc=new Be,Vc=new Be,Wc=new Be,gr=class i{constructor(t=new Q,e=new Q,n=new Q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ri.subVectors(s,e),Ni.subVectors(n,e),Bc.subVectors(t,e);let o=ri.dot(ri),a=ri.dot(Ni),l=ri.dot(Bc),c=Ni.dot(Ni),h=Ni.dot(Bc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,_=(o*h-a*l)*f;return r.set(1-d-_,_,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Gc.setScalar(0),Vc.setScalar(0),Wc.setScalar(0),Gc.fromBufferAttribute(t,e),Vc.fromBufferAttribute(t,n),Wc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Gc,r.x),o.addScaledVector(Vc,r.y),o.addScaledVector(Wc,r.z),o}static isFrontFacing(t,e,n,s){return ri.subVectors(n,e),Ni.subVectors(t,e),ri.cross(Ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ri.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Xs.subVectors(s,n),qs.subVectors(r,n),zc.subVectors(t,n);let l=Xs.dot(zc),c=qs.dot(zc);if(l<=0&&c<=0)return e.copy(n);kc.subVectors(t,s);let h=Xs.dot(kc),u=qs.dot(kc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Xs,o);Hc.subVectors(t,r);let d=Xs.dot(Hc),_=qs.dot(Hc);if(_>=0&&d<=_)return e.copy(r);let v=d*c-l*_;if(v<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(qs,a);let p=h*_-d*u;if(p<=0&&u-h>=0&&d-_>=0)return Ou.subVectors(r,s),a=(u-h)/(u-h+(d-_)),e.copy(s).addScaledVector(Ou,a);let m=1/(p+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jn=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Vr),ra.subVectors(this.max,Vr),Ys.subVectors(t.a,Vr),Zs.subVectors(t.b,Vr),$s.subVectors(t.c,Vr),!Xc(mm,Ys,Zs,$s,ra)))return!1;ji.subVectors(Zs,Ys),Qi.subVectors($s,Zs),Ms.subVectors(Ys,$s);let e=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-Ms.z,Ms.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,Ms.z,0,-Ms.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-Ms.y,Ms.x,0];return Xc(e,Ys,Zs,$s,ra)?(oa.crossVectors(ji,Qi),e=[oa.x,oa.y,oa.z],Xc(e,Ys,Zs,$s,ra)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],oi=new Q,sa=new Jn,Ys=new Q,Zs=new Q,$s=new Q,ji=new Q,Qi=new Q,Ms=new Q,Vr=new Q,ra=new Q,oa=new Q,bs=new Q,mm=[1,0,0,0,1,0,0,0,1];function Xc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){bs.fromArray(i,r);let a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=t.dot(bs),c=e.dot(bs),h=n.dot(bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qe=new Q,aa=new Tt,gm=0,Dn=class extends ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kh,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?oc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wh(t,this.array)}};var _r=class extends Dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xr=class extends Dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends Dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},_m=new Jn,Wr=new Q,qc=new Q,Ei=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_m.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);let e=Wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(qc)),this.expandByPoint(Wr.copy(t.center).sub(qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xm=0,Zn=new Re,Yc=new sn,Js=new Q,Gn=new Jn,Xr=new Jn,xi=new Q,la=new Q,ca=new Q,Ae=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hp(t)?xr:_r)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return Yc.lookAt(t),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(la.addVectors(this.boundingBox.min,Gn.min),ca.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(la),this.boundingBox.expandByPoint(ca)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(la.addVectors(Gn.min,Xr.min),ca.addVectors(Gn.max,Xr.max),Gn.expandByPoint(la),Gn.expandByPoint(ca)):(Gn.expandByPoint(Xr.min),Gn.expandByPoint(Xr.max))}Gn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)xi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xi.fromBufferAttribute(a,c),l&&(Js.fromBufferAttribute(t,c),xi.add(Js)),s=Math.max(s,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new Q,l[L]=new Q;let h=new Q,u=new Q,f=new Q,d=new Tt,_=new Tt,v=new Tt,p=new Q,m=new Q;function x(L,M,C){c[L]=c[M]=c[C]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,M),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,L),_.fromBufferAttribute(r,M),v.fromBufferAttribute(r,C),u.sub(h),f.sub(h),_.sub(d),v.sub(d);let B=1/(_.x*v.y-v.x*_.y);isFinite(B)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(f,-_.y).multiplyScalar(B),m.copy(f).multiplyScalar(_.x).addScaledVector(u,-v.x).multiplyScalar(B),a[L].add(p),a[M].add(p),a[C].add(p),l[L].add(m),l[M].add(m),l[C].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,M=w.length;L<M;++L){let C=w[L],B=C.start,U=C.count;for(let F=B,q=Math.min(t.count,B+U);F<q;F+=3)x(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let S=new Q,I=new Q,E=new Q,g=new Q;function b(L){E.fromBufferAttribute(s,L),g.copy(E);let M=a[L];S.copy(M),S.sub(E.multiplyScalar(E.dot(M))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),I.crossVectors(g,M);let B=I.dot(l[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,B)}for(let L=0,M=n.count;L<M;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new Q,r=new Q,o=new Q,a=new Q,l=new Q,c=new Q,h=new Q,u=new Q;if(t)for(let f=0,d=t.count;f<d;f+=3){let _=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xi.fromBufferAttribute(t,e),xi.normalize(),t.setXYZ(e,xi.x,xi.y,xi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,_=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)f[_++]=c[d++]}return new Dn(f,h,u)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},lo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kh,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Tn=new Q,yr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?oc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){oo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Dn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){oo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wh(t,this.data.array)}},Zc=new Q,ym=new Q,vm=new de,An=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zc.subVectors(n,e).cross(ym.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Zc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vm.getNormalMatrix(t),s=this.coplanarPoint(Zc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sm=0,li=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=Ir,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yh,this.blendDst=vh,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new An().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},vr=class extends li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ks,qr=new Q,js=new Q,Qs=new Q,tr=new Tt,Yr=new Tt,ed=new Re,ha=new Q,Zr=new Q,ua=new Q,Bu=new Tt,$c=new Tt,zu=new Tt,co=class extends sn{constructor(t=new vr){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new lo(e,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new yr(n,3,0,!1)),Ks.setAttribute("uv",new yr(n,2,3,!1))}this.geometry=Ks,this.material=t,this.center=new Tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&le('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),ed.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Qs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;fa(ha.set(-.5,-.5,0),Qs,o,js,s,r),fa(Zr.set(.5,-.5,0),Qs,o,js,s,r),fa(ua.set(.5,.5,0),Qs,o,js,s,r),Bu.set(0,0),$c.set(1,0),zu.set(1,1);let a=t.ray.intersectTriangle(ha,Zr,ua,!1,qr);if(a===null&&(fa(Zr.set(-.5,.5,0),Qs,o,js,s,r),$c.set(0,1),a=t.ray.intersectTriangle(ha,ua,Zr,!1,qr),a===null))return;let l=t.ray.origin.distanceTo(qr);l<t.near||l>t.far||e.push({distance:l,point:qr.clone(),uv:gr.getInterpolation(qr,ha,Zr,ua,Bu,$c,zu,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function fa(i,t,e,n,s,r){tr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Yr.x=r*tr.x-s*tr.y,Yr.y=s*tr.x+r*tr.y):Yr.copy(tr),i.copy(t),i.x+=Yr.x,i.y+=Yr.y,i.applyMatrix4(ed)}var Fi=new Q,Jc=new Q,da=new Q,pa=new Q,ki=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jc.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),pa.copy(this.origin).sub(Jc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(da),a=pa.dot(this.direction),l=-pa.dot(da),c=pa.lengthSq(),h=Math.abs(1-o*o),u,f,d,_;if(h>0)if(u=o*l-a,f=o*a-l,_=r*h,u>=0)if(f>=-_)if(f<=_){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-_?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=_?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jc).addScaledVector(da,f),d}intersectSphere(t,e){if(t.radius<0)return null;Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,_=e.x-o.x,v=e.y-o.y,p=e.z-o.z,m=n.x-o.x,x=n.y-o.y,w=n.z-o.z,S=Math.abs(l),I=Math.abs(c),E=Math.abs(h),g,b,L,M,C,B,U,F,q,ot,J,H;if(S>=I&&S>=E?(L=l,B=u,q=_,H=m,l>=0?(g=c,b=h,M=f,C=d,U=v,F=p,ot=x,J=w):(g=h,b=c,M=d,C=f,U=p,F=v,ot=w,J=x)):I>=E?(L=c,B=f,q=v,H=x,c>=0?(g=h,b=l,M=d,C=u,U=p,F=_,ot=w,J=m):(g=l,b=h,M=u,C=d,U=_,F=p,ot=m,J=w)):(L=h,B=d,q=p,H=w,h>=0?(g=l,b=c,M=u,C=f,U=_,F=v,ot=m,J=x):(g=c,b=l,M=f,C=u,U=v,F=_,ot=x,J=m)),L===0)return null;let Y=g/L,P=b/L,k=1/L,W=M-Y*B,it=C-P*B,T=U-Y*q,N=F-P*q,tt=ot-Y*H,ct=J-P*H,at=tt*N-ct*T,ut=W*ct-it*tt,dt=T*it-N*W;if(s){if(at<0||ut<0||dt<0)return null}else if((at<0||ut<0||dt<0)&&(at>0||ut>0||dt>0))return null;let K=at+ut+dt;if(K===0)return null;let nt=k*(at*B+ut*q+dt*H);return(K>0?nt<0:nt>0)?null:this.at(nt/K,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ku=new Re,Es=new ki,ma=new Ei,Hu=new Q,ga=new Q,_a=new Q,xa=new Q,Gu=new Q,Vu=new Q,Wu=new Q,ya=new Tt,va=new Tt,Sa=new Tt,Kc=new Be,Ma=new Be,Xu=new Q,ba=new Q,Ue=class extends sn{constructor(t=new Ae,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ma.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Kc.fromBufferAttribute(o[c],e),a?Ma.addScaledVector(Kc,u):Ma.addScaledVector(Kc.sub(n),u))}n.add(Ma)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(ma.containsPoint(Es.origin)===!1&&(Es.intersectSphere(ma,Hu)===null||Es.origin.distanceToSquared(Hu)>(t.far-t.near)**2))&&(ku.copy(r).invert(),Es.copy(t.ray).applyMatrix4(ku),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=f.length;_<v;_++){let p=f[_],m=o[p.materialIndex],x=Math.max(p.start,d.start),w=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let S=x,I=w;S<I;S+=3){let E=a.getX(S),g=a.getX(S+1),b=a.getX(S+2);s=Ea(this,m,t,n,c,h,u,E,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=_,m=v;p<m;p+=3){let x=a.getX(p),w=a.getX(p+1),S=a.getX(p+2);s=Ea(this,o,t,n,c,h,u,x,w,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,v=f.length;_<v;_++){let p=f[_],m=o[p.materialIndex],x=Math.max(p.start,d.start),w=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let S=x,I=w;S<I;S+=3){let E=S,g=S+1,b=S+2;s=Ea(this,m,t,n,c,h,u,E,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=_,m=v;p<m;p+=3){let x=p,w=p+1,S=p+2;s=Ea(this,o,t,n,c,h,u,x,w,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Mm(i,t,e,n,s,r,o,a){let l;if(t.side===mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===hs,a),l===null)return null;ba.copy(a),ba.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ba);return c<e.near||c>e.far?null:{distance:c,point:ba.clone(),object:i}}function Ea(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ga),i.getVertexAttribute("position",l,_a),i.getVertexAttribute("position",c,xa);let h=Mm(i,t,e,n,ga,_a,xa,Xu);if(h){let u=new Q;gr.getBarycoord(Xu,ga,_a,xa,u),s&&(i.getVertexAttribute("uv",a,ya),i.getVertexAttribute("uv",l,va),i.getVertexAttribute("uv",c,Sa),h.uv=new Tt().addScaledVector(ya,u.x).addScaledVector(va,u.y).addScaledVector(Sa,u.z)),r&&(i.getVertexAttribute("uv1",a,ya),i.getVertexAttribute("uv1",l,va),i.getVertexAttribute("uv1",c,Sa),h.uv1=new Tt().addScaledVector(ya,u.x).addScaledVector(va,u.y).addScaledVector(Sa,u.z)),o&&(i.getVertexAttribute("normal",a,Gu),i.getVertexAttribute("normal",l,Vu),i.getVertexAttribute("normal",c,Wu),h.normal=new Q().addScaledVector(Gu,u.x).addScaledVector(Vu,u.y).addScaledVector(Wu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new Q,materialIndex:0};gr.getNormal(ga,_a,xa,f.normal),h.face=f,h.barycoord=u}return h}var es=class extends Sn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=$e,h=$e,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sr=class extends Dn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},er=new Re,qu=new Re,wa=[],Yu=new Jn,bm=new Re,$r=new Ue,Jr=new Ei,ns=class extends Ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),Yu.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(Yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),Jr.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),qu.multiplyMatrices(n,er),$r.matrixWorld=qu,$r.raycast(t,wa);for(let o=0,a=wa.length;o<a;o++){let l=wa[o];l.instanceId=r,l.object=this,e.push(l)}wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(s*this.count),s,this.count,wl,Rn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new Ei,Em=new Tt(.5,.5),Ta=new Q,is=class{constructor(t=new An,e=new An,n=new An,s=new An,r=new An,o=new An){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],_=r[8],v=r[9],p=r[10],m=r[11],x=r[12],w=r[13],S=r[14],I=r[15];if(s[0].setComponents(c-o,d-h,m-_,I-x).normalize(),s[1].setComponents(c+o,d+h,m+_,I+x).normalize(),s[2].setComponents(c+a,d+u,m+v,I+w).normalize(),s[3].setComponents(c-a,d-u,m-v,I-w).normalize(),n)s[4].setComponents(l,f,p,S).normalize(),s[5].setComponents(c-l,d-f,m-p,I-S).normalize();else if(s[4].setComponents(c-l,d-f,m-p,I-S).normalize(),e===$n)s[5].setComponents(c+l,d+f,m+p,I+S).normalize();else if(e===lr)s[5].setComponents(l,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=Em.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ta.x=s.normal.x>0?t.max.x:t.min.x,Ta.y=s.normal.y>0?t.max.y:t.min.y,Ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zu=new Re,ja=class i{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Zu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new is),n[s].setFromProjectionMatrix(Zu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new is),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Mr=class extends li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Qa=new Q,tl=new Q,$u=new Re,Kr=new ki,Aa=new Ei,jc=new Q,Ju=new Q,el=class extends sn{constructor(t=new Ae,e=new Mr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Qa.fromBufferAttribute(e,s-1),tl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Qa.distanceTo(tl);t.setAttribute("lineDistance",new ne(n,1))}else ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,t.ray.intersectsSphere(Aa)===!1)return;$u.copy(s).invert(),Kr.copy(t.ray).applyMatrix4($u);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let v=d,p=_-1;v<p;v+=c){let m=h.getX(v),x=h.getX(v+1),w=Ra(this,t,Kr,l,m,x,v);w&&e.push(w)}if(this.isLineLoop){let v=h.getX(_-1),p=h.getX(d),m=Ra(this,t,Kr,l,v,p,_-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let v=d,p=_-1;v<p;v+=c){let m=Ra(this,t,Kr,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=Ra(this,t,Kr,l,_-1,d,_-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ra(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Qa.fromBufferAttribute(a,s),tl.fromBufferAttribute(a,r),e.distanceSqToSegment(Qa,tl,jc,Ju)>n)return;jc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(jc);if(!(c<t.near||c>t.far))return{distance:c,point:Ju.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ku=new Q,ju=new Q,ho=class extends el{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ku.fromBufferAttribute(e,s),ju.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ku.distanceTo(ju);t.setAttribute("lineDistance",new ne(n,1))}else ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var br=class extends li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qu=new Re,ah=new ki,Ca=new Ei,Pa=new Q,uo=class extends sn{constructor(t=new Ae,e=new br){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;Qu.copy(s).invert(),ah.copy(t.ray).applyMatrix4(Qu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let _=f,v=d;_<v;_++){let p=c.getX(_);Pa.fromBufferAttribute(u,p),tf(Pa,p,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let _=f,v=d;_<v;_++)Pa.fromBufferAttribute(u,_),tf(Pa,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tf(i,t,e,n,s,r,o){let a=ah.distanceSqToPoint(i);if(a<e){let l=new Q;ah.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fo=class extends Sn{constructor(t=[],e=Vi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pn=class extends Sn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Sn{constructor(t,e,n=ui,s,r,o,a=$e,l=$e,c,h=bi,u=1){if(h!==bi&&h!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},po=class extends Hi{constructor(t,e=ui,n=Vi,s,r,o=$e,a=$e,l,c=bi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mo=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Le=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function _(v,p,m,x,w,S,I,E,g,b,L){let M=S/g,C=I/b,B=S/2,U=I/2,F=E/2,q=g+1,ot=b+1,J=0,H=0,Y=new Q;for(let P=0;P<ot;P++){let k=P*C-U;for(let W=0;W<q;W++){let it=W*M-B;Y[v]=it*x,Y[p]=k*w,Y[m]=F,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[p]=0,Y[m]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(W/g),u.push(1-P/b),J+=1}}for(let P=0;P<b;P++)for(let k=0;k<g;k++){let W=f+k+q*P,it=f+k+q*(P+1),T=f+(k+1)+q*(P+1),N=f+(k+1)+q*P;l.push(W,it,N),l.push(it,T,N),H+=6}a.addGroup(d,H,L),d+=H,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ts=class i extends Ae{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,_=n*2+r,v=s+1,p=new Q,m=new Q;for(let x=0;x<=_;x++){let w=0,S=0,I=0,E=0;if(x<=n){let L=x/n,M=L*Math.PI/2;S=-h-t*Math.cos(M),I=t*Math.sin(M),E=-t*Math.cos(M),w=L*u}else if(x<=n+r){let L=(x-n)/r;S=-h+L*e,I=t,E=0,w=u+L*f}else{let L=(x-n-r)/n,M=L*Math.PI/2;S=h+t*Math.sin(M),I=t*Math.cos(M),E=t*Math.sin(M),w=u+f+L*u}let g=Math.max(0,Math.min(1,w/d)),b=0;x===0?b=-.5/s:x===_&&(b=.5/s);for(let L=0;L<=s;L++){let M=L/s,C=M*Math.PI*2,B=Math.sin(C),U=Math.cos(C);m.x=-I*U,m.y=S,m.z=I*B,a.push(m.x,m.y,m.z),p.set(-I*U,E,I*B),p.normalize(),l.push(p.x,p.y,p.z),c.push(M+b,g)}if(x>0){let L=(x-1)*v;for(let M=0;M<s;M++){let C=L+M,B=L+M+1,U=x*v+M,F=x*v+M+1;o.push(C,B,U),o.push(B,F,U)}}}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ci=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new Q,h=new Tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ee=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],_=0,v=[],p=n/2,m=0;x(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(d,2));function x(){let S=new Q,I=new Q,E=0,g=(e-t)/n;for(let b=0;b<=r;b++){let L=[],M=b/r,C=M*(e-t)+t;for(let B=0;B<=s;B++){let U=B/s,F=U*l+a,q=Math.sin(F),ot=Math.cos(F);I.x=C*q,I.y=-M*n+p,I.z=C*ot,u.push(I.x,I.y,I.z),S.set(q,g,ot).normalize(),f.push(S.x,S.y,S.z),d.push(U,1-M),L.push(_++)}v.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let M=v[L][b],C=v[L+1][b],B=v[L+1][b+1],U=v[L][b+1];(t>0||L!==0)&&(h.push(M,C,U),E+=3),(e>0||L!==r-1)&&(h.push(C,B,U),E+=3)}c.addGroup(m,E,0),m+=E}function w(S){let I=_,E=new Tt,g=new Q,b=0,L=S===!0?t:e,M=S===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),_++;let C=_;for(let B=0;B<=s;B++){let F=B/s*l+a,q=Math.cos(F),ot=Math.sin(F);g.x=L*ot,g.y=p*M,g.z=L*q,u.push(g.x,g.y,g.z),f.push(0,M,0),E.x=q*.5+.5,E.y=ot*.5*M+.5,d.push(E.x,E.y),_++}for(let B=0;B<s;B++){let U=I+B,F=C+B;S===!0?h.push(F,F+1,U):h.push(F+1,F,U),b+=3}c.addGroup(m,b,S===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},go=class i extends Ee{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nl=class i extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let w=new Q,S=new Q,I=new Q;for(let E=0;E<e.length;E+=3)d(e[E+0],w),d(e[E+1],S),d(e[E+2],I),l(w,S,I,x)}function l(x,w,S,I){let E=I+1,g=[];for(let b=0;b<=E;b++){g[b]=[];let L=x.clone().lerp(S,b/E),M=w.clone().lerp(S,b/E),C=E-b;for(let B=0;B<=C;B++)B===0&&b===E?g[b][B]=L:g[b][B]=L.clone().lerp(M,B/C)}for(let b=0;b<E;b++)for(let L=0;L<2*(E-b)-1;L++){let M=Math.floor(L/2);L%2===0?(f(g[b][M+1]),f(g[b+1][M]),f(g[b][M])):(f(g[b][M+1]),f(g[b+1][M+1]),f(g[b+1][M]))}}function c(x){let w=new Q;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(x),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function h(){let x=new Q;for(let w=0;w<r.length;w+=3){x.x=r[w+0],x.y=r[w+1],x.z=r[w+2];let S=p(x)/2/Math.PI+.5,I=m(x)/Math.PI+.5;o.push(S,1-I)}_(),u()}function u(){for(let x=0;x<o.length;x+=6){let w=o[x+0],S=o[x+2],I=o[x+4],E=Math.max(w,S,I),g=Math.min(w,S,I);E>.9&&g<.1&&(w<.2&&(o[x+0]+=1),S<.2&&(o[x+2]+=1),I<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,w){let S=x*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function _(){let x=new Q,w=new Q,S=new Q,I=new Q,E=new Tt,g=new Tt,b=new Tt;for(let L=0,M=0;L<r.length;L+=9,M+=6){x.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),S.set(r[L+6],r[L+7],r[L+8]),E.set(o[M+0],o[M+1]),g.set(o[M+2],o[M+3]),b.set(o[M+4],o[M+5]),I.copy(x).add(w).add(S).divideScalar(3);let C=p(I);v(E,M+0,x,C),v(g,M+2,w,C),v(b,M+4,S,C)}}function v(x,w,S,I){I<0&&x.x===1&&(o[w]=x.x-1),S.x===0&&S.z===0&&(o[w]=I/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Tt:new Q);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Q,s=[],r=[],o=[],a=new Q,l=new Re;for(let d=0;d<=t;d++){let _=d/t;s[d]=this.getTangentAt(_,new Q)}r[0]=new Q,o[0]=new Q;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(xe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,_))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(xe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Er=class extends Xn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},il=class extends Er{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ef=new Q,nf=new Q,Qc=new Xh,th=new Xh,eh=new Xh,wi=class extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Q){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(nf.subVectors(s[0],s[1]).add(s[0]),c=nf);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ef.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ef),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),_<1e-4&&(_=v),p<1e-4&&(p=v),Qc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,_,v,p),th.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,_,v,p),eh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,_,v,p)}else this.curveType==="catmullrom"&&(Qc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),th.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),eh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Qc.calc(l),th.calc(l),eh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function wm(i,t){let e=1-i;return e*e*t}function Tm(i,t){return 2*(1-i)*i*t}function Am(i,t){return i*i*t}function eo(i,t,e,n){return wm(i,t)+Tm(i,e)+Am(i,n)}function Rm(i,t){let e=1-i;return e*e*e*t}function Cm(i,t){let e=1-i;return 3*e*e*i*t}function Pm(i,t){return 3*(1-i)*i*i*t}function Im(i,t){return i*i*i*t}function no(i,t,e,n,s){return Rm(i,t)+Cm(i,e)+Pm(i,n)+Im(i,s)}var _o=class extends Xn{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(t,s.x,r.x,o.x,a.x),no(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sl=class extends Xn{constructor(t=new Q,e=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(t,s.x,r.x,o.x,a.x),no(t,s.y,r.y,o.y,a.y),no(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xo=class extends Xn{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gi=class extends Xn{constructor(t=new Q,e=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends Xn{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(eo(t,s.x,r.x,o.x),eo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends Xn{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(eo(t,s.x,r.x,o.x),eo(t,s.y,r.y,o.y),eo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},As=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(sf(a,l.x,c.x,h.x,u.x),sf(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},rl=Object.freeze({__proto__:null,ArcCurve:il,CatmullRomCurve3:wi,CubicBezierCurve:_o,CubicBezierCurve3:sl,EllipseCurve:Er,LineCurve:xo,LineCurve3:Gi,QuadraticBezierCurve:yo,QuadraticBezierCurve3:vo,SplineCurve:As}),ol=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new rl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},bn=class extends ol{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xo(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new yo(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new _o(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new As(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Er(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ce=class extends bn{constructor(t){super(t),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new bn().fromJSON(s))}return this}};function Lm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=nd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Fm(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=i[f],_=i[f+1];d<a&&(a=d),_<l&&(l=_),d>h&&(h=d),_>u&&(u=_)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return So(r,o,e,a,l,c,0),o}function nd(i,t,e,n,s){let r;if(s===Zm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=rf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=rf(o/n|0,i[o],i[o+1],r);return r&&wr(r,r.next)&&(bo(r),r=r.next),r}function Rs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(wr(e,e.next)||Ze(e.prev,e,e.next)===0)){if(bo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function So(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Gm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Nm(i,n,s,r):Dm(i)){t.push(l.i,i.i,c.i),bo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Um(Rs(i),t),So(i,t,e,n,s,r,2)):o===2&&Om(i,t,e,n,s,r):So(Rs(i),t,e,n,s,r,1);break}}}function Dm(i){let t=i.prev,e=i,n=i.next;if(Ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=f&&_.y>=u&&_.y<=d&&jr(s,a,r,l,o,c,_.x,_.y)&&Ze(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Nm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ze(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),_=Math.min(h,u,f),v=Math.max(a,l,c),p=Math.max(h,u,f),m=lh(d,_,t,e,n),x=lh(v,p,t,e,n),w=i.prevZ,S=i.nextZ;for(;w&&w.z>=m&&S&&S.z<=x;){if(w.x>=d&&w.x<=v&&w.y>=_&&w.y<=p&&w!==s&&w!==o&&jr(a,h,l,u,c,f,w.x,w.y)&&Ze(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=d&&S.x<=v&&S.y>=_&&S.y<=p&&S!==s&&S!==o&&jr(a,h,l,u,c,f,S.x,S.y)&&Ze(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=m;){if(w.x>=d&&w.x<=v&&w.y>=_&&w.y<=p&&w!==s&&w!==o&&jr(a,h,l,u,c,f,w.x,w.y)&&Ze(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=x;){if(S.x>=d&&S.x<=v&&S.y>=_&&S.y<=p&&S!==s&&S!==o&&jr(a,h,l,u,c,f,S.x,S.y)&&Ze(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Um(i,t){let e=i;do{let n=e.prev,s=e.next.next;!wr(n,s)&&sd(n,e,e.next,s)&&Mo(n,s)&&Mo(s,n)&&(t.push(n.i,e.i,s.i),bo(e),bo(e.next),e=i=s),e=e.next}while(e!==i);return Rs(e)}function Om(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xm(o,a)){let l=rd(o,a);o=Rs(o,o.next),l=Rs(l,l.next),So(o,t,e,n,s,r,0),So(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Fm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=nd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Wm(c))}s.sort(Bm);for(let r=0;r<s.length;r++)e=zm(s[r],e);return e}function Bm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function zm(i,t){let e=km(i,t);if(!e)return t;let n=rd(e,i);return Rs(n,n.next),Rs(e,e.next)}function km(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(wr(i,e))return e;do{if(wr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&id(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Mo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Hm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Hm(i,t){return Ze(i.prev,i,t.prev)<0&&Ze(t.next,i,i.next)<0}function Gm(i,t,e,n){let s=i;do s.z===0&&(s.z=lh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vm(s)}function Vm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function lh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Wm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function id(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function jr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&id(i,t,e,n,s,r,o,a)}function Xm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!qm(i,t)&&(Mo(i,t)&&Mo(t,i)&&Ym(i,t)&&(Ze(i.prev,i,t.prev)||Ze(i,t.prev,t))||wr(i,t)&&Ze(i.prev,i,i.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function wr(i,t){return i.x===t.x&&i.y===t.y}function sd(i,t,e,n){let s=La(Ze(i,t,e)),r=La(Ze(i,t,n)),o=La(Ze(e,n,i)),a=La(Ze(e,n,t));return!!(s!==r&&o!==a||s===0&&Ia(i,e,t)||r===0&&Ia(i,n,t)||o===0&&Ia(e,i,n)||a===0&&Ia(e,t,n))}function Ia(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function La(i){return i>0?1:i<0?-1:0}function qm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&sd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Mo(i,t){return Ze(i.prev,i,i.next)<0?Ze(i,t,i.next)>=0&&Ze(i,i.prev,t)>=0:Ze(i,t,i.prev)<0||Ze(i,i.next,t)<0}function Ym(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function rd(i,t){let e=ch(i.i,i.x,i.y),n=ch(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function rf(i,t,e,n){let s=ch(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ch(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var hh=class{static triangulate(t,e,n=2){return Lm(t,e,n)}},Mi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];of(t),af(n,t);let o=t.length;e.forEach(of);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,af(n,e[l]);let a=hh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function of(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function af(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ze=class i extends Ae{constructor(t=new Ce([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:$m,w,S=!1,I,E,g,b;if(m){w=m.getSpacedPoints(h),S=!0,f=!1;let A=m.isCatmullRomCurve3?m.closed:!1;I=m.computeFrenetFrames(h,A),E=new Q,g=new Q,b=new Q}f||(p=0,d=0,_=0,v=0);let L=a.extractPoints(c),M=L.shape,C=L.holes;!Mi.isClockWise(M)&&(M=M.reverse());for(let A=0,O=C.length;A<O;A++){let z=C[A];Mi.isClockWise(z)&&(C[A]=z.reverse())}function U(A){let z=10000000000000001e-36,j=A[0];for(let X=1;X<=A.length;X++){let ht=X%A.length,gt=A[ht],ft=gt.x-j.x,vt=gt.y-j.y,It=ft*ft+vt*vt,Z=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(j.x),Math.abs(j.y)),Xt=z*Z*Z;if(It<=Xt){A.splice(ht,1),X--;continue}j=gt}}U(M),C.forEach(U);let F=C.length,q=M;for(let A=0;A<F;A++){let O=C[A];M=M.concat(O)}function ot(A,O,z){return O||le("ExtrudeGeometry: vec does not exist"),A.clone().addScaledVector(O,z)}let J=M.length;function H(A,O,z){let j,X,ht,gt=A.x-O.x,ft=A.y-O.y,vt=z.x-A.x,It=z.y-A.y,Z=gt*gt+ft*ft,Xt=gt*It-ft*vt;if(Math.abs(Xt)>Number.EPSILON){let Kt=Math.sqrt(Z),he=Math.sqrt(vt*vt+It*It),Nt=O.x-ft/Kt,Me=O.y+gt/Kt,se=z.x-It/he,ie=z.y+vt/he,V=((se-Nt)*It-(ie-Me)*vt)/(gt*It-ft*vt);j=Nt+gt*V-A.x,X=Me+ft*V-A.y;let R=j*j+X*X;if(R<=2)return new Tt(j,X);ht=Math.sqrt(R/2)}else{let Kt=!1;gt>Number.EPSILON?vt>Number.EPSILON&&(Kt=!0):gt<-Number.EPSILON?vt<-Number.EPSILON&&(Kt=!0):Math.sign(ft)===Math.sign(It)&&(Kt=!0),Kt?(j=-ft,X=gt,ht=Math.sqrt(Z)):(j=gt,X=ft,ht=Math.sqrt(Z/2))}return new Tt(j/ht,X/ht)}let Y=[];for(let A=0,O=q.length,z=O-1,j=A+1;A<O;A++,z++,j++)z===O&&(z=0),j===O&&(j=0),Y[A]=H(q[A],q[z],q[j]);let P=[],k,W=Y.concat();for(let A=0,O=F;A<O;A++){let z=C[A];k=[];for(let j=0,X=z.length,ht=X-1,gt=j+1;j<X;j++,ht++,gt++)ht===X&&(ht=0),gt===X&&(gt=0),k[j]=H(z[j],z[ht],z[gt]);P.push(k),W=W.concat(k)}let it;if(p===0)it=Mi.triangulateShape(q,C);else{let A=[],O=[];for(let z=0;z<p;z++){let j=z/p,X=d*Math.cos(j*Math.PI/2),ht=_*Math.sin(j*Math.PI/2)+v;for(let gt=0,ft=q.length;gt<ft;gt++){let vt=ot(q[gt],Y[gt],ht);ut(vt.x,vt.y,-X),j===0&&A.push(vt)}for(let gt=0,ft=F;gt<ft;gt++){let vt=C[gt];k=P[gt];let It=[];for(let Z=0,Xt=vt.length;Z<Xt;Z++){let Kt=ot(vt[Z],k[Z],ht);ut(Kt.x,Kt.y,-X),j===0&&It.push(Kt)}j===0&&O.push(It)}}it=Mi.triangulateShape(A,O)}let T=it.length,N=_+v;for(let A=0;A<J;A++){let O=f?ot(M[A],W[A],N):M[A];S?(g.copy(I.normals[0]).multiplyScalar(O.x),E.copy(I.binormals[0]).multiplyScalar(O.y),b.copy(w[0]).add(g).add(E),ut(b.x,b.y,b.z)):ut(O.x,O.y,0)}for(let A=1;A<=h;A++)for(let O=0;O<J;O++){let z=f?ot(M[O],W[O],N):M[O];S?(g.copy(I.normals[A]).multiplyScalar(z.x),E.copy(I.binormals[A]).multiplyScalar(z.y),b.copy(w[A]).add(g).add(E),ut(b.x,b.y,b.z)):ut(z.x,z.y,u/h*A)}for(let A=p-1;A>=0;A--){let O=A/p,z=d*Math.cos(O*Math.PI/2),j=_*Math.sin(O*Math.PI/2)+v;for(let X=0,ht=q.length;X<ht;X++){let gt=ot(q[X],Y[X],j);ut(gt.x,gt.y,u+z)}for(let X=0,ht=C.length;X<ht;X++){let gt=C[X];k=P[X];for(let ft=0,vt=gt.length;ft<vt;ft++){let It=ot(gt[ft],k[ft],j);S?ut(It.x,It.y+w[h-1].y,w[h-1].x+z):ut(It.x,It.y,u+z)}}}tt(),ct();function tt(){let A=s.length/3;if(f){let O=0,z=J*O;for(let j=0;j<T;j++){let X=it[j];dt(X[2]+z,X[1]+z,X[0]+z)}O=h+p*2,z=J*O;for(let j=0;j<T;j++){let X=it[j];dt(X[0]+z,X[1]+z,X[2]+z)}}else{for(let O=0;O<T;O++){let z=it[O];dt(z[2],z[1],z[0])}for(let O=0;O<T;O++){let z=it[O];dt(z[0]+J*h,z[1]+J*h,z[2]+J*h)}}n.addGroup(A,s.length/3-A,0)}function ct(){let A=s.length/3,O=0;at(q,O),O+=q.length;for(let z=0,j=C.length;z<j;z++){let X=C[z];at(X,O),O+=X.length}n.addGroup(A,s.length/3-A,1)}function at(A,O){let z=A.length;for(;--z>=0;){let j=z,X=z-1;X<0&&(X=A.length-1);for(let ht=0,gt=h+p*2;ht<gt;ht++){let ft=J*ht,vt=J*(ht+1),It=O+j+ft,Z=O+X+ft,Xt=O+X+vt,Kt=O+j+vt;K(It,Z,Xt,Kt)}}}function ut(A,O,z){l.push(A),l.push(O),l.push(z)}function dt(A,O,z){nt(A),nt(O),nt(z);let j=s.length/3,X=x.generateTopUV(n,s,j-3,j-2,j-1);G(X[0]),G(X[1]),G(X[2])}function K(A,O,z,j){nt(A),nt(O),nt(j),nt(O),nt(z),nt(j);let X=s.length/3,ht=x.generateSideWallUV(n,s,X-6,X-3,X-2,X-1);G(ht[0]),G(ht[1]),G(ht[3]),G(ht[1]),G(ht[2]),G(ht[3])}function nt(A){s.push(l[A*3+0]),s.push(l[A*3+1]),s.push(l[A*3+2])}function G(A){r.push(A.x),r.push(A.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Jm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new rl[s.type]().fromJSON(s)),new i(n,t.options)}},$m={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Tt(r,o),new Tt(a,l),new Tt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],_=t[s*3+2],v=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Tt(o,1-l),new Tt(c,1-u),new Tt(f,1-_),new Tt(v,1-m)]:[new Tt(a,1-l),new Tt(h,1-u),new Tt(d,1-_),new Tt(p,1-m)]}};function Jm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Cs=class i extends nl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ps=class i extends Ae{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=xe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new Q,f=new Tt,d=new Q,_=new Q,v=new Q,p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-p,d.z=m*0,_.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(_)}for(let x=0;x<=e;x++){let w=n+x*h*s,S=Math.sin(w),I=Math.cos(w);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*S,u.y=t[E].y,u.z=t[E].x*I,o.push(u.x,u.y,u.z),f.x=x/e,f.y=E/(t.length-1),a.push(f.x,f.y);let g=l[3*E+0]*S,b=l[3*E+1],L=l[3*E+0]*I;c.push(g,b,L)}}for(let x=0;x<e;x++)for(let w=0;w<t.length-1;w++){let S=w+x*t.length,I=S,E=S+t.length,g=S+t.length+1,b=S+1;r.push(I,E,b),r.push(g,b,E)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ve=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],_=[],v=[],p=[];for(let m=0;m<h;m++){let x=m*f-o;for(let w=0;w<c;w++){let S=w*u-r;_.push(S,-x,0),v.push(0,0,1),p.push(w/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let w=x+c*m,S=x+c*(m+1),I=x+1+c*(m+1),E=x+1+c*m;d.push(w,S,E),d.push(S,I,E)}this.setIndex(d),this.setAttribute("position",new ne(_,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var hi=class i extends Ae{constructor(t=new Ce([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,_=f.holes;Mi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=_.length;p<m;p++){let x=_[p];Mi.isClockWise(x)===!0&&(_[p]=x.reverse())}let v=Mi.triangulateShape(d,_);for(let p=0,m=_.length;p<m;p++){let x=_[p];d=d.concat(x)}for(let p=0,m=d.length;p<m;p++){let x=d[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,m=v.length;p<m;p++){let x=v[p],w=x[0]+u,S=x[1]+u,I=x[2]+u;n.push(w,S,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Km(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Km(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Fe=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new Q,f=new Q,d=[],_=[],v=[],p=[];for(let m=0;m<=n;m++){let x=[],w=m/n,S=o+w*a,I=t*Math.cos(S),E=Math.sqrt(t*t-I*I),g=0;m===0&&o===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let L=b/e,M=s+L*r;u.x=-E*Math.cos(M),u.y=I,u.z=E*Math.sin(M),_.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(L+g,1-w),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let w=h[m][x+1],S=h[m][x],I=h[m+1][x],E=h[m+1][x+1];(m!==0||o>0)&&d.push(w,S,E),(m!==n-1||l<Math.PI)&&d.push(S,I,E)}this.setIndex(d),this.setAttribute("position",new ne(_,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var je=class i extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new Q,d=new Q,_=new Q;for(let v=0;v<=n;v++){let p=o+v/n*a;for(let m=0;m<=s;m++){let x=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(x),d.y=(t+e*Math.cos(p))*Math.sin(x),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),_.subVectors(d,f).normalize(),h.push(_.x,_.y,_.z),u.push(m/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let m=(s+1)*v+p-1,x=(s+1)*(v-1)+p-1,w=(s+1)*(v-1)+p,S=(s+1)*v+p;l.push(m,x,S),l.push(x,w,S)}this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var qn=class i extends Ae{constructor(t=new vo(new Q(-1,-1,0),new Q(-1,1,0),new Q(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Q,l=new Q,c=new Tt,h=new Q,u=[],f=[],d=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(d,2));function v(){for(let w=0;w<e;w++)p(w);p(r===!1?e:0),x(),m()}function p(w){h=t.getPointAt(w/e,h);let S=o.normals[w],I=o.binormals[w];for(let E=0;E<=s;E++){let g=E/s*Math.PI*2,b=Math.sin(g),L=-Math.cos(g);l.x=L*S.x+b*I.x,l.y=L*S.y+b*I.y,l.z=L*S.z+b*I.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=e;w++)for(let S=1;S<=s;S++){let I=(s+1)*(w-1)+(S-1),E=(s+1)*w+(S-1),g=(s+1)*w+S,b=(s+1)*(w-1)+S;_.push(I,E,b),_.push(E,g,b)}}function x(){for(let w=0;w<=e;w++)for(let S=0;S<=s;S++)c.x=w/e,c.y=S/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new rl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(lf(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(lf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function En(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let s in n)t[s]=n[s]}return t}function lf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var od={clone:Os,merge:En},Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new de().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},al=class extends Kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ge=class extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ll=class extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function nr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Da(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hl=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sh,endingEnd:sh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rh:r=t,a=2*e-n;break;case oh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rh:o=t,l=2*n-e;break;case oh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-e)/(s-e),v=_*_,p=v*_,m=-f*p+2*f*v-f*_,x=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*_+1,w=(-1-d)*p+(1.5+d)*v+.5*_,S=d*p-d*v;for(let I=0;I!==a;++I)r[I]=m*o[h+I]+x*o[c+I]+w*o[l+I]+S*o[u+I];return r}},ul=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},fl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dl=class extends ss{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let _=(n-e)/(s-e),v=1-_;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*_;return r}let f=a*2,d=t-1;for(let _=0;_!==a;++_){let v=o[c+_],p=o[l+_],m=d*f+_*2,x=u[m],w=u[m+1],S=t*f+_*2,I=h[S],E=h[S+1],g=n0(n,e,x,I,s);r[_]=ad(g,v,w,E,p)}return r}};function ad(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function e0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function n0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=ad(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=e0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=nr(e,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:nr(t.times,Array),values:nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Da(t.settings)&&(n.settings={inTangents:nr(t.settings.inTangents,Array),outTangents:nr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new dl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case io:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case Fa:e=this.InterpolantFactoryMethodSmooth;break;case ih:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Fa;case this.InterpolantFactoryMethodBezier:return ih}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Da(this.settings)&&(cf(this.settings.inTangents,t),cf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Da(this.settings)&&(hf(this.settings.inTangents,t),hf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(le("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(le("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){le("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){le("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Vp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){le("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let _=0;_!==n;++_){let v=e[u+_];if(v!==e[f+_]||v!==e[d+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function hf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Za;var rs=class extends Yn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=io;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};pl.prototype.ValueTypeName="color";var ml=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};ml.prototype.ValueTypeName="number";var gl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Eo=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}};Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Yn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=io;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};_l.prototype.ValueTypeName="vector";var za={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(uf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!uf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function uf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var xl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],_=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ld=new xl,Tr=class{constructor(t){this.manager=t!==void 0?t:ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Tr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ir=new WeakMap,yl=class extends Tr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=za.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=ir.get(o);u===void 0&&(u=[],ir.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=cr("img");function l(){h(),e&&e(this);let u=ir.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}ir.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),za.remove(`image:${t}`);let f=ir.get(this)||[];for(let d=0;d<f.length;d++){let _=f[d];_.onError&&_.onError(u)}ir.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),za.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var wo=class extends Tr{constructor(t){super(t)}load(t,e,n,s){let r=new Sn,o=new yl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ar=class extends sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},To=class extends Ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},nh=new Re,ff=new Q,df=new Q,Ao=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ff.setFromMatrixPosition(t.matrixWorld),e.position.copy(ff),df.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(df),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){nh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(nh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===lr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(nh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Na=new Q,Ua=new Vn,yi=new Q,Ro=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Na,Ua,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Na,Ua,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ts=new Q,pf=new Tt,mf=new Tt,vn=class extends Ro{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,pf,mf),e.subVectors(mf,pf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var uh=class extends Ao{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},Co=class extends Ar{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Po=class extends Ro{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fh=class extends Ao{constructor(){super(new Po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rr=class extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new fh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var sr=-90,rr=1,Cr=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(sr,rr,t,e);s.layers=this.layers,this.add(s);let r=new vn(sr,rr,t,e);r.layers=this.layers,this.add(r);let o=new vn(sr,rr,t,e);o.layers=this.layers,this.add(o);let a=new vn(sr,rr,t,e);a.layers=this.layers,this.add(a);let l=new vn(sr,rr,t,e);l.layers=this.layers,this.add(l);let c=new vn(sr,rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},vl=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yh="\\[\\]\\.:\\/",i0=new RegExp("["+Yh+"]","g"),Zh="[^"+Yh+"]",s0="[^"+Yh.replace("\\.","")+"]",r0=/((?:WC+[\/:])*)/.source.replace("WC",Zh),o0=/(WCOD+)?/.source.replace("WCOD",s0),a0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),l0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),c0=new RegExp("^"+r0+o0+a0+l0+"$"),h0=["material","materials","bones","map"],Oa=["__proto__","constructor","prototype"],dh=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(i0,"")}static parseTrackName(t){let e=c0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);h0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(Oa.includes(n)||Oa.includes(e.objectIndex)||Oa.includes(s)||Oa.includes(r)){le("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;le("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){le("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=dh;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uv=new Float32Array(1);var gf=new Re,Io=class{constructor(t,e,n=0,s=1/0){this.ray=new ki(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):le("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gf),this}intersectObject(t,e=!0,n=[]){return ph(t,this,n,e),n.sort(_f),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ph(t[s],this,n,e);return n.sort(_f),n}};function _f(i,t){return i.distance-t.distance}function ph(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ph(r[o],t,e,!0)}}var as=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(xe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var mh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Lo=class extends ai{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function $h(i,t,e,n){let s=u0(n);switch(e){case Uh:return i*t;case wl:return i*t/s.components*s.byteLength;case Tl:return i*t/s.components*s.byteLength;case fs:return i*t*2/s.components*s.byteLength;case Al:return i*t*2/s.components*s.byteLength;case Oh:return i*t*3/s.components*s.byteLength;case di:return i*t*4/s.components*s.byteLength;case Rl:return i*t*4/s.components*s.byteLength;case Oo:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:case Ll:return Math.max(i,16)*Math.max(t,8)/4;case Cl:case Il:return Math.max(i,8)*Math.max(t,8)/2;case Dl:case Nl:case Ol:case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ul:case ko:case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ql:case tc:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nc:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ho:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function u0(i){switch(i){case Nn:case Ih:return{byteLength:1,components:1};case Lr:case Lh:case fi:return{byteLength:2,components:1};case bl:case El:return{byteLength:2,components:4};case ui:case Ml:case Rn:return{byteLength:4,components:1};case Dh:case Nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Pd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function g0(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let _=1;_<f.length;_++){let v=f[d],p=f[_];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,f[d]=p)}f.length=d+1;for(let _=0,v=f.length;_<v;_++){let p=f[_];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var _0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x0=`#ifdef USE_ALPHAHASH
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
#endif`,y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b0=`#ifdef USE_AOMAP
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
#endif`,E0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w0=`#ifdef USE_BATCHING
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
#endif`,T0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,H0=`vec3 transformedNormal = objectNormal;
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
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ig=`#ifdef USE_GRADIENTMAP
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
}`,sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ag=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lg=`#ifdef USE_ANISOTROPY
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
#endif`,cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dg=`PhysicalMaterial material;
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
#endif`,pg=`uniform sampler2D dfgLUT;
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
}`,mg=`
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tg=`#if defined( USE_POINTS_UV )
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
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`#ifdef USE_MORPHTARGETS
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
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zg=`#ifdef USE_NORMALMAP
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
#endif`,kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
}`,__=`uniform sampler2D t2D;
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
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y_=`uniform float backgroundBlurriness;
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
}`,S_=`uniform samplerCube tCube;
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
}`,b_=`#if DEPTH_PACKING == 3200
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
}`,E_=`#define DISTANCE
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
}`,w_=`#define DISTANCE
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
}`,A_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`uniform float scale;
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
}`,z_=`#define PHONG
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
}`,k_=`#define STANDARD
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
}`,Z_=`uniform float rotation;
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
}`,$_=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:_0,alphahash_pars_fragment:x0,alphamap_fragment:y0,alphamap_pars_fragment:v0,alphatest_fragment:S0,alphatest_pars_fragment:M0,aomap_fragment:b0,aomap_pars_fragment:E0,batching_pars_vertex:w0,batching_vertex:T0,begin_vertex:A0,beginnormal_vertex:R0,bsdfs:C0,iridescence_fragment:P0,bumpmap_pars_fragment:I0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:N0,clipping_planes_vertex:U0,color_fragment:O0,color_pars_fragment:F0,color_pars_vertex:B0,color_vertex:z0,common:k0,defaultnormal_vertex:H0,displacementmap_pars_vertex:G0,displacementmap_vertex:V0,emissivemap_fragment:W0,emissivemap_pars_fragment:X0,colorspace_fragment:q0,colorspace_pars_fragment:Y0,envmap_fragment:Z0,envmap_common_pars_fragment:$0,envmap_pars_fragment:J0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:lg,envmap_vertex:j0,fog_vertex:Q0,fog_pars_vertex:tg,fog_fragment:eg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:sg,lights_lambert_fragment:rg,lights_lambert_pars_fragment:og,lights_pars_begin:ag,lights_toon_fragment:cg,lights_toon_pars_fragment:hg,lights_phong_fragment:ug,lights_phong_pars_fragment:fg,lights_physical_fragment:dg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:_g,lightprobes_pars_fragment:xg,logdepthbuf_fragment:yg,logdepthbuf_pars_fragment:vg,logdepthbuf_pars_vertex:Sg,logdepthbuf_vertex:Mg,map_fragment:bg,map_pars_fragment:Eg,map_particle_fragment:wg,map_particle_pars_fragment:Tg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Rg,morphinstance_vertex:Cg,morphcolor_vertex:Pg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Lg,morphtarget_vertex:Dg,normal_fragment_begin:Ng,normal_fragment_maps:Ug,normal_pars_fragment:Og,normal_pars_vertex:Fg,normal_vertex:Bg,normalmap_pars_fragment:zg,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:Hg,clearcoat_pars_fragment:Gg,iridescence_pars_fragment:Vg,opaque_fragment:Wg,packing:Xg,premultiplied_alpha_fragment:qg,project_vertex:Yg,dithering_fragment:Zg,dithering_pars_fragment:$g,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:jg,shadowmap_pars_vertex:Qg,shadowmap_vertex:t_,shadowmask_pars_fragment:e_,skinbase_vertex:n_,skinning_pars_vertex:i_,skinning_vertex:s_,skinnormal_vertex:r_,specularmap_fragment:o_,specularmap_pars_fragment:a_,tonemapping_fragment:l_,tonemapping_pars_fragment:c_,transmission_fragment:h_,transmission_pars_fragment:u_,uv_pars_fragment:f_,uv_pars_vertex:d_,uv_vertex:p_,worldpos_vertex:m_,background_vert:g_,background_frag:__,backgroundCube_vert:x_,backgroundCube_frag:y_,cube_vert:v_,cube_frag:S_,depth_vert:M_,depth_frag:b_,distance_vert:E_,distance_frag:w_,equirect_vert:T_,equirect_frag:A_,linedashed_vert:R_,linedashed_frag:C_,meshbasic_vert:P_,meshbasic_frag:I_,meshlambert_vert:L_,meshlambert_frag:D_,meshmatcap_vert:N_,meshmatcap_frag:U_,meshnormal_vert:O_,meshnormal_frag:F_,meshphong_vert:B_,meshphong_frag:z_,meshphysical_vert:k_,meshphysical_frag:H_,meshtoon_vert:G_,meshtoon_frag:V_,points_vert:W_,points_frag:X_,shadow_vert:q_,shadow_frag:Y_,sprite_vert:Z_,sprite_frag:$_},Xo=class extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Le(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Ls});r.uniforms.tEquirect.value=e;let o=new Ue(s,r),a=e.minFilter;return e.minFilter===Ns&&(e.minFilter=dn),new Cr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},cc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new Ue(new Le(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Vi||t.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hc(i,t,e){return new Xo(i,{minFilter:Ns,generateMipmaps:t,type:fi,colorSpace:so,depthBuffer:e})}function Nr(i,t,e){return new Kn({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:mn,blending:Ls,depthTest:!1,depthWrite:!1})}function cd(i){return Nr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hd(i){return Nr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var J_=256,ud=256,K_=512,jh=class{constructor(t){this._cubeMapGenerator=new cc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Go(6/r),16),J_),a=Math.min(2*o,ud),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=hc(o,!1,!1),n.texture.minFilter=dn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=j_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Vi||t.mapping===us?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Go(s),ud),K_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function j_(){return Nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Jt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Ci={basic:{uniforms:En([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:En([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:En([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:En([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:En([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new ae(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:En([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:En([Jt.points,Jt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:En([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:En([Jt.common,Jt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:En([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:En([Jt.sprite,Jt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:En([Jt.common,Jt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:En([Jt.lights,Jt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Ci.physical={uniforms:En([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var ac={r:0,b:0,g:0},Q_=new Re,Id=new de;Id.set(-1,0,0,0,1,0,0,0,1);function tx(i,t,e,n,s,r){let o=new ae(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,_=null;function v(I){let E=I.isScene===!0?I.background:null;if(E&&E.isTexture){let g=E.mapping;(g===Vi||g===us||g===No||g===Uo)&&I.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(I):E=t.get(E)}return E}function p(I){let E=I.background,g=d.get(I);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(I,g));let b=I.backgroundBlurriness;if(g.texture!==E||g.version!==E.pmremVersion||g.blurriness!==b){let L=E.image;if(!(L&&(E.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;_===null&&(_=new jh(i)),g.renderTarget=_.fromTexture(E,b,g.renderTarget),g.texture!==E&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),E.addEventListener("dispose",g.onTextureDispose),g.texture=E),g.version=E.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function m(I){let E=!1,g=v(I);g===null?w(o,a):g&&g.isColor&&(w(g,1),E=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(I,E){let g=v(E);g&&g.isCubeTexture?(c===void 0&&(c=new Ue(new Le(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:Os(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(E.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Id),c.material.toneMapped=be.getTransfer(g.colorSpace)!==Ne,(h!==g||u!==g.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ue(new Ve(2,2),new Kn({name:"BackgroundMaterial",uniforms:Os(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=be.getTransfer(g.colorSpace)!==Ne,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function w(I,E){I.getRGB(ac,qh(i)),e.buffers.color.setClear(ac.r,ac.g,ac.b,E,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(I,E=1){o.set(I),a=E,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(I){a=I,w(o,a)},render:m,addToRenderList:x,dispose:S}}function ex(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(C,B,U,F,q){let ot=!1,J=u(C,F,U,B);r!==J&&(r=J,c(r.object)),ot=d(C,F,U,q),ot&&_(C,F,U,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(ot||o)&&(o=!1,S(C,B,U,F),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,B,U,F){let q=F.wireframe===!0,ot=n[B.id];ot===void 0&&(ot={},n[B.id]=ot);let J=C.isInstancedMesh===!0?C.id:0,H=ot[J];H===void 0&&(H={},ot[J]=H);let Y=H[U.id];Y===void 0&&(Y={},H[U.id]=Y);let P=Y[q];return P===void 0&&(P=f(l()),Y[q]=P),P}function f(C){let B=[],U=[],F=[];for(let q=0;q<e;q++)B[q]=0,U[q]=0,F[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:F,object:C,attributes:{},index:null}}function d(C,B,U,F){let q=r.attributes,ot=B.attributes,J=0,H=U.getAttributes();for(let Y in H)if(H[Y].location>=0){let k=q[Y],W=ot[Y];if(W===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),k===void 0||k.attribute!==W||W&&k.data!==W.data)return!0;J++}return r.attributesNum!==J||r.index!==F}function _(C,B,U,F){let q={},ot=B.attributes,J=0,H=U.getAttributes();for(let Y in H)if(H[Y].location>=0){let k=ot[Y];k===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(k=C.instanceColor));let W={};W.attribute=k,k&&k.data&&(W.data=k.data),q[Y]=W,J++}r.attributes=q,r.attributesNum=J,r.index=F}function v(){let C=r.newAttributes;for(let B=0,U=C.length;B<U;B++)C[B]=0}function p(C){m(C,0)}function m(C,B){let U=r.newAttributes,F=r.enabledAttributes,q=r.attributeDivisors;U[C]=1,F[C]===0&&(i.enableVertexAttribArray(C),F[C]=1),q[C]!==B&&(i.vertexAttribDivisor(C,B),q[C]=B)}function x(){let C=r.newAttributes,B=r.enabledAttributes;for(let U=0,F=B.length;U<F;U++)B[U]!==C[U]&&(i.disableVertexAttribArray(U),B[U]=0)}function w(C,B,U,F,q,ot,J){J===!0?i.vertexAttribIPointer(C,B,U,q,ot):i.vertexAttribPointer(C,B,U,F,q,ot)}function S(C,B,U,F){v();let q=F.attributes,ot=U.getAttributes(),J=B.defaultAttributeValues;for(let H in ot){let Y=ot[H];if(Y.location>=0){let P=q[H];if(P===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(P=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(P=C.instanceColor)),P!==void 0){let k=P.normalized,W=P.itemSize,it=t.get(P);if(it===void 0)continue;let T=it.buffer,N=it.type,tt=it.bytesPerElement,ct=N===i.INT||N===i.UNSIGNED_INT||P.gpuType===Ml;if(P.isInterleavedBufferAttribute){let at=P.data,ut=at.isInterleavedBuffer===!0?at.stride:at.itemSize,dt=P.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let K=0;K<Y.locationSize;K++)m(Y.location+K,at.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let K=0;K<Y.locationSize;K++)p(Y.location+K);i.bindBuffer(i.ARRAY_BUFFER,T);for(let K=0;K<Y.locationSize;K++)w(Y.location+K,W/Y.locationSize,N,k,ut*tt,(dt+W/Y.locationSize*K)*tt,ct)}else{if(P.isInstancedBufferAttribute){for(let at=0;at<Y.locationSize;at++)m(Y.location+at,P.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let at=0;at<Y.locationSize;at++)p(Y.location+at);i.bindBuffer(i.ARRAY_BUFFER,T);for(let at=0;at<Y.locationSize;at++)w(Y.location+at,W/Y.locationSize,N,k,W*tt,W/Y.locationSize*at*tt,ct)}}else if(J!==void 0){let k=J[H];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(Y.location,k);break;case 3:i.vertexAttrib3fv(Y.location,k);break;case 4:i.vertexAttrib4fv(Y.location,k);break;default:i.vertexAttrib1fv(Y.location,k)}}}}x()}function I(){L();for(let C in n){let B=n[C];for(let U in B){let F=B[U];for(let q in F){let ot=F[q];for(let J in ot)h(ot[J].object),delete ot[J];delete F[q]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;let B=n[C.id];for(let U in B){let F=B[U];for(let q in F){let ot=F[q];for(let J in ot)h(ot[J].object),delete ot[J];delete F[q]}}delete n[C.id]}function g(C){for(let B in n){let U=n[B];for(let F in U){let q=U[F];if(q[C.id]===void 0)continue;let ot=q[C.id];for(let J in ot)h(ot[J].object),delete ot[J];delete q[C.id]}}}function b(C){for(let B in n){let U=n[B],F=C.isInstancedMesh===!0?C.id:0,q=U[F];if(q!==void 0){for(let ot in q){let J=q[ot];for(let H in J)h(J[H].object),delete J[H];delete q[ot]}delete U[F],Object.keys(U).length===0&&delete n[B]}}}function L(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function nx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ix(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==di&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let b=g===fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Nn&&g!==Rn&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:S,maxSamples:I,samples:E}}function sx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new An,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let _=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,w=x*4,S=m.clippingState||null;l.value=S,S=h(_,f,w,d);for(let I=0;I!==w;++I)S[I]=e[I];m.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,_){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,_!==!0||p===null){let m=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,S=d;w!==v;++w,S+=4)o.copy(u[w]).applyMatrix4(x,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var fd=256,rx=3,ox=20,Ld=256,Dd=16,ax=3,lx=new Q,cx=new ae,uc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=lx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(cx));let p=new Cr(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=_,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(fd,Go(t))}_fromTexture(t,e){t.mapping===Vi||t.mapping===us?this._setSize(t.image.length===0?fd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hc(t,!1,!1),n=Math.log2(t)-rx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hx(),this._integrationMaterial=ux());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Dd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ax)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Ld*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function hx(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ld}u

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
	`)}function ux(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dd}},`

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
	`)}function fx(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ox}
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
	`)}function dx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===No||d===Uo)if(t.has(f)){let _=t.get(f).texture;return a(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let v=new Xo(_.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,_=d===No||d===Uo,v=d===Vi||d===us;if(_||v){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new uc(i)),p=_?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let x=f.image;return _&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new uc(i)),p=_?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===No?f.mapping=Vi:d===Uo&&(f.mapping=us),f}function l(f){let d=0,_=6;for(let v=0;v<_;v++)f[v]!==void 0&&d++;return d===_}function c(f){let d=f.target;d.removeEventListener("dispose",c);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function px(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Si("WebGLRenderer: "+n+" extension not supported."),s}}}function mx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let v=r.get(_);v&&(t.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(_){let v=_.attributes;for(let p in v)t.update(v[p],i.ARRAY_BUFFER)}function u(_){let v=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let x=v!==null?v.count:p.count-1,w=p.count>=65535?xr:_r,S=new w(Math.ceil(x/3)*6,1),I=S.array;if(v!==null){let g=v.array;m=v.version;for(let b=0,L=0;b<x;b+=3){let M=g[b+0],C=g[b+1],B=g[b+2];I[L++]=M,I[L++]=C,I[L++]=C,I[L++]=B,I[L++]=B,I[L++]=M}}else{m=p.version;for(let g=0,b=0;g<x;g+=3){let L=g+0,M=g+1,C=g+2;I[b++]=L,I[b++]=M,I[b++]=M,I[b++]=C,I[b++]=C,I[b++]=L}}S.version=m;let E=r.get(_);E&&t.remove(E),r.set(_,S)}function f(_){let v=r.get(_);if(v){let p=_.index;p!==null&&v.version<p.version&&u(_)}else u(_);return r.get(_)}function d(){for(let _ in s){let v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function gx(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let p=0;p<d;p++)v+=f[p];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _x(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:le("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xx(i,t,e){let n=new WeakMap,s=new Be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let L=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],w=0;d===!0&&(w=1),_===!0&&(w=2),v===!0&&(w=3);let S=a.attributes.position.count*w,I=1;S>t.maxTextureSize&&(I=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*I*4*u),g=new ao(E,S,I,u);g.type=Rn,g.needsUpdate=!0;let b=w*4;for(let M=0;M<u;M++){let C=p[M],B=m[M],U=x[M],F=S*I*4*M;for(let q=0;q<C.count;q++){let ot=q*b;d===!0&&(s.fromBufferAttribute(C,q),E[F+ot+0]=s.x,E[F+ot+1]=s.y,E[F+ot+2]=s.z,E[F+ot+3]=0),_===!0&&(s.fromBufferAttribute(B,q),E[F+ot+4]=s.x,E[F+ot+5]=s.y,E[F+ot+6]=s.z,E[F+ot+7]=0),v===!0&&(s.fromBufferAttribute(U,q),E[F+ot+8]=s.x,E[F+ot+9]=s.y,E[F+ot+10]=s.z,E[F+ot+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:g,size:new Tt(S,I)},n.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let _=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function yx(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var vx={[Mh]:"LINEAR_TONE_MAPPING",[bh]:"REINHARD_TONE_MAPPING",[Eh]:"CINEON_TONE_MAPPING",[wh]:"ACES_FILMIC_TONE_MAPPING",[Ah]:"AGX_TONE_MAPPING",[Rh]:"NEUTRAL_TONE_MAPPING",[Th]:"CUSTOM_TONE_MAPPING"};function Sx(i,t,e,n,s,r){let o=new Wn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ae;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let u=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ue(h,u),d=new Po(-1,1,1,-1,0,1),_=null,v=null,p=!1,m,x=null,w=[],S=!1,I=performance.now();this.setSize=function(E,g){o.setSize(E,g),a!==null&&a.setSize(E,g),l!==null&&l.setSize(E,g);for(let b=0;b<w.length;b++){let L=w[b];L.setSize&&L.setSize(E,g)}},this.setEffects=function(E){w=E,S=w.length>0&&w[0].isRenderPass===!0;let g=o.width,b=o.height;w.length>0&&a===null&&(a=new Wn(g,b,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new Wn(g,b,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&w.some(M=>M.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new Hi(g,b),r===!0&&(c.format=Ai,c.type=Us)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let M=0;M<w.length;M++){let C=w[M];C.setSize&&C.setSize(g,b),L&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,g){if(p||E.toneMapping===Ti&&w.length===0)return!1;if(x=g,g!==null){let b=g.width,L=g.height;(o.width!==b||o.height!==L)&&this.setSize(b,L)}return S===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=Ti,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=m,p=!0;let g=performance.now(),b=(g-I)/1e3;I=g;let L=o,M=a;for(let C=0;C<w.length;C++){let B=w[C];B.enabled!==!1&&(B.render(E,M,L,b),B.needsSwap!==!1&&(L=M,M=M===a?l:a))}if(_!==E.outputColorSpace||v!==E.toneMapping){_=E.outputColorSpace,v=E.toneMapping,u.defines={},be.getTransfer(_)===Ne&&(u.defines.SRGB_TRANSFER="");let C=vx[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,E.setRenderTarget(x),E.render(f,d),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Nd=new Sn,Ud=new Hi(1,1),Od=new po(1),Fd=new ao,Bd=new Ka,zd=new fo,dd=[],pd=[],md=new Float32Array(16),gd=new Float32Array(9),_d=new Float32Array(4);function Ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=dd[s];if(r===void 0&&(r=new Float32Array(s),dd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function dc(i,t){let e=pd[t];e===void 0&&(e=new Int32Array(t),pd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function Tx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;_d.set(n),i.uniformMatrix2fv(this.addr,!1,_d),on(e,n)}}function Ax(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;gd.set(n),i.uniformMatrix3fv(this.addr,!1,gd),on(e,n)}}function Rx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;md.set(n),i.uniformMatrix4fv(this.addr,!1,md),on(e,n)}}function Cx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function Dx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function Ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function pc(i){return i.version===0&&(i.compareFunction=zh,i.needsUpdate=!0),i}function Fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=pc(Ud):r=Nd,e.setTexture2D(t||r,s)}function Bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bd,s)}function zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=pc(Od):r=zd,e.setTextureCube(t||r,s)}function kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fd,s)}function Hx(i){switch(i){case 5126:return Mx;case 35664:return bx;case 35665:return Ex;case 35666:return wx;case 35674:return Tx;case 35675:return Ax;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Px;case 35668:case 35672:return Ix;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Nx;case 36295:return Ux;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return kx}}function Gx(i,t){i.uniform1fv(this.addr,t)}function Vx(i,t){let e=Ur(t,this.size,2);i.uniform2fv(this.addr,e)}function Wx(i,t){let e=Ur(t,this.size,3);i.uniform3fv(this.addr,e)}function Xx(i,t){let e=Ur(t,this.size,4);i.uniform4fv(this.addr,e)}function qx(i,t){let e=Ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Yx(i,t){let e=Ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Zx(i,t){let e=Ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $x(i,t){i.uniform1iv(this.addr,t)}function Jx(i,t){i.uniform2iv(this.addr,t)}function Kx(i,t){i.uniform3iv(this.addr,t)}function jx(i,t){i.uniform4iv(this.addr,t)}function Qx(i,t){i.uniform1uiv(this.addr,t)}function ty(i,t){i.uniform2uiv(this.addr,t)}function ey(i,t){i.uniform3uiv(this.addr,t)}function ny(i,t){i.uniform4uiv(this.addr,t)}function iy(i,t,e){let n=this.cache,s=t.length,r=dc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=pc(Ud):o=Nd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function sy(i,t,e){let n=this.cache,s=t.length,r=dc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bd,r[o])}function ry(i,t,e){let n=this.cache,s=t.length,r=dc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=pc(Od):o=zd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function oy(i,t,e){let n=this.cache,s=t.length,r=dc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fd,r[o])}function ay(i){switch(i){case 5126:return Gx;case 35664:return Vx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return Yx;case 35676:return Zx;case 5124:case 35670:return $x;case 35667:case 35671:return Jx;case 35668:case 35672:return Kx;case 35669:case 35673:return jx;case 5125:return Qx;case 36294:return ty;case 36295:return ey;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return oy}}var Qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Hx(e.type)}},tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ay(e.type)}},eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Jh=/(\w+)(\])?(\[|\.)?/g;function xd(i,t){i.seq.push(t),i.map[t.id]=t}function ly(i,t,e){let n=i.name,s=n.length;for(Jh.lastIndex=0;;){let r=Jh.exec(n),o=Jh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){xd(e,c===void 0?new Qh(a,i,t):new tu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new eu(a),xd(e,u)),e=u}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);ly(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function yd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var cy=37297,hy=0;function uy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var vd=new de;function fy(i){be._getMatrix(vd,be.workingColorSpace,i);let t=`mat3( ${vd.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case ro:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+uy(i.getShaderSource(t),a)}else return r}function dy(i,t){let e=fy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var py={[Mh]:"Linear",[bh]:"Reinhard",[Eh]:"Cineon",[wh]:"ACESFilmic",[Ah]:"AgX",[Rh]:"Neutral",[Th]:"Custom"};function my(i,t){let e=py[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lc=new Q;function gy(){be.getLuminanceCoefficients(lc);let i=lc.x.toFixed(4),t=lc.y.toFixed(4),e=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _y(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function xy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Wo(i){return i!==""}function Md(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vy=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(i){return i.replace(vy,Sy)}function Sy(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nu(e)}var My=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ed(i){return i.replace(My,by)}function by(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ey={[Is]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function wy(i){return Ey[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ty={[us]:"ENVMAP_MODE_REFRACTION"};function Ay(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ty[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ry={[Sh]:"ENVMAP_BLENDING_MULTIPLY",[zf]:"ENVMAP_BLENDING_MIX",[kf]:"ENVMAP_BLENDING_ADD"};function Cy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ry[i.combine]||"ENVMAP_BLENDING_NONE"}function Py(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=wy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ay(e),u=Cy(e),f=_y(e),d=xy(r),_=s.createProgram(),v,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wo).join(`
`),p.length>0&&(p+=`
`)):(v=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),p=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?fe.tonemapping_pars_fragment:"",e.toneMapping!==Ti?my("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,dy("linearToOutputTexel",e.outputColorSpace),gy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wo).join(`
`)),o=nu(o),o=Md(o,e),o=bd(o,e),a=nu(a),a=Md(a,e),a=bd(a,e),o=Ed(o),a=Ed(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+v+o,w=m+p+a,S=yd(s,s.VERTEX_SHADER,x),I=yd(s,s.FRAGMENT_SHADER,w);s.attachShader(_,S),s.attachShader(_,I),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(M){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(I)||"",F=C.trim(),q=B.trim(),ot=U.trim(),J=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,I);else{let Y=Sd(s,S,"vertex"),P=Sd(s,I,"fragment");le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+F+`
`+Y+`
`+P)}else F!==""?ce("WebGLProgram: Program Info Log:",F):(q===""||ot==="")&&(H=!1);H&&(M.diagnostics={runnable:J,programLog:F,vertexShader:{log:q,prefix:v},fragmentShader:{log:ot,prefix:p}})}s.deleteShader(S),s.deleteShader(I),g=new Dr(s,_),b=yy(s,_)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,cy)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hy++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=I,this}var Iy=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new su(t),e.set(t,n)),n}},su=class{constructor(t){this.id=Iy++,this.code=t,this.usedTimes=0}};function Ly(i){return i===fs||i===ko||i===Ho}function Dy(i,t,e,n,s,r){let o=new dr,a=new iu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,b,L,M,C,B){let U=M.fog,F=C.geometry,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?M.environment:null,ot=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,J=t.get(g.envMap||q,ot),H=f[g.type],Y=n.precision;g.precision!==null&&(Y=n.getMaxPrecision(g.precision),Y!==g.precision&&ce("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead."));let P=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,k=P!==void 0?P.length:0,W=0;F.morphAttributes.position!==void 0&&(W=1),F.morphAttributes.normal!==void 0&&(W=2),F.morphAttributes.color!==void 0&&(W=3);let it,T,N,tt;if(H){let Zt=Ci[H];it=Zt.vertexShader,T=Zt.fragmentShader}else{it=g.vertexShader,T=g.fragmentShader;let Zt=a.getVertexShaderStage(g),me=a.getFragmentShaderStage(g);a.update(g,Zt,me),N=Zt.id,tt=me.id}let ct=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),ut=C.isInstancedMesh===!0,dt=C.isBatchedMesh===!0,K=!!g.map,nt=!!g.matcap,G=!!J,A=G&&J.isPMREMTexture===!0,O=!!g.aoMap,z=!!g.lightMap,j=!!g.bumpMap&&g.wireframe===!1,X=!!g.normalMap,ht=!!g.displacementMap,gt=!!g.emissiveMap,ft=!!g.metalnessMap,vt=!!g.roughnessMap,It=g.anisotropy>0,Z=g.clearcoat>0,Xt=g.diffuseRoughness>0,Kt=g.dispersion>0,he=g.retroreflectivity>0,Nt=g.iridescence>0,Me=g.sheen>0,se=g.transmission>0,ie=It&&!!g.anisotropyMap,V=Z&&!!g.clearcoatMap,R=Z&&!!g.clearcoatNormalMap,mt=Z&&!!g.clearcoatRoughnessMap,Dt=Xt&&!!g.diffuseRoughnessMap,wt=Nt&&!!g.iridescenceMap,Bt=Nt&&!!g.iridescenceThicknessMap,zt=Me&&!!g.sheenColorMap,bt=Me&&!!g.sheenRoughnessMap,At=!!g.specularMap,Ht=!!g.specularColorMap,Qt=!!g.specularIntensityMap,st=se&&!!g.transmissionMap,Et=se&&!!g.thicknessMap,Pt=!!g.gradientMap,kt=!!g.alphaMap,Ut=g.alphaTest>0,qt=!!g.alphaHash,re=!!g.extensions,Ot=Ti;g.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let pe=A?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,te={shaderID:H,shaderType:g.type,shaderName:g.name,vertexShader:it,fragmentShader:T,defines:g.defines,customVertexShaderID:N,customFragmentShaderID:tt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:dt,batchingColor:dt&&C._colorsTexture!==null,instancing:ut,instancingColor:ut&&C.instanceColor!==null,instancingMorph:ut&&C.morphTexture!==null,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:K,matcap:nt,envMap:G,envMapMode:G&&J.mapping,envMapPMREM:A,envMapMaxLod:A?pe.length-1:null,envMapSize:A?pe[0].width:null,aoMap:O,lightMap:z,bumpMap:j,normalMap:X,displacementMap:ht,emissiveMap:gt,normalMapObjectSpace:X&&g.normalMapType===Vf,normalMapTangentSpace:X&&g.normalMapType===rc,packedNormalMap:X&&g.normalMapType===rc&&Ly(g.normalMap.format),metalnessMap:ft,roughnessMap:vt,anisotropy:It,anisotropyMap:ie,clearcoat:Z,clearcoatMap:V,clearcoatNormalMap:R,clearcoatRoughnessMap:mt,diffuseRoughness:Xt,diffuseRoughnessMap:Dt,dispersion:Kt,retroreflection:he,iridescence:Nt,iridescenceMap:wt,iridescenceThicknessMap:Bt,sheen:Me,sheenColorMap:zt,sheenRoughnessMap:bt,specularMap:At,specularColorMap:Ht,specularIntensityMap:Qt,transmission:se,transmissionMap:st,thicknessMap:Et,gradientMap:Pt,opaque:g.transparent===!1&&g.blending===Ir&&g.alphaToCoverage===!1,alphaMap:kt,alphaTest:Ut,alphaHash:qt,combine:g.combine,mapUv:K&&d(g.map.channel),aoMapUv:O&&d(g.aoMap.channel),lightMapUv:z&&d(g.lightMap.channel),bumpMapUv:j&&d(g.bumpMap.channel),normalMapUv:X&&d(g.normalMap.channel),displacementMapUv:ht&&d(g.displacementMap.channel),emissiveMapUv:gt&&d(g.emissiveMap.channel),metalnessMapUv:ft&&d(g.metalnessMap.channel),roughnessMapUv:vt&&d(g.roughnessMap.channel),anisotropyMapUv:ie&&d(g.anisotropyMap.channel),clearcoatMapUv:V&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Dt&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:wt&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:bt&&d(g.sheenRoughnessMap.channel),specularMapUv:At&&d(g.specularMap.channel),specularColorMapUv:Ht&&d(g.specularColorMap.channel),specularIntensityMapUv:Qt&&d(g.specularIntensityMap.channel),transmissionMapUv:st&&d(g.transmissionMap.channel),thicknessMapUv:Et&&d(g.thicknessMap.channel),alphaMapUv:kt&&d(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(X||It),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(K||kt),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&X===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:at,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:W,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Zt=>Zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:K&&g.map.isVideoTexture===!0&&be.getTransfer(g.map.colorSpace)===Ne,decodeVideoTextureEmissive:gt&&g.emissiveMap.isVideoTexture===!0&&be.getTransfer(g.emissiveMap.colorSpace)===Ne,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ye,flipSided:g.side===mn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:re&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&g.extensions.multiDraw===!0||dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function v(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)b.push(L),b.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(p(b,g),m(b,g)),b.push(g.customProgramCacheKey),b.join()}function p(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function m(g,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function x(g){let b=f[g.type],L;if(b){let M=Ci[b];L=od.clone(M.uniforms)}else L=g.uniforms;return L}function w(g,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new Py(i,b,g,s),c.push(L),h.set(b,L)),L}function S(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function I(g){a.remove(g)}function E(){a.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:x,acquireProgram:w,releaseProgram:S,releaseShaderCache:I,programs:c,dispose:E}}function Ny(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Uy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Td(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ad(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,_,v,p,m){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:d,material:_,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:m},i[t]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=_,x.materialVariant=o(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=p,x.group=m),t++,x}function l(f,d,_,v,p,m,x){x.reversedDepth===!0&&(p=-p);let w=a(f,d,_,v,p,m);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):e.push(w)}function c(f,d,_,v,p,m){let x=a(f,d,_,v,p,m);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,d){e.length>1&&e.sort(f||Uy),n.length>1&&n.sort(d||Td),s.length>1&&s.sort(d||Td)}function u(){for(let f=t,d=i.length;f<d;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Oy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ad,i.set(n,[o])):s>=r.length?(o=new Ad,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Q,color:new ae};break;case"SpotLight":e={position:new Q,direction:new Q,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[t.id]=e,e}}}function By(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zy=0;function ky(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hy(i){let t=new Fy,e=By(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Q,r=new Re,o=new Re;function a(c){let h=0,u=0,f=0,d=0,_=0,v=0,p=0,m=0,x=0,w=0,S=0,I=0,E=0,g=0,b=0,L=0;c.sort(ky);for(let C=0,B=c.length;C<B;C++){let U=c[C],F=U.color,q=U.intensity,ot=U.distance,J=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===fs?J=U.shadow.map.texture:J=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=F.r*q,u+=F.g*q,f+=F.b*q;else if(U.isSunLight){let H=t.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,P=e.get(U);P.shadowIntensity=Y.intensity,P.shadowBias=Y.bias,P.shadowNormalBias=Y.normalBias,P.shadowRadius=Y.radius,P.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[_]=P,n.sunShadowMap[_]=J;let k=Y.getViewportCount();for(let W=0;W<k;W++)n.sunShadowMatrix[v+W]=Y.getMatrix(W),n.sunShadowCascade[v+W]=Y._cascadeData[W];v+=k,_++}n.sun[d]=H,d++}else if(U.isDirectionalLight){let H=t.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,P=e.get(U);P.shadowIntensity=Y.intensity,P.shadowBias=Y.bias,P.shadowNormalBias=Y.normalBias,P.shadowRadius=Y.radius,P.shadowMapSize=Y.mapSize,n.directionalShadow[p]=P,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=U.shadow.matrix,I++}n.directional[p]=H,p++}else if(U.isSpotLight){let H=t.get(U);H.position.setFromMatrixPosition(U.matrixWorld),H.color.copy(F).multiplyScalar(q),H.distance=ot,H.coneCos=Math.cos(U.angle),H.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),H.decay=U.decay,n.spot[x]=H;let Y=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,Y.updateMatrices(U),U.castShadow&&L++),n.spotLightMatrix[x]=Y.matrix,U.castShadow){let P=e.get(U);P.shadowIntensity=Y.intensity,P.shadowBias=Y.bias,P.shadowNormalBias=Y.normalBias,P.shadowRadius=Y.radius,P.shadowMapSize=Y.mapSize,n.spotShadow[x]=P,n.spotShadowMap[x]=J,g++}x++}else if(U.isRectAreaLight){let H=t.get(U);H.color.copy(F).multiplyScalar(q),H.halfWidth.set(U.width*.5,0,0),H.halfHeight.set(0,U.height*.5,0),n.rectArea[w]=H,w++}else if(U.isPointLight){let H=t.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),H.distance=U.distance,H.decay=U.decay,U.castShadow){let Y=U.shadow,P=e.get(U);P.shadowIntensity=Y.intensity,P.shadowBias=Y.bias,P.shadowNormalBias=Y.normalBias,P.shadowRadius=Y.radius,P.shadowMapSize=Y.mapSize,P.shadowCameraNear=Y.camera.near,P.shadowCameraFar=Y.camera.far,n.pointShadow[m]=P,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=U.shadow.matrix,E++}n.point[m]=H,m++}else if(U.isHemisphereLight){let H=t.get(U);H.skyColor.copy(U.color).multiplyScalar(q),H.groundColor.copy(U.groundColor).multiplyScalar(q),n.hemi[S]=H,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Jt.LTC_FLOAT_1,n.rectAreaLTC2=Jt.LTC_FLOAT_2):(n.rectAreaLTC1=Jt.LTC_HALF_1,n.rectAreaLTC2=Jt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let M=n.hash;(M.sunLength!==d||M.directionalLength!==p||M.pointLength!==m||M.spotLength!==x||M.rectAreaLength!==w||M.hemiLength!==S||M.numSunShadows!==_||M.numDirectionalShadows!==I||M.numPointShadows!==E||M.numSpotShadows!==g||M.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=p,n.spot.length=x,n.rectArea.length=w,n.point.length=m,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,M.sunLength=d,M.directionalLength=p,M.pointLength=m,M.spotLength=x,M.rectAreaLength=w,M.hemiLength=S,M.numSunShadows=_,M.numDirectionalShadows=I,M.numPointShadows=E,M.numSpotShadows=g,M.numSpotMaps=b,n.version=zy++)}function l(c,h){let u=0,f=0,d=0,_=0,v=0,p=0,m=h.matrixWorldInverse;for(let x=0,w=c.length;x<w;x++){let S=c[x];if(S.isSunLight){let I=n.sun[u];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let I=n.directional[f];I.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),f++}else if(S.isSpotLight){let I=n.spot[_];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),_++}else if(S.isRectAreaLight){let I=n.rectArea[v];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),I.halfWidth.set(S.width*.5,0,0),I.halfHeight.set(0,S.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let I=n.point[d];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let I=n.hemi[p];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function Rd(i){let t=new Hy(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Gy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Rd(i),t.set(s,[a])):r>=o.length?(a=new Rd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wy=`uniform sampler2D shadow_pass;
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
}`,Xy=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],qy=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],Cd=new Re,Vo=new Q,Kh=new Q;function Yy(i,t,e){let n=new is,s=new Tt,r=new Tt,o=new Be,a=new ll,l=new cl,c={},h=e.maxTextureSize,u={[hs]:mn,[mn]:hs,[ye]:ye},f=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:Vy,fragmentShader:Wy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new Ae;_.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ue(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Is;let m=this.type;this.render=function(E,g,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===vf&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Is);let L=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ls),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=m!==this.type;U&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(q=>q.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,q=E.length;F<q;F++){let ot=E[F],J=ot.shadow;if(J===void 0){ce("WebGLShadowMap:",ot,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let H=J.getFrameExtents();s.multiply(H),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,J.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=Y,J.map===null||U===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Pr){if(ot.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Wn(s.x,s.y,{format:fs,type:fi,minFilter:dn,magFilter:dn,generateMipmaps:!1}),J.map.texture.name=ot.name+".shadowMap",J.map.depthTexture=new Hi(s.x,s.y,Rn),J.map.depthTexture.name=ot.name+".shadowMapDepth",J.map.depthTexture.format=bi,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=$e,J.map.depthTexture.magFilter=$e}else ot.isPointLight?(J.map=new Xo(s.x),J.map.depthTexture=new po(s.x,ui)):(J.map=new Wn(s.x,s.y),J.map.depthTexture=new Hi(s.x,s.y,ui)),J.map.depthTexture.name=ot.name+".shadowMap",J.map.depthTexture.format=bi,this.type===Is?(J.map.depthTexture.compareFunction=Y?Bh:Fh,J.map.depthTexture.minFilter=dn,J.map.depthTexture.magFilter=dn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=$e,J.map.depthTexture.magFilter=$e);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let P=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();ot.isPointLight!==!0&&J.updateMatrices(ot,b);let k=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:b.layers;for(let W=0;W<P;W++){let it=J.getCamera(W);if(ot.isPointLight){let T=J.camera,N=J.matrix,tt=ot.distance||T.far;tt!==T.far&&(T.far=tt,T.updateProjectionMatrix()),Vo.setFromMatrixPosition(ot.matrixWorld),T.position.copy(Vo),Kh.copy(T.position),Kh.add(Xy[W]),T.up.copy(qy[W]),T.lookAt(Kh),T.updateMatrixWorld(),N.makeTranslation(-Vo.x,-Vo.y,-Vo.z),Cd.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Cd,T.coordinateSystem,T.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,W),i.clear();else{W===0&&(i.setRenderTarget(J.map),i.clear());let T=J.getViewport(W);o.set(r.x*T.x,r.y*T.y,r.x*T.z,r.y*T.w),B.viewport(o)}n=J.getFrustum(W),S(g,b,it,ot,k,this.type)}J.isPointLightShadow!==!0&&this.type===Pr&&x(J,b),J.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(L,M,C)};function x(E,g){let b=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Wn(s.x,s.y,{format:fs,type:fi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,b,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,b,d,v,null)}function w(E,g,b,L){let M=null,C=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)M=C;else if(M=b.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=M.uuid,U=g.uuid,F=c[B];F===void 0&&(F={},c[B]=F);let q=F[U];q===void 0&&(q=M.clone(),F[U]=q,g.addEventListener("dispose",I)),M=q}if(M.visible=g.visible,M.wireframe=g.wireframe,L===Pr?M.side=g.shadowSide!==null?g.shadowSide:g.side:M.side=g.shadowSide!==null?g.shadowSide:u[g.side],M.alphaMap=g.alphaMap,M.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,M.map=g.map,M.clipShadows=g.clipShadows,M.clippingPlanes=g.clippingPlanes,M.clipIntersection=g.clipIntersection,M.displacementMap=g.displacementMap,M.displacementScale=g.displacementScale,M.displacementBias=g.displacementBias,M.wireframeLinewidth=g.wireframeLinewidth,M.linewidth=g.linewidth,b.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let B=i.properties.get(M);B.light=b}return M}function S(E,g,b,L,M,C){if(E.visible===!1)return;if(E.layers.test(M)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===Pr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let F=t.update(E),q=E.material;if(Array.isArray(q)){let ot=F.groups;for(let J=0,H=ot.length;J<H;J++){let Y=ot[J],P=q[Y.materialIndex];if(P&&P.visible){let k=w(E,P,L,C);E.onBeforeShadow(i,E,g,b,F,k,Y),i.renderBufferDirect(b,null,F,k,E,Y),E.onAfterShadow(i,E,g,b,F,k,Y)}}}else if(q.visible){let ot=w(E,q,L,C);E.onBeforeShadow(i,E,g,b,F,ot,null),i.renderBufferDirect(b,null,F,ot,E,null),E.onAfterShadow(i,E,g,b,F,ot,null)}}let U=E.children;for(let F=0,q=U.length;F<q;F++)S(U[F],g,b,L,M,C)}function I(E){E.target.removeEventListener("dispose",I);for(let b in c){let L=c[b],M=E.target.uuid;M in L&&(L[M].dispose(),delete L[M])}}}function Zy(i,t){function e(){let st=!1,Et=new Be,Pt=null,kt=new Be(0,0,0,0);return{setMask:function(Ut){Pt!==Ut&&!st&&(i.colorMask(Ut,Ut,Ut,Ut),Pt=Ut)},setLocked:function(Ut){st=Ut},setClear:function(Ut,qt,re,Ot,pe){pe===!0&&(Ut*=Ot,qt*=Ot,re*=Ot),Et.set(Ut,qt,re,Ot),kt.equals(Et)===!1&&(i.clearColor(Ut,qt,re,Ot),kt.copy(Et))},reset:function(){st=!1,Pt=null,kt.set(-1,0,0,0)}}}function n(){let st=!1,Et=!1,Pt=null,kt=null,Ut=null;return{setReversed:function(qt){if(Et!==qt){let re=t.get("EXT_clip_control");qt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),Et=qt;let Ot=Ut;Ut=null,this.setClear(Ot)}},getReversed:function(){return Et},setTest:function(qt){qt?at(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(qt){Pt!==qt&&!st&&(i.depthMask(qt),Pt=qt)},setFunc:function(qt){if(Et&&(qt=Qf[qt]),kt!==qt){switch(qt){case ka:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Ga:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case Va:i.depthFunc(i.EQUAL);break;case Wa:i.depthFunc(i.GEQUAL);break;case Xa:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}kt=qt}},setLocked:function(qt){st=qt},setClear:function(qt){Ut!==qt&&(Ut=qt,Et&&(qt=1-qt),i.clearDepth(qt))},reset:function(){st=!1,Pt=null,kt=null,Ut=null,Et=!1}}}function s(){let st=!1,Et=null,Pt=null,kt=null,Ut=null,qt=null,re=null,Ot=null,pe=null;return{setTest:function(te){st||(te?at(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(te){Et!==te&&!st&&(i.stencilMask(te),Et=te)},setFunc:function(te,Zt,me){(Pt!==te||kt!==Zt||Ut!==me)&&(i.stencilFunc(te,Zt,me),Pt=te,kt=Zt,Ut=me)},setOp:function(te,Zt,me){(qt!==te||re!==Zt||Ot!==me)&&(i.stencilOp(te,Zt,me),qt=te,re=Zt,Ot=me)},setLocked:function(te){st=te},setClear:function(te){pe!==te&&(i.clearStencil(te),pe=te)},reset:function(){st=!1,Et=null,Pt=null,kt=null,Ut=null,qt=null,re=null,Ot=null,pe=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,_=[],v=null,p=!1,m=null,x=null,w=null,S=null,I=null,E=null,g=null,b=new ae(0,0,0),L=0,M=!1,C=null,B=null,U=null,F=null,q=null,ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,H=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(Y)[1]),J=H>=1):Y.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),J=H>=2);let P=null,k={},W=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),T=new Be().fromArray(W),N=new Be().fromArray(it);function tt(st,Et,Pt,kt){let Ut=new Uint8Array(4),qt=i.createTexture();i.bindTexture(st,qt),i.texParameteri(st,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(st,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let re=0;re<Pt;re++)st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,kt,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(Et+re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return qt}let ct={};ct[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(i.DEPTH_TEST),o.setFunc(ar),X(!1),ht(gh),at(i.CULL_FACE),z(Ls);function at(st){h[st]!==!0&&(i.enable(st),h[st]=!0)}function ut(st){h[st]!==!1&&(i.disable(st),h[st]=!1)}function dt(st,Et){return st===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Et&&f[i.READ_FRAMEBUFFER]===Et?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Et),f[i.DRAW_FRAMEBUFFER]=Et,f[i.READ_FRAMEBUFFER]=Et,!0):f[st]===Et?!1:(i.bindFramebuffer(st,Et),f[st]=Et,!0)}function K(st){return st===i.FRAMEBUFFER&&(st=i.DRAW_FRAMEBUFFER),f[st]||null}function nt(st,Et){let Pt=_,kt=!1;if(st){Pt=d.get(Et),Pt===void 0&&(Pt=[],d.set(Et,Pt));let Ut=st.textures;if(Pt.length!==Ut.length||Pt[0]!==i.COLOR_ATTACHMENT0){for(let qt=0,re=Ut.length;qt<re;qt++)Pt[qt]=i.COLOR_ATTACHMENT0+qt;Pt.length=Ut.length,kt=!0}}else Pt[0]!==i.BACK&&(Pt[0]=i.BACK,kt=!0);kt&&i.drawBuffers(Pt)}function G(st){return v!==st?(i.useProgram(st),v=st,!0):!1}let A={[Ds]:i.FUNC_ADD,[Mf]:i.FUNC_SUBTRACT,[bf]:i.FUNC_REVERSE_SUBTRACT};A[Ef]=i.MIN,A[wf]=i.MAX;let O={[Tf]:i.ZERO,[Af]:i.ONE,[Rf]:i.SRC_COLOR,[yh]:i.SRC_ALPHA,[Nf]:i.SRC_ALPHA_SATURATE,[Lf]:i.DST_COLOR,[Pf]:i.DST_ALPHA,[Cf]:i.ONE_MINUS_SRC_COLOR,[vh]:i.ONE_MINUS_SRC_ALPHA,[Df]:i.ONE_MINUS_DST_COLOR,[If]:i.ONE_MINUS_DST_ALPHA,[Uf]:i.CONSTANT_COLOR,[Of]:i.ONE_MINUS_CONSTANT_COLOR,[Ff]:i.CONSTANT_ALPHA,[Bf]:i.ONE_MINUS_CONSTANT_ALPHA};function z(st,Et,Pt,kt,Ut,qt,re,Ot,pe,te){if(st===Ls){p===!0&&(ut(i.BLEND),p=!1);return}if(p===!1&&(at(i.BLEND),p=!0),st!==Sf){if(st!==m||te!==M){if((x!==Ds||I!==Ds)&&(i.blendEquation(i.FUNC_ADD),x=Ds,I=Ds),te)switch(st){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Do:i.blendFunc(i.ONE,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:le("WebGLState: Invalid blending: ",st);break}else switch(st){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Do:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _h:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",st);break}w=null,S=null,E=null,g=null,b.set(0,0,0),L=0,m=st,M=te}return}Ut=Ut||Et,qt=qt||Pt,re=re||kt,(Et!==x||Ut!==I)&&(i.blendEquationSeparate(A[Et],A[Ut]),x=Et,I=Ut),(Pt!==w||kt!==S||qt!==E||re!==g)&&(i.blendFuncSeparate(O[Pt],O[kt],O[qt],O[re]),w=Pt,S=kt,E=qt,g=re),(Ot.equals(b)===!1||pe!==L)&&(i.blendColor(Ot.r,Ot.g,Ot.b,pe),b.copy(Ot),L=pe),m=st,M=!1}function j(st,Et){st.side===ye?ut(i.CULL_FACE):at(i.CULL_FACE);let Pt=st.side===mn;Et&&(Pt=!Pt),X(Pt),st.blending===Ir&&st.transparent===!1?z(Ls):z(st.blending,st.blendEquation,st.blendSrc,st.blendDst,st.blendEquationAlpha,st.blendSrcAlpha,st.blendDstAlpha,st.blendColor,st.blendAlpha,st.premultipliedAlpha),o.setFunc(st.depthFunc),o.setTest(st.depthTest),o.setMask(st.depthWrite),r.setMask(st.colorWrite);let kt=st.stencilWrite;a.setTest(kt),kt&&(a.setMask(st.stencilWriteMask),a.setFunc(st.stencilFunc,st.stencilRef,st.stencilFuncMask),a.setOp(st.stencilFail,st.stencilZFail,st.stencilZPass)),ft(st.polygonOffset,st.polygonOffsetFactor,st.polygonOffsetUnits),st.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function X(st){C!==st&&(st?i.frontFace(i.CW):i.frontFace(i.CCW),C=st)}function ht(st){st!==xf?(at(i.CULL_FACE),st!==B&&(st===gh?i.cullFace(i.BACK):st===yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),B=st}function gt(st){st!==U&&(J&&i.lineWidth(st),U=st)}function ft(st,Et,Pt){st?(at(i.POLYGON_OFFSET_FILL),(F!==Et||q!==Pt)&&(F=Et,q=Pt,o.getReversed()&&(Et=-Et,Pt=-Pt),i.polygonOffset(Et,Pt))):ut(i.POLYGON_OFFSET_FILL)}function vt(st){st?at(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function It(st){st===void 0&&(st=i.TEXTURE0+ot-1),P!==st&&(i.activeTexture(st),P=st)}function Z(st,Et,Pt){Pt===void 0&&(P===null?Pt=i.TEXTURE0+ot-1:Pt=P);let kt=k[Pt];kt===void 0&&(kt={type:void 0,texture:void 0},k[Pt]=kt),(kt.type!==st||kt.texture!==Et)&&(P!==Pt&&(i.activeTexture(Pt),P=Pt),i.bindTexture(st,Et||ct[st]),kt.type=st,kt.texture=Et)}function Xt(){let st=k[P];st!==void 0&&st.type!==void 0&&(i.bindTexture(st.type,null),st.type=void 0,st.texture=void 0)}function Kt(){try{i.compressedTexImage2D(...arguments)}catch(st){le("WebGLState:",st)}}function he(){try{i.compressedTexImage3D(...arguments)}catch(st){le("WebGLState:",st)}}function Nt(){try{i.texSubImage2D(...arguments)}catch(st){le("WebGLState:",st)}}function Me(){try{i.texSubImage3D(...arguments)}catch(st){le("WebGLState:",st)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(st){le("WebGLState:",st)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(st){le("WebGLState:",st)}}function V(){try{i.texStorage2D(...arguments)}catch(st){le("WebGLState:",st)}}function R(){try{i.texStorage3D(...arguments)}catch(st){le("WebGLState:",st)}}function mt(){try{i.texImage2D(...arguments)}catch(st){le("WebGLState:",st)}}function Dt(){try{i.texImage3D(...arguments)}catch(st){le("WebGLState:",st)}}function wt(st){return u[st]!==void 0?u[st]:i.getParameter(st)}function Bt(st,Et){u[st]!==Et&&(i.pixelStorei(st,Et),u[st]=Et)}function zt(st){T.equals(st)===!1&&(i.scissor(st.x,st.y,st.z,st.w),T.copy(st))}function bt(st){N.equals(st)===!1&&(i.viewport(st.x,st.y,st.z,st.w),N.copy(st))}function At(st,Et){let Pt=c.get(Et);Pt===void 0&&(Pt=new WeakMap,c.set(Et,Pt));let kt=Pt.get(st);kt===void 0&&(kt=i.getUniformBlockIndex(Et,st.name),i.uniformBlockBinding(Et,kt,kt),Pt.set(st,kt))}function Ht(st,Et,Pt){let Ut=c.get(Et).get(st);l[Ut]!==Pt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ut,Pt),l[Ut]=Pt)}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},P=null,k={},f={},l={},d=new WeakMap,_=[],v=null,p=!1,m=null,x=null,w=null,S=null,I=null,E=null,g=null,b=new ae(0,0,0),L=0,M=!1,C=null,B=null,U=null,F=null,q=null,T.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:ut,bindFramebuffer:dt,getBoundFramebuffer:K,drawBuffers:nt,useProgram:G,setBlending:z,setMaterial:j,setFlipSided:X,setCullFace:ht,setLineWidth:gt,setPolygonOffset:ft,setScissorTest:vt,activeTexture:It,bindTexture:Z,unbindTexture:Xt,compressedTexImage2D:Kt,compressedTexImage3D:he,texImage2D:mt,texImage3D:Dt,pixelStorei:Bt,getParameter:wt,updateUBOMapping:At,uniformBlockBinding:Ht,texStorage2D:V,texStorage3D:R,texSubImage2D:Nt,texSubImage3D:Me,compressedTexSubImage2D:se,compressedTexSubImage3D:ie,scissor:zt,viewport:bt,reset:Qt}}function $y(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,u=new Set,f,d=new WeakMap,_=new Set,v=new FinalizationRegistry(V=>_.delete(V)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(V,R){return p?new OffscreenCanvas(V,R):cr("canvas")}function x(V,R,mt){let Dt=1,wt=ie(V);if((wt.width>mt||wt.height>mt)&&(Dt=mt/Math.max(wt.width,wt.height)),Dt<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let Bt=Math.floor(Dt*wt.width),zt=Math.floor(Dt*wt.height);f===void 0&&(f=m(Bt,zt));let bt=R?m(Bt,zt):f;return bt.width=Bt,bt.height=zt,bt.getContext("2d").drawImage(V,0,0,Bt,zt),ce("WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+Bt+"x"+zt+")."),bt}else return"data"in V&&ce("WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),V;return V}function w(V){return V.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:V.generateMipmaps}function S(V){i.generateMipmap(V)}function I(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(V,R,mt,Dt,wt,Bt=!1){if(V!==null){if(i[V]!==void 0)return i[V];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let zt;Dt&&(zt=t.get("EXT_texture_norm16"),zt||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let bt=R;if(R===i.RED&&(mt===i.FLOAT&&(bt=i.R32F),mt===i.HALF_FLOAT&&(bt=i.R16F),mt===i.UNSIGNED_BYTE&&(bt=i.R8),mt===i.UNSIGNED_SHORT&&zt&&(bt=zt.R16_EXT),mt===i.SHORT&&zt&&(bt=zt.R16_SNORM_EXT)),R===i.RED_INTEGER&&(mt===i.UNSIGNED_BYTE&&(bt=i.R8UI),mt===i.UNSIGNED_SHORT&&(bt=i.R16UI),mt===i.UNSIGNED_INT&&(bt=i.R32UI),mt===i.BYTE&&(bt=i.R8I),mt===i.SHORT&&(bt=i.R16I),mt===i.INT&&(bt=i.R32I)),R===i.RG&&(mt===i.FLOAT&&(bt=i.RG32F),mt===i.HALF_FLOAT&&(bt=i.RG16F),mt===i.UNSIGNED_BYTE&&(bt=i.RG8),mt===i.UNSIGNED_SHORT&&zt&&(bt=zt.RG16_EXT),mt===i.SHORT&&zt&&(bt=zt.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(mt===i.UNSIGNED_BYTE&&(bt=i.RG8UI),mt===i.UNSIGNED_SHORT&&(bt=i.RG16UI),mt===i.UNSIGNED_INT&&(bt=i.RG32UI),mt===i.BYTE&&(bt=i.RG8I),mt===i.SHORT&&(bt=i.RG16I),mt===i.INT&&(bt=i.RG32I)),R===i.RGB_INTEGER&&(mt===i.UNSIGNED_BYTE&&(bt=i.RGB8UI),mt===i.UNSIGNED_SHORT&&(bt=i.RGB16UI),mt===i.UNSIGNED_INT&&(bt=i.RGB32UI),mt===i.BYTE&&(bt=i.RGB8I),mt===i.SHORT&&(bt=i.RGB16I),mt===i.INT&&(bt=i.RGB32I)),R===i.RGBA_INTEGER&&(mt===i.UNSIGNED_BYTE&&(bt=i.RGBA8UI),mt===i.UNSIGNED_SHORT&&(bt=i.RGBA16UI),mt===i.UNSIGNED_INT&&(bt=i.RGBA32UI),mt===i.BYTE&&(bt=i.RGBA8I),mt===i.SHORT&&(bt=i.RGBA16I),mt===i.INT&&(bt=i.RGBA32I)),R===i.RGB&&(mt===i.UNSIGNED_SHORT&&zt&&(bt=zt.RGB16_EXT),mt===i.SHORT&&zt&&(bt=zt.RGB16_SNORM_EXT),mt===i.UNSIGNED_INT_5_9_9_9_REV&&(bt=i.RGB9_E5),mt===i.UNSIGNED_INT_10F_11F_11F_REV&&(bt=i.R11F_G11F_B10F)),R===i.RGBA){let At=Bt?ro:be.getTransfer(wt);mt===i.FLOAT&&(bt=i.RGBA32F),mt===i.HALF_FLOAT&&(bt=i.RGBA16F),mt===i.UNSIGNED_BYTE&&(bt=At===Ne?i.SRGB8_ALPHA8:i.RGBA8),mt===i.UNSIGNED_SHORT&&zt&&(bt=zt.RGBA16_EXT),mt===i.SHORT&&zt&&(bt=zt.RGBA16_SNORM_EXT),mt===i.UNSIGNED_SHORT_4_4_4_4&&(bt=i.RGBA4),mt===i.UNSIGNED_SHORT_5_5_5_1&&(bt=i.RGB5_A1)}return(bt===i.R16F||bt===i.R32F||bt===i.RG16F||bt===i.RG32F||bt===i.RGBA16F||bt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),bt}function g(V,R){let mt;return V?R===null||R===ui||R===Us?mt=i.DEPTH24_STENCIL8:R===Rn?mt=i.DEPTH32F_STENCIL8:R===Lr&&(mt=i.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ui||R===Us?mt=i.DEPTH_COMPONENT24:R===Rn?mt=i.DEPTH_COMPONENT32F:R===Lr&&(mt=i.DEPTH_COMPONENT16),mt}function b(V,R){return w(V)===!0||V.isFramebufferTexture&&V.minFilter!==$e&&V.minFilter!==dn?Math.log2(Math.max(R.width,R.height))+1:V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?R.mipmaps.length:1}function L(V){let R=new WeakRef(V);n.get(V).__ref=R,_.add(R),v.register(V,R,R)}function M(V){let R=n.get(V).__ref;R!==void 0&&(_.delete(R),v.unregister(R))}function C(V){U(V.target)}function B(V){F(V.target)}function U(V){V.removeEventListener("dispose",C),M(V),ot(V),V.isVideoTexture&&h.delete(V),V.isHTMLTexture&&u.delete(V)}function F(V){V.removeEventListener("dispose",B),M(V),H(V)}function q(){for(let V of _){let R=V.deref();R!==void 0&&(R.isRenderTarget===!0?F(R):U(R))}_.clear(),u.clear()}function ot(V){let R=n.get(V);if(R.__webglInit===void 0)return;let mt=V.source,Dt=d.get(mt);if(Dt){let wt=Dt[R.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&J(V),Object.keys(Dt).length===0&&d.delete(mt)}n.remove(V)}function J(V){let R=n.get(V);i.deleteTexture(R.__webglTexture);let mt=V.source,Dt=d.get(mt);delete Dt[R.__cacheKey],o.memory.textures--}function H(V){let R=n.get(V);R.__depthDisposeCallback&&R.__depthDisposeCallback();let mt=V.depthTexture;if(mt&&mt.renderTarget===V&&U(mt),V.isWebGLCubeRenderTarget)for(let wt=0;wt<6;wt++){if(Array.isArray(R.__webglFramebuffer[wt]))for(let Bt=0;Bt<R.__webglFramebuffer[wt].length;Bt++)i.deleteFramebuffer(R.__webglFramebuffer[wt][Bt]);else i.deleteFramebuffer(R.__webglFramebuffer[wt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[wt])}else{if(Array.isArray(R.__webglFramebuffer))for(let wt=0;wt<R.__webglFramebuffer.length;wt++)i.deleteFramebuffer(R.__webglFramebuffer[wt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let wt=0;wt<R.__webglColorRenderbuffer.length;wt++)R.__webglColorRenderbuffer[wt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[wt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Dt=V.textures;for(let wt=0,Bt=Dt.length;wt<Bt;wt++){let zt=n.get(Dt[wt]);zt.__webglTexture&&(i.deleteTexture(zt.__webglTexture),o.memory.textures--),n.remove(Dt[wt])}n.remove(V)}let Y=0;function P(){Y=0}function k(){return Y}function W(V){Y=V}function it(){let V=Y;return V>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(V+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,V}function T(V){let R=[];return R.push(V.wrapS),R.push(V.wrapT),R.push(V.wrapR||0),R.push(V.magFilter),R.push(V.minFilter),R.push(V.anisotropy),R.push(V.internalFormat),R.push(V.format),R.push(V.type),R.push(V.generateMipmaps),R.push(V.mipmapsAutoUpdate),R.push(V.premultiplyAlpha),R.push(V.flipY),R.push(V.unpackAlignment),R.push(V.colorSpace),R.join()}function N(V,R){let mt=n.get(V);if(V.isVideoTexture&&Me(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&mt.__version!==V.version){let Dt=V.image;if(Dt===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(Dt.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{z(mt,V,R);return}}else V.isExternalTexture&&(mt.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,mt.__webglTexture,i.TEXTURE0+R)}function tt(V,R){let mt=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&mt.__version!==V.version){z(mt,V,R);return}else V.isExternalTexture&&(mt.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,mt.__webglTexture,i.TEXTURE0+R)}function ct(V,R){let mt=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&mt.__version!==V.version){z(mt,V,R);return}e.bindTexture(i.TEXTURE_3D,mt.__webglTexture,i.TEXTURE0+R)}function at(V,R){let mt=n.get(V);if(V.version>0&&mt.__version!==V.version){j(mt,V,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture,i.TEXTURE0+R)}let ut={[fn]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Ya]:i.MIRRORED_REPEAT},dt={[$e]:i.NEAREST,[Sl]:i.NEAREST_MIPMAP_NEAREST,[Ph]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Hf]:i.LINEAR_MIPMAP_NEAREST,[Ns]:i.LINEAR_MIPMAP_LINEAR},K={[Xf]:i.NEVER,[zh]:i.ALWAYS,[qf]:i.LESS,[Fh]:i.LEQUAL,[Yf]:i.EQUAL,[Bh]:i.GEQUAL,[Zf]:i.GREATER,[$f]:i.NOTEQUAL};function nt(V,R){let mt=R.magFilter,Dt=R.minFilter;if(R.type===Rn&&R.format!==bi&&R.format!==Ai&&t.has("OES_texture_float_linear")===!1&&((mt!==$e||Dt!==$e&&Dt!==Sl)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),mt=$e,Dt=Dt!==$e&&Dt!==dn&&R.mipmaps.length>0?Sl:$e),i.texParameteri(V,i.TEXTURE_WRAP_S,ut[R.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,ut[R.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,ut[R.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,dt[mt]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,dt[Dt]),R.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,K[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===$e||R.minFilter!==Ph&&R.minFilter!==Ns||R.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let wt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(V,wt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function G(V,R){let mt=!1;V.__webglInit===void 0&&(V.__webglInit=!0,R.addEventListener("dispose",C),L(R));let Dt=R.source,wt=d.get(Dt);wt===void 0&&(wt={},d.set(Dt,wt));let Bt=T(R);if(Bt!==V.__cacheKey){wt[Bt]===void 0&&(wt[Bt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,mt=!0),wt[Bt].usedTimes++;let zt=wt[V.__cacheKey];zt!==void 0&&(wt[V.__cacheKey].usedTimes--,zt.usedTimes===0&&J(R)),V.__cacheKey=Bt,V.__webglTexture=wt[Bt].texture}return mt}function A(V,R,mt){return Math.floor(Math.floor(V/mt)/R)}function O(V,R,mt,Dt){let Bt=V.updateRanges;if(Bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,mt,Dt,R.data);else{Bt.sort((Qt,st)=>Qt.start-st.start);let zt=0;for(let Qt=1;Qt<Bt.length;Qt++){let st=Bt[zt],Et=Bt[Qt],Pt=st.start+st.count,kt=A(Et.start,R.width,4),Ut=A(st.start,R.width,4);Et.start<=Pt+1&&kt===Ut&&A(Et.start+Et.count-1,R.width,4)===kt?st.count=Math.max(st.count,Et.start+Et.count-st.start):(++zt,Bt[zt]=Et)}Bt.length=zt+1;let bt=e.getParameter(i.UNPACK_ROW_LENGTH),At=e.getParameter(i.UNPACK_SKIP_PIXELS),Ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Qt=0,st=Bt.length;Qt<st;Qt++){let Et=Bt[Qt],Pt=Math.floor(Et.start/4),kt=Math.ceil(Et.count/4),Ut=Pt%R.width,qt=Math.floor(Pt/R.width),re=kt,Ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(i.TEXTURE_2D,0,Ut,qt,re,Ot,mt,Dt,R.data)}V.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,bt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht)}}function z(V,R,mt){let Dt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Dt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Dt=i.TEXTURE_3D);let wt=G(V,R),Bt=R.source;e.bindTexture(Dt,V.__webglTexture,i.TEXTURE0+mt);let zt=n.get(Bt);if(Bt.version!==zt.__version||wt===!0){if(e.activeTexture(i.TEXTURE0+mt),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Ot=be.getPrimaries(be.workingColorSpace),pe=R.colorSpace===Wi?null:be.getPrimaries(R.colorSpace),te=R.colorSpace===Wi||Ot===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let At=x(R.image,!1,s.maxTextureSize);At=se(R,At);let Ht=r.convert(R.format,R.colorSpace),Qt=r.convert(R.type),st=E(R.internalFormat,Ht,Qt,R.normalized,R.colorSpace,R.isVideoTexture);nt(Dt,R);let Et,Pt=R.mipmaps,kt=R.isVideoTexture!==!0,Ut=zt.__version===void 0||wt===!0,qt=Bt.dataReady,re=b(R,At);if(R.isDepthTexture)st=g(R.format===Ai,R.type),Ut&&(kt?e.texStorage2D(i.TEXTURE_2D,1,st,At.width,At.height):e.texImage2D(i.TEXTURE_2D,0,st,At.width,At.height,0,Ht,Qt,null));else if(R.isDataTexture)if(Pt.length>0){kt&&Ut&&e.texStorage2D(i.TEXTURE_2D,re,st,Pt[0].width,Pt[0].height);for(let Ot=0,pe=Pt.length;Ot<pe;Ot++)Et=Pt[Ot],kt?qt&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,Et.width,Et.height,Ht,Qt,Et.data):e.texImage2D(i.TEXTURE_2D,Ot,st,Et.width,Et.height,0,Ht,Qt,Et.data);R.generateMipmaps=!1}else kt?(Ut&&e.texStorage2D(i.TEXTURE_2D,re,st,At.width,At.height),qt&&O(R,At,Ht,Qt)):e.texImage2D(i.TEXTURE_2D,0,st,At.width,At.height,0,Ht,Qt,At.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){kt&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,st,Pt[0].width,Pt[0].height,At.depth);for(let Ot=0,pe=Pt.length;Ot<pe;Ot++)if(Et=Pt[Ot],R.format!==di)if(Ht!==null)if(kt){if(qt)if(R.layerUpdates.size>0){let te=$h(Et.width,Et.height,R.format,R.type);for(let Zt of R.layerUpdates){let me=Et.data.subarray(Zt*te/Et.data.BYTES_PER_ELEMENT,(Zt+1)*te/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,Zt,Et.width,Et.height,1,Ht,me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,0,Et.width,Et.height,At.depth,Ht,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ot,st,Et.width,Et.height,At.depth,0,Et.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?qt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,0,Et.width,Et.height,At.depth,Ht,Qt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ot,st,Et.width,Et.height,At.depth,0,Ht,Qt,Et.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{kt&&Ut&&e.texStorage2D(i.TEXTURE_2D,re,st,Pt[0].width,Pt[0].height);for(let Ot=0,pe=Pt.length;Ot<pe;Ot++)Et=Pt[Ot],R.format!==di?Ht!==null?kt?qt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ot,0,0,Et.width,Et.height,Ht,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,Ot,st,Et.width,Et.height,0,Et.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?qt&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,Et.width,Et.height,Ht,Qt,Et.data):e.texImage2D(i.TEXTURE_2D,Ot,st,Et.width,Et.height,0,Ht,Qt,Et.data)}else if(R.isDataArrayTexture)if(kt){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,st,At.width,At.height,At.depth),qt)if(R.layerUpdates.size>0){let Ot=$h(At.width,At.height,R.format,R.type);for(let pe of R.layerUpdates){let te=At.data.subarray(pe*Ot/At.data.BYTES_PER_ELEMENT,(pe+1)*Ot/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,At.width,At.height,1,Ht,Qt,te)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Ht,Qt,At.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,At.width,At.height,At.depth,0,Ht,Qt,At.data);else if(R.isData3DTexture)kt?(Ut&&e.texStorage3D(i.TEXTURE_3D,re,st,At.width,At.height,At.depth),qt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Ht,Qt,At.data)):e.texImage3D(i.TEXTURE_3D,0,st,At.width,At.height,At.depth,0,Ht,Qt,At.data);else if(R.isFramebufferTexture){if(Ut)if(kt)e.texStorage2D(i.TEXTURE_2D,re,st,At.width,At.height);else{let Ot=At.width,pe=At.height;for(let te=0;te<re;te++)e.texImage2D(i.TEXTURE_2D,te,st,Ot,pe,0,Ht,Qt,null),Ot>>=1,pe>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ot=i.canvas;if(Ot.getAttribute("content")!=="drawable"&&Ot.setAttribute("content","drawable"),At.hasAttribute("drawable")||At.setAttribute("drawable",""),At.parentNode!==Ot){Ot.appendChild(At),u.add(R),Ot.onpaint=me=>{let Xe=me.changedElements;for(let In of u)Xe.includes(In.image)&&(In.needsUpdate=!0)},Ot.requestPaint();return}let pe;try{pe=Ot.getElementImageDefaultSize(At)}catch(me){if(me.name!=="InvalidStateError")throw me;Ot.requestPaint();return}let te=Math.ceil(pe.width),Zt=Math.ceil(pe.height);if(te===0||Zt===0)return;(Ut||V.__width!==te||V.__height!==Zt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,te,Zt,0,i.RGBA,i.UNSIGNED_BYTE,null),V.__width=te,V.__height=Zt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,At,{width:te,height:Zt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(kt&&Ut){let Ot=ie(Pt[0]);e.texStorage2D(i.TEXTURE_2D,re,st,Ot.width,Ot.height)}for(let Ot=0,pe=Pt.length;Ot<pe;Ot++)Et=Pt[Ot],kt?qt&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,Ht,Qt,Et):e.texImage2D(i.TEXTURE_2D,Ot,st,Ht,Qt,Et);R.generateMipmaps=!1}else if(kt){if(Ut){let Ot=ie(At);e.texStorage2D(i.TEXTURE_2D,re,st,Ot.width,Ot.height)}qt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ht,Qt,At)}else e.texImage2D(i.TEXTURE_2D,0,st,Ht,Qt,At);w(R)&&R.mipmapsAutoUpdate===!0&&S(Dt),zt.__version=Bt.version,R.onUpdate&&R.onUpdate(R)}V.__version=R.version}function j(V,R,mt){if(R.image.length!==6)return;let Dt=G(V,R),wt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+mt);let Bt=n.get(wt);if(wt.version!==Bt.__version||Dt===!0){e.activeTexture(i.TEXTURE0+mt);let zt=be.getPrimaries(be.workingColorSpace),bt=R.colorSpace===Wi?null:be.getPrimaries(R.colorSpace),At=R.colorSpace===Wi||zt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Ht=R.isCompressedTexture||R.image[0].isCompressedTexture,Qt=R.image[0]&&R.image[0].isDataTexture,st=[];for(let Zt=0;Zt<6;Zt++)!Ht&&!Qt?st[Zt]=x(R.image[Zt],!0,s.maxCubemapSize):st[Zt]=Qt?R.image[Zt].image:R.image[Zt],st[Zt]=se(R,st[Zt]);let Et=st[0],Pt=r.convert(R.format,R.colorSpace),kt=r.convert(R.type),Ut=E(R.internalFormat,Pt,kt,R.normalized,R.colorSpace),qt=R.isVideoTexture!==!0,re=Bt.__version===void 0||Dt===!0,Ot=wt.dataReady,pe=b(R,Et);nt(i.TEXTURE_CUBE_MAP,R);let te;if(R.isDepthTexture){if(Ut=g(R.format===Ai,R.type),re)if(qt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ut,Et.width,Et.height);else for(let Zt=0;Zt<6;Zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,Ut,Et.width,Et.height,0,Pt,kt,null)}else if(Ht){qt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ut,Et.width,Et.height);for(let Zt=0;Zt<6;Zt++){te=st[Zt].mipmaps;for(let me=0;me<te.length;me++){let Xe=te[me];R.format!==di?Pt!==null?qt?Ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,me,0,0,Xe.width,Xe.height,Pt,Xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,me,Ut,Xe.width,Xe.height,0,Xe.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,me,0,0,Xe.width,Xe.height,Pt,kt,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,me,Ut,Xe.width,Xe.height,0,Pt,kt,Xe.data)}}}else{if(te=R.mipmaps,qt&&re){te.length>0&&pe++;let Zt=ie(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ut,Zt.width,Zt.height)}for(let Zt=0;Zt<6;Zt++)if(Qt){qt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,st[Zt].width,st[Zt].height,Pt,kt,st[Zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,Ut,st[Zt].width,st[Zt].height,0,Pt,kt,st[Zt].data);for(let me=0;me<te.length;me++){let In=te[me].image[Zt].image;qt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,me+1,0,0,In.width,In.height,Pt,kt,In.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,me+1,Ut,In.width,In.height,0,Pt,kt,In.data)}}else{qt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,Pt,kt,st[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,Ut,Pt,kt,st[Zt]);for(let me=0;me<te.length;me++){let Xe=te[me];qt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,me+1,0,0,Pt,kt,Xe.image[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,me+1,Ut,Pt,kt,Xe.image[Zt])}}}w(R)&&R.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Bt.__version=wt.version,R.onUpdate&&R.onUpdate(R)}V.__version=R.version}function X(V,R,mt,Dt,wt,Bt){let zt=r.convert(mt.format,mt.colorSpace),bt=r.convert(mt.type),At=E(mt.internalFormat,zt,bt,mt.normalized,mt.colorSpace),Ht=n.get(R),Qt=n.get(mt);if(Qt.__renderTarget=R,!Ht.__hasExternalTextures){let st=Math.max(1,R.width>>Bt),Et=Math.max(1,R.height>>Bt);wt===i.TEXTURE_3D||wt===i.TEXTURE_2D_ARRAY?e.texImage3D(wt,Bt,At,st,Et,R.depth,0,zt,bt,null):e.texImage2D(wt,Bt,At,st,Et,0,zt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,V),Nt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,wt,Qt.__webglTexture,0,he(R)):(wt===i.TEXTURE_2D||wt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Dt,wt,Qt.__webglTexture,Bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(V,R,mt){if(i.bindRenderbuffer(i.RENDERBUFFER,V),R.depthBuffer){let Dt=R.depthTexture,wt=Dt&&Dt.isDepthTexture?Dt.type:null,Bt=g(R.stencilBuffer,wt),zt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Nt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(R),Bt,R.width,R.height):mt?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(R),Bt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,V)}else{let Dt=R.textures;for(let wt=0;wt<Dt.length;wt++){let Bt=Dt[wt],zt=r.convert(Bt.format,Bt.colorSpace),bt=r.convert(Bt.type),At=E(Bt.internalFormat,zt,bt,Bt.normalized,Bt.colorSpace);Nt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(R),At,R.width,R.height):mt?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(R),At,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,At,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(V,R,mt){let Dt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,V),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let wt=n.get(R.depthTexture);wt.__renderTarget=R;let Bt=Dt?R.depthTexture.image[0]:R.depthTexture.image;(!wt.__webglTexture||Bt.width!==R.width||Bt.height!==R.height)&&(Bt.width=R.width,Bt.height=R.height,R.depthTexture.needsUpdate=!0),Dt?at(R.depthTexture,0):N(R.depthTexture,0);let zt=wt.__webglTexture,bt=he(R),At=Dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+mt:i.TEXTURE_2D,Ht=R.depthTexture.format===Ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===bi)Nt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ht,At,zt,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,Ht,At,zt,0);else if(R.depthTexture.format===Ai)Nt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ht,At,zt,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,Ht,At,zt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(V){let R=n.get(V),mt=V.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==V.depthTexture){let Dt=V.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Dt){let wt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Dt.removeEventListener("dispose",wt)};Dt.addEventListener("dispose",wt),R.__depthDisposeCallback=wt}R.__boundDepthTexture=Dt}if(V.depthTexture&&!R.__autoAllocateDepthBuffer)if(mt)for(let Dt=0;Dt<6;Dt++)gt(R.__webglFramebuffer[Dt],V,Dt);else V.texture.mipmaps.length>0?gt(R.__webglFramebuffer[0],V,0):gt(R.__webglFramebuffer,V,0);else if(mt){R.__webglDepthbuffer=[];for(let Dt=0;Dt<6;Dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Dt]),R.__webglDepthbuffer[Dt]===void 0)R.__webglDepthbuffer[Dt]=i.createRenderbuffer(),ht(R.__webglDepthbuffer[Dt],V,!1);else{let wt=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=R.__webglDepthbuffer[Dt];i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,Bt)}}else if(V.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),ht(R.__webglDepthbuffer,V,!1);else{let wt=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,Bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(V,R,mt){let Dt=n.get(V);R!==void 0&&X(Dt.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),mt!==void 0&&ft(V)}function It(V){let R=V.texture,mt=n.get(V),Dt=n.get(R);V.addEventListener("dispose",B),L(V);let wt=V.textures,Bt=V.isWebGLCubeRenderTarget===!0,zt=wt.length>1;if(zt||(Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture()),Dt.__version=R.version,o.memory.textures++),Bt){mt.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(R.mipmaps.length>0){mt.__webglFramebuffer[bt]=[];for(let At=0;At<R.mipmaps.length;At++)mt.__webglFramebuffer[bt][At]=i.createFramebuffer()}else mt.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(R.mipmaps.length>0){mt.__webglFramebuffer=[];for(let bt=0;bt<R.mipmaps.length;bt++)mt.__webglFramebuffer[bt]=i.createFramebuffer()}else mt.__webglFramebuffer=i.createFramebuffer();if(zt)for(let bt=0,At=wt.length;bt<At;bt++){let Ht=n.get(wt[bt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(V.samples>0&&Nt(V)===!1){mt.__webglMultisampledFramebuffer=i.createFramebuffer(),mt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer);for(let bt=0;bt<wt.length;bt++){let At=wt[bt];mt.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,mt.__webglColorRenderbuffer[bt]);let Ht=r.convert(At.format,At.colorSpace),Qt=r.convert(At.type),st=E(At.internalFormat,Ht,Qt,At.normalized,At.colorSpace,V.isXRRenderTarget===!0),Et=he(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,st,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(mt.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(mt.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Bt){e.bindTexture(i.TEXTURE_CUBE_MAP,Dt.__webglTexture),nt(i.TEXTURE_CUBE_MAP,R);for(let bt=0;bt<6;bt++)if(R.mipmaps.length>0)for(let At=0;At<R.mipmaps.length;At++)X(mt.__webglFramebuffer[bt][At],V,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,At);else X(mt.__webglFramebuffer[bt],V,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);w(R)?S(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(zt){for(let bt=0,At=wt.length;bt<At;bt++){let Ht=wt[bt],Qt=n.get(Ht),st=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(st=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,Qt.__webglTexture),nt(st,Ht),X(mt.__webglFramebuffer,V,Ht,i.COLOR_ATTACHMENT0+bt,st,0),w(Ht)&&S(st)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(bt=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,Dt.__webglTexture),nt(bt,R),R.mipmaps.length>0)for(let At=0;At<R.mipmaps.length;At++)X(mt.__webglFramebuffer[At],V,R,i.COLOR_ATTACHMENT0,bt,At);else X(mt.__webglFramebuffer,V,R,i.COLOR_ATTACHMENT0,bt,0);w(R)?S(bt):R.mipmaps.length>0&&i.texParameteri(bt,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}V.depthBuffer&&ft(V)}function Z(V){let R=V.textures;for(let mt=0,Dt=R.length;mt<Dt;mt++){let wt=R[mt];if(w(wt)&&wt.mipmapsAutoUpdate===!0){let Bt=I(V),zt=n.get(wt).__webglTexture;e.bindTexture(Bt,zt),S(Bt),e.unbindTexture()}}}let Xt=[];function Kt(V){if(V.samples>0){if(Nt(V)===!1){let R=V.textures,mt=V.width,Dt=V.height,wt=i.COLOR_BUFFER_BIT,Bt=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(V),bt=R.length>1;if(bt)for(let Ht=0;Ht<R.length;Ht++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),V.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ht=0;Ht<R.length;Ht++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(wt|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(wt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ht]);let Qt=n.get(R[Ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,mt,Dt,0,0,mt,Dt,wt,i.NEAREST),l===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+Ht),V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&Xt.push(Bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Ht=0;Ht<R.length;Ht++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ht]);let Qt=n.get(R[Ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&l){let R=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function he(V){return Math.min(s.maxSamples,V.samples)}function Nt(V){let R=n.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Me(V){let R=o.render.frame;h.get(V)!==R&&(h.set(V,R),V.update())}function se(V,R){let mt=V.colorSpace,Dt=V.format,wt=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||mt!==so&&mt!==Wi&&(be.getTransfer(mt)===Ne?(Dt!==di||wt!==Nn)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",mt)),R}function ie(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(c.width=V.naturalWidth||V.width,c.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(c.width=V.displayWidth,c.height=V.displayHeight):(c.width=V.width,c.height=V.height),c}this.allocateTextureUnit=it,this.resetTextureUnits=P,this.getTextureUnits=k,this.setTextureUnits=W,this.setTexture2D=N,this.setTexture2DArray=tt,this.setTexture3D=ct,this.setTextureCube=at,this.rebindTextures=vt,this.setupRenderTarget=It,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=X,this.useMultisampledRTT=Nt,this.dispose=q}function Jy(i,t){function e(n,s=Wi){let r,o=be.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===El)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ih)return i.BYTE;if(n===Lh)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===fi)return i.HALF_FLOAT;if(n===Uh)return i.ALPHA;if(n===Oh)return i.RGB;if(n===di)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===wl)return i.RED;if(n===Tl)return i.RED_INTEGER;if(n===fs)return i.RG;if(n===Al)return i.RG_INTEGER;if(n===Rl)return i.RGBA_INTEGER;if(n===Oo||n===Fo||n===Bo||n===zo)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Pl||n===Il||n===Ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dl||n===Nl||n===Ul||n===Ol||n===Fl||n===ko||n===Bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dl||n===Nl)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ul)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ol)return r.COMPRESSED_R11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ko)return r.COMPRESSED_RG11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zl||n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ql)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$l)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ql||n===tc||n===ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ql)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nc||n===ic||n===Ho||n===sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jy=`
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

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Kn({vertexShader:Ky,fragmentShader:jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new Ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ou=class extends ai{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,_=null,v=typeof XRWebGLBinding<"u",p=new ru,m={},x=e.getContextAttributes(),w=null,S=null,I=[],E=[],g=new Tt,b=null,L=null,M=new vn;M.viewport=new Be;let C=new vn;C.viewport=new Be;let B=[M,C],U=new vl,F=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let N=I[T];return N===void 0&&(N=new pr,I[T]=N),N.getTargetRaySpace()},this.getControllerGrip=function(T){let N=I[T];return N===void 0&&(N=new pr,I[T]=N),N.getGripSpace()},this.getHand=function(T){let N=I[T];return N===void 0&&(N=new pr,I[T]=N),N.getHandSpace()};function ot(T){let N=E.indexOf(T.inputSource);if(N===-1)return;let tt=I[N];tt!==void 0&&(tt.update(T.inputSource,T.frame,c||o),tt.dispatchEvent({type:T.type,data:T.inputSource}))}function J(){s.removeEventListener("select",ot),s.removeEventListener("selectstart",ot),s.removeEventListener("selectend",ot),s.removeEventListener("squeeze",ot),s.removeEventListener("squeezestart",ot),s.removeEventListener("squeezeend",ot),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",H);for(let T=0;T<I.length;T++){let N=E[T];N!==null&&(E[T]=null,I[T].disconnect(N))}F=null,q=null,p.reset();for(let T in m)delete m[T];if(t.setRenderTarget(w),d=null,f=null,u=null,s=null,S=null,it.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),L!==null){let T=L.camera;T.fov=L.fov,T.zoom=L.zoom,T.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){r=T,n.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){a=T,n.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(T){c=T},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(T){if(s=T,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",ot),s.addEventListener("selectstart",ot),s.addEventListener("selectend",ot),s.addEventListener("squeeze",ot),s.addEventListener("squeezestart",ot),s.addEventListener("squeezeend",ot),s.addEventListener("end",J),s.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,ct=null,at=null;x.depth&&(at=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=x.stencil?Ai:bi,ct=x.stencil?Us:ui);let ut={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Wn(f.textureWidth,f.textureHeight,{format:di,type:Nn,depthTexture:new Hi(f.textureWidth,f.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let tt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Wn(d.framebufferWidth,d.framebufferHeight,{format:di,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(T){for(let N=0;N<T.removed.length;N++){let tt=T.removed[N],ct=E.indexOf(tt);ct>=0&&(E[ct]=null,I[ct].disconnect(tt))}for(let N=0;N<T.added.length;N++){let tt=T.added[N],ct=E.indexOf(tt);if(ct===-1){for(let ut=0;ut<I.length;ut++)if(ut>=E.length){E.push(tt),ct=ut;break}else if(E[ut]===null){E[ut]=tt,ct=ut;break}if(ct===-1)break}let at=I[ct];at&&at.connect(tt)}}function Y(T,N){N===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(N.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(s===null)return;let N=T.near,tt=T.far;p.texture!==null&&(p.depthNear>0&&(N=p.depthNear),p.depthFar>0&&(tt=p.depthFar)),U.near=C.near=M.near=N,U.far=C.far=M.far=tt,(F!==U.near||q!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,q=U.far),U.layers.mask=T.layers.mask|6,M.layers.mask=U.layers.mask&-5,C.layers.mask=U.layers.mask&-3;let ct=T.parent,at=U.cameras;Y(U,ct);for(let ut=0;ut<at.length;ut++)Y(at[ut],ct);U.projectionMatrix.copy(M.projectionMatrix),U.projectionMatrixInverse.copy(M.projectionMatrixInverse),L===null&&T.isPerspectiveCamera&&(L={camera:T,fov:T.fov,zoom:T.zoom}),P(T,U,ct)};function P(T,N,tt){tt===null?T.matrix.copy(N.matrixWorld):(T.matrix.copy(tt.matrixWorld),T.matrix.invert(),T.matrix.multiply(N.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(N.projectionMatrix),T.projectionMatrixInverse.copy(N.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=ur*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(T){l=T,f!==null&&(f.fixedFoveation=T),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=T)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(T){return m[T]};let k=null;function W(T,N){if(h=N.getViewerPose(c||o),_=N,h!==null){let tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let ct=!1;tt.length!==U.cameras.length&&(U.cameras.length=0,ct=!0);for(let K=0;K<tt.length;K++){let nt=tt[K],G=null;if(d!==null)G=d.getViewport(nt);else{let O=u.getViewSubImage(f,nt);G=O.viewport,K===0&&(t.setRenderTargetTextures(S,O.colorTexture,O.depthStencilTexture),t.setRenderTarget(S))}let A=B[K];A===void 0&&(A=new vn,A.layers.enable(K),A.viewport=new Be,B[K]=A),A.matrix.fromArray(nt.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.projectionMatrix.fromArray(nt.projectionMatrix),A.projectionMatrixInverse.copy(A.projectionMatrix).invert(),A.viewport.set(G.x,G.y,G.width,G.height),K===0&&(U.matrix.copy(A.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ct===!0&&U.cameras.push(A)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let K=u.getDepthInformation(tt[0]);K&&K.isValid&&K.texture&&p.init(K,s.renderState)}if(at&&at.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let K=0;K<tt.length;K++){let nt=tt[K].camera;if(nt){let G=m[nt];G||(G=new mo,m[nt]=G);let A=u.getCameraImage(nt);G.sourceTexture=A}}}}for(let tt=0;tt<I.length;tt++){let ct=E[tt],at=I[tt];ct!==null&&at!==void 0&&at.update(ct,N,c||o)}k&&k(T,N),N.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:N}),_=null}let it=new Pd;it.setAnimationLoop(W),this.setAnimationLoop=function(T){k=T},this.dispose=function(){}}},Qy=new Re,kd=new de;kd.set(-1,0,0,0,1,0,0,0,1);function tv(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,qh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,w,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,x,w):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===mn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===mn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m),w=x.envMap,S=x.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Qy.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(kd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ev(i,t,e,n){let s={},r={};function o(x,w){let S=w.program;n.uniformBlockBinding(x,S,s[x.id])}function a(x,w){let S=s[x.id];S===void 0&&(_(x),S=l(x),s[x.id]=S,x.addEventListener("dispose",p));let I=w.program;n.updateUBOMapping(x,I);let E=t.render.frame;r[x.id]!==E&&(c(x),r[x.id]=E)}function l(x){let w=i.createBuffer(),S=x.__size,I=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,I),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(x){let w=s[x.id],S=x.uniforms,I=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,g=S.length;E<g;E++){let b=S[E];if(Array.isArray(b))for(let L=0,M=b.length;L<M;L++)h(b[L],E,L,I);else h(b,E,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,w,S,I){if(f(x,w,S,I)===!0){let E=x.__offset,g=x.value;if(Array.isArray(g)){let b=0;for(let L=0;L<g.length;L++){let M=g[L],C=v(M,!0);u(M,x.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,x.__data)}}function u(x,w,S){typeof x=="number"||typeof x=="boolean"?w[S]=x:x.isMatrix3?(w[S]=x.elements[0],w[S+1]=x.elements[1],w[S+2]=x.elements[2],w[S+3]=0,w[S+4]=x.elements[3],w[S+5]=x.elements[4],w[S+6]=x.elements[5],w[S+7]=0,w[S+8]=x.elements[6],w[S+9]=x.elements[7],w[S+10]=x.elements[8],w[S+11]=0):ArrayBuffer.isView(x)?w.set(x.subarray(0,w.length-S),S):x.toArray(w,S)}function f(x,w,S,I){let E=x.value,g=w+"_"+S;if(Array.isArray(E)){I[g]===void 0&&(I[g]=[]);let b=I[g],L=!1;for(let M=0;M<E.length;M++)d(E[M],b,M)===!0&&(L=!0);return L}return d(E,I,g)}function d(x,w,S){if(w[S]===void 0)return typeof x=="number"||typeof x=="boolean"?w[S]=x:ArrayBuffer.isView(x)?w[S]=x.slice():w[S]=x.clone(),!0;{let I=w[S];if(typeof x=="number"||typeof x=="boolean"){if(I!==x)return w[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(I.equals(x)===!1)return I.copy(x),!0}}return!1}function _(x){let w=x.uniforms,S=0,I=16;for(let g=0,b=w.length;g<b;g++){let L=Array.isArray(w[g])?w[g]:[w[g]];for(let M=0,C=L.length;M<C;M++){let B=L[M],U=Array.isArray(B.value)?B.value:[B.value],F=Array.isArray(w[g])||Array.isArray(B.value),q=S;for(let J=0,H=U.length;J<H;J++){let Y=U[J],P=v(Y,F),k=S%I,W=k%P.boundary,it=k+W;S+=W,it!==0&&I-it<P.storage&&(S+=I-it),J===0&&(q=S),S+=P.storage}let ot=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new ot((S-q)/Float32Array.BYTES_PER_ELEMENT),B.__offset=q}}let E=S%I;return E>0&&(S+=I-E),x.__size=S,x.__cache={},this}function v(x,w){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",x),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(x){let w=x.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:m}}var nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function iv(){return Ri===null&&(Ri=new es(nv,16,16,fs,fi),Ri.name="DFG_LUT",Ri.minFilter=dn,Ri.magFilter=dn,Ri.wrapS=vi,Ri.wrapT=vi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var fc=class{constructor(t={}){let{canvas:e=Jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Nn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let v=d,p=new Set([Rl,Al,Tl]),m=new Set([Nn,ui,Lr,Us,bl,El]),x=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,E=null,g=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,C=!1,B=null,U=null,F=null,q=null;this._outputColorSpace=ue;let ot=0,J=0,H=null,Y=-1,P=null,k=new Be,W=new Be,it=null,T=new ae(0),N=0,tt=e.width,ct=e.height,at=1,ut=null,dt=null,K=new Be(0,0,tt,ct),nt=new Be(0,0,tt,ct),G=!1,A=new is,O=new ja,z=!1,j=!1,X=new Re,ht=new Q,gt=new Be,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function It(){return H===null?at:1}let Z=n;function Xt(y,D){return e.getContext(y,D)}let Kt,he,Nt,Me,se,ie,V,R,mt,Dt,wt,Bt,zt,bt,At,Ht,Qt,st,Et,Pt,kt,Ut,qt;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",Zt,!1),Z===null){let D="webgl2";if(Z=Xt(D,y),Z===null)throw Xt(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(y){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),le("WebGLRenderer: "+y.message),y}function re(){Kt=new px(Z),Kt.init(),kt=new Jy(Z,Kt),he=new ix(Z,Kt,t,kt),Nt=new Zy(Z,Kt),he.reversedDepthBuffer&&f&&Nt.buffers.depth.setReversed(!0),U=Z.createFramebuffer(),F=Z.createFramebuffer(),q=Z.createFramebuffer(),Me=new _x(Z),se=new Ny,ie=new $y(Z,Kt,Nt,se,he,kt,Me),V=new dx(M),R=new g0(Z),Ut=new ex(Z,R),mt=new mx(Z,R,Me,Ut),Dt=new yx(Z,mt,R,Ut,Me),st=new xx(Z,he,ie),At=new sx(se),wt=new Dy(M,V,Kt,he,Ut,At),Bt=new tv(M,se),zt=new Oy,bt=new Gy(Kt),Qt=new tx(M,V,Nt,Dt,_,l),Ht=new Yy(M,Dt,he),qt=new ev(Z,Me,he,Nt),Et=new nx(Z,Kt,Me),Pt=new gx(Z,Kt,Me),Me.programs=wt.programs,M.capabilities=he,M.extensions=Kt,M.properties=se,M.renderLists=zt,M.shadowMap=Ht,M.state=Nt,M.info=Me}v!==Nn&&(L=new Sx(v,e.width,e.height,a,s,r));let Ot=new ou(M,Z);this.xr=Ot,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let y=Kt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Kt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(y){y===void 0||y===at||(at=y,this.setSize(tt,ct,!1))},this.getSize=function(y){return y.set(tt,ct)},this.setSize=function(y,D,et=!0){if(Ot.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=y,ct=D,e.width=Math.floor(y*at),e.height=Math.floor(D*at),et===!0&&(e.style.width=y+"px",e.style.height=D+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(tt*at,ct*at).floor()},this.setDrawingBufferSize=function(y,D,et){tt=y,ct=D,at=et,e.width=Math.floor(y*et),e.height=Math.floor(D*et),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(v===Nn){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(k)},this.getViewport=function(y){return y.copy(K)},this.setViewport=function(y,D,et,rt){y.isVector4?K.set(y.x,y.y,y.z,y.w):K.set(y,D,et,rt),Nt.viewport(k.copy(K).multiplyScalar(It()).round())},this.getScissor=function(y){return y.copy(nt)},this.setScissor=function(y,D,et,rt){y.isVector4?nt.set(y.x,y.y,y.z,y.w):nt.set(y,D,et,rt),Nt.scissor(W.copy(nt).multiplyScalar(It()).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(y){Nt.setScissorTest(G=y)},this.setOpaqueSort=function(y){ut=y},this.setTransparentSort=function(y){dt=y},this.getClearColor=function(y){return y.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,et=!0){let rt=0;if(y){let lt=!1;if(H!==null){let St=H.texture.format;lt=p.has(St)}if(lt){let St=H.texture.type,Rt=m.has(St),Ct=Qt.getClearColor(),Lt=Qt.getClearAlpha(),Ft=Ct.r,Yt=Ct.g,jt=Ct.b;Rt?(x[0]=Ft,x[1]=Yt,x[2]=jt,x[3]=Lt,Z.clearBufferuiv(Z.COLOR,0,x)):(w[0]=Ft,w[1]=Yt,w[2]=jt,w[3]=Lt,Z.clearBufferiv(Z.COLOR,0,w))}else rt|=Z.COLOR_BUFFER_BIT}D&&(rt|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(rt|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&Z.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),B=y},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),L!==null&&L.dispose(),Qt.dispose(),zt.dispose(),bt.dispose(),ie.dispose(),se.dispose(),V.dispose(),Dt.dispose(),mt.dispose(),Ut.dispose(),qt.dispose(),wt.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",ta),Ot.removeEventListener("sessionend",Br),kn.stop()};function pe(y){y.preventDefault(),oo("WebGLRenderer: Context Lost."),C=!0}function te(){oo("WebGLRenderer: Context Restored."),C=!1;let y=Me.autoReset,D=Ht.enabled,et=Ht.autoUpdate,rt=Ht.needsUpdate,lt=Ht.type;re(),Me.autoReset=y,Ht.enabled=D,Ht.autoUpdate=et,Ht.needsUpdate=rt,Ht.type=lt}function Zt(y){le("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function me(y){let D=y.target;D.removeEventListener("dispose",me),Xe(D)}function Xe(y){In(y),se.remove(y)}function In(y){let D=se.get(y).programs;D!==void 0&&(D.forEach(function(et){wt.releaseProgram(et)}),(y.isShaderMaterial||y.isNodeMaterial)&&wt.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,et,rt,lt,St){D===null&&(D=ft);let Rt=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,Ct=Mt(y,D,et,rt,lt);Nt.setMaterial(rt,Rt);let Lt=et.index,Ft=1;if(rt.wireframe===!0){if(Lt=mt.getWireframeAttribute(et),Lt===void 0)return;Ft=2}let Yt=et.drawRange,jt=et.attributes.position,Gt=Yt.start*Ft,Vt=(Yt.start+Yt.count)*Ft;St!==null&&(Gt=Math.max(Gt,St.start*Ft),Vt=Math.min(Vt,(St.start+St.count)*Ft)),Lt!==null?(Gt=Math.max(Gt,0),Vt=Math.min(Vt,Lt.count)):jt!=null&&(Gt=Math.max(Gt,0),Vt=Math.min(Vt,jt.count));let $t=Vt-Gt;if($t<0||$t===1/0)return;Ut.setup(lt,rt,Ct,et,Lt);let oe,ee=Et;if(Lt!==null&&(oe=R.get(Lt),ee=Pt,ee.setIndex(oe)),lt.isMesh)rt.wireframe===!0?(Nt.setLineWidth(rt.wireframeLinewidth*It()),ee.setMode(Z.LINES)):ee.setMode(Z.TRIANGLES);else if(lt.isLine){let _e=rt.linewidth;_e===void 0&&(_e=1),Nt.setLineWidth(_e*It()),lt.isLineSegments?ee.setMode(Z.LINES):lt.isLineLoop?ee.setMode(Z.LINE_LOOP):ee.setMode(Z.LINE_STRIP)}else lt.isPoints?ee.setMode(Z.POINTS):lt.isSprite&&ee.setMode(Z.TRIANGLES);if(lt.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))ee.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let _e=lt._multiDrawStarts,Wt=lt._multiDrawCounts,Je=lt._multiDrawCount,Se=Lt?R.get(Lt).bytesPerElement:1,gi=se.get(rt).currentProgram.getUniforms();for(let Ke=0;Ke<Je;Ke++)gi.setValue(Z,"_gl_DrawID",Ke),ee.render(_e[Ke]/Se,Wt[Ke])}else if(lt.isInstancedMesh)ee.renderInstances(Gt,$t,lt.count);else if(et.isInstancedBufferGeometry){let _e=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Wt=Math.min(et.instanceCount,_e);ee.renderInstances(Gt,$t,Wt)}else ee.render(Gt,$t)};function Fr(y,D,et,rt){B!==null&&y.isNodeMaterial&&B.setObject(rt,y),z===!0&&At.setState(y,et,!1),y.transparent===!0&&y.side===ye&&y.forceSinglePass===!1?(y.side=mn,y.needsUpdate=!0,mi(y,D,rt),y.side=hs,y.needsUpdate=!0,mi(y,D,rt),y.side=ye):mi(y,D,rt)}this.compile=function(y,D,et=null){et===null&&(et=y),B!==null&&B.renderStart(y,D,et),E=bt.get(et),E.init(D),b.push(E),et.traverseVisible(function(lt){lt.isLight&&lt.layers.test(D.layers)&&(E.pushLight(lt),lt.castShadow&&E.pushShadow(lt))}),y!==et&&y.traverseVisible(function(lt){lt.isLight&&lt.layers.test(D.layers)&&(E.pushLight(lt),lt.castShadow&&E.pushShadow(lt))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),j=this.localClippingEnabled,z=At.init(this.clippingPlanes,j),z===!0&&At.setGlobalState(this.clippingPlanes,D),B!==null&&Ht.render(E.state.shadowsArray,et,D);let rt=new Set;return y.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let St=lt.material;if(St)if(Array.isArray(St))for(let Rt=0;Rt<St.length;Rt++){let Ct=St[Rt];Fr(Ct,et,D,lt),rt.add(Ct)}else Fr(St,et,D,lt),rt.add(St)}),E=b.pop(),B!==null&&B.renderEnd(),rt},this.compileAsync=function(y,D,et=null){let rt=this.compile(y,D,et);return new Promise(lt=>{function St(){if(rt.forEach(function(Rt){let Lt=se.get(Rt).currentProgram;(Lt===void 0||Lt.isReady())&&rt.delete(Rt)}),rt.size===0){lt(y);return}setTimeout(St,10)}Kt.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let qe=null;function Qo(y){qe&&qe(y)}function ta(){kn.stop()}function Br(){kn.start()}let kn=new Pd;kn.setAnimationLoop(Qo),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(y){qe=y,Ot.setAnimationLoop(y),y===null?kn.stop():kn.start()},Ot.addEventListener("sessionstart",ta),Ot.addEventListener("sessionend",Br),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;B!==null&&B.renderStart(y,D);let et=Ot.enabled===!0&&Ot.isPresenting===!0,rt=L!==null&&(H===null||et)&&L.begin(M,H);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(D),D=Ot.getCamera()),y.isScene===!0&&y.onBeforeRender(M,y,D,H),E=bt.get(y,b.length),E.init(D),E.state.textureUnits=ie.getTextureUnits(),b.push(E),X.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?O.setFromArrayCamera(D):A.setFromProjectionMatrix(X,$n,D.reversedDepth),j=this.localClippingEnabled,z=At.init(this.clippingPlanes,j),I=zt.get(y,g.length),I.init(),g.push(I),this.info.render.frame++,Ot.enabled===!0&&Ot.isPresenting===!0){let Rt=M.xr.getDepthSensingMesh();Rt!==null&&vs(Rt,D,-1/0,M.sortObjects)}vs(y,D,0,M.sortObjects),I.finish(),B!==null&&B.updateLights(E.state.lightsArray),M.sortObjects===!0&&I.sort(ut,dt),vt=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,vt&&Qt.addToRenderList(I,y),this.info.autoReset===!0&&this.info.reset(),z===!0&&At.beginShadows();let lt=E.state.shadowsArray;if(Ht.render(lt,y,D),z===!0&&At.endShadows(),(rt&&L.hasRenderPass())===!1){let Rt=I.opaque,Ct=I.transmissive;if(E.setupLights(),D.isArrayCamera){let Lt=D.cameras;if(Ct.length>0)for(let Ft=0,Yt=Lt.length;Ft<Yt;Ft++){let jt=Lt[Ft];zr(Rt,Ct,y,jt)}vt&&Qt.render(y);for(let Ft=0,Yt=Lt.length;Ft<Yt;Ft++){let jt=Lt[Ft];Ji(I,y,jt,jt.viewport)}}else Ct.length>0&&zr(Rt,Ct,y,D),vt&&Qt.render(y),Ji(I,y,D)}H!==null&&J===0&&(ie.updateMultisampleRenderTarget(H),ie.updateRenderTargetMipmap(H)),rt&&L.end(M),y.isScene===!0&&y.onAfterRender(M,y,D),Ut.resetDefaultState(),Y=-1,P=null,b.pop(),b.length>0?(E=b[b.length-1],ie.setTextureUnits(E.state.textureUnits),z===!0&&At.setGlobalState(M.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?I=g[g.length-1]:I=null,B!==null&&B.renderEnd()};function vs(y,D,et,rt){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)et=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){let Rt=D.isArrayCamera?O:A;if(!y.frustumCulled||y.intersectsFrustum(Rt)){rt&&gt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(X);let Ct=Dt.update(y),Lt=y.material;Lt.visible&&I.push(y,Ct,Lt,et,gt.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){let Rt=D.isArrayCamera?O:A;if(!y.frustumCulled||y.intersectsFrustum(Rt)){let Ct=Dt.update(y),Lt=y.material;if(rt&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),gt.copy(y.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),gt.copy(Ct.boundingSphere.center)),gt.applyMatrix4(y.matrixWorld).applyMatrix4(X)),Array.isArray(Lt)){let Ft=Ct.groups;for(let Yt=0,jt=Ft.length;Yt<jt;Yt++){let Gt=Ft[Yt],Vt=Lt[Gt.materialIndex];Vt&&Vt.visible&&I.push(y,Ct,Vt,et,gt.z,Gt,D)}}else Lt.visible&&I.push(y,Ct,Lt,et,gt.z,null,D)}}}let St=y.children;for(let Rt=0,Ct=St.length;Rt<Ct;Rt++)vs(St[Rt],D,et,rt)}function Ji(y,D,et,rt){let{opaque:lt,transmissive:St,transparent:Rt}=y;E.setupLightsView(et),z===!0&&At.setGlobalState(M.clippingPlanes,et),rt&&Nt.viewport(k.copy(rt)),lt.length>0&&ks(lt,D,et),St.length>0&&ks(St,D,et),Rt.length>0&&ks(Rt,D,et),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function zr(y,D,et,rt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[rt.id]===void 0){let Gt=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[rt.id]=new Wn(1,1,{generateMipmaps:!0,type:Gt?fi:Nn,minFilter:Ns,samples:Math.max(4,he.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let St=E.state.transmissionRenderTarget[rt.id],Rt=rt.viewport||k;St.setSize(Rt.z*M.transmissionResolutionScale,Rt.w*M.transmissionResolutionScale);let Ct=M.getRenderTarget(),Lt=M.getActiveCubeFace(),Ft=M.getActiveMipmapLevel();M.setRenderTarget(St),M.getClearColor(T),N=M.getClearAlpha(),N<1&&M.setClearColor(16777215,.5),M.clear(),vt&&Qt.render(et);let Yt=M.toneMapping;M.toneMapping=Ti;let jt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),E.setupLightsView(rt),z===!0&&At.setGlobalState(M.clippingPlanes,rt),ks(y,et,rt),ie.updateMultisampleRenderTarget(St),ie.updateRenderTargetMipmap(St),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Vt=0,$t=D.length;Vt<$t;Vt++){let oe=D[Vt],{object:ee,geometry:_e,material:Wt,group:Je}=oe;if(Wt.side===ye&&ee.layers.test(rt.layers)){let Se=Wt.side;Wt.side=mn,Wt.needsUpdate=!0,kr(ee,et,rt,_e,Wt,Je),Wt.side=Se,Wt.needsUpdate=!0,Gt=!0}}Gt===!0&&(ie.updateMultisampleRenderTarget(St),ie.updateRenderTargetMipmap(St))}M.setRenderTarget(Ct,Lt,Ft),M.setClearColor(T,N),jt!==void 0&&(rt.viewport=jt),M.toneMapping=Yt}function ks(y,D,et){let rt=D.isScene===!0?D.overrideMaterial:null;for(let lt=0,St=y.length;lt<St;lt++){let Rt=y[lt],{object:Ct,geometry:Lt,group:Ft}=Rt,Yt=Rt.material;Yt.allowOverride===!0&&rt!==null&&(Yt=rt),Ct.layers.test(et.layers)&&kr(Ct,D,et,Lt,Yt,Ft)}}function kr(y,D,et,rt,lt,St){B!==null&&lt.isNodeMaterial&&B.setObject(y,lt),y.onBeforeRender(M,D,et,rt,lt,St),y.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),lt.onBeforeRender(M,D,et,rt,y,St),lt.transparent===!0&&lt.side===ye&&lt.forceSinglePass===!1?(lt.side=mn,lt.needsUpdate=!0,M.renderBufferDirect(et,D,rt,lt,y,St),lt.side=hs,lt.needsUpdate=!0,M.renderBufferDirect(et,D,rt,lt,y,St),lt.side=ye):M.renderBufferDirect(et,D,rt,lt,y,St),y.onAfterRender(M,D,et,rt,lt,St)}function Hr(y){let D=0;for(let et of y)et.texture!==null&&D++;return D}function mi(y,D,et){D.isScene!==!0&&(D=ft);let rt=se.get(y),lt=E.state.lights,St=E.state.shadowsArray,Rt=lt.state.version,Ct=wt.getParameters(y,lt.state,St,D,et,E.state.lightProbeGridArray),Lt=wt.getProgramCacheKey(Ct),Ft=rt.programs;rt.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,rt.fog=D.fog;let Yt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;rt.envMap=V.get(y.envMap||rt.environment,Yt),rt.envMapRotation=rt.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Ft===void 0&&(y.addEventListener("dispose",me),Ft=new Map,rt.programs=Ft,rt.programVariants=new Map);let jt=Ft.get(Lt);if(jt!==void 0){if(rt.currentProgram===jt&&rt.lightsStateVersion===Rt)return pt(y,Ct),jt}else Ct.uniforms=wt.getUniforms(y),B!==null&&y.isNodeMaterial&&B.build(y,et,Ct),y.onBeforeCompile(Ct,M),jt=wt.acquireProgram(Ct,Lt),Ft.set(Lt,jt),rt.uniforms=Ct.uniforms;let Gt=rt.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Gt.clippingPlanes=At.uniform),pt(y,Ct),rt.needsLights=_t(y),rt.lightsStateVersion=Rt,rt.needsLights&&(Gt.ambientLightColor.value=lt.state.ambient,Gt.sunLights.value=lt.state.sun,Gt.sunLightShadows.value=lt.state.sunShadow,Gt.directionalLights.value=lt.state.directional,Gt.directionalLightShadows.value=lt.state.directionalShadow,Gt.spotLights.value=lt.state.spot,Gt.spotLightShadows.value=lt.state.spotShadow,Gt.rectAreaLights.value=lt.state.rectArea,Gt.ltc_1.value=lt.state.rectAreaLTC1,Gt.ltc_2.value=lt.state.rectAreaLTC2,Gt.pointLights.value=lt.state.point,Gt.pointLightShadows.value=lt.state.pointShadow,Gt.hemisphereLights.value=lt.state.hemi,Gt.sunShadowMatrix.value=lt.state.sunShadowMatrix,Gt.sunShadowCascade.value=lt.state.sunShadowCascade,Gt.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,Gt.spotLightMatrix.value=lt.state.spotLightMatrix,Gt.spotLightMap.value=lt.state.spotLightMap,Gt.pointShadowMatrix.value=lt.state.pointShadowMatrix),rt.numLightProbeGrids=Hr(E.state.lightProbeGridArray),rt.currentProgram=jt,rt.uniformsList=null,jt}function ea(y,D,et,rt,lt){let St=se.get(y),Rt=St.currentProgram.id+","+rt+","+lt,Ct=St.programVariants.get(Rt);return Ct===void 0?(Ct=mi(y,D,et),St.programVariants.set(Rt,Ct)):(St.currentProgram=Ct,St.uniformsList=null,St.outputColorSpace=rt,St.toneMapping=lt),Ct}function $(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=Dr.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function pt(y,D){let et=se.get(y);et.outputColorSpace=D.outputColorSpace,et.batching=D.batching,et.batchingColor=D.batchingColor,et.instancing=D.instancing,et.instancingColor=D.instancingColor,et.instancingMorph=D.instancingMorph,et.skinning=D.skinning,et.morphTargets=D.morphTargets,et.morphNormals=D.morphNormals,et.morphColors=D.morphColors,et.morphTargetsCount=D.morphTargetsCount,et.numClippingPlanes=D.numClippingPlanes,et.numIntersection=D.numClipIntersection,et.vertexAlphas=D.vertexAlphas,et.vertexTangents=D.vertexTangents,et.toneMapping=D.toneMapping}function Mt(y,D,et,rt,lt){D.isScene!==!0&&(D=ft),ie.resetTextureUnits();let St=D.fog,Rt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?D.environment:null,Ct=H===null?M.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:be.workingColorSpace,Lt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,Ft=V.get(rt.envMap||Rt,Lt),Yt=rt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,jt=!!et.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Gt=!!et.morphAttributes.position,Vt=!!et.morphAttributes.normal,$t=!!et.morphAttributes.color,oe=Ti;rt.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(oe=M.toneMapping);let ee=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,_e=ee!==void 0?ee.length:0,Wt=se.get(rt),Je=E.state.lights;if(z===!0&&(j===!0||y!==P)){let He=y===P&&rt.id===Y;At.setState(rt,y,He)}let Se=!1,gi=!1;rt.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==Je.state.version||lt.isBatchedMesh&&Wt.batching===!1||!lt.isBatchedMesh&&Wt.batching===!0||lt.isBatchedMesh&&Wt.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&Wt.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&Wt.instancing===!1||!lt.isInstancedMesh&&Wt.instancing===!0||lt.isSkinnedMesh&&Wt.skinning===!1||!lt.isSkinnedMesh&&Wt.skinning===!0||lt.isInstancedMesh&&Wt.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&Wt.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&Wt.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&Wt.instancingMorph===!1&&lt.morphTexture!==null||Wt.envMap!==Ft||rt.fog===!0&&Wt.fog!==St||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==At.numPlanes||Wt.numIntersection!==At.numIntersection)||Wt.vertexAlphas!==Yt||Wt.vertexTangents!==jt||Wt.morphTargets!==Gt||Wt.morphNormals!==Vt||Wt.morphColors!==$t||Wt.morphTargetsCount!==_e||Wt.numLightProbeGrids!==Hr(E.state.lightProbeGridArray)?Se=!0:(Wt.outputColorSpace!==Ct||Wt.toneMapping!==oe)&&(gi=!0):(Se=!0,Wt.__version=rt.version);let Ke=Wt.currentProgram;(Se===!0||gi===!0)&&(Ke=gi===!0?ea(rt,D,lt,Ct,oe):mi(rt,D,lt),B&&rt.isNodeMaterial&&B.onUpdateProgram(rt,Ke,Wt));let Ii=!1,Ln=!1,Li=!1,we=Ke.getUniforms(),Ye=Wt.uniforms;if(Nt.useProgram(Ke.program)&&(Ii=!0,Ln=!0,Li=!0),rt.id!==Y&&(Y=rt.id,Ln=!0),Ii||P!==y){Nt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),we.setValue(Z,"projectionMatrix",y.projectionMatrix),we.setValue(Z,"viewMatrix",y.matrixWorldInverse);let nn=we.map.cameraPosition;nn!==void 0&&nn.setValue(Z,ht.setFromMatrixPosition(y.matrixWorld)),he.logarithmicDepthBuffer&&we.setValue(Z,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&we.setValue(Z,"isOrthographic",y.isOrthographicCamera===!0),P!==y&&(P=y,Ln=!0,Li=!0)}if(Wt.needsLights&&(Je.state.sunShadowMap.length>0&&we.setValue(Z,"sunShadowMap",Je.state.sunShadowMap,ie),Je.state.directionalShadowMap.length>0&&we.setValue(Z,"directionalShadowMap",Je.state.directionalShadowMap,ie),Je.state.spotShadowMap.length>0&&we.setValue(Z,"spotShadowMap",Je.state.spotShadowMap,ie),Je.state.pointShadowMap.length>0&&we.setValue(Z,"pointShadowMap",Je.state.pointShadowMap,ie)),lt.isSkinnedMesh){we.setOptional(Z,lt,"bindMatrix"),we.setOptional(Z,lt,"bindMatrixInverse");let He=lt.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),we.setValue(Z,"boneTexture",He.boneTexture,ie))}lt.isBatchedMesh&&(we.setOptional(Z,lt,"batchingTexture"),we.setValue(Z,"batchingTexture",lt._matricesTexture,ie),we.setOptional(Z,lt,"batchingIdTexture"),we.setValue(Z,"batchingIdTexture",lt._indirectTexture,ie),we.setOptional(Z,lt,"batchingColorTexture"),lt._colorsTexture!==null&&we.setValue(Z,"batchingColorTexture",lt._colorsTexture,ie));let ni=et.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&st.update(lt,et,Ke),(Ln||Wt.receiveShadow!==lt.receiveShadow)&&(Wt.receiveShadow=lt.receiveShadow,we.setValue(Z,"receiveShadow",lt.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&D.environment!==null&&(Ye.envMapIntensity.value=D.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=iv()),Ln){if(we.setValue(Z,"toneMappingExposure",M.toneMappingExposure),Wt.needsLights&&xt(Ye,Li),St&&rt.fog===!0&&Bt.refreshFogUniforms(Ye,St),Bt.refreshMaterialUniforms(Ye,rt,at,ct,E.state.transmissionRenderTarget[y.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let He=S,nn=0;for(let _i of E.state.lightProbeGridArray)_i.texture!==null&&(He.textures[nn]=_i.texture,He.min[nn]=_i.boundingBox.min,He.max[nn]=_i.boundingBox.max,He.resolution[nn]=_i.resolution,He.intensity[nn]=_i.intensity,nn++);for(let _i in He)He[_i].length=nn;Ye.probesSH.value=He.textures,Ye.probesMin.value=He.min,Ye.probesMax.value=He.max,Ye.probesResolution.value=He.resolution,Ye.probesIntensity.value=He.intensity}Dr.upload(Z,$(Wt),Ye,ie)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Dr.upload(Z,$(Wt),Ye,ie),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&we.setValue(Z,"center",lt.center),we.setValue(Z,"modelViewMatrix",lt.modelViewMatrix),we.setValue(Z,"normalMatrix",lt.normalMatrix),we.setValue(Z,"modelMatrix",lt.matrixWorld),rt.uniformsGroups!==void 0){let He=rt.uniformsGroups;for(let nn=0,_i=He.length;nn<_i;nn++){let bu=He[nn];qt.update(bu,Ke),qt.bind(bu,Ke)}}return Ke}function xt(y,D){y.ambientLightColor.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function _t(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return ot},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(y,D,et){let rt=se.get(y);rt.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),se.get(y.texture).__webglTexture=D,se.get(y.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:et,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let et=se.get(y);et.__webglFramebuffer=D,et.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,et=0){H=y,ot=D,J=et;let rt=null,lt=!1,St=!1;if(y){let Ct=se.get(y);if(Ct.__useDefaultFramebuffer!==void 0){Nt.bindFramebuffer(Z.FRAMEBUFFER,Ct.__webglFramebuffer),k.copy(y.viewport),W.copy(y.scissor),it=y.scissorTest,Nt.viewport(k),Nt.scissor(W),Nt.setScissorTest(it),Y=-1;return}else if(Ct.__webglFramebuffer===void 0)ie.setupRenderTarget(y);else if(Ct.__hasExternalTextures)ie.rebindTextures(y,se.get(y.texture).__webglTexture,se.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Yt=y.depthTexture;if(Ct.__boundDepthTexture!==Yt){if(Yt!==null&&se.has(Yt)&&(y.width!==Yt.image.width||y.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(y)}}let Lt=y.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(St=!0);let Ft=se.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ft[D])?rt=Ft[D][et]:rt=Ft[D],lt=!0):y.samples>0&&ie.useMultisampledRTT(y)===!1?rt=se.get(y).__webglMultisampledFramebuffer:Array.isArray(Ft)?rt=Ft[et]:rt=Ft,k.copy(y.viewport),W.copy(y.scissor),it=y.scissorTest}else k.copy(K).multiplyScalar(at).round(),W.copy(nt).multiplyScalar(at).round(),it=G;if(et!==0&&(rt=U),Nt.bindFramebuffer(Z.FRAMEBUFFER,rt)&&Nt.drawBuffers(y,rt),Nt.viewport(k),Nt.scissor(W),Nt.setScissorTest(it),lt){let Ct=se.get(y.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ct.__webglTexture,et)}else if(St){let Ct=D;for(let Lt=0;Lt<y.textures.length;Lt++){let Ft=se.get(y.textures[Lt]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Lt,Ft.__webglTexture,et,Ct)}}else if(y!==null&&et!==0){let Ct=se.get(y.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ct.__webglTexture,et)}Y=-1};function yt(y){let D=se.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=he.textureFormatReadable(y.format),D.__typeReadable=he.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,et,rt,lt,St,Rt,Ct=0){if(!(y&&y.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=se.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Rt!==void 0&&(Lt=Lt[Rt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let Ft=Nt.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Nt.bindFramebuffer(Z.READ_FRAMEBUFFER,Lt);try{let Yt=y.textures[Ct],jt=Yt.format,Gt=Yt.type;y.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ct);let Vt=yt(Yt);if(Vt.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-rt&&et>=0&&et<=y.height-lt&&Z.readPixels(D,et,rt,lt,kt.convert(jt),kt.convert(Gt),St)}finally{Nt.bindFramebuffer(Z.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(y,D,et,rt,lt,St,Rt,Ct=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=se.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Rt!==void 0&&(Lt=Lt[Rt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(D>=0&&D<=y.width-rt&&et>=0&&et<=y.height-lt){let Ft=Nt.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Nt.bindFramebuffer(Z.READ_FRAMEBUFFER,Lt);let Yt=y.textures[Ct],jt=Yt.format,Gt=Yt.type;y.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ct);let Vt=yt(Yt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,$t),Z.bufferData(Z.PIXEL_PACK_BUFFER,St.byteLength,Z.STREAM_READ),Z.readPixels(D,et,rt,lt,kt.convert(jt),kt.convert(Gt),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Nt.bindFramebuffer(Z.READ_FRAMEBUFFER,Ft);let oe=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await jf(Z,oe,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,$t),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,St),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer($t),Z.deleteSync(oe),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,et=0){let rt=Math.pow(2,-et),lt=Math.floor(y.image.width*rt),St=Math.floor(y.image.height*rt),Rt=D!==null?D.x:0,Ct=D!==null?D.y:0;ie.setTexture2D(y,0),Nt.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,et,0,0,Rt,Ct,lt,St),Nt.unbindTexture()},this.copyTextureToTexture=function(y,D,et=null,rt=null,lt=0,St=0){let Rt,Ct,Lt,Ft,Yt,jt,Gt,Vt,$t,oe=y.isCompressedTexture?y.mipmaps[St]:y.image;if(et!==null)Rt=et.max.x-et.min.x,Ct=et.max.y-et.min.y,Lt=et.isBox3?et.max.z-et.min.z:1,Ft=et.min.x,Yt=et.min.y,jt=et.isBox3?et.min.z:0;else{let we=Math.pow(2,-lt);Rt=Math.floor(y.width*we),Ct=Math.floor(y.height*we),y.isDataArrayTexture?Lt=oe.depth:y.isData3DTexture?Lt=Math.floor(oe.depth*we):Lt=1,Ft=0,Yt=0,jt=0}rt!==null?(Gt=rt.x,Vt=rt.y,$t=rt.z):(Gt=0,Vt=0,$t=0);let ee=kt.convert(D.format),_e=kt.convert(D.type),Wt;D.isData3DTexture?(ie.setTexture3D(D,0),Wt=Z.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(ie.setTexture2DArray(D,0),Wt=Z.TEXTURE_2D_ARRAY):(ie.setTexture2D(D,0),Wt=Z.TEXTURE_2D),Nt.activeTexture(Z.TEXTURE0),Nt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,D.flipY),Nt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),Nt.pixelStorei(Z.UNPACK_ALIGNMENT,D.unpackAlignment);let Je=Nt.getParameter(Z.UNPACK_ROW_LENGTH),Se=Nt.getParameter(Z.UNPACK_IMAGE_HEIGHT),gi=Nt.getParameter(Z.UNPACK_SKIP_PIXELS),Ke=Nt.getParameter(Z.UNPACK_SKIP_ROWS),Ii=Nt.getParameter(Z.UNPACK_SKIP_IMAGES);Nt.pixelStorei(Z.UNPACK_ROW_LENGTH,oe.width),Nt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,oe.height),Nt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ft),Nt.pixelStorei(Z.UNPACK_SKIP_ROWS,Yt),Nt.pixelStorei(Z.UNPACK_SKIP_IMAGES,jt);let Ln=y.isDataArrayTexture||y.isData3DTexture,Li=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let we=se.get(y),Ye=se.get(D),ni=se.get(we.__renderTarget),He=se.get(Ye.__renderTarget);Nt.bindFramebuffer(Z.READ_FRAMEBUFFER,ni.__webglFramebuffer),Nt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let nn=0;nn<Lt;nn++)Ln&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,se.get(y).__webglTexture,lt,jt+nn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,se.get(D).__webglTexture,St,$t+nn)),Z.blitFramebuffer(Ft,Yt,Ft+Rt,Yt+Ct,Gt,Vt,Gt+Rt,Vt+Ct,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Nt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(lt!==0||y.isRenderTargetTexture||se.has(y)){let we=se.get(y),Ye=se.get(D);Nt.bindFramebuffer(Z.READ_FRAMEBUFFER,F),Nt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,q);for(let ni=0;ni<Lt;ni++)Ln?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,we.__webglTexture,lt,jt+ni):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,we.__webglTexture,lt),Li?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ye.__webglTexture,St,$t+ni):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ye.__webglTexture,St),lt!==0?Z.blitFramebuffer(Ft,Yt,Ft+Rt,Yt+Ct,Gt,Vt,Gt+Rt,Vt+Ct,Z.COLOR_BUFFER_BIT,Z.NEAREST):Li?Z.copyTexSubImage3D(Wt,St,Gt,Vt,$t+ni,Ft,Yt,Rt,Ct):Z.copyTexSubImage2D(Wt,St,Gt,Vt,Ft,Yt,Rt,Ct);Nt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Li?y.isDataTexture||y.isData3DTexture?Z.texSubImage3D(Wt,St,Gt,Vt,$t,Rt,Ct,Lt,ee,_e,oe.data):D.isCompressedArrayTexture?Z.compressedTexSubImage3D(Wt,St,Gt,Vt,$t,oe.width,oe.height,Lt,ee,oe.data):Z.texSubImage3D(Wt,St,Gt,Vt,$t,Rt,Ct,Lt,ee,_e,oe):y.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,St,Gt,Vt,Rt,Ct,ee,_e,oe.data):y.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,St,Gt,Vt,oe.width,oe.height,ee,oe.data):Z.texSubImage2D(Z.TEXTURE_2D,St,Gt,Vt,Rt,Ct,ee,_e,oe);Nt.pixelStorei(Z.UNPACK_ROW_LENGTH,Je),Nt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Se),Nt.pixelStorei(Z.UNPACK_SKIP_PIXELS,gi),Nt.pixelStorei(Z.UNPACK_SKIP_ROWS,Ke),Nt.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ii),St===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&Z.generateMipmap(Wt),Nt.unbindTexture()},this.initRenderTarget=function(y){se.get(y).__webglFramebuffer===void 0&&ie.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?ie.setTextureCube(y,0):y.isData3DTexture?ie.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?ie.setTexture2DArray(y,0):ie.setTexture2D(y,0),Nt.unbindTexture()},this.resetState=function(){ot=0,J=0,H=null,Nt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var Hd={type:"change"},lu={type:"start"},Vd={type:"end"},mc=new ki,Gd=new An,sv=Math.cos(70*tn.DEG2RAD),an=new Q,Un=2*Math.PI,De={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},au=1e-6,gc=class extends Lo{constructor(t,e=null){super(t,e),this.state=De.NONE,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ls.ROTATE,MIDDLE:ls.DOLLY,RIGHT:ls.PAN},this.touches={ONE:cs.ROTATE,TWO:cs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new Vn,this._lastTargetPosition=new Q,this._quat=new Vn().setFromUnitVectors(t.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new as,this._sphericalDelta=new as,this._scale=1,this._panOffset=new Q,this._rotateStart=new Tt,this._rotateEnd=new Tt,this._rotateDelta=new Tt,this._panStart=new Tt,this._panEnd=new Tt,this._panDelta=new Tt,this._dollyStart=new Tt,this._dollyEnd=new Tt,this._dollyDelta=new Tt,this._dollyDirection=new Q,this._mouse=new Tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ov.bind(this),this._onPointerDown=rv.bind(this),this._onPointerUp=av.bind(this),this._onContextMenu=pv.bind(this),this._onMouseWheel=hv.bind(this),this._onKeyDown=uv.bind(this),this._onTouchStart=fv.bind(this),this._onTouchMove=dv.bind(this),this._onMouseDown=lv.bind(this),this._onMouseMove=cv.bind(this),this._interceptControlDown=mv.bind(this),this._interceptControlUp=gv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=De.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Hd),this.update(),this.state=De.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;an.copy(e).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===De.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Un:n>Math.PI&&(n-=Un),s<-Math.PI?s+=Un:s>Math.PI&&(s-=Un),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),e.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=an.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new Q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new Q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(mc.origin.copy(this.object.position),mc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(mc.direction))<sv?this.object.lookAt(this.target):(Gd.setFromNormalAndCoplanarPoint(this.object.up,this.target),mc.intersectPlane(Gd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>au||8*(1-this._lastQuaternion.dot(this.object.quaternion))>au||this._lastTargetPosition.distanceToSquared(this.target)>au?(this.dispatchEvent(Hd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Un/60*this.autoRotateSpeed*t:Un/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){an.setFromMatrixColumn(e,0),an.multiplyScalar(-t),this._panOffset.add(an)}_panUp(t,e){this.screenSpacePanning===!0?an.setFromMatrixColumn(e,1):(an.setFromMatrixColumn(e,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(t),this._panOffset.add(an)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;an.copy(s).sub(this.target);let r=an.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Tt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function rv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ov(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function av(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vd),this.state=De.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function lv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=De.DOLLY;break;case ls.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=De.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=De.ROTATE}break;case ls.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=De.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=De.PAN}break;default:this.state=De.NONE}this.state!==De.NONE&&this.dispatchEvent(lu)}function cv(i){switch(this.state){case De.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case De.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case De.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function hv(i){this.enabled===!1||this.enableZoom===!1||this.state!==De.NONE||(i.preventDefault(),this.dispatchEvent(lu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Vd))}function uv(i){this.enabled!==!1&&this._handleKeyDown(i)}function fv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case cs.ROTATE:if(this.enableRotate===!1){this.state=De.NONE;break}this._handleTouchStartRotate(i),this.state=De.TOUCH_ROTATE;break;case cs.PAN:if(this.enablePan===!1){this.state=De.NONE;break}this._handleTouchStartPan(i),this.state=De.TOUCH_PAN;break;default:this.state=De.NONE}break;case 2:switch(this.touches.TWO){case cs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=De.TOUCH_DOLLY_PAN;break;case cs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=De.TOUCH_DOLLY_ROTATE;break;default:this.state=De.NONE}break;default:this.state=De.NONE}this.state!==De.NONE&&this.dispatchEvent(lu)}function dv(i){switch(this._trackPointer(i),this.state){case De.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case De.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case De.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case De.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=De.NONE}}function pv(i){this.enabled!==!1&&i.preventDefault()}function mv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function gv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ve={w:1316,d:944},xc=-31,un=205,Wd=260,Xd=[[0,0,1316,32],[0,0,32,944],[1284,0,1316,944],[0,912,383.5,944],[351,862,383.5,944],[351,862,965.5,894],[932.5,862,965.5,944],[932.5,912,1316,944],[217,32,227,402],[217,364.5,227,552],[32,211.5,217,221.5],[557,32,567,364.5],[867,32,877,364.5],[217,364.5,877,392],[32,552,965.5,579],[351,579,361.5,912],[607.5,579,617.5,862],[804,579,814,862],[814,715.5,965.5,725],[954.5,552,965.5,862],[556,579,607.5,616]],yc=[[217,37,227,117],[217,402,227,492],[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579],[698,552,798.5,579],[814,552,903.5,579],[607.5,767,617.5,857],[804,730,814,800],[698.5,862,798,894]],vc=[{id:"wejsciowe",hinge:[792.5,862],closed:[-1,0],swing:[0,-1],w:88.5,exterior:!0},{id:"kotlownia",hinge:[617.5,852],closed:[0,-1],swing:[1,0],w:80,glass:0},{id:"wiatrolap",hinge:[704,552],closed:[1,0],swing:[0,-1],w:89,glass:0},{id:"wc",hinge:[899,552],closed:[-1,0],swing:[0,-1],w:80.5,glass:2},{id:"pokoj_pd",hinge:[345.5,579],closed:[-1,0],swing:[0,1],w:80,glass:5},{id:"sypialnia",hinge:[266,364.5],closed:[1,0],swing:[0,-1],w:80,glass:5},{id:"pokoj_pn",hinge:[783,364.5],closed:[-1,0],swing:[0,-1],w:80,glass:5},{id:"garderoba",hinge:[227,42],closed:[0,1],swing:[1,0],w:70,glass:5},{id:"lazienka",hinge:[227,406.5],closed:[0,1],swing:[1,0],w:80,glass:2}],qo={id:"spizarnia",x:800,y0:726,y1:804,travel:72,open:.25,glass:5},qi=[{id:"sypialnia",rect:[297,0,437,32],z0:0,z1:230,outer:"n",depth:19,sashes:["sypialnia_l","sypialnia_p"]},{id:"pokoj_pn",rect:[637,0,777,32],z0:90,z1:230,outer:"n",depth:19,sashes:["pokoj_pn_l","pokoj_pn_p"]},{id:"salon",rect:[946,0,1215,32],z0:0,z1:230,outer:"n",depth:16,sashes:["salon",null],psk:!0},{id:"jadalnia",rect:[1284,426.5,1316,517],z0:0,z1:230,outer:"e",depth:19,sashes:["jadalnia"]},{id:"lazienka",rect:[0,301,32,421],z0:160,z1:230,outer:"w",depth:19,sashes:["lazienka"]},{id:"pokoj_pd",rect:[121.5,912,261.5,944],z0:90,z1:230,outer:"s",depth:19,sashes:["pokoj_pd_l","pokoj_pd_p"]},{id:"kotlownia",rect:[452.5,862,542.5,894],z0:90,z1:210,outer:"s",depth:19,sashes:["kotlownia"]},{id:"kuchnia",rect:[1054,912,1194,944],z0:90,z1:230,outer:"s",depth:19,sashes:["kuchnia_l","kuchnia_p"]}],Yi=[{id:"garderoba",name:"Garderoba",floor:"panel",rect:[32,32,217,211.5],progi:[[217,37,227,117]]},{id:"lazienka",name:"Łazienka",floor:"jasny",rect:[32,221.5,217,552],label:[168,520],progi:[[217,402,227,492]]},{id:"sypialnia",name:"Sypialnia",floor:"panel",rect:[227,32,557,364.5],label:[318,335]},{id:"pokoj_pn",name:"Pokój",floor:"panel",rect:[567,32,867,364.5],label:[622,341]},{id:"salon",name:"Salon",floor:"gres",rect:[877,32,1284,364.5]},{id:"jadalnia",name:"Jadalnia",floor:"gres",rect:[877,364.5,1284,579],poly:[[877,364.5],[1284,364.5],[1284,579],[965.5,579],[965.5,552],[877,552]]},{id:"kuchnia",name:"Kuchnia",floor:"gres",rect:[965.5,579,1284,912]},{id:"przedpokoj",name:"Przedpokój",floor:"gres",rect:[227,392,877,552],progi:[[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579]]},{id:"pokoj_pd",name:"Pokój",floor:"panel",rect:[32,579,351,912],label:[292,700]},{id:"kotlownia",name:"Kotłownia",floor:"beton",rect:[361.5,579,607.5,862]},{id:"wiatrolap",name:"Wiatrołap",floor:"marmur",rect:[617.5,579,804,862],label:[718,752],progi:[[698,552,798.5,579],[607.5,767,617.5,857]]},{id:"wc",name:"WC",floor:"bialy",rect:[814,579,954.5,715.5],label:[848,594],progi:[[814,552,903.5,579]]},{id:"spizarnia",name:"Spiżarnia",floor:"marmur",rect:[814,725,954.5,862],progi:[[804,730,814,800]]}],qd=[{room:"wc",n:"s",at:579,span:[814,954.5],joint:879.5,door:[814,903.5]},{room:"wc",n:"n",at:715.5,span:[814,954.5],joint:889},{room:"wc",n:"e",at:814,span:[579,715.5],joint:640.5},{room:"wc",n:"w",at:954.5,span:[579,715.5],joint:640.5}],Yo={room:"wc",rect:[936.5,579.4,954.1,667],h:120},On={room:[814,579,954.5,715.5],toilet:{wall:936.5,y:635,len:52,width:36,top:43},flush:{w:24,h:17,z:102},vanity:{rect:[825,677.5,873,715.1],bottom:30,top:86},shelf:{rect:[920,687,951,713],h:78,trays:[10,38,66]},mirror:{x:851,z:171,r:24,hook:221,wall:715.5},plafon:{x:884,y:647,r:15},wallArt:{y:637,z:172,w:26,h:28}},wn={room:[227,32,557,364.5],walls:[{n:"s",at:32,span:[227,557],color:10984902,open:[297,437,230]},{n:"n",at:364.5,span:[227,557],color:10984902,open:[261.5,351]},{n:"e",at:227,span:[32,364.5],color:10984902,open:[37,117]},{n:"w",at:557,span:[32,364.5],color:10984902}],bed:{y:212,w:180,len:200,head:6},stand:{w:45,d:38,h:42},stands:[[336,1],[88,-1]],chest:{y0:146,y1:282,d:40,h:86},tv:{w:110,h:63},rug:[274,150,338,290],curtains:{rod:[250,492],z:244,panels:[[256,312],[424,486]]},picture:{x:462,z:165,w:23,h:31},switches:[[362,378],[388,396]],chandelier:{x:392,y:198,canopy:19,power2:25,power1:14,adapt:.02,pendants:{sypialnia_2:[[-11,8,82],[12,5,52]],sypialnia_1:[[0,-12,68]]}}},Pe={room:[567,32,867,364.5],walls:[{n:"s",at:32,span:[567,867],color:10263714,open:[637,777,230,90]},{n:"n",at:364.5,span:[567,867],color:12826296,open:[698,788]},{n:"e",at:567,span:[32,364.5],color:12826296},{n:"w",at:867,span:[32,364.5],color:10263714}],sofa:[568.5,112,656,312],desk:{rect:[646,45,786,107],h:74},chair:{x:712,y:126},wardrobe:{rect:[815,34,865.5,124],h:185},trolley:{rect:[832,129,864,161],h:80},chest:{rect:[821,167,865.5,281],h:85},shelf:{rect:[826,284,865.5,362],h:130},rug:[680,158,768,312],tables:{x:724,ys:[193,239],a:45,h:42},blind:{rod:[617,797],z:246,span:[626,788],bottom:160},clock:{y:228,z:185,r:18},poster:{y:216,z:200,w:34,h:46},tiles:{x:605,z:180,a:15,cells:[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3]],power:7},switches:[[655,663],[672,680]],lamp:{x:717,y:198,r:21,top:235,bottom:197,power:34,adapt:.012}},Oe={room:[32,579,351,912],walls:[{n:"s",at:579,span:[32,351],color:10726056,open:[261.5,351]},{n:"n",at:912,span:[32,351],color:10726056,open:[121.5,261.5,230,90]},{n:"e",at:32,span:[579,912],color:10726056},{n:"w",at:351,span:[579,912],color:2763056}],corner:{x:122,y:674,d:38,h:194},shelves:[[674.5,730],[821,876]],chest:{y0:730.5,y1:820.5,h:119.5},depth:37,tv:{w:85,h:56},desk:{rect:[122.5,581,241,657],h:72},chair:{x:193,y:678},posters:{xs:[156,188,220],z:168.3,w:29,h:40},switches:[[204,212],[227,235]],sofa:[242,766,350,911],graffiti:{y:826.5,z:160,w:100,h:70},rug:{x:172.5,y:830,r:51},table:{x:173,y:832,a:41,h:45},basket:{x:50,y:893},blind:{rod:[98,285],z:246,span:[110,273],bottom:160},strip:{x:349,y:910,power:9},lamp:{x:191.5,y:745,z:215,power:26,adapt:.012}},ln={room:[32,221.5,217,552],walls:[{n:"s",at:221.5,span:[32,217],joint:37},{n:"e",at:32,span:[221.5,456],joint:251,open:[301,421,230,160]},{n:"e",at:32,span:[456,552],joint:462,dark:!0},{n:"n",at:552,span:[32,128],joint:38,dark:!0},{n:"n",at:552,span:[128,217],joint:128},{n:"w",at:217,span:[221.5,552],joint:312,open:[402,492]}],band:120,bath:{rect:[33,222.5,208,297],h:57},mixer:{x:128,shower:104,z:86},vanity:{rect:[170,303,216.5,391],bottom:33,top:78},mirror:{y:352,z:155,w:72,h:50},switches:[[299,307],[307.4,315.4]],cistern:{rect:[32.5,328,53,388],h:108},toilet:{y:358,len:53,width:37,top:43},paper:{x:62,y:397},rack:{rect:[34,410,66,444],h:80},shower:{rect:[33,462,123,551],h:5,glass:195,column:76},rug:[92,316,150,416],pendants:[[128,292],[128,470]],lamp:{x:128,y:384,z:200,power:30,adapt:.022}},Cn={room:[617.5,579,804,862],walls:[{n:"s",at:579,span:[617.5,804],color:8365499,open:[698,798.5]},{n:"n",at:862,span:[617.5,804],color:8365499,open:[698.5,798]},{n:"e",at:617.5,span:[579,862],color:8365499,open:[767,857]},{n:"w",at:804,span:[579,862],color:8365499,open:[730,800]}],cabinet:{rect:[618.5,581,656,627],h:206,split:166},bench:{y1:731,h:46,panel:204,rail:[160,177]},vase:{x:634,y:744},mats:{leaves:[710,584,788,626],entrance:[704,803,784,857]},charms:[[684,168],[658,163]],switches:[667,691],keys:{y0:818,y1:846,z:152},plafon:{x:711,y:712,r:21,power:32,adapt:.022}},Yd=["plakat_1","plakat_2","plakat_3","obraz","szalik","koszulka"],cu=["lustro_wc","sypialnia_2","sypialnia_1","panele_pn","pasek_pd"],Zd=[[826,-190,1266,0,-2],[826,-225,1266,-190,-11.5],[826,-260,1266,-225,-21],[383.5,894,932.5,951,-4.5],[383.5,951,932.5,979,-19]],Zo={x:[383.5,932.5],levels:[[894,952,-2,-16.5,4],[952,981,-16.5,xc,2]],skirting:8},Qn={over:60,soffit:233,fascia:270,pitch:30,chimney:[551,575,613,620],chimneyTop:596},gn={x0:383.5,x1:932.5,y:894},_c=(i,t,e)=>Array.from({length:e},(n,s)=>i+(t-i)*s/(e-1)),Fs=(()=>{let i=Qn.over/2,t=_c(-i,ve.w+i,4),e=-i,n=ve.d+i,s=ve.d/2;return[[t[0],n],[t[1],n],[t[2],n],[t[3],n],[t[3],s],[t[3],e],[t[2],e],[t[1],e],[t[0],e],[t[0],s]].map(([r,o],a)=>({n:a+1,x:r,y:o,group:[0,3,5,8].includes(a)?"halogen_rogi":"halogen_srodki"}))})(),$d=(()=>{let t=ve.d+15,e=gn.y+15,n=gn.x1-15,s=gn.x0+15;return[..._c(ve.w+15,n,9).map(r=>({x:r,y:t})),..._c(n,s,12).map(r=>({x:r,y:e})),..._c(s,-15,9).map(r=>({x:r,y:t}))]})(),Sc=(()=>{let i=[29,33,25,34,38,25,33,27,39,32,40,32,26,23,40,31,28,38,33,25,39,34],t=Qn.over+3,e=[[-t,-t],[ve.w+t,-t],[ve.w+t,ve.d+t],[-t,ve.d+t]],n=[];return e.forEach(([s,r],o)=>{let[a,l]=e[(o+1)%4],c=Math.round(Math.hypot(a-s,l-r)/20);for(let h=0;h<c;h++)n.push({x:s+(a-s)*h/c,y:r+(l-r)*h/c,len:i[n.length%i.length]})}),n})(),Mc=["halogen_rogi","halogen_srodki","led_front","sople"];{let i=(n,s)=>{for(let[r,o]of s){if(!fe[n].includes(r))throw new Error(`Inna wersja three: ${n}`);fe[n]=fe[n].replaceAll(r,o)}},t="varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];",e=[["vPointShadowCoord[ i ]","( pointShadowMatrix[ i ] * vPointShadowWorld )"]];i("shadowmap_pars_vertex",[[t,"varying vec4 vPointShadowWorld;"]]),i("shadowmap_vertex",[["vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;","vPointShadowWorld = shadowWorldPosition;"]]),i("shadowmap_pars_fragment",[[t,`varying vec4 vPointShadowWorld;
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];`]]),i("lights_fragment_begin",e),i("shadowmask_pars_fragment",e)}function Fn(i,t,e,n){let s=new Co(16777215,0,1100,.45);return s.position.set(t,e,n),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{near:10,far:1100}),s.shadow.bias=-1e-4,s.shadow.normalBias=1,s.shadow.radius=3,s.shadow.autoUpdate=!1,s.visible=!1,i.add(s),{tint(r,o){s.color.setRGB(...r.map(a=>a/255),ue),s.intensity=o},refresh(){s.shadow.needsUpdate=!0},set(r,o,a){s.visible=r,s.color.setRGB(...o.map(l=>l/255),ue),s.intensity=a,s.shadow.needsUpdate=!0}}}function bc(i){let t;return e=>{t??=[...new Set(i())].map(n=>[n,n.color.clone()]);for(let[n,s]of t)n.color.copy(s).multiplyScalar(e)}}var hu=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new pn(n);return s.colorSpace=ue,s.anisotropy=8,s};function Jd({add:i,box:t,rod:e,mat:n}){let s=17,r=()=>(s=s*16807%2147483647)/2147483647,o=n(1776413,{roughness:.5}),a=n(13214546,{roughness:.3,metalness:.4}),l=(M,C,B,U,F,q,ot)=>i(new Ee(M,C,B,28),U,F,q+B/2,ot),c=(M,C,B,U,F,q=1,ot=1,J=1)=>i(new Fe(M,24,16).scale(q,ot,J),C,B,U,F),h=(M,C,B,U,[F,q],ot,J,H)=>{let Y=[];for(let k=0;k<U;k++){let W=r()*Math.PI*2,it=F+r()*(q-F),T=ot*(.2+r()*.8),N=-Math.sin(W),tt=Math.cos(W),ct=at=>[M+Math.cos(W)*(1+T*at*at),C+it*(at-.18*at*at*T/ot),B+Math.sin(W)*(1+T*at*at)];for(let at=0;at<5;at++){let ut=ct(at/5),dt=ct((at+1)/5),K=J*(1-at/5),nt=J*(1-(at+1)/5),G=[ut[0]-N*K,ut[1],ut[2]-tt*K],A=[ut[0]+N*K,ut[1],ut[2]+tt*K],O=[dt[0]+N*nt,dt[1],dt[2]+tt*nt],z=[dt[0]-N*nt,dt[1],dt[2]-tt*nt];Y.push(...G,...A,...O,...G,...O,...z)}}let P=new Ae;P.setAttribute("position",new ne(Y,3)),P.computeVertexNormals(),i(P,H)},u=n(5073724,{side:ye}),f=n(3360570,{side:ye}),[d,_,v,p]=On.shelf.rect,[m,x,w]=On.shelf.trays.map(M=>M+1),S=(_+p)/2;{let M=v-11;l(6,5,12,o,M,w,S),h(M,w+11,S,70,[38,72],13,.45,u);for(let[C,B,U]of[[7,-8,74],[-10,-4,70]])e([M,w+11,S],[M+C,w+U-8,S+B],.25,n(12167288)),c(2.4,n(15128244,{roughness:1}),M+C*1.08,w+U,S+B*1.08,1,3.6,1)}{let M=d+7.5;l(3.6,3.6,9,n(10119989,{roughness:.5}),M,w,S-3),l(3.9,3.9,12,n(14674154,{transparent:!0,opacity:.35,roughness:.1,depthWrite:!1}),M,w,S-3).castShadow=!1,l(2.6,2.6,2,n(12159573),M,w+12,S-3)}t([d+5,_+3,v-5,p-3],x,x+.8,n(5600636,{roughness:1})),l(4.6,3.8,7,o,(d+v)/2,x+.8,S),h((d+v)/2,x+7.5,S,26,[6,10],5,.8,f);{let M=d+9,C=S-5;l(3.2,2.8,5,o,M,m,C),e([M,m+5,C],[M+1,m+13,C],.3,u);for(let[B,U,F]of[[0,13,0],[-3,11,1],[3.5,12,-1],[1,16,1]])c(2.3,n(14256796,{roughness:.9}),M+B,m+U,C+F,1,.7,1),c(.8,n(11026268),M+B,m+U+1,C+F)}{let M=v-9,C=S+3;l(3.6,3.6,.6,o,M,m,C),i(new je(3.9,.3,8,40).rotateX(Math.PI/2),n(6253170,{roughness:.3}),M,m+1,C),c(5,n(3422011,{roughness:1}),M,m+4.9,C,1,.9,1)}{let{rect:[M,,C,B],top:U}=On.vanity,F=(M+C)/2+12,q=B-5,ot=new ge({roughness:.3,map:hu(256,256,(J,H,Y)=>{J.fillStyle="#19181a",J.fillRect(0,0,H,Y);for(let P=0;P<7;P++){let k=r()*H,W=r()*Y;J.beginPath(),J.moveTo(k,W);for(let it=0;it<6;it++)J.lineTo(k+=(r()-.3)*50,W+=(r()-.4)*50);J.strokeStyle=P%3?"#b98f45":"#d8d2c8",J.lineWidth=1.5+r()*2.5,J.stroke()}})});l(3.4,3.4,13,ot,F,U,q),l(1.4,1.4,2,a,F,U+13,q),l(.5,.5,3,a,F,U+15,q),e([F,U+18,q+1],[F,U+17.6,q-4],.6,a)}let[I,E,g]=Yo.rect,b=Yo.h,L=(I+g)/2;{let M=E+11;l(6.2,6.2,9,a,L,b,M),l(6.5,6.5,2,a,L,b+8,M);let C=b+10;t([L-3,M-3,L+3,M+3],C+.4,C+3.5,n(12618302,{roughness:.4})),t([L-3.4,M-3.4,L+3.4,M+3.4],C,C+8.5,n(15199726,{transparent:!0,opacity:.4,roughness:.1,depthWrite:!1})).castShadow=!1,l(1.6,1.6,2.5,n(13225168,{roughness:.25,metalness:.35}),L,C+8.5,M);for(let[B,U]of[[-3,-6],[2,-4],[3,1],[-2,4],[1,7]])e([L,C+3,M],[L+B,C+22,M+U],.22,n(12618318))}{let M=E+26,C=42,B=20,U=g-7,F=[[0,6],[3,9.5],[0,13],[31,13],[31,17],[C,9.5],[31,2],[31,6]],q=new Ce(F.map(P=>new Tt(...P))),ot=P=>P.rotateY(-Math.PI/2),J=n(12853279,{roughness:.5});i(ot(new ze(q,{depth:2,bevelEnabled:!1})),J,U,b,M),t([U-2,M+3,U,M+7],b,b+7,J),t([U-2,M+26,U,M+30],b,b+7,J);let H=new ge({transparent:!0,roughness:.6,depthWrite:!1,map:hu(840,400,P=>{P.textAlign="center",P.lineJoin="round",P.strokeStyle="#c4201f",P.fillStyle="#f4efe8",P.font="italic bold 170px Georgia, serif",P.lineWidth=34,P.strokeText("Santa",330,142),P.fillText("Santa",330,142),P.font="bold 84px Arial, sans-serif",P.fillText("Stop here!",350,228)})});i(ot(new Ve(C,B)),H,U-2.15,b+B/2,M+C/2).castShadow=!1;let Y=n(16447212,{roughness:.3});for(let[P,k]of[[5,6.7],[11,6.7],[17,6.7],[23,6.7],[29,6.7],[32.4,4.6],[35.6,7],[38.8,9.5],[35.6,12],[32.4,14.4]])c(.7,Y,U-2.3,b+k,M+P)}{let{y:M,z:C,w:B,h:U}=On.wallArt,F=On.room[0]+.5,q=new ge({roughness:.8,map:hu(520,560,(H,Y,P)=>{H.fillStyle="#27474a",H.fillRect(0,0,Y,P),H.fillStyle="#d9bd8e",H.fillRect(10,10,Y-20,P-20);let k=(T,N,tt,ct)=>{H.fillStyle=ct;for(let at of[0,Math.PI/4])H.save(),H.translate(T,N),H.rotate(at),H.fillRect(-tt,-tt,2*tt,2*tt),H.restore()},W=46;for(let T=36;T<Y-20;T+=W*.96)for(let N=36;N<P-20;N+=W*.97){if(T>80&&T<Y-80&&N>80&&N<P-80)continue;let tt=(Math.round(T/W)+Math.round(N/W))%2;k(T,N,13,tt?"#1f5a60":"#8a6a45"),k(T,N,6,"#e7d1a8")}H.fillStyle="#e6cfa4",H.fillRect(74,74,Y-148,P-148),H.strokeStyle="#9c7a4d",H.lineWidth=3,H.strokeRect(74,74,Y-148,P-148);for(let T=130;T<P-100;T+=34)H.beginPath(),H.moveTo(78,T),H.lineTo(Y-78,T),H.globalAlpha=.35,H.stroke(),H.globalAlpha=1;let it=Y/2;H.beginPath(),H.moveTo(it-72,P-118),H.lineTo(it-72,250),H.arc(it,250,72,Math.PI,0),H.lineTo(it+72,P-118),H.closePath(),H.fillStyle="#b4c1c7",H.fill(),H.lineWidth=12,H.strokeStyle="#2c2a28",H.stroke(),H.fillStyle="#6b4c2c",H.font="bold 34px Georgia, serif",H.textAlign="center",H.fillText("TUNISIA",it,P-84)})}),ot=H=>H*B/520,J=n(11571039);t([F,M-B/2,F+1.2,M+B/2],C-U/2,C+U/2,J),i(new Ve(B,U).rotateY(Math.PI/2),q,F+1.3,C,M).castShadow=!1,t([F+1.2,M-ot(115),F+3.4,M+ot(115)],C+U/2-ot(150),C+U/2-ot(112),n(3116966,{roughness:.6}));for(let[H,Y]of[[-1,10119740],[1,2382430]]){let P=i(new Le(.4,ot(250),ot(72)).translate(0,0,H*ot(36)),n(Y),F+1.6,C-ot(52),M+H*ot(76));P.rotation.y=H*1.05}}}var _v=Array.from({length:13},(i,t)=>new ae().setHSL(t/12,1,.55)),xv=.62,yv=34;function Kd({root:i,mat:t,wallHeight:e,surfaces:n=[]}){let s=new Map,r=(T,N)=>{let tt=t(T,N);return s.has(tt)||s.set(tt,tt.clone()),s.get(tt)},o=new Te;o.userData.tap=["room","wc"],i.add(o);let a=(T,N,tt=0,ct=0,at=0,ut=o)=>{let dt=new Ue(T,N);return dt.position.set(tt,ct,at),dt.castShadow=dt.receiveShadow=!0,ut.add(dt),dt},l=([T,N,tt,ct],at,ut,dt,K)=>a(new Le(tt-T,ut-at,ct-N),dt,(T+tt)/2,(at+ut)/2,(N+ct)/2,K),c=([T,N,tt,ct],[at,ut,dt,K],nt,G,A)=>{let O=new Ce([[T,-N],[tt,-N],[tt,-ct],[T,-ct]].map(z=>new Tt(...z)));return O.holes.push(new bn([[at,-ut],[dt,-ut],[dt,-K],[at,-K]].map(z=>new Tt(...z)))),a(new ze(O,{depth:G-nt,bevelEnabled:!1}).rotateX(-Math.PI/2),A,0,nt)},h=(T,N,tt,ct,at)=>{let ut=new Q(...T),dt=new Q(...N),K=a(new Ee(tt,tt,ut.distanceTo(dt),12),ct,0,0,0,at);return K.position.copy(ut).add(dt).multiplyScalar(.5),K.quaternion.setFromUnitVectors(new Q(0,1,0),dt.sub(ut).normalize()),K},u=r(15987180,{roughness:.25}),f=r(13225168,{roughness:.25,metalness:.35}),d=r(1776413,{roughness:.5});{let{wall:T,y:N,len:tt,width:ct,top:at}=On.toilet,ut=[],dt=tt*.45;ut.push([0,-ct*.46]);for(let X=0;X<=24;X++){let ht=-Math.PI/2+Math.PI*X/24;ut.push([dt+Math.cos(ht)*(tt-dt),Math.sin(ht)*ct/2])}ut.push([0,ct*.46]);let K=[[8,.5,.45],[14,.62,.62],[24,.82,.85],[32,.95,.97],[at-5,.97,.98]],nt=ut.length,G=[],A=[];for(let[X,ht,gt]of K)for(let[ft,vt]of ut)G.push(T-ft*ht,X,N+vt*gt);for(let X=0;X<K.length-1;X++)for(let ht=0;ht<nt;ht++){let gt=X*nt+ht,ft=X*nt+(ht+1)%nt;A.push(gt,ft,gt+nt,ft,ft+nt,gt+nt)}for(let X=1;X<nt-1;X++)A.push(0,X+1,X);let O=new Ae;O.setAttribute("position",new ne(G,3)),O.setIndex(A),O.computeVertexNormals(),a(O,r(15987180,{roughness:.25,side:ye}));let z=(X,ht,gt)=>a(new ze(new Ce(ut.map(([ft,vt])=>new Tt(T-1.5-ft*X,-(N+vt*X)))),{depth:gt,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}).rotateX(-Math.PI/2),u,0,ht);z(.96,at-4.4,1.2),z(.97,at-1.6,1.4);let j=On.flush;l([T-1,N-j.w/2,T,N+j.w/2],j.z-j.h/2,j.z+j.h/2,f),l([T-1.5,N-j.w/2+2,T-1,N+2.6],j.z-j.h/2+2,j.z+j.h/2-2,d),l([T-1.5,N+3.2,T-1,N+j.w/2-2],j.z-j.h/2+2,j.z+j.h/2-2,d)}{let{rect:[T,N,tt,ct],bottom:at,top:ut}=On.vanity,dt=(T+tt)/2,K=[T+5,N+4.5,tt-5,ct-10],nt=r(3420984,{roughness:.3});c([T+1,N+1,tt-1,ct],K,at,ut-4,nt),c([T,N,tt,ct],K,ut-4,ut,u);let G=new Le(K[2]-K[0],11,K[3]-K[1]);a(G,r(15987180,{roughness:.25,side:mn}),(K[0]+K[2])/2,ut-5.6,(K[1]+K[3])/2).castShadow=!1,a(new Ee(2.6,2.6,.8,24),f,dt,ut-10.6,(K[1]+K[3])/2),l([T+1,N+.8,tt-1,N+1.1],ut-16.3,ut-15.7,d),h([dt-8,ut-19,N-1],[dt+8,ut-19,N-1],.6,f);for(let A of[-7,7])h([dt+A,ut-19,N-1],[dt+A,ut-19,N+1],.4,f);a(new Ee(2.2,2.4,9,20),f,dt,ut+4.5,ct-5),h([dt,ut+6,ct-5],[dt,ut+5,ct-16],1.1,f),h([dt,ut+9.5,ct-5],[dt,ut+12,ct-11],.8,f)}{let{rect:[T,N,tt,ct],h:at,trays:ut}=On.shelf,dt=r(13082472,{roughness:.6}),K=1.8;for(let nt of[T,tt-K])l([nt,N,nt+K,N+K],0,at-K,dt),l([nt,ct-K,nt+K,ct],0,at-K,dt),l([nt,N,nt+K,ct],at-K,at,dt);for(let nt of ut){let G=[T+K,N+1,tt-K,ct-1];l(G,nt,nt+1,d),c(G,[G[0]+1,G[1]+1,G[2]-1,G[3]-1],nt+1,nt+6,d)}}let _=new Te;_.userData.tap=["lamp","lustro_wc"],_.userData.wall=[1,On.mirror.wall],i.add(_);let{x:v,z:p,r:m,hook:x,wall:w}=On.mirror,S=m-2.6,I=S-.7,E=2.4,g=5,b=T=>T.rotateY(Math.PI);a(new Ee(m-.6,m-.6,E-.2,64).rotateX(Math.PI/2),d,v,p,w-E/2,_),a(b(new ci(S,96)),r(11846087,{roughness:.12}),v,p,w-E,_);let L=new Ce().absarc(0,0,m,0,Math.PI*2);L.holes.push(new bn().absarc(0,0,S,0,Math.PI*2,!0)),a(new ze(L,{depth:g-E+.2,bevelEnabled:!1,curveSegments:64}),d,v,p,w-g,_);let M=new Ee(I,S,g-E-.3,96,1,!0).rotateX(Math.PI/2);M.setAttribute("color",new ne(new Float32Array(M.attributes.position.count*3).fill(1),3)),a(M,new Mn({vertexColors:!0,toneMapped:!1,side:ye}),v,p,w-(g+E)/2+.1,_).castShadow=!1;for(let T of[-1,1])h([v,x,w-1.5],[v+T*m*.86,p+m*.5,w-1.5],.6,d,_);a(new Ee(2.4,2.4,4,24).rotateX(Math.PI/2),d,v,x,w-2,_);let C=document.createElement("canvas");C.width=C.height=256;let B=C.getContext("2d"),U=new pn(C);U.colorSpace=ue;let F=new Ue(b(new ci(I,96)),new Mn({map:U,transparent:!0,depthWrite:!1,toneMapped:!1}));F.position.set(v,p,w-E-.15),_.add(F);let q=(T,N,tt=1)=>{let ct=N?[new ae().setRGB(...N.map(A=>A/255),ue)]:_v,at=A=>{let O=A*(ct.length-1),z=Math.min(Math.floor(O),Math.max(0,ct.length-2));return ct.length===1?ct[0]:ct[z].clone().lerp(ct[z+1],O-z)},ut=M.attributes.color,dt=M.attributes.position,K=new ae(14276562);for(let A=0;A<ut.count;A++){let O=T?at((Math.atan2(dt.getY(A),dt.getX(A))/(2*Math.PI)+1)%1):K;ut.setXYZ(A,O.r,O.g,O.b)}if(ut.needsUpdate=!0,F.visible=T,!T)return;B.globalCompositeOperation="source-over",B.clearRect(0,0,256,256);let nt=B.createConicGradient(Math.PI,128,128);for(let A=0;A<=12;A++)nt.addColorStop(A/12,`#${at(A/12).getHexString()}`);B.fillStyle=nt,B.fillRect(0,0,256,256),B.globalCompositeOperation="destination-in";let G=B.createRadialGradient(128,128,0,128,128,128);G.addColorStop(0,"rgba(0,0,0,.03)"),G.addColorStop(.55,"rgba(0,0,0,.12)"),G.addColorStop(.82,"rgba(0,0,0,.42)"),G.addColorStop(1,"rgba(0,0,0,1)"),B.fillStyle=G,B.fillRect(0,0,256,256),F.material.opacity=.35+.65*tt,U.needsUpdate=!0};q(!1),Jd({add:a,box:l,rod:h,mat:r});let{x:ot,y:J,r:H}=On.plafon,Y=new ge({color:16052974,roughness:.4,transparent:!0,opacity:.45,emissive:0}),P=a(new Ee(H,H-1.5,6,48),Y,ot,e-4,J);P.castShadow=!1,a(new je(H,.9,10,64).rotateX(Math.PI/2),r(16052974,{roughness:.4}),ot,e-1,J).castShadow=!1;let k=Fn(i,ot,e-12,J),W=bc(()=>[...s.values(),...n]);return{setLamp:q,setPlafon:(T,N,tt=1)=>{k.set(T,N,yv*(.3+.7*tt)),W(T?xv:1),Y.emissive.setRGB(...N.map(ct=>ct/255),ue),Y.emissiveIntensity=T?.6+.6*tt:0,Y.opacity=T?.8:.45},refreshShadows:k.refresh}}var $o=new Q;function ti(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;$o.copy(t),$o[n]=0,$o.normalize();let c=.5*o/(o+a),h=1-$o.angleTo(i)/l;return Math.sign($o[e])===1?h*c:a/(o+a)+c+c*(1-h)}var ds=class i extends Le{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new Q,c=new Q,h=new Q(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,_=u.length/6,v=new Q,p=.5/o;for(let m=0,x=0;m<u.length;m+=3,x+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/_)){case 0:v.set(1,0,0),d[x+0]=ti(v,c,"z","y",r,n),d[x+1]=1-ti(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[x+0]=1-ti(v,c,"z","y",r,n),d[x+1]=1-ti(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[x+0]=1-ti(v,c,"x","z",r,t),d[x+1]=ti(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[x+0]=1-ti(v,c,"x","z",r,t),d[x+1]=1-ti(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[x+0]=1-ti(v,c,"x","y",r,t),d[x+1]=1-ti(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[x+0]=ti(v,c,"x","y",r,t),d[x+1]=1-ti(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var We=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new pn(n);return s.colorSpace=ue,s.anisotropy=8,s};function Pi({root:i,mat:t,wallHeight:e,room:n}){let s=new Map,r=[],o=(L,M)=>{let C=t(L,M);return s.has(C)||s.set(C,C.clone()),s.get(C)},a=(L,M={})=>{let C=new ge({map:L,emissiveMap:L,emissive:0,roughness:.95,...M});return r.push(C),C},l=new Te;l.userData.tap=["room",n],i.add(l);let c=(L,M,C=0,B=0,U=0,F=l)=>{let q=new Ue(L,M);return q.position.set(C,B,U),q.castShadow=q.receiveShadow=!0,F.add(q),q},h=([L,M,C,B],U,F,q,ot=0,J=l)=>c(ot?new ds(C-L,F-U,B-M,4,ot):new Le(C-L,F-U,B-M),q,(L+C)/2,(U+F)/2,(M+B)/2,J),u=(L,M,C,B,U,F,q,ot)=>c(new Ee(L,M,C,28),B,U,F+C/2,q,ot),f=(L,M,C,B,U)=>{let F=new Q(...L),q=new Q(...M),ot=c(new Ee(C,C,F.distanceTo(q),8),B,0,0,0,U);return ot.position.copy(F).add(q).multiplyScalar(.5),ot.quaternion.setFromUnitVectors(new Q(0,1,0),q.sub(F).normalize()),ot},d=(L,M,C,B,U,F,q,ot)=>{let J=new Fe(1,40,24),H=J.attributes.position,Y=k=>Math.sign(k)*Math.abs(k)**.45;for(let k=0;k<H.count;k++){let W=H.getX(k),it=H.getY(k),T=H.getZ(k),N=Math.hypot(W,T)||1,tt=Math.max(Math.abs(W),Math.abs(T))/N||1,ct=W/N*N**.6/tt**.8,at=T/N*N**.6/tt**.8;H.setXYZ(k,ct*L/2,Y(it)*Math.abs(it)**.35*C/2,at*M/2),J.attributes.uv.setXY(k,ct/2+.5,at/2+.5)}J.computeVertexNormals();let P=c(J,B,U,F,q);return P.rotation.z=ot,P},_=([L,M,C,B],U,F,q,ot,J,H)=>{let Y=(W,it,T)=>{let N=new W,[tt,ct,at,ut]=[L+it,M+it,C-it,B-it];return N.moveTo(tt+T,ct),N.lineTo(at-T,ct),N.quadraticCurveTo(at,ct,at,ct+T),N.lineTo(at,ut-T),N.quadraticCurveTo(at,ut,at-T,ut),N.lineTo(tt+T,ut),N.quadraticCurveTo(tt,ut,tt,ut-T),N.lineTo(tt,ct+T),N.quadraticCurveTo(tt,ct,tt+T,ct),N},P=(W,it,T)=>c(new ze(W,{depth:T-it,bevelEnabled:!1,curveSegments:10}).rotateX(Math.PI/2),H,0,T,0);P(Y(Ce,0,J),U,q);let k=Y(Ce,0,J);k.holes.push(Y(bn,ot,Math.max(J-ot*.4,1))),P(k,q,F)},v=L=>{let M=o(12169896,{roughness:.7});for(let{n:C,at:B,span:[U,F],open:q,color:ot,tile:J,joint:H=U}of L){let Y=J||o(ot,{roughness:.95,side:ye}),P=q?.[3]||0,k=C==="n"||C==="s",W=C==="s"||C==="e"?1:-1,it=e-.2,T=[[U,0]];q&&!P&&T.push([q[0],0],[q[0],q[2]??un],[q[1],q[2]??un],[q[1],0]),T.push([F,0],[F,it],[U,it]);let N=z=>z.map(j=>new Tt(...j)),tt=new Ce(N(T));P&&tt.holes.push(new bn(N([[q[0],P],[q[0],q[2]],[q[1],q[2]],[q[1],P]])));let ct=new hi(tt),{position:at,normal:ut,uv:dt}=ct.attributes,K=B+W*.4;for(let z=0;z<at.count;z++){let j=at.getX(z),X=at.getY(z);J&&dt.setXY(z,(j-H)/J.userData.w,X/J.userData.h),k?(at.setXYZ(z,j,X,K),ut.setXYZ(z,0,0,W)):(at.setXYZ(z,K,X,j),ut.setXYZ(z,W,0,0))}let nt=[k?1:0,B],G=c(ct,Y);G.castShadow=!1,G.userData.wall=nt;let A=(z,j,X,ht,gt,ft)=>{let[vt,It]=[B,B+W*X].sort((Xt,Kt)=>Xt-Kt),Z=h(k?[z,vt,j,It]:[vt,z,It,j],ht,gt,ft);Z.castShadow=!1,Z.userData.wall=nt};if(A(U,F,2.5,e-5,e-.3,o(15855596,{roughness:.45})),J)continue;let O=8;for(let[z,j]of q&&!P?[[U,q[0]-O],[q[1]+O,F]]:[[U,F]])j>z&&A(z,j,1.4,.3,6,M)}},p=(L,M,C,B)=>c(new ze(new Ce(L.map(U=>new Tt(...U))),{depth:C-M,bevelEnabled:!1}).rotateX(Math.PI/2),B,0,C,0),m=(L,M,C,B,U,F,q,ot,J=1.5)=>{let H=L==="s"||L==="e"?1:-1,Y=L==="s"||L==="n",[P,k]=[M+H*.5,M+H*2].sort((T,N)=>T-N);h(Y?[C-U/2,P,C+U/2,k]:[P,C-U/2,k,C+U/2],B-F/2,B+F/2,q);let W=new Ve(U-2*J,F-2*J).rotateY({s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[L]),it=M+H*2.1;c(W,ot,Y?C:it,B,Y?it:C).castShadow=!1},x=(L,M)=>{let C=new Te;return C.userData.wall=[L,M],l.add(C),C},w=({rod:[L,M],z:C,span:[B,U],bottom:F},q,ot,J,H)=>{let Y=x(1,q),P=q+ot*9,k=C-9,W=(k-F)/3;f([L,C,P],[M,C,P],1.1,H,Y);for(let it of[L,M])c(new Fe(2.4,14,10),H,it,C,P,Y);for(let it=0;it<9;it++){let T=B+3+(U-B-6)*it/8;h([T-2.5,P-1.3,T+2.5,P+1.3],k-.5,C+1.3,J,0,Y)}for(let it=0;it<3;it++)h([B,P-.6-it*.5,U,P+.6+it*.5],k-(it+1)*W+.4,k-it*W,J,0,Y);h([B,P-2.6,U,P+2.6],F-3,F+4,J,1.2,Y)},S=(L,M,C)=>{h([L-3,C-11,L+3,C+11],M,M+7.6,o(15855596,{roughness:.45}),1);let B=We(128,40,U=>{U.fillStyle="#05070c",U.fillRect(0,0,128,40),U.fillStyle="#31b8ff",["111101101101111","010110010010111","000010000010000","111001111100111","111101111001111"].forEach((F,q)=>[...F].forEach((ot,J)=>ot==="1"&&U.fillRect(16+q*20+J%3*5,7+Math.floor(J/3)*5,4,4))),U.fillStyle="#ff4a3d",U.fillRect(100,34,18,3)});c(new Ve(20,6).rotateY(Math.PI/2),new Mn({map:B,toneMapped:!1}),L+3.1,M+3.8,C).castShadow=!1},I=(L,M,C,B,U=29)=>{for(let F=0;F<5;F++){let q=F*1.2566+.3,ot=L+Math.cos(q)*U,J=M+Math.sin(q)*U;f([L,12,M],[ot,7.5,J],1.8,C),c(new Fe(3,12,10),B,ot,3.4,J)}u(2.4,2.4,32,C,L,10,M)},E=()=>[...s.values(),...r],g;return{group:l,onWall:x,mat:o,textured:a,add:c,tub:_,box:h,cyl:u,rod:f,cushion:d,prism:p,picture:m,blind:w,pixelClock:S,starBase:I,paintWalls:v,materials:E,respond:(L,M,C=[])=>{g??=[...E().map(B=>[B,B.color.clone(),!0]),...C.map(B=>[B,B.color.clone(),!1])];for(let[B,U,F]of g)B.color.copy(U).multiplyScalar(L),F&&B.emissive.copy(U).multiply(M)}}}var ps=(i,t)=>{let e=new ae(0,0,0),n=new ae;for(let{on:s,rgb:r,power:o}of i)s&&e.add(n.setRGB(...r.map(a=>a/255),ue).multiplyScalar(o*t));return e};function jd({root:i,mat:t,wallHeight:e,floor:n}){let{onWall:s,mat:r,textured:o,add:a,box:l,cyl:c,rod:h,cushion:u,paintWalls:f,pixelClock:d,materials:_}=Pi({root:i,mat:t,wallHeight:e,room:"sypialnia"}),v=23,p=()=>(v=v*16807%2147483647)/2147483647,m=r(15855596,{roughness:.45}),x=r(4396863,{roughness:.12,metalness:.15}),w=r(12896203,{roughness:.3,metalness:.4}),S=r(1513242,{roughness:.35}),[I,E,g,b]=wn.room;f(wn.walls);{let{y:P,w:k,len:W,head:it}=wn.bed,T=P-k/2,N=P+k/2,tt=g-it,ct=tt-W;l([ct-4,T-4,tt,T],12,36,m),l([ct-4,N,tt,N+4],12,36,m),l([ct-4,T,ct,N],12,36,m),l([ct+6,T+6,tt-6,N-6],.3,12,S),l([ct,T,tt,N],20,50,r(8358540,{roughness:1}),5),l([tt,T+9,g-1,N-9],12,96,x);for(let X of[T-5,N-9])l([tt-1,X,g-.5,X+14],.3,98,m);let at=(X,ht,gt,ft)=>{X.fillStyle="#7d62a8";for(let vt=0;vt<6;vt++)X.save(),X.translate(ht,gt),X.rotate(vt*Math.PI/3),X.beginPath(),X.ellipse(ft*.6,0,ft*.55,ft*.22,0,0,7),X.fill(),X.restore()},ut=X=>We(1024,640,(ht,gt,ft)=>{let vt=0;for(let[It,Z,Xt]of X){ht.fillStyle=Z,ht.fillRect(vt*gt,0,(It-vt)*gt+1,ft);let Kt=(It-vt)*gt;if(Xt)for(let he=0;he<Xt;he++){let Nt=vt*gt+Kt*(.15+p()*.7),Me=ft*(he+.2+p()*.6)/Xt;ht.strokeStyle=Xt>6?"rgba(70,52,92,.75)":"rgba(80,50,110,.6)",ht.lineWidth=2,ht.beginPath(),ht.moveTo(Nt,Me),ht.quadraticCurveTo(Nt+(p()-.5)*90,Me+60,vt*gt+Kt*(.2+p()*.6),Math.min(ft,Me+130)),ht.stroke(),Xt>6?at(ht,Nt,Me,20+p()*9):(ht.fillStyle="#d9c9ea",ht.beginPath(),ht.ellipse(Nt,Me,9,4,p()*3,0,7),ht.fill())}vt=It}ht.globalAlpha=.025;for(let It=0;It<40;It++)ht.fillStyle=p()<.5?"#000":"#fff",ht.beginPath(),ht.ellipse(p()*gt,p()*ft,30+p()*130,6+p()*16,p()*3,0,7),ht.fill();ht.globalAlpha=1}),dt="#33285c",K="#a77fc0",A=o(ut([[.1,dt],[.32,K,5],[.58,"#4c3a58"],[.86,"#e9e1da",9],[1,dt]])),O=tt-38,z=ct-3;for(let[X,ht]of[[T-7,P-.5],[P+.5,N+7]]){let gt=O-z,ft=ht-X,vt=new ds(gt,26,ft,6,7),It=vt.attributes.position;for(let Z=0;Z<It.count;Z++){let Xt=It.getX(Z)/gt,Kt=It.getZ(Z)/ft;vt.attributes.uv.setXY(Z,.5-Xt,.5-Kt)}a(vt,A,(z+O)/2,48,(X+ht)/2)}let j=o(We(128,128,X=>{X.fillStyle=K,X.fillRect(0,0,128,128),X.fillStyle=dt,X.fillRect(0,78,128,50)}));for(let X of[-1,1])u(46,74,16,j,tt-22,58,P+X*45,.35)}let L=(P,k,W,it)=>{let T=r(4864562),N=r(11545186,{roughness:.7,side:ye});c(2.6,2,12,r(14279910,{transparent:!0,opacity:.5,roughness:.1,depthWrite:!1}),P,k,W).castShadow=!1;let tt=[P,k+2,W];for(let ct=1;ct<=7;ct++){let at=[P+Math.sin(ct*.9)*3-ct*.7,k+2+it*ct/7,W+Math.cos(ct*1.3)*3];if(h(tt,at,.3,T),tt=at,ct>2)for(let ut=0;ut<5;ut++){let dt=ut*1.257+ct;a(new Fe(2,10,6).scale(1,.35,.7),N,at[0]+Math.cos(dt)*2,at[1],at[2]+Math.sin(dt)*2).rotation.set(.4,-dt,.3)}}};for(let[P,k]of wn.stands){let{w:W,d:it,h:T}=wn.stand,N=g-1-it,tt=P-W/2,ct=P+W/2;l([N+1.6,tt,g-1,ct],2,T-2,m),l([N-.5,tt-.5,g-1,ct+.5],T-2,T,m),l([N,tt+.4,N+1.6,ct-.4],T/2+.3,T-2.4,x),l([N,tt+.4,N+1.6,ct-.4],2.4,T/2-.3,m);for(let K of[T*.73,T*.28])h([N-1.6,K,P-8],[N-1.6,K,P+8],.6,w);let at=g-17,ut=P-k*3;c(5,5.5,1.5,m,at,T,ut),c(.7,.7,7,w,at,T+1.5,ut),c(8,5.5,13,r(15327437,{roughness:.9}),at,T+8,ut),L(g-9,T,P+k*15,34);let dt=l([g-32,P+k*8-6,g-30.6,P+k*8+6],T,T+17,k>0?r(15129796):r(3811874));if(dt.rotation.z=-.15,k<0){let K=g-27,nt=P+14;c(3.6,3.6,.6,S,K,T,nt),a(new je(3.9,.3,8,40).rotateX(Math.PI/2),r(6253170,{roughness:.3}),K,T+1,nt),a(new Fe(5,28,18).scale(1,.9,1),r(3422011,{roughness:1}),K,T+4.9,nt)}}{let{y0:P,y1:k,d:W,h:it}=wn.chest,T=I+1.5,N=T+W,tt=k-P,ct=tt*.33;l([T,P,N-1.8,k],2,it-2,m),l([T,P-.6,N+.6,k+.6],it-2,it,m);for(let[G,A]of[[P,P+ct],[k-ct,k]]){l([N-1.8,G+.3,N,A-.3],2.4,it-2.4,m);let O=(G+A)/2;h([N+1.8,it-13,O-9],[N+1.8,it-13,O+9],.7,w)}let at=(it-4.8)/4;for(let G=0;G<4;G++){l([N-1.8,P+ct+.3,N,k-ct-.3],2.4+G*at+.3,2.4+(G+1)*at-.3,x);let A=2.4+(G+.72)*at,O=(P+k)/2;h([N+1.8,A,O-10],[N+1.8,A,O+10],.7,w)}let ut=(P+k)/2,dt=T+14,{w:K,h:nt}=wn.tv;l([dt-2,ut-K/2,dt+1.6,ut+K/2],it+7,it+7+nt,S),l([dt+1.6,ut-K/2+1,dt+1.8,ut+K/2-1],it+8.5,it+6+nt,r(723984,{roughness:.12}));for(let G of[-1,1])h([dt,it+7,ut+G*12],[dt+15,it+.8,ut+G*30],.8,w),h([dt,it+7,ut+G*12],[dt-9,it+.8,ut+G*26],.8,w);l([N-25,ut-24,N-2,ut+24],it,it+.4,r(2828846,{roughness:1})),d(N-11,it+.4,ut)}{let P=We(256,512,(k,W,it)=>{k.fillStyle="#6d4660",k.fillRect(0,0,W,it);for(let T=0;T<9e3;T++)k.fillStyle=["rgba(150,108,134,.5)","rgba(62,34,54,.5)","rgba(112,72,98,.6)"][T%3],k.fillRect(p()*W,p()*it,2,3)});l(wn.rug,.4,2.2,o(P,{roughness:1}),.8)}{let{rod:[P,k],z:W,panels:it}=wn.curtains,T=s(1,E),N=E+11,tt=r(15328993,{roughness:1,side:ye});h([P,W,N],[k,W,N],1.2,w,T);for(let ct of[P,k])a(new Fe(2.2,16,12),w,ct,W,N,T);for(let[ct,at]of it){let ut=Math.round((at-ct)/11),dt=new Ve(at-ct,W+2,ut*10,1),K=dt.attributes.position;for(let nt=0;nt<K.count;nt++)K.setZ(nt,Math.sin((K.getX(nt)/(at-ct)+.5)*ut*Math.PI*2)*(K.getY(nt)>0?3.6:4.8));dt.computeVertexNormals(),a(dt,tt,(ct+at)/2,(W+4)/2+1,N,T)}}{let{x:P,z:k,w:W,h:it}=wn.picture,T=o(We(128,176,N=>{N.fillStyle="#e6dcd0",N.fillRect(0,0,128,176),N.fillStyle="rgba(120,80,104,.8)";for(let[tt,ct,at]of[[60,60,9],[34,104,12],[98,96,9],[84,136,12]])N.beginPath(),N.ellipse(tt,ct,at,at*.55,.3,0,7),N.fill()}));l([P-W/2,b-2,P+W/2,b-.5],k-it/2,k+it/2,r(11041605,{roughness:.4})),a(new Ve(W-3,it-3).rotateY(Math.PI),T,P,k,b-2.1).castShadow=!1;for(let[N,tt]of wn.switches)l([N,b-1.6,tt,b-.4],101,109,m)}let{x:M,y:C,canopy:B,pendants:U}=wn.chandelier,F=new ge({color:10984075,roughness:.5,transparent:!0,opacity:.35,depthWrite:!1}),q=[a(new Ee(B,B,3,48),F,M,e-3,C),a(new je(B,.7,8,64).rotateX(Math.PI/2),r(10984075),M,e-3,C)];for(let P of q)P.castShadow=!1,P.raycast=()=>{};let ot=(()=>{let P=[[-11,5.5],[-5,8],[2,8],[8,6],[11,3.5]],k=7,W=(T,N)=>{let tt=(N+T%2/2)/k*Math.PI*2;return new Q(Math.cos(tt)*P[T][1],P[T][0],Math.sin(tt)*P[T][1])},it=[];for(let T=0;T<P.length;T++)for(let N=0;N<k;N++)it.push([W(T,N),W(T,N+1)]),T+1<P.length&&it.push([W(T,N),W(T+1,N)],[W(T,N),W(T+1,T%2?N+1:N-1)]);return it})(),J={},H=new Mn({colorWrite:!1,depthWrite:!1});for(let[P,k]of[["sypialnia_2",wn.chandelier.power2],["sypialnia_1",wn.chandelier.power1]]){let W=new Te;W.userData.tap=["lamp",P],i.add(W);let it=new ge({color:14203274,roughness:.4,emissive:0}),T=new ge({color:15921128,roughness:.4,emissive:0}),N=U[P];for(let[ct,at,ut]of N){let dt=M+ct,K=C+at,nt=e-ut;h([dt,e-4,K],[dt,nt+11,K],.25,r(13617858),W).castShadow=!1;let G=new ns(new Ee(.38,.38,1,5),it,ot.length),A=new sn;ot.forEach(([O,z],j)=>{A.position.copy(O).add(z).multiplyScalar(.5),A.scale.set(1,O.distanceTo(z),1),A.quaternion.setFromUnitVectors(new Q(0,1,0),z.clone().sub(O).normalize()),A.updateMatrix(),G.setMatrixAt(j,A.matrix)}),G.position.set(dt,nt,K),W.add(G),a(new Fe(12,12,8),H,dt,nt,K,W).castShadow=!1,a(new Fe(4.2,20,14),T,dt,nt,K,W).castShadow=!1}let tt=ct=>N.reduce((at,ut)=>at+ut[ct],0)/N.length;J[P]={bulb:Fn(i,M+tt(0),e-tt(2),C+tt(1)),cage:it,glow:T,power:k,on:!1}}let Y=bc(()=>[..._(),n]);return{refreshShadows(){for(let P of Object.values(J))P.bulb.refresh()},setLamp(P,k,W,it=1){let T=J[P];T.on=k,T.bulb.set(k,W,T.power*(.3+.7*it)),T.glow.emissive.setRGB(...W.map(tt=>tt/255),ue),T.cage.emissive.copy(T.glow.emissive),T.glow.emissiveIntensity=k?1:0,T.cage.emissiveIntensity=k?.35:0;let N=Object.values(J).reduce((tt,ct)=>tt+(ct.on?ct.power:0),0);Y(1/(1+N*wn.chandelier.adapt))}}}var Qd=["sypialnia_2","sypialnia_1"];function ms(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ae;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in u.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(u.attributes[_]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in u.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;o[_]===void 0&&(o[_]=[]),o[_].push(u.morphAttributes[_]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=u.index.count;else if(u.attributes.position!==void 0)_=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,h),c+=_}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let _=0;_<d.count;++_)u.push(d.getX(_)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=tp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let _=tp(d);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}}return l}function tp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Rn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Dn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let _=0;_<e;_++){let v=h.getComponent(f,_);a.setComponent(f+u,_,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var vv=new Float64Array(1),VM=new Int32Array(vv.buffer);function ep({root:i,mat:t,wallHeight:e,floor:n}){let s=41,r=()=>(s=s*16807%2147483647)/2147483647,{group:o,mat:a,textured:l,add:c,box:h,cyl:u,rod:f,cushion:d,picture:_,blind:v,starBase:p,paintWalls:m,respond:x}=Pi({root:i,mat:t,wallHeight:e,room:"pokoj_pn"}),[w,S,I,E]=Pe.room,g=a(15724011,{roughness:.5}),b=a(14924206,{roughness:.6}),L=a(1776672,{roughness:.55}),M=a(12172223,{roughness:.3,metalness:.4}),C=a(13608563,{roughness:.6});m(Pe.walls);{let[K,nt,G,A]=Pe.sofa,O=l(We(64,128,(X,ht,gt)=>{for(let ft=0;ft<gt;ft++){let vt=Math.abs(Math.sin(ft/gt*Math.PI*4))**.6;X.fillStyle=`rgb(${34+44*vt},${40+48*vt},${52+54*vt})`,X.fillRect(0,ft,ht,1)}X.globalAlpha=.1;for(let ft=0;ft<40;ft++)X.fillStyle=r()<.5?"#000":"#cfd6e6",X.fillRect(r()*ht,r()*gt,12,5)}),{roughness:1});O.map.wrapS=O.map.wrapT=fn;let z=X=>{let{position:ht,uv:gt}=X.geometry.attributes;for(let ft=0;ft<ht.count;ft++)gt.setXY(ft,ht.getZ(ft)/60,(ht.getX(ft)-ht.getY(ft))/13);return X};z(h([K+2,nt,G,A],2,42,O,4)),z(h([K+2,nt+5,K+17,A-5],40,74,O,5));let j=(nt+A)/2;for(let X of[-1,1])z(d(50,82,20,O,K+27,63,j+X*42,-1.2)),z(c(new Ts(11,52,8,20).rotateZ(Math.PI/2),O,K+52,52,j+X*((A-nt)/2-12)))}{let{rect:[K,nt,G,A],h:O}=Pe.desk;h([K,nt,G,A],O-2.5,O,L,1);for(let Xt of[K+20,G-20])h([Xt-3.5,nt+2,Xt+3.5,A-2],.4,3.5,L),h([Xt-4,nt+25,Xt+4,nt+33],3,O-2,L);let z=K+23,j=nt+28,X=17,ht=[];u(X+3,X+4,1.5,g,z,O,j),u(X,X-1,10,g,z,O+1.5,j);for(let Xt=0;Xt<14;Xt++){let Kt=Xt/14*Math.PI*2,he=(Nt,Me)=>new Q(Math.cos(Kt)*Nt,Me,Math.sin(Kt)*Nt);ht.push(new qn(new wi([he(X-1,11),he(X-1,28),he(X-1,44),he(X*.8,53),he(X*.4,58),he(1,60)]),14,.22,4))}for(let Xt=14;Xt<46;Xt+=4)ht.push(new je(X-1,.18,4,32).rotateX(Math.PI/2).translate(0,Xt,0));c(ms(ht.map(Xt=>Xt.toNonIndexed())),g,z,O,j),u(4,5,3,g,z,O+59,j),f([z-X+1,O+24,j],[z+X-1,O+24,j],.7,C);let gt=G-38,ft=nt+22;u(7,7.5,1.5,g,gt,O,ft),f([gt,O+1,ft],[gt,O+32,ft],1,g),h([gt-20,ft-2.5,gt+2,ft+2.5],O+31,O+33,g,.8);let vt=Xt=>a(Xt,{transparent:!0,opacity:.85,roughness:.25});[15186123,15116740,10476754].forEach((Xt,Kt)=>h([G-25,nt+4,G-4,nt+32],O+Kt*9,O+Kt*9+8.4,vt(Xt),1));let It=93,Z=S-1;h([691,Z-5,701,Z+5],It,It+14,a(16053490,{transparent:!0,opacity:.8})),c(new go(8,7,4).rotateY(Math.PI/4),g,696,It+17.5,Z),u(.8,.8,8,C,724,It,Z);for(let Xt=0;Xt<4;Xt++)h([715+Xt*2,Z-.8,733-Xt*2,Z+.8],It+7+Xt*6,It+13+Xt*6,g);h([752,Z-6,772,Z+6],It,It+16,a(14258096)),[8367690,14205258,13194828,15328474].forEach((Xt,Kt)=>h([754+Kt*4,Z-4,757+Kt*4,Z+4],It+1,It+24-Kt*2,a(Xt)))}{let{x:K,y:nt}=Pe.chair;p(K,nt,g,g),h([K-22,nt-22,K+22,nt+20],42,49,a(14258069,{roughness:.9}),3);let G=h([K-20,nt+20,K+20,nt+24],56,96,g,1.9);G.rotation.x=.12,h([K-3,nt+14,K+3,nt+24],42,60,g);for(let A of[-1,1])f([K+A*21,45,nt],[K+A*26,64,nt],1,g),h([K+A*26-2.5,nt-12,K+A*26+2.5,nt+10],64,66.5,g,1);c(new Ee(14,11,34,28,1,!0),a(2237223,{side:ye}),Pe.desk.rect[2]-42,17.5,Pe.desk.rect[1]+22)}let B=(K,nt,G)=>{f([K,nt,G],[K-3,nt,G],.8,b),c(new Fe(2,14,10).scale(.6,1,1),g,K-3.4,nt,G)},U=([K,nt,G,A],O)=>{h([K-1.5,nt-1,G,A+1],O-2.5,O,b);for(let z of[nt,A-4])for(let j of[K,G-5])h([j,z,j+5,z+4],.3,O-2.5,g)},F=a(9276298),q=(K,nt,G,A,O)=>{h([K+.5,nt,K+1.5,G],A,O,F),h([K,nt+.4,K+1.4,G-.4],A+.4,O-.4,g)};{let K=Pe.wardrobe.rect,nt=Pe.wardrobe.h,[G,A,O,z]=K,j=(A+z)/2;U(K,nt),h([G+1.5,A+1,O,z-1],9,nt-2.5,g),q(G+.3,A+4,j,35,nt-6),q(G+.3,j,z-4,35,nt-6),q(G+.3,A+4,z-4,12,32),h([G,A+4,G+1.5,z-4],32,34,b);for(let X of[-1,1])B(G,98,j+X*6),B(G,22,j+X*26)}{let K=Pe.chest.rect,nt=Pe.chest.h,[G,A,O,z]=K,j=(A+z)/2;U(K,nt),h([G+1.5,A+1,O,z-1],9,nt-2.5,g);for(let[vt,It]of[[A+4,j],[j,z-4]])for(let[Z,Xt]of[[31,55],[55,nt-4]])q(G+.3,vt,It,Z,Xt),B(G,(Z+Xt)/2,(vt+It)/2);q(G+.3,A+4,z-4,11,28),h([G,A+4,G+1.5,z-4],28,30,b);for(let vt of[-1,1])B(G,19,j+vt*28);let X=104,ht=new Ce;ht.moveTo(-X/2,0),ht.lineTo(X/2,0),ht.lineTo(X/2,62),ht.bezierCurveTo(X/2-14,74,34,62,24,72),ht.bezierCurveTo(12,84,-12,84,-24,72),ht.bezierCurveTo(-34,62,-X/2+14,74,-X/2,62),c(new ze(ht,{depth:1.8,bevelEnabled:!1,curveSegments:20}).rotateY(-Math.PI/2),g,O-3,nt,j).userData.keep=!0;let gt=new ci(1,48).scale(17,23,1).rotateY(-Math.PI/2);c(gt,a(11450818,{roughness:.08,metalness:.35}),O-5,nt+40,j);let ft=[15316899,15785082,12034012,9422746,15986664,14252175];for(let vt of[-1,1]){h([O-18,j+vt*(X/2)-.8,O-4,j+vt*(X/2)+.8],nt,nt+60,g);for(let It of[16,34,50]){c(new Ee(13,13,1.4,20,1,!1,vt>0?Math.PI:-Math.PI/2,Math.PI/2),g,O-5,nt+It,j+vt*(X/2-1));for(let Z=0;Z<2;Z++){let Xt=7+r()*5;u(1.5,1.6,Xt,a(ft[Math.floor(r()*6)],{roughness:.4}),O-8-Z*3,nt+It+.7,j+vt*(X/2-4-Z*3))}}}for(let[vt,It]of[[-34,15255245],[4,2763310],[30,15044533]])h([O-28,j+vt-8,O-16,j+vt+8],nt,nt+7,a(It),1)}{let K=Pe.shelf.rect,nt=Pe.shelf.h,[G,A,O,z]=K;U(K,nt),h([O-1.5,A,O,z],9,nt-2,g);for(let X of[A,z-1.8])h([G,X,O,X+1.8],6,nt-2,g);for(let X of[30,62,84,106])h([G+1,A,O,z],X-2,X,g);q(G+.3,A+4,z-4,10,27);for(let X of[-1,1])B(G,18,(A+z)/2+X*20);h([G+5,A+5,O-4,A+36],30,52,a(2068374),2),h([G+5,A+40,O-4,z-5],30,52,a(9083445),2);for(let X=0;X<13;X++){let ht=12+r()*7;h([O-22,A+6+X*3.4,O-4,A+9+X*3.4],62,62+ht,a([6000442,13589068,4157360,15058250,14253992][X%5]))}[[84,15380934,12],[84,15786692,40],[106,15770938,10],[106,6268632,38],[106,13208122,56]].forEach(([X,ht,gt])=>h([O-28,A+gt,O-6,A+gt+15],X,X+12,a(ht),1.5));let j=new Te;j.position.set(G+20,nt,(A+z)/2),j.rotation.y=-.3,o.add(j),h([-1.5,-36,1.5,36],4,47,L,1,j),h([-7,-12,7,12],0,1,L,0,j),h([-1,-3,1,3],1,5,L,0,j),h([-1.8,-34.5,-1.5,34.5],6,45.5,a(723984,{roughness:.12}),0,j)}{let{rect:[K,nt,G,A],h:O}=Pe.trolley;for(let z of[K,G-2])for(let j of[nt,A-2])h([z,j,z+2,j+2],.3,O,C);for(let z of[10,38,66]){h([K+1,nt+1,G-1,A-1],z,z+1.5,g);for(let j of[nt+1,A-2.4])h([K+1,j,G-1,j+1.4],z,z+10,g);for(let j of[K+1,G-2.4])h([j,nt+1,j+1.4,A-1],z,z+10,g)}h([K+6,nt+5,G-6,A-6],11.5,26,a(14197705),1),h([K+6,nt+5,G-6,A-6],39.5,52,a(14276826),1),[[15311807,9,9],[10121144,20,12],[15326411,13,22]].forEach(([z,j,X])=>c(new Fe(6,18,14),a(z,{roughness:1}),K+j,74,nt+X))}{let K=l(We(256,420,(ft,vt,It)=>{ft.fillStyle="#a2a4a6",ft.fillRect(0,0,vt,It);for(let Z=0;Z<700;Z++)ft.fillStyle=Z%2?"rgba(200,202,204,.13)":"rgba(112,115,119,.12)",ft.beginPath(),ft.ellipse(r()*vt,r()*It,6+r()*14,3+r()*6,r()*3,0,7),ft.fill()}),{roughness:1});h(Pe.rug,.4,3,K,1.2);let{x:nt,ys:G,a:A,h:O}=Pe.tables,z=A/2,j=l(We(256,256,ft=>{ft.fillStyle="#d9c3a4",ft.fillRect(0,0,256,256),ft.strokeStyle="rgba(140,110,78,.4)",ft.lineWidth=1.6;for(let vt=5;vt<128;vt+=6)ft.beginPath(),ft.arc(128,128,vt,0,7),ft.stroke()}));G.forEach((ft,vt)=>{h([nt-z,ft-z,nt+z,ft+z],O-1.8,O,L),h([nt-z,ft-z,nt+z,ft+z],3,4.8,L);for(let Z of[-1,1])h([nt-z,ft+Z*(z-.9)-.9,nt+z,ft+Z*(z-.9)+.9],3,O,L);let It=vt?ft+z:ft-z;for(let Z=0;Z<9;Z++)h([nt-z+1+Z*5,It-.7,nt-z+4+Z*5,It+.7],3.5,O-2,C);u(20,20,.7,j,nt,O,ft)});let X=G[0]-2,ht=[10230847,13187688,11740238];u(3.4,2.8,15,a(14674670,{transparent:!0,opacity:.45,roughness:.1,depthWrite:!1}),nt,O+.7,X).castShadow=!1;for(let ft=0;ft<7;ft++){let vt=ft?6:0,It=ft*1.047,Z=nt+Math.cos(It)*vt,Xt=X+Math.sin(It)*vt,Kt=O+(ft?24:27);f([nt,O+3,X],[Z,Kt,Xt],.3,a(5143109)),c(new Cs(4,1),a(ht[ft%3],{roughness:.9,flatShading:!0}),Z,Kt,Xt)}let gt=l(We(64,64,ft=>{ft.fillStyle="#f0ead9",ft.fillRect(0,0,64,64);for(let vt=0;vt<26;vt++){ft.fillStyle=["#2f62b5","#c23a3a","#2f9c77"][vt%3];let It=vt*2.4,Z=6+vt;ft.fillRect(29+Math.cos(It)*Z,29+Math.sin(It)*Z,6,6)}}));u(5.5,5.5,1.4,gt,nt,O+.7,G[1])}{let K=l(We(512,128,(ht,gt,ft)=>{ht.fillStyle="#efe6e6",ht.fillRect(0,0,gt,ft);for(let vt=0;vt<15;vt++){let It=18+vt*34,Z=26+vt%3*36;if(ht.fillStyle=["#eba9b8","#cfe3dc","#f0d9b5"][vt%3],vt%3){ht.beginPath();for(let Xt=0;Xt<10;Xt++){let Kt=Xt*Math.PI/5,he=Xt%2?4:9;ht.lineTo(It+Math.sin(Kt)*he,Z-Math.cos(Kt)*he)}ht.fill()}else ht.beginPath(),ht.moveTo(It,Z-12),ht.quadraticCurveTo(It+4,Z+2,It+15,Z+10),ht.lineTo(It-15,Z+10),ht.quadraticCurveTo(It-4,Z+2,It,Z-12),ht.fill()}}));v(Pe.blind,S,1,K,M);let{y:nt,z:G,r:A}=Pe.clock,O=a(13214285,{roughness:.3,metalness:.5}),z=l(We(256,256,ht=>{for(let gt=0;gt<16;gt++)ht.fillStyle=gt%2?"#e3bcc0":"#f4efee",ht.fillRect(gt*16,0,16,256);ht.fillStyle="#a8843a",ht.font="600 26px system-ui, sans-serif",ht.textAlign="center",ht.textBaseline="middle";for(let gt=1;gt<=12;gt++)ht.fillText(gt,128+Math.sin(gt*Math.PI/6)*100,128-Math.cos(gt*Math.PI/6)*100)}));c(new ci(A-.6,48).rotateY(Math.PI/2),z,w+2.4,G,nt).castShadow=!1,c(new Ee(A,A,1.8,48).rotateZ(Math.PI/2),O,w+1.4,G,nt),c(new je(A,.9,10,56).rotateY(Math.PI/2),O,w+2.4,G,nt);for(let[ht,gt]of[[4.35,8],[2.1,12.5]])f([w+3,G,nt],[w+3,G+Math.cos(ht)*gt,nt-Math.sin(ht)*gt],.35,O);let j=Pe.poster,X=l(We(192,264,(ht,gt,ft)=>{ht.fillStyle="#efe3df",ht.fillRect(0,0,gt,ft),ht.fillStyle="#8d8763",ht.fillRect(16,18,gt-32,ft-36),ht.fillStyle="#241f1c";for(let vt=0;vt<150;vt++)ht.beginPath(),ht.ellipse(22+r()*(gt-44),24+r()*(ft-48),4+r()*4,3+r()*3,r()*3,0,7),ht.fill();ht.fillStyle="#e6b6cf",ht.font="700 27px system-ui, sans-serif",ht.textAlign="center",["MORE","AMOUR","AND","BISOUS","PLEASE"].forEach((vt,It)=>ht.fillText(vt,gt/2,68+It*38))}));_("w",I,j.y,j.z,j.w,j.h,a(14857908,{roughness:.6}),X,2.5);for(let[ht,gt]of Pe.switches)h([ht,E-1.6,gt,E-.4],101,109,g)}let ot=new Te;ot.userData.tap=["lamp","panele_pn"],i.add(ot);let J=new ge({color:15329510,roughness:.5,emissive:0});for(let[K,nt]of Pe.tiles.cells){let{x:G,z:A,a:O}=Pe.tiles;h([G+K*O+.15,E-2.4,G+(K+1)*O-.15,E-.5],A+nt*O+.15,A+(nt+1)*O-.15,J,.4,ot).castShadow=!1}h([Pe.tiles.x+1,E-2.4,Pe.tiles.x+7,E-.5],Pe.tiles.z-4,Pe.tiles.z,g);let{x:H,y:Y,r:P,top:k,bottom:W}=Pe.lamp,it=new Te,T=a(15132650,{roughness:.5,side:ye,flatShading:!0}),N=a(11777209,{roughness:.5,side:ye,flatShading:!0});{i.add(it),it.userData.tap=["room","pokoj_pn"];let K=14,nt=4,G=(z,j)=>{let X=(z+j%2/2)/K*Math.PI*2;return[Math.cos(X)*P,W+(k-W)*j/nt,Math.sin(X)*P]},A=[],O=[];for(let z=0;z<nt;z++)for(let j=0;j<K;j++){let X=z%2;A.push(...G(j,z),...G(j+X,z+1),...G(j+1,z)),O.push(...G(j,z+1),...G(j+1,z+1),...G(j+1-X,z))}for(let[z,j]of[[A,T],[O,N]]){let X=new Ae;X.setAttribute("position",new ne(z,3)),X.computeVertexNormals(),c(X,j,H,0,Y,it)}u(4,4,7,g,H,e-7.5,Y,it).castShadow=!1,f([H,k-12,Y],[H,e-5,Y],.4,g,it).castShadow=!1}let tt=new ge({color:16052974,roughness:.4,emissive:0}),ct=W+13;c(new Fe(4.5,20,14),tt,H,ct,Y,it).castShadow=!1;let at={bulb:Fn(i,H,ct,Y),on:!1,rgb:[255,255,255],power:0},ut={bulb:Fn(i,Pe.tiles.x+28,Pe.tiles.z+22,E-16),on:!1,rgb:[255,255,255],power:0},dt=(K,nt,G,A,O,z)=>{Object.assign(K,{on:A,rgb:O,power:G*(.3+.7*z)}),K.bulb.set(A,O,K.power),nt.emissive.setRGB(...O.map(X=>X/255),ue),nt.emissiveIntensity=A?.4+.6*z:0;let j=[at,ut].reduce((X,ht)=>X+(ht.on?ht.power:0),0);x(1/(1+j*Pe.lamp.adapt),ps([at,ut],.006),[n])};return{refreshShadows(){at.bulb.refresh(),ut.bulb.refresh()},setCeiling(K,nt,G=1){dt(at,tt,Pe.lamp.power,K,nt,G)},setTiles(K,nt,G=1){dt(ut,J,Pe.tiles.power,K,nt,G)}}}function np({root:i,mat:t,wallHeight:e,floor:n}){let s=77,r=()=>(s=s*16807%2147483647)/2147483647,{group:o,mat:a,textured:l,add:c,box:h,cyl:u,rod:f,prism:d,picture:_,blind:v,pixelClock:p,starBase:m,paintWalls:x,respond:w}=Pi({root:i,mat:t,wallHeight:e,room:"pokoj_pd"}),[S,I,E,g]=Oe.room,b=a(15526630,{roughness:.5}),L=a(5592410,{roughness:.6}),M=a(3618362,{roughness:.6}),C=a(1579292,{roughness:.5}),B=a(11117723,{roughness:.35,metalness:.4}),U=a(13181995,{roughness:.8}),F=a(2377375,{roughness:.8});x(Oe.walls);let q={},ot=new es(new Uint8Array([214,212,207,255]),1,1);ot.colorSpace=ue,ot.needsUpdate=!0;let J=(G,A)=>(q[G]={material:l(ot,A)}).material,H=S+.8,Y=H+Oe.depth;for(let[G,[A,O]]of Oe.shelves.entries()){let z=Oe.corner.h,j=(A+O)/2;h([H,A,H+1.5,O],2,z-2,M);for(let ht of[A,O-1.8])h([H,ht,Y-1.5,ht+1.8],.3,z-2,L);h([H,A-.4,Y+.8,O+.4],z-2.5,z,L);let X=[42,78,122,155];for(let ht of X)h([H,A+1,Y-2,O-1],ht-2,ht,L);h([Y-2,A+.4,Y,O-.4],2,40,b),h([Y,j-15,Y+2.4,j+15],30,36,M),X.forEach((ht,gt)=>{let ft=A+5;for(;ft<O-8;){let vt=G?2+r()*2:5+r()*7,It=G?16+r()*8:5+r()*13;h([H+6,ft,H+(G?20:17+r()*9),ft+vt],ht,ht+It,a((G?[2303534,13059901,15328474,3112847,14197306,3495055]:[7303799,5016133,9067062,3895216,14251823,12172480])[Math.floor(r()*6)])),ft+=vt+(G?.3:2+r()*6),G&&r()<.07*(gt+1)&&(ft+=9)}})}let P=(G,A,O,z,j,X,ht)=>{let gt=(A+O)/2,ft=(j-z)/X;for(let[vt,It]of[[A,gt],[gt,O]])for(let Z=0;Z<X;Z++)h([vt+.3,ht,It-.3,ht+1.8],z+Z*ft+.35,z+(Z+1)*ft-.35,b,0,G)},k=(G,A,O)=>{let z=new Te;return z.position.set(G,0,A),z.rotation.y=O,o.add(z),z};{let{y0:G,y1:A,h:O}=Oe.chest,z=(G+A)/2,j=(A-G)/2;h([H,G,Y-2,A],.3,O-2.5,M),h([H,G,Y+.8,A],O-2.5,O,L);let X=k(Y-2,z,Math.PI/2);P(X,-j,j,2,O-3,3,0);for(let ft of[-1,1])h([ft*4-3.4,1.8,ft*4+3.4,4],61,93,M,0,X);let ht=H+14,gt=Oe.tv;h([ht-2,z-gt.w/2,ht+1.6,z+gt.w/2],O+5,O+5+gt.h,C,1),h([ht-9,z-22,ht+11,z+22],O,O+1.2,C),h([ht-1.5,z-5,ht+1,z+5],O+1,O+6,C),h([ht+1.6,z-gt.w/2+3,ht+1.8,z+gt.w/2-3],O+9,O+2+gt.h,a(723984,{roughness:.1})),p(Y-9,O,z+2)}{let{x:G,y:A,d:O,h:z}=Oe.corner,j=S+.8,X=I+.8,ht=j+O,gt=[[j,X],[G,X],[G,X+O],[ht,A],[j,A]];d(gt,.3,z-2.5,M),d(gt.map(([Nt,Me])=>[Nt+(Nt>j?.8:0),Me]),z-2.5,z,L);let ft=ht,vt=A,It=G,Z=X+O,Xt=Math.hypot(It-ft,Z-vt),Kt=k((ft+It)/2,(vt+Z)/2,Math.atan2(vt-Z,It-ft));P(Kt,-Xt/2+.6,Xt/2-.6,2,z-3,5,0);for(let Nt of[-1,1])h([Nt*4-3.4,1.8,Nt*4+3.4,4],62,93,M,0,Kt);let he=(Nt,Me,se,ie,V,R)=>{let mt=new Ve(Me,V-ie,24,1),Dt=mt.attributes.position;for(let Bt=0;Bt<Dt.count;Bt++)Dt.setZ(Bt,R(Dt.getX(Bt)+se));mt.computeVertexNormals();let wt=c(mt,J(Nt,{alphaTest:.5,roughness:.9}),se,(ie+V)/2,0,Kt);wt.castShadow=!1,wt.visible=!1,q[Nt].mesh=wt};he("szalik",26,-Xt/2+21.5,104,194,()=>2.4),he("koszulka",68,20,90,194,Nt=>2.6+3*Math.max(0,Math.cos((Nt-18)/30*Math.PI/2)))}{let{rect:[G,A,O,z],h:j}=Oe.desk;h([G,A,O,z],j-2.5,j,C,1);for(let ft of[G+14,O-14])h([ft-3.5,A+2,ft+3.5,z-2],.4,3.5,C),h([ft-4,A+22,ft+4,A+30],3,j-2,C);let X=G+76;h([X-31,A+14,X+31,A+17],j+5,j+38,C,.8),h([X-30,A+17,X+30,A+17.3],j+6.5,j+37,a(789777,{roughness:.12})),h([X-12,A+6,X+12,A+24],j,j+1,M),h([X-2.5,A+12,X+2.5,A+15],j+1,j+12,M),h([G+7,A+13,G+42,A+38],j+3,j+5.4,a(2961204,{roughness:.4}),.8),h([G+9,A+15,G+40,A+36],j,j+3,C),h([X-25,A+30,X+18,A+44],j,j+2.4,a(2368810),.8);for(let ft=0;ft<4;ft++)for(let vt=0;vt<14;vt++)h([X-24+vt*2.95,A+31+ft*3.1,X-21.6+vt*2.95,A+33.5+ft*3.1],j+2.4,j+3,M);h([O-28,A+27,O-1,A+57],j,j+.4,U,0),h([O-27.2,A+27.8,O-1.8,A+56.2],j+.1,j+.6,a(2302246,{roughness:1})),c(new Fe(1,16,10).scale(3,1.8,5),M,O-14,j+1.6,A+41);let ht=G+6,gt=A+8;f([ht,j,gt],[ht,j+52,gt],1,C),f([ht,j+52,gt],[ht+6,j+78,gt+12],1,C),f([ht+6,j+78,gt+12],[ht+20,j+74,gt+34],1.4,C)}{let{x:G,y:A}=Oe.chair,O=a(1908001,{roughness:.4});m(G,A,C,M,32),h([G-26,A-26,G+26,A+22],42,52,O,4);for(let j of[-1,1])h([G+j*31-3.5,A-14,G+j*31+3.5,A+12],64,67,C,1.2),f([G+j*26,47,A],[G+j*31,64,A],1.6,C);let z=j=>new Ce([[-18,0],[18,0],[25,26],[25,46],[16,58],[15,78],[9,84],[-9,84],[-15,78],[-16,58],[-25,46],[-25,26]].map(([X,ht])=>new Tt(X*j,42+(ht-42)*j)));for(let[j,X,ht,gt]of[[1,5,b,1.5],[.955,8,O,0]]){let ft=c(new ze(z(j),{depth:X,bevelEnabled:!1}),ht,G,48,A+19+gt);ft.rotation.x=.16}}{let{xs:G,z:A,w:O,h:z}=Oe.posters;G.forEach((j,X)=>_("s",I,j,A,O,z,b,J(`plakat_${X+1}`,{roughness:.6}),.2));for(let[j,X]of Oe.switches)h([j,I+.4,X,I+1.6],110,118,b)}{let[G,A,O,z]=Oe.sofa,j=a(10397101,{roughness:1}),X=7;for(let[gt,ft]of[[A,A+X],[z-X,z]])h([G,gt,O-8,ft],1,60,j,3);h([G+5,A+X,O-4,z-X],3,43,j,3);let ht=(z-A-2*X)/3;for(let gt=0;gt<3;gt++)for(let[ft,vt,It]of[[43,60,0],[59,77,3]])h([O-24+It,A+X+gt*ht,O-5,A+X+(gt+1)*ht],ft,vt,j,4);h([O-7,A+6,O-1,z-3],3,78,j,2),h([G+3.5,A+X+2,O-22,z-X-1],30,45,a(3816769,{roughness:1}),2.5)}{let{y:G,z:A,w:O,h:z}=Oe.graffiti;_("w",E,G,A,O,z,b,J("obraz",{roughness:.35}),.2)}{let G=l(We(256,256,ft=>{ft.fillStyle="#1c1c1f",ft.fillRect(0,0,256,256);for(let vt=0;vt<3e3;vt++)ft.fillStyle=vt%2?"rgba(70,70,76,.28)":"rgba(0,0,0,.3)",ft.fillRect(r()*256,r()*256,2,5)}),{roughness:1});u(Oe.rug.r,Oe.rug.r,2.6,G,Oe.rug.x,.4,Oe.rug.y);let{x:A,y:O,a:z,h:j}=Oe.table,X=z/2,ht=1.1;h([A-X,O-X,A+X,O+X],j-2.5,j,a(2303533,{roughness:.35}));for(let ft of[-1,1]){for(let vt of[-1,1])h([A+ft*(X-ht)-ht,O+vt*(X-ht)-ht,A+ft*(X-ht)+ht,O+vt*(X-ht)+ht],3,j-2,C);h([A-X,O+ft*(X-ht)-ht,A+X,O+ft*(X-ht)+ht],3,5,C),h([A+ft*(X-ht)-ht,O-X,A+ft*(X-ht)+ht,O+X],3,5,C)}let gt=l(We(512,512,ft=>{ft.clearRect(0,0,512,512),ft.lineWidth=4;for(let vt=0;vt<150;vt++){let It=r()*6.283,Z=It+.5+r()*1.3,Xt=60+r()*185,Kt=40+r()*205;ft.strokeStyle=vt%3?"#cbb8a6":"#efe8df",ft.beginPath(),ft.moveTo(256+Math.cos(It)*Xt,256+Math.sin(It)*Xt),ft.quadraticCurveTo(256+Math.cos((It+Z)/2)*235,256+Math.sin((It+Z)/2)*235,256+Math.cos(Z)*Kt,256+Math.sin(Z)*Kt),ft.stroke()}for(let vt of[40,120,190,246])ft.beginPath(),ft.arc(256,256,vt,0,7),ft.stroke()}),{alphaTest:.4,side:ye});c(new ci(21,48).rotateX(-Math.PI/2),gt,A,j+.5,O).castShadow=!1,c(new Ee(11.5,9.5,32,28,1,!0),a(2237223,{side:ye}),Oe.basket.x,16.4,Oe.basket.y),v(Oe.blind,g,-1,a(4880299,{roughness:1}),B)}let W=new Te;W.userData.tap=["lamp","pasek_pd"],i.add(W);let it=new ge({color:15132392,roughness:.6,emissive:0});{let{x:G,y:A}=Oe.strip,O=e-.4,z=c(new Le(1.6,O,2.6),it,G,O/2+.2,A,W);z.rotation.y=Math.PI/4,z.castShadow=!1}let T=Oe.lamp,N=new Te;N.userData.tap=["room","pokoj_pd"],i.add(N);let tt=new ge({color:16052714,roughness:.4,emissive:0});{let G=a(10719352,{roughness:.4,metalness:.35}),A=[];A.push(u(8,8,3.5,G,T.x,e-4,T.y,N),f([T.x,T.z+34,T.y],[T.x,e-3,T.y],.5,B,N)),A.push(u(7.5,9,13,G,T.x,T.z+20,T.y,N));for(let z=0;z<4;z++)A.push(c(new je(8.6,.8,8,32).rotateX(Math.PI/2),G,T.x,T.z+22+z*3,T.y,N));let O=[[0,-16],[7,-14.5],[12.5,-10],[15.5,-3],[15.5,3],[12.5,10],[9.5,15],[8.5,21]].map(z=>new Tt(...z));A.push(c(new Ps(new As(O).getPoints(36),40),new ge({color:15265778,transparent:!0,opacity:.28,roughness:.05,side:ye,depthWrite:!1}),T.x,T.z,T.y,N));for(let z=0;z<26;z++){let j=()=>{let gt=r()*6.283,ft=r()*2-1,vt=11*Math.sqrt(1-ft*ft);return[T.x+Math.cos(gt)*vt,T.z+ft*11,T.y+Math.sin(gt)*vt]},X=j(),ht=j();A.push(f(X,X.map((gt,ft)=>gt+(ht[ft]-gt)*.45),.13,B,N))}A.push(c(new Fe(5,20,16),tt,T.x,T.z,T.y,N));for(let z of A)z.castShadow=!1}let ct={bulb:Fn(i,T.x,T.z,T.y),on:!1,rgb:[255,255,255],power:0},at={bulb:Fn(i,Oe.strip.x-13,e/2,Oe.strip.y-13),on:!1,rgb:[255,255,255],power:0},ut=(G,A,O,z,j,X)=>{Object.assign(G,{on:z,rgb:j,power:O*(.3+.7*X)}),G.bulb.set(z,j,G.power),A.emissive.setRGB(...j.map(ht=>ht/255),ue),A.emissiveIntensity=z?.4+.6*X:0,dt()},dt=()=>{let G=[ct,at].reduce((A,O)=>A+(O.on?O.power:0),0);w(1/(1+G*T.adapt),ps([ct,at],.004),[n])},K=null,nt=G=>{K?.image.height!==G?.length&&(K?.dispose(),K=G&&new es(new Uint8Array(G.length*4),1,G.length),K&&(K.colorSpace=ue,K.magFilter=K.minFilter=dn),!it.emissiveMap!=!K&&(it.needsUpdate=!0),it.emissiveMap=K),it.color.set(G?2763308:15132392),G&&(G.forEach((A,O)=>K.image.data.set([...A,255],O*4)),K.needsUpdate=!0)};return{setPicture(G,A){let{material:O,mesh:z}=q[G];O.map=O.emissiveMap=A,z&&(z.visible=!0)},refreshShadows(){ct.bulb.refresh(),at.bulb.refresh()},setCeiling(G,A,O=1){ut(ct,tt,T.power,G,A,O)},setStrip(G,A,O=1){nt(null),ut(at,it,Oe.strip.power,G,A,O)},setLeds(G){at.on||ut(at,it,Oe.strip.power,!0,[255,255,255],1),nt(G),it.emissive.set(16777215),it.emissiveIntensity=1;let A=[0,1,2].map(z=>G.reduce((j,X)=>j+X[z],0)/G.length),O=Math.max(...A);at.rgb=O?A.map(z=>z*255/O):[0,0,0],at.power=Oe.strip.power*Math.min(1,O/128),at.bulb.tint(at.rgb,at.power),dt()}}}function ip({root:i,mat:t,wallHeight:e,floor:n}){let s=53,r=()=>(s=s*16807%2147483647)/2147483647,{mat:o,textured:a,add:l,tub:c,box:h,cyl:u,rod:f,paintWalls:d,respond:_}=Pi({root:i,mat:t,wallHeight:e,room:"lazienka"}),[v,p,m,x]=ln.room,w=o(16118767,{roughness:.2}),S=o(15855596,{roughness:.3}),I=o(13027789,{roughness:.25,metalness:.3}),E=o(13672524,{roughness:.3,metalness:.25}),g=o(1842206,{roughness:.5}),b=o(13673062,{roughness:.6}),L=({base:P,joint:k,vein:W,waves:it})=>{let T=a(We(1080,1620,(N,tt,ct)=>{let at=tt/2,ut=ct/9;for(let dt=0;dt<2;dt++)for(let K=0;K<9;K++){let nt=dt*at,G=K*ut;N.save(),N.beginPath(),N.rect(nt,G,at,ut),N.clip(),N.fillStyle=P,N.fillRect(nt,G,at,ut);for(let A=0;A<10;A++){N.save(),N.translate(nt+r()*at,G+r()*ut),N.scale(at*(.1+r()*.2),ut*(.2+r()*.4));let O=N.createRadialGradient(0,0,0,0,0,1),z=r()<.5?"60,50,46":"255,250,244";O.addColorStop(0,`rgba(${z},.05)`),O.addColorStop(1,`rgba(${z},0)`),N.fillStyle=O,N.fillRect(-1,-1,2,2),N.restore()}for(let A=0;A<W.n;A++){let O=nt+r()*at,z=G+r()*ut;N.strokeStyle=A%5?W.color:W.warm,N.lineWidth=.8+r()*1.6,N.beginPath(),N.moveTo(O,z);for(let j=0;j<7;j++)O+=8+r()*22,z+=r()*44-20,N.lineTo(O,z);N.stroke()}if(it)for(let A=0;A<8;A++){let O=nt+r()*at,z=G+ut*(.3+r()*.6);N.strokeStyle="rgba(120,112,106,.2)",N.lineWidth=4,N.beginPath(),N.moveTo(O-34,z+34),N.lineTo(O,z),N.lineTo(O+34,z+34),N.stroke()}N.restore()}N.fillStyle=k;for(let dt=0;dt<=9;dt++)N.fillRect(0,dt*ut-1.5,tt,3);for(let dt=0;dt<=2;dt++)N.fillRect(dt*at-1.5,0,3,ct)}),{roughness:.35,side:ye});return T.map.wrapS=T.map.wrapT=fn,T.userData={w:180,h:270},T},M={base:"#dedad5",joint:"#8d857d",vein:{n:2,color:"rgba(255,255,255,.5)",warm:"rgba(170,160,150,.35)"}},C=L(M),B=L({...M,waves:!0}),U=L({base:"#635957",joint:"#3d3634",vein:{n:7,color:"rgba(214,206,202,.42)",warm:"rgba(196,142,104,.55)"}});d(ln.walls.map(P=>({...P,tile:P.dark?U:P.n==="w"?B:C})));let F=o(9069895,{roughness:.25}),q=ln.band;for(let{n:P,at:k,span:[W,it],open:T}of ln.walls)for(let[N,tt]of T&&!T[3]?[[W,T[0]-6],[T[1]+6,it]]:[[W,it]]){let ct=P==="s"||P==="e"?[k+.3,k+.9]:[k-.9,k-.3];h(P==="s"||P==="n"?[N,ct[0],tt,ct[1]]:[ct[0],N,ct[1],tt],q,q+2,F).castShadow=!1}let ot=(P,k,W)=>{let it=h(P,k,W,C),{position:T,uv:N,normal:tt}=it.geometry.attributes;for(let ct=0;ct<T.count;ct++)N.setXY(ct,((Math.abs(tt.getX(ct))>.5?T.getZ(ct):T.getX(ct))+30)/180,(Math.abs(tt.getY(ct))>.5?T.getZ(ct)+14:T.getY(ct)+(W-k)/2)/270);return it};{let{rect:[P,k,W,it],h:T}=ln.bath,N=[P,k,W,it];ot([P,it-3,m-.5,it-.8],.3,T-3.4),ot([W,k,m-.5,it-3],.3,T-2),c(N,6,T,17,6,9,w),u(3,3,.8,I,W-34,17,(k+it)/2);let tt=l(new Ee(3.4,3.4,1,24).rotateZ(Math.PI/2),I,P+6.4,T-11,(k+it)/2);tt.castShadow=!1;let{x:ct,shower:at,z:ut}=ln.mixer;h([ct-14,p+3,ct+14,p+8],ut-2.5,ut+2.5,E,.8);for(let K of[-1,1])h([ct+K*9-3,p+.5,ct+K*9+3,p+4],ut-3,ut+3,E);h([ct-2,p+7,ct+2,p+19],ut-4.6,ut-2.6,E),h([at-2,p+.5,at+2,p+5],ut+4,ut+9,E),f([at,ut-2,p+6],[at,ut+20,p+9],1.1,E),h([at-3,p+7,at+3,p+11],ut+18,ut+27,E,1);let dt=[[at,ut-2,p+6],[at-3,ut-26,p+14],[at+2,T-34,p+26],[at+15,T-33,p+28],[ct-4,ut-28,p+13],[ct-3,ut-3,p+6]];l(new qn(new wi(dt.map(K=>new Q(...K))),48,.7,8),E)}{let{rect:[P,k,W,it],bottom:T,top:N}=ln.vanity,tt=(k+it)/2,ct=a(We(256,256,nt=>{nt.fillStyle="#8f8a84",nt.fillRect(0,0,256,256);for(let G=0;G<400;G++)nt.fillStyle=G%2?"rgba(200,195,188,.12)":"rgba(70,64,58,.12)",nt.beginPath(),nt.ellipse(r()*256,r()*256,3+r()*16,2+r()*9,r()*3,0,7),nt.fill()}),{roughness:.7});h([P+2,k,W,it],T,N-3,ct),h([P-.5,k-.5,W,it+.5],N-3,N,ct);let at=(T+N-3)/2;for(let[nt,G]of[[T,at-.4],[at+.4,N-3.4]]){h([P,k+.3,P+2,it-.3],nt,G,S);let A=G-7;f([P-3,A,tt-13],[P-3,A,tt+13],.7,I);for(let O of[-12,12])h([P-3,tt+O-1,P,tt+O+1],A-.7,A+.7,I)}c([P+4,tt-25,P+38,tt+25],N,N+14,N+3,1.6,9,w),u(3,3,1,I,P+22,N+3,tt),h([W-7,tt-2.2,W-2.6,tt+2.2],N,N+29,E,.4),h([W-20,tt-2,W-3,tt+2],N+21,N+23.4,E,.4),h([W-9,tt-2,W-3,tt+2],N+29.6,N+31,E,.4);let ut=it-9,dt=W-14;u(4,4,12,o(12163682,{roughness:.2,transparent:!0,opacity:.85}),dt,N,ut),u(1.4,2.2,3,E,dt,N+12,ut),f([dt,N+14,ut],[dt,N+19,ut],.6,E),f([dt,N+19,ut],[dt-6,N+19,ut],.6,E);let K=ln.mirror;h([m-3,K.y-K.w/2,m-.5,K.y+K.w/2],K.z-K.h/2,K.z+K.h/2,I),h([m-3.3,K.y-K.w/2+.4,m-3,K.y+K.w/2-.4],K.z-K.h/2+.4,K.z+K.h/2-.4,o(11977416,{roughness:.08}));for(let[nt,G]of ln.switches)h([m-1.6,nt,m-.4,G],101,109,S)}{let{rect:[P,k,W,it],h:T}=ln.cistern,{y:N,len:tt,width:ct,top:at}=ln.toilet;ot([P,k,W,it],.3,T);for(let A of[k,it])h([W-.5,A-.5,W+.4,A+.5],.3,T,F);h([W-.5,k,W+.4,it],T-.6,T+.3,F),h([W,N-12,W+1,N+12],85,101,S,.4),h([W+1,N-8,W+1.4,N+4],91,95,w),h([W+1,N+4.6,W+1.4,N+8.6],91,95,w);let ut=tt*.42,dt=A=>{let O=new Ce;return O.moveTo(0,-ct*.46*A),O.lineTo(ut*A,-ct/2*A),O.absellipse(ut*A,0,(tt-ut)*A,ct/2*A,-Math.PI/2,Math.PI/2),O.lineTo(0,ct*.46*A),O.closePath(),O},K=(A,O,z,j)=>l(new ze(dt(A),{depth:z-O,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2),j,W+.6,z,N);for(let A=0;A<10;A++){let O=A/9;K(.55+.43*Math.sin(O*Math.PI/2),9+O*27,12.2+O*27,w)}K(1,at-3.4,at-1.8,S),K(1.01,at-1.4,at+.6,S),u(5.5,5.5,7,o(11022922,{roughness:.3}),P+11,T+.3,N+4),u(5.8,5.8,1.2,E,P+11,T+7.3,N+4);let{x:nt,y:G}=ln.paper;f([nt,1,G],[nt,66,G],.5,E),l(new je(8,.5,8,28).rotateX(Math.PI/2),E,nt,1.4,G),l(new je(6.6,.4,8,28).rotateX(Math.PI/2),E,nt,32,G),u(5.4,5.4,10,S,nt,2,G),l(new Ee(5.4,5.4,10,28).rotateX(Math.PI/2),S,nt+4,56,G)}{let{rect:[P,k,W,it],h:T}=ln.rack;for(let G of[P,W-2.4])for(let A of[k,it-2.4])h([G,A,G+2.4,A+2.4],.3,T,b);for(let G of[14,46,T-2]){for(let A of[k+.4,it-2])h([P,A,W,A+1.6],G-2.6,G,b);for(let A=0;A<6;A++)h([P+1+A*5.2,k,P+4.4+A*5.2,it],G,G+1.4,b)}h([P+4,k+5,W-4,it-5],15.4,34,S,1);let N=(P+W)/2,tt=(k+it)/2,ct=[];u(6.5,5,11,g,N,T-.6,tt);for(let G=0;G<70;G++){let A=r()*6.283,O=5+r()*17,z=30+r()*26,j=(X,ht)=>new Q(Math.max(v+2-N,Math.cos(A)*O*X),ht*z,Math.sin(A)*O*X);ct.push(new qn(new wi([j(.12,0),j(.3,.55),j(1,1-O/90)]),6,.32,4))}l(ms(ct),o(5929541,{roughness:.9}),N,T+9,tt);let[at,ut,dt,K]=ln.rug,nt=o(1918807,{roughness:1});h(ln.rug,.4,1.8,nt,.5);for(let G=ut+2.6;G<K-1;G+=4.2)h([at+1,G-1.7,dt-1,G+1.7],1,3,nt,.95)}{let{rect:[P,k,W,it],h:T,glass:N,column:tt}=ln.shower;c([P,k,W,it],.3,T,2.4,4,3,w),u(5,5,.6,I,P+45,2.4,k+45);let ct=o(12572378,{transparent:!0,opacity:.2,roughness:.05,depthWrite:!1});for(let K of[[W-2.4,k+2,W-1.8,it-2],[P+2,k+1.8,W-2,k+2.4]])h(K,T+1,N,ct).castShadow=!1;for(let[K,nt]of[[W-2,it-2],[P+1.4,k+2],[W-2,k+2]])h([K-1.3,nt-1.3,K+1.3,nt+1.3],T,N,I);let at=(P+W)/2,ut=(k+it)/2;h([at-.5,k+1.5,at+.5,k+2.7],T+1,N,I),h([W-2.7,ut-.5,W-1.5,ut+.5],T+1,N,I);for(let K of[0,1])h(K?[W-3,k+1,W-1,it]:[P,k+1,W-1,k+3],T,T+1.6,I);l(new Fe(1.8,16,12),I,W-.6,105,k+14),l(new Fe(1.8,16,12),I,W-14,105,k+.4);let dt=x-6;f([tt,100,dt],[tt,212,dt],1.1,I),h([tt-14,dt-2.2,tt+14,dt+2.2],98,102.4,I,1.6);for(let K of[-8,8])f([tt+K,100,dt],[tt+K,100,x-.5],1.6,I);l(new qn(new wi([[tt,211,dt],[tt,219,dt-5],[tt,220,dt-22],[tt,217,dt-33],[tt,207,dt-36]].map(K=>new Q(...K))),24,1.1,10),I),u(12,12.5,1.4,I,tt,205,dt-36),f([tt,190,dt],[tt,190,x-.5],1,I),f([tt-2,124,dt-3],[tt+3,130,dt-12],1.2,I),l(new Ee(5,4.4,2,24).rotateX(1),I,tt+3,129,dt-14)}{let k=v-4,W=o(5583420,{roughness:.7}),it=o(5008198,{roughness:.8});u(5.5,4.6,10,g,k,163,366);for(let T=0;T<6;T++){let N=T*1.05,tt=7+T%3*3;l(new Fe(1,14,10).scale(6.5,.7,3.6),T%2?W:it,k+Math.cos(N)*4,177+tt,366+Math.sin(N)*tt).rotation.set(0,-N,.6),f([k,172,366],[k+Math.cos(N)*3,176+tt,366+Math.sin(N)*(tt-2)],.35,it)}u(5.2,5.2,11,S,k,163,342);for(let T=0;T<9;T++)l(new Cs(2.4,1),T%3?w:it,k+Math.cos(T*2.4)*3.6,163+12.5+T%2*1.5,342+Math.sin(T*2.4)*3.6);for(let T of[323,402]){u(3.8,3.4,6,S,k,163,T);for(let N=0;N<9;N++)f([k,168,T],[k+Math.cos(N*.7)*2.6,176+N%3*2,T+Math.sin(N*.7)*2.6],.5,N%3?o(9404334):it)}}let J=new ge({color:16118508,roughness:.4,emissive:0});for(let[P,k]of ln.pendants){let W=[],it=[[4,0],[11,-17],[7.5,-25]];for(let tt=0;tt<12;tt++){let ct=tt/12*6.283,at=([ut,dt])=>new Q(Math.cos(ct)*ut,dt,Math.sin(ct)*ut);for(let ut=0;ut<2;ut++)W.push(new qn(new Gi(at(it[ut]),at(it[ut+1])),1,.35,5))}for(let[tt,ct]of[it[0],it[2]])W.push(new je(tt,.45,6,32).rotateX(Math.PI/2).translate(0,ct,0));let T=216,N=[l(ms(W),E,P,T,k),u(3,3,9,E,P,T-8,k),f([P,T,k],[P,e-4,k],.5,g),u(6,6,3,g,P,e-4.5,k),l(new Fe(4,20,16),J,P,T-14,k)];for(let tt of N)tt.castShadow=!1}let H=ln.lamp,Y=Fn(i,H.x,H.z,H.y);return{refreshShadows:Y.refresh,setCeiling(P,k,W=1){let it=H.power*(.3+.7*W);Y.set(P,k,it),J.emissive.setRGB(...k.map(T=>T/255),ue),J.emissiveIntensity=P?.4+.6*W:0,_(P?1/(1+it*H.adapt):1,ps([{on:P,rgb:k,power:it}],.005),[n])}}}function sp({root:i,mat:t,wallHeight:e,floor:n}){let s=87,r=()=>(s=s*16807%2147483647)/2147483647,{mat:o,textured:a,add:l,box:c,cyl:h,rod:u,paintWalls:f,respond:d}=Pi({root:i,mat:t,wallHeight:e,room:"wiatrolap"}),[_,,v,p]=Cn.room,m=o(3421755,{roughness:.6}),x=o(14931656,{roughness:.85}),w=o(13870438,{roughness:.6}),S=o(1710620,{roughness:.6});f(Cn.walls);{let{rect:[b,L,M,C],h:B,split:U}=Cn.cabinet,{y1:F,h:q,panel:ot,rail:[J,H]}=Cn.bench;c([b,L,M-2,C-3],.3,B-2,m);for(let P of[.3,U,B-2.2])c([b,L-.4,M+.4,C-2.4],P,P+2.2,w);c([M-2,L+.4,M,C-3],U+2.6,B-2.6,m),c([M-2,L+.4,M,C-3],2.8,U-.4,m),c([M,L+9,M+.4,C-11],16,U-19,o(11124939,{roughness:.08}));for(let[P,k]of[[q,80],[80,114],[114,146],[146,U],[U,B]])c([b+.5,C-3.4,M-.8,C],P+.2,k-.2,x,1.5);let Y=(C+F)/2;c([b,C,M-2,F],.3,q-6,m),c([b,C,M,F+.4],q-6,q-4.4,w),c([b,C,M,F+.4],.3,1.8,w);for(let[P,k]of[[C,Y],[Y,F]]){c([M-2,P+.3,M,k-.3],2.2,q-6.4,m),c([b,P+.15,M+.4,k-.15],q-4.4,q,x,1.6);for(let[W,it]of[[q,86],[86,124],[124,J],[H,ot]])c([b,P+.15,b+4,k-.15],W+.2,it-.2,x,1.7)}c([b,C,b+3,F],J,H,w).userData.keep=!0;for(let P=0;P<6;P++){let k=C+9+P*(F-C-18)/5,W=b+3;c([W,k-.8,W+.6,k+.8],J+4,H-3,S),u([W,H-4,k],[W+4.5,H-1,k],.5,S),u([W,J+6,k],[W+3.5,J+7.5,k],.5,S),l(new Fe(.9,10,8),S,W+4.5,H-1,k)}}{let{x:b,y:L}=Cn.vase,M=[],C=[14865076,12160872];l(new Ps([[0,0],[6.5,0],[8,8],[7.4,20],[5.6,31],[6.2,34]].map(U=>new Tt(...U)),8),o(15855595,{roughness:.4,flatShading:!0,side:ye}),b,.3,L);let B=[[],[]];for(let U=0;U<11;U++){let F=U*2.4,q=5+U%4*2.6,ot=92-U%5*7,J=new Q(Math.max(-11,Math.cos(F)*q),ot,Math.sin(F)*q),H=new Q(0,28,0);M.push(new qn(new Gi(H,J),1,.3,5));for(let Y=0;Y<26;Y++){let P=.52+.5*Y/26,k=H.clone().lerp(J,P),W=Y*2.4,it=4.6*Math.sin(Math.PI*Math.min(1,(P-.46)/.62))+.8;B[U%3?0:1].push(new qn(new Gi(k,k.clone().add(new Q(Math.cos(W)*it,7,Math.sin(W)*it))),1,.55,4))}}l(ms(M),o(13085548),b,0,L),B.forEach((U,F)=>l(ms(U),o(C[F],{roughness:1}),b,0,L))}{let b=a(We(512,280,(F,q,ot)=>{F.fillStyle="#b9a67a",F.fillRect(0,0,q,ot),F.strokeStyle="#ddd2ba",F.lineCap="round";for(let J=0;J<26;J++){F.save(),F.translate(J%7*82+Math.floor(J/7)%2*40,Math.floor(J/7)*82+30),F.rotate(r()*6.283),F.lineWidth=4,F.beginPath(),F.moveTo(-46,0),F.quadraticCurveTo(0,-8,46,0),F.stroke(),F.lineWidth=6;for(let H=-4;H<5;H++)for(let Y of[-1,1]){let P=26-Math.abs(H)*3.4;F.beginPath(),F.moveTo(H*10,-3),F.lineTo(H*10+12,Y*P-3),F.stroke()}F.restore()}}),{roughness:1}),L=([F,q,ot,J],H,Y)=>{let P=l(new Ve(ot-F,J-q).rotateX(-Math.PI/2),Y,(F+ot)/2,H,(q+J)/2);P.castShadow=!1};c(Cn.mats.leaves,.4,1.2,o(12166778,{roughness:1})),L(Cn.mats.leaves,1.3,b),c(Cn.mats.entrance,.4,1.2,o(2105636,{roughness:1}));let[M,C,B,U]=Cn.mats.entrance;c([M+3,C+3,B-3,U-3],1,1.6,o(2895153,{roughness:1}))}for(let[b,[L,M]]of Cn.charms.entries())u([L,M+6,p-1.4],[L,M+22,p-1.4],.3,o(b?3108755:12169892)),l(new Ee(6,6,1.4,b?9:28).rotateX(Math.PI/2),b?o(4166589,{roughness:.3}):o(14011318,{roughness:.3}),L,M,p-1.4),l(new Ee(3.6,3.6,.6,28).rotateX(Math.PI/2),b?o(10474214,{roughness:.3}):o(10850146),L,M,p-2.3);c([Cn.switches[0],p-1.6,Cn.switches[1],p-.4],101,109,S),c([675,p-1.6,683,p-.4],26,34,S);{let{y0:b,y1:L,z:M}=Cn.keys;c([v-1.6,b,v-.4,L],M,M+3,S);for(let C=b+3;C<L;C+=5)u([v-1.4,M,C],[v-3.4,M-2,C],.4,S)}let I=Cn.plafon,E=new ge({color:16052974,roughness:.4,transparent:!0,opacity:.4,emissive:0});h(I.r,I.r-2,6,E,I.x,e-7,I.y).castShadow=!1,l(new je(I.r,.9,10,64).rotateX(Math.PI/2),o(16052974,{roughness:.4}),I.x,e-1,I.y).castShadow=!1;let g=Fn(i,I.x,e-12,I.y);return{refreshShadows:g.refresh,setCeiling(b,L,M=1){let C=I.power*(.3+.7*M);g.set(b,L,C),E.emissive.setRGB(...L.map(B=>B/255),ue),E.emissiveIntensity=b?.5+.5*M:0,E.opacity=b?.75:.4,d(b?1/(1+C*I.adapt):1,ps([{on:b,rgb:L,power:C}],.005),[n])}}}function rp(i,t){let e=19,n=()=>(e=e*16807%2147483647)/2147483647,s=6,r=We(2048,s*96,(d,_,v)=>{let p=v/s;for(let m=0;m<s;m++){d.save(),d.beginPath(),d.rect(0,m*p,_,p),d.clip(),d.fillStyle=["#8c664b","#85604a","#916b4e","#7f5b44","#8a644c","#947052"][m],d.fillRect(0,m*p,_,p);for(let x=0;x<90;x++){let w=n()*_,S=(m+n())*p,I=_*(.08+n()*.3),E=n()*10-5;d.globalAlpha=.12+n()*.3,d.strokeStyle=n()<.62?"#4d3427":"#b18c70",d.lineWidth=.8+n()*(x%9?1.6:5),d.beginPath(),d.moveTo(w,S),d.bezierCurveTo(w+I*.3,S+E,w+I*.7,S-E,w+I,S),d.stroke()}d.restore()}});r.wrapS=fn;let o=t.apply(new ge({map:r,roughness:.75})),[a,l]=Zo.x,c=(d,_,v,p,m,x,w=.4)=>{let S=p-d,I=m-_,E=x-v,g=new ds(S,E,I,3,w),{position:b,uv:L}=g.attributes,M=Math.floor(n()*s),C=n(),B=S>I,U=Math.max(B?I:S,E);for(let F=0;F<b.count;F++){let q=B?b.getX(F):b.getZ(F),ot=(Math.max(B?I:S,E)===E?b.getY(F):B?b.getZ(F):b.getX(F))/U+.5;L.setXY(F,q/330+C,(M+.04+ot*.92)/s)}i(g,o).position.set((d+p)/2,(v+x)/2,(_+m)/2)};for(let[d,_,v,p,m]of Zo.levels){let x=(_-d)/m;for(let S=0;S<m;S++){let I=S===m-1;c(a,d+S*x+.25,v-(I?3.4:2.4),l,d+(S+1)*x-.25+(I?1.2:0),v,I?1.6:.4)}c(a,_-2,p,l,_-.4,v-3);let w=Math.max(d,ve.d);for(let S of[a-.6,l-1])c(S,w,p,S+1.6,_-.4,v-2.6)}let h=gn.y,u=Zo.levels[0][2],f=u+Zo.skirting;for(let[d,_]of[[a,698],[798.5,l]])c(d,h,u,_,h+1.8,f);c(a,h+1.8,u,a+1.8,ve.d,f),c(l-1.8,h+1.8,u,l,ve.d,f)}function op(i,t){let e=[...i,...t],n=(_,v)=>[...new Set(e.flatMap(p=>[p[_],p[v]]))].sort((p,m)=>p-m),s=n("x0","x1"),r=n("y0","y1"),o=n("z0","z1"),a=s.length-1,l=r.length-1,c=o.length-1,h=new Array(a*l*c).fill(null),u=(_,v,p)=>_<0||v<0||p<0||_>=a||v>=l||p>=c?null:h[_+a*(v+l*p)],f=(_,v)=>{let p=s.indexOf(_.x0),m=s.indexOf(_.x1),x=r.indexOf(_.y0),w=r.indexOf(_.y1),S=o.indexOf(_.z0),I=o.indexOf(_.z1);for(let E=S;E<I;E++)for(let g=x;g<w;g++)for(let b=p;b<m;b++)h[b+a*(g+l*E)]=v};i.forEach(_=>f(_,_.tag)),t.forEach(_=>f(_,null));let d=[];for(let _=0;_<c;_++)for(let v=0;v<l;v++)for(let p=0;p<a;p++){let m=u(p,v,_);if(m===null)continue;let[x,w,S,I,E,g]=[s[p],s[p+1],r[v],r[v+1],o[_],o[_+1]],b=(L,M)=>{u(p+L[0],v+L[1],_+L[2])===null&&d.push({tag:m,dir:L,pts:M})};b([1,0,0],[[w,S,E],[w,I,E],[w,I,g],[w,S,g]]),b([-1,0,0],[[x,I,E],[x,S,E],[x,S,g],[x,I,g]]),b([0,1,0],[[w,I,E],[x,I,E],[x,I,g],[w,I,g]]),b([0,-1,0],[[x,S,E],[w,S,E],[w,S,g],[x,S,g]]),b([0,0,1],[[x,S,g],[w,S,g],[w,I,g],[x,I,g]]),b([0,0,-1],[[x,I,E],[w,I,E],[w,S,E],[x,S,E]])}return d}var Jo=([i,t,e,n],s,r,o)=>({x0:i,y0:t,x1:e,y1:n,z0:s,z1:r,tag:o});function ap(i){let t=[[0,0,1316,862],[0,862,383.5,ve.d],[383.5,862,932.5,894],[932.5,862,1316,ve.d]],e=[...Zd.map(([s,r,o,a,l])=>Jo([s,r,o,a],xc,l,"deck")),...t.map(s=>Jo(s,xc,0,"wall")),...Xd.map(s=>Jo(s,0,i,"wall"))],n=[...yc.map(s=>Jo(s,0,un,null)),...qi.map(s=>Jo(s.rect,s.z0,s.z1,null))];return op(e,n)}var{over:cn,soffit:ei}=Qn,_n=ve.w,hn=ve.d,Or=[...Fs,...$d],Ec=Or.length,lp=([i,t,e])=>new ae().setRGB(i/255,t/255,e/255,ue);function cp(i){i.updateWorldMatrix(!0,!1);let t={uOutside:{value:0},uPlanInv:{value:i.matrixWorld.clone().invert()},uLampPos:{value:Or.map(n=>new Q(n.x,ei,n.y))},uLampCol:{value:Or.map(()=>new ae(0,0,0))},uIcicles:{value:0}};return{uniforms:t,apply:n=>(n.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uPlanInv; varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <project_vertex>",`#include <project_vertex>
          mat4 toPlan = uPlanInv * modelMatrix;
          vPlan = (toPlan * vec4(transformed, 1.0)).xyz; vPlanN = mat3(toPlan) * objectNormal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uOutside, uIcicles; uniform vec3 uLampPos[${Ec}]; uniform vec3 uLampCol[${Ec}];
          varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          bool inRecess = vPlan.x > ${(gn.x0-1).toFixed(1)} && vPlan.x < ${(gn.x1+1).toFixed(1)} && vPlan.z > ${(gn.y-20).toFixed(1)};
          bool outer = vPlan.x < 20.0 || vPlan.x > ${(_n-20).toFixed(1)} || vPlan.z < 20.0 || vPlan.z > ${(hn-20).toFixed(1)} || inRecess;
          if (uOutside > 0.5 && outer && vPlan.y < ${ei.toFixed(1)}) {
            vec3 n = normalize(vPlanN), sum = vec3(0.0);
            for (int i = 0; i < ${Ec}; i++) {
              vec3 l = uLampPos[i] - vPlan; float d = length(l) + 0.001; l /= d;
              sum += uLampCol[i] * smoothstep(0.70, 0.97, l.y) * max(dot(n, l), 0.0) / (d + 25.0);
            }
            sum *= n.y > 0.5 ? 0.4 : 1.0;          // posadzka tarasu i ganku
            sum += vec3(0.62, 0.8, 1.0) * uIcicles * smoothstep(60.0, 225.0, vPlan.y) * (1.0 - abs(n.y));
            totalEmissiveRadiance += diffuseColor.rgb * sum;
          }`)},n.customProgramCacheKey=()=>"wash",n)}}function hp({wash:i,oak:t,wallHeight:e}){let n=new Te,s=(H,Y,P=!0)=>{let k=new Ue(H,Y);return k.castShadow=k.receiveShadow=P,n.add(k),k},r=(H,Y,P)=>{let k=document.createElement("canvas");k.width=H,k.height=Y,P(k.getContext("2d"));let W=new pn(k);return W.colorSpace=ue,W.wrapS=W.wrapT=fn,W.anisotropy=16,W},o=new ge({color:3488320,roughness:.6}),a=Math.max(Qn.fascia,e-25),l=Math.tan(tn.degToRad(Qn.pitch)),c=cn+6,h=hn/2+c,u=a-6*l+1,f=u+h*l,d=[-c,u,-c],_=[_n+c,u,-c],v=[_n+c,u,hn+c],p=[-c,u,hn+c],m=[-c+h,f,hn/2],x=[_n+c-h,f,hn/2];{let H=r(512,512,dt=>{let K=11,nt=()=>(K=K*16807%2147483647)/2147483647;for(let G=0;G<4;G++)for(let A=0;A<4;A++){let O=A*128,z=G*128,j=(nt()-.5)*7,X=dt.createLinearGradient(O,0,O+128,0);for(let[gt,ft]of[[0,34],[.12,44],[.38,72],[.62,60],[.88,42],[1,32]])X.addColorStop(gt,`rgb(${ft+j},${ft+4+j},${ft+10+j})`);dt.fillStyle=X,dt.fillRect(O,z,128,128);let ht=dt.createLinearGradient(0,z,0,z+128);ht.addColorStop(0,"rgba(0,0,0,.55)"),ht.addColorStop(.16,"rgba(0,0,0,.08)"),ht.addColorStop(.85,"rgba(255,255,255,.03)"),ht.addColorStop(1,"rgba(255,255,255,.14)"),dt.fillStyle=ht,dt.fillRect(O,z,128,128)}}),Y=[],P=[],k=Math.cos(tn.degToRad(Qn.pitch)),W=(dt,K,nt)=>{for(let G=1;G<dt.length-1;G++)for(let A of[dt[0],dt[G],dt[G+1]])Y.push(...A),P.push(K(A)/120,nt(A)/k/140)};W([p,v,x,m],dt=>dt[0],dt=>hn+c-dt[2]),W([_,d,m,x],dt=>dt[0],dt=>dt[2]+c),W([d,p,m],dt=>dt[2],dt=>dt[0]+c),W([v,_,x],dt=>dt[2],dt=>_n+c-dt[0]);let it=new Ae;it.setAttribute("position",new ne(Y,3)),it.setAttribute("uv",new ne(P,2)),it.computeVertexNormals(),s(it,new ge({map:H,roughness:.6,side:ye,shadowSide:ye}));for(let[dt,K]of[[m,x],[d,m],[p,m],[_,x],[v,x]]){let nt=new Q(...dt),G=new Q(...K),A=nt.distanceTo(G),O=s(new Ts(8,A,4,12),o);O.position.copy(nt).add(G).multiplyScalar(.5),O.quaternion.setFromUnitVectors(new Q(0,1,0),G.sub(nt).normalize())}let[T,N,tt,ct]=Qn.chimney,at=Math.max(Qn.chimneyTop,f+15),ut=(dt,K,nt,G)=>s(new Le(tt-T+dt,K,ct-N+dt),G).position.set((T+tt)/2,nt,(N+ct)/2);ut(0,200,at-106,o),ut(8,6,at-3,o)}let w=(H,Y)=>{let P=new H;return P.moveTo(-Y,-Y),P.lineTo(_n+Y,-Y),P.lineTo(_n+Y,hn+Y),P.lineTo(-Y,hn+Y),P.closePath(),P};{let H=w(Ce,cn+2);H.holes.push(w(bn,cn-.5)),s(new ze(H,{depth:a-ei+1,bevelEnabled:!1}).rotateX(Math.PI/2),o).position.y=a}{let H=r(500,512,W=>{for(let it=0;it<5;it++)W.drawImage(t,it*37,0,100,256,it*100,0,100,512),W.fillStyle="rgba(60,32,8,.75)",W.fillRect(it*100,0,5,512),W.fillStyle="rgba(255,225,170,.25)",W.fillRect(it*100+5,0,3,512)}),Y=new ge({map:H,roughness:.6}),P=(W,it)=>{let T=new hi(new Ce(W.map(ct=>new Tt(...ct)))).rotateX(Math.PI/2),N=T.attributes.position,tt=T.attributes.uv;for(let ct=0;ct<N.count;ct++){let at=N.getX(ct),ut=N.getZ(ct);tt.setXY(ct,(it?ut:at)/50,(it?at:ut)/200)}s(T,Y).position.y=ei};P([[-cn,-cn],[_n+cn,-cn],[_n,0],[0,0]],!0),P([[0,hn],[gn.x0,hn],[gn.x0,gn.y],[gn.x1,gn.y],[gn.x1,hn],[_n,hn],[_n+cn,hn+cn],[-cn,hn+cn]],!0),P([[-cn,-cn],[0,0],[0,hn],[-cn,hn+cn]],!1),P([[_n,0],[_n+cn,-cn],[_n+cn,hn+cn],[_n,hn]],!1),s(new Ve(_n-8,gn.y-8).rotateX(Math.PI/2),new ge({color:16052974,roughness:1}),!1).position.set(_n/2,e-1.5,gn.y/2)}let S=new ae(10131600),I=new ns(new Ee(1,1,1,20),new Mn,Ec),E=new ns(new Ee(6,6,1,24),o,Fs.length),g=new Re;Or.forEach((H,Y)=>{let P=Y<Fs.length?4.4:2.4;I.setMatrixAt(Y,g.makeScale(P,1.6,P).setPosition(H.x,ei-.6,H.y)),I.setColorAt(Y,S),Y<Fs.length&&E.setMatrixAt(Y,g.makeTranslation(H.x,ei-.4,H.y))}),I.frustumCulled=E.frustumCulled=!1,n.add(I,E);let b=r(64,64,H=>{let Y=H.createRadialGradient(32,32,0,32,32,32);Y.addColorStop(0,"rgba(255,255,255,1)"),Y.addColorStop(.18,"rgba(255,255,255,.75)"),Y.addColorStop(.45,"rgba(255,255,255,.16)"),Y.addColorStop(1,"rgba(255,255,255,0)"),H.fillStyle=Y,H.fillRect(0,0,64,64)}),L=1/Math.tan(tn.degToRad(12)),M=(H,Y,P)=>{let k=new Ae().setAttribute("position",new ne(H.flat(),3));P&&k.setAttribute("color",new ne(new Float32Array(H.length*3),3));let W=new uo(k,new br({map:b,size:Y*L,vertexColors:!!P,color:P?16777215:14281215,transparent:!0,depthWrite:!1,blending:Do}));return W.renderOrder=5,W},C=M(Or.map(H=>[H.x,ei-3,H.y]),26,!0);n.add(C);let B=new Te,U=new Te;{let H=5,Y=()=>(H=H*16807%2147483647)/2147483647,P=[],k=[],W=[];Sc.forEach((it,T)=>{let N=Sc[(T+1)%Sc.length];P.push(it.x,ei,it.y,N.x,ei,N.y,it.x,ei,it.y,it.x,ei-it.len,it.y);for(let tt=5;tt<=it.len;tt+=5.5)(Y()<.1?W:k).push([it.x+Y()*2-1,ei-tt,it.y+Y()*2-1])}),B.add(new ho(new Ae().setAttribute("position",new ne(P,3)),new Mr({color:12897492,transparent:!0,opacity:.55}))),U.add(M(k,7),M(W,17)),B.add(U),n.add(B)}let F=(H,Y,P,k)=>{I.setColorAt(H,Y?P.clone().lerp(new ae(1,1,1),.55):S),i.uniforms.uLampCol.value[H].copy(P).multiplyScalar(Y?k:0);let W=Y?P:new ae(0,0,0);C.geometry.attributes.color.setXYZ(H,W.r,W.g,W.b)},q=()=>{I.instanceColor.needsUpdate=!0,C.geometry.attributes.color.needsUpdate=!0},ot={season:!1,sople:!1},J=()=>{B.visible=ot.season,U.visible=ot.sople,i.uniforms.uIcicles.value=ot.season&&ot.sople?.18:0};return J(),{group:n,set(H,Y,P=[255,214,165],k=1){if(H==="sople"){ot.sople=Y,J();return}Or.forEach((W,it)=>{let T=it<Fs.length;(T?W.group!==H:H!=="led_front")||F(it,Y,lp(P),(T?190:260)*(.25+.75*k))}),q()},setLeds(H){H.forEach((Y,P)=>F(Fs.length+P,Math.max(...Y)>6,lp(Y),260)),q()},setSeason(H){ot.season=H,J()}}}function uu(i,t,e=30){let n=null,s=e;for(let{id:r,rect:[o,a,l,c]}of Yi){let h=Math.hypot(Math.max(o-i,0,i-l),Math.max(a-t,0,t-c));h<s&&(s=h,n=r)}return n}function fu(i){let{rect:t}=Yi.find(n=>n.id===i),e=[0,1,2,3].map(n=>{let s=n%2,r=1-s,o=n<2?-1:1,a=Yi.filter(c=>c.id!==i&&c.rect[r]<t[r+2]&&c.rect[r+2]>t[r]).map(c=>o*(c.rect[(n+2)%4]-t[n])).filter(c=>c>=0),l=o<0?t[n]:(s?ve.d:ve.w)-t[n];return Math.abs(Math.min(32,l,...a))});return{rect:t,walls:e}}var gs=Q;for(let i of["clipping_planes_pars_vertex","clipping_planes_pars_fragment"])fe[i]=fe[i].replace(/(?<!centroid )varying vec3 vClipPosition/,"centroid varying vec3 vClipPosition");async function up(i){let t=await new wo().loadAsync(i);return t.colorSpace=ue,t.anisotropy=16,t}function fp(i,t){let{wallHeight:e,elevation:n,azimuth:s,labels:r,names:o={},mirror:a,interactive:l,onTap:c,onZoom:h}=t,u=new fc({antialias:!0,alpha:!0});u.setPixelRatio(Math.min(window.devicePixelRatio,2)),u.shadowMap.enabled=!0,u.shadowMap.type=Is,i.appendChild(u.domElement),u.domElement.style.display="block";let f=new mr,d=new Te;d.position.set(-ve.w/2,0,-ve.d/2);let _=new Te;_.add(d),a&&(_.scale.x=-1),f.add(_);let v=cp(d),p=new Map,m=($,pt={})=>{let Mt=$+JSON.stringify(pt);return p.has(Mt)||p.set(Mt,new ge({color:$,roughness:.8,...pt})),p.get(Mt)},x=($,pt,Mt=!0)=>{let xt=new Ue($,pt);return xt.castShadow=xt.receiveShadow=Mt,d.add(xt),xt};{let $=[],pt=[],Mt=[],xt=new ae;for(let{tag:yt,dir:y,pts:D}of ap(e)){let et=Math.max(...D.map(lt=>lt[2]));yt==="deck"?xt.set(y[2]>0?11117723:9209727):y[2]>0&&et===e?xt.set(4014924):et===0&&y[2]>0?xt.set(9402979):et<=0?xt.set(10130570):xt.set(15855336);let rt=[D[0],D[3],D[2],D[1]];for(let lt of[0,1,2,0,2,3])$.push(rt[lt][0],rt[lt][2],rt[lt][1]),pt.push(y[0],y[2],y[1]),Mt.push(xt.r,xt.g,xt.b)}let _t=new Ae;_t.setAttribute("position",new ne($,3)),_t.setAttribute("normal",new ne(pt,3)),_t.setAttribute("color",new ne(Mt,3)),x(_t,v.apply(new ge({vertexColors:!0,roughness:.9})))}let w=$=>{let _t=document.createElement("canvas");_t.width=2*525,_t.height=1750;let yt=_t.getContext("2d"),y=31,D=()=>(y=y*16807%2147483647)/2147483647;for(let rt=0;rt<10;rt++)for(let lt=0;lt<2;lt++){let St=lt*525,Rt=(9-rt)*175;yt.save(),yt.beginPath(),yt.rect(St,Rt,525,175),yt.clip(),yt.fillStyle=$.base,yt.fillRect(St,Rt,525,175);for(let Ct=0;Ct<16;Ct++){yt.save(),yt.translate(St+D()*525,Rt+D()*175),yt.scale(525*(.08+D()*.2),175*(.15+D()*.35));let Lt=yt.createRadialGradient(0,0,0,0,0,1),Ft=D()<.5?"120,114,108":"230,227,222";Lt.addColorStop(0,`rgba(${Ft},.16)`),Lt.addColorStop(1,`rgba(${Ft},0)`),yt.fillStyle=Lt,yt.fillRect(-1,-1,2,2),yt.restore()}if($.waves==="all"||rt>=4&&rt<7)for(let Ct=0;Ct<9;Ct++){let Lt=Rt+(Ct+.5)*175/9,Ft=3+D()*4,Yt=D()*6;for(let[jt,Gt]of[[0,"rgba(95,89,83,.28)"],[4,"rgba(255,253,248,.3)"]]){yt.beginPath();for(let Vt=0;Vt<=525;Vt+=15)yt.lineTo(St+Vt,Lt+jt+Math.sin(Vt/60+Yt)*Ft+Math.sin(Vt/23+Yt*2)*1.5);yt.strokeStyle=Gt,yt.lineWidth=3,yt.stroke()}}yt.restore()}yt.fillStyle=$.joint;for(let rt=0;rt<=10;rt++)yt.fillRect(0,rt*175-2,2*525,4);for(let rt=0;rt<=2;rt++)yt.fillRect(rt*525-2,0,4,1750);let et=new pn(_t);return et.colorSpace=ue,et.wrapS=et.wrapT=fn,et.anisotropy=8,et},S=$=>new ge({map:w($),roughness:.45,side:ye}),I=S({base:"#dedbd6",joint:"#6f6962"}),E=S({base:"#aba7a2",joint:"#7c7771",waves:"all"}),g=({room:$,n:pt,at:Mt,span:[xt,_t],joint:yt,door:y,z:[D,et]=[0,e-.2],zJoint:rt=0},lt)=>{let St=pt==="n"||pt==="s",Rt=pt==="s"||pt==="e"?1:-1,Ct=y?[[y[1],D],[_t,D],[_t,et],[xt,et],[xt,un],[y[1],un]]:[[xt,D],[_t,D],[_t,et],[xt,et]],Lt=new hi(new Ce(Ct.map(([$t,oe])=>new Tt($t,oe)))),{position:Ft,uv:Yt,normal:jt}=Lt.attributes,Gt=Mt+Rt*.4;for(let $t=0;$t<Ft.count;$t++){let oe=Ft.getX($t),ee=Ft.getY($t);Yt.setXY($t,(oe-yt)/150,(ee-rt)/250),St?(Ft.setXYZ($t,oe,ee,Gt),jt.setXYZ($t,0,0,Rt)):(Ft.setXYZ($t,Gt,ee,oe),jt.setXYZ($t,Rt,0,0))}let Vt=x(Lt,lt,!1);return Vt.receiveShadow=!0,Vt.userData.tap=["room",$],{m:Vt,wall:[St?1:0,Mt]}};for(let $ of qd){let{m:pt,wall:Mt}=g($,I);pt.userData.wall=Mt}let b=[I,E];{let{room:$,rect:[pt,Mt,xt,_t],h:yt}=Yo,y=x(new Le(xt-pt,yt,_t-Mt),m(10131089));y.position.set((pt+xt)/2,yt/2,(Mt+_t)/2),y.userData.tap=["room",$],g({room:$,n:"w",at:pt,span:[Mt,_t],joint:_t-75,z:[0,yt],zJoint:yt},E),g({room:$,n:"s",at:_t,span:[pt,xt],joint:pt,z:[0,yt],zJoint:yt},E);let D=E.clone();D.color.setScalar(.8);let et=new Ve(xt-pt,_t-Mt).rotateX(-Math.PI/2).translate((pt+xt)/2,yt+.1,(Mt+_t)/2);for(let St=0,Rt=et.attributes.position;St<Rt.count;St++)et.attributes.uv.setXY(St,(Rt.getZ(St)-(_t-75))/150,(Rt.getX(St)-pt+3)/250);b.push(D);let rt=x(et,D,!1);rt.receiveShadow=!0,rt.userData.tap=["room",$],x(new Le(1.2,1.2,_t-Mt),new ge({color:14210252,roughness:.35,metalness:.3})).position.set(pt,yt,(Mt+_t)/2)}let L=Kd({root:d,mat:m,wallHeight:e,surfaces:b}),M={gres:{seed:41,tones:["#a8a29e","#a19b97","#aea9a5","#9b9591","#a6a19e"],dark:"98,90,85",light:"205,201,197",grain:["#776d66","#dbd6d0"],knots:.25,joint:"#2c2322",jointPx:6},panel:{seed:97,tones:["#c3bbb0","#bdb5aa","#c9c1b6","#b8b0a5","#c1b9ae"],dark:"118,107,95",light:"226,220,211",grain:["#8b7f72","#e6e0d6"],knots:.55,joint:"#4a4139",jointPx:4}},C=240,B=$=>{let Mt=2048/C,xt=document.createElement("canvas");xt.width=xt.height=2048;let _t=xt.getContext("2d"),yt=$.seed,y=()=>(yt=yt*16807%2147483647)/2147483647,D=20*Mt,et=120*Mt,rt=$.tones,lt=document.createElement("canvas");lt.width=Math.ceil(D),lt.height=Math.ceil(et);let St=lt.getContext("2d");for(let Rt=0;Rt<12;Rt++)for(let Ct=0;Ct<2;Ct++){St.globalAlpha=1,St.fillStyle=rt[Math.floor(y()*rt.length)],St.fillRect(0,0,D,et);for(let Ft=0;Ft<9;Ft++){let Yt=y()*D,jt=y()*et,Gt=D*(.08+y()*.2),Vt=et*(.12+y()*.3);St.save(),St.translate(Yt,jt),St.scale(Gt,Vt);let $t=St.createRadialGradient(0,0,0,0,0,1),oe=y()<.62;$t.addColorStop(0,`rgba(${oe?$.dark:$.light},.22)`),$t.addColorStop(1,`rgba(${oe?$.dark:$.light},0)`),St.fillStyle=$t,St.fillRect(-1,-1,2,2),St.restore()}for(let Ft=0;Ft<170;Ft++){let Yt=y()*D,jt=y()*et,Gt=et*(.05+y()*.3),Vt=y()*6-3;St.globalAlpha=.08+y()*.18,St.strokeStyle=$.grain[y()<.7?0:1],St.lineWidth=.6+y()*1.1,St.beginPath(),St.moveTo(Yt,jt),St.quadraticCurveTo(Yt+Vt,jt+Gt/2,Yt,jt+Gt),St.stroke()}if(y()<$.knots){let Ft=D*(.25+y()*.5),Yt=et*(.1+y()*.8);for(let jt=4;jt>0;jt--)St.globalAlpha=.08,St.fillStyle="#5d524b",St.beginPath(),St.ellipse(Ft,Yt,jt*2.2,jt*5,0,0,7),St.fill()}let Lt=(Rt%2*40+Ct*120)*Mt;for(let Ft of[Lt,Lt-2048])_t.drawImage(lt,Rt*D,Ft),_t.fillStyle=$.joint,_t.fillRect(Rt*D,Ft-$.jointPx/2,D,$.jointPx)}_t.fillStyle=$.joint;for(let Rt=0;Rt<=12;Rt++)_t.fillRect(Rt*D-$.jointPx/2,0,$.jointPx,2048);return xt},U={marmur:{seed:23,origin:[804,852],base:["#e9e5e0","#e6e2dd","#ebe8e3"],joint:"#6b645c",jointPx:5},beton:{seed:61,origin:[600,804],base:["#b4afa9","#b1aca6","#b7b2ac"],joint:"#4d4843",jointPx:5},jasny:{seed:13,origin:[152,312],base:["#d8d2c9","#d5cfc6","#dbd5cc"],joint:"#5a5048",jointPx:5},bialy:{seed:7,origin:[872,675.5],base:["#e8e5e0"],joint:"#4a3a30",jointPx:5}},F=($,pt)=>{let _t=document.createElement("canvas");_t.width=_t.height=2048;let yt=_t.getContext("2d"),y=pt.seed,D=()=>(y=y*16807%2147483647)/2147483647,et=(lt,St,Rt,Ct,Lt,Ft)=>{yt.save(),yt.translate(lt,St),yt.scale(Rt,Ct);let Yt=yt.createRadialGradient(0,0,0,0,0,1);Yt.addColorStop(0,`rgba(${Lt},${Ft})`),Yt.addColorStop(1,`rgba(${Lt},0)`),yt.fillStyle=Yt,yt.fillRect(-1,-1,2,2),yt.restore()},rt=(lt,St,Rt,Ct,Lt)=>{let Ft=Rt,Yt=[],jt=[],Gt=Math.ceil(Ct/9);for(let Vt=0;Vt<=Gt;Vt++){let $t=Math.sin(Math.PI*Vt/Gt),oe=Lt*$t*(.35+D()*.65)+.6;Rt+=(D()-.5)*.7+(Ft-Rt)*.25,lt+=Math.cos(Rt)*9,St+=Math.sin(Rt)*9;let ee=-Math.sin(Rt),_e=Math.cos(Rt);Yt.push([lt+ee*oe,St+_e*oe]),jt.unshift([lt-ee*oe*.6,St-_e*oe*.6])}yt.beginPath(),[...Yt,...jt].forEach(([Vt,$t],oe)=>oe?yt.lineTo(Vt,$t):yt.moveTo(Vt,$t)),yt.closePath(),yt.fillStyle="rgba(168,154,142,.55)",yt.fill(),yt.beginPath(),Yt.forEach(([Vt,$t],oe)=>oe?yt.lineTo(Vt,$t):yt.moveTo(Vt,$t)),yt.strokeStyle="rgba(128,108,94,.6)",yt.lineWidth=1.8,yt.stroke()};for(let lt=0;lt<4;lt++)for(let St=0;St<4;St++){let Rt=lt*512,Ct=St*512;if(yt.save(),yt.beginPath(),yt.rect(Rt,Ct,512,512),yt.clip(),yt.fillStyle=pt.base[Math.floor(D()*pt.base.length)],yt.fillRect(Rt,Ct,512,512),$==="marmur"){let Lt=(D()<.7?.95:2.2)+(D()-.5)*.4;rt(Rt+D()*512*.45,Ct-10,Lt,512*(.8+D()*.6),13),D()<.75&&rt(Rt+D()*512,Ct+D()*512*.4,Lt+.3,512*(.4+D()*.5),7);for(let Ft=0;Ft<2;Ft++)rt(Rt+D()*512,Ct+D()*512,Lt-.8+D(),512*(.2+D()*.4),1.5)}else if($==="beton"){for(let Lt=0;Lt<26;Lt++)et(Rt+D()*512,Ct+D()*512,512*(.08+D()*.25),512*(.06+D()*.18),D()<.5?"128,119,110":"214,208,199",.09);yt.fillStyle="rgba(96,88,80,.22)";for(let Lt=0;Lt<160;Lt++)yt.fillRect(Rt+D()*512,Ct+D()*512,1.5,1.5)}yt.restore()}yt.fillStyle=pt.joint;for(let lt=0;lt<=4;lt++)yt.fillRect(lt*512-pt.jointPx/2,0,pt.jointPx,2048),yt.fillRect(0,lt*512-pt.jointPx/2,2048,pt.jointPx);return _t},q=$=>{let pt=new pn(M[$]?B(M[$]):F($,U[$]));return pt.colorSpace=ue,pt.wrapS=pt.wrapT=fn,pt.anisotropy=8,pt},ot=Object.fromEntries([...Object.keys(M),...Object.keys(U)].map($=>[$,q($)])),J=new Map;for(let $ of Yi){let[pt,Mt,xt,_t]=$.rect,y=[$.poly||[[pt,Mt],[xt,Mt],[xt,_t],[pt,_t]],...($.progi||[]).map(([Ft,Yt,jt,Gt])=>[[Ft,Yt],[jt,Yt],[jt,Gt],[Ft,Gt]])],D=new hi(y.map(Ft=>new Ce(Ft.map(([Yt,jt])=>new Tt(Yt,-jt))))).rotateX(-Math.PI/2),et=D.attributes.uv,rt=D.attributes.position,lt=C,[St,Rt]=U[$.floor]?.origin||[0,0];for(let Ft=0;Ft<et.count;Ft++)et.setXY(Ft,(rt.getX(Ft)-St)/lt,(rt.getZ(Ft)-Rt)/lt);let Ct=new ge({map:ot[$.floor],roughness:.85}),Lt=x(D,Ct,!1);Lt.receiveShadow=!0,Lt.position.y=.3,Lt.userData.tap=["room",$.id],J.set($.id,Lt),$.id==="wc"&&b.push(Lt.material),r&&d.add(T(o[$.id]||$.name,...$.label||[(pt+xt)/2,(Mt+_t)/2]))}let H=jd({root:d,mat:m,wallHeight:e,floor:J.get("sypialnia").material}),Y=ep({root:d,mat:m,wallHeight:e,floor:J.get("pokoj_pn").material}),P=np({root:d,mat:m,wallHeight:e,floor:J.get("pokoj_pd").material}),k=ip({root:d,mat:m,wallHeight:e,floor:J.get("lazienka").material}),W=sp({root:d,mat:m,wallHeight:e,floor:J.get("wiatrolap").material});rp(x,v);let it=()=>{L.refreshShadows(),H.refreshShadows(),Y.refreshShadows(),P.refreshShadows(),k.refreshShadows(),W.refreshShadows()};function T($,pt,Mt){let xt=document.createElement("canvas"),_t=xt.getContext("2d"),yt="600 40px system-ui, sans-serif";_t.font=yt,xt.width=Math.ceil(_t.measureText($).width)+36,xt.height=60,_t.font=yt,_t.fillStyle="rgba(25,30,38,.72)",_t.beginPath(),_t.roundRect(0,0,xt.width,60,30),_t.fill(),_t.fillStyle="#fff",_t.textAlign="center",_t.textBaseline="middle",_t.fillText($,xt.width/2,32);let y=new pn(xt);y.colorSpace=ue;let D=new co(new vr({map:y,depthTest:!1}));return D.position.set(pt,e,Mt),D.scale.set(xt.width*.42,xt.height*.42,1),D.renderOrder=10,D}let N=($,pt)=>{let Mt=document.createElement("canvas");Mt.width=Mt.height=256;let xt=Mt.getContext("2d");xt.fillStyle=$,xt.fillRect(0,0,256,256);let _t=7,yt=()=>(_t=_t*16807%2147483647)/2147483647;for(let y=0;y<90;y++){let D=yt()*256,et=.6+yt()*2.2,rt=yt()*6-3;xt.strokeStyle=pt[y%pt.length],xt.lineWidth=et,xt.globalAlpha=.25+yt()*.5,xt.beginPath(),xt.moveTo(D,0),xt.bezierCurveTo(D+rt,80,D-rt,170,D,256),xt.stroke()}return Mt},tt=($,pt)=>{let Mt=new pn($);return Mt.colorSpace=ue,Mt.wrapS=Mt.wrapT=fn,Mt.repeat.set(...pt),new ge({map:Mt,roughness:.6})},ct=N("#b57d35",["#8a5418","#d29c4e","#70420f"]),at=N("#f3f0ec",["#dfdad4","#fcfbf9","#cdc7c0"]),ut=v.apply(tt(ct,[1/90,1/90])),dt=v.apply(tt(ct,[1,1])),K=tt(at,[1/100,1/100]),nt=m(11842480,{metalness:.15,roughness:.4}),G=($,pt,Mt,xt,_t,yt,y,D)=>{let et=new Ce;et.moveTo(pt,0),et.lineTo(pt,un),et.lineTo(Mt,un),et.lineTo(Mt,0),et.lineTo(_t,0),et.lineTo(_t,un-5),et.lineTo(xt,un-5),et.lineTo(xt,0),et.closePath();let rt=new ze(et,{depth:y-yt,bevelEnabled:!1}),lt=x(rt,D);$?lt.position.z=yt:(lt.rotation.y=-Math.PI/2,lt.position.x=y)},A=($,pt,Mt,xt,_t,yt,y)=>{let D=new Ce,et=5,rt=un+et;D.moveTo(pt-et,0),D.lineTo(pt-et,rt),D.lineTo(Mt+et,rt),D.lineTo(Mt+et,0),D.lineTo(_t,0),D.lineTo(_t,un-5),D.lineTo(xt,un-5),D.lineTo(xt,0),D.closePath();let lt=x(new ze(D,{depth:1.2,bevelEnabled:!1}),K),St=y>0?yt:yt-1.2;lt.userData.wall=[$?1:0,yt],$?lt.position.z=St:(lt.rotation.y=-Math.PI/2,lt.position.x=St+1.2)},O=un-6,z=.155,j=[[.179,.206],[.327,.353],[.472,.501],[.619,.649],[.766,.797]],X=new ge({color:15923450,emissive:14675698,emissiveIntensity:.32,transparent:!0,opacity:.9,roughness:.3}),ht=$=>{let xt=document.createElement("canvas");xt.width=512,xt.height=1280;let _t=xt.getContext("2d"),yt=z*512;for(let D=0;D<1280;D+=160)_t.save(),_t.translate(0,D+160),_t.rotate(-Math.PI/2),_t.drawImage(at,0,0,160,512),_t.restore();for(let D of[0,512-yt])_t.drawImage(at,0,0,80,256,D,0,yt,1280);let y=(D,et=.45,rt=2)=>{_t.fillStyle=`rgba(70,64,58,${et})`,_t.fillRect(yt,D,512-2*yt,rt)};return y(.061*1280),y(.916*1280),_t.fillStyle="rgba(60,55,50,.7)",_t.fillRect(yt-1,0,3,1280),_t.fillRect(512-yt-2,0,3,1280),j.slice($).forEach(([D,et])=>{_t.fillStyle="rgba(95,86,78,.10)",_t.fillRect(yt,D*1280,512-2*yt,(et-D)*1280),y(D*1280,.65,3),y(et*1280,.65,3)}),xt},gt=new Map,ft=($,pt)=>{let Mt=new Te,xt=new Ce,_t=z*$;xt.moveTo(0,0),xt.lineTo($,0),xt.lineTo($,O),xt.lineTo(0,O),xt.closePath();for(let[y,D]of j.slice(0,pt)){let et=O*(1-y),rt=O*(1-D),lt=new bn;lt.moveTo(_t,rt),lt.lineTo(_t,et),lt.lineTo($-_t,et),lt.lineTo($-_t,rt),lt.closePath(),xt.holes.push(lt);let St=new Ue(new Le($-2*_t,et-rt,1.2),X);St.position.set($/2,(rt+et)/2,0),Mt.add(St)}gt.has(pt)||gt.set(pt,ht(pt));let yt=new Ue(new ze(xt,{depth:4,bevelEnabled:!1}).translate(0,0,-2),tt(gt.get(pt),[1/$,1/O]));return yt.material.map.anisotropy=8,yt.castShadow=yt.receiveShadow=!0,Mt.add(yt),Mt},vt=($,pt,Mt)=>($.userData.tap=[pt,Mt],$),It=new Map;for(let $ of vc){let pt=$.closed[0]!==0,[Mt,xt]=$.hinge,_t=yc.find(([Vt,$t,oe,ee])=>Mt>=Vt&&Mt<=oe&&xt>=$t&&xt<=ee),yt=pt?Mt:xt,y=yt+(pt?$.closed[0]:$.closed[1])*$.w,D=pt?xt:Mt,et=-(pt?$.swing[1]:$.swing[0]),rt=pt?_t[3]-_t[1]:_t[2]-_t[0],lt=$.exterior?12:rt,[St,Rt]=[D,D+et*lt].sort((Vt,$t)=>Vt-$t),[Ct,Lt]=pt?[_t[0],_t[2]]:[_t[1],_t[3]];if(G(pt,Ct,Lt,Math.min(yt,y),Math.max(yt,y),St,Rt,$.exterior?m(3093559):K),!$.exterior)for(let[Vt,$t]of[[St,-1],[Rt,1]])A(pt,Ct,Lt,Math.min(yt,y),Math.max(yt,y),Vt,$t);let Ft=vt(new Te,"door",$.id);Ft.position.set(Mt,0,xt),Ft.userData.wall=[pt?1:0,D],d.add(Ft);let Yt=Math.atan2(-$.closed[1],$.closed[0]),jt=-Math.sign(Math.sin(Yt)*$.swing[0]+Math.cos(Yt)*$.swing[1]),Gt=(Vt,$t,oe,ee,_e)=>{let Wt=new Ue(Vt,$t);Wt.position.set(oe,ee,_e),Wt.castShadow=Wt.receiveShadow=!0,Ft.add(Wt)};if($.exterior){Gt(new Le($.w,O,4),m(3685954),$.w/2,O/2+.8,jt*2);let Vt=(ee,_e,Wt)=>Gt(new ze(new Ce(ee.map(Je=>new Tt(...Je))),{depth:_e,bevelEnabled:!1}).translate(0,0,-_e/2),Wt,0,0,jt*2),$t=ee=>30+22*((ee-98)/68)**2,oe=18;for(let[ee,_e]of[[30,58],[63,93],[99,129],[136,166]])for(let[Wt,Je,Se]of[[0,4.8,m(12894909,{roughness:.4})],[3.2,5.2,m(11123910,{roughness:.12})]])Vt([[$t(ee)+Wt,ee+Wt],[$t(ee)+oe-Wt,ee+Wt],[$t(_e)+oe-Wt,_e-Wt],[$t(_e)+Wt,_e-Wt]],Je,Se)}else{let Vt=ft($.w,$.glass);Vt.position.set(0,.8,jt*2),Ft.add(Vt)}for(let Vt of[-1,1]){let $t=jt*2+Vt*2.4;Gt(new Le(5,5,.8),nt,$.w-6,105,$t),Gt(new Le(5,5,.8),nt,$.w-6,98,$t),Gt(new Le(1.6,1.6,4),nt,$.w-6,105,$t+Vt*2),Gt(new Le(13,1.6,1.4),nt,$.w-11.7,105,$t+Vt*4)}It.set($.id,Vt=>{let $t=tn.degToRad(Vt),oe=$.closed[0]*Math.cos($t)+$.swing[0]*Math.sin($t),ee=$.closed[1]*Math.cos($t)+$.swing[1]*Math.sin($t);Ft.rotation.y=Math.atan2(-ee,oe)})}{let $=qo,pt=ft($.y1-$.y0,$.glass),Mt=($.y1-$.y0)/2;pt.rotation.y=-Math.PI/2,d.add(pt);let xt=x(new Le(2,30,3),nt),_t=x(new Le(7.5,13,$.y1-$.y0+$.travel+6),K);_t.position.set($.x+.2,un+6,($.y0+$.y1-$.travel)/2),vt(pt,"door",$.id),pt.userData.wall=xt.userData.wall=_t.userData.wall=[0,$.x];let yt=[-1,1].map(y=>[y,x(new Le(1.5,16,4),nt)]);for(let[,y]of yt)y.userData.wall=[0,$.x];It.set($.id,y=>{let D=($.y0+$.y1)/2-y*$.travel;pt.position.set($.x+1.8,4,D-Mt);for(let[et,rt]of yt)rt.position.set($.x-.7,un-1,D+et*28);xt.position.set($.x-1,103,D+Mt-6)})}let Z=new ge({color:10474741,transparent:!0,opacity:.32,roughness:.1,depthWrite:!1}),Xt=m(15921388,{roughness:.4}),Kt=($,pt,Mt,xt,_t=[[Mt,$-Mt]])=>{let yt=new Ce;yt.moveTo(0,0),yt.lineTo($,0),yt.lineTo($,pt),yt.lineTo(0,pt),yt.closePath();for(let[D,et]of _t){let rt=new bn;rt.moveTo(D,Mt),rt.lineTo(D,pt-Mt),rt.lineTo(et,pt-Mt),rt.lineTo(et,Mt),rt.closePath(),yt.holes.push(rt)}let y=new Ue(new ze(yt,{depth:xt,bevelEnabled:!1}).translate(0,0,-xt/2),ut);return y.castShadow=y.receiveShadow=!0,y},he=($,pt)=>{let Mt=new Ue(new Ve($,pt),Z);return Mt.position.set($/2,pt/2,0),Mt},Nt=($,pt,Mt,xt,_t,yt,y,D)=>{let et=new Ue(new Le(pt,Mt,xt),D);return et.position.set(_t,yt,y),et.castShadow=et.receiveShadow=!0,$.add(et),et},Me=(()=>{let $=document.createElement("canvas");$.width=256,$.height=32;let pt=$.getContext("2d");return pt.drawImage(ct,0,0,256,256,0,0,256,32),pt.fillStyle="rgba(255,230,180,.35)",pt.fillRect(0,2,256,5),pt.fillStyle="rgba(50,25,0,.55)",pt.fillRect(0,26,256,6),$})();for(let $ of qi){let[pt,Mt,xt,_t]=$.rect,yt=$.outer==="n"||$.outer==="s",y=yt?xt-pt:_t-Mt,D=$.z1-$.z0,et=vt(new Te,"shutter",$.id),[rt,lt,St]={n:[pt,Mt,0],s:[xt,_t,Math.PI],e:[xt,Mt,-Math.PI/2],w:[pt,_t,Math.PI/2]}[$.outer];et.position.set(rt,$.z0,lt),et.rotation.y=St,et.userData.wall=yt?[1,Mt]:[0,pt],d.add(et);let Rt=$.outer==="s"||$.outer==="w",Ct=$.sashes.length,Lt=y/Ct,Ft=$.sashes.map((ee,_e)=>[_e*Lt,(_e+1)*Lt]),Yt=Kt(y,D,6,7,Ft.map(([ee,_e],Wt)=>[ee+(Wt?3:6),_e-(Wt<Ct-1?3:6)]));Yt.position.z=$.depth,et.add(Yt),$.sashes.forEach((ee,_e)=>{let[Wt,Je]=Ft[Rt?Ct-1-_e:_e],Se=Wt+(Wt===0?4:1),gi=Je-(Je===y?4:1),Ke=gi-Se,Ii=D-8;if(!ee){let Ye=he(Ke,Ii);Ye.position.set((Se+gi)/2,D/2,$.depth),et.add(Ye);return}let Ln=vt(new Te,"window",ee);Ln.position.set(Se,4,$.depth+($.psk?7.5:4.5));let Li=Kt(Ke,Ii,$.psk?8:7,5);Ln.add(Li,he(Ke,Ii));let we=Wt===0&&Ct>1?Ke-3.5:3.5;Nt(Ln,2,12,2.5,we,Math.min(Ii*.45,100),4,nt),et.add(Ln),It.set(`okno:${ee}`,Ye=>{Ln.rotation.x=tn.degToRad(Ye)})});let jt=Math.min(17,D*.22),Gt=$.depth-4.5,Vt=vt(new Te,"shutter",$.id);Nt(Vt,y,jt,Gt,y/2,D-jt/2,Gt/2,dt);for(let ee of[2,y-2])Nt(Vt,4,D-jt,5,ee,(D-jt)/2,6,dt);let $t=new pn(Me);$t.colorSpace=ue,$t.wrapS=$t.wrapT=fn;let oe=Nt(Vt,y-6,1,2,y/2,0,6,v.apply(new ge({map:$t,roughness:.6})));if(et.add(Vt),It.set(`roleta:${$.id}`,ee=>{let _e=Math.max(0,Math.min(1,ee))*(D-jt);oe.visible=_e>.5,oe.scale.y=Math.max(_e,.5),oe.position.y=D-jt-_e/2,$t.repeat.set(1,_e/5.5)}),$.z0>0){let ee=yt?_t-Mt:xt-pt;Nt(et,y+8,3,14,y/2,1.5,ee+2,$.id.startsWith("pokoj_")?dt:Xt)}}let se=new To(16777215,10131087,1.9);f.add(se);let ie=new Rr(16774374,1.15);ie.position.set(-600,1400,700),ie.castShadow=!0,ie.shadow.mapSize.set(2048,2048),Object.assign(ie.shadow.camera,{left:-950,right:950,top:950,bottom:-950,near:200,far:3200}),ie.shadow.bias=-4e-4,ie.shadow.normalBias=1.2,f.add(ie);let V=new Rr(16777215,.75);V.position.set(-350,1400,500),f.add(V);{let pt=[[2,2],[ve.w-2,2],[ve.w-2,ve.d-2],[932.5,ve.d-2],[932.5,892],[383.5,892],[383.5,ve.d-2],[2,ve.d-2]],Mt=new Ue(new hi(new Ce(pt.map(([xt,_t])=>new Tt(xt,-_t)))).rotateX(-Math.PI/2),new Mn({colorWrite:!1,depthWrite:!1,side:ye}));Mt.position.set(-ve.w/2,e-.8,-ve.d/2),a&&(Mt.scale.x=-1,Mt.position.x*=-1),Mt.castShadow=!0,f.add(Mt)}let R=new vn(24,1,100,2e4),mt=[];for(let $ of[-ve.w/2,ve.w/2])for(let pt of[-ve.d/2-260,ve.d/2+120])for(let Mt of[-47,e])mt.push(new gs($,Mt,pt));let Dt=[];{let $=ve.w/2+Qn.over+5,pt=ve.d/2+Qn.over+5;for(let Mt of[-$,$])for(let xt of[-pt,pt])for(let _t of[-47,270])Dt.push(new gs(Mt,_t,xt));for(let Mt of[-190,190])Dt.push(new gs(Mt,600,0))}let wt=!1,Bt=!1,zt=new gs(0,0,-50),bt=3e3,At=($,pt)=>{let Mt=tn.degToRad($),xt=tn.degToRad(pt);R.position.set(Math.sin(xt)*Math.cos(Mt),Math.sin(Mt),Math.cos(xt)*Math.cos(Mt)).multiplyScalar(bt).add(zt),R.lookAt(zt),R.updateMatrixWorld()},Ht=50,Qt=$=>{let[pt,Mt,xt,_t]=Ut.rect,yt=[];for(let y of[pt,xt])for(let D of[Mt,_t])for(let et of[0,e])yt.push(d.localToWorld(new gs(y,et,D)));d.localToWorld(zt.set((pt+xt)/2,e*.36,(Mt+_t)/2)),bt=1500;for(let y=0;y<6;y++){let D=0;for(let et=0;et<360;et+=30){At(Ht,et);for(let rt of yt){let lt=rt.clone().project(R);D=Math.max(D,Math.abs(lt.x),Math.abs(lt.y))}}bt*=D/.9}At(Ht,$)},st=()=>{if(Ut)return Qt(qe.getAzimuthalAngle()*tn.RAD2DEG);let $=wt?9:n,pt=wt?24:s,Mt=wt?Dt:mt;zt.set(0,0,-50);for(let xt=0;xt<8;xt++){At($,pt);let _t=Mt.map(lt=>lt.clone().project(R)),yt=_t.map(lt=>lt.x),y=_t.map(lt=>lt.y),D=(Math.max(...yt)+Math.min(...yt))/2,et=(Math.max(...y)+Math.min(...y))/2,rt=Math.tan(tn.degToRad(R.fov/2))*bt;zt.addScaledVector(new gs().setFromMatrixColumn(R.matrixWorld,0),D*rt*R.aspect),zt.addScaledVector(new gs().setFromMatrixColumn(R.matrixWorld,1),et*rt),bt*=Math.max((Math.max(...yt)-Math.min(...yt))/2,(Math.max(...y)-Math.min(...y))/2)/.96}At($,pt)},Et=0,Pt=()=>{Et||(Et=requestAnimationFrame(()=>{Et=0,Fr()}))},kt=d.children.filter($=>$.isSprite),Ut=null,qt=0,re=0,Ot=[[1,0],[0,1],[-1,0],[0,-1]].map(([$,pt])=>new An(new gs($,0,pt),0)),pe=new Ue(new Ve(2,2),new Kn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{a:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float a;void main(){gl_FragColor=vec4(.035,.045,.06,a);}"}));pe.frustumCulled=!1;let te=new mr;te.add(pe);let Zt=[];d.updateWorldMatrix(!0,!0);{let $=d.matrixWorld.clone().invert(),pt=new Jn,Mt=xt=>{if(xt.isMesh&&!xt.userData.wall&&!xt.userData.keep){let{min:_t,max:yt}=pt.setFromObject(xt).applyMatrix4($),y=_t.y>20&&uu((_t.x+yt.x)/2,(_t.z+yt.z)/2,20),D=y&&fu(y).rect;D&&[[yt.x-D[0],_t.x-D[0]],[yt.z-D[1],_t.z-D[1]],[D[2]-_t.x,D[2]-yt.x],[D[3]-_t.z,D[3]-yt.z]].forEach(([et,rt],lt)=>{et>0&&(et<3.95||et<12&&et+rt<1)&&(xt.userData.wall=[lt%2,D[lt]])})}xt.userData.wall?Zt.push(xt):xt.children.forEach(Mt)};Mt(d)}let me=[0,1,2,3].map(()=>{let $=new Ue(new Ve(1,e),new Mn({color:4146509,side:ye}));return $.visible=!1,d.add($),$}),Xe=$=>{let pt=$.userData.wall;return pt&&[pt[0],pt[0]+2].some(Mt=>Ut.near[Mt]&&Math.abs(pt[1]-Ut.rect[Mt])<40)},In=()=>{let $=d.worldToLocal(R.position.clone()),{rect:pt,walls:Mt}=Ut;Ut.near=[],Ut.at=[],Ot.forEach((xt,_t)=>{let yt=_t<2?-1:1,y=yt*((_t%2?$.z:$.x)-pt[_t])>0,D=pt[_t]+yt*(y?Mt[_t]?-.2:0:Mt[_t]);Ut.near[_t]=y,Ut.at[_t]=D,xt.normal.set(_t%2?0:-yt,0,_t%2?-yt:0),xt.constant=yt*D,xt.applyMatrix4(d.matrixWorld)})},Fr=()=>{if(u.render(f,R),!Ut||!qt)return;In();let $=u.shadowMap.autoUpdate;u.autoClear=!1,u.shadowMap.autoUpdate=!1,pe.material.uniforms.a.value=.74*qt,u.render(te,R),u.clearDepth(),u.clippingPlanes=Ot;let pt=Zt.filter(xt=>xt.visible&&Xe(xt));pt.forEach(xt=>{xt.visible=!1});let Mt=0;for(let xt=0;xt<4;xt++)for(let _t of[(xt+1)%4,(xt+3)%4]){if(Ut.near[xt]||!Ut.walls[xt]||!Ut.near[_t]||!Ut.walls[_t])continue;let yt=me[Mt++],y=xt<2?-1:1,D=Ut.rect[xt]+y*(Ut.walls[xt]-.8)/2,et=Ut.at[_t]+(_t<2?.02:-.02);yt.scale.x=Ut.walls[xt]+.8,yt.rotation.y=xt%2?Math.PI/2:0,yt.position.set(xt%2?et:D,e/2,xt%2?D:et),yt.visible=!0}u.render(f,R);for(let xt of pt)xt.visible=!0;for(let xt of me)xt.visible=!1;u.clippingPlanes=[],u.autoClear=!0,u.shadowMap.autoUpdate=$},qe=new gc(R,u.domElement);qe.enabled=l,qe.enablePan=!1,qe.minPolarAngle=.02,qe.maxPolarAngle=Math.PI/2.6,qe.addEventListener("change",Pt);let Qo=()=>{qe.maxPolarAngle=wt?tn.degToRad(99):Ut?tn.degToRad(84):Math.PI/2.6,qe.minDistance=Ut?bt*.35:0,qe.maxDistance=Ut?bt*1.4:1/0},ta=()=>{let $=new as().setFromVector3(R.position.clone().sub(qe.target));return{t:qe.target.clone(),r:$.radius,el:90-$.phi*tn.RAD2DEG,az:$.theta*tn.RAD2DEG}},Br=($,pt=!0)=>{cancelAnimationFrame(re),re=0;let Mt=ta(),xt=qt,_t=$?1:0,yt=Ut;Ut=$?{id:$,...fu($)}:null,kn=!1,st();let y={t:zt.clone(),r:bt,el:$?Ht:n,az:$?Mt.az:s};y.az=Mt.az+((y.az-Mt.az+540)%360+360)%360-180,Ut??=yt,kt.forEach(lt=>{lt.visible=!$&&!wt});let D=performance.now(),et=tn.lerp,rt=lt=>{let St=pt?Math.min(1,Math.max(0,lt-D)/650):1,Rt=St*St*(3-2*St);if(zt.lerpVectors(Mt.t,y.t,Rt),bt=et(Mt.r,y.r,Rt),qt=et(xt,_t,Rt),At(et(Mt.el,y.el,Rt),et(Mt.az,y.az,Rt)),St<1){qe.enabled=!1,re=requestAnimationFrame(rt),Fr();return}re=0,$||(Ut=null),qe.target.copy(zt),Qo(),qe.enabled=l,qe.update(),Pt()};rt(D)},kn=!1;qe.addEventListener("start",()=>{kn=!0});let vs=()=>{let $=i.clientWidth,pt=i.clientHeight;!$||!pt||(u.setSize($,pt),R.aspect=$/pt,R.updateProjectionMatrix(),!kn&&!re&&(st(),qe.target.copy(zt),Qo(),qe.update()),Pt())},Ji=hp({wash:v,oak:ct,wallHeight:e}),zr=()=>{let $=wt&&Bt;se.intensity=$?.5:1.9,se.color.set($?10335452:16777215),ie.intensity=$?.22:1.15,ie.color.set($?11453678:16774374),V.intensity=$?.1:.75},ks=$=>{$!==wt&&(Ut&&Br(null,!1),wt=$,$?d.add(Ji.group):d.remove(Ji.group),kt.forEach(pt=>{pt.visible=!$}),v.uniforms.uOutside.value=$?1:0,it(),zr(),kn=!1,vs())},kr=new ResizeObserver(vs);kr.observe(i);let Hr=new Io,mi=null,ea=0;return u.domElement.addEventListener("pointerdown",$=>{mi=[$.clientX,$.clientY],ea=$.timeStamp}),u.domElement.addEventListener("pointerup",$=>{if(!mi||Math.hypot($.clientX-mi[0],$.clientY-mi[1])>6)return;let pt=u.domElement.getBoundingClientRect();if(Hr.setFromCamera(new Tt(($.clientX-pt.left)/pt.width*2-1,1-($.clientY-pt.top)/pt.height*2),R),re)return;Ut&&In();let Mt=_t=>{for(;_t;_t=_t.parent)if(Xe(_t))return!0;return!1},xt=Hr.intersectObjects(d.children,!0).find(_t=>!_t.object.isSprite&&_t.object.visible&&(!Ut||Ot.every(yt=>yt.distanceToPoint(_t.point)>=0)&&!Mt(_t.object)));if(xt&&h&&!wt&&!Ut&&$.timeStamp-ea<500){let _t=xt.point.clone();xt.face&&_t.addScaledVector(xt.face.normal.clone().transformDirection(xt.object.matrixWorld),20),d.worldToLocal(_t);let yt=uu(_t.x,_t.z);yt&&h(yt);return}for(let _t=xt?.object;_t;_t=_t.parent)if(_t.userData.tap){c?.(..._t.userData.tap);break}}),u.domElement.addEventListener("dblclick",()=>{kn=!1,vs()}),{set($,pt){It.get($)?.(pt),it(),Pt()},setRoomLight($,pt,Mt=[255,196,110],xt=1){let _t=J.get($)?.material;if(!_t)return;_t.emissive.setRGB(Mt[0]/255,Mt[1]/255,Mt[2]/255,ue),_t.emissiveMap=_t.map;let yt=pt?.25+.55*xt:0;_t.emissiveIntensity=yt*(["wc","sypialnia","pokoj_pn","pokoj_pd","lazienka","wiatrolap"].includes($)?.08:1),$==="wc"&&L.setPlafon(pt,Mt,xt),$==="lazienka"&&k.setCeiling(pt,Mt,xt),$==="wiatrolap"&&W.setCeiling(pt,Mt,xt),$==="pokoj_pd"&&P.setCeiling(pt,Mt,xt),$==="pokoj_pn"&&Y.setCeiling(pt,Mt,xt),Pt()},setLamp($,pt,Mt,xt){$==="lustro_wc"?L.setLamp(pt,Mt,xt):Qd.includes($)?H.setLamp($,pt,Mt,xt):$==="panele_pn"?Y.setTiles(pt,Mt,xt):$==="pasek_pd"&&P.setStrip(pt,Mt,xt),Pt()},setPicture($,pt){P.setPicture($,pt),Pt()},setOutside:ks,zoomTo($){wt||Br($)},setNight($){$!==Bt&&(Bt=$,zr(),Pt())},setOutdoor($,pt,Mt,xt){Ji.set($,pt,Mt,xt),Pt()},setLeds($,pt){($==="pasek_pd"?P:Ji).setLeds(pt),Pt()},setSeason($){Ji.setSeason($),Pt()},dispose(){kr.disconnect(),cancelAnimationFrame(Et),cancelAnimationFrame(re),qe.dispose(),u.dispose(),u.forceContextLoss(),u.domElement.remove()}}}var du=[...vc.map(i=>({id:i.id,key:i.id,kind:"door",open:15,idle:15})),{id:qo.id,key:qo.id,kind:"door",open:.25,idle:.25},...qi.flatMap(i=>i.sashes.filter(Boolean).map(t=>({id:t,key:`okno:${t}`,kind:"window",open:i.z1-i.z0>=200?8:13,idle:0})))],pu=qi.map(i=>i.id);function dp(i,t,e){let n=e?.state;return n==="on"||n==="open"?t?.open_angle??t?.tilt_angle??i.open:n==="off"||n==="closed"?0:i.idle}function pp(i){let t=i?.attributes?.current_position;return typeof t=="number"?1-t/100:i?.state==="closed"?1:0}function mp(i){let t=i?.attributes||{};return t.effect&&!/^(none|off|solid)$/i.test(t.effect)?null:t.rgb_color??[255,214,170]}function gp(i,t){return t[i?.season]?.state==="on"}function Ko(i,t){return t[i?.entity]?.state==="on"&&(!i.master||t[i.master]?.state==="on")}function _p(i,t,e){let n=t[i?.entity]?.state;return n===void 0?e:n==="below_horizon"||n==="on"}function wc(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in i&&i.BYTES_PER_ELEMENT===1}var Tc=i=>i?`"${i}" `:"";function xp(i,t=""){if(typeof i!="boolean")throw new TypeError(Tc(t)+"expected boolean, got type="+typeof i);return i}function mu(i,t=""){if(typeof i!="number")throw new TypeError(Tc(t)+"expected number, got "+typeof i);if(!Number.isSafeInteger(i)||i<0)throw new RangeError(Tc(t)+"expected integer >= 0, got "+i);return i}function Bn(i,t,e=""){if(wc(i)&&(t===void 0||i.length===t))return i;t!==void 0&&mu(t,"length");let n=wc(i),s=t!==void 0?` of length ${t}`:"",r=n?`length=${i.length}`:`type=${typeof i}`,o=Tc(e)+"expected Uint8Array"+s+", got "+r;throw n?new RangeError(o):new TypeError(o)}function Ac(i){return new Uint32Array(i.buffer,i.byteOffset,Math.floor(i.byteLength/4))}var _s=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Sv(i){return i<<24&4278190080|i<<8&16711680|i>>>8&65280|i>>>24&255}function Mv(i){for(let t=0;t<i.length;t++)i[t]=Sv(i[t]);return i}var Rc=_s?i=>i:Mv;function Bs(i,t){return!i.byteLength||!t.byteLength?!1:i.buffer===t.buffer&&i.byteOffset<t.byteOffset+t.byteLength&&t.byteOffset<i.byteOffset+i.byteLength}function yp(i,t){if(i=Bn(i),t=Bn(t),i.length!==t.length)return!1;let e=0;for(let n=0;n<i.length;n++)e|=i[n]^t[n];return e===0}function gu(i,t,e=0){for(let n=e;n<i.length;n++)if(wc(i[n]))throw new TypeError(t?"AAD expected as a single argument":"AAD not supported")}function bv(i){if(!i)return!0;let t=new Error("cannot encrypt() twice with same key + nonce");throw Object.defineProperty(t,"code",{value:"ERR_CIPHER_ENCRYPT_TWICE"}),t}var vp=(i,t)=>{function e(n,...s){if(Bn(n,void 0,"key"),i.nonceLength!==void 0){let u=s[0];Bn(u,i.varSizeNonce?void 0:i.nonceLength,"nonce"),s[0]=bp(u)}let r=i.tagLength,o=i.nonceLength!==void 0?1:0;i.withAAD||gu(s,!1,o),i.withAAD&&s[o]!==void 0&&Bn(s[o],void 0,"AAD");let a=t(n,...s),l=(u,f)=>{if(f!==void 0){if(u!==2)throw new TypeError("cipher output not supported");Bn(f,void 0,"output")}},c=!1;return{encrypt(u,f){return c=bv(c),Bn(u,void 0,"data"),l(a.encrypt.length,f),a.encrypt(u,f)},decrypt(u,f){if(Bn(u,void 0,"data"),r&&u.length<r)throw new Error('"ciphertext" expected length >= tagLength='+r);return l(a.decrypt.length,f),a.decrypt(u,f)}}}return Object.assign(e,i),e};function Sp(i,t,e=!0){if(mu(i,"expectedLength"),xp(e,"onlyAligned"),t===void 0)return new Uint8Array(i);if(Bn(t,i,"output"),e&&!Mp(t))throw new Error("invalid output, must be aligned");return t}function Mp(i){return i.byteOffset%4===0}function bp(i){Bn(i);let t=new Uint8Array(i.length);return t.set(i),t}function Ie(i,t){return i<<t|i>>>32-t}function _u(i,t,e,n,s){let r=Sp(i,t,!1);if(t&&(Bs(r,e)||Bs(r,n)))throw new RangeError("output overlapping key or nonce is not supported");if(t&&s&&Bs(r,s))throw new RangeError("output overlapping AAD is not supported");return r}var Ep=4194304,zn=1/4194304,wv=1/4294967296;function wp(i,t){let e=0;for(let r=0;r<5;r++){let o=i[t+r]+e;e=Math.floor(o*zn),i[t+r]=o-e*Ep}let n=i[t+5]+e;e=Math.floor(n/1048576),i[t+5]=n-e*1048576;let s=i[t]+e*5;e=Math.floor(s*zn),i[t]=s-e*Ep;for(let r=1;r<5;r++){let o=i[t+r]+e;e=o>>>22,i[t+r]=o&4194303}n=i[t+5]+e,e=n>>>20,i[t+5]=n&1048575,s=i[t]+e*5,e=s>>>22,i[t]=s&4194303,i[t+1]+=e}function Tv(i){let t=i[6],e=i[7],n=i[8],s=i[9],r=i[10],o=i[11],a=20*e,l=20*n,c=20*s,h=20*r,u=20*o;i[12]=t*t+e*u+n*h+s*c+r*l+o*a,i[13]=t*e+e*t+n*u+s*h+r*c+o*l,i[14]=t*n+e*e+n*t+s*u+r*h+o*c,i[15]=t*s+e*n+n*e+s*t+r*u+o*h,i[16]=t*r+e*s+n*n+s*e+r*t+o*u,i[17]=t*o+e*r+n*s+s*n+r*e+o*t,wp(i,12)}function xu(i,t,e){let n=i[0],s=i[1],r=i[2],o=i[3],a=i[4],l=i[5],c=i[6],h=i[7],u=i[8],f=i[9],d=i[10],_=i[11],v=i[12],p=i[13],m=i[14],x=i[15],w=i[16],S=i[17],I=20*h,E=20*u,g=20*f,b=20*d,L=20*_,M=20*p,C=20*m,B=20*x,U=20*w,F=20*S;for(let q=0;q<e;q+=8){let ot=t[q],J=t[q+1],H=t[q+2],Y=t[q+3],P=t[q+4],k=t[q+5],W=t[q+6],it=t[q+7];n+=ot&4194303,s+=(ot>>>22|J<<10)&4194303,r+=(J>>>12|H<<20)&4194303,o+=H>>>2&4194303,a+=(H>>>24|Y<<8)&4194303,l+=Y>>>14|262144;let T=P&4194303,N=(P>>>22|k<<10)&4194303,tt=(k>>>12|W<<20)&4194303,ct=W>>>2&4194303,at=(W>>>24|it<<8)&4194303,ut=it>>>14|262144,dt=n*v+s*F+r*U+o*B+a*C+l*M+T*c+N*L+tt*b+ct*g+at*E+ut*I,K=n*p+s*v+r*F+o*U+a*B+l*C+T*h+N*c+tt*L+ct*b+at*g+ut*E,nt=n*m+s*p+r*v+o*F+a*U+l*B+T*u+N*h+tt*c+ct*L+at*b+ut*g,G=n*x+s*m+r*p+o*v+a*F+l*U+T*f+N*u+tt*h+ct*c+at*L+ut*b,A=n*w+s*x+r*m+o*p+a*v+l*F+T*d+N*f+tt*u+ct*h+at*c+ut*L,O=n*S+s*w+r*x+o*m+a*p+l*v+T*_+N*d+tt*f+ct*u+at*h+ut*c,z=dt*zn|0,j=K*zn|0,X=nt*zn|0,ht=G*zn|0,gt=A*zn|0,ft=O*zn|0,vt=(dt&4194303)+ft*20,It=(K&4194303)+z,Z=(nt&4194303)+j,Xt=(G&4194303)+X,Kt=(A&4194303)+ht,he=(O&4194303)+gt;n=(vt&4194303)+(he>>>22)*20,s=(It&4194303)+(vt>>>22),r=(Z&4194303)+(It>>>22),o=(Xt&4194303)+(Z>>>22),a=(Kt&4194303)+(Xt>>>22),l=(he&4194303)+(Kt>>>22)}i[0]=n,i[1]=s,i[2]=r,i[3]=o,i[4]=a,i[5]=l}function Cc(i,t,e,n,s,r=262144){let o=i[6],a=i[7],l=i[8],c=i[9],h=i[10],u=i[11],f=20*a,d=20*l,_=20*c,v=20*h,p=20*u,m=i[0]+(t&4194303),x=i[1]+((t>>>22|e<<10)&4194303),w=i[2]+((e>>>12|n<<20)&4194303),S=i[3]+(n>>>2&4194303),I=i[4]+((n>>>24|s<<8)&4194303),E=i[5]+(s>>>14|r),g=m*o+x*p+w*v+S*_+I*d+E*f,b=m*a+x*o+w*p+S*v+I*_+E*d,L=m*l+x*a+w*o+S*p+I*v+E*_,M=m*c+x*l+w*a+S*o+I*p+E*v,C=m*h+x*c+w*l+S*a+I*o+E*p,B=m*u+x*h+w*c+S*l+I*a+E*o,U=g*zn|0,F=b*zn|0,q=L*zn|0,ot=M*zn|0,J=C*zn|0,H=B*zn|0,Y=(g&4194303)+H*20,P=(b&4194303)+U,k=(L&4194303)+F,W=(M&4194303)+q,it=(C&4194303)+ot,T=(B&4194303)+J;i[0]=(Y&4194303)+(T>>>22)*20,i[1]=(P&4194303)+(Y>>>22),i[2]=(k&4194303)+(P>>>22),i[3]=(W&4194303)+(k>>>22),i[4]=(it&4194303)+(W>>>22),i[5]=(T&4194303)+(it>>>22)}function yu(i,t,e,n,s,r){t&=268435455,e&=268435452,n&=268435452,s&=268435452,i.fill(0,0,6),i[6]=t&4194303,i[7]=(t>>>22|e<<10)&4194303,i[8]=(e>>>12|n<<20)&4194303,i[9]=n>>>2&4194303,i[10]=(n>>>24|s<<8)&4194303,i[11]=s>>>14,r&&Tv(i)}function Tp(i,t,e,n){wp(i,0);let s=i[0],r=i[1],o=i[2],a=i[3],l=i[4],c=i[5],h=s+5,u=h>>>22;h&=4194303;let f=r+u;u=f>>>22,f&=4194303;let d=o+u;u=d>>>22,d&=4194303;let _=a+u;u=_>>>22,_&=4194303;let v=l+u;u=v>>>22,v&=4194303;let p=c+u;u=p>>>20,p&=1048575;let m=-u,x=~m;s=s&x|h&m,r=r&x|f&m,o=o&x|d&m,a=a&x|_&m,l=l&x|v&m,c=c&x|p&m;let w=0;for(let S=0;S<4;S++){w=(S===0?(s|r<<22)>>>0:S===1?(r>>>10|o<<12)>>>0:S===2?(o>>>20|a<<2|l<<24)>>>0:(l>>>8|c<<14)>>>0)+t[S]+Math.floor(w*wv);let E=w|0;e[n+S*4]=E,e[n+S*4+1]=E>>>8,e[n+S*4+2]=E>>>16,e[n+S*4+3]=E>>>24}}function jo(i,t,e,n,s,r=20){let o=i[0],a=i[1],l=i[2],c=i[3],h=t[0],u=t[1],f=t[2],d=t[3],_=t[4],v=t[5],p=t[6],m=t[7],x=s,w=e[0],S=e[1],I=e[2],E=o,g=a,b=l,L=c,M=h,C=u,B=f,U=d,F=_,q=v,ot=p,J=m,H=x,Y=w,P=S,k=I;for(let it=0;it<r;it+=2)E=E+M|0,H=Ie(H^E,16),F=F+H|0,M=Ie(M^F,12),E=E+M|0,H=Ie(H^E,8),F=F+H|0,M=Ie(M^F,7),g=g+C|0,Y=Ie(Y^g,16),q=q+Y|0,C=Ie(C^q,12),g=g+C|0,Y=Ie(Y^g,8),q=q+Y|0,C=Ie(C^q,7),b=b+B|0,P=Ie(P^b,16),ot=ot+P|0,B=Ie(B^ot,12),b=b+B|0,P=Ie(P^b,8),ot=ot+P|0,B=Ie(B^ot,7),L=L+U|0,k=Ie(k^L,16),J=J+k|0,U=Ie(U^J,12),L=L+U|0,k=Ie(k^L,8),J=J+k|0,U=Ie(U^J,7),E=E+C|0,k=Ie(k^E,16),ot=ot+k|0,C=Ie(C^ot,12),E=E+C|0,k=Ie(k^E,8),ot=ot+k|0,C=Ie(C^ot,7),g=g+B|0,H=Ie(H^g,16),J=J+H|0,B=Ie(B^J,12),g=g+B|0,H=Ie(H^g,8),J=J+H|0,B=Ie(B^J,7),b=b+U|0,Y=Ie(Y^b,16),F=F+Y|0,U=Ie(U^F,12),b=b+U|0,Y=Ie(Y^b,8),F=F+Y|0,U=Ie(U^F,7),L=L+M|0,P=Ie(P^L,16),q=q+P|0,M=Ie(M^q,12),L=L+M|0,P=Ie(P^L,8),q=q+P|0,M=Ie(M^q,7);let W=0;n[W++]=o+E|0,n[W++]=a+g|0,n[W++]=l+b|0,n[W++]=c+L|0,n[W++]=h+M|0,n[W++]=u+C|0,n[W++]=f+B|0,n[W++]=d+U|0,n[W++]=_+F|0,n[W++]=v+q|0,n[W++]=p+ot|0,n[W++]=m+J|0,n[W++]=x+H|0,n[W++]=w+Y|0,n[W++]=S+P|0,n[W++]=I+k|0}var Zi=Uint32Array.of(1634760805,857760878,2036477234,1797285236),Pn=new Uint32Array(8),pi=new Uint32Array(3),xs=new Uint32Array(4),Av=xs.subarray(1),ys=new Uint8Array(64),ke=new Uint32Array(ys.buffer),Up=new Uint8Array(4096),Ap=new Int32Array(Up.buffer),$i=new Float64Array(18),zs=new Uint32Array(4),vu=new Uint8Array(16);function en(i,t){return i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24}var Rv=4294967294*64;function Rp(i){if(i>Rv)throw new Error("arx: counter overflow")}function Cp(i,t,e){i.length!==32&&Bn(i,32,"arx key");for(let n=0;n<8;n++)Pn[n]=en(i,n*4);if(e){if(t.length!==24)throw new Error("arx: extended nonce must be 24 bytes");for(let n=0;n<4;n++)xs[n]=en(t,n*4);jo(Zi,Pn,Av,ke,xs[0]),Pn[0]=ke[0]-Zi[0]|0,Pn[1]=ke[1]-Zi[1]|0,Pn[2]=ke[2]-Zi[2]|0,Pn[3]=ke[3]-Zi[3]|0,Pn[4]=ke[12]-xs[0]|0,Pn[5]=ke[13]-xs[1]|0,Pn[6]=ke[14]-xs[2]|0,Pn[7]=ke[15]-xs[3]|0,pi[0]=0,pi[1]=en(t,16),pi[2]=en(t,20)}else{if(t.length!==12)throw new Error("arx: nonce must be 12 or 16 bytes");pi[0]=en(t,0),pi[1]=en(t,4),pi[2]=en(t,8)}}function Pp(i,t){let e=i.length,n=e-e%64,s=1;if(n>0)if(_s&&((i.byteOffset|t.byteOffset)&3)===0){let o=Ac(i),a=Ac(t),l=n/4;for(let c=0;c<l;c+=16,s++){jo(Zi,Pn,pi,ke,s);for(let h=0;h<16;h++)a[c+h]=o[c+h]^ke[h]}}else for(let o=0;o<n;o+=64,s++){jo(Zi,Pn,pi,ke,s),_s||Rc(ke);for(let a=0;a<64;a++)t[o+a]=i[o+a]^ys[a]}let r=e-n;if(r>0){jo(Zi,Pn,pi,ke,s),_s||Rc(ke);for(let o=0;o<r;o++)t[n+o]=i[n+o]^ys[o]}}function Ip(i){let t=i.length,e=0;if(t>=128&&_s){let r=t-t%32;if((i.byteOffset&3)===0)xu($i,new Int32Array(i.buffer,i.byteOffset,r/4),r/4),e=r;else{for(;e<r;){let o=Math.min(4096,r-e);Up.set(i.subarray(e,e+o)),xu($i,Ap,o>>>2),e+=o}Ap.fill(0)}}let n=t-t%16;for(;e<n;e+=16)Cc($i,en(i,e),en(i,e+4),en(i,e+8),en(i,e+12));let s=t-n;if(s>0){ke.fill(0,0,4);for(let r=0;r<s;r++)ys[r]=i[n+r];Cc($i,en(ys,0),en(ys,4),en(ys,8),en(ys,12))}}function Lp(i,t,e,n,s){let r=t?t.length:0,o=_s&&(i.length>=128||r>=128);if(s){for(let a=0;a<4;a++)zs[a]=en(s,16+a*4)>>>0;yu($i,en(s,0),en(s,4),en(s,8),en(s,12),o)}else jo(Zi,Pn,pi,ke,0),zs[0]=ke[4],zs[1]=ke[5],zs[2]=ke[6],zs[3]=ke[7],yu($i,ke[0]|0,ke[1]|0,ke[2]|0,ke[3]|0,o);r>0&&Ip(t),i.length>0&&Ip(i),Cc($i,r|0,Math.floor(r/4294967296)|0,i.length|0,Math.floor(i.length/4294967296)|0),Tp($i,zs,e,n)}function Dp(i){Pn.fill(0),pi.fill(0),xs.fill(0),ke.fill(0),$i.fill(0),zs.fill(0),i&&vu.fill(0)}function Np(i){return i===void 0?void 0:Bn(i,void 0,"AAD").subarray(0,i.length)}function Cv(i){return(t,e,n,...s)=>(gu(s,!0),{encrypt(r,o){let a=Np(n),l=r.length;Rp(l);let c=_u(l+16,o,t,e,a),h=c.subarray(0,l);try{Cp(t,e,i);let u=r;return o&&Bs(r,h)&&r.byteOffset<h.byteOffset&&(h.set(r),u=h),Pp(u,h),Lp(h,a,c,l),c}finally{Dp(!1)}},decrypt(r,o){let a=Np(n),l=r.length-16;Rp(l);let c=_u(l,o,t,e),h=r.subarray(0,l),u=r.subarray(l);try{if(Cp(t,e,i),Lp(h,a,vu,0),!yp(u,vu))throw new Error("invalid tag");let f=h;return o&&Bs(h,c)&&h.byteOffset<c.byteOffset&&(c.set(h),f=c),Pp(f,c),c}finally{Dp(!0)}}})}var Op=vp({blockSize:64,nonceLength:24,tagLength:16,withAAD:!0},Cv(!0));var Fp=24,Pv=i=>{if(!/^[0-9a-f]{64}$/i.test(i))throw new Error("pictures_key: 64 znaki szesnastkowe");return Uint8Array.from(i.match(/../g),t=>parseInt(t,16))};function Bp(i,t){let e=new Uint8Array(i),n=t?Op(Pv(t),e.subarray(0,Fp)).decrypt(e.subarray(Fp)):e;return JSON.parse(new TextDecoder().decode(n))}function zp(i,t){let e=[...String(i).matchAll(/rgb\((\d+),(\d+),(\d+)\)/g)].map(n=>[+n[1],+n[2],+n[3]]);return e.length?t?Array.from({length:t},(n,s)=>e[Math.min(e.length-1,Math.floor((s+.5)*e.length/t))]):e:null}var Iv=100,Lv=6e3;function kp(i,t){let e,n,s,r=0,o=!1,a=Date.now(),l=()=>{a=Date.now();let h=new URL(`/api/wled_ws/${encodeURIComponent(i)}`,location.href);h.protocol=h.protocol==="https:"?"wss:":"ws:";let u=e=new WebSocket(h);u.onmessage=f=>{o||u!==e||(a=Date.now(),n=f.data,r||(r=setTimeout(()=>{r=0,!o&&n!==s&&t(s=n)},Iv)))}},c=setInterval(()=>{if(document.hidden){a=0,e?.close();return}Date.now()-a<Lv||(s&&t(s=null),e?.close(),l())},2e3);return l(),()=>{o=!0,clearInterval(c),clearTimeout(r),e?.close()}}var Dv=[255,253,250],Su=(i,t)=>i.lamps?.[t]?.entity??(t.startsWith("sypialnia_")?i.rooms?.sypialnia?.light:void 0),Nv={halogen_rogi:"Rogi",halogen_srodki:"Środki",led_front:"LED front",sople:"Sople"},Mu=class extends HTMLElement{setConfig(t){for(let e of Object.keys(t.rooms||{}))if(!Yi.some(n=>n.id===e))throw new Error(`Nieznane pomieszczenie: ${e}`);for(let[e,n]of[["doors","door"],["windows","window"]])for(let s of Object.keys(t[e]||{}))if(!du.some(r=>r.id===s&&r.kind===n))throw new Error(`Nieznane ${e}: ${s}`);for(let e of Object.keys(t.shutters||{}))if(!pu.includes(e))throw new Error(`Nieznana roleta: ${e}`);for(let e of Object.keys(t.lamps||{}))if(!cu.includes(e))throw new Error(`Nieznana lampa: ${e}`);for(let e of Object.keys(t.outdoor||{}))if(!Mc.includes(e))throw new Error(`Nieznane światło zewnętrzne: ${e}`);if(t.view&&!["inside","outside"].includes(t.view))throw new Error("view: inside albo outside");this._config=t,this._outside=t.view==="outside",this._zoom=null,this._destroy(),this.isConnected&&this._build()}set hass(t){this._hass=t,this._sync()}connectedCallback(){this._config&&!this._scene&&this._build()}disconnectedCallback(){this._destroy()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8}}static getStubConfig(){return{}}_destroy(){this._zoom=null,this._stopLive(),this._scene?.dispose(),this._scene=null,this._last=null}_build(){let t=this._config,e=this.shadowRoot||this.attachShadow({mode:"open"});e.innerHTML=`<style>
      :host{display:block;height:100%}
      ha-card,.wrap{display:block;width:100%;height:100%;overflow:hidden}
      .view{width:100%;height:100%;min-height:280px;aspect-ratio:${t.aspect_ratio||"4 / 3"};touch-action:none}
      ha-card{position:relative}
      .bar{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 20px)}
      .bar button{font:500 13px system-ui,sans-serif;color:#e6ebf2;background:rgba(38,45,56,.86);border:1px solid #4a5569;border-radius:16px;padding:7px 13px;cursor:pointer}
      .bar button.on{background:#e8b04a;border-color:#e8b04a;color:#1d1a12}
      .bar button[hidden],.room[hidden]{display:none}
      .room{align-self:center;margin-left:6px;pointer-events:none;font:600 17px system-ui,sans-serif;color:#e6ebf2;text-shadow:0 1px 4px #000}
      .bar .back{font-size:16px;padding:11px 20px;border-radius:22px}
    </style><ha-card><div class="view"></div><div class="bar"></div></ha-card>`;let n=e.querySelector(".bar"),s=(r,o)=>n.appendChild(Object.assign(document.createElement("button"),{type:"button",textContent:r,onclick:o}));this._backButton=s("← Powrót",()=>this._zoomTo(null)),this._backButton.className="back",this._roomTitle=n.appendChild(Object.assign(document.createElement("div"),{className:"room"})),this._viewButton=s("",()=>{this._outside=!this._outside,this._showView()}),this._chips=Mc.filter(r=>t.outdoor?.[r]?.entity).map(r=>[r,s(Nv[r],()=>{let o=t.outdoor[r];this._hass?.callService("homeassistant",Ko(o,this._hass.states)?"turn_off":"turn_on",{entity_id:o.master||o.entity}),o.master&&this._hass?.states[o.entity]?.state==="off"&&this._hass.callService("homeassistant","turn_on",{entity_id:o.entity})})]);try{this._scene=fp(e.querySelector(".view"),{wallHeight:Math.max(235,t.wall_height??Wd),elevation:t.elevation??70,azimuth:t.azimuth??0,labels:t.labels??!0,names:Object.fromEntries(Object.entries(t.rooms||{}).map(([r,o])=>[r,o.name])),mirror:t.mirror??!1,interactive:t.interactive??!0,onZoom:t.room_zoom===!1?void 0:r=>this._zoomTo(r),onTap:(r,o)=>{let a=this._config,l={room:a.rooms?.[o]?.light,door:a.doors?.[o]?.entity,window:a.windows?.[o]?.entity??a.shutters?.[qi.find(c=>c.sashes.includes(o))?.id]?.entity,shutter:a.shutters?.[o]?.entity,lamp:Su(a,o)}[r];l&&(r==="room"||r==="lamp"?this._hass?.callService("homeassistant","toggle",{entity_id:l}):this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:l},bubbles:!0,composed:!0})))}})}catch(r){console.error("floorplan-3d-card",r),n.remove();let o=e.querySelector(".view");o.style.cssText="display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)",o.textContent=`Nie udało się uruchomić widoku 3D: ${r.message}`;return}this._sync(),this._showView(),this._loadPictures(this._scene)}async _loadPictures(t){let e=this._config.pictures;if(e)try{let n=typeof e=="string"?await fetch(e):null;if(n&&!n.ok)throw new Error(`${e}: ${n.status}`);let s=n?Bp(await n.arrayBuffer(),this._config.pictures_key):e;await Promise.all(Yd.filter(r=>String(s[r]).startsWith("data:image/")).map(async r=>{let o=await up(s[r]);this._scene===t?t.setPicture(r,o):o.dispose()}))}catch(n){console.warn("floorplan-3d-card: nie wczytano obrazów",n)}}_zoomTo(t){this._zoom=t,this._scene.zoomTo(t),this._showView()}_showView(){this._scene.setOutside(this._outside),this._backButton.hidden=this._roomTitle.hidden=!this._zoom,this._roomTitle.textContent=this._zoom?this._config.rooms?.[this._zoom]?.name||Yi.find(t=>t.id===this._zoom).name:"",this._viewButton.hidden=!!this._zoom||this._config.view_switch===!1,this._viewButton.textContent=this._outside?"Pokaż wnętrze":"Pokaż z zewnątrz";for(let[t,e]of this._chips)e.hidden=!this._outside||t==="sople"&&!this._season;this._syncLive()}_syncLive(){let t=this._config,e=this._hass?.states||{},n=t.outdoor?.led_front,s=t.lamps?.pasek_pd,r=o=>e[o.live]?.attributes?.entry_id;this._watch("led_front",this._outside&&Ko(n,e)?r(n):void 0,30),this._watch("pasek_pd",!this._outside&&s&&e[s.entity]?.state==="on"?r(s):void 0)}_watch(t,e,n){let s=this._live[t];if(s?.entryId===e||(s?.end(),delete this._live[t],s?.leds&&this._plain(t),!e))return;let r=this._live[t]={entryId:e,leds:null};r.end=kp(e,o=>{r.leds=o&&zp(o,n),r.leds?this._scene.setLeds(t,r.leds):this._plain(t)})}_stopLive(){for(let t of Object.values(this._live||{}))t.end();this._live={}}_plain(t){t==="led_front"?this._plainLeds():this._plainLamp(t)}_plainLeds(){let t=this._config.outdoor?.led_front,e=this._hass?.states||{},n=e[t?.entity]?.attributes;this._scene.setOutdoor("led_front",Ko(t,e),n?.rgb_color??void 0,(n?.brightness??255)/255)}_plainLamp(t){let e=this._config,n=this._hass?.states[Su(e,t)],s=t==="lustro_wc"?mp(n):n?.attributes?.rgb_color??e.lamps?.[t]?.color??Dv;this._scene.setLamp(t,n?.state==="on",s,(n?.attributes?.brightness??255)/255)}_sync(){if(!this._scene)return;let t=this._config,e=this._hass?.states||{},s=[...Object.values(t.rooms||{}).map(o=>o.light),...["doors","windows","shutters","lamps","outdoor"].flatMap(o=>Object.values(t[o]||{}).flatMap(a=>[a.entity,a.master,a.live])),t.outdoor?.sople?.season,t.night?.entity].map(o=>e[o]);if(this._last&&s.every((o,a)=>o===this._last[a]))return;this._last=s;for(let[o,{light:a,color:l}]of Object.entries(t.rooms||{})){let c=e[a];this._scene.setRoomLight(o,c?.state==="on",c?.attributes?.rgb_color??l,(c?.attributes?.brightness??255)/255)}for(let o of cu)(!this._live[o]?.leds||e[Su(t,o)]?.state!=="on")&&this._plainLamp(o);let r=Mc.map(o=>{let a=e[t.outdoor?.[o]?.entity],l=Ko(t.outdoor?.[o],e);return o==="led_front"?(!l||!this._live.led_front?.leds)&&this._plainLeds():this._scene.setOutdoor(o,l,a?.attributes?.rgb_color??void 0,(a?.attributes?.brightness??255)/255),this._chips.find(([c])=>c===o)?.[1].classList.toggle("on",l),l});this._season=gp(t.outdoor?.sople,e),this._scene.setSeason(this._season),this._scene.setNight(_p(t.night,e,r.some(Boolean))),this._showView();for(let o of du){let a=(o.kind==="door"?t.doors:t.windows)?.[o.id];this._scene.set(o.key,dp(o,a,e[a?.entity]))}for(let o of pu)this._scene.set(`roleta:${o}`,pp(e[t.shutters?.[o]?.entity]))}};customElements.get("floorplan-3d-card")||(customElements.define("floorplan-3d-card",Mu),window.customCards=window.customCards||[],window.customCards.push({type:"floorplan-3d-card",name:"Rzut domu 2,5D",description:"Własny widok domu z góry"}));})();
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
