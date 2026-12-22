(()=>{var Vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ws={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Od=0,Tu=1,Fd=2;var mr=1,Bd=2,xo=3,Xs=0,Gn=1,Ae=2,gr=0,_o=1,ss=2,Au=3,Ru=4,gc=5;var xr=100,zd=101,kd=102,Hd=103,Gd=104,xc=200,_c=201,Vd=202,Wd=203,Cu=204,Pu=205,Xd=206,qd=207,Yd=208,$d=209,Zd=210,jd=211,Kd=212,yc=213,vc=214,Ol=0,Fl=1,Bl=2,Zr=3,zl=4,kl=5,Hl=6,Gl=7,Iu=0,Jd=1,Qd=2,rs=0,Lu=1,Du=2,Nu=3,Uu=4,Ou=5,Fu=6,Bu=7;var zu=300,Ts=301,qs=302,Ea=303,Ta=304,bn=1e3,Qi=1001,Vl=1002,gn=1003,bc=1004;var ku=1005;var xn=1006,tp=1007;var _r=1008;var pi=1009,Hu=1010,Gu=1011,yo=1012,Sc=1013,Gi=1014,oi=1015,Vi=1016,Mc=1017,wc=1018,yr=1020,Vu=35902,Wu=35899,Xu=1021,qu=1022,Wi=1023,ns=1026,os=1027,Ec=1028,Tc=1029,Ys=1030,Ac=1031;var Rc=1033,Aa=33776,Ra=33777,Ca=33778,Pa=33779,Cc=35840,Pc=35841,Ic=35842,Lc=35843,Dc=36196,Nc=37492,Uc=37496,Oc=37488,Fc=37489,Ia=37490,Bc=37491,zc=37808,kc=37809,Hc=37810,Gc=37811,Vc=37812,Wc=37813,Xc=37814,qc=37815,Yc=37816,$c=37817,Zc=37818,jc=37819,Kc=37820,Jc=37821,Qc=36492,th=36494,eh=36495,nh=36283,ih=36284,La=36285,sh=36286;var jo=2300,Wl=2301,Dl=2302,du=2303,pu=2400,mu=2401,gu=2402;var ep=3200;var rh=0,np=1,As="",ue="srgb",Ko="srgb-linear",Jo="linear",Qe="srgb";var Nl=7680;var ip=519,sp=512,rp=513,op=514,Yu=515,ap=516,lp=517,$u=518,Zu=519,ju=35044;var Ku="300 es",Ai=2e3,jr=2001;function K0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var J0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(J0.Float16Array=Float16Array);function Q0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cp(){let i=Kr("canvas");return i.style.display="block",i}var Vf={},Jr=null;function Qo(...i){let t="THREE."+i.shift();Jr?Jr("log",t,...i):console.log(t,...i)}function hp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ee(...i){i=hp(i);let t="THREE."+i.shift();if(Jr)Jr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function we(...i){i=hp(i);let t="THREE."+i.shift();if(Jr)Jr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ts(...i){let t=i.join(" ");t in Vf||(Vf[t]=!0,Ee(...i))}function up(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var fp={[Ol]:Ol,[Bl]:Hl,[zl]:zl,[Zr]:kl,[Fl]:Fl,[Hl]:Bl,[Gl]:Gl,[kl]:Zr},Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wf=1234567,qo=Math.PI/180,Qr=180/Math.PI;function Rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]+"-"+qn[t&255]+qn[t>>8&255]+"-"+qn[t>>16&15|64]+qn[t>>24&255]+"-"+qn[e&63|128]+qn[e>>8&255]+"-"+qn[e>>16&255]+qn[e>>24&255]+qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]).toLowerCase()}function Fe(i,t,e){return Math.max(t,Math.min(e,i))}function Ju(i,t){return(i%t+t)%t}function tg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function eg(i,t,e){return i!==t?(e-i)/(t-i):0}function Yo(i,t,e){return(1-e)*i+e*t}function ng(i,t,e,n){return Yo(i,t,1-Math.exp(-e*n))}function ig(i,t=1){return t-Math.abs(Ju(i,t*2)-t)}function sg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function rg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function og(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ag(i,t){return i+Math.random()*(t-i)}function lg(i){return i*(.5-Math.random())}function cg(i){i!==void 0&&(Wf=i);let t=Wf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hg(i){return i*qo}function ug(i){return i*Qr}function fg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function dg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Da(i){return Math.pow(2,Math.floor(Math.log2(i)))}function pg(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),a=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(l*h,a*u,a*f,l*c);break;case"YZY":i.set(a*f,l*h,a*u,l*c);break;case"ZXZ":i.set(a*u,a*f,l*h,l*c);break;case"XZX":i.set(l*h,a*p,a*d,l*c);break;case"YXY":i.set(a*d,l*h,a*p,l*c);break;case"ZYZ":i.set(a*p,a*d,l*h,l*c);break;default:Ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function tf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var En={DEG2RAD:qo,RAD2DEG:Qr,generateUUID:Rs,clamp:Fe,euclideanModulo:Ju,mapLinear:tg,inverseLerp:eg,lerp:Yo,damp:ng,pingpong:ig,smoothstep:sg,smootherstep:rg,randInt:og,randFloat:ag,randFloatSpread:lg,seededRandom:cg,degToRad:hg,radToDeg:ug,isPowerOfTwo:fg,ceilPowerOfTwo:dg,floorPowerOfTwo:Da,setQuaternionFromProperEuler:pg,normalize:tf,denormalize:Qu},Ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(u!==v||a!==f||c!==d||h!==p){let m=a*f+c*d+h*p+u*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-l;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);g=Math.sin(g*y)/T,l=Math.sin(l*y)/T,a=a*g+f*l,c=c*g+d*l,h=h*g+p*l,u=u*g+v*l}else{a=a*g+f*l,c=c*g+d*l,h=h*g+p*l,u=u*g+v*l;let y=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=y,c*=y,h*=y,u*=y}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=l*p+h*u+a*d-c*f,t[e+1]=a*p+h*f+c*u-l*d,t[e+2]=c*p+h*d+l*f-a*u,t[e+3]=h*p-l*u-a*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),f=a(n/2),d=a(s/2),p=a(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-a)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>l&&n>u){let d=2*Math.sqrt(1+n-l-u);this._w=(h-a)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(l>u){let d=2*Math.sqrt(1+l-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(a+h)/d}else{let d=2*Math.sqrt(1+u-n-l);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(a+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),h=2*(l*e-r*s),u=2*(r*n-o*e);return this.x=e+a*c+o*u-l*h,this.y=n+a*h+l*c-r*u,this.z=s+a*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this.z=Fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this.z=Fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kh.copy(this).projectOnVector(t),this.sub(kh)}reflect(t){return this.sub(kh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kh=new lt,Xf=new ii,Le=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],y=s[1],T=s[4],_=s[7],E=s[2],w=s[5],x=s[8];return r[0]=o*v+l*y+a*E,r[3]=o*m+l*T+a*w,r[6]=o*g+l*_+a*x,r[1]=c*v+h*y+u*E,r[4]=c*m+h*T+u*w,r[7]=c*g+h*_+u*x,r[2]=f*v+d*y+p*E,r[5]=f*m+d*T+p*w,r[8]=f*g+d*_+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=h*o-l*c,f=l*a-h*r,d=c*r-o*a,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(l*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*a)*v,t[5]=(s*r-l*e)*v,t[6]=d*v,t[7]=(n*a-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hh.makeScale(t,e)),this}rotate(t){return ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hh.makeRotation(-t)),this}translate(t,e){return ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hh=new Le,qf=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yf=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mg(){let i={enabled:!0,workingColorSpace:Ko,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Qe&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Qe&&(s.r=$r(s.r),s.g=$r(s.g),s.b=$r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===As?Jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ko]:{primaries:t,whitePoint:n,transfer:Jo,toXYZ:qf,fromXYZ:Yf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ue},outputColorSpaceConfig:{drawingBufferColorSpace:ue}},[ue]:{primaries:t,whitePoint:n,transfer:Qe,toXYZ:qf,fromXYZ:Yf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ue}}}),i}var Xe=mg();function ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cr,Xl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cr===void 0&&(Cr=Kr("canvas")),Cr.width=t.width,Cr.height=t.height;let s=Cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ys(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ys(e[n]/255)*255):e[n]=ys(e[n]);return{data:e,width:t.width,height:t.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gg=0,to=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Gh(s[o].image)):r.push(Gh(s[o]))}else r=Gh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}var xg=0,Vh=new lt,Zn=class i extends Bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qi,s=Qi,r=xn,o=_r,l=Wi,a=pi,c=i.DEFAULT_ANISOTROPY,h=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Rs(),this.name="",this.source=new to(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bn:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case Vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bn:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case Vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=zu;Zn.DEFAULT_ANISOTROPY=1;var je=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],u=a[8],f=a[1],d=a[5],p=a[9],v=a[2],m=a[6],g=a[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,_=(d+1)/2,E=(g+1)/2,w=(h+f)/4,x=(u+v)/4,S=(p+m)/4;return T>_&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=x/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this.z=Fe(this.z,t.z,e.z),this.w=Fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this.z=Fe(this.z,t,e),this.w=Fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ql=class extends Bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new to(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends ql{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ta=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ne=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,a,c,h,u,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,h,u,f,d,p,v,m)}set(t,e,n,s,r,o,l,a,c,h,u,f,d,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Pr.setFromMatrixColumn(t,0).length(),r=1/Pr.setFromMatrixColumn(t,1).length(),o=1/Pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=l*h,v=l*u;e[0]=a*h,e[4]=-a*u,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-l*a,e[2]=v-f*c,e[6]=p+d*c,e[10]=o*a}else if(t.order==="YXZ"){let f=a*h,d=a*u,p=c*h,v=c*u;e[0]=f+v*l,e[4]=p*l-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=d*l-p,e[6]=v+f*l,e[10]=o*a}else if(t.order==="ZXY"){let f=a*h,d=a*u,p=c*h,v=c*u;e[0]=f-v*l,e[4]=-o*u,e[8]=p+d*l,e[1]=d+p*l,e[5]=o*h,e[9]=v-f*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=l*h,v=l*u;e[0]=a*h,e[4]=p*c-d,e[8]=f*c+v,e[1]=a*u,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let f=o*a,d=o*c,p=l*a,v=l*c;e[0]=a*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*a,d=o*c,p=l*a,v=l*c;e[0]=a*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=l*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_g,t,yg)}lookAt(t,e,n){let s=this.elements;return vi.subVectors(t,e),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),Ds.crossVectors(n,vi),Ds.lengthSq()===0&&(Math.abs(n.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),Ds.crossVectors(n,vi)),Ds.normalize(),Ja.crossVectors(vi,Ds),s[0]=Ds.x,s[4]=Ja.x,s[8]=vi.x,s[1]=Ds.y,s[5]=Ja.y,s[9]=vi.y,s[2]=Ds.z,s[6]=Ja.z,s[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],T=n[7],_=n[11],E=n[15],w=s[0],x=s[4],S=s[8],Y=s[12],b=s[1],A=s[5],D=s[9],C=s[13],P=s[2],O=s[6],X=s[10],B=s[14],G=s[3],I=s[7],V=s[11],st=s[15];return r[0]=o*w+l*b+a*P+c*G,r[4]=o*x+l*A+a*O+c*I,r[8]=o*S+l*D+a*X+c*V,r[12]=o*Y+l*C+a*B+c*st,r[1]=h*w+u*b+f*P+d*G,r[5]=h*x+u*A+f*O+d*I,r[9]=h*S+u*D+f*X+d*V,r[13]=h*Y+u*C+f*B+d*st,r[2]=p*w+v*b+m*P+g*G,r[6]=p*x+v*A+m*O+g*I,r[10]=p*S+v*D+m*X+g*V,r[14]=p*Y+v*C+m*B+g*st,r[3]=y*w+T*b+_*P+E*G,r[7]=y*x+T*A+_*O+E*I,r[11]=y*S+T*D+_*X+E*V,r[15]=y*Y+T*C+_*B+E*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],y=a*d-c*f,T=l*d-c*u,_=l*f-a*u,E=o*d-c*h,w=o*f-a*h,x=o*u-l*h;return e*(v*y-m*T+g*_)-n*(p*y-m*E+g*w)+s*(p*T-v*E+g*x)-r*(p*_-v*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],y=e*l-n*o,T=e*a-s*o,_=e*c-r*o,E=n*a-s*l,w=n*c-r*l,x=s*c-r*a,S=h*v-u*p,Y=h*m-f*p,b=h*g-d*p,A=u*m-f*v,D=u*g-d*v,C=f*g-d*m,P=y*C-T*D+_*A+E*b-w*Y+x*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/P;return t[0]=(l*C-a*D+c*A)*O,t[1]=(s*D-n*C-r*A)*O,t[2]=(v*x-m*w+g*E)*O,t[3]=(f*w-u*x-d*E)*O,t[4]=(a*b-o*C-c*Y)*O,t[5]=(e*C-s*b+r*Y)*O,t[6]=(m*_-p*x-g*T)*O,t[7]=(h*x-f*_+d*T)*O,t[8]=(o*D-l*b+c*S)*O,t[9]=(n*b-e*D-r*S)*O,t[10]=(p*w-v*_+g*y)*O,t[11]=(u*_-h*w-d*y)*O,t[12]=(l*Y-o*A-a*S)*O,t[13]=(e*A-n*Y+s*S)*O,t[14]=(v*T-p*E-m*y)*O,t[15]=(h*E-u*T+f*y)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,u=l+l,f=r*c,d=r*h,p=r*u,v=o*h,m=o*u,g=l*u,y=a*c,T=a*h,_=a*u,E=n.x,w=n.y,x=n.z;return s[0]=(1-(v+g))*E,s[1]=(d+_)*E,s[2]=(p-T)*E,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+g))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(p+T)*x,s[9]=(m-y)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Pr.set(s[0],s[1],s[2]).length(),l=Pr.set(s[4],s[5],s[6]).length(),a=Pr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ni.copy(this);let c=1/o,h=1/l,u=1/a;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=u,Ni.elements[9]*=u,Ni.elements[10]*=u,e.setFromRotationMatrix(Ni),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=Ai,a=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(a)p=r/(o-r),v=o*r/(o-r);else if(l===Ai)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(l===jr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=Ai,a=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(a)p=1/(o-r),v=o/(o-r);else if(l===Ai)p=-2/(o-r),v=-(o+r)/(o-r);else if(l===jr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Pr=new lt,Ni=new Ne,_g=new lt(0,0,0),yg=new lt(1,1,1),Ds=new lt,Ja=new lt,vi=new lt,$f=new Ne,Zf=new ii,zi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $f.makeRotationFromQuaternion(t),this.setFromRotationMatrix($f,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vg=0,jf=new lt,Ir=new ii,ps=new Ne,Qa=new lt,Uo=new lt,bg=new lt,Sg=new ii,Kf=new lt(1,0,0),Jf=new lt(0,1,0),Qf=new lt(0,0,1),td={type:"added"},Mg={type:"removed"},Lr={type:"childadded",child:null},Wh={type:"childremoved",child:null},Xh=!0,qh=!0,Sn=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new lt,e=new zi,n=new ii,s=new lt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Le}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=Xh,this.matrixWorldAutoUpdate=qh,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.premultiply(Ir),this}rotateX(t){return this.rotateOnAxis(Kf,t)}rotateY(t){return this.rotateOnAxis(Jf,t)}rotateZ(t){return this.rotateOnAxis(Qf,t)}translateOnAxis(t,e){return jf.copy(t).applyQuaternion(this.quaternion),this.position.add(jf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kf,t)}translateY(t){return this.translateOnAxis(Jf,t)}translateZ(t){return this.translateOnAxis(Qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qa.copy(t):Qa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(Uo,Qa,this.up):ps.lookAt(Qa,Uo,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(ps),this.quaternion.premultiply(Ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(we("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(td),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null):we("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mg),Wh.child=t,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ps.multiply(t.parent.matrixWorld)),t.applyMatrix4(ps),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(td),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,t,bg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,Sg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];r(t.shapes,u)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ts('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ts('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ts('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ts('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qh=t}};Sn.DEFAULT_UP=new lt(0,1,0);var Se=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},wg={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(wg)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},rr={h:0,s:0,l:0};function Yh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Xe.workingColorSpace){if(t=Ju(t,1),e=Fe(e,0,1),n=Fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yh(o,r,t+1/3),this.g=Yh(o,r,t),this.b=Yh(o,r,t-1/3)}return Xe.colorSpaceToWorking(this,s),this}setStyle(t,e=ue){function n(r){r!==void 0&&parseFloat(r)<1&&Ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ue){let n=dp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return Xe.workingToColorSpace(Yn.copy(this),t),Math.round(Fe(Yn.r*255,0,255))*65536+Math.round(Fe(Yn.g*255,0,255))*256+Math.round(Fe(Yn.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xe.workingColorSpace){Xe.workingToColorSpace(Yn.copy(this),e);let n=Yn.r,s=Yn.g,r=Yn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case n:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-n)/u+2;break;case r:a=(n-s)/u+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=Xe.workingColorSpace){return Xe.workingToColorSpace(Yn.copy(this),e),t.r=Yn.r,t.g=Yn.g,t.b=Yn.b,t}getStyle(t=ue){Xe.workingToColorSpace(Yn.copy(this),t);let e=Yn.r,n=Yn.g,s=Yn.b;return t!==ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(rr),Ui.s===0&&(Ui.h=rr.h),rr.s===0&&(rr.h=Ui.h);let n=Yo(Ui.h,rr.h,e),s=Yo(Ui.s,rr.s,e),r=Yo(Ui.l,rr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new ie;ie.NAMES=dp;var hr=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oi=new lt,ms=new lt,$h=new lt,gs=new lt,Dr=new lt,Nr=new lt,ed=new lt,Zh=new lt,jh=new lt,Kh=new lt,Jh=new je,Qh=new je,tu=new je,io=class i{constructor(t=new lt,e=new lt,n=new lt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Oi.subVectors(t,e),s.cross(Oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Oi.subVectors(s,e),ms.subVectors(n,e),$h.subVectors(t,e);let o=Oi.dot(Oi),l=Oi.dot(ms),a=Oi.dot($h),c=ms.dot(ms),h=ms.dot($h),u=o*c-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*a-l*h)*f,p=(o*h-l*a)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,gs)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,gs.x),a.addScaledVector(o,gs.y),a.addScaledVector(l,gs.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return Jh.setScalar(0),Qh.setScalar(0),tu.setScalar(0),Jh.fromBufferAttribute(t,e),Qh.fromBufferAttribute(t,n),tu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Jh,r.x),o.addScaledVector(Qh,r.y),o.addScaledVector(tu,r.z),o}static isFrontFacing(t,e,n,s){return Oi.subVectors(n,e),ms.subVectors(t,e),Oi.cross(ms).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Oi.cross(ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;Dr.subVectors(s,n),Nr.subVectors(r,n),Zh.subVectors(t,n);let a=Dr.dot(Zh),c=Nr.dot(Zh);if(a<=0&&c<=0)return e.copy(n);jh.subVectors(t,s);let h=Dr.dot(jh),u=Nr.dot(jh);if(h>=0&&u<=h)return e.copy(s);let f=a*u-h*c;if(f<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(n).addScaledVector(Dr,o);Kh.subVectors(t,r);let d=Dr.dot(Kh),p=Nr.dot(Kh);if(p>=0&&d<=p)return e.copy(r);let v=d*c-a*p;if(v<=0&&c>=0&&p<=0)return l=c/(c-p),e.copy(n).addScaledVector(Nr,l);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return ed.subVectors(r,s),l=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(ed,l);let g=1/(m+v+f);return o=v*g,l=f*g,e.copy(n).addScaledVector(Dr,o).addScaledVector(Nr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new lt(1/0,1/0,1/0),e=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Fi):Fi.fromBufferAttribute(r,o),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tl.copy(n.boundingBox)),tl.applyMatrix4(t.matrixWorld),this.union(tl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Oo),el.subVectors(this.max,Oo),Ur.subVectors(t.a,Oo),Or.subVectors(t.b,Oo),Fr.subVectors(t.c,Oo),!eu(Eg,Ur,Or,Fr,el)))return!1;Ns.subVectors(Or,Ur),Us.subVectors(Fr,Or),or.subVectors(Ur,Fr);let e=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-or.z,or.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,or.z,0,-or.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-or.y,or.x,0];return eu(e,Ur,Or,Fr,el)?(nl.crossVectors(Ns,Us),e=[nl.x,nl.y,nl.z],eu(e,Ur,Or,Fr,el)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xs=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],Fi=new lt,tl=new Ri,Ur=new lt,Or=new lt,Fr=new lt,Ns=new lt,Us=new lt,or=new lt,Oo=new lt,el=new lt,nl=new lt,ar=new lt,Eg=[1,0,0,0,1,0,0,0,1];function eu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ar.fromArray(i,r);let l=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),a=t.dot(ar),c=e.dot(ar),h=n.dot(ar);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var wn=new lt,il=new Ut,Tg=0,fi=class extends Bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ju,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?oh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)il.fromBufferAttribute(this,e),il.applyMatrix3(t),this.setXY(e,il.x,il.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix3(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tf(t,this.array)}};var so=class extends fi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ro=class extends fi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends fi{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ag=new Ri,Fo=new lt,nu=new lt,is=class{constructor(t=new lt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ag.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fo.subVectors(t,this.center);let e=Fo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fo.copy(t.center).add(nu)),this.expandByPoint(Fo.copy(t.center).sub(nu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rg=0,Ti=new Ne,iu=new Sn,Br=new lt,bi=new Ri,Bo=new Ri,Ki=new lt,sl=new lt,rl=new lt,Be=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(K0(t)?ro:so)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,n){return Ti.makeTranslation(t,e,n),this.applyMatrix4(Ti),this}scale(t,e,n){return Ti.makeScale(t,e,n),this.applyMatrix4(Ti),this}lookAt(t){return iu.lookAt(t),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){we("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bi.setFromBufferAttribute(r),this.morphTargetsRelative?(sl.addVectors(this.boundingBox.min,bi.min),rl.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(sl),this.boundingBox.expandByPoint(rl)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&we('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){we("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(t){let n=this.boundingSphere.center;if(bi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];Bo.setFromBufferAttribute(l),this.morphTargetsRelative?(sl.addVectors(bi.min,Bo.min),rl.addVectors(bi.max,Bo.max),bi.expandByPoint(sl),bi.expandByPoint(rl)):(bi.expandByPoint(Bo.min),bi.expandByPoint(Bo.max))}bi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ki.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ki));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Ki.fromBufferAttribute(l,c),a&&(Br.fromBufferAttribute(t,c),Ki.add(Br)),s=Math.max(s,n.distanceToSquared(Ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&we('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){we("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new fi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let Y=0;Y<n.count;Y++)l[Y]=new lt,a[Y]=new lt;let h=new lt,u=new lt,f=new lt,d=new Ut,p=new Ut,v=new Ut,m=new lt,g=new lt;function y(Y,b,A){c[Y]=c[b]=c[A]=1,h.fromBufferAttribute(n,Y),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,A),d.fromBufferAttribute(r,Y),p.fromBufferAttribute(r,b),v.fromBufferAttribute(r,A),u.sub(h),f.sub(h),p.sub(d),v.sub(d);let D=1/(p.x*v.y-v.x*p.y);isFinite(D)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(D),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(D),l[Y].add(m),l[b].add(m),l[A].add(m),a[Y].add(g),a[b].add(g),a[A].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let Y=0,b=T.length;Y<b;++Y){let A=T[Y],D=A.start,C=A.count;for(let P=D,O=Math.min(t.count,D+C);P<O;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let _=new lt,E=new lt,w=new lt,x=new lt;function S(Y){w.fromBufferAttribute(s,Y),x.copy(w);let b=l[Y];_.copy(b),_.sub(w.multiplyScalar(w.dot(b))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),E.crossVectors(x,b);let D=E.dot(a[Y])<0?-1:1;o.setXYZW(Y,_.x,_.y,_.z,D)}for(let Y=0,b=n.count;Y<b;++Y)c[Y]&&S(Y);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new lt,r=new lt,o=new lt,l=new lt,a=new lt,c=new lt,h=new lt,u=new lt;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,p),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),l.add(h),a.add(h),c.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ki.fromBufferAttribute(t,e),Ki.normalize(),t.setXYZ(e,Ki.x,Ki.y,Ki.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(a.length*h),d=0,p=0;for(let v=0,m=a.length;v<m;v++){l.isInterleavedBufferAttribute?d=a[v]*l.data.stride+l.offset:d=a[v]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new fi(f,h,u)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);a.push(d)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ea=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ju,this.updateRanges=[],this.version=0,this.uuid=Rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=nd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=nd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function nd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Rs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ei=new lt,oo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?oh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ei.fromBufferAttribute(this,e),ei.applyMatrix4(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ei.fromBufferAttribute(this,e),ei.applyNormalMatrix(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ei.fromBufferAttribute(this,e),ei.transformDirection(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Qo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new fi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Qo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tf(t,this.data.array)}},su=new lt,Cg=new lt,Pg=new Le,ni=class{constructor(t=new lt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=su.subVectors(n,e).cross(Cg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(su),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Pg.getNormalMatrix(t),s=this.coplanarPoint(su).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ig=0,ki=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=_o,this.side=Xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cu,this.blendDst=Pu,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nl,this.stencilZFail=Nl,this.stencilZPass=Nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ni().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ao=class extends ki{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zr,zo=new lt,kr=new lt,Hr=new lt,Gr=new Ut,ko=new Ut,pp=new Ne,ol=new lt,Ho=new lt,al=new lt,id=new Ut,ru=new Ut,sd=new Ut,na=class extends Sn{constructor(t=new ao){if(super(),this.isSprite=!0,this.type="Sprite",zr===void 0){zr=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ea(e,5);zr.setIndex([0,1,2,0,2,3]),zr.setAttribute("position",new oo(n,3,0,!1)),zr.setAttribute("uv",new oo(n,2,3,!1))}this.geometry=zr,this.material=t,this.center=new Ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&we('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),kr.setFromMatrixScale(this.matrixWorld),pp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kr.multiplyScalar(-Hr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ll(ol.set(-.5,-.5,0),Hr,o,kr,s,r),ll(Ho.set(.5,-.5,0),Hr,o,kr,s,r),ll(al.set(.5,.5,0),Hr,o,kr,s,r),id.set(0,0),ru.set(1,0),sd.set(1,1);let l=t.ray.intersectTriangle(ol,Ho,al,!1,zo);if(l===null&&(ll(Ho.set(-.5,.5,0),Hr,o,kr,s,r),ru.set(0,1),l=t.ray.intersectTriangle(ol,al,Ho,!1,zo),l===null))return;let a=t.ray.origin.distanceTo(zo);a<t.near||a>t.far||e.push({distance:a,point:zo.clone(),uv:io.getInterpolation(zo,ol,Ho,al,id,ru,sd,new Ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ll(i,t,e,n,s,r){Gr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ko.x=r*Gr.x-s*Gr.y,ko.y=s*Gr.x+r*Gr.y):ko.copy(Gr),i.copy(t),i.x+=ko.x,i.y+=ko.y,i.applyMatrix4(pp)}var _s=new lt,ou=new lt,cl=new lt,hl=new lt,vs=class{constructor(t=new lt,e=new lt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_s.copy(this.origin).addScaledVector(this.direction,e),_s.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ou.copy(t).add(e).multiplyScalar(.5),cl.copy(e).sub(t).normalize(),hl.copy(this.origin).sub(ou);let r=t.distanceTo(e)*.5,o=-this.direction.dot(cl),l=hl.dot(this.direction),a=-hl.dot(cl),c=hl.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*a-l,f=o*l-a,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*l)+f*(o*u+f+2*a)+c}else f=r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;else f=-r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;else f<=-p?(u=Math.max(0,-(-o*r+l)),f=u>0?-r:Math.min(Math.max(-r,-a),r),d=-u*u+f*(f+2*a)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-a),r),d=f*(f+2*a)+c):(u=Math.max(0,-(o*r+l)),f=u>0?r:Math.min(Math.max(-r,-a),r),d=-u*u+f*(f+2*a)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ou).addScaledVector(cl,f),d}intersectSphere(t,e){if(t.radius<0)return null;_s.subVectors(t.center,this.origin);let n=_s.dot(this.direction),s=_s.dot(_s)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-f.z)*u,a=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,a=(t.min.z-f.z)*u),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_s)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,T=n.z-o.z,_=Math.abs(a),E=Math.abs(c),w=Math.abs(h),x,S,Y,b,A,D,C,P,O,X,B,G;if(_>=E&&_>=w?(Y=a,D=u,O=p,G=g,a>=0?(x=c,S=h,b=f,A=d,C=v,P=m,X=y,B=T):(x=h,S=c,b=d,A=f,C=m,P=v,X=T,B=y)):E>=w?(Y=c,D=f,O=v,G=y,c>=0?(x=h,S=a,b=d,A=u,C=m,P=p,X=T,B=g):(x=a,S=h,b=u,A=d,C=p,P=m,X=g,B=T)):(Y=h,D=d,O=m,G=T,h>=0?(x=a,S=c,b=u,A=f,C=p,P=v,X=g,B=y):(x=c,S=a,b=f,A=u,C=v,P=p,X=y,B=g)),Y===0)return null;let I=x/Y,V=S/Y,st=1/Y,N=b-I*D,et=A-V*D,k=C-I*O,J=P-V*O,z=X-I*G,it=B-V*G,rt=z*J-it*k,pt=N*it-et*z,xt=k*et-J*N;if(s){if(rt<0||pt<0||xt<0)return null}else if((rt<0||pt<0||xt<0)&&(rt>0||pt>0||xt>0))return null;let _t=rt+pt+xt;if(_t===0)return null;let Rt=st*(rt*D+pt*O+xt*G);return(_t>0?Rt<0:Rt>0)?null:this.at(Rt/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sn=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rd=new Ne,lr=new vs,ul=new is,od=new lt,fl=new lt,dl=new lt,pl=new lt,ad=new lt,ld=new lt,cd=new lt,ml=new Ut,gl=new Ut,xl=new Ut,au=new je,_l=new je,hd=new lt,yl=new lt,He=class extends Sn{constructor(t=new Be,e=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){_l.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=a[c];u!==0&&(au.fromBufferAttribute(o[c],e),l?_l.addScaledVector(au,u):_l.addScaledVector(au.sub(n),u))}n.add(_l)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(r),lr.copy(t.ray).recast(t.near),!(ul.containsPoint(lr.origin)===!1&&(lr.intersectSphere(ul,od)===null||lr.origin.distanceToSquared(od)>(t.far-t.near)**2))&&(rd.copy(r).invert(),lr.copy(t.ray).applyMatrix4(rd),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,E=T;_<E;_+=3){let w=l.getX(_),x=l.getX(_+1),S=l.getX(_+2);s=vl(this,g,t,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=l.getX(m),T=l.getX(m+1),_=l.getX(m+2);s=vl(this,o,t,n,c,h,u,y,T,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,E=T;_<E;_+=3){let w=_,x=_+1,S=_+2;s=vl(this,g,t,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=m,T=m+1,_=m+2;s=vl(this,o,t,n,c,h,u,y,T,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Lg(i,t,e,n,s,r,o,l){let a;if(t.side===Gn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===Xs,l),a===null)return null;yl.copy(l),yl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yl);return c<e.near||c>e.far?null:{distance:c,point:yl.clone(),object:i}}function vl(i,t,e,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,fl),i.getVertexAttribute("position",a,dl),i.getVertexAttribute("position",c,pl);let h=Lg(i,t,e,n,fl,dl,pl,hd);if(h){let u=new lt;io.getBarycoord(hd,fl,dl,pl,u),s&&(i.getVertexAttribute("uv",l,ml),i.getVertexAttribute("uv",a,gl),i.getVertexAttribute("uv",c,xl),h.uv=new Ut().addScaledVector(ml,u.x).addScaledVector(gl,u.y).addScaledVector(xl,u.z)),r&&(i.getVertexAttribute("uv1",l,ml),i.getVertexAttribute("uv1",a,gl),i.getVertexAttribute("uv1",c,xl),h.uv1=new Ut().addScaledVector(ml,u.x).addScaledVector(gl,u.y).addScaledVector(xl,u.z)),o&&(i.getVertexAttribute("normal",l,ad),i.getVertexAttribute("normal",a,ld),i.getVertexAttribute("normal",c,cd),h.normal=new lt().addScaledVector(ad,u.x).addScaledVector(ld,u.y).addScaledVector(cd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new lt,materialIndex:0};io.getNormal(fl,dl,pl,f.normal),h.face=f,h.barycoord=u}return h}var si=class extends Zn{constructor(t=null,e=1,n=1,s,r,o,l,a,c=gn,h=gn,u,f){super(null,o,l,a,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lo=class extends fi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vr=new Ne,ud=new Ne,bl=[],fd=new Ri,Dg=new Ne,Go=new He,Vo=new is,jn=class extends He{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vr),fd.copy(t.boundingBox).applyMatrix4(Vr),this.boundingBox.union(fd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vr),Vo.copy(t.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(Vo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(n),t.ray.intersectsSphere(Vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vr),ud.multiplyMatrices(n,Vr),Go.matrixWorld=ud,Go.raycast(t,bl);for(let o=0,l=bl.length;o<l;o++){let a=bl[o];a.instanceId=r,a.object=this,e.push(a)}bl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new lo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new si(new Float32Array(s*this.count),s,this.count,Ec,oi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cr=new is,Ng=new Ut(.5,.5),Sl=new lt,Fs=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,o=new ni){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ai,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],T=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-o,d-h,g-p,E-y).normalize(),s[1].setComponents(c+o,d+h,g+p,E+y).normalize(),s[2].setComponents(c+l,d+u,g+v,E+T).normalize(),s[3].setComponents(c-l,d-u,g-v,E-T).normalize(),n)s[4].setComponents(a,f,m,_).normalize(),s[5].setComponents(c-a,d-f,g-m,E-_).normalize();else if(s[4].setComponents(c-a,d-f,g-m,E-_).normalize(),e===Ai)s[5].setComponents(c+a,d+f,g+m,E+_).normalize();else if(e===jr)s[5].setComponents(a,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){cr.center.set(0,0,0);let e=Ng.distanceTo(t.center);return cr.radius=.7071067811865476+e,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Sl.x=s.normal.x>0?t.max.x:t.min.x,Sl.y=s.normal.y>0?t.max.y:t.min.y,Sl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dd=new Ne,$l=class i{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];dd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fs),n[s].setFromProjectionMatrix(dd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var co=class extends ki{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Zl=new lt,jl=new lt,pd=new Ne,Wo=new vs,Ml=new is,lu=new lt,md=new lt,Kl=class extends Sn{constructor(t=new Be,e=new co){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Zl.fromBufferAttribute(e,s-1),jl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Zl.distanceTo(jl);t.setAttribute("lineDistance",new he(n,1))}else Ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(s),Ml.radius+=r,t.ray.intersectsSphere(Ml)===!1)return;pd.copy(s).invert(),Wo.copy(t.ray).applyMatrix4(pd);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let g=h.getX(v),y=h.getX(v+1),T=wl(this,t,Wo,a,g,y,v);T&&e.push(T)}if(this.isLineLoop){let v=h.getX(p-1),m=h.getX(d),g=wl(this,t,Wo,a,v,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let g=wl(this,t,Wo,a,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=wl(this,t,Wo,a,p-1,d,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function wl(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if(Zl.fromBufferAttribute(l,s),jl.fromBufferAttribute(l,r),e.distanceSqToSegment(Zl,jl,lu,md)>n)return;lu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(lu);if(!(c<t.near||c>t.far))return{distance:c,point:md.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var gd=new lt,xd=new lt,ia=class extends Kl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)gd.fromBufferAttribute(e,s),xd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gd.distanceTo(xd);t.setAttribute("lineDistance",new he(n,1))}else Ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Bs=class extends ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_d=new Ne,xu=new vs,El=new is,Tl=new lt,ur=class extends Sn{constructor(t=new Be,e=new Bs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(s),El.radius+=r,t.ray.intersectsSphere(El)===!1)return;_d.copy(s).invert(),xu.copy(t.ray).applyMatrix4(_d);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,v=d;p<v;p++){let m=c.getX(p);Tl.fromBufferAttribute(u,m),yd(Tl,m,a,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,v=d;p<v;p++)Tl.fromBufferAttribute(u,p),yd(Tl,p,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function yd(i,t,e,n,s,r,o){let l=xu.distanceSqToPoint(i);if(l<e){let a=new lt;xu.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var sa=class extends Zn{constructor(t=[],e=Ts,n,s,r,o,l,a,c,h){super(t,e,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pn=class extends Zn{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bs=class extends Zn{constructor(t,e,n=Gi,s,r,o,l=gn,a=gn,c,h=ns,u=1){if(h!==ns&&h!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new to(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ra=class extends bs{constructor(t,e=Gi,n=Ts,s,r,o=gn,l=gn,a,c=ns){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,a,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},oa=class extends Zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},De=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function p(v,m,g,y,T,_,E,w,x,S,Y){let b=_/x,A=E/S,D=_/2,C=E/2,P=w/2,O=x+1,X=S+1,B=0,G=0,I=new lt;for(let V=0;V<X;V++){let st=V*A-C;for(let N=0;N<O;N++){let et=N*b-D;I[v]=et*y,I[m]=st*T,I[g]=P,c.push(I.x,I.y,I.z),I[v]=0,I[m]=0,I[g]=w>0?1:-1,h.push(I.x,I.y,I.z),u.push(N/x),u.push(1-V/S),B+=1}}for(let V=0;V<S;V++)for(let st=0;st<x;st++){let N=f+st+O*V,et=f+st+O*(V+1),k=f+(st+1)+O*(V+1),J=f+(st+1)+O*V;a.push(N,et,J),a.push(et,k,J),G+=6}l.addGroup(d,G,Y),d+=G,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fr=class i extends Be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],a=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,v=s+1,m=new lt,g=new lt;for(let y=0;y<=p;y++){let T=0,_=0,E=0,w=0;if(y<=n){let Y=y/n,b=Y*Math.PI/2;_=-h-t*Math.cos(b),E=t*Math.sin(b),w=-t*Math.cos(b),T=Y*u}else if(y<=n+r){let Y=(y-n)/r;_=-h+Y*e,E=t,w=0,T=u+Y*f}else{let Y=(y-n-r)/n,b=Y*Math.PI/2;_=h+t*Math.sin(b),E=t*Math.cos(b),w=t*Math.sin(b),T=u+f+Y*u}let x=Math.max(0,Math.min(1,T/d)),S=0;y===0?S=-.5/s:y===p&&(S=.5/s);for(let Y=0;Y<=s;Y++){let b=Y/s,A=b*Math.PI*2,D=Math.sin(A),C=Math.cos(A);g.x=-E*C,g.y=_,g.z=E*D,l.push(g.x,g.y,g.z),m.set(-E*C,w,E*D),m.normalize(),a.push(m.x,m.y,m.z),c.push(b+S,x)}if(y>0){let Y=(y-1)*v;for(let b=0;b<s;b++){let A=Y+b,D=Y+b+1,C=y*v+b,P=y*v+b+1;o.push(A,D,C),o.push(D,P,C)}}}this.setIndex(o),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(a,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Hi=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],a=[],c=new lt,h=new Ut;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,a.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ce=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,v=[],m=n/2,g=0;y(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(d,2));function y(){let _=new lt,E=new lt,w=0,x=(e-t)/n;for(let S=0;S<=r;S++){let Y=[],b=S/r,A=b*(e-t)+t;for(let D=0;D<=s;D++){let C=D/s,P=C*a+l,O=Math.sin(P),X=Math.cos(P);E.x=A*O,E.y=-b*n+m,E.z=A*X,u.push(E.x,E.y,E.z),_.set(O,x,X).normalize(),f.push(_.x,_.y,_.z),d.push(C,1-b),Y.push(p++)}v.push(Y)}for(let S=0;S<s;S++)for(let Y=0;Y<r;Y++){let b=v[Y][S],A=v[Y+1][S],D=v[Y+1][S+1],C=v[Y][S+1];(t>0||Y!==0)&&(h.push(b,A,C),w+=3),(e>0||Y!==r-1)&&(h.push(A,D,C),w+=3)}c.addGroup(g,w,0),g+=w}function T(_){let E=p,w=new Ut,x=new lt,S=0,Y=_===!0?t:e,b=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),p++;let A=p;for(let D=0;D<=s;D++){let P=D/s*a+l,O=Math.cos(P),X=Math.sin(P);x.x=Y*X,x.y=m*b,x.z=Y*O,u.push(x.x,x.y,x.z),f.push(0,b,0),w.x=O*.5+.5,w.y=X*.5*b+.5,d.push(w.x,w.y),p++}for(let D=0;D<s;D++){let C=E+D,P=A+D;_===!0?h.push(P,P+1,C):h.push(P+1,P,C),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ss=class i extends Ce{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},aa=class i extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let T=new lt,_=new lt,E=new lt;for(let w=0;w<e.length;w+=3)d(e[w+0],T),d(e[w+1],_),d(e[w+2],E),a(T,_,E,y)}function a(y,T,_,E){let w=E+1,x=[];for(let S=0;S<=w;S++){x[S]=[];let Y=y.clone().lerp(_,S/w),b=T.clone().lerp(_,S/w),A=w-S;for(let D=0;D<=A;D++)D===0&&S===w?x[S][D]=Y:x[S][D]=Y.clone().lerp(b,D/A)}for(let S=0;S<w;S++)for(let Y=0;Y<2*(w-S)-1;Y++){let b=Math.floor(Y/2);Y%2===0?(f(x[S][b+1]),f(x[S+1][b]),f(x[S][b])):(f(x[S][b+1]),f(x[S+1][b+1]),f(x[S+1][b]))}}function c(y){let T=new lt;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(y),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function h(){let y=new lt;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let _=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;o.push(_,1-E)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let T=o[y+0],_=o[y+2],E=o[y+4],w=Math.max(T,_,E),x=Math.min(T,_,E);w>.9&&x<.1&&(T<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,T){let _=y*3;T.x=t[_+0],T.y=t[_+1],T.z=t[_+2]}function p(){let y=new lt,T=new lt,_=new lt,E=new lt,w=new Ut,x=new Ut,S=new Ut;for(let Y=0,b=0;Y<r.length;Y+=9,b+=6){y.set(r[Y+0],r[Y+1],r[Y+2]),T.set(r[Y+3],r[Y+4],r[Y+5]),_.set(r[Y+6],r[Y+7],r[Y+8]),w.set(o[b+0],o[b+1]),x.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),E.copy(y).add(T).add(_).divideScalar(3);let A=m(E);v(w,b+0,y,A),v(x,b+2,T,A),v(S,b+4,_,A)}}function v(y,T,_,E){E<0&&y.x===1&&(o[T]=y.x-1),_.x===0&&_.z===0&&(o[T]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=e||(o.isVector2?new Ut:new lt);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new lt,s=[],r=[],o=[],l=new lt,a=new Ne;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new lt)}r[0]=new lt,o[0]=new lt;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(Fe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(a.makeRotationAxis(l,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Fe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(a.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ho=class extends Mi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new Ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=a-this.aX,d=c-this.aY;a=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Jl=class extends ho{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ef(){let i=0,t=0,e=0,n=0;function s(r,o,l,a){i=r,t=l,e=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,h,u){let f=(o-r)/c-(l-r)/(c+h)+(l-o)/h,d=(l-o)/h-(a-o)/(h+u)+(a-l)/u;f*=h,d*=h,s(o,l,f,d)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var vd=new lt,bd=new lt,cu=new ef,hu=new ef,uu=new ef,ri=class extends Mi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new lt){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(bd.subVectors(s[0],s[1]).add(s[0]),c=bd);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(vd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),cu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,m),hu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,m),uu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(cu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),hu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),uu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(cu.calc(a),hu.calc(a),uu.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Sd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,a=i*l;return(2*e-2*n+r+o)*a+(-3*e+3*n-2*r-o)*l+r*i+e}function Ug(i,t){let e=1-i;return e*e*t}function Og(i,t){return 2*(1-i)*i*t}function Fg(i,t){return i*i*t}function $o(i,t,e,n){return Ug(i,t)+Og(i,e)+Fg(i,n)}function Bg(i,t){let e=1-i;return e*e*e*t}function zg(i,t){let e=1-i;return 3*e*e*i*t}function kg(i,t){return 3*(1-i)*i*i*t}function Hg(i,t){return i*i*i*t}function Zo(i,t,e,n,s){return Bg(i,t)+zg(i,e)+kg(i,n)+Hg(i,s)}var la=class extends Mi{constructor(t=new Ut,e=new Ut,n=new Ut,s=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Zo(t,s.x,r.x,o.x,l.x),Zo(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ql=class extends Mi{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Zo(t,s.x,r.x,o.x,l.x),Zo(t,s.y,r.y,o.y,l.y),Zo(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ca=class extends Mi{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ms=class extends Mi{constructor(t=new lt,e=new lt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends Mi{constructor(t=new Ut,e=new Ut,n=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($o(t,s.x,r.x,o.x),$o(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends Mi{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($o(t,s.x,r.x,o.x),$o(t,s.y,r.y,o.y),$o(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ws=class extends Mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Sd(l,a.x,c.x,h.x,u.x),Sd(l,a.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ut().fromArray(s))}return this}},tc=Object.freeze({__proto__:null,ArcCurve:Jl,CatmullRomCurve3:ri,CubicBezierCurve:la,CubicBezierCurve3:Ql,EllipseCurve:ho,LineCurve:ca,LineCurve3:Ms,QuadraticBezierCurve:ha,QuadraticBezierCurve3:ua,SplineCurve:ws}),ec=class extends Mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(l);for(let c=0;c<a.length;c++){let h=a[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new tc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},yn=class extends ec{constructor(t){super(),this.type="Path",this.currentPoint=new Ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ca(this.currentPoint.clone(),new Ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ha(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let l=new la(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s),new Ut(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ws(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+l,e+a,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,l,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,l,a),this}absellipse(t,e,n,s,r,o,l,a){let c=new ho(t,e,n,s,r,o,l,a);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ve=class extends yn{constructor(t){super(t),this.uuid=Rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new yn().fromJSON(s))}return this}};function Gg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=mp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=Yg(i,t,r,e)),i.length>80*e){l=i[0],a=i[1];let h=l,u=a;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<l&&(l=d),p<a&&(a=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-l,u-a),c=c!==0?32767/c:0}return fa(r,o,e,l,a,c,0),o}function mp(i,t,e,n,s){let r;if(s===sx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Md(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Md(o/n|0,i[o],i[o+1],r);return r&&uo(r,r.next)&&(pa(r),r=r.next),r}function dr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(uo(e,e.next)||mn(e.prev,e,e.next)===0)){if(pa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Jg(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?Wg(i,n,s,r):Vg(i)){t.push(a.i,i.i,c.i),pa(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=Xg(dr(i),t),fa(i,t,e,n,s,r,2)):o===2&&qg(i,t,e,n,s,r):fa(dr(i),t,e,n,s,r,1);break}}}function Vg(i){let t=i.prev,e=i,n=i.next;if(mn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,l=t.y,a=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(l,a,c),f=Math.max(s,r,o),d=Math.max(l,a,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Xo(s,l,r,a,o,c,p.x,p.y)&&mn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Wg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(mn(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(l,a,c),p=Math.min(h,u,f),v=Math.max(l,a,c),m=Math.max(h,u,f),g=_u(d,p,t,e,n),y=_u(v,m,t,e,n),T=i.prevZ,_=i.nextZ;for(;T&&T.z>=g&&_&&_.z<=y;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&Xo(l,h,a,u,c,f,T.x,T.y)&&mn(T.prev,T,T.next)>=0||(T=T.prevZ,_.x>=d&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&Xo(l,h,a,u,c,f,_.x,_.y)&&mn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;T&&T.z>=g;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&Xo(l,h,a,u,c,f,T.x,T.y)&&mn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&Xo(l,h,a,u,c,f,_.x,_.y)&&mn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Xg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!uo(n,s)&&xp(n,e,e.next,s)&&da(n,s)&&da(s,n)&&(t.push(n.i,e.i,s.i),pa(e),pa(e.next),e=i=s),e=e.next}while(e!==i);return dr(e)}function qg(i,t,e,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&ex(o,l)){let a=_p(o,l);o=dr(o,o.next),a=dr(a,a.next),fa(o,t,e,n,s,r,0),fa(a,t,e,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function Yg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let l=t[r]*n,a=r<o-1?t[r+1]*n:i.length,c=mp(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(tx(c))}s.sort($g);for(let r=0;r<s.length;r++)e=Zg(s[r],e);return e}function $g(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Zg(i,t){let e=jg(i,t);if(!e)return t;let n=_p(e,i);return dr(n,n.next),dr(e,e.next)}function jg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(uo(i,e))return e;do{if(uo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,a=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=a&&n!==e.x&&gp(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);da(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Kg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==l);return o}function Kg(i,t){return mn(i.prev,i,t.prev)<0&&mn(t.next,i,i.next)<0}function Jg(i,t,e,n){let s=i;do s.z===0&&(s.z=_u(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qg(s)}function Qg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,l=0;for(let c=0;c<e&&(l++,o=o.nextZ,!!o);c++);let a=e;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function _u(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function tx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function gp(i,t,e,n,s,r,o,l){return(s-o)*(t-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(n-l)}function Xo(i,t,e,n,s,r,o,l){return!(i===o&&t===l)&&gp(i,t,e,n,s,r,o,l)}function ex(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!nx(i,t)&&(da(i,t)&&da(t,i)&&ix(i,t)&&(mn(i.prev,i,t.prev)||mn(i,t.prev,t))||uo(i,t)&&mn(i.prev,i,i.next)>0&&mn(t.prev,t,t.next)>0)}function mn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function uo(i,t){return i.x===t.x&&i.y===t.y}function xp(i,t,e,n){let s=Rl(mn(i,t,e)),r=Rl(mn(i,t,n)),o=Rl(mn(e,n,i)),l=Rl(mn(e,n,t));return!!(s!==r&&o!==l||s===0&&Al(i,e,t)||r===0&&Al(i,n,t)||o===0&&Al(e,i,n)||l===0&&Al(e,t,n))}function Al(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Rl(i){return i>0?1:i<0?-1:0}function nx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&xp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function da(i,t){return mn(i.prev,i,i.next)<0?mn(i,t,i.next)>=0&&mn(i,i.prev,t)>=0:mn(i,t,i.prev)<0||mn(i,i.next,t)<0}function ix(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _p(i,t){let e=yu(i.i,i.x,i.y),n=yu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Md(i,t,e,n){let s=yu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function pa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var vu=class{static triangulate(t,e,n=2){return Gg(t,e,n)}},es=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];wd(t),Ed(n,t);let o=t.length;e.forEach(wd);for(let a=0;a<e.length;a++)s.push(o),o+=e[a].length,Ed(n,e[a]);let l=vu.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function wd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ed(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Oe=class i extends Be{constructor(t=new ve([new Ut(.5,.5),new Ut(-.5,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,a=t.length;l<a;l++){let c=t[l];o(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function o(l){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:rx,T,_=!1,E,w,x,S;if(g){T=g.getSpacedPoints(h),_=!0,f=!1;let H=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,H),w=new lt,x=new lt,S=new lt}f||(m=0,d=0,p=0,v=0);let Y=l.extractPoints(c),b=Y.shape,A=Y.holes;!es.isClockWise(b)&&(b=b.reverse());for(let H=0,F=A.length;H<F;H++){let L=A[H];es.isClockWise(L)&&(A[H]=L.reverse())}function C(H){let L=10000000000000001e-36,U=H[0];for(let j=1;j<=H.length;j++){let Q=j%H.length,tt=H[Q],mt=tt.x-U.x,wt=tt.y-U.y,ft=mt*mt+wt*wt,$=Math.max(Math.abs(tt.x),Math.abs(tt.y),Math.abs(U.x),Math.abs(U.y)),Xt=L*$*$;if(ft<=Xt){H.splice(Q,1),j--;continue}U=tt}}C(b),A.forEach(C);let P=A.length,O=b;for(let H=0;H<P;H++){let F=A[H];b=b.concat(F)}function X(H,F,L){return F||we("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(F,L)}let B=b.length;function G(H,F,L){let U,j,Q,tt=H.x-F.x,mt=H.y-F.y,wt=L.x-H.x,ft=L.y-H.y,$=tt*tt+mt*mt,Xt=tt*ft-mt*wt;if(Math.abs(Xt)>Number.EPSILON){let Gt=Math.sqrt($),Vt=Math.sqrt(wt*wt+ft*ft),kt=F.x-mt/Gt,te=F.y+tt/Gt,jt=L.x-ft/Vt,fe=L.y+wt/Vt,R=((jt-kt)*ft-(fe-te)*wt)/(tt*ft-mt*wt);U=kt+tt*R-H.x,j=te+mt*R-H.y;let M=U*U+j*j;if(M<=2)return new Ut(U,j);Q=Math.sqrt(M/2)}else{let Gt=!1;tt>Number.EPSILON?wt>Number.EPSILON&&(Gt=!0):tt<-Number.EPSILON?wt<-Number.EPSILON&&(Gt=!0):Math.sign(mt)===Math.sign(ft)&&(Gt=!0),Gt?(U=-mt,j=tt,Q=Math.sqrt($)):(U=tt,j=mt,Q=Math.sqrt($/2))}return new Ut(U/Q,j/Q)}let I=[];for(let H=0,F=O.length,L=F-1,U=H+1;H<F;H++,L++,U++)L===F&&(L=0),U===F&&(U=0),I[H]=G(O[H],O[L],O[U]);let V=[],st,N=I.concat();for(let H=0,F=P;H<F;H++){let L=A[H];st=[];for(let U=0,j=L.length,Q=j-1,tt=U+1;U<j;U++,Q++,tt++)Q===j&&(Q=0),tt===j&&(tt=0),st[U]=G(L[U],L[Q],L[tt]);V.push(st),N=N.concat(st)}let et;if(m===0)et=es.triangulateShape(O,A);else{let H=[],F=[];for(let L=0;L<m;L++){let U=L/m,j=d*Math.cos(U*Math.PI/2),Q=p*Math.sin(U*Math.PI/2)+v;for(let tt=0,mt=O.length;tt<mt;tt++){let wt=X(O[tt],I[tt],Q);pt(wt.x,wt.y,-j),U===0&&H.push(wt)}for(let tt=0,mt=P;tt<mt;tt++){let wt=A[tt];st=V[tt];let ft=[];for(let $=0,Xt=wt.length;$<Xt;$++){let Gt=X(wt[$],st[$],Q);pt(Gt.x,Gt.y,-j),U===0&&ft.push(Gt)}U===0&&F.push(ft)}}et=es.triangulateShape(H,F)}let k=et.length,J=p+v;for(let H=0;H<B;H++){let F=f?X(b[H],N[H],J):b[H];_?(x.copy(E.normals[0]).multiplyScalar(F.x),w.copy(E.binormals[0]).multiplyScalar(F.y),S.copy(T[0]).add(x).add(w),pt(S.x,S.y,S.z)):pt(F.x,F.y,0)}for(let H=1;H<=h;H++)for(let F=0;F<B;F++){let L=f?X(b[F],N[F],J):b[F];_?(x.copy(E.normals[H]).multiplyScalar(L.x),w.copy(E.binormals[H]).multiplyScalar(L.y),S.copy(T[H]).add(x).add(w),pt(S.x,S.y,S.z)):pt(L.x,L.y,u/h*H)}for(let H=m-1;H>=0;H--){let F=H/m,L=d*Math.cos(F*Math.PI/2),U=p*Math.sin(F*Math.PI/2)+v;for(let j=0,Q=O.length;j<Q;j++){let tt=X(O[j],I[j],U);pt(tt.x,tt.y,u+L)}for(let j=0,Q=A.length;j<Q;j++){let tt=A[j];st=V[j];for(let mt=0,wt=tt.length;mt<wt;mt++){let ft=X(tt[mt],st[mt],U);_?pt(ft.x,ft.y+T[h-1].y,T[h-1].x+L):pt(ft.x,ft.y,u+L)}}}z(),it();function z(){let H=s.length/3;if(f){let F=0,L=B*F;for(let U=0;U<k;U++){let j=et[U];xt(j[2]+L,j[1]+L,j[0]+L)}F=h+m*2,L=B*F;for(let U=0;U<k;U++){let j=et[U];xt(j[0]+L,j[1]+L,j[2]+L)}}else{for(let F=0;F<k;F++){let L=et[F];xt(L[2],L[1],L[0])}for(let F=0;F<k;F++){let L=et[F];xt(L[0]+B*h,L[1]+B*h,L[2]+B*h)}}n.addGroup(H,s.length/3-H,0)}function it(){let H=s.length/3,F=0;rt(O,F),F+=O.length;for(let L=0,U=A.length;L<U;L++){let j=A[L];rt(j,F),F+=j.length}n.addGroup(H,s.length/3-H,1)}function rt(H,F){let L=H.length;for(;--L>=0;){let U=L,j=L-1;j<0&&(j=H.length-1);for(let Q=0,tt=h+m*2;Q<tt;Q++){let mt=B*Q,wt=B*(Q+1),ft=F+U+mt,$=F+j+mt,Xt=F+j+wt,Gt=F+U+wt;_t(ft,$,Xt,Gt)}}}function pt(H,F,L){a.push(H),a.push(F),a.push(L)}function xt(H,F,L){Rt(H),Rt(F),Rt(L);let U=s.length/3,j=y.generateTopUV(n,s,U-3,U-2,U-1);ut(j[0]),ut(j[1]),ut(j[2])}function _t(H,F,L,U){Rt(H),Rt(F),Rt(U),Rt(F),Rt(L),Rt(U);let j=s.length/3,Q=y.generateSideWallUV(n,s,j-6,j-3,j-2,j-1);ut(Q[0]),ut(Q[1]),ut(Q[3]),ut(Q[1]),ut(Q[2]),ut(Q[3])}function Rt(H){s.push(a[H*3+0]),s.push(a[H*3+1]),s.push(a[H*3+2])}function ut(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ox(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new tc[s.type]().fromJSON(s)),new i(n,t.options)}},rx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],l=t[n*3],a=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Ut(r,o),new Ut(l,a),new Ut(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],l=t[e*3+1],a=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(l-h)<Math.abs(o-c)?[new Ut(o,1-a),new Ut(c,1-u),new Ut(f,1-p),new Ut(v,1-g)]:[new Ut(l,1-a),new Ut(h,1-u),new Ut(d,1-p),new Ut(m,1-g)]}};function ox(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var pr=class i extends aa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Es=class i extends Be{constructor(t=[new Ut(0,-.5),new Ut(.5,0),new Ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Fe(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],h=1/e,u=new lt,f=new Ut,d=new lt,p=new lt,v=new lt,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),a.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),a.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=e;y++){let T=n+y*h*s,_=Math.sin(T),E=Math.cos(T);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*_,u.y=t[w].y,u.z=t[w].x*E,o.push(u.x,u.y,u.z),f.x=y/e,f.y=w/(t.length-1),l.push(f.x,f.y);let x=a[3*w+0]*_,S=a[3*w+1],Y=a[3*w+0]*E;c.push(x,S,Y)}}for(let y=0;y<e;y++)for(let T=0;T<t.length-1;T++){let _=T+y*t.length,E=_,w=_+t.length,x=_+t.length+1,S=_+1;r.push(E,w,S),r.push(x,S,w)}this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("uv",new he(l,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ma=class i extends aa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ge=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,u=t/l,f=e/a,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let y=g*f-o;for(let T=0;T<c;T++){let _=T*u-r;p.push(_,-y,0),v.push(0,0,1),m.push(T/l),m.push(1-g/a)}}for(let g=0;g<a;g++)for(let y=0;y<l;y++){let T=y+c*g,_=y+c*(g+1),E=y+1+c*(g+1),w=y+1+c*g;d.push(T,_,w),d.push(_,E,w)}this.setIndex(d),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ci=class i extends Be{constructor(t=new ve([new Ut(0,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],l=0,a=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(l,a,h),l+=a,a=0;this.setIndex(n),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(r,3)),this.setAttribute("uv",new he(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;es.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];es.isClockWise(y)===!0&&(p[m]=y.reverse())}let v=es.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];d=d.concat(y)}for(let m=0,g=d.length;m<g;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=v.length;m<g;m++){let y=v[m],T=y[0]+u,_=y[1]+u,E=y[2]+u;n.push(T,_,E),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ax(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function ax(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Te=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new lt,f=new lt,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],T=g/n,_=o+T*l,E=t*Math.cos(_),w=Math.sqrt(t*t-E*E),x=0;g===0&&o===0?x=.5/e:g===n&&a===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let Y=S/e,b=s+Y*r;u.x=-w*Math.cos(b),u.y=E,u.z=w*Math.sin(b),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(Y+x,1-T),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let T=h[g][y+1],_=h[g][y],E=h[g+1][y],w=h[g+1][y+1];(g!==0||o>0)&&d.push(T,_,w),(g!==n-1||a<Math.PI)&&d.push(_,E,w)}this.setIndex(d),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var an=class i extends Be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],h=[],u=[],f=new lt,d=new lt,p=new lt;for(let v=0;v<=n;v++){let m=o+v/n*l;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,T=(s+1)*(v-1)+m,_=(s+1)*v+m;a.push(g,y,_),a.push(y,T,_)}this.setIndex(a),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var zn=class i extends Be{constructor(t=new ua(new lt(-1,-1,0),new lt(-1,1,0),new lt(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new lt,a=new lt,c=new Ut,h=new lt,u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(d,2));function v(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),y(),g()}function m(T){h=t.getPointAt(T/e,h);let _=o.normals[T],E=o.binormals[T];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,S=Math.sin(x),Y=-Math.cos(x);a.x=Y*_.x+S*E.x,a.y=Y*_.y+S*E.y,a.z=Y*_.z+S*E.z,a.normalize(),f.push(a.x,a.y,a.z),l.x=h.x+n*a.x,l.y=h.y+n*a.y,l.z=h.z+n*a.z,u.push(l.x,l.y,l.z)}}function g(){for(let T=1;T<=e;T++)for(let _=1;_<=s;_++){let E=(s+1)*(T-1)+(_-1),w=(s+1)*T+(_-1),x=(s+1)*T+_,S=(s+1)*(T-1)+_;p.push(E,w,S),p.push(w,x,S)}}function y(){for(let T=0;T<=e;T++)for(let _=0;_<=s;_++)c.x=T/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new tc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function vr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Td(s))s.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Td(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Kn(i){let t={};for(let e=0;e<i.length;e++){let n=vr(i[e]);for(let s in n)t[s]=n[s]}return t}function Td(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xe.workingColorSpace}var yp={clone:vr,merge:Kn},cx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cx,this.fragmentShader=hx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=lx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},nc=class extends di{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},oe=class extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rh,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ic=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sc=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Wr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Cl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rc=class extends zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pu,endingEnd:pu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case mu:r=t,l=2*e-n;break;case gu:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case mu:o=t,a=2*n-e;break;case gu:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,T=(-1-d)*m+(1.5+d)*v+.5*p,_=d*m-d*v;for(let E=0;E!==l;++E)r[E]=g*o[h+E]+y*o[c+E]+T*o[a+E]+_*o[u+E];return r}},oc=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=o[c+f]*u+o[a+f]*h;return r}},ac=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},lc=class extends zs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==l;++m)r[m]=o[c+m]*v+o[a+m]*p;return r}let f=l*2,d=t-1;for(let p=0;p!==l;++p){let v=o[c+p],m=o[a+p],g=d*f+p*2,y=u[g],T=u[g+1],_=t*f+p*2,E=h[_],w=h[_+1],x=fx(n,e,y,E,s);r[p]=vp(x,v,T,w,m)}return r}};function vp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ux(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function fx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=vp(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=ux(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var wi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wr(e,this.TimeBufferType),this.values=Wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wr(t.times,Array),values:Wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Cl(t.settings)&&(n.settings={inTangents:Wr(t.settings.inTangents,Array),outTangents:Wr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new lc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jo:e=this.InterpolantFactoryMethodDiscrete;break;case Wl:e=this.InterpolantFactoryMethodLinear;break;case Dl:e=this.InterpolantFactoryMethodSmooth;break;case du:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return Wl;case this.InterpolantFactoryMethodSmooth:return Dl;case this.InterpolantFactoryMethodBezier:return du}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Cl(this.settings)&&(Ad(this.settings.inTangents,t),Ad(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Cl(this.settings)&&(Rd(this.settings.inTangents,t),Rd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(we("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(we("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){we("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){we("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&Q0(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){we("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Dl,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let u=l*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let u=l*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Cl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ad(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Rd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=Wl;var ks=class extends wi{constructor(t,e,n){super(t,e,n)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=jo;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}};cc.prototype.ValueTypeName="color";var hc=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}};hc.prototype.ValueTypeName="number";var uc=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)ii.slerpFlat(r,0,o,c-l,o,c,a);return r}},ga=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends wi{constructor(t,e,n){super(t,e,n)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=jo;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}};fc.prototype.ValueTypeName="vector";var Ul={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Cd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Cd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Cd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var dc=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bp=new dc,fo=class{constructor(t){this.manager=t!==void 0?t:bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xr=new WeakMap,pc=class extends fo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ul.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Xr.get(o);u===void 0&&(u=[],Xr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let l=Kr("img");function a(){h(),e&&e(this);let u=Xr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Xr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ul.remove(`image:${t}`);let f=Xr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Xr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Ul.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var xa=class extends fo{constructor(t){super(t)}load(t,e,n,s){let r=new Zn,o=new pc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},po=class extends Sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},_a=class extends po{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fu=new Ne,Pd=new lt,Id=new lt,ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Pd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pd),Id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Id),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){fu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(fu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===jr||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(fu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pl=new lt,Il=new ii,Ji=new lt,va=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pl,Il,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Il,Ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Pl,Il,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Il,Ji.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Os=new lt,Ld=new Ut,Dd=new Ut,$n=class extends va{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Os.x,Os.y).multiplyScalar(-t/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-t/Os.z)}getViewSize(t,e){return this.getViewBounds(t,Ld,Dd),e.subVectors(Dd,Ld)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bu=class extends ya{constructor(){super(new $n(90,1,.5,500)),this.isPointLightShadow=!0}},ba=class extends po{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Sa=class extends va{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Su=class extends ya{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mo=class extends po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new Su}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var qr=-90,Yr=1,go=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $n(qr,Yr,t,e);s.layers=this.layers,this.add(s);let r=new $n(qr,Yr,t,e);r.layers=this.layers,this.add(r);let o=new $n(qr,Yr,t,e);o.layers=this.layers,this.add(o);let l=new $n(qr,Yr,t,e);l.layers=this.layers,this.add(l);let a=new $n(qr,Yr,t,e);a.layers=this.layers,this.add(a);let c=new $n(qr,Yr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},mc=class extends $n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var sf="\\[\\]\\.:\\/",dx=new RegExp("["+sf+"]","g"),rf="[^"+sf+"]",px="[^"+sf.replace("\\.","")+"]",mx=/((?:WC+[\/:])*)/.source.replace("WC",rf),gx=/(WCOD+)?/.source.replace("WCOD",px),xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rf),_x=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rf),yx=new RegExp("^"+mx+gx+xx+_x+"$"),vx=["material","materials","bones","map"],Ll=["__proto__","constructor","prototype"],Mu=class{constructor(t,e,n){let s=n||fn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dx,"")}static parseTrackName(t){let e=yx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ll.includes(n)||Ll.includes(e.objectIndex)||Ll.includes(s)||Ll.includes(r)){we("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){we("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){we("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){we("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){we("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){we("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){we("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){we("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;we("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){we("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){we("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){we("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fn.Composite=Mu;fn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fn.prototype.GetterByBindingType=[fn.prototype._getValue_direct,fn.prototype._getValue_array,fn.prototype._getValue_arrayElement,fn.prototype._getValue_toArray];fn.prototype.SetterByBindingTypeAndVersioning=[[fn.prototype._setValue_direct,fn.prototype._setValue_direct_setNeedsUpdate,fn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_array,fn.prototype._setValue_array_setNeedsUpdate,fn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_arrayElement,fn.prototype._setValue_arrayElement_setNeedsUpdate,fn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_fromArray,fn.prototype._setValue_fromArray_setNeedsUpdate,fn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P2=new Float32Array(1);var Nd=new Ne,Ma=class{constructor(t,e,n=0,s=1/0){this.ray=new vs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):we("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nd),this}intersectObject(t,e=!0,n=[]){return wu(t,this,n,e),n.sort(Ud),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)wu(t[s],this,n,e);return n.sort(Ud),n}};function Ud(i,t){return i.distance-t.distance}function wu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)wu(r[o],t,e,!0)}}var Gs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Eu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var wa=class extends Bi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function of(i,t,e,n){let s=bx(n);switch(e){case Xu:return i*t;case Ec:return i*t/s.components*s.byteLength;case Tc:return i*t/s.components*s.byteLength;case Ys:return i*t*2/s.components*s.byteLength;case Ac:return i*t*2/s.components*s.byteLength;case qu:return i*t*3/s.components*s.byteLength;case Wi:return i*t*4/s.components*s.byteLength;case Rc:return i*t*4/s.components*s.byteLength;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:case Lc:return Math.max(i,16)*Math.max(t,8)/4;case Cc:case Ic:return Math.max(i,8)*Math.max(t,8)/2;case Dc:case Nc:case Oc:case Fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uc:case Ia:case Bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qc:case th:case eh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nh:case ih:return Math.ceil(i/4)*Math.ceil(t/4)*8;case La:case sh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bx(i){switch(i){case pi:case Hu:return{byteLength:1,components:1};case yo:case Gu:case Vi:return{byteLength:2,components:1};case Mc:case wc:return{byteLength:2,components:4};case Gi:case Sc:case oi:return{byteLength:4,components:1};case Vu:case Wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tx(i){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),a.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let v=f[d],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:r,remove:o,update:l}}var Ax=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rx=`#ifdef USE_ALPHAHASH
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
#endif`,Cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Px=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ix=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dx=`#ifdef USE_AOMAP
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
#endif`,Nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ux=`#ifdef USE_BATCHING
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
#endif`,Ox=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kx=`#ifdef USE_IRIDESCENCE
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
#endif`,Hx=`#ifdef USE_BUMPMAP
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
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jx=`#define PI 3.141592653589793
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
} // validated`,Kx=`vec3 transformedNormal = objectNormal;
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
#endif`,Jx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n1="gl_FragColor = linearToOutputTexel( gl_FragColor );",i1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d1=`#ifdef USE_GRADIENTMAP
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
}`,p1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_1=`#ifdef USE_ANISOTROPY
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
#endif`,y1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M1=`PhysicalMaterial material;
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
#endif`,w1=`uniform sampler2D dfgLUT;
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
}`,E1=`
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
#endif`,T1=`#if defined( RE_IndirectDiffuse )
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
#endif`,A1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,C1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O1=`#if defined( USE_POINTS_UV )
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
#endif`,F1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k1=`#if defined( USE_MORPHCOLORS )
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
#endif`,H1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G1=`#ifdef USE_MORPHTARGETS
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
#endif`,V1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Z1=`#ifdef USE_NORMALMAP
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
#endif`,j1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u_=`float getShadowMask() {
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
}`,f_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d_=`#ifdef USE_SKINNING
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
#endif`,p_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m_=`#ifdef USE_SKINNING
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
#endif`,g_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,__=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,b_=`#ifdef USE_TRANSMISSION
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A_=`uniform sampler2D t2D;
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`uniform float backgroundBlurriness;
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
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`#include <common>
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
}`,D_=`#if DEPTH_PACKING == 3200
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
}`,N_=`#define DISTANCE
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
}`,U_=`#define DISTANCE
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
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B_=`uniform float scale;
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
}`,z_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,H_=`uniform vec3 diffuse;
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
}`,G_=`#define LAMBERT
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
}`,V_=`#define LAMBERT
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
}`,W_=`#define MATCAP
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
}`,X_=`#define MATCAP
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
}`,q_=`#define NORMAL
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
}`,Y_=`#define NORMAL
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
}`,$_=`#define PHONG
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
}`,Z_=`#define PHONG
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
}`,j_=`#define STANDARD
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
}`,K_=`#define STANDARD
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
}`,J_=`#define TOON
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
}`,Q_=`#define TOON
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
}`,ty=`uniform float size;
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
}`,ey=`uniform vec3 diffuse;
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
}`,ny=`#include <common>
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
}`,iy=`uniform vec3 color;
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
}`,sy=`uniform float rotation;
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
}`,ry=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:Ax,alphahash_pars_fragment:Rx,alphamap_fragment:Cx,alphamap_pars_fragment:Px,alphatest_fragment:Ix,alphatest_pars_fragment:Lx,aomap_fragment:Dx,aomap_pars_fragment:Nx,batching_pars_vertex:Ux,batching_vertex:Ox,begin_vertex:Fx,beginnormal_vertex:Bx,bsdfs:zx,iridescence_fragment:kx,bumpmap_pars_fragment:Hx,clipping_planes_fragment:Gx,clipping_planes_pars_fragment:Vx,clipping_planes_pars_vertex:Wx,clipping_planes_vertex:Xx,color_fragment:qx,color_pars_fragment:Yx,color_pars_vertex:$x,color_vertex:Zx,common:jx,defaultnormal_vertex:Kx,displacementmap_pars_vertex:Jx,displacementmap_vertex:Qx,emissivemap_fragment:t1,emissivemap_pars_fragment:e1,colorspace_fragment:n1,colorspace_pars_fragment:i1,envmap_fragment:s1,envmap_common_pars_fragment:r1,envmap_pars_fragment:o1,envmap_pars_vertex:a1,envmap_physical_pars_fragment:_1,envmap_vertex:l1,fog_vertex:c1,fog_pars_vertex:h1,fog_fragment:u1,fog_pars_fragment:f1,gradientmap_pars_fragment:d1,lightmap_pars_fragment:p1,lights_lambert_fragment:m1,lights_lambert_pars_fragment:g1,lights_pars_begin:x1,lights_toon_fragment:y1,lights_toon_pars_fragment:v1,lights_phong_fragment:b1,lights_phong_pars_fragment:S1,lights_physical_fragment:M1,lights_physical_pars_fragment:w1,lights_fragment_begin:E1,lights_fragment_maps:T1,lights_fragment_end:A1,lightprobes_pars_fragment:R1,logdepthbuf_fragment:C1,logdepthbuf_pars_fragment:P1,logdepthbuf_pars_vertex:I1,logdepthbuf_vertex:L1,map_fragment:D1,map_pars_fragment:N1,map_particle_fragment:U1,map_particle_pars_fragment:O1,metalnessmap_fragment:F1,metalnessmap_pars_fragment:B1,morphinstance_vertex:z1,morphcolor_vertex:k1,morphnormal_vertex:H1,morphtarget_pars_vertex:G1,morphtarget_vertex:V1,normal_fragment_begin:W1,normal_fragment_maps:X1,normal_pars_fragment:q1,normal_pars_vertex:Y1,normal_vertex:$1,normalmap_pars_fragment:Z1,clearcoat_normal_fragment_begin:j1,clearcoat_normal_fragment_maps:K1,clearcoat_pars_fragment:J1,iridescence_pars_fragment:Q1,opaque_fragment:t_,packing:e_,premultiplied_alpha_fragment:n_,project_vertex:i_,dithering_fragment:s_,dithering_pars_fragment:r_,roughnessmap_fragment:o_,roughnessmap_pars_fragment:a_,shadowmap_pars_fragment:l_,shadowmap_pars_vertex:c_,shadowmap_vertex:h_,shadowmask_pars_fragment:u_,skinbase_vertex:f_,skinning_pars_vertex:d_,skinning_vertex:p_,skinnormal_vertex:m_,specularmap_fragment:g_,specularmap_pars_fragment:x_,tonemapping_fragment:__,tonemapping_pars_fragment:y_,transmission_fragment:v_,transmission_pars_fragment:b_,uv_pars_fragment:S_,uv_pars_vertex:M_,uv_vertex:w_,worldpos_vertex:E_,background_vert:T_,background_frag:A_,backgroundCube_vert:R_,backgroundCube_frag:C_,cube_vert:P_,cube_frag:I_,depth_vert:L_,depth_frag:D_,distance_vert:N_,distance_frag:U_,equirect_vert:O_,equirect_frag:F_,linedashed_vert:B_,linedashed_frag:z_,meshbasic_vert:k_,meshbasic_frag:H_,meshlambert_vert:G_,meshlambert_frag:V_,meshmatcap_vert:W_,meshmatcap_frag:X_,meshnormal_vert:q_,meshnormal_frag:Y_,meshphong_vert:$_,meshphong_frag:Z_,meshphysical_vert:j_,meshphysical_frag:K_,meshtoon_vert:J_,meshtoon_frag:Q_,points_vert:ty,points_frag:ey,shadow_vert:ny,shadow_frag:iy,sprite_vert:sy,sprite_frag:ry},Oa=class extends Si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:gr});r.uniforms.tEquirect.value=e;let o=new He(s,r),l=e.minFilter;return e.minFilter===_r&&(e.minFilter=xn),new go(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ch=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new go(1,10,null),this._boxMesh=new He(new De(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ts||t.mapping===qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hh(i,t,e){return new Oa(i,{minFilter:_r,generateMipmaps:t,type:Vi,colorSpace:Ko,depthBuffer:e})}function bo(i,t,e){return new di({name:i,uniforms:t,vertexShader:Pe.cube_vert,fragmentShader:e,side:Gn,blending:gr,depthTest:!1,depthWrite:!1})}function Sp(i){return bo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mp(i){return bo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var oy=256,wp=256,ay=512,cf=class{constructor(t){this._cubeMapGenerator=new ch(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Da(6/r),16),oy),l=Math.min(2*o,wp),a=2/l,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=hh(o,!1,!1),n.texture.minFilter=xn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ly());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ts||t.mapping===qs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Da(s),wp),ay);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ly(){return bo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ae={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},ls={basic:{uniforms:Kn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:Kn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:Kn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:Kn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:Kn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new ie(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:Kn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:Kn([ae.points,ae.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:Kn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:Kn([ae.common,ae.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:Kn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:Kn([ae.sprite,ae.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distance:{uniforms:Kn([ae.common,ae.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distance_vert,fragmentShader:Pe.distance_frag},shadow:{uniforms:Kn([ae.lights,ae.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};ls.physical={uniforms:Kn([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};var ah={r:0,b:0,g:0},cy=new Ne,Wp=new Le;Wp.set(-1,0,0,0,1,0,0,0,1);function hy(i,t,e,n,s,r){let o=new ie(0),l=s===!0?0:1,a,c,h=null,u=0,f=null,d=new WeakMap,p=null;function v(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Ts||x===qs||x===Ea||x===Ta)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(E):w=t.get(w)}return w}function m(E){let w=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let S=E.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==S){let Y=w.image;if(!(Y&&(w.isCubeTexture===!0?Y.length===6&&Y.includes(void 0)===!1:Y.height>0)))return null;p===null&&(p=new cf(i)),x.renderTarget=p.fromTexture(w,S,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(E){let w=!1,x=v(E);x===null?T(o,l):x&&x.isColor&&(T(x,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,w){let x=v(w);x&&x.isCubeTexture?(c===void 0&&(c=new He(new De(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:vr(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,Y,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cy.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wp),c.material.toneMapped=Xe.getTransfer(x.colorSpace)!==Qe,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(a===void 0&&(a=new He(new Ge(2,2),new di({name:"BackgroundMaterial",uniforms:vr(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:Xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=x,a.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,a.material.toneMapped=Xe.getTransfer(x.colorSpace)!==Qe,x.matrixAutoUpdate===!0&&x.updateMatrix(),a.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),a.layers.enableAll(),E.unshift(a,a.geometry,a.material,0,0,null))}function T(E,w){E.getRGB(ah,nf(i)),e.buffers.color.setClear(ah.r,ah.g,ah.b,w,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,w=1){o.set(E),l=w,T(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,T(o,l)},render:g,addToRenderList:y,dispose:_}}function uy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(A,D,C,P,O){let X=!1,B=u(A,P,C,D);r!==B&&(r=B,c(r.object)),X=d(A,P,C,O),X&&p(A,P,C,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(A,D,C,P),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function a(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,D,C,P){let O=P.wireframe===!0,X=n[D.id];X===void 0&&(X={},n[D.id]=X);let B=A.isInstancedMesh===!0?A.id:0,G=X[B];G===void 0&&(G={},X[B]=G);let I=G[C.id];I===void 0&&(I={},G[C.id]=I);let V=I[O];return V===void 0&&(V=f(a()),I[O]=V),V}function f(A){let D=[],C=[],P=[];for(let O=0;O<e;O++)D[O]=0,C[O]=0,P[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:C,attributeDivisors:P,object:A,attributes:{},index:null}}function d(A,D,C,P){let O=r.attributes,X=D.attributes,B=0,G=C.getAttributes();for(let I in G)if(G[I].location>=0){let st=O[I],N=X[I];if(N===void 0&&(I==="instanceMatrix"&&A.instanceMatrix&&(N=A.instanceMatrix),I==="instanceColor"&&A.instanceColor&&(N=A.instanceColor)),st===void 0||st.attribute!==N||N&&st.data!==N.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function p(A,D,C,P){let O={},X=D.attributes,B=0,G=C.getAttributes();for(let I in G)if(G[I].location>=0){let st=X[I];st===void 0&&(I==="instanceMatrix"&&A.instanceMatrix&&(st=A.instanceMatrix),I==="instanceColor"&&A.instanceColor&&(st=A.instanceColor));let N={};N.attribute=st,st&&st.data&&(N.data=st.data),O[I]=N,B++}r.attributes=O,r.attributesNum=B,r.index=P}function v(){let A=r.newAttributes;for(let D=0,C=A.length;D<C;D++)A[D]=0}function m(A){g(A,0)}function g(A,D){let C=r.newAttributes,P=r.enabledAttributes,O=r.attributeDivisors;C[A]=1,P[A]===0&&(i.enableVertexAttribArray(A),P[A]=1),O[A]!==D&&(i.vertexAttribDivisor(A,D),O[A]=D)}function y(){let A=r.newAttributes,D=r.enabledAttributes;for(let C=0,P=D.length;C<P;C++)D[C]!==A[C]&&(i.disableVertexAttribArray(C),D[C]=0)}function T(A,D,C,P,O,X,B){B===!0?i.vertexAttribIPointer(A,D,C,O,X):i.vertexAttribPointer(A,D,C,P,O,X)}function _(A,D,C,P){v();let O=P.attributes,X=C.getAttributes(),B=D.defaultAttributeValues;for(let G in X){let I=X[G];if(I.location>=0){let V=O[G];if(V===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(V=A.instanceColor)),V!==void 0){let st=V.normalized,N=V.itemSize,et=t.get(V);if(et===void 0)continue;let k=et.buffer,J=et.type,z=et.bytesPerElement,it=J===i.INT||J===i.UNSIGNED_INT||V.gpuType===Sc;if(V.isInterleavedBufferAttribute){let rt=V.data,pt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,xt=V.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let _t=0;_t<I.locationSize;_t++)g(I.location+_t,rt.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let _t=0;_t<I.locationSize;_t++)m(I.location+_t);i.bindBuffer(i.ARRAY_BUFFER,k);for(let _t=0;_t<I.locationSize;_t++)T(I.location+_t,N/I.locationSize,J,st,pt*z,(xt+N/I.locationSize*_t)*z,it)}else{if(V.isInstancedBufferAttribute){for(let rt=0;rt<I.locationSize;rt++)g(I.location+rt,V.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let rt=0;rt<I.locationSize;rt++)m(I.location+rt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let rt=0;rt<I.locationSize;rt++)T(I.location+rt,N/I.locationSize,J,st,N*z,N/I.locationSize*rt*z,it)}}else if(B!==void 0){let st=B[G];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(I.location,st);break;case 3:i.vertexAttrib3fv(I.location,st);break;case 4:i.vertexAttrib4fv(I.location,st);break;default:i.vertexAttrib1fv(I.location,st)}}}}y()}function E(){Y();for(let A in n){let D=n[A];for(let C in D){let P=D[C];for(let O in P){let X=P[O];for(let B in X)h(X[B].object),delete X[B];delete P[O]}}delete n[A]}}function w(A){if(n[A.id]===void 0)return;let D=n[A.id];for(let C in D){let P=D[C];for(let O in P){let X=P[O];for(let B in X)h(X[B].object),delete X[B];delete P[O]}}delete n[A.id]}function x(A){for(let D in n){let C=n[D];for(let P in C){let O=C[P];if(O[A.id]===void 0)continue;let X=O[A.id];for(let B in X)h(X[B].object),delete X[B];delete O[A.id]}}}function S(A){for(let D in n){let C=n[D],P=A.isInstancedMesh===!0?A.id:0,O=C[P];if(O!==void 0){for(let X in O){let B=O[X];for(let G in B)h(B[G].object),delete B[G];delete O[X]}delete C[P],Object.keys(C).length===0&&delete n[D]}}}function Y(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:Y,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function fy(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),e.update(c,n,h))}function l(a,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function dy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Wi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let S=x===Vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==pi&&x!==oi&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(Ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:_,maxSamples:E,samples:w}}function py(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ni,l=new Le,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,T=y*4,_=g.clippingState||null;a.value=_,_=h(p,f,T,d);for(let E=0;E!==T;++E)_[E]=e[E];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=a.value,p!==!0||m===null){let g=d+v*4,y=f.matrixWorldInverse;l.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,_=d;T!==v;++T,_+=4)o.copy(u[T]).applyMatrix4(y,l),o.normal.toArray(m,_),m[_+3]=o.constant}a.value=m,a.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Ep=256,my=3,gy=20,Xp=256,qp=16,xy=3,_y=new lt,yy=new ie,uh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ch(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=_y}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=a.autoClear,f=a.autoClearColor,d=a.autoClearDepth,p=a.autoClearStencil,v=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,v===null&&(t.background=a.getClearColor(yy));let m=new go(n,s,h);return m.position.copy(l),m.update(a,t),a.autoClear=u,a.autoClearColor=f,a.autoClearDepth=d,a.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ep,Da(t))}_fromTexture(t,e){t.mapping===Ts||t.mapping===qs?this._setSize(t.image.length===0?Ep:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hh(t,!1,!1),n=Math.log2(t)-my;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vy(),this._integrationMaterial=by());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/qp);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-xy)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(Xp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Sy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function vy(){return bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xp}u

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
	`)}function by(){return bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qp}},`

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
	`)}function Sy(){return bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gy}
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
	`)}function My(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ea||d===Ta)if(t.has(f)){let p=t.get(f).texture;return l(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Oa(p.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),l(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ea||d===Ta,v=d===Ts||d===qs;if(p||v){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new uh(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||v&&y&&a(y)?(n===null&&(n=new uh(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function l(f,d){return d===Ea?f.mapping=Ts:d===Ta&&(f.mapping=qs),f}function a(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function wy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ts("WebGLRenderer: "+n+" extension not supported."),s}}}function Ey(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function l(p){a(p.target)}function a(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,T=m.count>=65535?ro:so,_=new T(Math.ceil(y/3)*6,1),E=_.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,Y=0;S<y;S+=3){let b=x[S+0],A=x[S+1],D=x[S+2];E[Y++]=b,E[Y++]=A,E[Y++]=A,E[Y++]=D,E[Y++]=D,E[Y++]=b}}else{g=m.version;for(let x=0,S=0;x<y;x+=3){let Y=x+0,b=x+1,A=x+2;E[S++]=Y,E[S++]=b,E[S++]=b,E[S++]=A,E[S++]=A,E[S++]=Y}}_.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,_)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&a(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Ty(i,t,e){let n;function s(u){n=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function a(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function Ay(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:we("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ry(i,t,e){let n=new WeakMap,s=new je;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let Y=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",Y)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let _=l.attributes.position.count*T,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*E*4*u),x=new ta(w,_,E,u);x.type=oi,x.needsUpdate=!0;let S=T*4;for(let b=0;b<u;b++){let A=m[b],D=g[b],C=y[b],P=_*E*4*b;for(let O=0;O<A.count;O++){let X=O*S;d===!0&&(s.fromBufferAttribute(A,O),w[P+X+0]=s.x,w[P+X+1]=s.y,w[P+X+2]=s.z,w[P+X+3]=0),p===!0&&(s.fromBufferAttribute(D,O),w[P+X+4]=s.x,w[P+X+5]=s.y,w[P+X+6]=s.z,w[P+X+7]=0),v===!0&&(s.fromBufferAttribute(C,O),w[P+X+8]=s.x,w[P+X+9]=s.y,w[P+X+10]=s.z,w[P+X+11]=C.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Ut(_,E)},n.set(l,f),l.addEventListener("dispose",Y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=l.morphTargetsRelative?1:1-d;a.getUniforms().setValue(i,"morphTargetBaseInfluence",p),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Cy(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var Py={[Lu]:"LINEAR_TONE_MAPPING",[Du]:"REINHARD_TONE_MAPPING",[Nu]:"CINEON_TONE_MAPPING",[Uu]:"ACES_FILMIC_TONE_MAPPING",[Fu]:"AGX_TONE_MAPPING",[Bu]:"NEUTRAL_TONE_MAPPING",[Ou]:"CUSTOM_TONE_MAPPING"};function Iy(i,t,e,n,s,r){let o=new Si(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new Be;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let u=new nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new He(h,u),d=new Sa(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,y=null,T=[],_=!1,E=performance.now();this.setSize=function(w,x){o.setSize(w,x),l!==null&&l.setSize(w,x),a!==null&&a.setSize(w,x);for(let S=0;S<T.length;S++){let Y=T[S];Y.setSize&&Y.setSize(w,x)}},this.setEffects=function(w){T=w,_=T.length>0&&T[0].isRenderPass===!0;let x=o.width,S=o.height;T.length>0&&l===null&&(l=new Si(x,S,{type:Vi,depthBuffer:!1,stencilBuffer:!1}),a=new Si(x,S,{type:Vi,depthBuffer:!1,stencilBuffer:!1}));let Y=s===!0&&T.some(b=>b.needsDepthTexture===!0);Y!==(o.depthTexture!==null)&&(Y===!0&&c===null&&(c=new bs(x,S),r===!0&&(c.format=os,c.type=yr)),o.dispose(),o.depthTexture=Y?c:null,o.resolveDepthBuffer=Y,o.storeMultisampledDepthBuffer=Y);for(let b=0;b<T.length;b++){let A=T[b];A.setSize&&A.setSize(x,S),Y&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===rs&&T.length===0)return!1;if(y=x,x!==null){let S=x.width,Y=x.height;(o.width!==S||o.height!==Y)&&this.setSize(S,Y)}return _===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=rs,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),S=(x-E)/1e3;E=x;let Y=o,b=l;for(let A=0;A<T.length;A++){let D=T[A];D.enabled!==!1&&(D.render(w,b,Y,S),D.needsSwap!==!1&&(Y=b,b=b===l?a:l))}if(p!==w.outputColorSpace||v!==w.toneMapping){p=w.outputColorSpace,v=w.toneMapping,u.defines={},Xe.getTransfer(p)===Qe&&(u.defines.SRGB_TRANSFER="");let A=Py[v];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=Y.texture,w.setRenderTarget(y),w.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Yp=new Zn,$p=new bs(1,1),Zp=new ra(1),jp=new ta,Kp=new Yl,Jp=new sa,Tp=[],Ap=[],Rp=new Float32Array(16),Cp=new Float32Array(9),Pp=new Float32Array(4);function So(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Tp[s];if(r===void 0&&(r=new Float32Array(s),Tp[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function In(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function dh(i,t){let e=Ap[t];e===void 0&&(e=new Int32Array(t),Ap[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ly(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2fv(this.addr,t),Ln(e,t)}}function Ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(In(e,t))return;i.uniform3fv(this.addr,t),Ln(e,t)}}function Uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4fv(this.addr,t),Ln(e,t)}}function Oy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;Pp.set(n),i.uniformMatrix2fv(this.addr,!1,Pp),Ln(e,n)}}function Fy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;Cp.set(n),i.uniformMatrix3fv(this.addr,!1,Cp),Ln(e,n)}}function By(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;Rp.set(n),i.uniformMatrix4fv(this.addr,!1,Rp),Ln(e,n)}}function zy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2iv(this.addr,t),Ln(e,t)}}function Hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;i.uniform3iv(this.addr,t),Ln(e,t)}}function Gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4iv(this.addr,t),Ln(e,t)}}function Vy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2uiv(this.addr,t),Ln(e,t)}}function Xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;i.uniform3uiv(this.addr,t),Ln(e,t)}}function qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4uiv(this.addr,t),Ln(e,t)}}function ph(i){return i.version===0&&(i.compareFunction=Zu,i.needsUpdate=!0),i}function Yy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ph($p):r=Yp,e.setTexture2D(t||r,s)}function $y(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kp,s)}function Zy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ph(Zp):r=Jp,e.setTextureCube(t||r,s)}function jy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jp,s)}function Ky(i){switch(i){case 5126:return Ly;case 35664:return Dy;case 35665:return Ny;case 35666:return Uy;case 35674:return Oy;case 35675:return Fy;case 35676:return By;case 5124:case 35670:return zy;case 35667:case 35671:return ky;case 35668:case 35672:return Hy;case 35669:case 35673:return Gy;case 5125:return Vy;case 36294:return Wy;case 36295:return Xy;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return jy}}function Jy(i,t){i.uniform1fv(this.addr,t)}function Qy(i,t){let e=So(t,this.size,2);i.uniform2fv(this.addr,e)}function tv(i,t){let e=So(t,this.size,3);i.uniform3fv(this.addr,e)}function ev(i,t){let e=So(t,this.size,4);i.uniform4fv(this.addr,e)}function nv(i,t){let e=So(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function iv(i,t){let e=So(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sv(i,t){let e=So(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rv(i,t){i.uniform1iv(this.addr,t)}function ov(i,t){i.uniform2iv(this.addr,t)}function av(i,t){i.uniform3iv(this.addr,t)}function lv(i,t){i.uniform4iv(this.addr,t)}function cv(i,t){i.uniform1uiv(this.addr,t)}function hv(i,t){i.uniform2uiv(this.addr,t)}function uv(i,t){i.uniform3uiv(this.addr,t)}function fv(i,t){i.uniform4uiv(this.addr,t)}function dv(i,t,e){let n=this.cache,s=t.length,r=dh(e,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ph($p):o=Yp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function pv(i,t,e){let n=this.cache,s=t.length,r=dh(e,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Kp,r[o])}function mv(i,t,e){let n=this.cache,s=t.length,r=dh(e,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ph(Zp):o=Jp;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function gv(i,t,e){let n=this.cache,s=t.length,r=dh(e,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jp,r[o])}function xv(i){switch(i){case 5126:return Jy;case 35664:return Qy;case 35665:return tv;case 35666:return ev;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return ov;case 35668:case 35672:return av;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return hv;case 36295:return uv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}var hf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ky(e.type)}},uf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xv(e.type)}},ff=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},af=/(\w+)(\])?(\[|\.)?/g;function Ip(i,t){i.seq.push(t),i.map[t.id]=t}function _v(i,t,e){let n=i.name,s=n.length;for(af.lastIndex=0;;){let r=af.exec(n),o=af.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Ip(e,c===void 0?new hf(l,i,t):new uf(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new ff(l),Ip(e,u)),e=u}}}var vo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);_v(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Lp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var yv=37297,vv=0;function bv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var Dp=new Le;function Sv(i){Xe._getMatrix(Dp,Xe.workingColorSpace,i);let t=`mat3( ${Dp.elements.map(e=>e.toFixed(4))} )`;switch(Xe.getTransfer(i)){case Jo:return[t,"LinearTransferOETF"];case Qe:return[t,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Np(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+bv(i.getShaderSource(t),l)}else return r}function Mv(i,t){let e=Sv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wv={[Lu]:"Linear",[Du]:"Reinhard",[Nu]:"Cineon",[Uu]:"ACESFilmic",[Fu]:"AgX",[Bu]:"Neutral",[Ou]:"Custom"};function Ev(i,t){let e=wv[t];return e===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lh=new lt;function Tv(){Xe.getLuminanceCoefficients(lh);let i=lh.x.toFixed(4),t=lh.y.toFixed(4),e=lh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Av(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function Rv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Ua(i){return i!==""}function Up(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Op(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function df(i){return i.replace(Pv,Iv)}function Iv(i,t){let e=Pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return df(e)}var Lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fp(i){return i.replace(Lv,Dv)}function Dv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Nv={[mr]:"SHADOWMAP_TYPE_PCF",[xo]:"SHADOWMAP_TYPE_VSM"};function Uv(i){return Nv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ov={[qs]:"ENVMAP_MODE_REFRACTION"};function Fv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ov[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bv={[Iu]:"ENVMAP_BLENDING_MULTIPLY",[Jd]:"ENVMAP_BLENDING_MIX",[Qd]:"ENVMAP_BLENDING_ADD"};function zv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Bv[i.combine]||"ENVMAP_BLENDING_NONE"}function kv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=Uv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Fv(e),u=zv(e),f=Av(e),d=Rv(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ua).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ua).join(`
`),m.length>0&&(m+=`
`)):(v=[Bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),m=[Bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rs?"#define TONE_MAPPING":"",e.toneMapping!==rs?Pe.tonemapping_pars_fragment:"",e.toneMapping!==rs?Ev("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,Mv("linearToOutputTexel",e.outputColorSpace),Tv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ua).join(`
`)),o=df(o),o=Up(o,e),o=Op(o,e),l=df(l),l=Up(l,e),l=Op(l,e),o=Fp(o),l=Fp(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+o,T=g+m+l,_=Lp(s,s.VERTEX_SHADER,y),E=Lp(s,s.FRAGMENT_SHADER,T);s.attachShader(p,_),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(b){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(_)||"",C=s.getShaderInfoLog(E)||"",P=A.trim(),O=D.trim(),X=C.trim(),B=!0,G=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,E);else{let I=Np(s,_,"vertex"),V=Np(s,E,"fragment");we("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+I+`
`+V)}else P!==""?Ee("WebGLProgram: Program Info Log:",P):(O===""||X==="")&&(G=!1);G&&(b.diagnostics={runnable:B,programLog:P,vertexShader:{log:O,prefix:v},fragmentShader:{log:X,prefix:m}})}s.deleteShader(_),s.deleteShader(E),x=new vo(s,p),S=Cv(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let Y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=s.getProgramParameter(p,yv)),Y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=E,this}var Hv=0,pf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mf(t),e.set(t,n)),n}},mf=class{constructor(t){this.id=Hv++,this.code=t,this.usedTimes=0}};function Gv(i){return i===Ys||i===Ia||i===La}function Vv(i,t,e,n,s,r){let o=new eo,l=new pf,a=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return a.add(x),x===0?"uv":`uv${x}`}function p(x,S,Y,b,A,D){let C=b.fog,P=A.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||O,X),G=f[x.type],I=n.precision;x.precision!==null&&(I=n.getMaxPrecision(x.precision),I!==x.precision&&Ee("WebGLProgram.getParameters:",x.precision,"not supported, using",I,"instead."));let V=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,st=V!==void 0?V.length:0,N=0;P.morphAttributes.position!==void 0&&(N=1),P.morphAttributes.normal!==void 0&&(N=2),P.morphAttributes.color!==void 0&&(N=3);let et,k,J,z;if(G){let Ht=ls[G];et=Ht.vertexShader,k=Ht.fragmentShader}else{et=x.vertexShader,k=x.fragmentShader;let Ht=l.getVertexShaderStage(x),Bt=l.getFragmentShaderStage(x);l.update(x,Ht,Bt),J=Ht.id,z=Bt.id}let it=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),pt=A.isInstancedMesh===!0,xt=A.isBatchedMesh===!0,_t=!!x.map,Rt=!!x.matcap,ut=!!B,H=ut&&B.isPMREMTexture===!0,F=!!x.aoMap,L=!!x.lightMap,U=!!x.bumpMap&&x.wireframe===!1,j=!!x.normalMap,Q=!!x.displacementMap,tt=!!x.emissiveMap,mt=!!x.metalnessMap,wt=!!x.roughnessMap,ft=x.anisotropy>0,$=x.clearcoat>0,Xt=x.diffuseRoughness>0,Gt=x.dispersion>0,Vt=x.retroreflectivity>0,kt=x.iridescence>0,te=x.sheen>0,jt=x.transmission>0,fe=ft&&!!x.anisotropyMap,R=$&&!!x.clearcoatMap,M=$&&!!x.clearcoatNormalMap,ot=$&&!!x.clearcoatRoughnessMap,K=Xt&&!!x.diffuseRoughnessMap,q=kt&&!!x.iridescenceMap,ct=kt&&!!x.iridescenceThicknessMap,dt=te&&!!x.sheenColorMap,at=te&&!!x.sheenRoughnessMap,ht=!!x.specularMap,Tt=!!x.specularColorMap,qt=!!x.specularIntensityMap,nt=jt&&!!x.transmissionMap,yt=jt&&!!x.thicknessMap,vt=!!x.gradientMap,Nt=!!x.alphaMap,Ft=x.alphaTest>0,$t=!!x.alphaHash,Kt=!!x.extensions,Ot=rs;x.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let Pt=H?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ct={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:et,fragmentShader:k,defines:x.defines,customVertexShaderID:J,customFragmentShaderID:z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:I,batching:xt,batchingColor:xt&&A._colorsTexture!==null,instancing:pt,instancingColor:pt&&A.instanceColor!==null,instancingMorph:pt&&A.morphTexture!==null,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:_t,matcap:Rt,envMap:ut,envMapMode:ut&&B.mapping,envMapPMREM:H,envMapMaxLod:H?Pt.length-1:null,envMapSize:H?Pt[0].width:null,aoMap:F,lightMap:L,bumpMap:U,normalMap:j,displacementMap:Q,emissiveMap:tt,normalMapObjectSpace:j&&x.normalMapType===np,normalMapTangentSpace:j&&x.normalMapType===rh,packedNormalMap:j&&x.normalMapType===rh&&Gv(x.normalMap.format),metalnessMap:mt,roughnessMap:wt,anisotropy:ft,anisotropyMap:fe,clearcoat:$,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:ot,diffuseRoughness:Xt,diffuseRoughnessMap:K,dispersion:Gt,retroreflection:Vt,iridescence:kt,iridescenceMap:q,iridescenceThicknessMap:ct,sheen:te,sheenColorMap:dt,sheenRoughnessMap:at,specularMap:ht,specularColorMap:Tt,specularIntensityMap:qt,transmission:jt,transmissionMap:nt,thicknessMap:yt,gradientMap:vt,opaque:x.transparent===!1&&x.blending===_o&&x.alphaToCoverage===!1,alphaMap:Nt,alphaTest:Ft,alphaHash:$t,combine:x.combine,mapUv:_t&&d(x.map.channel),aoMapUv:F&&d(x.aoMap.channel),lightMapUv:L&&d(x.lightMap.channel),bumpMapUv:U&&d(x.bumpMap.channel),normalMapUv:j&&d(x.normalMap.channel),displacementMapUv:Q&&d(x.displacementMap.channel),emissiveMapUv:tt&&d(x.emissiveMap.channel),metalnessMapUv:mt&&d(x.metalnessMap.channel),roughnessMapUv:wt&&d(x.roughnessMap.channel),anisotropyMapUv:fe&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:at&&d(x.sheenRoughnessMap.channel),specularMapUv:ht&&d(x.specularMap.channel),specularColorMapUv:Tt&&d(x.specularColorMap.channel),specularIntensityMapUv:qt&&d(x.specularIntensityMap.channel),transmissionMapUv:nt&&d(x.transmissionMap.channel),thicknessMapUv:yt&&d(x.thicknessMap.channel),alphaMapUv:Nt&&d(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(j||ft),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!P.attributes.uv&&(_t||Nt),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&j===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:N,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Ht=>Ht.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&Y.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:_t&&x.map.isVideoTexture===!0&&Xe.getTransfer(x.map.colorSpace)===Qe,decodeVideoTextureEmissive:tt&&x.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(x.emissiveMap.colorSpace)===Qe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ae,flipSided:x.side===Gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&x.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ct.vertexUv1s=a.has(1),Ct.vertexUv2s=a.has(2),Ct.vertexUv3s=a.has(3),a.clear(),Ct}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let Y in x.defines)S.push(Y),S.push(x.defines[Y]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let S=f[x.type],Y;if(S){let b=ls[S];Y=yp.clone(b.uniforms)}else Y=x.uniforms;return Y}function T(x,S){let Y=h.get(S);return Y!==void 0?++Y.usedTimes:(Y=new kv(i,S,x,s),c.push(Y),h.set(S,Y)),Y}function _(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){l.remove(x)}function w(){l.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:w}}function Wv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function zp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,p,v,m,g){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function a(f,d,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);let T=l(f,d,p,v,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(f,d,p,v,m,g){let y=l(f,d,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||Xv),n.length>1&&n.sort(d||zp),s.length>1&&s.sort(d||zp)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function qv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new kp,i.set(n,[o])):s>=r.length?(o=new kp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new lt,color:new ie};break;case"SpotLight":e={position:new lt,direction:new lt,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new lt,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new lt,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return i[t.id]=e,e}}}function $v(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Zv=0;function jv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Kv(i){let t=new Yv,e=$v(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new lt,r=new Ne,o=new Ne;function l(c){let h=0,u=0,f=0,d=0,p=0,v=0,m=0,g=0,y=0,T=0,_=0,E=0,w=0,x=0,S=0,Y=0;c.sort(jv);for(let A=0,D=c.length;A<D;A++){let C=c[A],P=C.color,O=C.intensity,X=C.distance,B=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ys?B=C.shadow.map.texture:B=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=P.r*O,u+=P.g*O,f+=P.b*O;else if(C.isSunLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let I=C.shadow,V=e.get(C);V.shadowIntensity=I.intensity,V.shadowBias=I.bias,V.shadowNormalBias=I.normalBias,V.shadowRadius=I.radius,V.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[p]=V,n.sunShadowMap[p]=B;let st=I.getViewportCount();for(let N=0;N<st;N++)n.sunShadowMatrix[v+N]=I.getMatrix(N),n.sunShadowCascade[v+N]=I._cascadeData[N];v+=st,p++}n.sun[d]=G,d++}else if(C.isDirectionalLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let I=C.shadow,V=e.get(C);V.shadowIntensity=I.intensity,V.shadowBias=I.bias,V.shadowNormalBias=I.normalBias,V.shadowRadius=I.radius,V.shadowMapSize=I.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=C.shadow.matrix,E++}n.directional[m]=G,m++}else if(C.isSpotLight){let G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(P).multiplyScalar(O),G.distance=X,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[y]=G;let I=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,I.updateMatrices(C),C.castShadow&&Y++),n.spotLightMatrix[y]=I.matrix,C.castShadow){let V=e.get(C);V.shadowIntensity=I.intensity,V.shadowBias=I.bias,V.shadowNormalBias=I.normalBias,V.shadowRadius=I.radius,V.shadowMapSize=I.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=B,x++}y++}else if(C.isRectAreaLight){let G=t.get(C);G.color.copy(P).multiplyScalar(O),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[T]=G,T++}else if(C.isPointLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let I=C.shadow,V=e.get(C);V.shadowIntensity=I.intensity,V.shadowBias=I.bias,V.shadowNormalBias=I.normalBias,V.shadowRadius=I.radius,V.shadowMapSize=I.mapSize,V.shadowCameraNear=I.camera.near,V.shadowCameraFar=I.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=C.shadow.matrix,w++}n.point[g]=G,g++}else if(C.isHemisphereLight){let G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(O),G.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[_]=G,_++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let b=n.hash;(b.sunLength!==d||b.directionalLength!==m||b.pointLength!==g||b.spotLength!==y||b.rectAreaLength!==T||b.hemiLength!==_||b.numSunShadows!==p||b.numDirectionalShadows!==E||b.numPointShadows!==w||b.numSpotShadows!==x||b.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-Y,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=Y,b.sunLength=d,b.directionalLength=m,b.pointLength=g,b.spotLength=y,b.rectAreaLength=T,b.hemiLength=_,b.numSunShadows=p,b.numDirectionalShadows=E,b.numPointShadows=w,b.numSpotShadows=x,b.numSpotMaps=S,n.version=Zv++)}function a(c,h){let u=0,f=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let _=c[y];if(_.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(_.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:l,setupView:a,state:n}}function Hp(i){let t=new Kv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function a(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function Jv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new Hp(i),t.set(s,[l])):r>=o.length?(l=new Hp(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tb=`uniform sampler2D shadow_pass;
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
}`,eb=[new lt(1,0,0),new lt(-1,0,0),new lt(0,1,0),new lt(0,-1,0),new lt(0,0,1),new lt(0,0,-1)],nb=[new lt(0,-1,0),new lt(0,-1,0),new lt(0,0,1),new lt(0,0,-1),new lt(0,-1,0),new lt(0,-1,0)],Gp=new Ne,Na=new lt,lf=new lt;function ib(i,t,e){let n=new Fs,s=new Ut,r=new Ut,o=new je,l=new ic,a=new sc,c={},h=e.maxTextureSize,u={[Xs]:Gn,[Gn]:Xs,[Ae]:Ae},f=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:Qv,fragmentShader:tb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Be;p.setAttribute("position",new fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new He(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let g=this.type;this.render=function(w,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Bd&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mr);let Y=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),D=i.state;D.setBlending(gr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let C=g!==this.type;C&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(O=>O.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,O=w.length;P<O;P++){let X=w[P],B=X.shadow;if(B===void 0){Ee("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let G=B.getFrameExtents();s.multiply(G),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,B.mapSize.y=r.y));let I=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=I,B.map===null||C===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===xo){if(X.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Si(s.x,s.y,{format:Ys,type:Vi,minFilter:xn,magFilter:xn,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new bs(s.x,s.y,oi),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=ns,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=gn,B.map.depthTexture.magFilter=gn}else X.isPointLight?(B.map=new Oa(s.x),B.map.depthTexture=new ra(s.x,Gi)):(B.map=new Si(s.x,s.y),B.map.depthTexture=new bs(s.x,s.y,Gi)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=ns,this.type===mr?(B.map.depthTexture.compareFunction=I?$u:Yu,B.map.depthTexture.minFilter=xn,B.map.depthTexture.magFilter=xn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=gn,B.map.depthTexture.magFilter=gn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let V=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,S);let st=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let N=0;N<V;N++){let et=B.getCamera(N);if(X.isPointLight){let k=B.camera,J=B.matrix,z=X.distance||k.far;z!==k.far&&(k.far=z,k.updateProjectionMatrix()),Na.setFromMatrixPosition(X.matrixWorld),k.position.copy(Na),lf.copy(k.position),lf.add(eb[N]),k.up.copy(nb[N]),k.lookAt(lf),k.updateMatrixWorld(),J.makeTranslation(-Na.x,-Na.y,-Na.z),Gp.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Gp,k.coordinateSystem,k.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,N),i.clear();else{N===0&&(i.setRenderTarget(B.map),i.clear());let k=B.getViewport(N);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),D.viewport(o)}n=B.getFrustum(N),_(x,S,et,X,st,this.type)}B.isPointLightShadow!==!0&&this.type===xo&&y(B,S),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(Y,b,A)};function y(w,x){let S=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Si(s.x,s.y,{format:Ys,type:Vi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,d,v,null)}function T(w,x,S,Y){let b=null,A=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)b=A;else if(b=S.isPointLight===!0?a:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=b.uuid,C=x.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let O=P[C];O===void 0&&(O=b.clone(),P[C]=O,x.addEventListener("dispose",E)),b=O}if(b.visible=x.visible,b.wireframe=x.wireframe,Y===xo?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:u[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=S}return b}function _(w,x,S,Y,b,A){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===xo)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let P=t.update(w),O=w.material;if(Array.isArray(O)){let X=P.groups;for(let B=0,G=X.length;B<G;B++){let I=X[B],V=O[I.materialIndex];if(V&&V.visible){let st=T(w,V,Y,A);w.onBeforeShadow(i,w,x,S,P,st,I),i.renderBufferDirect(S,null,P,st,w,I),w.onAfterShadow(i,w,x,S,P,st,I)}}}else if(O.visible){let X=T(w,O,Y,A);w.onBeforeShadow(i,w,x,S,P,X,null),i.renderBufferDirect(S,null,P,X,w,null),w.onAfterShadow(i,w,x,S,P,X,null)}}let C=w.children;for(let P=0,O=C.length;P<O;P++)_(C[P],x,S,Y,b,A)}function E(w){w.target.removeEventListener("dispose",E);for(let S in c){let Y=c[S],b=w.target.uuid;b in Y&&(Y[b].dispose(),delete Y[b])}}}function sb(i,t){function e(){let nt=!1,yt=new je,vt=null,Nt=new je(0,0,0,0);return{setMask:function(Ft){vt!==Ft&&!nt&&(i.colorMask(Ft,Ft,Ft,Ft),vt=Ft)},setLocked:function(Ft){nt=Ft},setClear:function(Ft,$t,Kt,Ot,Pt){Pt===!0&&(Ft*=Ot,$t*=Ot,Kt*=Ot),yt.set(Ft,$t,Kt,Ot),Nt.equals(yt)===!1&&(i.clearColor(Ft,$t,Kt,Ot),Nt.copy(yt))},reset:function(){nt=!1,vt=null,Nt.set(-1,0,0,0)}}}function n(){let nt=!1,yt=!1,vt=null,Nt=null,Ft=null;return{setReversed:function($t){if(yt!==$t){let Kt=t.get("EXT_clip_control");$t?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),yt=$t;let Ot=Ft;Ft=null,this.setClear(Ot)}},getReversed:function(){return yt},setTest:function($t){$t?rt(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function($t){vt!==$t&&!nt&&(i.depthMask($t),vt=$t)},setFunc:function($t){if(yt&&($t=fp[$t]),Nt!==$t){switch($t){case Ol:i.depthFunc(i.NEVER);break;case Fl:i.depthFunc(i.ALWAYS);break;case Bl:i.depthFunc(i.LESS);break;case Zr:i.depthFunc(i.LEQUAL);break;case zl:i.depthFunc(i.EQUAL);break;case kl:i.depthFunc(i.GEQUAL);break;case Hl:i.depthFunc(i.GREATER);break;case Gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Nt=$t}},setLocked:function($t){nt=$t},setClear:function($t){Ft!==$t&&(Ft=$t,yt&&($t=1-$t),i.clearDepth($t))},reset:function(){nt=!1,vt=null,Nt=null,Ft=null,yt=!1}}}function s(){let nt=!1,yt=null,vt=null,Nt=null,Ft=null,$t=null,Kt=null,Ot=null,Pt=null;return{setTest:function(Ct){nt||(Ct?rt(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(Ct){yt!==Ct&&!nt&&(i.stencilMask(Ct),yt=Ct)},setFunc:function(Ct,Ht,Bt){(vt!==Ct||Nt!==Ht||Ft!==Bt)&&(i.stencilFunc(Ct,Ht,Bt),vt=Ct,Nt=Ht,Ft=Bt)},setOp:function(Ct,Ht,Bt){($t!==Ct||Kt!==Ht||Ot!==Bt)&&(i.stencilOp(Ct,Ht,Bt),$t=Ct,Kt=Ht,Ot=Bt)},setLocked:function(Ct){nt=Ct},setClear:function(Ct){Pt!==Ct&&(i.clearStencil(Ct),Pt=Ct)},reset:function(){nt=!1,yt=null,vt=null,Nt=null,Ft=null,$t=null,Kt=null,Ot=null,Pt=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,T=null,_=null,E=null,w=null,x=null,S=new ie(0,0,0),Y=0,b=!1,A=null,D=null,C=null,P=null,O=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,G=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(I)[1]),B=G>=1):I.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),B=G>=2);let V=null,st={},N=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),k=new je().fromArray(N),J=new je().fromArray(et);function z(nt,yt,vt,Nt){let Ft=new Uint8Array(4),$t=i.createTexture();i.bindTexture(nt,$t),i.texParameteri(nt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(nt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<vt;Kt++)nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,Nt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(yt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return $t}let it={};it[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),rt(i.DEPTH_TEST),o.setFunc(Zr),j(!1),Q(Tu),rt(i.CULL_FACE),L(gr);function rt(nt){h[nt]!==!0&&(i.enable(nt),h[nt]=!0)}function pt(nt){h[nt]!==!1&&(i.disable(nt),h[nt]=!1)}function xt(nt,yt){return nt===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===yt&&f[i.READ_FRAMEBUFFER]===yt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,yt),f[i.DRAW_FRAMEBUFFER]=yt,f[i.READ_FRAMEBUFFER]=yt,!0):f[nt]===yt?!1:(i.bindFramebuffer(nt,yt),f[nt]=yt,!0)}function _t(nt){return nt===i.FRAMEBUFFER&&(nt=i.DRAW_FRAMEBUFFER),f[nt]||null}function Rt(nt,yt){let vt=p,Nt=!1;if(nt){vt=d.get(yt),vt===void 0&&(vt=[],d.set(yt,vt));let Ft=nt.textures;if(vt.length!==Ft.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let $t=0,Kt=Ft.length;$t<Kt;$t++)vt[$t]=i.COLOR_ATTACHMENT0+$t;vt.length=Ft.length,Nt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Nt=!0);Nt&&i.drawBuffers(vt)}function ut(nt){return v!==nt?(i.useProgram(nt),v=nt,!0):!1}let H={[xr]:i.FUNC_ADD,[zd]:i.FUNC_SUBTRACT,[kd]:i.FUNC_REVERSE_SUBTRACT};H[Hd]=i.MIN,H[Gd]=i.MAX;let F={[xc]:i.ZERO,[_c]:i.ONE,[Vd]:i.SRC_COLOR,[Cu]:i.SRC_ALPHA,[Zd]:i.SRC_ALPHA_SATURATE,[Yd]:i.DST_COLOR,[Xd]:i.DST_ALPHA,[Wd]:i.ONE_MINUS_SRC_COLOR,[Pu]:i.ONE_MINUS_SRC_ALPHA,[$d]:i.ONE_MINUS_DST_COLOR,[qd]:i.ONE_MINUS_DST_ALPHA,[jd]:i.CONSTANT_COLOR,[Kd]:i.ONE_MINUS_CONSTANT_COLOR,[yc]:i.CONSTANT_ALPHA,[vc]:i.ONE_MINUS_CONSTANT_ALPHA};function L(nt,yt,vt,Nt,Ft,$t,Kt,Ot,Pt,Ct){if(nt===gr){m===!0&&(pt(i.BLEND),m=!1);return}if(m===!1&&(rt(i.BLEND),m=!0),nt!==gc){if(nt!==g||Ct!==b){if((y!==xr||E!==xr)&&(i.blendEquation(i.FUNC_ADD),y=xr,E=xr),Ct)switch(nt){case _o:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFunc(i.ONE,i.ONE);break;case Au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ru:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:we("WebGLState: Invalid blending: ",nt);break}else switch(nt){case _o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Au:we("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ru:we("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:we("WebGLState: Invalid blending: ",nt);break}T=null,_=null,w=null,x=null,S.set(0,0,0),Y=0,g=nt,b=Ct}return}Ft=Ft||yt,$t=$t||vt,Kt=Kt||Nt,(yt!==y||Ft!==E)&&(i.blendEquationSeparate(H[yt],H[Ft]),y=yt,E=Ft),(vt!==T||Nt!==_||$t!==w||Kt!==x)&&(i.blendFuncSeparate(F[vt],F[Nt],F[$t],F[Kt]),T=vt,_=Nt,w=$t,x=Kt),(Ot.equals(S)===!1||Pt!==Y)&&(i.blendColor(Ot.r,Ot.g,Ot.b,Pt),S.copy(Ot),Y=Pt),g=nt,b=!1}function U(nt,yt){nt.side===Ae?pt(i.CULL_FACE):rt(i.CULL_FACE);let vt=nt.side===Gn;yt&&(vt=!vt),j(vt),nt.blending===_o&&nt.transparent===!1?L(gr):L(nt.blending,nt.blendEquation,nt.blendSrc,nt.blendDst,nt.blendEquationAlpha,nt.blendSrcAlpha,nt.blendDstAlpha,nt.blendColor,nt.blendAlpha,nt.premultipliedAlpha),o.setFunc(nt.depthFunc),o.setTest(nt.depthTest),o.setMask(nt.depthWrite),r.setMask(nt.colorWrite);let Nt=nt.stencilWrite;l.setTest(Nt),Nt&&(l.setMask(nt.stencilWriteMask),l.setFunc(nt.stencilFunc,nt.stencilRef,nt.stencilFuncMask),l.setOp(nt.stencilFail,nt.stencilZFail,nt.stencilZPass)),mt(nt.polygonOffset,nt.polygonOffsetFactor,nt.polygonOffsetUnits),nt.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(nt){A!==nt&&(nt?i.frontFace(i.CW):i.frontFace(i.CCW),A=nt)}function Q(nt){nt!==Od?(rt(i.CULL_FACE),nt!==D&&(nt===Tu?i.cullFace(i.BACK):nt===Fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),D=nt}function tt(nt){nt!==C&&(B&&i.lineWidth(nt),C=nt)}function mt(nt,yt,vt){nt?(rt(i.POLYGON_OFFSET_FILL),(P!==yt||O!==vt)&&(P=yt,O=vt,o.getReversed()&&(yt=-yt,vt=-vt),i.polygonOffset(yt,vt))):pt(i.POLYGON_OFFSET_FILL)}function wt(nt){nt?rt(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function ft(nt){nt===void 0&&(nt=i.TEXTURE0+X-1),V!==nt&&(i.activeTexture(nt),V=nt)}function $(nt,yt,vt){vt===void 0&&(V===null?vt=i.TEXTURE0+X-1:vt=V);let Nt=st[vt];Nt===void 0&&(Nt={type:void 0,texture:void 0},st[vt]=Nt),(Nt.type!==nt||Nt.texture!==yt)&&(V!==vt&&(i.activeTexture(vt),V=vt),i.bindTexture(nt,yt||it[nt]),Nt.type=nt,Nt.texture=yt)}function Xt(){let nt=st[V];nt!==void 0&&nt.type!==void 0&&(i.bindTexture(nt.type,null),nt.type=void 0,nt.texture=void 0)}function Gt(){try{i.compressedTexImage2D(...arguments)}catch(nt){we("WebGLState:",nt)}}function Vt(){try{i.compressedTexImage3D(...arguments)}catch(nt){we("WebGLState:",nt)}}function kt(){try{i.texSubImage2D(...arguments)}catch(nt){we("WebGLState:",nt)}}function te(){try{i.texSubImage3D(...arguments)}catch(nt){we("WebGLState:",nt)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(nt){we("WebGLState:",nt)}}function fe(){try{i.compressedTexSubImage3D(...arguments)}catch(nt){we("WebGLState:",nt)}}function R(){try{i.texStorage2D(...arguments)}catch(nt){we("WebGLState:",nt)}}function M(){try{i.texStorage3D(...arguments)}catch(nt){we("WebGLState:",nt)}}function ot(){try{i.texImage2D(...arguments)}catch(nt){we("WebGLState:",nt)}}function K(){try{i.texImage3D(...arguments)}catch(nt){we("WebGLState:",nt)}}function q(nt){return u[nt]!==void 0?u[nt]:i.getParameter(nt)}function ct(nt,yt){u[nt]!==yt&&(i.pixelStorei(nt,yt),u[nt]=yt)}function dt(nt){k.equals(nt)===!1&&(i.scissor(nt.x,nt.y,nt.z,nt.w),k.copy(nt))}function at(nt){J.equals(nt)===!1&&(i.viewport(nt.x,nt.y,nt.z,nt.w),J.copy(nt))}function ht(nt,yt){let vt=c.get(yt);vt===void 0&&(vt=new WeakMap,c.set(yt,vt));let Nt=vt.get(nt);Nt===void 0&&(Nt=i.getUniformBlockIndex(yt,nt.name),i.uniformBlockBinding(yt,Nt,Nt),vt.set(nt,Nt))}function Tt(nt,yt,vt){let Ft=c.get(yt).get(nt);a[Ft]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ft,vt),a[Ft]=vt)}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,st={},f={},a={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,T=null,_=null,E=null,w=null,x=null,S=new ie(0,0,0),Y=0,b=!1,A=null,D=null,C=null,P=null,O=null,k.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:rt,disable:pt,bindFramebuffer:xt,getBoundFramebuffer:_t,drawBuffers:Rt,useProgram:ut,setBlending:L,setMaterial:U,setFlipSided:j,setCullFace:Q,setLineWidth:tt,setPolygonOffset:mt,setScissorTest:wt,activeTexture:ft,bindTexture:$,unbindTexture:Xt,compressedTexImage2D:Gt,compressedTexImage3D:Vt,texImage2D:ot,texImage3D:K,pixelStorei:ct,getParameter:q,updateUBOMapping:ht,uniformBlockBinding:Tt,texStorage2D:R,texStorage3D:M,texSubImage2D:kt,texSubImage3D:te,compressedTexSubImage2D:jt,compressedTexSubImage3D:fe,scissor:dt,viewport:at,reset:qt}}function rb(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return m?new OffscreenCanvas(R,M):Kr("canvas")}function y(R,M,ot){let K=1,q=fe(R);if((q.width>ot||q.height>ot)&&(K=ot/Math.max(q.width,q.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ct=Math.floor(K*q.width),dt=Math.floor(K*q.height);f===void 0&&(f=g(ct,dt));let at=M?g(ct,dt):f;return at.width=ct,at.height=dt,at.getContext("2d").drawImage(R,0,0,ct,dt),Ee("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+ct+"x"+dt+")."),at}else return"data"in R&&Ee("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),R;return R}function T(R){return R.type===oi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function _(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,M,ot,K,q,ct=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let dt;K&&(dt=t.get("EXT_texture_norm16"),dt||Ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=M;if(M===i.RED&&(ot===i.FLOAT&&(at=i.R32F),ot===i.HALF_FLOAT&&(at=i.R16F),ot===i.UNSIGNED_BYTE&&(at=i.R8),ot===i.UNSIGNED_SHORT&&dt&&(at=dt.R16_EXT),ot===i.SHORT&&dt&&(at=dt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(at=i.R8UI),ot===i.UNSIGNED_SHORT&&(at=i.R16UI),ot===i.UNSIGNED_INT&&(at=i.R32UI),ot===i.BYTE&&(at=i.R8I),ot===i.SHORT&&(at=i.R16I),ot===i.INT&&(at=i.R32I)),M===i.RG&&(ot===i.FLOAT&&(at=i.RG32F),ot===i.HALF_FLOAT&&(at=i.RG16F),ot===i.UNSIGNED_BYTE&&(at=i.RG8),ot===i.UNSIGNED_SHORT&&dt&&(at=dt.RG16_EXT),ot===i.SHORT&&dt&&(at=dt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(at=i.RG8UI),ot===i.UNSIGNED_SHORT&&(at=i.RG16UI),ot===i.UNSIGNED_INT&&(at=i.RG32UI),ot===i.BYTE&&(at=i.RG8I),ot===i.SHORT&&(at=i.RG16I),ot===i.INT&&(at=i.RG32I)),M===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(at=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(at=i.RGB16UI),ot===i.UNSIGNED_INT&&(at=i.RGB32UI),ot===i.BYTE&&(at=i.RGB8I),ot===i.SHORT&&(at=i.RGB16I),ot===i.INT&&(at=i.RGB32I)),M===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),ot===i.UNSIGNED_INT&&(at=i.RGBA32UI),ot===i.BYTE&&(at=i.RGBA8I),ot===i.SHORT&&(at=i.RGBA16I),ot===i.INT&&(at=i.RGBA32I)),M===i.RGB&&(ot===i.UNSIGNED_SHORT&&dt&&(at=dt.RGB16_EXT),ot===i.SHORT&&dt&&(at=dt.RGB16_SNORM_EXT),ot===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),M===i.RGBA){let ht=ct?Jo:Xe.getTransfer(q);ot===i.FLOAT&&(at=i.RGBA32F),ot===i.HALF_FLOAT&&(at=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(at=ht===Qe?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT&&dt&&(at=dt.RGBA16_EXT),ot===i.SHORT&&dt&&(at=dt.RGBA16_SNORM_EXT),ot===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function x(R,M){let ot;return R?M===null||M===Gi||M===yr?ot=i.DEPTH24_STENCIL8:M===oi?ot=i.DEPTH32F_STENCIL8:M===yo&&(ot=i.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Gi||M===yr?ot=i.DEPTH_COMPONENT24:M===oi?ot=i.DEPTH_COMPONENT32F:M===yo&&(ot=i.DEPTH_COMPONENT16),ot}function S(R,M){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==gn&&R.minFilter!==xn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function Y(R){let M=new WeakRef(R);n.get(R).__ref=M,p.add(M),v.register(R,M,M)}function b(R){let M=n.get(R).__ref;M!==void 0&&(p.delete(M),v.unregister(M))}function A(R){C(R.target)}function D(R){P(R.target)}function C(R){R.removeEventListener("dispose",A),b(R),X(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function P(R){R.removeEventListener("dispose",D),b(R),G(R)}function O(){for(let R of p){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):C(M))}p.clear(),u.clear()}function X(R){let M=n.get(R);if(M.__webglInit===void 0)return;let ot=R.source,K=d.get(ot);if(K){let q=K[M.__cacheKey];q.usedTimes--,q.usedTimes===0&&B(R),Object.keys(K).length===0&&d.delete(ot)}n.remove(R)}function B(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let ot=R.source,K=d.get(ot);delete K[M.__cacheKey],o.memory.textures--}function G(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let ot=R.depthTexture;if(ot&&ot.renderTarget===R&&C(ot),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(M.__webglFramebuffer[q]))for(let ct=0;ct<M.__webglFramebuffer[q].length;ct++)i.deleteFramebuffer(M.__webglFramebuffer[q][ct]);else i.deleteFramebuffer(M.__webglFramebuffer[q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[q])}else{if(Array.isArray(M.__webglFramebuffer))for(let q=0;q<M.__webglFramebuffer.length;q++)i.deleteFramebuffer(M.__webglFramebuffer[q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let q=0;q<M.__webglColorRenderbuffer.length;q++)M.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let K=R.textures;for(let q=0,ct=K.length;q<ct;q++){let dt=n.get(K[q]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(K[q])}n.remove(R)}let I=0;function V(){I=0}function st(){return I}function N(R){I=R}function et(){let R=I;return R>=s.maxTextures&&Ee("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function k(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function J(R,M){let ot=n.get(R);if(R.isVideoTexture&&te(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&ot.__version!==R.version){let K=R.image;if(K===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{L(ot,R,M);return}}else R.isExternalTexture&&(ot.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+M)}function z(R,M){let ot=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ot.__version!==R.version){L(ot,R,M);return}else R.isExternalTexture&&(ot.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+M)}function it(R,M){let ot=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ot.__version!==R.version){L(ot,R,M);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+M)}function rt(R,M){let ot=n.get(R);if(R.version>0&&ot.__version!==R.version){U(ot,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+M)}let pt={[bn]:i.REPEAT,[Qi]:i.CLAMP_TO_EDGE,[Vl]:i.MIRRORED_REPEAT},xt={[gn]:i.NEAREST,[bc]:i.NEAREST_MIPMAP_NEAREST,[ku]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[tp]:i.LINEAR_MIPMAP_NEAREST,[_r]:i.LINEAR_MIPMAP_LINEAR},_t={[sp]:i.NEVER,[Zu]:i.ALWAYS,[rp]:i.LESS,[Yu]:i.LEQUAL,[op]:i.EQUAL,[$u]:i.GEQUAL,[ap]:i.GREATER,[lp]:i.NOTEQUAL};function Rt(R,M){let ot=M.magFilter,K=M.minFilter;if(M.type===oi&&M.format!==ns&&M.format!==os&&t.has("OES_texture_float_linear")===!1&&((ot!==gn||K!==gn&&K!==bc)&&ts("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ot=gn,K=K!==gn&&K!==xn&&M.mipmaps.length>0?bc:gn),i.texParameteri(R,i.TEXTURE_WRAP_S,pt[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,pt[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,pt[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,xt[ot]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,xt[K]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,_t[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===gn||M.minFilter!==ku&&M.minFilter!==_r||M.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ut(R,M){let ot=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",A),Y(M));let K=M.source,q=d.get(K);q===void 0&&(q={},d.set(K,q));let ct=k(M);if(ct!==R.__cacheKey){q[ct]===void 0&&(q[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ot=!0),q[ct].usedTimes++;let dt=q[R.__cacheKey];dt!==void 0&&(q[R.__cacheKey].usedTimes--,dt.usedTimes===0&&B(M)),R.__cacheKey=ct,R.__webglTexture=q[ct].texture}return ot}function H(R,M,ot){return Math.floor(Math.floor(R/ot)/M)}function F(R,M,ot,K){let ct=R.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,ot,K,M.data);else{ct.sort((qt,nt)=>qt.start-nt.start);let dt=0;for(let qt=1;qt<ct.length;qt++){let nt=ct[dt],yt=ct[qt],vt=nt.start+nt.count,Nt=H(yt.start,M.width,4),Ft=H(nt.start,M.width,4);yt.start<=vt+1&&Nt===Ft&&H(yt.start+yt.count-1,M.width,4)===Nt?nt.count=Math.max(nt.count,yt.start+yt.count-nt.start):(++dt,ct[dt]=yt)}ct.length=dt+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let qt=0,nt=ct.length;qt<nt;qt++){let yt=ct[qt],vt=Math.floor(yt.start/4),Nt=Math.ceil(yt.count/4),Ft=vt%M.width,$t=Math.floor(vt/M.width),Kt=Nt,Ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,$t),e.texSubImage2D(i.TEXTURE_2D,0,Ft,$t,Kt,Ot,ot,K,M.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function L(R,M,ot){let K=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=i.TEXTURE_3D);let q=ut(R,M),ct=M.source;e.bindTexture(K,R.__webglTexture,i.TEXTURE0+ot);let dt=n.get(ct);if(ct.version!==dt.__version||q===!0){if(e.activeTexture(i.TEXTURE0+ot),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Ot=Xe.getPrimaries(Xe.workingColorSpace),Pt=M.colorSpace===As?null:Xe.getPrimaries(M.colorSpace),Ct=M.colorSpace===As||Ot===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ht=y(M.image,!1,s.maxTextureSize);ht=jt(M,ht);let Tt=r.convert(M.format,M.colorSpace),qt=r.convert(M.type),nt=w(M.internalFormat,Tt,qt,M.normalized,M.colorSpace,M.isVideoTexture);Rt(K,M);let yt,vt=M.mipmaps,Nt=M.isVideoTexture!==!0,Ft=dt.__version===void 0||q===!0,$t=ct.dataReady,Kt=S(M,ht);if(M.isDepthTexture)nt=x(M.format===os,M.type),Ft&&(Nt?e.texStorage2D(i.TEXTURE_2D,1,nt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,nt,ht.width,ht.height,0,Tt,qt,null));else if(M.isDataTexture)if(vt.length>0){Nt&&Ft&&e.texStorage2D(i.TEXTURE_2D,Kt,nt,vt[0].width,vt[0].height);for(let Ot=0,Pt=vt.length;Ot<Pt;Ot++)yt=vt[Ot],Nt?$t&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,yt.width,yt.height,Tt,qt,yt.data):e.texImage2D(i.TEXTURE_2D,Ot,nt,yt.width,yt.height,0,Tt,qt,yt.data);M.generateMipmaps=!1}else Nt?(Ft&&e.texStorage2D(i.TEXTURE_2D,Kt,nt,ht.width,ht.height),$t&&F(M,ht,Tt,qt)):e.texImage2D(i.TEXTURE_2D,0,nt,ht.width,ht.height,0,Tt,qt,ht.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Nt&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,nt,vt[0].width,vt[0].height,ht.depth);for(let Ot=0,Pt=vt.length;Ot<Pt;Ot++)if(yt=vt[Ot],M.format!==Wi)if(Tt!==null)if(Nt){if($t)if(M.layerUpdates.size>0){let Ct=of(yt.width,yt.height,M.format,M.type);for(let Ht of M.layerUpdates){let Bt=yt.data.subarray(Ht*Ct/yt.data.BYTES_PER_ELEMENT,(Ht+1)*Ct/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,Ht,yt.width,yt.height,1,Tt,Bt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,0,yt.width,yt.height,ht.depth,Tt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ot,nt,yt.width,yt.height,ht.depth,0,yt.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?$t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,0,yt.width,yt.height,ht.depth,Tt,qt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ot,nt,yt.width,yt.height,ht.depth,0,Tt,qt,yt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Nt&&Ft&&e.texStorage2D(i.TEXTURE_2D,Kt,nt,vt[0].width,vt[0].height);for(let Ot=0,Pt=vt.length;Ot<Pt;Ot++)yt=vt[Ot],M.format!==Wi?Tt!==null?Nt?$t&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ot,0,0,yt.width,yt.height,Tt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Ot,nt,yt.width,yt.height,0,yt.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?$t&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,yt.width,yt.height,Tt,qt,yt.data):e.texImage2D(i.TEXTURE_2D,Ot,nt,yt.width,yt.height,0,Tt,qt,yt.data)}else if(M.isDataArrayTexture)if(Nt){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,nt,ht.width,ht.height,ht.depth),$t)if(M.layerUpdates.size>0){let Ot=of(ht.width,ht.height,M.format,M.type);for(let Pt of M.layerUpdates){let Ct=ht.data.subarray(Pt*Ot/ht.data.BYTES_PER_ELEMENT,(Pt+1)*Ot/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,ht.width,ht.height,1,Tt,qt,Ct)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Tt,qt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,ht.width,ht.height,ht.depth,0,Tt,qt,ht.data);else if(M.isData3DTexture)Nt?(Ft&&e.texStorage3D(i.TEXTURE_3D,Kt,nt,ht.width,ht.height,ht.depth),$t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Tt,qt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,nt,ht.width,ht.height,ht.depth,0,Tt,qt,ht.data);else if(M.isFramebufferTexture){if(Ft)if(Nt)e.texStorage2D(i.TEXTURE_2D,Kt,nt,ht.width,ht.height);else{let Ot=ht.width,Pt=ht.height;for(let Ct=0;Ct<Kt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,nt,Ot,Pt,0,Tt,qt,null),Ot>>=1,Pt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ot=i.canvas;if(Ot.getAttribute("content")!=="drawable"&&Ot.setAttribute("content","drawable"),ht.hasAttribute("drawable")||ht.setAttribute("drawable",""),ht.parentNode!==Ot){Ot.appendChild(ht),u.add(M),Ot.onpaint=Bt=>{let ce=Bt.changedElements;for(let Qt of u)ce.includes(Qt.image)&&(Qt.needsUpdate=!0)},Ot.requestPaint();return}let Pt;try{Pt=Ot.getElementImageDefaultSize(ht)}catch(Bt){if(Bt.name!=="InvalidStateError")throw Bt;Ot.requestPaint();return}let Ct=Math.ceil(Pt.width),Ht=Math.ceil(Pt.height);if(Ct===0||Ht===0)return;(Ft||R.__width!==Ct||R.__height!==Ht)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,Ht,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ct,R.__height=Ht),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ht,{width:Ct,height:Ht}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(Nt&&Ft){let Ot=fe(vt[0]);e.texStorage2D(i.TEXTURE_2D,Kt,nt,Ot.width,Ot.height)}for(let Ot=0,Pt=vt.length;Ot<Pt;Ot++)yt=vt[Ot],Nt?$t&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,Tt,qt,yt):e.texImage2D(i.TEXTURE_2D,Ot,nt,Tt,qt,yt);M.generateMipmaps=!1}else if(Nt){if(Ft){let Ot=fe(ht);e.texStorage2D(i.TEXTURE_2D,Kt,nt,Ot.width,Ot.height)}$t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,qt,ht)}else e.texImage2D(i.TEXTURE_2D,0,nt,Tt,qt,ht);T(M)&&M.mipmapsAutoUpdate===!0&&_(K),dt.__version=ct.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function U(R,M,ot){if(M.image.length!==6)return;let K=ut(R,M),q=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+ot);let ct=n.get(q);if(q.version!==ct.__version||K===!0){e.activeTexture(i.TEXTURE0+ot);let dt=Xe.getPrimaries(Xe.workingColorSpace),at=M.colorSpace===As?null:Xe.getPrimaries(M.colorSpace),ht=M.colorSpace===As||dt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Tt=M.isCompressedTexture||M.image[0].isCompressedTexture,qt=M.image[0]&&M.image[0].isDataTexture,nt=[];for(let Ht=0;Ht<6;Ht++)!Tt&&!qt?nt[Ht]=y(M.image[Ht],!0,s.maxCubemapSize):nt[Ht]=qt?M.image[Ht].image:M.image[Ht],nt[Ht]=jt(M,nt[Ht]);let yt=nt[0],vt=r.convert(M.format,M.colorSpace),Nt=r.convert(M.type),Ft=w(M.internalFormat,vt,Nt,M.normalized,M.colorSpace),$t=M.isVideoTexture!==!0,Kt=ct.__version===void 0||K===!0,Ot=q.dataReady,Pt=S(M,yt);Rt(i.TEXTURE_CUBE_MAP,M);let Ct;if(M.isDepthTexture){if(Ft=x(M.format===os,M.type),Kt)if($t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ft,yt.width,yt.height);else for(let Ht=0;Ht<6;Ht++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Ft,yt.width,yt.height,0,vt,Nt,null)}else if(Tt){$t&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Ft,yt.width,yt.height);for(let Ht=0;Ht<6;Ht++){Ct=nt[Ht].mipmaps;for(let Bt=0;Bt<Ct.length;Bt++){let ce=Ct[Bt];M.format!==Wi?vt!==null?$t?Ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Bt,0,0,ce.width,ce.height,vt,ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Bt,Ft,ce.width,ce.height,0,ce.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Bt,0,0,ce.width,ce.height,vt,Nt,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Bt,Ft,ce.width,ce.height,0,vt,Nt,ce.data)}}}else{if(Ct=M.mipmaps,$t&&Kt){Ct.length>0&&Pt++;let Ht=fe(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Ft,Ht.width,Ht.height)}for(let Ht=0;Ht<6;Ht++)if(qt){$t?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,nt[Ht].width,nt[Ht].height,vt,Nt,nt[Ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Ft,nt[Ht].width,nt[Ht].height,0,vt,Nt,nt[Ht].data);for(let Bt=0;Bt<Ct.length;Bt++){let Qt=Ct[Bt].image[Ht].image;$t?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Bt+1,0,0,Qt.width,Qt.height,vt,Nt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Bt+1,Ft,Qt.width,Qt.height,0,vt,Nt,Qt.data)}}else{$t?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,vt,Nt,nt[Ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Ft,vt,Nt,nt[Ht]);for(let Bt=0;Bt<Ct.length;Bt++){let ce=Ct[Bt];$t?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Bt+1,0,0,vt,Nt,ce.image[Ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Bt+1,Ft,vt,Nt,ce.image[Ht])}}}T(M)&&M.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ct.__version=q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function j(R,M,ot,K,q,ct){let dt=r.convert(ot.format,ot.colorSpace),at=r.convert(ot.type),ht=w(ot.internalFormat,dt,at,ot.normalized,ot.colorSpace),Tt=n.get(M),qt=n.get(ot);if(qt.__renderTarget=M,!Tt.__hasExternalTextures){let nt=Math.max(1,M.width>>ct),yt=Math.max(1,M.height>>ct);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?e.texImage3D(q,ct,ht,nt,yt,M.depth,0,dt,at,null):e.texImage2D(q,ct,ht,nt,yt,0,dt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),kt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,q,qt.__webglTexture,0,Vt(M)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,q,qt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(R,M,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let K=M.depthTexture,q=K&&K.isDepthTexture?K.type:null,ct=x(M.stencilBuffer,q),dt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;kt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(M),ct,M.width,M.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(M),ct,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ct,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,R)}else{let K=M.textures;for(let q=0;q<K.length;q++){let ct=K[q],dt=r.convert(ct.format,ct.colorSpace),at=r.convert(ct.type),ht=w(ct.internalFormat,dt,at,ct.normalized,ct.colorSpace);kt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(M),ht,M.width,M.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(M),ht,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ht,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tt(R,M,ot){let K=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=n.get(M.depthTexture);q.__renderTarget=M;let ct=K?M.depthTexture.image[0]:M.depthTexture.image;(!q.__webglTexture||ct.width!==M.width||ct.height!==M.height)&&(ct.width=M.width,ct.height=M.height,M.depthTexture.needsUpdate=!0),K?rt(M.depthTexture,0):J(M.depthTexture,0);let dt=q.__webglTexture,at=Vt(M),ht=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+ot:i.TEXTURE_2D,Tt=M.depthTexture.format===os?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ns)kt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ht,dt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ht,dt,0);else if(M.depthTexture.format===os)kt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ht,dt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ht,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(R){let M=n.get(R),ot=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let K=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){let q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",q)};K.addEventListener("dispose",q),M.__depthDisposeCallback=q}M.__boundDepthTexture=K}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(ot)for(let K=0;K<6;K++)tt(M.__webglFramebuffer[K],R,K);else R.texture.mipmaps.length>0?tt(M.__webglFramebuffer[0],R,0):tt(M.__webglFramebuffer,R,0);else if(ot){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=i.createRenderbuffer(),Q(M.__webglDepthbuffer[K],R,!1);else{let q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,ct)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Q(M.__webglDepthbuffer,R,!1);else{let q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(R,M,ot){let K=n.get(R);M!==void 0&&j(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&mt(R)}function ft(R){let M=R.texture,ot=n.get(R),K=n.get(M);R.addEventListener("dispose",D),Y(R);let q=R.textures,ct=R.isWebGLCubeRenderTarget===!0,dt=q.length>1;if(dt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=M.version,o.memory.textures++),ct){ot.__webglFramebuffer=[];for(let at=0;at<6;at++)if(M.mipmaps.length>0){ot.__webglFramebuffer[at]=[];for(let ht=0;ht<M.mipmaps.length;ht++)ot.__webglFramebuffer[at][ht]=i.createFramebuffer()}else ot.__webglFramebuffer[at]=i.createFramebuffer()}else{if(M.mipmaps.length>0){ot.__webglFramebuffer=[];for(let at=0;at<M.mipmaps.length;at++)ot.__webglFramebuffer[at]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(dt)for(let at=0,ht=q.length;at<ht;at++){let Tt=n.get(q[at]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&kt(R)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let at=0;at<q.length;at++){let ht=q[at];ot.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[at]);let Tt=r.convert(ht.format,ht.colorSpace),qt=r.convert(ht.type),nt=w(ht.internalFormat,Tt,qt,ht.normalized,ht.colorSpace,R.isXRRenderTarget===!0),yt=Vt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,nt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,ot.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(ot.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,M);for(let at=0;at<6;at++)if(M.mipmaps.length>0)for(let ht=0;ht<M.mipmaps.length;ht++)j(ot.__webglFramebuffer[at][ht],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ht);else j(ot.__webglFramebuffer[at],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);T(M)?_(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let at=0,ht=q.length;at<ht;at++){let Tt=q[at],qt=n.get(Tt),nt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(nt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,qt.__webglTexture),Rt(nt,Tt),j(ot.__webglFramebuffer,R,Tt,i.COLOR_ATTACHMENT0+at,nt,0),T(Tt)&&_(nt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,K.__webglTexture),Rt(at,M),M.mipmaps.length>0)for(let ht=0;ht<M.mipmaps.length;ht++)j(ot.__webglFramebuffer[ht],R,M,i.COLOR_ATTACHMENT0,at,ht);else j(ot.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,at,0);T(M)?_(at):M.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&mt(R)}function $(R){let M=R.textures;for(let ot=0,K=M.length;ot<K;ot++){let q=M[ot];if(T(q)&&q.mipmapsAutoUpdate===!0){let ct=E(R),dt=n.get(q).__webglTexture;e.bindTexture(ct,dt),_(ct),e.unbindTexture()}}}let Xt=[];function Gt(R){if(R.samples>0){if(kt(R)===!1){let M=R.textures,ot=R.width,K=R.height,q=i.COLOR_BUFFER_BIT,ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(R),at=M.length>1;if(at)for(let Tt=0;Tt<M.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Tt=0;Tt<M.length;Tt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[Tt]);let qt=n.get(M[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,ot,K,0,0,ot,K,q,i.NEAREST),a===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+Tt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Xt.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Tt=0;Tt<M.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,dt.__webglColorRenderbuffer[Tt]);let qt=n.get(M[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&a){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Vt(R){return Math.min(s.maxSamples,R.samples)}function kt(R){let M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function te(R){let M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function jt(R,M){let ot=R.colorSpace,K=R.format,q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||ot!==Ko&&ot!==As&&(Xe.getTransfer(ot)===Qe?(K!==Wi||q!==pi)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):we("WebGLTextures: Unsupported texture color space:",ot)),M}function fe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=V,this.getTextureUnits=st,this.setTextureUnits=N,this.setTexture2D=J,this.setTexture2DArray=z,this.setTexture3D=it,this.setTextureCube=rt,this.rebindTextures=wt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=j,this.useMultisampledRTT=kt,this.dispose=O}function ob(i,t){function e(n,s=As){let r,o=Xe.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===Mc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hu)return i.BYTE;if(n===Gu)return i.SHORT;if(n===yo)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===Vi)return i.HALF_FLOAT;if(n===Xu)return i.ALPHA;if(n===qu)return i.RGB;if(n===Wi)return i.RGBA;if(n===ns)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===Ec)return i.RED;if(n===Tc)return i.RED_INTEGER;if(n===Ys)return i.RG;if(n===Ac)return i.RG_INTEGER;if(n===Rc)return i.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Pa)if(o===Qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Nc||n===Uc||n===Oc||n===Fc||n===Ia||n===Bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Nc)return o===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oc)return r.COMPRESSED_R11_EAC;if(n===Fc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return r.COMPRESSED_RG11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zc||n===kc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===$c||n===Zc||n===jc||n===Kc||n===Jc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zc)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hc)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gc)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vc)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qc)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yc)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$c)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zc)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jc)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jc)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qc||n===th||n===eh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qc)return o===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nh||n===ih||n===La||n===sh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===nh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ab=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lb=`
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

}`,gf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new di({vertexShader:ab,fragmentShader:lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new Ge(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xf=class extends Bi{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new gf,g={},y=e.getContextAttributes(),T=null,_=null,E=[],w=[],x=new Ut,S=null,Y=null,b=new $n;b.viewport=new je;let A=new $n;A.viewport=new je;let D=[b,A],C=new mc,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let J=E[k];return J===void 0&&(J=new no,E[k]=J),J.getTargetRaySpace()},this.getControllerGrip=function(k){let J=E[k];return J===void 0&&(J=new no,E[k]=J),J.getGripSpace()},this.getHand=function(k){let J=E[k];return J===void 0&&(J=new no,E[k]=J),J.getHandSpace()};function X(k){let J=w.indexOf(k.inputSource);if(J===-1)return;let z=E[J];z!==void 0&&(z.update(k.inputSource,k.frame,c||o),z.dispatchEvent({type:k.type,data:k.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",G);for(let k=0;k<E.length;k++){let J=w[k];J!==null&&(w[k]=null,E[k].disconnect(J))}P=null,O=null,m.reset();for(let k in g)delete g[k];if(t.setRenderTarget(T),d=null,f=null,u=null,s=null,_=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),Y!==null){let k=Y.camera;k.fov=Y.fov,k.zoom=Y.zoom,k.updateProjectionMatrix(),Y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){l=k,n.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,it=null,rt=null;y.depth&&(rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=y.stencil?os:ns,it=y.stencil?yr:Gi);let pt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Si(f.textureWidth,f.textureHeight,{format:Wi,type:pi,depthTexture:new bs(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let z={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Si(d.framebufferWidth,d.framebufferHeight,{format:Wi,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(k){for(let J=0;J<k.removed.length;J++){let z=k.removed[J],it=w.indexOf(z);it>=0&&(w[it]=null,E[it].disconnect(z))}for(let J=0;J<k.added.length;J++){let z=k.added[J],it=w.indexOf(z);if(it===-1){for(let pt=0;pt<E.length;pt++)if(pt>=w.length){w.push(z),it=pt;break}else if(w[pt]===null){w[pt]=z,it=pt;break}if(it===-1)break}let rt=E[it];rt&&rt.connect(z)}}function I(k,J){J===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(J.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let J=k.near,z=k.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(z=m.depthFar)),C.near=A.near=b.near=J,C.far=A.far=b.far=z,(P!==C.near||O!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,O=C.far),C.layers.mask=k.layers.mask|6,b.layers.mask=C.layers.mask&-5,A.layers.mask=C.layers.mask&-3;let it=k.parent,rt=C.cameras;I(C,it);for(let pt=0;pt<rt.length;pt++)I(rt[pt],it);C.projectionMatrix.copy(b.projectionMatrix),C.projectionMatrixInverse.copy(b.projectionMatrixInverse),Y===null&&k.isPerspectiveCamera&&(Y={camera:k,fov:k.fov,zoom:k.zoom}),V(k,C,it)};function V(k,J,z){z===null?k.matrix.copy(J.matrixWorld):(k.matrix.copy(z.matrixWorld),k.matrix.invert(),k.matrix.multiply(J.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(J.projectionMatrix),k.projectionMatrixInverse.copy(J.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Qr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return a},this.setFoveation=function(k){a=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(k){return g[k]};let st=null;function N(k,J){if(h=J.getViewerPose(c||o),p=J,h!==null){let z=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let it=!1;z.length!==C.cameras.length&&(C.cameras.length=0,it=!0);for(let _t=0;_t<z.length;_t++){let Rt=z[_t],ut=null;if(d!==null)ut=d.getViewport(Rt);else{let F=u.getViewSubImage(f,Rt);ut=F.viewport,_t===0&&(t.setRenderTargetTextures(_,F.colorTexture,F.depthStencilTexture),t.setRenderTarget(_))}let H=D[_t];H===void 0&&(H=new $n,H.layers.enable(_t),H.viewport=new je,D[_t]=H),H.matrix.fromArray(Rt.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(Rt.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(ut.x,ut.y,ut.width,ut.height),_t===0&&(C.matrix.copy(H.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),it===!0&&C.cameras.push(H)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let _t=u.getDepthInformation(z[0]);_t&&_t.isValid&&_t.texture&&m.init(_t,s.renderState)}if(rt&&rt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let _t=0;_t<z.length;_t++){let Rt=z[_t].camera;if(Rt){let ut=g[Rt];ut||(ut=new oa,g[Rt]=ut);let H=u.getCameraImage(Rt);ut.sourceTexture=H}}}}for(let z=0;z<E.length;z++){let it=w[z],rt=E[z];it!==null&&rt!==void 0&&rt.update(it,J,c||o)}st&&st(k,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}let et=new Vp;et.setAnimationLoop(N),this.setAnimationLoop=function(k){st=k},this.dispose=function(){}}},cb=new Ne,Qp=new Le;Qp.set(-1,0,0,0,1,0,0,0,1);function hb(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,nf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,T,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?a(m,g,y,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Gn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Gn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),T=y.envMap,_=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(cb.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Qp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function a(m,g,y,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Gn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ub(i,t,e,n){let s={},r={};function o(y,T){let _=T.program;n.uniformBlockBinding(y,_,s[y.id])}function l(y,T){let _=s[y.id];_===void 0&&(p(y),_=a(y),s[y.id]=_,y.addEventListener("dispose",m));let E=T.program;n.updateUBOMapping(y,E);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function a(y){let T=i.createBuffer(),_=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],_=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,x=_.length;w<x;w++){let S=_[w];if(Array.isArray(S))for(let Y=0,b=S.length;Y<b;Y++)h(S[Y],w,Y,E);else h(S,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,T,_,E){if(f(y,T,_,E)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let Y=0;Y<x.length;Y++){let b=x[Y],A=v(b,!0);u(b,y.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,T,_){typeof y=="number"||typeof y=="boolean"?T[_]=y:y.isMatrix3?(T[_]=y.elements[0],T[_+1]=y.elements[1],T[_+2]=y.elements[2],T[_+3]=0,T[_+4]=y.elements[3],T[_+5]=y.elements[4],T[_+6]=y.elements[5],T[_+7]=0,T[_+8]=y.elements[6],T[_+9]=y.elements[7],T[_+10]=y.elements[8],T[_+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-_),_):y.toArray(T,_)}function f(y,T,_,E){let w=y.value,x=T+"_"+_;if(Array.isArray(w)){E[x]===void 0&&(E[x]=[]);let S=E[x],Y=!1;for(let b=0;b<w.length;b++)d(w[b],S,b)===!0&&(Y=!0);return Y}return d(w,E,x)}function d(y,T,_){if(T[_]===void 0)return typeof y=="number"||typeof y=="boolean"?T[_]=y:ArrayBuffer.isView(y)?T[_]=y.slice():T[_]=y.clone(),!0;{let E=T[_];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return T[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function p(y){let T=y.uniforms,_=0,E=16;for(let x=0,S=T.length;x<S;x++){let Y=Array.isArray(T[x])?T[x]:[T[x]];for(let b=0,A=Y.length;b<A;b++){let D=Y[b],C=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(T[x])||Array.isArray(D.value),O=_;for(let B=0,G=C.length;B<G;B++){let I=C[B],V=v(I,P),st=_%E,N=st%V.boundary,et=st+N;_+=N,et!==0&&E-et<V.storage&&(_+=E-et),B===0&&(O=_),_+=V.storage}let X=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new X((_-O)/Float32Array.BYTES_PER_ELEMENT),D.__offset=O}}let w=_%E;return w>0&&(_+=E-w),y.__size=_,y.__cache={},this}function v(y,T){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Ee("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let T=y.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:l,dispose:g}}var fb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),as=null;function db(){return as===null&&(as=new si(fb,16,16,Ys,Vi),as.name="DFG_LUT",as.minFilter=xn,as.magFilter=xn,as.wrapS=Qi,as.wrapT=Qi,as.generateMipmaps=!1,as.needsUpdate=!0),as}var fh=class{constructor(t={}){let{canvas:e=cp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=pi}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=d,m=new Set([Rc,Ac,Tc]),g=new Set([pi,Gi,yo,yr,Mc,wc]),y=new Uint32Array(4),T=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,x=[],S=[],Y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1,D=null,C=null,P=null,O=null;this._outputColorSpace=ue;let X=0,B=0,G=null,I=-1,V=null,st=new je,N=new je,et=null,k=new ie(0),J=0,z=e.width,it=e.height,rt=1,pt=null,xt=null,_t=new je(0,0,z,it),Rt=new je(0,0,z,it),ut=!1,H=new Fs,F=new $l,L=!1,U=!1,j=new Ne,Q=new lt,tt=new je,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function ft(){return G===null?rt:1}let $=n;function Xt(W,bt){return e.getContext(W,bt)}let Gt,Vt,kt,te,jt,fe,R,M,ot,K,q,ct,dt,at,ht,Tt,qt,nt,yt,vt,Nt,Ft,$t;try{let W={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),$===null){let bt="webgl2";if($=Xt(bt,W),$===null)throw Xt(bt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(W){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),we("WebGLRenderer: "+W.message),W}function Kt(){Gt=new wy($),Gt.init(),Nt=new ob($,Gt),Vt=new dy($,Gt,t,Nt),kt=new sb($,Gt),Vt.reversedDepthBuffer&&f&&kt.buffers.depth.setReversed(!0),C=$.createFramebuffer(),P=$.createFramebuffer(),O=$.createFramebuffer(),te=new Ay($),jt=new Wv,fe=new rb($,Gt,kt,jt,Vt,Nt,te),R=new My(b),M=new Tx($),Ft=new uy($,M),ot=new Ey($,M,te,Ft),K=new Cy($,ot,M,Ft,te),nt=new Ry($,Vt,fe),ht=new py(jt),q=new Vv(b,R,Gt,Vt,Ft,ht),ct=new hb(b,jt),dt=new qv,at=new Jv(Gt),qt=new hy(b,R,kt,K,p,a),Tt=new ib(b,K,Vt),$t=new ub($,te,Vt,kt),yt=new fy($,Gt,te),vt=new Ty($,Gt,te),te.programs=q.programs,b.capabilities=Vt,b.extensions=Gt,b.properties=jt,b.renderLists=dt,b.shadowMap=Tt,b.state=kt,b.info=te}v!==pi&&(Y=new Iy(v,e.width,e.height,l,s,r));let Ot=new xf(b,$);this.xr=Ot,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let W=Gt.get("WEBGL_lose_context");W&&W.loseContext()},this.forceContextRestore=function(){let W=Gt.get("WEBGL_lose_context");W&&W.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(W){W===void 0||W===rt||(rt=W,this.setSize(z,it,!1))},this.getSize=function(W){return W.set(z,it)},this.setSize=function(W,bt,zt=!0){if(Ot.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}z=W,it=bt,e.width=Math.floor(W*rt),e.height=Math.floor(bt*rt),zt===!0&&(e.style.width=W+"px",e.style.height=bt+"px"),Y!==null&&Y.setSize(e.width,e.height),this.setViewport(0,0,W,bt)},this.getDrawingBufferSize=function(W){return W.set(z*rt,it*rt).floor()},this.setDrawingBufferSize=function(W,bt,zt){z=W,it=bt,rt=zt,e.width=Math.floor(W*zt),e.height=Math.floor(bt*zt),Y!==null&&Y.setSize(e.width,e.height),this.setViewport(0,0,W,bt)},this.setEffects=function(W){if(v===pi){we("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(W){for(let bt=0;bt<W.length;bt++)if(W[bt].isOutputPass===!0){Ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Y.setEffects(W||[])},this.getCurrentViewport=function(W){return W.copy(st)},this.getViewport=function(W){return W.copy(_t)},this.setViewport=function(W,bt,zt,It){W.isVector4?_t.set(W.x,W.y,W.z,W.w):_t.set(W,bt,zt,It),kt.viewport(st.copy(_t).multiplyScalar(ft()).round())},this.getScissor=function(W){return W.copy(Rt)},this.setScissor=function(W,bt,zt,It){W.isVector4?Rt.set(W.x,W.y,W.z,W.w):Rt.set(W,bt,zt,It),kt.scissor(N.copy(Rt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(W){kt.setScissorTest(ut=W)},this.setOpaqueSort=function(W){pt=W},this.setTransparentSort=function(W){xt=W},this.getClearColor=function(W){return W.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(W=!0,bt=!0,zt=!0){let It=0;if(W){let Dt=!1;if(G!==null){let ee=G.texture.format;Dt=m.has(ee)}if(Dt){let ee=G.texture.type,le=g.has(ee),ne=qt.getClearColor(),re=qt.getClearAlpha(),_e=ne.r,be=ne.g,ke=ne.b;le?(y[0]=_e,y[1]=be,y[2]=ke,y[3]=re,$.clearBufferuiv($.COLOR,0,y)):(T[0]=_e,T[1]=be,T[2]=ke,T[3]=re,$.clearBufferiv($.COLOR,0,T))}else It|=$.COLOR_BUFFER_BIT}bt&&(It|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),zt&&(It|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),It!==0&&$.clear(It)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(W){W.setRenderer(this),D=W},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),Y!==null&&Y.dispose(),qt.dispose(),dt.dispose(),at.dispose(),fe.dispose(),jt.dispose(),R.dispose(),K.dispose(),ot.dispose(),Ft.dispose(),$t.dispose(),q.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",ui),Ot.removeEventListener("sessionend",Ao),Zi.stop()};function Pt(W){W.preventDefault(),Qo("WebGLRenderer: Context Lost."),A=!0}function Ct(){Qo("WebGLRenderer: Context Restored."),A=!1;let W=te.autoReset,bt=Tt.enabled,zt=Tt.autoUpdate,It=Tt.needsUpdate,Dt=Tt.type;Kt(),te.autoReset=W,Tt.enabled=bt,Tt.autoUpdate=zt,Tt.needsUpdate=It,Tt.type=Dt}function Ht(W){we("WebGLRenderer: A WebGL context could not be created. Reason: ",W.statusMessage)}function Bt(W){let bt=W.target;bt.removeEventListener("dispose",Bt),ce(bt)}function ce(W){Qt(W),jt.remove(W)}function Qt(W){let bt=jt.get(W).programs;bt!==void 0&&(bt.forEach(function(zt){q.releaseProgram(zt)}),(W.isShaderMaterial||W.isNodeMaterial)&&q.releaseShaderCache(W))}this.renderBufferDirect=function(W,bt,zt,It,Dt,ee){bt===null&&(bt=mt);let le=Dt.isMesh&&Dt.matrixWorld.determinantAffine()<0,ne=zh(W,bt,zt,It,Dt);kt.setMaterial(It,le);let re=zt.index,_e=1;if(It.wireframe===!0){if(re=ot.getWireframeAttribute(zt),re===void 0)return;_e=2}let be=zt.drawRange,ke=zt.attributes.position,ge=be.start*_e,ze=(be.start+be.count)*_e;ee!==null&&(ge=Math.max(ge,ee.start*_e),ze=Math.min(ze,(ee.start+ee.count)*_e)),re!==null?(ge=Math.max(ge,0),ze=Math.min(ze,re.count)):ke!=null&&(ge=Math.max(ge,0),ze=Math.min(ze,ke.count));let pn=ze-ge;if(pn<0||pn===1/0)return;Ft.setup(Dt,It,ne,zt,re);let on,nn=yt;if(re!==null&&(on=M.get(re),nn=vt,nn.setIndex(on)),Dt.isMesh)It.wireframe===!0?(kt.setLineWidth(It.wireframeLinewidth*ft()),nn.setMode($.LINES)):nn.setMode($.TRIANGLES);else if(Dt.isLine){let Bn=It.linewidth;Bn===void 0&&(Bn=1),kt.setLineWidth(Bn*ft()),Dt.isLineSegments?nn.setMode($.LINES):Dt.isLineLoop?nn.setMode($.LINE_LOOP):nn.setMode($.LINE_STRIP)}else Dt.isPoints?nn.setMode($.POINTS):Dt.isSprite&&nn.setMode($.TRIANGLES);if(Dt.isBatchedMesh)if(Gt.get("WEBGL_multi_draw"))nn.renderMultiDraw(Dt._multiDrawStarts,Dt._multiDrawCounts,Dt._multiDrawCount);else{let Bn=Dt._multiDrawStarts,de=Dt._multiDrawCounts,Hn=Dt._multiDrawCount,We=re?M.get(re).bytesPerElement:1,ds=jt.get(It).currentProgram.getUniforms();for(let Cn=0;Cn<Hn;Cn++)ds.setValue($,"_gl_DrawID",Cn),nn.render(Bn[Cn]/We,de[Cn])}else if(Dt.isInstancedMesh)nn.renderInstances(ge,pn,Dt.count);else if(zt.isInstancedBufferGeometry){let Bn=zt._maxInstanceCount!==void 0?zt._maxInstanceCount:1/0,de=Math.min(zt.instanceCount,Bn);nn.renderInstances(ge,pn,de)}else nn.render(ge,pn)};function en(W,bt,zt,It){D!==null&&W.isNodeMaterial&&D.setObject(It,W),L===!0&&ht.setState(W,zt,!1),W.transparent===!0&&W.side===Ae&&W.forceSinglePass===!1?(W.side=Gn,W.needsUpdate=!0,ir(W,bt,It),W.side=Xs,W.needsUpdate=!0,ir(W,bt,It),W.side=Ae):ir(W,bt,It)}this.compile=function(W,bt,zt=null){zt===null&&(zt=W),D!==null&&D.renderStart(W,bt,zt),w=at.get(zt),w.init(bt),S.push(w),zt.traverseVisible(function(Dt){Dt.isLight&&Dt.layers.test(bt.layers)&&(w.pushLight(Dt),Dt.castShadow&&w.pushShadow(Dt))}),W!==zt&&W.traverseVisible(function(Dt){Dt.isLight&&Dt.layers.test(bt.layers)&&(w.pushLight(Dt),Dt.castShadow&&w.pushShadow(Dt))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),U=this.localClippingEnabled,L=ht.init(this.clippingPlanes,U),L===!0&&ht.setGlobalState(this.clippingPlanes,bt),D!==null&&Tt.render(w.state.shadowsArray,zt,bt);let It=new Set;return W.traverse(function(Dt){if(!(Dt.isMesh||Dt.isPoints||Dt.isLine||Dt.isSprite))return;let ee=Dt.material;if(ee)if(Array.isArray(ee))for(let le=0;le<ee.length;le++){let ne=ee[le];en(ne,zt,bt,Dt),It.add(ne)}else en(ee,zt,bt,Dt),It.add(ee)}),w=S.pop(),D!==null&&D.renderEnd(),It},this.compileAsync=function(W,bt,zt=null){let It=this.compile(W,bt,zt);return new Promise(Dt=>{function ee(){if(It.forEach(function(le){let re=jt.get(le).currentProgram;(re===void 0||re.isReady())&&It.delete(le)}),It.size===0){Dt(W);return}setTimeout(ee,10)}Gt.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Rn=null;function Di(W){Rn&&Rn(W)}function ui(){Zi.stop()}function Ao(){Zi.start()}let Zi=new Vp;Zi.setAnimationLoop(Di),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(W){Rn=W,Ot.setAnimationLoop(W),W===null?Zi.stop():Zi.start()},Ot.addEventListener("sessionstart",ui),Ot.addEventListener("sessionend",Ao),this.render=function(W,bt){if(bt!==void 0&&bt.isCamera!==!0){we("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;D!==null&&D.renderStart(W,bt);let zt=Ot.enabled===!0&&Ot.isPresenting===!0,It=Y!==null&&(G===null||zt)&&Y.begin(b,G);if(W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),bt.parent===null&&bt.matrixWorldAutoUpdate===!0&&bt.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(Y===null||Y.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(bt),bt=Ot.getCamera()),W.isScene===!0&&W.onBeforeRender(b,W,bt,G),w=at.get(W,S.length),w.init(bt),w.state.textureUnits=fe.getTextureUnits(),S.push(w),j.multiplyMatrices(bt.projectionMatrix,bt.matrixWorldInverse),bt.isArrayCamera?F.setFromArrayCamera(bt):H.setFromProjectionMatrix(j,Ai,bt.reversedDepth),U=this.localClippingEnabled,L=ht.init(this.clippingPlanes,U),E=dt.get(W,x.length),E.init(),x.push(E),this.info.render.frame++,Ot.enabled===!0&&Ot.isPresenting===!0){let le=b.xr.getDepthSensingMesh();le!==null&&Ls(le,bt,-1/0,b.sortObjects)}Ls(W,bt,0,b.sortObjects),E.finish(),D!==null&&D.updateLights(w.state.lightsArray),b.sortObjects===!0&&E.sort(pt,xt),wt=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,wt&&qt.addToRenderList(E,W),this.info.autoReset===!0&&this.info.reset(),L===!0&&ht.beginShadows();let Dt=w.state.shadowsArray;if(Tt.render(Dt,W,bt),L===!0&&ht.endShadows(),(It&&Y.hasRenderPass())===!1){let le=E.opaque,ne=E.transmissive;if(w.setupLights(),bt.isArrayCamera){let re=bt.cameras;if(ne.length>0)for(let _e=0,be=re.length;_e<be;_e++){let ke=re[_e];qa(le,ne,W,ke)}wt&&qt.render(W);for(let _e=0,be=re.length;_e<be;_e++){let ke=re[_e];Ar(E,W,ke,ke.viewport)}}else ne.length>0&&qa(le,ne,W,bt),wt&&qt.render(W),Ar(E,W,bt)}G!==null&&B===0&&(fe.updateMultisampleRenderTarget(G),fe.updateRenderTargetMipmap(G)),It&&Y.end(b),W.isScene===!0&&W.onAfterRender(b,W,bt),Ft.resetDefaultState(),I=-1,V=null,S.pop(),S.length>0?(w=S[S.length-1],fe.setTextureUnits(w.state.textureUnits),L===!0&&ht.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,D!==null&&D.renderEnd()};function Ls(W,bt,zt,It){if(W.visible===!1)return;if(W.layers.test(bt.layers)){if(W.isGroup)zt=W.renderOrder;else if(W.isLOD)W.autoUpdate===!0&&W.update(bt);else if(W.isLight)w.pushLight(W),W.castShadow&&w.pushShadow(W);else if(W.isSprite){let le=bt.isArrayCamera?F:H;if(!W.frustumCulled||W.intersectsFrustum(le)){It&&tt.setFromMatrixPosition(W.matrixWorld).applyMatrix4(j);let ne=K.update(W),re=W.material;re.visible&&E.push(W,ne,re,zt,tt.z,null,bt)}}else if(W.isMesh||W.isLine||W.isPoints){let le=bt.isArrayCamera?F:H;if(!W.frustumCulled||W.intersectsFrustum(le)){let ne=K.update(W),re=W.material;if(It&&(W.boundingSphere!==void 0?(W.boundingSphere===null&&W.computeBoundingSphere(),tt.copy(W.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),tt.copy(ne.boundingSphere.center)),tt.applyMatrix4(W.matrixWorld).applyMatrix4(j)),Array.isArray(re)){let _e=ne.groups;for(let be=0,ke=_e.length;be<ke;be++){let ge=_e[be],ze=re[ge.materialIndex];ze&&ze.visible&&E.push(W,ne,ze,zt,tt.z,ge,bt)}}else re.visible&&E.push(W,ne,re,zt,tt.z,null,bt)}}}let ee=W.children;for(let le=0,ne=ee.length;le<ne;le++)Ls(ee[le],bt,zt,It)}function Ar(W,bt,zt,It){let{opaque:Dt,transmissive:ee,transparent:le}=W;w.setupLightsView(zt),L===!0&&ht.setGlobalState(b.clippingPlanes,zt),It&&kt.viewport(st.copy(It)),Dt.length>0&&nr(Dt,bt,zt),ee.length>0&&nr(ee,bt,zt),le.length>0&&nr(le,bt,zt),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function qa(W,bt,zt,It){if((zt.isScene===!0?zt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[It.id]===void 0){let ge=Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[It.id]=new Si(1,1,{generateMipmaps:!0,type:ge?Vi:pi,minFilter:_r,samples:Math.max(4,Vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}let ee=w.state.transmissionRenderTarget[It.id],le=It.viewport||st;ee.setSize(le.z*b.transmissionResolutionScale,le.w*b.transmissionResolutionScale);let ne=b.getRenderTarget(),re=b.getActiveCubeFace(),_e=b.getActiveMipmapLevel();b.setRenderTarget(ee),b.getClearColor(k),J=b.getClearAlpha(),J<1&&b.setClearColor(16777215,.5),b.clear(),wt&&qt.render(zt);let be=b.toneMapping;b.toneMapping=rs;let ke=It.viewport;if(It.viewport!==void 0&&(It.viewport=void 0),w.setupLightsView(It),L===!0&&ht.setGlobalState(b.clippingPlanes,It),nr(W,zt,It),fe.updateMultisampleRenderTarget(ee),fe.updateRenderTargetMipmap(ee),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let ze=0,pn=bt.length;ze<pn;ze++){let on=bt[ze],{object:nn,geometry:Bn,material:de,group:Hn}=on;if(de.side===Ae&&nn.layers.test(It.layers)){let We=de.side;de.side=Gn,de.needsUpdate=!0,Ro(nn,zt,It,Bn,de,Hn),de.side=We,de.needsUpdate=!0,ge=!0}}ge===!0&&(fe.updateMultisampleRenderTarget(ee),fe.updateRenderTargetMipmap(ee))}b.setRenderTarget(ne,re,_e),b.setClearColor(k,J),ke!==void 0&&(It.viewport=ke),b.toneMapping=be}function nr(W,bt,zt){let It=bt.isScene===!0?bt.overrideMaterial:null;for(let Dt=0,ee=W.length;Dt<ee;Dt++){let le=W[Dt],{object:ne,geometry:re,group:_e}=le,be=le.material;be.allowOverride===!0&&It!==null&&(be=It),ne.layers.test(zt.layers)&&Ro(ne,bt,zt,re,be,_e)}}function Ro(W,bt,zt,It,Dt,ee){D!==null&&Dt.isNodeMaterial&&D.setObject(W,Dt),W.onBeforeRender(b,bt,zt,It,Dt,ee),W.modelViewMatrix.multiplyMatrices(zt.matrixWorldInverse,W.matrixWorld),W.normalMatrix.getNormalMatrix(W.modelViewMatrix),Dt.onBeforeRender(b,bt,zt,It,W,ee),Dt.transparent===!0&&Dt.side===Ae&&Dt.forceSinglePass===!1?(Dt.side=Gn,Dt.needsUpdate=!0,b.renderBufferDirect(zt,bt,It,Dt,W,ee),Dt.side=Xs,Dt.needsUpdate=!0,b.renderBufferDirect(zt,bt,It,Dt,W,ee),Dt.side=Ae):b.renderBufferDirect(zt,bt,It,Dt,W,ee),W.onAfterRender(b,bt,zt,It,Dt,ee)}function Co(W){let bt=0;for(let zt of W)zt.texture!==null&&bt++;return bt}function ir(W,bt,zt){bt.isScene!==!0&&(bt=mt);let It=jt.get(W),Dt=w.state.lights,ee=w.state.shadowsArray,le=Dt.state.version,ne=q.getParameters(W,Dt.state,ee,bt,zt,w.state.lightProbeGridArray),re=q.getProgramCacheKey(ne),_e=It.programs;It.environment=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?bt.environment:null,It.fog=bt.fog;let be=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap;It.envMap=R.get(W.envMap||It.environment,be),It.envMapRotation=It.environment!==null&&W.envMap===null?bt.environmentRotation:W.envMapRotation,_e===void 0&&(W.addEventListener("dispose",Bt),_e=new Map,It.programs=_e,It.programVariants=new Map);let ke=_e.get(re);if(ke!==void 0){if(It.currentProgram===ke&&It.lightsStateVersion===le)return Io(W,ne),ke}else ne.uniforms=q.getUniforms(W),D!==null&&W.isNodeMaterial&&D.build(W,zt,ne),W.onBeforeCompile(ne,b),ke=q.acquireProgram(ne,re),_e.set(re,ke),It.uniforms=ne.uniforms;let ge=It.uniforms;return(!W.isShaderMaterial&&!W.isRawShaderMaterial||W.clipping===!0)&&(ge.clippingPlanes=ht.uniform),Io(W,ne),It.needsLights=vn(W),It.lightsStateVersion=le,It.needsLights&&(ge.ambientLightColor.value=Dt.state.ambient,ge.sunLights.value=Dt.state.sun,ge.sunLightShadows.value=Dt.state.sunShadow,ge.directionalLights.value=Dt.state.directional,ge.directionalLightShadows.value=Dt.state.directionalShadow,ge.spotLights.value=Dt.state.spot,ge.spotLightShadows.value=Dt.state.spotShadow,ge.rectAreaLights.value=Dt.state.rectArea,ge.ltc_1.value=Dt.state.rectAreaLTC1,ge.ltc_2.value=Dt.state.rectAreaLTC2,ge.pointLights.value=Dt.state.point,ge.pointLightShadows.value=Dt.state.pointShadow,ge.hemisphereLights.value=Dt.state.hemi,ge.sunShadowMatrix.value=Dt.state.sunShadowMatrix,ge.sunShadowCascade.value=Dt.state.sunShadowCascade,ge.directionalShadowMatrix.value=Dt.state.directionalShadowMatrix,ge.spotLightMatrix.value=Dt.state.spotLightMatrix,ge.spotLightMap.value=Dt.state.spotLightMap,ge.pointShadowMatrix.value=Dt.state.pointShadowMatrix),It.numLightProbeGrids=Co(w.state.lightProbeGridArray),It.currentProgram=ke,It.uniformsList=null,ke}function Po(W,bt,zt,It,Dt){let ee=jt.get(W),le=ee.currentProgram.id+","+It+","+Dt,ne=ee.programVariants.get(le);return ne===void 0?(ne=ir(W,bt,zt),ee.programVariants.set(le,ne)):(ee.currentProgram=ne,ee.uniformsList=null,ee.outputColorSpace=It,ee.toneMapping=Dt),ne}function Ya(W){if(W.uniformsList===null){let bt=W.currentProgram.getUniforms();W.uniformsList=vo.seqWithValue(bt.seq,W.uniforms)}return W.uniformsList}function Io(W,bt){let zt=jt.get(W);zt.outputColorSpace=bt.outputColorSpace,zt.batching=bt.batching,zt.batchingColor=bt.batchingColor,zt.instancing=bt.instancing,zt.instancingColor=bt.instancingColor,zt.instancingMorph=bt.instancingMorph,zt.skinning=bt.skinning,zt.morphTargets=bt.morphTargets,zt.morphNormals=bt.morphNormals,zt.morphColors=bt.morphColors,zt.morphTargetsCount=bt.morphTargetsCount,zt.numClippingPlanes=bt.numClippingPlanes,zt.numIntersection=bt.numClipIntersection,zt.vertexAlphas=bt.vertexAlphas,zt.vertexTangents=bt.vertexTangents,zt.toneMapping=bt.toneMapping}function zh(W,bt,zt,It,Dt){bt.isScene!==!0&&(bt=mt),fe.resetTextureUnits();let ee=bt.fog,le=It.isMeshStandardMaterial||It.isMeshLambertMaterial||It.isMeshPhongMaterial?bt.environment:null,ne=G===null?b.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Xe.workingColorSpace,re=It.isMeshStandardMaterial||It.isMeshLambertMaterial&&!It.envMap||It.isMeshPhongMaterial&&!It.envMap,_e=R.get(It.envMap||le,re),be=It.vertexColors===!0&&!!zt.attributes.color&&zt.attributes.color.itemSize===4,ke=!!zt.attributes.tangent&&(!!It.normalMap||It.anisotropy>0),ge=!!zt.morphAttributes.position,ze=!!zt.morphAttributes.normal,pn=!!zt.morphAttributes.color,on=rs;It.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(on=b.toneMapping);let nn=zt.morphAttributes.position||zt.morphAttributes.normal||zt.morphAttributes.color,Bn=nn!==void 0?nn.length:0,de=jt.get(It),Hn=w.state.lights;if(L===!0&&(U===!0||W!==V)){let Mt=W===V&&It.id===I;ht.setState(It,W,Mt)}let We=!1,ds=!1;It.version===de.__version?de.needsLights&&de.lightsStateVersion!==Hn.state.version||Dt.isBatchedMesh&&de.batching===!1||!Dt.isBatchedMesh&&de.batching===!0||Dt.isBatchedMesh&&de.batchingColor===!0&&Dt._colorsTexture===null||Dt.isBatchedMesh&&de.batchingColor===!1&&Dt._colorsTexture!==null||Dt.isInstancedMesh&&de.instancing===!1||!Dt.isInstancedMesh&&de.instancing===!0||Dt.isSkinnedMesh&&de.skinning===!1||!Dt.isSkinnedMesh&&de.skinning===!0||Dt.isInstancedMesh&&de.instancingColor===!0&&Dt.instanceColor===null||Dt.isInstancedMesh&&de.instancingColor===!1&&Dt.instanceColor!==null||Dt.isInstancedMesh&&de.instancingMorph===!0&&Dt.morphTexture===null||Dt.isInstancedMesh&&de.instancingMorph===!1&&Dt.morphTexture!==null||de.envMap!==_e||It.fog===!0&&de.fog!==ee||de.numClippingPlanes!==void 0&&(de.numClippingPlanes!==ht.numPlanes||de.numIntersection!==ht.numIntersection)||de.vertexAlphas!==be||de.vertexTangents!==ke||de.morphTargets!==ge||de.morphNormals!==ze||de.morphColors!==pn||de.morphTargetsCount!==Bn||de.numLightProbeGrids!==Co(w.state.lightProbeGridArray)?We=!0:(de.outputColorSpace!==ne||de.toneMapping!==on)&&(ds=!0):(We=!0,de.__version=It.version);let Cn=de.currentProgram;(We===!0||ds===!0)&&(Cn=ds===!0?Po(It,bt,Dt,ne,on):ir(It,bt,Dt),D&&It.isNodeMaterial&&D.onUpdateProgram(It,Cn,de));let sr=!1,yi=!1,ji=!1,Z=Cn.getUniforms(),gt=de.uniforms;if(kt.useProgram(Cn.program)&&(sr=!0,yi=!0,ji=!0),It.id!==I&&(I=It.id,yi=!0),sr||V!==W){kt.buffers.depth.getReversed()&&W.reversedDepth!==!0&&(W._reversedDepth=!0,W.updateProjectionMatrix()),Z.setValue($,"projectionMatrix",W.projectionMatrix),Z.setValue($,"viewMatrix",W.matrixWorldInverse);let At=Z.map.cameraPosition;At!==void 0&&At.setValue($,Q.setFromMatrixPosition(W.matrixWorld)),Vt.logarithmicDepthBuffer&&Z.setValue($,"logDepthBufFC",2/(Math.log(W.far+1)/Math.LN2)),(It.isMeshPhongMaterial||It.isMeshToonMaterial||It.isMeshLambertMaterial||It.isMeshBasicMaterial||It.isMeshStandardMaterial||It.isShaderMaterial)&&Z.setValue($,"isOrthographic",W.isOrthographicCamera===!0),V!==W&&(V=W,yi=!0,ji=!0)}if(de.needsLights&&(Hn.state.sunShadowMap.length>0&&Z.setValue($,"sunShadowMap",Hn.state.sunShadowMap,fe),Hn.state.directionalShadowMap.length>0&&Z.setValue($,"directionalShadowMap",Hn.state.directionalShadowMap,fe),Hn.state.spotShadowMap.length>0&&Z.setValue($,"spotShadowMap",Hn.state.spotShadowMap,fe),Hn.state.pointShadowMap.length>0&&Z.setValue($,"pointShadowMap",Hn.state.pointShadowMap,fe)),Dt.isSkinnedMesh){Z.setOptional($,Dt,"bindMatrix"),Z.setOptional($,Dt,"bindMatrixInverse");let Mt=Dt.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),Z.setValue($,"boneTexture",Mt.boneTexture,fe))}Dt.isBatchedMesh&&(Z.setOptional($,Dt,"batchingTexture"),Z.setValue($,"batchingTexture",Dt._matricesTexture,fe),Z.setOptional($,Dt,"batchingIdTexture"),Z.setValue($,"batchingIdTexture",Dt._indirectTexture,fe),Z.setOptional($,Dt,"batchingColorTexture"),Dt._colorsTexture!==null&&Z.setValue($,"batchingColorTexture",Dt._colorsTexture,fe));let Et=zt.morphAttributes;if((Et.position!==void 0||Et.normal!==void 0||Et.color!==void 0)&&nt.update(Dt,zt,Cn),(yi||de.receiveShadow!==Dt.receiveShadow)&&(de.receiveShadow=Dt.receiveShadow,Z.setValue($,"receiveShadow",Dt.receiveShadow)),(It.isMeshStandardMaterial||It.isMeshLambertMaterial||It.isMeshPhongMaterial)&&It.envMap===null&&bt.environment!==null&&(gt.envMapIntensity.value=bt.environmentIntensity),gt.dfgLUT!==void 0&&(gt.dfgLUT.value=db()),yi){if(Z.setValue($,"toneMappingExposure",b.toneMappingExposure),de.needsLights&&$a(gt,ji),ee&&It.fog===!0&&ct.refreshFogUniforms(gt,ee),ct.refreshMaterialUniforms(gt,It,rt,it,w.state.transmissionRenderTarget[W.id]),de.needsLights&&de.numLightProbeGrids>0){let Mt=_,At=0;for(let St of w.state.lightProbeGridArray)St.texture!==null&&(Mt.textures[At]=St.texture,Mt.min[At]=St.boundingBox.min,Mt.max[At]=St.boundingBox.max,Mt.resolution[At]=St.resolution,Mt.intensity[At]=St.intensity,At++);for(let St in Mt)Mt[St].length=At;gt.probesSH.value=Mt.textures,gt.probesMin.value=Mt.min,gt.probesMax.value=Mt.max,gt.probesResolution.value=Mt.resolution,gt.probesIntensity.value=Mt.intensity}vo.upload($,Ya(de),gt,fe)}if(It.isShaderMaterial&&It.uniformsNeedUpdate===!0&&(vo.upload($,Ya(de),gt,fe),It.uniformsNeedUpdate=!1),It.isSpriteMaterial&&Z.setValue($,"center",Dt.center),Z.setValue($,"modelViewMatrix",Dt.modelViewMatrix),Z.setValue($,"normalMatrix",Dt.normalMatrix),Z.setValue($,"modelMatrix",Dt.matrixWorld),It.uniformsGroups!==void 0){let Mt=It.uniformsGroups;for(let At=0,St=Mt.length;At<St;At++){let Wt=Mt[At];$t.update(Wt,Cn),$t.bind(Wt,Cn)}}return Cn}function $a(W,bt){W.ambientLightColor.needsUpdate=bt,W.sunLights.needsUpdate=bt,W.sunLightShadows.needsUpdate=bt,W.directionalLights.needsUpdate=bt,W.directionalLightShadows.needsUpdate=bt,W.pointLights.needsUpdate=bt,W.pointLightShadows.needsUpdate=bt,W.spotLights.needsUpdate=bt,W.spotLightShadows.needsUpdate=bt,W.rectAreaLights.needsUpdate=bt,W.hemisphereLights.needsUpdate=bt}function vn(W){return W.isMeshLambertMaterial||W.isMeshToonMaterial||W.isMeshPhongMaterial||W.isMeshStandardMaterial||W.isShadowMaterial||W.isShaderMaterial&&W.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(W,bt,zt){let It=jt.get(W);It.__autoAllocateDepthBuffer=W.resolveDepthBuffer===!1,It.__autoAllocateDepthBuffer===!1&&(It.__useRenderToTexture=!1),jt.get(W.texture).__webglTexture=bt,jt.get(W.depthTexture).__webglTexture=It.__autoAllocateDepthBuffer?void 0:zt,It.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(W,bt){let zt=jt.get(W);zt.__webglFramebuffer=bt,zt.__useDefaultFramebuffer=bt===void 0},this.setRenderTarget=function(W,bt=0,zt=0){G=W,X=bt,B=zt;let It=null,Dt=!1,ee=!1;if(W){let ne=jt.get(W);if(ne.__useDefaultFramebuffer!==void 0){kt.bindFramebuffer($.FRAMEBUFFER,ne.__webglFramebuffer),st.copy(W.viewport),N.copy(W.scissor),et=W.scissorTest,kt.viewport(st),kt.scissor(N),kt.setScissorTest(et),I=-1;return}else if(ne.__webglFramebuffer===void 0)fe.setupRenderTarget(W);else if(ne.__hasExternalTextures)fe.rebindTextures(W,jt.get(W.texture).__webglTexture,jt.get(W.depthTexture).__webglTexture);else if(W.depthBuffer){let be=W.depthTexture;if(ne.__boundDepthTexture!==be){if(be!==null&&jt.has(be)&&(W.width!==be.image.width||W.height!==be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(W)}}let re=W.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(ee=!0);let _e=jt.get(W).__webglFramebuffer;W.isWebGLCubeRenderTarget?(Array.isArray(_e[bt])?It=_e[bt][zt]:It=_e[bt],Dt=!0):W.samples>0&&fe.useMultisampledRTT(W)===!1?It=jt.get(W).__webglMultisampledFramebuffer:Array.isArray(_e)?It=_e[zt]:It=_e,st.copy(W.viewport),N.copy(W.scissor),et=W.scissorTest}else st.copy(_t).multiplyScalar(rt).round(),N.copy(Rt).multiplyScalar(rt).round(),et=ut;if(zt!==0&&(It=C),kt.bindFramebuffer($.FRAMEBUFFER,It)&&kt.drawBuffers(W,It),kt.viewport(st),kt.scissor(N),kt.setScissorTest(et),Dt){let ne=jt.get(W.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne.__webglTexture,zt)}else if(ee){let ne=bt;for(let re=0;re<W.textures.length;re++){let _e=jt.get(W.textures[re]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+re,_e.__webglTexture,zt,ne)}}else if(W!==null&&zt!==0){let ne=jt.get(W.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,ne.__webglTexture,zt)}I=-1};function Lo(W){let bt=jt.get(W);return(bt.__readFormat!==W.format||bt.__readType!==W.type)&&(bt.__readFormat=W.format,bt.__readType=W.type,bt.__formatReadable=Vt.textureFormatReadable(W.format),bt.__typeReadable=Vt.textureTypeReadable(W.type)),bt}this.readRenderTargetPixels=function(W,bt,zt,It,Dt,ee,le,ne=0){if(!(W&&W.isWebGLRenderTarget)){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let re=jt.get(W).__webglFramebuffer;if(W.isWebGLCubeRenderTarget&&le!==void 0&&(re=re[le]),Array.isArray(re)&&(re=re[0]),re){let _e=kt.getBoundFramebuffer($.READ_FRAMEBUFFER);kt.bindFramebuffer($.READ_FRAMEBUFFER,re);try{let be=W.textures[ne],ke=be.format,ge=be.type;W.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+ne);let ze=Lo(be);if(ze.__formatReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}bt>=0&&bt<=W.width-It&&zt>=0&&zt<=W.height-Dt&&$.readPixels(bt,zt,It,Dt,Nt.convert(ke),Nt.convert(ge),ee)}finally{kt.bindFramebuffer($.READ_FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(W,bt,zt,It,Dt,ee,le,ne=0){if(!(W&&W.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let re=jt.get(W).__webglFramebuffer;if(W.isWebGLCubeRenderTarget&&le!==void 0&&(re=re[le]),Array.isArray(re)&&(re=re[0]),re)if(bt>=0&&bt<=W.width-It&&zt>=0&&zt<=W.height-Dt){let _e=kt.getBoundFramebuffer($.READ_FRAMEBUFFER);kt.bindFramebuffer($.READ_FRAMEBUFFER,re);let be=W.textures[ne],ke=be.format,ge=be.type;W.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+ne);let ze=Lo(be);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pn=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,pn),$.bufferData($.PIXEL_PACK_BUFFER,ee.byteLength,$.STREAM_READ),$.readPixels(bt,zt,It,Dt,Nt.convert(ke),Nt.convert(ge),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null),kt.bindFramebuffer($.READ_FRAMEBUFFER,_e);let on=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await up($,on,4),$.bindBuffer($.PIXEL_PACK_BUFFER,pn),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,ee),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(pn),$.deleteSync(on),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(W,bt=null,zt=0){let It=Math.pow(2,-zt),Dt=Math.floor(W.image.width*It),ee=Math.floor(W.image.height*It),le=bt!==null?bt.x:0,ne=bt!==null?bt.y:0;fe.setTexture2D(W,0),kt.activeTexture($.TEXTURE0),$.copyTexSubImage2D($.TEXTURE_2D,zt,0,0,le,ne,Dt,ee),kt.unbindTexture()},this.copyTextureToTexture=function(W,bt,zt=null,It=null,Dt=0,ee=0){let le,ne,re,_e,be,ke,ge,ze,pn,on=W.isCompressedTexture?W.mipmaps[ee]:W.image;if(zt!==null)le=zt.max.x-zt.min.x,ne=zt.max.y-zt.min.y,re=zt.isBox3?zt.max.z-zt.min.z:1,_e=zt.min.x,be=zt.min.y,ke=zt.isBox3?zt.min.z:0;else{let Z=Math.pow(2,-Dt);le=Math.floor(W.width*Z),ne=Math.floor(W.height*Z),W.isDataArrayTexture?re=on.depth:W.isData3DTexture?re=Math.floor(on.depth*Z):re=1,_e=0,be=0,ke=0}It!==null?(ge=It.x,ze=It.y,pn=It.z):(ge=0,ze=0,pn=0);let nn=Nt.convert(bt.format),Bn=Nt.convert(bt.type),de;bt.isData3DTexture?(fe.setTexture3D(bt,0),de=$.TEXTURE_3D):bt.isDataArrayTexture||bt.isCompressedArrayTexture?(fe.setTexture2DArray(bt,0),de=$.TEXTURE_2D_ARRAY):(fe.setTexture2D(bt,0),de=$.TEXTURE_2D),kt.activeTexture($.TEXTURE0),kt.pixelStorei($.UNPACK_FLIP_Y_WEBGL,bt.flipY),kt.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,bt.premultiplyAlpha),kt.pixelStorei($.UNPACK_ALIGNMENT,bt.unpackAlignment);let Hn=kt.getParameter($.UNPACK_ROW_LENGTH),We=kt.getParameter($.UNPACK_IMAGE_HEIGHT),ds=kt.getParameter($.UNPACK_SKIP_PIXELS),Cn=kt.getParameter($.UNPACK_SKIP_ROWS),sr=kt.getParameter($.UNPACK_SKIP_IMAGES);kt.pixelStorei($.UNPACK_ROW_LENGTH,on.width),kt.pixelStorei($.UNPACK_IMAGE_HEIGHT,on.height),kt.pixelStorei($.UNPACK_SKIP_PIXELS,_e),kt.pixelStorei($.UNPACK_SKIP_ROWS,be),kt.pixelStorei($.UNPACK_SKIP_IMAGES,ke);let yi=W.isDataArrayTexture||W.isData3DTexture,ji=bt.isDataArrayTexture||bt.isData3DTexture;if(W.isDepthTexture){let Z=jt.get(W),gt=jt.get(bt),Et=jt.get(Z.__renderTarget),Mt=jt.get(gt.__renderTarget);kt.bindFramebuffer($.READ_FRAMEBUFFER,Et.__webglFramebuffer),kt.bindFramebuffer($.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let At=0;At<re;At++)yi&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,jt.get(W).__webglTexture,Dt,ke+At),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,jt.get(bt).__webglTexture,ee,pn+At)),$.blitFramebuffer(_e,be,_e+le,be+ne,ge,ze,ge+le,ze+ne,$.DEPTH_BUFFER_BIT,$.NEAREST);kt.bindFramebuffer($.READ_FRAMEBUFFER,null),kt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(Dt!==0||W.isRenderTargetTexture||jt.has(W)){let Z=jt.get(W),gt=jt.get(bt);kt.bindFramebuffer($.READ_FRAMEBUFFER,P),kt.bindFramebuffer($.DRAW_FRAMEBUFFER,O);for(let Et=0;Et<re;Et++)yi?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Z.__webglTexture,Dt,ke+Et):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Z.__webglTexture,Dt),ji?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,gt.__webglTexture,ee,pn+Et):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,gt.__webglTexture,ee),Dt!==0?$.blitFramebuffer(_e,be,_e+le,be+ne,ge,ze,ge+le,ze+ne,$.COLOR_BUFFER_BIT,$.NEAREST):ji?$.copyTexSubImage3D(de,ee,ge,ze,pn+Et,_e,be,le,ne):$.copyTexSubImage2D(de,ee,ge,ze,_e,be,le,ne);kt.bindFramebuffer($.READ_FRAMEBUFFER,null),kt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else ji?W.isDataTexture||W.isData3DTexture?$.texSubImage3D(de,ee,ge,ze,pn,le,ne,re,nn,Bn,on.data):bt.isCompressedArrayTexture?$.compressedTexSubImage3D(de,ee,ge,ze,pn,on.width,on.height,re,nn,on.data):$.texSubImage3D(de,ee,ge,ze,pn,le,ne,re,nn,Bn,on):W.isDataTexture?$.texSubImage2D($.TEXTURE_2D,ee,ge,ze,le,ne,nn,Bn,on.data):W.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,ee,ge,ze,on.width,on.height,nn,on.data):$.texSubImage2D($.TEXTURE_2D,ee,ge,ze,le,ne,nn,Bn,on);kt.pixelStorei($.UNPACK_ROW_LENGTH,Hn),kt.pixelStorei($.UNPACK_IMAGE_HEIGHT,We),kt.pixelStorei($.UNPACK_SKIP_PIXELS,ds),kt.pixelStorei($.UNPACK_SKIP_ROWS,Cn),kt.pixelStorei($.UNPACK_SKIP_IMAGES,sr),ee===0&&bt.generateMipmaps===!0&&bt.mipmapsAutoUpdate===!0&&$.generateMipmap(de),kt.unbindTexture()},this.initRenderTarget=function(W){jt.get(W).__webglFramebuffer===void 0&&fe.setupRenderTarget(W)},this.initTexture=function(W){W.isCubeTexture?fe.setTextureCube(W,0):W.isData3DTexture?fe.setTexture3D(W,0):W.isDataArrayTexture||W.isCompressedArrayTexture?fe.setTexture2DArray(W,0):fe.setTexture2D(W,0),kt.unbindTexture()},this.resetState=function(){X=0,B=0,G=null,kt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xe._getUnpackColorSpace()}};var tm={type:"change"},yf={type:"start"},nm={type:"end"},mh=new vs,em=new ni,pb=Math.cos(70*En.DEG2RAD),Dn=new lt,mi=2*Math.PI,Ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_f=1e-6,gh=class extends wa{constructor(t,e=null){super(t,e),this.state=Ke.NONE,this.target=new lt,this.cursor=new lt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vs.ROTATE,MIDDLE:Vs.DOLLY,RIGHT:Vs.PAN},this.touches={ONE:Ws.ROTATE,TWO:Ws.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new lt,this._lastQuaternion=new ii,this._lastTargetPosition=new lt,this._quat=new ii().setFromUnitVectors(t.up,new lt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Gs,this._sphericalDelta=new Gs,this._scale=1,this._panOffset=new lt,this._rotateStart=new Ut,this._rotateEnd=new Ut,this._rotateDelta=new Ut,this._panStart=new Ut,this._panEnd=new Ut,this._panDelta=new Ut,this._dollyStart=new Ut,this._dollyEnd=new Ut,this._dollyDelta=new Ut,this._dollyDirection=new lt,this._mouse=new Ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gb.bind(this),this._onPointerDown=mb.bind(this),this._onPointerUp=xb.bind(this),this._onContextMenu=wb.bind(this),this._onMouseWheel=vb.bind(this),this._onKeyDown=bb.bind(this),this._onTouchStart=Sb.bind(this),this._onTouchMove=Mb.bind(this),this._onMouseDown=_b.bind(this),this._onMouseMove=yb.bind(this),this._interceptControlDown=Eb.bind(this),this._interceptControlUp=Tb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ke.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(tm),this.update(),this.state=Ke.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Dn.copy(e).sub(this.target),Dn.applyQuaternion(this._quat),this._spherical.setFromVector3(Dn),this.autoRotate&&this.state===Ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=mi:n>Math.PI&&(n-=mi),s<-Math.PI?s+=mi:s>Math.PI&&(s-=mi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Dn.setFromSpherical(this._spherical),Dn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let l=Dn.length();o=this._clampDistance(l*this._scale);let a=l-o;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),r=!!a}else if(this.object.isOrthographicCamera){let l=new lt(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=a!==this.object.zoom;let c=new lt(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),o=Dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(mh.origin.copy(this.object.position),mh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(mh.direction))<pb?this.object.lookAt(this.target):(em.setFromNormalAndCoplanarPoint(this.object.up,this.target),mh.intersectPlane(em,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>_f||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_f||this._lastTargetPosition.distanceToSquared(this.target)>_f?(this.dispatchEvent(tm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?mi/60*this.autoRotateSpeed*t:mi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Dn.setFromMatrixColumn(e,0),Dn.multiplyScalar(-t),this._panOffset.add(Dn)}_panUp(t,e){this.screenSpacePanning===!0?Dn.setFromMatrixColumn(e,1):(Dn.setFromMatrixColumn(e,0),Dn.crossVectors(this.object.up,Dn)),Dn.multiplyScalar(t),this._panOffset.add(Dn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Dn.copy(s).sub(this.target);let r=Dn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,l=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mi*this._rotateDelta.x/e.clientHeight),this._rotateUp(mi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mi*this._rotateDelta.x/e.clientHeight),this._rotateUp(mi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(o,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function mb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function gb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function xb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(nm),this.state=Ke.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function _b(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ke.DOLLY;break;case Vs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ke.ROTATE}break;case Vs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ke.PAN}break;default:this.state=Ke.NONE}this.state!==Ke.NONE&&this.dispatchEvent(yf)}function yb(i){switch(this.state){case Ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function vb(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ke.NONE||(i.preventDefault(),this.dispatchEvent(yf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(nm))}function bb(i){this.enabled!==!1&&this._handleKeyDown(i)}function Sb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ws.ROTATE:if(this.enableRotate===!1){this.state=Ke.NONE;break}this._handleTouchStartRotate(i),this.state=Ke.TOUCH_ROTATE;break;case Ws.PAN:if(this.enablePan===!1){this.state=Ke.NONE;break}this._handleTouchStartPan(i),this.state=Ke.TOUCH_PAN;break;default:this.state=Ke.NONE}break;case 2:switch(this.touches.TWO){case Ws.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ke.TOUCH_DOLLY_PAN;break;case Ws.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ke.TOUCH_DOLLY_ROTATE;break;default:this.state=Ke.NONE}break;default:this.state=Ke.NONE}this.state!==Ke.NONE&&this.dispatchEvent(yf)}function Mb(i){switch(this._trackPointer(i),this.state){case Ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ke.NONE}}function wb(i){this.enabled!==!1&&i.preventDefault()}function Eb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Tb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Re={w:1316,d:944},$s=-28,Nn=205,_h=260,yh=[[0,0,1316,32],[0,0,32,944],[1284,0,1316,944],[0,912,383.5,944],[351,862,383.5,944],[351,862,965.5,894],[932.5,862,965.5,944],[932.5,912,1316,944],[217,32,227,402],[217,364.5,227,552],[32,211.5,217,221.5],[557,32,567,364.5],[867,32,877,364.5],[217,364.5,877,392],[32,552,965.5,579],[351,579,361.5,912],[607.5,579,617.5,862],[804,579,814,862],[814,715.5,965.5,725],[954.5,552,965.5,862],[556,579,607.5,616]],br=[[217,37,227,117],[217,402,227,492],[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579],[698,552,798.5,579],[814,552,903.5,579],[607.5,767,617.5,857],[804,730,814,800],[698.5,862,798,894]],Sr=[{id:"wejsciowe",hinge:[792.5,862],closed:[-1,0],swing:[0,-1],w:88.5,exterior:!0},{id:"kotlownia",hinge:[617.5,852],closed:[0,-1],swing:[1,0],w:80,glass:0},{id:"wiatrolap",hinge:[704,552],closed:[1,0],swing:[0,-1],w:89,glass:0},{id:"wc",hinge:[899,552],closed:[-1,0],swing:[0,-1],w:80.5,glass:2},{id:"pokoj_pd",hinge:[345.5,579],closed:[-1,0],swing:[0,1],w:80,glass:5},{id:"sypialnia",hinge:[266,364.5],closed:[1,0],swing:[0,-1],w:80,glass:5},{id:"pokoj_pn",hinge:[783,364.5],closed:[-1,0],swing:[0,-1],w:80,glass:5},{id:"garderoba",hinge:[227,42],closed:[0,1],swing:[1,0],w:70,glass:5},{id:"lazienka",hinge:[227,406.5],closed:[0,1],swing:[1,0],w:80,glass:2}],Zs={id:"spizarnia",x:800,y0:726,y1:804,travel:72,open:.25,glass:5},Wn=[{id:"sypialnia",rect:[297,0,437,32],z0:0,z1:230,outer:"n",depth:19,sashes:["sypialnia_l","sypialnia_p"]},{id:"pokoj_pn",rect:[637,0,777,32],z0:90,z1:230,outer:"n",depth:19,sashes:["pokoj_pn_l","pokoj_pn_p"]},{id:"salon",rect:[946,0,1215,32],z0:0,z1:230,outer:"n",depth:16,sashes:["salon",null],psk:!0},{id:"jadalnia",rect:[1284,426.5,1316,517],z0:0,z1:230,outer:"e",depth:19,sashes:["jadalnia"]},{id:"lazienka",rect:[0,301,32,421],z0:160,z1:230,outer:"w",depth:19,sashes:["lazienka"]},{id:"pokoj_pd",rect:[121.5,912,261.5,944],z0:90,z1:230,outer:"s",depth:19,sashes:["pokoj_pd_l","pokoj_pd_p"]},{id:"kotlownia",rect:[452.5,862,542.5,894],z0:90,z1:210,outer:"s",depth:19,sashes:["kotlownia"]},{id:"kuchnia",rect:[1054,912,1194,944],z0:93,z1:230,outer:"s",depth:19,sashes:["kuchnia_l","kuchnia_p"]}],Pi=[{id:"garderoba",name:"Garderoba",floor:"panel",rect:[32,32,217,211.5],view:125,progi:[[217,37,227,117]]},{id:"lazienka",name:"Łazienka",floor:"jasny",rect:[32,221.5,217,552],label:[168,520],progi:[[217,402,227,492]]},{id:"sypialnia",name:"Sypialnia",floor:"panel",rect:[227,32,557,364.5],label:[318,335]},{id:"pokoj_pn",name:"Pokój",floor:"panel",rect:[567,32,867,364.5],label:[622,341]},{id:"salon",name:"Salon",floor:"gres",rect:[877,32,1284,364.5]},{id:"jadalnia",name:"Jadalnia",floor:"gres",rect:[877,364.5,1284,579],poly:[[877,364.5],[1284,364.5],[1284,579],[965.5,579],[965.5,552],[877,552]]},{id:"kuchnia",name:"Kuchnia",floor:"gres",rect:[965.5,579,1284,912],view:180},{id:"przedpokoj",name:"Przedpokój",floor:"gres",rect:[227,392,877,552],progi:[[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579]]},{id:"pokoj_pd",name:"Pokój",floor:"panel",rect:[32,579,351,912],label:[292,700]},{id:"kotlownia",name:"Kotłownia",floor:"beton",rect:[361.5,579,607.5,862]},{id:"wiatrolap",name:"Wiatrołap",floor:"marmur",rect:[617.5,579,804,862],label:[718,752],progi:[[698,552,798.5,579],[607.5,767,617.5,857]]},{id:"wc",name:"WC",floor:"bialy",rect:[814,579,954.5,715.5],label:[848,594],progi:[[814,552,903.5,579]]},{id:"spizarnia",name:"Spiżarnia",floor:"marmur",rect:[814,725,954.5,862],view:-125,progi:[[804,730,814,800]]}],sm=[{room:"wc",n:"s",at:579,span:[814,954.5],joint:879.5,door:[814,903.5]},{room:"wc",n:"n",at:715.5,span:[814,954.5],joint:889},{room:"wc",n:"e",at:814,span:[579,715.5],joint:640.5},{room:"wc",n:"w",at:954.5,span:[579,715.5],joint:640.5}],Fa={room:"wc",rect:[936.5,579.4,954.1,667],h:120},gi={room:[814,579,954.5,715.5],toilet:{wall:936.5,y:635,len:52,width:36,top:43},flush:{w:24,h:17,z:102},vanity:{rect:[825,677.5,873,715.1],bottom:30,top:86},shelf:{rect:[920,687,951,713],h:78,trays:[10,38,66]},mirror:{x:851,z:171,r:24,hook:221,wall:715.5},plafon:{x:884,y:647,r:15},wallArt:{y:637,z:172,w:26,h:28}},Jn={room:[227,32,557,364.5],walls:[{n:"s",at:32,span:[227,557],color:10984902,open:[297,437,230]},{n:"n",at:364.5,span:[227,557],color:10984902,open:[261.5,351]},{n:"e",at:227,span:[32,364.5],color:10984902,open:[37,117]},{n:"w",at:557,span:[32,364.5],color:10984902}],bed:{y:212,w:180,len:200,head:6},stand:{w:45,d:38,h:42},stands:[[336,1],[88,-1]],chest:{y0:146,y1:282,d:40,h:86},tv:{w:110,h:63},rug:[274,150,338,290],curtains:{rod:[250,492],z:244,panels:[[256,312],[424,486]]},picture:{x:462,z:165,w:23,h:31},switches:[[362,378],[388,396]],chandelier:{x:392,y:198,canopy:19,power2:25,power1:14,adapt:.02,pendants:{sypialnia_2:[[-11,8,82],[12,5,52]],sypialnia_1:[[0,-12,68]]}}},$e={room:[567,32,867,364.5],walls:[{n:"s",at:32,span:[567,867],color:10263714,open:[637,777,230,90]},{n:"n",at:364.5,span:[567,867],color:12826296,open:[698,788]},{n:"e",at:567,span:[32,364.5],color:12826296},{n:"w",at:867,span:[32,364.5],color:10263714}],sofa:[568.5,112,656,312],desk:{rect:[646,45,786,107],h:74},chair:{x:712,y:126},wardrobe:{rect:[815,34,865.5,124],h:185},trolley:{rect:[832,129,864,161],h:80},chest:{rect:[821,167,865.5,281],h:85},shelf:{rect:[826,284,865.5,362],h:130},rug:[680,158,768,312],tables:{x:724,ys:[193,239],a:45,h:42},blind:{rod:[617,797],z:246,span:[626,788],bottom:160},clock:{y:228,z:185,r:18},poster:{y:216,z:200,w:34,h:46},tiles:{x:605,z:180,a:15,cells:[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3]],power:7},switches:[[655,663],[672,680]],lamp:{x:717,y:198,r:21,top:235,bottom:197,power:34,adapt:.012}},tn={room:[32,579,351,912],walls:[{n:"s",at:579,span:[32,351],color:10726056,open:[261.5,351]},{n:"n",at:912,span:[32,351],color:10726056,open:[121.5,261.5,230,90]},{n:"e",at:32,span:[579,912],color:10726056},{n:"w",at:351,span:[579,912],color:2763056}],corner:{x:122,y:674,d:38,h:194},shelves:[[674.5,730],[821,876]],chest:{y0:730.5,y1:820.5,h:119.5},depth:37,tv:{w:85,h:56},desk:{rect:[122.5,581,241,657],h:72},chair:{x:193,y:678},posters:{xs:[156,188,220],z:168.3,w:29,h:40},switches:[[204,212],[227,235]],sofa:[242,766,350,911],graffiti:{y:826.5,z:160,w:100,h:70},rug:{x:172.5,y:830,r:51},table:{x:173,y:832,a:41,h:45},basket:{x:50,y:893},blind:{rod:[98,285],z:246,span:[110,273],bottom:160},strip:{x:349,y:910,power:9},lamp:{x:191.5,y:745,z:215,power:26,adapt:.012}},Un={room:[32,221.5,217,552],walls:[{n:"s",at:221.5,span:[32,217],joint:37},{n:"e",at:32,span:[221.5,456],joint:251,open:[301,421,230,160]},{n:"e",at:32,span:[456,552],joint:462,dark:!0},{n:"n",at:552,span:[32,128],joint:38,dark:!0},{n:"n",at:552,span:[128,217],joint:128},{n:"w",at:217,span:[221.5,552],joint:312,open:[402,492]}],band:120,bath:{rect:[33,222.5,208,297],h:57},mixer:{x:128,shower:104,z:86},vanity:{rect:[170,303,216.5,391],bottom:33,top:78},mirror:{y:352,z:155,w:72,h:50},switches:[[299,307],[307.4,315.4]],cistern:{rect:[32.5,328,53,388],h:108},toilet:{y:358,len:53,width:37,top:43},paper:{x:62,y:397},rack:{rect:[34,410,66,444],h:80},shower:{rect:[33,462,123,551],h:5,glass:195,column:76},rug:[92,316,150,416],pendants:[[128,292],[128,470]],lamp:{x:128,y:384,z:200,power:30,adapt:.022}},ai={room:[617.5,579,804,862],walls:[{n:"s",at:579,span:[617.5,804],color:8365499,open:[698,798.5]},{n:"n",at:862,span:[617.5,804],color:8365499,open:[698.5,798]},{n:"e",at:617.5,span:[579,862],color:8365499,open:[767,857]},{n:"w",at:804,span:[579,862],color:8365499,open:[730,800]}],cabinet:{rect:[618.5,581,656,627],h:206,split:166},bench:{y1:731,h:46,panel:204,rail:[160,177]},vase:{x:634,y:744},mats:{leaves:[710,584,788,626],entrance:[704,803,784,857]},charms:[[684,168],[658,163]],switches:[667,691],keys:{y0:818,y1:846,z:152},plafon:{x:711,y:712,r:21,power:32,adapt:.022}},Ba={room:[32,32,217,211.5],walls:[{n:"s",at:32,span:[32,217],color:11775655},{n:"n",at:211.5,span:[32,217],color:11775655},{n:"e",at:32,span:[32,211.5],color:11775655},{n:"w",at:217,span:[32,211.5],color:11775655,open:[37,117]}],facing:{rect:[32.5,33,91,133],h:201},left:{rect:[32.5,153,133,211],h:201},lamp:{x:146,y:104,z:203,power:26,adapt:.02}},vh={walls:[{n:"s",at:725,span:[814,954.5],color:10724776},{n:"n",at:862,span:[814,954.5],color:10724776},{n:"e",at:814,span:[725,862],color:10724776,open:[726,804]},{n:"w",at:954.5,span:[725,862],color:10724776}],racks:[{rect:[913,726.5,953,816.5],h:180,shelves:5,side:2},{rect:[863,820.5,953,860.5],h:180,shelves:5,side:3}],lamp:{x:884.25,y:793.5,power:1.05}},Mo=13026241,ln={room:[877,32,1284,364.5],walls:[{n:"s",at:32,span:[877,1284],color:8368560,open:[946,1215,230]},{n:"e",at:877,span:[32,392],color:8368560},{n:"w",at:1284,span:[32,426.5],color:Mo}],tv:{y:180,z:130,w:145,h:83},cabinet:{y0:72,y1:292,d:42,z0:8,h:40,splits:[[156,163],[218,225]]},speakers:[[879,295,914,321],[879,45.5,914,71.5]],aquarium:{rect:[880,326,915,361],h:84,tank:38},curtains:{rod:[890,1272],z:245,panels:[[899,948],[1213,1262]]},sofa:{x0:1078,x1:1282,y0:46,y1:300,d:98},table:{x:1124,y:204,w:80,l:80,h:42},rug:{x:1124,y:204,r:50},clock:{y:186,z:172,r:40},ac:{y0:246,y1:346,z0:214,z1:244},strip:{x:1279,y:37,h:200,power:6},under:{power:4},tree:{x:1010,y:92,r:50,h:165},moose:[[932,61],[949,73]],gift:{x:938,y:104,w:21,h:21},bauble:{x:1e3,y:176,r:27},lamp:{x:1080,y:205,z:230,power:36,adapt:.008}},cs={walls:[{n:"w",at:1284,span:[426.5,579],color:Mo,open:[426.5,517,230]},{n:"e",at:965.5,span:[552,579],color:Mo},{n:"n",at:552,span:[877,965.5],color:10003376,open:[877,903.5]}],table:{x:1196,y:471.75,l:160,w:80,h:76},chairs:[1157,1235],seat:48,plant:{x:1196,y:471.75,r:21,h:27,leaves:22,blooms:1},floorPlant:{x:1200,y:624,r:42,h:82,leaves:34,blooms:4},pendants:{step:32,z:186,power2:.62,power1:.31}},rn={room:[965.5,579,1284,912],walls:[{n:"w",at:1284,span:[579,912],color:Mo},{n:"e",at:965.5,span:[579,912],color:Mo},{n:"n",at:912,span:[965.5,1284],color:Mo,open:[1054,1194,230,93]}],depth:58,top:94.5,thick:3.8,plinth:10,drawers:[41.7,73.8],upper:{z0:151.4,z1:223.4,mid:189,depth:37},towerH:224.7,south:{filler:4,doors:[43.5,34.5,34.5,44.5,36.5]},east:{tower:[689.5,750],hob:[789,849],uppers:[750,789,849,911.5]},west:{end:689.5,split:789,sink:[974.6,795.2,1018.6,857.2],bowl:[978,798.5,1015,835.5],tap:[981.2,840.6],uppers:[689.5,737,788,849,911.5]},display:{rect:[1244,654.5,1283.5,689.3],h:222},fridge:{at:[966.5,594.8,686],h:179,d:69,split:645.3},tops:{airfryer:{x:1086,y:892,turn:180},kettle:{x:1046,y:895,turn:180},coffee:{x:1256,y:883,turn:225},thermomix:{x:996,y:891,turn:135},soda:{x:979,y:867.5,turn:90}},blind:{rod:[1023,1225],z:244,span:[1045,1204],bottom:163},stars:[[1049,196],[1072,150],[1095,199],[1118,151],[1141,201],[1164,149],[1187,197],[1210,152]].map(([i,t],e)=>[i,t,e%2===1]),pendant:{x:1124.75,y:744,z:186,a:8,h:50,power:.85},spots:{xs:[1032,1124.75,1217],y:872,power:.42}},rm=["plakat_1","plakat_2","plakat_3","obraz","szalik","koszulka"],bh=["lustro_wc","sypialnia_2","sypialnia_1","panele_pn","pasek_pd","pasek_salon","pasek_rtv","choinka","domki","jadalnia_2","jadalnia_1","kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"],om=[[383.5,894,932.5,951,-2.5],[383.5,951,932.5,979,-16.5]],im=(([i,,t])=>(i+t)/2)(Wn.find(i=>i.id==="salon").rect),Vn={x:[im-200,im+200],depth:400,top:$s+14,board:14,gap:.5,thick:2.5},vf=Array.from({length:Math.floor(Vn.depth/(Vn.board+Vn.gap))},(i,t)=>{let e=-Vn.gap-t*(Vn.board+Vn.gap);return[e-Vn.board,e]}),za={x:[383.5,932.5],levels:[[894,952,0,-14,4],[952,981,-14,$s,2]],skirting:8},li={over:60,soffit:_h,fascia:297,pitch:30,chimney:[551,575,613,620],chimneyTop:596},Mn={x0:383.5,x1:932.5,y:894},xh=(i,t,e)=>Array.from({length:e},(n,s)=>i+(t-i)*s/(e-1)),Mr=(()=>{let i=li.over/2,t=xh(-i,Re.w+i,4),e=-i,n=Re.d+i,s=Re.d/2;return[[t[0],n],[t[1],n],[t[2],n],[t[3],n],[t[3],s],[t[3],e],[t[2],e],[t[1],e],[t[0],e],[t[0],s]].map(([r,o],l)=>({n:l+1,x:r,y:o,group:[0,3,5,8].includes(l)?"halogen_rogi":"halogen_srodki"}))})(),am=(()=>{let t=Re.d+15,e=Mn.y+15,n=Mn.x1-15,s=Mn.x0+15;return[...xh(Re.w+15,n,9).map(r=>({x:r,y:t})),...xh(n,s,12).map(r=>({x:r,y:e})),...xh(s,-15,9).map(r=>({x:r,y:t}))]})(),Sh=(()=>{let i=[29,33,25,34,38,25,33,27,39,32,40,32,26,23,40,31,28,38,33,25,39,34],t=li.over+3,e=[[-t,-t],[Re.w+t,-t],[Re.w+t,Re.d+t],[-t,Re.d+t]],n=[];return e.forEach(([s,r],o)=>{let[l,a]=e[(o+1)%4],c=Math.round(Math.hypot(l-s,a-r)/20);for(let h=0;h<c;h++)n.push({x:s+(l-s)*h/c,y:r+(a-r)*h/c,len:i[n.length%i.length]})}),n})(),Xi=[{id:"taras",x:916,y:0,dir:-1,top:230},{id:"taras",x:1245,y:0,dir:-1,top:230},{id:"kinkiet_sypialnia",x:267,y:0,dir:-1,top:230},{id:"kinkiety_wejscie",x:668.5,y:894,dir:1,top:230},{id:"kinkiety_wejscie",x:828,y:894,dir:1,top:230}],ka=["halogen_rogi","halogen_srodki","led_front","sople","taras","kinkiet_sypialnia","kinkiety_wejscie"],Mh=["wc","garderoba","salon","jadalnia","kuchnia","sypialnia","pokoj_pn","pokoj_pd","lazienka","wiatrolap","spizarnia"];{let i=(n,s)=>{for(let[r,o]of s){if(!Pe[n].includes(r))throw new Error(`Inna wersja three: ${n}`);Pe[n]=Pe[n].replaceAll(r,o)}},t="varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];",e=[["vPointShadowCoord[ i ]","( pointShadowMatrix[ i ] * vPointShadowWorld )"]];i("shadowmap_pars_vertex",[[t,"varying vec4 vPointShadowWorld;"]]),i("shadowmap_vertex",[["vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;","vPointShadowWorld = shadowWorldPosition;"]]),i("shadowmap_pars_fragment",[[t,`varying vec4 vPointShadowWorld;
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];`]]),i("lights_fragment_begin",e),i("shadowmask_pars_fragment",e)}function kn(i,t,e,n){let s=new ba(16777215,0,1100,.45);return s.position.set(t,e,n),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{near:10,far:1100}),s.shadow.bias=-1e-4,s.shadow.normalBias=1,s.shadow.radius=3,s.shadow.autoUpdate=!1,s.visible=!1,i.add(s),{tint(r,o){s.color.setRGB(...r.map(l=>l/255),ue),s.intensity=o},refresh(){s.shadow.needsUpdate=!0},set(r,o,l){s.visible=r,s.color.setRGB(...o.map(a=>a/255),ue),s.intensity=l,s.shadow.needsUpdate=!0}}}function wh(i){let t;return e=>{t??=[...new Set(i())].map(n=>[n,n.color.clone()]);for(let[n,s]of t)n.color.copy(s).multiplyScalar(e)}}var bf=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Pn(n);return s.colorSpace=ue,s.anisotropy=8,s};function lm({add:i,box:t,rod:e,mat:n}){let s=17,r=()=>(s=s*16807%2147483647)/2147483647,o=n(1776413,{roughness:.5}),l=n(13214546,{roughness:.3,metalness:.4}),a=(b,A,D,C,P,O,X)=>i(new Ce(b,A,D,28),C,P,O+D/2,X),c=(b,A,D,C,P,O=1,X=1,B=1)=>i(new Te(b,24,16).scale(O,X,B),A,D,C,P),h=(b,A,D,C,[P,O],X,B,G)=>{let I=[];for(let st=0;st<C;st++){let N=r()*Math.PI*2,et=P+r()*(O-P),k=X*(.2+r()*.8),J=-Math.sin(N),z=Math.cos(N),it=rt=>[b+Math.cos(N)*(1+k*rt*rt),A+et*(rt-.18*rt*rt*k/X),D+Math.sin(N)*(1+k*rt*rt)];for(let rt=0;rt<5;rt++){let pt=it(rt/5),xt=it((rt+1)/5),_t=B*(1-rt/5),Rt=B*(1-(rt+1)/5),ut=[pt[0]-J*_t,pt[1],pt[2]-z*_t],H=[pt[0]+J*_t,pt[1],pt[2]+z*_t],F=[xt[0]+J*Rt,xt[1],xt[2]+z*Rt],L=[xt[0]-J*Rt,xt[1],xt[2]-z*Rt];I.push(...ut,...H,...F,...ut,...F,...L)}}let V=new Be;V.setAttribute("position",new he(I,3)),V.computeVertexNormals(),i(V,G)},u=n(5073724,{side:Ae}),f=n(3360570,{side:Ae}),[d,p,v,m]=gi.shelf.rect,[g,y,T]=gi.shelf.trays.map(b=>b+1),_=(p+m)/2;{let b=v-11;a(6,5,12,o,b,T,_),h(b,T+11,_,70,[38,72],13,.45,u);for(let[A,D,C]of[[7,-8,74],[-10,-4,70]])e([b,T+11,_],[b+A,T+C-8,_+D],.25,n(12167288)),c(2.4,n(15128244,{roughness:1}),b+A*1.08,T+C,_+D*1.08,1,3.6,1)}{let b=d+7.5;a(3.6,3.6,9,n(10119989,{roughness:.5}),b,T,_-3),a(3.9,3.9,12,n(14674154,{transparent:!0,opacity:.35,roughness:.1,depthWrite:!1}),b,T,_-3).castShadow=!1,a(2.6,2.6,2,n(12159573),b,T+12,_-3)}t([d+5,p+3,v-5,m-3],y,y+.8,n(5600636,{roughness:1})),a(4.6,3.8,7,o,(d+v)/2,y+.8,_),h((d+v)/2,y+7.5,_,26,[6,10],5,.8,f);{let b=d+9,A=_-5;a(3.2,2.8,5,o,b,g,A),e([b,g+5,A],[b+1,g+13,A],.3,u);for(let[D,C,P]of[[0,13,0],[-3,11,1],[3.5,12,-1],[1,16,1]])c(2.3,n(14256796,{roughness:.9}),b+D,g+C,A+P,1,.7,1),c(.8,n(11026268),b+D,g+C+1,A+P)}{let b=v-9,A=_+3;a(3.6,3.6,.6,o,b,g,A),i(new an(3.9,.3,8,40).rotateX(Math.PI/2),n(6253170,{roughness:.3}),b,g+1,A),c(5,n(3422011,{roughness:1}),b,g+4.9,A,1,.9,1)}{let{rect:[b,,A,D],top:C}=gi.vanity,P=(b+A)/2+12,O=D-5,X=new oe({roughness:.3,map:bf(256,256,(B,G,I)=>{B.fillStyle="#19181a",B.fillRect(0,0,G,I);for(let V=0;V<7;V++){let st=r()*G,N=r()*I;B.beginPath(),B.moveTo(st,N);for(let et=0;et<6;et++)B.lineTo(st+=(r()-.3)*50,N+=(r()-.4)*50);B.strokeStyle=V%3?"#b98f45":"#d8d2c8",B.lineWidth=1.5+r()*2.5,B.stroke()}})});a(3.4,3.4,13,X,P,C,O),a(1.4,1.4,2,l,P,C+13,O),a(.5,.5,3,l,P,C+15,O),e([P,C+18,O+1],[P,C+17.6,O-4],.6,l)}let[E,w,x]=Fa.rect,S=Fa.h,Y=(E+x)/2;{let b=w+11;a(6.2,6.2,9,l,Y,S,b),a(6.5,6.5,2,l,Y,S+8,b);let A=S+10;t([Y-3,b-3,Y+3,b+3],A+.4,A+3.5,n(12618302,{roughness:.4})),t([Y-3.4,b-3.4,Y+3.4,b+3.4],A,A+8.5,n(15199726,{transparent:!0,opacity:.4,roughness:.1,depthWrite:!1})).castShadow=!1,a(1.6,1.6,2.5,n(13225168,{roughness:.25,metalness:.35}),Y,A+8.5,b);for(let[D,C]of[[-3,-6],[2,-4],[3,1],[-2,4],[1,7]])e([Y,A+3,b],[Y+D,A+22,b+C],.22,n(12618318))}{let b=w+26,A=42,D=20,C=x-7,P=[[0,6],[3,9.5],[0,13],[31,13],[31,17],[A,9.5],[31,2],[31,6]],O=new ve(P.map(V=>new Ut(...V))),X=V=>V.rotateY(-Math.PI/2),B=n(12853279,{roughness:.5});i(X(new Oe(O,{depth:2,bevelEnabled:!1})),B,C,S,b),t([C-2,b+3,C,b+7],S,S+7,B),t([C-2,b+26,C,b+30],S,S+7,B);let G=new oe({transparent:!0,roughness:.6,depthWrite:!1,map:bf(840,400,V=>{V.textAlign="center",V.lineJoin="round",V.strokeStyle="#c4201f",V.fillStyle="#f4efe8",V.font="italic bold 170px Georgia, serif",V.lineWidth=34,V.strokeText("Santa",330,142),V.fillText("Santa",330,142),V.font="bold 84px Arial, sans-serif",V.fillText("Stop here!",350,228)})});i(X(new Ge(A,D)),G,C-2.15,S+D/2,b+A/2).castShadow=!1;let I=n(16447212,{roughness:.3});for(let[V,st]of[[5,6.7],[11,6.7],[17,6.7],[23,6.7],[29,6.7],[32.4,4.6],[35.6,7],[38.8,9.5],[35.6,12],[32.4,14.4]])c(.7,I,C-2.3,S+st,b+V)}{let{y:b,z:A,w:D,h:C}=gi.wallArt,P=gi.room[0]+.5,O=new oe({roughness:.8,map:bf(520,560,(G,I,V)=>{G.fillStyle="#27474a",G.fillRect(0,0,I,V),G.fillStyle="#d9bd8e",G.fillRect(10,10,I-20,V-20);let st=(k,J,z,it)=>{G.fillStyle=it;for(let rt of[0,Math.PI/4])G.save(),G.translate(k,J),G.rotate(rt),G.fillRect(-z,-z,2*z,2*z),G.restore()},N=46;for(let k=36;k<I-20;k+=N*.96)for(let J=36;J<V-20;J+=N*.97){if(k>80&&k<I-80&&J>80&&J<V-80)continue;let z=(Math.round(k/N)+Math.round(J/N))%2;st(k,J,13,z?"#1f5a60":"#8a6a45"),st(k,J,6,"#e7d1a8")}G.fillStyle="#e6cfa4",G.fillRect(74,74,I-148,V-148),G.strokeStyle="#9c7a4d",G.lineWidth=3,G.strokeRect(74,74,I-148,V-148);for(let k=130;k<V-100;k+=34)G.beginPath(),G.moveTo(78,k),G.lineTo(I-78,k),G.globalAlpha=.35,G.stroke(),G.globalAlpha=1;let et=I/2;G.beginPath(),G.moveTo(et-72,V-118),G.lineTo(et-72,250),G.arc(et,250,72,Math.PI,0),G.lineTo(et+72,V-118),G.closePath(),G.fillStyle="#b4c1c7",G.fill(),G.lineWidth=12,G.strokeStyle="#2c2a28",G.stroke(),G.fillStyle="#6b4c2c",G.font="bold 34px Georgia, serif",G.textAlign="center",G.fillText("TUNISIA",et,V-84)})}),X=G=>G*D/520,B=n(11571039);t([P,b-D/2,P+1.2,b+D/2],A-C/2,A+C/2,B),i(new Ge(D,C).rotateY(Math.PI/2),O,P+1.3,A,b).castShadow=!1,t([P+1.2,b-X(115),P+3.4,b+X(115)],A+C/2-X(150),A+C/2-X(112),n(3116966,{roughness:.6}));for(let[G,I]of[[-1,10119740],[1,2382430]]){let V=i(new De(.4,X(250),X(72)).translate(0,0,G*X(36)),n(I),P+1.6,A-X(52),b+G*X(76));V.rotation.y=G*1.05}}}var Ab=Array.from({length:13},(i,t)=>new ie().setHSL(t/12,1,.55)),Rb=.62,Cb=34;function cm({root:i,mat:t,wallHeight:e,ambient:n,surfaces:s=[]}){let r=new Map,o=(z,it)=>{let rt=t(z,it);return r.has(rt)||r.set(rt,rt.clone()),r.get(rt)},l=new Se;l.userData.tap=["surface","wc"],i.add(l);let a=(z,it,rt=0,pt=0,xt=0,_t=l)=>{let Rt=new He(z,it);return Rt.position.set(rt,pt,xt),Rt.castShadow=Rt.receiveShadow=!0,_t.add(Rt),Rt},c=([z,it,rt,pt],xt,_t,Rt,ut)=>a(new De(rt-z,_t-xt,pt-it),Rt,(z+rt)/2,(xt+_t)/2,(it+pt)/2,ut),h=([z,it,rt,pt],[xt,_t,Rt,ut],H,F,L)=>{let U=new ve([[z,-it],[rt,-it],[rt,-pt],[z,-pt]].map(j=>new Ut(...j)));return U.holes.push(new yn([[xt,-_t],[Rt,-_t],[Rt,-ut],[xt,-ut]].map(j=>new Ut(...j)))),a(new Oe(U,{depth:F-H,bevelEnabled:!1}).rotateX(-Math.PI/2),L,0,H)},u=(z,it,rt,pt,xt)=>{let _t=new lt(...z),Rt=new lt(...it),ut=a(new Ce(rt,rt,_t.distanceTo(Rt),12),pt,0,0,0,xt);return ut.position.copy(_t).add(Rt).multiplyScalar(.5),ut.quaternion.setFromUnitVectors(new lt(0,1,0),Rt.sub(_t).normalize()),ut},f=o(15987180,{roughness:.25}),d=o(13225168,{roughness:.25,metalness:.35}),p=o(1776413,{roughness:.5});{let{wall:z,y:it,len:rt,width:pt,top:xt}=gi.toilet,_t=[],Rt=rt*.45;_t.push([0,-pt*.46]);for(let tt=0;tt<=24;tt++){let mt=-Math.PI/2+Math.PI*tt/24;_t.push([Rt+Math.cos(mt)*(rt-Rt),Math.sin(mt)*pt/2])}_t.push([0,pt*.46]);let ut=[[8,.5,.45],[14,.62,.62],[24,.82,.85],[32,.95,.97],[xt-5,.97,.98]],H=_t.length,F=[],L=[];for(let[tt,mt,wt]of ut)for(let[ft,$]of _t)F.push(z-ft*mt,tt,it+$*wt);for(let tt=0;tt<ut.length-1;tt++)for(let mt=0;mt<H;mt++){let wt=tt*H+mt,ft=tt*H+(mt+1)%H;L.push(wt,ft,wt+H,ft,ft+H,wt+H)}for(let tt=1;tt<H-1;tt++)L.push(0,tt+1,tt);let U=new Be;U.setAttribute("position",new he(F,3)),U.setIndex(L),U.computeVertexNormals(),a(U,o(15987180,{roughness:.25,side:Ae}));let j=(tt,mt,wt)=>a(new Oe(new ve(_t.map(([ft,$])=>new Ut(z-1.5-ft*tt,-(it+$*tt)))),{depth:wt,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}).rotateX(-Math.PI/2),f,0,mt);j(.96,xt-4.4,1.2),j(.97,xt-1.6,1.4);let Q=gi.flush;c([z-1,it-Q.w/2,z,it+Q.w/2],Q.z-Q.h/2,Q.z+Q.h/2,d),c([z-1.5,it-Q.w/2+2,z-1,it+2.6],Q.z-Q.h/2+2,Q.z+Q.h/2-2,p),c([z-1.5,it+3.2,z-1,it+Q.w/2-2],Q.z-Q.h/2+2,Q.z+Q.h/2-2,p)}{let{rect:[z,it,rt,pt],bottom:xt,top:_t}=gi.vanity,Rt=(z+rt)/2,ut=[z+5,it+4.5,rt-5,pt-10],H=o(3420984,{roughness:.3});h([z+1,it+1,rt-1,pt],ut,xt,_t-4,H),h([z,it,rt,pt],ut,_t-4,_t,f);let F=new De(ut[2]-ut[0],11,ut[3]-ut[1]);a(F,o(15987180,{roughness:.25,side:Gn}),(ut[0]+ut[2])/2,_t-5.6,(ut[1]+ut[3])/2).castShadow=!1,a(new Ce(2.6,2.6,.8,24),d,Rt,_t-10.6,(ut[1]+ut[3])/2),c([z+1,it+.8,rt-1,it+1.1],_t-16.3,_t-15.7,p),u([Rt-8,_t-19,it-1],[Rt+8,_t-19,it-1],.6,d);for(let L of[-7,7])u([Rt+L,_t-19,it-1],[Rt+L,_t-19,it+1],.4,d);a(new Ce(2.2,2.4,9,20),d,Rt,_t+4.5,pt-5),u([Rt,_t+6,pt-5],[Rt,_t+5,pt-16],1.1,d),u([Rt,_t+9.5,pt-5],[Rt,_t+12,pt-11],.8,d)}{let{rect:[z,it,rt,pt],h:xt,trays:_t}=gi.shelf,Rt=o(13082472,{roughness:.6}),ut=1.8;for(let H of[z,rt-ut])c([H,it,H+ut,it+ut],0,xt-ut,Rt),c([H,pt-ut,H+ut,pt],0,xt-ut,Rt),c([H,it,H+ut,pt],xt-ut,xt,Rt);for(let H of _t){let F=[z+ut,it+1,rt-ut,pt-1];c(F,H,H+1,p),h(F,[F[0]+1,F[1]+1,F[2]-1,F[3]-1],H+1,H+6,p)}}let v=new Se;v.userData.tap=["lamp","lustro_wc"],v.userData.wall=[1,gi.mirror.wall],i.add(v);let{x:m,z:g,r:y,hook:T,wall:_}=gi.mirror,E=y-2.6,w=E-.7,x=2.4,S=5,Y=z=>z.rotateY(Math.PI);a(new Ce(y-.6,y-.6,x-.2,64).rotateX(Math.PI/2),p,m,g,_-x/2,v),a(Y(new Hi(E,96)),o(11846087,{roughness:.12}),m,g,_-x,v);let b=new ve().absarc(0,0,y,0,Math.PI*2);b.holes.push(new yn().absarc(0,0,E,0,Math.PI*2,!0)),a(new Oe(b,{depth:S-x+.2,bevelEnabled:!1,curveSegments:64}),p,m,g,_-S,v);let A=new Ce(w,E,S-x-.3,96,1,!0).rotateX(Math.PI/2);A.setAttribute("color",new he(new Float32Array(A.attributes.position.count*3).fill(1),3)),a(A,new sn({vertexColors:!0,toneMapped:!1,side:Ae}),m,g,_-(S+x)/2+.1,v).castShadow=!1;for(let z of[-1,1])u([m,T,_-1.5],[m+z*y*.86,g+y*.5,_-1.5],.6,p,v);a(new Ce(2.4,2.4,4,24).rotateX(Math.PI/2),p,m,T,_-2,v);let D=document.createElement("canvas");D.width=D.height=256;let C=D.getContext("2d"),P=new Pn(D);P.colorSpace=ue;let O=new He(Y(new Hi(w,96)),new sn({map:P,transparent:!0,depthWrite:!1,toneMapped:!1}));O.position.set(m,g,_-x-.15),v.add(O);let X=(z,it,rt=1)=>{let pt=it?[new ie().setRGB(...it.map(L=>L/255),ue)]:Ab,xt=L=>{let U=L*(pt.length-1),j=Math.min(Math.floor(U),Math.max(0,pt.length-2));return pt.length===1?pt[0]:pt[j].clone().lerp(pt[j+1],U-j)},_t=A.attributes.color,Rt=A.attributes.position,ut=new ie(14276562);for(let L=0;L<_t.count;L++){let U=z?xt((Math.atan2(Rt.getY(L),Rt.getX(L))/(2*Math.PI)+1)%1):ut;_t.setXYZ(L,U.r,U.g,U.b)}if(_t.needsUpdate=!0,O.visible=z,!z)return;C.globalCompositeOperation="source-over",C.clearRect(0,0,256,256);let H=C.createConicGradient(Math.PI,128,128);for(let L=0;L<=12;L++)H.addColorStop(L/12,`#${xt(L/12).getHexString()}`);C.fillStyle=H,C.fillRect(0,0,256,256),C.globalCompositeOperation="destination-in";let F=C.createRadialGradient(128,128,0,128,128,128);F.addColorStop(0,"rgba(0,0,0,.03)"),F.addColorStop(.55,"rgba(0,0,0,.12)"),F.addColorStop(.82,"rgba(0,0,0,.42)"),F.addColorStop(1,"rgba(0,0,0,1)"),C.fillStyle=F,C.fillRect(0,0,256,256),O.material.opacity=.35+.65*rt,P.needsUpdate=!0};X(!1),lm({add:a,box:c,rod:u,mat:o});let{x:B,y:G,r:I}=gi.plafon,V=new oe({color:16052974,roughness:.4,transparent:!0,opacity:.45,emissive:0}),st=a(new Ce(I,I-1.5,6,48),V,B,e-4,G);st.castShadow=!1,st.userData.tap=["room","wc"];let N=a(new an(I,.9,10,64).rotateX(Math.PI/2),o(16052974,{roughness:.4}),B,e-1,G);N.castShadow=!1,N.userData.tap=["room","wc"];let et=kn(i,B,e-12,G),k=wh(()=>[...r.values(),...s]);return{setLamp:X,setPlafon:(z,it,rt=1)=>{et.set(z,it,Cb*(.3+.7*rt)),k(z?n.eye("wc",1/Rb-1):1),V.emissive.setRGB(...it.map(pt=>pt/255),ue),V.emissiveIntensity=z?.6+.6*rt:0,V.opacity=z?.8:.45},refreshShadows:et.refresh}}var Ha=new lt;function Ii(i,t,e,n,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),a=Math.PI/4;Ha.copy(t),Ha[n]=0,Ha.normalize();let c=.5*o/(o+l),h=1-Ha.angleTo(i)/a;return Math.sign(Ha[e])===1?h*c:l/(o+l)+c+c*(1-h)}var hs=class i extends De{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let a=new lt,c=new lt,h=new lt(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,v=new lt,m=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(a.x)+c.x*r,u[g+1]=h.y*Math.sign(a.y)+c.y*r,u[g+2]=h.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:v.set(1,0,0),d[y+0]=Ii(v,c,"z","y",r,n),d[y+1]=1-Ii(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[y+0]=1-Ii(v,c,"z","y",r,n),d[y+1]=1-Ii(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[y+0]=1-Ii(v,c,"x","z",r,t),d[y+1]=Ii(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[y+0]=1-Ii(v,c,"x","z",r,t),d[y+1]=1-Ii(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[y+0]=1-Ii(v,c,"x","y",r,t),d[y+1]=1-Ii(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[y+0]=Ii(v,c,"x","y",r,t),d[y+1]=1-Ii(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function hm(i,t){try{let e=new Intl.DateTimeFormat("en-GB",{hour:"numeric",minute:"numeric",hourCycle:"h23",timeZone:t}).formatToParts(i);return["hour","minute"].map(n=>+e.find(s=>s.type===n).value)}catch{return[i.getHours(),i.getMinutes()]}}var um=(i,t)=>[i,t].map(e=>String(e).padStart(2,"0")).join(":");var Ve=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Pn(n);return s.colorSpace=ue,s.anisotropy=8,s},Pb={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111",":":"000010000010000"},Ei=new sn({colorWrite:!1,depthWrite:!1});function Qn({root:i,mat:t,wallHeight:e,room:n}){let s=new Map,r=[],o=(A,D)=>{let C=t(A,D);return s.has(C)||s.set(C,C.clone()),s.get(C)},l=(A,D={})=>{let C=new oe({map:A,emissiveMap:A,emissive:0,roughness:.95,...D});return r.push(C),C},a=new Se;a.userData.tap=["surface",n],i.add(a);let c=(A,D,C=0,P=0,O=0,X=a)=>{let B=new He(A,D);return B.position.set(C,P,O),B.castShadow=B.receiveShadow=!0,X.add(B),B},h=(...A)=>{for(let D of A)D.userData.tap=["room",n],D.castShadow=!1},u=([A,D,C,P],O,X,B,G=0,I=a)=>c(G?new hs(C-A,X-O,P-D,4,G):new De(C-A,X-O,P-D),B,(A+C)/2,(O+X)/2,(D+P)/2,I),f=(A,D,C,P,O,X,B,G)=>c(new Ce(A,D,C,28),P,O,X+C/2,B,G),d=(A,D,C,P,O)=>{let X=new lt(...A),B=new lt(...D),G=c(new Ce(C,C,X.distanceTo(B),8),P,0,0,0,O);return G.position.copy(X).add(B).multiplyScalar(.5),G.quaternion.setFromUnitVectors(new lt(0,1,0),B.sub(X).normalize()),G},p=(A,D,C,P,O,X,B,G)=>{let I=new Te(1,40,24),V=I.attributes.position,st=et=>Math.sign(et)*Math.abs(et)**.45;for(let et=0;et<V.count;et++){let k=V.getX(et),J=V.getY(et),z=V.getZ(et),it=Math.hypot(k,z)||1,rt=Math.max(Math.abs(k),Math.abs(z))/it||1,pt=k/it*it**.6/rt**.8,xt=z/it*it**.6/rt**.8;V.setXYZ(et,pt*A/2,st(J)*Math.abs(J)**.35*C/2,xt*D/2),I.attributes.uv.setXY(et,pt/2+.5,xt/2+.5)}I.computeVertexNormals();let N=c(I,P,O,X,B);return N.rotation.z=G,N},v=([A,D,C,P],O,X,B,G,I,V)=>{let st=(k,J,z)=>{let it=new k,[rt,pt,xt,_t]=[A+J,D+J,C-J,P-J];return it.moveTo(rt+z,pt),it.lineTo(xt-z,pt),it.quadraticCurveTo(xt,pt,xt,pt+z),it.lineTo(xt,_t-z),it.quadraticCurveTo(xt,_t,xt-z,_t),it.lineTo(rt+z,_t),it.quadraticCurveTo(rt,_t,rt,_t-z),it.lineTo(rt,pt+z),it.quadraticCurveTo(rt,pt,rt+z,pt),it},N=(k,J,z)=>c(new Oe(k,{depth:z-J,bevelEnabled:!1,curveSegments:10}).rotateX(Math.PI/2),V,0,z,0);N(st(ve,.4,I),O,B);let et=st(ve,0,I);return et.holes.push(st(yn,G,Math.max(I-G*.4,1))),N(et,O,X)},m=A=>{let D=o(12169896,{roughness:.7});for(let{n:C,at:P,span:[O,X],open:B,color:G,tile:I,joint:V=O}of A){let st=I||o(G,{roughness:.95,side:Ae}),N=B?.[3]||0,et=C==="n"||C==="s",k=C==="s"||C==="e"?1:-1,J=e-.2,z=[[O,0]];B&&!N&&z.push([B[0],0],[B[0],B[2]??Nn],[B[1],B[2]??Nn],[B[1],0]),z.push([X,0],[X,J],[O,J]);let it=j=>j.map(Q=>new Ut(...Q)),rt=new ve(it(z));N&&rt.holes.push(new yn(it([[B[0],N],[B[0],B[2]],[B[1],B[2]],[B[1],N]])));let pt=new Ci(rt),{position:xt,normal:_t,uv:Rt}=pt.attributes,ut=P+k*.4;for(let j=0;j<xt.count;j++){let Q=xt.getX(j),tt=xt.getY(j);I&&Rt.setXY(j,(Q-V)/I.userData.w,tt/I.userData.h),et?(xt.setXYZ(j,Q,tt,ut),_t.setXYZ(j,0,0,k)):(xt.setXYZ(j,ut,tt,Q),_t.setXYZ(j,k,0,0))}(C==="n"||C==="e")&&pt.index.array.reverse();let H=[et?1:0,P],F=c(pt,st);F.castShadow=!1,F.userData.wall=H;let L=(j,Q,tt,mt,wt,ft)=>{let[$,Xt]=[P,P+k*tt].sort((Vt,kt)=>Vt-kt),Gt=u(et?[j,$,Q,Xt]:[$,j,Xt,Q],mt,wt,ft);Gt.castShadow=!1,Gt.userData.wall=H};if(L(O,X,2.5,e-5,e-.3,o(15855596,{roughness:.45})),I)continue;let U=8;for(let[j,Q]of B&&!N?[[O,B[0]-U],[B[1]+U,X]]:[[O,X]])Q>j&&L(j,Q,1.4,.3,6,D)}},g=(A,D,C,P)=>c(new Oe(new ve(A.map(O=>new Ut(...O))),{depth:C-D,bevelEnabled:!1}).rotateX(Math.PI/2),P,0,C,0),y=(A,D,C,P,O,X,B,G,I=1.5)=>{let V=A==="s"||A==="e"?1:-1,st=A==="s"||A==="n",[N,et]=[D+V*.5,D+V*2].sort((z,it)=>z-it);u(st?[C-O/2,N,C+O/2,et]:[N,C-O/2,et,C+O/2],P-X/2,P+X/2,B);let k=new Ge(O-2*I,X-2*I).rotateY({s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[A]),J=D+V*2.1;c(k,G,st?C:J,P,st?J:C).castShadow=!1},T=(A,D)=>{let C=new Se;return C.userData.wall=[A,D],a.add(C),C},_=({rod:[A,D],z:C,span:[P,O],bottom:X},B,G,I,V)=>{let st=T(1,B),N=B+G*9,et=C-9,k=(et-X)/3;d([A,C,N],[D,C,N],1.1,V,st);for(let J of[A,D])c(new Te(2.4,14,10),V,J,C,N,st);for(let J=0;J<9;J++){let z=P+3+(O-P-6)*J/8;u([z-2.5,N-1.3,z+2.5,N+1.3],et-.5,C+1.3,I,0,st)}for(let J=0;J<3;J++)u([P,N-.6-J*.5,O,N+.6+J*.5],et-(J+1)*k+.4,et-J*k,I,0,st);u([P,N-2.6,O,N+2.6],X-3,X+4,I,1.2,st)},E=(A,D,C)=>{u([A-3,C-11,A+3,C+11],D,D+7.6,o(15855596,{roughness:.45}),1);let P=Ve(128,40,()=>{});c(new Ge(20,6).rotateY(Math.PI/2),new sn({map:P,toneMapped:!1}),A+3.1,D+3.8,C).castShadow=!1;let O=(X,B)=>{let G=P.image.getContext("2d");G.fillStyle="#05070c",G.fillRect(0,0,128,40),G.fillStyle="#31b8ff",[...um(X,B)].forEach((I,V)=>[...Pb[I]].forEach((st,N)=>st==="1"&&G.fillRect(16+V*20+N%3*5,7+Math.floor(N/3)*5,4,4))),G.fillStyle="#ff4a3d",G.fillRect(100,34,18,3),P.needsUpdate=!0};return O(12,0),O},w=(A,D,C,P,O=29)=>{for(let X=0;X<5;X++){let B=X*1.2566+.3,G=A+Math.cos(B)*O,I=D+Math.sin(B)*O;d([A,12,D],[G,7.5,I],1.8,C),c(new Te(3,12,10),P,G,3.4,I)}f(2.4,2.4,32,C,A,10,D)},x=()=>[...s.values(),...r],S;return{track:A=>(r.push(A),A),group:a,onWall:T,isLamp:h,mat:o,textured:l,add:c,tub:v,box:u,cyl:f,rod:d,cushion:p,prism:g,picture:y,blind:_,pixelClock:E,starBase:w,paintWalls:m,materials:x,respond:(A,D,C=[])=>{S??=[...x().map(P=>[P,P.color.clone(),!0]),...C.map(P=>[P,P.color.clone(),!1])];for(let[P,O,X]of S)P.color.copy(O).multiplyScalar(A),X&&P.emissive.copy(O).multiply(D)}}}var Li=(i,t)=>{let e=new ie(0,0,0),n=new ie;for(let{on:s,rgb:r,power:o}of i)s&&e.add(n.setRGB(...r.map(l=>l/255),ue).multiplyScalar(o*t));return e};function fm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let{onWall:r,mat:o,textured:l,add:a,box:c,cyl:h,rod:u,cushion:f,paintWalls:d,pixelClock:p,materials:v}=Qn({root:i,mat:t,wallHeight:e,room:"sypialnia"}),m=23,g=()=>(m=m*16807%2147483647)/2147483647,y=o(15855596,{roughness:.45}),T=o(4396863,{roughness:.12,metalness:.15}),_=o(12896203,{roughness:.3,metalness:.4}),E=o(1513242,{roughness:.35}),[w,x,S,Y]=Jn.room;d(Jn.walls);{let{y:st,w:N,len:et,head:k}=Jn.bed,J=st-N/2,z=st+N/2,it=S-k,rt=it-et;c([rt-4,J-4,it,J],12,36,y),c([rt-4,z,it,z+4],12,36,y),c([rt-4,J,rt,z],12,36,y),c([rt+6,J+6,it-6,z-6],.3,12,E),c([rt,J,it,z],20,50,o(8358540,{roughness:1}),5),c([it,J+9,S-1,z-9],12,96,T);for(let Q of[J-5,z-9])c([it-1,Q,S-.5,Q+14],.3,98,y);let pt=(Q,tt,mt,wt)=>{Q.fillStyle="#7d62a8";for(let ft=0;ft<6;ft++)Q.save(),Q.translate(tt,mt),Q.rotate(ft*Math.PI/3),Q.beginPath(),Q.ellipse(wt*.6,0,wt*.55,wt*.22,0,0,7),Q.fill(),Q.restore()},xt=Q=>Ve(1024,640,(tt,mt,wt)=>{let ft=0;for(let[$,Xt,Gt]of Q){tt.fillStyle=Xt,tt.fillRect(ft*mt,0,($-ft)*mt+1,wt);let Vt=($-ft)*mt;if(Gt)for(let kt=0;kt<Gt;kt++){let te=ft*mt+Vt*(.15+g()*.7),jt=wt*(kt+.2+g()*.6)/Gt;tt.strokeStyle=Gt>6?"rgba(70,52,92,.75)":"rgba(80,50,110,.6)",tt.lineWidth=2,tt.beginPath(),tt.moveTo(te,jt),tt.quadraticCurveTo(te+(g()-.5)*90,jt+60,ft*mt+Vt*(.2+g()*.6),Math.min(wt,jt+130)),tt.stroke(),Gt>6?pt(tt,te,jt,20+g()*9):(tt.fillStyle="#d9c9ea",tt.beginPath(),tt.ellipse(te,jt,9,4,g()*3,0,7),tt.fill())}ft=$}tt.globalAlpha=.025;for(let $=0;$<40;$++)tt.fillStyle=g()<.5?"#000":"#fff",tt.beginPath(),tt.ellipse(g()*mt,g()*wt,30+g()*130,6+g()*16,g()*3,0,7),tt.fill();tt.globalAlpha=1}),_t="#33285c",Rt="#a77fc0",F=l(xt([[.1,_t],[.32,Rt,5],[.58,"#4c3a58"],[.86,"#e9e1da",9],[1,_t]])),L=it-38,U=rt-3;for(let[Q,tt]of[[J-7,st-.5],[st+.5,z+7]]){let mt=L-U,wt=tt-Q,ft=new hs(mt,26,wt,6,7),$=ft.attributes.position;for(let Xt=0;Xt<$.count;Xt++){let Gt=$.getX(Xt)/mt,Vt=$.getZ(Xt)/wt;ft.attributes.uv.setXY(Xt,.5-Gt,.5-Vt)}a(ft,F,(U+L)/2,48,(Q+tt)/2)}let j=l(Ve(128,128,Q=>{Q.fillStyle=Rt,Q.fillRect(0,0,128,128),Q.fillStyle=_t,Q.fillRect(0,78,128,50)}));for(let Q of[-1,1])f(46,74,16,j,it-22,58,st+Q*45,.35)}let b=(st,N,et,k)=>{let J=o(4864562),z=o(11545186,{roughness:.7,side:Ae});h(2.6,2,12,o(14279910,{transparent:!0,opacity:.5,roughness:.1,depthWrite:!1}),st,N,et).castShadow=!1;let it=[st,N+2,et];for(let rt=1;rt<=7;rt++){let pt=[st+Math.sin(rt*.9)*3-rt*.7,N+2+k*rt/7,et+Math.cos(rt*1.3)*3];if(u(it,pt,.3,J),it=pt,rt>2)for(let xt=0;xt<5;xt++){let _t=xt*1.257+rt;a(new Te(2,10,6).scale(1,.35,.7),z,pt[0]+Math.cos(_t)*2,pt[1],pt[2]+Math.sin(_t)*2).rotation.set(.4,-_t,.3)}}};for(let[st,N]of Jn.stands){let{w:et,d:k,h:J}=Jn.stand,z=S-1-k,it=st-et/2,rt=st+et/2;c([z+1.6,it,S-1,rt],2,J-2,y),c([z-.5,it-.5,S-1,rt+.5],J-2,J,y),c([z,it+.4,z+1.6,rt-.4],J/2+.3,J-2.4,T),c([z,it+.4,z+1.6,rt-.4],2.4,J/2-.3,y);for(let Rt of[J*.73,J*.28])u([z-1.6,Rt,st-8],[z-1.6,Rt,st+8],.6,_);let pt=S-17,xt=st-N*3;h(5,5.5,1.5,y,pt,J,xt),h(.7,.7,7,_,pt,J+1.5,xt),h(8,5.5,13,o(15327437,{roughness:.9}),pt,J+8,xt),b(S-9,J,st+N*15,34);let _t=c([S-32,st+N*8-6,S-30.6,st+N*8+6],J,J+17,N>0?o(15129796):o(3811874));if(_t.rotation.z=-.15,N<0){let Rt=S-27,ut=st+14;h(3.6,3.6,.6,E,Rt,J,ut),a(new an(3.9,.3,8,40).rotateX(Math.PI/2),o(6253170,{roughness:.3}),Rt,J+1,ut),a(new Te(5,28,18).scale(1,.9,1),o(3422011,{roughness:1}),Rt,J+4.9,ut)}}let A;{let{y0:st,y1:N,d:et,h:k}=Jn.chest,J=w+1.5,z=J+et,it=N-st,rt=it*.33;c([J,st,z-1.8,N],2,k-2,y),c([J,st-.6,z+.6,N+.6],k-2,k,y);for(let[H,F]of[[st,st+rt],[N-rt,N]]){c([z-1.8,H+.3,z,F-.3],2.4,k-2.4,y);let L=(H+F)/2;u([z+1.8,k-13,L-9],[z+1.8,k-13,L+9],.7,_)}let pt=(k-4.8)/4;for(let H=0;H<4;H++){c([z-1.8,st+rt+.3,z,N-rt-.3],2.4+H*pt+.3,2.4+(H+1)*pt-.3,T);let F=2.4+(H+.72)*pt,L=(st+N)/2;u([z+1.8,F,L-10],[z+1.8,F,L+10],.7,_)}let xt=(st+N)/2,_t=J+14,{w:Rt,h:ut}=Jn.tv;c([_t-2,xt-Rt/2,_t+1.6,xt+Rt/2],k+7,k+7+ut,E),c([_t+1.6,xt-Rt/2+1,_t+1.8,xt+Rt/2-1],k+8.5,k+6+ut,o(723984,{roughness:.12}));for(let H of[-1,1])u([_t,k+7,xt+H*12],[_t+15,k+.8,xt+H*30],.8,_),u([_t,k+7,xt+H*12],[_t-9,k+.8,xt+H*26],.8,_);c([z-25,xt-24,z-2,xt+24],k,k+.4,o(2828846,{roughness:1})),A=p(z-11,k+.4,xt)}{let st=Ve(256,512,(N,et,k)=>{N.fillStyle="#6d4660",N.fillRect(0,0,et,k);for(let J=0;J<9e3;J++)N.fillStyle=["rgba(150,108,134,.5)","rgba(62,34,54,.5)","rgba(112,72,98,.6)"][J%3],N.fillRect(g()*et,g()*k,2,3)});c(Jn.rug,.4,2.2,l(st,{roughness:1}),.8)}{let{rod:[st,N],z:et,panels:k}=Jn.curtains,J=r(1,x),z=x+11,it=o(15328993,{roughness:1,side:Ae});u([st,et,z],[N,et,z],1.2,_,J);for(let rt of[st,N])a(new Te(2.2,16,12),_,rt,et,z,J);for(let[rt,pt]of k){let xt=Math.round((pt-rt)/11),_t=new Ge(pt-rt,et+2,xt*10,1),Rt=_t.attributes.position;for(let ut=0;ut<Rt.count;ut++)Rt.setZ(ut,Math.sin((Rt.getX(ut)/(pt-rt)+.5)*xt*Math.PI*2)*(Rt.getY(ut)>0?3.6:4.8));_t.computeVertexNormals(),a(_t,it,(rt+pt)/2,(et+4)/2+1,z,J)}}{let{x:st,z:N,w:et,h:k}=Jn.picture,J=l(Ve(128,176,z=>{z.fillStyle="#e6dcd0",z.fillRect(0,0,128,176),z.fillStyle="rgba(120,80,104,.8)";for(let[it,rt,pt]of[[60,60,9],[34,104,12],[98,96,9],[84,136,12]])z.beginPath(),z.ellipse(it,rt,pt,pt*.55,.3,0,7),z.fill()}));c([st-et/2,Y-2,st+et/2,Y-.5],N-k/2,N+k/2,o(11041605,{roughness:.4})),a(new Ge(et-3,k-3).rotateY(Math.PI),J,st,N,Y-2.1).castShadow=!1;for(let[z,it]of Jn.switches)c([z,Y-1.6,it,Y-.4],101,109,y)}let{x:D,y:C,canopy:P,pendants:O}=Jn.chandelier,X=new oe({color:10984075,roughness:.5,transparent:!0,opacity:.35,depthWrite:!1}),B=[a(new Ce(P,P,3,48),X,D,e-3,C),a(new an(P,.7,8,64).rotateX(Math.PI/2),o(10984075),D,e-3,C)];for(let st of B)st.castShadow=!1,st.raycast=()=>{};let G=(()=>{let st=[[-11,5.5],[-5,8],[2,8],[8,6],[11,3.5]],N=7,et=(J,z)=>{let it=(z+J%2/2)/N*Math.PI*2;return new lt(Math.cos(it)*st[J][1],st[J][0],Math.sin(it)*st[J][1])},k=[];for(let J=0;J<st.length;J++)for(let z=0;z<N;z++)k.push([et(J,z),et(J,z+1)]),J+1<st.length&&k.push([et(J,z),et(J+1,z)],[et(J,z),et(J+1,J%2?z+1:z-1)]);return k})(),I={};for(let[st,N]of[["sypialnia_2",Jn.chandelier.power2],["sypialnia_1",Jn.chandelier.power1]]){let et=new Se;et.userData.tap=["lamp",st],i.add(et);let k=new oe({color:14203274,roughness:.4,emissive:0}),J=new oe({color:15921128,roughness:.4,emissive:0}),z=O[st];for(let[rt,pt,xt]of z){let _t=D+rt,Rt=C+pt,ut=e-xt;u([_t,e-4,Rt],[_t,ut+11,Rt],.25,o(13617858),et).castShadow=!1;let H=new jn(new Ce(.38,.38,1,5),k,G.length),F=new Sn;G.forEach(([L,U],j)=>{F.position.copy(L).add(U).multiplyScalar(.5),F.scale.set(1,L.distanceTo(U),1),F.quaternion.setFromUnitVectors(new lt(0,1,0),U.clone().sub(L).normalize()),F.updateMatrix(),H.setMatrixAt(j,F.matrix)}),H.position.set(_t,ut,Rt),et.add(H),a(new Te(12,12,8),Ei,_t,ut,Rt,et).castShadow=!1,a(new Te(4.2,20,14),J,_t,ut,Rt,et).castShadow=!1}let it=rt=>z.reduce((pt,xt)=>pt+xt[rt],0)/z.length;I[st]={bulb:kn(i,D+it(0),e-it(2),C+it(1)),cage:k,glow:J,power:N,on:!1}}let V=wh(()=>[...v(),s]);return{setTime:A,refreshShadows(){for(let st of Object.values(I))st.bulb.refresh()},setLamp(st,N,et,k=1){let J=I[st];J.on=N,J.bulb.set(N,et,J.power*(.3+.7*k)),J.glow.emissive.setRGB(...et.map(it=>it/255),ue),J.cage.emissive.copy(J.glow.emissive),J.glow.emissiveIntensity=N?1:0,J.cage.emissiveIntensity=N?.35:0;let z=Object.values(I).reduce((it,rt)=>it+(rt.on?rt.power:0),0);V(z?n.eye("sypialnia",z*Jn.chandelier.adapt):1)}}}var dm=["sypialnia_2","sypialnia_1"];function us(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new Be;a.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}a.setIndex(u)}for(let h in r){let u=pm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let p=pm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(p)}}}return a}function pm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?oi:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),l=new fi(o,e,n),a=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=a/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let v=h.getComponent(f,p);l.setComponent(f+u,p,v)}}else o.set(h.array,a);a+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var Ib=new Float64Array(1),zw=new Int32Array(Ib.buffer);function mm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=41,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:h,box:u,cyl:f,rod:d,cushion:p,picture:v,blind:m,starBase:g,paintWalls:y,respond:T}=Qn({root:i,mat:t,wallHeight:e,room:"pokoj_pn"}),[_,E,w,x]=$e.room,S=a(15724011,{roughness:.5}),Y=a(14924206,{roughness:.6}),b=a(1776672,{roughness:.55}),A=a(12172223,{roughness:.3,metalness:.4}),D=a(13608563,{roughness:.6});y($e.walls);{let[ut,H,F,L]=$e.sofa,U=c(Ve(64,128,(tt,mt,wt)=>{for(let ft=0;ft<wt;ft++){let $=Math.abs(Math.sin(ft/wt*Math.PI*4))**.6;tt.fillStyle=`rgb(${34+44*$},${40+48*$},${52+54*$})`,tt.fillRect(0,ft,mt,1)}tt.globalAlpha=.1;for(let ft=0;ft<40;ft++)tt.fillStyle=o()<.5?"#000":"#cfd6e6",tt.fillRect(o()*mt,o()*wt,12,5)}),{roughness:1});U.map.wrapS=U.map.wrapT=bn;let j=tt=>{let{position:mt,uv:wt}=tt.geometry.attributes;for(let ft=0;ft<mt.count;ft++)wt.setXY(ft,mt.getZ(ft)/60,(mt.getX(ft)-mt.getY(ft))/13);return tt};j(u([ut+2,H,F,L],2,42,U,4)),j(u([ut+2,H+5,ut+17,L-5],40,74,U,5));let Q=(H+L)/2;for(let tt of[-1,1])j(p(50,82,20,U,ut+27,63,Q+tt*42,-1.2)),j(h(new fr(11,52,8,20).rotateZ(Math.PI/2),U,ut+52,52,Q+tt*((L-H)/2-12)))}{let{rect:[ut,H,F,L],h:U}=$e.desk;u([ut,H,F,L],U-2.5,U,b,1);for(let Vt of[ut+20,F-20])u([Vt-3.5,H+2,Vt+3.5,L-2],.4,3.5,b),u([Vt-4,H+25,Vt+4,H+33],3,U-2,b);let j=ut+23,Q=H+28,tt=17,mt=[];f(tt+3,tt+4,1.5,S,j,U,Q),f(tt,tt-1,10,S,j,U+1.5,Q);for(let Vt=0;Vt<14;Vt++){let kt=Vt/14*Math.PI*2,te=(jt,fe)=>new lt(Math.cos(kt)*jt,fe,Math.sin(kt)*jt);mt.push(new zn(new ri([te(tt-1,11),te(tt-1,28),te(tt-1,44),te(tt*.8,53),te(tt*.4,58),te(1,60)]),14,.22,4))}for(let Vt=14;Vt<46;Vt+=4)mt.push(new an(tt-1,.18,4,32).rotateX(Math.PI/2).translate(0,Vt,0));h(us(mt.map(Vt=>Vt.toNonIndexed())),S,j,U,Q),f(4,5,3,S,j,U+59,Q),d([j-tt+1,U+24,Q],[j+tt-1,U+24,Q],.7,D);let wt=F-38,ft=H+22;f(7,7.5,1.5,S,wt,U,ft),d([wt,U+1,ft],[wt,U+32,ft],1,S),u([wt-20,ft-2.5,wt+2,ft+2.5],U+31,U+33,S,.8);let $=Vt=>a(Vt,{transparent:!0,opacity:.85,roughness:.25});[15186123,15116740,10476754].forEach((Vt,kt)=>u([F-25,H+4,F-4,H+32],U+kt*9,U+kt*9+8.4,$(Vt),1));let Xt=93,Gt=E-1;u([691,Gt-5,701,Gt+5],Xt,Xt+14,a(16053490,{transparent:!0,opacity:.8})),h(new Ss(8,7,4).rotateY(Math.PI/4),S,696,Xt+17.5,Gt),f(.8,.8,8,D,724,Xt,Gt);for(let Vt=0;Vt<4;Vt++)u([715+Vt*2,Gt-.8,733-Vt*2,Gt+.8],Xt+7+Vt*6,Xt+13+Vt*6,S);u([752,Gt-6,772,Gt+6],Xt,Xt+16,a(14258096)),[8367690,14205258,13194828,15328474].forEach((Vt,kt)=>u([754+kt*4,Gt-4,757+kt*4,Gt+4],Xt+1,Xt+24-kt*2,a(Vt)))}{let{x:ut,y:H}=$e.chair;g(ut,H,S,S),u([ut-22,H-22,ut+22,H+20],42,49,a(14258069,{roughness:.9}),3);let F=u([ut-20,H+20,ut+20,H+24],56,96,S,1.9);F.rotation.x=.12,u([ut-3,H+14,ut+3,H+24],42,60,S);for(let L of[-1,1])d([ut+L*21,45,H],[ut+L*26,64,H],1,S),u([ut+L*26-2.5,H-12,ut+L*26+2.5,H+10],64,66.5,S,1);h(new Ce(14,11,34,28,1,!0),a(2237223,{side:Ae}),$e.desk.rect[2]-42,17.5,$e.desk.rect[1]+22)}let C=(ut,H,F)=>{d([ut,H,F],[ut-3,H,F],.8,Y),h(new Te(2,14,10).scale(.6,1,1),S,ut-3.4,H,F)},P=([ut,H,F,L],U)=>{u([ut-1.5,H-1,F,L+1],U-2.5,U,Y);for(let j of[H,L-4])for(let Q of[ut,F-5])u([Q,j,Q+5,j+4],.3,U-2.5,S)},O=a(9276298),X=(ut,H,F,L,U)=>{u([ut+.5,H,ut+1.5,F],L,U,O),u([ut,H+.4,ut+1.4,F-.4],L+.4,U-.4,S)};{let ut=$e.wardrobe.rect,H=$e.wardrobe.h,[F,L,U,j]=ut,Q=(L+j)/2;P(ut,H),u([F+1.5,L+1,U,j-1],9,H-2.5,S),X(F+.3,L+4,Q,35,H-6),X(F+.3,Q,j-4,35,H-6),X(F+.3,L+4,j-4,12,32),u([F,L+4,F+1.5,j-4],32,34,Y);for(let tt of[-1,1])C(F,98,Q+tt*6),C(F,22,Q+tt*26)}{let ut=$e.chest.rect,H=$e.chest.h,[F,L,U,j]=ut,Q=(L+j)/2;P(ut,H),u([F+1.5,L+1,U,j-1],9,H-2.5,S);for(let[$,Xt]of[[L+4,Q],[Q,j-4]])for(let[Gt,Vt]of[[31,55],[55,H-4]])X(F+.3,$,Xt,Gt,Vt),C(F,(Gt+Vt)/2,($+Xt)/2);X(F+.3,L+4,j-4,11,28),u([F,L+4,F+1.5,j-4],28,30,Y);for(let $ of[-1,1])C(F,19,Q+$*28);let tt=104,mt=new ve;mt.moveTo(-tt/2,0),mt.lineTo(tt/2,0),mt.lineTo(tt/2,62),mt.bezierCurveTo(tt/2-14,74,34,62,24,72),mt.bezierCurveTo(12,84,-12,84,-24,72),mt.bezierCurveTo(-34,62,-tt/2+14,74,-tt/2,62),h(new Oe(mt,{depth:1.8,bevelEnabled:!1,curveSegments:20}).rotateY(-Math.PI/2),S,U-3,H,Q).userData.keep=!0;let wt=new Hi(1,48).scale(17,23,1).rotateY(-Math.PI/2);h(wt,a(11450818,{roughness:.08,metalness:.35}),U-5,H+40,Q);let ft=[15316899,15785082,12034012,9422746,15986664,14252175];for(let $ of[-1,1]){u([U-18,Q+$*(tt/2)-.8,U-4,Q+$*(tt/2)+.8],H,H+60,S);for(let Xt of[16,34,50]){h(new Ce(13,13,1.4,20,1,!1,$>0?Math.PI:-Math.PI/2,Math.PI/2),S,U-5,H+Xt,Q+$*(tt/2-1));for(let Gt=0;Gt<2;Gt++){let Vt=7+o()*5;f(1.5,1.6,Vt,a(ft[Math.floor(o()*6)],{roughness:.4}),U-8-Gt*3,H+Xt+.7,Q+$*(tt/2-4-Gt*3))}}}for(let[$,Xt]of[[-34,15255245],[4,2763310],[30,15044533]])u([U-28,Q+$-8,U-16,Q+$+8],H,H+7,a(Xt),1)}{let ut=$e.shelf.rect,H=$e.shelf.h,[F,L,U,j]=ut;P(ut,H),u([U-1.5,L,U,j],9,H-2,S);for(let tt of[L,j-1.8])u([F,tt,U,tt+1.8],6,H-2,S);for(let tt of[30,62,84,106])u([F+1,L,U,j],tt-2,tt,S);X(F+.3,L+4,j-4,10,27);for(let tt of[-1,1])C(F,18,(L+j)/2+tt*20);u([F+5,L+5,U-4,L+36],30,52,a(2068374),2),u([F+5,L+40,U-4,j-5],30,52,a(9083445),2);for(let tt=0;tt<13;tt++){let mt=12+o()*7;u([U-22,L+6+tt*3.4,U-4,L+9+tt*3.4],62,62+mt,a([6000442,13589068,4157360,15058250,14253992][tt%5]))}[[84,15380934,12],[84,15786692,40],[106,15770938,10],[106,6268632,38],[106,13208122,56]].forEach(([tt,mt,wt])=>u([U-28,L+wt,U-6,L+wt+15],tt,tt+12,a(mt),1.5));let Q=new Se;Q.position.set(F+20,H,(L+j)/2),Q.rotation.y=-.3,l.add(Q),u([-1.5,-36,1.5,36],4,47,b,1,Q),u([-7,-12,7,12],0,1,b,0,Q),u([-1,-3,1,3],1,5,b,0,Q),u([-1.8,-34.5,-1.5,34.5],6,45.5,a(723984,{roughness:.12}),0,Q)}{let{rect:[ut,H,F,L],h:U}=$e.trolley;for(let j of[ut,F-2])for(let Q of[H,L-2])u([j,Q,j+2,Q+2],.3,U,D);for(let j of[10,38,66]){u([ut+1,H+1,F-1,L-1],j,j+1.5,S);for(let Q of[H+1,L-2.4])u([ut+1,Q,F-1,Q+1.4],j,j+10,S);for(let Q of[ut+1,F-2.4])u([Q,H+1,Q+1.4,L-1],j,j+10,S)}u([ut+6,H+5,F-6,L-6],11.5,26,a(14197705),1),u([ut+6,H+5,F-6,L-6],39.5,52,a(14276826),1),[[15311807,9,9],[10121144,20,12],[15326411,13,22]].forEach(([j,Q,tt])=>h(new Te(6,18,14),a(j,{roughness:1}),ut+Q,74,H+tt))}{let ut=c(Ve(256,420,(ft,$,Xt)=>{ft.fillStyle="#a2a4a6",ft.fillRect(0,0,$,Xt);for(let Gt=0;Gt<700;Gt++)ft.fillStyle=Gt%2?"rgba(200,202,204,.13)":"rgba(112,115,119,.12)",ft.beginPath(),ft.ellipse(o()*$,o()*Xt,6+o()*14,3+o()*6,o()*3,0,7),ft.fill()}),{roughness:1});u($e.rug,.4,3,ut,1.2);let{x:H,ys:F,a:L,h:U}=$e.tables,j=L/2,Q=c(Ve(256,256,ft=>{ft.fillStyle="#d9c3a4",ft.fillRect(0,0,256,256),ft.strokeStyle="rgba(140,110,78,.4)",ft.lineWidth=1.6;for(let $=5;$<128;$+=6)ft.beginPath(),ft.arc(128,128,$,0,7),ft.stroke()}));F.forEach((ft,$)=>{u([H-j,ft-j,H+j,ft+j],U-1.8,U,b),u([H-j,ft-j,H+j,ft+j],3,4.8,b);for(let Gt of[-1,1])u([H-j,ft+Gt*(j-.9)-.9,H+j,ft+Gt*(j-.9)+.9],3,U,b);let Xt=$?ft+j:ft-j;for(let Gt=0;Gt<9;Gt++)u([H-j+1+Gt*5,Xt-.7,H-j+4+Gt*5,Xt+.7],3.5,U-2,D);f(20,20,.7,Q,H,U,ft)});let tt=F[0]-2,mt=[10230847,13187688,11740238];f(3.4,2.8,15,a(14674670,{transparent:!0,opacity:.45,roughness:.1,depthWrite:!1}),H,U+.7,tt).castShadow=!1;for(let ft=0;ft<7;ft++){let $=ft?6:0,Xt=ft*1.047,Gt=H+Math.cos(Xt)*$,Vt=tt+Math.sin(Xt)*$,kt=U+(ft?24:27);d([H,U+3,tt],[Gt,kt,Vt],.3,a(5143109)),h(new pr(4,1),a(mt[ft%3],{roughness:.9,flatShading:!0}),Gt,kt,Vt)}let wt=c(Ve(64,64,ft=>{ft.fillStyle="#f0ead9",ft.fillRect(0,0,64,64);for(let $=0;$<26;$++){ft.fillStyle=["#2f62b5","#c23a3a","#2f9c77"][$%3];let Xt=$*2.4,Gt=6+$;ft.fillRect(29+Math.cos(Xt)*Gt,29+Math.sin(Xt)*Gt,6,6)}}));f(5.5,5.5,1.4,wt,H,U+.7,F[1])}let B={};{let ut=c(Ve(512,128,(mt,wt,ft)=>{mt.fillStyle="#efe6e6",mt.fillRect(0,0,wt,ft);for(let $=0;$<15;$++){let Xt=18+$*34,Gt=26+$%3*36;if(mt.fillStyle=["#eba9b8","#cfe3dc","#f0d9b5"][$%3],$%3){mt.beginPath();for(let Vt=0;Vt<10;Vt++){let kt=Vt*Math.PI/5,te=Vt%2?4:9;mt.lineTo(Xt+Math.sin(kt)*te,Gt-Math.cos(kt)*te)}mt.fill()}else mt.beginPath(),mt.moveTo(Xt,Gt-12),mt.quadraticCurveTo(Xt+4,Gt+2,Xt+15,Gt+10),mt.lineTo(Xt-15,Gt+10),mt.quadraticCurveTo(Xt-4,Gt+2,Xt,Gt-12),mt.fill()}}));m($e.blind,E,1,ut,A);let{y:H,z:F,r:L}=$e.clock,U=a(13214285,{roughness:.3,metalness:.5}),j=c(Ve(256,256,mt=>{for(let wt=0;wt<16;wt++)mt.fillStyle=wt%2?"#e3bcc0":"#f4efee",mt.fillRect(wt*16,0,16,256);mt.fillStyle="#a8843a",mt.font="600 26px system-ui, sans-serif",mt.textAlign="center",mt.textBaseline="middle";for(let wt=1;wt<=12;wt++)mt.fillText(wt,128+Math.sin(wt*Math.PI/6)*100,128-Math.cos(wt*Math.PI/6)*100)}));h(new Hi(L-.6,48).rotateY(Math.PI/2),j,_+2.4,F,H).castShadow=!1,h(new Ce(L,L,1.8,48).rotateZ(Math.PI/2),U,_+1.4,F,H),h(new an(L,.9,10,56).rotateY(Math.PI/2),U,_+2.4,F,H);for(let[mt,wt]of[["h",8],["m",12.5]])B[mt]=h(new Ce(.35,.35,wt,8).translate(0,wt/2,0),U,_+3,F,H);let Q=$e.poster,tt=c(Ve(192,264,(mt,wt,ft)=>{mt.fillStyle="#efe3df",mt.fillRect(0,0,wt,ft),mt.fillStyle="#8d8763",mt.fillRect(16,18,wt-32,ft-36),mt.fillStyle="#241f1c";for(let $=0;$<150;$++)mt.beginPath(),mt.ellipse(22+o()*(wt-44),24+o()*(ft-48),4+o()*4,3+o()*3,o()*3,0,7),mt.fill();mt.fillStyle="#e6b6cf",mt.font="700 27px system-ui, sans-serif",mt.textAlign="center",["MORE","AMOUR","AND","BISOUS","PLEASE"].forEach(($,Xt)=>mt.fillText($,wt/2,68+Xt*38))}));v("w",w,Q.y,Q.z,Q.w,Q.h,a(14857908,{roughness:.6}),tt,2.5);for(let[mt,wt]of $e.switches)u([mt,x-1.6,wt,x-.4],101,109,S)}let G=new Se;G.userData.tap=["lamp","panele_pn"],i.add(G);let I=new oe({color:15329510,roughness:.5,emissive:0});for(let[ut,H]of $e.tiles.cells){let{x:F,z:L,a:U}=$e.tiles;u([F+ut*U+.15,x-2.4,F+(ut+1)*U-.15,x-.5],L+H*U+.15,L+(H+1)*U-.15,I,.4,G).castShadow=!1}u([$e.tiles.x+1,x-2.4,$e.tiles.x+7,x-.5],$e.tiles.z-4,$e.tiles.z,S);let{x:V,y:st,r:N,top:et,bottom:k}=$e.lamp,J=new Se,z=a(15132650,{roughness:.5,side:Ae,flatShading:!0}),it=a(11777209,{roughness:.5,side:Ae,flatShading:!0});{i.add(J),J.userData.tap=["room","pokoj_pn"];let ut=14,H=4,F=(j,Q)=>{let tt=(j+Q%2/2)/ut*Math.PI*2;return[Math.cos(tt)*N,k+(et-k)*Q/H,Math.sin(tt)*N]},L=[],U=[];for(let j=0;j<H;j++)for(let Q=0;Q<ut;Q++){let tt=j%2;L.push(...F(Q,j),...F(Q+tt,j+1),...F(Q+1,j)),U.push(...F(Q,j+1),...F(Q+1,j+1),...F(Q+1-tt,j))}for(let[j,Q]of[[L,z],[U,it]]){let tt=new Be;tt.setAttribute("position",new he(j,3)),tt.computeVertexNormals(),h(tt,Q,V,0,st,J)}f(4,4,7,S,V,e-7.5,st,J).castShadow=!1,d([V,et-12,st],[V,e-5,st],.4,S,J).castShadow=!1}let rt=new oe({color:16052974,roughness:.4,emissive:0}),pt=k+13;h(new Te(4.5,20,14),rt,V,pt,st,J).castShadow=!1;let xt={bulb:kn(i,V,pt,st),on:!1,rgb:[255,255,255],power:0},_t={bulb:kn(i,$e.tiles.x+28,$e.tiles.z+22,x-16),on:!1,rgb:[255,255,255],power:0},Rt=(ut,H,F,L,U,j)=>{Object.assign(ut,{on:L,rgb:U,power:F*(.3+.7*j)}),ut.bulb.set(L,U,ut.power),H.emissive.setRGB(...U.map(tt=>tt/255),ue),H.emissiveIntensity=L?.4+.6*j:0;let Q=[xt,_t].reduce((tt,mt)=>tt+(mt.on?mt.power:0),0);T(Q?n.eye("pokoj_pn",Q*$e.lamp.adapt):1,Li([xt,_t],.006),[s])};return{setTime(ut,H){B.m.rotation.x=-H*Math.PI/30,B.h.rotation.x=-(ut%12+H/60)*Math.PI/6},refreshShadows(){xt.bulb.refresh(),_t.bulb.refresh()},setCeiling(ut,H,F=1){Rt(xt,rt,$e.lamp.power,ut,H,F)},setTiles(ut,H,F=1){Rt(_t,I,$e.tiles.power,ut,H,F)}}}function gm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=77,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:h,box:u,cyl:f,rod:d,prism:p,picture:v,blind:m,pixelClock:g,starBase:y,paintWalls:T,respond:_}=Qn({root:i,mat:t,wallHeight:e,room:"pokoj_pd"}),[E,w,x,S]=tn.room,Y=a(15526630,{roughness:.5}),b=a(5592410,{roughness:.6}),A=a(3618362,{roughness:.6}),D=a(1579292,{roughness:.5}),C=a(11117723,{roughness:.35,metalness:.4}),P=a(13181995,{roughness:.8}),O=a(2377375,{roughness:.8});T(tn.walls);let X={},B=new si(new Uint8Array([214,212,207,255]),1,1);B.colorSpace=ue,B.needsUpdate=!0;let G=(F,L)=>(X[F]={material:c(B,L)}).material,I=E+.8,V=I+tn.depth;for(let[F,[L,U]]of tn.shelves.entries()){let j=tn.corner.h,Q=(L+U)/2;u([I,L,I+1.5,U],2,j-2,A);for(let mt of[L,U-1.8])u([I,mt,V-1.5,mt+1.8],.3,j-2,b);u([I,L-.4,V+.8,U+.4],j-2.5,j,b);let tt=[42,78,122,155];for(let mt of tt)u([I,L+1,V-2,U-1],mt-2,mt,b);u([V-2,L+.4,V,U-.4],2,40,Y),u([V,Q-15,V+2.4,Q+15],30,36,A),tt.forEach((mt,wt)=>{let ft=L+5;for(;ft<U-8;){let $=F?2+o()*2:5+o()*7,Xt=F?16+o()*8:5+o()*13;u([I+6,ft,I+(F?20:17+o()*9),ft+$],mt,mt+Xt,a((F?[2303534,13059901,15328474,3112847,14197306,3495055]:[7303799,5016133,9067062,3895216,14251823,12172480])[Math.floor(o()*6)])),ft+=$+(F?.3:2+o()*6),F&&o()<.07*(wt+1)&&(ft+=9)}})}let st,N=(F,L,U,j,Q,tt,mt)=>{let wt=(L+U)/2,ft=(Q-j)/tt;for(let[$,Xt]of[[L,wt],[wt,U]])for(let Gt=0;Gt<tt;Gt++)u([$+.3,mt,Xt-.3,mt+1.8],j+Gt*ft+.35,j+(Gt+1)*ft-.35,Y,0,F)},et=(F,L,U)=>{let j=new Se;return j.position.set(F,0,L),j.rotation.y=U,l.add(j),j};{let{y0:F,y1:L,h:U}=tn.chest,j=(F+L)/2,Q=(L-F)/2;u([I,F,V-2,L],.3,U-2.5,A),u([I,F,V+.8,L],U-2.5,U,b);let tt=et(V-2,j,Math.PI/2);N(tt,-Q,Q,2,U-3,3,0);for(let ft of[-1,1])u([ft*4-3.4,1.8,ft*4+3.4,4],61,93,A,0,tt);let mt=I+14,wt=tn.tv;u([mt-2,j-wt.w/2,mt+1.6,j+wt.w/2],U+5,U+5+wt.h,D,1),u([mt-9,j-22,mt+11,j+22],U,U+1.2,D),u([mt-1.5,j-5,mt+1,j+5],U+1,U+6,D),u([mt+1.6,j-wt.w/2+3,mt+1.8,j+wt.w/2-3],U+9,U+2+wt.h,a(723984,{roughness:.1})),st=g(V-9,U,j+2)}{let{x:F,y:L,d:U,h:j}=tn.corner,Q=E+.8,tt=w+.8,mt=Q+U,wt=[[Q,tt],[F,tt],[F,tt+U],[mt,L],[Q,L]];p(wt,.3,j-2.5,A),p(wt.map(([jt,fe])=>[jt+(jt>Q?.8:0),fe]),j-2.5,j,b);let ft=mt,$=L,Xt=F,Gt=tt+U,Vt=Math.hypot(Xt-ft,Gt-$),kt=et((ft+Xt)/2,($+Gt)/2,Math.atan2($-Gt,Xt-ft));N(kt,-Vt/2+.6,Vt/2-.6,2,j-3,5,0);for(let jt of[-1,1])u([jt*4-3.4,1.8,jt*4+3.4,4],62,93,A,0,kt);let te=(jt,fe,R,M,ot,K)=>{let q=new Ge(fe,ot-M,24,1),ct=q.attributes.position;for(let at=0;at<ct.count;at++)ct.setZ(at,K(ct.getX(at)+R));q.computeVertexNormals();let dt=h(q,G(jt,{alphaTest:.5,roughness:.9}),R,(M+ot)/2,0,kt);dt.castShadow=!1,dt.visible=!1,X[jt].mesh=dt};te("szalik",26,-Vt/2+21.5,104,194,()=>2.4),te("koszulka",68,20,90,194,jt=>2.6+3*Math.max(0,Math.cos((jt-18)/30*Math.PI/2)))}{let{rect:[F,L,U,j],h:Q}=tn.desk;u([F,L,U,j],Q-2.5,Q,D,1);for(let te of[F+14,U-14])u([te-3.5,L+2,te+3.5,j-2],.4,3.5,D),u([te-4,L+22,te+4,L+30],3,Q-2,D);let tt=F+76;u([tt-31,L+14,tt+31,L+17],Q+5,Q+38,D,.8),u([tt-30,L+17,tt+30,L+17.3],Q+6.5,Q+37,a(789777,{roughness:.12})),u([tt-12,L+6,tt+12,L+24],Q,Q+1,A),u([tt-2.5,L+12,tt+2.5,L+15],Q+1,Q+12,A);let mt=a(4869460,{roughness:.4,metalness:.25}),wt=F+25,ft=L+15,$=Q+2.4,Xt=(te,jt=.75)=>new sn({color:new ie().setHSL(te*.83,.9,.5).multiplyScalar(jt)});u([wt-15,ft+1,wt+15,ft+23],Q,$,D,.8),u([wt-17.7,ft,wt+17.7,ft+25.9],$,$+2.2,mt,.7);for(let te=0;te<15;te++){let jt=wt-16+te*2.15,fe=Xt(te/14);u([jt,ft+6.2,jt+2.1,ft+16.6],$+2.2,$+2.35,fe).castShadow=!1;for(let R=0;R<5;R++)u([jt+.25,ft+6.4+R*2.05,jt+1.85,ft+8+R*2.05],$+2.35,$+2.7,D);u([wt-17+te*2.27,ft+25.7,wt-14.8+te*2.27,ft+26.2],$+.3,$+1,Xt(te/14,1)).castShadow=!1}u([wt-6,ft+17.8,wt+5,ft+24.4],$+2.2,$+2.35,a(3685185,{roughness:.3}));let Gt=new Se;Gt.position.set(wt,$+2,ft+2.4),Gt.rotation.x=-.32,l.add(Gt);for(let[te,jt,fe,R,M]of[[35.4,23,.8,0,mt],[34.6,20.6,.2,.45,a(1316895,{roughness:.12})]])h(new De(te,jt,fe),M,0,12,R,Gt);u([tt-25,L+30,tt+18,L+44],Q,Q+2.4,a(2368810),.8);for(let te=0;te<4;te++)for(let jt=0;jt<14;jt++)u([tt-24+jt*2.95,L+31+te*3.1,tt-21.6+jt*2.95,L+33.5+te*3.1],Q+2.4,Q+3,A);u([U-28,L+27,U-1,L+57],Q,Q+.4,P,0),u([U-27.2,L+27.8,U-1.8,L+56.2],Q+.1,Q+.6,a(2302246,{roughness:1})),h(new Te(1,16,10).scale(3,1.8,5),A,U-14,Q+1.6,L+41);let Vt=F+6,kt=L+8;d([Vt,Q,kt],[Vt,Q+52,kt],1,D),d([Vt,Q+52,kt],[Vt+6,Q+78,kt+12],1,D),d([Vt+6,Q+78,kt+12],[Vt+20,Q+74,kt+34],1.4,D)}{let{x:F,y:L}=tn.chair,U=a(1908001,{roughness:.4});y(F,L,D,A,32),u([F-26,L-26,F+26,L+22],42,52,U,4);for(let Q of[-1,1])u([F+Q*31-3.5,L-14,F+Q*31+3.5,L+12],64,67,D,1.2),d([F+Q*26,47,L],[F+Q*31,64,L],1.6,D);let j=Q=>new ve([[-18,0],[18,0],[25,26],[25,46],[16,58],[15,78],[9,84],[-9,84],[-15,78],[-16,58],[-25,46],[-25,26]].map(([tt,mt])=>new Ut(tt*Q,42+(mt-42)*Q)));for(let[Q,tt,mt,wt]of[[1,5,Y,1.5],[.955,8,U,0]]){let ft=h(new Oe(j(Q),{depth:tt,bevelEnabled:!1}),mt,F,48,L+19+wt);ft.rotation.x=.16}}{let{xs:F,z:L,w:U,h:j}=tn.posters;F.forEach((Q,tt)=>v("s",w,Q,L,U,j,Y,G(`plakat_${tt+1}`,{roughness:.6}),.2));for(let[Q,tt]of tn.switches)u([Q,w+.4,tt,w+1.6],110,118,Y)}{let[F,L,U,j]=tn.sofa,Q=a(10397101,{roughness:1}),tt=7;for(let[wt,ft]of[[L,L+tt],[j-tt,j]])u([F,wt,U-8,ft],1,60,Q,3);u([F+5,L+tt,U-4,j-tt],3,43,Q,3);let mt=(j-L-2*tt)/3;for(let wt=0;wt<3;wt++)for(let[ft,$,Xt]of[[43,60,0],[59,77,3]])u([U-24+Xt,L+tt+wt*mt,U-5,L+tt+(wt+1)*mt],ft,$,Q,4);u([U-7,L+6,U-1,j-3],3,78,Q,2),u([F+3.5,L+tt+2,U-22,j-tt-1],30,45,a(3816769,{roughness:1}),2.5)}{let{y:F,z:L,w:U,h:j}=tn.graffiti;v("w",x,F,L,U,j,Y,G("obraz",{roughness:.35}),.2)}{let F=c(Ve(256,256,ft=>{ft.fillStyle="#1c1c1f",ft.fillRect(0,0,256,256);for(let $=0;$<3e3;$++)ft.fillStyle=$%2?"rgba(70,70,76,.28)":"rgba(0,0,0,.3)",ft.fillRect(o()*256,o()*256,2,5)}),{roughness:1});f(tn.rug.r,tn.rug.r,2.6,F,tn.rug.x,.4,tn.rug.y);let{x:L,y:U,a:j,h:Q}=tn.table,tt=j/2,mt=1.1;u([L-tt,U-tt,L+tt,U+tt],Q-2.5,Q,a(2303533,{roughness:.35}));for(let ft of[-1,1]){for(let $ of[-1,1])u([L+ft*(tt-mt)-mt,U+$*(tt-mt)-mt,L+ft*(tt-mt)+mt,U+$*(tt-mt)+mt],3,Q-2,D);u([L-tt,U+ft*(tt-mt)-mt,L+tt,U+ft*(tt-mt)+mt],3,5,D),u([L+ft*(tt-mt)-mt,U-tt,L+ft*(tt-mt)+mt,U+tt],3,5,D)}let wt=c(Ve(512,512,ft=>{ft.clearRect(0,0,512,512),ft.lineWidth=4;for(let $=0;$<150;$++){let Xt=o()*6.283,Gt=Xt+.5+o()*1.3,Vt=60+o()*185,kt=40+o()*205;ft.strokeStyle=$%3?"#cbb8a6":"#efe8df",ft.beginPath(),ft.moveTo(256+Math.cos(Xt)*Vt,256+Math.sin(Xt)*Vt),ft.quadraticCurveTo(256+Math.cos((Xt+Gt)/2)*235,256+Math.sin((Xt+Gt)/2)*235,256+Math.cos(Gt)*kt,256+Math.sin(Gt)*kt),ft.stroke()}for(let $ of[40,120,190,246])ft.beginPath(),ft.arc(256,256,$,0,7),ft.stroke()}),{alphaTest:.4,side:Ae});h(new Hi(21,48).rotateX(-Math.PI/2),wt,L,Q+.5,U).castShadow=!1,h(new Ce(11.5,9.5,32,28,1,!0),a(2237223,{side:Ae}),tn.basket.x,16.4,tn.basket.y),m(tn.blind,S,-1,a(4880299,{roughness:1}),C)}let k=new Se;k.userData.tap=["lamp","pasek_pd"],i.add(k);let J=new oe({color:15132392,roughness:.6,emissive:0});{let{x:F,y:L}=tn.strip,U=e-.4,j=h(new De(1.6,U,2.6),J,F,U/2+.2,L,k);j.rotation.y=Math.PI/4,j.castShadow=!1,h(new De(20,U,20),Ei,F-7,U/2+.2,L-7,k).castShadow=!1}let z=tn.lamp,it=new Se;it.userData.tap=["room","pokoj_pd"],i.add(it);let rt=new oe({color:16052714,roughness:.4,emissive:0});{let F=a(10719352,{roughness:.4,metalness:.35}),L=[];L.push(f(8,8,3.5,F,z.x,e-4,z.y,it),d([z.x,z.z+34,z.y],[z.x,e-3,z.y],.5,C,it)),L.push(f(7.5,9,13,F,z.x,z.z+20,z.y,it));for(let j=0;j<4;j++)L.push(h(new an(8.6,.8,8,32).rotateX(Math.PI/2),F,z.x,z.z+22+j*3,z.y,it));let U=[[0,-16],[7,-14.5],[12.5,-10],[15.5,-3],[15.5,3],[12.5,10],[9.5,15],[8.5,21]].map(j=>new Ut(...j));L.push(h(new Es(new ws(U).getPoints(36),40),new oe({color:15265778,transparent:!0,opacity:.28,roughness:.05,side:Ae,depthWrite:!1}),z.x,z.z,z.y,it));for(let j=0;j<26;j++){let Q=()=>{let wt=o()*6.283,ft=o()*2-1,$=11*Math.sqrt(1-ft*ft);return[z.x+Math.cos(wt)*$,z.z+ft*11,z.y+Math.sin(wt)*$]},tt=Q(),mt=Q();L.push(d(tt,tt.map((wt,ft)=>wt+(mt[ft]-wt)*.45),.13,C,it))}L.push(h(new Te(5,20,16),rt,z.x,z.z,z.y,it));for(let j of L)j.castShadow=!1}let pt={bulb:kn(i,z.x,z.z,z.y),on:!1,rgb:[255,255,255],power:0},xt={bulb:kn(i,tn.strip.x-13,e/2,tn.strip.y-13),on:!1,rgb:[255,255,255],power:0},_t=(F,L,U,j,Q,tt)=>{Object.assign(F,{on:j,rgb:Q,power:U*(.3+.7*tt)}),F.bulb.set(j,Q,F.power),L.emissive.setRGB(...Q.map(mt=>mt/255),ue),L.emissiveIntensity=j?.4+.6*tt:0,Rt()},Rt=()=>{let F=[pt,xt].reduce((L,U)=>L+(U.on?U.power:0),0);_(F?n.eye("pokoj_pd",F*z.adapt):1,Li([pt,xt],.004),[s])},ut=null,H=F=>{ut?.image.height!==F?.length&&(ut?.dispose(),ut=F&&new si(new Uint8Array(F.length*4),1,F.length),ut&&(ut.colorSpace=ue,ut.magFilter=ut.minFilter=xn),!J.emissiveMap!=!ut&&(J.needsUpdate=!0),J.emissiveMap=ut),J.color.set(F?2763308:15132392),F&&(F.forEach((L,U)=>ut.image.data.set([...L,255],U*4)),ut.needsUpdate=!0)};return{setTime:st,setPicture(F,L){let{material:U,mesh:j}=X[F];U.map=U.emissiveMap=L,j&&(j.visible=!0)},refreshShadows(){pt.bulb.refresh(),xt.bulb.refresh()},setCeiling(F,L,U=1){_t(pt,rt,z.power,F,L,U)},adapt:Rt,setStrip(F,L,U=1){H(null),_t(xt,J,tn.strip.power,F,L,U)},setLeds(F){xt.on||_t(xt,J,tn.strip.power,!0,[255,255,255],1),H(F),J.emissive.set(16777215),J.emissiveIntensity=1;let L=[0,1,2].map(j=>F.reduce((Q,tt)=>Q+tt[j],0)/F.length),U=Math.max(...L);xt.rgb=U?L.map(j=>j*255/U):[0,0,0],xt.power=tn.strip.power*Math.min(1,U/128),xt.bulb.tint(xt.rgb,xt.power),Rt()}}}function xm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=53,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,tub:h,box:u,cyl:f,rod:d,paintWalls:p,respond:v,isLamp:m}=Qn({root:i,mat:t,wallHeight:e,room:"lazienka"}),[g,y,T,_]=Un.room,E=l(16118767,{roughness:.2}),w=l(15855596,{roughness:.3}),x=l(13027789,{roughness:.25,metalness:.3}),S=l(13672524,{roughness:.3,metalness:.25}),Y=l(1842206,{roughness:.5}),b=l(13673062,{roughness:.6}),A=({base:N,joint:et,vein:k,waves:J})=>{let z=a(Ve(1080,1620,(it,rt,pt)=>{let xt=rt/2,_t=pt/9;for(let Rt=0;Rt<2;Rt++)for(let ut=0;ut<9;ut++){let H=Rt*xt,F=ut*_t;it.save(),it.beginPath(),it.rect(H,F,xt,_t),it.clip(),it.fillStyle=N,it.fillRect(H,F,xt,_t);for(let L=0;L<10;L++){it.save(),it.translate(H+o()*xt,F+o()*_t),it.scale(xt*(.1+o()*.2),_t*(.2+o()*.4));let U=it.createRadialGradient(0,0,0,0,0,1),j=o()<.5?"60,50,46":"255,250,244";U.addColorStop(0,`rgba(${j},.05)`),U.addColorStop(1,`rgba(${j},0)`),it.fillStyle=U,it.fillRect(-1,-1,2,2),it.restore()}for(let L=0;L<k.n;L++){let U=H+o()*xt,j=F+o()*_t;it.strokeStyle=L%5?k.color:k.warm,it.lineWidth=.8+o()*1.6,it.beginPath(),it.moveTo(U,j);for(let Q=0;Q<7;Q++)U+=8+o()*22,j+=o()*44-20,it.lineTo(U,j);it.stroke()}if(J)for(let L=0;L<8;L++){let U=H+o()*xt,j=F+_t*(.3+o()*.6);it.strokeStyle="rgba(120,112,106,.2)",it.lineWidth=4,it.beginPath(),it.moveTo(U-34,j+34),it.lineTo(U,j),it.lineTo(U+34,j+34),it.stroke()}it.restore()}it.fillStyle=et;for(let Rt=0;Rt<=9;Rt++)it.fillRect(0,Rt*_t-1.5,rt,3);for(let Rt=0;Rt<=2;Rt++)it.fillRect(Rt*xt-1.5,0,3,pt)}),{roughness:.35,side:Ae});return z.map.wrapS=z.map.wrapT=bn,z.userData={w:180,h:270},z},D={base:"#dedad5",joint:"#8d857d",vein:{n:2,color:"rgba(255,255,255,.5)",warm:"rgba(170,160,150,.35)"}},C=A(D),P=A({...D,waves:!0}),O=A({base:"#635957",joint:"#3d3634",vein:{n:7,color:"rgba(214,206,202,.42)",warm:"rgba(196,142,104,.55)"}});p(Un.walls.map(N=>({...N,tile:N.dark?O:N.n==="w"?P:C})));let X=l(9069895,{roughness:.25}),B=Un.band;for(let{n:N,at:et,span:[k,J],open:z}of Un.walls)for(let[it,rt]of z&&!z[3]?[[k,z[0]-6],[z[1]+6,J]]:[[k,J]]){let pt=N==="s"||N==="e"?[et+.3,et+.9]:[et-.9,et-.3];u(N==="s"||N==="n"?[it,pt[0],rt,pt[1]]:[pt[0],it,pt[1],rt],B,B+2,X).castShadow=!1}let G=(N,et,k)=>{let J=u(N,et,k,C),{position:z,uv:it,normal:rt}=J.geometry.attributes;for(let pt=0;pt<z.count;pt++)it.setXY(pt,((Math.abs(rt.getX(pt))>.5?z.getZ(pt):z.getX(pt))+30)/180,(Math.abs(rt.getY(pt))>.5?z.getZ(pt)+14:z.getY(pt)+(k-et)/2)/270);return J};{let{rect:[N,et,k,J],h:z}=Un.bath,it=[N,et,k,J];G([N,J-3,T-.5,J-.8],.3,z-3.4),G([k,et,T-.5,J-3],.3,z-2),h(it,6,z,17,6,9,E),f(3,3,.8,x,k-34,17,(et+J)/2);let rt=c(new Ce(3.4,3.4,1,24).rotateZ(Math.PI/2),x,N+6.4,z-11,(et+J)/2);rt.castShadow=!1;let{x:pt,shower:xt,z:_t}=Un.mixer;u([pt-14,y+3,pt+14,y+8],_t-2.5,_t+2.5,S,.8);for(let ut of[-1,1])u([pt+ut*9-3,y+.5,pt+ut*9+3,y+4],_t-3,_t+3,S);u([pt-2,y+7,pt+2,y+19],_t-4.6,_t-2.6,S),u([xt-2,y+.5,xt+2,y+5],_t+4,_t+9,S),d([xt,_t-2,y+6],[xt,_t+20,y+9],1.1,S),u([xt-3,y+7,xt+3,y+11],_t+18,_t+27,S,1);let Rt=[[xt,_t-2,y+6],[xt-3,_t-26,y+14],[xt+2,z-34,y+26],[xt+15,z-33,y+28],[pt-4,_t-28,y+13],[pt-3,_t-3,y+6]];c(new zn(new ri(Rt.map(ut=>new lt(...ut))),48,.7,8),S)}{let{rect:[N,et,k,J],bottom:z,top:it}=Un.vanity,rt=(et+J)/2,pt=a(Ve(256,256,H=>{H.fillStyle="#8f8a84",H.fillRect(0,0,256,256);for(let F=0;F<400;F++)H.fillStyle=F%2?"rgba(200,195,188,.12)":"rgba(70,64,58,.12)",H.beginPath(),H.ellipse(o()*256,o()*256,3+o()*16,2+o()*9,o()*3,0,7),H.fill()}),{roughness:.7});u([N+2,et,k,J],z,it-3,pt),u([N-.5,et-.5,k,J+.5],it-3,it,pt);let xt=(z+it-3)/2;for(let[H,F]of[[z,xt-.4],[xt+.4,it-3.4]]){u([N,et+.3,N+2,J-.3],H,F,w);let L=F-7;d([N-3,L,rt-13],[N-3,L,rt+13],.7,x);for(let U of[-12,12])u([N-3,rt+U-1,N,rt+U+1],L-.7,L+.7,x)}h([N+4,rt-25,N+38,rt+25],it,it+14,it+3,1.6,9,E),f(3,3,1,x,N+22,it+3,rt),u([k-7,rt-2.2,k-2.6,rt+2.2],it,it+29,S,.4),u([k-20,rt-2,k-3,rt+2],it+21,it+23.4,S,.4),u([k-9,rt-2,k-3,rt+2],it+29.6,it+31,S,.4);let _t=J-9,Rt=k-14;f(4,4,12,l(12163682,{roughness:.2,transparent:!0,opacity:.85}),Rt,it,_t),f(1.4,2.2,3,S,Rt,it+12,_t),d([Rt,it+14,_t],[Rt,it+19,_t],.6,S),d([Rt,it+19,_t],[Rt-6,it+19,_t],.6,S);let ut=Un.mirror;u([T-3,ut.y-ut.w/2,T-.5,ut.y+ut.w/2],ut.z-ut.h/2,ut.z+ut.h/2,x),u([T-3.3,ut.y-ut.w/2+.4,T-3,ut.y+ut.w/2-.4],ut.z-ut.h/2+.4,ut.z+ut.h/2-.4,l(11977416,{roughness:.08}));for(let[H,F]of Un.switches)u([T-1.6,H,T-.4,F],101,109,w)}{let{rect:[N,et,k,J],h:z}=Un.cistern,{y:it,len:rt,width:pt,top:xt}=Un.toilet;G([N,et,k,J],.3,z);for(let L of[et,J])u([k-.5,L-.5,k+.4,L+.5],.3,z,X);u([k-.5,et,k+.4,J],z-.6,z+.3,X),u([k,it-12,k+1,it+12],85,101,w,.4),u([k+1,it-8,k+1.4,it+4],91,95,E),u([k+1,it+4.6,k+1.4,it+8.6],91,95,E);let _t=rt*.42,Rt=L=>{let U=new ve;return U.moveTo(0,-pt*.46*L),U.lineTo(_t*L,-pt/2*L),U.absellipse(_t*L,0,(rt-_t)*L,pt/2*L,-Math.PI/2,Math.PI/2),U.lineTo(0,pt*.46*L),U.closePath(),U},ut=(L,U,j,Q)=>c(new Oe(Rt(L),{depth:j-U,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2),Q,k+.6,j,it);for(let L=0;L<10;L++){let U=L/9;ut(.55+.43*Math.sin(U*Math.PI/2),9+U*27,12.2+U*27,E)}ut(1,xt-3.4,xt-1.8,w),ut(1.01,xt-1.4,xt+.6,w),f(5.5,5.5,7,l(11022922,{roughness:.3}),N+11,z+.3,it+4),f(5.8,5.8,1.2,S,N+11,z+7.3,it+4);let{x:H,y:F}=Un.paper;d([H,1,F],[H,66,F],.5,S),c(new an(8,.5,8,28).rotateX(Math.PI/2),S,H,1.4,F),c(new an(6.6,.4,8,28).rotateX(Math.PI/2),S,H,32,F),f(5.4,5.4,10,w,H,2,F),c(new Ce(5.4,5.4,10,28).rotateX(Math.PI/2),w,H+4,56,F)}{let{rect:[N,et,k,J],h:z}=Un.rack;for(let F of[N,k-2.4])for(let L of[et,J-2.4])u([F,L,F+2.4,L+2.4],.3,z,b);for(let F of[14,46,z-2]){for(let L of[et+.4,J-2])u([N,L,k,L+1.6],F-2.6,F,b);for(let L=0;L<6;L++)u([N+1+L*5.2,et,N+4.4+L*5.2,J],F,F+1.4,b)}u([N+4,et+5,k-4,J-5],15.4,34,w,1);let it=(N+k)/2,rt=(et+J)/2,pt=[];f(6.5,5,11,Y,it,z-.6,rt);for(let F=0;F<70;F++){let L=o()*6.283,U=5+o()*17,j=30+o()*26,Q=(tt,mt)=>new lt(Math.max(g+2-it,Math.cos(L)*U*tt),mt*j,Math.sin(L)*U*tt);pt.push(new zn(new ri([Q(.12,0),Q(.3,.55),Q(1,1-U/90)]),6,.32,4))}c(us(pt),l(5929541,{roughness:.9}),it,z+9,rt);let[xt,_t,Rt,ut]=Un.rug,H=l(1918807,{roughness:1});u(Un.rug,.4,1.8,H,.5);for(let F=_t+2.6;F<ut-1;F+=4.2)u([xt+1,F-1.7,Rt-1,F+1.7],1,3,H,.95)}{let{rect:[N,et,k,J],h:z,glass:it,column:rt}=Un.shower;h([N,et,k,J],.3,z,2.4,4,3,E),f(5,5,.6,x,N+45,2.4,et+45);let pt=l(12572378,{transparent:!0,opacity:.2,roughness:.05,depthWrite:!1});for(let ut of[[k-2.4,et+2,k-1.8,J-2],[N+2,et+1.8,k-2,et+2.4]])u(ut,z+1,it,pt).castShadow=!1;for(let[ut,H]of[[k-2,J-2],[N+1.4,et+2],[k-2,et+2]])u([ut-1.3,H-1.3,ut+1.3,H+1.3],z,it,x);let xt=(N+k)/2,_t=(et+J)/2;u([xt-.5,et+1.5,xt+.5,et+2.7],z+1,it,x),u([k-2.7,_t-.5,k-1.5,_t+.5],z+1,it,x);for(let ut of[0,1])u(ut?[k-3,et+1,k-1,J]:[N,et+1,k-1,et+3],z,z+1.6,x);c(new Te(1.8,16,12),x,k-.6,105,et+14),c(new Te(1.8,16,12),x,k-14,105,et+.4);let Rt=_-6;d([rt,100,Rt],[rt,212,Rt],1.1,x),u([rt-14,Rt-2.2,rt+14,Rt+2.2],98,102.4,x,1.6);for(let ut of[-8,8])d([rt+ut,100,Rt],[rt+ut,100,_-.5],1.6,x);c(new zn(new ri([[rt,211,Rt],[rt,219,Rt-5],[rt,220,Rt-22],[rt,217,Rt-33],[rt,207,Rt-36]].map(ut=>new lt(...ut))),24,1.1,10),x),f(12,12.5,1.4,x,rt,205,Rt-36),d([rt,190,Rt],[rt,190,_-.5],1,x),d([rt-2,124,Rt-3],[rt+3,130,Rt-12],1.2,x),c(new Ce(5,4.4,2,24).rotateX(1),x,rt+3,129,Rt-14)}{let et=g-4,k=l(5583420,{roughness:.7}),J=l(5008198,{roughness:.8});f(5.5,4.6,10,Y,et,163,366);for(let z=0;z<6;z++){let it=z*1.05,rt=7+z%3*3;c(new Te(1,14,10).scale(6.5,.7,3.6),z%2?k:J,et+Math.cos(it)*4,177+rt,366+Math.sin(it)*rt).rotation.set(0,-it,.6),d([et,172,366],[et+Math.cos(it)*3,176+rt,366+Math.sin(it)*(rt-2)],.35,J)}f(5.2,5.2,11,w,et,163,342);for(let z=0;z<9;z++)c(new pr(2.4,1),z%3?E:J,et+Math.cos(z*2.4)*3.6,163+12.5+z%2*1.5,342+Math.sin(z*2.4)*3.6);for(let z of[323,402]){f(3.8,3.4,6,w,et,163,z);for(let it=0;it<9;it++)d([et,168,z],[et+Math.cos(it*.7)*2.6,176+it%3*2,z+Math.sin(it*.7)*2.6],.5,it%3?l(9404334):J)}}let I=new oe({color:16118508,roughness:.4,emissive:0});for(let[N,et]of Un.pendants){let k=[],J=[[4,0],[11,-17],[7.5,-25]];for(let rt=0;rt<12;rt++){let pt=rt/12*6.283,xt=([_t,Rt])=>new lt(Math.cos(pt)*_t,Rt,Math.sin(pt)*_t);for(let _t=0;_t<2;_t++)k.push(new zn(new Ms(xt(J[_t]),xt(J[_t+1])),1,.35,5))}for(let[rt,pt]of[J[0],J[2]])k.push(new an(rt,.45,6,32).rotateX(Math.PI/2).translate(0,pt,0));let z=216,it=[c(us(k),S,N,z,et),f(3,3,9,S,N,z-8,et),d([N,z,et],[N,e-4,et],.5,Y),f(6,6,3,Y,N,e-4.5,et),c(new Te(4,20,16),I,N,z-14,et)];m(...it)}let V=Un.lamp,st=kn(i,V.x,V.z,V.y);return{refreshShadows:st.refresh,setCeiling(N,et,k=1){let J=V.power*(.3+.7*k);st.set(N,et,J),I.emissive.setRGB(...et.map(z=>z/255),ue),I.emissiveIntensity=N?.4+.6*k:0,v(N?n.eye("lazienka",J*V.adapt):1,Li([{on:N,rgb:et,power:J}],.005),[s])}}}function _m({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=87,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,box:h,cyl:u,rod:f,paintWalls:d,respond:p,isLamp:v}=Qn({root:i,mat:t,wallHeight:e,room:"wiatrolap"}),[m,,g,y]=ai.room,T=l(3421755,{roughness:.6}),_=l(14931656,{roughness:.85}),E=l(13870438,{roughness:.6}),w=l(1710620,{roughness:.6});d(ai.walls);{let{rect:[b,A,D,C],h:P,split:O}=ai.cabinet,{y1:X,h:B,panel:G,rail:[I,V]}=ai.bench;h([b,A,D-2,C-3],.3,P-2,T);for(let N of[.3,O,P-2.2])h([b,A-.4,D+.4,C-2.4],N,N+2.2,E);h([D-2,A+.4,D,C-3],O+2.6,P-2.6,T),h([D-2,A+.4,D,C-3],2.8,O-.4,T),h([D,A+9,D+.4,C-11],16,O-19,l(11124939,{roughness:.08}));for(let[N,et]of[[B,80],[80,114],[114,146],[146,O],[O,P]])h([b+.5,C-3.4,D-.8,C],N+.2,et-.2,_,1.5);let st=(C+X)/2;h([b,C,D-2,X],.3,B-6,T),h([b,C,D,X+.4],B-6,B-4.4,E),h([b,C,D,X+.4],.3,1.8,E);for(let[N,et]of[[C,st],[st,X]]){h([D-2,N+.3,D,et-.3],2.2,B-6.4,T),h([b,N+.15,D+.4,et-.15],B-4.4,B,_,1.6);for(let[k,J]of[[B,86],[86,124],[124,I],[V,G]])h([b,N+.15,b+4,et-.15],k+.2,J-.2,_,1.7)}h([b,C,b+3,X],I,V,E).userData.keep=!0;for(let N=0;N<6;N++){let et=C+9+N*(X-C-18)/5,k=b+3;h([k,et-.8,k+.6,et+.8],I+4,V-3,w),f([k,V-4,et],[k+4.5,V-1,et],.5,w),f([k,I+6,et],[k+3.5,I+7.5,et],.5,w),c(new Te(.9,10,8),w,k+4.5,V-1,et)}}{let{x:b,y:A}=ai.vase,D=[],C=[14865076,12160872];c(new Es([[0,0],[6.5,0],[8,8],[7.4,20],[5.6,31],[6.2,34]].map(O=>new Ut(...O)),8),l(15855595,{roughness:.4,flatShading:!0,side:Ae}),b,.3,A);let P=[[],[]];for(let O=0;O<11;O++){let X=O*2.4,B=5+O%4*2.6,G=92-O%5*7,I=new lt(Math.max(-11,Math.cos(X)*B),G,Math.sin(X)*B),V=new lt(0,28,0);D.push(new zn(new Ms(V,I),1,.3,5));for(let st=0;st<26;st++){let N=.52+.5*st/26,et=V.clone().lerp(I,N),k=st*2.4,J=4.6*Math.sin(Math.PI*Math.min(1,(N-.46)/.62))+.8;P[O%3?0:1].push(new zn(new Ms(et,et.clone().add(new lt(Math.cos(k)*J,7,Math.sin(k)*J))),1,.55,4))}}c(us(D),l(13085548),b,0,A),P.forEach((O,X)=>c(us(O),l(C[X],{roughness:1}),b,0,A))}{let b=a(Ve(512,280,(X,B,G)=>{X.fillStyle="#b9a67a",X.fillRect(0,0,B,G),X.strokeStyle="#ddd2ba",X.lineCap="round";for(let I=0;I<26;I++){X.save(),X.translate(I%7*82+Math.floor(I/7)%2*40,Math.floor(I/7)*82+30),X.rotate(o()*6.283),X.lineWidth=4,X.beginPath(),X.moveTo(-46,0),X.quadraticCurveTo(0,-8,46,0),X.stroke(),X.lineWidth=6;for(let V=-4;V<5;V++)for(let st of[-1,1]){let N=26-Math.abs(V)*3.4;X.beginPath(),X.moveTo(V*10,-3),X.lineTo(V*10+12,st*N-3),X.stroke()}X.restore()}}),{roughness:1}),A=([X,B,G,I],V,st)=>{let N=c(new Ge(G-X,I-B).rotateX(-Math.PI/2),st,(X+G)/2,V,(B+I)/2);N.castShadow=!1};h(ai.mats.leaves,.4,1.2,l(12166778,{roughness:1})),A(ai.mats.leaves,1.3,b),h(ai.mats.entrance,.4,1.2,l(2105636,{roughness:1}));let[D,C,P,O]=ai.mats.entrance;h([D+3,C+3,P-3,O-3],1,1.6,l(2895153,{roughness:1}))}for(let[b,[A,D]]of ai.charms.entries())f([A,D+6,y-1.4],[A,D+22,y-1.4],.3,l(b?3108755:12169892)),c(new Ce(6,6,1.4,b?9:28).rotateX(Math.PI/2),b?l(4166589,{roughness:.3}):l(14011318,{roughness:.3}),A,D,y-1.4),c(new Ce(3.6,3.6,.6,28).rotateX(Math.PI/2),b?l(10474214,{roughness:.3}):l(10850146),A,D,y-2.3);h([ai.switches[0],y-1.6,ai.switches[1],y-.4],101,109,w),h([675,y-1.6,683,y-.4],26,34,w);{let{y0:b,y1:A,z:D}=ai.keys;h([g-1.6,b,g-.4,A],D,D+3,w);for(let C=b+3;C<A;C+=5)f([g-1.4,D,C],[g-3.4,D-2,C],.4,w)}let x=ai.plafon,S=new oe({color:16052974,roughness:.4,transparent:!0,opacity:.4,emissive:0});v(u(x.r,x.r-2,6,S,x.x,e-7,x.y),c(new an(x.r,.9,10,64).rotateX(Math.PI/2),l(16052974,{roughness:.4}),x.x,e-1,x.y));let Y=kn(i,x.x,e-12,x.y);return{refreshShadows:Y.refresh,setCeiling(b,A,D=1){let C=x.power*(.3+.7*D);Y.set(b,A,C),S.emissive.setRGB(...A.map(P=>P/255),ue),S.emissiveIntensity=b?.5+.5*D:0,S.opacity=b?.75:.4,p(b?n.eye("wiatrolap",C*x.adapt):1,Li([{on:b,rgb:A,power:C}],.005),[s])}}}function ym({root:i,mat:t,wallHeight:e,floor:n,ambient:s}){let{mat:r,add:o,box:l,cyl:a,rod:c,paintWalls:h,respond:u,isLamp:f}=Qn({root:i,mat:t,wallHeight:e,room:"garderoba"}),d=r(15328993,{roughness:.85}),p=r(4396863,{roughness:.12,metalness:.15}),v=r(12172480,{roughness:.3,metalness:.4}),m=r(13617859,{roughness:.8});h(Ba.walls);{let{rect:[_,E,w,x],h:S}=Ba.facing,Y=(E+x)/2;l([_,E,w-6,x],.3,7,m),l([_,E,w-2,x],7,S,d),l([w-1.8,E+.2,w,Y-.2],7.4,S-.2,d),l([w-1.8,Y+.2,w-.4,x-.2],7.4,S-.2,v),l([w-.4,Y+.5,w,x-.5],7.8,S-.6,r(11124939,{roughness:.08})),l([w+1.6,Y-5,w+2.8,Y-3.6],78,146,v);for(let b of[82,142])c([w,b,Y-4.3],[w+2,b,Y-4.3],.5,v)}{let{rect:[_,E,w,x],h:S}=Ba.left,Y=(_+w)/2;l([_,E+6,w,x],.3,7,m),l([_,E+2,w,x],7,S,d);for(let[b,A]of[[_,_+1.8],[w-1.8,w]])l([b,E,A,E+2],7,S,d);for(let[b,A]of[[_+2,Y-.2],[Y+.2,w-2]])l([b,E+.2,A,E+2],7.4,S-.2,p)}let g=Ba.lamp,y=new oe({color:16184302,roughness:.4,emissive:0,side:Ae});f(a(5,5,3,d,g.x,e-4,g.y),c([g.x,g.z+24,g.y],[g.x,e-4,g.y],.3,v),o(new Es([[2.2,24],[3.6,23],[6.4,16],[8.4,8],[9,2],[8.4,0]].map(_=>new Ut(..._)),40),y,g.x,g.z,g.y));let T=kn(i,g.x,g.z+2,g.y);return{refreshShadows:T.refresh,setCeiling(_,E,w=1){let x=g.power*(.3+.7*w);T.set(_,E,x),y.emissive.setRGB(...E.map(S=>S/255),ue),y.emissiveIntensity=_?.5+.5*w:0,u(_?s.eye("garderoba",x*g.adapt):1,Li([{on:_,rgb:E,power:x}],.005),[n])}}}function Eh(i,[t,e,n],s=[],{fade:r=.6,base:o=.16,open:l=!1,near:a=40}={}){let c={uLampInv:{value:new Ne},uLampAt:{value:new lt(t,n,e)},uLampColor:{value:new ie(0,0,0)}},h=d=>Number(d).toFixed(2),u=s.map(([d,p,v,m,g])=>`shade *= lampGap(vLampP, vec4(${h(d)}, ${h(p)}, ${h(v)}, ${h(m)}), ${h(g)});`).join(`
`);return{patch:d=>{let p=d.onBeforeCompile,v=d.customProgramCacheKey();d.onBeforeCompile=(m,g)=>{p.call(d,m,g),i.updateWorldMatrix(!0,!1),c.uLampInv.value.copy(i.matrixWorld).invert(),Object.assign(m.uniforms,c),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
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
          }`)},d.customProgramCacheKey=()=>v+"|lamp"+u+r+l+a,d.needsUpdate=!0},set(d,p,v){c.uLampColor.value.setRGB(...p.map(m=>m/255),ue).multiplyScalar(d?v:0)}}}function vm({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,box:r,cyl:o,paintWalls:l,materials:a,isLamp:c}=Qn({root:i,mat:t,wallHeight:e,room:"spizarnia"}),h=s(9409947,{roughness:.45,metalness:.35}),u=s(13216636,{roughness:.9}),f=s(1908257),d=[];l(vh.walls);for(let{rect:[T,_,E,w],h:x,shelves:S,side:Y}of vh.racks){let D=(...C)=>{r(...C).userData.stands=Y};for(let[C,P]of[[T,1],[E,-1]])for(let[O,X]of[[_,1],[w,-1]]){let B=(z,it,rt)=>it>0?[z,z+rt]:[z-rt,z],[G,I]=B(C,P,3.5),[V,st]=B(O,X,.35),[N,et]=B(C,P,.35),[k,J]=B(O,X,3.5);D([G,V,I,st],1,x,h),D([N,k,et,J],1,x,h),D([G,k,I,J],.3,1,f)}for(let C=0;C<S;C++){let P=12+(x-13.2)*C/(S-1);for(let O of[_+.4,w-1.2])D([T+.4,O,E-.4,O+.8],P-4,P,h);for(let O of[T+.4,E-1.2])D([O,_+.4,O+.8,w-.4],P-4,P,h);D([T+1.3,_+1.3,E-1.3,w-1.3],P-1,P+.2,u),d.push([T,_,E,w,P])}}let{x:p,y:v,power:m}=vh.lamp,g=Eh(i,[p,v,e-6],d);for(let T of[...a(),n])g.patch(T);let y=new oe({color:16052974,roughness:.4,emissive:0});return c(o(5.5,5.5,1.6,y,p,e-2,v),o(4,4,.6,y,p,e-2.5,v)),{setCeiling(T,_,E=1){g.set(T,_,m*(.3+.7*E)),y.emissive.setRGB(..._.map(w=>w/255),ue),y.emissiveIntensity=T?1:0}}}function bm(i,t,e){let n=t.length,s={uSoftInv:{value:new Ne},uSoftOn:{value:!1},uSoftAt:{value:t.map(({at:[r,o,l],reach:a})=>new je(r,l,o,a))},uSoftColor:{value:t.map(()=>new lt)}};return{patch(r){let o=r.onBeforeCompile,l=r.customProgramCacheKey();r.onBeforeCompile=(a,c)=>{o.call(r,a,c),i.updateWorldMatrix(!0,!1),s.uSoftInv.value.copy(i.matrixWorld).invert(),Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
            }`)},r.customProgramCacheKey=()=>l+"|soft"+n,r.needsUpdate=!0},set(r,o){o.forEach((l,a)=>s.uSoftColor.value[r+a].set(...l)),s.uSoftOn.value=s.uSoftColor.value.some(l=>l.lengthSq()>0)}}}var Lb=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);function Mf(i,t,e,n,s){return Array.from({length:t},(r,o)=>{let l=e+(n-e)*(o+.5)/t,a=[0,0,0];for(let h=0;h<i.length;h++){let u=Math.exp(-((((h+.5)/i.length-l)/s)**2));for(let f=0;f<3;f++)a[f]+=u*Lb(i[h][f])}let c=1/(s*Math.sqrt(Math.PI)*i.length);return a.map(h=>Math.min(1,h*c))})}var Sf=48;function Th(i,t,{from:e=0,to:n=1,spread:s=.09,tint:r=16777215,strength:o=1}){let l=new si(new Uint8Array(Sf*4),1,Sf),a=64,c=new Uint8Array(a*4);for(let f=0;f<a;f++)c.fill(255*Math.min(1,t((f+.5)/a)),f*4,f*4+4);let h=new si(c,a,1);for(let f of[l,h])f.magFilter=f.minFilter=xn,f.needsUpdate=!0;let u=new He(i,new sn({map:l,alphaMap:h,transparent:!0,blending:ss,depthWrite:!1,toneMapped:!1,side:Ae,color:new ie(r).multiplyScalar(o)}));return u.visible=!1,u.raycast=()=>{},{mesh:u,show(f){u.visible=!!f,f&&(Mf(f,Sf,e,n,s).forEach((d,p)=>l.image.data.set([...d.map(v=>v*255),255],p*4)),l.needsUpdate=!0)}}}var Db=[[/netflix/i,"NETFLIX",["#4a0508","#070303"],"#e50914"],[/prime ?video|amazonvideo|avod/i,"prime video",["#1a98ff","#04244a"],"#ffffff"],[/spotify/i,"Spotify",["#1ed760","#06270f"],"#ffffff"],[/youtube/i,"YouTube",["#ff2a2a","#3a0505"],"#ffffff"],[/disney/i,"Disney+",["#0f58c8","#050c2e"],"#ffffff"],[/hbo|wbd|\bmax\b/i,"HBO Max",["#5a2be0","#0b0620"],"#ffffff"],[/skyshowtime/i,"SkyShowtime",["#7a2fd0","#12062a"],"#ffffff"],[/canal/i,"CANAL+",["#3a3a3e","#060607"],"#ffffff"],[/redlabs|tvn|^player$/i,"Player",["#ff7a1a","#3a1002"],"#ffffff"],[/polsat/i,"Polsat Box Go",["#ffb020","#5a1c00"],"#ffffff"],[/tvp/i,"TVP VOD",["#d3203a","#2a0610"],"#ffffff"],[/apple/i,"Apple TV+",["#4b4b52","#0a0a0c"],"#ffffff"],[/playtv|^tv$|watch tv/i,"TV",["#2f8fd8","#0a2f1c"],"#ffffff"],[/hdmi/i,"",["#3c4c66","#0c1018"],"#ffffff"]];function Nb(i){let t=String(i||"").trim(),[,e,n,s]=Db.find(([r])=>r.test(t))??[0,"",["#3b5f8a","#0c1424"],"#ffffff"];return{text:e||t.slice(0,18)||"TV",colors:n,ink:s}}function Sm(i){if(!i||["off","standby","unavailable","unknown"].includes(i.state))return null;let t=i.attributes||{};return t.app_name||t.source||t.app_id||"TV"}function Mm(i){let{text:t,colors:e,ink:n}=Nb(i),s=document.createElement("canvas");s.width=768,s.height=432;let r=s.getContext("2d"),o=r.createLinearGradient(0,0,500,432);o.addColorStop(0,e[0]),o.addColorStop(1,e[1]),r.fillStyle=o,r.fillRect(0,0,768,432);let l=r.createRadialGradient(170,40,0,170,40,460);l.addColorStop(0,"rgba(255,255,255,.22)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,768,432);let a=150;do r.font=`800 ${a-=6}px system-ui, sans-serif`;while(r.measureText(t).width>620);return r.fillStyle=n,r.textAlign="center",r.textBaseline="middle",r.fillText(t,384,216),s}function wm(i,t,e,[n,s]){let r=t.length,o=c=>Number(c).toFixed(2),l={uDownInv:{value:new Ne},uDownOn:{value:!1},uDownAt:{value:t.map(({at:[c,h,u]})=>new lt(c,u,h))},uDownCone:{value:t.map(({inner:c,outer:h})=>new Ut(h,c))},uDownColor:{value:t.map(()=>new lt)}},a=e.map(c=>`k *= downGap(vDownP, uDownAt[i], vec4(${c.slice(0,4).map(o)}), ${o(c[4])});`).join(`
`);return{uniforms:l,n:r,patch(c){let h=c.onBeforeCompile,u=c.customProgramCacheKey();c.onBeforeCompile=(f,d)=>{h.call(c,f,d),i.updateWorldMatrix(!0,!1),l.uDownInv.value.copy(i.matrixWorld).invert(),Object.assign(f.uniforms,l),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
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
            }`)},c.customProgramCacheKey=()=>u+"|down"+r,c.needsUpdate=!0},set(c,h,u,f){let d=new ie().setRGB(...u.map(p=>p/255),ue).multiplyScalar(f);for(let p=c;p<c+h;p++)l.uDownColor.value[p].set(d.r,d.g,d.b);l.uDownOn.value=l.uDownColor.value.some(p=>p.lengthSq()>0)}}}function Ub(i,t=4,e=48){let n=[],s=[],r=([l,a,c,h])=>{for(let u=0;u<e;u++){let f=u/e*2*Math.PI,d=Math.cos(f),p=Math.sin(f),v=m=>Math.sign(m)*Math.abs(m)**(2/t);n.push(v(d)*a,l,(c+h)/2+v(p)*(h-c)/2)}};i.forEach(r);for(let l=0;l<i.length-1;l++)for(let a=0;a<e;a++){let c=l*e+a,h=l*e+(a+1)%e;s.push(c,c+e,h,h,c+e,h+e)}for(let[l,a]of[[i[0],!1],[i.at(-1),!0]]){let c=n.length/3;r(l);for(let h=1;h<e-1;h++)s.push(c,...a?[c+h+1,c+h]:[c+h,c+h+1])}let o=new Be;return o.setAttribute("position",new he(n,3)),o.setAttribute("uv",new he(new Float32Array(n.length/3*2),2)),o.setIndex(s),o.computeVertexNormals(),o}var wf=(i,t,e,n=i/2)=>{let s=new ve,r=i/2-n,o=t/2-n;return[[r,o],[-r,o],[-r,-o],[r,-o]].forEach(([l,a],c)=>s.absarc(l,a,n,c*Math.PI/2,(c+1)*Math.PI/2)),new Oe(s,{depth:e,bevelThickness:.3,bevelSize:.3,bevelSegments:2,curveSegments:12})};function Em({kit:i,room:t,top:e,tops:n,low:s,clear:r}){let{mat:o,add:l,box:a,cyl:c,rod:h}=i,u=({x:y,y:T,turn:_})=>{let E=(x=new Se)=>({g:x,b:(S,Y,b,A,D=0)=>s(a(S,Y,b,A,D,x)),c:(S,Y,b,A,D,C,P)=>s(c(S,Y,b,A,D,C,P,x)),r:(S,Y,b,A)=>s(h(S,Y,b,A,x)),a:(S,Y,b=0,A=0,D=0)=>s(l(S,Y,b,A,D,x)),l:(S,Y,b)=>s(l(Ub(S,b),Y,0,0,0,x)),face:(S,Y,b,A)=>{let D=E();return D.g.position.set(S,Y,b),D.g.rotation.x=-A,x.add(D.g),D}}),w=E();return w.g.position.set(y,e,T),w.g.rotation.y=_*Math.PI/180,t.add(w.g),w},f=o(1513242,{roughness:.4}),d=o(1052690,{roughness:.16}),p=o(658189,{roughness:.08}),v=o(12172480,{roughness:.25,metalness:.45}),m=o(13948634,{roughness:.18,metalness:.5}),g=o(15526367,{roughness:.35});{let y=u(n.airfryer),T=o(4144450,{roughness:.5}),_=o(12162668,{roughness:.28,metalness:.35}),E=(w,x,S)=>[w,x,-3-S,-3+S];y.l([E(.3,20.4,13.8),E(1.2,21.4,14.8),E(3,21.8,15.4)],f,5),y.l([E(3,21.8,15.4),E(17,22.1,15.7)],T,5),y.l([E(17,22.2,15.8),E(18.4,22.2,15.8)],d,5),y.l([E(18.4,22.1,15.7),E(26.4,21.1,14.7),E(28.2,20.5,14.1),E(29,19.4,13)],T,5),y.l([E(29,19.5,13.1),E(30.8,19.5,13.1),E(31.4,18.9,12.5)],p,5),y.b([-.12,12,.12,12.75],3,17,f);for(let w of[-10.6,10.6])y.a(new Ce(2.1,2.5,4.6,20).rotateX(Math.PI/2),f,w,14.2,14.6),y.a(wf(4.4,13.6,1.1),_,w,9.6,16.8)}{let y=u(n.coffee),T=-2.6;y.b([-11.8,-21.4,11.8,5],.4,34,d,1.2),y.b([-11.8,3,11.8,14.6],18.6,34,d,1.4),y.b([-11.8,4,-10.4,13],4,19.5,d,.4),y.b([10.4,4,11.8,13],4,19.5,d,.4),y.b([-11.8,4,11.8,21.4],.4,4.6,f,1),y.b([-10.2,6,10.2,20],4.6,4.9,v);for(let _=-9;_<=9;_+=1.5)y.b([_-.35,6.4,_+.35,19.6],4.9,5.05,f);y.a(wf(9.4,15.4,.3,2),m,T,25.8,14.4),y.a(wf(8.2,14.2,.4,1.5),p,T,25.8,14.6),y.b([T-3.2,15,T+3.2,15.4],27.4,31.6,o(5333098,{roughness:.25}),.1);for(let _ of[-2,2])for(let E=0;E<4;E++)y.b([T+_-.8,15,T+_+.8,15.42],20.6+E*1.8,21.2+E*1.8,m);y.b([T-3,9.6,T+3,14],15.4,19,d,.8);for(let _ of[-1.3,1.3])y.c(.55,.55,2.4,m,T+_,13.4,12.4);y.b([-10,-5,10,12.4],34,34.3,f,.1);for(let _=-4;_<=11.6;_+=1.7)y.b([-9.4,_-.3,9.4,_+.3],34.3,34.7,v,.1);y.b([-10,-20,10,-6.4],34,34.8,f,.35),y.b([-3,-8.6,3,-7.4],34.8,35.3,d,.2)}{let y=u(n.thermomix),T=o(16053490,{roughness:.16}),_=1.5;y.l([[.4,11,-11.5,12],[1.2,13.4,-14,14.8],[3,15,-15.6,16],[6,16,-16.2,15.6],[10,16.3,-16.3,13.8],[14,16.1,-16.3,11.2],[19,15.3,-16.1,7.6],[24,14,-15.6,4.2],[28,12.6,-14.7,1.8],[30.4,11.4,-13.6,.4],[31.4,10,-12.4,-.8]],T,3),y.l([[12,6.2,_-6.2,_+6.2],[30.2,9.9,_-9.9,_+9.9],[30.8,10.2,_-10.2,_+10.2]],v,2),y.l([[30.6,10.5,_-10.5,_+10.5],[31.8,10.5,_-10.5,_+10.5],[32.8,8.6,_-8.6,_+8.6],[33,4.4,_-4.4,_+4.4]],f,2),y.c(3.5,3.8,1.8,o(14672612,{roughness:.2}),0,32.8,_),y.c(2.6,2.6,.1,v,0,34.6,_),y.l([[14.5,1.5,_+6,_+8.4],[20,1.9,_+7,_+10.4],[27,2.4,_+8.4,_+12.4],[31,2.7,_+8.6,_+13],[32,2.2,_+8.6,_+12.4]],f,3);for(let x of[-11.4,11.4])y.r([x,31,-4],[x,31,5.5],1.35,f),y.a(new Te(1.35,14,10),f,x,31,5.5);let E=y.face(-1.6,7.6,14.9,.52);E.b([-8.4,-1.4,8.4,.7],-5.3,5.3,T,.6),E.b([-7.2,.2,7.2,.9],-4.4,4.4,p,.15);let w=y.face(10.2,7.8,13.6,.52);w.a(new Ce(2.3,2.5,3.2,28).rotateX(Math.PI/2),m),w.a(new Ce(1.9,1.9,.3,28).rotateX(Math.PI/2),T,0,0,1.7)}{let y=u(n.soda);y.b([-6.5,-10,6.5,0],.4,42,d,2.4),y.b([-6.5,-8,6.5,9],29,43,d,2.6),y.b([-6.5,-8,6.5,9],.4,2.4,d,.8),y.c(3.8,4.2,20,r,0,2.6,3.4),y.c(1.6,3.8,5.5,r,0,22.6,3.4)}{let y=u(n.kettle);y.c(8,8.3,2.6,g,0,.2,0),y.l([[3,7.9,-7.9,7.9],[12,7.4,-7.4,7.4],[21,6.7,-6.7,6.7],[22.4,6.2,-6.2,6.2],[23,5,-5,5]],g,2),y.c(4.6,5,.5,o(14276299,{roughness:.4}),0,22.9,0),y.b([-8.2,-1.8,-5,1.8],19.6,22,g,.8),y.a(new zn(new ri([[5.6,21],[9.4,21.4],[11.8,19.4],[12.2,12],[11.6,6.6],[9.6,5],[6.8,5.4]].map(([T,_])=>new lt(T,_,0))),32,1.15,10),g),y.b([-2.1,6,2.1,7.5],15.6,18.4,new sn({color:4156415,toneMapped:!1}));for(let T of[-1.2,1.2])for(let _ of[11.6,13.6])y.b([T-.6,6.4,T+.6,7.8],_,_+.6,v);y.b([-.8,7,.8,9.2],.9,2.2,f,.3)}}var Tm=["kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"];function Am({root:i,kit:t,season:e,wallHeight:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,paintWalls:h}=t,u=19,f=()=>(u=u*16807%2147483647)/2147483647,d=(K,q,ct=i)=>{let dt=new Se;return dt.userData.tap=[K,q],ct.add(dt),dt},p=d("surface","kuchnia"),v=K=>(K.userData.stands=-1,K),m=t.track(new oe({color:15855854,roughness:.1})),g=t.track(new oe({color:723725,roughness:.08})),y=s(11118500,{roughness:.8}),T=s(15658475,{roughness:.3}),_=s(1315862,{roughness:.95}),E=s(1513242,{roughness:.4}),w=s(12172480,{roughness:.25,metalness:.45}),x=s(2500651,{roughness:.6}),S=s(3816255,{roughness:.45}),Y=s(12618316,{roughness:.6});h(rn.walls);let b=220,A=64,D=Ve(1024,300,(K,q,ct)=>{K.fillStyle="#c99a62",K.fillRect(0,0,q,ct);for(let at=0;at<420;at++)K.fillStyle=`rgba(${["150,100,52","226,184,126","178,126,70"][at%3]},${.08+f()*.16})`,K.fillRect(f()*q-100,f()*ct,120+f()*420,1+f()*3);let dt=(at,ht,Tt,qt,nt)=>{K.strokeStyle=`rgba(74,44,20,${nt})`,K.lineWidth=qt,K.beginPath(),K.moveTo(at,ht),K.bezierCurveTo(at+Tt*.3,ht+f()*8-4,at+Tt*.6,ht+f()*8-4,at+Tt,ht+f()*6-3),K.stroke()};for(let at=0;at<46;at++)dt(f()*q,f()*ct,40+f()*160,.8+f()*1.6,.22+f()*.4);for(let at=0;at<7;at++){let ht=f()*q,Tt=20+f()*(ct-40);K.fillStyle="rgba(88,54,26,.55)",K.beginPath(),K.ellipse(ht,Tt,7,4,0,0,7),K.fill();for(let qt of[-7,7])dt(ht-40,Tt+qt,80,1,.3)}});D.wrapS=D.wrapT=bn;let C=r(D,{roughness:.45}),P=(K,q,ct=p)=>{let{position:dt,normal:at,uv:ht}=K.attributes;for(let Tt=0;Tt<dt.count;Tt++){let qt=[dt.getX(Tt),dt.getZ(Tt)],nt=Math.abs(q?at.getZ(Tt):at.getX(Tt))>.7;ht.setXY(Tt,(nt?dt.getY(Tt):qt[q])/b,(Math.abs(at.getY(Tt))>.7||nt?qt[1-q]:dt.getY(Tt))/A)}return o(K,C,0,0,0,ct)},O=([K,q,ct,dt],at,ht)=>new De(ct-K,ht-at,dt-q).translate((K+ct)/2,(at+ht)/2,(q+dt)/2),[X,,B,G]=rn.room,{depth:I,top:V,thick:st,plinth:N,upper:et}=rn,k=V-st,J={e:(K,q,ct,dt)=>[B-dt,K,B-ct,q],w:(K,q,ct,dt)=>[X+ct,K,X+dt,q],s:(K,q,ct,dt)=>[K,G-dt,q,G-ct]},z=(K,q,ct,dt,at,ht,Tt=m)=>l(J[K](q+.2,ct-.2,ht-1.9,ht),dt,at,Tt,.3,p),it=(K,q,ct,dt,at)=>at.slice(1).forEach((ht,Tt)=>v(z(K,q,ct,at[Tt]+.2,ht-(Tt<at.length-2?1.8:.4),dt))),rt=(K,q,ct,dt=k)=>{v(l(J[K](q,ct,.5,I-2),N,dt,y,0,p)),v(P(O(J[K](q,ct,.5,I-6),.4,N),K==="s"?0:1))},pt=rn.east,xt=rn.west,_t=rn.south,Rt=G-I;rt("s",X+I-2,B-I+2),rt("e",pt.tower[1],G-.5),rt("w",xt.end,xt.bowl[1]-2),rt("w",xt.bowl[1]-2,xt.bowl[3]+2,76),rt("w",xt.bowl[3]+2,G-.5),v(l(J.w(xt.bowl[1]-2,xt.bowl[3]+2,.5,3),76,k,y,0,p));let ut=[N+.3,k-2];{let K=B-I-_t.filler;for(let q of _t.doors)v(z("s",K-q,K,...ut,I)),K-=q;for(let[q,ct]of[[B-I-_t.filler,B-I],[X+I,K]])v(z("s",q,ct,...ut,I-.6))}for(let K of["e","w"])v(z(K,Rt-5,Rt,...ut,I-.6));v(z("e",pt.tower[1],pt.hob[0],...ut,I)),it("e",...pt.hob,I,[N,...rn.drawers,k]),v(z("w",xt.split,Rt-5,...ut,I)),it("w",xt.end,xt.split,I,[N,...rn.drawers,k]),v(l(J.w(xt.end-1.8,xt.end,.5,I),.4,k,T,.2,p));let H=Wn.find(K=>K.id==="kuchnia"),F=I+2,L=xt.bowl,U=(K,q)=>{let ct=at=>at.map(ht=>new Ut(...ht)),dt=new ve(ct(K));return q&&dt.holes.push(new yn(ct(q))),new Oe(dt,{depth:st,bevelEnabled:!1}).rotateX(Math.PI/2).translate(0,V,0)},j=([K,q,ct,dt])=>[[K,q],[ct,q],[ct,dt],[K,dt]],Q=G-.5;v(P(U(j([X+.5,xt.end-1.8,X+F,Q]),j([L[0]+1,L[1]+1,L[2]-1,L[3]-1])),1)),v(P(U(j([B-F,pt.tower[1],B-.5,Q])),1)),v(P(U(j([X+F+.1,G-F,B-F-.1,Q])),0)),P(U(j([H.rect[0]+.2,Q,H.rect[2]-.2,H.rect[3]-H.depth-3.6])),0),P(O(J.e(pt.tower[1],Q,.5,1.6),V,et.z0),1),P(O(J.w(xt.end,Q,.5,1.6),V,et.z0),1);for(let[K,q]of[[X+1.6,H.rect[0]],[H.rect[2],B-1.6]])P(O(J.s(K,q,.5,1.6),V,et.z0),0);for(let[K,q]of[["e",pt.uppers],["w",xt.uppers]]){let ct=et.mid;l(J[K](q[0],q.at(-1),.5,et.depth-2),et.z0,et.z1,T,0,p),q.slice(1).forEach((dt,at)=>{z(K,q[at],dt,et.z0+.1,ct-1.8,et.depth),z(K,q[at],dt,ct+.2,et.z1,et.depth)})}{let[K,q]=pt.tower,ct=rn.towerH,dt=(Ft,$t,Kt,Ot=I)=>z("e",K,q,Ft,$t,Ot,Kt),at=B-I;l(J.e(K,q,.5,I-2),N,ct,T,0,p),P(O(J.e(K,q,.5,I-6),.4,N),1),dt(N+.2,36.4,m),dt(38.3,65.4,m),dt(65.4,68.2,T,I-1.5);let ht=[68.7,128.2],Tt=[129.7,169];dt(...ht,g,I+.4),dt(...Tt,g,I+.4),dt(171.9,ct,m);let qt=new sn({color:16722464,toneMapped:!1}),nt=at-.55,yt=(Ft,$t,Kt,Ot,Pt,Ct=.2)=>{let Ht=l([nt-Ct,Ft,nt+.2,$t],Kt,Ot,Pt,0,p);return Ht.castShadow=!1,Ht},vt=s(2500394,{roughness:.15}),Nt=s(3947841,{roughness:.4});yt(K+9,q-9,78.5,110.5,vt),yt(K,q,116.7,117.2,Nt),yt(K+26,K+34,121.5,123.5,qt,.25),l([at-5,K+5,at-3.4,q-5],113,114.5,E,.5,p);for(let Ft of[K+7,q-7])l([at-3.6,Ft-1,at,Ft+1],113.2,114.3,E,0,p);yt(K+11,q-23,139.5,154.5,vt),yt(q-14.2,q-13.8,Tt[0]+.5,Tt[1]-.5,Nt),yt(q-10,q-4.5,160.5,162.7,qt,.25);for(let Ft=0;Ft<6;Ft++)yt(q-8.5,q-6,140.5+Ft*2.8,140.9+Ft*2.8,Nt)}let tt=new oe({color:9407108,transparent:!0,opacity:.22,roughness:.05,depthWrite:!1}),mt=new oe({color:14674154,transparent:!0,opacity:.38,roughness:.05,depthWrite:!1});{let[K,q,ct,dt]=rn.display.rect,at=rn.display.h,ht=[92,130];for(let nt of[[K,q+2,K+1.8,dt],[ct-1.8,q+2,ct,dt]])l(nt,N,at,T,0,p);l([K+1.8,dt-1.5,ct-1.8,dt],N,at,Y,0,p),l([K,q+2,ct,dt],at-1.8,at,T,0,p),P(O([K+1,q+6,ct,dt],.4,N),0);for(let nt of[N,48,ht[0]-1.8,110,ht[1],160,190])P(O([K+1.8,q+2.4,ct-1.8,dt-1.5],nt,nt+1.8),0);P(O([(K+ct)/2-.9,q+2.4,(K+ct)/2+.9,dt-1.5],ht[0],ht[1]),0);for(let[nt,yt]of[[N+.3,ht[0]-2],[ht[1]+2,at]]){let vt=(Ft,$t,Kt,Ot)=>[[Ft,$t],[Kt,$t],[Kt,Ot],[Ft,Ot]].map(Pt=>new Ut(...Pt)),Nt=new ve(vt(K,nt,ct,yt));Nt.holes.push(new yn(vt(K+7,nt+7,ct-7,yt-7))),o(new Oe(Nt,{depth:2,bevelEnabled:!1}),m,0,0,q,p),o(new Ge(ct-K-14,yt-nt-14).rotateY(Math.PI),tt,(K+ct)/2,(nt+yt)/2,q+1,p).castShadow=!1}let Tt=(nt,yt,vt,Nt,Ft)=>{a(Nt,Nt*.8,Ft,mt,nt,vt,yt,p).castShadow=!1},qt=(K+ct)/2;for(let nt of[131.8,161.8,191.8])for(let yt of[-9,0,9])Tt(qt+yt,q+15,nt,3.2,11);for(let[nt,yt]of[[-9,111.8],[9,111.8]])Tt(qt+nt,q+14,yt,4.2,14);[[3096362,1710620],[8014366,13213770],[2106410,10132898],[5909020,1710620]].forEach(([nt,yt],vt)=>{let Nt=qt+(vt%2?7:-7),Ft=vt<2?N+1.8:49.8;a(3.6,3.6,17,s(nt,{roughness:.15}),Nt,Ft,q+15,p),a(1.3,3.4,5,s(nt,{roughness:.15}),Nt,Ft+17,q+15,p),a(1.4,1.4,5,s(yt,{roughness:.4}),Nt,Ft+22,q+15,p)})}{let[K,q,ct]=rn.fridge.at,{h:dt,d:at,split:ht}=rn.fridge,Tt=K+at,qt=6;l([K,q+.3,Tt-7.5,ct-.3],2,dt-1,_,.5,p),l([Tt-7,q+.5,Tt-2,ct-.5],.4,qt,E,0,p);for(let[Ot,Pt]of[[q,ht-.3],[ht+.3,ct]])l([Tt-7,Ot,Tt,Pt],qt,dt,g,1.6,p);for(let Ot of[ht-4,ht+4]){l([Tt+2.6,Ot-1.3,Tt+4.6,Ot+1.3],66,142,g,.8,p);for(let Pt of[69,139])l([Tt-.5,Ot-1,Tt+3,Ot+1],Pt-1.5,Pt+1.5,E,0,p)}let nt=(Ot,Pt,Ct,Ht,Bt,ce=.25)=>{let Qt=l([Tt-.4,Ot,Tt+ce,Pt],Ct,Ht,Bt,0,p);return Qt.castShadow=!1,Qt},[yt,vt]=[ht+9,ct-5];nt(yt,vt,74,124,S,.35),nt(yt+1.2,vt-1.2,75.2,109,s(328966,{roughness:.6}),.45),nt(yt+1.2,vt-1.2,75.2,77.5,S,1.6);for(let Ot of[yt+8,vt-8])nt(Ot-2.6,Ot+2.6,98,108,w,.9);let Nt=new sn({color:3842303,toneMapped:!1});nt((yt+vt)/2+.4,(yt+vt)/2+1.8,115,116.4,Nt,.5);let Ft=s(3816255,{roughness:.4}),[$t,Kt]=[q+3.5,ht-7.5];for(let Ot of[90,124])nt($t,Kt,Ot,Ot+.4,Ft);for(let Ot of[$t,Kt])nt(Ot-.2,Ot+.2,90,124.4,Ft);nt(q+4,q+12,dt-9,dt-8,w)}v(l([B-56.8,(pt.hob[0]+pt.hob[1])/2-29.5,B-4.8,(pt.hob[0]+pt.hob[1])/2+29.5],V,V+.6,s(789518,{roughness:.35}),.2,p));{let[K,q,ct,dt]=xt.sink,[at,ht]=xt.tap,Tt=V+.9,qt=s(13948634,{roughness:.18,metalness:.5}),nt=s(1052947,{roughness:.6}),yt=new ve(j(xt.sink).map(Bt=>new Ut(...Bt)));yt.holes.push(new yn(j([L[0]+.6,L[1]+.6,L[2]-.6,L[3]-.6]).map(Bt=>new Ut(...Bt)))),v(o(new Oe(yt,{depth:.9,bevelEnabled:!1}).rotateX(Math.PI/2),x,0,Tt,0,p)),v(t.tub(L,77,Tt-.1,78.6,.8,4,x));for(let Bt of[11,18.4,25.7,33])v(l([K+Bt-.8,L[3]+.4,K+Bt+.8,dt-3.3],Tt-.2,Tt+.35,x,.25,p));for(let[Bt,ce,Qt,en]of[[K+3.3,dt-3.4,ct-3.3,dt-3.1],[K+3.2,L[3],K+3.5,dt-3.2],[ct-3.5,L[3],ct-3.2,dt-3.2]])v(l([Bt,ce,Qt,en],Tt,Tt+.06,nt,0,p));let vt=(L[0]+L[2])/2,Nt=L[1]+26;v(a(5.7,5.7,.4,w,vt,78.6,Nt,p)),v(a(3.9,3.9,.1,nt,vt,79,Nt,p)),v(a(1.9,1.9,.5,qt,vt,79,Nt,p)),v(a(2,2,.5,qt,K+37.5,Tt,ht,p));let Ft=new Se;Ft.position.set(at,Tt,ht),Ft.rotation.y=Math.atan2(ht-Nt,vt-at)+.25,p.add(Ft);let $t=(...Bt)=>v(a(...Bt,Ft)),Kt=7.65,Ot=23.15;$t(2.65,2.65,.9,qt,0,0,0),$t(2.25,2.25,8.4,x,0,.9,0),$t(1.2,1.2,Ot-9.3,x,0,9.3,0);let Pt=170*Math.PI/180;v(o(new an(Kt,1.2,12,28,Pt).rotateY(Math.PI),x,Kt,Ot,0,Ft));let Ct=Kt-Math.cos(Pt)*Kt,Ht=Ot+Math.sin(Pt)*Kt;v(c([Ct,Ht,0],[Ct+Math.sin(Math.PI-Pt)*1.8,Ht-1.8,0],1.22,qt,Ft)),v(c([0,4.4,0],[-6.8,4.4,0],2.05,x,Ft)),v(c([-5.7,5,0],[-5.7,11.9,0],.55,x,Ft))}Em({kit:t,room:p,top:V,tops:rn.tops,low:v,clear:mt});let wt=s(15722972,{roughness:1});t.blind(rn.blind,G,-1,wt,s(9077624,{roughness:.5,metalness:.3}));let ft=d("lamp","gwiazdy_kuchnia",e),$=new oe({color:13885168,transparent:!0,opacity:.75,roughness:.2,emissive:7317759,emissiveIntensity:0}),Xt=new oe({color:11126e3,roughness:.3,emissive:3112447,emissiveIntensity:0});ft.userData.wall=[1,G];let Gt=new sn({map:Ve(64,64,(K,q)=>{let ct=K.createRadialGradient(q/2,q/2,0,q/2,q/2,q/2);ct.addColorStop(0,"rgba(214,232,255,1)"),ct.addColorStop(.22,"rgba(120,176,255,.75)"),ct.addColorStop(1,"rgba(120,176,255,0)"),K.fillStyle=ct,K.fillRect(0,0,q,q)}),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0});{let K=rn.blind,q=G-4,ct=[],dt=yt=>(yt.castShadow=!1,ft.add(yt),yt);rn.stars.forEach(([yt,vt,Nt],Ft)=>{let $t=Nt?11:6,Kt=$t*.42,Ot=(Ht,Bt)=>Array.from({length:10},(ce,Qt)=>{let en=Math.PI/2+Qt*Math.PI/5,Rn=Qt%2?Bt:Ht;return new Ut(Math.cos(en)*Rn,Math.sin(en)*Rn)}),Pt=new ve(Ot($t,Kt));Nt&&Pt.holes.push(new yn(Ot($t*.72,Kt*.72)));let Ct=dt(new He(new Oe(Pt,{depth:1,bevelEnabled:!1}).translate(0,0,-.5),$));Ct.position.set(yt,vt,q),Ct.rotation.y=[.5,-.35,.1,.3,-.6,.15,-.3,.2][Ft%8];for(let Ht=0;Ht<10;Ht++)if(Nt||Ht%2===0){let Bt=Math.PI/2+Ht*Math.PI/5,ce=(Ht%2?Kt:$t*(Nt?.8:.6))*(Nt?.88:1),Qt=Math.cos(Bt)*ce;ct.push([yt+Qt*Math.cos(Ct.rotation.y),vt+Math.sin(Bt)*ce,q-Qt*Math.sin(Ct.rotation.y)])}c([yt,vt+$t,q],[yt,K.z-2,q],.15,wt,ft).castShadow=!1;for(let Ht=vt+$t+8,Bt=Ft;Ht<K.z-4;Ht+=10,Bt++)ct.push([yt+(Bt%2?1.6:-1.6),Ht,q]);dt(new He(new Te(Nt?11:7,8,6),Ei)).position.set(yt,vt,q)});let at=new Ne,ht=dt(new jn(new Te(.75,8,6),Xt,ct.length));ct.forEach(([yt,vt,Nt],Ft)=>ht.setMatrixAt(Ft,at.makeTranslation(yt,vt,Nt)));let Tt=G-12,qt=ct.filter(([yt,vt])=>yt>K.span[0]+3&&yt<K.span[1]-3&&vt>K.bottom&&vt<K.z-9),nt=dt(new jn(new Ge(7,7).rotateY(Math.PI),Gt,qt.length));nt.raycast=()=>{},nt.receiveShadow=!1,qt.forEach(([yt,vt],Nt)=>nt.setMatrixAt(Nt,at.makeTranslation(yt,vt,Tt)))}let Vt=rn.pendant,kt=s(15790060,{roughness:.5}),te=s(12884554,{roughness:.3,metalness:.45}),jt={},fe=K=>K.traverse(q=>{q.isMesh&&(q.castShadow=!1)});{let K=d("lamp","kuchnia_sufit"),q=Vt.a/2,ct=at=>[Vt.x-at,Vt.y-at,Vt.x+at,Vt.y+at],dt=jt.kuchnia_sufit=new oe({color:16052972,roughness:.4,emissive:0});l(ct(6),n-3.4,n-.4,kt,.4,K),l(ct(3),n-4,n-3.4,Y,0,K),c([Vt.x,n-4,Vt.y],[Vt.x,Vt.z+Vt.h,Vt.y],.3,kt,K),l(ct(q),Vt.z,Vt.z+11,kt,.2,K),l(ct(q+.1),Vt.z+11,Vt.z+14.5,Y,0,K),l(ct(q),Vt.z+14.5,Vt.z+Vt.h,kt,.2,K),o(new Ce(q-.6,q-.6,.6,24),dt,Vt.x,Vt.z-.1,Vt.y,K),o(new Te(16,10,8).scale(1,1.6,1),Ei,Vt.x,Vt.z+18,Vt.y,K),fe(K)}{let K=d("lamp","kuchnia_blat"),q=jt.kuchnia_blat=new oe({color:16052972,roughness:.4,emissive:0});for(let ct of rn.spots.xs)a(4.8,4.8,11,kt,ct,n-11.4,rn.spots.y,K),a(4.2,4.2,.5,te,ct,n-11.7,rn.spots.y,K),a(2.9,2.9,.4,q,ct,n-11.95,rn.spots.y,K),o(new Te(12,10,8),Ei,ct,n-7,rn.spots.y,K);fe(K)}let R=wm(i,[{at:[Vt.x,Vt.y,Vt.z-.5],inner:.72,outer:.05},...rn.spots.xs.map(K=>({at:[K,rn.spots.y,n-12],inner:.93,outer:.5}))],[[X,xt.end,X+F,G,V-.5],[B-F,pt.tower[1],B,G,V-.5],[X,G-F,B,G,V-.5],[X,xt.end,X+et.depth,G,et.z0+.5],[B-et.depth,pt.tower[1],B,G,et.z0+.5]],[X,552]),M=K=>{let q=K.onBeforeCompile,ct=K.customProgramCacheKey(),dt=at=>at.toFixed(2);K.onBeforeCompile=(at,ht)=>{q.call(K,at,ht),at.fragmentShader=at.fragmentShader.replace("#include <opaque_fragment>",`{
          vec3 eyeP = (uDownInv * vec4(cameraPosition, 1.0)).xyz, look = normalize(vDownP - eyeP), nrm = normalize(mat3(uDownInv) * inverseTransformDirection(normal, viewMatrix)), ray = reflect(look, nrm);
          float fres = 0.06 + 0.32 * pow(1.0 - clamp(-dot(look, nrm), 0.0, 1.0), 4.0);
          vec3 around = (reflectedLight.indirectDiffuse + reflectedLight.directDiffuse + totalEmissiveRadiance) / max(diffuseColor.rgb, vec3(0.003));
          vec3 env = mix(vec3(0.42, 0.40, 0.38), vec3(0.95), smoothstep(-0.25, 0.35, ray.y));
          float t = (${dt(G)} - vDownP.z) / max(ray.z, 0.001); vec3 q = vDownP + ray * t;
          if (ray.z > 0.001) env += 1.6 * smoothstep(${dt(H.rect[0])}, ${dt(H.rect[0]+6)}, q.x) * (1.0 - smoothstep(${dt(H.rect[2]-6)}, ${dt(H.rect[2])}, q.x)) * smoothstep(${dt(V)}, ${dt(V+6)}, q.y) * (1.0 - smoothstep(${dt(rn.blind.bottom-6)}, ${dt(rn.blind.bottom)}, q.y));
          env *= mix(1.0, 0.35, smoothstep(0.5, 0.9, nrm.y));                 // płyta: nad nią jest ciemny spód szafek
          outgoingLight += around * env * fres * 0.8;
          if (uDownOn) for (int i = 0; i < ${R.n}; i++) {
            vec3 d = uDownAt[i] - vDownP; float along = dot(d, ray), miss = length(d - ray * along);
            if (along > 0.0) outgoingLight += uDownColor[i] * (0.9 * (1.0 - smoothstep(3.0, 5.0, miss)) + 0.10 * (1.0 - smoothstep(4.0, 26.0, miss)));
          }
        }
        #include <opaque_fragment>`)},K.customProgramCacheKey=()=>ct+"|lakier",K.needsUpdate=!0},ot={kuchnia_sufit:{power:Vt.power,first:0,count:1,on:!1,rgb:[255,255,255],level:0},kuchnia_blat:{power:rn.spots.power,first:1,count:3,on:!1,rgb:[255,255,255],level:0}};return{patch(K){R.patch(K),(K===m||K===g)&&M(K)},lamps:Object.values(ot),setLamp(K,q,ct=[255,255,255],dt=1){let at=q?.3+.7*dt:0;if(K==="gwiazdy_kuchnia"){Xt.emissiveIntensity=1.6*at,$.emissiveIntensity=.55*at,Gt.opacity=.8*at;return}let ht=ot[K];Object.assign(ht,{on:q,rgb:ct,level:ht.power*at}),R.set(ht.first,ht.count,ct,ht.level),jt[K].emissive.setRGB(...ct.map(Tt=>Tt/255),ue),jt[K].emissiveIntensity=at}}}var Rm=["jadalnia_2","jadalnia_1"];function Cm({root:i,kit:t,season:e,wallHeight:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,paintWalls:h}=t,u=77,f=()=>(u=u*16807%2147483647)/2147483647,d=(H,F,L=i)=>{let U=new Se;return U.userData.tap=[H,F],L.add(U),U},p=d("surface","jadalnia"),v=s(15921389,{roughness:.22}),m=s(1776414,{roughness:.42}),g=s(723725,{roughness:.7}),y=s(12172480,{roughness:.25,metalness:.45}),T=s(15000287,{roughness:.4});h(cs.walls);let{x:_,y:E,l:w,w:x,h:S}=cs.table,Y=t.track(v.clone());Y.roughness=.08;{let H=r(Ve(64,256,(U,j,Q)=>{U.fillStyle="#b89d80",U.fillRect(0,0,j,Q);for(let tt=0;tt<90;tt++)U.fillStyle=`rgba(${f()<.5?"120,92,66":"214,190,162"},${.1+f()*.18})`,U.fillRect(f()*j,f()*Q,1+f()*2,30+f()*120)}),{roughness:.7});l([_-w/2,E-x/2,_+w/2,E+x/2],S-4,S,Y,.4,p);let F=l([_-62,E-28,_+62,E+28],S-12,S-4,v,0,p).geometry.attributes.position;for(let U=0;U<F.count;U++)F.getY(U)<0&&F.setXYZ(U,F.getX(U)*.985,F.getY(U),F.getZ(U)*.96);l([_-55,E-27,_+55,E+27],.4,4.4,v,.3,p);let L=(U,j,Q)=>{let wt=new ve([[-j*34-11,S-12],[-j*34+11,S-12],[j*34+11,4.4],[j*34-11,4.4]].map(Xt=>new Ut(...Xt))),ft=new Oe(wt,{depth:15,bevelEnabled:!1}),$=ft.attributes.uv;for(let Xt=0;Xt<$.count;Xt++)$.setXY(Xt,$.getX(Xt)/60,$.getY(Xt)/90);o(ft,Q,_,0,U,p)};L(E-16,1,H),L(E+1,-1,v)}let b=s(3107381,{roughness:.55,side:Ae}),A=s(4950591,{roughness:.55,side:Ae}),D=s(15987170,{roughness:.7,side:Ae}),C=(H,F,L,U,j)=>{let Q=[],tt=[];for(let{a:ft,reach:$,rise:Xt,sag:Gt,width:Vt,from:kt}of H){let te=Math.cos(ft),jt=Math.sin(ft),fe=M=>[$*M**1.25,Xt*Math.sin(M*Gt)/Math.sin(Math.min(Gt,Math.PI/2))],R=Q.length/3;for(let M=0;M<=9;M++){let ot=M/9,[K,q]=fe(ot),ct=(ot-kt)/(1-kt),dt=ct<=0?.35:Math.max(.3*(1-ct),Vt/2*Math.sin(Math.PI*Math.min(1,ct)**.75));for(let at of[-1,0,1])Q.push(te*K-jt*at*dt,q+Math.abs(at)*dt*.28,jt*K+te*at*dt);if(M<9)for(let at of[0,1]){let ht=R+M*3+at;tt.push(ht,ht+3,ht+1,ht+1,ht+3,ht+4)}}}let wt=new Be;return wt.setAttribute("position",new he(Q,3)),wt.setIndex(tt),wt.computeVertexNormals(),o(wt,F,L,U,j,p)},P=({x:H,y:F,r:L,h:U,leaves:j,blooms:Q},tt)=>{let mt=Array.from({length:j},(wt,ft)=>{let $=(ft+.5)/j;return{a:ft*2.4+f()*.3,reach:L*(.3+.7*$)*(.88+f()*.12),rise:U*(1-.5*$)*(.88+f()*.12),sag:1.45+$*.95,width:L*(.27+f()*.07),from:.4}});C(mt.filter((wt,ft)=>ft%3),b,H,tt,F),C(mt.filter((wt,ft)=>ft%3===0),A,H,tt,F),C(Array.from({length:Q},(wt,ft)=>({a:.6+ft*2.3,reach:L*.5,rise:U*1.12,sag:1.5,width:L*.2,from:.8})),D,H,tt,F)};{let H=cs.plant,F=s(13213770,{roughness:.25,metalness:.45});a(5.6,5,7.5,m,H.x,S,H.y,p),a(5.7,5.6,4,F,H.x,S+7.5,H.y,p),P(H,S+10);let L=cs.floorPlant;a(17,13,28,s(9277588,{roughness:.6}),L.x,.4,L.y,p),a(15.5,15.5,.6,s(3812386,{roughness:1}),L.x,28,L.y,p),P(L,27)}let O=new Se;e.add(O);let X=s(12850716,{roughness:.95}),B=new oe({transparent:!0,roughness:1,map:Ve(256,256,Ob)});t.track(B);let G=43,I=56,V=.13,st=et(),N=(H,F,L)=>{let U=ft=>{let $=new Se;return $.position.set(H,0,F),$.rotation.y=L,ft.add($),$},j=U(p),Q=(ft,$,Xt,Gt,Vt=0,kt=j)=>o(ft,$,Xt,Gt,Vt,kt);Q(st.sled,y,0,.4),Q(st.legBack,T,0,0),Q(st.legFront,m,0,0),Q(st.seat,m,0,0);let tt=new Se;tt.position.set(-19,44,0),tt.rotation.z=V,j.add(tt),Q(st.pad,m,-2.2,0,0,tt),Q(st.shell,v,-4.2,0,0,tt);for(let ft of[10,17,24,31,38])Q(st.seam,g,1.85,ft,0,tt);Q(st.handle,y,-1,I-1.6,0,tt);let mt=U(O),wt=new Se;wt.position.copy(tt.position),wt.rotation.copy(tt.rotation),mt.add(wt),Q(st.cover,X,-1.2,I-21.6,0,wt),Q(st.print,B,-6.35,I-23,0,wt).castShadow=!1};for(let H of cs.chairs)N(H,E-cs.seat,-Math.PI/2),N(H,E+cs.seat,Math.PI/2);function et(){let H=kt=>new ve(kt.map(te=>new Ut(...te))),F=(kt,te,jt)=>new Oe(kt,{depth:te-2*jt,bevelEnabled:jt>0,bevelThickness:jt,bevelSize:jt,bevelOffset:-jt,bevelSegments:3,curveSegments:16}).translate(0,0,jt),L=G/2,U=G/2-3,j=H([[-U,0],[U,0],[L,I],[8.5,I]]);j.absarc(0,I,8.5,0,Math.PI,!0),j.lineTo(-L,I),j.closePath();let Q=(kt,te=0)=>kt.rotateY(Math.PI/2).translate(te,0,0),tt=[17,38],mt=[-19,3],wt=Math.hypot(tt[0]-mt[0],tt[1]-mt[1]),ft=Math.atan2(tt[0]-mt[0],tt[1]-mt[1]),$=(kt,te)=>Q(F(H([[-10.5,0],[10.5,0],[19.5,wt],[-19.5,wt]]),kt,0)).translate(te,0,0).rotateZ(-ft).translate(mt[0],mt[1],0),Xt=new ve;Xt.moveTo(-21,40),Xt.lineTo(-21,47),Xt.quadraticCurveTo(0,45,14,47),Xt.absarc(15,40,7,Math.PI/2,-Math.PI/2,!0),Xt.lineTo(13,35),Xt.absarc(14,39.5,1.5,-Math.PI/2,Math.PI/2,!1),Xt.closePath();let Gt=new ve;Gt.moveTo(24,-19),Gt.lineTo(-8,-19),Gt.absarc(-8,0,19,-Math.PI/2,Math.PI/2,!0),Gt.lineTo(24,19),Gt.lineTo(24,15.5),Gt.lineTo(-8,15.5),Gt.absarc(-8,0,15.5,Math.PI/2,-Math.PI/2,!1),Gt.lineTo(24,-15.5),Gt.closePath();let Vt=H([[-L+1.5,-21],[L-1.5,-21],[L+1,23],[-L-1,23]]);return{pad:Q(F(j,4,1.4)),shell:Q(F(j,2,.4)),handle:new Ce(1,1,18,14).rotateX(Math.PI/2),seam:new De(.2,.7,G-5),legBack:$(1.6,-1.6),legFront:$(2.2,0),seat:F(Xt,G-2,1).translate(0,0,-(G-2)/2),sled:new Oe(Gt,{depth:1.6,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2).translate(0,1.6,0),cover:Q(F(Vt,9.6,2.4),-4.8),print:new Ge(38,38).rotateY(-Math.PI/2)}}let k=cs.pendants,J=s(2500138,{roughness:.35,metalness:.3}),z={},it=l([_-k.step-5,E-4,_+k.step+5,E+4],n-3.5,n-.5,m,0,p);it.castShadow=!1,it.raycast=()=>{};let rt=new oe({color:13620180,transparent:!0,opacity:.2,roughness:.05,depthWrite:!1}),pt=(()=>{let L=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Q,tt])=>new lt(Q*14.5,11.5,tt*14.5)),U=L.map(Q=>new lt(Q.x*1.08,-11.5,Q.z*1.08)),j=new lt(0,11.5-1.5,0);return L.flatMap((Q,tt)=>{let mt=(tt+1)%4,wt=Q.clone().add(L[mt]).multiplyScalar(.5).lerp(j,.45);return[[Q,U[mt]],[L[mt],U[tt]],[Q,wt],[wt,L[mt]]]})})();for(let[H,F,L]of[["jadalnia_2",[-k.step,k.step],k.power2],["jadalnia_1",[0],k.power1]]){let U=d("lamp",H),j=new oe({color:16052972,roughness:.4,emissive:0});for(let Q of F){let tt=_+Q,mt=[c([tt,n-3,E],[tt,k.z+13,E],.35,J,U),a(1.3,1.3,4,J,tt,k.z+11,E,U),a(4.8,4.8,2.4,y,tt,k.z+8.6,E,U)],wt=new jn(new Ce(.42,.42,1,6),J,pt.length),ft=new Sn;pt.forEach(([$,Xt],Gt)=>{ft.position.copy($).add(Xt).multiplyScalar(.5),ft.scale.set(1,$.distanceTo(Xt),1),ft.quaternion.setFromUnitVectors(new lt(0,1,0),Xt.clone().sub($).normalize()),ft.updateMatrix(),wt.setMatrixAt(Gt,ft.matrix)}),wt.position.set(tt,k.z,E),U.add(wt),mt.push(o(new Te(10,32,22),rt,tt,k.z,E,U),o(new Te(3.6,20,14),j,tt,k.z+.5,E,U),o(new Te(15,12,8),Ei,tt,k.z,E,U));for(let $ of mt)$.castShadow=!1}z[H]={opal:j,power:L,on:!1,rgb:[255,255,255],level:0}}let xt=Eh(i,[_,E,k.z],[[_-w/2,E-x/2,_+w/2,E+x/2,S-1]],{fade:1.25,base:.1,open:!0,near:190}),_t={value:[-k.step,0,k.step].map(H=>new je(_+H,k.z,E,0))},Rt={value:new ie},ut=H=>{let F=H.onBeforeCompile,L=H.customProgramCacheKey(),U=tt=>tt.toFixed(2),j=Wn.find(tt=>tt.id==="jadalnia"),Q=cs.plant;H.onBeforeCompile=(tt,mt)=>{F.call(H,tt,mt),Object.assign(tt.uniforms,{uShine:_t,uShineTint:Rt}),tt.fragmentShader=tt.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uShine[3]; uniform vec3 uShineTint;`).replace("#include <opaque_fragment>",`if (vLampP.y > ${U(S-.3)}) {
            vec3 ray = normalize(vLampP - (uLampInv * vec4(cameraPosition, 1.0)).xyz); float grazing = pow(1.0 - abs(ray.y), 2.0); ray.y = abs(ray.y);
            vec3 lit = outgoingLight;
            float t = (${U(j.rect[0])} - vLampP.x) / max(ray.x, 0.001); vec3 q = vLampP + ray * t;                         // jasne okno na wschodniej ścianie
            if (ray.x > 0.001) outgoingLight += lit * (0.1 + 0.5 * grazing) * smoothstep(${U(j.rect[1])}, ${U(j.rect[1]+9)}, q.z) * (1.0 - smoothstep(${U(j.rect[3]-9)}, ${U(j.rect[3])}, q.z)) * (1.0 - smoothstep(${U(j.z1-9)}, ${U(j.z1)}, q.y));
            vec3 c = vec3(${U(Q.x)}, ${U(S+22)}, ${U(Q.y)}) - vLampP, away = (c - ray * max(dot(c, ray), 0.0)) / vec3(17.0, 12.0, 17.0);       // liście
            outgoingLight = mix(outgoingLight, lit * vec3(0.42, 0.6, 0.42), (0.16 + 0.5 * grazing) * (1.0 - smoothstep(0.55, 1.1, length(away))));
            for (int i = 0; i < 3; i++) {                       // kule: ostry środek i miękka poświata
              vec3 d = uShine[i].xyz - vLampP; float miss = length(d - ray * dot(d, ray));
              outgoingLight += uShineTint * uShine[i].w * (0.75 * (1.0 - smoothstep(3.0, 5.0, miss)) + 0.16 * (1.0 - smoothstep(4.0, 20.0, miss)));
            }
          }
          #include <opaque_fragment>`)},H.customProgramCacheKey=()=>L+"|gloss",H.needsUpdate=!0};return{patch(H){xt.patch(H),H===Y&&ut(H)},lamps:Object.values(z),setLamp(H,F,L,U=1){let j=z[H],Q=.3+.7*U;Object.assign(j,{on:F,rgb:L,level:j.power*Q}),j.opal.emissive.setRGB(...L.map(ft=>ft/255),ue),j.opal.emissiveIntensity=F?Q:0;let tt=Object.values(z).filter(ft=>ft.on),mt=tt.reduce((ft,$)=>ft+$.level,0),wt=mt?[0,1,2].map(ft=>tt.reduce(($,Xt)=>$+Xt.rgb[ft]*Xt.level,0)/mt):[0,0,0];xt.set(mt>0,wt,mt),Rt.value.setRGB(...wt.map(ft=>ft/255),ue),_t.value.forEach((ft,$)=>{let Xt=z[$===1?"jadalnia_1":"jadalnia_2"];ft.w=Xt.on?Xt.level/Xt.power:0})}}}function Ob(i){let t=(n,s,r,o,l=r)=>{i.fillStyle=o,i.beginPath(),i.ellipse(n,s,r,l,0,0,7),i.fill()},e=(n,s,r)=>{for(let o=0;o<6;o++)i.save(),i.translate(n,s),i.rotate(o*Math.PI/3),t(0,-r*.62,r*.26,"#f1efec",r*.42),i.restore()};e(42,40,20),e(214,92,20),e(190,226,17),t(70,84,13,"#f1efec");for(let n=0;n<16;n++){let s=n/16*Math.PI*2;t(126+Math.cos(s)*50,158+Math.sin(s)*42,15,"#f1efec")}t(126,158,54,"#f1efec",46),t(126,144,34,"#eab99b",22),i.fillStyle="#f1efec",i.fillRect(84,112,84,14),t(98,150,7,"#e39a86"),t(154,150,7,"#e39a86"),t(113,140,4,"#1a1a1a"),t(139,140,4,"#1a1a1a"),t(106,168,24,"#fbfaf8",10),t(146,168,24,"#fbfaf8",10),t(126,155,7,"#c4161c"),t(126,180,7,"#c4161c",4)}var Pm=i=>{let t=[0,1,2].map(n=>i.reduce((s,r)=>s+r[n],0)/i.length),e=Math.max(...t);return{rgb:e?t.map(n=>n*255/e):[0,0,0],level:Math.min(1,e/128)}};function Im({root:i,mat:t,wallHeight:e,ambient:n,floors:s}){let r=51,o=()=>(r=r*16807%2147483647)/2147483647,l=Qn({root:i,mat:t,wallHeight:e,room:"salon"}),{group:a,onWall:c,mat:h,textured:u,add:f,box:d,cyl:p,rod:v,prism:m,paintWalls:g,respond:y,materials:T}=l,[_,E,w]=ln.room,x=h(15789802,{roughness:.3}),S=h(15525852,{roughness:.5}),Y=h(1381914,{roughness:.45}),b=h(12172480,{roughness:.25,metalness:.45}),A=h(4934736,{roughness:1}),D=new oe({color:12574940,transparent:!0,opacity:.3,roughness:.05,depthWrite:!1}),C=(R,M,ot=i)=>{let K=new Se;return K.userData.tap=[R,M],ot.add(K),K};g(ln.walls);let P=ln.cabinet,O=_+.8+P.d;{let R=_+.8;d([R,P.y0,O-2,P.y1],P.z0,P.h-1.8,x),d([R,P.y0,O,P.y1],P.h-1.8,P.h,x);let M=[[P.y1,P.y1],...[...P.splits].reverse(),[P.y0,P.y0]];for(let ot=0;ot<3;ot++){let[[K,q],[ct,dt]]=[M[ot],M[ot+1]],at=.35,ht=P.z0,Tt=P.h-2.1,qt=new ve([[-(K-at),Tt],[-(q-at),ht],[-(dt+at),ht],[-(ct+at),Tt]].map(nt=>new Ut(...nt)));f(new Oe(qt,{depth:1.8,bevelEnabled:!1}).rotateY(Math.PI/2),x,O-1.9,0,0)}for(let ot of[R+4,O-6])for(let K of[P.y0+5,(P.y0+P.y1)/2,P.y1-5])d([ot-1.2,K-1.2,ot+1.2,K+1.2],.3,P.z0,b);d([R+6,ln.tv.y-42,R+15,ln.tv.y+42],P.h,P.h+6,Y,1);for(let ot of ln.speakers)d(ot,.3,41,Y,.8)}let X=c(0,_);X.userData.tap=["tv","salon"];let B=ln.tv,G={y0:B.y-B.w/2,y1:B.y+B.w/2,z0:B.z-B.h/2,z1:B.z+B.h/2},I=h(658190,{roughness:.08}),V=new sn({toneMapped:!1});d([_+4,B.y-45,_+8,B.y+45],G.z0+12,G.z1-12,Y,0,X),d([_+8,G.y0,_+11,G.y1],G.z0,G.z1,b,.6,X);let st=f(new Ge(B.w-1.6,B.h-3).rotateY(Math.PI/2),I,_+11.15,B.z+.7,B.y,X);st.castShadow=!1;let N={margin:78,w:72,h:60},et=B.w+2*N.margin,k=B.h+2*N.margin,J=new si(new Uint8Array(N.w*N.h*4),N.w,N.h);J.magFilter=J.minFilter=xn,J.colorSpace=ue;let z=f(new Ge(et,k).rotateY(Math.PI/2),new sn({map:J,color:11854047,transparent:!0,blending:ss,depthWrite:!1,toneMapped:!1}),_+.95,B.z,B.y,X);z.castShadow=z.receiveShadow=z.visible=!1,z.raycast=()=>{};let it=R=>{let M=J.image.data,ot=[0,0,0],K=0;for(let q=0;q<N.h;q++)for(let ct=0;ct<N.w;ct++){let dt=(ct+.5)/N.w*et-N.margin,at=(q+.5)/N.h*k-N.margin,ht=Math.min(B.w,Math.max(0,dt)),Tt=Math.min(B.h,Math.max(0,at)),qt=Math.hypot(dt-ht,at-Tt)/N.margin,nt=R(ht/B.w,Tt/B.h),yt=Math.max(0,1-qt)**1.5;if(M.set([nt[0]*yt,nt[1]*yt,nt[2]*yt,255],(q*N.w+ct)*4),!qt){K++;for(let vt=0;vt<3;vt++)ot[vt]+=nt[vt]}}return J.needsUpdate=!0,Pm([ot.map(q=>q/K)])},rt=C("aquarium","salon",a),pt=ln.aquarium,xt=new oe({color:7313978,roughness:.8,emissive:8370234,emissiveIntensity:0}),_t=new oe({color:14673642,roughness:.5,emissive:15268863,emissiveIntensity:0}),Rt=Th(new Ge(1,1).rotateY(Math.PI/2),R=>Math.sin(Math.PI*R)**2,{from:-.9,to:1.9,spread:.35,tint:10478312,strength:.75});{let[R,M,ot,K]=pt.rect,q=pt.h,ct=q+pt.tank;d([R,M,ot,K],.3,q-.4,x,0,rt),d([R+.5,M+.5,ot-.5,K-.5],q,q+5,h(1710877,{roughness:1}),0,rt),d([R+.1,M+.3,R+.7,K-.3],q,ct-.4,Y,0,rt);let dt=30,at=13,ht=new jn(new ma(1,0).scale(2.3,.5,2.3),xt,dt*at),Tt=new Ne,qt=new ii,nt=new zi;for(let Ft=0;Ft<dt;Ft++){let $t=R+3+o()*20,Kt=M+3.5+o()*(K-M-7),Ot=17+o()*13;for(let Pt=0;Pt<at;Pt++){nt.set(o()*.8-.4,o()*6,o()*.8-.4);let Ct=.7+o()*.6;Tt.compose(new lt($t+o()*2,q+5+Ot*(Pt+1)/at,Kt+o()*2),qt.setFromEuler(nt),new lt(Ct,Ct,Ct)),ht.setMatrixAt(Ft*at+Pt,Tt),ht.setColorAt(Ft*at+Pt,new ie().setHSL(.21+o()*.08,.6,.35+o()*.3))}}ht.castShadow=!1,ht.receiveShadow=!0,rt.add(ht);let yt=d([R,M,ot,K],q,ct,D,0,rt);yt.castShadow=!1;for(let Ft of[R,ot])for(let $t of[M,K])d([Ft-.25,$t-.25,Ft+.25,$t+.25],q,ct,h(9418676,{roughness:.2}),0,rt);d([R+9,M+1,R+21,K-1],ct+4.4,ct+6.6,Y,.5,rt);let vt=d([R+10,M+2,R+20,K-2],ct+4,ct+4.4,_t,0,rt);vt.castShadow=!1;for(let Ft of[M+1.5,K-1.5])d([R+9,Ft-.4,R+21,Ft+.4],ct,ct+5,Y,0,rt);let Nt=c(0,_);Rt.mesh.scale.set(1,72,100),Rt.mesh.position.set(_+.95,ct+12,(M+K)/2),Nt.add(Rt.mesh)}{let{rod:[R,M],z:ot,panels:K}=ln.curtains,q=c(1,E),ct=E+11;v([R,ot,ct],[M,ot,ct],1.2,b,q);for(let at of[R,M])f(new Te(2.2,16,12),b,at,ot,ct,q);let dt=u(Ve(256,1024,(at,ht,Tt)=>{at.fillStyle="#6d6762",at.fillRect(0,0,ht,Tt),at.fillStyle="#f0efed",at.fillRect(0,Tt*.26,ht,Tt*.35);for(let qt=0;qt<9;qt++)for(let nt=0;nt<6;nt++){let yt=(nt+.5)*ht/6,vt=Tt*.283+qt*Tt*.038;at.fillStyle="#4b4844",at.beginPath(),at.arc(yt,vt,15,0,7),at.fill(),at.fillStyle="rgba(0,0,0,.25)",at.beginPath(),at.arc(yt+10,vt+7,15,0,7),at.fill(),at.fillStyle="#ffffff",at.beginPath(),at.arc(yt+9,vt+4,15,0,7),at.fill()}for(let qt of[.23,.61])at.fillStyle="#17171a",at.fillRect(0,Tt*qt,ht,Tt*.033),at.fillStyle="#c9c9cc",at.fillRect(0,Tt*(qt===.23?.228:.643),ht,3)}),{side:Ae});for(let[at,ht]of K){let qt=new Ge(ht-at,ot+2,50,1),nt=qt.attributes.position;for(let yt=0;yt<nt.count;yt++)nt.setZ(yt,Math.sin((nt.getX(yt)/(ht-at)+.5)*5*Math.PI*2)*3.8);qt.computeVertexNormals(),f(qt,dt,(at+ht)/2,(ot+4)/2+1,ct,q)}}{let{x0:R,x1:M,y0:ot,y1:K,d:q}=ln.sofa,ct=K-30,dt=27,at=[22,45];m([[R+2,ot+1],[M-1,ot+1],[M-1,K-4],[M-q+4,K-4],[M-q+4,ot+q-3],[R+2,ot+q-3]],7,26,S);for(let[Tt,qt]of[[R+14,ot+14],[R+14,ot+q-16],[M-q+14,K-16],[M-14,K-16],[M-14,ot+14]])d([Tt-6,qt-4,Tt+6,qt+4],.3,7,b);d([R+2,ot+dt-4,M-q+1,ot+q-1],...at,A,5),d([M-q+1.5,ot+dt-4,M-dt+4,ot+q-1],...at,A,5);let ht=(ot+q+ct)/2;for(let[Tt,qt]of[[ot+q-.5,ht-.4],[ht+.4,ct]])d([M-q+2,Tt,M-dt+4,qt],...at,A,5);d([R+2,ot,M,ot+dt],24,67,A,6),d([M-dt,ot+4,M,ct+3],24,67,A,6),d([R+3,ot+1,R+78,ot+18],60,88,A,6);for(let[Tt,qt]of[[ht-74,ht-.4],[ht+.4,ht+74]])d([M-18,Tt,M-1,qt],60,88,A,6);d([M-15,ot+2,M,ht-75],56,74,A,5),d([R+79,ot+1,M-4,ot+15],56,74,A,5),d([M-q,ct,M-1,K],7,56,S,6),d([M-q+6,ct-2,M-2,K-1],50,64,A,5)}{let R=u(Ve(256,256,at=>{at.fillStyle="#17181c",at.fillRect(0,0,256,256);for(let ht=0;ht<3e3;ht++)at.fillStyle=ht%2?"rgba(66,68,78,.28)":"rgba(0,0,0,.3)",at.fillRect(o()*256,o()*256,2,5)}),{roughness:1});p(ln.rug.r,ln.rug.r,2.4,R,ln.rug.x,.4,ln.rug.y);let{x:M,y:ot,w:K,l:q,h:ct}=ln.table;d([M-23,ot-32,M+23,ot+32],2.9,7,x),d([M-23,ot+8,M+23,ot+32],7,26,x),d([M-23,ot-32,M+23,ot+32],26,29,x);for(let at of[-1,1])p(2.2,2.2,ct-30,b,M,29,ot+at*21);let dt=d([M-K/2,ot-q/2,M+K/2,ot+q/2],ct-1,ct,D);dt.castShadow=!1;for(let at of[-1,1])d([M-K/2,ot+at*q/2-.2,M+K/2,ot+at*q/2+.2],ct-1,ct,h(8368296,{roughness:.2})),d([M+at*K/2-.2,ot-q/2,M+at*K/2+.2,ot+q/2],ct-1,ct,h(8368296,{roughness:.2}))}let ut={};{let{y:R,z:M,r:ot}=ln.clock,K=c(0,w),q=ot*2+24,ct=512/q,dt=new oe({transparent:!0,depthWrite:!1,roughness:.4,map:Ve(512,512,Tt=>{Tt.fillStyle="#4a4e55",Tt.textAlign="center",Tt.textBaseline="middle",["twelve","1","2","three","4","5","six","7","8","nine","10","11"].forEach((qt,nt)=>{let yt=nt*Math.PI/6,vt=qt.length>2;Tt.save(),Tt.translate(256+Math.sin(yt)*ot*ct,256-Math.cos(yt)*ot*ct),(nt===0||nt===6)&&Tt.rotate(-Math.PI/2),Tt.font=vt?"700 34px system-ui, sans-serif":`700 ${qt==="7"?66:52}px Georgia, serif`,Tt.fillText(qt,0,0),Tt.restore()})})}),at=f(new Ge(q,q).rotateY(-Math.PI/2),dt,w-1.2,M,R,K);at.castShadow=!1;let ht=f(new Ce(3.6,3.6,1.6,28).rotateZ(Math.PI/2),b,w-1.6,M,R,K);ht.castShadow=!1;for(let[Tt,qt,nt,yt]of[["h",20,2.6,2.8],["m",31,1.7,3.4]]){let vt=f(new De(.4,qt+6,nt).translate(0,qt/2-3,0),h(4014150,{roughness:.3,metalness:.3}),w-yt,M,R,K);vt.castShadow=!1,ut[Tt]=vt}}{let{y0:R,y1:M,z0:ot,z1:K}=ln.ac,q=c(0,w),ct=h(16053232,{roughness:.25});d([w-21,R,w-.6,M],ot+3,K,ct,4,q),d([w-16,R+1,w-.6,M-1],ot,ot+8,ct,3,q),d([w-21.2,R+6,w-18,M-6],ot+6.5,ot+7.1,h(5593180),0,q),d([w-19,R+7,w-12,M-7],ot+1.6,ot+2.6,h(14277339),0,q)}let H={};{let R=ln.strip,M=C("lamp","pasek_salon"),ot=new oe({color:15132392,roughness:.6,emissive:0}),K=ct=>{ct.rotation.y=Math.PI/4,ct.castShadow=!1,ct.userData.keep=ct.userData.solid=!0};K(f(new De(2,R.h,1),b,R.x-.7,R.h/2+.3,R.y+.7,M)),K(f(new De(2.2,R.h,1.4),ot,R.x,R.h/2+.3,R.y,M)),f(new De(20,R.h,20),Ei,R.x-7,R.h/2+.3,R.y+7,M).castShadow=!1;let q=(ct,dt,at)=>{let ht=e-6,Tt=Th(new Ge(ct,ht),qt=>.12/(.12+(qt*ct/55)**2)*(1-qt)**1.2,{to:ht/R.h,spread:.075,tint:dt?14210772:11065558,strength:.95});return at(Tt.mesh,ct,ht),c(dt?0:1,dt?w:E).add(Tt.mesh),Tt};H.pasek_salon={on:!1,rgb:[255,255,255],power:0,full:R.power,tape:ot,glows:[q(68,0,(ct,dt,at)=>{ct.scale.x=-1,ct.position.set(w-dt/2,at/2,E+.95)}),q(170,1,(ct,dt,at)=>{ct.rotation.y=-Math.PI/2,ct.position.set(w-.95,at/2,E+dt/2)})]}}{let R=C("lamp","pasek_rtv"),M=new oe({color:15132392,roughness:.6,emissive:0}),ot=P.y1-P.y0,K=f(new De(1.2,ot-4,.6).rotateX(Math.PI/2),M,O-5,P.z0-.4,(P.y0+P.y1)/2,R);K.castShadow=!1,d([O-6,P.y0,O+20,P.y1],.4,P.z0-.5,Ei,0,R).castShadow=!1;let q=P.d+95,ct=45,dt=Th(new Ge(q,ot+2*ct).rotateX(-Math.PI/2),at=>{let ht=at*q-(P.d-5);return ht<0?.55+.45*Math.exp(-((ht/16)**2)):1/(1+(ht/20)**2)*(1-ht/100)},{from:-ct/ot,to:1+ct/ot,spread:.07,tint:11775142,strength:1});dt.mesh.position.set(_+.8+q/2,.75,(P.y0+P.y1)/2),R.add(dt.mesh),H.pasek_rtv={on:!1,rgb:[255,255,255],power:0,full:ln.under.power,tape:M,glows:[dt]}}let F=ln.lamp,L=new oe({color:16184302,roughness:.4,emissive:0});{let R=C("room","salon"),M=[],ot=q=>Math.sin(q*Math.PI)*9,K=e-13;M.push(f(new Ce(8,8,2.4,36),Y,F.x,e-2,F.y,R));for(let q of[-3.5,3.5]){let ct=new ri(Array.from({length:13},(dt,at)=>{let ht=at/6-1;return new lt(F.x+ht*48,K,F.y+ot(ht)+q)}));M.push(f(new zn(ct,40,.8,8),b,0,0,0,R),v([F.x+q,K,F.y+q*.8],[F.x+q,e-2,F.y+q*.8],.6,b,R))}for(let q of[-.84,-.28,.28,.84]){let ct=F.x+q*48,dt=F.y+ot(q);M.push(d([ct-1.5,dt-6,ct+1.5,dt+6],K-1,K+1,Y,0,R),p(1.4,1.4,5,b,ct,K-6,dt,R)),M.push(p(4.4,4.4,17,L,ct,K-23,dt,R),p(5.6,5.6,19,D,ct,K-24.5,dt,R))}for(let q of M)q.castShadow=!1}let U=new Se;U.visible=!1,a.add(U);let j={};{let R=ln.tree,M=C("lamp","choinka",U),ot=h(2639930,{roughness:1,side:Ae,flatShading:!0});p(13,10,22,h(9182244,{roughness:.6}),R.x,.4,R.y,M),p(2.5,3,30,h(5915184),R.x,20,R.y,M);let K=9,q=26,ct=vt=>R.r*Math.max(.05,1-((vt-q)/(R.h-q))**1.15);for(let vt=0;vt<K;vt++){let Nt=q+(R.h-q)*vt/K,Ft=ct(Nt),$t=44,Kt=new Ss(Ft,30-vt*.9,$t,1,!0),Ot=Kt.attributes.position;for(let Pt=0;Pt<Ot.count;Pt++)if(Ot.getY(Pt)<0){let Ct=Pt%($t+1)%$t,Ht=(Ct%2?.74:1)*(.9+.1*Math.sin(Ct*2.7+vt));Ot.setXYZ(Pt,Ot.getX(Pt)*Ht,Ot.getY(Pt)+(Ct%2?4:-1.5),Ot.getZ(Pt)*Ht)}Kt.computeVertexNormals(),f(Kt,ot,R.x,Nt+12,R.y,M).rotation.y=vt*1.3}let dt=(vt,Nt,Ft=.93)=>[R.x+Math.cos(Nt)*ct(vt)*Ft,vt,R.y+Math.sin(Nt)*ct(vt)*Ft],at=[h(1911902,{roughness:.2,metalness:.3}),h(13225686,{roughness:.2,metalness:.4})];for(let vt=0;vt<34;vt++){let Nt=q+6+(R.h-q-24)*vt/34,[Ft,$t,Kt]=dt(Nt,vt*2.4);f(new Te(3,14,10),at[vt%2],Ft,$t,Kt,M)}for(let[vt,Nt,Ft,$t]of[[5,0,1.7,h(11450831,{roughness:.4,metalness:.3})]]){let Kt=Array.from({length:90},(Ot,Pt)=>new lt(...dt(q+8+(R.h-q-20)*Pt/89,Nt+Pt/89*vt*6.283,.95)));f(new zn(new ri(Kt),260,Ft,6),$t,0,0,0,M)}let ht=130,Tt=[3101439,15266047].map(vt=>{let Nt=new jn(new Te(1.25,8,6),new sn({color:vt,toneMapped:!1}),ht/2);return Nt.visible=!1,M.add(Nt),Nt}),qt=new Ne;for(let vt=0;vt<ht;vt++)Tt[vt%2].setMatrixAt(vt>>1,qt.makeTranslation(...dt(q+4+(R.h-q-12)*vt/ht,vt*2.39996,.99)));p(.2,1.6,12,at[1],R.x,R.h,R.y,M);let nt=Ve(32,32,vt=>{let Nt=vt.createRadialGradient(16,16,0,16,16,16);Nt.addColorStop(0,"rgba(255,255,255,.85)"),Nt.addColorStop(.3,"rgba(255,255,255,.3)"),Nt.addColorStop(1,"rgba(255,255,255,0)"),vt.fillStyle=Nt,vt.fillRect(0,0,32,32)}),yt=[4877567,13622527].map((vt,Nt)=>{let Ft=Array.from({length:ht/2},(Ot,Pt)=>Pt*2+Nt).flatMap(Ot=>dt(q+4+(R.h-q-12)*Ot/ht,Ot*2.39996,1.03)),$t=new Be;$t.setAttribute("position",new he(Ft,3));let Kt=new ur($t,new Bs({map:nt,color:vt,size:24,transparent:!0,depthWrite:!1,blending:ss,toneMapped:!1}));return Kt.visible=!1,Kt.raycast=()=>{},M.add(Kt),Kt});j.choinka=vt=>{[...Tt,...yt].forEach(Nt=>{Nt.visible=vt}),Gt("choinka",vt&&[[.2,.32,1.25],[.42,.57,1.25],[.37,.52,1.25]])}}{let R=C("lamp","domki",U),M=h(15987697,{roughness:.9}),ot=new oe({color:8018490,emissive:16754240,emissiveIntensity:0}),K=(Pt,Ct,Ht,Bt,ce,Qt)=>{let en=P.h+3;d([Pt-Bt/2,Ct-Ht/2,Pt+Bt/2,Ct+Ht/2],en,en+ce,Qt,0,R);let Rn=new ve([[-Ht/2-1,0],[Ht/2+1,0],[0,Ht*.55]].map(Di=>new Ut(...Di)));f(new Oe(Rn,{depth:Bt+2,bevelEnabled:!1}).rotateY(Math.PI/2),M,Pt-Bt/2-1,en+ce,Ct,R);for(let Di of Ht>8?[-.25,.25]:[0]){let ui=d([Pt+Bt/2,Ct+Di*Ht-1,Pt+Bt/2+.3,Ct+Di*Ht+1],en+ce*.3,en+ce*.75,ot,0,R);ui.castShadow=!1}},q=_+25,ct=h(11028538),dt=h(14203274);for(let Pt of[P.y1-36,P.y0+18])d([q-10,Pt-12,q+10,Pt+12],P.h,P.h+3,M,1.2,R);K(q-1,P.y1-36,15,11,8,ct),K(q-4,P.y0+12,9,8,7,dt),K(q+1,P.y0+21,8,8,6,ct),p(.3,2,12,ct,q-4,P.h+3,P.y0+20,R);for(let[Pt,Ct]of[[q+6,P.y1-27],[q-5,P.y1-46],[q+6,P.y0+9]])p(.1,2.6,9,h(3955272),Pt,P.h+3,Ct,R);j.domki=Pt=>{ot.emissiveIntensity=Pt?1.4:0,Gt("domki",Pt&&[[1,.42,.1],[1,.42,.1]])};let at=h(12098140,{roughness:.45,metalness:.35}),ht=h(15326388,{roughness:.5}),Tt=h(14605014,{roughness:1}),qt=h(4874568,{roughness:1}),nt=new ve(Array.from({length:72},(Pt,Ct)=>{let Ht=Ct/72*Math.PI*2,Bt=Ct%6===0&&Math.abs(Math.cos(Ht))<.9?.6:1;return new Ut(Math.cos(Ht)*19*Bt,Math.sin(Ht)*10.5*Bt)}));f(new Oe(nt,{depth:.3,bevelEnabled:!1}).rotateX(-Math.PI/2).rotateY(Math.PI/2),at,q+5,P.h+.1,187,U);for(let[Pt,Ct]of[[210,1],[163,-1]]){f(new Te(1,20,16).scale(4.6,5.6,5),Tt,q,P.h+5.4,Pt,U),f(new Te(1.1,12,10),h(14855574),q+4.6,P.h+8.4,Pt,U);for(let ce of[-3,3])f(new Te(1.9,14,12),M,q+6,P.h+1.9,Pt+ce,U);let Ht=new Ss(4.9,20,20,8,!0),Bt=Ht.attributes.position;for(let ce=0;ce<Bt.count;ce++){let Qt=(Bt.getY(ce)+10)/20;Bt.setZ(ce,Bt.getZ(ce)+Ct*Qt*Qt*1.6)}Ht.computeVertexNormals(),f(Ht,M,q,P.h+18.5,Pt,U)}for(let[Pt,Ct,Ht]of[[195.5,9,9.5],[177,8.5,9]]){let Bt=q+4,ce=P.h+.4;d([Bt-Ct/2,Pt-Ct/2,Bt+Ct/2,Pt+Ct/2],ce,ce+Ht,at,.4,U),d([Bt-Ct/2-.15,Pt-.8,Bt+Ct/2+.15,Pt+.8],ce,ce+Ht+.15,ht,0,U),d([Bt-.8,Pt-Ct/2-.15,Bt+.8,Pt+Ct/2+.15],ce,ce+Ht+.15,ht,0,U);for(let Qt of[-1,1])f(new an(1.5,.4,8,18).rotateX(Qt*.7),ht,Bt,ce+Ht+1.4,Pt+Qt*1.4,U).rotation.y=Math.PI/2;for(let Qt=0;Qt<9;Qt++)f(new Ss(.9,8,6).translate(0,4,0),qt,Bt-3,ce+Ht-.5,Pt,U).rotation.set((Qt-4)*.36,0,.25+Qt%3*.2)}for(let[Pt,Ct,Ht,Bt]of[[1062,62,11542058,8198176],[1070,80,12172482,9277332]]){let ce=h(Ht,{roughness:1});for(let Qt of[-4,4])p(1.6,1.8,44,h(Bt),Pt+Qt,.4,Ct,U);f(new Te(1,18,14).scale(9,13,8),h(6974064),Pt,54,Ct,U),f(new Te(6.5,16,12),M,Pt,66,Ct+3,U),p(.6,7.5,46,ce,Pt,70,Ct,U)}let yt=h(11102015,{roughness:1}),vt=h(14997702,{roughness:1}),Nt=h(10194822,{roughness:1}),Ft=h(6175270,{roughness:1}),$t=h(1513242,{roughness:.4}),Kt=(Pt,Ct,Ht,Bt,ce,[Qt,en,Rn]=[1,1,1])=>f(new Te(Pt,20,14).scale(Qt,en,Rn),Ct,Ht,Bt,ce,U);ln.moose.forEach(([Pt,Ct],Ht)=>{let Bt=62-Ht*5,ce=Ht?1:-1;for(let Qt of[-3.4,3.4])v([Pt+Qt,2,Ct],[Pt+Qt,Bt,Ct],1.3,yt,U),Kt(2.6,$t,Pt+Qt,2.2,Ct+1.4,[1,.8,1.5]);Kt(8,Ht?vt:yt,Pt,Bt+3,Ct,[1,.7,.85]);for(let Qt=0;Qt<4;Qt++)Kt(8.6-Qt*.7,vt,Pt,Bt+7+Qt*4.6,Ct,[1,.42,.85]);for(let Qt of[-1,1])v([Pt+Qt*7,Bt+20,Ct],[Pt+Qt*11.5,Bt+8,Ct+3],2.4,vt,U),Kt(2.4,yt,Pt+Qt*11.8,Bt+6.4,Ct+3.2);for(let Qt of[0,1,2])Kt(.8,$t,Pt,Bt+8.4+Qt*4.6,Ct+7.2-Qt*.5);Kt(6,yt,Pt,Bt+28,Ct+1,[.95,1.1,.95]),Kt(5.4,yt,Pt,Bt+25,Ct+6,[1.15,.8,1]);for(let Qt of[-1,1])Kt(1.4,M,Pt+Qt*2.3,Bt+31,Ct+5.8),Kt(.7,$t,Pt+Qt*2.3,Bt+31,Ct+7),v([Pt+Qt*5,Bt+31,Ct],[Pt+Qt*11,Bt+35,Ct],1,Ft,U),v([Pt+Qt*8.5,Bt+33.4,Ct],[Pt+Qt*9.4,Bt+39,Ct],.9,Ft,U);for(let Qt=0;Qt<7;Qt++)p(5.2-Qt*.68,5.6-Qt*.68,3.4,Qt%2?Nt:vt,Pt+ce*Qt*Qt*.16,Bt+32.5+Qt*3.2,Ct,U);Kt(2.7,vt,Pt+ce*7.5,Bt+56,Ct)});{let{x:Pt,y:Ct,w:Ht,h:Bt}=ln.gift,ce=h(11866655,{roughness:.45}),Qt=Ht/2;d([Pt-Qt,Ct-Qt,Pt+Qt,Ct+Qt],.4,Bt,M,.3,U),d([Pt-1.4,Ct-Qt-.2,Pt+1.4,Ct+Qt+.2],.5,Bt+.25,ce,0,U),d([Pt-Qt-.2,Ct-1.4,Pt+Qt+.2,Ct+1.4],.5,Bt+.25,ce,0,U);for(let en of[-1,1])f(new an(3,1,8,20).scale(1.3,.8,1.4),ce,Pt+en*4,Bt+2.4,Ct,U).rotation.z=en*.35}{let{x:Pt,y:Ct,r:Ht}=ln.bauble,Bt=h(12753466,{roughness:.3,metalness:.5}),ce=h(12728870,{roughness:.8}),Qt=h(10246708,{roughness:.8}),en=h(15124900,{roughness:.8}),Rn=Kt(Ht,new oe({color:15266552,transparent:!0,opacity:.17,roughness:.04,depthWrite:!1}),Pt,Ht+.6,Ct);Rn.castShadow=!1;let Di=f(new Te(Ht,40,28),new di({transparent:!0,depthWrite:!1,clipping:!0,vertexShader:`#include <clipping_planes_pars_vertex>
varying vec3 n, v; void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-mvPosition.xyz); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`#include <clipping_planes_pars_fragment>
varying vec3 n, v; void main(){
#include <clipping_planes_fragment>
float k = pow(1. - abs(dot(normalize(n), normalize(v))), 3.); gl_FragColor = vec4(.82, .9, .96, k * .55); }`}),Pt,Ht+.6,Ct,U);Di.castShadow=!1,p(5.4,5.8,7,Bt,Pt,Ht*2-.6,Ct,U),f(new an(2.4,.5,8,20),Bt,Pt,Ht*2+8,Ct,U),p(12,13,1.6,M,Pt,2.6,Ct,U),Kt(8.6,ce,Pt,14,Ct,[1,1.25,.9]),Kt(7.2,Qt,Pt,29,Ct,[1,1.2,.95]),Kt(4.6,en,Pt,26.4,Ct+4.4,[1.1,.9,.8]),Kt(2,ce,Pt,28.6,Ct+8),Kt(2.6,en,Pt,33.6,Ct+5,[.8,1.5,.7]);for(let ui of[-1,1])Kt(.9,$t,Pt+ui*2.8,31.6,Ct+6.1),Kt(2.4,Qt,Pt+ui*7.4,34.5,Ct,[1.3,.7,.5]),v([Pt+ui*3,36,Ct],[Pt+ui*6,43,Ct],.8,Ft,U),v([Pt+ui*4.6,39.6,Ct],[Pt+ui*8,41,Ct],.7,Ft,U);Kt(3,h(5012026,{roughness:.9}),Pt,13,Ct+7,[1.3,.6,.5])}let Ot=c(1,E);U.add(Ot);for(let[Pt,Ct,Ht]of[[1022,178,15921646],[1150,182,11739180]]){let Bt=new ve(Array.from({length:14},(ce,Qt)=>{let en=Qt*Math.PI/7,Rn=Qt%2?9:27;return new Ut(Math.sin(en)*Rn,Math.cos(en)*Rn)}));f(new Oe(Bt,{depth:1,bevelEnabled:!0,bevelThickness:3.5,bevelSize:.1,bevelOffset:-4,bevelSegments:1}),h(Ht,{roughness:.9,flatShading:!0}),Pt,Ct,E+20,Ot),v([Pt,Ct+24,E+20.5],[Pt,228,E+20.5],.2,M,Ot)}}let Q=Cm({root:i,kit:l,season:U,wallHeight:e}),tt=Am({root:i,kit:l,season:U,wallHeight:e}),mt=ln.tree,wt=ln.strip,ft=R=>(R+.5)/4,$={pasek_salon:[0,1,2,3].map(R=>({at:[wt.x-14,wt.y+14,wt.h*ft(R)],reach:60})),pasek_rtv:[0,1,2,3].map(R=>({at:[O+4,P.y1-(P.y1-P.y0)*ft(R),7],reach:45})),choinka:[45,90,135].map(R=>({at:[mt.x,mt.y,R],reach:75})),domki:[P.y1-36,P.y0+18].map(R=>({at:[_+38,R,P.h+9],reach:22}))},Xt=bm(i,Object.values($).flat(),_-1);for(let R of new Set([...T(),...s]))Xt.patch(R),Q.patch(R),tt.patch(R);function Gt(R,M){let ot=Object.keys($),K=ot.slice(0,ot.indexOf(R)).reduce((q,ct)=>q+$[ct].length,0);Xt.set(K,$[R].map((q,ct)=>M?M[ct]:[0,0,0]))}let Vt={bulb:kn(i,F.x,F.z,F.y),on:!1,rgb:[255,255,255],power:0},kt={on:!1,rgb:[255,255,255],power:0},te=()=>{let R=[Vt,...Object.values(H),kt,...[...Q.lamps,...tt.lamps].map(M=>({...M,power:M.level*8}))];y(Vt.on?n.eye("salon",Vt.power*F.adapt):1,Li(R,.004),s)},jt=(R,M)=>{let ot=H[R];ot.on=!!M,Gt(R,M&&Mf(M,4,0,1,.14).map(K=>K.map(q=>q*.9)));for(let K of ot.glows)K.show(M);if(M){let{rgb:K,level:q}=Pm(M);Object.assign(ot,{rgb:K,power:ot.full*q}),ot.tape.emissive.setRGB(...K.map(ct=>ct/255),ue),ot.tape.emissiveIntensity=q}else ot.tape.emissiveIntensity=0;te()},fe;return{refreshShadows:Vt.bulb.refresh,adapt:te,setCeiling(R,M,ot=1){Object.assign(Vt,{on:R,rgb:M,power:F.power*(.3+.7*ot)}),Vt.bulb.set(R,M,Vt.power),L.emissive.setRGB(...M.map(K=>K/255),ue),L.emissiveIntensity=R?.4+.6*ot:0,te()},setLamp(R,M,ot,K=1){Rm.includes(R)?(Q.setLamp(R,M,ot,K),te()):Tm.includes(R)?(tt.setLamp(R,M,ot,K),te()):j[R]?j[R](M):jt(R,M?Array(24).fill((ot??[255,255,255]).map(q=>q*(.35+.65*K))):null)},setLeds(R,M){jt(R,M)},setTv(R,M){let ot=JSON.stringify([R,M]);if(ot===fe)return;fe=ot,V.map?.dispose();let K=R===null?null:Mm(R);if(K){let q=new Pn(K);q.colorSpace=ue,q.anisotropy=8,V.map||(V.needsUpdate=!0),V.map=q}if(st.material=K?V:I,kt.on=z.visible=!!(K&&M),kt.on){let q=document.createElement("canvas");q.width=16,q.height=9,q.getContext("2d").drawImage(K,0,0,16,9);let ct=document.createElement("canvas");ct.width=96,ct.height=54;let dt=ct.getContext("2d");dt.drawImage(q,0,0,96,54);let at=dt.getImageData(0,0,96,54).data,ht=Array.isArray(M)&&M,{rgb:Tt,level:qt}=it((nt,yt)=>{if(ht)return ht;let vt=(Math.min(53,Math.floor((1-yt)*54))*96+Math.min(95,Math.floor(nt*96)))*4,Nt=[at[vt],at[vt+1],at[vt+2]];return Nt.map(Ft=>Ft*Math.min(2.2,200/Math.max(80,...Nt)))});Object.assign(kt,{rgb:Tt,power:5*qt})}te()},setAquarium(R,M=1){let ot=R?.35+.65*M:0;_t.emissiveIntensity=ot,xt.emissiveIntensity=.7*ot,Rt.show(R?Array(8).fill([190,235,240].map(K=>K*ot)):null)},setSeason(R){return U.visible===R?!1:(U.visible=R,Vt.bulb.refresh(),!0)},setTime(R,M){let ot=R%12+M/60;ut.m.rotation.x=M*Math.PI/30,ut.h.rotation.x=ot*Math.PI/6}}}var Lm=[7,14,21].flatMap(i=>Array.from({length:8},(t,e)=>[Math.cos(e*Math.PI/4)*i,Math.sin(e*Math.PI/4)*i])),Dm=i=>!!i&&["lamp","room","outdoor"].includes(i[0]),Ga=i=>{for(;i;i=i.parent)if(i.userData.tap)return i.userData.tap;return null};var Nm=[[5.5,0],[6,5],[8.1,11.2],[11.9,16.6],[16.6,19.8],[21.6,21.4]],Fb=[[6.5,0],[7,4.8],[9,10.4],[12.7,15.5],[17.1,18.7],[21.8,20.3]],Bb=[[21.3,22.1],[19.6,22.1],[16.6,21.3],[11.9,18.9],[7.3,14.6],[5,11.6],[3.1,10.7],[0,10.5]],Ef={w:8,d:21.8,h:22.1};function Um(i,t){let e=new oe({color:3554624,roughness:.55}),n=a=>new ws(a.map(c=>new Ut(...c))).getPoints(28),s=(a,c)=>new Oe(new ve([...a,...c]),{depth:Ef.w,bevelEnabled:!1}).translate(0,0,-Ef.w/2),r=s([new Ut(0,0),...n(Nm)],n(Bb)),o=s(n(Nm),n(Fb).reverse()),l={};for(let{id:a,x:c,y:h,dir:u,top:f}of Xi){l[a]??=new oe({color:15330542,roughness:.35,emissive:0});let d=new Se;d.position.set(c,f-Ef.h,h),d.rotation.y=-u*Math.PI/2,d.userData.tap=["outdoor",a];for(let[p,v]of[[r,e],[o,l[a]]]){let m=new He(p,v);m.castShadow=m.receiveShadow=!0,d.add(m)}i.add(d)}return{set(a,c,h=[255,226,186],u=1){let f=l[a];if(!f)return;let d=new ie().setRGB(...h.map(v=>v/255),ue),p=c?.4+.6*u:0;f.emissive.copy(d),f.emissiveIntensity=p,Xi.forEach((v,m)=>{v.id===a&&t.uniforms.uSconceCol.value[m].copy(d).multiplyScalar(p*70)})}}}var js=i=>i*Math.PI/180,Ah=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function Fm(i,t,e=0){let n=js(i-e),s=js(t);return[Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)]}var zb={sunny:0,"clear-night":0,windy:.2,partlycloudy:.45,"windy-variant":.6},kb=["rainy","pouring","lightning","lightning-rainy","hail","snowy-rainy","fog"];function Bm(i){if(!i||["unavailable","unknown"].includes(i.state))return{clouds:0,wet:!1};let t=i.attributes?.cloud_coverage;return{clouds:typeof t=="number"?t/100:zb[i.state]??1,wet:kb.includes(i.state)}}function zm(i,{clouds:t=0,wet:e=!1}={}){let n=Ah(-6,10,i);return{dusk:n,day:n*(e?.78:.95-.08*t),direct:Ah(-.6,7,i)*(1-Ah(.3,.95,t)),warm:1-Ah(1,22,i),clouds:t}}var ti=8,Ks=16,Tn=Math.ceil((Re.w+2*Ks)/ti),qi=Math.ceil((Re.d+2*Ks)/ti),Hb=380,Tf=([i,t,e,n],s,r)=>s>=i&&s<e&&r>=t&&r<n,Gb=br.map(i=>Sr.find(({hinge:[t,e]})=>t>=i[0]&&t<=i[2]&&e>=i[1]&&e<=i[3])?.id??Zs.id),Vb=0,km=1,Rh=2,Hm=3,Gm=4,Wb=(()=>{let i=new Uint8Array(Tn*qi),t=new Uint8Array(Tn*qi),e=new Uint8Array(Tn*qi);for(let n=0;n<qi;n++)for(let s=0;s<Tn;s++){let r=(s+.5)*ti-Ks,o=(n+.5)*ti-Ks,l=s+Tn*n,a=(u,f)=>u<0||f<0||u>Re.w||f>Re.d||u>Mn.x0&&u<Mn.x1&&f>Mn.y;if(a(r,o)){i[l]=Rh;continue}e[l]=[[-16,0],[16,0],[0,-16],[0,16]].some(([u,f])=>a(r+u,o+f))?1:0;let c=br.findIndex(u=>Tf(u,r,o)),h=Wn.findIndex(u=>Tf(u.rect,r,o));c>=0?(i[l]=Gm,t[l]=c):h>=0?(i[l]=Hm,t[l]=h):i[l]=yh.some(u=>Tf(u,r,o))?Vb:km}return{kind:i,ref:t,skin:e}})(),Om=null;function Vm(i={},t={}){let{kind:e,ref:n,skin:s}=Wb,r=Tn*qi,o=Om??new Float32Array(r),l=new Float32Array(r),a=new Float32Array(r),c=(ti/Hb)**2;for(let p=0;p<r;p++)if(e[p]===km)l[p]=1;else if(e[p]===Hm){let v=Wn[n[p]];l[p]=1,a[p]=.5*(1-(i[v.id]??0))*(v.z1-v.z0)/230}else if(e[p]===Gm){let v=Gb[n[p]],m=t[v]??0;l[p]=m,v==="wejsciowe"&&(a[p]=.5*m)}let h=[];for(let p=0;p<r;p++)l[p]>0&&h.push(p);for(let p=0;p<500;p++){let v=0;for(let m of h){let g=l[m],y=Math.min(g,l[m-1]),T=Math.min(g,l[m+1]),_=Math.min(g,l[m-Tn]),E=Math.min(g,l[m+Tn]),w=a[m]+y*o[m-1]+T*o[m+1]+_*o[m-Tn]+E*o[m+Tn],x=a[m]+c+y+T+_+E,S=1.965*(w/x-o[m]);o[m]+=S,S>v?v=S:-S>v&&(v=-S)}if(v<2e-5)break}for(let p=0;p<r;p++)l[p]||(o[p]=0);Om=o;let u=new Float32Array(r),f=new Float32Array(r),d=new Uint8Array(r);for(let p=0;p<r;p++)(e[p]===Rh||s[p])&&(f[p]=1),l[p]>0&&(u[p]=Math.min(1,Math.max(0,o[p])**.75*1.12),d[p]=1),e[p]===Rh&&(u[p]=1);for(let p=0;p<4;p++){let v=[];for(let m=1;m<qi-1;m++)for(let g=1;g<Tn-1;g++){let y=g+Tn*m;if(d[y]||e[y]===Rh)continue;let T=[y-1,y+1,y-Tn,y+Tn].filter(_=>d[_]);T.length&&v.push([y,T.reduce((_,E)=>_+u[E],0)/T.length])}for(let[m,g]of v)u[m]=g,d[m]=1}return{level:u,open:f}}function Wm({level:i},[t,e,n,s]){let r=0,o=0;for(let l=e+ti;l<s-ti;l+=ti)for(let a=t+ti;a<n-ti;a+=ti)r+=i[Math.floor((a+Ks)/ti)+Tn*Math.floor((l+Ks)/ti)],o++;return r/o}function Xm(i,t,e){let n=i.getTime()/864e5-10957.5,s=n/36525,r=(280.46646+36000.76983*s)%360,o=js(357.52911+35999.05029*s),l=(1.914602-.004817*s)*Math.sin(o)+.019993*Math.sin(2*o)+289e-6*Math.sin(3*o),a=js(r+l-.00569),c=js(23.439291-.0130042*s),h=Math.asin(Math.sin(c)*Math.sin(a)),u=Math.atan2(Math.cos(c)*Math.sin(a),Math.cos(a)),f=js((280.46061837+360.98564736629*n+e)%360)-u,d=js(t),p=Math.asin(Math.sin(d)*Math.sin(h)+Math.cos(d)*Math.cos(h)*Math.cos(f))/Math.PI*180,v=Math.atan2(-Math.sin(f)*Math.cos(h),Math.sin(h)*Math.cos(d)-Math.cos(h)*Math.cos(f)*Math.sin(d))/Math.PI*180,m=p>-1?1.02/Math.tan(js(p+10.3/(p+5.11)))/60:0;return{azimuth:(v+360)%360,elevation:p+m}}function qm(i,t){i.updateWorldMatrix(!0,!1);let e=new Uint8Array(Tn*qi*4),n=new si(e,Tn,qi);n.magFilter=n.minFilter=xn;let s={uDayMap:{value:n},uDayInv:{value:i.matrixWorld.clone().invert()},uDayIn:{value:new ie},uDark:{value:new ie},uDayOut:{value:new ie}},r=f=>f.toFixed(1),o=new WeakSet,l=Pe.lights_fragment_begin,a="irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );",c="getDirectionalLightInfo( directionalLight, directLight );";if(!l.includes(a)||!l.includes(c))throw new Error("Inna wersja three: lights_fragment_begin");let h=`vec3 dayN = mat3(uDayInv) * inverseTransformDirection(normal, viewMatrix);
    vec2 dayAt = texture2D(uDayMap, (vDay.xz + dayN.xz * 4.0 + ${r(Ks)}) / vec2(${r(Tn*ti)}, ${r(qi*ti)})).rg;
    if (vDay.y > ${r(t-.6)}) dayAt = vec2(1.0);
    vec3 dayLevel = mix(uDark + uDayIn * dayAt.r, uDayOut, dayAt.g);
    `+l.replace(a,a.replace(");",") * dayLevel;")).replace(c,`${c}
      #if UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS
        directLight.color *= dayLevel;
      #endif`),u=f=>{if(!f.isMeshStandardMaterial||o.has(f))return;o.add(f);let d=f.onBeforeCompile,p=f.customProgramCacheKey();f.onBeforeCompile=(v,m)=>{d.call(f,v,m),Object.assign(v.uniforms,s),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uDayInv; varying vec3 vDay;`).replace("#include <project_vertex>",`#include <project_vertex>
          vec4 dayP = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            dayP = instanceMatrix * dayP;
          #endif
          vDay = (uDayInv * modelMatrix * dayP).xyz;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
uniform mat4 uDayInv; uniform sampler2D uDayMap; uniform vec3 uDayIn, uDark, uDayOut; varying vec3 vDay;`).replace("#include <lights_fragment_begin>",h)},f.customProgramCacheKey=()=>p+"|day",f.needsUpdate=!0};return{uniforms:s,cover(f){f.traverse(d=>{for(let p of[d.material].flat())p&&u(p)})},fill({level:f,open:d}){for(let p=0;p<Tn*qi;p++)e[p*4]=f[p]*255,e[p*4+1]=d[p]*255,e[p*4+3]=255;n.needsUpdate=!0}}}function Ym(i,t){let e=19,n=()=>(e=e*16807%2147483647)/2147483647,s=6,r=Ve(2048,s*96,(d,p,v)=>{let m=v/s;for(let g=0;g<s;g++){d.save(),d.beginPath(),d.rect(0,g*m,p,m),d.clip(),d.fillStyle=["#8c664b","#85604a","#916b4e","#7f5b44","#8a644c","#947052"][g],d.fillRect(0,g*m,p,m);for(let y=0;y<90;y++){let T=n()*p,_=(g+n())*m,E=p*(.08+n()*.3),w=n()*10-5;d.globalAlpha=.12+n()*.3,d.strokeStyle=n()<.62?"#4d3427":"#b18c70",d.lineWidth=.8+n()*(y%9?1.6:5),d.beginPath(),d.moveTo(T,_),d.bezierCurveTo(T+E*.3,_+w,T+E*.7,_-w,T+E,_),d.stroke()}d.restore()}});r.wrapS=bn;let o=t.apply(new oe({map:r,roughness:.75})),[l,a]=za.x,c=(d,p,v,m,g,y,T=.4)=>{let _=m-d,E=g-p,w=y-v,x=new hs(_,w,E,3,T),{position:S,uv:Y}=x.attributes,b=Math.floor(n()*s),A=n(),D=_>E,C=Math.max(D?E:_,w);for(let P=0;P<S.count;P++){let O=D?S.getX(P):S.getZ(P),X=(Math.max(D?E:_,w)===w?S.getY(P):D?S.getZ(P):S.getX(P))/C+.5;Y.setXY(P,O/330+A,(b+.04+X*.92)/s)}i(x,o).position.set((d+m)/2,(v+y)/2,(p+g)/2)};for(let[d,p,v,m,g]of za.levels){let y=(p-d)/g;for(let _=0;_<g;_++){let E=_===g-1;c(l,d+_*y+.25,v-(E?3.4:2.4),a,d+(_+1)*y-.25+(E?1.2:0),v,E?1.6:.4)}c(l,p-2,m,a,p-.4,v-3);let T=Math.max(d,Re.d);for(let _ of[l-.6,a-1])c(_,T,m,_+1.6,p-.4,v-2.6)}let h=Mn.y,u=za.levels[0][2],f=u+za.skirting;for(let[d,p]of[[l,698],[798.5,a]])c(d,h,u,p,h+1.8,f);c(l,h+1.8,u,l+1.8,Re.d,f),c(a-1.8,h+1.8,u,a,Re.d,f)}function $m(i,t){let e=41,n=()=>(e=e*16807%2147483647)/2147483647,s=4,[r,o]=Vn.x,l=o-r,a=Ve(1024,s*256,(m,g)=>{for(let y=0;y<s;y++){let T=y*256;m.fillStyle=["#8f5a49","#895546","#94604e","#8c5848"][y],m.fillRect(0,T,g,256);for(let _=0;_<260;_++)m.globalAlpha=.05+n()*.12,m.fillStyle=n()<.5?"#5d372c":"#b98672",m.fillRect(n()*g,T+n()*256,30+n()*160,1+n()*2);m.globalAlpha=1;for(let _=0;_<17;_++){let E=T+11+_*6.3;m.fillStyle="#4a2a21",m.fillRect(0,E,g,2.6),m.fillStyle="rgba(214,166,146,.35)",m.fillRect(0,E+2.6,g,.9)}m.fillStyle="#24130e",m.fillRect(0,T,g,10),m.fillRect(0,T+118,g,12)}});a.wrapS=bn,a.anisotropy=16;let c=t.apply(new oe({map:a,roughness:.8})),h=t.apply(new oe({color:1907224,roughness:1})),u=[],f=(m,g,y,T,_,E,w=.3)=>{let x=T-m,S=_-g,Y=E-y,b=new hs(x,Y,S,2,w),{position:A,normal:D,uv:C}=b.attributes,P=Math.floor(n()*s),O=n();for(let X=0;X<A.count;X++){let B=S>5&&x>5,I=(B?D.getY(X)>.9:Math.abs(D.getY(X))<.5)?.02+(B?A.getZ(X)/S+.5:A.getY(X)/Y+.5)*.46:.6+(A.getY(X)/Y+.5)*.3;C.setXY(X,(x>S?A.getX(X):A.getZ(X))/200+O,1-(P+I)/s)}u.push(b.translate((m+T)/2,(y+E)/2,(g+_)/2))};vf.forEach(([m,g])=>f(r,m,Vn.top-Vn.thick,o,g,Vn.top));let d=vf.at(-1)[0],p=Vn.gap,v=Vn.thick;f(r-p-v,d-p-v,$s,o+p+v,d-p,Vn.top);for(let m of[r-p-v,o+p])f(m,d-p,$s,m+v,-.2,Vn.top);i(us(u),c),i(new De(l+2*p,1,p-d),h).position.set((r+o)/2,Vn.top-v-3,(d-p)/2)}function Zm(i,t){let e=[...i,...t],n=(p,v)=>[...new Set(e.flatMap(m=>[m[p],m[v]]))].sort((m,g)=>m-g),s=n("x0","x1"),r=n("y0","y1"),o=n("z0","z1"),l=s.length-1,a=r.length-1,c=o.length-1,h=new Array(l*a*c).fill(null),u=(p,v,m)=>p<0||v<0||m<0||p>=l||v>=a||m>=c?null:h[p+l*(v+a*m)],f=(p,v)=>{let m=s.indexOf(p.x0),g=s.indexOf(p.x1),y=r.indexOf(p.y0),T=r.indexOf(p.y1),_=o.indexOf(p.z0),E=o.indexOf(p.z1);for(let w=_;w<E;w++)for(let x=y;x<T;x++)for(let S=m;S<g;S++)h[S+l*(x+a*w)]=v};i.forEach(p=>f(p,p.tag)),t.forEach(p=>f(p,null));let d=[];for(let p=0;p<c;p++)for(let v=0;v<a;v++)for(let m=0;m<l;m++){let g=u(m,v,p);if(g===null)continue;let[y,T,_,E,w,x]=[s[m],s[m+1],r[v],r[v+1],o[p],o[p+1]],S=(Y,b)=>{u(m+Y[0],v+Y[1],p+Y[2])===null&&d.push({tag:g,dir:Y,pts:b})};S([1,0,0],[[T,_,w],[T,E,w],[T,E,x],[T,_,x]]),S([-1,0,0],[[y,E,w],[y,_,w],[y,_,x],[y,E,x]]),S([0,1,0],[[T,E,w],[y,E,w],[y,E,x],[T,E,x]]),S([0,-1,0],[[y,_,w],[T,_,w],[T,_,x],[y,_,x]]),S([0,0,1],[[y,_,x],[T,_,x],[T,E,x],[y,E,x]]),S([0,0,-1],[[y,E,w],[T,E,w],[T,_,w],[y,_,w]])}return d}var Va=([i,t,e,n],s,r,o)=>({x0:i,y0:t,x1:e,y1:n,z0:s,z1:r,tag:o});function Af(i){let t=[[0,0,1316,862],[0,862,383.5,Re.d],[383.5,862,932.5,894],[932.5,862,1316,Re.d]],e=[...om.map(([s,r,o,l,a])=>Va([s,r,o,l],$s,a,"deck")),...t.map(s=>Va(s,$s,0,"wall")),...yh.map(s=>Va(s,0,i,"wall"))],n=[...br.map(s=>Va(s,0,Nn,null)),...Wn.map(s=>Va(s.rect,s.z0,s.z1,null))];return Zm(e,n)}var{over:On,soffit:ci}=li,Xn=Re.w,Fn=Re.d,wo=[...Mr,...am],Ch=wo.length,jm=([i,t,e])=>new ie().setRGB(i/255,t/255,e/255,ue);function Km(i){i.updateWorldMatrix(!0,!1);let t={uOutside:{value:0},uPlanInv:{value:i.matrixWorld.clone().invert()},uLampPos:{value:wo.map(n=>new lt(n.x,ci,n.y))},uLampCol:{value:wo.map(()=>new ie(0,0,0))},uIcicles:{value:0},uSconcePos:{value:Xi.map(n=>new lt(n.x,n.top-7.5,n.y+n.dir*16))},uSconceCol:{value:Xi.map(()=>new ie(0,0,0))}};return{uniforms:t,apply:n=>(n.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uPlanInv; varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <project_vertex>",`#include <project_vertex>
          mat4 toPlan = uPlanInv * modelMatrix;
          vPlan = (toPlan * vec4(transformed, 1.0)).xyz; vPlanN = mat3(toPlan) * objectNormal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uOutside, uIcicles; uniform vec3 uLampPos[${Ch}]; uniform vec3 uLampCol[${Ch}];
          uniform vec3 uSconcePos[${Xi.length}]; uniform vec3 uSconceCol[${Xi.length}];
          varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          bool inRecess = vPlan.x > ${(Mn.x0-1).toFixed(1)} && vPlan.x < ${(Mn.x1+1).toFixed(1)} && vPlan.z > ${(Mn.y-20).toFixed(1)};
          bool outer = vPlan.x < 20.0 || vPlan.x > ${(Xn-20).toFixed(1)} || vPlan.z < 20.0 || vPlan.z > ${(Fn-20).toFixed(1)} || inRecess;
          if (uOutside > 0.5 && outer && vPlan.y < ${ci.toFixed(1)}) {
            vec3 n = normalize(vPlanN), sum = vec3(0.0);
            for (int i = 0; i < ${Ch}; i++) {
              vec3 l = uLampPos[i] - vPlan; float d = length(l) + 0.001; l /= d;
              sum += uLampCol[i] * smoothstep(0.70, 0.97, l.y) * max(dot(n, l), 0.0) / (d + 25.0);
            }
            sum *= n.y > 0.5 ? 0.4 : 1.0;          // posadzka tarasu i ganku
            sum += vec3(0.62, 0.8, 1.0) * uIcicles * smoothstep(${(ci-173).toFixed(1)}, ${(ci-8).toFixed(1)}, vPlan.y) * (1.0 - abs(n.y));
            totalEmissiveRadiance += diffuseColor.rgb * sum;
          }
          // kinkiety: miękka plama na ścianie i na deskach przed nią, widoczna też w widoku wnętrza
          if (outer && vPlan.y < ${ci.toFixed(1)}) {
            vec3 n = normalize(vPlanN);
            for (int i = 0; i < ${Xi.length}; i++) {
              vec3 l = uSconcePos[i] - vPlan; float d = length(l) + 0.001;
              totalEmissiveRadiance += diffuseColor.rgb * uSconceCol[i] * max(dot(n, l / d), 0.0) / (d + 25.0) / (1.0 + d * d / 32000.0);
            }
          }`)},n.customProgramCacheKey=()=>"wash",n)}}function Jm({wash:i,oak:t,wallHeight:e}){let n=new Se,s=(G,I,V=!0)=>{let st=new He(G,I);return st.castShadow=st.receiveShadow=V,n.add(st),st},r=(G,I,V)=>{let st=document.createElement("canvas");st.width=G,st.height=I,V(st.getContext("2d"));let N=new Pn(st);return N.colorSpace=ue,N.wrapS=N.wrapT=bn,N.anisotropy=16,N},o=new oe({color:3488320,roughness:.6}),l=Math.max(li.fascia,e-25),a=Math.tan(En.degToRad(li.pitch)),c=On+6,h=Fn/2+c,u=l-6*a+1,f=u+h*a,d=[-c,u,-c],p=[Xn+c,u,-c],v=[Xn+c,u,Fn+c],m=[-c,u,Fn+c],g=[-c+h,f,Fn/2],y=[Xn+c-h,f,Fn/2];{let G=r(512,512,xt=>{let _t=11,Rt=()=>(_t=_t*16807%2147483647)/2147483647;for(let ut=0;ut<4;ut++)for(let H=0;H<4;H++){let F=H*128,L=ut*128,U=(Rt()-.5)*7,j=xt.createLinearGradient(F,0,F+128,0);for(let[tt,mt]of[[0,34],[.12,44],[.38,72],[.62,60],[.88,42],[1,32]])j.addColorStop(tt,`rgb(${mt+U},${mt+4+U},${mt+10+U})`);xt.fillStyle=j,xt.fillRect(F,L,128,128);let Q=xt.createLinearGradient(0,L,0,L+128);Q.addColorStop(0,"rgba(0,0,0,.55)"),Q.addColorStop(.16,"rgba(0,0,0,.08)"),Q.addColorStop(.85,"rgba(255,255,255,.03)"),Q.addColorStop(1,"rgba(255,255,255,.14)"),xt.fillStyle=Q,xt.fillRect(F,L,128,128)}}),I=[],V=[],st=Math.cos(En.degToRad(li.pitch)),N=(xt,_t,Rt)=>{for(let ut=1;ut<xt.length-1;ut++)for(let H of[xt[0],xt[ut],xt[ut+1]])I.push(...H),V.push(_t(H)/120,Rt(H)/st/140)};N([m,v,y,g],xt=>xt[0],xt=>Fn+c-xt[2]),N([p,d,g,y],xt=>xt[0],xt=>xt[2]+c),N([d,m,g],xt=>xt[2],xt=>xt[0]+c),N([v,p,y],xt=>xt[2],xt=>Xn+c-xt[0]);let et=new Be;et.setAttribute("position",new he(I,3)),et.setAttribute("uv",new he(V,2)),et.computeVertexNormals(),s(et,new oe({map:G,roughness:.6,side:Ae,shadowSide:Ae}));for(let[xt,_t]of[[g,y],[d,g],[m,g],[p,y],[v,y]]){let Rt=new lt(...xt),ut=new lt(..._t),H=Rt.distanceTo(ut),F=s(new fr(8,H,4,12),o);F.position.copy(Rt).add(ut).multiplyScalar(.5),F.quaternion.setFromUnitVectors(new lt(0,1,0),ut.sub(Rt).normalize())}let[k,J,z,it]=li.chimney,rt=Math.max(li.chimneyTop,f+15),pt=(xt,_t,Rt,ut)=>s(new De(z-k+xt,_t,it-J+xt),ut).position.set((k+z)/2,Rt,(J+it)/2);pt(0,200,rt-106,o),pt(8,6,rt-3,o)}let T=(G,I)=>{let V=new G;return V.moveTo(-I,-I),V.lineTo(Xn+I,-I),V.lineTo(Xn+I,Fn+I),V.lineTo(-I,Fn+I),V.closePath(),V};{let G=T(ve,On+2);G.holes.push(T(yn,On-.5)),s(new Oe(G,{depth:l-ci+1,bevelEnabled:!1}).rotateX(Math.PI/2),o).position.y=l}{let G=r(500,512,N=>{for(let et=0;et<5;et++)N.drawImage(t,et*37,0,100,256,et*100,0,100,512),N.fillStyle="rgba(60,32,8,.75)",N.fillRect(et*100,0,5,512),N.fillStyle="rgba(255,225,170,.25)",N.fillRect(et*100+5,0,3,512)}),I=new oe({map:G,roughness:.6}),V=(N,et)=>{let k=new Ci(new ve(N.map(it=>new Ut(...it)))).rotateX(Math.PI/2),J=k.attributes.position,z=k.attributes.uv;for(let it=0;it<J.count;it++){let rt=J.getX(it),pt=J.getZ(it);z.setXY(it,(et?pt:rt)/50,(et?rt:pt)/200)}s(k,I).position.y=ci};V([[-On,-On],[Xn+On,-On],[Xn,0],[0,0]],!0),V([[0,Fn],[Mn.x0,Fn],[Mn.x0,Mn.y],[Mn.x1,Mn.y],[Mn.x1,Fn],[Xn,Fn],[Xn+On,Fn+On],[-On,Fn+On]],!0),V([[-On,-On],[0,0],[0,Fn],[-On,Fn+On]],!1),V([[Xn,0],[Xn+On,-On],[Xn+On,Fn+On],[Xn,Fn]],!1),s(new Ge(Xn-8,Mn.y-8).rotateX(Math.PI/2),new oe({color:16052974,roughness:1}),!1).position.set(Xn/2,e-1.5,Mn.y/2)}let _=new ie(10131600),E=new jn(new Ce(1,1,1,20),new sn,Ch),w=new jn(new Ce(6,6,1,24),o,Mr.length),x=new Ne;wo.forEach((G,I)=>{let V=I<Mr.length?4.4:2.4;E.setMatrixAt(I,x.makeScale(V,1.6,V).setPosition(G.x,ci-.6,G.y)),E.setColorAt(I,_),I<Mr.length&&w.setMatrixAt(I,x.makeTranslation(G.x,ci-.4,G.y))}),E.frustumCulled=w.frustumCulled=!1,n.add(E,w);let S=r(64,64,G=>{let I=G.createRadialGradient(32,32,0,32,32,32);I.addColorStop(0,"rgba(255,255,255,1)"),I.addColorStop(.18,"rgba(255,255,255,.75)"),I.addColorStop(.45,"rgba(255,255,255,.16)"),I.addColorStop(1,"rgba(255,255,255,0)"),G.fillStyle=I,G.fillRect(0,0,64,64)}),Y=1/Math.tan(En.degToRad(12)),b=(G,I,V)=>{let st=new Be().setAttribute("position",new he(G.flat(),3));V&&st.setAttribute("color",new he(new Float32Array(G.length*3),3));let N=new ur(st,new Bs({map:S,size:I*Y,vertexColors:!!V,color:V?16777215:14281215,transparent:!0,depthWrite:!1,blending:ss}));return N.renderOrder=5,N},A=b(wo.map(G=>[G.x,ci-3,G.y]),26,!0);n.add(A);let D=new Se,C=new Se;{let G=5,I=()=>(G=G*16807%2147483647)/2147483647,V=[],st=[],N=[];Sh.forEach((et,k)=>{let J=Sh[(k+1)%Sh.length];V.push(et.x,ci,et.y,J.x,ci,J.y,et.x,ci,et.y,et.x,ci-et.len,et.y);for(let z=5;z<=et.len;z+=5.5)(I()<.1?N:st).push([et.x+I()*2-1,ci-z,et.y+I()*2-1])}),D.add(new ia(new Be().setAttribute("position",new he(V,3)),new co({color:12897492,transparent:!0,opacity:.55}))),C.add(b(st,7),b(N,17)),D.add(C),n.add(D)}let P=(G,I,V,st)=>{E.setColorAt(G,I?V.clone().lerp(new ie(1,1,1),.55):_),i.uniforms.uLampCol.value[G].copy(V).multiplyScalar(I?st:0);let N=I?V:new ie(0,0,0);A.geometry.attributes.color.setXYZ(G,N.r,N.g,N.b)},O=()=>{E.instanceColor.needsUpdate=!0,A.geometry.attributes.color.needsUpdate=!0},X={season:!1,sople:!1},B=()=>{D.visible=X.season,C.visible=X.sople,i.uniforms.uIcicles.value=X.season&&X.sople?.18:0};return B(),{group:n,set(G,I,V=[255,214,165],st=1){if(G==="sople"){X.sople=I,B();return}wo.forEach((N,et)=>{let k=et<Mr.length;(k?N.group!==G:G!=="led_front")||P(et,I,jm(V),(k?190:260)*(.25+.75*st))}),O()},setLeds(G){G.forEach((I,V)=>P(Mr.length+V,Math.max(...I)>6,jm(I),260)),O()},setSeason(G){X.season=G,B()}}}function Rf(i,t,e=30){let n=null,s=e;for(let{id:r,rect:[o,l,a,c]}of Pi){let h=Math.hypot(Math.max(o-i,0,i-a),Math.max(l-t,0,t-c));h<s&&(s=h,n=r)}return n}function Ph(i){let{rect:t}=Pi.find(n=>n.id===i),e=[0,1,2,3].map(n=>{let s=n%2,r=1-s,o=n<2?-1:1,l=Pi.filter(c=>c.id!==i&&c.rect[r]<t[r+2]&&c.rect[r+2]>t[r]).map(c=>o*(c.rect[(n+2)%4]-t[n])).filter(c=>c>=0),a=o<0?t[n]:(s?Re.d:Re.w)-t[n];return Math.abs(Math.min(32,a,...l))});return{rect:t,walls:e}}var Js=lt,Qm=["pasek_salon","pasek_rtv","choinka","domki","jadalnia_2","jadalnia_1","kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"];for(let i of["clipping_planes_pars_vertex","clipping_planes_pars_fragment"])Pe[i]=Pe[i].replace(/(?<!centroid )varying vec3 vClipPosition/,"centroid varying vec3 vClipPosition");async function t0(i){let t=await new xa().loadAsync(i);return t.colorSpace=ue,t.anisotropy=16,t}function e0(i,t){let{wallHeight:e,elevation:n,azimuth:s,labels:r,names:o={},mirror:l,interactive:a,onTap:c,onZoom:h,orientation:u}=t,f=new fh({antialias:!0,alpha:!0});f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.shadowMap.enabled=!0,f.shadowMap.type=mr,i.appendChild(f.domElement),f.domElement.style.display="block";let d=new hr,p=new Se;p.position.set(-Re.w/2,0,-Re.d/2);let v=new Se;v.add(p),l&&(v.scale.x=-1),d.add(v);let m=Km(p),g={},y={eye:(Z,gt)=>Math.min(1,1/((g[Z]??1)+gt))},T=new Map,_=(Z,gt={})=>{let Et=Z+JSON.stringify(gt);return T.has(Et)||T.set(Et,new oe({color:Z,roughness:.8,...gt})),T.get(Et)},E=(Z,gt,Et=!0)=>{let Mt=new He(Z,gt);return Mt.castShadow=Mt.receiveShadow=Et,p.add(Mt),Mt};{let Z=[],gt=[],Et=[],Mt=new ie;for(let{tag:St,dir:Wt,pts:Lt}of Af(e)){let Yt=Math.max(...Lt.map(Jt=>Jt[2]));St==="deck"?Mt.set(Wt[2]>0?11117723:9209727):Wt[2]>0&&Yt===e?Mt.set(4014924):Yt===0&&Wt[2]>0?Mt.set(9402979):Yt<=0?Mt.set(10130570):Mt.set(15855336);let Zt=[Lt[0],Lt[3],Lt[2],Lt[1]];for(let Jt of[0,1,2,0,2,3])Z.push(Zt[Jt][0],Zt[Jt][2],Zt[Jt][1]),gt.push(Wt[0],Wt[2],Wt[1]),Et.push(Mt.r,Mt.g,Mt.b)}let At=new Be;At.setAttribute("position",new he(Z,3)),At.setAttribute("normal",new he(gt,3)),At.setAttribute("color",new he(Et,3)),E(At,m.apply(new oe({vertexColors:!0,roughness:.9})))}let w=Z=>{let At=document.createElement("canvas");At.width=2*525,At.height=1750;let St=At.getContext("2d"),Wt=31,Lt=()=>(Wt=Wt*16807%2147483647)/2147483647;for(let Zt=0;Zt<10;Zt++)for(let Jt=0;Jt<2;Jt++){let se=Jt*525,xe=(9-Zt)*175;St.save(),St.beginPath(),St.rect(se,xe,525,175),St.clip(),St.fillStyle=Z.base,St.fillRect(se,xe,525,175);for(let me=0;me<16;me++){St.save(),St.translate(se+Lt()*525,xe+Lt()*175),St.scale(525*(.08+Lt()*.2),175*(.15+Lt()*.35));let pe=St.createRadialGradient(0,0,0,0,0,1),ye=Lt()<.5?"120,114,108":"230,227,222";pe.addColorStop(0,`rgba(${ye},.16)`),pe.addColorStop(1,`rgba(${ye},0)`),St.fillStyle=pe,St.fillRect(-1,-1,2,2),St.restore()}if(Z.waves==="all"||Zt>=4&&Zt<7)for(let me=0;me<9;me++){let pe=xe+(me+.5)*175/9,ye=3+Lt()*4,qe=Lt()*6;for(let[Ue,hn]of[[0,"rgba(95,89,83,.28)"],[4,"rgba(255,253,248,.3)"]]){St.beginPath();for(let Ie=0;Ie<=525;Ie+=15)St.lineTo(se+Ie,pe+Ue+Math.sin(Ie/60+qe)*ye+Math.sin(Ie/23+qe*2)*1.5);St.strokeStyle=hn,St.lineWidth=3,St.stroke()}}St.restore()}St.fillStyle=Z.joint;for(let Zt=0;Zt<=10;Zt++)St.fillRect(0,Zt*175-2,2*525,4);for(let Zt=0;Zt<=2;Zt++)St.fillRect(Zt*525-2,0,4,1750);let Yt=new Pn(At);return Yt.colorSpace=ue,Yt.wrapS=Yt.wrapT=bn,Yt.anisotropy=8,Yt},x=Z=>new oe({map:w(Z),roughness:.45,side:Ae}),S=x({base:"#dedbd6",joint:"#6f6962"}),Y=x({base:"#aba7a2",joint:"#7c7771",waves:"all"}),b=({room:Z,n:gt,at:Et,span:[Mt,At],joint:St,door:Wt,z:[Lt,Yt]=[0,e-.2],zJoint:Zt=0},Jt)=>{let se=gt==="n"||gt==="s",xe=gt==="s"||gt==="e"?1:-1,me=Wt?[[Wt[1],Lt],[At,Lt],[At,Yt],[Mt,Yt],[Mt,Nn],[Wt[1],Nn]]:[[Mt,Lt],[At,Lt],[At,Yt],[Mt,Yt]],pe=new Ci(new ve(me.map(([Me,Je])=>new Ut(Me,Je)))),{position:ye,uv:qe,normal:Ue}=pe.attributes,hn=Et+xe*.4;for(let Me=0;Me<ye.count;Me++){let Je=ye.getX(Me),Ye=ye.getY(Me);qe.setXY(Me,(Je-St)/150,(Ye-Zt)/250),se?(ye.setXYZ(Me,Je,Ye,hn),Ue.setXYZ(Me,0,0,xe)):(ye.setXYZ(Me,hn,Ye,Je),Ue.setXYZ(Me,xe,0,0))}let Ie=E(pe,Jt,!1);return Ie.receiveShadow=!0,Ie.userData.tap=["surface",Z],{m:Ie,wall:[se?1:0,Et]}};for(let Z of sm){let{m:gt,wall:Et}=b(Z,S);gt.userData.wall=Et}let A=[S,Y];{let{room:Z,rect:[gt,Et,Mt,At],h:St}=Fa,Wt=E(new De(Mt-gt,St,At-Et),_(10131089));Wt.position.set((gt+Mt)/2,St/2,(Et+At)/2),Wt.userData.tap=["surface",Z],b({room:Z,n:"w",at:gt,span:[Et,At],joint:At-75,z:[0,St],zJoint:St},Y),b({room:Z,n:"s",at:At,span:[gt,Mt],joint:gt,z:[0,St],zJoint:St},Y);let Lt=Y.clone();Lt.color.setScalar(.8);let Yt=new Ge(Mt-gt,At-Et).rotateX(-Math.PI/2).translate((gt+Mt)/2,St+.1,(Et+At)/2);for(let se=0,xe=Yt.attributes.position;se<xe.count;se++)Yt.attributes.uv.setXY(se,(xe.getZ(se)-(At-75))/150,(xe.getX(se)-gt+3)/250);A.push(Lt);let Zt=E(Yt,Lt,!1);Zt.receiveShadow=!0,Zt.userData.tap=["surface",Z],E(new De(1.2,1.2,At-Et),new oe({color:14210252,roughness:.35,metalness:.3})).position.set(gt,St,(Et+At)/2)}let D=cm({root:p,mat:_,wallHeight:e,ambient:y,surfaces:A}),C={gres:{seed:41,tones:["#a8a29e","#a19b97","#aea9a5","#9b9591","#a6a19e"],dark:"98,90,85",light:"205,201,197",grain:["#776d66","#dbd6d0"],knots:.25,joint:"#2c2322",jointPx:6},panel:{seed:97,tones:["#c3bbb0","#bdb5aa","#c9c1b6","#b8b0a5","#c1b9ae"],dark:"118,107,95",light:"226,220,211",grain:["#8b7f72","#e6e0d6"],knots:.55,joint:"#4a4139",jointPx:4}},P=240,O=Z=>{let Et=2048/P,Mt=document.createElement("canvas");Mt.width=Mt.height=2048;let At=Mt.getContext("2d"),St=Z.seed,Wt=()=>(St=St*16807%2147483647)/2147483647,Lt=20*Et,Yt=120*Et,Zt=Z.tones,Jt=document.createElement("canvas");Jt.width=Math.ceil(Lt),Jt.height=Math.ceil(Yt);let se=Jt.getContext("2d");for(let xe=0;xe<12;xe++)for(let me=0;me<2;me++){se.globalAlpha=1,se.fillStyle=Zt[Math.floor(Wt()*Zt.length)],se.fillRect(0,0,Lt,Yt);for(let ye=0;ye<9;ye++){let qe=Wt()*Lt,Ue=Wt()*Yt,hn=Lt*(.08+Wt()*.2),Ie=Yt*(.12+Wt()*.3);se.save(),se.translate(qe,Ue),se.scale(hn,Ie);let Me=se.createRadialGradient(0,0,0,0,0,1),Je=Wt()<.62;Me.addColorStop(0,`rgba(${Je?Z.dark:Z.light},.22)`),Me.addColorStop(1,`rgba(${Je?Z.dark:Z.light},0)`),se.fillStyle=Me,se.fillRect(-1,-1,2,2),se.restore()}for(let ye=0;ye<170;ye++){let qe=Wt()*Lt,Ue=Wt()*Yt,hn=Yt*(.05+Wt()*.3),Ie=Wt()*6-3;se.globalAlpha=.08+Wt()*.18,se.strokeStyle=Z.grain[Wt()<.7?0:1],se.lineWidth=.6+Wt()*1.1,se.beginPath(),se.moveTo(qe,Ue),se.quadraticCurveTo(qe+Ie,Ue+hn/2,qe,Ue+hn),se.stroke()}if(Wt()<Z.knots){let ye=Lt*(.25+Wt()*.5),qe=Yt*(.1+Wt()*.8);for(let Ue=4;Ue>0;Ue--)se.globalAlpha=.08,se.fillStyle="#5d524b",se.beginPath(),se.ellipse(ye,qe,Ue*2.2,Ue*5,0,0,7),se.fill()}let pe=(xe%2*40+me*120)*Et;for(let ye of[pe,pe-2048])At.drawImage(Jt,xe*Lt,ye),At.fillStyle=Z.joint,At.fillRect(xe*Lt,ye-Z.jointPx/2,Lt,Z.jointPx)}At.fillStyle=Z.joint;for(let xe=0;xe<=12;xe++)At.fillRect(xe*Lt-Z.jointPx/2,0,Z.jointPx,2048);return Mt},X={marmur:{seed:23,origin:[804,852],base:["#e9e5e0","#e6e2dd","#ebe8e3"],joint:"#6b645c",jointPx:5},beton:{seed:61,origin:[600,804],base:["#b4afa9","#b1aca6","#b7b2ac"],joint:"#4d4843",jointPx:5},jasny:{seed:13,origin:[152,312],base:["#d8d2c9","#d5cfc6","#dbd5cc"],joint:"#5a5048",jointPx:5},bialy:{seed:7,origin:[872,675.5],base:["#e8e5e0"],joint:"#4a3a30",jointPx:5}},B=(Z,gt)=>{let At=document.createElement("canvas");At.width=At.height=2048;let St=At.getContext("2d"),Wt=gt.seed,Lt=()=>(Wt=Wt*16807%2147483647)/2147483647,Yt=(Jt,se,xe,me,pe,ye)=>{St.save(),St.translate(Jt,se),St.scale(xe,me);let qe=St.createRadialGradient(0,0,0,0,0,1);qe.addColorStop(0,`rgba(${pe},${ye})`),qe.addColorStop(1,`rgba(${pe},0)`),St.fillStyle=qe,St.fillRect(-1,-1,2,2),St.restore()},Zt=(Jt,se,xe,me,pe)=>{let ye=xe,qe=[],Ue=[],hn=Math.ceil(me/9);for(let Ie=0;Ie<=hn;Ie++){let Me=Math.sin(Math.PI*Ie/hn),Je=pe*Me*(.35+Lt()*.65)+.6;xe+=(Lt()-.5)*.7+(ye-xe)*.25,Jt+=Math.cos(xe)*9,se+=Math.sin(xe)*9;let Ye=-Math.sin(xe),un=Math.cos(xe);qe.push([Jt+Ye*Je,se+un*Je]),Ue.unshift([Jt-Ye*Je*.6,se-un*Je*.6])}St.beginPath(),[...qe,...Ue].forEach(([Ie,Me],Je)=>Je?St.lineTo(Ie,Me):St.moveTo(Ie,Me)),St.closePath(),St.fillStyle="rgba(168,154,142,.55)",St.fill(),St.beginPath(),qe.forEach(([Ie,Me],Je)=>Je?St.lineTo(Ie,Me):St.moveTo(Ie,Me)),St.strokeStyle="rgba(128,108,94,.6)",St.lineWidth=1.8,St.stroke()};for(let Jt=0;Jt<4;Jt++)for(let se=0;se<4;se++){let xe=Jt*512,me=se*512;if(St.save(),St.beginPath(),St.rect(xe,me,512,512),St.clip(),St.fillStyle=gt.base[Math.floor(Lt()*gt.base.length)],St.fillRect(xe,me,512,512),Z==="marmur"){let pe=(Lt()<.7?.95:2.2)+(Lt()-.5)*.4;Zt(xe+Lt()*512*.45,me-10,pe,512*(.8+Lt()*.6),13),Lt()<.75&&Zt(xe+Lt()*512,me+Lt()*512*.4,pe+.3,512*(.4+Lt()*.5),7);for(let ye=0;ye<2;ye++)Zt(xe+Lt()*512,me+Lt()*512,pe-.8+Lt(),512*(.2+Lt()*.4),1.5)}else if(Z==="beton"){for(let pe=0;pe<26;pe++)Yt(xe+Lt()*512,me+Lt()*512,512*(.08+Lt()*.25),512*(.06+Lt()*.18),Lt()<.5?"128,119,110":"214,208,199",.09);St.fillStyle="rgba(96,88,80,.22)";for(let pe=0;pe<160;pe++)St.fillRect(xe+Lt()*512,me+Lt()*512,1.5,1.5)}St.restore()}St.fillStyle=gt.joint;for(let Jt=0;Jt<=4;Jt++)St.fillRect(Jt*512-gt.jointPx/2,0,gt.jointPx,2048),St.fillRect(0,Jt*512-gt.jointPx/2,2048,gt.jointPx);return At},G=Z=>{let gt=new Pn(C[Z]?O(C[Z]):B(Z,X[Z]));return gt.colorSpace=ue,gt.wrapS=gt.wrapT=bn,gt.anisotropy=8,gt},I=Object.fromEntries([...Object.keys(C),...Object.keys(X)].map(Z=>[Z,G(Z)])),V=new Map;for(let Z of Pi){let[gt,Et,Mt,At]=Z.rect,Wt=[Z.poly||[[gt,Et],[Mt,Et],[Mt,At],[gt,At]],...(Z.progi||[]).map(([ye,qe,Ue,hn])=>[[ye,qe],[Ue,qe],[Ue,hn],[ye,hn]])],Lt=new Ci(Wt.map(ye=>new ve(ye.map(([qe,Ue])=>new Ut(qe,-Ue))))).rotateX(-Math.PI/2),Yt=Lt.attributes.uv,Zt=Lt.attributes.position,Jt=P,[se,xe]=X[Z.floor]?.origin||[0,0];for(let ye=0;ye<Yt.count;ye++)Yt.setXY(ye,(Zt.getX(ye)-se)/Jt,(Zt.getZ(ye)-xe)/Jt);let me=new oe({map:I[Z.floor],roughness:.85}),pe=E(Lt,me,!1);pe.receiveShadow=!0,pe.position.y=.3,pe.userData.tap=["surface",Z.id],V.set(Z.id,pe),Z.id==="wc"&&A.push(pe.material),r&&p.add(_t(o[Z.id]||Z.name,...Z.label||[(gt+Mt)/2,(Et+At)/2]))}let st=fm({root:p,mat:_,wallHeight:e,ambient:y,floor:V.get("sypialnia").material}),N=mm({root:p,mat:_,wallHeight:e,ambient:y,floor:V.get("pokoj_pn").material}),et=gm({root:p,mat:_,wallHeight:e,ambient:y,floor:V.get("pokoj_pd").material}),k=xm({root:p,mat:_,wallHeight:e,ambient:y,floor:V.get("lazienka").material}),J=_m({root:p,mat:_,wallHeight:e,ambient:y,floor:V.get("wiatrolap").material}),z=ym({root:p,mat:_,wallHeight:e,ambient:y,floor:V.get("garderoba").material}),it=vm({root:p,mat:_,wallHeight:e,floor:V.get("spizarnia").material}),rt=Im({root:p,mat:_,wallHeight:e,ambient:y,floors:["salon","jadalnia","kuchnia","przedpokoj"].map(Z=>V.get(Z).material)});Ym(E,m),$m(E,m);let pt=Um(p,m),xt=()=>{D.refreshShadows(),st.refreshShadows(),N.refreshShadows(),et.refreshShadows(),k.refreshShadows(),J.refreshShadows(),z.refreshShadows(),rt.refreshShadows()};function _t(Z,gt,Et){let Mt=document.createElement("canvas"),At=Mt.getContext("2d"),St="600 40px system-ui, sans-serif";At.font=St,Mt.width=Math.ceil(At.measureText(Z).width)+36,Mt.height=60,At.font=St,At.fillStyle="rgba(25,30,38,.72)",At.beginPath(),At.roundRect(0,0,Mt.width,60,30),At.fill(),At.fillStyle="#fff",At.textAlign="center",At.textBaseline="middle",At.fillText(Z,Mt.width/2,32);let Wt=new Pn(Mt);Wt.colorSpace=ue;let Lt=new na(new ao({map:Wt,depthTest:!1}));return Lt.position.set(gt,e,Et),Lt.scale.set(Mt.width*.42,Mt.height*.42,1),Lt.renderOrder=10,Lt}let Rt=(Z,gt)=>{let Et=document.createElement("canvas");Et.width=Et.height=256;let Mt=Et.getContext("2d");Mt.fillStyle=Z,Mt.fillRect(0,0,256,256);let At=7,St=()=>(At=At*16807%2147483647)/2147483647;for(let Wt=0;Wt<90;Wt++){let Lt=St()*256,Yt=.6+St()*2.2,Zt=St()*6-3;Mt.strokeStyle=gt[Wt%gt.length],Mt.lineWidth=Yt,Mt.globalAlpha=.25+St()*.5,Mt.beginPath(),Mt.moveTo(Lt,0),Mt.bezierCurveTo(Lt+Zt,80,Lt-Zt,170,Lt,256),Mt.stroke()}return Et},ut=(Z,gt)=>{let Et=new Pn(Z);return Et.colorSpace=ue,Et.wrapS=Et.wrapT=bn,Et.repeat.set(...gt),new oe({map:Et,roughness:.6})},H=Rt("#b57d35",["#8a5418","#d29c4e","#70420f"]),F=Rt("#f3f0ec",["#dfdad4","#fcfbf9","#cdc7c0"]),L=m.apply(ut(H,[1/90,1/90])),U=m.apply(ut(H,[1,1])),j=ut(F,[1/100,1/100]),Q=_(11842480,{metalness:.15,roughness:.4}),tt=(Z,gt,Et,Mt,At,St,Wt,Lt)=>{let Yt=new ve;Yt.moveTo(gt,0),Yt.lineTo(gt,Nn),Yt.lineTo(Et,Nn),Yt.lineTo(Et,0),Yt.lineTo(At,0),Yt.lineTo(At,Nn-5),Yt.lineTo(Mt,Nn-5),Yt.lineTo(Mt,0),Yt.closePath();let Zt=new Oe(Yt,{depth:Wt-St,bevelEnabled:!1}),Jt=E(Zt,Lt);Z?Jt.position.z=St:(Jt.rotation.y=-Math.PI/2,Jt.position.x=Wt)},mt=(Z,gt,Et,Mt,At,St,Wt)=>{let Lt=new ve,Yt=5,Zt=Nn+Yt;Lt.moveTo(gt-Yt,0),Lt.lineTo(gt-Yt,Zt),Lt.lineTo(Et+Yt,Zt),Lt.lineTo(Et+Yt,0),Lt.lineTo(At,0),Lt.lineTo(At,Nn-5),Lt.lineTo(Mt,Nn-5),Lt.lineTo(Mt,0),Lt.closePath();let Jt=E(new Oe(Lt,{depth:1.2,bevelEnabled:!1}),j),se=Wt>0?St:St-1.2;Jt.userData.wall=[Z?1:0,St],Z?Jt.position.z=se:(Jt.rotation.y=-Math.PI/2,Jt.position.x=se+1.2)},wt=Nn-6,ft=.155,$=[[.179,.206],[.327,.353],[.472,.501],[.619,.649],[.766,.797]],Xt=new oe({color:15923450,emissive:14675698,emissiveIntensity:.32,transparent:!0,opacity:.9,roughness:.3}),Gt=Z=>{let Mt=document.createElement("canvas");Mt.width=512,Mt.height=1280;let At=Mt.getContext("2d"),St=ft*512;for(let Lt=0;Lt<1280;Lt+=160)At.save(),At.translate(0,Lt+160),At.rotate(-Math.PI/2),At.drawImage(F,0,0,160,512),At.restore();for(let Lt of[0,512-St])At.drawImage(F,0,0,80,256,Lt,0,St,1280);let Wt=(Lt,Yt=.45,Zt=2)=>{At.fillStyle=`rgba(70,64,58,${Yt})`,At.fillRect(St,Lt,512-2*St,Zt)};return Wt(.061*1280),Wt(.916*1280),At.fillStyle="rgba(60,55,50,.7)",At.fillRect(St-1,0,3,1280),At.fillRect(512-St-2,0,3,1280),$.slice(Z).forEach(([Lt,Yt])=>{At.fillStyle="rgba(95,86,78,.10)",At.fillRect(St,Lt*1280,512-2*St,(Yt-Lt)*1280),Wt(Lt*1280,.65,3),Wt(Yt*1280,.65,3)}),Mt},Vt=new Map,kt=(Z,gt)=>{let Et=new Se,Mt=new ve,At=ft*Z;Mt.moveTo(0,0),Mt.lineTo(Z,0),Mt.lineTo(Z,wt),Mt.lineTo(0,wt),Mt.closePath();for(let[Wt,Lt]of $.slice(0,gt)){let Yt=wt*(1-Wt),Zt=wt*(1-Lt),Jt=new yn;Jt.moveTo(At,Zt),Jt.lineTo(At,Yt),Jt.lineTo(Z-At,Yt),Jt.lineTo(Z-At,Zt),Jt.closePath(),Mt.holes.push(Jt);let se=new He(new De(Z-2*At,Yt-Zt,1.2),Xt);se.position.set(Z/2,(Zt+Yt)/2,0),Et.add(se)}Vt.has(gt)||Vt.set(gt,Gt(gt));let St=new He(new Oe(Mt,{depth:4,bevelEnabled:!1}).translate(0,0,-2),ut(Vt.get(gt),[1/Z,1/wt]));return St.material.map.anisotropy=8,St.castShadow=St.receiveShadow=!0,Et.add(St),Et},te=(Z,gt,Et)=>(Z.userData.tap=[gt,Et],Z),jt=new Map;for(let Z of Sr){let gt=Z.closed[0]!==0,[Et,Mt]=Z.hinge,At=br.find(([Ie,Me,Je,Ye])=>Et>=Ie&&Et<=Je&&Mt>=Me&&Mt<=Ye),St=gt?Et:Mt,Wt=St+(gt?Z.closed[0]:Z.closed[1])*Z.w,Lt=gt?Mt:Et,Yt=-(gt?Z.swing[1]:Z.swing[0]),Zt=gt?At[3]-At[1]:At[2]-At[0],Jt=Z.exterior?12:Zt,[se,xe]=[Lt,Lt+Yt*Jt].sort((Ie,Me)=>Ie-Me),[me,pe]=gt?[At[0],At[2]]:[At[1],At[3]];if(tt(gt,me,pe,Math.min(St,Wt),Math.max(St,Wt),se,xe,Z.exterior?_(3093559):j),!Z.exterior)for(let[Ie,Me]of[[se,-1],[xe,1]])mt(gt,me,pe,Math.min(St,Wt),Math.max(St,Wt),Ie,Me);let ye=te(new Se,"door",Z.id);ye.position.set(Et,0,Mt),ye.userData.wall=[gt?1:0,Lt],p.add(ye);let qe=Math.atan2(-Z.closed[1],Z.closed[0]),Ue=-Math.sign(Math.sin(qe)*Z.swing[0]+Math.cos(qe)*Z.swing[1]),hn=(Ie,Me,Je,Ye,un)=>{let _n=new He(Ie,Me);_n.position.set(Je,Ye,un),_n.castShadow=_n.receiveShadow=!0,ye.add(_n)};if(Z.exterior){hn(new De(Z.w,wt,4),_(3685954),Z.w/2,wt/2+.8,Ue*2);let Ie=(Ye,un,_n)=>hn(new Oe(new ve(Ye.map(Rr=>new Ut(...Rr))),{depth:un,bevelEnabled:!1}).translate(0,0,-un/2),_n,0,0,Ue*2),Me=Ye=>30+22*((Ye-98)/68)**2,Je=18;for(let[Ye,un]of[[30,58],[63,93],[99,129],[136,166]])for(let[_n,Rr,Do]of[[0,4.8,_(12894909,{roughness:.4})],[3.2,5.2,_(11123910,{roughness:.12})]])Ie([[Me(Ye)+_n,Ye+_n],[Me(Ye)+Je-_n,Ye+_n],[Me(un)+Je-_n,un-_n],[Me(un)+_n,un-_n]],Rr,Do)}else{let Ie=kt(Z.w,Z.glass);Ie.position.set(0,.8,Ue*2),ye.add(Ie)}for(let Ie of[-1,1]){let Me=Ue*2+Ie*2.4;hn(new De(5,5,.8),Q,Z.w-6,105,Me),hn(new De(5,5,.8),Q,Z.w-6,98,Me),hn(new De(1.6,1.6,4),Q,Z.w-6,105,Me+Ie*2),hn(new De(13,1.6,1.4),Q,Z.w-11.7,105,Me+Ie*4)}jt.set(Z.id,Ie=>{let Me=En.degToRad(Ie),Je=Z.closed[0]*Math.cos(Me)+Z.swing[0]*Math.sin(Me),Ye=Z.closed[1]*Math.cos(Me)+Z.swing[1]*Math.sin(Me);ye.rotation.y=Math.atan2(-Ye,Je)})}{let Z=Zs,gt=kt(Z.y1-Z.y0,Z.glass),Et=(Z.y1-Z.y0)/2;gt.rotation.y=-Math.PI/2,p.add(gt);let Mt=E(new De(2,30,3),Q),At=E(new De(7.5,13,Z.y1-Z.y0+Z.travel+6),j);At.position.set(Z.x+.2,Nn+6,(Z.y0+Z.y1-Z.travel)/2),te(gt,"door",Z.id),gt.userData.wall=Mt.userData.wall=At.userData.wall=[0,Z.x];let St=[-1,1].map(Wt=>[Wt,E(new De(1.5,16,4),Q)]);for(let[,Wt]of St)Wt.userData.wall=[0,Z.x];jt.set(Z.id,Wt=>{let Lt=(Z.y0+Z.y1)/2-Wt*Z.travel;gt.position.set(Z.x+1.8,4,Lt-Et);for(let[Yt,Zt]of St)Zt.position.set(Z.x-.7,Nn-1,Lt+Yt*28);Mt.position.set(Z.x-1,103,Lt+Et-6)})}let fe=new oe({color:10474741,transparent:!0,opacity:.32,roughness:.1,depthWrite:!1}),R=_(15921388,{roughness:.4}),M=(Z,gt,Et,Mt,At=[[Et,Z-Et]])=>{let St=new ve;St.moveTo(0,0),St.lineTo(Z,0),St.lineTo(Z,gt),St.lineTo(0,gt),St.closePath();for(let[Lt,Yt]of At){let Zt=new yn;Zt.moveTo(Lt,Et),Zt.lineTo(Lt,gt-Et),Zt.lineTo(Yt,gt-Et),Zt.lineTo(Yt,Et),Zt.closePath(),St.holes.push(Zt)}let Wt=new He(new Oe(St,{depth:Mt,bevelEnabled:!1}).translate(0,0,-Mt/2),L);return Wt.castShadow=Wt.receiveShadow=!0,Wt},ot=(Z,gt)=>{let Et=new He(new Ge(Z,gt),fe);return Et.position.set(Z/2,gt/2,0),Et},K=(Z,gt,Et,Mt,At,St,Wt,Lt)=>{let Yt=new He(new De(gt,Et,Mt),Lt);return Yt.position.set(At,St,Wt),Yt.castShadow=Yt.receiveShadow=!0,Z.add(Yt),Yt},q=(()=>{let Z=document.createElement("canvas");Z.width=256,Z.height=32;let gt=Z.getContext("2d");return gt.drawImage(H,0,0,256,256,0,0,256,32),gt.fillStyle="rgba(255,230,180,.35)",gt.fillRect(0,2,256,5),gt.fillStyle="rgba(50,25,0,.55)",gt.fillRect(0,26,256,6),Z})();for(let Z of Wn){let[gt,Et,Mt,At]=Z.rect,St=Z.outer==="n"||Z.outer==="s",Wt=St?Mt-gt:At-Et,Lt=Z.z1-Z.z0,Yt=te(new Se,"shutter",Z.id),[Zt,Jt,se]={n:[gt,Et,0],s:[Mt,At,Math.PI],e:[Mt,Et,-Math.PI/2],w:[gt,At,Math.PI/2]}[Z.outer];Yt.position.set(Zt,Z.z0,Jt),Yt.rotation.y=se,Yt.userData.wall=St?[1,Et]:[0,gt],p.add(Yt);let xe=Z.outer==="s"||Z.outer==="w",me=Z.sashes.length,pe=Wt/me,ye=Z.sashes.map((Ye,un)=>[un*pe,(un+1)*pe]),qe=M(Wt,Lt,6,7,ye.map(([Ye,un],_n)=>[Ye+(_n?3:6),un-(_n<me-1?3:6)]));qe.position.z=Z.depth,Yt.add(qe),Z.sashes.forEach((Ye,un)=>{let[_n,Rr]=ye[xe?me-1-un:un],Do=_n+(_n===0?4:1),Gf=Rr-(Rr===Wt?4:1),Za=Gf-Do,ja=Lt-8;if(!Ye){let Ka=ot(Za,ja);Ka.position.set((Do+Gf)/2,Lt/2,Z.depth),Yt.add(Ka);return}let No=te(new Se,"window",Ye);No.position.set(Do,4,Z.depth+(Z.psk?7.5:4.5));let Z0=M(Za,ja,Z.psk?8:7,5);No.add(Z0,ot(Za,ja));let j0=_n===0&&me>1?Za-3.5:3.5;K(No,2,12,2.5,j0,Math.min(ja*.45,100),4,Q),Yt.add(No),jt.set(`okno:${Ye}`,Ka=>{No.rotation.x=En.degToRad(Ka)})});let Ue=Math.min(17,Lt*.22),hn=Z.depth-4.5,Ie=te(new Se,"shutter",Z.id);K(Ie,Wt,Ue,hn,Wt/2,Lt-Ue/2,hn/2,U);for(let Ye of[2,Wt-2])K(Ie,4,Lt-Ue,5,Ye,(Lt-Ue)/2,6,U);let Me=new Pn(q);Me.colorSpace=ue,Me.wrapS=Me.wrapT=bn;let Je=K(Ie,Wt-6,1,2,Wt/2,0,6,m.apply(new oe({map:Me,roughness:.6})));if(Yt.add(Ie),jt.set(`roleta:${Z.id}`,Ye=>{let un=Math.max(0,Math.min(1,Ye))*(Lt-Ue);Je.visible=un>.5,Je.scale.y=Math.max(un,.5),Je.position.y=Lt-Ue-un/2,Me.repeat.set(1,un/5.5)}),Z.z0>0&&Z.id!=="kuchnia"){let Ye=St?At-Et:Mt-gt;K(Yt,Wt+8,3,14,Wt/2,1.5,Ye+2,Z.id.startsWith("pokoj_")?U:R)}}let ct=new _a(16777215,10131087,1.9);d.add(ct);let dt=new mo(16774374,1.15);dt.position.set(-600,1400,700),dt.castShadow=!0,dt.shadow.mapSize.set(2048,2048),Object.assign(dt.shadow.camera,{left:-950,right:950,top:950,bottom:-950,near:200,far:3200}),dt.shadow.bias=-4e-4,dt.shadow.normalBias=1.2,d.add(dt);let at=new mo(16777215,.75);at.position.set(-350,1400,500),d.add(at);{let gt=[[2,2],[Re.w-2,2],[Re.w-2,Re.d-2],[932.5,Re.d-2],[932.5,892],[383.5,892],[383.5,Re.d-2],[2,Re.d-2]],Et=new He(new Ci(new ve(gt.map(([Mt,At])=>new Ut(Mt,-At)))).rotateX(-Math.PI/2),new sn({colorWrite:!1,depthWrite:!1,side:Ae}));if(Et.position.set(-Re.w/2,e-.8,-Re.d/2),l&&(Et.scale.x=-1,Et.position.x*=-1),Et.castShadow=!0,d.add(Et),u!==void 0){let Mt=li.over,At=new ve([[-Mt,-Mt],[Re.w+Mt,-Mt],[Re.w+Mt,Re.d+Mt],[-Mt,Re.d+Mt]].map(([Yt,Zt])=>new Ut(Yt,-Zt)));At.holes.push(new yn(gt.map(([Yt,Zt])=>new Ut(Yt,-Zt))));let St=new He(new Ci(At).rotateX(-Math.PI/2),Et.material);St.position.copy(Et.position).setY(li.soffit),St.scale.copy(Et.scale),St.castShadow=!0;let Wt=[];for(let{dir:Yt,pts:Zt}of Af(e)){let[Jt,se]=[0,1].map(pe=>(Zt[0][pe]+Zt[2][pe])/2),xe=[Jt+Yt[0]*5,se+Yt[1]*5];if(!Yt[2]&&Zt.some(pe=>pe[2]>0)&&(xe[0]<0||xe[1]<0||xe[0]>Re.w||xe[1]>Re.d||xe[0]>383.5&&xe[0]<932.5&&xe[1]>894))for(let pe of[0,1,2,0,2,3])Wt.push(Zt[pe][0]-Yt[0]*4,Zt[pe][2],Zt[pe][1]-Yt[1]*4)}let Lt=new He(new Be().setAttribute("position",new he(Wt,3)),Et.material);Lt.position.copy(Et.position).setY(0),Lt.scale.copy(Et.scale),Lt.castShadow=!0,d.add(St,Lt)}}let ht=new $n(24,1,100,2e4),Tt=[];for(let Z of[-Re.w/2,Re.w/2])for(let gt of[-Re.d/2-260,Re.d/2+120])for(let Et of[-47,e])Tt.push(new Js(Z,Et,gt));let qt=[];{let Z=Re.w/2+li.over+5,gt=Re.d/2+li.over+5;for(let Et of[-Z,Z])for(let Mt of[-gt,gt])for(let At of[-47,li.fascia])qt.push(new Js(Et,At,Mt));for(let Et of[-190,190])qt.push(new Js(Et,627,0))}let nt=!1,yt=!1,vt=new Js(0,0,-50),Nt=3e3,Ft=(Z,gt)=>{let Et=En.degToRad(Z),Mt=En.degToRad(gt);ht.position.set(Math.sin(Mt)*Math.cos(Et),Math.sin(Et),Math.cos(Mt)*Math.cos(Et)).multiplyScalar(Nt).add(vt),ht.lookAt(vt),ht.updateMatrixWorld()},$t=50,Kt=Z=>{let[gt,Et,Mt,At]=Bt.rect,St=[];for(let Wt of[gt,Mt])for(let Lt of[Et,At])for(let Yt of[0,e])St.push(p.localToWorld(new Js(Wt,Yt,Lt)));p.localToWorld(vt.set((gt+Mt)/2,e*.36,(Et+At)/2)),Nt=1500;for(let Wt=0;Wt<6;Wt++){let Lt=0;for(let Yt=0;Yt<360;Yt+=30){Ft($t,Yt);for(let Zt of St){let Jt=Zt.clone().project(ht);Lt=Math.max(Lt,Math.abs(Jt.x),Math.abs(Jt.y))}}Nt*=Lt/.9}Ft($t,Z)},Ot=()=>{if(Bt)return Kt(vn.getAzimuthalAngle()*En.RAD2DEG);let Z=nt?9:n,gt=nt?24:s,Et=nt?qt:Tt;vt.set(0,0,-50);for(let Mt=0;Mt<8;Mt++){Ft(Z,gt);let At=Et.map(Jt=>Jt.clone().project(ht)),St=At.map(Jt=>Jt.x),Wt=At.map(Jt=>Jt.y),Lt=(Math.max(...St)+Math.min(...St))/2,Yt=(Math.max(...Wt)+Math.min(...Wt))/2,Zt=Math.tan(En.degToRad(ht.fov/2))*Nt;vt.addScaledVector(new Js().setFromMatrixColumn(ht.matrixWorld,0),Lt*Zt*ht.aspect),vt.addScaledVector(new Js().setFromMatrixColumn(ht.matrixWorld,1),Yt*Zt),Nt*=Math.max((Math.max(...St)-Math.min(...St))/2,(Math.max(...Wt)-Math.min(...Wt))/2)/.96}Ft(Z,gt)},Pt=0,Ct=()=>{Pt||(Pt=requestAnimationFrame(()=>{Pt=0,$a()}))},Ht=p.children.filter(Z=>Z.isSprite),Bt=null,ce=0,Qt=0;d.traverse(Z=>{Z.isLight&&Z.layers.enable(1)});let en=[[1,0],[0,1],[-1,0],[0,-1]].map(([Z,gt])=>new ni(new Js(Z,0,gt),0)),Rn=new He(new Ge(2,2),new di({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{a:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float a;void main(){gl_FragColor=vec4(.035,.045,.06,a);}"}));Rn.frustumCulled=!1;let Di=new hr;Di.add(Rn);let ui=[],Ao=[];p.updateWorldMatrix(!0,!0);{let Z=p.matrixWorld.clone().invert(),gt=new Ri;p.traverse(Mt=>{Mt.isMesh&&!Mt.userData.solid&&(gt.setFromObject(Mt).applyMatrix4(Z),Ao.push({o:Mt,a:[gt.min.x,gt.min.z],z:[gt.min.y,gt.max.y],b:[gt.max.x,gt.max.z]}))});let Et=Mt=>{if(Mt.isMesh&&!Mt.userData.wall&&!Mt.userData.keep){let{min:At,max:St}=gt.setFromObject(Mt).applyMatrix4(Z),Wt=At.y>20&&Rf((At.x+St.x)/2,(At.z+St.z)/2,20),Lt=Wt&&Ph(Wt).rect;Lt&&[[St.x-Lt[0],At.x-Lt[0]],[St.z-Lt[1],At.z-Lt[1]],[Lt[2]-At.x,Lt[2]-St.x],[Lt[3]-At.z,Lt[3]-St.z]].forEach(([Yt,Zt],Jt)=>{Yt>0&&(Yt<3.95||Yt<12&&Yt+Zt<1)&&(Mt.userData.wall=[Jt%2,Lt[Jt]])})}Mt.userData.wall?ui.push(Mt):Mt.children.forEach(Et)};Et(p)}let Zi=new hr,Ls=Zi.add(new Se).children[0];Ls.matrixAutoUpdate=!1,Ls.matrix.copy(p.matrixWorld);let Ar=[0,1,2,3].map(()=>{let Z=new He(new Ge(1,e),new sn({color:4146509,side:Ae}));return Z.visible=!1,Ls.add(Z),Z}),qa=[[903.5,965.5,0,e],[877,903.5,Nn,e]].map(([Z,gt,Et,Mt])=>{let At=new He(new Ge(gt-Z,Mt-Et),Ar[0].material);return At.position.set((Z+gt)/2,(Et+Mt)/2,578.85),At.visible=!1,Ls.add(At),At}),nr=Z=>{let gt=Z.userData.wall;return gt&&[gt[0],gt[0]+2].some(Et=>Bt.near[Et]&&Math.abs(gt[1]-Bt.rect[Et])<40)},Ro=()=>{let Z=p.worldToLocal(ht.position.clone()),{rect:gt,walls:Et}=Bt;Bt.near=[],Bt.at=[],en.forEach((Mt,At)=>{let St=At<2?-1:1,Wt=St*((At%2?Z.z:Z.x)-gt[At])>0,Lt=gt[At]+St*(Wt?-.2:Et[At]&&Et[At]-.3);Bt.near[At]=Wt,Bt.at[At]=Lt,Mt.normal.set(At%2?0:-St,0,At%2?-St:0),Mt.constant=St*Lt,Mt.applyMatrix4(p.matrixWorld)})},Co=66,ir=96,Po=new Map,Ya=(Z,gt)=>{let Et=Z+gt,{rect:Mt,walls:At}=Ph(Z),St=gt%2;if(Po.has(Et))return Po.get(Et);let Wt=me=>gt<2?me.b[St]-Mt[gt]:Mt[gt]-me.a[St],Lt=me=>gt<2?me.a[St]-Mt[gt]:Mt[gt]-me.b[St],Yt=(me,pe)=>(me.a[pe]+me.b[pe])/2,Zt=(me,pe,ye)=>Math.min(me.b[ye],pe.b[ye])-Math.max(me.a[ye],pe.a[ye]),Jt=At[gt]?Ao.filter(me=>(me.o.userData.stands??gt)===gt&&me.z[1]>4&&me.z[0]<215&&Wt(me)>0&&Wt(me)<=ir&&[0,1].every(pe=>Yt(me,pe)>Mt[pe]&&Yt(me,pe)<Mt[pe+2])):[],se=new Set(Jt.filter(me=>me.z[1]>90&&me.z[0]<150&&(Wt(me)<=Co||Lt(me)<8)));for(let me=!0;me;){me=!1;for(let pe of Jt){if(se.has(pe))continue;let ye=qe=>[0,1].every(Ue=>Yt(pe,Ue)>qe.a[Ue]-3&&Yt(pe,Ue)<qe.b[Ue]+3)||Wt(pe)<=Co&&[0,1].every(Ue=>Zt(pe,qe,Ue)>Math.min(1,(pe.b[Ue]-pe.a[Ue])/2));[...se].some(ye)&&(se.add(pe),me=!0)}}let xe=[...se].map(me=>me.o);return Po.set(Et,xe),xe},Io=()=>new Set(Bt.near.flatMap((Z,gt)=>Z?Ya(Bt.id,gt):[])),zh=Z=>{let gt=[...new Set([...Z].flatMap(Et=>Et.material))].map(Et=>[Et,{blending:Et.blending,blendSrc:Et.blendSrc,blendDst:Et.blendDst,blendSrcAlpha:Et.blendSrcAlpha,blendDstAlpha:Et.blendDstAlpha,blendAlpha:Et.blendAlpha,colorWrite:Et.colorWrite,depthWrite:Et.depthWrite}]);ht.layers.set(1);for(let[Et]of gt)Object.assign(Et,{colorWrite:!1,depthWrite:!0});f.render(d,ht);for(let[Et,Mt]of gt)Object.assign(Et,{colorWrite:Mt.colorWrite,depthWrite:!1,blending:gc,blendSrc:yc,blendDst:vc,blendSrcAlpha:xc,blendDstAlpha:_c,blendAlpha:.3});f.render(d,ht);for(let[Et,Mt]of gt)Object.assign(Et,Mt);ht.layers.set(0)},$a=()=>{if(f.render(d,ht),!Bt||!ce)return;Ro();let Z=f.shadowMap.autoUpdate;f.autoClear=!1,f.shadowMap.autoUpdate=!1,Rn.material.uniforms.a.value=.74*ce,f.render(Di,ht),f.clearDepth(),f.clippingPlanes=en;let gt=ui.filter(St=>St.visible&&nr(St));gt.forEach(St=>{St.visible=!1});let Et=0;for(let St=0;St<4;St++)for(let Wt of[(St+1)%4,(St+3)%4]){if(Bt.near[St]||!Bt.walls[St]||!Bt.near[Wt]||!Bt.walls[Wt])continue;let Lt=Ar[Et++],Yt=St<2?-1:1,Zt=Bt.rect[St]+Yt*(Bt.walls[St]-.8)/2,Jt=Bt.at[Wt]+(Wt<2?-.05:.05);Lt.scale.x=Bt.walls[St]+.8,Lt.rotation.y=St%2?Math.PI/2:0,Lt.position.set(St%2?Jt:Zt,e/2,St%2?Zt:Jt),Lt.visible=!0}let Mt=Bt.id==="jadalnia"&&Bt.near[3];for(let St of qa)St.visible=Mt;let At=Io();At.forEach(St=>St.layers.set(1)),f.render(d,ht),At.size&&zh(At),At.forEach(St=>St.layers.set(0));for(let St of gt)St.visible=!0;f.clippingPlanes=[],f.render(Zi,ht);for(let St of Ar)St.visible=!1;f.autoClear=!0,f.shadowMap.autoUpdate=Z},vn=new gh(ht,f.domElement);vn.enabled=a,vn.enablePan=!1,vn.minPolarAngle=.02,vn.maxPolarAngle=Math.PI/2.6,vn.addEventListener("change",Ct);let Lo=()=>{vn.maxPolarAngle=nt?En.degToRad(99):Bt?En.degToRad(84):Math.PI/2.6,vn.minDistance=Bt?Nt*.35:0,vn.maxDistance=Bt?Nt*1.4:1/0},W=()=>{let Z=new Gs().setFromVector3(ht.position.clone().sub(vn.target));return{t:vn.target.clone(),r:Z.radius,el:90-Z.phi*En.RAD2DEG,az:Z.theta*En.RAD2DEG}},bt=(Z,gt=!0)=>{cancelAnimationFrame(Qt),Qt=0;let Et=W(),Mt=ce,At=Z?1:0,St=Bt;Bt=Z?{id:Z,...Ph(Z)}:null,It=!1,Ot();let Wt={t:vt.clone(),r:Nt,el:Z?$t:n,az:Z?Pi.find(Jt=>Jt.id===Z).view??Et.az:s};Wt.az=Et.az+((Wt.az-Et.az+540)%360+360)%360-180,Bt??=St,Ht.forEach(Jt=>{Jt.visible=!Z&&!nt});let Lt=performance.now(),Yt=En.lerp,Zt=Jt=>{let se=gt?Math.min(1,Math.max(0,Jt-Lt)/650):1,xe=se*se*(3-2*se);if(vt.lerpVectors(Et.t,Wt.t,xe),Nt=Yt(Et.r,Wt.r,xe),ce=Yt(Mt,At,xe),Ft(Yt(Et.el,Wt.el,xe),Yt(Et.az,Wt.az,xe)),se<1){vn.enabled=!1,Qt=requestAnimationFrame(Zt),$a();return}Qt=0,Z||(Bt=null),vn.target.copy(vt),Lo(),vn.enabled=a,vn.update(),Ct()};Zt(Lt)},zt=0,It=!1;vn.addEventListener("start",()=>{It=!0});let Dt=()=>{let Z=i.clientWidth,gt=i.clientHeight;!Z||!gt||(f.setSize(Z,gt),ht.aspect=Z/gt,ht.updateProjectionMatrix(),!It&&!Qt&&(Ot(),vn.target.copy(vt),Lo(),vn.update()),Ct())},ee=Jm({wash:m,oak:H,wallHeight:e}),le=u===void 0?null:qm(p,e),ne={},re={},_e=new Map,be=null,ke=null,ge=!0;le&&(le.cover(p),le.cover(ee.group),Object.assign(dt.shadow.camera,{left:-1010,right:1010,top:1010,bottom:-1010}));let ze=new ie(10335452),pn=new ie(16777215),on=new ie(14673646),nn=new ie(15791615),Bn=()=>{let{azimuth:Z,elevation:gt,weather:Et}=be,Mt=zm(gt,Et),At=le.uniforms;ge&&(ke=Vm(ne,re),le.fill(ke),ge=!1);let St=nn.clone().lerp(on,Et.clouds);if(At.uDark.value.copy(ze).lerp(pn,Mt.dusk*.6).multiplyScalar(.33),At.uDayIn.value.copy(St).multiplyScalar(Mt.day*.78),At.uDayOut.value.copy(ze).multiplyScalar(.263*(1-Mt.dusk)).add(St.multiplyScalar(Mt.day)),ct.intensity=1.9,ct.color.set(16777215),at.intensity=.75,Xt.emissiveIntensity=.32*(.35+.65*Mt.day),gt>-.6){let[Wt,Lt,Yt]=Fm(Z,Math.max(gt,.5),u);dt.position.set(l?-Wt:Wt,Lt,Yt).multiplyScalar(1700),dt.color.set(16774114).lerp(new ie(16751698),Mt.warm**2),dt.intensity=2.3*Mt.direct}else dt.position.set(-600,1400,700),dt.color.set(11453678),dt.intensity=.22*(1-Mt.dusk);for(let[Wt,Lt]of _e){let Yt=Pi.find(Jt=>Jt.id===Wt),Zt=.33+.78*Mt.day*Wm(ke,Yt.rect);if(Math.abs((g[Wt]??1)-Zt)>.02){g[Wt]=Zt;for(let Jt of Lt.values())Jt()}}},de=(Z,gt,Et)=>{le&&(_e.has(Z)||_e.set(Z,new Map),_e.get(Z).set(gt,Et)),Et()},Hn={lustro_wc:"wc",sypialnia_1:"sypialnia",sypialnia_2:"sypialnia",panele_pn:"pokoj_pn",pasek_pd:"pokoj_pd"},We=()=>{if(be)return Bn();let Z=nt&&yt;ct.intensity=Z?.5:1.9,ct.color.set(Z?10335452:16777215),dt.intensity=Z?.22:1.15,dt.color.set(Z?11453678:16774374),at.intensity=Z?.1:.75},ds=Z=>{Z!==nt&&(Bt&&bt(null,!1),nt=Z,Z?p.add(ee.group):p.remove(ee.group),Ht.forEach(gt=>{gt.visible=!Z}),m.uniforms.uOutside.value=Z?1:0,xt(),We(),It=!1,Dt())},Cn=new ResizeObserver(Dt);Cn.observe(i);let sr=new Ma,yi=null,ji=0;return f.domElement.addEventListener("pointerdown",Z=>{yi=[Z.clientX,Z.clientY],ji=Z.timeStamp}),f.domElement.addEventListener("pointerup",Z=>{if(!yi||Math.hypot(Z.clientX-yi[0],Z.clientY-yi[1])>6||Qt)return;let gt=f.domElement.getBoundingClientRect(),Et=([Zt,Jt])=>sr.setFromCamera(new Ut((Z.clientX+Zt-gt.left)/gt.width*2-1,1-(Z.clientY+Jt-gt.top)/gt.height*2),ht);Bt&&Ro();let Mt=Bt?Io():null,At=Zt=>{if(Mt.has(Zt))return!0;for(;Zt;Zt=Zt.parent)if(nr(Zt))return!0;return!1},St=Zt=>{for(;Zt;Zt=Zt.parent)if(!Zt.visible)return!1;return!0},Wt=Zt=>sr.intersectObjects(Zt,!0).find(Jt=>!Jt.object.isSprite&&St(Jt.object)&&(!Bt||en.every(se=>se.distanceToPoint(Jt.point)>=0)&&!At(Jt.object)));Et([0,0]);let Lt=Wt(p.children);if(Lt&&h&&!nt&&!Bt&&Z.timeStamp-ji<500){let Zt=Lt.point.clone();Lt.face&&Zt.addScaledVector(Lt.face.normal.clone().transformDirection(Lt.object.matrixWorld),20),p.worldToLocal(Zt);let Jt=Rf(Zt.x,Zt.z);Jt&&h(Jt);return}let Yt=Ga(Lt?.object);if(!Yt||Yt[0]==="surface"){let Zt=[];p.traverse(Jt=>{Dm(Jt.userData.tap)&&Zt.push(Jt)});for(let Jt of Lm){Et(Jt);let se=Wt(Zt);if(se&&Ga(Wt(p.children)?.object)===Ga(se.object)){Yt=Ga(se.object);break}}}Yt&&c?.(...Yt)}),f.domElement.addEventListener("dblclick",()=>{It=!1,Dt()}),{set(Z,gt){if(jt.get(Z)?.(gt),xt(),le&&!Z.startsWith("okno:")){let Et=Z.startsWith("roleta:"),Mt=Sr.find(At=>At.id===Z);Et?ne[Z.slice(7)]=gt:re[Z]=Math.min(1,.015*((Mt??Zs).glass??0)+(Mt?gt/60:gt)),ge=!0,be&&!zt&&(zt=requestAnimationFrame(()=>{zt=0,We(),Ct()}))}Ct()},setNature(Z){le&&(be=Z,We(),Ct())},setRoomLight(Z,gt,Et=[255,196,110],Mt=1){let At=V.get(Z)?.material;if(!At)return;At.emissive.setRGB(Et[0]/255,Et[1]/255,Et[2]/255,ue),At.emissiveMap=At.map;let St=gt?.25+.55*Mt:0;At.emissiveIntensity=St*(Mh.includes(Z)?.08:1);let Wt={wc:D.setPlafon,spizarnia:it.setCeiling,lazienka:k.setCeiling,wiatrolap:J.setCeiling,garderoba:z.setCeiling,salon:rt.setCeiling,pokoj_pd:et.setCeiling,pokoj_pn:N.setCeiling}[Z];Wt&&de(Z,"sufit",()=>Wt(gt,Et,Mt)),Ct()},setLamp(Z,gt,Et,Mt){let At={lustro_wc:D.setLamp,panele_pn:N.setTiles,pasek_pd:et.setStrip}[Z]??(dm.includes(Z)&&((...St)=>st.setLamp(Z,...St)));Qm.includes(Z)?rt.setLamp(Z,gt,Et,Mt):Z==="pasek_pd"?(At(gt,Et,Mt),de("pokoj_pd",Z,et.adapt)):At&&de(Hn[Z],Z,()=>At(gt,Et,Mt)),Ct()},setPicture(Z,gt){et.setPicture(Z,gt),Ct()},setOutside:ds,zoomTo(Z){nt||bt(Z)},setNight(Z){Z!==yt&&(yt=Z,We(),Ct())},setOutdoor(Z,gt,Et,Mt){(Xi.some(At=>At.id===Z)?pt:ee).set(Z,gt,Et,Mt),Ct()},setLeds(Z,gt){Qm.includes(Z)?rt.setLeds(Z,gt):(Z==="pasek_pd"?et:ee).setLeds(gt),Ct()},setTv(Z,gt){rt.setTv(Z,gt),Ct()},setAquarium(Z,gt){rt.setAquarium(Z,gt),Ct()},setTime(Z,gt){for(let Et of[rt,N,et,st])Et.setTime(Z,gt);Ct()},setSeason(Z){ee.setSeason(Z),rt.setSeason(Z),Ct()},dispose(){Cn.disconnect(),cancelAnimationFrame(Pt),cancelAnimationFrame(zt),cancelAnimationFrame(Qt),vn.dispose(),f.dispose(),f.forceContextLoss(),f.domElement.remove()}}}var Xb=i=>Math.round(Math.asin(9/i)*1800/Math.PI)/10,Ih=[...Sr.map(i=>({id:i.id,key:i.id,kind:"door",open:15,idle:15})),{id:Zs.id,key:Zs.id,kind:"door",open:.25,idle:.25},...Wn.flatMap(i=>i.sashes.filter(Boolean).map(t=>({id:t,key:`okno:${t}`,kind:"window",open:Xb(i.z1-i.z0),idle:0})))],Lh=Wn.map(i=>i.id);function n0(i,t,e){let n=e?.state;return n==="on"||n==="open"?t?.open_angle??t?.tilt_angle??i.open:n==="off"||n==="closed"||t?.entity?0:i.idle}function i0(i){let t=i?.attributes?.current_position;return typeof t=="number"?1-t/100:i?.state==="closed"?1:0}function s0(i){let t=i?.attributes||{};return t.effect&&!/^(none|off|solid)$/i.test(t.effect)?null:t.rgb_color??[255,214,170]}function r0(i,t){return t[i?.season]?.state==="on"}function Cs(i,t){return t[i?.entity]?.state==="on"&&(!i.master||t[i.master]?.state==="on")}function o0(i,t,e){let n=t[i?.entity]?.state;return n===void 0?e:n==="below_horizon"||n==="on"}function Dh(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in i&&i.BYTES_PER_ELEMENT===1}var Nh=i=>i?`"${i}" `:"";function a0(i,t=""){if(typeof i!="boolean")throw new TypeError(Nh(t)+"expected boolean, got type="+typeof i);return i}function Cf(i,t=""){if(typeof i!="number")throw new TypeError(Nh(t)+"expected number, got "+typeof i);if(!Number.isSafeInteger(i)||i<0)throw new RangeError(Nh(t)+"expected integer >= 0, got "+i);return i}function xi(i,t,e=""){if(Dh(i)&&(t===void 0||i.length===t))return i;t!==void 0&&Cf(t,"length");let n=Dh(i),s=t!==void 0?` of length ${t}`:"",r=n?`length=${i.length}`:`type=${typeof i}`,o=Nh(e)+"expected Uint8Array"+s+", got "+r;throw n?new RangeError(o):new TypeError(o)}function Uh(i){return new Uint32Array(i.buffer,i.byteOffset,Math.floor(i.byteLength/4))}var Qs=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function qb(i){return i<<24&4278190080|i<<8&16711680|i>>>8&65280|i>>>24&255}function Yb(i){for(let t=0;t<i.length;t++)i[t]=qb(i[t]);return i}var Oh=Qs?i=>i:Yb;function wr(i,t){return!i.byteLength||!t.byteLength?!1:i.buffer===t.buffer&&i.byteOffset<t.byteOffset+t.byteLength&&t.byteOffset<i.byteOffset+i.byteLength}function l0(i,t){if(i=xi(i),t=xi(t),i.length!==t.length)return!1;let e=0;for(let n=0;n<i.length;n++)e|=i[n]^t[n];return e===0}function Pf(i,t,e=0){for(let n=e;n<i.length;n++)if(Dh(i[n]))throw new TypeError(t?"AAD expected as a single argument":"AAD not supported")}function $b(i){if(!i)return!0;let t=new Error("cannot encrypt() twice with same key + nonce");throw Object.defineProperty(t,"code",{value:"ERR_CIPHER_ENCRYPT_TWICE"}),t}var c0=(i,t)=>{function e(n,...s){if(xi(n,void 0,"key"),i.nonceLength!==void 0){let u=s[0];xi(u,i.varSizeNonce?void 0:i.nonceLength,"nonce"),s[0]=f0(u)}let r=i.tagLength,o=i.nonceLength!==void 0?1:0;i.withAAD||Pf(s,!1,o),i.withAAD&&s[o]!==void 0&&xi(s[o],void 0,"AAD");let l=t(n,...s),a=(u,f)=>{if(f!==void 0){if(u!==2)throw new TypeError("cipher output not supported");xi(f,void 0,"output")}},c=!1;return{encrypt(u,f){return c=$b(c),xi(u,void 0,"data"),a(l.encrypt.length,f),l.encrypt(u,f)},decrypt(u,f){if(xi(u,void 0,"data"),r&&u.length<r)throw new Error('"ciphertext" expected length >= tagLength='+r);return a(l.decrypt.length,f),l.decrypt(u,f)}}}return Object.assign(e,i),e};function h0(i,t,e=!0){if(Cf(i,"expectedLength"),a0(e,"onlyAligned"),t===void 0)return new Uint8Array(i);if(xi(t,i,"output"),e&&!u0(t))throw new Error("invalid output, must be aligned");return t}function u0(i){return i.byteOffset%4===0}function f0(i){xi(i);let t=new Uint8Array(i.length);return t.set(i),t}function Ze(i,t){return i<<t|i>>>32-t}function If(i,t,e,n,s){let r=h0(i,t,!1);if(t&&(wr(r,e)||wr(r,n)))throw new RangeError("output overlapping key or nonce is not supported");if(t&&s&&wr(r,s))throw new RangeError("output overlapping AAD is not supported");return r}var d0=4194304,_i=1/4194304,jb=1/4294967296;function p0(i,t){let e=0;for(let r=0;r<5;r++){let o=i[t+r]+e;e=Math.floor(o*_i),i[t+r]=o-e*d0}let n=i[t+5]+e;e=Math.floor(n/1048576),i[t+5]=n-e*1048576;let s=i[t]+e*5;e=Math.floor(s*_i),i[t]=s-e*d0;for(let r=1;r<5;r++){let o=i[t+r]+e;e=o>>>22,i[t+r]=o&4194303}n=i[t+5]+e,e=n>>>20,i[t+5]=n&1048575,s=i[t]+e*5,e=s>>>22,i[t]=s&4194303,i[t+1]+=e}function Kb(i){let t=i[6],e=i[7],n=i[8],s=i[9],r=i[10],o=i[11],l=20*e,a=20*n,c=20*s,h=20*r,u=20*o;i[12]=t*t+e*u+n*h+s*c+r*a+o*l,i[13]=t*e+e*t+n*u+s*h+r*c+o*a,i[14]=t*n+e*e+n*t+s*u+r*h+o*c,i[15]=t*s+e*n+n*e+s*t+r*u+o*h,i[16]=t*r+e*s+n*n+s*e+r*t+o*u,i[17]=t*o+e*r+n*s+s*n+r*e+o*t,p0(i,12)}function Lf(i,t,e){let n=i[0],s=i[1],r=i[2],o=i[3],l=i[4],a=i[5],c=i[6],h=i[7],u=i[8],f=i[9],d=i[10],p=i[11],v=i[12],m=i[13],g=i[14],y=i[15],T=i[16],_=i[17],E=20*h,w=20*u,x=20*f,S=20*d,Y=20*p,b=20*m,A=20*g,D=20*y,C=20*T,P=20*_;for(let O=0;O<e;O+=8){let X=t[O],B=t[O+1],G=t[O+2],I=t[O+3],V=t[O+4],st=t[O+5],N=t[O+6],et=t[O+7];n+=X&4194303,s+=(X>>>22|B<<10)&4194303,r+=(B>>>12|G<<20)&4194303,o+=G>>>2&4194303,l+=(G>>>24|I<<8)&4194303,a+=I>>>14|262144;let k=V&4194303,J=(V>>>22|st<<10)&4194303,z=(st>>>12|N<<20)&4194303,it=N>>>2&4194303,rt=(N>>>24|et<<8)&4194303,pt=et>>>14|262144,xt=n*v+s*P+r*C+o*D+l*A+a*b+k*c+J*Y+z*S+it*x+rt*w+pt*E,_t=n*m+s*v+r*P+o*C+l*D+a*A+k*h+J*c+z*Y+it*S+rt*x+pt*w,Rt=n*g+s*m+r*v+o*P+l*C+a*D+k*u+J*h+z*c+it*Y+rt*S+pt*x,ut=n*y+s*g+r*m+o*v+l*P+a*C+k*f+J*u+z*h+it*c+rt*Y+pt*S,H=n*T+s*y+r*g+o*m+l*v+a*P+k*d+J*f+z*u+it*h+rt*c+pt*Y,F=n*_+s*T+r*y+o*g+l*m+a*v+k*p+J*d+z*f+it*u+rt*h+pt*c,L=xt*_i|0,U=_t*_i|0,j=Rt*_i|0,Q=ut*_i|0,tt=H*_i|0,mt=F*_i|0,wt=(xt&4194303)+mt*20,ft=(_t&4194303)+L,$=(Rt&4194303)+U,Xt=(ut&4194303)+j,Gt=(H&4194303)+Q,Vt=(F&4194303)+tt;n=(wt&4194303)+(Vt>>>22)*20,s=(ft&4194303)+(wt>>>22),r=($&4194303)+(ft>>>22),o=(Xt&4194303)+($>>>22),l=(Gt&4194303)+(Xt>>>22),a=(Vt&4194303)+(Gt>>>22)}i[0]=n,i[1]=s,i[2]=r,i[3]=o,i[4]=l,i[5]=a}function Fh(i,t,e,n,s,r=262144){let o=i[6],l=i[7],a=i[8],c=i[9],h=i[10],u=i[11],f=20*l,d=20*a,p=20*c,v=20*h,m=20*u,g=i[0]+(t&4194303),y=i[1]+((t>>>22|e<<10)&4194303),T=i[2]+((e>>>12|n<<20)&4194303),_=i[3]+(n>>>2&4194303),E=i[4]+((n>>>24|s<<8)&4194303),w=i[5]+(s>>>14|r),x=g*o+y*m+T*v+_*p+E*d+w*f,S=g*l+y*o+T*m+_*v+E*p+w*d,Y=g*a+y*l+T*o+_*m+E*v+w*p,b=g*c+y*a+T*l+_*o+E*m+w*v,A=g*h+y*c+T*a+_*l+E*o+w*m,D=g*u+y*h+T*c+_*a+E*l+w*o,C=x*_i|0,P=S*_i|0,O=Y*_i|0,X=b*_i|0,B=A*_i|0,G=D*_i|0,I=(x&4194303)+G*20,V=(S&4194303)+C,st=(Y&4194303)+P,N=(b&4194303)+O,et=(A&4194303)+X,k=(D&4194303)+B;i[0]=(I&4194303)+(k>>>22)*20,i[1]=(V&4194303)+(I>>>22),i[2]=(st&4194303)+(V>>>22),i[3]=(N&4194303)+(st>>>22),i[4]=(et&4194303)+(N>>>22),i[5]=(k&4194303)+(et>>>22)}function Df(i,t,e,n,s,r){t&=268435455,e&=268435452,n&=268435452,s&=268435452,i.fill(0,0,6),i[6]=t&4194303,i[7]=(t>>>22|e<<10)&4194303,i[8]=(e>>>12|n<<20)&4194303,i[9]=n>>>2&4194303,i[10]=(n>>>24|s<<8)&4194303,i[11]=s>>>14,r&&Kb(i)}function m0(i,t,e,n){p0(i,0);let s=i[0],r=i[1],o=i[2],l=i[3],a=i[4],c=i[5],h=s+5,u=h>>>22;h&=4194303;let f=r+u;u=f>>>22,f&=4194303;let d=o+u;u=d>>>22,d&=4194303;let p=l+u;u=p>>>22,p&=4194303;let v=a+u;u=v>>>22,v&=4194303;let m=c+u;u=m>>>20,m&=1048575;let g=-u,y=~g;s=s&y|h&g,r=r&y|f&g,o=o&y|d&g,l=l&y|p&g,a=a&y|v&g,c=c&y|m&g;let T=0;for(let _=0;_<4;_++){T=(_===0?(s|r<<22)>>>0:_===1?(r>>>10|o<<12)>>>0:_===2?(o>>>20|l<<2|a<<24)>>>0:(a>>>8|c<<14)>>>0)+t[_]+Math.floor(T*jb);let w=T|0;e[n+_*4]=w,e[n+_*4+1]=w>>>8,e[n+_*4+2]=w>>>16,e[n+_*4+3]=w>>>24}}function Wa(i,t,e,n,s,r=20){let o=i[0],l=i[1],a=i[2],c=i[3],h=t[0],u=t[1],f=t[2],d=t[3],p=t[4],v=t[5],m=t[6],g=t[7],y=s,T=e[0],_=e[1],E=e[2],w=o,x=l,S=a,Y=c,b=h,A=u,D=f,C=d,P=p,O=v,X=m,B=g,G=y,I=T,V=_,st=E;for(let et=0;et<r;et+=2)w=w+b|0,G=Ze(G^w,16),P=P+G|0,b=Ze(b^P,12),w=w+b|0,G=Ze(G^w,8),P=P+G|0,b=Ze(b^P,7),x=x+A|0,I=Ze(I^x,16),O=O+I|0,A=Ze(A^O,12),x=x+A|0,I=Ze(I^x,8),O=O+I|0,A=Ze(A^O,7),S=S+D|0,V=Ze(V^S,16),X=X+V|0,D=Ze(D^X,12),S=S+D|0,V=Ze(V^S,8),X=X+V|0,D=Ze(D^X,7),Y=Y+C|0,st=Ze(st^Y,16),B=B+st|0,C=Ze(C^B,12),Y=Y+C|0,st=Ze(st^Y,8),B=B+st|0,C=Ze(C^B,7),w=w+A|0,st=Ze(st^w,16),X=X+st|0,A=Ze(A^X,12),w=w+A|0,st=Ze(st^w,8),X=X+st|0,A=Ze(A^X,7),x=x+D|0,G=Ze(G^x,16),B=B+G|0,D=Ze(D^B,12),x=x+D|0,G=Ze(G^x,8),B=B+G|0,D=Ze(D^B,7),S=S+C|0,I=Ze(I^S,16),P=P+I|0,C=Ze(C^P,12),S=S+C|0,I=Ze(I^S,8),P=P+I|0,C=Ze(C^P,7),Y=Y+b|0,V=Ze(V^Y,16),O=O+V|0,b=Ze(b^O,12),Y=Y+b|0,V=Ze(V^Y,8),O=O+V|0,b=Ze(b^O,7);let N=0;n[N++]=o+w|0,n[N++]=l+x|0,n[N++]=a+S|0,n[N++]=c+Y|0,n[N++]=h+b|0,n[N++]=u+A|0,n[N++]=f+D|0,n[N++]=d+C|0,n[N++]=p+P|0,n[N++]=v+O|0,n[N++]=m+X|0,n[N++]=g+B|0,n[N++]=y+G|0,n[N++]=T+I|0,n[N++]=_+V|0,n[N++]=E+st|0}var Ps=Uint32Array.of(1634760805,857760878,2036477234,1797285236),hi=new Uint32Array(8),Yi=new Uint32Array(3),tr=new Uint32Array(4),Jb=tr.subarray(1),er=new Uint8Array(64),cn=new Uint32Array(er.buffer),w0=new Uint8Array(4096),g0=new Int32Array(w0.buffer),Is=new Float64Array(18),Er=new Uint32Array(4),Nf=new Uint8Array(16);function An(i,t){return i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24}var Qb=4294967294*64;function x0(i){if(i>Qb)throw new Error("arx: counter overflow")}function _0(i,t,e){i.length!==32&&xi(i,32,"arx key");for(let n=0;n<8;n++)hi[n]=An(i,n*4);if(e){if(t.length!==24)throw new Error("arx: extended nonce must be 24 bytes");for(let n=0;n<4;n++)tr[n]=An(t,n*4);Wa(Ps,hi,Jb,cn,tr[0]),hi[0]=cn[0]-Ps[0]|0,hi[1]=cn[1]-Ps[1]|0,hi[2]=cn[2]-Ps[2]|0,hi[3]=cn[3]-Ps[3]|0,hi[4]=cn[12]-tr[0]|0,hi[5]=cn[13]-tr[1]|0,hi[6]=cn[14]-tr[2]|0,hi[7]=cn[15]-tr[3]|0,Yi[0]=0,Yi[1]=An(t,16),Yi[2]=An(t,20)}else{if(t.length!==12)throw new Error("arx: nonce must be 12 or 16 bytes");Yi[0]=An(t,0),Yi[1]=An(t,4),Yi[2]=An(t,8)}}function y0(i,t){let e=i.length,n=e-e%64,s=1;if(n>0)if(Qs&&((i.byteOffset|t.byteOffset)&3)===0){let o=Uh(i),l=Uh(t),a=n/4;for(let c=0;c<a;c+=16,s++){Wa(Ps,hi,Yi,cn,s);for(let h=0;h<16;h++)l[c+h]=o[c+h]^cn[h]}}else for(let o=0;o<n;o+=64,s++){Wa(Ps,hi,Yi,cn,s),Qs||Oh(cn);for(let l=0;l<64;l++)t[o+l]=i[o+l]^er[l]}let r=e-n;if(r>0){Wa(Ps,hi,Yi,cn,s),Qs||Oh(cn);for(let o=0;o<r;o++)t[n+o]=i[n+o]^er[o]}}function v0(i){let t=i.length,e=0;if(t>=128&&Qs){let r=t-t%32;if((i.byteOffset&3)===0)Lf(Is,new Int32Array(i.buffer,i.byteOffset,r/4),r/4),e=r;else{for(;e<r;){let o=Math.min(4096,r-e);w0.set(i.subarray(e,e+o)),Lf(Is,g0,o>>>2),e+=o}g0.fill(0)}}let n=t-t%16;for(;e<n;e+=16)Fh(Is,An(i,e),An(i,e+4),An(i,e+8),An(i,e+12));let s=t-n;if(s>0){cn.fill(0,0,4);for(let r=0;r<s;r++)er[r]=i[n+r];Fh(Is,An(er,0),An(er,4),An(er,8),An(er,12))}}function b0(i,t,e,n,s){let r=t?t.length:0,o=Qs&&(i.length>=128||r>=128);if(s){for(let l=0;l<4;l++)Er[l]=An(s,16+l*4)>>>0;Df(Is,An(s,0),An(s,4),An(s,8),An(s,12),o)}else Wa(Ps,hi,Yi,cn,0),Er[0]=cn[4],Er[1]=cn[5],Er[2]=cn[6],Er[3]=cn[7],Df(Is,cn[0]|0,cn[1]|0,cn[2]|0,cn[3]|0,o);r>0&&v0(t),i.length>0&&v0(i),Fh(Is,r|0,Math.floor(r/4294967296)|0,i.length|0,Math.floor(i.length/4294967296)|0),m0(Is,Er,e,n)}function S0(i){hi.fill(0),Yi.fill(0),tr.fill(0),cn.fill(0),Is.fill(0),Er.fill(0),i&&Nf.fill(0)}function M0(i){return i===void 0?void 0:xi(i,void 0,"AAD").subarray(0,i.length)}function t2(i){return(t,e,n,...s)=>(Pf(s,!0),{encrypt(r,o){let l=M0(n),a=r.length;x0(a);let c=If(a+16,o,t,e,l),h=c.subarray(0,a);try{_0(t,e,i);let u=r;return o&&wr(r,h)&&r.byteOffset<h.byteOffset&&(h.set(r),u=h),y0(u,h),b0(h,l,c,a),c}finally{S0(!1)}},decrypt(r,o){let l=M0(n),a=r.length-16;x0(a);let c=If(a,o,t,e),h=r.subarray(0,a),u=r.subarray(a);try{if(_0(t,e,i),b0(h,l,Nf,0),!l0(u,Nf))throw new Error("invalid tag");let f=h;return o&&wr(h,c)&&h.byteOffset<c.byteOffset&&(c.set(h),f=c),y0(f,c),c}finally{S0(!0)}}})}var E0=c0({blockSize:64,nonceLength:24,tagLength:16,withAAD:!0},t2(!0));var T0=24,e2=i=>{if(!/^[0-9a-f]{64}$/i.test(i))throw new Error("pictures_key: 64 znaki szesnastkowe");return Uint8Array.from(i.match(/../g),t=>parseInt(t,16))};function A0(i,t){let e=new Uint8Array(i),n=t?E0(e2(t),e.subarray(0,T0)).decrypt(e.subarray(T0)):e;return JSON.parse(new TextDecoder().decode(n))}function R0(i,t){let e=[...String(i).matchAll(/rgb\((\d+),(\d+),(\d+)\)/g)].map(n=>[+n[1],+n[2],+n[3]]);return e.length?t?Array.from({length:t},(n,s)=>e[Math.min(e.length-1,Math.floor((s+.5)*e.length/t))]):e:null}var n2=100,i2=6e3;function C0(i,t){let e,n,s,r=0,o=!1,l=Date.now(),a=()=>{l=Date.now();let h=new URL(`/api/wled_ws/${encodeURIComponent(i)}`,location.href);h.protocol=h.protocol==="https:"?"wss:":"ws:";let u=e=new WebSocket(h);u.onmessage=f=>{o||u!==e||(l=Date.now(),n=f.data,r||(r=setTimeout(()=>{r=0,!o&&n!==s&&t(s=n)},n2)))}},c=setInterval(()=>{if(document.hidden){l=0,e?.close();return}Date.now()-l<i2||(s&&t(s=null),e?.close(),a())},2e3);return a(),()=>{o=!0,clearInterval(c),clearTimeout(r),e?.close()}}var s2={light:["mdi:lightbulb-outline","💡"],input_boolean:["mdi:toggle-switch-outline","⚙️"],sensor:["mdi:thermometer","🌡️"],climate:["mdi:thermostat","🌡️"],switch:["mdi:power-plug-outline","🔌"],cover:["mdi:window-shutter","▤"]},r2=500,o2=700,a2=5*6e4,I0=1e3,l2={heat:"Grzanie",off:"Wył.",cool:"Chłodzenie",auto:"Auto",heat_cool:"Auto",dry:"Osuszanie",fan_only:"Nawiew"},c2={none:"Zwykły",away:"Poza domem",activity:"Aktywność",home:"W domu",eco:"Eko",comfort:"Komfort",sleep:"Sen",boost:"Boost"},h2={auto:"Auto",quiet:"Cichy",low:"Niski",medium_low:"Średnio niski",medium:"Średni",medium_high:"Średnio wysoki",high:"Wysoki",turbo:"Turbo"},Eo=i=>typeof i=="string"?{entity:i}:i,u2=({kind:i,entity:t,slider:e,toggle:n,hold:s,modes:r})=>{if(i)return i;let o=t.split(".")[0];return s?"gate":o==="cover"?"cover":o==="climate"&&r?"modes":o==="light"?e?"slider":"switch":o==="climate"?"thermostat":o==="input_boolean"||o==="switch"&&n?"switch":o==="sensor"?"chip":"info"},P0=i=>String(i??"–").replace(".",","),fs=i=>!i||i.state==="unavailable"||i.state==="unknown",Bh=i=>({opening:"otwiera się",closing:"zamyka się"})[i?.state];function Xa(i,t,e){let n=!1,s;i.addEventListener("pointerdown",()=>{n=!1,clearTimeout(s),e&&(s=setTimeout(()=>{n=!0,e()},r2))});for(let r of["pointerup","pointerleave","pointercancel"])i.addEventListener(r,()=>clearTimeout(s));i.addEventListener("contextmenu",r=>r.preventDefault()),i.addEventListener("click",()=>{n||t(),n=!1})}function $i({entity:i,icon:t},e){let[n,s]=s2[i?.split(".")[0]]??["mdi:circle-small","•"],r=customElements.get("ha-icon"),o=Object.assign(document.createElement(r?"ha-icon":"span"),{className:"icon"});r?o.setAttribute("icon",t||n):o.textContent=s,e.appendChild(o)}var f2=(i,t)=>i?.state==="active"&&i.attributes?.finishes_at?Math.max(0,Math.round((new Date(i.attributes.finishes_at)-t)/1e3)):0,d2=i=>[...i>=3600?[Math.floor(i/3600)]:[],Math.floor(i/60)%60,i%60].map((t,e)=>e?String(t).padStart(2,"0"):t).join(":"),p2=i=>String(i||"").split(":").reduce((t,e)=>t*60+ +e,0);function m2(i,t,e,n=96){let s=i.map(d=>[(d.lu??d.lc)*1e3,parseFloat(d.s)]).filter(d=>Number.isFinite(d[1])&&Number.isFinite(d[0]));if(!s.length)return null;let r=[],o=0,l=s[0][1];for(let d=0;d<n;d++){let p=t+(e-t)*(d+1)/n,v=0,m=0;for(;o<s.length&&s[o][0]<=p;)l=s[o++][1],v+=l,m++;r.push(m?v/m:l)}let a=Math.min(...r),c=Math.max(...r),h=Math.max(.1,(c-a)*.1),u=a-h,f=c+h;return{low:a,high:c,points:r.map((d,p)=>[p/(n-1),(d-u)/(f-u)])}}function Uf(i,{onToggle:t,onMore:e,onCall:n,onHistory:s,onHide:r,dock:o=!1}){let l=i.appendChild(document.createElement("div"));l.className=o?"popup dock":"popup",l.hidden=!0;let a=(b,A,D,C={})=>D.appendChild(Object.assign(document.createElement(b),{className:A},C)),c=a("div","sheet",l),h=a("header","",c),u=a("b","",h),f=a("button","close",h,{type:"button",textContent:"✕"}),d=a("div","list",c);f.setAttribute("aria-label","Zamknij");let p=null,v=null,m=[],g=null,y=0,T=()=>{l.hidden=!0,clearInterval(g),m.forEach(b=>b.stop?.())};f.onclick=()=>{T(),r?.()},l.onclick=b=>{b.target===l&&T()};for(let b of["pointerdown","pointermove","keydown"])l.addEventListener(b,()=>{y=Date.now()});let _=({entity:b,name:A})=>A||v?.states[b]?.attributes?.friendly_name||b,E=fs,w=(b,A,D)=>Xa(b,D,()=>e(A)),x=(b,A)=>{let D=a("div",`choice wide ${b}`,d),C=A&&a("small","",D,{textContent:A}),P=a("div","row",D),O=null,X=0,B,G=[];return{set(I,V,st,N=!1){D.hidden=!I?.length,C&&(C.hidden=D.hidden);let et=JSON.stringify(I);et!==B&&(B=et,P.replaceChildren(),G=(I||[]).map(J=>{let z=a("button","option",P,{type:"button"});return J.icon&&$i({icon:J.icon},z),a("span","",z,{textContent:J.name}),z.onclick=()=>{O=J.value,X=Date.now()+4e3,k(),z.send(J.value)},z}));let k=()=>G.forEach((J,z)=>{let it=I[z].value===(O??V);J.classList.toggle("on",it),J.setAttribute("aria-pressed",it)});(O===V||Date.now()>X)&&(O=null),G.forEach(J=>{J.disabled=N,J.send=st}),k()}}},S={chip(b){let A=a("button","chip",d,{type:"button"});$i(b,A);let D=a("span","",A);w(A,b.entity,()=>e(b.entity));let C=()=>{let P=v?.states[b.entity];D.textContent=E(P)?`${_(b)}: niedostępne`:`${P.state} ${P.attributes?.unit_of_measurement??""}`.trim(),A.title=_(b)};return b.graph?[{draw:C},S.graph(b)]:{draw:C}},graph(b){let A=a("button","tile wide graph",d,{type:"button"}),D=a("div","top",A),C=a("span","name",D),P=a("span","value",D),O=A.appendChild(document.createElementNS("http://www.w3.org/2000/svg","svg"));O.setAttribute("viewBox","0 0 300 70"),O.setAttribute("preserveAspectRatio","none");let[X,B]=["fill","line"].map(st=>{let N=document.createElementNS("http://www.w3.org/2000/svg","path");return N.setAttribute("class",st),O.appendChild(N),N});w(A,b.entity,()=>e(b.entity));let G=!0,I=async()=>{let st=Date.now(),N=st-24*36e5;try{let et=(await s(b.entity,new Date(N),new Date(st)))?.[b.entity]||[],k=m2(et,N,st);if(!G)return;if(!k){P.textContent="brak danych";return}let J=k.points.map(([z,it],rt)=>`${rt?"L":"M"}${(z*300).toFixed(1)} ${(68-it*64).toFixed(1)}`).join("");B.setAttribute("d",J),X.setAttribute("d",J+"L300 70L0 70Z"),P.textContent=`${k.low.toFixed(1)}–${k.high.toFixed(1)} ${v?.states[b.entity]?.attributes?.unit_of_measurement??""}`}catch{G&&(P.textContent="brak historii")}};I();let V=setInterval(I,a2);return{draw(){C.textContent=`${_(b)}, 24 h`},stop(){G=!1,clearInterval(V)}}},info(b){let A=a("button",`tile${b.wide?" wide":""}`,d,{type:"button"});$i(b,A);let D=a("span","name",A),C=a("span","value",A);return w(A,b.entity,()=>e(b.entity)),{draw(){let P=v?.states[b.entity];D.textContent=_(b),A.classList.toggle("on",P?.state==="on"),C.textContent=E(P)?"niedostępne":P.state==="on"?"wł.":P.state==="off"?"wył.":P.state}}},switch(b){let A=a("button",`tile${b.wide?" wide":""}`,d,{type:"button"});$i(b,A);let D=a("span","name",A),C=a("span","value",A);w(A,b.entity,()=>{E(v?.states[b.entity])||t(b.entity)});let P=b.timer&&a("div","timer wide",d),O=P&&a("i","",P),X=P&&a("span","",P),B=()=>{if(!P)return;let G=v?.states[b.timer],I=f2(G,Date.now()),V=p2(G?.attributes?.duration);P.hidden=v?.states[b.entity]?.state!=="on"||!I,X.textContent=`${_(b)}: zostało ${d2(I)}`,O.style.width=`${V?Math.min(100,I/V*100):0}%`};return{tick:B,draw(){let G=v?.states[b.entity],I=G?.state==="on",V=G?.attributes?.brightness;D.textContent=_(b),A.classList.toggle("on",I),A.disabled=E(G),C.textContent=E(G)?"niedostępne":I?V?`${Math.round(V/2.55)}%`:"wł.":"wył.",B()}}},slider(b){let A=a("div",`tile slider${b.wide?" wide":""}`,d),D=a("i","",A),C=a("span","name",A),P=a("span","value",A),O=a("input","",A,{type:"range",min:0,max:100,step:1}),X=a("button","power",A,{type:"button"});$i(b,X),O.setAttribute("aria-label",_(b)),X.setAttribute("aria-label",`${_(b)}: włącz lub wyłącz`);let B=0,G=V=>{D.style.width=`${V}%`,P.textContent=V?`${V}%`:"wył.",A.classList.toggle("on",V>0)};O.oninput=()=>{B=Date.now()+6e4,G(+O.value)},O.onchange=()=>{B=Date.now()+1500;let V=+O.value;n("light",V?"turn_on":"turn_off",{entity_id:b.entity,...V&&{brightness_pct:V}})},w(X,b.entity,()=>{B=0,t(b.entity)});let I=()=>{let V=v?.states[b.entity];if(C.textContent=_(b),O.disabled=X.disabled=E(V),E(V)){D.style.width=0,P.textContent="niedostępne";return}if(Date.now()<B)return;let st=V.state==="on"?Math.max(1,Math.round((V.attributes?.brightness??255)/2.55)):0;O.value=st,G(st)};return{draw:I,tick:I}},thermostat(b){let A=a("div","tile wide thermostat",d);$i(b,A);let D=a("button","name",A,{type:"button"}),C=a("span","",D),P=a("small","",D),[O,X,B]=[a("button","step",A,{type:"button",textContent:"−"}),a("span","target",A),a("button","step",A,{type:"button",textContent:"+"})];O.setAttribute("aria-label","Zmniejsz temperaturę"),B.setAttribute("aria-label","Zwiększ temperaturę"),w(D,b.entity,()=>e(b.entity));let G=null,I=null,V=0,st=et=>{let k=v?.states[b.entity]?.attributes||{},J=k.target_temp_step||.5,z=G??k.temperature;z!=null&&(G=+Math.min(k.max_temp??99,Math.max(k.min_temp??0,z+et*J)).toFixed(2),V=1/0,N(),clearTimeout(I),I=setTimeout(()=>{I=null,V=Date.now()+3e3,n("climate","set_temperature",{entity_id:b.entity,temperature:G})},o2))};O.onclick=()=>st(-1),B.onclick=()=>st(1);let N=()=>{let et=v?.states[b.entity],k=et?.attributes||{};G!==null&&(Date.now()>V||V!==1/0&&k.temperature===G)&&(G=null),C.textContent=b.modes?"Temperatura":_(b),O.disabled=B.disabled=E(et)||(k.temperature??null)===null,P.textContent=E(et)?"niedostępne":`teraz ${P0(k.current_temperature)} °C, ${et.state==="off"?"wyłączone":{heating:"grzeje",cooling:"chłodzi",drying:"osusza",fan:"wieje"}[k.hvac_action]||(et.state==="heat"?"nie grzeje":"czeka")}`,X.textContent=`${P0(G??k.temperature)} °C`};return{draw:N,tick:N}},modes(b){let A=S.thermostat(b),D=[["hvac_modes","",l2,"set_hvac_mode","hvac_mode"],["preset_modes","Program",c2,"set_preset_mode","preset_mode"],["fan_modes","Wentylator",h2,"set_fan_mode","fan_mode"]].map(([P,O,X,B,G])=>({row:x(P,O),key:P,names:X,service:B,field:G})),C=()=>{A.draw();let P=v?.states[b.entity],O=P?.attributes||{};for(let{row:X,key:B,names:G,service:I,field:V}of D)X.set((O[B]||[]).map(st=>({value:st,name:G[st]||st})),V==="hvac_mode"?P?.state:O[V],st=>n("climate",I,{entity_id:b.entity,[V]:st}),E(P))};return{draw:C,tick:C}},cover(b){let A=a("div","tile slider wide cover",d),D=a("i","",A),C=a("span","name",A,{textContent:"Otwarcie"}),P=a("span","value",A),O=a("input","",A,{type:"range",min:0,max:100,step:5});O.setAttribute("aria-label",`${_(b)}: otwarcie`);let X=a("div","row wide",d),B=0,G=(N,et)=>n("cover",N,{entity_id:b.entity,...et}),I=[["Otwórz","open_cover"],["Stop","stop_cover"],["Zamknij","close_cover"]].map(([N,et])=>a("button","option",X,{type:"button",textContent:N,onclick:()=>{B=0,G(et)}})),V=N=>{D.style.width=`${N}%`,P.textContent=N?`${N}%`:"zamknięta"};O.oninput=()=>{B=Date.now()+6e4,V(+O.value)},O.onchange=()=>{B=Date.now()+2e3,G("set_cover_position",{position:+O.value})};let st=()=>{let N=v?.states[b.entity];if(O.disabled=E(N),I.forEach(k=>{k.disabled=E(N)}),C.textContent=Bh(N)||"Otwarcie",E(N)){D.style.width=0,P.textContent="niedostępna";return}if(Date.now()<B)return;let et=N.attributes?.current_position??(N.state==="closed"?0:100);O.value=et,V(et)};return{draw:st,tick:st}},gate(b){let A=a("button","confirm wide",d,{type:"button"}),D=a("i","",A),C=a("span","",A),P=a("button","option wide",d,{type:"button",textContent:"Stop"}),O=!b.entity.startsWith("cover."),X=null,B=0,G=()=>{let N=v?.states[b.entity];X=null,A.classList.remove("go"),!E(N)&&(O?n("homeassistant","turn_on",{entity_id:b.entity}):n("cover",N.state==="closed"?"open_cover":"close_cover",{entity_id:b.entity}),B=Date.now()+2500,st())},I=()=>{clearTimeout(X),X=null,A.classList.remove("go")},V=()=>{A.disabled||X||(A.classList.add("go"),X=setTimeout(G,I0))};A.addEventListener("pointerdown",V),A.addEventListener("contextmenu",N=>N.preventDefault()),A.addEventListener("keydown",N=>{(N.key===" "||N.key==="Enter")&&(N.preventDefault(),N.repeat||V())});for(let N of["pointerup","pointerleave","pointercancel","keyup","blur"])A.addEventListener(N,I);P.onclick=()=>n("cover","stop_cover",{entity_id:b.entity});let st=()=>{let N=v?.states[b.entity],et=Bh(N);P.hidden=O||!et,A.disabled=E(N)||!!et||Date.now()<B,C.textContent=E(N)?"Niedostępna":et?et[0].toUpperCase()+et.slice(1):Date.now()<B?"Wysłano":`Przytrzymaj, aby ${O||N.state==="closed"?"otworzyć":"zamknąć"}`};return{draw:st,tick:st,stop:I}},ventilation(b){let A=I=>v?.states[I],D=I=>A(I)?.state==="on",C=(I,V=1)=>{let st=A(I);return E(st)?"–":`${Number.isFinite(+st.state)?(+st.state).toFixed(V).replace(".",","):st.state} ${st.attributes?.unit_of_measurement??""}`.trim()},P=a("div","row wide vent",d),O=[["power","ON/OFF","mdi:power"],["bypass","Bypass","mdi:arrow-decision"],["winter","Zima","mdi:snowflake"],["auto","Auto","mdi:home-floor-a"]].filter(([I])=>b[I]).map(([I,V,st])=>{let N=a("button","option",P,{type:"button"}),et=a("span","mark",N),k=a("span","",N),J;return w(N,b[I],()=>t(b[I])),()=>{let z=D(b[I]),it=I==="winter";N.disabled=E(A(b[I])),N.classList.toggle("on",z||it),N.classList.toggle("off",I==="power"&&!z);let rt=it&&!z?"mdi:weather-sunny":st;rt!==J&&(J=rt,et.replaceChildren(),$i({icon:rt},et)),k.textContent=it&&!z?"Lato":V}}),X=a("div","flow wide",d);X.innerHTML=`<svg viewBox="0 0 360 212" role="img" aria-label="Przepływ powietrza przez rekuperator">
        <defs><linearGradient id="vent-in"><stop offset=".25" stop-color="#5aa9ff"/><stop offset=".75" stop-color="#ffb35c"/></linearGradient><linearGradient id="vent-out"><stop offset=".25" stop-color="#8fa3bd"/><stop offset=".75" stop-color="#ff7d66"/></linearGradient></defs>
        <rect class="unit" x="106" y="30" width="148" height="116" rx="12"/><path class="core" d="M180 42L226 88L180 134L134 88Z"/>
        <path class="pipe" stroke="url(#vent-in)" d="M8 54H132L228 122H352"/><path class="pipe" stroke="url(#vent-out)" d="M352 54H228L132 122H8"/>
        <path class="tip" fill="#ffb35c" d="M344 115L356 122L344 129Z"/><path class="tip" fill="#8fa3bd" d="M16 115L4 122L16 129Z"/>
        <g class="text"><text x="6" y="18">Czerpnia</text><text class="v" data-k="outdoor" x="6" y="42"/><text x="354" y="18" text-anchor="end">Wywiew</text><text class="v" data-k="extract" x="354" y="42" text-anchor="end"/>
        <text x="6" y="104">Wyrzutnia</text><text class="v" data-k="exhaust" x="6" y="148"/><text x="354" y="104" text-anchor="end">Nawiew</text><text class="v" data-k="supply" x="354" y="148" text-anchor="end"/>
        <text class="d" data-k="extract_flow" x="354" y="76" text-anchor="end"/><text class="d" data-k="supply_flow" x="354" y="166" text-anchor="end"/>
        <text x="180" y="18" text-anchor="middle" data-k="consumption"/><text class="flag" data-f="bypass_open" x="98" y="180" text-anchor="end">Bypass</text><text class="flag" data-f="frost" x="98" y="200" text-anchor="end">Ochrona FPX</text>
        <text class="v" data-k="recovered" x="180" y="172" text-anchor="middle"/><text data-k="efficiency" x="180" y="194" text-anchor="middle"/></g></svg>`;let B=(I,V)=>{X.querySelector(`[data-k=${I}]`).textContent=V},G=x("vent","");return{draw(){O.forEach(I=>I());for(let I of["outdoor","extract","supply","exhaust"])B(I,C(b[I]));for(let I of["supply","extract"])B(`${I}_flow`,`${C(b[`${I}_flow`],0)}${b[`${I}_speed`]?` · ${C(b[`${I}_speed`],0)}`:""}`);B("consumption",E(A(b.consumption))?"":`pobiera ${C(b.consumption,0)}`),B("recovered",`odzysk ${C(b.recovered,0)}`),B("efficiency",`sprawność ${C(b.efficiency)}`);for(let I of["bypass_open","frost"]){let V=A(b[I])?.state;X.querySelector(`[data-f=${I}]`).classList.toggle("lit",V==="on"||V==="1")}X.classList.toggle("run",b.running?D(b.running):D(b.power)),G.set((b.modes||[]).map(I=>typeof I=="string"?{value:I,name:I}:{value:I.option,name:I.name||I.option,icon:I.icon}),A(b.mode)?.state,I=>n("select","select_option",{entity_id:b.mode,option:I}),E(A(b.mode)))}}}},Y=()=>{l.hidden||m.forEach(b=>b.draw())};return{open(b){T(),p=b,d.replaceChildren(),u.textContent=b.title||"Akwarium",m=(b.entities||[]).map(Eo).flatMap(A=>S[u2(A)](A)),l.hidden=!1,c.scrollTop=0,y=Date.now(),Y(),g=setInterval(()=>{m.forEach(A=>A.tick?.()),p.auto_close&&Date.now()-y>p.auto_close*1e3&&T()},1e3)},update(b){v=b,Y()},hide:T,height:()=>l.hidden?0:c.offsetHeight+14}}var L0=`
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
  .popup .confirm i{position:absolute;inset:0;background:#a8641b;transform:scaleX(0);transform-origin:left}.popup .confirm.go i{transform:scaleX(1);transition:transform ${I0}ms linear}
  .popup .flow svg{height:auto;margin:4px 0}.popup .flow .unit{fill:#1a2436;stroke:rgba(var(--a),.35)}.popup .flow .core{fill:#0f1623;stroke:rgba(var(--a),.35)}
  .popup .flow .pipe{fill:none;stroke-width:9;stroke-linejoin:round;opacity:.35}.popup .flow.run .pipe{opacity:.95}.popup .flow text{fill:#b7c3d4;font-size:13px}.popup .flow .v{fill:#f4f7ff;font-size:17px;font-weight:650}.popup .flow .flag{opacity:.4}.popup .flow .flag.lit{opacity:1;fill:#ffa53c;font-weight:650}`;var To=86,Tr=99,Of=Tr*.75,D0=4,N0="43,2 84,26 84,73 43,97 2,73 2,26",g2={cover:"mdi:window-shutter",climate:"mdi:thermometer",light:"mdi:lightbulb-outline",script:"mdi:play-circle-outline",input_boolean:"mdi:toggle-switch-outline",switch:"mdi:power",media_player:"mdi:television",sensor:"mdi:gauge",binary_sensor:"mdi:window-open-variant"},Bf=i=>i.entity?.split(".")[0],Ff=i=>Number.isFinite(i)?`${i.toFixed(1).replace(".",",")}°`:"–";function x2(i){let t=[];for(let e=0;t.length<i;e++){let n=e%2?3:2,s=Math.min(n,i-t.length);for(let r=0;r<s;r++)t.push([r+(3-s)-(n===2?.5:0),e])}return t}var U0=(i,t)=>[...i.slice(0,D0),t,...i.slice(D0)],zf=(i,t)=>i.master?Cs(i,t):t[i.entity]?.state==="on",kf=i=>!fs(i)&&i.state!=="closed",_2=i=>i?.attributes?.current_position??(kf(i)?100:0);function O0(i,t){let e=t[i.entity],n=e?.attributes||{},s=Bf(i),r={label:i.name||n.friendly_name||i.entity,icon:i.icon||g2[s],tone:""};if(s==="script")return{...r,sub:e?.state==="on"?"trwa":i.hold?"otwórz":"uruchom"};if(fs(e))return{...r,sub:"brak",tone:"dead"};if(s==="cover"){let l=kf(e),a=Bh(e);if(i.hold)return{...r,sub:a||(l?"otwarta":"zamknięta"),tone:l?"bad":""};let c=_2(e);return{...r,...c>0&&{big:`${c}%`,icon:null},sub:a||(l?i.all?"otwarte":"otwarta":i.all?"zamknięte":"zamknięta"),tone:l?"on":"",fill:1-c/100}}if(s==="climate"){let l=e.state==="off";return{...r,icon:null,big:Ff(n.current_temperature),sub:l?"wył.":`cel ${Ff(n.temperature)}`,tone:n.hvac_action==="heating"?"heat":l?"":n.hvac_action==="cooling"?"on":""}}if(s==="binary_sensor")return{...r,sub:e.state==="on"?i.text||"otwarte":"zamknięte",tone:e.state==="on"?"bad":""};if(s==="sensor")return{...r,big:e.state,icon:null,sub:n.unit_of_measurement||""};let o=s==="media_player"?e.state!=="off"&&e.state!=="standby":zf(i,t);return{...r,sub:o?"wł.":"wył.",tone:o?"on":""}}var y2=(i,t)=>(i||[]).map(Eo).filter(e=>{let n=t[e.entity];return!fs(n)&&!["off","closed"].includes(n.state)});function v2(i,t){let e=y2(i,t),n={label:"Menu",icon:"mdi:menu",tone:""};if(!e.length)return n;if(e.length>1)return{...n,icon:"mdi:alert-outline",sub:`otwarte: ${e.length}`,tone:"bad"};let{label:s,icon:r,sub:o}=O0({hold:!0,...e[0]},t);return{label:s,icon:r,sub:o,tone:"bad"}}function b2(i,t){let e=(i.items||[]).map(Eo),n={label:i.name,icon:i.icon,tone:"",sub:""};if(i.popup){let a=t[i.entity];return{...n,sub:fs(a)?"":a.state}}let s=a=>e.filter(c=>Bf(c)===a),r=s("cover"),o=s("climate"),l=s("light");if(r.length){let a=r.filter(c=>kf(t[c.entity])).length;return{...n,sub:a?`otwarte: ${a}`:"zamknięte",tone:a?i.hold?"bad":"on":""}}if(o.length)return{...n,sub:Ff(t[o[0].entity]?.attributes?.current_temperature),tone:o.some(a=>t[a.entity]?.attributes?.hvac_action==="heating")?"heat":""};if(l.length){let a=[...l,...s("switch")].filter(c=>zf(c,t)).length;return{...n,sub:a?`świeci: ${a}`:"zgaszone",tone:a?"on":""}}return n}function F0(i,t,{onToggle:e,onOff:n,onMore:s,onPick:r,onUnpick:o,onPopup:l,onOpen:a}){let c=(O,X,B)=>B.appendChild(Object.assign(document.createElement(O),{className:X})),h=c("div","hive-dim",i),u=c("nav","hive",i);u.setAttribute("aria-label","Sterowanie domem");let f={},d=null,p=null,v=null,m=[],g=null,y=0,T=t.groups||[],_=()=>(t.rooms?.[d]||[]).map(Eo),E=O=>({view:()=>O0(O,f),item:O,hold:()=>s(O.entity),tap:()=>{let X=Bf(O);["cover","climate"].includes(X)||O.hold?(v=O,r(O),Y()):["light","switch","input_boolean","script"].includes(X)?fs(f[O.entity])||e(O):s(O.entity)}}),w=O=>()=>{p=O,S(),D(!0)},x=()=>{if(!p)return[{nav:!0,view:()=>v2(t.alerts,f),tap:w("home")}];if(p==="home"){let B=d?_():[],G=B.length?B.map(E):T.map(I=>({view:()=>b2(I,f),tap:I.popup?()=>{C(),l(I.popup)}:w(I)}));return U0(G,{nav:!0,view:()=>({label:"Zamknij",icon:"mdi:close"}),tap:w(null)})}let O=p.items.map(Eo).map(B=>({...p.hold&&{hold:!0},...B})),X=[];return p.all&&X.push(E({entity:p.all,name:"Wszystkie",all:!0})),p.off&&X.push({view:()=>({label:"Zgaś",sub:"te światła",icon:"mdi:lightbulb-off-outline"}),tap:()=>{let B=O.filter(G=>zf(G,f));B.length&&n(B)}}),U0([...X,...O.map(E)],{nav:!0,view:()=>({label:"Wróć",icon:"mdi:chevron-left"}),tap:w("home")})},S=()=>{v&&(v=null,o())},Y=()=>m.forEach(O=>O.node.classList.toggle("sel",!!v&&O.item?.entity===v.entity)),b=()=>{let O=i.getBoundingClientRect(),X=O.width<700,B=x2(m.length),G=B.at(-1)?.[1]??0,I=G*Of+Tr,V=(a(!!p)||2)+16,st=O.height-12-(X?y:0),N=Math.max(.6,Math.min(1,(st-V)/I));h.hidden=!p||!X,u.style.transform=`scale(${N})`,u.style.height=`${I}px`;let et=O.height*.42-(p?Math.min(G,1)*Of*N:0)-Tr*N/2;u.style.top=`${Math.max(Math.min(V,st-I*N),Math.min(et,st-I*N))}px`,m.forEach((k,J)=>{let[z,it]=p?B[J]:[2,0];k.node.style.left=`${z*To}px`,k.node.style.top=`${it*Of}px`})},A=()=>{for(let O of m)O.draw()},D=O=>{u.replaceChildren(),m=x().map((X,B)=>{let G=c("button",`cell${X.nav?" nav":""}`,u);G.type="button",O?G.style.animationDelay=`${B*20}ms`:G.style.animation="none",G.innerHTML=`<svg viewBox="0 0 ${To} ${Tr}" aria-hidden="true"><polygon class="face" points="${N0}"/><g class="slats"></g><polygon class="edge" points="${N0}"/></svg><span class="in"></span>`;let I=G.querySelector(".in"),V=G.querySelector(".slats"),st;return Xa(G,X.tap,X.hold),{...X,node:G,draw(){let N=X.view(),et=JSON.stringify(N);if(et===st)return;st=et;for(let J of["on","heat","bad","dead"])G.classList.toggle(J,N.tone===J);I.replaceChildren();let k=c("span","top",I);I.classList.toggle("short",!N.sub),N.big?c("b","",k).textContent=N.big:$i({entity:X.item?.entity,icon:N.icon},k),c("span","label",I).textContent=N.label,N.sub&&(c("small","sub",I).textContent=N.sub),V.innerHTML=N.fill>0?`<rect width="${To}" height="${Tr*N.fill}"/>`+Array.from({length:9},(J,z)=>z*11+8).filter(J=>J<Tr*N.fill).map(J=>`<path d="M0 ${J}H${To}"/>`).join(""):""}}}),A(),Y(),b()},C=()=>{p=null,S(),D(!1)};h.onclick=C;let P=new ResizeObserver(b);return P.observe(i),D(!1),{update(O){O?.states!==g&&(g=O?.states,f=g||{},A())},show(O){O!==d&&(d=O,S(),p&&(p="home"),D(!!p))},open(O){let X=T.find(B=>B.name===O);X&&(S(),p=X,D(!0))},dock(O){y=O,O||(v=null),Y(),b()},close:C,dispose:()=>P.disconnect()}}var B0=`
  .hive{--a:var(--dom-accent-rgb,138,180,248);position:absolute;right:10px;width:${To*3}px;transform-origin:100% 0;pointer-events:none;z-index:1;color:#eaf0f8;font:500 12px Manrope,system-ui,sans-serif}
  .hive-dim{position:absolute;inset:0;background:rgba(5,5,6,.45);z-index:1}.hive-dim[hidden]{display:none}
  .hive .cell{position:absolute;width:${To}px;height:${Tr}px;padding:0;border:0;background:none;font:inherit;color:inherit;cursor:pointer;pointer-events:auto;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);animation:hive-in .24s both cubic-bezier(.2,.9,.3,1.2);-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}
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
  .hive b{font-size:19px;line-height:1.05;font-weight:650;font-variant-numeric:tabular-nums}.hive .label{line-height:1.1;max-width:74px;overflow-wrap:anywhere}.hive small{font-size:12px;line-height:1.1;color:#c3cfdf}`;var S2=(i,t)=>i.normal===void 0||!fs(t[i.entity])&&t[i.entity].state!==String(i.normal),M2=(i,t)=>new RegExp("^"+t.replaceAll(".","\\.").replaceAll("*",".*")+"$").test(i),z0=(i,t,e=[])=>Object.keys(t).filter(n=>n.startsWith(i+".")&&!fs(t[n])&&!["off","closed"].includes(t[n].state)&&!e.some(s=>M2(n,s))).sort();function k0(i,t,{onOpen:e,onMore:n,onToggle:s}){let r=i.appendChild(Object.assign(document.createElement("div"),{className:"badges",hidden:!0})),o=null,l=t.map(a=>{let c=r.appendChild(Object.assign(document.createElement("button"),{type:"button",className:a.normal===void 0?"":"alert",title:a.name||""}));c.setAttribute("aria-label",a.name||a.entity),$i(a,c);let h=0,u=a.double?()=>{h?(clearTimeout(h),h=0,s(a.double)):h=setTimeout(()=>{h=0,e(a)},280)}:()=>e(a);return Xa(c,u,a.entity&&(()=>n(a.entity))),c.hidden=a.normal!==void 0,()=>{c.hidden=!S2(a,o)}});return{update(a){a?.states!==o&&(o=a?.states||{},l.forEach(c=>c()))},show(a){r.hidden=!a},height:()=>r.hidden?0:r.offsetHeight}}var H0=`
.badges{position:absolute;left:10px;top:10px;right:10px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;pointer-events:none;z-index:1}
  .badges button{pointer-events:auto;display:flex;align-items:center;justify-content:center;width:38px;height:38px;padding:0;border-radius:50%;color:#b4b4b4;background:#2a2a2a;border:0;cursor:pointer;animation:hive-in .2s both;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  .badges[hidden],.badges button[hidden]{display:none}.badges .alert{color:#f00}.badges .icon{display:flex;--mdc-icon-size:21px}.badges button:active{background:#444}
  @media(prefers-reduced-motion:reduce){.badges button{animation:none}}@container (min-width:700px){.badges button{width:44px;height:44px}}`;var G0=i=>Ih.filter(t=>t.kind===i).map(t=>t.id),w2={rooms:["Pomieszczenie",Pi.map(i=>i.id)],doors:["Drzwi",G0("door")],windows:["Okno",G0("window")],shutters:["Roleta",Lh],lamps:["Lampa",bh],outdoor:["Światło zewnętrzne",ka]},E2=/^[a-z_]+\.[a-z0-9_]+$/,T2=["type","name","title","icon","pictures","pictures_key","card_mod","visibility","navigate","text","exclude"];function V0(i){let t={...i},e=[];for(let[n,[s,r]]of Object.entries(w2))i[n]&&(t[n]=Object.fromEntries(Object.entries(i[n]).filter(([o,l])=>r.includes(o)?!0:(e.push({kind:s,id:o,entity:l?.entity??l?.light}),!1))));return{config:t,unknown:e}}function W0(i){let t=new Map,e=(n,s)=>{if(typeof n=="string")E2.test(n)&&!t.has(n)&&t.set(n,s.join(" › "));else if(n&&typeof n=="object")for(let[r,o]of Object.entries(n))T2.includes(r)||e(o,Array.isArray(n)?s:[...s,r])};return e(i,[]),[...t].map(([n,s])=>({entity:n,where:s}))}var X0=(i,t)=>i.filter(({entity:e})=>!t[e]);function q0(i,t){let e=i.appendChild(document.createElement("div"));e.className="popup problems",e.hidden=!0;let n=(h,u,f,d="")=>f.appendChild(Object.assign(document.createElement(h),{className:u,textContent:d})),s=n("div","sheet",e),r=n("header","",s),o=n("div","",s);n("b","",r,"Nieznane encje");let l=n("button","close",r,"✕");l.type="button",l.setAttribute("aria-label","Zamknij");let a=()=>{e.hidden=!0};l.onclick=a,e.onclick=h=>{h.target===e&&a()},t.onclick=()=>{e.hidden=!1};let c;return{hide:a,show(h,u){let f=JSON.stringify([h,u]),d=h.length+u.length;if(f===c)return;c=f,t.hidden=!d,t.textContent=`⚠ Nieznane: ${d}`,d||a();let p=(v,m,g)=>{if(g.length){n("h4","",o,v),n("small","",o,m);for(let[y,T]of g){let _=n("div","problem",o);n("b","",_,y),n("small","",_,T)}}};o.replaceChildren(),p("Nie ma ich w Home Assistant","Encja została usunięta, ma inną nazwę albo jej integracja jeszcze się nie uruchomiła.",u.map(v=>[v.entity,v.where])),p("Tej wersji karty nieznane","Zwykle znaczy to, że aplikacja trzyma w pamięci starszą wersję karty: zamknij ją całkiem i otwórz ponownie. Inaczej sprawdź pisownię.",h.map(v=>[`${v.kind}: ${v.id}`,v.entity||"bez encji"]))}}}var Y0=`
  .bar button.warn{background:#5a3d12;border-color:#c98a2b;color:#ffe2b0}
  .problems h4{margin:12px 4px 2px;font-size:16px}.problems small{margin:0 4px}
  .problems .problem{margin-top:8px;padding:9px 12px;border:1px solid rgba(var(--a),.2);border-radius:12px;overflow-wrap:anywhere}.problems .problem b{font-weight:600}.problems .problem small{margin:2px 0 0}`;var A2=[255,253,250],$0=(i,t)=>i.lamps?.[t]?.entity??(t.startsWith("sypialnia_")?i.rooms?.sypialnia?.light:void 0),R2={halogen_rogi:"Rogi",halogen_srodki:"Środki",led_front:"LED front",sople:"Sople",taras:"Taras",kinkiet_sypialnia:"Kinkiet",kinkiety_wejscie:"Wejście"},C2=["pasek_pd","pasek_salon","pasek_rtv"],Hf=class extends HTMLElement{setConfig(t){if(t.view&&!["inside","outside"].includes(t.view))throw new Error("view: inside albo outside");if(t.daylight&&!Number.isFinite(t.daylight.orientation))throw new Error("daylight.orientation: azymut (stopnie), w który patrzy górna krawędź rzutu");let e=V0(t);this._config=e.config,this._unknown=e.unknown,this._used=W0(e.config),this._outside=t.view==="outside",this._zoom=null,this._destroy(),this.isConnected&&this._build()}set hass(t){this._hass=t,this._sync()}connectedCallback(){this._config&&!this._scene&&this._build()}disconnectedCallback(){this._destroy()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8}}static getStubConfig(){return{}}_destroy(){this._zoom=null,clearInterval(this._clock),this._nature=null,this._stopLive(),this._hive?.dispose(),this._hive=this._dock=this._badges=null,this._scene?.dispose(),this._scene=null,this._last=null,this._shownTime=null}_build(){let t=this._config,e=this.shadowRoot||this.attachShadow({mode:"open"});e.innerHTML=`<style>
      :host{display:block;height:100%}
      ha-card,.wrap{display:block;width:100%;height:100%;overflow:hidden}
      .view{width:100%;height:100%;min-height:280px;aspect-ratio:${t.aspect_ratio||"4 / 3"};touch-action:none}
      ha-card{position:relative;container-type:inline-size}
      .bar{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 20px)}
      .bar button{font:500 13px system-ui,sans-serif;color:#e6ebf2;background:rgba(38,45,56,.86);border:1px solid #4a5569;border-radius:16px;padding:7px 13px;cursor:pointer}
      .bar button.on{background:#e8b04a;border-color:#e8b04a;color:#1d1a12}
      .bar button[hidden],.room[hidden]{display:none}
      .room{align-self:center;margin-left:6px;pointer-events:none;font:600 17px system-ui,sans-serif;color:#e6ebf2;text-shadow:0 1px 4px #000}
      .bar .back{font-size:16px;padding:11px 20px;border-radius:22px}${L0}${Y0}${B0}${H0}
    </style><ha-card><div class="view"></div><div class="bar"></div></ha-card>`;let n=e.querySelector(".bar"),s=e.querySelector("ha-card"),r={onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a}),onMore:a=>this._moreInfo(a),onCall:(a,c,h)=>this._hass?.callService(a,c,h),onHistory:(a,c,h)=>this._hass.callWS({type:"history/history_during_period",start_time:c.toISOString(),end_time:h.toISOString(),entity_ids:[a],minimal_response:!0,no_attributes:!0})};t.menu&&(this._hive=F0(s,t.menu,{onToggle:a=>a.master?this._toggle(a):r.onToggle(a.entity),onOff:a=>this._hass?.callService("homeassistant","turn_off",{entity_id:a.map(c=>c.master||c.entity)}),onMore:a=>this._moreInfo(a),onPick:a=>{this._dock.open({title:a.name||this._hass?.states[a.entity]?.attributes?.friendly_name||a.entity,entities:[{...a,modes:!0}]}),this._hive.dock(this._dock.height())},onUnpick:()=>{this._dock.hide(),this._hive?.dock(0)},onPopup:a=>this._openPopup(a),onOpen:a=>(this._badges?.show(a),this._badges?.height()||0)}),t.menu.badges?.length&&(this._badges=k0(s,t.menu.badges,{onOpen:a=>this._openBadge(a),onMore:a=>this._moreInfo(a),onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a})})),this._dock=Uf(s,{...r,dock:!0,onHide:()=>this._hive.dock(0)})),this._popup=Uf(s,r);let o=(a,c)=>n.appendChild(Object.assign(document.createElement("button"),{type:"button",textContent:a,onclick:c}));this._backButton=o("← Powrót",()=>this._zoomTo(null)),this._backButton.className="back",this._roomTitle=n.appendChild(Object.assign(document.createElement("div"),{className:"room"})),this._viewButton=o("",()=>{this._outside=!this._outside,this._showView()}),this._chips=ka.filter(a=>t.outdoor?.[a]?.entity).map(a=>[a,o(R2[a],()=>this._toggle(t.outdoor[a]))]);let l=o("");l.className="warn",l.hidden=!0,this._problems=q0(e.querySelector("ha-card"),l);try{this._scene=e0(e.querySelector(".view"),{wallHeight:Math.max(_h,t.wall_height??_h),elevation:t.elevation??70,azimuth:t.azimuth??0,labels:t.labels??!0,names:Object.fromEntries(Object.entries(t.rooms||{}).map(([a,c])=>[a,c.name])),mirror:t.mirror??!1,orientation:t.daylight?.orientation,interactive:t.interactive??!0,onZoom:t.room_zoom===!1?void 0:a=>this._zoomTo(a),onTap:(a,c)=>{let h=this._config;if(a==="surface"){if(Mh.includes(c))return;a="room"}if(a==="aquarium"&&h.aquarium){this._popup.open(h.aquarium);return}if(a==="lamp"&&h.lamps?.[c]?.master){this._toggle(h.lamps[c]);return}let u={room:h.rooms?.[c]?.light,door:h.doors?.[c]?.entity,window:h.windows?.[c]?.entity??h.shutters?.[Wn.find(f=>f.sashes.includes(c))?.id]?.entity,shutter:h.shutters?.[c]?.entity,lamp:$0(h,c),outdoor:h.outdoor?.[c]?.entity,tv:h.tv?.entity}[a];u&&(["room","lamp","outdoor"].includes(a)?this._hass?.callService("homeassistant","toggle",{entity_id:u}):this._moreInfo(u))}})}catch(a){console.error("floorplan-3d-card",a),n.remove(),this._sync();let c=e.querySelector(".view");c.style.cssText="display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)",c.textContent=`Nie udało się uruchomić widoku 3D: ${a.message}`;return}this._clock=setInterval(()=>{this._tick(),this._syncNature()},5e3),this._sync(),this._showView(),this._loadPictures(this._scene)}async _loadPictures(t){let e=this._config.pictures;if(e)try{let n=typeof e=="string"?await fetch(e):null;if(n&&!n.ok)throw new Error(`${e}: ${n.status}`);let s=n?A0(await n.arrayBuffer(),this._config.pictures_key):e;await Promise.all(rm.filter(r=>String(s[r]).startsWith("data:image/")).map(async r=>{let o=await t0(s[r]);this._scene===t?t.setPicture(r,o):o.dispose()}))}catch(n){console.warn("floorplan-3d-card: nie wczytano obrazów",n)}}_tick(){let t=hm(new Date,this._hass?.config?.time_zone);t.join()!==this._shownTime&&(this._shownTime=t.join(),this._scene.setTime(...t))}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_openPopup(t){let e=this._config[t];e&&this._popup.open(t==="ventilation"?{title:e.title||"Rekuperacja",entities:[{...e,kind:"ventilation"}]}:e)}_navigate(t){history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}_openBadge(t){t.open?this._openPopup(t.open):t.group?this._hive.open(t.group):t.list?this._popup.open({title:t.name,entities:z0(t.list,this._hass?.states||{},t.exclude)}):t.navigate?this._navigate(t.navigate):this._moreInfo(t.entity)}_toggle(t){this._hass?.callService("homeassistant",Cs(t,this._hass.states)?"turn_off":"turn_on",{entity_id:t.master||t.entity}),t.master&&this._hass?.states[t.entity]?.state==="off"&&this._hass.callService("homeassistant","turn_on",{entity_id:t.entity})}_zoomTo(t){this._popup.hide(),this._problems.hide(),this._zoom=t,this._hive?.show(t),this._scene.zoomTo(t),this._showView()}_showView(){this._scene.setOutside(this._outside),this._backButton.hidden=this._roomTitle.hidden=!this._zoom,this._roomTitle.textContent=this._zoom?this._config.rooms?.[this._zoom]?.name||Pi.find(t=>t.id===this._zoom).name:"",this._viewButton.hidden=!!this._zoom||this._config.view_switch===!1,this._viewButton.textContent=this._outside?"Pokaż wnętrze":"Pokaż z zewnątrz";for(let[t,e]of this._chips)e.hidden=!this._outside||t==="sople"&&!this._season;this._syncLive()}_syncLive(){let t=this._config,e=this._hass?.states||{},n=t.outdoor?.led_front,s=r=>e[r.live]?.attributes?.entry_id;this._watch("led_front",this._outside&&Cs(n,e)?s(n):void 0,30);for(let r of C2)this._watch(r,!this._outside&&Cs(t.lamps?.[r],e)?s(t.lamps[r]):void 0)}_watch(t,e,n){let s=this._live[t];if(s?.entryId===e||(s?.end(),delete this._live[t],s?.leds&&this._plain(t),!e))return;let r=this._live[t]={entryId:e,leds:null};r.end=C0(e,o=>{r.leds=o&&R0(o,n),r.leds?this._scene.setLeds(t,r.leds):this._plain(t)})}_stopLive(){for(let t of Object.values(this._live||{}))t.end();this._live={}}_plain(t){t==="led_front"?this._plainLeds():this._plainLamp(t)}_plainLeds(){let t=this._config.outdoor?.led_front,e=this._hass?.states||{},n=e[t?.entity]?.attributes;this._scene.setOutdoor("led_front",Cs(t,e),n?.rgb_color??void 0,(n?.brightness??255)/255)}_plainLamp(t){let e=this._config,n=this._hass?.states[$0(e,t)],s=e.lamps?.[t]?.master,r=t==="lustro_wc"?s0(n):n?.attributes?.rgb_color??e.lamps?.[t]?.color??A2;this._scene.setLamp(t,n?.state==="on"&&(!s||this._hass.states[s]?.state==="on"),r,(n?.attributes?.brightness??255)/255)}_syncNature(){let t=this._config.daylight,e=this._hass;if(!t||!e||!this._scene)return;let n=e.config,s=e.states[t.sun]?.attributes,r=Number.isFinite(n?.latitude)&&!t.sun?Xm(new Date,n.latitude,n.longitude):s;if(!Number.isFinite(r?.elevation))return;let o={azimuth:r.azimuth,elevation:r.elevation,weather:Bm(e.states[t.weather])},l=this._nature;l&&Math.abs(l.azimuth-o.azimuth)<.5&&Math.abs(l.elevation-o.elevation)<.15&&l.weather.clouds===o.weather.clouds&&l.weather.wet===o.weather.wet||(this._nature=o,this._scene.setNature(o))}_sync(){for(let c of[this._popup,this._dock,this._badges,this._hive])c?.update(this._hass);if(!this._scene)return;this._tick(),this._syncNature(),this._problems.show(this._unknown,this._hass?X0(this._used,this._hass.states):[]);let t=this._config,e=this._hass?.states||{},s=[...Object.values(t.rooms||{}).map(c=>c.light),...["doors","windows","shutters","lamps","outdoor"].flatMap(c=>Object.values(t[c]||{}).flatMap(h=>[h.entity,h.master,h.live])),t.outdoor?.sople?.season,t.night?.entity,t.tv?.entity,t.tv?.ambilight,t.aquarium?.light].map(c=>e[c]);if(this._last&&s.every((c,h)=>c===this._last[h]))return;this._last=s;for(let[c,{light:h,color:u}]of Object.entries(t.rooms||{})){let f=e[h];this._scene.setRoomLight(c,f?.state==="on",f?.attributes?.rgb_color??u,(f?.attributes?.brightness??255)/255)}for(let c of bh)(!this._live[c]?.leds||!Cs(t.lamps[c],e))&&this._plainLamp(c);let r=e[t.tv?.ambilight],o=r?.attributes?.rgb_color,l=e[t.aquarium?.light];this._scene.setTv(Sm(e[t.tv?.entity]),r?.state==="on"&&(o&&/manual|custom_color/i.test(r.attributes.effect||"")?[...o]:!0)),this._scene.setAquarium(l?.state==="on",(l?.attributes?.brightness??255)/255);let a=ka.map(c=>{let h=e[t.outdoor?.[c]?.entity],u=Cs(t.outdoor?.[c],e);return c==="led_front"?(!u||!this._live.led_front?.leds)&&this._plainLeds():this._scene.setOutdoor(c,u,h?.attributes?.rgb_color??void 0,(h?.attributes?.brightness??255)/255),this._chips.find(([f])=>f===c)?.[1].classList.toggle("on",u),u});this._season=r0(t.outdoor?.sople,e),this._scene.setSeason(this._season),this._scene.setNight(o0(t.night,e,a.some(Boolean))),this._showView();for(let c of Ih){let h=(c.kind==="door"?t.doors:t.windows)?.[c.id];this._scene.set(c.key,n0(c,h,e[h?.entity]))}for(let c of Lh)this._scene.set(`roleta:${c}`,i0(e[t.shutters?.[c]?.entity]))}};customElements.get("floorplan-3d-card")||(customElements.define("floorplan-3d-card",Hf),window.customCards=window.customCards||[],window.customCards.push({type:"floorplan-3d-card",name:"Rzut domu 2,5D",description:"Własny widok domu z góry"}));})();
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
