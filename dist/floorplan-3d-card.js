(()=>{var Ys={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},$s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gd=0,Du=1,Vd=2;var _r=1,Wd=2,bo=3,Zs=0,qn=1,we=2,yr=0,So=1,ls=2,Nu=3,Uu=4,Sc=5;var vr=100,Xd=101,qd=102,Yd=103,$d=104,Mc=200,wc=201,Zd=202,jd=203,Ou=204,Fu=205,Kd=206,Jd=207,Qd=208,tp=209,ep=210,np=211,ip=212,Ec=213,Tc=214,Gl=0,Vl=1,Wl=2,Qr=3,Xl=4,ql=5,Yl=6,$l=7,Bu=0,sp=1,rp=2,cs=0,zu=1,ku=2,Hu=3,Gu=4,Vu=5,Wu=6,Xu=7;var qu=300,Cs=301,js=302,Ca=303,Pa=304,Tn=1e3,is=1001,Zl=1002,yn=1003,Ac=1004;var Yu=1005;var vn=1006,op=1007;var br=1008;var xi=1009,$u=1010,Zu=1011,Mo=1012,Rc=1013,Yi=1014,hi=1015,$i=1016,Cc=1017,Pc=1018,Sr=1020,ju=35902,Ku=35899,Ju=1021,Qu=1022,Zi=1023,os=1026,hs=1027,Ic=1028,Lc=1029,Ks=1030,Dc=1031;var Nc=1033,Ia=33776,La=33777,Da=33778,Na=33779,Uc=35840,Oc=35841,Fc=35842,Bc=35843,zc=36196,kc=37492,Hc=37496,Gc=37488,Vc=37489,Ua=37490,Wc=37491,Xc=37808,qc=37809,Yc=37810,$c=37811,Zc=37812,jc=37813,Kc=37814,Jc=37815,Qc=37816,th=37817,eh=37818,nh=37819,ih=37820,sh=37821,rh=36492,oh=36494,ah=36495,lh=36283,ch=36284,Oa=36285,hh=36286;var ta=2300,jl=2301,zl=2302,vu=2303,bu=2400,Su=2401,Mu=2402;var ap=3200;var uh=0,lp=1,Ps="",fe="srgb",ea="srgb-linear",na="linear",en="srgb";var kl=7680;var cp=519,hp=512,up=513,fp=514,tf=515,dp=516,pp=517,ef=518,nf=519,sf=35044;var rf="300 es",Li=2e3,to=2001;function cg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var hg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hg.Float16Array=Float16Array);function ug(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mp(){let i=eo("canvas");return i.style.display="block",i}var Zf={},no=null;function ia(...i){let t="THREE."+i.shift();no?no("log",t,...i):console.log(t,...i)}function gp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ae(...i){i=gp(i);let t="THREE."+i.shift();if(no)no("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Te(...i){i=gp(i);let t="THREE."+i.shift();if(no)no("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ss(...i){let t=i.join(" ");t in Zf||(Zf[t]=!0,Ae(...i))}function xp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var _p={[Gl]:Gl,[Wl]:Yl,[Xl]:Xl,[Qr]:ql,[Vl]:Vl,[Yl]:Wl,[$l]:$l,[ql]:Qr},Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jf=1234567,jo=Math.PI/180,io=180/Math.PI;function Is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]+"-"+Kn[t&255]+Kn[t>>8&255]+"-"+Kn[t>>16&15|64]+Kn[t>>24&255]+"-"+Kn[e&63|128]+Kn[e>>8&255]+"-"+Kn[e>>16&255]+Kn[e>>24&255]+Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]).toLowerCase()}function ze(i,t,e){return Math.max(t,Math.min(e,i))}function of(i,t){return(i%t+t)%t}function fg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function dg(i,t,e){return i!==t?(e-i)/(t-i):0}function Ko(i,t,e){return(1-e)*i+e*t}function pg(i,t,e,n){return Ko(i,t,1-Math.exp(-e*n))}function mg(i,t=1){return t-Math.abs(of(i,t*2)-t)}function gg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function xg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function _g(i,t){return i+Math.floor(Math.random()*(t-i+1))}function yg(i,t){return i+Math.random()*(t-i)}function vg(i){return i*(.5-Math.random())}function bg(i){i!==void 0&&(jf=i);let t=jf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sg(i){return i*jo}function Mg(i){return i*io}function wg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Eg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Fa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Tg(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),a=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(l*h,a*u,a*f,l*c);break;case"YZY":i.set(a*f,l*h,a*u,l*c);break;case"ZXZ":i.set(a*u,a*f,l*h,l*c);break;case"XZX":i.set(l*h,a*d,a*p,l*c);break;case"YXY":i.set(a*p,l*h,a*d,l*c);break;case"ZYZ":i.set(a*d,a*p,l*h,l*c);break;default:Ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function af(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function lf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var In={DEG2RAD:jo,RAD2DEG:io,generateUUID:Is,clamp:ze,euclideanModulo:of,mapLinear:fg,inverseLerp:dg,lerp:Ko,damp:pg,pingpong:mg,smoothstep:gg,smootherstep:xg,randInt:_g,randFloat:yg,randFloatSpread:vg,seededRandom:bg,degToRad:Sg,radToDeg:Mg,isPowerOfTwo:wg,ceilPowerOfTwo:Eg,floorPowerOfTwo:Fa,setQuaternionFromProperEuler:Tg,normalize:lf,denormalize:af},Ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},li=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],d=r[o+2],y=r[o+3];if(u!==y||a!==f||c!==p||h!==d){let m=a*f+c*p+h*d+u*y;m<0&&(f=-f,p=-p,d=-d,y=-y,m=-m);let g=1-l;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);g=Math.sin(g*v)/T,l=Math.sin(l*v)/T,a=a*g+f*l,c=c*g+p*l,h=h*g+d*l,u=u*g+y*l}else{a=a*g+f*l,c=c*g+p*l,h=h*g+d*l,u=u*g+y*l;let v=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=v,c*=v,h*=v,u*=v}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return t[e]=l*d+h*u+a*p-c*f,t[e+1]=a*d+h*f+c*u-l*p,t[e+2]=c*d+h*p+l*f-a*u,t[e+3]=h*d-l*u-a*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),f=a(n/2),p=a(s/2),d=a(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Ae("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-a)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>l&&n>u){let p=2*Math.sqrt(1+n-l-u);this._w=(h-a)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(l>u){let p=2*Math.sqrt(1+l-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(a+h)/p}else{let p=2*Math.sqrt(1+u-n-l);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(a+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),h=2*(l*e-r*s),u=2*(r*n-o*e);return this.x=e+a*c+o*u-l*h,this.y=n+a*h+l*c-r*u,this.z=s+a*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this.z=ze(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this.z=ze(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yh.copy(this).projectOnVector(t),this.sub(Yh)}reflect(t){return this.sub(Yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yh=new lt,Kf=new li,De=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],y=s[0],m=s[3],g=s[6],v=s[1],T=s[4],_=s[7],E=s[2],w=s[5],x=s[8];return r[0]=o*y+l*v+a*E,r[3]=o*m+l*T+a*w,r[6]=o*g+l*_+a*x,r[1]=c*y+h*v+u*E,r[4]=c*m+h*T+u*w,r[7]=c*g+h*_+u*x,r[2]=f*y+p*v+d*E,r[5]=f*m+p*T+d*w,r[8]=f*g+p*_+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=h*o-l*c,f=l*a-h*r,p=c*r-o*a,d=e*u+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/d;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(l*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*a)*y,t[5]=(s*r-l*e)*y,t[6]=p*y,t[7]=(n*a-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($h.makeScale(t,e)),this}rotate(t){return ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($h.makeRotation(-t)),this}translate(t,e){return ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($h.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$h=new De,Jf=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qf=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ag(){let i={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===en&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===en&&(s.r=Jr(s.r),s.g=Jr(s.g),s.b=Jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ps?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ea]:{primaries:t,whitePoint:n,transfer:na,toXYZ:Jf,fromXYZ:Qf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fe},outputColorSpaceConfig:{drawingBufferColorSpace:fe}},[fe]:{primaries:t,whitePoint:n,transfer:en,toXYZ:Jf,fromXYZ:Qf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fe}}}),i}var Xe=Ag();function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Dr,Kl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Dr===void 0&&(Dr=eo("canvas")),Dr.width=t.width,Dr.height=t.height;let s=Dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Dr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=eo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ms(e[n]/255)*255):e[n]=Ms(e[n]);return{data:e,width:t.width,height:t.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rg=0,so=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Zh(s[o].image)):r.push(Zh(s[o]))}else r=Zh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Zh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}var Cg=0,jh=new lt,ti=class i extends Gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=is,s=is,r=vn,o=br,l=Zi,a=xi,c=i.DEFAULT_ANISOTROPY,h=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Is(),this.name="",this.source=new so(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jh).x}get height(){return this.source.getSize(jh).y}get depth(){return this.source.getSize(jh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tn:t.x=t.x-Math.floor(t.x);break;case is:t.x=t.x<0?0:1;break;case Zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tn:t.y=t.y-Math.floor(t.y);break;case is:t.y=t.y<0?0:1;break;case Zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=qu;ti.DEFAULT_ANISOTROPY=1;var Ke=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ze(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],u=a[8],f=a[1],p=a[5],d=a[9],y=a[2],m=a[6],g=a[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,_=(p+1)/2,E=(g+1)/2,w=(h+f)/4,x=(u+y)/4,S=(d+m)/4;return T>_&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=x/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-d)*(m-d)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-d)/v,this.y=(u-y)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this.z=ze(this.z,t.z,e.z),this.w=ze(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this.z=ze(this.z,t,e),this.w=ze(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jl=class extends Gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ti({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new so(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends Jl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sa=class extends ti{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ql=class extends ti{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ne=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,a,c,h,u,f,p,d,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,h,u,f,p,d,y,m)}set(t,e,n,s,r,o,l,a,c,h,u,f,p,d,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Nr.setFromMatrixColumn(t,0).length(),r=1/Nr.setFromMatrixColumn(t,1).length(),o=1/Nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,d=l*h,y=l*u;e[0]=a*h,e[4]=-a*u,e[8]=c,e[1]=p+d*c,e[5]=f-y*c,e[9]=-l*a,e[2]=y-f*c,e[6]=d+p*c,e[10]=o*a}else if(t.order==="YXZ"){let f=a*h,p=a*u,d=c*h,y=c*u;e[0]=f+y*l,e[4]=d*l-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=p*l-d,e[6]=y+f*l,e[10]=o*a}else if(t.order==="ZXY"){let f=a*h,p=a*u,d=c*h,y=c*u;e[0]=f-y*l,e[4]=-o*u,e[8]=d+p*l,e[1]=p+d*l,e[5]=o*h,e[9]=y-f*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let f=o*h,p=o*u,d=l*h,y=l*u;e[0]=a*h,e[4]=d*c-p,e[8]=f*c+y,e[1]=a*u,e[5]=y*c+f,e[9]=p*c-d,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let f=o*a,p=o*c,d=l*a,y=l*c;e[0]=a*h,e[4]=y-f*u,e[8]=d*u+p,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*a,p=o*c,d=l*a,y=l*c;e[0]=a*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=o*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=l*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pg,t,Ig)}lookAt(t,e,n){let s=this.elements;return Mi.subVectors(t,e),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),Fs.crossVectors(n,Mi),Fs.lengthSq()===0&&(Math.abs(n.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),Fs.crossVectors(n,Mi)),Fs.normalize(),sl.crossVectors(Mi,Fs),s[0]=Fs.x,s[4]=sl.x,s[8]=Mi.x,s[1]=Fs.y,s[5]=sl.y,s[9]=Mi.y,s[2]=Fs.z,s[6]=sl.z,s[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],y=n[6],m=n[10],g=n[14],v=n[3],T=n[7],_=n[11],E=n[15],w=s[0],x=s[4],S=s[8],Y=s[12],b=s[1],A=s[5],B=s[9],I=s[13],N=s[2],C=s[6],D=s[10],L=s[14],U=s[3],R=s[7],V=s[11],K=s[15];return r[0]=o*w+l*b+a*N+c*U,r[4]=o*x+l*A+a*C+c*R,r[8]=o*S+l*B+a*D+c*V,r[12]=o*Y+l*I+a*L+c*K,r[1]=h*w+u*b+f*N+p*U,r[5]=h*x+u*A+f*C+p*R,r[9]=h*S+u*B+f*D+p*V,r[13]=h*Y+u*I+f*L+p*K,r[2]=d*w+y*b+m*N+g*U,r[6]=d*x+y*A+m*C+g*R,r[10]=d*S+y*B+m*D+g*V,r[14]=d*Y+y*I+m*L+g*K,r[3]=v*w+T*b+_*N+E*U,r[7]=v*x+T*A+_*C+E*R,r[11]=v*S+T*B+_*D+E*V,r[15]=v*Y+T*I+_*L+E*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],y=t[7],m=t[11],g=t[15],v=a*p-c*f,T=l*p-c*u,_=l*f-a*u,E=o*p-c*h,w=o*f-a*h,x=o*u-l*h;return e*(y*v-m*T+g*_)-n*(d*v-m*E+g*w)+s*(d*T-y*E+g*x)-r*(d*_-y*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],y=t[13],m=t[14],g=t[15],v=e*l-n*o,T=e*a-s*o,_=e*c-r*o,E=n*a-s*l,w=n*c-r*l,x=s*c-r*a,S=h*y-u*d,Y=h*m-f*d,b=h*g-p*d,A=u*m-f*y,B=u*g-p*y,I=f*g-p*m,N=v*I-T*B+_*A+E*b-w*Y+x*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/N;return t[0]=(l*I-a*B+c*A)*C,t[1]=(s*B-n*I-r*A)*C,t[2]=(y*x-m*w+g*E)*C,t[3]=(f*w-u*x-p*E)*C,t[4]=(a*b-o*I-c*Y)*C,t[5]=(e*I-s*b+r*Y)*C,t[6]=(m*_-d*x-g*T)*C,t[7]=(h*x-f*_+p*T)*C,t[8]=(o*B-l*b+c*S)*C,t[9]=(n*b-e*B-r*S)*C,t[10]=(d*w-y*_+g*v)*C,t[11]=(u*_-h*w-p*v)*C,t[12]=(l*Y-o*A-a*S)*C,t[13]=(e*A-n*Y+s*S)*C,t[14]=(y*T-d*E-m*v)*C,t[15]=(h*E-u*T+f*v)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,u=l+l,f=r*c,p=r*h,d=r*u,y=o*h,m=o*u,g=l*u,v=a*c,T=a*h,_=a*u,E=n.x,w=n.y,x=n.z;return s[0]=(1-(y+g))*E,s[1]=(p+_)*E,s[2]=(d-T)*E,s[3]=0,s[4]=(p-_)*w,s[5]=(1-(f+g))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(d+T)*x,s[9]=(m-v)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Nr.set(s[0],s[1],s[2]).length(),l=Nr.set(s[4],s[5],s[6]).length(),a=Nr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Bi.copy(this);let c=1/o,h=1/l,u=1/a;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=u,Bi.elements[9]*=u,Bi.elements[10]*=u,e.setFromRotationMatrix(Bi),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=Li,a=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),d,y;if(a)d=r/(o-r),y=o*r/(o-r);else if(l===Li)d=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(l===to)d=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=Li,a=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),d,y;if(a)d=1/(o-r),y=o/(o-r);else if(l===Li)d=-2/(o-r),y=-(o+r)/(o-r);else if(l===to)d=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Nr=new lt,Bi=new Ne,Pg=new lt(0,0,0),Ig=new lt(1,1,1),Fs=new lt,sl=new lt,Mi=new lt,td=new Ne,ed=new li,Vi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return td.makeRotationFromQuaternion(t),this.setFromRotationMatrix(td,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ed.setFromEuler(this),this.setFromQuaternion(ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lg=0,nd=new lt,Ur=new li,_s=new Ne,rl=new lt,zo=new lt,Dg=new lt,Ng=new li,id=new lt(1,0,0),sd=new lt(0,1,0),rd=new lt(0,0,1),od={type:"added"},Ug={type:"removed"},Or={type:"childadded",child:null},Kh={type:"childremoved",child:null},Jh=!0,Qh=!0,An=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new lt,e=new Vi,n=new li,s=new lt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new De}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=Jh,this.matrixWorldAutoUpdate=Qh,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.premultiply(Ur),this}rotateX(t){return this.rotateOnAxis(id,t)}rotateY(t){return this.rotateOnAxis(sd,t)}rotateZ(t){return this.rotateOnAxis(rd,t)}translateOnAxis(t,e){return nd.copy(t).applyQuaternion(this.quaternion),this.position.add(nd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(id,t)}translateY(t){return this.translateOnAxis(sd,t)}translateZ(t){return this.translateOnAxis(rd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rl.copy(t):rl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(zo,rl,this.up):_s.lookAt(rl,zo,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(_s),this.quaternion.premultiply(Ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(od),Or.child=t,this.dispatchEvent(Or),Or.child=null):Te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ug),Kh.child=t,this.dispatchEvent(Kh),Kh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_s.multiply(t.parent.matrixWorld)),t.applyMatrix4(_s),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(od),Or.child=t,this.dispatchEvent(Or),Or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,t,Dg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,Ng,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];r(t.shapes,u)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),d=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ss('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ss('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ss('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ss('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qh=t}};An.DEFAULT_UP=new lt(0,1,0);var ve=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},Og={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Og)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},lr={h:0,s:0,l:0};function tu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Xe.workingColorSpace){if(t=of(t,1),e=ze(e,0,1),n=ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=tu(o,r,t+1/3),this.g=tu(o,r,t),this.b=tu(o,r,t-1/3)}return Xe.colorSpaceToWorking(this,s),this}setStyle(t,e=fe){function n(r){r!==void 0&&parseFloat(r)<1&&Ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fe){let n=yp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=Jr(t.r),this.g=Jr(t.g),this.b=Jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fe){return Xe.workingToColorSpace(Jn.copy(this),t),Math.round(ze(Jn.r*255,0,255))*65536+Math.round(ze(Jn.g*255,0,255))*256+Math.round(ze(Jn.b*255,0,255))}getHexString(t=fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xe.workingColorSpace){Xe.workingToColorSpace(Jn.copy(this),e);let n=Jn.r,s=Jn.g,r=Jn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case n:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-n)/u+2;break;case r:a=(n-s)/u+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=Xe.workingColorSpace){return Xe.workingToColorSpace(Jn.copy(this),e),t.r=Jn.r,t.g=Jn.g,t.b=Jn.b,t}getStyle(t=fe){Xe.workingToColorSpace(Jn.copy(this),t);let e=Jn.r,n=Jn.g,s=Jn.b;return t!==fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(lr),zi.s===0&&(zi.h=lr.h),lr.s===0&&(lr.h=zi.h);let n=Ko(zi.h,lr.h,e),s=Ko(zi.s,lr.s,e),r=Ko(zi.l,lr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new re;re.NAMES=yp;var dr=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ki=new lt,ys=new lt,eu=new lt,vs=new lt,Fr=new lt,Br=new lt,ad=new lt,nu=new lt,iu=new lt,su=new lt,ru=new Ke,ou=new Ke,au=new Ke,ao=class i{constructor(t=new lt,e=new lt,n=new lt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ki.subVectors(t,e),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ki.subVectors(s,e),ys.subVectors(n,e),eu.subVectors(t,e);let o=ki.dot(ki),l=ki.dot(ys),a=ki.dot(eu),c=ys.dot(ys),h=ys.dot(eu),u=o*c-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*a-l*h)*f,d=(o*h-l*a)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,vs)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,vs.x),a.addScaledVector(o,vs.y),a.addScaledVector(l,vs.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return ru.setScalar(0),ou.setScalar(0),au.setScalar(0),ru.fromBufferAttribute(t,e),ou.fromBufferAttribute(t,n),au.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ru,r.x),o.addScaledVector(ou,r.y),o.addScaledVector(au,r.z),o}static isFrontFacing(t,e,n,s){return ki.subVectors(n,e),ys.subVectors(t,e),ki.cross(ys).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),ys.subVectors(this.a,this.b),ki.cross(ys).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;Fr.subVectors(s,n),Br.subVectors(r,n),nu.subVectors(t,n);let a=Fr.dot(nu),c=Br.dot(nu);if(a<=0&&c<=0)return e.copy(n);iu.subVectors(t,s);let h=Fr.dot(iu),u=Br.dot(iu);if(h>=0&&u<=h)return e.copy(s);let f=a*u-h*c;if(f<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(n).addScaledVector(Fr,o);su.subVectors(t,r);let p=Fr.dot(su),d=Br.dot(su);if(d>=0&&p<=d)return e.copy(r);let y=p*c-a*d;if(y<=0&&c>=0&&d<=0)return l=c/(c-d),e.copy(n).addScaledVector(Br,l);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return ad.subVectors(r,s),l=(u-h)/(u-h+(p-d)),e.copy(s).addScaledVector(ad,l);let g=1/(m+y+f);return o=y*g,l=f*g,e.copy(n).addScaledVector(Fr,o).addScaledVector(Br,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Di=class{constructor(t=new lt(1/0,1/0,1/0),e=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Hi):Hi.fromBufferAttribute(r,o),Hi.applyMatrix4(t.matrixWorld),this.expandByPoint(Hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ol.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ol.copy(n.boundingBox)),ol.applyMatrix4(t.matrixWorld),this.union(ol)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hi),Hi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ko),al.subVectors(this.max,ko),zr.subVectors(t.a,ko),kr.subVectors(t.b,ko),Hr.subVectors(t.c,ko),!lu(Fg,zr,kr,Hr,al)))return!1;Bs.subVectors(kr,zr),zs.subVectors(Hr,kr),cr.subVectors(zr,Hr);let e=[0,-Bs.z,Bs.y,0,-zs.z,zs.y,0,-cr.z,cr.y,Bs.z,0,-Bs.x,zs.z,0,-zs.x,cr.z,0,-cr.x,-Bs.y,Bs.x,0,-zs.y,zs.x,0,-cr.y,cr.x,0];return lu(e,zr,kr,Hr,al)?(ll.crossVectors(Bs,zs),e=[ll.x,ll.y,ll.z],lu(e,zr,kr,Hr,al)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bs=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],Hi=new lt,ol=new Di,zr=new lt,kr=new lt,Hr=new lt,Bs=new lt,zs=new lt,cr=new lt,ko=new lt,al=new lt,ll=new lt,hr=new lt,Fg=[1,0,0,0,1,0,0,0,1];function lu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){hr.fromArray(i,r);let l=s.x*Math.abs(hr.x)+s.y*Math.abs(hr.y)+s.z*Math.abs(hr.z),a=t.dot(hr),c=e.dot(hr),h=n.dot(hr);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var Cn=new lt,cl=new Ut,Bg=0,mi=class extends Gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sf,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=t!==void 0?fh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cl.fromBufferAttribute(this,e),cl.applyMatrix3(t),this.setXY(e,cl.x,cl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix3(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):af(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lf(t,this.array)}};var lo=class extends mi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var co=class extends mi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends mi{constructor(t,e,n){super(new Float32Array(t),e,n)}},zg=new Di,Ho=new lt,cu=new lt,as=class{constructor(t=new lt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ho.subVectors(t,this.center);let e=Ho.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ho,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ho.copy(t.center).add(cu)),this.expandByPoint(Ho.copy(t.center).sub(cu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},kg=0,Ii=new Ne,hu=new An,Gr=new lt,wi=new Di,Go=new Di,es=new lt,hl=new lt,ul=new lt,Oe=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cg(t)?co:lo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new De().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ii.makeRotationFromQuaternion(t),this.applyMatrix4(Ii),this}rotateX(t){return Ii.makeRotationX(t),this.applyMatrix4(Ii),this}rotateY(t){return Ii.makeRotationY(t),this.applyMatrix4(Ii),this}rotateZ(t){return Ii.makeRotationZ(t),this.applyMatrix4(Ii),this}translate(t,e,n){return Ii.makeTranslation(t,e,n),this.applyMatrix4(Ii),this}scale(t,e,n){return Ii.makeScale(t,e,n),this.applyMatrix4(Ii),this}lookAt(t){return hu.lookAt(t),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wi.setFromBufferAttribute(r),this.morphTargetsRelative?(hl.addVectors(this.boundingBox.min,wi.min),ul.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(hl),this.boundingBox.expandByPoint(ul)):(this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(t){let n=this.boundingSphere.center;if(wi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];Go.setFromBufferAttribute(l),this.morphTargetsRelative?(hl.addVectors(wi.min,Go.min),ul.addVectors(wi.max,Go.max),wi.expandByPoint(hl),wi.expandByPoint(ul)):(wi.expandByPoint(Go.min),wi.expandByPoint(Go.max))}wi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)es.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(es));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)es.fromBufferAttribute(l,c),a&&(Gr.fromBufferAttribute(t,c),es.add(Gr)),s=Math.max(s,n.distanceToSquared(es))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new mi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let Y=0;Y<n.count;Y++)l[Y]=new lt,a[Y]=new lt;let h=new lt,u=new lt,f=new lt,p=new Ut,d=new Ut,y=new Ut,m=new lt,g=new lt;function v(Y,b,A){c[Y]=c[b]=c[A]=1,h.fromBufferAttribute(n,Y),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,A),p.fromBufferAttribute(r,Y),d.fromBufferAttribute(r,b),y.fromBufferAttribute(r,A),u.sub(h),f.sub(h),d.sub(p),y.sub(p);let B=1/(d.x*y.y-y.x*d.y);isFinite(B)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(f,-d.y).multiplyScalar(B),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-y.x).multiplyScalar(B),l[Y].add(m),l[b].add(m),l[A].add(m),a[Y].add(g),a[b].add(g),a[A].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let Y=0,b=T.length;Y<b;++Y){let A=T[Y],B=A.start,I=A.count;for(let N=B,C=Math.min(t.count,B+I);N<C;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new lt,E=new lt,w=new lt,x=new lt;function S(Y){w.fromBufferAttribute(s,Y),x.copy(w);let b=l[Y];_.copy(b),_.sub(w.multiplyScalar(w.dot(b))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),E.crossVectors(x,b);let B=E.dot(a[Y])<0?-1:1;o.setXYZW(Y,_.x,_.y,_.z,B)}for(let Y=0,b=n.count;Y<b;++Y)c[Y]&&S(Y);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new mi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new lt,r=new lt,o=new lt,l=new lt,a=new lt,c=new lt,h=new lt,u=new lt;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,d),a.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),l.add(h),a.add(h),c.add(h),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)es.fromBufferAttribute(t,e),es.normalize(),t.setXYZ(e,es.x,es.y,es.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(a.length*h),p=0,d=0;for(let y=0,m=a.length;y<m;y++){l.isInterleavedBufferAttribute?p=a[y]*l.data.stride+l.offset:p=a[y]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new mi(f,h,u)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);a.push(p)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ra=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sf,this.updateRanges=[],this.version=0,this.uuid=Is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ld(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Is()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var oi=new lt,ho=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?fh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix4(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)oi.fromBufferAttribute(this,e),oi.applyNormalMatrix(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)oi.fromBufferAttribute(this,e),oi.transformDirection(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ia("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new mi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ia("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):af(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lf(t,this.data.array)}},uu=new lt,Hg=new lt,Gg=new De,ai=class{constructor(t=new lt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=uu.subVectors(n,e).cross(Hg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(uu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gg.getNormalMatrix(t),s=this.coplanarPoint(uu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vg=0,Wi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=So,this.side=Zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ou,this.blendDst=Fu,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kl,this.stencilZFail=kl,this.stencilZPass=kl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ai().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},uo=class extends Wi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vr,Vo=new lt,Wr=new lt,Xr=new lt,qr=new Ut,Wo=new Ut,vp=new Ne,fl=new lt,Xo=new lt,dl=new lt,cd=new Ut,fu=new Ut,hd=new Ut,oa=class extends An{constructor(t=new uo){if(super(),this.isSprite=!0,this.type="Sprite",Vr===void 0){Vr=new Oe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ra(e,5);Vr.setIndex([0,1,2,0,2,3]),Vr.setAttribute("position",new ho(n,3,0,!1)),Vr.setAttribute("uv",new ho(n,2,3,!1))}this.geometry=Vr,this.material=t,this.center=new Ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Te('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wr.setFromMatrixScale(this.matrixWorld),vp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wr.multiplyScalar(-Xr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;pl(fl.set(-.5,-.5,0),Xr,o,Wr,s,r),pl(Xo.set(.5,-.5,0),Xr,o,Wr,s,r),pl(dl.set(.5,.5,0),Xr,o,Wr,s,r),cd.set(0,0),fu.set(1,0),hd.set(1,1);let l=t.ray.intersectTriangle(fl,Xo,dl,!1,Vo);if(l===null&&(pl(Xo.set(-.5,.5,0),Xr,o,Wr,s,r),fu.set(0,1),l=t.ray.intersectTriangle(fl,dl,Xo,!1,Vo),l===null))return;let a=t.ray.origin.distanceTo(Vo);a<t.near||a>t.far||e.push({distance:a,point:Vo.clone(),uv:ao.getInterpolation(Vo,fl,Xo,dl,cd,fu,hd,new Ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function pl(i,t,e,n,s,r){qr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Wo.x=r*qr.x-s*qr.y,Wo.y=s*qr.x+r*qr.y):Wo.copy(qr),i.copy(t),i.x+=Wo.x,i.y+=Wo.y,i.applyMatrix4(vp)}var Ss=new lt,du=new lt,ml=new lt,gl=new lt,ws=class{constructor(t=new lt,e=new lt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ss.copy(this.origin).addScaledVector(this.direction,e),Ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){du.copy(t).add(e).multiplyScalar(.5),ml.copy(e).sub(t).normalize(),gl.copy(this.origin).sub(du);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ml),l=gl.dot(this.direction),a=-gl.dot(ml),c=gl.lengthSq(),h=Math.abs(1-o*o),u,f,p,d;if(h>0)if(u=o*a-l,f=o*l-a,d=r*h,u>=0)if(f>=-d)if(f<=d){let y=1/h;u*=y,f*=y,p=u*(u+o*f+2*l)+f*(o*u+f+2*a)+c}else f=r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;else f=-r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;else f<=-d?(u=Math.max(0,-(-o*r+l)),f=u>0?-r:Math.min(Math.max(-r,-a),r),p=-u*u+f*(f+2*a)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-a),r),p=f*(f+2*a)+c):(u=Math.max(0,-(o*r+l)),f=u>0?r:Math.min(Math.max(-r,-a),r),p=-u*u+f*(f+2*a)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(du).addScaledVector(ml,f),p}intersectSphere(t,e){if(t.radius<0)return null;Ss.subVectors(t.center,this.origin);let n=Ss.dot(this.direction),s=Ss.dot(Ss)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-f.z)*u,a=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,a=(t.min.z-f.z)*u),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ss)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,u=t.x-o.x,f=t.y-o.y,p=t.z-o.z,d=e.x-o.x,y=e.y-o.y,m=e.z-o.z,g=n.x-o.x,v=n.y-o.y,T=n.z-o.z,_=Math.abs(a),E=Math.abs(c),w=Math.abs(h),x,S,Y,b,A,B,I,N,C,D,L,U;if(_>=E&&_>=w?(Y=a,B=u,C=d,U=g,a>=0?(x=c,S=h,b=f,A=p,I=y,N=m,D=v,L=T):(x=h,S=c,b=p,A=f,I=m,N=y,D=T,L=v)):E>=w?(Y=c,B=f,C=y,U=v,c>=0?(x=h,S=a,b=p,A=u,I=m,N=d,D=T,L=g):(x=a,S=h,b=u,A=p,I=d,N=m,D=g,L=T)):(Y=h,B=p,C=m,U=T,h>=0?(x=a,S=c,b=u,A=f,I=d,N=y,D=g,L=v):(x=c,S=a,b=f,A=u,I=y,N=d,D=v,L=g)),Y===0)return null;let R=x/Y,V=S/Y,K=1/Y,O=b-R*B,Z=A-V*B,k=I-R*C,W=N-V*C,z=D-R*U,it=L-V*U,rt=z*W-it*k,dt=O*it-Z*z,gt=k*Z-W*O;if(s){if(rt<0||dt<0||gt<0)return null}else if((rt<0||dt<0||gt<0)&&(rt>0||dt>0||gt>0))return null;let pt=rt+dt+gt;if(pt===0)return null;let Mt=K*(rt*B+dt*C+gt*U);return(pt>0?Mt<0:Mt>0)?null:this.at(Mt/pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ud=new Ne,ur=new ws,xl=new as,fd=new lt,_l=new lt,yl=new lt,vl=new lt,dd=new lt,pd=new lt,md=new lt,bl=new Ut,Sl=new Ut,Ml=new Ut,pu=new Ke,wl=new Ke,gd=new lt,El=new lt,Ge=class extends An{constructor(t=new Oe,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){wl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=a[c];u!==0&&(pu.fromBufferAttribute(o[c],e),l?wl.addScaledVector(pu,u):wl.addScaledVector(pu.sub(n),u))}n.add(wl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(r),ur.copy(t.ray).recast(t.near),!(xl.containsPoint(ur.origin)===!1&&(ur.intersectSphere(xl,fd)===null||ur.origin.distanceToSquared(fd)>(t.far-t.near)**2))&&(ud.copy(r).invert(),ur.copy(t.ray).applyMatrix4(ud),!(n.boundingBox!==null&&ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ur)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let d=0,y=f.length;d<y;d++){let m=f[d],g=o[m.materialIndex],v=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,E=T;_<E;_+=3){let w=l.getX(_),x=l.getX(_+1),S=l.getX(_+2);s=Tl(this,g,t,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=d,g=y;m<g;m+=3){let v=l.getX(m),T=l.getX(m+1),_=l.getX(m+2);s=Tl(this,o,t,n,c,h,u,v,T,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let d=0,y=f.length;d<y;d++){let m=f[d],g=o[m.materialIndex],v=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,E=T;_<E;_+=3){let w=_,x=_+1,S=_+2;s=Tl(this,g,t,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=d,g=y;m<g;m+=3){let v=m,T=m+1,_=m+2;s=Tl(this,o,t,n,c,h,u,v,T,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Wg(i,t,e,n,s,r,o,l){let a;if(t.side===qn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===Zs,l),a===null)return null;El.copy(l),El.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(El);return c<e.near||c>e.far?null:{distance:c,point:El.clone(),object:i}}function Tl(i,t,e,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,_l),i.getVertexAttribute("position",a,yl),i.getVertexAttribute("position",c,vl);let h=Wg(i,t,e,n,_l,yl,vl,gd);if(h){let u=new lt;ao.getBarycoord(gd,_l,yl,vl,u),s&&(i.getVertexAttribute("uv",l,bl),i.getVertexAttribute("uv",a,Sl),i.getVertexAttribute("uv",c,Ml),h.uv=new Ut().addScaledVector(bl,u.x).addScaledVector(Sl,u.y).addScaledVector(Ml,u.z)),r&&(i.getVertexAttribute("uv1",l,bl),i.getVertexAttribute("uv1",a,Sl),i.getVertexAttribute("uv1",c,Ml),h.uv1=new Ut().addScaledVector(bl,u.x).addScaledVector(Sl,u.y).addScaledVector(Ml,u.z)),o&&(i.getVertexAttribute("normal",l,dd),i.getVertexAttribute("normal",a,pd),i.getVertexAttribute("normal",c,md),h.normal=new lt().addScaledVector(dd,u.x).addScaledVector(pd,u.y).addScaledVector(md,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new lt,materialIndex:0};ao.getNormal(_l,yl,vl,f.normal),h.face=f,h.barycoord=u}return h}var ci=class extends ti{constructor(t=null,e=1,n=1,s,r,o,l,a,c=yn,h=yn,u,f){super(null,o,l,a,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fo=class extends mi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Yr=new Ne,xd=new Ne,Al=[],_d=new Di,Xg=new Ne,qo=new Ge,Yo=new as,ei=class extends Ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yr),_d.copy(t.boundingBox).applyMatrix4(Yr),this.boundingBox.union(_d)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yr),Yo.copy(t.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(Yo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(n),t.ray.intersectsSphere(Yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yr),xd.multiplyMatrices(n,Yr),qo.matrixWorld=xd,qo.raycast(t,Al);for(let o=0,l=Al.length;o<l;o++){let a=Al[o];a.instanceId=r,a.object=this,e.push(a)}Al.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ci(new Float32Array(s*this.count),s,this.count,Ic,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fr=new as,qg=new Ut(.5,.5),Rl=new lt,Hs=class{constructor(t=new ai,e=new ai,n=new ai,s=new ai,r=new ai,o=new ai){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Li,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],y=r[9],m=r[10],g=r[11],v=r[12],T=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-o,p-h,g-d,E-v).normalize(),s[1].setComponents(c+o,p+h,g+d,E+v).normalize(),s[2].setComponents(c+l,p+u,g+y,E+T).normalize(),s[3].setComponents(c-l,p-u,g-y,E-T).normalize(),n)s[4].setComponents(a,f,m,_).normalize(),s[5].setComponents(c-a,p-f,g-m,E-_).normalize();else if(s[4].setComponents(c-a,p-f,g-m,E-_).normalize(),e===Li)s[5].setComponents(c+a,p+f,g+m,E+_).normalize();else if(e===to)s[5].setComponents(a,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(t){fr.center.set(0,0,0);let e=qg.distanceTo(t.center);return fr.radius=.7071067811865476+e,fr.applyMatrix4(t.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Rl.x=s.normal.x>0?t.max.x:t.min.x,Rl.y=s.normal.y>0?t.max.y:t.min.y,Rl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yd=new Ne,tc=class i{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hs),n[s].setFromProjectionMatrix(yd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Hs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var po=class extends Wi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ec=new lt,nc=new lt,vd=new Ne,$o=new ws,Cl=new as,mu=new lt,bd=new lt,ic=class extends An{constructor(t=new Oe,e=new po){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ec.fromBufferAttribute(e,s-1),nc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ec.distanceTo(nc);t.setAttribute("lineDistance",new ce(n,1))}else Ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(s),Cl.radius+=r,t.ray.intersectsSphere(Cl)===!1)return;vd.copy(s).invert(),$o.copy(t.ray).applyMatrix4(vd);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let y=p,m=d-1;y<m;y+=c){let g=h.getX(y),v=h.getX(y+1),T=Pl(this,t,$o,a,g,v,y);T&&e.push(T)}if(this.isLineLoop){let y=h.getX(d-1),m=h.getX(p),g=Pl(this,t,$o,a,y,m,d-1);g&&e.push(g)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let y=p,m=d-1;y<m;y+=c){let g=Pl(this,t,$o,a,y,y+1,y);g&&e.push(g)}if(this.isLineLoop){let y=Pl(this,t,$o,a,d-1,p,d-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Pl(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if(ec.fromBufferAttribute(l,s),nc.fromBufferAttribute(l,r),e.distanceSqToSegment(ec,nc,mu,bd)>n)return;mu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(mu);if(!(c<t.near||c>t.far))return{distance:c,point:bd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Sd=new lt,Md=new lt,aa=class extends ic{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Sd.fromBufferAttribute(e,s),Md.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Sd.distanceTo(Md);t.setAttribute("lineDistance",new ce(n,1))}else Ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Gs=class extends Wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wd=new Ne,wu=new ws,Il=new as,Ll=new lt,pr=class extends An{constructor(t=new Oe,e=new Gs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(s),Il.radius+=r,t.ray.intersectsSphere(Il)===!1)return;wd.copy(s).invert(),wu.copy(t.ray).applyMatrix4(wd);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=f,y=p;d<y;d++){let m=c.getX(d);Ll.fromBufferAttribute(u,m),Ed(Ll,m,a,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let d=f,y=p;d<y;d++)Ll.fromBufferAttribute(u,d),Ed(Ll,d,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Ed(i,t,e,n,s,r,o){let l=wu.distanceSqToPoint(i);if(l<e){let a=new lt;wu.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var la=class extends ti{constructor(t=[],e=Cs,n,s,r,o,l,a,c,h){super(t,e,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nn=class extends ti{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Es=class extends ti{constructor(t,e,n=Yi,s,r,o,l=yn,a=yn,c,h=os,u=1){if(h!==os&&h!==hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new so(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ca=class extends Es{constructor(t,e=Yi,n=Cs,s,r,o=yn,l=yn,a,c=os){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,a,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Le=class i extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function d(y,m,g,v,T,_,E,w,x,S,Y){let b=_/x,A=E/S,B=_/2,I=E/2,N=w/2,C=x+1,D=S+1,L=0,U=0,R=new lt;for(let V=0;V<D;V++){let K=V*A-I;for(let O=0;O<C;O++){let Z=O*b-B;R[y]=Z*v,R[m]=K*T,R[g]=N,c.push(R.x,R.y,R.z),R[y]=0,R[m]=0,R[g]=w>0?1:-1,h.push(R.x,R.y,R.z),u.push(O/x),u.push(1-V/S),L+=1}}for(let V=0;V<S;V++)for(let K=0;K<x;K++){let O=f+K+C*V,Z=f+K+C*(V+1),k=f+(K+1)+C*(V+1),W=f+(K+1)+C*V;a.push(O,Z,W),a.push(Z,k,W),U+=6}l.addGroup(p,U,Y),p+=U,f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},mr=class i extends Oe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],a=[],c=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,d=n*2+r,y=s+1,m=new lt,g=new lt;for(let v=0;v<=d;v++){let T=0,_=0,E=0,w=0;if(v<=n){let Y=v/n,b=Y*Math.PI/2;_=-h-t*Math.cos(b),E=t*Math.sin(b),w=-t*Math.cos(b),T=Y*u}else if(v<=n+r){let Y=(v-n)/r;_=-h+Y*e,E=t,w=0,T=u+Y*f}else{let Y=(v-n-r)/n,b=Y*Math.PI/2;_=h+t*Math.sin(b),E=t*Math.cos(b),w=t*Math.sin(b),T=u+f+Y*u}let x=Math.max(0,Math.min(1,T/p)),S=0;v===0?S=-.5/s:v===d&&(S=.5/s);for(let Y=0;Y<=s;Y++){let b=Y/s,A=b*Math.PI*2,B=Math.sin(A),I=Math.cos(A);g.x=-E*I,g.y=_,g.z=E*B,l.push(g.x,g.y,g.z),m.set(-E*I,w,E*B),m.normalize(),a.push(m.x,m.y,m.z),c.push(b+S,x)}if(v>0){let Y=(v-1)*y;for(let b=0;b<s;b++){let A=Y+b,B=Y+b+1,I=v*y+b,N=v*y+b+1;o.push(A,B,I),o.push(B,N,I)}}}this.setIndex(o),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Xi=class i extends Oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],a=[],c=new lt,h=new Ut;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,a.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},be=class i extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,y=[],m=n/2,g=0;v(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(p,2));function v(){let _=new lt,E=new lt,w=0,x=(e-t)/n;for(let S=0;S<=r;S++){let Y=[],b=S/r,A=b*(e-t)+t;for(let B=0;B<=s;B++){let I=B/s,N=I*a+l,C=Math.sin(N),D=Math.cos(N);E.x=A*C,E.y=-b*n+m,E.z=A*D,u.push(E.x,E.y,E.z),_.set(C,x,D).normalize(),f.push(_.x,_.y,_.z),p.push(I,1-b),Y.push(d++)}y.push(Y)}for(let S=0;S<s;S++)for(let Y=0;Y<r;Y++){let b=y[Y][S],A=y[Y+1][S],B=y[Y+1][S+1],I=y[Y][S+1];(t>0||Y!==0)&&(h.push(b,A,I),w+=3),(e>0||Y!==r-1)&&(h.push(A,B,I),w+=3)}c.addGroup(g,w,0),g+=w}function T(_){let E=d,w=new Ut,x=new lt,S=0,Y=_===!0?t:e,b=_===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),d++;let A=d;for(let B=0;B<=s;B++){let N=B/s*a+l,C=Math.cos(N),D=Math.sin(N);x.x=Y*D,x.y=m*b,x.z=Y*C,u.push(x.x,x.y,x.z),f.push(0,b,0),w.x=C*.5+.5,w.y=D*.5*b+.5,p.push(w.x,w.y),d++}for(let B=0;B<s;B++){let I=E+B,N=A+B;_===!0?h.push(N,N+1,I):h.push(N+1,N,I),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ts=class i extends be{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ua=class i extends Oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),h(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let T=new lt,_=new lt,E=new lt;for(let w=0;w<e.length;w+=3)p(e[w+0],T),p(e[w+1],_),p(e[w+2],E),a(T,_,E,v)}function a(v,T,_,E){let w=E+1,x=[];for(let S=0;S<=w;S++){x[S]=[];let Y=v.clone().lerp(_,S/w),b=T.clone().lerp(_,S/w),A=w-S;for(let B=0;B<=A;B++)B===0&&S===w?x[S][B]=Y:x[S][B]=Y.clone().lerp(b,B/A)}for(let S=0;S<w;S++)for(let Y=0;Y<2*(w-S)-1;Y++){let b=Math.floor(Y/2);Y%2===0?(f(x[S][b+1]),f(x[S+1][b]),f(x[S][b])):(f(x[S][b+1]),f(x[S+1][b+1]),f(x[S+1][b]))}}function c(v){let T=new lt;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(v),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function h(){let v=new lt;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let _=m(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;o.push(_,1-E)}d(),u()}function u(){for(let v=0;v<o.length;v+=6){let T=o[v+0],_=o[v+2],E=o[v+4],w=Math.max(T,_,E),x=Math.min(T,_,E);w>.9&&x<.1&&(T<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,T){let _=v*3;T.x=t[_+0],T.y=t[_+1],T.z=t[_+2]}function d(){let v=new lt,T=new lt,_=new lt,E=new lt,w=new Ut,x=new Ut,S=new Ut;for(let Y=0,b=0;Y<r.length;Y+=9,b+=6){v.set(r[Y+0],r[Y+1],r[Y+2]),T.set(r[Y+3],r[Y+4],r[Y+5]),_.set(r[Y+6],r[Y+7],r[Y+8]),w.set(o[b+0],o[b+1]),x.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),E.copy(v).add(T).add(_).divideScalar(3);let A=m(E);y(w,b+0,v,A),y(x,b+2,T,A),y(S,b+4,_,A)}}function y(v,T,_,E){E<0&&v.x===1&&(o[T]=v.x-1),_.x===0&&_.z===0&&(o[T]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=e||(o.isVector2?new Ut:new lt);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new lt,s=[],r=[],o=[],l=new lt,a=new Ne;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new lt)}r[0]=new lt,o[0]=new lt;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let d=Math.acos(ze(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(a.makeRotationAxis(l,d))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ze(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(a.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},mo=class extends Ti{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new Ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=a-this.aX,p=c-this.aY;a=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sc=class extends mo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cf(){let i=0,t=0,e=0,n=0;function s(r,o,l,a){i=r,t=l,e=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,h,u){let f=(o-r)/c-(l-r)/(c+h)+(l-o)/h,p=(l-o)/h-(a-o)/(h+u)+(a-l)/u;f*=h,p*=h,s(o,l,f,p)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var Td=new lt,Ad=new lt,gu=new cf,xu=new cf,_u=new cf,Xn=class extends Ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new lt){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(Ad.subVectors(s[0],s[1]).add(s[0]),c=Ad);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Td.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Td),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);y<1e-4&&(y=1),d<1e-4&&(d=y),m<1e-4&&(m=y),gu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,d,y,m),xu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,d,y,m),_u.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,d,y,m)}else this.curveType==="catmullrom"&&(gu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),xu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),_u.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(gu.calc(a),xu.calc(a),_u.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,a=i*l;return(2*e-2*n+r+o)*a+(-3*e+3*n-2*r-o)*l+r*i+e}function Yg(i,t){let e=1-i;return e*e*t}function $g(i,t){return 2*(1-i)*i*t}function Zg(i,t){return i*i*t}function Jo(i,t,e,n){return Yg(i,t)+$g(i,e)+Zg(i,n)}function jg(i,t){let e=1-i;return e*e*e*t}function Kg(i,t){let e=1-i;return 3*e*e*i*t}function Jg(i,t){return 3*(1-i)*i*i*t}function Qg(i,t){return i*i*i*t}function Qo(i,t,e,n,s){return jg(i,t)+Kg(i,e)+Jg(i,n)+Qg(i,s)}var fa=class extends Ti{constructor(t=new Ut,e=new Ut,n=new Ut,s=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Qo(t,s.x,r.x,o.x,l.x),Qo(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rc=class extends Ti{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Qo(t,s.x,r.x,o.x,l.x),Qo(t,s.y,r.y,o.y,l.y),Qo(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},da=class extends Ti{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},As=class extends Ti{constructor(t=new lt,e=new lt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends Ti{constructor(t=new Ut,e=new Ut,n=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(t,s.x,r.x,o.x),Jo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends Ti{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(t,s.x,r.x,o.x),Jo(t,s.y,r.y,o.y),Jo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rs=class extends Ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Rd(l,a.x,c.x,h.x,u.x),Rd(l,a.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ut().fromArray(s))}return this}},oc=Object.freeze({__proto__:null,ArcCurve:sc,CatmullRomCurve3:Xn,CubicBezierCurve:fa,CubicBezierCurve3:rc,EllipseCurve:mo,LineCurve:da,LineCurve3:As,QuadraticBezierCurve:pa,QuadraticBezierCurve3:ma,SplineCurve:Rs}),ac=class extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(l);for(let c=0;c<a.length;c++){let h=a[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new oc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Mn=class extends ac{constructor(t){super(),this.type="Path",this.currentPoint=new Ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new da(this.currentPoint.clone(),new Ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new pa(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let l=new fa(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s),new Ut(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Rs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+l,e+a,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,l,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,l,a),this}absellipse(t,e,n,s,r,o,l,a){let c=new mo(t,e,n,s,r,o,l,a);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Se=class extends Mn{constructor(t){super(t),this.uuid=Is(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Mn().fromJSON(s))}return this}};function tx(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=bp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=rx(i,t,r,e)),i.length>80*e){l=i[0],a=i[1];let h=l,u=a;for(let f=e;f<s;f+=e){let p=i[f],d=i[f+1];p<l&&(l=p),d<a&&(a=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-l,u-a),c=c!==0?32767/c:0}return ga(r,o,e,l,a,c,0),o}function bp(i,t,e,n,s){let r;if(s===gx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Cd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Cd(o/n|0,i[o],i[o+1],r);return r&&go(r,r.next)&&(_a(r),r=r.next),r}function gr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(go(e,e.next)||_n(e.prev,e,e.next)===0)){if(_a(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ga(i,t,e,n,s,r,o){if(!i)return;!o&&r&&hx(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?nx(i,n,s,r):ex(i)){t.push(a.i,i.i,c.i),_a(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=ix(gr(i),t),ga(i,t,e,n,s,r,2)):o===2&&sx(i,t,e,n,s,r):ga(gr(i),t,e,n,s,r,1);break}}}function ex(i){let t=i.prev,e=i,n=i.next;if(_n(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,l=t.y,a=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(l,a,c),f=Math.max(s,r,o),p=Math.max(l,a,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&Zo(s,l,r,a,o,c,d.x,d.y)&&_n(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function nx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(_n(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(l,a,c),d=Math.min(h,u,f),y=Math.max(l,a,c),m=Math.max(h,u,f),g=Eu(p,d,t,e,n),v=Eu(y,m,t,e,n),T=i.prevZ,_=i.nextZ;for(;T&&T.z>=g&&_&&_.z<=v;){if(T.x>=p&&T.x<=y&&T.y>=d&&T.y<=m&&T!==s&&T!==o&&Zo(l,h,a,u,c,f,T.x,T.y)&&_n(T.prev,T,T.next)>=0||(T=T.prevZ,_.x>=p&&_.x<=y&&_.y>=d&&_.y<=m&&_!==s&&_!==o&&Zo(l,h,a,u,c,f,_.x,_.y)&&_n(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;T&&T.z>=g;){if(T.x>=p&&T.x<=y&&T.y>=d&&T.y<=m&&T!==s&&T!==o&&Zo(l,h,a,u,c,f,T.x,T.y)&&_n(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=y&&_.y>=d&&_.y<=m&&_!==s&&_!==o&&Zo(l,h,a,u,c,f,_.x,_.y)&&_n(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ix(i,t){let e=i;do{let n=e.prev,s=e.next.next;!go(n,s)&&Mp(n,e,e.next,s)&&xa(n,s)&&xa(s,n)&&(t.push(n.i,e.i,s.i),_a(e),_a(e.next),e=i=s),e=e.next}while(e!==i);return gr(e)}function sx(i,t,e,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&dx(o,l)){let a=wp(o,l);o=gr(o,o.next),a=gr(a,a.next),ga(o,t,e,n,s,r,0),ga(a,t,e,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function rx(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let l=t[r]*n,a=r<o-1?t[r+1]*n:i.length,c=bp(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(fx(c))}s.sort(ox);for(let r=0;r<s.length;r++)e=ax(s[r],e);return e}function ox(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ax(i,t){let e=lx(i,t);if(!e)return t;let n=wp(e,i);return gr(n,n.next),gr(e,e.next)}function lx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(go(i,e))return e;do{if(go(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,a=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=a&&n!==e.x&&Sp(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);xa(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&cx(o,e)))&&(o=e,h=u)}e=e.next}while(e!==l);return o}function cx(i,t){return _n(i.prev,i,t.prev)<0&&_n(t.next,i,i.next)<0}function hx(i,t,e,n){let s=i;do s.z===0&&(s.z=Eu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ux(s)}function ux(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,l=0;for(let c=0;c<e&&(l++,o=o.nextZ,!!o);c++);let a=e;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Eu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Sp(i,t,e,n,s,r,o,l){return(s-o)*(t-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(n-l)}function Zo(i,t,e,n,s,r,o,l){return!(i===o&&t===l)&&Sp(i,t,e,n,s,r,o,l)}function dx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!px(i,t)&&(xa(i,t)&&xa(t,i)&&mx(i,t)&&(_n(i.prev,i,t.prev)||_n(i,t.prev,t))||go(i,t)&&_n(i.prev,i,i.next)>0&&_n(t.prev,t,t.next)>0)}function _n(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function go(i,t){return i.x===t.x&&i.y===t.y}function Mp(i,t,e,n){let s=Nl(_n(i,t,e)),r=Nl(_n(i,t,n)),o=Nl(_n(e,n,i)),l=Nl(_n(e,n,t));return!!(s!==r&&o!==l||s===0&&Dl(i,e,t)||r===0&&Dl(i,n,t)||o===0&&Dl(e,i,n)||l===0&&Dl(e,t,n))}function Dl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Nl(i){return i>0?1:i<0?-1:0}function px(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Mp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xa(i,t){return _n(i.prev,i,i.next)<0?_n(i,t,i.next)>=0&&_n(i,i.prev,t)>=0:_n(i,t,i.prev)<0||_n(i,i.next,t)<0}function mx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wp(i,t){let e=Tu(i.i,i.x,i.y),n=Tu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cd(i,t,e,n){let s=Tu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _a(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Au=class{static triangulate(t,e,n=2){return tx(t,e,n)}},rs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Pd(t),Id(n,t);let o=t.length;e.forEach(Pd);for(let a=0;a<e.length;a++)s.push(o),o+=e[a].length,Id(n,e[a]);let l=Au.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function Pd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Id(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Fe=class i extends Oe{constructor(t=new Se([new Ut(.5,.5),new Ut(-.5,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,a=t.length;l<a;l++){let c=t[l];o(c)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function o(l){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:xx,T,_=!1,E,w,x,S;if(g){T=g.getSpacedPoints(h),_=!0,f=!1;let X=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,X),w=new lt,x=new lt,S=new lt}f||(m=0,p=0,d=0,y=0);let Y=l.extractPoints(c),b=Y.shape,A=Y.holes;!rs.isClockWise(b)&&(b=b.reverse());for(let X=0,G=A.length;X<G;X++){let F=A[X];rs.isClockWise(F)&&(A[X]=F.reverse())}function I(X){let F=10000000000000001e-36,H=X[0];for(let et=1;et<=X.length;et++){let nt=et%X.length,tt=X[nt],mt=tt.x-H.x,Tt=tt.y-H.y,ft=mt*mt+Tt*Tt,j=Math.max(Math.abs(tt.x),Math.abs(tt.y),Math.abs(H.x),Math.abs(H.y)),Lt=F*j*j;if(ft<=Lt){X.splice(nt,1),et--;continue}H=tt}}I(b),A.forEach(I);let N=A.length,C=b;for(let X=0;X<N;X++){let G=A[X];b=b.concat(G)}function D(X,G,F){return G||Te("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(G,F)}let L=b.length;function U(X,G,F){let H,et,nt,tt=X.x-G.x,mt=X.y-G.y,Tt=F.x-X.x,ft=F.y-X.y,j=tt*tt+mt*mt,Lt=tt*ft-mt*Tt;if(Math.abs(Lt)>Number.EPSILON){let Ft=Math.sqrt(j),qt=Math.sqrt(Tt*Tt+ft*ft),Gt=G.x-mt/Ft,ee=G.y+tt/Ft,Qt=F.x-ft/qt,he=F.y+Tt/qt,P=((Qt-Gt)*ft-(he-ee)*Tt)/(tt*ft-mt*Tt);H=Gt+tt*P-X.x,et=ee+mt*P-X.y;let M=H*H+et*et;if(M<=2)return new Ut(H,et);nt=Math.sqrt(M/2)}else{let Ft=!1;tt>Number.EPSILON?Tt>Number.EPSILON&&(Ft=!0):tt<-Number.EPSILON?Tt<-Number.EPSILON&&(Ft=!0):Math.sign(mt)===Math.sign(ft)&&(Ft=!0),Ft?(H=-mt,et=tt,nt=Math.sqrt(j)):(H=tt,et=mt,nt=Math.sqrt(j/2))}return new Ut(H/nt,et/nt)}let R=[];for(let X=0,G=C.length,F=G-1,H=X+1;X<G;X++,F++,H++)F===G&&(F=0),H===G&&(H=0),R[X]=U(C[X],C[F],C[H]);let V=[],K,O=R.concat();for(let X=0,G=N;X<G;X++){let F=A[X];K=[];for(let H=0,et=F.length,nt=et-1,tt=H+1;H<et;H++,nt++,tt++)nt===et&&(nt=0),tt===et&&(tt=0),K[H]=U(F[H],F[nt],F[tt]);V.push(K),O=O.concat(K)}let Z;if(m===0)Z=rs.triangulateShape(C,A);else{let X=[],G=[];for(let F=0;F<m;F++){let H=F/m,et=p*Math.cos(H*Math.PI/2),nt=d*Math.sin(H*Math.PI/2)+y;for(let tt=0,mt=C.length;tt<mt;tt++){let Tt=D(C[tt],R[tt],nt);dt(Tt.x,Tt.y,-et),H===0&&X.push(Tt)}for(let tt=0,mt=N;tt<mt;tt++){let Tt=A[tt];K=V[tt];let ft=[];for(let j=0,Lt=Tt.length;j<Lt;j++){let Ft=D(Tt[j],K[j],nt);dt(Ft.x,Ft.y,-et),H===0&&ft.push(Ft)}H===0&&G.push(ft)}}Z=rs.triangulateShape(X,G)}let k=Z.length,W=d+y;for(let X=0;X<L;X++){let G=f?D(b[X],O[X],W):b[X];_?(x.copy(E.normals[0]).multiplyScalar(G.x),w.copy(E.binormals[0]).multiplyScalar(G.y),S.copy(T[0]).add(x).add(w),dt(S.x,S.y,S.z)):dt(G.x,G.y,0)}for(let X=1;X<=h;X++)for(let G=0;G<L;G++){let F=f?D(b[G],O[G],W):b[G];_?(x.copy(E.normals[X]).multiplyScalar(F.x),w.copy(E.binormals[X]).multiplyScalar(F.y),S.copy(T[X]).add(x).add(w),dt(S.x,S.y,S.z)):dt(F.x,F.y,u/h*X)}for(let X=m-1;X>=0;X--){let G=X/m,F=p*Math.cos(G*Math.PI/2),H=d*Math.sin(G*Math.PI/2)+y;for(let et=0,nt=C.length;et<nt;et++){let tt=D(C[et],R[et],H);dt(tt.x,tt.y,u+F)}for(let et=0,nt=A.length;et<nt;et++){let tt=A[et];K=V[et];for(let mt=0,Tt=tt.length;mt<Tt;mt++){let ft=D(tt[mt],K[mt],H);_?dt(ft.x,ft.y+T[h-1].y,T[h-1].x+F):dt(ft.x,ft.y,u+F)}}}z(),it();function z(){let X=s.length/3;if(f){let G=0,F=L*G;for(let H=0;H<k;H++){let et=Z[H];gt(et[2]+F,et[1]+F,et[0]+F)}G=h+m*2,F=L*G;for(let H=0;H<k;H++){let et=Z[H];gt(et[0]+F,et[1]+F,et[2]+F)}}else{for(let G=0;G<k;G++){let F=Z[G];gt(F[2],F[1],F[0])}for(let G=0;G<k;G++){let F=Z[G];gt(F[0]+L*h,F[1]+L*h,F[2]+L*h)}}n.addGroup(X,s.length/3-X,0)}function it(){let X=s.length/3,G=0;rt(C,G),G+=C.length;for(let F=0,H=A.length;F<H;F++){let et=A[F];rt(et,G),G+=et.length}n.addGroup(X,s.length/3-X,1)}function rt(X,G){let F=X.length;for(;--F>=0;){let H=F,et=F-1;et<0&&(et=X.length-1);for(let nt=0,tt=h+m*2;nt<tt;nt++){let mt=L*nt,Tt=L*(nt+1),ft=G+H+mt,j=G+et+mt,Lt=G+et+Tt,Ft=G+H+Tt;pt(ft,j,Lt,Ft)}}}function dt(X,G,F){a.push(X),a.push(G),a.push(F)}function gt(X,G,F){Mt(X),Mt(G),Mt(F);let H=s.length/3,et=v.generateTopUV(n,s,H-3,H-2,H-1);ht(et[0]),ht(et[1]),ht(et[2])}function pt(X,G,F,H){Mt(X),Mt(G),Mt(H),Mt(G),Mt(F),Mt(H);let et=s.length/3,nt=v.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);ht(nt[0]),ht(nt[1]),ht(nt[3]),ht(nt[1]),ht(nt[2]),ht(nt[3])}function Mt(X){s.push(a[X*3+0]),s.push(a[X*3+1]),s.push(a[X*3+2])}function ht(X){r.push(X.x),r.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return _x(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new oc[s.type]().fromJSON(s)),new i(n,t.options)}},xx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],l=t[n*3],a=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Ut(r,o),new Ut(l,a),new Ut(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],l=t[e*3+1],a=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],d=t[s*3+2],y=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(l-h)<Math.abs(o-c)?[new Ut(o,1-a),new Ut(c,1-u),new Ut(f,1-d),new Ut(y,1-g)]:[new Ut(l,1-a),new Ut(h,1-u),new Ut(p,1-d),new Ut(m,1-g)]}};function _x(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xr=class i extends ua{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},qi=class i extends Oe{constructor(t=[new Ut(0,-.5),new Ut(.5,0),new Ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ze(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],h=1/e,u=new lt,f=new Ut,p=new lt,d=new lt,y=new lt,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-m,p.z=g*0,y.copy(p),p.normalize(),a.push(p.x,p.y,p.z);break;case t.length-1:y.normalize(),a.push(y.x,y.y,y.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),a.push(p.x,p.y,p.z),y.copy(d)}for(let v=0;v<=e;v++){let T=n+v*h*s,_=Math.sin(T),E=Math.cos(T);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*_,u.y=t[w].y,u.z=t[w].x*E,o.push(u.x,u.y,u.z),f.x=v/e,f.y=w/(t.length-1),l.push(f.x,f.y);let x=a[3*w+0]*_,S=a[3*w+1],Y=a[3*w+0]*E;c.push(x,S,Y)}}for(let v=0;v<e;v++)for(let T=0;T<t.length-1;T++){let _=T+v*t.length,E=_,w=_+t.length,x=_+t.length+1,S=_+1;r.push(E,w,S),r.push(x,S,w)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(l,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ya=class i extends ua{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ke=class i extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,u=t/l,f=e/a,p=[],d=[],y=[],m=[];for(let g=0;g<h;g++){let v=g*f-o;for(let T=0;T<c;T++){let _=T*u-r;d.push(_,-v,0),y.push(0,0,1),m.push(T/l),m.push(1-g/a)}}for(let g=0;g<a;g++)for(let v=0;v<l;v++){let T=v+c*g,_=v+c*(g+1),E=v+1+c*(g+1),w=v+1+c*g;p.push(T,_,w),p.push(_,E,w)}this.setIndex(p),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(y,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ni=class i extends Oe{constructor(t=new Se([new Ut(0,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],l=0,a=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(l,a,h),l+=a,a=0;this.setIndex(n),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(r,3)),this.setAttribute("uv",new ce(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),p=f.shape,d=f.holes;rs.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let v=d[m];rs.isClockWise(v)===!0&&(d[m]=v.reverse())}let y=rs.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let v=d[m];p=p.concat(v)}for(let m=0,g=p.length;m<g;m++){let v=p[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=y.length;m<g;m++){let v=y[m],T=v[0]+u,_=v[1]+u,E=v[2]+u;n.push(T,_,E),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return yx(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function yx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Me=class i extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new lt,f=new lt,p=[],d=[],y=[],m=[];for(let g=0;g<=n;g++){let v=[],T=g/n,_=o+T*l,E=t*Math.cos(_),w=Math.sqrt(t*t-E*E),x=0;g===0&&o===0?x=.5/e:g===n&&a===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let Y=S/e,b=s+Y*r;u.x=-w*Math.cos(b),u.y=E,u.z=w*Math.sin(b),d.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(Y+x,1-T),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let T=h[g][v+1],_=h[g][v],E=h[g+1][v],w=h[g+1][v+1];(g!==0||o>0)&&p.push(T,_,w),(g!==n-1||a<Math.PI)&&p.push(_,E,w)}this.setIndex(p),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(y,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ln=class i extends Oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],h=[],u=[],f=new lt,p=new lt,d=new lt;for(let y=0;y<=n;y++){let m=o+y/n*l;for(let g=0;g<=s;g++){let v=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(v),p.y=(t+e*Math.cos(m))*Math.sin(v),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,v=(s+1)*(y-1)+m-1,T=(s+1)*(y-1)+m,_=(s+1)*y+m;a.push(g,v,_),a.push(v,T,_)}this.setIndex(a),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Pn=class i extends Oe{constructor(t=new ma(new lt(-1,-1,0),new lt(-1,1,0),new lt(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new lt,a=new lt,c=new Ut,h=new lt,u=[],f=[],p=[],d=[];y(),this.setIndex(d),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(p,2));function y(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),v(),g()}function m(T){h=t.getPointAt(T/e,h);let _=o.normals[T],E=o.binormals[T];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,S=Math.sin(x),Y=-Math.cos(x);a.x=Y*_.x+S*E.x,a.y=Y*_.y+S*E.y,a.z=Y*_.z+S*E.z,a.normalize(),f.push(a.x,a.y,a.z),l.x=h.x+n*a.x,l.y=h.y+n*a.y,l.z=h.z+n*a.z,u.push(l.x,l.y,l.z)}}function g(){for(let T=1;T<=e;T++)for(let _=1;_<=s;_++){let E=(s+1)*(T-1)+(_-1),w=(s+1)*T+(_-1),x=(s+1)*T+_,S=(s+1)*(T-1)+_;d.push(E,w,S),d.push(w,x,S)}}function v(){for(let T=0;T<=e;T++)for(let _=0;_<=s;_++)c.x=T/e,c.y=_/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new oc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ld(s))s.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ld(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ni(i){let t={};for(let e=0;e<i.length;e++){let n=Mr(i[e]);for(let s in n)t[s]=n[s]}return t}function Ld(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xe.workingColorSpace}var Ep={clone:Mr,merge:ni},bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bx,this.fragmentShader=Sx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=vx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new De().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},lc=class extends gi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ae=class extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var cc=class extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hc=class extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $r(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ul(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uc=class extends Vs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bu,endingEnd:bu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Su:r=t,l=2*e-n;break;case Mu:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Su:o=t,a=2*n-e;break;case Mu:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),y=d*d,m=y*d,g=-f*m+2*f*y-f*d,v=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*d+1,T=(-1-p)*m+(1.5+p)*y+.5*d,_=p*m-p*y;for(let E=0;E!==l;++E)r[E]=g*o[h+E]+v*o[c+E]+T*o[a+E]+_*o[u+E];return r}},fc=class extends Vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=o[c+f]*u+o[a+f]*h;return r}},dc=class extends Vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pc=class extends Vs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(s-e),y=1-d;for(let m=0;m!==l;++m)r[m]=o[c+m]*y+o[a+m]*d;return r}let f=l*2,p=t-1;for(let d=0;d!==l;++d){let y=o[c+d],m=o[a+d],g=p*f+d*2,v=u[g],T=u[g+1],_=t*f+d*2,E=h[_],w=h[_+1],x=wx(n,e,v,E,s);r[d]=Tp(x,y,T,w,m)}return r}};function Tp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Mx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function wx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=Tp(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=Mx(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var Ai=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$r(e,this.TimeBufferType),this.values=$r(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$r(t.times,Array),values:$r(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ul(t.settings)&&(n.settings={inTangents:$r(t.settings.inTangents,Array),outTangents:$r(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ta:e=this.InterpolantFactoryMethodDiscrete;break;case jl:e=this.InterpolantFactoryMethodLinear;break;case zl:e=this.InterpolantFactoryMethodSmooth;break;case vu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return jl;case this.InterpolantFactoryMethodSmooth:return zl;case this.InterpolantFactoryMethodBezier:return vu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ul(this.settings)&&(Dd(this.settings.inTangents,t),Dd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ul(this.settings)&&(Nd(this.settings.inTangents,t),Nd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Te("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){Te("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&ug(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){Te("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zl,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let u=l*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let y=e[u+d];if(y!==e[f+d]||y!==e[p+d]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let u=l*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Dd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Nd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=jl;var Ws=class extends Ai{constructor(t,e,n){super(t,e,n)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=ta;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}};mc.prototype.ValueTypeName="color";var gc=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}};gc.prototype.ValueTypeName="number";var xc=class extends Vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)li.slerpFlat(r,0,o,c-l,o,c,a);return r}},va=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new xc(this.times,this.values,this.getValueSize(),t)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends Ai{constructor(t,e,n){super(t,e,n)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=ta;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}};_c.prototype.ValueTypeName="vector";var Hl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ud(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ud(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ud(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var yc=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ap=new yc,xo=class{constructor(t){this.manager=t!==void 0?t:Ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=new WeakMap,vc=class extends xo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Hl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Zr.get(o);u===void 0&&(u=[],Zr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let l=eo("img");function a(){h(),e&&e(this);let u=Zr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}Zr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Hl.remove(`image:${t}`);let f=Zr.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}Zr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Hl.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var ba=class extends xo{constructor(t){super(t)}load(t,e,n,s){let r=new ti,o=new vc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},_o=class extends An{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Sa=class extends _o{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},yu=new Ne,Od=new lt,Fd=new lt,Ma=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Od.setFromMatrixPosition(t.matrixWorld),e.position.copy(Od),Fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){yu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(yu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===to||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(yu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ol=new lt,Fl=new li,ns=new lt,wa=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ol,Fl,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,Fl,ns.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ol,Fl,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,Fl,ns.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ks=new lt,Bd=new Ut,zd=new Ut,Qn=class extends wa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return io*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ks.x,ks.y).multiplyScalar(-t/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ks.x,ks.y).multiplyScalar(-t/ks.z)}getViewSize(t,e){return this.getViewBounds(t,Bd,zd),e.subVectors(zd,Bd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ru=class extends Ma{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0}},Ea=class extends _o{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ru}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ta=class extends wa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Cu=class extends Ma{constructor(){super(new Ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yo=class extends _o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new Cu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var jr=-90,Kr=1,vo=class extends An{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qn(jr,Kr,t,e);s.layers=this.layers,this.add(s);let r=new Qn(jr,Kr,t,e);r.layers=this.layers,this.add(r);let o=new Qn(jr,Kr,t,e);o.layers=this.layers,this.add(o);let l=new Qn(jr,Kr,t,e);l.layers=this.layers,this.add(l);let a=new Qn(jr,Kr,t,e);a.layers=this.layers,this.add(a);let c=new Qn(jr,Kr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===Li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===to)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},bc=class extends Qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var uf="\\[\\]\\.:\\/",Ex=new RegExp("["+uf+"]","g"),ff="[^"+uf+"]",Tx="[^"+uf.replace("\\.","")+"]",Ax=/((?:WC+[\/:])*)/.source.replace("WC",ff),Rx=/(WCOD+)?/.source.replace("WCOD",Tx),Cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ff),Px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ff),Ix=new RegExp("^"+Ax+Rx+Cx+Px+"$"),Lx=["material","materials","bones","map"],Bl=["__proto__","constructor","prototype"],Pu=class{constructor(t,e,n){let s=n||mn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},mn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ex,"")}static parseTrackName(t){let e=Ix.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bl.includes(n)||Bl.includes(e.objectIndex)||Bl.includes(s)||Bl.includes(r)){Te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mn.Composite=Pu;mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mn.prototype.GetterByBindingType=[mn.prototype._getValue_direct,mn.prototype._getValue_array,mn.prototype._getValue_arrayElement,mn.prototype._getValue_toArray];mn.prototype.SetterByBindingTypeAndVersioning=[[mn.prototype._setValue_direct,mn.prototype._setValue_direct_setNeedsUpdate,mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_array,mn.prototype._setValue_array_setNeedsUpdate,mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_arrayElement,mn.prototype._setValue_arrayElement_setNeedsUpdate,mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_fromArray,mn.prototype._setValue_fromArray_setNeedsUpdate,mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gb=new Float32Array(1);var kd=new Ne,Aa=class{constructor(t,e,n=0,s=1/0){this.ray=new ws(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ro,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kd),this}intersectObject(t,e=!0,n=[]){return Iu(t,this,n,e),n.sort(Hd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Iu(t[s],this,n,e);return n.sort(Hd),n}};function Hd(i,t){return i.distance-t.distance}function Iu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)Iu(r[o],t,e,!0)}}var qs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ze(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Lu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Ra=class extends Gi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function df(i,t,e,n){let s=Dx(n);switch(e){case Ju:return i*t;case Ic:return i*t/s.components*s.byteLength;case Lc:return i*t/s.components*s.byteLength;case Ks:return i*t*2/s.components*s.byteLength;case Dc:return i*t*2/s.components*s.byteLength;case Qu:return i*t*3/s.components*s.byteLength;case Zi:return i*t*4/s.components*s.byteLength;case Nc:return i*t*4/s.components*s.byteLength;case Ia:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Da:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oc:case Bc:return Math.max(i,16)*Math.max(t,8)/4;case Uc:case Fc:return Math.max(i,8)*Math.max(t,8)/2;case zc:case kc:case Gc:case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hc:case Ua:case Wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case eh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ih:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rh:case oh:case ah:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lh:case ch:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oa:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dx(i){switch(i){case xi:case $u:return{byteLength:1,components:1};case Mo:case Zu:case $i:return{byteLength:2,components:1};case Cc:case Pc:return{byteLength:2,components:4};case Yi:case Rc:case hi:return{byteLength:4,components:1};case ju:case Ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bx(i){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),a.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let p=0;for(let d=1;d<f.length;d++){let y=f[p],m=f[d];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++p,f[p]=m)}f.length=p+1;for(let d=0,y=f.length;d<y;d++){let m=f[d];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:r,remove:o,update:l}}var zx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kx=`#ifdef USE_ALPHAHASH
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
#endif`,Hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xx=`#ifdef USE_AOMAP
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
#endif`,qx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yx=`#ifdef USE_BATCHING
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
#endif`,$x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jx=`#ifdef USE_IRIDESCENCE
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
#endif`,Qx=`#ifdef USE_BUMPMAP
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
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,r1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,o1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,l1=`#define PI 3.141592653589793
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
} // validated`,c1=`vec3 transformedNormal = objectNormal;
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
#endif`,h1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p1="gl_FragColor = linearToOutputTexel( gl_FragColor );",m1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g1=`#ifdef USE_ENVMAP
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
#endif`,x1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_1=`#ifdef USE_ENVMAP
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
#endif`,y1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E1=`#ifdef USE_GRADIENTMAP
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
}`,T1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,P1=`#ifdef USE_ANISOTROPY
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
#endif`,I1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U1=`PhysicalMaterial material;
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
#endif`,O1=`uniform sampler2D dfgLUT;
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
}`,F1=`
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
#endif`,B1=`#if defined( RE_IndirectDiffuse )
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
#endif`,z1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,H1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$1=`#if defined( USE_POINTS_UV )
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
#endif`,Z1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J1=`#if defined( USE_MORPHCOLORS )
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
#endif`,Q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`#ifdef USE_MORPHTARGETS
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
#endif`,e_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,a_=`#ifdef USE_NORMALMAP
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
#endif`,l_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,__=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M_=`float getShadowMask() {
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
}`,w_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E_=`#ifdef USE_SKINNING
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
#endif`,T_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,R_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L_=`#ifdef USE_TRANSMISSION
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
#endif`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z_=`uniform sampler2D t2D;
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform float backgroundBlurriness;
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
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`#include <common>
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
}`,X_=`#if DEPTH_PACKING == 3200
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
}`,q_=`#define DISTANCE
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
}`,Y_=`#define DISTANCE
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`uniform float scale;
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
}`,K_=`uniform vec3 diffuse;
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
}`,J_=`#include <common>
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
}`,Q_=`uniform vec3 diffuse;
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
}`,ty=`#define LAMBERT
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
}`,ey=`#define LAMBERT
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
}`,ny=`#define MATCAP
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
}`,iy=`#define MATCAP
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
}`,sy=`#define NORMAL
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
}`,ry=`#define NORMAL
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
}`,oy=`#define PHONG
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
}`,ay=`#define PHONG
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
}`,ly=`#define STANDARD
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
}`,cy=`#define STANDARD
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
}`,hy=`#define TOON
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
}`,uy=`#define TOON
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
}`,fy=`uniform float size;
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
}`,dy=`uniform vec3 diffuse;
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
}`,py=`#include <common>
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
}`,my=`uniform vec3 color;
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
}`,gy=`uniform float rotation;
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
}`,xy=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:zx,alphahash_pars_fragment:kx,alphamap_fragment:Hx,alphamap_pars_fragment:Gx,alphatest_fragment:Vx,alphatest_pars_fragment:Wx,aomap_fragment:Xx,aomap_pars_fragment:qx,batching_pars_vertex:Yx,batching_vertex:$x,begin_vertex:Zx,beginnormal_vertex:jx,bsdfs:Kx,iridescence_fragment:Jx,bumpmap_pars_fragment:Qx,clipping_planes_fragment:t1,clipping_planes_pars_fragment:e1,clipping_planes_pars_vertex:n1,clipping_planes_vertex:i1,color_fragment:s1,color_pars_fragment:r1,color_pars_vertex:o1,color_vertex:a1,common:l1,defaultnormal_vertex:c1,displacementmap_pars_vertex:h1,displacementmap_vertex:u1,emissivemap_fragment:f1,emissivemap_pars_fragment:d1,colorspace_fragment:p1,colorspace_pars_fragment:m1,envmap_fragment:g1,envmap_common_pars_fragment:x1,envmap_pars_fragment:_1,envmap_pars_vertex:y1,envmap_physical_pars_fragment:P1,envmap_vertex:v1,fog_vertex:b1,fog_pars_vertex:S1,fog_fragment:M1,fog_pars_fragment:w1,gradientmap_pars_fragment:E1,lightmap_pars_fragment:T1,lights_lambert_fragment:A1,lights_lambert_pars_fragment:R1,lights_pars_begin:C1,lights_toon_fragment:I1,lights_toon_pars_fragment:L1,lights_phong_fragment:D1,lights_phong_pars_fragment:N1,lights_physical_fragment:U1,lights_physical_pars_fragment:O1,lights_fragment_begin:F1,lights_fragment_maps:B1,lights_fragment_end:z1,lightprobes_pars_fragment:k1,logdepthbuf_fragment:H1,logdepthbuf_pars_fragment:G1,logdepthbuf_pars_vertex:V1,logdepthbuf_vertex:W1,map_fragment:X1,map_pars_fragment:q1,map_particle_fragment:Y1,map_particle_pars_fragment:$1,metalnessmap_fragment:Z1,metalnessmap_pars_fragment:j1,morphinstance_vertex:K1,morphcolor_vertex:J1,morphnormal_vertex:Q1,morphtarget_pars_vertex:t_,morphtarget_vertex:e_,normal_fragment_begin:n_,normal_fragment_maps:i_,normal_pars_fragment:s_,normal_pars_vertex:r_,normal_vertex:o_,normalmap_pars_fragment:a_,clearcoat_normal_fragment_begin:l_,clearcoat_normal_fragment_maps:c_,clearcoat_pars_fragment:h_,iridescence_pars_fragment:u_,opaque_fragment:f_,packing:d_,premultiplied_alpha_fragment:p_,project_vertex:m_,dithering_fragment:g_,dithering_pars_fragment:x_,roughnessmap_fragment:__,roughnessmap_pars_fragment:y_,shadowmap_pars_fragment:v_,shadowmap_pars_vertex:b_,shadowmap_vertex:S_,shadowmask_pars_fragment:M_,skinbase_vertex:w_,skinning_pars_vertex:E_,skinning_vertex:T_,skinnormal_vertex:A_,specularmap_fragment:R_,specularmap_pars_fragment:C_,tonemapping_fragment:P_,tonemapping_pars_fragment:I_,transmission_fragment:L_,transmission_pars_fragment:D_,uv_pars_fragment:N_,uv_pars_vertex:U_,uv_vertex:O_,worldpos_vertex:F_,background_vert:B_,background_frag:z_,backgroundCube_vert:k_,backgroundCube_frag:H_,cube_vert:G_,cube_frag:V_,depth_vert:W_,depth_frag:X_,distance_vert:q_,distance_frag:Y_,equirect_vert:$_,equirect_frag:Z_,linedashed_vert:j_,linedashed_frag:K_,meshbasic_vert:J_,meshbasic_frag:Q_,meshlambert_vert:ty,meshlambert_frag:ey,meshmatcap_vert:ny,meshmatcap_frag:iy,meshnormal_vert:sy,meshnormal_frag:ry,meshphong_vert:oy,meshphong_frag:ay,meshphysical_vert:ly,meshphysical_frag:cy,meshtoon_vert:hy,meshtoon_frag:uy,points_vert:fy,points_frag:dy,shadow_vert:py,shadow_frag:my,sprite_vert:gy,sprite_frag:xy},ka=class extends Ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Le(5,5,5),r=new gi({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:yr});r.uniforms.tEquirect.value=e;let o=new Ge(s,r),l=e.minFilter;return e.minFilter===br&&(e.minFilter=vn),new vo(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},mh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vo(1,10,null),this._boxMesh=new Ge(new Le(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Cs||t.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gh(i,t,e){return new ka(i,{minFilter:br,generateMipmaps:t,type:$i,colorSpace:ea,depthBuffer:e})}function Eo(i,t,e){return new gi({name:i,uniforms:t,vertexShader:Pe.cube_vert,fragmentShader:e,side:qn,blending:yr,depthTest:!1,depthWrite:!1})}function Rp(i){return Eo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cp(i){return Eo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _y=256,Pp=256,yy=512,gf=class{constructor(t){this._cubeMapGenerator=new mh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Fa(6/r),16),_y),l=Math.min(2*o,Pp),a=2/l,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=gh(o,!1,!1),n.texture.minFilter=vn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=vy());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Cs||t.mapping===js?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Fa(s),Pp),yy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function vy(){return Eo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var le={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},fs={basic:{uniforms:ni([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:ni([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:ni([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:ni([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:ni([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new re(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:ni([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:ni([le.points,le.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:ni([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:ni([le.common,le.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:ni([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:ni([le.sprite,le.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distance:{uniforms:ni([le.common,le.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distance_vert,fragmentShader:Pe.distance_frag},shadow:{uniforms:ni([le.lights,le.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};fs.physical={uniforms:ni([fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new De},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};var dh={r:0,b:0,g:0},by=new Ne,jp=new De;jp.set(-1,0,0,0,1,0,0,0,1);function Sy(i,t,e,n,s,r){let o=new re(0),l=s===!0?0:1,a,c,h=null,u=0,f=null,p=new WeakMap,d=null;function y(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Cs||x===js||x===Ca||x===Pa)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(E):w=t.get(w)}return w}function m(E){let w=E.background,x=p.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(E,x));let S=E.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==S){let Y=w.image;if(!(Y&&(w.isCubeTexture===!0?Y.length===6&&Y.includes(void 0)===!1:Y.height>0)))return null;d===null&&(d=new gf(i)),x.renderTarget=d.fromTexture(w,S,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(E){let w=!1,x=y(E);x===null?T(o,l):x&&x.isColor&&(T(x,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,w){let x=y(w);x&&x.isCubeTexture?(c===void 0&&(c=new Ge(new Le(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:Mr(fs.backgroundCube.uniforms),vertexShader:fs.backgroundCube.vertexShader,fragmentShader:fs.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,Y,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(by.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jp),c.material.toneMapped=Xe.getTransfer(x.colorSpace)!==en,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(a===void 0&&(a=new Ge(new ke(2,2),new gi({name:"BackgroundMaterial",uniforms:Mr(fs.background.uniforms),vertexShader:fs.background.vertexShader,fragmentShader:fs.background.fragmentShader,side:Zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=x,a.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,a.material.toneMapped=Xe.getTransfer(x.colorSpace)!==en,x.matrixAutoUpdate===!0&&x.updateMatrix(),a.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),a.layers.enableAll(),E.unshift(a,a.geometry,a.material,0,0,null))}function T(E,w){E.getRGB(dh,hf(i)),e.buffers.color.setClear(dh.r,dh.g,dh.b,w,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(E,w=1){o.set(E),l=w,T(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,T(o,l)},render:g,addToRenderList:v,dispose:_}}function My(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(A,B,I,N,C){let D=!1,L=u(A,N,I,B);r!==L&&(r=L,c(r.object)),D=p(A,N,I,C),D&&d(A,N,I,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,_(A,B,I,N),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function a(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,B,I,N){let C=N.wireframe===!0,D=n[B.id];D===void 0&&(D={},n[B.id]=D);let L=A.isInstancedMesh===!0?A.id:0,U=D[L];U===void 0&&(U={},D[L]=U);let R=U[I.id];R===void 0&&(R={},U[I.id]=R);let V=R[C];return V===void 0&&(V=f(a()),R[C]=V),V}function f(A){let B=[],I=[],N=[];for(let C=0;C<e;C++)B[C]=0,I[C]=0,N[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:I,attributeDivisors:N,object:A,attributes:{},index:null}}function p(A,B,I,N){let C=r.attributes,D=B.attributes,L=0,U=I.getAttributes();for(let R in U)if(U[R].location>=0){let K=C[R],O=D[R];if(O===void 0&&(R==="instanceMatrix"&&A.instanceMatrix&&(O=A.instanceMatrix),R==="instanceColor"&&A.instanceColor&&(O=A.instanceColor)),K===void 0||K.attribute!==O||O&&K.data!==O.data)return!0;L++}return r.attributesNum!==L||r.index!==N}function d(A,B,I,N){let C={},D=B.attributes,L=0,U=I.getAttributes();for(let R in U)if(U[R].location>=0){let K=D[R];K===void 0&&(R==="instanceMatrix"&&A.instanceMatrix&&(K=A.instanceMatrix),R==="instanceColor"&&A.instanceColor&&(K=A.instanceColor));let O={};O.attribute=K,K&&K.data&&(O.data=K.data),C[R]=O,L++}r.attributes=C,r.attributesNum=L,r.index=N}function y(){let A=r.newAttributes;for(let B=0,I=A.length;B<I;B++)A[B]=0}function m(A){g(A,0)}function g(A,B){let I=r.newAttributes,N=r.enabledAttributes,C=r.attributeDivisors;I[A]=1,N[A]===0&&(i.enableVertexAttribArray(A),N[A]=1),C[A]!==B&&(i.vertexAttribDivisor(A,B),C[A]=B)}function v(){let A=r.newAttributes,B=r.enabledAttributes;for(let I=0,N=B.length;I<N;I++)B[I]!==A[I]&&(i.disableVertexAttribArray(I),B[I]=0)}function T(A,B,I,N,C,D,L){L===!0?i.vertexAttribIPointer(A,B,I,C,D):i.vertexAttribPointer(A,B,I,N,C,D)}function _(A,B,I,N){y();let C=N.attributes,D=I.getAttributes(),L=B.defaultAttributeValues;for(let U in D){let R=D[U];if(R.location>=0){let V=C[U];if(V===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(V=A.instanceColor)),V!==void 0){let K=V.normalized,O=V.itemSize,Z=t.get(V);if(Z===void 0)continue;let k=Z.buffer,W=Z.type,z=Z.bytesPerElement,it=W===i.INT||W===i.UNSIGNED_INT||V.gpuType===Rc;if(V.isInterleavedBufferAttribute){let rt=V.data,dt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,gt=V.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let pt=0;pt<R.locationSize;pt++)g(R.location+pt,rt.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let pt=0;pt<R.locationSize;pt++)m(R.location+pt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let pt=0;pt<R.locationSize;pt++)T(R.location+pt,O/R.locationSize,W,K,dt*z,(gt+O/R.locationSize*pt)*z,it)}else{if(V.isInstancedBufferAttribute){for(let rt=0;rt<R.locationSize;rt++)g(R.location+rt,V.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let rt=0;rt<R.locationSize;rt++)m(R.location+rt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let rt=0;rt<R.locationSize;rt++)T(R.location+rt,O/R.locationSize,W,K,O*z,O/R.locationSize*rt*z,it)}}else if(L!==void 0){let K=L[U];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(R.location,K);break;case 3:i.vertexAttrib3fv(R.location,K);break;case 4:i.vertexAttrib4fv(R.location,K);break;default:i.vertexAttrib1fv(R.location,K)}}}}v()}function E(){Y();for(let A in n){let B=n[A];for(let I in B){let N=B[I];for(let C in N){let D=N[C];for(let L in D)h(D[L].object),delete D[L];delete N[C]}}delete n[A]}}function w(A){if(n[A.id]===void 0)return;let B=n[A.id];for(let I in B){let N=B[I];for(let C in N){let D=N[C];for(let L in D)h(D[L].object),delete D[L];delete N[C]}}delete n[A.id]}function x(A){for(let B in n){let I=n[B];for(let N in I){let C=I[N];if(C[A.id]===void 0)continue;let D=C[A.id];for(let L in D)h(D[L].object),delete D[L];delete C[A.id]}}}function S(A){for(let B in n){let I=n[B],N=A.isInstancedMesh===!0?A.id:0,C=I[N];if(C!==void 0){for(let D in C){let L=C[D];for(let U in L)h(L[U].object),delete L[U];delete C[D]}delete I[N],Object.keys(I).length===0&&delete n[B]}}}function Y(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:Y,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function wy(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),e.update(c,n,h))}function l(a,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Ey(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Zi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let S=x===$i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==xi&&x!==hi&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(Ae("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:_,maxSamples:E,samples:w}}function Ty(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ai,l=new De,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,T=v*4,_=g.clippingState||null;a.value=_,_=h(d,f,T,p);for(let E=0;E!==T;++E)_[E]=e[E];g.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,d){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=a.value,d!==!0||m===null){let g=p+y*4,v=f.matrixWorldInverse;l.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,_=p;T!==y;++T,_+=4)o.copy(u[T]).applyMatrix4(v,l),o.normal.toArray(m,_),m[_+3]=o.constant}a.value=m,a.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Ip=256,Ay=3,Ry=20,Kp=256,Jp=16,Cy=3,Py=new lt,Iy=new re,xh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=Py}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=a.autoClear,f=a.autoClearColor,p=a.autoClearDepth,d=a.autoClearStencil,y=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,y===null&&(t.background=a.getClearColor(Iy));let m=new vo(n,s,h);return m.position.copy(l),m.update(a,t),a.autoClear=u,a.autoClearColor=f,a.autoClearDepth=p,a.autoClearStencil=d,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ip,Fa(t))}_fromTexture(t,e){t.mapping===Cs||t.mapping===js?this._setSize(t.image.length===0?Ip:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=gh(t,!1,!1),n=Math.log2(t)-Ay;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ly(),this._integrationMaterial=Dy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Jp);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-Cy)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(Kp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ny());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ly(){return Eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kp}u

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
	`)}function Dy(){return Eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jp}},`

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
	`)}function Ny(){return Eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ry}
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
	`)}function Uy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Ca||p===Pa)if(t.has(f)){let d=t.get(f).texture;return l(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let y=new ka(d.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),l(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===Ca||p===Pa,y=p===Cs||p===js;if(d||y){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new xh(i)),m=d?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return d&&v&&v.height>0||y&&v&&a(v)?(n===null&&(n=new xh(i)),m=d?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function l(f,p){return p===Ca?f.mapping=Cs:p===Pa&&(f.mapping=js),f}function a(f){let p=0,d=6;for(let y=0;y<d;y++)f[y]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Oy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ss("WebGLRenderer: "+n+" extension not supported."),s}}}function Fy(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function l(d){a(d.target)}function a(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",l),delete s[d.id],o.unregister(d);let y=r.get(d);y&&(t.remove(y),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,y){return s[y.id]!==void 0||(y.addEventListener("dispose",l),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(d){let y=d.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function u(d){let y=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,T=m.count>=65535?co:lo,_=new T(Math.ceil(v/3)*6,1),E=_.array;if(y!==null){let x=y.array;g=y.version;for(let S=0,Y=0;S<v;S+=3){let b=x[S+0],A=x[S+1],B=x[S+2];E[Y++]=b,E[Y++]=A,E[Y++]=A,E[Y++]=B,E[Y++]=B,E[Y++]=b}}else{g=m.version;for(let x=0,S=0;x<v;x+=3){let Y=x+0,b=x+1,A=x+2;E[S++]=Y,E[S++]=b,E[S++]=b,E[S++]=A,E[S++]=A,E[S++]=Y}}_.version=g;let w=r.get(d);w&&t.remove(w),r.set(d,_)}function f(d){let y=r.get(d);if(y){let m=d.index;m!==null&&y.version<m.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in s){let y=s[d].deref();y!==void 0&&a(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function By(i,t,e){let n;function s(u){n=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function a(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let y=0;for(let m=0;m<p;m++)y+=f[m];e.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function zy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Te("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ky(i,t,e){let n=new WeakMap,s=new Ke;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let Y=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",Y)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,d=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],T=0;p===!0&&(T=1),d===!0&&(T=2),y===!0&&(T=3);let _=l.attributes.position.count*T,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*E*4*u),x=new sa(w,_,E,u);x.type=hi,x.needsUpdate=!0;let S=T*4;for(let b=0;b<u;b++){let A=m[b],B=g[b],I=v[b],N=_*E*4*b;for(let C=0;C<A.count;C++){let D=C*S;p===!0&&(s.fromBufferAttribute(A,C),w[N+D+0]=s.x,w[N+D+1]=s.y,w[N+D+2]=s.z,w[N+D+3]=0),d===!0&&(s.fromBufferAttribute(B,C),w[N+D+4]=s.x,w[N+D+5]=s.y,w[N+D+6]=s.z,w[N+D+7]=0),y===!0&&(s.fromBufferAttribute(I,C),w[N+D+8]=s.x,w[N+D+9]=s.y,w[N+D+10]=s.z,w[N+D+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Ut(_,E)},n.set(l,f),l.addEventListener("dispose",Y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let d=l.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",d),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Hy(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var Gy={[zu]:"LINEAR_TONE_MAPPING",[ku]:"REINHARD_TONE_MAPPING",[Hu]:"CINEON_TONE_MAPPING",[Gu]:"ACES_FILMIC_TONE_MAPPING",[Wu]:"AGX_TONE_MAPPING",[Xu]:"NEUTRAL_TONE_MAPPING",[Vu]:"CUSTOM_TONE_MAPPING"};function Vy(i,t,e,n,s,r){let o=new Ei(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new Oe;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let u=new lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ge(h,u),p=new Ta(-1,1,1,-1,0,1),d=null,y=null,m=!1,g,v=null,T=[],_=!1,E=performance.now();this.setSize=function(w,x){o.setSize(w,x),l!==null&&l.setSize(w,x),a!==null&&a.setSize(w,x);for(let S=0;S<T.length;S++){let Y=T[S];Y.setSize&&Y.setSize(w,x)}},this.setEffects=function(w){T=w,_=T.length>0&&T[0].isRenderPass===!0;let x=o.width,S=o.height;T.length>0&&l===null&&(l=new Ei(x,S,{type:$i,depthBuffer:!1,stencilBuffer:!1}),a=new Ei(x,S,{type:$i,depthBuffer:!1,stencilBuffer:!1}));let Y=s===!0&&T.some(b=>b.needsDepthTexture===!0);Y!==(o.depthTexture!==null)&&(Y===!0&&c===null&&(c=new Es(x,S),r===!0&&(c.format=hs,c.type=Sr)),o.dispose(),o.depthTexture=Y?c:null,o.resolveDepthBuffer=Y,o.storeMultisampledDepthBuffer=Y);for(let b=0;b<T.length;b++){let A=T[b];A.setSize&&A.setSize(x,S),Y&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===cs&&T.length===0)return!1;if(v=x,x!==null){let S=x.width,Y=x.height;(o.width!==S||o.height!==Y)&&this.setSize(S,Y)}return _===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=cs,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),S=(x-E)/1e3;E=x;let Y=o,b=l;for(let A=0;A<T.length;A++){let B=T[A];B.enabled!==!1&&(B.render(w,b,Y,S),B.needsSwap!==!1&&(Y=b,b=b===l?a:l))}if(d!==w.outputColorSpace||y!==w.toneMapping){d=w.outputColorSpace,y=w.toneMapping,u.defines={},Xe.getTransfer(d)===en&&(u.defines.SRGB_TRANSFER="");let A=Gy[y];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=Y.texture,w.setRenderTarget(v),w.render(f,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Qp=new ti,tm=new Es(1,1),em=new ca(1),nm=new sa,im=new Ql,sm=new la,Lp=[],Dp=[],Np=new Float32Array(16),Up=new Float32Array(9),Op=new Float32Array(4);function To(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lp[s];if(r===void 0&&(r=new Float32Array(s),Lp[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function On(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yh(i,t){let e=Dp[t];e===void 0&&(e=new Int32Array(t),Dp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;i.uniform2fv(this.addr,t),On(e,t)}}function qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Un(e,t))return;i.uniform3fv(this.addr,t),On(e,t)}}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;i.uniform4fv(this.addr,t),On(e,t)}}function $y(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),On(e,t)}else{if(Un(e,n))return;Op.set(n),i.uniformMatrix2fv(this.addr,!1,Op),On(e,n)}}function Zy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),On(e,t)}else{if(Un(e,n))return;Up.set(n),i.uniformMatrix3fv(this.addr,!1,Up),On(e,n)}}function jy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),On(e,t)}else{if(Un(e,n))return;Np.set(n),i.uniformMatrix4fv(this.addr,!1,Np),On(e,n)}}function Ky(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;i.uniform2iv(this.addr,t),On(e,t)}}function Qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Un(e,t))return;i.uniform3iv(this.addr,t),On(e,t)}}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;i.uniform4iv(this.addr,t),On(e,t)}}function ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;i.uniform2uiv(this.addr,t),On(e,t)}}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Un(e,t))return;i.uniform3uiv(this.addr,t),On(e,t)}}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;i.uniform4uiv(this.addr,t),On(e,t)}}function vh(i){return i.version===0&&(i.compareFunction=nf,i.needsUpdate=!0),i}function rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vh(tm):r=Qp,e.setTexture2D(t||r,s)}function ov(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||im,s)}function av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vh(em):r=sm,e.setTextureCube(t||r,s)}function lv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nm,s)}function cv(i){switch(i){case 5126:return Wy;case 35664:return Xy;case 35665:return qy;case 35666:return Yy;case 35674:return $y;case 35675:return Zy;case 35676:return jy;case 5124:case 35670:return Ky;case 35667:case 35671:return Jy;case 35668:case 35672:return Qy;case 35669:case 35673:return tv;case 5125:return ev;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return lv}}function hv(i,t){i.uniform1fv(this.addr,t)}function uv(i,t){let e=To(t,this.size,2);i.uniform2fv(this.addr,e)}function fv(i,t){let e=To(t,this.size,3);i.uniform3fv(this.addr,e)}function dv(i,t){let e=To(t,this.size,4);i.uniform4fv(this.addr,e)}function pv(i,t){let e=To(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mv(i,t){let e=To(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gv(i,t){let e=To(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xv(i,t){i.uniform1iv(this.addr,t)}function _v(i,t){i.uniform2iv(this.addr,t)}function yv(i,t){i.uniform3iv(this.addr,t)}function vv(i,t){i.uniform4iv(this.addr,t)}function bv(i,t){i.uniform1uiv(this.addr,t)}function Sv(i,t){i.uniform2uiv(this.addr,t)}function Mv(i,t){i.uniform3uiv(this.addr,t)}function wv(i,t){i.uniform4uiv(this.addr,t)}function Ev(i,t,e){let n=this.cache,s=t.length,r=yh(e,s);Un(n,r)||(i.uniform1iv(this.addr,r),On(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=vh(tm):o=Qp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function Tv(i,t,e){let n=this.cache,s=t.length,r=yh(e,s);Un(n,r)||(i.uniform1iv(this.addr,r),On(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||im,r[o])}function Av(i,t,e){let n=this.cache,s=t.length,r=yh(e,s);Un(n,r)||(i.uniform1iv(this.addr,r),On(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=vh(em):o=sm;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function Rv(i,t,e){let n=this.cache,s=t.length,r=yh(e,s);Un(n,r)||(i.uniform1iv(this.addr,r),On(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nm,r[o])}function Cv(i){switch(i){case 5126:return hv;case 35664:return uv;case 35665:return fv;case 35666:return dv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return xv;case 35667:case 35671:return _v;case 35668:case 35672:return yv;case 35669:case 35673:return vv;case 5125:return bv;case 36294:return Sv;case 36295:return Mv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Rv}}var xf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cv(e.type)}},_f=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cv(e.type)}},yf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},pf=/(\w+)(\])?(\[|\.)?/g;function Fp(i,t){i.seq.push(t),i.map[t.id]=t}function Pv(i,t,e){let n=i.name,s=n.length;for(pf.lastIndex=0;;){let r=pf.exec(n),o=pf.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Fp(e,c===void 0?new xf(l,i,t):new _f(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new yf(l),Fp(e,u)),e=u}}}var wo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);Pv(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Bp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Iv=37297,Lv=0;function Dv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var zp=new De;function Nv(i){Xe._getMatrix(zp,Xe.workingColorSpace,i);let t=`mat3( ${zp.elements.map(e=>e.toFixed(4))} )`;switch(Xe.getTransfer(i)){case na:return[t,"LinearTransferOETF"];case en:return[t,"sRGBTransferOETF"];default:return Ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Dv(i.getShaderSource(t),l)}else return r}function Uv(i,t){let e=Nv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ov={[zu]:"Linear",[ku]:"Reinhard",[Hu]:"Cineon",[Gu]:"ACESFilmic",[Wu]:"AgX",[Xu]:"Neutral",[Vu]:"Custom"};function Fv(i,t){let e=Ov[t];return e===void 0?(Ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ph=new lt;function Bv(){Xe.getLuminanceCoefficients(ph);let i=ph.x.toFixed(4),t=ph.y.toFixed(4),e=ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function kv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function za(i){return i!==""}function Hp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function vf(i){return i.replace(Gv,Vv)}function Vv(i,t){let e=Pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vf(e)}var Wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vp(i){return i.replace(Wv,Xv)}function Xv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var qv={[_r]:"SHADOWMAP_TYPE_PCF",[bo]:"SHADOWMAP_TYPE_VSM"};function Yv(i){return qv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $v={[js]:"ENVMAP_MODE_REFRACTION"};function Zv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$v[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jv={[Bu]:"ENVMAP_BLENDING_MULTIPLY",[sp]:"ENVMAP_BLENDING_MIX",[rp]:"ENVMAP_BLENDING_ADD"};function Kv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":jv[i.combine]||"ENVMAP_BLENDING_NONE"}function Jv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=Yv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Zv(e),u=Kv(e),f=zv(e),p=kv(r),d=s.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(za).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(za).join(`
`),m.length>0&&(m+=`
`)):(y=[Wp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),m=[Wp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cs?"#define TONE_MAPPING":"",e.toneMapping!==cs?Pe.tonemapping_pars_fragment:"",e.toneMapping!==cs?Fv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,Uv("linearToOutputTexel",e.outputColorSpace),Bv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(za).join(`
`)),o=vf(o),o=Hp(o,e),o=Gp(o,e),l=vf(l),l=Hp(l,e),l=Gp(l,e),o=Vp(o),l=Vp(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+y+o,T=g+m+l,_=Bp(s,s.VERTEX_SHADER,v),E=Bp(s,s.FRAGMENT_SHADER,T);s.attachShader(d,_),s.attachShader(d,E),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function w(b){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(d)||"",B=s.getShaderInfoLog(_)||"",I=s.getShaderInfoLog(E)||"",N=A.trim(),C=B.trim(),D=I.trim(),L=!0,U=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,_,E);else{let R=kp(s,_,"vertex"),V=kp(s,E,"fragment");Te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+N+`
`+R+`
`+V)}else N!==""?Ae("WebGLProgram: Program Info Log:",N):(C===""||D==="")&&(U=!1);U&&(b.diagnostics={runnable:L,programLog:N,vertexShader:{log:C,prefix:y},fragmentShader:{log:D,prefix:m}})}s.deleteShader(_),s.deleteShader(E),x=new wo(s,d),S=Hv(s,d)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let Y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=s.getProgramParameter(d,Iv)),Y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lv++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=_,this.fragmentShader=E,this}var Qv=0,bf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sf(t),e.set(t,n)),n}},Sf=class{constructor(t){this.id=Qv++,this.code=t,this.usedTimes=0}};function t2(i){return i===Ks||i===Ua||i===Oa}function e2(i,t,e,n,s,r){let o=new ro,l=new bf,a=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return a.add(x),x===0?"uv":`uv${x}`}function d(x,S,Y,b,A,B){let I=b.fog,N=A.geometry,C=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=t.get(x.envMap||C,D),U=f[x.type],R=n.precision;x.precision!==null&&(R=n.getMaxPrecision(x.precision),R!==x.precision&&Ae("WebGLProgram.getParameters:",x.precision,"not supported, using",R,"instead."));let V=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,K=V!==void 0?V.length:0,O=0;N.morphAttributes.position!==void 0&&(O=1),N.morphAttributes.normal!==void 0&&(O=2),N.morphAttributes.color!==void 0&&(O=3);let Z,k,W,z;if(U){let Wt=fs[U];Z=Wt.vertexShader,k=Wt.fragmentShader}else{Z=x.vertexShader,k=x.fragmentShader;let Wt=l.getVertexShaderStage(x),$t=l.getFragmentShaderStage(x);l.update(x,Wt,$t),W=Wt.id,z=$t.id}let it=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),dt=A.isInstancedMesh===!0,gt=A.isBatchedMesh===!0,pt=!!x.map,Mt=!!x.matcap,ht=!!L,X=ht&&L.isPMREMTexture===!0,G=!!x.aoMap,F=!!x.lightMap,H=!!x.bumpMap&&x.wireframe===!1,et=!!x.normalMap,nt=!!x.displacementMap,tt=!!x.emissiveMap,mt=!!x.metalnessMap,Tt=!!x.roughnessMap,ft=x.anisotropy>0,j=x.clearcoat>0,Lt=x.diffuseRoughness>0,Ft=x.dispersion>0,qt=x.retroreflectivity>0,Gt=x.iridescence>0,ee=x.sheen>0,Qt=x.transmission>0,he=ft&&!!x.anisotropyMap,P=j&&!!x.clearcoatMap,M=j&&!!x.clearcoatNormalMap,at=j&&!!x.clearcoatRoughnessMap,Q=Lt&&!!x.diffuseRoughnessMap,$=Gt&&!!x.iridescenceMap,ct=Gt&&!!x.iridescenceThicknessMap,_t=ee&&!!x.sheenColorMap,ot=ee&&!!x.sheenRoughnessMap,ut=!!x.specularMap,Et=!!x.specularColorMap,kt=!!x.specularIntensityMap,st=Qt&&!!x.transmissionMap,yt=Qt&&!!x.thicknessMap,vt=!!x.gradientMap,zt=!!x.alphaMap,Ot=x.alphaTest>0,jt=!!x.alphaHash,Jt=!!x.extensions,Bt=cs;x.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let Pt=X?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Nt={shaderID:U,shaderType:x.type,shaderName:x.name,vertexShader:Z,fragmentShader:k,defines:x.defines,customVertexShaderID:W,customFragmentShaderID:z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:R,batching:gt,batchingColor:gt&&A._colorsTexture!==null,instancing:dt,instancingColor:dt&&A.instanceColor!==null,instancingMorph:dt&&A.morphTexture!==null,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:pt,matcap:Mt,envMap:ht,envMapMode:ht&&L.mapping,envMapPMREM:X,envMapMaxLod:X?Pt.length-1:null,envMapSize:X?Pt[0].width:null,aoMap:G,lightMap:F,bumpMap:H,normalMap:et,displacementMap:nt,emissiveMap:tt,normalMapObjectSpace:et&&x.normalMapType===lp,normalMapTangentSpace:et&&x.normalMapType===uh,packedNormalMap:et&&x.normalMapType===uh&&t2(x.normalMap.format),metalnessMap:mt,roughnessMap:Tt,anisotropy:ft,anisotropyMap:he,clearcoat:j,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:at,diffuseRoughness:Lt,diffuseRoughnessMap:Q,dispersion:Ft,retroreflection:qt,iridescence:Gt,iridescenceMap:$,iridescenceThicknessMap:ct,sheen:ee,sheenColorMap:_t,sheenRoughnessMap:ot,specularMap:ut,specularColorMap:Et,specularIntensityMap:kt,transmission:Qt,transmissionMap:st,thicknessMap:yt,gradientMap:vt,opaque:x.transparent===!1&&x.blending===So&&x.alphaToCoverage===!1,alphaMap:zt,alphaTest:Ot,alphaHash:jt,combine:x.combine,mapUv:pt&&p(x.map.channel),aoMapUv:G&&p(x.aoMap.channel),lightMapUv:F&&p(x.lightMap.channel),bumpMapUv:H&&p(x.bumpMap.channel),normalMapUv:et&&p(x.normalMap.channel),displacementMapUv:nt&&p(x.displacementMap.channel),emissiveMapUv:tt&&p(x.emissiveMap.channel),metalnessMapUv:mt&&p(x.metalnessMap.channel),roughnessMapUv:Tt&&p(x.roughnessMap.channel),anisotropyMapUv:he&&p(x.anisotropyMap.channel),clearcoatMapUv:P&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:$&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ot&&p(x.sheenRoughnessMap.channel),specularMapUv:ut&&p(x.specularMap.channel),specularColorMapUv:Et&&p(x.specularColorMap.channel),specularIntensityMapUv:kt&&p(x.specularIntensityMap.channel),transmissionMapUv:st&&p(x.transmissionMap.channel),thicknessMapUv:yt&&p(x.thicknessMap.channel),alphaMapUv:zt&&p(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(et||ft),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!N.attributes.uv&&(pt||zt),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&et===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:O,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Wt=>Wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&Y.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:pt&&x.map.isVideoTexture===!0&&Xe.getTransfer(x.map.colorSpace)===en,decodeVideoTextureEmissive:tt&&x.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(x.emissiveMap.colorSpace)===en,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===we,flipSided:x.side===qn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Jt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&x.extensions.multiDraw===!0||gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Nt.vertexUv1s=a.has(1),Nt.vertexUv2s=a.has(2),Nt.vertexUv3s=a.has(3),a.clear(),Nt}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let Y in x.defines)S.push(Y),S.push(x.defines[Y]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let S=f[x.type],Y;if(S){let b=fs[S];Y=Ep.clone(b.uniforms)}else Y=x.uniforms;return Y}function T(x,S){let Y=h.get(S);return Y!==void 0?++Y.usedTimes:(Y=new Jv(i,S,x,s),c.push(Y),h.set(S,Y)),Y}function _(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){l.remove(x)}function w(){l.dispose()}return{getParameters:d,getProgramCacheKey:y,getUniforms:v,acquireProgram:T,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:w}}function n2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function i2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,d,y,m,g){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:p,material:d,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},i[t]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=d,v.materialVariant=o(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function a(f,p,d,y,m,g,v){v.reversedDepth===!0&&(m=-m);let T=l(f,p,d,y,m,g);d.transmission>0?n.push(T):d.transparent===!0?s.push(T):e.push(T)}function c(f,p,d,y,m,g){let v=l(f,p,d,y,m,g);d.transmission>0?n.unshift(v):d.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,p){e.length>1&&e.sort(f||i2),n.length>1&&n.sort(p||Xp),s.length>1&&s.sort(p||Xp)}function u(){for(let f=t,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function s2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new qp,i.set(n,[o])):s>=r.length?(o=new qp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function r2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new lt,color:new re};break;case"SpotLight":e={position:new lt,direction:new lt,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new lt,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new lt,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return i[t.id]=e,e}}}function o2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var a2=0;function l2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function c2(i){let t=new r2,e=o2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new lt,r=new Ne,o=new Ne;function l(c){let h=0,u=0,f=0,p=0,d=0,y=0,m=0,g=0,v=0,T=0,_=0,E=0,w=0,x=0,S=0,Y=0;c.sort(l2);for(let A=0,B=c.length;A<B;A++){let I=c[A],N=I.color,C=I.intensity,D=I.distance,L=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ks?L=I.shadow.map.texture:L=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=N.r*C,u+=N.g*C,f+=N.b*C;else if(I.isSunLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let R=I.shadow,V=e.get(I);V.shadowIntensity=R.intensity,V.shadowBias=R.bias,V.shadowNormalBias=R.normalBias,V.shadowRadius=R.radius,V.shadowMapSize.copy(R.mapSize).multiply(R.getFrameExtents()),n.sunShadow[d]=V,n.sunShadowMap[d]=L;let K=R.getViewportCount();for(let O=0;O<K;O++)n.sunShadowMatrix[y+O]=R.getMatrix(O),n.sunShadowCascade[y+O]=R._cascadeData[O];y+=K,d++}n.sun[p]=U,p++}else if(I.isDirectionalLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let R=I.shadow,V=e.get(I);V.shadowIntensity=R.intensity,V.shadowBias=R.bias,V.shadowNormalBias=R.normalBias,V.shadowRadius=R.radius,V.shadowMapSize=R.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=L,n.directionalShadowMatrix[m]=I.shadow.matrix,E++}n.directional[m]=U,m++}else if(I.isSpotLight){let U=t.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(N).multiplyScalar(C),U.distance=D,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,n.spot[v]=U;let R=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,R.updateMatrices(I),I.castShadow&&Y++),n.spotLightMatrix[v]=R.matrix,I.castShadow){let V=e.get(I);V.shadowIntensity=R.intensity,V.shadowBias=R.bias,V.shadowNormalBias=R.normalBias,V.shadowRadius=R.radius,V.shadowMapSize=R.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=L,x++}v++}else if(I.isRectAreaLight){let U=t.get(I);U.color.copy(N).multiplyScalar(C),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=U,T++}else if(I.isPointLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let R=I.shadow,V=e.get(I);V.shadowIntensity=R.intensity,V.shadowBias=R.bias,V.shadowNormalBias=R.normalBias,V.shadowRadius=R.radius,V.shadowMapSize=R.mapSize,V.shadowCameraNear=R.camera.near,V.shadowCameraFar=R.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=U,g++}else if(I.isHemisphereLight){let U=t.get(I);U.skyColor.copy(I.color).multiplyScalar(C),U.groundColor.copy(I.groundColor).multiplyScalar(C),n.hemi[_]=U,_++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let b=n.hash;(b.sunLength!==p||b.directionalLength!==m||b.pointLength!==g||b.spotLength!==v||b.rectAreaLength!==T||b.hemiLength!==_||b.numSunShadows!==d||b.numDirectionalShadows!==E||b.numPointShadows!==w||b.numSpotShadows!==x||b.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=T,n.point.length=g,n.hemi.length=_,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-Y,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=Y,b.sunLength=p,b.directionalLength=m,b.pointLength=g,b.spotLength=v,b.rectAreaLength=T,b.hemiLength=_,b.numSunShadows=d,b.numDirectionalShadows=E,b.numPointShadows=w,b.numSpotShadows=x,b.numSpotMaps=S,n.version=a2++)}function a(c,h){let u=0,f=0,p=0,d=0,y=0,m=0,g=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let _=c[v];if(_.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(_.isSpotLight){let E=n.spot[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),p++}else if(_.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:l,setupView:a,state:n}}function Yp(i){let t=new c2(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function a(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function h2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new Yp(i),t.set(s,[l])):r>=o.length?(l=new Yp(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var u2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f2=`uniform sampler2D shadow_pass;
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
}`,d2=[new lt(1,0,0),new lt(-1,0,0),new lt(0,1,0),new lt(0,-1,0),new lt(0,0,1),new lt(0,0,-1)],p2=[new lt(0,-1,0),new lt(0,-1,0),new lt(0,0,1),new lt(0,0,-1),new lt(0,-1,0),new lt(0,-1,0)],$p=new Ne,Ba=new lt,mf=new lt;function m2(i,t,e){let n=new Hs,s=new Ut,r=new Ut,o=new Ke,l=new cc,a=new hc,c={},h=e.maxTextureSize,u={[Zs]:qn,[qn]:Zs,[we]:we},f=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:u2,fragmentShader:f2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new Oe;d.setAttribute("position",new mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ge(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let g=this.type;this.render=function(w,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Wd&&(Ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);let Y=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),B=i.state;B.setBlending(yr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let I=g!==this.type;I&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(C=>C.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,C=w.length;N<C;N++){let D=w[N],L=D.shadow;if(L===void 0){Ae("WebGLShadowMap:",D,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let U=L.getFrameExtents();s.multiply(U),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,L.mapSize.y=r.y));let R=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=R,L.map===null||I===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===bo){if(D.isPointLight){Ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Ei(s.x,s.y,{format:Ks,type:$i,minFilter:vn,magFilter:vn,generateMipmaps:!1}),L.map.texture.name=D.name+".shadowMap",L.map.depthTexture=new Es(s.x,s.y,hi),L.map.depthTexture.name=D.name+".shadowMapDepth",L.map.depthTexture.format=os,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=yn,L.map.depthTexture.magFilter=yn}else D.isPointLight?(L.map=new ka(s.x),L.map.depthTexture=new ca(s.x,Yi)):(L.map=new Ei(s.x,s.y),L.map.depthTexture=new Es(s.x,s.y,Yi)),L.map.depthTexture.name=D.name+".shadowMap",L.map.depthTexture.format=os,this.type===_r?(L.map.depthTexture.compareFunction=R?ef:tf,L.map.depthTexture.minFilter=vn,L.map.depthTexture.magFilter=vn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=yn,L.map.depthTexture.magFilter=yn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let V=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();D.isPointLight!==!0&&L.updateMatrices(D,S);let K=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:S.layers;for(let O=0;O<V;O++){let Z=L.getCamera(O);if(D.isPointLight){let k=L.camera,W=L.matrix,z=D.distance||k.far;z!==k.far&&(k.far=z,k.updateProjectionMatrix()),Ba.setFromMatrixPosition(D.matrixWorld),k.position.copy(Ba),mf.copy(k.position),mf.add(d2[O]),k.up.copy(p2[O]),k.lookAt(mf),k.updateMatrixWorld(),W.makeTranslation(-Ba.x,-Ba.y,-Ba.z),$p.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),L._frustum.setFromProjectionMatrix($p,k.coordinateSystem,k.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,O),i.clear();else{O===0&&(i.setRenderTarget(L.map),i.clear());let k=L.getViewport(O);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),B.viewport(o)}n=L.getFrustum(O),_(x,S,Z,D,K,this.type)}L.isPointLightShadow!==!0&&this.type===bo&&v(L,S),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(Y,b,A)};function v(w,x){let S=t.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ei(s.x,s.y,{format:Ks,type:$i}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,p,y,null)}function T(w,x,S,Y){let b=null,A=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)b=A;else if(b=S.isPointLight===!0?a:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=b.uuid,I=x.uuid,N=c[B];N===void 0&&(N={},c[B]=N);let C=N[I];C===void 0&&(C=b.clone(),N[I]=C,x.addEventListener("dispose",E)),b=C}if(b.visible=x.visible,b.wireframe=x.wireframe,Y===bo?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:u[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let B=i.properties.get(b);B.light=S}return b}function _(w,x,S,Y,b,A){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===bo)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let N=t.update(w),C=w.material;if(Array.isArray(C)){let D=N.groups;for(let L=0,U=D.length;L<U;L++){let R=D[L],V=C[R.materialIndex];if(V&&V.visible){let K=T(w,V,Y,A);w.onBeforeShadow(i,w,x,S,N,K,R),i.renderBufferDirect(S,null,N,K,w,R),w.onAfterShadow(i,w,x,S,N,K,R)}}}else if(C.visible){let D=T(w,C,Y,A);w.onBeforeShadow(i,w,x,S,N,D,null),i.renderBufferDirect(S,null,N,D,w,null),w.onAfterShadow(i,w,x,S,N,D,null)}}let I=w.children;for(let N=0,C=I.length;N<C;N++)_(I[N],x,S,Y,b,A)}function E(w){w.target.removeEventListener("dispose",E);for(let S in c){let Y=c[S],b=w.target.uuid;b in Y&&(Y[b].dispose(),delete Y[b])}}}function g2(i,t){function e(){let st=!1,yt=new Ke,vt=null,zt=new Ke(0,0,0,0);return{setMask:function(Ot){vt!==Ot&&!st&&(i.colorMask(Ot,Ot,Ot,Ot),vt=Ot)},setLocked:function(Ot){st=Ot},setClear:function(Ot,jt,Jt,Bt,Pt){Pt===!0&&(Ot*=Bt,jt*=Bt,Jt*=Bt),yt.set(Ot,jt,Jt,Bt),zt.equals(yt)===!1&&(i.clearColor(Ot,jt,Jt,Bt),zt.copy(yt))},reset:function(){st=!1,vt=null,zt.set(-1,0,0,0)}}}function n(){let st=!1,yt=!1,vt=null,zt=null,Ot=null;return{setReversed:function(jt){if(yt!==jt){let Jt=t.get("EXT_clip_control");jt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),yt=jt;let Bt=Ot;Ot=null,this.setClear(Bt)}},getReversed:function(){return yt},setTest:function(jt){jt?rt(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(jt){vt!==jt&&!st&&(i.depthMask(jt),vt=jt)},setFunc:function(jt){if(yt&&(jt=_p[jt]),zt!==jt){switch(jt){case Gl:i.depthFunc(i.NEVER);break;case Vl:i.depthFunc(i.ALWAYS);break;case Wl:i.depthFunc(i.LESS);break;case Qr:i.depthFunc(i.LEQUAL);break;case Xl:i.depthFunc(i.EQUAL);break;case ql:i.depthFunc(i.GEQUAL);break;case Yl:i.depthFunc(i.GREATER);break;case $l:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}zt=jt}},setLocked:function(jt){st=jt},setClear:function(jt){Ot!==jt&&(Ot=jt,yt&&(jt=1-jt),i.clearDepth(jt))},reset:function(){st=!1,vt=null,zt=null,Ot=null,yt=!1}}}function s(){let st=!1,yt=null,vt=null,zt=null,Ot=null,jt=null,Jt=null,Bt=null,Pt=null;return{setTest:function(Nt){st||(Nt?rt(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(Nt){yt!==Nt&&!st&&(i.stencilMask(Nt),yt=Nt)},setFunc:function(Nt,Wt,$t){(vt!==Nt||zt!==Wt||Ot!==$t)&&(i.stencilFunc(Nt,Wt,$t),vt=Nt,zt=Wt,Ot=$t)},setOp:function(Nt,Wt,$t){(jt!==Nt||Jt!==Wt||Bt!==$t)&&(i.stencilOp(Nt,Wt,$t),jt=Nt,Jt=Wt,Bt=$t)},setLocked:function(Nt){st=Nt},setClear:function(Nt){Pt!==Nt&&(i.clearStencil(Nt),Pt=Nt)},reset:function(){st=!1,yt=null,vt=null,zt=null,Ot=null,jt=null,Jt=null,Bt=null,Pt=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],y=null,m=!1,g=null,v=null,T=null,_=null,E=null,w=null,x=null,S=new re(0,0,0),Y=0,b=!1,A=null,B=null,I=null,N=null,C=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,U=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(R)[1]),L=U>=1):R.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),L=U>=2);let V=null,K={},O=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),k=new Ke().fromArray(O),W=new Ke().fromArray(Z);function z(st,yt,vt,zt){let Ot=new Uint8Array(4),jt=i.createTexture();i.bindTexture(st,jt),i.texParameteri(st,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(st,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<vt;Jt++)st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,zt,0,i.RGBA,i.UNSIGNED_BYTE,Ot):i.texImage2D(yt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ot);return jt}let it={};it[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),rt(i.DEPTH_TEST),o.setFunc(Qr),et(!1),nt(Du),rt(i.CULL_FACE),F(yr);function rt(st){h[st]!==!0&&(i.enable(st),h[st]=!0)}function dt(st){h[st]!==!1&&(i.disable(st),h[st]=!1)}function gt(st,yt){return st===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===yt&&f[i.READ_FRAMEBUFFER]===yt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,yt),f[i.DRAW_FRAMEBUFFER]=yt,f[i.READ_FRAMEBUFFER]=yt,!0):f[st]===yt?!1:(i.bindFramebuffer(st,yt),f[st]=yt,!0)}function pt(st){return st===i.FRAMEBUFFER&&(st=i.DRAW_FRAMEBUFFER),f[st]||null}function Mt(st,yt){let vt=d,zt=!1;if(st){vt=p.get(yt),vt===void 0&&(vt=[],p.set(yt,vt));let Ot=st.textures;if(vt.length!==Ot.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let jt=0,Jt=Ot.length;jt<Jt;jt++)vt[jt]=i.COLOR_ATTACHMENT0+jt;vt.length=Ot.length,zt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,zt=!0);zt&&i.drawBuffers(vt)}function ht(st){return y!==st?(i.useProgram(st),y=st,!0):!1}let X={[vr]:i.FUNC_ADD,[Xd]:i.FUNC_SUBTRACT,[qd]:i.FUNC_REVERSE_SUBTRACT};X[Yd]=i.MIN,X[$d]=i.MAX;let G={[Mc]:i.ZERO,[wc]:i.ONE,[Zd]:i.SRC_COLOR,[Ou]:i.SRC_ALPHA,[ep]:i.SRC_ALPHA_SATURATE,[Qd]:i.DST_COLOR,[Kd]:i.DST_ALPHA,[jd]:i.ONE_MINUS_SRC_COLOR,[Fu]:i.ONE_MINUS_SRC_ALPHA,[tp]:i.ONE_MINUS_DST_COLOR,[Jd]:i.ONE_MINUS_DST_ALPHA,[np]:i.CONSTANT_COLOR,[ip]:i.ONE_MINUS_CONSTANT_COLOR,[Ec]:i.CONSTANT_ALPHA,[Tc]:i.ONE_MINUS_CONSTANT_ALPHA};function F(st,yt,vt,zt,Ot,jt,Jt,Bt,Pt,Nt){if(st===yr){m===!0&&(dt(i.BLEND),m=!1);return}if(m===!1&&(rt(i.BLEND),m=!0),st!==Sc){if(st!==g||Nt!==b){if((v!==vr||E!==vr)&&(i.blendEquation(i.FUNC_ADD),v=vr,E=vr),Nt)switch(st){case So:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ls:i.blendFunc(i.ONE,i.ONE);break;case Nu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Te("WebGLState: Invalid blending: ",st);break}else switch(st){case So:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nu:Te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uu:Te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Te("WebGLState: Invalid blending: ",st);break}T=null,_=null,w=null,x=null,S.set(0,0,0),Y=0,g=st,b=Nt}return}Ot=Ot||yt,jt=jt||vt,Jt=Jt||zt,(yt!==v||Ot!==E)&&(i.blendEquationSeparate(X[yt],X[Ot]),v=yt,E=Ot),(vt!==T||zt!==_||jt!==w||Jt!==x)&&(i.blendFuncSeparate(G[vt],G[zt],G[jt],G[Jt]),T=vt,_=zt,w=jt,x=Jt),(Bt.equals(S)===!1||Pt!==Y)&&(i.blendColor(Bt.r,Bt.g,Bt.b,Pt),S.copy(Bt),Y=Pt),g=st,b=!1}function H(st,yt){st.side===we?dt(i.CULL_FACE):rt(i.CULL_FACE);let vt=st.side===qn;yt&&(vt=!vt),et(vt),st.blending===So&&st.transparent===!1?F(yr):F(st.blending,st.blendEquation,st.blendSrc,st.blendDst,st.blendEquationAlpha,st.blendSrcAlpha,st.blendDstAlpha,st.blendColor,st.blendAlpha,st.premultipliedAlpha),o.setFunc(st.depthFunc),o.setTest(st.depthTest),o.setMask(st.depthWrite),r.setMask(st.colorWrite);let zt=st.stencilWrite;l.setTest(zt),zt&&(l.setMask(st.stencilWriteMask),l.setFunc(st.stencilFunc,st.stencilRef,st.stencilFuncMask),l.setOp(st.stencilFail,st.stencilZFail,st.stencilZPass)),mt(st.polygonOffset,st.polygonOffsetFactor,st.polygonOffsetUnits),st.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(st){A!==st&&(st?i.frontFace(i.CW):i.frontFace(i.CCW),A=st)}function nt(st){st!==Gd?(rt(i.CULL_FACE),st!==B&&(st===Du?i.cullFace(i.BACK):st===Vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),B=st}function tt(st){st!==I&&(L&&i.lineWidth(st),I=st)}function mt(st,yt,vt){st?(rt(i.POLYGON_OFFSET_FILL),(N!==yt||C!==vt)&&(N=yt,C=vt,o.getReversed()&&(yt=-yt,vt=-vt),i.polygonOffset(yt,vt))):dt(i.POLYGON_OFFSET_FILL)}function Tt(st){st?rt(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function ft(st){st===void 0&&(st=i.TEXTURE0+D-1),V!==st&&(i.activeTexture(st),V=st)}function j(st,yt,vt){vt===void 0&&(V===null?vt=i.TEXTURE0+D-1:vt=V);let zt=K[vt];zt===void 0&&(zt={type:void 0,texture:void 0},K[vt]=zt),(zt.type!==st||zt.texture!==yt)&&(V!==vt&&(i.activeTexture(vt),V=vt),i.bindTexture(st,yt||it[st]),zt.type=st,zt.texture=yt)}function Lt(){let st=K[V];st!==void 0&&st.type!==void 0&&(i.bindTexture(st.type,null),st.type=void 0,st.texture=void 0)}function Ft(){try{i.compressedTexImage2D(...arguments)}catch(st){Te("WebGLState:",st)}}function qt(){try{i.compressedTexImage3D(...arguments)}catch(st){Te("WebGLState:",st)}}function Gt(){try{i.texSubImage2D(...arguments)}catch(st){Te("WebGLState:",st)}}function ee(){try{i.texSubImage3D(...arguments)}catch(st){Te("WebGLState:",st)}}function Qt(){try{i.compressedTexSubImage2D(...arguments)}catch(st){Te("WebGLState:",st)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(st){Te("WebGLState:",st)}}function P(){try{i.texStorage2D(...arguments)}catch(st){Te("WebGLState:",st)}}function M(){try{i.texStorage3D(...arguments)}catch(st){Te("WebGLState:",st)}}function at(){try{i.texImage2D(...arguments)}catch(st){Te("WebGLState:",st)}}function Q(){try{i.texImage3D(...arguments)}catch(st){Te("WebGLState:",st)}}function $(st){return u[st]!==void 0?u[st]:i.getParameter(st)}function ct(st,yt){u[st]!==yt&&(i.pixelStorei(st,yt),u[st]=yt)}function _t(st){k.equals(st)===!1&&(i.scissor(st.x,st.y,st.z,st.w),k.copy(st))}function ot(st){W.equals(st)===!1&&(i.viewport(st.x,st.y,st.z,st.w),W.copy(st))}function ut(st,yt){let vt=c.get(yt);vt===void 0&&(vt=new WeakMap,c.set(yt,vt));let zt=vt.get(st);zt===void 0&&(zt=i.getUniformBlockIndex(yt,st.name),i.uniformBlockBinding(yt,zt,zt),vt.set(st,zt))}function Et(st,yt,vt){let Ot=c.get(yt).get(st);a[Ot]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ot,vt),a[Ot]=vt)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,K={},f={},a={},p=new WeakMap,d=[],y=null,m=!1,g=null,v=null,T=null,_=null,E=null,w=null,x=null,S=new re(0,0,0),Y=0,b=!1,A=null,B=null,I=null,N=null,C=null,k.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:rt,disable:dt,bindFramebuffer:gt,getBoundFramebuffer:pt,drawBuffers:Mt,useProgram:ht,setBlending:F,setMaterial:H,setFlipSided:et,setCullFace:nt,setLineWidth:tt,setPolygonOffset:mt,setScissorTest:Tt,activeTexture:ft,bindTexture:j,unbindTexture:Lt,compressedTexImage2D:Ft,compressedTexImage3D:qt,texImage2D:at,texImage3D:Q,pixelStorei:ct,getParameter:$,updateUBOMapping:ut,uniformBlockBinding:Et,texStorage2D:P,texStorage3D:M,texSubImage2D:Gt,texSubImage3D:ee,compressedTexSubImage2D:Qt,compressedTexSubImage3D:he,scissor:_t,viewport:ot,reset:kt}}function x2(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,y=new FinalizationRegistry(P=>d.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,M){return m?new OffscreenCanvas(P,M):eo("canvas")}function v(P,M,at){let Q=1,$=he(P);if(($.width>at||$.height>at)&&(Q=at/Math.max($.width,$.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ct=Math.floor(Q*$.width),_t=Math.floor(Q*$.height);f===void 0&&(f=g(ct,_t));let ot=M?g(ct,_t):f;return ot.width=ct,ot.height=_t,ot.getContext("2d").drawImage(P,0,0,ct,_t),Ae("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ct+"x"+_t+")."),ot}else return"data"in P&&Ae("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),P;return P}function T(P){return P.type===hi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function _(P){i.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(P,M,at,Q,$,ct=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _t;Q&&(_t=t.get("EXT_texture_norm16"),_t||Ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=M;if(M===i.RED&&(at===i.FLOAT&&(ot=i.R32F),at===i.HALF_FLOAT&&(ot=i.R16F),at===i.UNSIGNED_BYTE&&(ot=i.R8),at===i.UNSIGNED_SHORT&&_t&&(ot=_t.R16_EXT),at===i.SHORT&&_t&&(ot=_t.R16_SNORM_EXT)),M===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(ot=i.R8UI),at===i.UNSIGNED_SHORT&&(ot=i.R16UI),at===i.UNSIGNED_INT&&(ot=i.R32UI),at===i.BYTE&&(ot=i.R8I),at===i.SHORT&&(ot=i.R16I),at===i.INT&&(ot=i.R32I)),M===i.RG&&(at===i.FLOAT&&(ot=i.RG32F),at===i.HALF_FLOAT&&(ot=i.RG16F),at===i.UNSIGNED_BYTE&&(ot=i.RG8),at===i.UNSIGNED_SHORT&&_t&&(ot=_t.RG16_EXT),at===i.SHORT&&_t&&(ot=_t.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(ot=i.RG8UI),at===i.UNSIGNED_SHORT&&(ot=i.RG16UI),at===i.UNSIGNED_INT&&(ot=i.RG32UI),at===i.BYTE&&(ot=i.RG8I),at===i.SHORT&&(ot=i.RG16I),at===i.INT&&(ot=i.RG32I)),M===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),at===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),at===i.UNSIGNED_INT&&(ot=i.RGB32UI),at===i.BYTE&&(ot=i.RGB8I),at===i.SHORT&&(ot=i.RGB16I),at===i.INT&&(ot=i.RGB32I)),M===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),at===i.UNSIGNED_INT&&(ot=i.RGBA32UI),at===i.BYTE&&(ot=i.RGBA8I),at===i.SHORT&&(ot=i.RGBA16I),at===i.INT&&(ot=i.RGBA32I)),M===i.RGB&&(at===i.UNSIGNED_SHORT&&_t&&(ot=_t.RGB16_EXT),at===i.SHORT&&_t&&(ot=_t.RGB16_SNORM_EXT),at===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),at===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),M===i.RGBA){let ut=ct?na:Xe.getTransfer($);at===i.FLOAT&&(ot=i.RGBA32F),at===i.HALF_FLOAT&&(ot=i.RGBA16F),at===i.UNSIGNED_BYTE&&(ot=ut===en?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT&&_t&&(ot=_t.RGBA16_EXT),at===i.SHORT&&_t&&(ot=_t.RGBA16_SNORM_EXT),at===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function x(P,M){let at;return P?M===null||M===Yi||M===Sr?at=i.DEPTH24_STENCIL8:M===hi?at=i.DEPTH32F_STENCIL8:M===Mo&&(at=i.DEPTH24_STENCIL8,Ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Yi||M===Sr?at=i.DEPTH_COMPONENT24:M===hi?at=i.DEPTH_COMPONENT32F:M===Mo&&(at=i.DEPTH_COMPONENT16),at}function S(P,M){return T(P)===!0||P.isFramebufferTexture&&P.minFilter!==yn&&P.minFilter!==vn?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function Y(P){let M=new WeakRef(P);n.get(P).__ref=M,d.add(M),y.register(P,M,M)}function b(P){let M=n.get(P).__ref;M!==void 0&&(d.delete(M),y.unregister(M))}function A(P){I(P.target)}function B(P){N(P.target)}function I(P){P.removeEventListener("dispose",A),b(P),D(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function N(P){P.removeEventListener("dispose",B),b(P),U(P)}function C(){for(let P of d){let M=P.deref();M!==void 0&&(M.isRenderTarget===!0?N(M):I(M))}d.clear(),u.clear()}function D(P){let M=n.get(P);if(M.__webglInit===void 0)return;let at=P.source,Q=p.get(at);if(Q){let $=Q[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&L(P),Object.keys(Q).length===0&&p.delete(at)}n.remove(P)}function L(P){let M=n.get(P);i.deleteTexture(M.__webglTexture);let at=P.source,Q=p.get(at);delete Q[M.__cacheKey],o.memory.textures--}function U(P){let M=n.get(P);M.__depthDisposeCallback&&M.__depthDisposeCallback();let at=P.depthTexture;if(at&&at.renderTarget===P&&I(at),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let ct=0;ct<M.__webglFramebuffer[$].length;ct++)i.deleteFramebuffer(M.__webglFramebuffer[$][ct]);else i.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)i.deleteFramebuffer(M.__webglFramebuffer[$]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Q=P.textures;for(let $=0,ct=Q.length;$<ct;$++){let _t=n.get(Q[$]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),o.memory.textures--),n.remove(Q[$])}n.remove(P)}let R=0;function V(){R=0}function K(){return R}function O(P){R=P}function Z(){let P=R;return P>=s.maxTextures&&Ae("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function k(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function W(P,M){let at=n.get(P);if(P.isVideoTexture&&ee(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&at.__version!==P.version){let Q=P.image;if(Q===null)Ae("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Ae("WebGLRenderer: Texture marked for update but image is incomplete");else{F(at,P,M);return}}else P.isExternalTexture&&(at.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+M)}function z(P,M){let at=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&at.__version!==P.version){F(at,P,M);return}else P.isExternalTexture&&(at.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+M)}function it(P,M){let at=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&at.__version!==P.version){F(at,P,M);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+M)}function rt(P,M){let at=n.get(P);if(P.version>0&&at.__version!==P.version){H(at,P,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+M)}let dt={[Tn]:i.REPEAT,[is]:i.CLAMP_TO_EDGE,[Zl]:i.MIRRORED_REPEAT},gt={[yn]:i.NEAREST,[Ac]:i.NEAREST_MIPMAP_NEAREST,[Yu]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[op]:i.LINEAR_MIPMAP_NEAREST,[br]:i.LINEAR_MIPMAP_LINEAR},pt={[hp]:i.NEVER,[nf]:i.ALWAYS,[up]:i.LESS,[tf]:i.LEQUAL,[fp]:i.EQUAL,[ef]:i.GEQUAL,[dp]:i.GREATER,[pp]:i.NOTEQUAL};function Mt(P,M){let at=M.magFilter,Q=M.minFilter;if(M.type===hi&&M.format!==os&&M.format!==hs&&t.has("OES_texture_float_linear")===!1&&((at!==yn||Q!==yn&&Q!==Ac)&&ss("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),at=yn,Q=Q!==yn&&Q!==vn&&M.mipmaps.length>0?Ac:yn),i.texParameteri(P,i.TEXTURE_WRAP_S,dt[M.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,dt[M.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,dt[M.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,gt[at]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,gt[Q]),M.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,pt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===yn||M.minFilter!==Yu&&M.minFilter!==br||M.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ht(P,M){let at=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",A),Y(M));let Q=M.source,$=p.get(Q);$===void 0&&($={},p.set(Q,$));let ct=k(M);if(ct!==P.__cacheKey){$[ct]===void 0&&($[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,at=!0),$[ct].usedTimes++;let _t=$[P.__cacheKey];_t!==void 0&&($[P.__cacheKey].usedTimes--,_t.usedTimes===0&&L(M)),P.__cacheKey=ct,P.__webglTexture=$[ct].texture}return at}function X(P,M,at){return Math.floor(Math.floor(P/at)/M)}function G(P,M,at,Q){let ct=P.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,at,Q,M.data);else{ct.sort((kt,st)=>kt.start-st.start);let _t=0;for(let kt=1;kt<ct.length;kt++){let st=ct[_t],yt=ct[kt],vt=st.start+st.count,zt=X(yt.start,M.width,4),Ot=X(st.start,M.width,4);yt.start<=vt+1&&zt===Ot&&X(yt.start+yt.count-1,M.width,4)===zt?st.count=Math.max(st.count,yt.start+yt.count-st.start):(++_t,ct[_t]=yt)}ct.length=_t+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),ut=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let kt=0,st=ct.length;kt<st;kt++){let yt=ct[kt],vt=Math.floor(yt.start/4),zt=Math.ceil(yt.count/4),Ot=vt%M.width,jt=Math.floor(vt/M.width),Jt=zt,Bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,jt),e.texSubImage2D(i.TEXTURE_2D,0,Ot,jt,Jt,Bt,at,Q,M.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function F(P,M,at){let Q=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=i.TEXTURE_3D);let $=ht(P,M),ct=M.source;e.bindTexture(Q,P.__webglTexture,i.TEXTURE0+at);let _t=n.get(ct);if(ct.version!==_t.__version||$===!0){if(e.activeTexture(i.TEXTURE0+at),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Bt=Xe.getPrimaries(Xe.workingColorSpace),Pt=M.colorSpace===Ps?null:Xe.getPrimaries(M.colorSpace),Nt=M.colorSpace===Ps||Bt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ut=v(M.image,!1,s.maxTextureSize);ut=Qt(M,ut);let Et=r.convert(M.format,M.colorSpace),kt=r.convert(M.type),st=w(M.internalFormat,Et,kt,M.normalized,M.colorSpace,M.isVideoTexture);Mt(Q,M);let yt,vt=M.mipmaps,zt=M.isVideoTexture!==!0,Ot=_t.__version===void 0||$===!0,jt=ct.dataReady,Jt=S(M,ut);if(M.isDepthTexture)st=x(M.format===hs,M.type),Ot&&(zt?e.texStorage2D(i.TEXTURE_2D,1,st,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,st,ut.width,ut.height,0,Et,kt,null));else if(M.isDataTexture)if(vt.length>0){zt&&Ot&&e.texStorage2D(i.TEXTURE_2D,Jt,st,vt[0].width,vt[0].height);for(let Bt=0,Pt=vt.length;Bt<Pt;Bt++)yt=vt[Bt],zt?jt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,yt.width,yt.height,Et,kt,yt.data):e.texImage2D(i.TEXTURE_2D,Bt,st,yt.width,yt.height,0,Et,kt,yt.data);M.generateMipmaps=!1}else zt?(Ot&&e.texStorage2D(i.TEXTURE_2D,Jt,st,ut.width,ut.height),jt&&G(M,ut,Et,kt)):e.texImage2D(i.TEXTURE_2D,0,st,ut.width,ut.height,0,Et,kt,ut.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){zt&&Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,st,vt[0].width,vt[0].height,ut.depth);for(let Bt=0,Pt=vt.length;Bt<Pt;Bt++)if(yt=vt[Bt],M.format!==Zi)if(Et!==null)if(zt){if(jt)if(M.layerUpdates.size>0){let Nt=df(yt.width,yt.height,M.format,M.type);for(let Wt of M.layerUpdates){let $t=yt.data.subarray(Wt*Nt/yt.data.BYTES_PER_ELEMENT,(Wt+1)*Nt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,Wt,yt.width,yt.height,1,Et,$t)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,yt.width,yt.height,ut.depth,Et,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Bt,st,yt.width,yt.height,ut.depth,0,yt.data,0,0);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?jt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,yt.width,yt.height,ut.depth,Et,kt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Bt,st,yt.width,yt.height,ut.depth,0,Et,kt,yt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{zt&&Ot&&e.texStorage2D(i.TEXTURE_2D,Jt,st,vt[0].width,vt[0].height);for(let Bt=0,Pt=vt.length;Bt<Pt;Bt++)yt=vt[Bt],M.format!==Zi?Et!==null?zt?jt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Bt,0,0,yt.width,yt.height,Et,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Bt,st,yt.width,yt.height,0,yt.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?jt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,yt.width,yt.height,Et,kt,yt.data):e.texImage2D(i.TEXTURE_2D,Bt,st,yt.width,yt.height,0,Et,kt,yt.data)}else if(M.isDataArrayTexture)if(zt){if(Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,st,ut.width,ut.height,ut.depth),jt)if(M.layerUpdates.size>0){let Bt=df(ut.width,ut.height,M.format,M.type);for(let Pt of M.layerUpdates){let Nt=ut.data.subarray(Pt*Bt/ut.data.BYTES_PER_ELEMENT,(Pt+1)*Bt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,ut.width,ut.height,1,Et,kt,Nt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Et,kt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,ut.width,ut.height,ut.depth,0,Et,kt,ut.data);else if(M.isData3DTexture)zt?(Ot&&e.texStorage3D(i.TEXTURE_3D,Jt,st,ut.width,ut.height,ut.depth),jt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Et,kt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,st,ut.width,ut.height,ut.depth,0,Et,kt,ut.data);else if(M.isFramebufferTexture){if(Ot)if(zt)e.texStorage2D(i.TEXTURE_2D,Jt,st,ut.width,ut.height);else{let Bt=ut.width,Pt=ut.height;for(let Nt=0;Nt<Jt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,st,Bt,Pt,0,Et,kt,null),Bt>>=1,Pt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Bt=i.canvas;if(Bt.getAttribute("content")!=="drawable"&&Bt.setAttribute("content","drawable"),ut.hasAttribute("drawable")||ut.setAttribute("drawable",""),ut.parentNode!==Bt){Bt.appendChild(ut),u.add(M),Bt.onpaint=$t=>{let de=$t.changedElements;for(let Kt of u)de.includes(Kt.image)&&(Kt.needsUpdate=!0)},Bt.requestPaint();return}let Pt;try{Pt=Bt.getElementImageDefaultSize(ut)}catch($t){if($t.name!=="InvalidStateError")throw $t;Bt.requestPaint();return}let Nt=Math.ceil(Pt.width),Wt=Math.ceil(Pt.height);if(Nt===0||Wt===0)return;(Ot||P.__width!==Nt||P.__height!==Wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,Wt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Nt,P.__height=Wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ut,{width:Nt,height:Wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(zt&&Ot){let Bt=he(vt[0]);e.texStorage2D(i.TEXTURE_2D,Jt,st,Bt.width,Bt.height)}for(let Bt=0,Pt=vt.length;Bt<Pt;Bt++)yt=vt[Bt],zt?jt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,Et,kt,yt):e.texImage2D(i.TEXTURE_2D,Bt,st,Et,kt,yt);M.generateMipmaps=!1}else if(zt){if(Ot){let Bt=he(ut);e.texStorage2D(i.TEXTURE_2D,Jt,st,Bt.width,Bt.height)}jt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,kt,ut)}else e.texImage2D(i.TEXTURE_2D,0,st,Et,kt,ut);T(M)&&M.mipmapsAutoUpdate===!0&&_(Q),_t.__version=ct.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function H(P,M,at){if(M.image.length!==6)return;let Q=ht(P,M),$=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+at);let ct=n.get($);if($.version!==ct.__version||Q===!0){e.activeTexture(i.TEXTURE0+at);let _t=Xe.getPrimaries(Xe.workingColorSpace),ot=M.colorSpace===Ps?null:Xe.getPrimaries(M.colorSpace),ut=M.colorSpace===Ps||_t===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Et=M.isCompressedTexture||M.image[0].isCompressedTexture,kt=M.image[0]&&M.image[0].isDataTexture,st=[];for(let Wt=0;Wt<6;Wt++)!Et&&!kt?st[Wt]=v(M.image[Wt],!0,s.maxCubemapSize):st[Wt]=kt?M.image[Wt].image:M.image[Wt],st[Wt]=Qt(M,st[Wt]);let yt=st[0],vt=r.convert(M.format,M.colorSpace),zt=r.convert(M.type),Ot=w(M.internalFormat,vt,zt,M.normalized,M.colorSpace),jt=M.isVideoTexture!==!0,Jt=ct.__version===void 0||Q===!0,Bt=$.dataReady,Pt=S(M,yt);Mt(i.TEXTURE_CUBE_MAP,M);let Nt;if(M.isDepthTexture){if(Ot=x(M.format===hs,M.type),Jt)if(jt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ot,yt.width,yt.height);else for(let Wt=0;Wt<6;Wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ot,yt.width,yt.height,0,vt,zt,null)}else if(Et){jt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Ot,yt.width,yt.height);for(let Wt=0;Wt<6;Wt++){Nt=st[Wt].mipmaps;for(let $t=0;$t<Nt.length;$t++){let de=Nt[$t];M.format!==Zi?vt!==null?jt?Bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,$t,0,0,de.width,de.height,vt,de.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,$t,Ot,de.width,de.height,0,de.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,$t,0,0,de.width,de.height,vt,zt,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,$t,Ot,de.width,de.height,0,vt,zt,de.data)}}}else{if(Nt=M.mipmaps,jt&&Jt){Nt.length>0&&Pt++;let Wt=he(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Ot,Wt.width,Wt.height)}for(let Wt=0;Wt<6;Wt++)if(kt){jt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,st[Wt].width,st[Wt].height,vt,zt,st[Wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ot,st[Wt].width,st[Wt].height,0,vt,zt,st[Wt].data);for(let $t=0;$t<Nt.length;$t++){let Kt=Nt[$t].image[Wt].image;jt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,$t+1,0,0,Kt.width,Kt.height,vt,zt,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,$t+1,Ot,Kt.width,Kt.height,0,vt,zt,Kt.data)}}else{jt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,vt,zt,st[Wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ot,vt,zt,st[Wt]);for(let $t=0;$t<Nt.length;$t++){let de=Nt[$t];jt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,$t+1,0,0,vt,zt,de.image[Wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,$t+1,Ot,vt,zt,de.image[Wt])}}}T(M)&&M.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ct.__version=$.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function et(P,M,at,Q,$,ct){let _t=r.convert(at.format,at.colorSpace),ot=r.convert(at.type),ut=w(at.internalFormat,_t,ot,at.normalized,at.colorSpace),Et=n.get(M),kt=n.get(at);if(kt.__renderTarget=M,!Et.__hasExternalTextures){let st=Math.max(1,M.width>>ct),yt=Math.max(1,M.height>>ct);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,ct,ut,st,yt,M.depth,0,_t,ot,null):e.texImage2D($,ct,ut,st,yt,0,_t,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Gt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,$,kt.__webglTexture,0,qt(M)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,$,kt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(P,M,at){if(i.bindRenderbuffer(i.RENDERBUFFER,P),M.depthBuffer){let Q=M.depthTexture,$=Q&&Q.isDepthTexture?Q.type:null,ct=x(M.stencilBuffer,$),_t=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Gt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(M),ct,M.width,M.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(M),ct,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ct,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,P)}else{let Q=M.textures;for(let $=0;$<Q.length;$++){let ct=Q[$],_t=r.convert(ct.format,ct.colorSpace),ot=r.convert(ct.type),ut=w(ct.internalFormat,_t,ot,ct.normalized,ct.colorSpace);Gt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(M),ut,M.width,M.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(M),ut,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ut,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tt(P,M,at){let Q=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(M.depthTexture);$.__renderTarget=M;let ct=Q?M.depthTexture.image[0]:M.depthTexture.image;(!$.__webglTexture||ct.width!==M.width||ct.height!==M.height)&&(ct.width=M.width,ct.height=M.height,M.depthTexture.needsUpdate=!0),Q?rt(M.depthTexture,0):W(M.depthTexture,0);let _t=$.__webglTexture,ot=qt(M),ut=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+at:i.TEXTURE_2D,Et=M.depthTexture.format===hs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===os)Gt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,ut,_t,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Et,ut,_t,0);else if(M.depthTexture.format===hs)Gt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,ut,_t,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Et,ut,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(P){let M=n.get(P),at=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let Q=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){let $=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",$)};Q.addEventListener("dispose",$),M.__depthDisposeCallback=$}M.__boundDepthTexture=Q}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(at)for(let Q=0;Q<6;Q++)tt(M.__webglFramebuffer[Q],P,Q);else P.texture.mipmaps.length>0?tt(M.__webglFramebuffer[0],P,0):tt(M.__webglFramebuffer,P,0);else if(at){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=i.createRenderbuffer(),nt(M.__webglDepthbuffer[Q],P,!1);else{let $=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ct)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),nt(M.__webglDepthbuffer,P,!1);else{let $=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(P,M,at){let Q=n.get(P);M!==void 0&&et(Q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&mt(P)}function ft(P){let M=P.texture,at=n.get(P),Q=n.get(M);P.addEventListener("dispose",B),Y(P);let $=P.textures,ct=P.isWebGLCubeRenderTarget===!0,_t=$.length>1;if(_t||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=M.version,o.memory.textures++),ct){at.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(M.mipmaps.length>0){at.__webglFramebuffer[ot]=[];for(let ut=0;ut<M.mipmaps.length;ut++)at.__webglFramebuffer[ot][ut]=i.createFramebuffer()}else at.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(M.mipmaps.length>0){at.__webglFramebuffer=[];for(let ot=0;ot<M.mipmaps.length;ot++)at.__webglFramebuffer[ot]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(_t)for(let ot=0,ut=$.length;ot<ut;ot++){let Et=n.get($[ot]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Gt(P)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let ot=0;ot<$.length;ot++){let ut=$[ot];at.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[ot]);let Et=r.convert(ut.format,ut.colorSpace),kt=r.convert(ut.type),st=w(ut.internalFormat,Et,kt,ut.normalized,ut.colorSpace,P.isXRRenderTarget===!0),yt=qt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,st,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,at.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(at.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,M);for(let ot=0;ot<6;ot++)if(M.mipmaps.length>0)for(let ut=0;ut<M.mipmaps.length;ut++)et(at.__webglFramebuffer[ot][ut],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ut);else et(at.__webglFramebuffer[ot],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);T(M)?_(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let ot=0,ut=$.length;ot<ut;ot++){let Et=$[ot],kt=n.get(Et),st=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(st=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,kt.__webglTexture),Mt(st,Et),et(at.__webglFramebuffer,P,Et,i.COLOR_ATTACHMENT0+ot,st,0),T(Et)&&_(st)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ot=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,Q.__webglTexture),Mt(ot,M),M.mipmaps.length>0)for(let ut=0;ut<M.mipmaps.length;ut++)et(at.__webglFramebuffer[ut],P,M,i.COLOR_ATTACHMENT0,ot,ut);else et(at.__webglFramebuffer,P,M,i.COLOR_ATTACHMENT0,ot,0);T(M)?_(ot):M.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&mt(P)}function j(P){let M=P.textures;for(let at=0,Q=M.length;at<Q;at++){let $=M[at];if(T($)&&$.mipmapsAutoUpdate===!0){let ct=E(P),_t=n.get($).__webglTexture;e.bindTexture(ct,_t),_(ct),e.unbindTexture()}}}let Lt=[];function Ft(P){if(P.samples>0){if(Gt(P)===!1){let M=P.textures,at=P.width,Q=P.height,$=i.COLOR_BUFFER_BIT,ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(P),ot=M.length>1;if(ot)for(let Et=0;Et<M.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Et=0;Et<M.length;Et++){if(P.resolveDepthBuffer&&(P.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Et]);let kt=n.get(M[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,at,Q,0,0,at,Q,$,i.NEAREST),a===!0&&(Lt.length=0,Lt.push(i.COLOR_ATTACHMENT0+Et),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Lt.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Et=0;Et<M.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Et]);let kt=n.get(M[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&a){let M=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function qt(P){return Math.min(s.maxSamples,P.samples)}function Gt(P){let M=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ee(P){let M=o.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function Qt(P,M){let at=P.colorSpace,Q=P.format,$=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||at!==ea&&at!==Ps&&(Xe.getTransfer(at)===en?(Q!==Zi||$!==xi)&&Ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Te("WebGLTextures: Unsupported texture color space:",at)),M}function he(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=V,this.getTextureUnits=K,this.setTextureUnits=O,this.setTexture2D=W,this.setTexture2DArray=z,this.setTexture3D=it,this.setTextureCube=rt,this.rebindTextures=Tt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=Gt,this.dispose=C}function _2(i,t){function e(n,s=Ps){let r,o=Xe.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===Cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$u)return i.BYTE;if(n===Zu)return i.SHORT;if(n===Mo)return i.UNSIGNED_SHORT;if(n===Rc)return i.INT;if(n===Yi)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===$i)return i.HALF_FLOAT;if(n===Ju)return i.ALPHA;if(n===Qu)return i.RGB;if(n===Zi)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===hs)return i.DEPTH_STENCIL;if(n===Ic)return i.RED;if(n===Lc)return i.RED_INTEGER;if(n===Ks)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Nc)return i.RGBA_INTEGER;if(n===Ia||n===La||n===Da||n===Na)if(o===en)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uc||n===Oc||n===Fc||n===Bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===kc||n===Hc||n===Gc||n===Vc||n===Ua||n===Wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zc||n===kc)return o===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gc)return r.COMPRESSED_R11_EAC;if(n===Vc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ua)return r.COMPRESSED_RG11_EAC;if(n===Wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xc||n===qc||n===Yc||n===$c||n===Zc||n===jc||n===Kc||n===Jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$c)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===th)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ih)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rh||n===oh||n===ah)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rh)return o===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lh||n===ch||n===Oa||n===hh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var y2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v2=`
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

}`,Mf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gi({vertexShader:y2,fragmentShader:v2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wf=class extends Gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,f=null,p=null,d=null,y=typeof XRWebGLBinding<"u",m=new Mf,g={},v=e.getContextAttributes(),T=null,_=null,E=[],w=[],x=new Ut,S=null,Y=null,b=new Qn;b.viewport=new Ke;let A=new Qn;A.viewport=new Ke;let B=[b,A],I=new bc,N=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let W=E[k];return W===void 0&&(W=new oo,E[k]=W),W.getTargetRaySpace()},this.getControllerGrip=function(k){let W=E[k];return W===void 0&&(W=new oo,E[k]=W),W.getGripSpace()},this.getHand=function(k){let W=E[k];return W===void 0&&(W=new oo,E[k]=W),W.getHandSpace()};function D(k){let W=w.indexOf(k.inputSource);if(W===-1)return;let z=E[W];z!==void 0&&(z.update(k.inputSource,k.frame,c||o),z.dispatchEvent({type:k.type,data:k.inputSource}))}function L(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",U);for(let k=0;k<E.length;k++){let W=w[k];W!==null&&(w[k]=null,E[k].disconnect(W))}N=null,C=null,m.reset();for(let k in g)delete g[k];if(t.setRenderTarget(T),p=null,f=null,u=null,s=null,_=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),Y!==null){let k=Y.camera;k.fov=Y.fov,k.zoom=Y.zoom,k.updateProjectionMatrix(),Y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){l=k,n.isPresenting===!0&&Ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",L),s.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,it=null,rt=null;v.depth&&(rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=v.stencil?hs:os,it=v.stencil?Sr:Yi);let dt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Ei(f.textureWidth,f.textureHeight,{format:Zi,type:xi,depthTexture:new Es(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let z={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Ei(p.framebufferWidth,p.framebufferHeight,{format:Zi,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(k){for(let W=0;W<k.removed.length;W++){let z=k.removed[W],it=w.indexOf(z);it>=0&&(w[it]=null,E[it].disconnect(z))}for(let W=0;W<k.added.length;W++){let z=k.added[W],it=w.indexOf(z);if(it===-1){for(let dt=0;dt<E.length;dt++)if(dt>=w.length){w.push(z),it=dt;break}else if(w[dt]===null){w[dt]=z,it=dt;break}if(it===-1)break}let rt=E[it];rt&&rt.connect(z)}}function R(k,W){W===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(W.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let W=k.near,z=k.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(z=m.depthFar)),I.near=A.near=b.near=W,I.far=A.far=b.far=z,(N!==I.near||C!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,C=I.far),I.layers.mask=k.layers.mask|6,b.layers.mask=I.layers.mask&-5,A.layers.mask=I.layers.mask&-3;let it=k.parent,rt=I.cameras;R(I,it);for(let dt=0;dt<rt.length;dt++)R(rt[dt],it);I.projectionMatrix.copy(b.projectionMatrix),I.projectionMatrixInverse.copy(b.projectionMatrixInverse),Y===null&&k.isPerspectiveCamera&&(Y={camera:k,fov:k.fov,zoom:k.zoom}),V(k,I,it)};function V(k,W,z){z===null?k.matrix.copy(W.matrixWorld):(k.matrix.copy(z.matrixWorld),k.matrix.invert(),k.matrix.multiply(W.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(W.projectionMatrix),k.projectionMatrixInverse.copy(W.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=io*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&p===null))return a},this.setFoveation=function(k){a=k,f!==null&&(f.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(k){return g[k]};let K=null;function O(k,W){if(h=W.getViewerPose(c||o),d=W,h!==null){let z=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let it=!1;z.length!==I.cameras.length&&(I.cameras.length=0,it=!0);for(let pt=0;pt<z.length;pt++){let Mt=z[pt],ht=null;if(p!==null)ht=p.getViewport(Mt);else{let G=u.getViewSubImage(f,Mt);ht=G.viewport,pt===0&&(t.setRenderTargetTextures(_,G.colorTexture,G.depthStencilTexture),t.setRenderTarget(_))}let X=B[pt];X===void 0&&(X=new Qn,X.layers.enable(pt),X.viewport=new Ke,B[pt]=X),X.matrix.fromArray(Mt.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(Mt.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(ht.x,ht.y,ht.width,ht.height),pt===0&&(I.matrix.copy(X.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),it===!0&&I.cameras.push(X)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let pt=u.getDepthInformation(z[0]);pt&&pt.isValid&&pt.texture&&m.init(pt,s.renderState)}if(rt&&rt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let pt=0;pt<z.length;pt++){let Mt=z[pt].camera;if(Mt){let ht=g[Mt];ht||(ht=new ha,g[Mt]=ht);let X=u.getCameraImage(Mt);ht.sourceTexture=X}}}}for(let z=0;z<E.length;z++){let it=w[z],rt=E[z];it!==null&&rt!==void 0&&rt.update(it,W,c||o)}K&&K(k,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),d=null}let Z=new Zp;Z.setAnimationLoop(O),this.setAnimationLoop=function(k){K=k},this.dispose=function(){}}},b2=new Ne,rm=new De;rm.set(-1,0,0,0,1,0,0,0,1);function S2(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,hf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,T,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?a(m,g,v,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===qn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===qn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),T=v.envMap,_=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(b2.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function a(m,g,v,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function M2(i,t,e,n){let s={},r={};function o(v,T){let _=T.program;n.uniformBlockBinding(v,_,s[v.id])}function l(v,T){let _=s[v.id];_===void 0&&(d(v),_=a(v),s[v.id]=_,v.addEventListener("dispose",m));let E=T.program;n.updateUBOMapping(v,E);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function a(v){let T=i.createBuffer(),_=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],_=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,x=_.length;w<x;w++){let S=_[w];if(Array.isArray(S))for(let Y=0,b=S.length;Y<b;Y++)h(S[Y],w,Y,E);else h(S,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,T,_,E){if(f(v,T,_,E)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let Y=0;Y<x.length;Y++){let b=x[Y],A=y(b,!0);u(b,v.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,T,_){typeof v=="number"||typeof v=="boolean"?T[_]=v:v.isMatrix3?(T[_]=v.elements[0],T[_+1]=v.elements[1],T[_+2]=v.elements[2],T[_+3]=0,T[_+4]=v.elements[3],T[_+5]=v.elements[4],T[_+6]=v.elements[5],T[_+7]=0,T[_+8]=v.elements[6],T[_+9]=v.elements[7],T[_+10]=v.elements[8],T[_+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-_),_):v.toArray(T,_)}function f(v,T,_,E){let w=v.value,x=T+"_"+_;if(Array.isArray(w)){E[x]===void 0&&(E[x]=[]);let S=E[x],Y=!1;for(let b=0;b<w.length;b++)p(w[b],S,b)===!0&&(Y=!0);return Y}return p(w,E,x)}function p(v,T,_){if(T[_]===void 0)return typeof v=="number"||typeof v=="boolean"?T[_]=v:ArrayBuffer.isView(v)?T[_]=v.slice():T[_]=v.clone(),!0;{let E=T[_];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return T[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function d(v){let T=v.uniforms,_=0,E=16;for(let x=0,S=T.length;x<S;x++){let Y=Array.isArray(T[x])?T[x]:[T[x]];for(let b=0,A=Y.length;b<A;b++){let B=Y[b],I=Array.isArray(B.value)?B.value:[B.value],N=Array.isArray(T[x])||Array.isArray(B.value),C=_;for(let L=0,U=I.length;L<U;L++){let R=I[L],V=y(R,N),K=_%E,O=K%V.boundary,Z=K+O;_+=O,Z!==0&&E-Z<V.storage&&(_+=E-Z),L===0&&(C=_),_+=V.storage}let D=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new D((_-C)/Float32Array.BYTES_PER_ELEMENT),B.__offset=C}}let w=_%E;return w>0&&(_+=E-w),v.__size=_,v.__cache={},this}function y(v,T){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ae("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let T=v.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:l,dispose:g}}var w2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),us=null;function E2(){return us===null&&(us=new ci(w2,16,16,Ks,$i),us.name="DFG_LUT",us.minFilter=vn,us.magFilter=vn,us.wrapS=is,us.wrapT=is,us.generateMipmaps=!1,us.needsUpdate=!0),us}var _h=class{constructor(t={}){let{canvas:e=mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=xi}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let y=p,m=new Set([Nc,Dc,Lc]),g=new Set([xi,Yi,Mo,Sr,Cc,Pc]),v=new Uint32Array(4),T=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,x=[],S=[],Y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1,B=null,I=null,N=null,C=null;this._outputColorSpace=fe;let D=0,L=0,U=null,R=-1,V=null,K=new Ke,O=new Ke,Z=null,k=new re(0),W=0,z=e.width,it=e.height,rt=1,dt=null,gt=null,pt=new Ke(0,0,z,it),Mt=new Ke(0,0,z,it),ht=!1,X=new Hs,G=new tc,F=!1,H=!1,et=new Ne,nt=new lt,tt=new Ke,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function ft(){return U===null?rt:1}let j=n;function Lt(q,St){return e.getContext(q,St)}let Ft,qt,Gt,ee,Qt,he,P,M,at,Q,$,ct,_t,ot,ut,Et,kt,st,yt,vt,zt,Ot,jt;try{let q={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),j===null){let St="webgl2";if(j=Lt(St,q),j===null)throw Lt(St)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(q){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),Te("WebGLRenderer: "+q.message),q}function Jt(){Ft=new Oy(j),Ft.init(),zt=new _2(j,Ft),qt=new Ey(j,Ft,t,zt),Gt=new g2(j,Ft),qt.reversedDepthBuffer&&f&&Gt.buffers.depth.setReversed(!0),I=j.createFramebuffer(),N=j.createFramebuffer(),C=j.createFramebuffer(),ee=new zy(j),Qt=new n2,he=new x2(j,Ft,Gt,Qt,qt,zt,ee),P=new Uy(b),M=new Bx(j),Ot=new My(j,M),at=new Fy(j,M,ee,Ot),Q=new Hy(j,at,M,Ot,ee),st=new ky(j,qt,he),ut=new Ty(Qt),$=new e2(b,P,Ft,qt,Ot,ut),ct=new S2(b,Qt),_t=new s2,ot=new h2(Ft),kt=new Sy(b,P,Gt,Q,d,a),Et=new m2(b,Q,qt),jt=new M2(j,ee,qt,Gt),yt=new wy(j,Ft,ee),vt=new By(j,Ft,ee),ee.programs=$.programs,b.capabilities=qt,b.extensions=Ft,b.properties=Qt,b.renderLists=_t,b.shadowMap=Et,b.state=Gt,b.info=ee}y!==xi&&(Y=new Vy(y,e.width,e.height,l,s,r));let Bt=new wf(b,j);this.xr=Bt,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let q=Ft.get("WEBGL_lose_context");q&&q.loseContext()},this.forceContextRestore=function(){let q=Ft.get("WEBGL_lose_context");q&&q.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(q){q===void 0||q===rt||(rt=q,this.setSize(z,it,!1))},this.getSize=function(q){return q.set(z,it)},this.setSize=function(q,St,Vt=!0){if(Bt.isPresenting){Ae("WebGLRenderer: Can't change size while VR device is presenting.");return}z=q,it=St,e.width=Math.floor(q*rt),e.height=Math.floor(St*rt),Vt===!0&&(e.style.width=q+"px",e.style.height=St+"px"),Y!==null&&Y.setSize(e.width,e.height),this.setViewport(0,0,q,St)},this.getDrawingBufferSize=function(q){return q.set(z*rt,it*rt).floor()},this.setDrawingBufferSize=function(q,St,Vt){z=q,it=St,rt=Vt,e.width=Math.floor(q*Vt),e.height=Math.floor(St*Vt),Y!==null&&Y.setSize(e.width,e.height),this.setViewport(0,0,q,St)},this.setEffects=function(q){if(y===xi){Te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(q){for(let St=0;St<q.length;St++)if(q[St].isOutputPass===!0){Ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Y.setEffects(q||[])},this.getCurrentViewport=function(q){return q.copy(K)},this.getViewport=function(q){return q.copy(pt)},this.setViewport=function(q,St,Vt,It){q.isVector4?pt.set(q.x,q.y,q.z,q.w):pt.set(q,St,Vt,It),Gt.viewport(K.copy(pt).multiplyScalar(ft()).round())},this.getScissor=function(q){return q.copy(Mt)},this.setScissor=function(q,St,Vt,It){q.isVector4?Mt.set(q.x,q.y,q.z,q.w):Mt.set(q,St,Vt,It),Gt.scissor(O.copy(Mt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(q){Gt.setScissorTest(ht=q)},this.setOpaqueSort=function(q){dt=q},this.setTransparentSort=function(q){gt=q},this.getClearColor=function(q){return q.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(q=!0,St=!0,Vt=!0){let It=0;if(q){let Dt=!1;if(U!==null){let ie=U.texture.format;Dt=m.has(ie)}if(Dt){let ie=U.texture.type,pe=g.has(ie),ne=kt.getClearColor(),se=kt.getClearAlpha(),_e=ne.r,Re=ne.g,He=ne.b;pe?(v[0]=_e,v[1]=Re,v[2]=He,v[3]=se,j.clearBufferuiv(j.COLOR,0,v)):(T[0]=_e,T[1]=Re,T[2]=He,T[3]=se,j.clearBufferiv(j.COLOR,0,T))}else It|=j.COLOR_BUFFER_BIT}St&&(It|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Vt&&(It|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),It!==0&&j.clear(It)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(q){q.setRenderer(this),B=q},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),Y!==null&&Y.dispose(),kt.dispose(),_t.dispose(),ot.dispose(),he.dispose(),Qt.dispose(),P.dispose(),Q.dispose(),at.dispose(),Ot.dispose(),jt.dispose(),$.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",ri),Bt.removeEventListener("sessionend",Do),ts.stop()};function Pt(q){q.preventDefault(),ia("WebGLRenderer: Context Lost."),A=!0}function Nt(){ia("WebGLRenderer: Context Restored."),A=!1;let q=ee.autoReset,St=Et.enabled,Vt=Et.autoUpdate,It=Et.needsUpdate,Dt=Et.type;Jt(),ee.autoReset=q,Et.enabled=St,Et.autoUpdate=Vt,Et.needsUpdate=It,Et.type=Dt}function Wt(q){Te("WebGLRenderer: A WebGL context could not be created. Reason: ",q.statusMessage)}function $t(q){let St=q.target;St.removeEventListener("dispose",$t),de(St)}function de(q){Kt(q),Qt.remove(q)}function Kt(q){let St=Qt.get(q).programs;St!==void 0&&(St.forEach(function(Vt){$.releaseProgram(Vt)}),(q.isShaderMaterial||q.isNodeMaterial)&&$.releaseShaderCache(q))}this.renderBufferDirect=function(q,St,Vt,It,Dt,ie){St===null&&(St=mt);let pe=Dt.isMesh&&Dt.matrixWorld.determinantAffine()<0,ne=Xh(q,St,Vt,It,Dt);Gt.setMaterial(It,pe);let se=Vt.index,_e=1;if(It.wireframe===!0){if(se=at.getWireframeAttribute(Vt),se===void 0)return;_e=2}let Re=Vt.drawRange,He=Vt.attributes.position,ge=Re.start*_e,Be=(Re.start+Re.count)*_e;ie!==null&&(ge=Math.max(ge,ie.start*_e),Be=Math.min(Be,(ie.start+ie.count)*_e)),se!==null?(ge=Math.max(ge,0),Be=Math.min(Be,se.count)):He!=null&&(ge=Math.max(ge,0),Be=Math.min(Be,He.count));let hn=Be-ge;if(hn<0||hn===1/0)return;Ot.setup(Dt,It,ne,Vt,se);let sn,rn=yt;if(se!==null&&(sn=M.get(se),rn=vt,rn.setIndex(sn)),Dt.isMesh)It.wireframe===!0?(Gt.setLineWidth(It.wireframeLinewidth*ft()),rn.setMode(j.LINES)):rn.setMode(j.TRIANGLES);else if(Dt.isLine){let Hn=It.linewidth;Hn===void 0&&(Hn=1),Gt.setLineWidth(Hn*ft()),Dt.isLineSegments?rn.setMode(j.LINES):Dt.isLineLoop?rn.setMode(j.LINE_LOOP):rn.setMode(j.LINE_STRIP)}else Dt.isPoints?rn.setMode(j.POINTS):Dt.isSprite&&rn.setMode(j.TRIANGLES);if(Dt.isBatchedMesh)if(Ft.get("WEBGL_multi_draw"))rn.renderMultiDraw(Dt._multiDrawStarts,Dt._multiDrawCounts,Dt._multiDrawCount);else{let Hn=Dt._multiDrawStarts,xe=Dt._multiDrawCounts,Wn=Dt._multiDrawCount,qe=se?M.get(se).bytesPerElement:1,xs=Qt.get(It).currentProgram.getUniforms();for(let wn=0;wn<Wn;wn++)xs.setValue(j,"_gl_DrawID",wn),rn.render(Hn[wn]/qe,xe[wn])}else if(Dt.isInstancedMesh)rn.renderInstances(ge,hn,Dt.count);else if(Vt.isInstancedBufferGeometry){let Hn=Vt._maxInstanceCount!==void 0?Vt._maxInstanceCount:1/0,xe=Math.min(Vt.instanceCount,Hn);rn.renderInstances(ge,hn,xe)}else rn.render(ge,hn)};function Qe(q,St,Vt,It){B!==null&&q.isNodeMaterial&&B.setObject(It,q),F===!0&&ut.setState(q,Vt,!1),q.transparent===!0&&q.side===we&&q.forceSinglePass===!1?(q.side=qn,q.needsUpdate=!0,Os(q,St,It),q.side=Zs,q.needsUpdate=!0,Os(q,St,It),q.side=we):Os(q,St,It)}this.compile=function(q,St,Vt=null){Vt===null&&(Vt=q),B!==null&&B.renderStart(q,St,Vt),w=ot.get(Vt),w.init(St),S.push(w),Vt.traverseVisible(function(Dt){Dt.isLight&&Dt.layers.test(St.layers)&&(w.pushLight(Dt),Dt.castShadow&&w.pushShadow(Dt))}),q!==Vt&&q.traverseVisible(function(Dt){Dt.isLight&&Dt.layers.test(St.layers)&&(w.pushLight(Dt),Dt.castShadow&&w.pushShadow(Dt))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),H=this.localClippingEnabled,F=ut.init(this.clippingPlanes,H),F===!0&&ut.setGlobalState(this.clippingPlanes,St),B!==null&&Et.render(w.state.shadowsArray,Vt,St);let It=new Set;return q.traverse(function(Dt){if(!(Dt.isMesh||Dt.isPoints||Dt.isLine||Dt.isSprite))return;let ie=Dt.material;if(ie)if(Array.isArray(ie))for(let pe=0;pe<ie.length;pe++){let ne=ie[pe];Qe(ne,Vt,St,Dt),It.add(ne)}else Qe(ie,Vt,St,Dt),It.add(ie)}),w=S.pop(),B!==null&&B.renderEnd(),It},this.compileAsync=function(q,St,Vt=null){let It=this.compile(q,St,Vt);return new Promise(Dt=>{function ie(){if(It.forEach(function(pe){let se=Qt.get(pe).currentProgram;(se===void 0||se.isReady())&&It.delete(pe)}),It.size===0){Dt(q);return}setTimeout(ie,10)}Ft.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let xn=null;function Ci(q){xn&&xn(q)}function ri(){ts.stop()}function Do(){ts.start()}let ts=new Zp;ts.setAnimationLoop(Ci),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(q){xn=q,Bt.setAnimationLoop(q),q===null?ts.stop():ts.start()},Bt.addEventListener("sessionstart",ri),Bt.addEventListener("sessionend",Do),this.render=function(q,St){if(St!==void 0&&St.isCamera!==!0){Te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;B!==null&&B.renderStart(q,St);let Vt=Bt.enabled===!0&&Bt.isPresenting===!0,It=Y!==null&&(U===null||Vt)&&Y.begin(b,U);if(q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),St.parent===null&&St.matrixWorldAutoUpdate===!0&&St.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(Y===null||Y.isCompositing()===!1)&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(St),St=Bt.getCamera()),q.isScene===!0&&q.onBeforeRender(b,q,St,U),w=ot.get(q,S.length),w.init(St),w.state.textureUnits=he.getTextureUnits(),S.push(w),et.multiplyMatrices(St.projectionMatrix,St.matrixWorldInverse),St.isArrayCamera?G.setFromArrayCamera(St):X.setFromProjectionMatrix(et,Li,St.reversedDepth),H=this.localClippingEnabled,F=ut.init(this.clippingPlanes,H),E=_t.get(q,x.length),E.init(),x.push(E),this.info.render.frame++,Bt.enabled===!0&&Bt.isPresenting===!0){let pe=b.xr.getDepthSensingMesh();pe!==null&&Cr(pe,St,-1/0,b.sortObjects)}Cr(q,St,0,b.sortObjects),E.finish(),B!==null&&B.updateLights(w.state.lightsArray),b.sortObjects===!0&&E.sort(dt,gt),Tt=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,Tt&&kt.addToRenderList(E,q),this.info.autoReset===!0&&this.info.reset(),F===!0&&ut.beginShadows();let Dt=w.state.shadowsArray;if(Et.render(Dt,q,St),F===!0&&ut.endShadows(),(It&&Y.hasRenderPass())===!1){let pe=E.opaque,ne=E.transmissive;if(w.setupLights(),St.isArrayCamera){let se=St.cameras;if(ne.length>0)for(let _e=0,Re=se.length;_e<Re;_e++){let He=se[_e];ar(pe,ne,q,He)}Tt&&kt.render(q);for(let _e=0,Re=se.length;_e<Re;_e++){let He=se[_e];No(E,q,He,He.viewport)}}else ne.length>0&&ar(pe,ne,q,St),Tt&&kt.render(q),No(E,q,St)}U!==null&&L===0&&(he.updateMultisampleRenderTarget(U),he.updateRenderTargetMipmap(U)),It&&Y.end(b),q.isScene===!0&&q.onAfterRender(b,q,St),Ot.resetDefaultState(),R=-1,V=null,S.pop(),S.length>0?(w=S[S.length-1],he.setTextureUnits(w.state.textureUnits),F===!0&&ut.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,B!==null&&B.renderEnd()};function Cr(q,St,Vt,It){if(q.visible===!1)return;if(q.layers.test(St.layers)){if(q.isGroup)Vt=q.renderOrder;else if(q.isLOD)q.autoUpdate===!0&&q.update(St);else if(q.isLight)w.pushLight(q),q.castShadow&&w.pushShadow(q);else if(q.isSprite){let pe=St.isArrayCamera?G:X;if(!q.frustumCulled||q.intersectsFrustum(pe)){It&&tt.setFromMatrixPosition(q.matrixWorld).applyMatrix4(et);let ne=Q.update(q),se=q.material;se.visible&&E.push(q,ne,se,Vt,tt.z,null,St)}}else if(q.isMesh||q.isLine||q.isPoints){let pe=St.isArrayCamera?G:X;if(!q.frustumCulled||q.intersectsFrustum(pe)){let ne=Q.update(q),se=q.material;if(It&&(q.boundingSphere!==void 0?(q.boundingSphere===null&&q.computeBoundingSphere(),tt.copy(q.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),tt.copy(ne.boundingSphere.center)),tt.applyMatrix4(q.matrixWorld).applyMatrix4(et)),Array.isArray(se)){let _e=ne.groups;for(let Re=0,He=_e.length;Re<He;Re++){let ge=_e[Re],Be=se[ge.materialIndex];Be&&Be.visible&&E.push(q,ne,Be,Vt,tt.z,ge,St)}}else se.visible&&E.push(q,ne,se,Vt,tt.z,null,St)}}}let ie=q.children;for(let pe=0,ne=ie.length;pe<ne;pe++)Cr(ie[pe],St,Vt,It)}function No(q,St,Vt,It){let{opaque:Dt,transmissive:ie,transparent:pe}=q;w.setupLightsView(Vt),F===!0&&ut.setGlobalState(b.clippingPlanes,Vt),It&&Gt.viewport(K.copy(It)),Dt.length>0&&Us(Dt,St,Vt),ie.length>0&&Us(ie,St,Vt),pe.length>0&&Us(pe,St,Vt),Gt.buffers.depth.setTest(!0),Gt.buffers.depth.setMask(!0),Gt.buffers.color.setMask(!0),Gt.setPolygonOffset(!1)}function ar(q,St,Vt,It){if((Vt.isScene===!0?Vt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[It.id]===void 0){let ge=Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[It.id]=new Ei(1,1,{generateMipmaps:!0,type:ge?$i:xi,minFilter:br,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}let ie=w.state.transmissionRenderTarget[It.id],pe=It.viewport||K;ie.setSize(pe.z*b.transmissionResolutionScale,pe.w*b.transmissionResolutionScale);let ne=b.getRenderTarget(),se=b.getActiveCubeFace(),_e=b.getActiveMipmapLevel();b.setRenderTarget(ie),b.getClearColor(k),W=b.getClearAlpha(),W<1&&b.setClearColor(16777215,.5),b.clear(),Tt&&kt.render(Vt);let Re=b.toneMapping;b.toneMapping=cs;let He=It.viewport;if(It.viewport!==void 0&&(It.viewport=void 0),w.setupLightsView(It),F===!0&&ut.setGlobalState(b.clippingPlanes,It),Us(q,Vt,It),he.updateMultisampleRenderTarget(ie),he.updateRenderTargetMipmap(ie),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let Be=0,hn=St.length;Be<hn;Be++){let sn=St[Be],{object:rn,geometry:Hn,material:xe,group:Wn}=sn;if(xe.side===we&&rn.layers.test(It.layers)){let qe=xe.side;xe.side=qn,xe.needsUpdate=!0,Ka(rn,Vt,It,Hn,xe,Wn),xe.side=qe,xe.needsUpdate=!0,ge=!0}}ge===!0&&(he.updateMultisampleRenderTarget(ie),he.updateRenderTargetMipmap(ie))}b.setRenderTarget(ne,se,_e),b.setClearColor(k,W),He!==void 0&&(It.viewport=He),b.toneMapping=Re}function Us(q,St,Vt){let It=St.isScene===!0?St.overrideMaterial:null;for(let Dt=0,ie=q.length;Dt<ie;Dt++){let pe=q[Dt],{object:ne,geometry:se,group:_e}=pe,Re=pe.material;Re.allowOverride===!0&&It!==null&&(Re=It),ne.layers.test(Vt.layers)&&Ka(ne,St,Vt,se,Re,_e)}}function Ka(q,St,Vt,It,Dt,ie){B!==null&&Dt.isNodeMaterial&&B.setObject(q,Dt),q.onBeforeRender(b,St,Vt,It,Dt,ie),q.modelViewMatrix.multiplyMatrices(Vt.matrixWorldInverse,q.matrixWorld),q.normalMatrix.getNormalMatrix(q.modelViewMatrix),Dt.onBeforeRender(b,St,Vt,It,q,ie),Dt.transparent===!0&&Dt.side===we&&Dt.forceSinglePass===!1?(Dt.side=qn,Dt.needsUpdate=!0,b.renderBufferDirect(Vt,St,It,Dt,q,ie),Dt.side=Zs,Dt.needsUpdate=!0,b.renderBufferDirect(Vt,St,It,Dt,q,ie),Dt.side=we):b.renderBufferDirect(Vt,St,It,Dt,q,ie),q.onAfterRender(b,St,Vt,It,Dt,ie)}function Uo(q){let St=0;for(let Vt of q)Vt.texture!==null&&St++;return St}function Os(q,St,Vt){St.isScene!==!0&&(St=mt);let It=Qt.get(q),Dt=w.state.lights,ie=w.state.shadowsArray,pe=Dt.state.version,ne=$.getParameters(q,Dt.state,ie,St,Vt,w.state.lightProbeGridArray),se=$.getProgramCacheKey(ne),_e=It.programs;It.environment=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?St.environment:null,It.fog=St.fog;let Re=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap;It.envMap=P.get(q.envMap||It.environment,Re),It.envMapRotation=It.environment!==null&&q.envMap===null?St.environmentRotation:q.envMapRotation,_e===void 0&&(q.addEventListener("dispose",$t),_e=new Map,It.programs=_e,It.programVariants=new Map);let He=_e.get(se);if(He!==void 0){if(It.currentProgram===He&&It.lightsStateVersion===pe)return Pr(q,ne),He}else ne.uniforms=$.getUniforms(q),B!==null&&q.isNodeMaterial&&B.build(q,Vt,ne),q.onBeforeCompile(ne,b),He=$.acquireProgram(ne,se),_e.set(se,He),It.uniforms=ne.uniforms;let ge=It.uniforms;return(!q.isShaderMaterial&&!q.isRawShaderMaterial||q.clipping===!0)&&(ge.clippingPlanes=ut.uniform),Pr(q,ne),It.needsLights=qh(q),It.lightsStateVersion=pe,It.needsLights&&(ge.ambientLightColor.value=Dt.state.ambient,ge.sunLights.value=Dt.state.sun,ge.sunLightShadows.value=Dt.state.sunShadow,ge.directionalLights.value=Dt.state.directional,ge.directionalLightShadows.value=Dt.state.directionalShadow,ge.spotLights.value=Dt.state.spot,ge.spotLightShadows.value=Dt.state.spotShadow,ge.rectAreaLights.value=Dt.state.rectArea,ge.ltc_1.value=Dt.state.rectAreaLTC1,ge.ltc_2.value=Dt.state.rectAreaLTC2,ge.pointLights.value=Dt.state.point,ge.pointLightShadows.value=Dt.state.pointShadow,ge.hemisphereLights.value=Dt.state.hemi,ge.sunShadowMatrix.value=Dt.state.sunShadowMatrix,ge.sunShadowCascade.value=Dt.state.sunShadowCascade,ge.directionalShadowMatrix.value=Dt.state.directionalShadowMatrix,ge.spotLightMatrix.value=Dt.state.spotLightMatrix,ge.spotLightMap.value=Dt.state.spotLightMap,ge.pointShadowMatrix.value=Dt.state.pointShadowMatrix),It.numLightProbeGrids=Uo(w.state.lightProbeGridArray),It.currentProgram=He,It.uniformsList=null,He}function Ja(q,St,Vt,It,Dt){let ie=Qt.get(q),pe=ie.currentProgram.id+","+It+","+Dt,ne=ie.programVariants.get(pe);return ne===void 0?(ne=Os(q,St,Vt),ie.programVariants.set(pe,ne)):(ie.currentProgram=ne,ie.uniformsList=null,ie.outputColorSpace=It,ie.toneMapping=Dt),ne}function Qa(q){if(q.uniformsList===null){let St=q.currentProgram.getUniforms();q.uniformsList=wo.seqWithValue(St.seq,q.uniforms)}return q.uniformsList}function Pr(q,St){let Vt=Qt.get(q);Vt.outputColorSpace=St.outputColorSpace,Vt.batching=St.batching,Vt.batchingColor=St.batchingColor,Vt.instancing=St.instancing,Vt.instancingColor=St.instancingColor,Vt.instancingMorph=St.instancingMorph,Vt.skinning=St.skinning,Vt.morphTargets=St.morphTargets,Vt.morphNormals=St.morphNormals,Vt.morphColors=St.morphColors,Vt.morphTargetsCount=St.morphTargetsCount,Vt.numClippingPlanes=St.numClippingPlanes,Vt.numIntersection=St.numClipIntersection,Vt.vertexAlphas=St.vertexAlphas,Vt.vertexTangents=St.vertexTangents,Vt.toneMapping=St.toneMapping}function Xh(q,St,Vt,It,Dt){St.isScene!==!0&&(St=mt),he.resetTextureUnits();let ie=St.fog,pe=It.isMeshStandardMaterial||It.isMeshLambertMaterial||It.isMeshPhongMaterial?St.environment:null,ne=U===null?b.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Xe.workingColorSpace,se=It.isMeshStandardMaterial||It.isMeshLambertMaterial&&!It.envMap||It.isMeshPhongMaterial&&!It.envMap,_e=P.get(It.envMap||pe,se),Re=It.vertexColors===!0&&!!Vt.attributes.color&&Vt.attributes.color.itemSize===4,He=!!Vt.attributes.tangent&&(!!It.normalMap||It.anisotropy>0),ge=!!Vt.morphAttributes.position,Be=!!Vt.morphAttributes.normal,hn=!!Vt.morphAttributes.color,sn=cs;It.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(sn=b.toneMapping);let rn=Vt.morphAttributes.position||Vt.morphAttributes.normal||Vt.morphAttributes.color,Hn=rn!==void 0?rn.length:0,xe=Qt.get(It),Wn=w.state.lights;if(F===!0&&(H===!0||q!==V)){let J=q===V&&It.id===R;ut.setState(It,q,J)}let qe=!1,xs=!1;It.version===xe.__version?xe.needsLights&&xe.lightsStateVersion!==Wn.state.version||Dt.isBatchedMesh&&xe.batching===!1||!Dt.isBatchedMesh&&xe.batching===!0||Dt.isBatchedMesh&&xe.batchingColor===!0&&Dt._colorsTexture===null||Dt.isBatchedMesh&&xe.batchingColor===!1&&Dt._colorsTexture!==null||Dt.isInstancedMesh&&xe.instancing===!1||!Dt.isInstancedMesh&&xe.instancing===!0||Dt.isSkinnedMesh&&xe.skinning===!1||!Dt.isSkinnedMesh&&xe.skinning===!0||Dt.isInstancedMesh&&xe.instancingColor===!0&&Dt.instanceColor===null||Dt.isInstancedMesh&&xe.instancingColor===!1&&Dt.instanceColor!==null||Dt.isInstancedMesh&&xe.instancingMorph===!0&&Dt.morphTexture===null||Dt.isInstancedMesh&&xe.instancingMorph===!1&&Dt.morphTexture!==null||xe.envMap!==_e||It.fog===!0&&xe.fog!==ie||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==ut.numPlanes||xe.numIntersection!==ut.numIntersection)||xe.vertexAlphas!==Re||xe.vertexTangents!==He||xe.morphTargets!==ge||xe.morphNormals!==Be||xe.morphColors!==hn||xe.morphTargetsCount!==Hn||xe.numLightProbeGrids!==Uo(w.state.lightProbeGridArray)?qe=!0:(xe.outputColorSpace!==ne||xe.toneMapping!==sn)&&(xs=!0):(qe=!0,xe.__version=It.version);let wn=xe.currentProgram;(qe===!0||xs===!0)&&(wn=xs===!0?Ja(It,St,Dt,ne,sn):Os(It,St,Dt),B&&It.isNodeMaterial&&B.onUpdateProgram(It,wn,xe));let Ir=!1,Fi=!1,Pi=!1,We=wn.getUniforms(),En=xe.uniforms;if(Gt.useProgram(wn.program)&&(Ir=!0,Fi=!0,Pi=!0),It.id!==R&&(R=It.id,Fi=!0),Ir||V!==q){Gt.buffers.depth.getReversed()&&q.reversedDepth!==!0&&(q._reversedDepth=!0,q.updateProjectionMatrix()),We.setValue(j,"projectionMatrix",q.projectionMatrix),We.setValue(j,"viewMatrix",q.matrixWorldInverse);let xt=We.map.cameraPosition;xt!==void 0&&xt.setValue(j,nt.setFromMatrixPosition(q.matrixWorld)),qt.logarithmicDepthBuffer&&We.setValue(j,"logDepthBufFC",2/(Math.log(q.far+1)/Math.LN2)),(It.isMeshPhongMaterial||It.isMeshToonMaterial||It.isMeshLambertMaterial||It.isMeshBasicMaterial||It.isMeshStandardMaterial||It.isShaderMaterial)&&We.setValue(j,"isOrthographic",q.isOrthographicCamera===!0),V!==q&&(V=q,Fi=!0,Pi=!0)}if(xe.needsLights&&(Wn.state.sunShadowMap.length>0&&We.setValue(j,"sunShadowMap",Wn.state.sunShadowMap,he),Wn.state.directionalShadowMap.length>0&&We.setValue(j,"directionalShadowMap",Wn.state.directionalShadowMap,he),Wn.state.spotShadowMap.length>0&&We.setValue(j,"spotShadowMap",Wn.state.spotShadowMap,he),Wn.state.pointShadowMap.length>0&&We.setValue(j,"pointShadowMap",Wn.state.pointShadowMap,he)),Dt.isSkinnedMesh){We.setOptional(j,Dt,"bindMatrix"),We.setOptional(j,Dt,"bindMatrixInverse");let J=Dt.skeleton;J&&(J.boneTexture===null&&J.computeBoneTexture(),We.setValue(j,"boneTexture",J.boneTexture,he))}Dt.isBatchedMesh&&(We.setOptional(j,Dt,"batchingTexture"),We.setValue(j,"batchingTexture",Dt._matricesTexture,he),We.setOptional(j,Dt,"batchingIdTexture"),We.setValue(j,"batchingIdTexture",Dt._indirectTexture,he),We.setOptional(j,Dt,"batchingColorTexture"),Dt._colorsTexture!==null&&We.setValue(j,"batchingColorTexture",Dt._colorsTexture,he));let pi=Vt.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&st.update(Dt,Vt,wn),(Fi||xe.receiveShadow!==Dt.receiveShadow)&&(xe.receiveShadow=Dt.receiveShadow,We.setValue(j,"receiveShadow",Dt.receiveShadow)),(It.isMeshStandardMaterial||It.isMeshLambertMaterial||It.isMeshPhongMaterial)&&It.envMap===null&&St.environment!==null&&(En.envMapIntensity.value=St.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=E2()),Fi){if(We.setValue(j,"toneMappingExposure",b.toneMappingExposure),xe.needsLights&&tl(En,Pi),ie&&It.fog===!0&&ct.refreshFogUniforms(En,ie),ct.refreshMaterialUniforms(En,It,rt,it,w.state.transmissionRenderTarget[q.id]),xe.needsLights&&xe.numLightProbeGrids>0){let J=_,xt=0;for(let bt of w.state.lightProbeGridArray)bt.texture!==null&&(J.textures[xt]=bt.texture,J.min[xt]=bt.boundingBox.min,J.max[xt]=bt.boundingBox.max,J.resolution[xt]=bt.resolution,J.intensity[xt]=bt.intensity,xt++);for(let bt in J)J[bt].length=xt;En.probesSH.value=J.textures,En.probesMin.value=J.min,En.probesMax.value=J.max,En.probesResolution.value=J.resolution,En.probesIntensity.value=J.intensity}wo.upload(j,Qa(xe),En,he)}if(It.isShaderMaterial&&It.uniformsNeedUpdate===!0&&(wo.upload(j,Qa(xe),En,he),It.uniformsNeedUpdate=!1),It.isSpriteMaterial&&We.setValue(j,"center",Dt.center),We.setValue(j,"modelViewMatrix",Dt.modelViewMatrix),We.setValue(j,"normalMatrix",Dt.normalMatrix),We.setValue(j,"modelMatrix",Dt.matrixWorld),It.uniformsGroups!==void 0){let J=It.uniformsGroups;for(let xt=0,bt=J.length;xt<bt;xt++){let Rt=J[xt];jt.update(Rt,wn),jt.bind(Rt,wn)}}return wn}function tl(q,St){q.ambientLightColor.needsUpdate=St,q.sunLights.needsUpdate=St,q.sunLightShadows.needsUpdate=St,q.directionalLights.needsUpdate=St,q.directionalLightShadows.needsUpdate=St,q.pointLights.needsUpdate=St,q.pointLightShadows.needsUpdate=St,q.spotLights.needsUpdate=St,q.spotLightShadows.needsUpdate=St,q.rectAreaLights.needsUpdate=St,q.hemisphereLights.needsUpdate=St}function qh(q){return q.isMeshLambertMaterial||q.isMeshToonMaterial||q.isMeshPhongMaterial||q.isMeshStandardMaterial||q.isShadowMaterial||q.isShaderMaterial&&q.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(q,St,Vt){let It=Qt.get(q);It.__autoAllocateDepthBuffer=q.resolveDepthBuffer===!1,It.__autoAllocateDepthBuffer===!1&&(It.__useRenderToTexture=!1),Qt.get(q.texture).__webglTexture=St,Qt.get(q.depthTexture).__webglTexture=It.__autoAllocateDepthBuffer?void 0:Vt,It.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(q,St){let Vt=Qt.get(q);Vt.__webglFramebuffer=St,Vt.__useDefaultFramebuffer=St===void 0},this.setRenderTarget=function(q,St=0,Vt=0){U=q,D=St,L=Vt;let It=null,Dt=!1,ie=!1;if(q){let ne=Qt.get(q);if(ne.__useDefaultFramebuffer!==void 0){Gt.bindFramebuffer(j.FRAMEBUFFER,ne.__webglFramebuffer),K.copy(q.viewport),O.copy(q.scissor),Z=q.scissorTest,Gt.viewport(K),Gt.scissor(O),Gt.setScissorTest(Z),R=-1;return}else if(ne.__webglFramebuffer===void 0)he.setupRenderTarget(q);else if(ne.__hasExternalTextures)he.rebindTextures(q,Qt.get(q.texture).__webglTexture,Qt.get(q.depthTexture).__webglTexture);else if(q.depthBuffer){let Re=q.depthTexture;if(ne.__boundDepthTexture!==Re){if(Re!==null&&Qt.has(Re)&&(q.width!==Re.image.width||q.height!==Re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(q)}}let se=q.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(ie=!0);let _e=Qt.get(q).__webglFramebuffer;q.isWebGLCubeRenderTarget?(Array.isArray(_e[St])?It=_e[St][Vt]:It=_e[St],Dt=!0):q.samples>0&&he.useMultisampledRTT(q)===!1?It=Qt.get(q).__webglMultisampledFramebuffer:Array.isArray(_e)?It=_e[Vt]:It=_e,K.copy(q.viewport),O.copy(q.scissor),Z=q.scissorTest}else K.copy(pt).multiplyScalar(rt).round(),O.copy(Mt).multiplyScalar(rt).round(),Z=ht;if(Vt!==0&&(It=I),Gt.bindFramebuffer(j.FRAMEBUFFER,It)&&Gt.drawBuffers(q,It),Gt.viewport(K),Gt.scissor(O),Gt.setScissorTest(Z),Dt){let ne=Qt.get(q.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne.__webglTexture,Vt)}else if(ie){let ne=St;for(let se=0;se<q.textures.length;se++){let _e=Qt.get(q.textures[se]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+se,_e.__webglTexture,Vt,ne)}}else if(q!==null&&Vt!==0){let ne=Qt.get(q.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,ne.__webglTexture,Vt)}R=-1};function Oo(q){let St=Qt.get(q);return(St.__readFormat!==q.format||St.__readType!==q.type)&&(St.__readFormat=q.format,St.__readType=q.type,St.__formatReadable=qt.textureFormatReadable(q.format),St.__typeReadable=qt.textureTypeReadable(q.type)),St}this.readRenderTargetPixels=function(q,St,Vt,It,Dt,ie,pe,ne=0){if(!(q&&q.isWebGLRenderTarget)){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=Qt.get(q).__webglFramebuffer;if(q.isWebGLCubeRenderTarget&&pe!==void 0&&(se=se[pe]),Array.isArray(se)&&(se=se[0]),se){let _e=Gt.getBoundFramebuffer(j.READ_FRAMEBUFFER);Gt.bindFramebuffer(j.READ_FRAMEBUFFER,se);try{let Re=q.textures[ne],He=Re.format,ge=Re.type;q.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+ne);let Be=Oo(Re);if(Be.__formatReadable===!1){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}St>=0&&St<=q.width-It&&Vt>=0&&Vt<=q.height-Dt&&j.readPixels(St,Vt,It,Dt,zt.convert(He),zt.convert(ge),ie)}finally{Gt.bindFramebuffer(j.READ_FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(q,St,Vt,It,Dt,ie,pe,ne=0){if(!(q&&q.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=Qt.get(q).__webglFramebuffer;if(q.isWebGLCubeRenderTarget&&pe!==void 0&&(se=se[pe]),Array.isArray(se)&&(se=se[0]),se)if(St>=0&&St<=q.width-It&&Vt>=0&&Vt<=q.height-Dt){let _e=Gt.getBoundFramebuffer(j.READ_FRAMEBUFFER);Gt.bindFramebuffer(j.READ_FRAMEBUFFER,se);let Re=q.textures[ne],He=Re.format,ge=Re.type;q.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+ne);let Be=Oo(Re);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hn=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,hn),j.bufferData(j.PIXEL_PACK_BUFFER,ie.byteLength,j.STREAM_READ),j.readPixels(St,Vt,It,Dt,zt.convert(He),zt.convert(ge),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),Gt.bindFramebuffer(j.READ_FRAMEBUFFER,_e);let sn=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await xp(j,sn,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,hn),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,ie),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(hn),j.deleteSync(sn),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(q,St=null,Vt=0){let It=Math.pow(2,-Vt),Dt=Math.floor(q.image.width*It),ie=Math.floor(q.image.height*It),pe=St!==null?St.x:0,ne=St!==null?St.y:0;he.setTexture2D(q,0),Gt.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,Vt,0,0,pe,ne,Dt,ie),Gt.unbindTexture()},this.copyTextureToTexture=function(q,St,Vt=null,It=null,Dt=0,ie=0){let pe,ne,se,_e,Re,He,ge,Be,hn,sn=q.isCompressedTexture?q.mipmaps[ie]:q.image;if(Vt!==null)pe=Vt.max.x-Vt.min.x,ne=Vt.max.y-Vt.min.y,se=Vt.isBox3?Vt.max.z-Vt.min.z:1,_e=Vt.min.x,Re=Vt.min.y,He=Vt.isBox3?Vt.min.z:0;else{let We=Math.pow(2,-Dt);pe=Math.floor(q.width*We),ne=Math.floor(q.height*We),q.isDataArrayTexture?se=sn.depth:q.isData3DTexture?se=Math.floor(sn.depth*We):se=1,_e=0,Re=0,He=0}It!==null?(ge=It.x,Be=It.y,hn=It.z):(ge=0,Be=0,hn=0);let rn=zt.convert(St.format),Hn=zt.convert(St.type),xe;St.isData3DTexture?(he.setTexture3D(St,0),xe=j.TEXTURE_3D):St.isDataArrayTexture||St.isCompressedArrayTexture?(he.setTexture2DArray(St,0),xe=j.TEXTURE_2D_ARRAY):(he.setTexture2D(St,0),xe=j.TEXTURE_2D),Gt.activeTexture(j.TEXTURE0),Gt.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,St.flipY),Gt.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,St.premultiplyAlpha),Gt.pixelStorei(j.UNPACK_ALIGNMENT,St.unpackAlignment);let Wn=Gt.getParameter(j.UNPACK_ROW_LENGTH),qe=Gt.getParameter(j.UNPACK_IMAGE_HEIGHT),xs=Gt.getParameter(j.UNPACK_SKIP_PIXELS),wn=Gt.getParameter(j.UNPACK_SKIP_ROWS),Ir=Gt.getParameter(j.UNPACK_SKIP_IMAGES);Gt.pixelStorei(j.UNPACK_ROW_LENGTH,sn.width),Gt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,sn.height),Gt.pixelStorei(j.UNPACK_SKIP_PIXELS,_e),Gt.pixelStorei(j.UNPACK_SKIP_ROWS,Re),Gt.pixelStorei(j.UNPACK_SKIP_IMAGES,He);let Fi=q.isDataArrayTexture||q.isData3DTexture,Pi=St.isDataArrayTexture||St.isData3DTexture;if(q.isDepthTexture){let We=Qt.get(q),En=Qt.get(St),pi=Qt.get(We.__renderTarget),J=Qt.get(En.__renderTarget);Gt.bindFramebuffer(j.READ_FRAMEBUFFER,pi.__webglFramebuffer),Gt.bindFramebuffer(j.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let xt=0;xt<se;xt++)Fi&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Qt.get(q).__webglTexture,Dt,He+xt),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Qt.get(St).__webglTexture,ie,hn+xt)),j.blitFramebuffer(_e,Re,_e+pe,Re+ne,ge,Be,ge+pe,Be+ne,j.DEPTH_BUFFER_BIT,j.NEAREST);Gt.bindFramebuffer(j.READ_FRAMEBUFFER,null),Gt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(Dt!==0||q.isRenderTargetTexture||Qt.has(q)){let We=Qt.get(q),En=Qt.get(St);Gt.bindFramebuffer(j.READ_FRAMEBUFFER,N),Gt.bindFramebuffer(j.DRAW_FRAMEBUFFER,C);for(let pi=0;pi<se;pi++)Fi?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,We.__webglTexture,Dt,He+pi):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,We.__webglTexture,Dt),Pi?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,En.__webglTexture,ie,hn+pi):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,En.__webglTexture,ie),Dt!==0?j.blitFramebuffer(_e,Re,_e+pe,Re+ne,ge,Be,ge+pe,Be+ne,j.COLOR_BUFFER_BIT,j.NEAREST):Pi?j.copyTexSubImage3D(xe,ie,ge,Be,hn+pi,_e,Re,pe,ne):j.copyTexSubImage2D(xe,ie,ge,Be,_e,Re,pe,ne);Gt.bindFramebuffer(j.READ_FRAMEBUFFER,null),Gt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Pi?q.isDataTexture||q.isData3DTexture?j.texSubImage3D(xe,ie,ge,Be,hn,pe,ne,se,rn,Hn,sn.data):St.isCompressedArrayTexture?j.compressedTexSubImage3D(xe,ie,ge,Be,hn,sn.width,sn.height,se,rn,sn.data):j.texSubImage3D(xe,ie,ge,Be,hn,pe,ne,se,rn,Hn,sn):q.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,ie,ge,Be,pe,ne,rn,Hn,sn.data):q.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,ie,ge,Be,sn.width,sn.height,rn,sn.data):j.texSubImage2D(j.TEXTURE_2D,ie,ge,Be,pe,ne,rn,Hn,sn);Gt.pixelStorei(j.UNPACK_ROW_LENGTH,Wn),Gt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,qe),Gt.pixelStorei(j.UNPACK_SKIP_PIXELS,xs),Gt.pixelStorei(j.UNPACK_SKIP_ROWS,wn),Gt.pixelStorei(j.UNPACK_SKIP_IMAGES,Ir),ie===0&&St.generateMipmaps===!0&&St.mipmapsAutoUpdate===!0&&j.generateMipmap(xe),Gt.unbindTexture()},this.initRenderTarget=function(q){Qt.get(q).__webglFramebuffer===void 0&&he.setupRenderTarget(q)},this.initTexture=function(q){q.isCubeTexture?he.setTextureCube(q,0):q.isData3DTexture?he.setTexture3D(q,0):q.isDataArrayTexture||q.isCompressedArrayTexture?he.setTexture2DArray(q,0):he.setTexture2D(q,0),Gt.unbindTexture()},this.resetState=function(){D=0,L=0,U=null,Gt.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xe._getUnpackColorSpace()}};var om={type:"change"},Tf={type:"start"},lm={type:"end"},bh=new ws,am=new ai,T2=Math.cos(70*In.DEG2RAD),Fn=new lt,_i=2*Math.PI,Je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ef=1e-6,Sh=class extends Ra{constructor(t,e=null){super(t,e),this.state=Je.NONE,this.target=new lt,this.cursor=new lt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ys.ROTATE,MIDDLE:Ys.DOLLY,RIGHT:Ys.PAN},this.touches={ONE:$s.ROTATE,TWO:$s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new lt,this._lastQuaternion=new li,this._lastTargetPosition=new lt,this._quat=new li().setFromUnitVectors(t.up,new lt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qs,this._sphericalDelta=new qs,this._scale=1,this._panOffset=new lt,this._rotateStart=new Ut,this._rotateEnd=new Ut,this._rotateDelta=new Ut,this._panStart=new Ut,this._panEnd=new Ut,this._panDelta=new Ut,this._dollyStart=new Ut,this._dollyEnd=new Ut,this._dollyDelta=new Ut,this._dollyDirection=new lt,this._mouse=new Ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=R2.bind(this),this._onPointerDown=A2.bind(this),this._onPointerUp=C2.bind(this),this._onContextMenu=O2.bind(this),this._onMouseWheel=L2.bind(this),this._onKeyDown=D2.bind(this),this._onTouchStart=N2.bind(this),this._onTouchMove=U2.bind(this),this._onMouseDown=P2.bind(this),this._onMouseMove=I2.bind(this),this._interceptControlDown=F2.bind(this),this._interceptControlUp=B2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Je.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(om),this.update(),this.state=Je.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Fn.copy(e).sub(this.target),Fn.applyQuaternion(this._quat),this._spherical.setFromVector3(Fn),this.autoRotate&&this.state===Je.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=_i:n>Math.PI&&(n-=_i),s<-Math.PI?s+=_i:s>Math.PI&&(s-=_i),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Fn.setFromSpherical(this._spherical),Fn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Fn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let l=Fn.length();o=this._clampDistance(l*this._scale);let a=l-o;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),r=!!a}else if(this.object.isOrthographicCamera){let l=new lt(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=a!==this.object.zoom;let c=new lt(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),o=Fn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(bh.origin.copy(this.object.position),bh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bh.direction))<T2?this.object.lookAt(this.target):(am.setFromNormalAndCoplanarPoint(this.object.up,this.target),bh.intersectPlane(am,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ef||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ef||this._lastTargetPosition.distanceToSquared(this.target)>Ef?(this.dispatchEvent(om),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?_i/60*this.autoRotateSpeed*t:_i/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Fn.setFromMatrixColumn(e,0),Fn.multiplyScalar(-t),this._panOffset.add(Fn)}_panUp(t,e){this.screenSpacePanning===!0?Fn.setFromMatrixColumn(e,1):(Fn.setFromMatrixColumn(e,0),Fn.crossVectors(this.object.up,Fn)),Fn.multiplyScalar(t),this._panOffset.add(Fn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Fn.copy(s).sub(this.target);let r=Fn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,l=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(_i*this._rotateDelta.x/e.clientHeight),this._rotateUp(_i*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(_i*this._rotateDelta.x/e.clientHeight),this._rotateUp(_i*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(o,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function A2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function R2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function C2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(lm),this.state=Je.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function P2(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ys.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Je.DOLLY;break;case Ys.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Je.ROTATE}break;case Ys.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Je.PAN}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(Tf)}function I2(i){switch(this.state){case Je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function L2(i){this.enabled===!1||this.enableZoom===!1||this.state!==Je.NONE||(i.preventDefault(),this.dispatchEvent(Tf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(lm))}function D2(i){this.enabled!==!1&&this._handleKeyDown(i)}function N2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case $s.ROTATE:if(this.enableRotate===!1){this.state=Je.NONE;break}this._handleTouchStartRotate(i),this.state=Je.TOUCH_ROTATE;break;case $s.PAN:if(this.enablePan===!1){this.state=Je.NONE;break}this._handleTouchStartPan(i),this.state=Je.TOUCH_PAN;break;default:this.state=Je.NONE}break;case 2:switch(this.touches.TWO){case $s.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Je.TOUCH_DOLLY_PAN;break;case $s.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Je.TOUCH_DOLLY_ROTATE;break;default:this.state=Je.NONE}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(Tf)}function U2(i){switch(this._trackPointer(i),this.state){case Je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Je.NONE}}function O2(i){this.enabled!==!1&&i.preventDefault()}function F2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function B2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ce={w:1316,d:944},Qs=-28,gn=205,wh=260,Eh=[[0,0,1316,32],[0,0,32,944],[1284,0,1316,944],[0,912,383.5,944],[351,862,383.5,944],[351,862,965.5,894],[932.5,862,965.5,944],[932.5,912,1316,944],[217,32,227,402],[217,364.5,227,552],[32,211.5,217,221.5],[557,32,567,364.5],[867,32,877,364.5],[217,364.5,877,392],[32,552,965.5,579],[351,579,361.5,912],[607.5,579,617.5,862],[804,579,814,862],[814,715.5,965.5,725],[954.5,552,965.5,862]],Ha=[525,579,582,609.5],wr=[[217,37,227,117],[217,402,227,492],[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579],[698,552,798.5,579],[814,552,903.5,579],[607.5,767,617.5,857],[804,730,814,800],[698.5,862,798,894]],Er=[{id:"wejsciowe",hinge:[792.5,867],closed:[-1,0],swing:[0,-1],w:88.5,exterior:!0},{id:"kotlownia",hinge:[617.5,852],closed:[0,-1],swing:[1,0],w:80,glass:0},{id:"wiatrolap",hinge:[704,552],closed:[1,0],swing:[0,-1],w:89,glass:0},{id:"wc",hinge:[899,552],closed:[-1,0],swing:[0,-1],w:80.5,glass:2},{id:"pokoj_pd",hinge:[345.5,579],closed:[-1,0],swing:[0,1],w:80,glass:5},{id:"sypialnia",hinge:[266,364.5],closed:[1,0],swing:[0,-1],w:80,glass:5},{id:"pokoj_pn",hinge:[783,364.5],closed:[-1,0],swing:[0,-1],w:80,glass:5},{id:"garderoba",hinge:[227,42],closed:[0,1],swing:[1,0],w:70,glass:5},{id:"lazienka",hinge:[227,406.5],closed:[0,1],swing:[1,0],w:80,glass:2}],tr={id:"spizarnia",x:800,y0:726,y1:804,travel:72,open:.25,glass:5},$n=[{id:"sypialnia",rect:[297,0,437,32],z0:0,z1:230,outer:"n",depth:19,sashes:["sypialnia_l","sypialnia_p"]},{id:"pokoj_pn",rect:[637,0,777,32],z0:90,z1:230,outer:"n",depth:19,sashes:["pokoj_pn_l","pokoj_pn_p"]},{id:"salon",rect:[946,0,1215,32],z0:0,z1:230,outer:"n",depth:16,sashes:["salon",null],psk:!0},{id:"jadalnia",rect:[1284,426.5,1316,517],z0:0,z1:230,outer:"e",depth:19,sashes:["jadalnia"]},{id:"lazienka",rect:[0,301,32,421],z0:160,z1:230,outer:"w",depth:19,sashes:["lazienka"]},{id:"pokoj_pd",rect:[121.5,912,261.5,944],z0:90,z1:230,outer:"s",depth:19,sashes:["pokoj_pd_l","pokoj_pd_p"]},{id:"kotlownia",rect:[452.5,862,542.5,894],z0:90,z1:210,outer:"s",depth:19,sashes:["kotlownia"]},{id:"kuchnia",rect:[1054,912,1194,944],z0:93,z1:230,outer:"s",depth:19,sashes:["kuchnia_l","kuchnia_p"]}],yi=[{id:"garderoba",name:"Garderoba",floor:"panel",rect:[32,32,217,211.5],view:125,progi:[[217,37,227,117]]},{id:"lazienka",name:"Łazienka",floor:"jasny",rect:[32,221.5,217,552],label:[168,520],progi:[[217,402,227,492]]},{id:"sypialnia",name:"Sypialnia",floor:"panel",rect:[227,32,557,364.5],label:[318,335]},{id:"pokoj_pn",name:"Pokój",floor:"panel",rect:[567,32,867,364.5],label:[622,341]},{id:"salon",name:"Salon",floor:"gres",rect:[877,32,1284,364.5]},{id:"jadalnia",name:"Jadalnia",floor:"gres",rect:[877,364.5,1284,579],poly:[[877,364.5],[1284,364.5],[1284,579],[965.5,579],[965.5,552],[877,552]]},{id:"kuchnia",name:"Kuchnia",floor:"gres",rect:[965.5,579,1284,912],view:180},{id:"przedpokoj",name:"Przedpokój",floor:"gres",rect:[227,392,877,552],progi:[[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579]]},{id:"pokoj_pd",name:"Pokój",floor:"panel",rect:[32,579,351,912],label:[292,700]},{id:"kotlownia",name:"Kotłownia",floor:"beton",rect:[361.5,579,607.5,862]},{id:"wiatrolap",name:"Wiatrołap",floor:"marmur",rect:[617.5,579,804,862],label:[718,752],progi:[[698,552,798.5,579],[607.5,767,617.5,857]]},{id:"wc",name:"WC",floor:"bialy",rect:[814,579,954.5,715.5],label:[848,594],progi:[[814,552,903.5,579]]},{id:"spizarnia",name:"Spiżarnia",floor:"marmur",rect:[814,725,954.5,862],view:-125,progi:[[804,730,814,800]]}],hm=[{room:"wc",n:"s",at:579,span:[814,954.5],joint:879.5,door:[814,903.5]},{room:"wc",n:"n",at:715.5,span:[814,954.5],joint:889},{room:"wc",n:"e",at:814,span:[579,715.5],joint:640.5},{room:"wc",n:"w",at:954.5,span:[579,715.5],joint:640.5}],Ga={room:"wc",rect:[936.5,579.4,954.1,667],h:120},vi={room:[814,579,954.5,715.5],toilet:{wall:936.5,y:635,len:52,width:36,top:43},flush:{w:24,h:17,z:102},vanity:{rect:[825,677.5,873,715.1],bottom:30,top:86},shelf:{rect:[920,687,951,713],h:78,trays:[10,38,66]},mirror:{x:851,z:171,r:24,hook:221,wall:715.5},plafon:{x:884,y:647,r:15},wallArt:{y:637,z:172,w:26,h:28}},ii={room:[227,32,557,364.5],walls:[{n:"s",at:32,span:[227,557],color:10984902,open:[297,437,230]},{n:"n",at:364.5,span:[227,557],color:10984902,open:[261.5,351]},{n:"e",at:227,span:[32,364.5],color:10984902,open:[37,117]},{n:"w",at:557,span:[32,364.5],color:10984902}],bed:{y:212,w:180,len:200,head:6},stand:{w:45,d:38,h:42},stands:[[336,1],[88,-1]],chest:{y0:146,y1:282,d:40,h:86},tv:{w:110,h:63},rug:[274,150,338,290],curtains:{rod:[250,492],z:244,panels:[[256,312],[424,486]]},picture:{x:462,z:165,w:23,h:31},switches:[[362,378],[388,396]],chandelier:{x:392,y:198,canopy:19,power2:25,power1:14,adapt:.02,pendants:{sypialnia_2:[[-11,8,82],[12,5,52]],sypialnia_1:[[0,-12,68]]}}},Ze={room:[567,32,867,364.5],walls:[{n:"s",at:32,span:[567,867],color:10263714,open:[637,777,230,90]},{n:"n",at:364.5,span:[567,867],color:12826296,open:[698,788]},{n:"e",at:567,span:[32,364.5],color:12826296},{n:"w",at:867,span:[32,364.5],color:10263714}],sofa:[568.5,112,656,312],desk:{rect:[646,45,786,107],h:74},chair:{x:712,y:126},wardrobe:{rect:[815,34,865.5,124],h:185},trolley:{rect:[832,129,864,161],h:80},chest:{rect:[821,167,865.5,281],h:85},shelf:{rect:[826,284,865.5,362],h:130},rug:[680,158,768,312],tables:{x:724,ys:[193,239],a:45,h:42},blind:{rod:[617,797],z:246,span:[626,788],bottom:160},clock:{y:228,z:185,r:18},poster:{y:216,z:200,w:34,h:46},tiles:{x:605,z:180,a:15,cells:[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3]],power:7},switches:[[655,663],[672,680]],lamp:{x:717,y:198,r:21,top:235,bottom:197,power:34,adapt:.012}},nn={room:[32,579,351,912],walls:[{n:"s",at:579,span:[32,351],color:10726056,open:[261.5,351]},{n:"n",at:912,span:[32,351],color:10726056,open:[121.5,261.5,230,90]},{n:"e",at:32,span:[579,912],color:10726056},{n:"w",at:351,span:[579,912],color:2763056}],corner:{x:122,y:674,d:38,h:194},shelves:[[674.5,730],[821,876]],chest:{y0:730.5,y1:820.5,h:119.5},depth:37,tv:{w:85,h:56},desk:{rect:[122.5,581,241,657],h:72},chair:{x:193,y:678},posters:{xs:[156,188,220],z:168.3,w:29,h:40},switches:[[204,212],[227,235]],sofa:[242,766,350,911],graffiti:{y:826.5,z:160,w:100,h:70},rug:{x:172.5,y:830,r:51},table:{x:173,y:832,a:41,h:45},basket:{x:50,y:893},blind:{rod:[98,285],z:246,span:[110,273],bottom:160},strip:{x:349,y:910,power:9},lamp:{x:191.5,y:745,z:215,power:26,adapt:.012}},Bn={room:[32,221.5,217,552],walls:[{n:"s",at:221.5,span:[32,217],joint:37},{n:"e",at:32,span:[221.5,456],joint:251,open:[301,421,230,160]},{n:"e",at:32,span:[456,552],joint:462,dark:!0},{n:"n",at:552,span:[32,128],joint:38,dark:!0},{n:"n",at:552,span:[128,217],joint:128},{n:"w",at:217,span:[221.5,552],joint:312,open:[402,492]}],band:120,bath:{rect:[33,222.5,208,297],h:57},mixer:{x:128,shower:104,z:86},vanity:{rect:[170,303,216.5,391],bottom:33,top:78},mirror:{y:352,z:155,w:72,h:50},switches:[[299,307],[307.4,315.4]],cistern:{rect:[32.5,328,53,388],h:108},toilet:{y:358,len:53,width:37,top:43},paper:{x:62,y:397},rack:{rect:[34,410,66,444],h:80},shower:{rect:[32.5,461.5,122.5,551.5],h:5,glass:195,column:76},rug:[92,316,150,416],pendants:[[128,292],[128,470]],lamp:{x:128,y:384,z:200,power:30,adapt:.022}},Zn={room:[617.5,579,804,862],walls:[{n:"s",at:579,span:[617.5,804],color:8365499,open:[698,798.5]},{n:"n",at:862,span:[617.5,804],color:8365499,open:[698.5,798]},{n:"e",at:617.5,span:[579,862],color:8365499,open:[767,857]},{n:"w",at:804,span:[579,862],color:8365499,open:[730,800]}],cabinet:{rect:[618.5,581,656,627],h:206,split:166},bench:{y1:731,h:46,panel:204,rail:[160,177]},vase:{x:634,y:744},niche:[698.5,862,798,867],mats:{leaves:[710,584,788,626],entrance:[705.5,812,784.5,866.5]},charms:[[684,168],[658,163]],switches:[667,691],keys:{y0:818,y1:846,z:152},plafon:{x:711,y:712,r:21,power:32,adapt:.022}},Va={room:[32,32,217,211.5],walls:[{n:"s",at:32,span:[32,217],color:11775655},{n:"n",at:211.5,span:[32,217],color:11775655},{n:"e",at:32,span:[32,211.5],color:11775655},{n:"w",at:217,span:[32,211.5],color:11775655,open:[37,117]}],facing:{rect:[32.5,33,91,133],h:201},left:{rect:[32.5,153,133,211],h:201},lamp:{x:146,y:104,z:203,power:26,adapt:.02}},Th={walls:[{n:"s",at:725,span:[814,954.5],color:10724776},{n:"n",at:862,span:[814,954.5],color:10724776},{n:"e",at:814,span:[725,862],color:10724776,open:[726,804]},{n:"w",at:954.5,span:[725,862],color:10724776}],racks:[{rect:[913,726.5,953,816.5],h:180,shelves:5,side:2},{rect:[863,820.5,953,860.5],h:180,shelves:5,side:3}],lamp:{x:884.25,y:793.5,power:1.05}},Js=11710122,bn={walls:[{n:"s",at:579,span:[361.5,525],color:Js},{n:"s",at:579,span:[582,607.5],color:Js},{n:"s",at:609.5,span:[524.6,582.4],color:Js,wall:[1,579]},{n:"w",at:525,span:[579,609.9],color:Js,wall:[1,579]},{n:"e",at:582,span:[579,609.9],color:Js,wall:[1,579]},{n:"n",at:862,span:[361.5,607.5],color:Js,open:[452.5,542.5,210,90]},{n:"e",at:361.5,span:[579,862],color:Js},{n:"w",at:607.5,span:[579,862],color:Js,open:[767,857]}],duct:{rect:[553,817,607.5,862],z:217},boiler:{x:458,back:636,w:67.5,body:63.5,deep:64,lip:8,h:171,split:87.5,burner:51},flue:{y:594,z:64,to:525},tank:{x:397,y:650,r:33.5,h:110},blue:{x:380,y:598,r:16,z:[151,188]},grey:{x:584,y:636,r:18,h:52},racks:{x:[363.5,393.5],y:[[706,766],[766,826]],h:130},strips:[[205,822.5,[47,20,30,30,20]],[180,820,[47]],[184,773,[20]],[180,754,[30,47]]],fuses:{x:[408.5,437.5],z:[129,229]},bins:{rect:[569,667,604,757],z:80,colors:[3116885,1722296,15779870]},lamp:{x:484.5,y:720.5,rim:201,power:1.1}},Ao=13026241,cn={room:[877,32,1284,364.5],walls:[{n:"s",at:32,span:[877,1284],color:8368560,open:[946,1215,230]},{n:"e",at:877,span:[32,392],color:8368560},{n:"w",at:1284,span:[32,426.5],color:Ao}],tv:{y:180,z:130,w:145,h:83},cabinet:{y0:72,y1:292,d:42,z0:8,h:40,splits:[[156,163],[218,225]]},speakers:[[879,295,914,321],[879,45.5,914,71.5]],aquarium:{rect:[880,326,915,361],h:84,tank:38},curtains:{rod:[890,1272],z:245,panels:[[899,948],[1213,1262]]},sofa:{x0:1078,x1:1282,y0:46,y1:300,d:98},table:{x:1124,y:204,w:80,l:80,h:42},rug:{x:1124,y:204,r:50},clock:{y:186,z:172,r:40},ac:{y0:246,y1:346,z0:214,z1:244},strip:{x:1279,y:37,h:200,power:6},under:{power:4},tree:{x:1010,y:92,r:50,h:165},moose:[[932,61],[949,73]],gift:{x:938,y:104,w:21,h:21},bauble:{x:1e3,y:176,r:27},lamp:{x:1080,y:205,z:230,power:36,adapt:.008}},ds={walls:[{n:"w",at:1284,span:[426.5,579],color:Ao,open:[426.5,517,230]},{n:"e",at:965.5,span:[552,579],color:Ao},{n:"n",at:552,span:[877,965.5],color:10003376,open:[877,903.5]}],table:{x:1196,y:471.75,l:160,w:80,h:76},chairs:[1157,1235],seat:48,plant:{x:1196,y:471.75,r:21,h:27,leaves:22,blooms:1},floorPlant:{x:1200,y:624,r:42,h:82,leaves:34,blooms:4},pendants:{step:32,z:186,power2:.62,power1:.31}},an={room:[965.5,579,1284,912],walls:[{n:"w",at:1284,span:[579,912],color:Ao},{n:"e",at:965.5,span:[579,912],color:Ao},{n:"n",at:912,span:[965.5,1284],color:Ao,open:[1054,1194,230,93]}],depth:58,top:94.5,thick:3.8,plinth:10,drawers:[41.7,73.8],upper:{z0:151.4,z1:224,mid:189,depth:37},towerH:224,south:{filler:4,doors:[43.5,34.5,34.5,44.5,36.5]},east:{tower:[689.5,750],hob:[789,849],uppers:[750,789,849,911.5]},west:{end:689.5,split:789,sink:[974.6,795.2,1018.6,857.2],bowl:[978,798.5,1015,835.5],tap:[981.2,840.6],uppers:[689.5,737,788,849,911.5]},display:{rect:[1244,654.5,1283.5,689.3],h:224},fridge:{at:[966.5,594.8,686],h:179,d:69,split:645.3},tops:{airfryer:{x:1086,y:892,turn:180},kettle:{x:1046,y:895,turn:180},coffee:{x:1256,y:883,turn:225},thermomix:{x:996,y:891,turn:135},soda:{x:979,y:867.5,turn:90}},blind:{rod:[1023,1225],z:244,span:[1045,1204],bottom:163},stars:[[1049,196],[1072,150],[1095,199],[1118,151],[1141,201],[1164,149],[1187,197],[1210,152]].map(([i,t],e)=>[i,t,e%2===1]),pendant:{x:1124.75,y:744,z:186,a:8,h:50,power:.85},spots:{xs:[1032,1124.75,1217],y:872,power:.42}},um=["plakat_1","plakat_2","plakat_3","obraz","szalik","koszulka"],Ah=["lustro_wc","sypialnia_2","sypialnia_1","panele_pn","pasek_pd","pasek_salon","pasek_rtv","choinka","domki","jadalnia_2","jadalnia_1","kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"],fm=[[383.5,894,932.5,951,-2.5],[383.5,951,932.5,979,-16.5]],cm=(([i,,t])=>(i+t)/2)($n.find(i=>i.id==="salon").rect),Yn={x:[cm-200,cm+200],depth:400,top:Qs+14,board:14,gap:.5,thick:2.5},Af=Array.from({length:Math.floor(Yn.depth/(Yn.board+Yn.gap))},(i,t)=>{let e=-Yn.gap-t*(Yn.board+Yn.gap);return[e-Yn.board,e]}),Wa={x:[383.5,932.5],levels:[[894,952,0,-14,4],[952,981,-14,Qs,2]],skirting:8},ui={over:60,soffit:wh,fascia:297,pitch:30,chimney:[551,575,613,620],chimneyTop:596},Rn={x0:383.5,x1:932.5,y:894},Mh=(i,t,e)=>Array.from({length:e},(n,s)=>i+(t-i)*s/(e-1)),Tr=(()=>{let i=ui.over/2,t=Mh(-i,Ce.w+i,4),e=-i,n=Ce.d+i,s=Ce.d/2;return[[t[0],n],[t[1],n],[t[2],n],[t[3],n],[t[3],s],[t[3],e],[t[2],e],[t[1],e],[t[0],e],[t[0],s]].map(([r,o],l)=>({n:l+1,x:r,y:o,group:[0,3,5,8].includes(l)?"halogen_rogi":"halogen_srodki"}))})(),dm=(()=>{let t=Ce.d+15,e=Rn.y+15,n=Rn.x1-15,s=Rn.x0+15;return[...Mh(Ce.w+15,n,9).map(r=>({x:r,y:t})),...Mh(n,s,12).map(r=>({x:r,y:e})),...Mh(s,-15,9).map(r=>({x:r,y:t}))]})(),Rh=(()=>{let i=[29,33,25,34,38,25,33,27,39,32,40,32,26,23,40,31,28,38,33,25,39,34],t=ui.over+3,e=[[-t,-t],[Ce.w+t,-t],[Ce.w+t,Ce.d+t],[-t,Ce.d+t]],n=[];return e.forEach(([s,r],o)=>{let[l,a]=e[(o+1)%4],c=Math.round(Math.hypot(l-s,a-r)/20);for(let h=0;h<c;h++)n.push({x:s+(l-s)*h/c,y:r+(a-r)*h/c,len:i[n.length%i.length]})}),n})(),ji=[{id:"taras",x:916,y:0,dir:-1,top:230},{id:"taras",x:1245,y:0,dir:-1,top:230},{id:"kinkiet_sypialnia",x:267,y:0,dir:-1,top:230},{id:"kinkiety_wejscie",x:668.5,y:894,dir:1,top:230},{id:"kinkiety_wejscie",x:828,y:894,dir:1,top:230}],Xa=["halogen_rogi","halogen_srodki","led_front","sople","taras","kinkiet_sypialnia","kinkiety_wejscie"],Ch=["wc","garderoba","salon","jadalnia","kuchnia","sypialnia","pokoj_pn","pokoj_pd","lazienka","wiatrolap","spizarnia","kotlownia"];{let i=(n,s)=>{for(let[r,o]of s){if(!Pe[n].includes(r))throw new Error(`Inna wersja three: ${n}`);Pe[n]=Pe[n].replaceAll(r,o)}},t="varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];",e=[["vPointShadowCoord[ i ]","( pointShadowMatrix[ i ] * vPointShadowWorld )"]];i("shadowmap_pars_vertex",[[t,"varying vec4 vPointShadowWorld;"]]),i("shadowmap_vertex",[["vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;","vPointShadowWorld = shadowWorldPosition;"]]),i("shadowmap_pars_fragment",[[t,`varying vec4 vPointShadowWorld;
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];`]]),i("lights_fragment_begin",e),i("shadowmask_pars_fragment",e)}function Gn(i,t,e,n){let s=new Ea(16777215,0,1100,.45);return s.position.set(t,e,n),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{near:10,far:1100}),s.shadow.bias=-1e-4,s.shadow.normalBias=1,s.shadow.radius=3,s.shadow.autoUpdate=!1,s.visible=!1,i.add(s),{tint(r,o){s.color.setRGB(...r.map(l=>l/255),fe),s.intensity=o},refresh(){s.shadow.needsUpdate=!0},set(r,o,l){s.visible=r,s.color.setRGB(...o.map(a=>a/255),fe),s.intensity=l,s.shadow.needsUpdate=!0}}}function Ph(i){let t;return e=>{t??=[...new Set(i())].map(n=>[n,n.color.clone()]);for(let[n,s]of t)n.color.copy(s).multiplyScalar(e)}}var Rf=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Nn(n);return s.colorSpace=fe,s.anisotropy=8,s};function pm({add:i,box:t,rod:e,mat:n}){let s=17,r=()=>(s=s*16807%2147483647)/2147483647,o=n(1776413,{roughness:.5}),l=n(13214546,{roughness:.3,metalness:.4}),a=(b,A,B,I,N,C,D)=>i(new be(b,A,B,28),I,N,C+B/2,D),c=(b,A,B,I,N,C=1,D=1,L=1)=>i(new Me(b,24,16).scale(C,D,L),A,B,I,N),h=(b,A,B,I,[N,C],D,L,U)=>{let R=[];for(let K=0;K<I;K++){let O=r()*Math.PI*2,Z=N+r()*(C-N),k=D*(.2+r()*.8),W=-Math.sin(O),z=Math.cos(O),it=rt=>[b+Math.cos(O)*(1+k*rt*rt),A+Z*(rt-.18*rt*rt*k/D),B+Math.sin(O)*(1+k*rt*rt)];for(let rt=0;rt<5;rt++){let dt=it(rt/5),gt=it((rt+1)/5),pt=L*(1-rt/5),Mt=L*(1-(rt+1)/5),ht=[dt[0]-W*pt,dt[1],dt[2]-z*pt],X=[dt[0]+W*pt,dt[1],dt[2]+z*pt],G=[gt[0]+W*Mt,gt[1],gt[2]+z*Mt],F=[gt[0]-W*Mt,gt[1],gt[2]-z*Mt];R.push(...ht,...X,...G,...ht,...G,...F)}}let V=new Oe;V.setAttribute("position",new ce(R,3)),V.computeVertexNormals(),i(V,U)},u=n(5073724,{side:we}),f=n(3360570,{side:we}),[p,d,y,m]=vi.shelf.rect,[g,v,T]=vi.shelf.trays.map(b=>b+1),_=(d+m)/2;{let b=y-11;a(6,5,12,o,b,T,_),h(b,T+11,_,70,[38,72],13,.45,u);for(let[A,B,I]of[[7,-8,74],[-10,-4,70]])e([b,T+11,_],[b+A,T+I-8,_+B],.25,n(12167288)),c(2.4,n(15128244,{roughness:1}),b+A*1.08,T+I,_+B*1.08,1,3.6,1)}{let b=p+7.5;a(3.6,3.6,9,n(10119989,{roughness:.5}),b,T,_-3),a(3.9,3.9,12,n(14674154,{transparent:!0,opacity:.35,roughness:.1,depthWrite:!1}),b,T,_-3).castShadow=!1,a(2.6,2.6,2,n(12159573),b,T+12,_-3)}t([p+5,d+3,y-5,m-3],v,v+.8,n(5600636,{roughness:1})),a(4.6,3.8,7,o,(p+y)/2,v+.8,_),h((p+y)/2,v+7.5,_,26,[6,10],5,.8,f);{let b=p+9,A=_-5;a(3.2,2.8,5,o,b,g,A),e([b,g+5,A],[b+1,g+13,A],.3,u);for(let[B,I,N]of[[0,13,0],[-3,11,1],[3.5,12,-1],[1,16,1]])c(2.3,n(14256796,{roughness:.9}),b+B,g+I,A+N,1,.7,1),c(.8,n(11026268),b+B,g+I+1,A+N)}{let b=y-9,A=_+3;a(3.6,3.6,.6,o,b,g,A),i(new ln(3.9,.3,8,40).rotateX(Math.PI/2),n(6253170,{roughness:.3}),b,g+1,A),c(5,n(3422011,{roughness:1}),b,g+4.9,A,1,.9,1)}{let{rect:[b,,A,B],top:I}=vi.vanity,N=(b+A)/2+12,C=B-5,D=new ae({roughness:.3,map:Rf(256,256,(L,U,R)=>{L.fillStyle="#19181a",L.fillRect(0,0,U,R);for(let V=0;V<7;V++){let K=r()*U,O=r()*R;L.beginPath(),L.moveTo(K,O);for(let Z=0;Z<6;Z++)L.lineTo(K+=(r()-.3)*50,O+=(r()-.4)*50);L.strokeStyle=V%3?"#b98f45":"#d8d2c8",L.lineWidth=1.5+r()*2.5,L.stroke()}})});a(3.4,3.4,13,D,N,I,C),a(1.4,1.4,2,l,N,I+13,C),a(.5,.5,3,l,N,I+15,C),e([N,I+18,C+1],[N,I+17.6,C-4],.6,l)}let[E,w,x]=Ga.rect,S=Ga.h,Y=(E+x)/2;{let b=w+11;a(6.2,6.2,9,l,Y,S,b),a(6.5,6.5,2,l,Y,S+8,b);let A=S+10;t([Y-3,b-3,Y+3,b+3],A+.4,A+3.5,n(12618302,{roughness:.4})),t([Y-3.4,b-3.4,Y+3.4,b+3.4],A,A+8.5,n(15199726,{transparent:!0,opacity:.4,roughness:.1,depthWrite:!1})).castShadow=!1,a(1.6,1.6,2.5,n(13225168,{roughness:.25,metalness:.35}),Y,A+8.5,b);for(let[B,I]of[[-3,-6],[2,-4],[3,1],[-2,4],[1,7]])e([Y,A+3,b],[Y+B,A+22,b+I],.22,n(12618318))}{let b=w+26,A=42,B=20,I=x-7,N=[[0,6],[3,9.5],[0,13],[31,13],[31,17],[A,9.5],[31,2],[31,6]],C=new Se(N.map(V=>new Ut(...V))),D=V=>V.rotateY(-Math.PI/2),L=n(12853279,{roughness:.5});i(D(new Fe(C,{depth:2,bevelEnabled:!1})),L,I,S,b),t([I-2,b+3,I,b+7],S,S+7,L),t([I-2,b+26,I,b+30],S,S+7,L);let U=new ae({transparent:!0,roughness:.6,depthWrite:!1,map:Rf(840,400,V=>{V.textAlign="center",V.lineJoin="round",V.strokeStyle="#c4201f",V.fillStyle="#f4efe8",V.font="italic bold 170px Georgia, serif",V.lineWidth=34,V.strokeText("Santa",330,142),V.fillText("Santa",330,142),V.font="bold 84px Arial, sans-serif",V.fillText("Stop here!",350,228)})});i(D(new ke(A,B)),U,I-2.15,S+B/2,b+A/2).castShadow=!1;let R=n(16447212,{roughness:.3});for(let[V,K]of[[5,6.7],[11,6.7],[17,6.7],[23,6.7],[29,6.7],[32.4,4.6],[35.6,7],[38.8,9.5],[35.6,12],[32.4,14.4]])c(.7,R,I-2.3,S+K,b+V)}{let{y:b,z:A,w:B,h:I}=vi.wallArt,N=vi.room[0]+.5,C=new ae({roughness:.8,map:Rf(520,560,(U,R,V)=>{U.fillStyle="#27474a",U.fillRect(0,0,R,V),U.fillStyle="#d9bd8e",U.fillRect(10,10,R-20,V-20);let K=(k,W,z,it)=>{U.fillStyle=it;for(let rt of[0,Math.PI/4])U.save(),U.translate(k,W),U.rotate(rt),U.fillRect(-z,-z,2*z,2*z),U.restore()},O=46;for(let k=36;k<R-20;k+=O*.96)for(let W=36;W<V-20;W+=O*.97){if(k>80&&k<R-80&&W>80&&W<V-80)continue;let z=(Math.round(k/O)+Math.round(W/O))%2;K(k,W,13,z?"#1f5a60":"#8a6a45"),K(k,W,6,"#e7d1a8")}U.fillStyle="#e6cfa4",U.fillRect(74,74,R-148,V-148),U.strokeStyle="#9c7a4d",U.lineWidth=3,U.strokeRect(74,74,R-148,V-148);for(let k=130;k<V-100;k+=34)U.beginPath(),U.moveTo(78,k),U.lineTo(R-78,k),U.globalAlpha=.35,U.stroke(),U.globalAlpha=1;let Z=R/2;U.beginPath(),U.moveTo(Z-72,V-118),U.lineTo(Z-72,250),U.arc(Z,250,72,Math.PI,0),U.lineTo(Z+72,V-118),U.closePath(),U.fillStyle="#b4c1c7",U.fill(),U.lineWidth=12,U.strokeStyle="#2c2a28",U.stroke(),U.fillStyle="#6b4c2c",U.font="bold 34px Georgia, serif",U.textAlign="center",U.fillText("TUNISIA",Z,V-84)})}),D=U=>U*B/520,L=n(11571039);t([N,b-B/2,N+1.2,b+B/2],A-I/2,A+I/2,L),i(new ke(B,I).rotateY(Math.PI/2),C,N+1.3,A,b).castShadow=!1,t([N+1.2,b-D(115),N+3.4,b+D(115)],A+I/2-D(150),A+I/2-D(112),n(3116966,{roughness:.6}));for(let[U,R]of[[-1,10119740],[1,2382430]]){let V=i(new Le(.4,D(250),D(72)).translate(0,0,U*D(36)),n(R),N+1.6,A-D(52),b+U*D(76));V.rotation.y=U*1.05}}}var z2=Array.from({length:13},(i,t)=>new re().setHSL(t/12,1,.55)),k2=.62,H2=34;function mm({root:i,mat:t,wallHeight:e,ambient:n,surfaces:s=[]}){let r=new Map,o=(z,it)=>{let rt=t(z,it);return r.has(rt)||r.set(rt,rt.clone()),r.get(rt)},l=new ve;l.userData.tap=["surface","wc"],i.add(l);let a=(z,it,rt=0,dt=0,gt=0,pt=l)=>{let Mt=new Ge(z,it);return Mt.position.set(rt,dt,gt),Mt.castShadow=Mt.receiveShadow=!0,pt.add(Mt),Mt},c=([z,it,rt,dt],gt,pt,Mt,ht)=>a(new Le(rt-z,pt-gt,dt-it),Mt,(z+rt)/2,(gt+pt)/2,(it+dt)/2,ht),h=([z,it,rt,dt],[gt,pt,Mt,ht],X,G,F)=>{let H=new Se([[z,-it],[rt,-it],[rt,-dt],[z,-dt]].map(et=>new Ut(...et)));return H.holes.push(new Mn([[gt,-pt],[Mt,-pt],[Mt,-ht],[gt,-ht]].map(et=>new Ut(...et)))),a(new Fe(H,{depth:G-X,bevelEnabled:!1}).rotateX(-Math.PI/2),F,0,X)},u=(z,it,rt,dt,gt)=>{let pt=new lt(...z),Mt=new lt(...it),ht=a(new be(rt,rt,pt.distanceTo(Mt),12),dt,0,0,0,gt);return ht.position.copy(pt).add(Mt).multiplyScalar(.5),ht.quaternion.setFromUnitVectors(new lt(0,1,0),Mt.sub(pt).normalize()),ht},f=o(15987180,{roughness:.25}),p=o(13225168,{roughness:.25,metalness:.35}),d=o(1776413,{roughness:.5});{let{wall:z,y:it,len:rt,width:dt,top:gt}=vi.toilet,pt=[],Mt=rt*.45;pt.push([0,-dt*.46]);for(let tt=0;tt<=24;tt++){let mt=-Math.PI/2+Math.PI*tt/24;pt.push([Mt+Math.cos(mt)*(rt-Mt),Math.sin(mt)*dt/2])}pt.push([0,dt*.46]);let ht=[[8,.5,.45],[14,.62,.62],[24,.82,.85],[32,.95,.97],[gt-5,.97,.98]],X=pt.length,G=[],F=[];for(let[tt,mt,Tt]of ht)for(let[ft,j]of pt)G.push(z-ft*mt,tt,it+j*Tt);for(let tt=0;tt<ht.length-1;tt++)for(let mt=0;mt<X;mt++){let Tt=tt*X+mt,ft=tt*X+(mt+1)%X;F.push(Tt,ft,Tt+X,ft,ft+X,Tt+X)}for(let tt=1;tt<X-1;tt++)F.push(0,tt+1,tt);let H=new Oe;H.setAttribute("position",new ce(G,3)),H.setIndex(F),H.computeVertexNormals(),a(H,o(15987180,{roughness:.25,side:we}));let et=(tt,mt,Tt)=>a(new Fe(new Se(pt.map(([ft,j])=>new Ut(z-1.5-ft*tt,-(it+j*tt)))),{depth:Tt,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}).rotateX(-Math.PI/2),f,0,mt);et(.96,gt-4.4,1.2),et(.97,gt-1.6,1.4);let nt=vi.flush;c([z-1,it-nt.w/2,z,it+nt.w/2],nt.z-nt.h/2,nt.z+nt.h/2,p),c([z-1.5,it-nt.w/2+2,z-1,it+2.6],nt.z-nt.h/2+2,nt.z+nt.h/2-2,d),c([z-1.5,it+3.2,z-1,it+nt.w/2-2],nt.z-nt.h/2+2,nt.z+nt.h/2-2,d)}{let{rect:[z,it,rt,dt],bottom:gt,top:pt}=vi.vanity,Mt=(z+rt)/2,ht=[z+5,it+4.5,rt-5,dt-10],X=o(3420984,{roughness:.3});h([z+1,it+1,rt-1,dt],ht,gt,pt-4,X),h([z,it,rt,dt],ht,pt-4,pt,f);let G=new Le(ht[2]-ht[0],11,ht[3]-ht[1]);a(G,o(15987180,{roughness:.25,side:qn}),(ht[0]+ht[2])/2,pt-5.6,(ht[1]+ht[3])/2).castShadow=!1,a(new be(2.6,2.6,.8,24),p,Mt,pt-10.6,(ht[1]+ht[3])/2),c([z+1,it+.8,rt-1,it+1.1],pt-16.3,pt-15.7,d),u([Mt-8,pt-19,it-1],[Mt+8,pt-19,it-1],.6,p);for(let F of[-7,7])u([Mt+F,pt-19,it-1],[Mt+F,pt-19,it+1],.4,p);a(new be(2.2,2.4,9,20),p,Mt,pt+4.5,dt-5),u([Mt,pt+6,dt-5],[Mt,pt+5,dt-16],1.1,p),u([Mt,pt+9.5,dt-5],[Mt,pt+12,dt-11],.8,p)}{let{rect:[z,it,rt,dt],h:gt,trays:pt}=vi.shelf,Mt=o(13082472,{roughness:.6}),ht=1.8;for(let X of[z,rt-ht])c([X,it,X+ht,it+ht],0,gt-ht,Mt),c([X,dt-ht,X+ht,dt],0,gt-ht,Mt),c([X,it,X+ht,dt],gt-ht,gt,Mt);for(let X of pt){let G=[z+ht,it+1,rt-ht,dt-1];c(G,X,X+1,d),h(G,[G[0]+1,G[1]+1,G[2]-1,G[3]-1],X+1,X+6,d)}}let y=new ve;y.userData.tap=["lamp","lustro_wc"],y.userData.wall=[1,vi.mirror.wall],i.add(y);let{x:m,z:g,r:v,hook:T,wall:_}=vi.mirror,E=v-2.6,w=E-.7,x=2.4,S=5,Y=z=>z.rotateY(Math.PI);a(new be(v-.6,v-.6,x-.2,64).rotateX(Math.PI/2),d,m,g,_-x/2,y),a(Y(new Xi(E,96)),o(11846087,{roughness:.12}),m,g,_-x,y);let b=new Se().absarc(0,0,v,0,Math.PI*2);b.holes.push(new Mn().absarc(0,0,E,0,Math.PI*2,!0)),a(new Fe(b,{depth:S-x+.2,bevelEnabled:!1,curveSegments:64}),d,m,g,_-S,y);let A=new be(w,E,S-x-.3,96,1,!0).rotateX(Math.PI/2);A.setAttribute("color",new ce(new Float32Array(A.attributes.position.count*3).fill(1),3)),a(A,new on({vertexColors:!0,toneMapped:!1,side:we}),m,g,_-(S+x)/2+.1,y).castShadow=!1;for(let z of[-1,1])u([m,T,_-1.5],[m+z*v*.86,g+v*.5,_-1.5],.6,d,y);a(new be(2.4,2.4,4,24).rotateX(Math.PI/2),d,m,T,_-2,y);let B=document.createElement("canvas");B.width=B.height=256;let I=B.getContext("2d"),N=new Nn(B);N.colorSpace=fe;let C=new Ge(Y(new Xi(w,96)),new on({map:N,transparent:!0,depthWrite:!1,toneMapped:!1}));C.position.set(m,g,_-x-.15),y.add(C);let D=(z,it,rt=1)=>{let dt=it?[new re().setRGB(...it.map(F=>F/255),fe)]:z2,gt=F=>{let H=F*(dt.length-1),et=Math.min(Math.floor(H),Math.max(0,dt.length-2));return dt.length===1?dt[0]:dt[et].clone().lerp(dt[et+1],H-et)},pt=A.attributes.color,Mt=A.attributes.position,ht=new re(14276562);for(let F=0;F<pt.count;F++){let H=z?gt((Math.atan2(Mt.getY(F),Mt.getX(F))/(2*Math.PI)+1)%1):ht;pt.setXYZ(F,H.r,H.g,H.b)}if(pt.needsUpdate=!0,C.visible=z,!z)return;I.globalCompositeOperation="source-over",I.clearRect(0,0,256,256);let X=I.createConicGradient(Math.PI,128,128);for(let F=0;F<=12;F++)X.addColorStop(F/12,`#${gt(F/12).getHexString()}`);I.fillStyle=X,I.fillRect(0,0,256,256),I.globalCompositeOperation="destination-in";let G=I.createRadialGradient(128,128,0,128,128,128);G.addColorStop(0,"rgba(0,0,0,.03)"),G.addColorStop(.55,"rgba(0,0,0,.12)"),G.addColorStop(.82,"rgba(0,0,0,.42)"),G.addColorStop(1,"rgba(0,0,0,1)"),I.fillStyle=G,I.fillRect(0,0,256,256),C.material.opacity=.35+.65*rt,N.needsUpdate=!0};D(!1),pm({add:a,box:c,rod:u,mat:o});let{x:L,y:U,r:R}=vi.plafon,V=new ae({color:16052974,roughness:.4,transparent:!0,opacity:.45,emissive:0}),K=a(new be(R,R-1.5,6,48),V,L,e-4,U);K.castShadow=!1,K.userData.tap=["room","wc"];let O=a(new ln(R,.9,10,64).rotateX(Math.PI/2),o(16052974,{roughness:.4}),L,e-1,U);O.castShadow=!1,O.userData.tap=["room","wc"];let Z=Gn(i,L,e-12,U),k=Ph(()=>[...r.values(),...s]);return{setLamp:D,setPlafon:(z,it,rt=1)=>{Z.set(z,it,H2*(.3+.7*rt)),k(z?n.eye("wc",1/k2-1):1),V.emissive.setRGB(...it.map(dt=>dt/255),fe),V.emissiveIntensity=z?.6+.6*rt:0,V.opacity=z?.8:.45},refreshShadows:Z.refresh}}var qa=new lt;function Ui(i,t,e,n,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),a=Math.PI/4;qa.copy(t),qa[n]=0,qa.normalize();let c=.5*o/(o+l),h=1-qa.angleTo(i)/a;return Math.sign(qa[e])===1?h*c:l/(o+l)+c+c*(1-h)}var ps=class i extends Le{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let a=new lt,c=new lt,h=new lt(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,d=u.length/6,y=new lt,m=.5/o;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(a.x)+c.x*r,u[g+1]=h.y*Math.sign(a.y)+c.y*r,u[g+2]=h.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/d)){case 0:y.set(1,0,0),p[v+0]=Ui(y,c,"z","y",r,n),p[v+1]=1-Ui(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),p[v+0]=1-Ui(y,c,"z","y",r,n),p[v+1]=1-Ui(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),p[v+0]=1-Ui(y,c,"x","z",r,t),p[v+1]=Ui(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),p[v+0]=1-Ui(y,c,"x","z",r,t),p[v+1]=1-Ui(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),p[v+0]=1-Ui(y,c,"x","y",r,t),p[v+1]=1-Ui(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),p[v+0]=Ui(y,c,"x","y",r,t),p[v+1]=1-Ui(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function gm(i,t){try{let e=new Intl.DateTimeFormat("en-GB",{hour:"numeric",minute:"numeric",hourCycle:"h23",timeZone:t}).formatToParts(i);return["hour","minute"].map(n=>+e.find(s=>s.type===n).value)}catch{return[i.getHours(),i.getMinutes()]}}var xm=(i,t)=>[i,t].map(e=>String(e).padStart(2,"0")).join(":");var Ve=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Nn(n);return s.colorSpace=fe,s.anisotropy=8,s},G2={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111",":":"000010000010000"},Ri=new on({colorWrite:!1,depthWrite:!1});function Vn({root:i,mat:t,wallHeight:e,room:n}){let s=new Map,r=[],o=(A,B)=>{let I=t(A,B);return s.has(I)||s.set(I,I.clone()),s.get(I)},l=(A,B={})=>{let I=new ae({map:A,emissiveMap:A,emissive:0,roughness:.95,...B});return r.push(I),I},a=new ve;a.userData.tap=["surface",n],i.add(a);let c=(A,B,I=0,N=0,C=0,D=a)=>{let L=new Ge(A,B);return L.position.set(I,N,C),L.castShadow=L.receiveShadow=!0,D.add(L),L},h=(...A)=>{for(let B of A)B.userData.tap=["room",n],B.castShadow=!1},u=([A,B,I,N],C,D,L,U=0,R=a)=>c(U?new ps(I-A,D-C,N-B,4,U):new Le(I-A,D-C,N-B),L,(A+I)/2,(C+D)/2,(B+N)/2,R),f=(A,B,I,N,C,D,L,U)=>c(new be(A,B,I,28),N,C,D+I/2,L,U),p=(A,B,I,N,C)=>{let D=new lt(...A),L=new lt(...B),U=c(new be(I,I,D.distanceTo(L),8),N,0,0,0,C);return U.position.copy(D).add(L).multiplyScalar(.5),U.quaternion.setFromUnitVectors(new lt(0,1,0),L.sub(D).normalize()),U},d=(A,B,I,N,C,D,L,U)=>{let R=new Me(1,40,24),V=R.attributes.position,K=Z=>Math.sign(Z)*Math.abs(Z)**.45;for(let Z=0;Z<V.count;Z++){let k=V.getX(Z),W=V.getY(Z),z=V.getZ(Z),it=Math.hypot(k,z)||1,rt=Math.max(Math.abs(k),Math.abs(z))/it||1,dt=k/it*it**.6/rt**.8,gt=z/it*it**.6/rt**.8;V.setXYZ(Z,dt*A/2,K(W)*Math.abs(W)**.35*I/2,gt*B/2),R.attributes.uv.setXY(Z,dt/2+.5,gt/2+.5)}R.computeVertexNormals();let O=c(R,N,C,D,L);return O.rotation.z=U,O},y=([A,B,I,N],C,D,L,U,R,V)=>{let K=(k,W,z)=>{let it=new k,[rt,dt,gt,pt]=[A+W,B+W,I-W,N-W];return it.moveTo(rt+z,dt),it.lineTo(gt-z,dt),it.quadraticCurveTo(gt,dt,gt,dt+z),it.lineTo(gt,pt-z),it.quadraticCurveTo(gt,pt,gt-z,pt),it.lineTo(rt+z,pt),it.quadraticCurveTo(rt,pt,rt,pt-z),it.lineTo(rt,dt+z),it.quadraticCurveTo(rt,dt,rt+z,dt),it},O=(k,W,z)=>c(new Fe(k,{depth:z-W,bevelEnabled:!1,curveSegments:10}).rotateX(Math.PI/2),V,0,z,0);O(K(Se,.4,R),C,L);let Z=K(Se,0,R);return Z.holes.push(K(Mn,U,Math.max(R-U*.4,1))),O(Z,C,D)},m=A=>{let B=o(yi.find(I=>I.id===n)?.floor==="panel"?12237498:12169896,{roughness:.7});for(let{n:I,at:N,span:[C,D],open:L,color:U,tile:R,joint:V=C,wall:K}of A){let O=R||o(U,{roughness:.95,side:we}),Z=L?.[3]||0,k=I==="n"||I==="s",W=I==="s"||I==="e"?1:-1,z=e-.2,it=[[C,0]];L&&!Z&&it.push([L[0],0],[L[0],L[2]??gn],[L[1],L[2]??gn],[L[1],0]),it.push([D,0],[D,z],[C,z]);let rt=nt=>nt.map(tt=>new Ut(...tt)),dt=new Se(rt(it));Z&&dt.holes.push(new Mn(rt([[L[0],Z],[L[0],L[2]],[L[1],L[2]],[L[1],Z]])));let gt=new Ni(dt),{position:pt,normal:Mt,uv:ht}=gt.attributes,X=N+W*.4;for(let nt=0;nt<pt.count;nt++){let tt=pt.getX(nt),mt=pt.getY(nt);R&&ht.setXY(nt,(tt-V)/R.userData.w,mt/R.userData.h),k?(pt.setXYZ(nt,tt,mt,X),Mt.setXYZ(nt,0,0,W)):(pt.setXYZ(nt,X,mt,tt),Mt.setXYZ(nt,W,0,0))}(I==="n"||I==="e")&&gt.index.array.reverse();let G=K||[k?1:0,N],F=c(gt,O);F.castShadow=!1,F.userData.wall=G;let H=(nt,tt,mt,Tt,ft,j)=>{let[Lt,Ft]=[N,N+W*mt].sort((Gt,ee)=>Gt-ee),qt=u(k?[nt,Lt,tt,Ft]:[Lt,nt,Ft,tt],Tt,ft,j);qt.castShadow=!1,qt.userData.wall=G};if(H(C,D,2.5,e-5,e-.3,o(15855596,{roughness:.45})),R)continue;let et=8;for(let[nt,tt]of L&&!Z?[[C,L[0]-et],[L[1]+et,D]]:[[C,D]])tt>nt&&H(nt,tt,1.4,.3,6,B)}},g=(A,B,I,N)=>c(new Fe(new Se(A.map(C=>new Ut(...C))),{depth:I-B,bevelEnabled:!1}).rotateX(Math.PI/2),N,0,I,0),v=(A,B,I,N,C,D,L,U,R=1.5)=>{let V=A==="s"||A==="e"?1:-1,K=A==="s"||A==="n",[O,Z]=[B+V*.5,B+V*2].sort((z,it)=>z-it);u(K?[I-C/2,O,I+C/2,Z]:[O,I-C/2,Z,I+C/2],N-D/2,N+D/2,L);let k=new ke(C-2*R,D-2*R).rotateY({s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[A]),W=B+V*2.1;c(k,U,K?I:W,N,K?W:I).castShadow=!1},T=(A,B)=>{let I=new ve;return I.userData.wall=[A,B],a.add(I),I},_=({rod:[A,B],z:I,span:[N,C],bottom:D},L,U,R,V)=>{let K=T(1,L),O=L+U*9,Z=I-9,k=(Z-D)/3;p([A,I,O],[B,I,O],1.1,V,K);for(let W of[A,B])c(new Me(2.4,14,10),V,W,I,O,K);for(let W=0;W<9;W++){let z=N+3+(C-N-6)*W/8;u([z-2.5,O-1.3,z+2.5,O+1.3],Z-.5,I+1.3,R,0,K)}for(let W=0;W<3;W++)u([N,O-.6-W*.5,C,O+.6+W*.5],Z-(W+1)*k+.4,Z-W*k,R,0,K);u([N,O-2.6,C,O+2.6],D-3,D+4,R,1.2,K)},E=(A,B,I)=>{u([A-3,I-11,A+3,I+11],B,B+7.6,o(15855596,{roughness:.45}),1);let N=Ve(128,40,()=>{});c(new ke(20,6).rotateY(Math.PI/2),new on({map:N,toneMapped:!1}),A+3.1,B+3.8,I).castShadow=!1;let C=(D,L)=>{let U=N.image.getContext("2d");U.fillStyle="#05070c",U.fillRect(0,0,128,40),U.fillStyle="#31b8ff",[...xm(D,L)].forEach((R,V)=>[...G2[R]].forEach((K,O)=>K==="1"&&U.fillRect(16+V*20+O%3*5,7+Math.floor(O/3)*5,4,4))),U.fillStyle="#ff4a3d",U.fillRect(100,34,18,3),N.needsUpdate=!0};return C(12,0),C},w=(A,B,I,N,C=29)=>{for(let D=0;D<5;D++){let L=D*1.2566+.3,U=A+Math.cos(L)*C,R=B+Math.sin(L)*C;p([A,12,B],[U,7.5,R],1.8,I),c(new Me(3,12,10),N,U,3.4,R)}f(2.4,2.4,32,I,A,10,B)},x=()=>[...s.values(),...r],S;return{track:A=>(r.push(A),A),group:a,onWall:T,isLamp:h,mat:o,textured:l,add:c,tub:y,box:u,cyl:f,rod:p,cushion:d,prism:g,picture:v,blind:_,pixelClock:E,starBase:w,paintWalls:m,materials:x,respond:(A,B,I=[])=>{S??=[...x().map(N=>[N,N.color.clone(),!0]),...I.map(N=>[N,N.color.clone(),!1])];for(let[N,C,D]of S)N.color.copy(C).multiplyScalar(A),D&&N.emissive.copy(C).multiply(B)}}}var Oi=(i,t)=>{let e=new re(0,0,0),n=new re;for(let{on:s,rgb:r,power:o}of i)s&&e.add(n.setRGB(...r.map(l=>l/255),fe).multiplyScalar(o*t));return e};function _m({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let{onWall:r,mat:o,textured:l,add:a,box:c,cyl:h,rod:u,cushion:f,paintWalls:p,pixelClock:d,materials:y}=Vn({root:i,mat:t,wallHeight:e,room:"sypialnia"}),m=23,g=()=>(m=m*16807%2147483647)/2147483647,v=o(15855596,{roughness:.45}),T=o(4396863,{roughness:.12,metalness:.15}),_=o(12896203,{roughness:.3,metalness:.4}),E=o(1513242,{roughness:.35}),[w,x,S,Y]=ii.room;p(ii.walls);{let{y:K,w:O,len:Z,head:k}=ii.bed,W=K-O/2,z=K+O/2,it=S-k,rt=it-Z;c([rt-4,W-4,it,W],12,36,v),c([rt-4,z,it,z+4],12,36,v),c([rt-4,W,rt,z],12,36,v),c([rt+6,W+6,it-6,z-6],.3,12,E),c([rt,W,it,z],20,50,o(8358540,{roughness:1}),5),c([it,W+9,S-1,z-9],12,96,T);for(let nt of[W-5,z-9])c([it-1,nt,S-.5,nt+14],.3,98,v);let dt=(nt,tt,mt,Tt)=>{nt.fillStyle="#7d62a8";for(let ft=0;ft<6;ft++)nt.save(),nt.translate(tt,mt),nt.rotate(ft*Math.PI/3),nt.beginPath(),nt.ellipse(Tt*.6,0,Tt*.55,Tt*.22,0,0,7),nt.fill(),nt.restore()},gt=nt=>Ve(1024,640,(tt,mt,Tt)=>{let ft=0;for(let[j,Lt,Ft]of nt){tt.fillStyle=Lt,tt.fillRect(ft*mt,0,(j-ft)*mt+1,Tt);let qt=(j-ft)*mt;if(Ft)for(let Gt=0;Gt<Ft;Gt++){let ee=ft*mt+qt*(.15+g()*.7),Qt=Tt*(Gt+.2+g()*.6)/Ft;tt.strokeStyle=Ft>6?"rgba(70,52,92,.75)":"rgba(80,50,110,.6)",tt.lineWidth=2,tt.beginPath(),tt.moveTo(ee,Qt),tt.quadraticCurveTo(ee+(g()-.5)*90,Qt+60,ft*mt+qt*(.2+g()*.6),Math.min(Tt,Qt+130)),tt.stroke(),Ft>6?dt(tt,ee,Qt,20+g()*9):(tt.fillStyle="#d9c9ea",tt.beginPath(),tt.ellipse(ee,Qt,9,4,g()*3,0,7),tt.fill())}ft=j}tt.globalAlpha=.025;for(let j=0;j<40;j++)tt.fillStyle=g()<.5?"#000":"#fff",tt.beginPath(),tt.ellipse(g()*mt,g()*Tt,30+g()*130,6+g()*16,g()*3,0,7),tt.fill();tt.globalAlpha=1}),pt="#33285c",Mt="#a77fc0",G=l(gt([[.1,pt],[.32,Mt,5],[.58,"#4c3a58"],[.86,"#e9e1da",9],[1,pt]])),F=it-38,H=rt-3;for(let[nt,tt]of[[W-7,K-.5],[K+.5,z+7]]){let mt=F-H,Tt=tt-nt,ft=new ps(mt,26,Tt,6,7),j=ft.attributes.position;for(let Lt=0;Lt<j.count;Lt++){let Ft=j.getX(Lt)/mt,qt=j.getZ(Lt)/Tt;ft.attributes.uv.setXY(Lt,.5-Ft,.5-qt)}a(ft,G,(H+F)/2,48,(nt+tt)/2)}let et=l(Ve(128,128,nt=>{nt.fillStyle=Mt,nt.fillRect(0,0,128,128),nt.fillStyle=pt,nt.fillRect(0,78,128,50)}));for(let nt of[-1,1])f(46,74,16,et,it-22,58,K+nt*45,.35)}let b=(K,O,Z,k)=>{let W=o(4864562),z=o(11545186,{roughness:.7,side:we});h(2.6,2,12,o(14279910,{transparent:!0,opacity:.5,roughness:.1,depthWrite:!1}),K,O,Z).castShadow=!1;let it=[K,O+2,Z];for(let rt=1;rt<=7;rt++){let dt=[K+Math.sin(rt*.9)*3-rt*.7,O+2+k*rt/7,Z+Math.cos(rt*1.3)*3];if(u(it,dt,.3,W),it=dt,rt>2)for(let gt=0;gt<5;gt++){let pt=gt*1.257+rt;a(new Me(2,10,6).scale(1,.35,.7),z,dt[0]+Math.cos(pt)*2,dt[1],dt[2]+Math.sin(pt)*2).rotation.set(.4,-pt,.3)}}};for(let[K,O]of ii.stands){let{w:Z,d:k,h:W}=ii.stand,z=S-1-k,it=K-Z/2,rt=K+Z/2;c([z+1.6,it,S-1,rt],2,W-2,v),c([z-.5,it-.5,S-1,rt+.5],W-2,W,v),c([z,it+.4,z+1.6,rt-.4],W/2+.3,W-2.4,T),c([z,it+.4,z+1.6,rt-.4],2.4,W/2-.3,v);for(let Mt of[W*.73,W*.28])u([z-1.6,Mt,K-8],[z-1.6,Mt,K+8],.6,_);let dt=S-17,gt=K-O*3;h(5,5.5,1.5,v,dt,W,gt),h(.7,.7,7,_,dt,W+1.5,gt),h(8,5.5,13,o(15327437,{roughness:.9}),dt,W+8,gt),b(S-9,W,K+O*15,34);let pt=c([S-32,K+O*8-6,S-30.6,K+O*8+6],W,W+17,O>0?o(15129796):o(3811874));if(pt.rotation.z=-.15,O<0){let Mt=S-27,ht=K+14;h(3.6,3.6,.6,E,Mt,W,ht),a(new ln(3.9,.3,8,40).rotateX(Math.PI/2),o(6253170,{roughness:.3}),Mt,W+1,ht),a(new Me(5,28,18).scale(1,.9,1),o(3422011,{roughness:1}),Mt,W+4.9,ht)}}let A;{let{y0:K,y1:O,d:Z,h:k}=ii.chest,W=w+1.5,z=W+Z,it=O-K,rt=it*.33;c([W,K,z-1.8,O],2,k-2,v),c([W,K-.6,z+.6,O+.6],k-2,k,v);for(let[X,G]of[[K,K+rt],[O-rt,O]]){c([z-1.8,X+.3,z,G-.3],2.4,k-2.4,v);let F=(X+G)/2;u([z+1.8,k-13,F-9],[z+1.8,k-13,F+9],.7,_)}let dt=(k-4.8)/4;for(let X=0;X<4;X++){c([z-1.8,K+rt+.3,z,O-rt-.3],2.4+X*dt+.3,2.4+(X+1)*dt-.3,T);let G=2.4+(X+.72)*dt,F=(K+O)/2;u([z+1.8,G,F-10],[z+1.8,G,F+10],.7,_)}let gt=(K+O)/2,pt=W+14,{w:Mt,h:ht}=ii.tv;c([pt-2,gt-Mt/2,pt+1.6,gt+Mt/2],k+7,k+7+ht,E),c([pt+1.6,gt-Mt/2+1,pt+1.8,gt+Mt/2-1],k+8.5,k+6+ht,o(723984,{roughness:.12}));for(let X of[-1,1])u([pt,k+7,gt+X*12],[pt+15,k+.8,gt+X*30],.8,_),u([pt,k+7,gt+X*12],[pt-9,k+.8,gt+X*26],.8,_);c([z-25,gt-24,z-2,gt+24],k,k+.4,o(2828846,{roughness:1})),A=d(z-11,k+.4,gt)}{let K=Ve(256,512,(O,Z,k)=>{O.fillStyle="#6d4660",O.fillRect(0,0,Z,k);for(let W=0;W<9e3;W++)O.fillStyle=["rgba(150,108,134,.5)","rgba(62,34,54,.5)","rgba(112,72,98,.6)"][W%3],O.fillRect(g()*Z,g()*k,2,3)});c(ii.rug,.4,2.2,l(K,{roughness:1}),.8)}{let{rod:[K,O],z:Z,panels:k}=ii.curtains,W=r(1,x),z=x+11,it=o(15328993,{roughness:1,side:we});u([K,Z,z],[O,Z,z],1.2,_,W);for(let rt of[K,O])a(new Me(2.2,16,12),_,rt,Z,z,W);for(let[rt,dt]of k){let gt=Math.round((dt-rt)/11),pt=new ke(dt-rt,Z+2,gt*10,1),Mt=pt.attributes.position;for(let ht=0;ht<Mt.count;ht++)Mt.setZ(ht,Math.sin((Mt.getX(ht)/(dt-rt)+.5)*gt*Math.PI*2)*(Mt.getY(ht)>0?3.6:4.8));pt.computeVertexNormals(),a(pt,it,(rt+dt)/2,(Z+4)/2+1,z,W)}}{let{x:K,z:O,w:Z,h:k}=ii.picture,W=l(Ve(128,176,z=>{z.fillStyle="#e6dcd0",z.fillRect(0,0,128,176),z.fillStyle="rgba(120,80,104,.8)";for(let[it,rt,dt]of[[60,60,9],[34,104,12],[98,96,9],[84,136,12]])z.beginPath(),z.ellipse(it,rt,dt,dt*.55,.3,0,7),z.fill()}));c([K-Z/2,Y-2,K+Z/2,Y-.5],O-k/2,O+k/2,o(11041605,{roughness:.4})),a(new ke(Z-3,k-3).rotateY(Math.PI),W,K,O,Y-2.1).castShadow=!1;for(let[z,it]of ii.switches)c([z,Y-1.6,it,Y-.4],101,109,v)}let{x:B,y:I,canopy:N,pendants:C}=ii.chandelier,D=new ae({color:10984075,roughness:.5,transparent:!0,opacity:.35,depthWrite:!1}),L=[a(new be(N,N,3,48),D,B,e-3,I),a(new ln(N,.7,8,64).rotateX(Math.PI/2),o(10984075),B,e-3,I)];for(let K of L)K.castShadow=!1,K.raycast=()=>{};let U=(()=>{let K=[[-11,5.5],[-5,8],[2,8],[8,6],[11,3.5]],O=7,Z=(W,z)=>{let it=(z+W%2/2)/O*Math.PI*2;return new lt(Math.cos(it)*K[W][1],K[W][0],Math.sin(it)*K[W][1])},k=[];for(let W=0;W<K.length;W++)for(let z=0;z<O;z++)k.push([Z(W,z),Z(W,z+1)]),W+1<K.length&&k.push([Z(W,z),Z(W+1,z)],[Z(W,z),Z(W+1,W%2?z+1:z-1)]);return k})(),R={};for(let[K,O]of[["sypialnia_2",ii.chandelier.power2],["sypialnia_1",ii.chandelier.power1]]){let Z=new ve;Z.userData.tap=["lamp",K],i.add(Z);let k=new ae({color:14203274,roughness:.4,emissive:0}),W=new ae({color:15921128,roughness:.4,emissive:0}),z=C[K];for(let[rt,dt,gt]of z){let pt=B+rt,Mt=I+dt,ht=e-gt;u([pt,e-4,Mt],[pt,ht+11,Mt],.25,o(13617858),Z).castShadow=!1;let X=new ei(new be(.38,.38,1,5),k,U.length),G=new An;U.forEach(([F,H],et)=>{G.position.copy(F).add(H).multiplyScalar(.5),G.scale.set(1,F.distanceTo(H),1),G.quaternion.setFromUnitVectors(new lt(0,1,0),H.clone().sub(F).normalize()),G.updateMatrix(),X.setMatrixAt(et,G.matrix)}),X.position.set(pt,ht,Mt),Z.add(X),a(new Me(12,12,8),Ri,pt,ht,Mt,Z).castShadow=!1,a(new Me(4.2,20,14),W,pt,ht,Mt,Z).castShadow=!1}let it=rt=>z.reduce((dt,gt)=>dt+gt[rt],0)/z.length;R[K]={bulb:Gn(i,B+it(0),e-it(2),I+it(1)),cage:k,glow:W,power:O,on:!1}}let V=Ph(()=>[...y(),s]);return{setTime:A,refreshShadows(){for(let K of Object.values(R))K.bulb.refresh()},setLamp(K,O,Z,k=1){let W=R[K];W.on=O,W.bulb.set(O,Z,W.power*(.3+.7*k)),W.glow.emissive.setRGB(...Z.map(it=>it/255),fe),W.cage.emissive.copy(W.glow.emissive),W.glow.emissiveIntensity=O?1:0,W.cage.emissiveIntensity=O?.35:0;let z=Object.values(R).reduce((it,rt)=>it+(rt.on?rt.power:0),0);V(z?n.eye("sypialnia",z*ii.chandelier.adapt):1)}}}var ym=["sypialnia_2","sypialnia_1"];function ms(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new Oe;a.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+h);h+=i[f].attributes.position.count}a.setIndex(u)}for(let h in r){let u=vm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let y=0;y<o[h].length;++y)p.push(o[h][y][f]);let d=vm(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(d)}}}return a}function vm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?hi:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),l=new mi(o,e,n),a=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=a/e;for(let f=0,p=h.count;f<p;f++)for(let d=0;d<e;d++){let y=h.getComponent(f,d);l.setComponent(f+u,d,y)}}else o.set(h.array,a);a+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var V2=new Float64Array(1),Kw=new Int32Array(V2.buffer);function bm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=41,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:h,box:u,cyl:f,rod:p,cushion:d,picture:y,blind:m,starBase:g,paintWalls:v,respond:T}=Vn({root:i,mat:t,wallHeight:e,room:"pokoj_pn"}),[_,E,w,x]=Ze.room,S=a(15724011,{roughness:.5}),Y=a(14924206,{roughness:.6}),b=a(1776672,{roughness:.55}),A=a(12172223,{roughness:.3,metalness:.4}),B=a(13608563,{roughness:.6});v(Ze.walls);{let[ht,X,G,F]=Ze.sofa,H=c(Ve(64,128,(tt,mt,Tt)=>{for(let ft=0;ft<Tt;ft++){let j=Math.abs(Math.sin(ft/Tt*Math.PI*4))**.6;tt.fillStyle=`rgb(${34+44*j},${40+48*j},${52+54*j})`,tt.fillRect(0,ft,mt,1)}tt.globalAlpha=.1;for(let ft=0;ft<40;ft++)tt.fillStyle=o()<.5?"#000":"#cfd6e6",tt.fillRect(o()*mt,o()*Tt,12,5)}),{roughness:1});H.map.wrapS=H.map.wrapT=Tn;let et=tt=>{let{position:mt,uv:Tt}=tt.geometry.attributes;for(let ft=0;ft<mt.count;ft++)Tt.setXY(ft,mt.getZ(ft)/60,(mt.getX(ft)-mt.getY(ft))/13);return tt};et(u([ht+2,X,G,F],2,42,H,4)),et(u([ht+2,X+5,ht+17,F-5],40,74,H,5));let nt=(X+F)/2;for(let tt of[-1,1])et(d(50,82,20,H,ht+27,63,nt+tt*42,-1.2)),et(h(new mr(11,52,8,20).rotateZ(Math.PI/2),H,ht+52,52,nt+tt*((F-X)/2-12)))}{let{rect:[ht,X,G,F],h:H}=Ze.desk;u([ht,X,G,F],H-2.5,H,b,1);for(let qt of[ht+20,G-20])u([qt-3.5,X+2,qt+3.5,F-2],.4,3.5,b),u([qt-4,X+25,qt+4,X+33],3,H-2,b);let et=ht+23,nt=X+28,tt=17,mt=[];f(tt+3,tt+4,1.5,S,et,H,nt),f(tt,tt-1,10,S,et,H+1.5,nt);for(let qt=0;qt<14;qt++){let Gt=qt/14*Math.PI*2,ee=(Qt,he)=>new lt(Math.cos(Gt)*Qt,he,Math.sin(Gt)*Qt);mt.push(new Pn(new Xn([ee(tt-1,11),ee(tt-1,28),ee(tt-1,44),ee(tt*.8,53),ee(tt*.4,58),ee(1,60)]),14,.22,4))}for(let qt=14;qt<46;qt+=4)mt.push(new ln(tt-1,.18,4,32).rotateX(Math.PI/2).translate(0,qt,0));h(ms(mt.map(qt=>qt.toNonIndexed())),S,et,H,nt),f(4,5,3,S,et,H+59,nt),p([et-tt+1,H+24,nt],[et+tt-1,H+24,nt],.7,B);let Tt=G-38,ft=X+22;f(7,7.5,1.5,S,Tt,H,ft),p([Tt,H+1,ft],[Tt,H+32,ft],1,S),u([Tt-20,ft-2.5,Tt+2,ft+2.5],H+31,H+33,S,.8);let j=qt=>a(qt,{transparent:!0,opacity:.85,roughness:.25});[15186123,15116740,10476754].forEach((qt,Gt)=>u([G-25,X+4,G-4,X+32],H+Gt*9,H+Gt*9+8.4,j(qt),1));let Lt=93,Ft=E-1;u([691,Ft-5,701,Ft+5],Lt,Lt+14,a(16053490,{transparent:!0,opacity:.8})),h(new Ts(8,7,4).rotateY(Math.PI/4),S,696,Lt+17.5,Ft),f(.8,.8,8,B,724,Lt,Ft);for(let qt=0;qt<4;qt++)u([715+qt*2,Ft-.8,733-qt*2,Ft+.8],Lt+7+qt*6,Lt+13+qt*6,S);u([752,Ft-6,772,Ft+6],Lt,Lt+16,a(14258096)),[8367690,14205258,13194828,15328474].forEach((qt,Gt)=>u([754+Gt*4,Ft-4,757+Gt*4,Ft+4],Lt+1,Lt+24-Gt*2,a(qt)))}{let{x:ht,y:X}=Ze.chair;g(ht,X,S,S),u([ht-22,X-22,ht+22,X+20],42,49,a(14258069,{roughness:.9}),3);let G=u([ht-20,X+20,ht+20,X+24],56,96,S,1.9);G.rotation.x=.12,u([ht-3,X+14,ht+3,X+24],42,60,S);for(let F of[-1,1])p([ht+F*21,45,X],[ht+F*26,64,X],1,S),u([ht+F*26-2.5,X-12,ht+F*26+2.5,X+10],64,66.5,S,1);h(new be(14,11,34,28,1,!0),a(2237223,{side:we}),Ze.desk.rect[2]-42,17.5,Ze.desk.rect[1]+22)}let I=(ht,X,G)=>{p([ht,X,G],[ht-3,X,G],.8,Y),h(new Me(2,14,10).scale(.6,1,1),S,ht-3.4,X,G)},N=([ht,X,G,F],H)=>{u([ht-1.5,X-1,G,F+1],H-2.5,H,Y);for(let et of[X,F-4])for(let nt of[ht,G-5])u([nt,et,nt+5,et+4],.3,H-2.5,S)},C=a(9276298),D=(ht,X,G,F,H)=>{u([ht+.5,X,ht+1.5,G],F,H,C),u([ht,X+.4,ht+1.4,G-.4],F+.4,H-.4,S)};{let ht=Ze.wardrobe.rect,X=Ze.wardrobe.h,[G,F,H,et]=ht,nt=(F+et)/2;N(ht,X),u([G+1.5,F+1,H,et-1],9,X-2.5,S),D(G+.3,F+4,nt,35,X-6),D(G+.3,nt,et-4,35,X-6),D(G+.3,F+4,et-4,12,32),u([G,F+4,G+1.5,et-4],32,34,Y);for(let tt of[-1,1])I(G,98,nt+tt*6),I(G,22,nt+tt*26)}{let ht=Ze.chest.rect,X=Ze.chest.h,[G,F,H,et]=ht,nt=(F+et)/2;N(ht,X),u([G+1.5,F+1,H,et-1],9,X-2.5,S);for(let[j,Lt]of[[F+4,nt],[nt,et-4]])for(let[Ft,qt]of[[31,55],[55,X-4]])D(G+.3,j,Lt,Ft,qt),I(G,(Ft+qt)/2,(j+Lt)/2);D(G+.3,F+4,et-4,11,28),u([G,F+4,G+1.5,et-4],28,30,Y);for(let j of[-1,1])I(G,19,nt+j*28);let tt=104,mt=new Se;mt.moveTo(-tt/2,0),mt.lineTo(tt/2,0),mt.lineTo(tt/2,62),mt.bezierCurveTo(tt/2-14,74,34,62,24,72),mt.bezierCurveTo(12,84,-12,84,-24,72),mt.bezierCurveTo(-34,62,-tt/2+14,74,-tt/2,62),h(new Fe(mt,{depth:1.8,bevelEnabled:!1,curveSegments:20}).rotateY(-Math.PI/2),S,H-3,X,nt).userData.keep=!0;let Tt=new Xi(1,48).scale(17,23,1).rotateY(-Math.PI/2);h(Tt,a(11450818,{roughness:.08,metalness:.35}),H-5,X+40,nt);let ft=[15316899,15785082,12034012,9422746,15986664,14252175];for(let j of[-1,1]){u([H-18,nt+j*(tt/2)-.8,H-4,nt+j*(tt/2)+.8],X,X+60,S);for(let Lt of[16,34,50]){h(new be(13,13,1.4,20,1,!1,j>0?Math.PI:-Math.PI/2,Math.PI/2),S,H-5,X+Lt,nt+j*(tt/2-1));for(let Ft=0;Ft<2;Ft++){let qt=7+o()*5;f(1.5,1.6,qt,a(ft[Math.floor(o()*6)],{roughness:.4}),H-8-Ft*3,X+Lt+.7,nt+j*(tt/2-4-Ft*3))}}}for(let[j,Lt]of[[-34,15255245],[4,2763310],[30,15044533]])u([H-28,nt+j-8,H-16,nt+j+8],X,X+7,a(Lt),1)}{let ht=Ze.shelf.rect,X=Ze.shelf.h,[G,F,H,et]=ht;N(ht,X),u([H-1.5,F,H,et],9,X-2,S);for(let tt of[F,et-1.8])u([G,tt,H,tt+1.8],6,X-2,S);for(let tt of[30,62,84,106])u([G+1,F,H,et],tt-2,tt,S);D(G+.3,F+4,et-4,10,27);for(let tt of[-1,1])I(G,18,(F+et)/2+tt*20);u([G+5,F+5,H-4,F+36],30,52,a(2068374),2),u([G+5,F+40,H-4,et-5],30,52,a(9083445),2);for(let tt=0;tt<13;tt++){let mt=12+o()*7;u([H-22,F+6+tt*3.4,H-4,F+9+tt*3.4],62,62+mt,a([6000442,13589068,4157360,15058250,14253992][tt%5]))}[[84,15380934,12],[84,15786692,40],[106,15770938,10],[106,6268632,38],[106,13208122,56]].forEach(([tt,mt,Tt])=>u([H-28,F+Tt,H-6,F+Tt+15],tt,tt+12,a(mt),1.5));let nt=new ve;nt.position.set(G+20,X,(F+et)/2),nt.rotation.y=-.3,l.add(nt),u([-1.5,-36,1.5,36],4,47,b,1,nt),u([-7,-12,7,12],0,1,b,0,nt),u([-1,-3,1,3],1,5,b,0,nt),u([-1.8,-34.5,-1.5,34.5],6,45.5,a(723984,{roughness:.12}),0,nt)}{let{rect:[ht,X,G,F],h:H}=Ze.trolley;for(let et of[ht,G-2])for(let nt of[X,F-2])u([et,nt,et+2,nt+2],.3,H,B);for(let et of[10,38,66]){u([ht+1,X+1,G-1,F-1],et,et+1.5,S);for(let nt of[X+1,F-2.4])u([ht+1,nt,G-1,nt+1.4],et,et+10,S);for(let nt of[ht+1,G-2.4])u([nt,X+1,nt+1.4,F-1],et,et+10,S)}u([ht+6,X+5,G-6,F-6],11.5,26,a(14197705),1),u([ht+6,X+5,G-6,F-6],39.5,52,a(14276826),1),[[15311807,9,9],[10121144,20,12],[15326411,13,22]].forEach(([et,nt,tt])=>h(new Me(6,18,14),a(et,{roughness:1}),ht+nt,74,X+tt))}{let ht=c(Ve(256,420,(ft,j,Lt)=>{ft.fillStyle="#a2a4a6",ft.fillRect(0,0,j,Lt);for(let Ft=0;Ft<700;Ft++)ft.fillStyle=Ft%2?"rgba(200,202,204,.13)":"rgba(112,115,119,.12)",ft.beginPath(),ft.ellipse(o()*j,o()*Lt,6+o()*14,3+o()*6,o()*3,0,7),ft.fill()}),{roughness:1});u(Ze.rug,.4,3,ht,1.2);let{x:X,ys:G,a:F,h:H}=Ze.tables,et=F/2,nt=c(Ve(256,256,ft=>{ft.fillStyle="#d9c3a4",ft.fillRect(0,0,256,256),ft.strokeStyle="rgba(140,110,78,.4)",ft.lineWidth=1.6;for(let j=5;j<128;j+=6)ft.beginPath(),ft.arc(128,128,j,0,7),ft.stroke()}));G.forEach((ft,j)=>{u([X-et,ft-et,X+et,ft+et],H-1.8,H,b),u([X-et,ft-et,X+et,ft+et],3,4.8,b);for(let Ft of[-1,1])u([X-et,ft+Ft*(et-.9)-.9,X+et,ft+Ft*(et-.9)+.9],3,H,b);let Lt=j?ft+et:ft-et;for(let Ft=0;Ft<9;Ft++)u([X-et+1+Ft*5,Lt-.7,X-et+4+Ft*5,Lt+.7],3.5,H-2,B);f(20,20,.7,nt,X,H,ft)});let tt=G[0]-2,mt=[10230847,13187688,11740238];f(3.4,2.8,15,a(14674670,{transparent:!0,opacity:.45,roughness:.1,depthWrite:!1}),X,H+.7,tt).castShadow=!1;for(let ft=0;ft<7;ft++){let j=ft?6:0,Lt=ft*1.047,Ft=X+Math.cos(Lt)*j,qt=tt+Math.sin(Lt)*j,Gt=H+(ft?24:27);p([X,H+3,tt],[Ft,Gt,qt],.3,a(5143109)),h(new xr(4,1),a(mt[ft%3],{roughness:.9,flatShading:!0}),Ft,Gt,qt)}let Tt=c(Ve(64,64,ft=>{ft.fillStyle="#f0ead9",ft.fillRect(0,0,64,64);for(let j=0;j<26;j++){ft.fillStyle=["#2f62b5","#c23a3a","#2f9c77"][j%3];let Lt=j*2.4,Ft=6+j;ft.fillRect(29+Math.cos(Lt)*Ft,29+Math.sin(Lt)*Ft,6,6)}}));f(5.5,5.5,1.4,Tt,X,H+.7,G[1])}let L={};{let ht=c(Ve(512,128,(mt,Tt,ft)=>{mt.fillStyle="#efe6e6",mt.fillRect(0,0,Tt,ft);for(let j=0;j<15;j++){let Lt=18+j*34,Ft=26+j%3*36;if(mt.fillStyle=["#eba9b8","#cfe3dc","#f0d9b5"][j%3],j%3){mt.beginPath();for(let qt=0;qt<10;qt++){let Gt=qt*Math.PI/5,ee=qt%2?4:9;mt.lineTo(Lt+Math.sin(Gt)*ee,Ft-Math.cos(Gt)*ee)}mt.fill()}else mt.beginPath(),mt.moveTo(Lt,Ft-12),mt.quadraticCurveTo(Lt+4,Ft+2,Lt+15,Ft+10),mt.lineTo(Lt-15,Ft+10),mt.quadraticCurveTo(Lt-4,Ft+2,Lt,Ft-12),mt.fill()}}));m(Ze.blind,E,1,ht,A);let{y:X,z:G,r:F}=Ze.clock,H=a(13214285,{roughness:.3,metalness:.5}),et=c(Ve(256,256,mt=>{for(let Tt=0;Tt<16;Tt++)mt.fillStyle=Tt%2?"#e3bcc0":"#f4efee",mt.fillRect(Tt*16,0,16,256);mt.fillStyle="#a8843a",mt.font="600 26px system-ui, sans-serif",mt.textAlign="center",mt.textBaseline="middle";for(let Tt=1;Tt<=12;Tt++)mt.fillText(Tt,128+Math.sin(Tt*Math.PI/6)*100,128-Math.cos(Tt*Math.PI/6)*100)}));h(new Xi(F-.6,48).rotateY(Math.PI/2),et,_+2.4,G,X).castShadow=!1,h(new be(F,F,1.8,48).rotateZ(Math.PI/2),H,_+1.4,G,X),h(new ln(F,.9,10,56).rotateY(Math.PI/2),H,_+2.4,G,X);for(let[mt,Tt]of[["h",8],["m",12.5]])L[mt]=h(new be(.35,.35,Tt,8).translate(0,Tt/2,0),H,_+3,G,X);let nt=Ze.poster,tt=c(Ve(192,264,(mt,Tt,ft)=>{mt.fillStyle="#efe3df",mt.fillRect(0,0,Tt,ft),mt.fillStyle="#8d8763",mt.fillRect(16,18,Tt-32,ft-36),mt.fillStyle="#241f1c";for(let j=0;j<150;j++)mt.beginPath(),mt.ellipse(22+o()*(Tt-44),24+o()*(ft-48),4+o()*4,3+o()*3,o()*3,0,7),mt.fill();mt.fillStyle="#e6b6cf",mt.font="700 27px system-ui, sans-serif",mt.textAlign="center",["MORE","AMOUR","AND","BISOUS","PLEASE"].forEach((j,Lt)=>mt.fillText(j,Tt/2,68+Lt*38))}));y("w",w,nt.y,nt.z,nt.w,nt.h,a(14857908,{roughness:.6}),tt,2.5);for(let[mt,Tt]of Ze.switches)u([mt,x-1.6,Tt,x-.4],101,109,S)}let U=new ve;U.userData.tap=["lamp","panele_pn"],i.add(U);let R=new ae({color:15329510,roughness:.5,emissive:0});for(let[ht,X]of Ze.tiles.cells){let{x:G,z:F,a:H}=Ze.tiles;u([G+ht*H+.15,x-2.4,G+(ht+1)*H-.15,x-.5],F+X*H+.15,F+(X+1)*H-.15,R,.4,U).castShadow=!1}u([Ze.tiles.x+1,x-2.4,Ze.tiles.x+7,x-.5],Ze.tiles.z-4,Ze.tiles.z,S);let{x:V,y:K,r:O,top:Z,bottom:k}=Ze.lamp,W=new ve,z=a(15132650,{roughness:.5,side:we,flatShading:!0}),it=a(11777209,{roughness:.5,side:we,flatShading:!0});{i.add(W),W.userData.tap=["room","pokoj_pn"];let ht=14,X=4,G=(et,nt)=>{let tt=(et+nt%2/2)/ht*Math.PI*2;return[Math.cos(tt)*O,k+(Z-k)*nt/X,Math.sin(tt)*O]},F=[],H=[];for(let et=0;et<X;et++)for(let nt=0;nt<ht;nt++){let tt=et%2;F.push(...G(nt,et),...G(nt+tt,et+1),...G(nt+1,et)),H.push(...G(nt,et+1),...G(nt+1,et+1),...G(nt+1-tt,et))}for(let[et,nt]of[[F,z],[H,it]]){let tt=new Oe;tt.setAttribute("position",new ce(et,3)),tt.computeVertexNormals(),h(tt,nt,V,0,K,W)}f(4,4,7,S,V,e-7.5,K,W).castShadow=!1,p([V,Z-12,K],[V,e-5,K],.4,S,W).castShadow=!1}let rt=new ae({color:16052974,roughness:.4,emissive:0}),dt=k+13;h(new Me(4.5,20,14),rt,V,dt,K,W).castShadow=!1;let gt={bulb:Gn(i,V,dt,K),on:!1,rgb:[255,255,255],power:0},pt={bulb:Gn(i,Ze.tiles.x+28,Ze.tiles.z+22,x-16),on:!1,rgb:[255,255,255],power:0},Mt=(ht,X,G,F,H,et)=>{Object.assign(ht,{on:F,rgb:H,power:G*(.3+.7*et)}),ht.bulb.set(F,H,ht.power),X.emissive.setRGB(...H.map(tt=>tt/255),fe),X.emissiveIntensity=F?.4+.6*et:0;let nt=[gt,pt].reduce((tt,mt)=>tt+(mt.on?mt.power:0),0);T(nt?n.eye("pokoj_pn",nt*Ze.lamp.adapt):1,Oi([gt,pt],.006),[s])};return{setTime(ht,X){L.m.rotation.x=-X*Math.PI/30,L.h.rotation.x=-(ht%12+X/60)*Math.PI/6},refreshShadows(){gt.bulb.refresh(),pt.bulb.refresh()},setCeiling(ht,X,G=1){Mt(gt,rt,Ze.lamp.power,ht,X,G)},setTiles(ht,X,G=1){Mt(pt,R,Ze.tiles.power,ht,X,G)}}}function Sm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=77,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:h,box:u,cyl:f,rod:p,prism:d,picture:y,blind:m,pixelClock:g,starBase:v,paintWalls:T,respond:_}=Vn({root:i,mat:t,wallHeight:e,room:"pokoj_pd"}),[E,w,x,S]=nn.room,Y=a(15526630,{roughness:.5}),b=a(5592410,{roughness:.6}),A=a(3618362,{roughness:.6}),B=a(1579292,{roughness:.5}),I=a(11117723,{roughness:.35,metalness:.4}),N=a(13181995,{roughness:.8}),C=a(2377375,{roughness:.8});T(nn.walls);let D={},L=new ci(new Uint8Array([214,212,207,255]),1,1);L.colorSpace=fe,L.needsUpdate=!0;let U=(G,F)=>(D[G]={material:c(L,F)}).material,R=E+.8,V=R+nn.depth;for(let[G,[F,H]]of nn.shelves.entries()){let et=nn.corner.h,nt=(F+H)/2;u([R,F,R+1.5,H],2,et-2,A);for(let mt of[F,H-1.8])u([R,mt,V-1.5,mt+1.8],.3,et-2,b);u([R,F-.4,V+.8,H+.4],et-2.5,et,b);let tt=[42,78,122,155];for(let mt of tt)u([R,F+1,V-2,H-1],mt-2,mt,b);u([V-2,F+.4,V,H-.4],2,40,Y),u([V,nt-15,V+2.4,nt+15],30,36,A),tt.forEach((mt,Tt)=>{let ft=F+5;for(;ft<H-8;){let j=G?2+o()*2:5+o()*7,Lt=G?16+o()*8:5+o()*13;u([R+6,ft,R+(G?20:17+o()*9),ft+j],mt,mt+Lt,a((G?[2303534,13059901,15328474,3112847,14197306,3495055]:[7303799,5016133,9067062,3895216,14251823,12172480])[Math.floor(o()*6)])),ft+=j+(G?.3:2+o()*6),G&&o()<.07*(Tt+1)&&(ft+=9)}})}let K,O=(G,F,H,et,nt,tt,mt)=>{let Tt=(F+H)/2,ft=(nt-et)/tt;for(let[j,Lt]of[[F,Tt],[Tt,H]])for(let Ft=0;Ft<tt;Ft++)u([j+.3,mt,Lt-.3,mt+1.8],et+Ft*ft+.35,et+(Ft+1)*ft-.35,Y,0,G)},Z=(G,F,H)=>{let et=new ve;return et.position.set(G,0,F),et.rotation.y=H,l.add(et),et};{let{y0:G,y1:F,h:H}=nn.chest,et=(G+F)/2,nt=(F-G)/2;u([R,G,V-2,F],.3,H-2.5,A),u([R,G,V+.8,F],H-2.5,H,b);let tt=Z(V-2,et,Math.PI/2);O(tt,-nt,nt,2,H-3,3,0);for(let ft of[-1,1])u([ft*4-3.4,1.8,ft*4+3.4,4],61,93,A,0,tt);let mt=R+14,Tt=nn.tv;u([mt-2,et-Tt.w/2,mt+1.6,et+Tt.w/2],H+5,H+5+Tt.h,B,1),u([mt-9,et-22,mt+11,et+22],H,H+1.2,B),u([mt-1.5,et-5,mt+1,et+5],H+1,H+6,B),u([mt+1.6,et-Tt.w/2+3,mt+1.8,et+Tt.w/2-3],H+9,H+2+Tt.h,a(723984,{roughness:.1})),K=g(V-9,H,et+2)}{let{x:G,y:F,d:H,h:et}=nn.corner,nt=E+.8,tt=w+.8,mt=nt+H,Tt=[[nt,tt],[G,tt],[G,tt+H],[mt,F],[nt,F]];d(Tt,.3,et-2.5,A),d(Tt.map(([Qt,he])=>[Qt+(Qt>nt?.8:0),he]),et-2.5,et,b);let ft=mt,j=F,Lt=G,Ft=tt+H,qt=Math.hypot(Lt-ft,Ft-j),Gt=Z((ft+Lt)/2,(j+Ft)/2,Math.atan2(j-Ft,Lt-ft));O(Gt,-qt/2+.6,qt/2-.6,2,et-3,5,0);for(let Qt of[-1,1])u([Qt*4-3.4,1.8,Qt*4+3.4,4],62,93,A,0,Gt);let ee=(Qt,he,P,M,at,Q)=>{let $=new ke(he,at-M,24,1),ct=$.attributes.position;for(let ot=0;ot<ct.count;ot++)ct.setZ(ot,Q(ct.getX(ot)+P));$.computeVertexNormals();let _t=h($,U(Qt,{alphaTest:.5,roughness:.9}),P,(M+at)/2,0,Gt);_t.castShadow=!1,_t.visible=!1,D[Qt].mesh=_t};ee("szalik",26,-qt/2+21.5,104,194,()=>2.4),ee("koszulka",68,20,90,194,Qt=>2.6+3*Math.max(0,Math.cos((Qt-18)/30*Math.PI/2)))}{let{rect:[G,F,H,et],h:nt}=nn.desk;u([G,F,H,et],nt-2.5,nt,B,1);for(let ee of[G+14,H-14])u([ee-3.5,F+2,ee+3.5,et-2],.4,3.5,B),u([ee-4,F+22,ee+4,F+30],3,nt-2,B);let tt=G+76;u([tt-31,F+14,tt+31,F+17],nt+5,nt+38,B,.8),u([tt-30,F+17,tt+30,F+17.3],nt+6.5,nt+37,a(789777,{roughness:.12})),u([tt-12,F+6,tt+12,F+24],nt,nt+1,A),u([tt-2.5,F+12,tt+2.5,F+15],nt+1,nt+12,A);let mt=a(4869460,{roughness:.4,metalness:.25}),Tt=G+25,ft=F+15,j=nt+2.4,Lt=(ee,Qt=.75)=>new on({color:new re().setHSL(ee*.83,.9,.5).multiplyScalar(Qt)});u([Tt-15,ft+1,Tt+15,ft+23],nt,j,B,.8),u([Tt-17.7,ft,Tt+17.7,ft+25.9],j,j+2.2,mt,.7);for(let ee=0;ee<15;ee++){let Qt=Tt-16+ee*2.15,he=Lt(ee/14);u([Qt,ft+6.2,Qt+2.1,ft+16.6],j+2.2,j+2.35,he).castShadow=!1;for(let P=0;P<5;P++)u([Qt+.25,ft+6.4+P*2.05,Qt+1.85,ft+8+P*2.05],j+2.35,j+2.7,B);u([Tt-17+ee*2.27,ft+25.7,Tt-14.8+ee*2.27,ft+26.2],j+.3,j+1,Lt(ee/14,1)).castShadow=!1}u([Tt-6,ft+17.8,Tt+5,ft+24.4],j+2.2,j+2.35,a(3685185,{roughness:.3}));let Ft=new ve;Ft.position.set(Tt,j+2,ft+2.4),Ft.rotation.x=-.32,l.add(Ft);for(let[ee,Qt,he,P,M]of[[35.4,23,.8,0,mt],[34.6,20.6,.2,.45,a(1316895,{roughness:.12})]])h(new Le(ee,Qt,he),M,0,12,P,Ft);u([tt-25,F+30,tt+18,F+44],nt,nt+2.4,a(2368810),.8);for(let ee=0;ee<4;ee++)for(let Qt=0;Qt<14;Qt++)u([tt-24+Qt*2.95,F+31+ee*3.1,tt-21.6+Qt*2.95,F+33.5+ee*3.1],nt+2.4,nt+3,A);u([H-28,F+27,H-1,F+57],nt,nt+.4,N,0),u([H-27.2,F+27.8,H-1.8,F+56.2],nt+.1,nt+.6,a(2302246,{roughness:1})),h(new Me(1,16,10).scale(3,1.8,5),A,H-14,nt+1.6,F+41);let qt=G+6,Gt=F+8;p([qt,nt,Gt],[qt,nt+52,Gt],1,B),p([qt,nt+52,Gt],[qt+6,nt+78,Gt+12],1,B),p([qt+6,nt+78,Gt+12],[qt+20,nt+74,Gt+34],1.4,B)}{let{x:G,y:F}=nn.chair,H=a(1908001,{roughness:.4});v(G,F,B,A,32),u([G-26,F-26,G+26,F+22],42,52,H,4);for(let nt of[-1,1])u([G+nt*31-3.5,F-14,G+nt*31+3.5,F+12],64,67,B,1.2),p([G+nt*26,47,F],[G+nt*31,64,F],1.6,B);let et=nt=>new Se([[-18,0],[18,0],[25,26],[25,46],[16,58],[15,78],[9,84],[-9,84],[-15,78],[-16,58],[-25,46],[-25,26]].map(([tt,mt])=>new Ut(tt*nt,42+(mt-42)*nt)));for(let[nt,tt,mt,Tt]of[[1,5,Y,1.5],[.955,8,H,0]]){let ft=h(new Fe(et(nt),{depth:tt,bevelEnabled:!1}),mt,G,48,F+19+Tt);ft.rotation.x=.16}}{let{xs:G,z:F,w:H,h:et}=nn.posters;G.forEach((nt,tt)=>y("s",w,nt,F,H,et,Y,U(`plakat_${tt+1}`,{roughness:.6}),.2));for(let[nt,tt]of nn.switches)u([nt,w+.4,tt,w+1.6],110,118,Y)}{let[G,F,H,et]=nn.sofa,nt=a(10397101,{roughness:1}),tt=7;for(let[Tt,ft]of[[F,F+tt],[et-tt,et]])u([G,Tt,H-8,ft],1,60,nt,3);u([G+5,F+tt,H-4,et-tt],3,43,nt,3);let mt=(et-F-2*tt)/3;for(let Tt=0;Tt<3;Tt++)for(let[ft,j,Lt]of[[43,60,0],[59,77,3]])u([H-24+Lt,F+tt+Tt*mt,H-5,F+tt+(Tt+1)*mt],ft,j,nt,4);u([H-7,F+6,H-1,et-3],3,78,nt,2),u([G+3.5,F+tt+2,H-22,et-tt-1],30,45,a(3816769,{roughness:1}),2.5)}{let{y:G,z:F,w:H,h:et}=nn.graffiti;y("w",x,G,F,H,et,Y,U("obraz",{roughness:.35}),.2)}{let G=c(Ve(256,256,ft=>{ft.fillStyle="#1c1c1f",ft.fillRect(0,0,256,256);for(let j=0;j<3e3;j++)ft.fillStyle=j%2?"rgba(70,70,76,.28)":"rgba(0,0,0,.3)",ft.fillRect(o()*256,o()*256,2,5)}),{roughness:1});f(nn.rug.r,nn.rug.r,2.6,G,nn.rug.x,.4,nn.rug.y);let{x:F,y:H,a:et,h:nt}=nn.table,tt=et/2,mt=1.1;u([F-tt,H-tt,F+tt,H+tt],nt-2.5,nt,a(2303533,{roughness:.35}));for(let ft of[-1,1]){for(let j of[-1,1])u([F+ft*(tt-mt)-mt,H+j*(tt-mt)-mt,F+ft*(tt-mt)+mt,H+j*(tt-mt)+mt],3,nt-2,B);u([F-tt,H+ft*(tt-mt)-mt,F+tt,H+ft*(tt-mt)+mt],3,5,B),u([F+ft*(tt-mt)-mt,H-tt,F+ft*(tt-mt)+mt,H+tt],3,5,B)}let Tt=c(Ve(512,512,ft=>{ft.clearRect(0,0,512,512),ft.lineWidth=4;for(let j=0;j<150;j++){let Lt=o()*6.283,Ft=Lt+.5+o()*1.3,qt=60+o()*185,Gt=40+o()*205;ft.strokeStyle=j%3?"#cbb8a6":"#efe8df",ft.beginPath(),ft.moveTo(256+Math.cos(Lt)*qt,256+Math.sin(Lt)*qt),ft.quadraticCurveTo(256+Math.cos((Lt+Ft)/2)*235,256+Math.sin((Lt+Ft)/2)*235,256+Math.cos(Ft)*Gt,256+Math.sin(Ft)*Gt),ft.stroke()}for(let j of[40,120,190,246])ft.beginPath(),ft.arc(256,256,j,0,7),ft.stroke()}),{alphaTest:.4,side:we});h(new Xi(21,48).rotateX(-Math.PI/2),Tt,F,nt+.5,H).castShadow=!1,h(new be(11.5,9.5,32,28,1,!0),a(2237223,{side:we}),nn.basket.x,16.4,nn.basket.y),m(nn.blind,S,-1,a(4880299,{roughness:1}),I)}let k=new ve;k.userData.tap=["lamp","pasek_pd"],i.add(k);let W=new ae({color:15132392,roughness:.6,emissive:0});{let{x:G,y:F}=nn.strip,H=e-.4,et=h(new Le(1.6,H,2.6),W,G,H/2+.2,F,k);et.rotation.y=Math.PI/4,et.castShadow=!1,h(new Le(20,H,20),Ri,G-7,H/2+.2,F-7,k).castShadow=!1}let z=nn.lamp,it=new ve;it.userData.tap=["room","pokoj_pd"],i.add(it);let rt=new ae({color:16052714,roughness:.4,emissive:0});{let G=a(10719352,{roughness:.4,metalness:.35}),F=[];F.push(f(8,8,3.5,G,z.x,e-4,z.y,it),p([z.x,z.z+34,z.y],[z.x,e-3,z.y],.5,I,it)),F.push(f(7.5,9,13,G,z.x,z.z+20,z.y,it));for(let et=0;et<4;et++)F.push(h(new ln(8.6,.8,8,32).rotateX(Math.PI/2),G,z.x,z.z+22+et*3,z.y,it));let H=[[0,-16],[7,-14.5],[12.5,-10],[15.5,-3],[15.5,3],[12.5,10],[9.5,15],[8.5,21]].map(et=>new Ut(...et));F.push(h(new qi(new Rs(H).getPoints(36),40),new ae({color:15265778,transparent:!0,opacity:.28,roughness:.05,side:we,depthWrite:!1}),z.x,z.z,z.y,it));for(let et=0;et<26;et++){let nt=()=>{let Tt=o()*6.283,ft=o()*2-1,j=11*Math.sqrt(1-ft*ft);return[z.x+Math.cos(Tt)*j,z.z+ft*11,z.y+Math.sin(Tt)*j]},tt=nt(),mt=nt();F.push(p(tt,tt.map((Tt,ft)=>Tt+(mt[ft]-Tt)*.45),.13,I,it))}F.push(h(new Me(5,20,16),rt,z.x,z.z,z.y,it));for(let et of F)et.castShadow=!1}let dt={bulb:Gn(i,z.x,z.z,z.y),on:!1,rgb:[255,255,255],power:0},gt={bulb:Gn(i,nn.strip.x-13,e/2,nn.strip.y-13),on:!1,rgb:[255,255,255],power:0},pt=(G,F,H,et,nt,tt)=>{Object.assign(G,{on:et,rgb:nt,power:H*(.3+.7*tt)}),G.bulb.set(et,nt,G.power),F.emissive.setRGB(...nt.map(mt=>mt/255),fe),F.emissiveIntensity=et?.4+.6*tt:0,Mt()},Mt=()=>{let G=[dt,gt].reduce((F,H)=>F+(H.on?H.power:0),0);_(G?n.eye("pokoj_pd",G*z.adapt):1,Oi([dt,gt],.004),[s])},ht=null,X=G=>{ht?.image.height!==G?.length&&(ht?.dispose(),ht=G&&new ci(new Uint8Array(G.length*4),1,G.length),ht&&(ht.colorSpace=fe,ht.magFilter=ht.minFilter=vn),!W.emissiveMap!=!ht&&(W.needsUpdate=!0),W.emissiveMap=ht),W.color.set(G?2763308:15132392),G&&(G.forEach((F,H)=>ht.image.data.set([...F,255],H*4)),ht.needsUpdate=!0)};return{setTime:K,setPicture(G,F){let{material:H,mesh:et}=D[G];H.map=H.emissiveMap=F,et&&(et.visible=!0)},refreshShadows(){dt.bulb.refresh(),gt.bulb.refresh()},setCeiling(G,F,H=1){pt(dt,rt,z.power,G,F,H)},adapt:Mt,setStrip(G,F,H=1){X(null),pt(gt,W,nn.strip.power,G,F,H)},setLeds(G){gt.on||pt(gt,W,nn.strip.power,!0,[255,255,255],1),X(G),W.emissive.set(16777215),W.emissiveIntensity=1;let F=[0,1,2].map(et=>G.reduce((nt,tt)=>nt+tt[et],0)/G.length),H=Math.max(...F);gt.rgb=H?F.map(et=>et*255/H):[0,0,0],gt.power=nn.strip.power*Math.min(1,H/128),gt.bulb.tint(gt.rgb,gt.power),Mt()}}}function Mm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=53,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,tub:h,box:u,cyl:f,rod:p,paintWalls:d,respond:y,isLamp:m}=Vn({root:i,mat:t,wallHeight:e,room:"lazienka"}),[g,v,T,_]=Bn.room,E=l(16118767,{roughness:.2}),w=l(15855596,{roughness:.3}),x=l(13027789,{roughness:.25,metalness:.3}),S=l(13672524,{roughness:.3,metalness:.25}),Y=l(1842206,{roughness:.5}),b=l(13673062,{roughness:.6}),A=({base:O,joint:Z,vein:k,waves:W})=>{let z=a(Ve(1080,1620,(it,rt,dt)=>{let gt=rt/2,pt=dt/9;for(let Mt=0;Mt<2;Mt++)for(let ht=0;ht<9;ht++){let X=Mt*gt,G=ht*pt;it.save(),it.beginPath(),it.rect(X,G,gt,pt),it.clip(),it.fillStyle=O,it.fillRect(X,G,gt,pt);for(let F=0;F<10;F++){it.save(),it.translate(X+o()*gt,G+o()*pt),it.scale(gt*(.1+o()*.2),pt*(.2+o()*.4));let H=it.createRadialGradient(0,0,0,0,0,1),et=o()<.5?"60,50,46":"255,250,244";H.addColorStop(0,`rgba(${et},.05)`),H.addColorStop(1,`rgba(${et},0)`),it.fillStyle=H,it.fillRect(-1,-1,2,2),it.restore()}for(let F=0;F<k.n;F++){let H=X+o()*gt,et=G+o()*pt;it.strokeStyle=F%5?k.color:k.warm,it.lineWidth=.8+o()*1.6,it.beginPath(),it.moveTo(H,et);for(let nt=0;nt<7;nt++)H+=8+o()*22,et+=o()*44-20,it.lineTo(H,et);it.stroke()}if(W)for(let F=0;F<8;F++){let H=X+o()*gt,et=G+pt*(.3+o()*.6);it.strokeStyle="rgba(120,112,106,.2)",it.lineWidth=4,it.beginPath(),it.moveTo(H-34,et+34),it.lineTo(H,et),it.lineTo(H+34,et+34),it.stroke()}it.restore()}it.fillStyle=Z;for(let Mt=0;Mt<=9;Mt++)it.fillRect(0,Mt*pt-1.5,rt,3);for(let Mt=0;Mt<=2;Mt++)it.fillRect(Mt*gt-1.5,0,3,dt)}),{roughness:.35,side:we});return z.map.wrapS=z.map.wrapT=Tn,z.userData={w:180,h:270},z},B={base:"#dedad5",joint:"#8d857d",vein:{n:2,color:"rgba(255,255,255,.5)",warm:"rgba(170,160,150,.35)"}},I=A(B),N=A({...B,waves:!0}),C=A({base:"#635957",joint:"#3d3634",vein:{n:7,color:"rgba(214,206,202,.42)",warm:"rgba(196,142,104,.55)"}});d(Bn.walls.map(O=>({...O,tile:O.dark?C:O.n==="w"?N:I})));let D=l(9069895,{roughness:.25}),L=Bn.band;for(let{n:O,at:Z,span:[k,W],open:z}of Bn.walls)for(let[it,rt]of z&&!z[3]?[[k,z[0]-6],[z[1]+6,W]]:[[k,W]]){let dt=O==="s"||O==="e"?[Z+.3,Z+.9]:[Z-.9,Z-.3];u(O==="s"||O==="n"?[it,dt[0],rt,dt[1]]:[dt[0],it,dt[1],rt],L,L+2,D).castShadow=!1}let U=(O,Z,k)=>{let W=u(O,Z,k,I),{position:z,uv:it,normal:rt}=W.geometry.attributes;for(let dt=0;dt<z.count;dt++)it.setXY(dt,((Math.abs(rt.getX(dt))>.5?z.getZ(dt):z.getX(dt))+30)/180,(Math.abs(rt.getY(dt))>.5?z.getZ(dt)+14:z.getY(dt)+(k-Z)/2)/270);return W};{let{rect:[O,Z,k,W],h:z}=Bn.bath,it=[O,Z,k,W];U([O,W-3,T-.5,W-.8],.3,z-3.4),U([k,Z,T-.5,W-3],.3,z-2),h(it,6,z,17,6,9,E),f(3,3,.8,x,k-34,17,(Z+W)/2);let rt=c(new be(3.4,3.4,1,24).rotateZ(Math.PI/2),x,O+6.4,z-11,(Z+W)/2);rt.castShadow=!1;let{x:dt,shower:gt,z:pt}=Bn.mixer;u([dt-14,v+3,dt+14,v+8],pt-2.5,pt+2.5,S,.8);for(let ht of[-1,1])u([dt+ht*9-3,v+.5,dt+ht*9+3,v+4],pt-3,pt+3,S);u([dt-2,v+7,dt+2,v+19],pt-4.6,pt-2.6,S),u([gt-2,v+.5,gt+2,v+5],pt+4,pt+9,S),p([gt,pt-2,v+6],[gt,pt+20,v+9],1.1,S),u([gt-3,v+7,gt+3,v+11],pt+18,pt+27,S,1);let Mt=[[gt,pt-2,v+6],[gt-3,pt-26,v+14],[gt+2,z-34,v+26],[gt+15,z-33,v+28],[dt-4,pt-28,v+13],[dt-3,pt-3,v+6]];c(new Pn(new Xn(Mt.map(ht=>new lt(...ht))),48,.7,8),S)}{let{rect:[O,Z,k,W],bottom:z,top:it}=Bn.vanity,rt=(Z+W)/2,dt=a(Ve(256,256,X=>{X.fillStyle="#8f8a84",X.fillRect(0,0,256,256);for(let G=0;G<400;G++)X.fillStyle=G%2?"rgba(200,195,188,.12)":"rgba(70,64,58,.12)",X.beginPath(),X.ellipse(o()*256,o()*256,3+o()*16,2+o()*9,o()*3,0,7),X.fill()}),{roughness:.7});u([O+2,Z,k,W],z,it-3,dt),u([O-.5,Z-.5,k,W+.5],it-3,it,dt);let gt=(z+it-3)/2;for(let[X,G]of[[z,gt-.4],[gt+.4,it-3.4]]){u([O,Z+.3,O+2,W-.3],X,G,w);let F=G-7;p([O-3,F,rt-13],[O-3,F,rt+13],.7,x);for(let H of[-12,12])u([O-3,rt+H-1,O,rt+H+1],F-.7,F+.7,x)}h([O+4,rt-25,O+38,rt+25],it,it+14,it+3,1.6,9,E),f(3,3,1,x,O+22,it+3,rt),u([k-7,rt-2.2,k-2.6,rt+2.2],it,it+29,S,.4),u([k-20,rt-2,k-3,rt+2],it+21,it+23.4,S,.4),u([k-9,rt-2,k-3,rt+2],it+29.6,it+31,S,.4);let pt=W-9,Mt=k-14;f(4,4,12,l(12163682,{roughness:.2,transparent:!0,opacity:.85}),Mt,it,pt),f(1.4,2.2,3,S,Mt,it+12,pt),p([Mt,it+14,pt],[Mt,it+19,pt],.6,S),p([Mt,it+19,pt],[Mt-6,it+19,pt],.6,S);let ht=Bn.mirror;u([T-3,ht.y-ht.w/2,T-.5,ht.y+ht.w/2],ht.z-ht.h/2,ht.z+ht.h/2,x),u([T-3.3,ht.y-ht.w/2+.4,T-3,ht.y+ht.w/2-.4],ht.z-ht.h/2+.4,ht.z+ht.h/2-.4,l(11977416,{roughness:.08}));for(let[X,G]of Bn.switches)u([T-1.6,X,T-.4,G],101,109,w)}{let{rect:[O,Z,k,W],h:z}=Bn.cistern,{y:it,len:rt,width:dt,top:gt}=Bn.toilet;U([O,Z,k,W],.3,z);for(let F of[Z,W])u([k-.5,F-.5,k+.4,F+.5],.3,z,D);u([k-.5,Z,k+.4,W],z-.6,z+.3,D),u([k,it-12,k+1,it+12],85,101,w,.4),u([k+1,it-8,k+1.4,it+4],91,95,E),u([k+1,it+4.6,k+1.4,it+8.6],91,95,E);let pt=rt*.42,Mt=F=>{let H=new Se;return H.moveTo(0,-dt*.46*F),H.lineTo(pt*F,-dt/2*F),H.absellipse(pt*F,0,(rt-pt)*F,dt/2*F,-Math.PI/2,Math.PI/2),H.lineTo(0,dt*.46*F),H.closePath(),H},ht=(F,H,et,nt)=>c(new Fe(Mt(F),{depth:et-H,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2),nt,k+.6,et,it);for(let F=0;F<10;F++){let H=F/9;ht(.55+.43*Math.sin(H*Math.PI/2),9+H*27,12.2+H*27,E)}ht(1,gt-3.4,gt-1.8,w),ht(1.01,gt-1.4,gt+.6,w),f(5.5,5.5,7,l(11022922,{roughness:.3}),O+11,z+.3,it+4),f(5.8,5.8,1.2,S,O+11,z+7.3,it+4);let{x:X,y:G}=Bn.paper;p([X,1,G],[X,66,G],.5,S),c(new ln(8,.5,8,28).rotateX(Math.PI/2),S,X,1.4,G),c(new ln(6.6,.4,8,28).rotateX(Math.PI/2),S,X,32,G),f(5.4,5.4,10,w,X,2,G),c(new be(5.4,5.4,10,28).rotateX(Math.PI/2),w,X+4,56,G)}{let{rect:[O,Z,k,W],h:z}=Bn.rack;for(let G of[O,k-2.4])for(let F of[Z,W-2.4])u([G,F,G+2.4,F+2.4],.3,z,b);for(let G of[14,46,z-2]){for(let F of[Z+.4,W-2])u([O,F,k,F+1.6],G-2.6,G,b);for(let F=0;F<6;F++)u([O+1+F*5.2,Z,O+4.4+F*5.2,W],G,G+1.4,b)}u([O+4,Z+5,k-4,W-5],15.4,34,w,1);let it=(O+k)/2,rt=(Z+W)/2,dt=[];f(6.5,5,11,Y,it,z-.6,rt);for(let G=0;G<70;G++){let F=o()*6.283,H=5+o()*17,et=30+o()*26,nt=(tt,mt)=>new lt(Math.max(g+2-it,Math.cos(F)*H*tt),mt*et,Math.sin(F)*H*tt);dt.push(new Pn(new Xn([nt(.12,0),nt(.3,.55),nt(1,1-H/90)]),6,.32,4))}c(ms(dt),l(5929541,{roughness:.9}),it,z+9,rt);let[gt,pt,Mt,ht]=Bn.rug,X=l(1918807,{roughness:1});u(Bn.rug,.4,1.8,X,.5);for(let G=pt+2.6;G<ht-1;G+=4.2)u([gt+1,G-1.7,Mt-1,G+1.7],1,3,X,.95)}{let{rect:[O,Z,k,W],h:z,glass:it,column:rt}=Bn.shower;h([O,Z,k,W],.3,z,2.4,4,3,E),f(5,5,.6,x,O+45,2.4,Z+45);let dt=l(12572378,{transparent:!0,opacity:.2,roughness:.05,depthWrite:!1});for(let ht of[[k-2.4,Z+2,k-1.8,W-2],[O+2,Z+1.8,k-2,Z+2.4]])u(ht,z+1,it,dt).castShadow=!1;for(let[ht,X]of[[k-2,W-2],[O+1.4,Z+2],[k-2,Z+2]])u([ht-1.3,X-1.3,ht+1.3,X+1.3],z,it,x);let gt=(O+k)/2,pt=(Z+W)/2;u([gt-.5,Z+1.5,gt+.5,Z+2.7],z+1,it,x),u([k-2.7,pt-.5,k-1.5,pt+.5],z+1,it,x);for(let ht of[0,1])u(ht?[k-3,Z+1,k-1,W]:[O,Z+1,k-1,Z+3],z,z+1.6,x);c(new Me(1.8,16,12),x,k-.6,105,Z+14),c(new Me(1.8,16,12),x,k-14,105,Z+.4);let Mt=_-6;p([rt,100,Mt],[rt,212,Mt],1.1,x),u([rt-14,Mt-2.2,rt+14,Mt+2.2],98,102.4,x,1.6);for(let ht of[-8,8])p([rt+ht,100,Mt],[rt+ht,100,_-.5],1.6,x);c(new Pn(new Xn([[rt,211,Mt],[rt,219,Mt-5],[rt,220,Mt-22],[rt,217,Mt-33],[rt,207,Mt-36]].map(ht=>new lt(...ht))),24,1.1,10),x),f(12,12.5,1.4,x,rt,205,Mt-36),p([rt,190,Mt],[rt,190,_-.5],1,x),p([rt-2,124,Mt-3],[rt+3,130,Mt-12],1.2,x),c(new be(5,4.4,2,24).rotateX(1),x,rt+3,129,Mt-14)}{let Z=g-4,k=l(5583420,{roughness:.7}),W=l(5008198,{roughness:.8});f(5.5,4.6,10,Y,Z,163,366);for(let z=0;z<6;z++){let it=z*1.05,rt=7+z%3*3;c(new Me(1,14,10).scale(6.5,.7,3.6),z%2?k:W,Z+Math.cos(it)*4,177+rt,366+Math.sin(it)*rt).rotation.set(0,-it,.6),p([Z,172,366],[Z+Math.cos(it)*3,176+rt,366+Math.sin(it)*(rt-2)],.35,W)}f(5.2,5.2,11,w,Z,163,342);for(let z=0;z<9;z++)c(new xr(2.4,1),z%3?E:W,Z+Math.cos(z*2.4)*3.6,163+12.5+z%2*1.5,342+Math.sin(z*2.4)*3.6);for(let z of[323,402]){f(3.8,3.4,6,w,Z,163,z);for(let it=0;it<9;it++)p([Z,168,z],[Z+Math.cos(it*.7)*2.6,176+it%3*2,z+Math.sin(it*.7)*2.6],.5,it%3?l(9404334):W)}}let R=new ae({color:16118508,roughness:.4,emissive:0});for(let[O,Z]of Bn.pendants){let k=[],W=[[4,0],[11,-17],[7.5,-25]];for(let rt=0;rt<12;rt++){let dt=rt/12*6.283,gt=([pt,Mt])=>new lt(Math.cos(dt)*pt,Mt,Math.sin(dt)*pt);for(let pt=0;pt<2;pt++)k.push(new Pn(new As(gt(W[pt]),gt(W[pt+1])),1,.35,5))}for(let[rt,dt]of[W[0],W[2]])k.push(new ln(rt,.45,6,32).rotateX(Math.PI/2).translate(0,dt,0));let z=216,it=[c(ms(k),S,O,z,Z),f(3,3,9,S,O,z-8,Z),p([O,z,Z],[O,e-4,Z],.5,Y),f(6,6,3,Y,O,e-4.5,Z),c(new Me(4,20,16),R,O,z-14,Z)];m(...it)}let V=Bn.lamp,K=Gn(i,V.x,V.z,V.y);return{refreshShadows:K.refresh,setCeiling(O,Z,k=1){let W=V.power*(.3+.7*k);K.set(O,Z,W),R.emissive.setRGB(...Z.map(z=>z/255),fe),R.emissiveIntensity=O?.4+.6*k:0,y(O?n.eye("lazienka",W*V.adapt):1,Oi([{on:O,rgb:Z,power:W}],.005),[s])}}}function wm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=87,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,box:h,cyl:u,rod:f,paintWalls:p,respond:d,isLamp:y}=Vn({root:i,mat:t,wallHeight:e,room:"wiatrolap"}),[m,,g,v]=Zn.room,T=l(3421755,{roughness:.6}),_=l(14931656,{roughness:.85}),E=l(13870438,{roughness:.6}),w=l(1710620,{roughness:.6});p(Zn.walls);{let{rect:[b,A,B,I],h:N,split:C}=Zn.cabinet,{y1:D,h:L,panel:U,rail:[R,V]}=Zn.bench;h([b,A,B-2,I-3],.3,N-2,T);for(let O of[.3,C,N-2.2])h([b,A-.4,B+.4,I-2.4],O,O+2.2,E);h([B-2,A+.4,B,I-3],C+2.6,N-2.6,T),h([B-2,A+.4,B,I-3],2.8,C-.4,T),h([B,A+9,B+.4,I-11],16,C-19,l(11124939,{roughness:.08}));for(let[O,Z]of[[L,80],[80,114],[114,146],[146,C],[C,N]])h([b+.5,I-3.4,B-.8,I],O+.2,Z-.2,_,1.5);let K=(I+D)/2;h([b,I,B-2,D],.3,L-6,T),h([b,I,B,D+.4],L-6,L-4.4,E),h([b,I,B,D+.4],.3,1.8,E);for(let[O,Z]of[[I,K],[K,D]]){h([B-2,O+.3,B,Z-.3],2.2,L-6.4,T),h([b,O+.15,B+.4,Z-.15],L-4.4,L,_,1.6);for(let[k,W]of[[L,86],[86,124],[124,R],[V,U]])h([b,O+.15,b+4,Z-.15],k+.2,W-.2,_,1.7)}h([b,I,b+3,D],R,V,E).userData.keep=!0;for(let O=0;O<6;O++){let Z=I+9+O*(D-I-18)/5,k=b+3;h([k,Z-.8,k+.6,Z+.8],R+4,V-3,w),f([k,V-4,Z],[k+4.5,V-1,Z],.5,w),f([k,R+6,Z],[k+3.5,R+7.5,Z],.5,w),c(new Me(.9,10,8),w,k+4.5,V-1,Z)}}{let{x:b,y:A}=Zn.vase,B=[],I=[14865076,12160872];c(new qi([[0,0],[6.5,0],[8,8],[7.4,20],[5.6,31],[6.2,34]].map(C=>new Ut(...C)),8),l(15855595,{roughness:.4,flatShading:!0,side:we}),b,.3,A);let N=[[],[]];for(let C=0;C<11;C++){let D=C*2.4,L=5+C%4*2.6,U=92-C%5*7,R=new lt(Math.max(-11,Math.cos(D)*L),U,Math.sin(D)*L),V=new lt(0,28,0);B.push(new Pn(new As(V,R),1,.3,5));for(let K=0;K<26;K++){let O=.52+.5*K/26,Z=V.clone().lerp(R,O),k=K*2.4,W=4.6*Math.sin(Math.PI*Math.min(1,(O-.46)/.62))+.8;N[C%3?0:1].push(new Pn(new As(Z,Z.clone().add(new lt(Math.cos(k)*W,7,Math.sin(k)*W))),1,.55,4))}}c(ms(B),l(13085548),b,0,A),N.forEach((C,D)=>c(ms(C),l(I[D],{roughness:1}),b,0,A))}{let b=a(Ve(512,280,(D,L,U)=>{D.fillStyle="#b9a67a",D.fillRect(0,0,L,U),D.strokeStyle="#ddd2ba",D.lineCap="round";for(let R=0;R<26;R++){D.save(),D.translate(R%7*82+Math.floor(R/7)%2*40,Math.floor(R/7)*82+30),D.rotate(o()*6.283),D.lineWidth=4,D.beginPath(),D.moveTo(-46,0),D.quadraticCurveTo(0,-8,46,0),D.stroke(),D.lineWidth=6;for(let V=-4;V<5;V++)for(let K of[-1,1]){let O=26-Math.abs(V)*3.4;D.beginPath(),D.moveTo(V*10,-3),D.lineTo(V*10+12,K*O-3),D.stroke()}D.restore()}}),{roughness:1}),A=([D,L,U,R],V,K)=>{let O=c(new ke(U-D,R-L).rotateX(-Math.PI/2),K,(D+U)/2,V,(L+R)/2);O.castShadow=!1};h(Zn.mats.leaves,.4,1.2,l(12166778,{roughness:1})),A(Zn.mats.leaves,1.3,b);{let[D,L,U,R]=Zn.niche,V=l(Zn.walls[1].color,{roughness:.9});h([D,L,U,R],0,.35,l(15131615,{roughness:.4})),h([D,L,D+.4,R],0,gn,V),h([U-.4,L,U,R],0,gn,V),h([D,L,U,R],gn-.4,gn,V)}h(Zn.mats.entrance,.4,1.2,l(2105636,{roughness:1}));let[B,I,N,C]=Zn.mats.entrance;h([B+3,I+3,N-3,C-3],1,1.6,l(2895153,{roughness:1}))}for(let[b,[A,B]]of Zn.charms.entries())f([A,B+6,v-1.4],[A,B+22,v-1.4],.3,l(b?3108755:12169892)),c(new be(6,6,1.4,b?9:28).rotateX(Math.PI/2),b?l(4166589,{roughness:.3}):l(14011318,{roughness:.3}),A,B,v-1.4),c(new be(3.6,3.6,.6,28).rotateX(Math.PI/2),b?l(10474214,{roughness:.3}):l(10850146),A,B,v-2.3);h([Zn.switches[0],v-1.6,Zn.switches[1],v-.4],101,109,w),h([675,v-1.6,683,v-.4],26,34,w);{let{y0:b,y1:A,z:B}=Zn.keys;h([g-1.6,b,g-.4,A],B,B+3,w);for(let I=b+3;I<A;I+=5)f([g-1.4,B,I],[g-3.4,B-2,I],.4,w)}let x=Zn.plafon,S=new ae({color:16052974,roughness:.4,transparent:!0,opacity:.4,emissive:0});y(u(x.r,x.r-2,6,S,x.x,e-7,x.y),c(new ln(x.r,.9,10,64).rotateX(Math.PI/2),l(16052974,{roughness:.4}),x.x,e-1,x.y));let Y=Gn(i,x.x,e-12,x.y);return{refreshShadows:Y.refresh,setCeiling(b,A,B=1){let I=x.power*(.3+.7*B);Y.set(b,A,I),S.emissive.setRGB(...A.map(N=>N/255),fe),S.emissiveIntensity=b?.5+.5*B:0,S.opacity=b?.75:.4,d(b?n.eye("wiatrolap",I*x.adapt):1,Oi([{on:b,rgb:A,power:I}],.005),[s])}}}function Em({root:i,mat:t,wallHeight:e,floor:n,ambient:s}){let{mat:r,add:o,box:l,cyl:a,rod:c,paintWalls:h,respond:u,isLamp:f}=Vn({root:i,mat:t,wallHeight:e,room:"garderoba"}),p=r(15328993,{roughness:.85}),d=r(4396863,{roughness:.12,metalness:.15}),y=r(12172480,{roughness:.3,metalness:.4}),m=r(13617859,{roughness:.8});h(Va.walls);{let{rect:[_,E,w,x],h:S}=Va.facing,Y=(E+x)/2;l([_,E,w-6,x],.3,7,m),l([_,E,w-2,x],7,S,p),l([w-1.8,E+.2,w,Y-.2],7.4,S-.2,p),l([w-1.8,Y+.2,w-.4,x-.2],7.4,S-.2,y),l([w-.4,Y+.5,w,x-.5],7.8,S-.6,r(11124939,{roughness:.08})),l([w+1.6,Y-5,w+2.8,Y-3.6],78,146,y);for(let b of[82,142])c([w,b,Y-4.3],[w+2,b,Y-4.3],.5,y)}{let{rect:[_,E,w,x],h:S}=Va.left,Y=(_+w)/2;l([_,E+6,w,x],.3,7,m),l([_,E+2,w,x],7,S,p);for(let[b,A]of[[_,_+1.8],[w-1.8,w]])l([b,E,A,E+2],7,S,p);for(let[b,A]of[[_+2,Y-.2],[Y+.2,w-2]])l([b,E+.2,A,E+2],7.4,S-.2,d)}let g=Va.lamp,v=new ae({color:16184302,roughness:.4,emissive:0,side:we});f(a(5,5,3,p,g.x,e-4,g.y),c([g.x,g.z+24,g.y],[g.x,e-4,g.y],.3,y),o(new qi([[2.2,24],[3.6,23],[6.4,16],[8.4,8],[9,2],[8.4,0]].map(_=>new Ut(..._)),40),v,g.x,g.z,g.y));let T=Gn(i,g.x,g.z+2,g.y);return{refreshShadows:T.refresh,setCeiling(_,E,w=1){let x=g.power*(.3+.7*w);T.set(_,E,x),v.emissive.setRGB(...E.map(S=>S/255),fe),v.emissiveIntensity=_?.5+.5*w:0,u(_?s.eye("garderoba",x*g.adapt):1,Oi([{on:_,rgb:E,power:x}],.005),[n])}}}function Ro(i,[t,e,n],s=[],{fade:r=.6,base:o=.16,open:l=!1,near:a=40}={}){let c={uLampInv:{value:new Ne},uLampAt:{value:new lt(t,n,e)},uLampColor:{value:new re(0,0,0)}},h=p=>Number(p).toFixed(2),u=s.map(([p,d,y,m,g])=>`shade *= lampGap(vLampP, vec4(${h(p)}, ${h(d)}, ${h(y)}, ${h(m)}), ${h(g)});`).join(`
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
          }`)},p.customProgramCacheKey=()=>y+"|lamp"+u+r+l+a,p.needsUpdate=!0},set(p,d,y){c.uLampColor.value.setRGB(...d.map(m=>m/255),fe).multiplyScalar(p?y:0)}}}function Tm({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,box:r,cyl:o,paintWalls:l,materials:a,isLamp:c}=Vn({root:i,mat:t,wallHeight:e,room:"spizarnia"}),h=s(9409947,{roughness:.45,metalness:.35}),u=s(13216636,{roughness:.9}),f=s(1908257),p=[];l(Th.walls);for(let{rect:[T,_,E,w],h:x,shelves:S,side:Y}of Th.racks){let B=(...I)=>{r(...I).userData.stands=Y};for(let[I,N]of[[T,1],[E,-1]])for(let[C,D]of[[_,1],[w,-1]]){let L=(z,it,rt)=>it>0?[z,z+rt]:[z-rt,z],[U,R]=L(I,N,3.5),[V,K]=L(C,D,.35),[O,Z]=L(I,N,.35),[k,W]=L(C,D,3.5);B([U,V,R,K],1,x,h),B([O,k,Z,W],1,x,h),B([U,k,R,W],.3,1,f)}for(let I=0;I<S;I++){let N=12+(x-13.2)*I/(S-1);for(let C of[_+.4,w-1.2])B([T+.4,C,E-.4,C+.8],N-4,N,h);for(let C of[T+.4,E-1.2])B([C,_+.4,C+.8,w-.4],N-4,N,h);B([T+1.3,_+1.3,E-1.3,w-1.3],N-1,N+.2,u),p.push([T,_,E,w,N])}}let{x:d,y,power:m}=Th.lamp,g=Ro(i,[d,y,e-6],p);for(let T of[...a(),n])g.patch(T);let v=new ae({color:16052974,roughness:.4,emissive:0});return c(o(5.5,5.5,1.6,v,d,e-2,y),o(4,4,.6,v,d,e-2.5,y)),{setCeiling(T,_,E=1){g.set(T,_,m*(.3+.7*E)),v.emissive.setRGB(..._.map(w=>w/255),fe),v.emissiveIntensity=T?1:0}}}var Ih=([i,t,e,n],s,[r,o,l,a],c)=>{let h=[[i,s,t],[e,s,t],[e,s,n],[i,s,n],[r,c,o],[l,c,o],[l,c,a],[r,c,a]],u=[[0,1,2,3],[7,6,5,4],[3,2,6,7],[1,0,4,5],[2,1,5,6],[0,3,7,4]],f=new Oe,p=[0,0,1,0,1,1,0,0,1,1,0,1];return f.setAttribute("position",new ce(u.flatMap(([d,y,m,g])=>[d,y,m,d,m,g].flatMap(v=>h[v])),3)),f.setAttribute("uv",new ce(u.flatMap(()=>p),2)),f.computeVertexNormals(),f};function Am({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,onWall:h,paintWalls:u,materials:f,isLamp:p}=Vn({root:i,mat:t,wallHeight:e,room:"kotlownia"}),d=s(13833490,{roughness:.4}),y=s(4146250,{roughness:.55}),m=s(1513498,{roughness:.6}),g=s(11843772,{roughness:.35,metalness:.4}),v=s(11569738,{roughness:.35,metalness:.4}),T=s(15657956,{roughness:.5}),_=(C,D,L,U,R=0)=>o(new qi(C.map(V=>new Ut(...V)),48),D,L,R,U),E=(C,D,L,U,R,V)=>{let K=L*.55,O=[];for(let Z=0;Z<=10;Z++)O.push([L*Math.sin(Z*Math.PI/20),U+K-K*Math.cos(Z*Math.PI/20)]);for(let Z=10;Z>=0;Z--)O.push([L*Math.sin(Z*Math.PI/20),R-K+K*Math.cos(Z*Math.PI/20)]);_(O,V,C,D)};u(bn.walls),l(Ha,0,e,s(4014924,{roughness:.9}),0,h(1,Ha[1]));{let{rect:[C,D,L,U],z:R}=bn.duct,V=h(0,L),K=e-.2;V.userData.corner=[1,U],l([C,D,L-.5,U-.5],R,K,s(bn.walls[0].color,{roughness:.95}),0,V);let O=s(15855596,{roughness:.45});l([C-1.5,D-1.5,C,U-.5],K-5,K-.1,O,0,V),l([C,D-1.5,L-.5,D],K-5,K-.1,O,0,V)}{let{x:C,back:D,w:L,body:U,deep:R,lip:V,h:K,split:O,burner:Z}=bn.boiler,k=C+L,W=C+L/2,z=D+R,it=W-U/2,rt=W+U/2;for(let Lt of[it+7,rt-7])for(let Ft of[D+6,z-8])a(1.4,2.6,5.5,m,Lt,.3,Ft);l([it+1,D+1,rt-1,z-3],5.5,10,m),l([it,D,rt,z-2],10,O,d);for(let[Lt,Ft]of[[11,46],[49,82]])l([it+2,z-2,rt-2,z+3],Lt,Ft,y,1.2),l([it+6.5,z+3,it+9,z+5.5],Lt+11,Ft-10,m,.8);let dt=O+6,gt=K-23,pt=Lt=>z+V*(1-(Lt-dt)/(gt-dt));o(Ih([it,D,rt,z-1],O,[C,D,k,pt(dt)],dt),d),o(Ih([C,D,k,pt(dt)],dt,[C,D,k,pt(gt)],gt),d),l([C+1,D+.5,k-1,z-3],gt,gt+2,m),l([C,D,k,z],gt+2,K-1.5,d),l([C+.8,D,k-.8,z-.8],K-1.5,K,y),l([W-9,D+30,W-7.5,D+31.5],K,K+4,m),l([W+7.5,D+30,W+9,D+31.5],K,K+4,m),l([W-9,D+29.7,W+9,D+31.8],K+3,K+4.6,m,.6);let Mt=new ve,ht=Math.atan2(V,gt-dt);Mt.position.set(W,124,pt(124)),Mt.rotation.x=-ht,i.add(Mt),Mt.userData.tap=["surface","kotlownia"],o(new Le(21,13,1.4),m,0,0,.4,Mt);let X=Ve(180,100,(Lt,Ft,qt)=>{Lt.fillStyle="#0d1116",Lt.fillRect(0,0,Ft,qt),Lt.fillStyle="#d8dde2",Lt.fillRect(66,34,48,20),Lt.fillStyle="#e0563a",Lt.fillRect(22,28,26,34),Lt.fillStyle="#58626d";for(let Gt=0;Gt<4;Gt++)Lt.fillRect(20+Gt*38,76,26,10)});o(new ke(14.5,8.4),r(X,{roughness:.25}),1.6,0,1.2,Mt).castShadow=!1;let G=z+3,F=z+Z,[H,et]=[W-19.5,W+19.5];o(Ih([H+1,G,et-1,F-3],13,[H,G,et,F],15),d),l([H,G,et,F],15,30,d),o(Ih([H,G,et,F],30,[H+9,G,et-9,F-11],40),d),l([W-6,F,W+6,F+.6],15.5,28,y);let nt=s(13086066,{roughness:.45}),tt=G+13,mt=new Xn([[W,O+4,z-1],[W,O+1,z+8],[W,O-9,tt],[W,62,tt],[W,43,tt]].map(Lt=>new lt(...Lt)));a(4.4,4.4,5,m,W,39.5,tt);let Tt=new Pn(mt,150,3.4,16),ft=Tt.attributes.position,j=Tt.attributes.normal;for(let Lt=0;Lt<ft.count;Lt++){let Ft=.45*Math.sin(Math.floor(Lt/17)*1.05);ft.setXYZ(Lt,ft.getX(Lt)+j.getX(Lt)*Ft,ft.getY(Lt)+j.getY(Lt)*Ft,ft.getZ(Lt)+j.getZ(Lt)*Ft)}Tt.computeVertexNormals(),o(Tt,nt),c([W,bn.flue.z,D],[W,bn.flue.z,bn.flue.y-1],7.5,y),c([W-7,bn.flue.z,bn.flue.y],[bn.flue.to,bn.flue.z,bn.flue.y],7.5,y),o(new Me(7.6,20,14),y,W,bn.flue.z,bn.flue.y)}{let{x:C,y:D,r:L,h:U}=bn.tank,R=s(7172470,{roughness:.6}),V=s(11118238,{roughness:.6});a(L-2,L-2,4,m,C,.3,D),o(new be(L,L,U-9,64),R,C,2+(U-9)/2,D),_([[L+.6,U-8],[L+.6,U-2.5],[L-.5,U-.6],[L-3,U],[0,U]],V,C,D),_([[L-.5,U-8],[L+.6,U-8]],V,C,D)}{let{x:C,y:D,r:L,z:[U,R]}=bn.blue,V=s(2058917,{roughness:.3}),K=h(0,361.5);E(C,D,L,U,R,V),a(L+.25,L+.25,1.4,g,C,(U+R)/2-.7,D),a(1.6,2,2.4,m,C,R,D),l([361.9,D-3,C-L+.6,D+3],(U+R)/2-4,(U+R)/2+4,m,0,K),a(1.3,1.3,U-118,v,C,118,D),a(2.2,2.2,4,v,C,U-13,D),l([C+2,D-.8,C+7,D+.8],U-12,U-10.6,s(12067612)),a(1,1,118,g,C,.3,D)}{let{x:C,y:D,r:L,h:U}=bn.grey,R=s(12895944,{roughness:.35});for(let V=0;V<3;V++){let K=V*2.094+.5;l([C+Math.cos(K)*(L-4)-1.2,D+Math.sin(K)*(L-4)-1.2,C+Math.cos(K)*(L-4)+1.2,D+Math.sin(K)*(L-4)+1.2],.3,14,R)}E(C,D,L,5,U,R),a(L+.3,L+.3,1.2,R,C,5+(U-5)*.5,D),a(1.4,1.4,6,v,C,U-.5,D)}let w=[],x=s(2303015,{roughness:.65});{let{x:[C,D],y:L,h:U}=bn.racks,R=K=>(K.userData.stands=0,K),V=r(Ve(512,256,(K,O,Z)=>{K.fillStyle="#26272a",K.fillRect(0,0,O,Z),K.strokeStyle="#131416",K.lineWidth=5;let k=44,W=k*Math.sqrt(3);for(let z=-1;z<9;z++)for(let it=-1;it<5;it++){K.beginPath();for(let rt=0;rt<=6;rt++)K.lineTo(z*k*1.5+k*Math.cos(rt*Math.PI/3),(it+(z&1)/2)*W+k*Math.sin(rt*Math.PI/3));K.stroke()}}),{roughness:.65});for(let[K,O]of L){for(let Z of[C+3.2,D-3.2])for(let k of[K+3.4,O-3.4])R(a(2.5,2.5,U-3,x,Z,2,k)),R(a(2.4,3.2,4.5,x,Z,.3,k));for(let Z of[10,50,90,U]){R(l([C,K+.3,D,O-.3],Z-4.5,Z,x,.8));let k=R(o(new ke(O-K-2,D-C-2).rotateX(-Math.PI/2).rotateY(Math.PI/2),V,(C+D)/2,Z+.1,(K+O)/2));k.castShadow=!1,w.push([C,K,D,O,Z])}}}{let C=h(0,361.5),D=s(1842464,{roughness:.5}),L=s(987154,{roughness:.5});for(let[U,R,V]of bn.strips){let K=R;for(let O of V){l([361.9,K-O+.2,363,K-.2],U-1.3,U+1.3,L,0,C),l([363,K-O+2.6,363.7,K-2.6],U-1.05,U+1.05,D,0,C);for(let Z of[K-1.5,K-O+1.5])o(new be(.45,.45,.3,12).rotateZ(Math.PI/2),g,363.1,U,Z,C);K-=O}}}{let{x:[C,D],z:[L,U]}=bn.fuses,R=h(1,862),V=s(14933968,{roughness:.7}),K=6,O=(U-L-8)/K;for(let[Z,k,W,z]of[[C,D,L,L+2.5],[C,D,U-2.5,U],[C,C+2.5,L,U],[D-2.5,D,L,U]])l([Z,860,k,861.6],W,z,T,0,R);l([C+2.5,861.2,D-2.5,861.6],L+2.5,U-2.5,V,0,R);for(let Z=0;Z<K;Z++){let k=L+4+O*(Z+.5);l([C+4,860.9,D-4,861.3],k-2.6,k+2.6,m,0,R);for(let W=0;W<11;W++){let z=C+4.4+W*(D-C-8.8)/11;l([z+.15,860.3,z+1.65,861],k-2.2,k+2.2,T,0,R),l([z+.5,859.9,z+1.3,860.3],k-.2,k+1,m,0,R)}}o(new Me(.45,10,8),s(3526778),D-5,U-14,859.9,R)}{let{rect:[C,D,L,U],z:R,colors:V}=bn.bins,K=V.length,O=(U-D)/K;for(let Z of[C,L]){c([Z,R,D],[Z,R,U],1.1,g);for(let k of[D,U])c([Z,R,k],[Z===C?C-1:L,.6,k],1.1,g)}for(let Z of[D,U])c([C,R,Z],[L,R,Z],1.1,g);V.forEach((Z,k)=>{let W=D+k*O+1,z=W+O-2,it=s(Z,{roughness:.35}),rt=s(new re(Z).lerp(new re(15263968),k===2?.55:.25).getHex(),{roughness:.3,transparent:!0,opacity:.78,side:we});l([C+1,W,L-1,z],R-1.2,R+1.6,m,.8);let dt=new be(1,.86,R-5,40,12),gt=dt.attributes.position;for(let pt=0;pt<gt.count;pt++){let Mt=Math.atan2(gt.getZ(pt),gt.getX(pt)),ht=Math.hypot(gt.getX(pt),gt.getZ(pt)),X=H=>Math.sign(H)*Math.abs(H)**.55,G=.5-gt.getY(pt)/(R-5),F=1+.035*G*Math.sin(Mt*9+k)+.02*G*Math.sin(Mt*17);gt.setX(pt,X(Math.cos(Mt))*ht*F*(L-C-6)/2),gt.setZ(pt,X(Math.sin(Mt))*ht*F*(z-W-3)/2)}dt.computeVertexNormals(),o(dt,rt,(C+L)/2,1.5+(R-5)/2,(W+z)/2),l([C-1.5,W+.5,L-1.5,z-.5],R+1.6,R+5.4,it,1.8);for(let pt=0;pt<3;pt++)l([C+5,W+7+pt*5.5,L-8,W+8+pt*5.5],R+5.2,R+5.7,it,.2)})}let{x:S,y:Y,rim:b,power:A}=bn.lamp,B=Ro(i,[S,Y,b+6],w);for(let C of[...f(),n])B.patch(C);let I=new ae({color:15789542,roughness:.4,emissive:0,side:we});return p(_([[13.2,0],[12.9,5],[11.8,11],[9.8,17],[7,22],[4.2,25.5],[2,27],[1.2,33]],I,S,Y,b),a(6.6,.9,9,T,S,e-9.2,Y),a(.4,.4,e-9-b-32,T,S,b+32,Y)),{setCeiling(C,D,L=1){B.set(C,D,A*(.3+.7*L)),I.emissive.setRGB(...D.map(U=>U/255),fe),I.emissiveIntensity=C?.95:0}}}function Rm(i,t,e){let n=t.length,s={uSoftInv:{value:new Ne},uSoftOn:{value:!1},uSoftAt:{value:t.map(({at:[r,o,l],reach:a})=>new Ke(r,l,o,a))},uSoftColor:{value:t.map(()=>new lt)}};return{patch(r){let o=r.onBeforeCompile,l=r.customProgramCacheKey();r.onBeforeCompile=(a,c)=>{o.call(r,a,c),i.updateWorldMatrix(!0,!1),s.uSoftInv.value.copy(i.matrixWorld).invert(),Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
            }`)},r.customProgramCacheKey=()=>l+"|soft"+n,r.needsUpdate=!0},set(r,o){o.forEach((l,a)=>s.uSoftColor.value[r+a].set(...l)),s.uSoftOn.value=s.uSoftColor.value.some(l=>l.lengthSq()>0)}}}var W2=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);function Pf(i,t,e,n,s){return Array.from({length:t},(r,o)=>{let l=e+(n-e)*(o+.5)/t,a=[0,0,0];for(let h=0;h<i.length;h++){let u=Math.exp(-((((h+.5)/i.length-l)/s)**2));for(let f=0;f<3;f++)a[f]+=u*W2(i[h][f])}let c=1/(s*Math.sqrt(Math.PI)*i.length);return a.map(h=>Math.min(1,h*c))})}var Cf=48;function Lh(i,t,{from:e=0,to:n=1,spread:s=.09,tint:r=16777215,strength:o=1}){let l=new ci(new Uint8Array(Cf*4),1,Cf),a=64,c=new Uint8Array(a*4);for(let f=0;f<a;f++)c.fill(255*Math.min(1,t((f+.5)/a)),f*4,f*4+4);let h=new ci(c,a,1);for(let f of[l,h])f.magFilter=f.minFilter=vn,f.needsUpdate=!0;let u=new Ge(i,new on({map:l,alphaMap:h,transparent:!0,blending:ls,depthWrite:!1,toneMapped:!1,side:we,color:new re(r).multiplyScalar(o)}));return u.visible=!1,u.raycast=()=>{},{mesh:u,show(f){u.visible=!!f,f&&(Pf(f,Cf,e,n,s).forEach((p,d)=>l.image.data.set([...p.map(y=>y*255),255],d*4)),l.needsUpdate=!0)}}}var X2=[[/netflix/i,"NETFLIX",["#4a0508","#070303"],"#e50914"],[/prime ?video|amazonvideo|avod/i,"prime video",["#1a98ff","#04244a"],"#ffffff"],[/spotify/i,"Spotify",["#1ed760","#06270f"],"#ffffff"],[/youtube/i,"YouTube",["#ff2a2a","#3a0505"],"#ffffff"],[/disney/i,"Disney+",["#0f58c8","#050c2e"],"#ffffff"],[/hbo|wbd|\bmax\b/i,"HBO Max",["#5a2be0","#0b0620"],"#ffffff"],[/skyshowtime/i,"SkyShowtime",["#7a2fd0","#12062a"],"#ffffff"],[/canal/i,"CANAL+",["#3a3a3e","#060607"],"#ffffff"],[/redlabs|tvn|^player$/i,"Player",["#ff7a1a","#3a1002"],"#ffffff"],[/polsat/i,"Polsat Box Go",["#ffb020","#5a1c00"],"#ffffff"],[/tvp/i,"TVP VOD",["#d3203a","#2a0610"],"#ffffff"],[/apple/i,"Apple TV+",["#4b4b52","#0a0a0c"],"#ffffff"],[/playtv|^tv$|watch tv/i,"TV",["#2f8fd8","#0a2f1c"],"#ffffff"],[/hdmi/i,"",["#3c4c66","#0c1018"],"#ffffff"]];function q2(i){let t=String(i||"").trim(),[,e,n,s]=X2.find(([r])=>r.test(t))??[0,"",["#3b5f8a","#0c1424"],"#ffffff"];return{text:e||t.slice(0,18)||"TV",colors:n,ink:s}}function Cm(i){if(!i||["off","standby","unavailable","unknown"].includes(i.state))return null;let t=i.attributes||{};return t.app_name||t.source||t.app_id||"TV"}function Pm(i){let{text:t,colors:e,ink:n}=q2(i),s=document.createElement("canvas");s.width=768,s.height=432;let r=s.getContext("2d"),o=r.createLinearGradient(0,0,500,432);o.addColorStop(0,e[0]),o.addColorStop(1,e[1]),r.fillStyle=o,r.fillRect(0,0,768,432);let l=r.createRadialGradient(170,40,0,170,40,460);l.addColorStop(0,"rgba(255,255,255,.22)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,768,432);let a=150;do r.font=`800 ${a-=6}px system-ui, sans-serif`;while(r.measureText(t).width>620);return r.fillStyle=n,r.textAlign="center",r.textBaseline="middle",r.fillText(t,384,216),s}function Im(i,t,e,[n,s]){let r=t.length,o=c=>Number(c).toFixed(2),l={uDownInv:{value:new Ne},uDownOn:{value:!1},uDownAt:{value:t.map(({at:[c,h,u]})=>new lt(c,u,h))},uDownCone:{value:t.map(({inner:c,outer:h})=>new Ut(h,c))},uDownColor:{value:t.map(()=>new lt)}},a=e.map(c=>`k *= downGap(vDownP, uDownAt[i], vec4(${c.slice(0,4).map(o)}), ${o(c[4])});`).join(`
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
            }`)},c.customProgramCacheKey=()=>u+"|down"+r,c.needsUpdate=!0},set(c,h,u,f){let p=new re().setRGB(...u.map(d=>d/255),fe).multiplyScalar(f);for(let d=c;d<c+h;d++)l.uDownColor.value[d].set(p.r,p.g,p.b);l.uDownOn.value=l.uDownColor.value.some(d=>d.lengthSq()>0)}}}function Y2(i,t=4,e=48){let n=[],s=[],r=([l,a,c,h])=>{for(let u=0;u<e;u++){let f=u/e*2*Math.PI,p=Math.cos(f),d=Math.sin(f),y=m=>Math.sign(m)*Math.abs(m)**(2/t);n.push(y(p)*a,l,(c+h)/2+y(d)*(h-c)/2)}};i.forEach(r);for(let l=0;l<i.length-1;l++)for(let a=0;a<e;a++){let c=l*e+a,h=l*e+(a+1)%e;s.push(c,c+e,h,h,c+e,h+e)}for(let[l,a]of[[i[0],!1],[i.at(-1),!0]]){let c=n.length/3;r(l);for(let h=1;h<e-1;h++)s.push(c,...a?[c+h+1,c+h]:[c+h,c+h+1])}let o=new Oe;return o.setAttribute("position",new ce(n,3)),o.setAttribute("uv",new ce(new Float32Array(n.length/3*2),2)),o.setIndex(s),o.computeVertexNormals(),o}var If=(i,t,e,n=i/2)=>{let s=new Se,r=i/2-n,o=t/2-n;return[[r,o],[-r,o],[-r,-o],[r,-o]].forEach(([l,a],c)=>s.absarc(l,a,n,c*Math.PI/2,(c+1)*Math.PI/2)),new Fe(s,{depth:e,bevelThickness:.3,bevelSize:.3,bevelSegments:2,curveSegments:12})};function Lm({kit:i,room:t,top:e,tops:n,low:s,clear:r}){let{mat:o,add:l,box:a,cyl:c,rod:h}=i,u=({x:v,y:T,turn:_})=>{let E=(x=new ve)=>({g:x,b:(S,Y,b,A,B=0)=>s(a(S,Y,b,A,B,x)),c:(S,Y,b,A,B,I,N)=>s(c(S,Y,b,A,B,I,N,x)),r:(S,Y,b,A)=>s(h(S,Y,b,A,x)),a:(S,Y,b=0,A=0,B=0)=>s(l(S,Y,b,A,B,x)),l:(S,Y,b)=>s(l(Y2(S,b),Y,0,0,0,x)),face:(S,Y,b,A)=>{let B=E();return B.g.position.set(S,Y,b),B.g.rotation.x=-A,x.add(B.g),B}}),w=E();return w.g.position.set(v,e,T),w.g.rotation.y=_*Math.PI/180,t.add(w.g),w},f=o(1513242,{roughness:.4}),p=o(1052690,{roughness:.16}),d=o(658189,{roughness:.08}),y=o(12172480,{roughness:.25,metalness:.45}),m=o(13948634,{roughness:.18,metalness:.5}),g=o(15526367,{roughness:.35});{let v=u(n.airfryer),T=o(4144450,{roughness:.5}),_=o(12162668,{roughness:.28,metalness:.35}),E=(w,x,S)=>[w,x,-3-S,-3+S];v.l([E(.3,20.4,13.8),E(1.2,21.4,14.8),E(3,21.8,15.4)],f,5),v.l([E(3,21.8,15.4),E(17,22.1,15.7)],T,5),v.l([E(17,22.2,15.8),E(18.4,22.2,15.8)],p,5),v.l([E(18.4,22.1,15.7),E(26.4,21.1,14.7),E(28.2,20.5,14.1),E(29,19.4,13)],T,5),v.l([E(29,19.5,13.1),E(30.8,19.5,13.1),E(31.4,18.9,12.5)],d,5),v.b([-.12,12,.12,12.75],3,17,f);for(let w of[-10.6,10.6])v.a(new be(2.1,2.5,4.6,20).rotateX(Math.PI/2),f,w,14.2,14.6),v.a(If(4.4,13.6,1.1),_,w,9.6,16.8)}{let v=u(n.coffee),T=-2.6;v.b([-11.8,-21.4,11.8,5],.4,34,p,1.2),v.b([-11.8,3,11.8,14.6],18.6,34,p,1.4),v.b([-11.8,4,-10.4,13],4,19.5,p,.4),v.b([10.4,4,11.8,13],4,19.5,p,.4),v.b([-11.8,4,11.8,21.4],.4,4.6,f,1),v.b([-10.2,6,10.2,20],4.6,4.9,y);for(let _=-9;_<=9;_+=1.5)v.b([_-.35,6.4,_+.35,19.6],4.9,5.05,f);v.a(If(9.4,15.4,.3,2),m,T,25.8,14.4),v.a(If(8.2,14.2,.4,1.5),d,T,25.8,14.6),v.b([T-3.2,15,T+3.2,15.4],27.4,31.6,o(5333098,{roughness:.25}),.1);for(let _ of[-2,2])for(let E=0;E<4;E++)v.b([T+_-.8,15,T+_+.8,15.42],20.6+E*1.8,21.2+E*1.8,m);v.b([T-3,9.6,T+3,14],15.4,19,p,.8);for(let _ of[-1.3,1.3])v.c(.55,.55,2.4,m,T+_,13.4,12.4);v.b([-10,-5,10,12.4],34,34.3,f,.1);for(let _=-4;_<=11.6;_+=1.7)v.b([-9.4,_-.3,9.4,_+.3],34.3,34.7,y,.1);v.b([-10,-20,10,-6.4],34,34.8,f,.35),v.b([-3,-8.6,3,-7.4],34.8,35.3,p,.2)}{let v=u(n.thermomix),T=o(16053490,{roughness:.16}),_=1.5;v.l([[.4,11,-11.5,12],[1.2,13.4,-14,14.8],[3,15,-15.6,16],[6,16,-16.2,15.6],[10,16.3,-16.3,13.8],[14,16.1,-16.3,11.2],[19,15.3,-16.1,7.6],[24,14,-15.6,4.2],[28,12.6,-14.7,1.8],[30.4,11.4,-13.6,.4],[31.4,10,-12.4,-.8]],T,3),v.l([[12,6.2,_-6.2,_+6.2],[30.2,9.9,_-9.9,_+9.9],[30.8,10.2,_-10.2,_+10.2]],y,2),v.l([[30.6,10.5,_-10.5,_+10.5],[31.8,10.5,_-10.5,_+10.5],[32.8,8.6,_-8.6,_+8.6],[33,4.4,_-4.4,_+4.4]],f,2),v.c(3.5,3.8,1.8,o(14672612,{roughness:.2}),0,32.8,_),v.c(2.6,2.6,.1,y,0,34.6,_),v.l([[14.5,1.5,_+6,_+8.4],[20,1.9,_+7,_+10.4],[27,2.4,_+8.4,_+12.4],[31,2.7,_+8.6,_+13],[32,2.2,_+8.6,_+12.4]],f,3);for(let x of[-11.4,11.4])v.r([x,31,-4],[x,31,5.5],1.35,f),v.a(new Me(1.35,14,10),f,x,31,5.5);let E=v.face(-1.6,7.6,14.9,.52);E.b([-8.4,-1.4,8.4,.7],-5.3,5.3,T,.6),E.b([-7.2,.2,7.2,.9],-4.4,4.4,d,.15);let w=v.face(10.2,7.8,13.6,.52);w.a(new be(2.3,2.5,3.2,28).rotateX(Math.PI/2),m),w.a(new be(1.9,1.9,.3,28).rotateX(Math.PI/2),T,0,0,1.7)}{let v=u(n.soda);v.b([-6.5,-10,6.5,0],.4,42,p,2.4),v.b([-6.5,-8,6.5,9],29,43,p,2.6),v.b([-6.5,-8,6.5,9],.4,2.4,p,.8),v.c(3.8,4.2,20,r,0,2.6,3.4),v.c(1.6,3.8,5.5,r,0,22.6,3.4)}{let v=u(n.kettle);v.c(8,8.3,2.6,g,0,.2,0),v.l([[3,7.9,-7.9,7.9],[12,7.4,-7.4,7.4],[21,6.7,-6.7,6.7],[22.4,6.2,-6.2,6.2],[23,5,-5,5]],g,2),v.c(4.6,5,.5,o(14276299,{roughness:.4}),0,22.9,0),v.b([-8.2,-1.8,-5,1.8],19.6,22,g,.8),v.a(new Pn(new Xn([[5.6,21],[9.4,21.4],[11.8,19.4],[12.2,12],[11.6,6.6],[9.6,5],[6.8,5.4]].map(([T,_])=>new lt(T,_,0))),32,1.15,10),g),v.b([-2.1,6,2.1,7.5],15.6,18.4,new on({color:4156415,toneMapped:!1}));for(let T of[-1.2,1.2])for(let _ of[11.6,13.6])v.b([T-.6,6.4,T+.6,7.8],_,_+.6,y);v.b([-.8,7,.8,9.2],.9,2.2,f,.3)}}var Dm=["kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"];function Nm({root:i,kit:t,season:e,wallHeight:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,paintWalls:h}=t,u=19,f=()=>(u=u*16807%2147483647)/2147483647,p=(Q,$,ct=i)=>{let _t=new ve;return _t.userData.tap=[Q,$],ct.add(_t),_t},d=p("surface","kuchnia"),y=Q=>(Q.userData.stands=-1,Q),m=t.track(new ae({color:15855854,roughness:.1})),g=t.track(new ae({color:723725,roughness:.08})),v=s(11118500,{roughness:.8}),T=s(15658475,{roughness:.3}),_=s(1315862,{roughness:.95}),E=s(1513242,{roughness:.4}),w=s(12172480,{roughness:.25,metalness:.45}),x=s(2500651,{roughness:.6}),S=s(3816255,{roughness:.45}),Y=s(12618316,{roughness:.6});h(an.walls);let b=220,A=64,B=Ve(1024,300,(Q,$,ct)=>{Q.fillStyle="#c99a62",Q.fillRect(0,0,$,ct);for(let ot=0;ot<420;ot++)Q.fillStyle=`rgba(${["150,100,52","226,184,126","178,126,70"][ot%3]},${.08+f()*.16})`,Q.fillRect(f()*$-100,f()*ct,120+f()*420,1+f()*3);let _t=(ot,ut,Et,kt,st)=>{Q.strokeStyle=`rgba(74,44,20,${st})`,Q.lineWidth=kt,Q.beginPath(),Q.moveTo(ot,ut),Q.bezierCurveTo(ot+Et*.3,ut+f()*8-4,ot+Et*.6,ut+f()*8-4,ot+Et,ut+f()*6-3),Q.stroke()};for(let ot=0;ot<46;ot++)_t(f()*$,f()*ct,40+f()*160,.8+f()*1.6,.22+f()*.4);for(let ot=0;ot<7;ot++){let ut=f()*$,Et=20+f()*(ct-40);Q.fillStyle="rgba(88,54,26,.55)",Q.beginPath(),Q.ellipse(ut,Et,7,4,0,0,7),Q.fill();for(let kt of[-7,7])_t(ut-40,Et+kt,80,1,.3)}});B.wrapS=B.wrapT=Tn;let I=r(B,{roughness:.45}),N=(Q,$,ct=d)=>{let{position:_t,normal:ot,uv:ut}=Q.attributes;for(let Et=0;Et<_t.count;Et++){let kt=[_t.getX(Et),_t.getZ(Et)],st=Math.abs($?ot.getZ(Et):ot.getX(Et))>.7;ut.setXY(Et,(st?_t.getY(Et):kt[$])/b,(Math.abs(ot.getY(Et))>.7||st?kt[1-$]:_t.getY(Et))/A)}return o(Q,I,0,0,0,ct)},C=([Q,$,ct,_t],ot,ut)=>new Le(ct-Q,ut-ot,_t-$).translate((Q+ct)/2,(ot+ut)/2,($+_t)/2),[D,,L,U]=an.room,{depth:R,top:V,thick:K,plinth:O,upper:Z}=an,k=V-K,W={e:(Q,$,ct,_t)=>[L-_t,Q,L-ct,$],w:(Q,$,ct,_t)=>[D+ct,Q,D+_t,$],s:(Q,$,ct,_t)=>[Q,U-_t,$,U-ct]},z=(Q,$,ct,_t,ot,ut,Et=m)=>l(W[Q]($+.2,ct-.2,ut-1.9,ut),_t,ot,Et,.3,d),it=(Q,$,ct,_t,ot)=>ot.slice(1).forEach((ut,Et)=>y(z(Q,$,ct,ot[Et]+.2,ut-(Et<ot.length-2?1.8:.4),_t))),rt=(Q,$,ct,_t=k)=>{y(l(W[Q]($,ct,.5,R-2),O,_t,v,0,d)),y(N(C(W[Q]($,ct,.5,R-6),.4,O),Q==="s"?0:1))},dt=an.east,gt=an.west,pt=an.south,Mt=U-R;rt("s",D+R-2,L-R+2),rt("e",dt.tower[1],U-.5),rt("w",gt.end,gt.bowl[1]-2),rt("w",gt.bowl[1]-2,gt.bowl[3]+2,76),rt("w",gt.bowl[3]+2,U-.5),y(l(W.w(gt.bowl[1]-2,gt.bowl[3]+2,.5,3),76,k,v,0,d));let ht=[O+.3,k-2];{let Q=L-R-pt.filler;for(let $ of pt.doors)y(z("s",Q-$,Q,...ht,R)),Q-=$;for(let[$,ct]of[[L-R-pt.filler,L-R],[D+R,Q]])y(z("s",$,ct,...ht,R-.6))}for(let Q of["e","w"])y(z(Q,Mt-5,Mt,...ht,R-.6));y(z("e",dt.tower[1],dt.hob[0],...ht,R)),it("e",...dt.hob,R,[O,...an.drawers,k]),y(z("w",gt.split,Mt-5,...ht,R)),it("w",gt.end,gt.split,R,[O,...an.drawers,k]),y(l(W.w(gt.end-1.8,gt.end,.5,R),.4,k,T,.2,d));let X=$n.find(Q=>Q.id==="kuchnia"),G=R+2,F=gt.bowl,H=(Q,$)=>{let ct=ot=>ot.map(ut=>new Ut(...ut)),_t=new Se(ct(Q));return $&&_t.holes.push(new Mn(ct($))),new Fe(_t,{depth:K,bevelEnabled:!1}).rotateX(Math.PI/2).translate(0,V,0)},et=([Q,$,ct,_t])=>[[Q,$],[ct,$],[ct,_t],[Q,_t]],nt=U-.5;y(N(H(et([D+.5,gt.end-1.8,D+G,nt]),et([F[0]+1,F[1]+1,F[2]-1,F[3]-1])),1)),y(N(H(et([L-G,dt.tower[1],L-.5,nt])),1)),y(N(H(et([D+G+.1,U-G,L-G-.1,nt])),0)),N(H(et([X.rect[0]+.2,nt,X.rect[2]-.2,X.rect[3]-X.depth-3.6])),0),N(C(W.e(dt.tower[1],nt,.5,1.6),V,Z.z0),1),N(C(W.w(gt.end,nt,.5,1.6),V,Z.z0),1);for(let[Q,$]of[[D+1.6,X.rect[0]],[X.rect[2],L-1.6]])N(C(W.s(Q,$,.5,1.6),V,Z.z0),0);for(let[Q,$]of[["e",dt.uppers],["w",gt.uppers]]){let ct=Z.mid;l(W[Q]($[0],$.at(-1),.5,Z.depth-2),Z.z0,Z.z1,T,0,d),$.slice(1).forEach((_t,ot)=>{z(Q,$[ot],_t,Z.z0+.1,ct-1.8,Z.depth),z(Q,$[ot],_t,ct+.2,Z.z1,Z.depth)})}{let[Q,$]=dt.tower,ct=an.towerH,_t=(Ot,jt,Jt,Bt=R)=>z("e",Q,$,Ot,jt,Bt,Jt),ot=L-R;l(W.e(Q,$,.5,R-2),O,ct,T,0,d),N(C(W.e(Q,$,.5,R-6),.4,O),1),_t(O+.2,36.4,m),_t(38.3,65.4,m),_t(65.4,68.2,T,R-1.5);let ut=[68.7,128.2],Et=[129.7,169];_t(...ut,g,R+.4),_t(...Et,g,R+.4),_t(171.9,ct,m);let kt=new on({color:16722464,toneMapped:!1}),st=ot-.55,yt=(Ot,jt,Jt,Bt,Pt,Nt=.2)=>{let Wt=l([st-Nt,Ot,st+.2,jt],Jt,Bt,Pt,0,d);return Wt.castShadow=!1,Wt},vt=s(2500394,{roughness:.15}),zt=s(3947841,{roughness:.4});yt(Q+9,$-9,78.5,110.5,vt),yt(Q,$,116.7,117.2,zt),yt(Q+26,Q+34,121.5,123.5,kt,.25),l([ot-5,Q+5,ot-3.4,$-5],113,114.5,E,.5,d);for(let Ot of[Q+7,$-7])l([ot-3.6,Ot-1,ot,Ot+1],113.2,114.3,E,0,d);yt(Q+11,$-23,139.5,154.5,vt),yt($-14.2,$-13.8,Et[0]+.5,Et[1]-.5,zt),yt($-10,$-4.5,160.5,162.7,kt,.25);for(let Ot=0;Ot<6;Ot++)yt($-8.5,$-6,140.5+Ot*2.8,140.9+Ot*2.8,zt)}let tt=new ae({color:9407108,transparent:!0,opacity:.22,roughness:.05,depthWrite:!1}),mt=new ae({color:14674154,transparent:!0,opacity:.38,roughness:.05,depthWrite:!1});{let[Q,$,ct,_t]=an.display.rect,ot=an.display.h,ut=[92,130];for(let st of[[Q,$+2,Q+1.8,_t],[ct-1.8,$+2,ct,_t]])l(st,O,ot,T,0,d);l([Q+1.8,_t-1.5,ct-1.8,_t],O,ot,Y,0,d),l([Q,$+2,ct,_t],ot-1.8,ot,T,0,d),N(C([Q+1,$+6,ct,_t],.4,O),0);for(let st of[O,48,ut[0]-1.8,110,ut[1],160,190])N(C([Q+1.8,$+2.4,ct-1.8,_t-1.5],st,st+1.8),0);N(C([(Q+ct)/2-.9,$+2.4,(Q+ct)/2+.9,_t-1.5],ut[0],ut[1]),0);for(let[st,yt]of[[O+.3,ut[0]-2],[ut[1]+2,ot]]){let vt=(Ot,jt,Jt,Bt)=>[[Ot,jt],[Jt,jt],[Jt,Bt],[Ot,Bt]].map(Pt=>new Ut(...Pt)),zt=new Se(vt(Q,st,ct,yt));zt.holes.push(new Mn(vt(Q+7,st+7,ct-7,yt-7))),o(new Fe(zt,{depth:2,bevelEnabled:!1}),m,0,0,$,d),o(new ke(ct-Q-14,yt-st-14).rotateY(Math.PI),tt,(Q+ct)/2,(st+yt)/2,$+1,d).castShadow=!1}let Et=(st,yt,vt,zt,Ot)=>{a(zt,zt*.8,Ot,mt,st,vt,yt,d).castShadow=!1},kt=(Q+ct)/2;for(let st of[131.8,161.8,191.8])for(let yt of[-9,0,9])Et(kt+yt,$+15,st,3.2,11);for(let[st,yt]of[[-9,111.8],[9,111.8]])Et(kt+st,$+14,yt,4.2,14);[[3096362,1710620],[8014366,13213770],[2106410,10132898],[5909020,1710620]].forEach(([st,yt],vt)=>{let zt=kt+(vt%2?7:-7),Ot=vt<2?O+1.8:49.8;a(3.6,3.6,17,s(st,{roughness:.15}),zt,Ot,$+15,d),a(1.3,3.4,5,s(st,{roughness:.15}),zt,Ot+17,$+15,d),a(1.4,1.4,5,s(yt,{roughness:.4}),zt,Ot+22,$+15,d)})}{let[Q,$,ct]=an.fridge.at,{h:_t,d:ot,split:ut}=an.fridge,Et=Q+ot,kt=6;l([Q,$+.3,Et-7.5,ct-.3],2,_t-1,_,.5,d),l([Et-7,$+.5,Et-2,ct-.5],.4,kt,E,0,d);for(let[Bt,Pt]of[[$,ut-.3],[ut+.3,ct]])l([Et-7,Bt,Et,Pt],kt,_t,g,1.6,d);for(let Bt of[ut-4,ut+4]){l([Et+2.6,Bt-1.3,Et+4.6,Bt+1.3],66,142,g,.8,d);for(let Pt of[69,139])l([Et-.5,Bt-1,Et+3,Bt+1],Pt-1.5,Pt+1.5,E,0,d)}let st=(Bt,Pt,Nt,Wt,$t,de=.25)=>{let Kt=l([Et-.4,Bt,Et+de,Pt],Nt,Wt,$t,0,d);return Kt.castShadow=!1,Kt},[yt,vt]=[ut+9,ct-5];st(yt,vt,74,124,S,.35),st(yt+1.2,vt-1.2,75.2,109,s(328966,{roughness:.6}),.45),st(yt+1.2,vt-1.2,75.2,77.5,S,1.6);for(let Bt of[yt+8,vt-8])st(Bt-2.6,Bt+2.6,98,108,w,.9);let zt=new on({color:3842303,toneMapped:!1});st((yt+vt)/2+.4,(yt+vt)/2+1.8,115,116.4,zt,.5);let Ot=s(3816255,{roughness:.4}),[jt,Jt]=[$+3.5,ut-7.5];for(let Bt of[90,124])st(jt,Jt,Bt,Bt+.4,Ot);for(let Bt of[jt,Jt])st(Bt-.2,Bt+.2,90,124.4,Ot);st($+4,$+12,_t-9,_t-8,w)}y(l([L-56.8,(dt.hob[0]+dt.hob[1])/2-29.5,L-4.8,(dt.hob[0]+dt.hob[1])/2+29.5],V,V+.6,s(789518,{roughness:.35}),.2,d));{let[Q,$,ct,_t]=gt.sink,[ot,ut]=gt.tap,Et=V+.9,kt=s(13948634,{roughness:.18,metalness:.5}),st=s(1052947,{roughness:.6}),yt=new Se(et(gt.sink).map($t=>new Ut(...$t)));yt.holes.push(new Mn(et([F[0]+.6,F[1]+.6,F[2]-.6,F[3]-.6]).map($t=>new Ut(...$t)))),y(o(new Fe(yt,{depth:.9,bevelEnabled:!1}).rotateX(Math.PI/2),x,0,Et,0,d)),y(t.tub(F,77,Et-.1,78.6,.8,4,x));for(let $t of[11,18.4,25.7,33])y(l([Q+$t-.8,F[3]+.4,Q+$t+.8,_t-3.3],Et-.2,Et+.35,x,.25,d));for(let[$t,de,Kt,Qe]of[[Q+3.3,_t-3.4,ct-3.3,_t-3.1],[Q+3.2,F[3],Q+3.5,_t-3.2],[ct-3.5,F[3],ct-3.2,_t-3.2]])y(l([$t,de,Kt,Qe],Et,Et+.06,st,0,d));let vt=(F[0]+F[2])/2,zt=F[1]+26;y(a(5.7,5.7,.4,w,vt,78.6,zt,d)),y(a(3.9,3.9,.1,st,vt,79,zt,d)),y(a(1.9,1.9,.5,kt,vt,79,zt,d)),y(a(2,2,.5,kt,Q+37.5,Et,ut,d));let Ot=new ve;Ot.position.set(ot,Et,ut),Ot.rotation.y=Math.atan2(ut-zt,vt-ot)+.25,d.add(Ot);let jt=(...$t)=>y(a(...$t,Ot)),Jt=7.65,Bt=23.15;jt(2.65,2.65,.9,kt,0,0,0),jt(2.25,2.25,8.4,x,0,.9,0),jt(1.2,1.2,Bt-9.3,x,0,9.3,0);let Pt=170*Math.PI/180;y(o(new ln(Jt,1.2,12,28,Pt).rotateY(Math.PI),x,Jt,Bt,0,Ot));let Nt=Jt-Math.cos(Pt)*Jt,Wt=Bt+Math.sin(Pt)*Jt;y(c([Nt,Wt,0],[Nt+Math.sin(Math.PI-Pt)*1.8,Wt-1.8,0],1.22,kt,Ot)),y(c([0,4.4,0],[-6.8,4.4,0],2.05,x,Ot)),y(c([-5.7,5,0],[-5.7,11.9,0],.55,x,Ot))}Lm({kit:t,room:d,top:V,tops:an.tops,low:y,clear:mt});let Tt=s(15722972,{roughness:1});t.blind(an.blind,U,-1,Tt,s(9077624,{roughness:.5,metalness:.3}));let ft=p("lamp","gwiazdy_kuchnia",e),j=new ae({color:13885168,transparent:!0,opacity:.75,roughness:.2,emissive:7317759,emissiveIntensity:0}),Lt=new ae({color:11126e3,roughness:.3,emissive:3112447,emissiveIntensity:0});ft.userData.wall=[1,U];let Ft=new on({map:Ve(64,64,(Q,$)=>{let ct=Q.createRadialGradient($/2,$/2,0,$/2,$/2,$/2);ct.addColorStop(0,"rgba(214,232,255,1)"),ct.addColorStop(.22,"rgba(120,176,255,.75)"),ct.addColorStop(1,"rgba(120,176,255,0)"),Q.fillStyle=ct,Q.fillRect(0,0,$,$)}),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0});{let Q=an.blind,$=U-4,ct=[],_t=yt=>(yt.castShadow=!1,ft.add(yt),yt);an.stars.forEach(([yt,vt,zt],Ot)=>{let jt=zt?11:6,Jt=jt*.42,Bt=(Wt,$t)=>Array.from({length:10},(de,Kt)=>{let Qe=Math.PI/2+Kt*Math.PI/5,xn=Kt%2?$t:Wt;return new Ut(Math.cos(Qe)*xn,Math.sin(Qe)*xn)}),Pt=new Se(Bt(jt,Jt));zt&&Pt.holes.push(new Mn(Bt(jt*.72,Jt*.72)));let Nt=_t(new Ge(new Fe(Pt,{depth:1,bevelEnabled:!1}).translate(0,0,-.5),j));Nt.position.set(yt,vt,$),Nt.rotation.y=[.5,-.35,.1,.3,-.6,.15,-.3,.2][Ot%8];for(let Wt=0;Wt<10;Wt++)if(zt||Wt%2===0){let $t=Math.PI/2+Wt*Math.PI/5,de=(Wt%2?Jt:jt*(zt?.8:.6))*(zt?.88:1),Kt=Math.cos($t)*de;ct.push([yt+Kt*Math.cos(Nt.rotation.y),vt+Math.sin($t)*de,$-Kt*Math.sin(Nt.rotation.y)])}c([yt,vt+jt,$],[yt,Q.z-2,$],.15,Tt,ft).castShadow=!1;for(let Wt=vt+jt+8,$t=Ot;Wt<Q.z-4;Wt+=10,$t++)ct.push([yt+($t%2?1.6:-1.6),Wt,$]);_t(new Ge(new Me(zt?11:7,8,6),Ri)).position.set(yt,vt,$)});let ot=new Ne,ut=_t(new ei(new Me(.75,8,6),Lt,ct.length));ct.forEach(([yt,vt,zt],Ot)=>ut.setMatrixAt(Ot,ot.makeTranslation(yt,vt,zt)));let Et=U-12,kt=ct.filter(([yt,vt])=>yt>Q.span[0]+3&&yt<Q.span[1]-3&&vt>Q.bottom&&vt<Q.z-9),st=_t(new ei(new ke(7,7).rotateY(Math.PI),Ft,kt.length));st.raycast=()=>{},st.receiveShadow=!1,kt.forEach(([yt,vt],zt)=>st.setMatrixAt(zt,ot.makeTranslation(yt,vt,Et)))}let qt=an.pendant,Gt=s(15790060,{roughness:.5}),ee=s(12884554,{roughness:.3,metalness:.45}),Qt={},he=Q=>Q.traverse($=>{$.isMesh&&($.castShadow=!1)});{let Q=p("lamp","kuchnia_sufit"),$=qt.a/2,ct=ot=>[qt.x-ot,qt.y-ot,qt.x+ot,qt.y+ot],_t=Qt.kuchnia_sufit=new ae({color:16052972,roughness:.4,emissive:0});l(ct(6),n-3.4,n-.4,Gt,.4,Q),l(ct(3),n-4,n-3.4,Y,0,Q),c([qt.x,n-4,qt.y],[qt.x,qt.z+qt.h,qt.y],.3,Gt,Q),l(ct($),qt.z,qt.z+11,Gt,.2,Q),l(ct($+.1),qt.z+11,qt.z+14.5,Y,0,Q),l(ct($),qt.z+14.5,qt.z+qt.h,Gt,.2,Q),o(new be($-.6,$-.6,.6,24),_t,qt.x,qt.z-.1,qt.y,Q),o(new Me(16,10,8).scale(1,1.6,1),Ri,qt.x,qt.z+18,qt.y,Q),he(Q)}{let Q=p("lamp","kuchnia_blat"),$=Qt.kuchnia_blat=new ae({color:16052972,roughness:.4,emissive:0});for(let ct of an.spots.xs)a(4.8,4.8,11,Gt,ct,n-11.4,an.spots.y,Q),a(4.2,4.2,.5,ee,ct,n-11.7,an.spots.y,Q),a(2.9,2.9,.4,$,ct,n-11.95,an.spots.y,Q),o(new Me(12,10,8),Ri,ct,n-7,an.spots.y,Q);he(Q)}let P=Im(i,[{at:[qt.x,qt.y,qt.z-.5],inner:.72,outer:.05},...an.spots.xs.map(Q=>({at:[Q,an.spots.y,n-12],inner:.93,outer:.5}))],[[D,gt.end,D+G,U,V-.5],[L-G,dt.tower[1],L,U,V-.5],[D,U-G,L,U,V-.5],[D,gt.end,D+Z.depth,U,Z.z0+.5],[L-Z.depth,dt.tower[1],L,U,Z.z0+.5]],[D,552]),M=Q=>{let $=Q.onBeforeCompile,ct=Q.customProgramCacheKey(),_t=ot=>ot.toFixed(2);Q.onBeforeCompile=(ot,ut)=>{$.call(Q,ot,ut),ot.fragmentShader=ot.fragmentShader.replace("#include <opaque_fragment>",`{
          vec3 eyeP = (uDownInv * vec4(cameraPosition, 1.0)).xyz, look = normalize(vDownP - eyeP), nrm = normalize(mat3(uDownInv) * inverseTransformDirection(normal, viewMatrix)), ray = reflect(look, nrm);
          float fres = 0.06 + 0.32 * pow(1.0 - clamp(-dot(look, nrm), 0.0, 1.0), 4.0);
          vec3 around = (reflectedLight.indirectDiffuse + reflectedLight.directDiffuse + totalEmissiveRadiance) / max(diffuseColor.rgb, vec3(0.003));
          vec3 env = mix(vec3(0.42, 0.40, 0.38), vec3(0.95), smoothstep(-0.25, 0.35, ray.y));
          float t = (${_t(U)} - vDownP.z) / max(ray.z, 0.001); vec3 q = vDownP + ray * t;
          if (ray.z > 0.001) env += 1.6 * smoothstep(${_t(X.rect[0])}, ${_t(X.rect[0]+6)}, q.x) * (1.0 - smoothstep(${_t(X.rect[2]-6)}, ${_t(X.rect[2])}, q.x)) * smoothstep(${_t(V)}, ${_t(V+6)}, q.y) * (1.0 - smoothstep(${_t(an.blind.bottom-6)}, ${_t(an.blind.bottom)}, q.y));
          env *= mix(1.0, 0.35, smoothstep(0.5, 0.9, nrm.y));                 // płyta: nad nią jest ciemny spód szafek
          outgoingLight += around * env * fres * 0.8;
          if (uDownOn) for (int i = 0; i < ${P.n}; i++) {
            vec3 d = uDownAt[i] - vDownP; float along = dot(d, ray), miss = length(d - ray * along);
            if (along > 0.0) outgoingLight += uDownColor[i] * (0.9 * (1.0 - smoothstep(3.0, 5.0, miss)) + 0.10 * (1.0 - smoothstep(4.0, 26.0, miss)));
          }
        }
        #include <opaque_fragment>`)},Q.customProgramCacheKey=()=>ct+"|lakier",Q.needsUpdate=!0},at={kuchnia_sufit:{power:qt.power,first:0,count:1,on:!1,rgb:[255,255,255],level:0},kuchnia_blat:{power:an.spots.power,first:1,count:3,on:!1,rgb:[255,255,255],level:0}};return{patch(Q){P.patch(Q),(Q===m||Q===g)&&M(Q)},lamps:Object.values(at),setLamp(Q,$,ct=[255,255,255],_t=1){let ot=$?.3+.7*_t:0;if(Q==="gwiazdy_kuchnia"){Lt.emissiveIntensity=1.6*ot,j.emissiveIntensity=.55*ot,Ft.opacity=.8*ot;return}let ut=at[Q];Object.assign(ut,{on:$,rgb:ct,level:ut.power*ot}),P.set(ut.first,ut.count,ct,ut.level),Qt[Q].emissive.setRGB(...ct.map(Et=>Et/255),fe),Qt[Q].emissiveIntensity=ot}}}var Um=["jadalnia_2","jadalnia_1"];function Om({root:i,kit:t,season:e,wallHeight:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,paintWalls:h}=t,u=77,f=()=>(u=u*16807%2147483647)/2147483647,p=(X,G,F=i)=>{let H=new ve;return H.userData.tap=[X,G],F.add(H),H},d=p("surface","jadalnia"),y=s(15921389,{roughness:.22}),m=s(1776414,{roughness:.42}),g=s(723725,{roughness:.7}),v=s(12172480,{roughness:.25,metalness:.45}),T=s(15000287,{roughness:.4});h(ds.walls);let{x:_,y:E,l:w,w:x,h:S}=ds.table,Y=t.track(y.clone());Y.roughness=.08;{let X=r(Ve(64,256,(H,et,nt)=>{H.fillStyle="#b89d80",H.fillRect(0,0,et,nt);for(let tt=0;tt<90;tt++)H.fillStyle=`rgba(${f()<.5?"120,92,66":"214,190,162"},${.1+f()*.18})`,H.fillRect(f()*et,f()*nt,1+f()*2,30+f()*120)}),{roughness:.7});l([_-w/2,E-x/2,_+w/2,E+x/2],S-4,S,Y,.4,d);let G=l([_-62,E-28,_+62,E+28],S-12,S-4,y,0,d).geometry.attributes.position;for(let H=0;H<G.count;H++)G.getY(H)<0&&G.setXYZ(H,G.getX(H)*.985,G.getY(H),G.getZ(H)*.96);l([_-55,E-27,_+55,E+27],.4,4.4,y,.3,d);let F=(H,et,nt)=>{let Tt=new Se([[-et*34-11,S-12],[-et*34+11,S-12],[et*34+11,4.4],[et*34-11,4.4]].map(Lt=>new Ut(...Lt))),ft=new Fe(Tt,{depth:15,bevelEnabled:!1}),j=ft.attributes.uv;for(let Lt=0;Lt<j.count;Lt++)j.setXY(Lt,j.getX(Lt)/60,j.getY(Lt)/90);o(ft,nt,_,0,H,d)};F(E-16,1,X),F(E+1,-1,y)}let b=s(3107381,{roughness:.55,side:we}),A=s(4950591,{roughness:.55,side:we}),B=s(15987170,{roughness:.7,side:we}),I=(X,G,F,H,et)=>{let nt=[],tt=[];for(let{a:ft,reach:j,rise:Lt,sag:Ft,width:qt,from:Gt}of X){let ee=Math.cos(ft),Qt=Math.sin(ft),he=M=>[j*M**1.25,Lt*Math.sin(M*Ft)/Math.sin(Math.min(Ft,Math.PI/2))],P=nt.length/3;for(let M=0;M<=9;M++){let at=M/9,[Q,$]=he(at),ct=(at-Gt)/(1-Gt),_t=ct<=0?.35:Math.max(.3*(1-ct),qt/2*Math.sin(Math.PI*Math.min(1,ct)**.75));for(let ot of[-1,0,1])nt.push(ee*Q-Qt*ot*_t,$+Math.abs(ot)*_t*.28,Qt*Q+ee*ot*_t);if(M<9)for(let ot of[0,1]){let ut=P+M*3+ot;tt.push(ut,ut+3,ut+1,ut+1,ut+3,ut+4)}}}let Tt=new Oe;return Tt.setAttribute("position",new ce(nt,3)),Tt.setIndex(tt),Tt.computeVertexNormals(),o(Tt,G,F,H,et,d)},N=({x:X,y:G,r:F,h:H,leaves:et,blooms:nt},tt)=>{let mt=Array.from({length:et},(Tt,ft)=>{let j=(ft+.5)/et;return{a:ft*2.4+f()*.3,reach:F*(.3+.7*j)*(.88+f()*.12),rise:H*(1-.5*j)*(.88+f()*.12),sag:1.45+j*.95,width:F*(.27+f()*.07),from:.4}});I(mt.filter((Tt,ft)=>ft%3),b,X,tt,G),I(mt.filter((Tt,ft)=>ft%3===0),A,X,tt,G),I(Array.from({length:nt},(Tt,ft)=>({a:.6+ft*2.3,reach:F*.5,rise:H*1.12,sag:1.5,width:F*.2,from:.8})),B,X,tt,G)};{let X=ds.plant,G=s(13213770,{roughness:.25,metalness:.45});a(5.6,5,7.5,m,X.x,S,X.y,d),a(5.7,5.6,4,G,X.x,S+7.5,X.y,d),N(X,S+10);let F=ds.floorPlant;a(17,13,28,s(9277588,{roughness:.6}),F.x,.4,F.y,d),a(15.5,15.5,.6,s(3812386,{roughness:1}),F.x,28,F.y,d),N(F,27)}let C=new ve;e.add(C);let D=s(12850716,{roughness:.95}),L=new ae({transparent:!0,roughness:1,map:Ve(256,256,$2)});t.track(L);let U=43,R=56,V=.13,K=Z(),O=(X,G,F)=>{let H=ft=>{let j=new ve;return j.position.set(X,0,G),j.rotation.y=F,ft.add(j),j},et=H(d),nt=(ft,j,Lt,Ft,qt=0,Gt=et)=>o(ft,j,Lt,Ft,qt,Gt);nt(K.sled,v,0,.4),nt(K.legBack,T,0,0),nt(K.legFront,m,0,0),nt(K.seat,m,0,0);let tt=new ve;tt.position.set(-19,44,0),tt.rotation.z=V,et.add(tt),nt(K.pad,m,-2.2,0,0,tt),nt(K.shell,y,-4.2,0,0,tt);for(let ft of[10,17,24,31,38])nt(K.seam,g,1.85,ft,0,tt);nt(K.handle,v,-1,R-1.6,0,tt);let mt=H(C),Tt=new ve;Tt.position.copy(tt.position),Tt.rotation.copy(tt.rotation),mt.add(Tt),nt(K.cover,D,-1.2,R-21.6,0,Tt),nt(K.print,L,-6.35,R-23,0,Tt).castShadow=!1};for(let X of ds.chairs)O(X,E-ds.seat,-Math.PI/2),O(X,E+ds.seat,Math.PI/2);function Z(){let X=Gt=>new Se(Gt.map(ee=>new Ut(...ee))),G=(Gt,ee,Qt)=>new Fe(Gt,{depth:ee-2*Qt,bevelEnabled:Qt>0,bevelThickness:Qt,bevelSize:Qt,bevelOffset:-Qt,bevelSegments:3,curveSegments:16}).translate(0,0,Qt),F=U/2,H=U/2-3,et=X([[-H,0],[H,0],[F,R],[8.5,R]]);et.absarc(0,R,8.5,0,Math.PI,!0),et.lineTo(-F,R),et.closePath();let nt=(Gt,ee=0)=>Gt.rotateY(Math.PI/2).translate(ee,0,0),tt=[17,38],mt=[-19,3],Tt=Math.hypot(tt[0]-mt[0],tt[1]-mt[1]),ft=Math.atan2(tt[0]-mt[0],tt[1]-mt[1]),j=(Gt,ee)=>nt(G(X([[-10.5,0],[10.5,0],[19.5,Tt],[-19.5,Tt]]),Gt,0)).translate(ee,0,0).rotateZ(-ft).translate(mt[0],mt[1],0),Lt=new Se;Lt.moveTo(-21,40),Lt.lineTo(-21,47),Lt.quadraticCurveTo(0,45,14,47),Lt.absarc(15,40,7,Math.PI/2,-Math.PI/2,!0),Lt.lineTo(13,35),Lt.absarc(14,39.5,1.5,-Math.PI/2,Math.PI/2,!1),Lt.closePath();let Ft=new Se;Ft.moveTo(24,-19),Ft.lineTo(-8,-19),Ft.absarc(-8,0,19,-Math.PI/2,Math.PI/2,!0),Ft.lineTo(24,19),Ft.lineTo(24,15.5),Ft.lineTo(-8,15.5),Ft.absarc(-8,0,15.5,Math.PI/2,-Math.PI/2,!1),Ft.lineTo(24,-15.5),Ft.closePath();let qt=X([[-F+1.5,-21],[F-1.5,-21],[F+1,23],[-F-1,23]]);return{pad:nt(G(et,4,1.4)),shell:nt(G(et,2,.4)),handle:new be(1,1,18,14).rotateX(Math.PI/2),seam:new Le(.2,.7,U-5),legBack:j(1.6,-1.6),legFront:j(2.2,0),seat:G(Lt,U-2,1).translate(0,0,-(U-2)/2),sled:new Fe(Ft,{depth:1.6,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2).translate(0,1.6,0),cover:nt(G(qt,9.6,2.4),-4.8),print:new ke(38,38).rotateY(-Math.PI/2)}}let k=ds.pendants,W=s(2500138,{roughness:.35,metalness:.3}),z={},it=l([_-k.step-5,E-4,_+k.step+5,E+4],n-3.5,n-.5,m,0,d);it.castShadow=!1,it.raycast=()=>{};let rt=new ae({color:13620180,transparent:!0,opacity:.2,roughness:.05,depthWrite:!1}),dt=(()=>{let F=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([nt,tt])=>new lt(nt*14.5,11.5,tt*14.5)),H=F.map(nt=>new lt(nt.x*1.08,-11.5,nt.z*1.08)),et=new lt(0,11.5-1.5,0);return F.flatMap((nt,tt)=>{let mt=(tt+1)%4,Tt=nt.clone().add(F[mt]).multiplyScalar(.5).lerp(et,.45);return[[nt,H[mt]],[F[mt],H[tt]],[nt,Tt],[Tt,F[mt]]]})})();for(let[X,G,F]of[["jadalnia_2",[-k.step,k.step],k.power2],["jadalnia_1",[0],k.power1]]){let H=p("lamp",X),et=new ae({color:16052972,roughness:.4,emissive:0});for(let nt of G){let tt=_+nt,mt=[c([tt,n-3,E],[tt,k.z+13,E],.35,W,H),a(1.3,1.3,4,W,tt,k.z+11,E,H),a(4.8,4.8,2.4,v,tt,k.z+8.6,E,H)],Tt=new ei(new be(.42,.42,1,6),W,dt.length),ft=new An;dt.forEach(([j,Lt],Ft)=>{ft.position.copy(j).add(Lt).multiplyScalar(.5),ft.scale.set(1,j.distanceTo(Lt),1),ft.quaternion.setFromUnitVectors(new lt(0,1,0),Lt.clone().sub(j).normalize()),ft.updateMatrix(),Tt.setMatrixAt(Ft,ft.matrix)}),Tt.position.set(tt,k.z,E),H.add(Tt),mt.push(o(new Me(10,32,22),rt,tt,k.z,E,H),o(new Me(3.6,20,14),et,tt,k.z+.5,E,H),o(new Me(15,12,8),Ri,tt,k.z,E,H));for(let j of mt)j.castShadow=!1}z[X]={opal:et,power:F,on:!1,rgb:[255,255,255],level:0}}let gt=Ro(i,[_,E,k.z],[[_-w/2,E-x/2,_+w/2,E+x/2,S-1]],{fade:1.25,base:.1,open:!0,near:190}),pt={value:[-k.step,0,k.step].map(X=>new Ke(_+X,k.z,E,0))},Mt={value:new re},ht=X=>{let G=X.onBeforeCompile,F=X.customProgramCacheKey(),H=tt=>tt.toFixed(2),et=$n.find(tt=>tt.id==="jadalnia"),nt=ds.plant;X.onBeforeCompile=(tt,mt)=>{G.call(X,tt,mt),Object.assign(tt.uniforms,{uShine:pt,uShineTint:Mt}),tt.fragmentShader=tt.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uShine[3]; uniform vec3 uShineTint;`).replace("#include <opaque_fragment>",`if (vLampP.y > ${H(S-.3)}) {
            vec3 ray = normalize(vLampP - (uLampInv * vec4(cameraPosition, 1.0)).xyz); float grazing = pow(1.0 - abs(ray.y), 2.0); ray.y = abs(ray.y);
            vec3 lit = outgoingLight;
            float t = (${H(et.rect[0])} - vLampP.x) / max(ray.x, 0.001); vec3 q = vLampP + ray * t;                         // jasne okno na wschodniej ścianie
            if (ray.x > 0.001) outgoingLight += lit * (0.1 + 0.5 * grazing) * smoothstep(${H(et.rect[1])}, ${H(et.rect[1]+9)}, q.z) * (1.0 - smoothstep(${H(et.rect[3]-9)}, ${H(et.rect[3])}, q.z)) * (1.0 - smoothstep(${H(et.z1-9)}, ${H(et.z1)}, q.y));
            vec3 c = vec3(${H(nt.x)}, ${H(S+22)}, ${H(nt.y)}) - vLampP, away = (c - ray * max(dot(c, ray), 0.0)) / vec3(17.0, 12.0, 17.0);       // liście
            outgoingLight = mix(outgoingLight, lit * vec3(0.42, 0.6, 0.42), (0.16 + 0.5 * grazing) * (1.0 - smoothstep(0.55, 1.1, length(away))));
            for (int i = 0; i < 3; i++) {                       // kule: ostry środek i miękka poświata
              vec3 d = uShine[i].xyz - vLampP; float miss = length(d - ray * dot(d, ray));
              outgoingLight += uShineTint * uShine[i].w * (0.75 * (1.0 - smoothstep(3.0, 5.0, miss)) + 0.16 * (1.0 - smoothstep(4.0, 20.0, miss)));
            }
          }
          #include <opaque_fragment>`)},X.customProgramCacheKey=()=>F+"|gloss",X.needsUpdate=!0};return{patch(X){gt.patch(X),X===Y&&ht(X)},lamps:Object.values(z),setLamp(X,G,F,H=1){let et=z[X],nt=.3+.7*H;Object.assign(et,{on:G,rgb:F,level:et.power*nt}),et.opal.emissive.setRGB(...F.map(ft=>ft/255),fe),et.opal.emissiveIntensity=G?nt:0;let tt=Object.values(z).filter(ft=>ft.on),mt=tt.reduce((ft,j)=>ft+j.level,0),Tt=mt?[0,1,2].map(ft=>tt.reduce((j,Lt)=>j+Lt.rgb[ft]*Lt.level,0)/mt):[0,0,0];gt.set(mt>0,Tt,mt),Mt.value.setRGB(...Tt.map(ft=>ft/255),fe),pt.value.forEach((ft,j)=>{let Lt=z[j===1?"jadalnia_1":"jadalnia_2"];ft.w=Lt.on?Lt.level/Lt.power:0})}}}function $2(i){let t=(n,s,r,o,l=r)=>{i.fillStyle=o,i.beginPath(),i.ellipse(n,s,r,l,0,0,7),i.fill()},e=(n,s,r)=>{for(let o=0;o<6;o++)i.save(),i.translate(n,s),i.rotate(o*Math.PI/3),t(0,-r*.62,r*.26,"#f1efec",r*.42),i.restore()};e(42,40,20),e(214,92,20),e(190,226,17),t(70,84,13,"#f1efec");for(let n=0;n<16;n++){let s=n/16*Math.PI*2;t(126+Math.cos(s)*50,158+Math.sin(s)*42,15,"#f1efec")}t(126,158,54,"#f1efec",46),t(126,144,34,"#eab99b",22),i.fillStyle="#f1efec",i.fillRect(84,112,84,14),t(98,150,7,"#e39a86"),t(154,150,7,"#e39a86"),t(113,140,4,"#1a1a1a"),t(139,140,4,"#1a1a1a"),t(106,168,24,"#fbfaf8",10),t(146,168,24,"#fbfaf8",10),t(126,155,7,"#c4161c"),t(126,180,7,"#c4161c",4)}var Fm=i=>{let t=[0,1,2].map(n=>i.reduce((s,r)=>s+r[n],0)/i.length),e=Math.max(...t);return{rgb:e?t.map(n=>n*255/e):[0,0,0],level:Math.min(1,e/128)}};function Bm({root:i,mat:t,wallHeight:e,ambient:n,floors:s}){let r=51,o=()=>(r=r*16807%2147483647)/2147483647,l=Vn({root:i,mat:t,wallHeight:e,room:"salon"}),{group:a,onWall:c,mat:h,textured:u,add:f,box:p,cyl:d,rod:y,prism:m,paintWalls:g,respond:v,materials:T}=l,[_,E,w]=cn.room,x=h(15789802,{roughness:.3}),S=h(15525852,{roughness:.5}),Y=h(1381914,{roughness:.45}),b=h(12172480,{roughness:.25,metalness:.45}),A=h(4934736,{roughness:1}),B=new ae({color:12574940,transparent:!0,opacity:.3,roughness:.05,depthWrite:!1}),I=(P,M,at=i)=>{let Q=new ve;return Q.userData.tap=[P,M],at.add(Q),Q};g(cn.walls);let N=cn.cabinet,C=_+.8+N.d;{let P=_+.8;p([P,N.y0,C-2,N.y1],N.z0,N.h-1.8,x),p([P,N.y0,C,N.y1],N.h-1.8,N.h,x);let M=[[N.y1,N.y1],...[...N.splits].reverse(),[N.y0,N.y0]];for(let at=0;at<3;at++){let[[Q,$],[ct,_t]]=[M[at],M[at+1]],ot=.35,ut=N.z0,Et=N.h-2.1,kt=new Se([[-(Q-ot),Et],[-($-ot),ut],[-(_t+ot),ut],[-(ct+ot),Et]].map(st=>new Ut(...st)));f(new Fe(kt,{depth:1.8,bevelEnabled:!1}).rotateY(Math.PI/2),x,C-1.9,0,0)}for(let at of[P+4,C-6])for(let Q of[N.y0+5,(N.y0+N.y1)/2,N.y1-5])p([at-1.2,Q-1.2,at+1.2,Q+1.2],.3,N.z0,b);p([P+6,cn.tv.y-42,P+15,cn.tv.y+42],N.h,N.h+6,Y,1);for(let at of cn.speakers)p(at,.3,41,Y,.8)}let D=c(0,_);D.userData.tap=["tv","salon"];let L=cn.tv,U={y0:L.y-L.w/2,y1:L.y+L.w/2,z0:L.z-L.h/2,z1:L.z+L.h/2},R=h(658190,{roughness:.08}),V=new on({toneMapped:!1});p([_+4,L.y-45,_+8,L.y+45],U.z0+12,U.z1-12,Y,0,D),p([_+8,U.y0,_+11,U.y1],U.z0,U.z1,b,.6,D);let K=f(new ke(L.w-1.6,L.h-3).rotateY(Math.PI/2),R,_+11.15,L.z+.7,L.y,D);K.castShadow=!1;let O={margin:78,w:72,h:60},Z=L.w+2*O.margin,k=L.h+2*O.margin,W=new ci(new Uint8Array(O.w*O.h*4),O.w,O.h);W.magFilter=W.minFilter=vn,W.colorSpace=fe;let z=f(new ke(Z,k).rotateY(Math.PI/2),new on({map:W,color:11854047,transparent:!0,blending:ls,depthWrite:!1,toneMapped:!1}),_+.95,L.z,L.y,D);z.castShadow=z.receiveShadow=z.visible=!1,z.raycast=()=>{};let it=P=>{let M=W.image.data,at=[0,0,0],Q=0;for(let $=0;$<O.h;$++)for(let ct=0;ct<O.w;ct++){let _t=(ct+.5)/O.w*Z-O.margin,ot=($+.5)/O.h*k-O.margin,ut=Math.min(L.w,Math.max(0,_t)),Et=Math.min(L.h,Math.max(0,ot)),kt=Math.hypot(_t-ut,ot-Et)/O.margin,st=P(ut/L.w,Et/L.h),yt=Math.max(0,1-kt)**1.5;if(M.set([st[0]*yt,st[1]*yt,st[2]*yt,255],($*O.w+ct)*4),!kt){Q++;for(let vt=0;vt<3;vt++)at[vt]+=st[vt]}}return W.needsUpdate=!0,Fm([at.map($=>$/Q)])},rt=I("aquarium","salon",a),dt=cn.aquarium,gt=new ae({color:7313978,roughness:.8,emissive:8370234,emissiveIntensity:0}),pt=new ae({color:14673642,roughness:.5,emissive:15268863,emissiveIntensity:0}),Mt=Lh(new ke(1,1).rotateY(Math.PI/2),P=>Math.sin(Math.PI*P)**2,{from:-.9,to:1.9,spread:.35,tint:10478312,strength:.75});{let[P,M,at,Q]=dt.rect,$=dt.h,ct=$+dt.tank;p([P,M,at,Q],.3,$-.4,x,0,rt),p([P+.5,M+.5,at-.5,Q-.5],$,$+5,h(1710877,{roughness:1}),0,rt),p([P+.1,M+.3,P+.7,Q-.3],$,ct-.4,Y,0,rt);let _t=30,ot=13,ut=new ei(new ya(1,0).scale(2.3,.5,2.3),gt,_t*ot),Et=new Ne,kt=new li,st=new Vi;for(let Ot=0;Ot<_t;Ot++){let jt=P+3+o()*20,Jt=M+3.5+o()*(Q-M-7),Bt=17+o()*13;for(let Pt=0;Pt<ot;Pt++){st.set(o()*.8-.4,o()*6,o()*.8-.4);let Nt=.7+o()*.6;Et.compose(new lt(jt+o()*2,$+5+Bt*(Pt+1)/ot,Jt+o()*2),kt.setFromEuler(st),new lt(Nt,Nt,Nt)),ut.setMatrixAt(Ot*ot+Pt,Et),ut.setColorAt(Ot*ot+Pt,new re().setHSL(.21+o()*.08,.6,.35+o()*.3))}}ut.castShadow=!1,ut.receiveShadow=!0,rt.add(ut);let yt=p([P,M,at,Q],$,ct,B,0,rt);yt.castShadow=!1;for(let Ot of[P,at])for(let jt of[M,Q])p([Ot-.25,jt-.25,Ot+.25,jt+.25],$,ct,h(9418676,{roughness:.2}),0,rt);p([P+9,M+1,P+21,Q-1],ct+4.4,ct+6.6,Y,.5,rt);let vt=p([P+10,M+2,P+20,Q-2],ct+4,ct+4.4,pt,0,rt);vt.castShadow=!1;for(let Ot of[M+1.5,Q-1.5])p([P+9,Ot-.4,P+21,Ot+.4],ct,ct+5,Y,0,rt);let zt=c(0,_);Mt.mesh.scale.set(1,72,100),Mt.mesh.position.set(_+.95,ct+12,(M+Q)/2),zt.add(Mt.mesh)}{let{rod:[P,M],z:at,panels:Q}=cn.curtains,$=c(1,E),ct=E+11;y([P,at,ct],[M,at,ct],1.2,b,$);for(let ot of[P,M])f(new Me(2.2,16,12),b,ot,at,ct,$);let _t=u(Ve(256,1024,(ot,ut,Et)=>{ot.fillStyle="#6d6762",ot.fillRect(0,0,ut,Et),ot.fillStyle="#f0efed",ot.fillRect(0,Et*.26,ut,Et*.35);for(let kt=0;kt<9;kt++)for(let st=0;st<6;st++){let yt=(st+.5)*ut/6,vt=Et*.283+kt*Et*.038;ot.fillStyle="#4b4844",ot.beginPath(),ot.arc(yt,vt,15,0,7),ot.fill(),ot.fillStyle="rgba(0,0,0,.25)",ot.beginPath(),ot.arc(yt+10,vt+7,15,0,7),ot.fill(),ot.fillStyle="#ffffff",ot.beginPath(),ot.arc(yt+9,vt+4,15,0,7),ot.fill()}for(let kt of[.23,.61])ot.fillStyle="#17171a",ot.fillRect(0,Et*kt,ut,Et*.033),ot.fillStyle="#c9c9cc",ot.fillRect(0,Et*(kt===.23?.228:.643),ut,3)}),{side:we});for(let[ot,ut]of Q){let kt=new ke(ut-ot,at+2,50,1),st=kt.attributes.position;for(let yt=0;yt<st.count;yt++)st.setZ(yt,Math.sin((st.getX(yt)/(ut-ot)+.5)*5*Math.PI*2)*3.8);kt.computeVertexNormals(),f(kt,_t,(ot+ut)/2,(at+4)/2+1,ct,$)}}{let{x0:P,x1:M,y0:at,y1:Q,d:$}=cn.sofa,ct=Q-30,_t=27,ot=[22,45];m([[P+2,at+1],[M-1,at+1],[M-1,Q-4],[M-$+4,Q-4],[M-$+4,at+$-3],[P+2,at+$-3]],7,26,S);for(let[Et,kt]of[[P+14,at+14],[P+14,at+$-16],[M-$+14,Q-16],[M-14,Q-16],[M-14,at+14]])p([Et-6,kt-4,Et+6,kt+4],.3,7,b);p([P+2,at+_t-4,M-$+1,at+$-1],...ot,A,5),p([M-$+1.5,at+_t-4,M-_t+4,at+$-1],...ot,A,5);let ut=(at+$+ct)/2;for(let[Et,kt]of[[at+$-.5,ut-.4],[ut+.4,ct]])p([M-$+2,Et,M-_t+4,kt],...ot,A,5);p([P+2,at,M,at+_t],24,67,A,6),p([M-_t,at+4,M,ct+3],24,67,A,6),p([P+3,at+1,P+78,at+18],60,88,A,6);for(let[Et,kt]of[[ut-74,ut-.4],[ut+.4,ut+74]])p([M-18,Et,M-1,kt],60,88,A,6);p([M-15,at+2,M,ut-75],56,74,A,5),p([P+79,at+1,M-4,at+15],56,74,A,5),p([M-$,ct,M-1,Q],7,56,S,6),p([M-$+6,ct-2,M-2,Q-1],50,64,A,5)}{let P=u(Ve(256,256,ot=>{ot.fillStyle="#17181c",ot.fillRect(0,0,256,256);for(let ut=0;ut<3e3;ut++)ot.fillStyle=ut%2?"rgba(66,68,78,.28)":"rgba(0,0,0,.3)",ot.fillRect(o()*256,o()*256,2,5)}),{roughness:1});d(cn.rug.r,cn.rug.r,2.4,P,cn.rug.x,.4,cn.rug.y);let{x:M,y:at,w:Q,l:$,h:ct}=cn.table;p([M-23,at-32,M+23,at+32],2.9,7,x),p([M-23,at+8,M+23,at+32],7,26,x),p([M-23,at-32,M+23,at+32],26,29,x);for(let ot of[-1,1])d(2.2,2.2,ct-30,b,M,29,at+ot*21);let _t=p([M-Q/2,at-$/2,M+Q/2,at+$/2],ct-1,ct,B);_t.castShadow=!1;for(let ot of[-1,1])p([M-Q/2,at+ot*$/2-.2,M+Q/2,at+ot*$/2+.2],ct-1,ct,h(8368296,{roughness:.2})),p([M+ot*Q/2-.2,at-$/2,M+ot*Q/2+.2,at+$/2],ct-1,ct,h(8368296,{roughness:.2}))}let ht={};{let{y:P,z:M,r:at}=cn.clock,Q=c(0,w),$=at*2+24,ct=512/$,_t=new ae({transparent:!0,depthWrite:!1,roughness:.4,map:Ve(512,512,Et=>{Et.fillStyle="#4a4e55",Et.textAlign="center",Et.textBaseline="middle",["twelve","1","2","three","4","5","six","7","8","nine","10","11"].forEach((kt,st)=>{let yt=st*Math.PI/6,vt=kt.length>2;Et.save(),Et.translate(256+Math.sin(yt)*at*ct,256-Math.cos(yt)*at*ct),(st===0||st===6)&&Et.rotate(-Math.PI/2),Et.font=vt?"700 34px system-ui, sans-serif":`700 ${kt==="7"?66:52}px Georgia, serif`,Et.fillText(kt,0,0),Et.restore()})})}),ot=f(new ke($,$).rotateY(-Math.PI/2),_t,w-1.2,M,P,Q);ot.castShadow=!1;let ut=f(new be(3.6,3.6,1.6,28).rotateZ(Math.PI/2),b,w-1.6,M,P,Q);ut.castShadow=!1;for(let[Et,kt,st,yt]of[["h",20,2.6,2.8],["m",31,1.7,3.4]]){let vt=f(new Le(.4,kt+6,st).translate(0,kt/2-3,0),h(4014150,{roughness:.3,metalness:.3}),w-yt,M,P,Q);vt.castShadow=!1,ht[Et]=vt}}{let{y0:P,y1:M,z0:at,z1:Q}=cn.ac,$=c(0,w),ct=h(16053232,{roughness:.25});p([w-21,P,w-.6,M],at+3,Q,ct,4,$),p([w-16,P+1,w-.6,M-1],at,at+8,ct,3,$),p([w-21.2,P+6,w-18,M-6],at+6.5,at+7.1,h(5593180),0,$),p([w-19,P+7,w-12,M-7],at+1.6,at+2.6,h(14277339),0,$)}let X={};{let P=cn.strip,M=I("lamp","pasek_salon"),at=new ae({color:15132392,roughness:.6,emissive:0}),Q=ct=>{ct.rotation.y=Math.PI/4,ct.castShadow=!1,ct.userData.keep=ct.userData.solid=!0};Q(f(new Le(2,P.h,1),b,P.x-.7,P.h/2+.3,P.y+.7,M)),Q(f(new Le(2.2,P.h,1.4),at,P.x,P.h/2+.3,P.y,M)),f(new Le(20,P.h,20),Ri,P.x-7,P.h/2+.3,P.y+7,M).castShadow=!1;let $=(ct,_t,ot)=>{let ut=e-6,Et=Lh(new ke(ct,ut),kt=>.12/(.12+(kt*ct/55)**2)*(1-kt)**1.2,{to:ut/P.h,spread:.075,tint:_t?14210772:11065558,strength:.95});return ot(Et.mesh,ct,ut),c(_t?0:1,_t?w:E).add(Et.mesh),Et};X.pasek_salon={on:!1,rgb:[255,255,255],power:0,full:P.power,tape:at,glows:[$(68,0,(ct,_t,ot)=>{ct.scale.x=-1,ct.position.set(w-_t/2,ot/2,E+.95)}),$(170,1,(ct,_t,ot)=>{ct.rotation.y=-Math.PI/2,ct.position.set(w-.95,ot/2,E+_t/2)})]}}{let P=I("lamp","pasek_rtv"),M=new ae({color:15132392,roughness:.6,emissive:0}),at=N.y1-N.y0,Q=f(new Le(1.2,at-4,.6).rotateX(Math.PI/2),M,C-5,N.z0-.4,(N.y0+N.y1)/2,P);Q.castShadow=!1,p([C-6,N.y0,C+20,N.y1],.4,N.z0-.5,Ri,0,P).castShadow=!1;let $=N.d+95,ct=45,_t=Lh(new ke($,at+2*ct).rotateX(-Math.PI/2),ot=>{let ut=ot*$-(N.d-5);return ut<0?.55+.45*Math.exp(-((ut/16)**2)):1/(1+(ut/20)**2)*(1-ut/100)},{from:-ct/at,to:1+ct/at,spread:.07,tint:11775142,strength:1});_t.mesh.position.set(_+.8+$/2,.75,(N.y0+N.y1)/2),P.add(_t.mesh),X.pasek_rtv={on:!1,rgb:[255,255,255],power:0,full:cn.under.power,tape:M,glows:[_t]}}let G=cn.lamp,F=new ae({color:16184302,roughness:.4,emissive:0});{let P=I("room","salon"),M=[],at=$=>Math.sin($*Math.PI)*9,Q=e-13;M.push(f(new be(8,8,2.4,36),Y,G.x,e-2,G.y,P));for(let $ of[-3.5,3.5]){let ct=new Xn(Array.from({length:13},(_t,ot)=>{let ut=ot/6-1;return new lt(G.x+ut*48,Q,G.y+at(ut)+$)}));M.push(f(new Pn(ct,40,.8,8),b,0,0,0,P),y([G.x+$,Q,G.y+$*.8],[G.x+$,e-2,G.y+$*.8],.6,b,P))}for(let $ of[-.84,-.28,.28,.84]){let ct=G.x+$*48,_t=G.y+at($);M.push(p([ct-1.5,_t-6,ct+1.5,_t+6],Q-1,Q+1,Y,0,P),d(1.4,1.4,5,b,ct,Q-6,_t,P)),M.push(d(4.4,4.4,17,F,ct,Q-23,_t,P),d(5.6,5.6,19,B,ct,Q-24.5,_t,P))}for(let $ of M)$.castShadow=!1}let H=new ve;H.visible=!1,a.add(H);let et={};{let P=cn.tree,M=I("lamp","choinka",H),at=h(2639930,{roughness:1,side:we,flatShading:!0});d(13,10,22,h(9182244,{roughness:.6}),P.x,.4,P.y,M),d(2.5,3,30,h(5915184),P.x,20,P.y,M);let Q=9,$=26,ct=vt=>P.r*Math.max(.05,1-((vt-$)/(P.h-$))**1.15);for(let vt=0;vt<Q;vt++){let zt=$+(P.h-$)*vt/Q,Ot=ct(zt),jt=44,Jt=new Ts(Ot,30-vt*.9,jt,1,!0),Bt=Jt.attributes.position;for(let Pt=0;Pt<Bt.count;Pt++)if(Bt.getY(Pt)<0){let Nt=Pt%(jt+1)%jt,Wt=(Nt%2?.74:1)*(.9+.1*Math.sin(Nt*2.7+vt));Bt.setXYZ(Pt,Bt.getX(Pt)*Wt,Bt.getY(Pt)+(Nt%2?4:-1.5),Bt.getZ(Pt)*Wt)}Jt.computeVertexNormals(),f(Jt,at,P.x,zt+12,P.y,M).rotation.y=vt*1.3}let _t=(vt,zt,Ot=.93)=>[P.x+Math.cos(zt)*ct(vt)*Ot,vt,P.y+Math.sin(zt)*ct(vt)*Ot],ot=[h(1911902,{roughness:.2,metalness:.3}),h(13225686,{roughness:.2,metalness:.4})];for(let vt=0;vt<34;vt++){let zt=$+6+(P.h-$-24)*vt/34,[Ot,jt,Jt]=_t(zt,vt*2.4);f(new Me(3,14,10),ot[vt%2],Ot,jt,Jt,M)}for(let[vt,zt,Ot,jt]of[[5,0,1.7,h(11450831,{roughness:.4,metalness:.3})]]){let Jt=Array.from({length:90},(Bt,Pt)=>new lt(..._t($+8+(P.h-$-20)*Pt/89,zt+Pt/89*vt*6.283,.95)));f(new Pn(new Xn(Jt),260,Ot,6),jt,0,0,0,M)}let ut=130,Et=[3101439,15266047].map(vt=>{let zt=new ei(new Me(1.25,8,6),new on({color:vt,toneMapped:!1}),ut/2);return zt.visible=!1,M.add(zt),zt}),kt=new Ne;for(let vt=0;vt<ut;vt++)Et[vt%2].setMatrixAt(vt>>1,kt.makeTranslation(..._t($+4+(P.h-$-12)*vt/ut,vt*2.39996,.99)));d(.2,1.6,12,ot[1],P.x,P.h,P.y,M);let st=Ve(32,32,vt=>{let zt=vt.createRadialGradient(16,16,0,16,16,16);zt.addColorStop(0,"rgba(255,255,255,.85)"),zt.addColorStop(.3,"rgba(255,255,255,.3)"),zt.addColorStop(1,"rgba(255,255,255,0)"),vt.fillStyle=zt,vt.fillRect(0,0,32,32)}),yt=[4877567,13622527].map((vt,zt)=>{let Ot=Array.from({length:ut/2},(Bt,Pt)=>Pt*2+zt).flatMap(Bt=>_t($+4+(P.h-$-12)*Bt/ut,Bt*2.39996,1.03)),jt=new Oe;jt.setAttribute("position",new ce(Ot,3));let Jt=new pr(jt,new Gs({map:st,color:vt,size:24,transparent:!0,depthWrite:!1,blending:ls,toneMapped:!1}));return Jt.visible=!1,Jt.raycast=()=>{},M.add(Jt),Jt});et.choinka=vt=>{[...Et,...yt].forEach(zt=>{zt.visible=vt}),Ft("choinka",vt&&[[.2,.32,1.25],[.42,.57,1.25],[.37,.52,1.25]])}}{let P=I("lamp","domki",H),M=h(15987697,{roughness:.9}),at=new ae({color:8018490,emissive:16754240,emissiveIntensity:0}),Q=(Pt,Nt,Wt,$t,de,Kt)=>{let Qe=N.h+3;p([Pt-$t/2,Nt-Wt/2,Pt+$t/2,Nt+Wt/2],Qe,Qe+de,Kt,0,P);let xn=new Se([[-Wt/2-1,0],[Wt/2+1,0],[0,Wt*.55]].map(Ci=>new Ut(...Ci)));f(new Fe(xn,{depth:$t+2,bevelEnabled:!1}).rotateY(Math.PI/2),M,Pt-$t/2-1,Qe+de,Nt,P);for(let Ci of Wt>8?[-.25,.25]:[0]){let ri=p([Pt+$t/2,Nt+Ci*Wt-1,Pt+$t/2+.3,Nt+Ci*Wt+1],Qe+de*.3,Qe+de*.75,at,0,P);ri.castShadow=!1}},$=_+25,ct=h(11028538),_t=h(14203274);for(let Pt of[N.y1-36,N.y0+18])p([$-10,Pt-12,$+10,Pt+12],N.h,N.h+3,M,1.2,P);Q($-1,N.y1-36,15,11,8,ct),Q($-4,N.y0+12,9,8,7,_t),Q($+1,N.y0+21,8,8,6,ct),d(.3,2,12,ct,$-4,N.h+3,N.y0+20,P);for(let[Pt,Nt]of[[$+6,N.y1-27],[$-5,N.y1-46],[$+6,N.y0+9]])d(.1,2.6,9,h(3955272),Pt,N.h+3,Nt,P);et.domki=Pt=>{at.emissiveIntensity=Pt?1.4:0,Ft("domki",Pt&&[[1,.42,.1],[1,.42,.1]])};let ot=h(12098140,{roughness:.45,metalness:.35}),ut=h(15326388,{roughness:.5}),Et=h(14605014,{roughness:1}),kt=h(4874568,{roughness:1}),st=new Se(Array.from({length:72},(Pt,Nt)=>{let Wt=Nt/72*Math.PI*2,$t=Nt%6===0&&Math.abs(Math.cos(Wt))<.9?.6:1;return new Ut(Math.cos(Wt)*19*$t,Math.sin(Wt)*10.5*$t)}));f(new Fe(st,{depth:.3,bevelEnabled:!1}).rotateX(-Math.PI/2).rotateY(Math.PI/2),ot,$+5,N.h+.1,187,H);for(let[Pt,Nt]of[[210,1],[163,-1]]){f(new Me(1,20,16).scale(4.6,5.6,5),Et,$,N.h+5.4,Pt,H),f(new Me(1.1,12,10),h(14855574),$+4.6,N.h+8.4,Pt,H);for(let de of[-3,3])f(new Me(1.9,14,12),M,$+6,N.h+1.9,Pt+de,H);let Wt=new Ts(4.9,20,20,8,!0),$t=Wt.attributes.position;for(let de=0;de<$t.count;de++){let Kt=($t.getY(de)+10)/20;$t.setZ(de,$t.getZ(de)+Nt*Kt*Kt*1.6)}Wt.computeVertexNormals(),f(Wt,M,$,N.h+18.5,Pt,H)}for(let[Pt,Nt,Wt]of[[195.5,9,9.5],[177,8.5,9]]){let $t=$+4,de=N.h+.4;p([$t-Nt/2,Pt-Nt/2,$t+Nt/2,Pt+Nt/2],de,de+Wt,ot,.4,H),p([$t-Nt/2-.15,Pt-.8,$t+Nt/2+.15,Pt+.8],de,de+Wt+.15,ut,0,H),p([$t-.8,Pt-Nt/2-.15,$t+.8,Pt+Nt/2+.15],de,de+Wt+.15,ut,0,H);for(let Kt of[-1,1])f(new ln(1.5,.4,8,18).rotateX(Kt*.7),ut,$t,de+Wt+1.4,Pt+Kt*1.4,H).rotation.y=Math.PI/2;for(let Kt=0;Kt<9;Kt++)f(new Ts(.9,8,6).translate(0,4,0),kt,$t-3,de+Wt-.5,Pt,H).rotation.set((Kt-4)*.36,0,.25+Kt%3*.2)}for(let[Pt,Nt,Wt,$t]of[[1062,62,11542058,8198176],[1070,80,12172482,9277332]]){let de=h(Wt,{roughness:1});for(let Kt of[-4,4])d(1.6,1.8,44,h($t),Pt+Kt,.4,Nt,H);f(new Me(1,18,14).scale(9,13,8),h(6974064),Pt,54,Nt,H),f(new Me(6.5,16,12),M,Pt,66,Nt+3,H),d(.6,7.5,46,de,Pt,70,Nt,H)}let yt=h(11102015,{roughness:1}),vt=h(14997702,{roughness:1}),zt=h(10194822,{roughness:1}),Ot=h(6175270,{roughness:1}),jt=h(1513242,{roughness:.4}),Jt=(Pt,Nt,Wt,$t,de,[Kt,Qe,xn]=[1,1,1])=>f(new Me(Pt,20,14).scale(Kt,Qe,xn),Nt,Wt,$t,de,H);cn.moose.forEach(([Pt,Nt],Wt)=>{let $t=62-Wt*5,de=Wt?1:-1;for(let Kt of[-3.4,3.4])y([Pt+Kt,2,Nt],[Pt+Kt,$t,Nt],1.3,yt,H),Jt(2.6,jt,Pt+Kt,2.2,Nt+1.4,[1,.8,1.5]);Jt(8,Wt?vt:yt,Pt,$t+3,Nt,[1,.7,.85]);for(let Kt=0;Kt<4;Kt++)Jt(8.6-Kt*.7,vt,Pt,$t+7+Kt*4.6,Nt,[1,.42,.85]);for(let Kt of[-1,1])y([Pt+Kt*7,$t+20,Nt],[Pt+Kt*11.5,$t+8,Nt+3],2.4,vt,H),Jt(2.4,yt,Pt+Kt*11.8,$t+6.4,Nt+3.2);for(let Kt of[0,1,2])Jt(.8,jt,Pt,$t+8.4+Kt*4.6,Nt+7.2-Kt*.5);Jt(6,yt,Pt,$t+28,Nt+1,[.95,1.1,.95]),Jt(5.4,yt,Pt,$t+25,Nt+6,[1.15,.8,1]);for(let Kt of[-1,1])Jt(1.4,M,Pt+Kt*2.3,$t+31,Nt+5.8),Jt(.7,jt,Pt+Kt*2.3,$t+31,Nt+7),y([Pt+Kt*5,$t+31,Nt],[Pt+Kt*11,$t+35,Nt],1,Ot,H),y([Pt+Kt*8.5,$t+33.4,Nt],[Pt+Kt*9.4,$t+39,Nt],.9,Ot,H);for(let Kt=0;Kt<7;Kt++)d(5.2-Kt*.68,5.6-Kt*.68,3.4,Kt%2?zt:vt,Pt+de*Kt*Kt*.16,$t+32.5+Kt*3.2,Nt,H);Jt(2.7,vt,Pt+de*7.5,$t+56,Nt)});{let{x:Pt,y:Nt,w:Wt,h:$t}=cn.gift,de=h(11866655,{roughness:.45}),Kt=Wt/2;p([Pt-Kt,Nt-Kt,Pt+Kt,Nt+Kt],.4,$t,M,.3,H),p([Pt-1.4,Nt-Kt-.2,Pt+1.4,Nt+Kt+.2],.5,$t+.25,de,0,H),p([Pt-Kt-.2,Nt-1.4,Pt+Kt+.2,Nt+1.4],.5,$t+.25,de,0,H);for(let Qe of[-1,1])f(new ln(3,1,8,20).scale(1.3,.8,1.4),de,Pt+Qe*4,$t+2.4,Nt,H).rotation.z=Qe*.35}{let{x:Pt,y:Nt,r:Wt}=cn.bauble,$t=h(12753466,{roughness:.3,metalness:.5}),de=h(12728870,{roughness:.8}),Kt=h(10246708,{roughness:.8}),Qe=h(15124900,{roughness:.8}),xn=Jt(Wt,new ae({color:15266552,transparent:!0,opacity:.17,roughness:.04,depthWrite:!1}),Pt,Wt+.6,Nt);xn.castShadow=!1;let Ci=f(new Me(Wt,40,28),new gi({transparent:!0,depthWrite:!1,clipping:!0,vertexShader:`#include <clipping_planes_pars_vertex>
varying vec3 n, v; void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-mvPosition.xyz); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`#include <clipping_planes_pars_fragment>
varying vec3 n, v; void main(){
#include <clipping_planes_fragment>
float k = pow(1. - abs(dot(normalize(n), normalize(v))), 3.); gl_FragColor = vec4(.82, .9, .96, k * .55); }`}),Pt,Wt+.6,Nt,H);Ci.castShadow=!1,d(5.4,5.8,7,$t,Pt,Wt*2-.6,Nt,H),f(new ln(2.4,.5,8,20),$t,Pt,Wt*2+8,Nt,H),d(12,13,1.6,M,Pt,2.6,Nt,H),Jt(8.6,de,Pt,14,Nt,[1,1.25,.9]),Jt(7.2,Kt,Pt,29,Nt,[1,1.2,.95]),Jt(4.6,Qe,Pt,26.4,Nt+4.4,[1.1,.9,.8]),Jt(2,de,Pt,28.6,Nt+8),Jt(2.6,Qe,Pt,33.6,Nt+5,[.8,1.5,.7]);for(let ri of[-1,1])Jt(.9,jt,Pt+ri*2.8,31.6,Nt+6.1),Jt(2.4,Kt,Pt+ri*7.4,34.5,Nt,[1.3,.7,.5]),y([Pt+ri*3,36,Nt],[Pt+ri*6,43,Nt],.8,Ot,H),y([Pt+ri*4.6,39.6,Nt],[Pt+ri*8,41,Nt],.7,Ot,H);Jt(3,h(5012026,{roughness:.9}),Pt,13,Nt+7,[1.3,.6,.5])}let Bt=c(1,E);H.add(Bt);for(let[Pt,Nt,Wt]of[[1022,178,15921646],[1150,182,11739180]]){let $t=new Se(Array.from({length:14},(de,Kt)=>{let Qe=Kt*Math.PI/7,xn=Kt%2?9:27;return new Ut(Math.sin(Qe)*xn,Math.cos(Qe)*xn)}));f(new Fe($t,{depth:1,bevelEnabled:!0,bevelThickness:3.5,bevelSize:.1,bevelOffset:-4,bevelSegments:1}),h(Wt,{roughness:.9,flatShading:!0}),Pt,Nt,E+20,Bt),y([Pt,Nt+24,E+20.5],[Pt,228,E+20.5],.2,M,Bt)}}let nt=Om({root:i,kit:l,season:H,wallHeight:e}),tt=Nm({root:i,kit:l,season:H,wallHeight:e}),mt=cn.tree,Tt=cn.strip,ft=P=>(P+.5)/4,j={pasek_salon:[0,1,2,3].map(P=>({at:[Tt.x-14,Tt.y+14,Tt.h*ft(P)],reach:60})),pasek_rtv:[0,1,2,3].map(P=>({at:[C+4,N.y1-(N.y1-N.y0)*ft(P),7],reach:45})),choinka:[45,90,135].map(P=>({at:[mt.x,mt.y,P],reach:75})),domki:[N.y1-36,N.y0+18].map(P=>({at:[_+38,P,N.h+9],reach:22}))},Lt=Rm(i,Object.values(j).flat(),_-1);for(let P of new Set([...T(),...s]))Lt.patch(P),nt.patch(P),tt.patch(P);function Ft(P,M){let at=Object.keys(j),Q=at.slice(0,at.indexOf(P)).reduce(($,ct)=>$+j[ct].length,0);Lt.set(Q,j[P].map(($,ct)=>M?M[ct]:[0,0,0]))}let qt={bulb:Gn(i,G.x,G.z,G.y),on:!1,rgb:[255,255,255],power:0},Gt={on:!1,rgb:[255,255,255],power:0},ee=()=>{let P=[qt,...Object.values(X),Gt,...[...nt.lamps,...tt.lamps].map(M=>({...M,power:M.level*8}))];v(qt.on?n.eye("salon",qt.power*G.adapt):1,Oi(P,.004),s)},Qt=(P,M)=>{let at=X[P];at.on=!!M,Ft(P,M&&Pf(M,4,0,1,.14).map(Q=>Q.map($=>$*.9)));for(let Q of at.glows)Q.show(M);if(M){let{rgb:Q,level:$}=Fm(M);Object.assign(at,{rgb:Q,power:at.full*$}),at.tape.emissive.setRGB(...Q.map(ct=>ct/255),fe),at.tape.emissiveIntensity=$}else at.tape.emissiveIntensity=0;ee()},he;return{refreshShadows:qt.bulb.refresh,adapt:ee,setCeiling(P,M,at=1){Object.assign(qt,{on:P,rgb:M,power:G.power*(.3+.7*at)}),qt.bulb.set(P,M,qt.power),F.emissive.setRGB(...M.map(Q=>Q/255),fe),F.emissiveIntensity=P?.4+.6*at:0,ee()},setLamp(P,M,at,Q=1){Um.includes(P)?(nt.setLamp(P,M,at,Q),ee()):Dm.includes(P)?(tt.setLamp(P,M,at,Q),ee()):et[P]?et[P](M):Qt(P,M?Array(24).fill((at??[255,255,255]).map($=>$*(.35+.65*Q))):null)},setLeds(P,M){Qt(P,M)},setTv(P,M){let at=JSON.stringify([P,M]);if(at===he)return;he=at,V.map?.dispose();let Q=P===null?null:Pm(P);if(Q){let $=new Nn(Q);$.colorSpace=fe,$.anisotropy=8,V.map||(V.needsUpdate=!0),V.map=$}if(K.material=Q?V:R,Gt.on=z.visible=!!(Q&&M),Gt.on){let $=document.createElement("canvas");$.width=16,$.height=9,$.getContext("2d").drawImage(Q,0,0,16,9);let ct=document.createElement("canvas");ct.width=96,ct.height=54;let _t=ct.getContext("2d");_t.drawImage($,0,0,96,54);let ot=_t.getImageData(0,0,96,54).data,ut=Array.isArray(M)&&M,{rgb:Et,level:kt}=it((st,yt)=>{if(ut)return ut;let vt=(Math.min(53,Math.floor((1-yt)*54))*96+Math.min(95,Math.floor(st*96)))*4,zt=[ot[vt],ot[vt+1],ot[vt+2]];return zt.map(Ot=>Ot*Math.min(2.2,200/Math.max(80,...zt)))});Object.assign(Gt,{rgb:Et,power:5*kt})}ee()},setAquarium(P,M=1){let at=P?.35+.65*M:0;pt.emissiveIntensity=at,gt.emissiveIntensity=.7*at,Mt.show(P?Array(8).fill([190,235,240].map(Q=>Q*at)):null)},setSeason(P){return H.visible===P?!1:(H.visible=P,qt.bulb.refresh(),!0)},setTime(P,M){let at=P%12+M/60;ht.m.rotation.x=M*Math.PI/30,ht.h.rotation.x=at*Math.PI/6}}}var zm=[7,14,21].flatMap(i=>Array.from({length:8},(t,e)=>[Math.cos(e*Math.PI/4)*i,Math.sin(e*Math.PI/4)*i])),km=i=>!!i&&["lamp","room","outdoor"].includes(i[0]),Ya=i=>{for(;i;i=i.parent)if(i.userData.tap)return i.userData.tap;return null},Hm=(i=400,t=40)=>{let e=null;return(n,s,r)=>{let o=!!e&&n!==void 0&&r-e[2]<=i&&Math.hypot(n-e[0],s-e[1])<=t;return e=o||n===void 0?null:[n,s,r],o}};var Gm=[[5.5,0],[6,5],[8.1,11.2],[11.9,16.6],[16.6,19.8],[21.6,21.4]],Z2=[[6.5,0],[7,4.8],[9,10.4],[12.7,15.5],[17.1,18.7],[21.8,20.3]],j2=[[21.3,22.1],[19.6,22.1],[16.6,21.3],[11.9,18.9],[7.3,14.6],[5,11.6],[3.1,10.7],[0,10.5]],Lf={w:8,d:21.8,h:22.1};function Vm(i,t){let e=new ae({color:3554624,roughness:.55}),n=a=>new Rs(a.map(c=>new Ut(...c))).getPoints(28),s=(a,c)=>new Fe(new Se([...a,...c]),{depth:Lf.w,bevelEnabled:!1}).translate(0,0,-Lf.w/2),r=s([new Ut(0,0),...n(Gm)],n(j2)),o=s(n(Gm),n(Z2).reverse()),l={};for(let{id:a,x:c,y:h,dir:u,top:f}of ji){l[a]??=new ae({color:15330542,roughness:.35,emissive:0});let p=new ve;p.position.set(c,f-Lf.h,h),p.rotation.y=-u*Math.PI/2,p.userData.tap=["outdoor",a];for(let[d,y]of[[r,e],[o,l[a]]]){let m=new Ge(d,y);m.castShadow=m.receiveShadow=!0,p.add(m)}i.add(p)}return{set(a,c,h=[255,226,186],u=1){let f=l[a];if(!f)return;let p=new re().setRGB(...h.map(y=>y/255),fe),d=c?.4+.6*u:0;f.emissive.copy(p),f.emissiveIntensity=d,ji.forEach((y,m)=>{y.id===a&&t.uniforms.uSconceCol.value[m].copy(p).multiplyScalar(d*70)})}}}var er=i=>i*Math.PI/180,Dh=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function Xm(i,t,e=0){let n=er(i-e),s=er(t);return[Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)]}var K2={sunny:0,"clear-night":0,windy:.2,partlycloudy:.45,"windy-variant":.6},J2=["rainy","pouring","lightning","lightning-rainy","hail","snowy-rainy","fog"];function qm(i){if(!i||["unavailable","unknown"].includes(i.state))return{clouds:0,wet:!1};let t=i.attributes?.cloud_coverage;return{clouds:typeof t=="number"?t/100:K2[i.state]??1,wet:J2.includes(i.state)}}function Ym(i,{clouds:t=0,wet:e=!1}={}){let n=Dh(-6,10,i);return{dusk:n,day:n*(e?.78:.95-.08*t),direct:Dh(-.6,7,i)*(1-Dh(.3,.95,t)),warm:1-Dh(1,22,i),clouds:t}}var si=8,nr=16,Ln=Math.ceil((Ce.w+2*nr)/si),Ki=Math.ceil((Ce.d+2*nr)/si),Q2=380,Df=([i,t,e,n],s,r)=>s>=i&&s<e&&r>=t&&r<n,tb=wr.map(i=>Er.find(({hinge:[t,e]})=>t>=i[0]&&t<=i[2]&&e>=i[1]&&e<=i[3])?.id??tr.id),eb=0,$m=1,Nh=2,Zm=3,jm=4,nb=(()=>{let i=new Uint8Array(Ln*Ki),t=new Uint8Array(Ln*Ki),e=new Uint8Array(Ln*Ki);for(let n=0;n<Ki;n++)for(let s=0;s<Ln;s++){let r=(s+.5)*si-nr,o=(n+.5)*si-nr,l=s+Ln*n,a=(u,f)=>u<0||f<0||u>Ce.w||f>Ce.d||u>Rn.x0&&u<Rn.x1&&f>Rn.y;if(a(r,o)){i[l]=Nh;continue}e[l]=[[-16,0],[16,0],[0,-16],[0,16]].some(([u,f])=>a(r+u,o+f))?1:0;let c=wr.findIndex(u=>Df(u,r,o)),h=$n.findIndex(u=>Df(u.rect,r,o));c>=0?(i[l]=jm,t[l]=c):h>=0?(i[l]=Zm,t[l]=h):i[l]=[...Eh,Ha].some(u=>Df(u,r,o))?eb:$m}return{kind:i,ref:t,skin:e}})(),Wm=null;function Km(i={},t={}){let{kind:e,ref:n,skin:s}=nb,r=Ln*Ki,o=Wm??new Float32Array(r),l=new Float32Array(r),a=new Float32Array(r),c=(si/Q2)**2;for(let d=0;d<r;d++)if(e[d]===$m)l[d]=1;else if(e[d]===Zm){let y=$n[n[d]];l[d]=1,a[d]=.5*(1-(i[y.id]??0))*(y.z1-y.z0)/230}else if(e[d]===jm){let y=tb[n[d]],m=t[y]??0;l[d]=m,y==="wejsciowe"&&(a[d]=.5*m)}let h=[];for(let d=0;d<r;d++)l[d]>0&&h.push(d);for(let d=0;d<500;d++){let y=0;for(let m of h){let g=l[m],v=Math.min(g,l[m-1]),T=Math.min(g,l[m+1]),_=Math.min(g,l[m-Ln]),E=Math.min(g,l[m+Ln]),w=a[m]+v*o[m-1]+T*o[m+1]+_*o[m-Ln]+E*o[m+Ln],x=a[m]+c+v+T+_+E,S=1.965*(w/x-o[m]);o[m]+=S,S>y?y=S:-S>y&&(y=-S)}if(y<2e-5)break}for(let d=0;d<r;d++)l[d]||(o[d]=0);Wm=o;let u=new Float32Array(r),f=new Float32Array(r),p=new Uint8Array(r);for(let d=0;d<r;d++)(e[d]===Nh||s[d])&&(f[d]=1),l[d]>0&&(u[d]=Math.min(1,Math.max(0,o[d])**.75*1.12),p[d]=1),e[d]===Nh&&(u[d]=1);for(let d=0;d<4;d++){let y=[];for(let m=1;m<Ki-1;m++)for(let g=1;g<Ln-1;g++){let v=g+Ln*m;if(p[v]||e[v]===Nh)continue;let T=[v-1,v+1,v-Ln,v+Ln].filter(_=>p[_]);T.length&&y.push([v,T.reduce((_,E)=>_+u[E],0)/T.length])}for(let[m,g]of y)u[m]=g,p[m]=1}return{level:u,open:f}}function Jm({level:i},[t,e,n,s]){let r=0,o=0;for(let l=e+si;l<s-si;l+=si)for(let a=t+si;a<n-si;a+=si)r+=i[Math.floor((a+nr)/si)+Ln*Math.floor((l+nr)/si)],o++;return r/o}function Qm(i,t,e){let n=i.getTime()/864e5-10957.5,s=n/36525,r=(280.46646+36000.76983*s)%360,o=er(357.52911+35999.05029*s),l=(1.914602-.004817*s)*Math.sin(o)+.019993*Math.sin(2*o)+289e-6*Math.sin(3*o),a=er(r+l-.00569),c=er(23.439291-.0130042*s),h=Math.asin(Math.sin(c)*Math.sin(a)),u=Math.atan2(Math.cos(c)*Math.sin(a),Math.cos(a)),f=er((280.46061837+360.98564736629*n+e)%360)-u,p=er(t),d=Math.asin(Math.sin(p)*Math.sin(h)+Math.cos(p)*Math.cos(h)*Math.cos(f))/Math.PI*180,y=Math.atan2(-Math.sin(f)*Math.cos(h),Math.sin(h)*Math.cos(p)-Math.cos(h)*Math.cos(f)*Math.sin(p))/Math.PI*180,m=d>-1?1.02/Math.tan(er(d+10.3/(d+5.11)))/60:0;return{azimuth:(y+360)%360,elevation:d+m}}function t0(i,t){i.updateWorldMatrix(!0,!1);let e=new Uint8Array(Ln*Ki*4),n=new ci(e,Ln,Ki);n.magFilter=n.minFilter=vn;let s={uDayMap:{value:n},uDayInv:{value:i.matrixWorld.clone().invert()},uDayIn:{value:new re},uDark:{value:new re},uDayOut:{value:new re}},r=f=>f.toFixed(1),o=new WeakSet,l=Pe.lights_fragment_begin,a="irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );",c="getDirectionalLightInfo( directionalLight, directLight );";if(!l.includes(a)||!l.includes(c))throw new Error("Inna wersja three: lights_fragment_begin");let h=`vec3 dayN = mat3(uDayInv) * inverseTransformDirection(normal, viewMatrix);
    vec2 dayAt = texture2D(uDayMap, (vDay.xz + dayN.xz * 4.0 + ${r(nr)}) / vec2(${r(Ln*si)}, ${r(Ki*si)})).rg;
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
uniform mat4 uDayInv; uniform sampler2D uDayMap; uniform vec3 uDayIn, uDark, uDayOut; varying vec3 vDay;`).replace("#include <lights_fragment_begin>",h)},f.customProgramCacheKey=()=>d+"|day",f.needsUpdate=!0};return{uniforms:s,cover(f){f.traverse(p=>{for(let d of[p.material].flat())d&&u(d)})},fill({level:f,open:p}){for(let d=0;d<Ln*Ki;d++)e[d*4]=f[d]*255,e[d*4+1]=p[d]*255,e[d*4+3]=255;n.needsUpdate=!0}}}function e0(i,t){let e=19,n=()=>(e=e*16807%2147483647)/2147483647,s=6,r=Ve(2048,s*96,(p,d,y)=>{let m=y/s;for(let g=0;g<s;g++){p.save(),p.beginPath(),p.rect(0,g*m,d,m),p.clip(),p.fillStyle=["#8c664b","#85604a","#916b4e","#7f5b44","#8a644c","#947052"][g],p.fillRect(0,g*m,d,m);for(let v=0;v<90;v++){let T=n()*d,_=(g+n())*m,E=d*(.08+n()*.3),w=n()*10-5;p.globalAlpha=.12+n()*.3,p.strokeStyle=n()<.62?"#4d3427":"#b18c70",p.lineWidth=.8+n()*(v%9?1.6:5),p.beginPath(),p.moveTo(T,_),p.bezierCurveTo(T+E*.3,_+w,T+E*.7,_-w,T+E,_),p.stroke()}p.restore()}});r.wrapS=Tn;let o=t.apply(new ae({map:r,roughness:.75})),[l,a]=Wa.x,c=(p,d,y,m,g,v,T=.4)=>{let _=m-p,E=g-d,w=v-y,x=new ps(_,w,E,3,T),{position:S,uv:Y}=x.attributes,b=Math.floor(n()*s),A=n(),B=_>E,I=Math.max(B?E:_,w);for(let N=0;N<S.count;N++){let C=B?S.getX(N):S.getZ(N),D=(Math.max(B?E:_,w)===w?S.getY(N):B?S.getZ(N):S.getX(N))/I+.5;Y.setXY(N,C/330+A,(b+.04+D*.92)/s)}i(x,o).position.set((p+m)/2,(y+v)/2,(d+g)/2)};for(let[p,d,y,m,g]of Wa.levels){let v=(d-p)/g;for(let _=0;_<g;_++){let E=_===g-1;c(l,p+_*v+.25,y-(E?3.4:2.4),a,p+(_+1)*v-.25+(E?1.2:0),y,E?1.6:.4)}c(l,d-2,m,a,d-.4,y-3);let T=Math.max(p,Ce.d);for(let _ of[l-.6,a-1])c(_,T,m,_+1.6,d-.4,y-2.6)}let h=Rn.y,u=Wa.levels[0][2],f=u+Wa.skirting;for(let[p,d]of[[l,698],[798.5,a]])c(p,h,u,d,h+1.8,f);c(l,h+1.8,u,l+1.8,Ce.d,f),c(a-1.8,h+1.8,u,a,Ce.d,f)}function n0(i,t){let e=41,n=()=>(e=e*16807%2147483647)/2147483647,s=4,[r,o]=Yn.x,l=o-r,a=Ve(1024,s*256,(m,g)=>{for(let v=0;v<s;v++){let T=v*256;m.fillStyle=["#8f5a49","#895546","#94604e","#8c5848"][v],m.fillRect(0,T,g,256);for(let _=0;_<260;_++)m.globalAlpha=.05+n()*.12,m.fillStyle=n()<.5?"#5d372c":"#b98672",m.fillRect(n()*g,T+n()*256,30+n()*160,1+n()*2);m.globalAlpha=1;for(let _=0;_<17;_++){let E=T+11+_*6.3;m.fillStyle="#4a2a21",m.fillRect(0,E,g,2.6),m.fillStyle="rgba(214,166,146,.35)",m.fillRect(0,E+2.6,g,.9)}m.fillStyle="#24130e",m.fillRect(0,T,g,10),m.fillRect(0,T+118,g,12)}});a.wrapS=Tn,a.anisotropy=16;let c=t.apply(new ae({map:a,roughness:.8})),h=t.apply(new ae({color:1907224,roughness:1})),u=[],f=(m,g,v,T,_,E,w=.3)=>{let x=T-m,S=_-g,Y=E-v,b=new ps(x,Y,S,2,w),{position:A,normal:B,uv:I}=b.attributes,N=Math.floor(n()*s),C=n();for(let D=0;D<A.count;D++){let L=S>5&&x>5,R=(L?B.getY(D)>.9:Math.abs(B.getY(D))<.5)?.02+(L?A.getZ(D)/S+.5:A.getY(D)/Y+.5)*.46:.6+(A.getY(D)/Y+.5)*.3;I.setXY(D,(x>S?A.getX(D):A.getZ(D))/200+C,1-(N+R)/s)}u.push(b.translate((m+T)/2,(v+E)/2,(g+_)/2))};Af.forEach(([m,g])=>f(r,m,Yn.top-Yn.thick,o,g,Yn.top));let p=Af.at(-1)[0],d=Yn.gap,y=Yn.thick;f(r-d-y,p-d-y,Qs,o+d+y,p-d,Yn.top);for(let m of[r-d-y,o+d])f(m,p-d,Qs,m+y,-.2,Yn.top);i(ms(u),c),i(new Le(l+2*d,1,d-p),h).position.set((r+o)/2,Yn.top-y-3,(p-d)/2)}function i0(i,t){let e=[...i,...t],n=(d,y)=>[...new Set(e.flatMap(m=>[m[d],m[y]]))].sort((m,g)=>m-g),s=n("x0","x1"),r=n("y0","y1"),o=n("z0","z1"),l=s.length-1,a=r.length-1,c=o.length-1,h=new Array(l*a*c).fill(null),u=(d,y,m)=>d<0||y<0||m<0||d>=l||y>=a||m>=c?null:h[d+l*(y+a*m)],f=(d,y)=>{let m=s.indexOf(d.x0),g=s.indexOf(d.x1),v=r.indexOf(d.y0),T=r.indexOf(d.y1),_=o.indexOf(d.z0),E=o.indexOf(d.z1);for(let w=_;w<E;w++)for(let x=v;x<T;x++)for(let S=m;S<g;S++)h[S+l*(x+a*w)]=y};i.forEach(d=>f(d,d.tag)),t.forEach(d=>f(d,null));let p=[];for(let d=0;d<c;d++)for(let y=0;y<a;y++)for(let m=0;m<l;m++){let g=u(m,y,d);if(g===null)continue;let[v,T,_,E,w,x]=[s[m],s[m+1],r[y],r[y+1],o[d],o[d+1]],S=(Y,b)=>{u(m+Y[0],y+Y[1],d+Y[2])===null&&p.push({tag:g,dir:Y,pts:b})};S([1,0,0],[[T,_,w],[T,E,w],[T,E,x],[T,_,x]]),S([-1,0,0],[[v,E,w],[v,_,w],[v,_,x],[v,E,x]]),S([0,1,0],[[T,E,w],[v,E,w],[v,E,x],[T,E,x]]),S([0,-1,0],[[v,_,w],[T,_,w],[T,_,x],[v,_,x]]),S([0,0,1],[[v,_,x],[T,_,x],[T,E,x],[v,E,x]]),S([0,0,-1],[[v,E,w],[T,E,w],[T,_,w],[v,_,w]])}return p}var $a=([i,t,e,n],s,r,o)=>({x0:i,y0:t,x1:e,y1:n,z0:s,z1:r,tag:o});function Nf(i){let t=[[0,0,1316,862],[0,862,383.5,Ce.d],[383.5,862,932.5,894],[932.5,862,1316,Ce.d]],e=[...fm.map(([s,r,o,l,a])=>$a([s,r,o,l],Qs,a,"deck")),...t.map(s=>$a(s,Qs,0,"wall")),...Eh.map(s=>$a(s,0,i,"wall"))],n=[...wr.map(s=>$a(s,0,gn,null)),...$n.map(s=>$a(s.rect,s.z0,s.z1,null))];return i0(e,n)}var{over:zn,soffit:fi}=ui,jn=Ce.w,kn=Ce.d,Co=[...Tr,...dm],Uh=Co.length,s0=([i,t,e])=>new re().setRGB(i/255,t/255,e/255,fe);function r0(i){i.updateWorldMatrix(!0,!1);let t={uOutside:{value:0},uPlanInv:{value:i.matrixWorld.clone().invert()},uLampPos:{value:Co.map(n=>new lt(n.x,fi,n.y))},uLampCol:{value:Co.map(()=>new re(0,0,0))},uIcicles:{value:0},uSconcePos:{value:ji.map(n=>new lt(n.x,n.top-7.5,n.y+n.dir*16))},uSconceCol:{value:ji.map(()=>new re(0,0,0))}};return{uniforms:t,apply:n=>(n.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uPlanInv; varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <project_vertex>",`#include <project_vertex>
          mat4 toPlan = uPlanInv * modelMatrix;
          vPlan = (toPlan * vec4(transformed, 1.0)).xyz; vPlanN = mat3(toPlan) * objectNormal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uOutside, uIcicles; uniform vec3 uLampPos[${Uh}]; uniform vec3 uLampCol[${Uh}];
          uniform vec3 uSconcePos[${ji.length}]; uniform vec3 uSconceCol[${ji.length}];
          varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          bool inRecess = vPlan.x > ${(Rn.x0-1).toFixed(1)} && vPlan.x < ${(Rn.x1+1).toFixed(1)} && vPlan.z > ${(Rn.y-20).toFixed(1)};
          bool outer = vPlan.x < 20.0 || vPlan.x > ${(jn-20).toFixed(1)} || vPlan.z < 20.0 || vPlan.z > ${(kn-20).toFixed(1)} || inRecess;
          if (uOutside > 0.5 && outer && vPlan.y < ${fi.toFixed(1)}) {
            vec3 n = normalize(vPlanN), sum = vec3(0.0);
            for (int i = 0; i < ${Uh}; i++) {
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
          }`)},n.customProgramCacheKey=()=>"wash",n)}}function o0({wash:i,oak:t,wallHeight:e}){let n=new ve,s=(U,R,V=!0)=>{let K=new Ge(U,R);return K.castShadow=K.receiveShadow=V,n.add(K),K},r=(U,R,V)=>{let K=document.createElement("canvas");K.width=U,K.height=R,V(K.getContext("2d"));let O=new Nn(K);return O.colorSpace=fe,O.wrapS=O.wrapT=Tn,O.anisotropy=16,O},o=new ae({color:3488320,roughness:.6}),l=Math.max(ui.fascia,e-25),a=Math.tan(In.degToRad(ui.pitch)),c=zn+6,h=kn/2+c,u=l-6*a+1,f=u+h*a,p=[-c,u,-c],d=[jn+c,u,-c],y=[jn+c,u,kn+c],m=[-c,u,kn+c],g=[-c+h,f,kn/2],v=[jn+c-h,f,kn/2];{let U=r(512,512,gt=>{let pt=11,Mt=()=>(pt=pt*16807%2147483647)/2147483647;for(let ht=0;ht<4;ht++)for(let X=0;X<4;X++){let G=X*128,F=ht*128,H=(Mt()-.5)*7,et=gt.createLinearGradient(G,0,G+128,0);for(let[tt,mt]of[[0,34],[.12,44],[.38,72],[.62,60],[.88,42],[1,32]])et.addColorStop(tt,`rgb(${mt+H},${mt+4+H},${mt+10+H})`);gt.fillStyle=et,gt.fillRect(G,F,128,128);let nt=gt.createLinearGradient(0,F,0,F+128);nt.addColorStop(0,"rgba(0,0,0,.55)"),nt.addColorStop(.16,"rgba(0,0,0,.08)"),nt.addColorStop(.85,"rgba(255,255,255,.03)"),nt.addColorStop(1,"rgba(255,255,255,.14)"),gt.fillStyle=nt,gt.fillRect(G,F,128,128)}}),R=[],V=[],K=Math.cos(In.degToRad(ui.pitch)),O=(gt,pt,Mt)=>{for(let ht=1;ht<gt.length-1;ht++)for(let X of[gt[0],gt[ht],gt[ht+1]])R.push(...X),V.push(pt(X)/120,Mt(X)/K/140)};O([m,y,v,g],gt=>gt[0],gt=>kn+c-gt[2]),O([d,p,g,v],gt=>gt[0],gt=>gt[2]+c),O([p,m,g],gt=>gt[2],gt=>gt[0]+c),O([y,d,v],gt=>gt[2],gt=>jn+c-gt[0]);let Z=new Oe;Z.setAttribute("position",new ce(R,3)),Z.setAttribute("uv",new ce(V,2)),Z.computeVertexNormals(),s(Z,new ae({map:U,roughness:.6,side:we,shadowSide:we}));for(let[gt,pt]of[[g,v],[p,g],[m,g],[d,v],[y,v]]){let Mt=new lt(...gt),ht=new lt(...pt),X=Mt.distanceTo(ht),G=s(new mr(8,X,4,12),o);G.position.copy(Mt).add(ht).multiplyScalar(.5),G.quaternion.setFromUnitVectors(new lt(0,1,0),ht.sub(Mt).normalize())}let[k,W,z,it]=ui.chimney,rt=Math.max(ui.chimneyTop,f+15),dt=(gt,pt,Mt,ht)=>s(new Le(z-k+gt,pt,it-W+gt),ht).position.set((k+z)/2,Mt,(W+it)/2);dt(0,200,rt-106,o),dt(8,6,rt-3,o)}let T=(U,R)=>{let V=new U;return V.moveTo(-R,-R),V.lineTo(jn+R,-R),V.lineTo(jn+R,kn+R),V.lineTo(-R,kn+R),V.closePath(),V};{let U=T(Se,zn+2);U.holes.push(T(Mn,zn-.5)),s(new Fe(U,{depth:l-fi+1,bevelEnabled:!1}).rotateX(Math.PI/2),o).position.y=l}{let U=r(500,512,O=>{for(let Z=0;Z<5;Z++)O.drawImage(t,Z*37,0,100,256,Z*100,0,100,512),O.fillStyle="rgba(60,32,8,.75)",O.fillRect(Z*100,0,5,512),O.fillStyle="rgba(255,225,170,.25)",O.fillRect(Z*100+5,0,3,512)}),R=new ae({map:U,roughness:.6}),V=(O,Z)=>{let k=new Ni(new Se(O.map(it=>new Ut(...it)))).rotateX(Math.PI/2),W=k.attributes.position,z=k.attributes.uv;for(let it=0;it<W.count;it++){let rt=W.getX(it),dt=W.getZ(it);z.setXY(it,(Z?dt:rt)/50,(Z?rt:dt)/200)}s(k,R).position.y=fi};V([[-zn,-zn],[jn+zn,-zn],[jn,0],[0,0]],!0),V([[0,kn],[Rn.x0,kn],[Rn.x0,Rn.y],[Rn.x1,Rn.y],[Rn.x1,kn],[jn,kn],[jn+zn,kn+zn],[-zn,kn+zn]],!0),V([[-zn,-zn],[0,0],[0,kn],[-zn,kn+zn]],!1),V([[jn,0],[jn+zn,-zn],[jn+zn,kn+zn],[jn,kn]],!1),s(new ke(jn-8,Rn.y-8).rotateX(Math.PI/2),new ae({color:16052974,roughness:1}),!1).position.set(jn/2,e-1.5,Rn.y/2)}let _=new re(10131600),E=new ei(new be(1,1,1,20),new on,Uh),w=new ei(new be(6,6,1,24),o,Tr.length),x=new Ne;Co.forEach((U,R)=>{let V=R<Tr.length?4.4:2.4;E.setMatrixAt(R,x.makeScale(V,1.6,V).setPosition(U.x,fi-.6,U.y)),E.setColorAt(R,_),R<Tr.length&&w.setMatrixAt(R,x.makeTranslation(U.x,fi-.4,U.y))}),E.frustumCulled=w.frustumCulled=!1,n.add(E,w);let S=r(64,64,U=>{let R=U.createRadialGradient(32,32,0,32,32,32);R.addColorStop(0,"rgba(255,255,255,1)"),R.addColorStop(.18,"rgba(255,255,255,.75)"),R.addColorStop(.45,"rgba(255,255,255,.16)"),R.addColorStop(1,"rgba(255,255,255,0)"),U.fillStyle=R,U.fillRect(0,0,64,64)}),Y=1/Math.tan(In.degToRad(12)),b=(U,R,V)=>{let K=new Oe().setAttribute("position",new ce(U.flat(),3));V&&K.setAttribute("color",new ce(new Float32Array(U.length*3),3));let O=new pr(K,new Gs({map:S,size:R*Y,vertexColors:!!V,color:V?16777215:14281215,transparent:!0,depthWrite:!1,blending:ls}));return O.renderOrder=5,O},A=b(Co.map(U=>[U.x,fi-3,U.y]),26,!0);n.add(A);let B=new ve,I=new ve;{let U=5,R=()=>(U=U*16807%2147483647)/2147483647,V=[],K=[],O=[];Rh.forEach((Z,k)=>{let W=Rh[(k+1)%Rh.length];V.push(Z.x,fi,Z.y,W.x,fi,W.y,Z.x,fi,Z.y,Z.x,fi-Z.len,Z.y);for(let z=5;z<=Z.len;z+=5.5)(R()<.1?O:K).push([Z.x+R()*2-1,fi-z,Z.y+R()*2-1])}),B.add(new aa(new Oe().setAttribute("position",new ce(V,3)),new po({color:12897492,transparent:!0,opacity:.55}))),I.add(b(K,7),b(O,17)),B.add(I),n.add(B)}let N=(U,R,V,K)=>{E.setColorAt(U,R?V.clone().lerp(new re(1,1,1),.55):_),i.uniforms.uLampCol.value[U].copy(V).multiplyScalar(R?K:0);let O=R?V:new re(0,0,0);A.geometry.attributes.color.setXYZ(U,O.r,O.g,O.b)},C=()=>{E.instanceColor.needsUpdate=!0,A.geometry.attributes.color.needsUpdate=!0},D={season:!1,sople:!1},L=()=>{B.visible=D.season,I.visible=D.sople,i.uniforms.uIcicles.value=D.season&&D.sople?.18:0};return L(),{group:n,set(U,R,V=[255,214,165],K=1){if(U==="sople"){D.sople=R,L();return}Co.forEach((O,Z)=>{let k=Z<Tr.length;(k?O.group!==U:U!=="led_front")||N(Z,R,s0(V),(k?190:260)*(.25+.75*K))}),C()},setLeds(U){U.forEach((R,V)=>N(Tr.length+V,Math.max(...R)>6,s0(R),260)),C()},setSeason(U){D.season=U,L()}}}function Uf(i,t,e=30){let n=null,s=e;for(let{id:r,rect:[o,l,a,c]}of yi){let h=Math.hypot(Math.max(o-i,0,i-a),Math.max(l-t,0,t-c));h<s&&(s=h,n=r)}return n}var a0=["salon","jadalnia","kuchnia","przedpokoj"];function Oh(i){let{rect:t}=yi.find(n=>n.id===i),e=[0,1,2,3].map(n=>{let s=n%2,r=1-s,o=n<2?-1:1,l=yi.filter(c=>c.id!==i&&c.rect[r]<t[r+2]&&c.rect[r+2]>t[r]).map(c=>o*(c.rect[(n+2)%4]-t[n])).filter(c=>c>=0),a=o<0?t[n]:(s?Ce.d:Ce.w)-t[n];return Math.abs(Math.min(32,a,...l))});return{rect:t,walls:e}}function l0(i,t,e,n,s){let r=0,o=1/0,l=null;for(let[a,c,h,u,f]of[[0,e[0],e[2],0,2],[1,e[1],e[3],1,3],[2,0,s,null,null]]){if(Math.abs(t[a])<1e-9){if(i[a]<c||i[a]>h)return!1;continue}let p=t[a]>0,d=((p?c:h)-i[a])/t[a],y=((p?h:c)-i[a])/t[a];r=Math.max(r,d),y<o&&(o=y,l=p?f:u)}return r<o&&(l===null||!n[l])}var ir=lt,c0=["pasek_salon","pasek_rtv","choinka","domki","jadalnia_2","jadalnia_1","kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"];for(let i of["clipping_planes_pars_vertex","clipping_planes_pars_fragment"])Pe[i]=Pe[i].replace(/(?<!centroid )varying vec3 vClipPosition/,"centroid varying vec3 vClipPosition");async function h0(i){let t=await new ba().loadAsync(i);return t.colorSpace=fe,t.anisotropy=16,t}function u0(i,t){let{wallHeight:e,elevation:n,azimuth:s,labels:r,names:o={},mirror:l,interactive:a,onTap:c,onZoom:h,orientation:u}=t,f=new _h({antialias:!0,alpha:!0});f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.shadowMap.enabled=!0,f.shadowMap.type=_r,i.appendChild(f.domElement),f.domElement.style.display="block";let p=new dr,d=new ve;d.position.set(-Ce.w/2,0,-Ce.d/2);let y=new ve;y.add(d),l&&(y.scale.x=-1),p.add(y);let m=r0(d),g={},v={eye:(J,xt)=>Math.min(1,1/((g[J]??1)+xt))},T=new Map,_=(J,xt={})=>{let bt=J+JSON.stringify(xt);return T.has(bt)||T.set(bt,new ae({color:J,roughness:.8,...xt})),T.get(bt)},E=(J,xt,bt=!0)=>{let Rt=new Ge(J,xt);return Rt.castShadow=Rt.receiveShadow=bt,d.add(Rt),Rt};{let J=[],xt=[],bt=[],Rt=new re;for(let{tag:wt,dir:Xt,pts:Ct}of Nf(e)){let Yt=Math.max(...Ct.map(Zt=>Zt[2]));wt==="deck"?Rt.set(Xt[2]>0?11117723:9209727):Xt[2]>0&&Yt===e?Rt.set(4014924):Yt===0&&Xt[2]>0?Rt.set(9402979):Yt<=0?Rt.set(10130570):Rt.set(15855336);let Ht=[Ct[0],Ct[3],Ct[2],Ct[1]];for(let Zt of[0,1,2,0,2,3])J.push(Ht[Zt][0],Ht[Zt][2],Ht[Zt][1]),xt.push(Xt[0],Xt[2],Xt[1]),bt.push(Rt.r,Rt.g,Rt.b)}let At=new Oe;At.setAttribute("position",new ce(J,3)),At.setAttribute("normal",new ce(xt,3)),At.setAttribute("color",new ce(bt,3)),E(At,m.apply(new ae({vertexColors:!0,roughness:.9})))}let w=J=>{let At=document.createElement("canvas");At.width=2*525,At.height=1750;let wt=At.getContext("2d"),Xt=31,Ct=()=>(Xt=Xt*16807%2147483647)/2147483647;for(let Ht=0;Ht<10;Ht++)for(let Zt=0;Zt<2;Zt++){let te=Zt*525,oe=(9-Ht)*175;wt.save(),wt.beginPath(),wt.rect(te,oe,525,175),wt.clip(),wt.fillStyle=J.base,wt.fillRect(te,oe,525,175);for(let ue=0;ue<16;ue++){wt.save(),wt.translate(te+Ct()*525,oe+Ct()*175),wt.scale(525*(.08+Ct()*.2),175*(.15+Ct()*.35));let me=wt.createRadialGradient(0,0,0,0,0,1),ye=Ct()<.5?"120,114,108":"230,227,222";me.addColorStop(0,`rgba(${ye},.16)`),me.addColorStop(1,`rgba(${ye},0)`),wt.fillStyle=me,wt.fillRect(-1,-1,2,2),wt.restore()}if(J.waves==="all"||Ht>=4&&Ht<7)for(let ue=0;ue<9;ue++){let me=oe+(ue+.5)*175/9,ye=3+Ct()*4,Ye=Ct()*6;for(let[Ue,dn]of[[0,"rgba(95,89,83,.28)"],[4,"rgba(255,253,248,.3)"]]){wt.beginPath();for(let Ie=0;Ie<=525;Ie+=15)wt.lineTo(te+Ie,me+Ue+Math.sin(Ie/60+Ye)*ye+Math.sin(Ie/23+Ye*2)*1.5);wt.strokeStyle=dn,wt.lineWidth=3,wt.stroke()}}wt.restore()}wt.fillStyle=J.joint;for(let Ht=0;Ht<=10;Ht++)wt.fillRect(0,Ht*175-2,2*525,4);for(let Ht=0;Ht<=2;Ht++)wt.fillRect(Ht*525-2,0,4,1750);let Yt=new Nn(At);return Yt.colorSpace=fe,Yt.wrapS=Yt.wrapT=Tn,Yt.anisotropy=8,Yt},x=J=>new ae({map:w(J),roughness:.45,side:we}),S=x({base:"#dedbd6",joint:"#6f6962"}),Y=x({base:"#aba7a2",joint:"#7c7771",waves:"all"}),b=({room:J,n:xt,at:bt,span:[Rt,At],joint:wt,door:Xt,z:[Ct,Yt]=[0,e-.2],zJoint:Ht=0},Zt)=>{let te=xt==="n"||xt==="s",oe=xt==="s"||xt==="e"?1:-1,ue=Xt?[[Xt[1],Ct],[At,Ct],[At,Yt],[Rt,Yt],[Rt,gn],[Xt[1],gn]]:[[Rt,Ct],[At,Ct],[At,Yt],[Rt,Yt]],me=new Ni(new Se(ue.map(([Ee,tn])=>new Ut(Ee,tn)))),{position:ye,uv:Ye,normal:Ue}=me.attributes,dn=bt+oe*.4;for(let Ee=0;Ee<ye.count;Ee++){let tn=ye.getX(Ee),$e=ye.getY(Ee);Ye.setXY(Ee,(tn-wt)/150,($e-Ht)/250),te?(ye.setXYZ(Ee,tn,$e,dn),Ue.setXYZ(Ee,0,0,oe)):(ye.setXYZ(Ee,dn,$e,tn),Ue.setXYZ(Ee,oe,0,0))}let Ie=E(me,Zt,!1);return Ie.receiveShadow=!0,Ie.userData.tap=["surface",J],{m:Ie,wall:[te?1:0,bt]}};for(let J of hm){let{m:xt,wall:bt}=b(J,S);xt.userData.wall=bt}let A=[S,Y];{let{room:J,rect:[xt,bt,Rt,At],h:wt}=Ga,Xt=E(new Le(Rt-xt,wt,At-bt),_(10131089));Xt.position.set((xt+Rt)/2,wt/2,(bt+At)/2),Xt.userData.tap=["surface",J],b({room:J,n:"w",at:xt,span:[bt,At],joint:At-75,z:[0,wt],zJoint:wt},Y),b({room:J,n:"s",at:At,span:[xt,Rt],joint:xt,z:[0,wt],zJoint:wt},Y);let Ct=Y.clone();Ct.color.setScalar(.8);let Yt=new ke(Rt-xt,At-bt).rotateX(-Math.PI/2).translate((xt+Rt)/2,wt+.1,(bt+At)/2);for(let te=0,oe=Yt.attributes.position;te<oe.count;te++)Yt.attributes.uv.setXY(te,(oe.getZ(te)-(At-75))/150,(oe.getX(te)-xt+3)/250);A.push(Ct);let Ht=E(Yt,Ct,!1);Ht.receiveShadow=!0,Ht.userData.tap=["surface",J],E(new Le(1.2,1.2,At-bt),new ae({color:14210252,roughness:.35,metalness:.3})).position.set(xt,wt,(bt+At)/2)}let B=mm({root:d,mat:_,wallHeight:e,ambient:v,surfaces:A}),I={gres:{seed:41,tones:["#a8a29e","#a19b97","#aea9a5","#9b9591","#a6a19e"],dark:"98,90,85",light:"205,201,197",grain:["#776d66","#dbd6d0"],knots:.25,joint:"#2c2322",jointPx:6},panel:{seed:97,tones:["#c1bfbb","#bab8b5","#c8c6c2","#b5b3b0","#bebcb8"],dark:"112,111,111",light:"224,224,222",grain:["#86837f","#e5e3df"],fine:380,knots:.55,joint:"#3b3a3b",jointPx:4}},N=240,C=J=>{let bt=2048/N,Rt=document.createElement("canvas");Rt.width=Rt.height=2048;let At=Rt.getContext("2d"),wt=J.seed,Xt=()=>(wt=wt*16807%2147483647)/2147483647,Ct=20*bt,Yt=120*bt,Ht=J.tones,Zt=document.createElement("canvas");Zt.width=Math.ceil(Ct),Zt.height=Math.ceil(Yt);let te=Zt.getContext("2d");for(let oe=0;oe<12;oe++)for(let ue=0;ue<2;ue++){te.globalAlpha=1,te.fillStyle=Ht[Math.floor(Xt()*Ht.length)],te.fillRect(0,0,Ct,Yt);for(let ye=0;ye<9;ye++){let Ye=Xt()*Ct,Ue=Xt()*Yt,dn=Ct*(.08+Xt()*.2),Ie=Yt*(.12+Xt()*.3);te.save(),te.translate(Ye,Ue),te.scale(dn,Ie);let Ee=te.createRadialGradient(0,0,0,0,0,1),tn=Xt()<.62;Ee.addColorStop(0,`rgba(${tn?J.dark:J.light},.22)`),Ee.addColorStop(1,`rgba(${tn?J.dark:J.light},0)`),te.fillStyle=Ee,te.fillRect(-1,-1,2,2),te.restore()}for(let ye=0;ye<(J.fine||170);ye++){let Ye=Xt()*Ct,Ue=Xt()*Yt,dn=Yt*(.05+Xt()*.3),Ie=Xt()*6-3;te.globalAlpha=.08+Xt()*.18,te.strokeStyle=J.grain[Xt()<.7?0:1],te.lineWidth=.6+Xt()*1.1,te.beginPath(),te.moveTo(Ye,Ue),te.quadraticCurveTo(Ye+Ie,Ue+dn/2,Ye,Ue+dn),te.stroke()}if(Xt()<J.knots){let ye=Ct*(.25+Xt()*.5),Ye=Yt*(.1+Xt()*.8);for(let Ue=4;Ue>0;Ue--)te.globalAlpha=.08,te.fillStyle="#5d524b",te.beginPath(),te.ellipse(ye,Ye,Ue*2.2,Ue*5,0,0,7),te.fill()}let me=(oe%2*40+ue*120)*bt;for(let ye of[me,me-2048])At.drawImage(Zt,oe*Ct,ye),At.fillStyle=J.joint,At.fillRect(oe*Ct,ye-J.jointPx/2,Ct,J.jointPx)}At.fillStyle=J.joint;for(let oe=0;oe<=12;oe++)At.fillRect(oe*Ct-J.jointPx/2,0,J.jointPx,2048);return Rt},D={marmur:{seed:23,origin:[804,852],base:["#e9e5e0","#e6e2dd","#ebe8e3"],joint:"#6b645c",jointPx:5},beton:{seed:61,origin:[600,804],base:["#b4afa9","#b1aca6","#b7b2ac"],joint:"#4d4843",jointPx:5},jasny:{seed:13,origin:[152,312],base:["#d8d2c9","#d5cfc6","#dbd5cc"],joint:"#5a5048",jointPx:5},bialy:{seed:7,origin:[872,675.5],base:["#e8e5e0"],joint:"#4a3a30",jointPx:5}},L=(J,xt)=>{let At=document.createElement("canvas");At.width=At.height=2048;let wt=At.getContext("2d"),Xt=xt.seed,Ct=()=>(Xt=Xt*16807%2147483647)/2147483647,Yt=(Zt,te,oe,ue,me,ye)=>{wt.save(),wt.translate(Zt,te),wt.scale(oe,ue);let Ye=wt.createRadialGradient(0,0,0,0,0,1);Ye.addColorStop(0,`rgba(${me},${ye})`),Ye.addColorStop(1,`rgba(${me},0)`),wt.fillStyle=Ye,wt.fillRect(-1,-1,2,2),wt.restore()},Ht=(Zt,te,oe,ue,me)=>{let ye=oe,Ye=[],Ue=[],dn=Math.ceil(ue/9);for(let Ie=0;Ie<=dn;Ie++){let Ee=Math.sin(Math.PI*Ie/dn),tn=me*Ee*(.35+Ct()*.65)+.6;oe+=(Ct()-.5)*.7+(ye-oe)*.25,Zt+=Math.cos(oe)*9,te+=Math.sin(oe)*9;let $e=-Math.sin(oe),pn=Math.cos(oe);Ye.push([Zt+$e*tn,te+pn*tn]),Ue.unshift([Zt-$e*tn*.6,te-pn*tn*.6])}wt.beginPath(),[...Ye,...Ue].forEach(([Ie,Ee],tn)=>tn?wt.lineTo(Ie,Ee):wt.moveTo(Ie,Ee)),wt.closePath(),wt.fillStyle="rgba(168,154,142,.55)",wt.fill(),wt.beginPath(),Ye.forEach(([Ie,Ee],tn)=>tn?wt.lineTo(Ie,Ee):wt.moveTo(Ie,Ee)),wt.strokeStyle="rgba(128,108,94,.6)",wt.lineWidth=1.8,wt.stroke()};for(let Zt=0;Zt<4;Zt++)for(let te=0;te<4;te++){let oe=Zt*512,ue=te*512;if(wt.save(),wt.beginPath(),wt.rect(oe,ue,512,512),wt.clip(),wt.fillStyle=xt.base[Math.floor(Ct()*xt.base.length)],wt.fillRect(oe,ue,512,512),J==="marmur"){let me=(Ct()<.7?.95:2.2)+(Ct()-.5)*.4;Ht(oe+Ct()*512*.45,ue-10,me,512*(.8+Ct()*.6),13),Ct()<.75&&Ht(oe+Ct()*512,ue+Ct()*512*.4,me+.3,512*(.4+Ct()*.5),7);for(let ye=0;ye<2;ye++)Ht(oe+Ct()*512,ue+Ct()*512,me-.8+Ct(),512*(.2+Ct()*.4),1.5)}else if(J==="beton"){for(let me=0;me<26;me++)Yt(oe+Ct()*512,ue+Ct()*512,512*(.08+Ct()*.25),512*(.06+Ct()*.18),Ct()<.5?"128,119,110":"214,208,199",.09);wt.fillStyle="rgba(96,88,80,.22)";for(let me=0;me<160;me++)wt.fillRect(oe+Ct()*512,ue+Ct()*512,1.5,1.5)}wt.restore()}wt.fillStyle=xt.joint;for(let Zt=0;Zt<=4;Zt++)wt.fillRect(Zt*512-xt.jointPx/2,0,xt.jointPx,2048),wt.fillRect(0,Zt*512-xt.jointPx/2,2048,xt.jointPx);return At},U=J=>{let xt=new Nn(I[J]?C(I[J]):L(J,D[J]));return xt.colorSpace=fe,xt.wrapS=xt.wrapT=Tn,xt.anisotropy=8,xt},R=Object.fromEntries([...Object.keys(I),...Object.keys(D)].map(J=>[J,U(J)])),V=new Map;for(let J of yi){let[xt,bt,Rt,At]=J.rect,Xt=[J.poly||[[xt,bt],[Rt,bt],[Rt,At],[xt,At]],...(J.progi||[]).map(([ye,Ye,Ue,dn])=>[[ye,Ye],[Ue,Ye],[Ue,dn],[ye,dn]])],Ct=new Ni(Xt.map(ye=>new Se(ye.map(([Ye,Ue])=>new Ut(Ye,-Ue))))).rotateX(-Math.PI/2),Yt=Ct.attributes.uv,Ht=Ct.attributes.position,Zt=N,[te,oe]=D[J.floor]?.origin||[0,0];for(let ye=0;ye<Yt.count;ye++)Yt.setXY(ye,(Ht.getX(ye)-te)/Zt,(Ht.getZ(ye)-oe)/Zt);let ue=new ae({map:R[J.floor],roughness:.85}),me=E(Ct,ue,!1);me.receiveShadow=!0,me.position.y=.3,me.userData.tap=["surface",J.id],V.set(J.id,me),J.id==="wc"&&A.push(me.material),r&&d.add(Mt(o[J.id]||J.name,...J.label||[(xt+Rt)/2,(bt+At)/2]))}let K=_m({root:d,mat:_,wallHeight:e,ambient:v,floor:V.get("sypialnia").material}),O=bm({root:d,mat:_,wallHeight:e,ambient:v,floor:V.get("pokoj_pn").material}),Z=Sm({root:d,mat:_,wallHeight:e,ambient:v,floor:V.get("pokoj_pd").material}),k=Mm({root:d,mat:_,wallHeight:e,ambient:v,floor:V.get("lazienka").material}),W=wm({root:d,mat:_,wallHeight:e,ambient:v,floor:V.get("wiatrolap").material}),z=Em({root:d,mat:_,wallHeight:e,ambient:v,floor:V.get("garderoba").material}),it=Tm({root:d,mat:_,wallHeight:e,floor:V.get("spizarnia").material}),rt=Am({root:d,mat:_,wallHeight:e,floor:V.get("kotlownia").material}),dt=Bm({root:d,mat:_,wallHeight:e,ambient:v,floors:["salon","jadalnia","kuchnia","przedpokoj"].map(J=>V.get(J).material)});e0(E,m),n0(E,m);let gt=Vm(d,m),pt=()=>{B.refreshShadows(),K.refreshShadows(),O.refreshShadows(),Z.refreshShadows(),k.refreshShadows(),W.refreshShadows(),z.refreshShadows(),dt.refreshShadows()};function Mt(J,xt,bt){let Rt=document.createElement("canvas"),At=Rt.getContext("2d"),wt="600 40px system-ui, sans-serif";At.font=wt,Rt.width=Math.ceil(At.measureText(J).width)+36,Rt.height=60,At.font=wt,At.fillStyle="rgba(25,30,38,.72)",At.beginPath(),At.roundRect(0,0,Rt.width,60,30),At.fill(),At.fillStyle="#fff",At.textAlign="center",At.textBaseline="middle",At.fillText(J,Rt.width/2,32);let Xt=new Nn(Rt);Xt.colorSpace=fe;let Ct=new oa(new uo({map:Xt,depthTest:!1}));return Ct.position.set(xt,e,bt),Ct.scale.set(Rt.width*.42,Rt.height*.42,1),Ct.renderOrder=10,Ct}let ht=(J,xt)=>{let bt=document.createElement("canvas");bt.width=bt.height=256;let Rt=bt.getContext("2d");Rt.fillStyle=J,Rt.fillRect(0,0,256,256);let At=7,wt=()=>(At=At*16807%2147483647)/2147483647;for(let Xt=0;Xt<90;Xt++){let Ct=wt()*256,Yt=.6+wt()*2.2,Ht=wt()*6-3;Rt.strokeStyle=xt[Xt%xt.length],Rt.lineWidth=Yt,Rt.globalAlpha=.25+wt()*.5,Rt.beginPath(),Rt.moveTo(Ct,0),Rt.bezierCurveTo(Ct+Ht,80,Ct-Ht,170,Ct,256),Rt.stroke()}return bt},X=(J,xt)=>{let bt=new Nn(J);return bt.colorSpace=fe,bt.wrapS=bt.wrapT=Tn,bt.repeat.set(...xt),new ae({map:bt,roughness:.6})},G=ht("#b57d35",["#8a5418","#d29c4e","#70420f"]),F=(()=>{let xt=document.createElement("canvas");xt.width=xt.height=1024;let bt=xt.getContext("2d");bt.fillStyle="#d8d8d6",bt.fillRect(0,0,1024,1024);let Rt=11,At=()=>(Rt=Rt*16807%2147483647)/2147483647,wt=Xt=>{for(let Ct of[-1024,0,1024])bt.save(),bt.translate(Ct,0),Xt(),bt.restore()};for(let Xt=0;Xt<46;Xt++){let Ct=At()*1024,Yt=14+At()*60,Ht=At()<.5,Zt=.12+At()*.2;wt(()=>{let te=bt.createLinearGradient(Ct-Yt,0,Ct+Yt,0),oe=Ht?"188,188,186":"236,236,234";te.addColorStop(0,`rgba(${oe},0)`),te.addColorStop(.5,`rgba(${oe},${Zt*2})`),te.addColorStop(1,`rgba(${oe},0)`),bt.fillStyle=te,bt.fillRect(Ct-Yt,0,2*Yt,1024)})}for(let Xt=0;Xt<2600;Xt++){let Ct=At()*1024,Yt=At()*1024,Ht=60+At()*260,Zt=(At()-.35)*Ht*.09,te=(At()-.5)*7,oe=At();bt.strokeStyle=oe<.55?"rgb(182,182,180)":oe<.6?"rgb(150,150,149)":"rgb(238,238,236)",bt.globalAlpha=.1+At()*.22,bt.lineWidth=.8+At()*1.4;for(let ue of[0,-1024])wt(()=>{bt.beginPath(),bt.moveTo(Ct,Yt+ue),bt.quadraticCurveTo(Ct+Zt/2+te,Yt+ue+Ht/2,Ct+Zt,Yt+ue+Ht),bt.stroke()})}bt.strokeStyle="rgb(160,160,161)",bt.lineWidth=1;for(let Xt=0;Xt<70;Xt++){let Ct=At()*1024,Yt=At()*1024,Ht=8+At()*22;for(let Zt=0;Zt<Ht;Zt++){let te=Ct+(At()-.5)*20,oe=(Yt+Zt*14+At()*10)%1024;bt.globalAlpha=.12+At()*.2,bt.beginPath(),bt.moveTo(te,oe),bt.lineTo(te,oe+4+At()*9),bt.stroke()}}return xt})(),H=m.apply(X(G,[1/90,1/90])),et=m.apply(X(G,[1,1])),nt=X(F,[1/100,1/100]),tt=_(11842480,{metalness:.15,roughness:.4}),mt=(J,xt,bt,Rt,At,wt,Xt,Ct)=>{let Yt=new Se;Yt.moveTo(xt,0),Yt.lineTo(xt,gn),Yt.lineTo(bt,gn),Yt.lineTo(bt,0),Yt.lineTo(At,0),Yt.lineTo(At,gn-5),Yt.lineTo(Rt,gn-5),Yt.lineTo(Rt,0),Yt.closePath();let Ht=new Fe(Yt,{depth:Xt-wt,bevelEnabled:!1}),Zt=E(Ht,Ct);J?Zt.position.z=wt:(Zt.rotation.y=-Math.PI/2,Zt.position.x=Xt)},Tt=(J,xt,bt,Rt,At,wt,Xt)=>{let Ct=new Se,Yt=5,Ht=gn+Yt;Ct.moveTo(xt-Yt,0),Ct.lineTo(xt-Yt,Ht),Ct.lineTo(bt+Yt,Ht),Ct.lineTo(bt+Yt,0),Ct.lineTo(At,0),Ct.lineTo(At,gn-5),Ct.lineTo(Rt,gn-5),Ct.lineTo(Rt,0),Ct.closePath();let Zt=E(new Fe(Ct,{depth:1.2,bevelEnabled:!1}),nt),te=Xt>0?wt:wt-1.2;Zt.userData.wall=[J?1:0,wt],J?Zt.position.z=te:(Zt.rotation.y=-Math.PI/2,Zt.position.x=te+1.2)},ft=gn-6,j=.161,Lt=[.068,.911],Ft=[[.183,.21],[.331,.357],[.477,.502],[.624,.652],[.769,.797]],qt=new ae({color:15923450,emissive:14675698,emissiveIntensity:.32,transparent:!0,opacity:.9,roughness:.3}),Gt=J=>{let Rt=document.createElement("canvas");Rt.width=768,Rt.height=1920;let At=Rt.getContext("2d"),wt=j*768,Xt=F.width,Ct=[0,Lt[0],...Ft.map(([Ht,Zt])=>(Ht+Zt)/2),Lt[1],1].map(Ht=>Ht*1920);for(let Ht=0;Ht+1<Ct.length;Ht++){let Zt=Ct[Ht+1]-Ct[Ht];At.save(),At.translate(0,Ct[Ht+1]),At.rotate(-Math.PI/2),At.drawImage(F,Ht*311%(Xt-Zt),0,Zt,Xt,0,0,Zt,768*1.3),At.restore()}[0,768-wt].forEach((Ht,Zt)=>{for(let te=0;te<1920;te+=Xt)At.drawImage(F,90+Zt*480,0,wt,Xt,Ht,te,wt,Xt)});let Yt=(Ht,Zt=.6,te=3)=>{At.fillStyle=`rgba(112,112,114,${Zt})`,At.fillRect(wt,Ht,768-2*wt,te)};for(let Ht of Lt)Yt(Ht*1920);return At.fillStyle="rgba(112,112,114,.75)",At.fillRect(wt-1,0,3,1920),At.fillRect(768-wt-2,0,3,1920),Ft.slice(J).forEach(([Ht,Zt])=>{At.fillStyle="rgba(96,96,98,.08)",At.fillRect(wt,Ht*1920,768-2*wt,(Zt-Ht)*1920),Yt(Ht*1920,.65,3),Yt(Zt*1920,.65,3)}),Rt},ee=new Map,Qt=(J,xt)=>{let bt=new ve,Rt=new Se,At=j*J;Rt.moveTo(0,0),Rt.lineTo(J,0),Rt.lineTo(J,ft),Rt.lineTo(0,ft),Rt.closePath();for(let[Xt,Ct]of Ft.slice(0,xt)){let Yt=ft*(1-Xt),Ht=ft*(1-Ct),Zt=new Mn;Zt.moveTo(At,Ht),Zt.lineTo(At,Yt),Zt.lineTo(J-At,Yt),Zt.lineTo(J-At,Ht),Zt.closePath(),Rt.holes.push(Zt);let te=new Ge(new Le(J-2*At,Yt-Ht,1.2),qt);te.position.set(J/2,(Ht+Yt)/2,0),bt.add(te)}ee.has(xt)||ee.set(xt,Gt(xt));let wt=new Ge(new Fe(Rt,{depth:4,bevelEnabled:!1}).translate(0,0,-2),X(ee.get(xt),[1/J,1/ft]));return wt.material.map.anisotropy=8,wt.castShadow=wt.receiveShadow=!0,bt.add(wt),bt},he=(J,xt,bt)=>(J.userData.tap=[xt,bt],J),P=new Map;for(let J of Er){let xt=J.closed[0]!==0,[bt,Rt]=J.hinge,At=wr.find(([Ie,Ee,tn,$e])=>bt>=Ie&&bt<=tn&&Rt>=Ee&&Rt<=$e),wt=xt?bt:Rt,Xt=wt+(xt?J.closed[0]:J.closed[1])*J.w,Ct=xt?Rt:bt,Yt=-(xt?J.swing[1]:J.swing[0]),Ht=xt?At[3]-At[1]:At[2]-At[0],Zt=J.exterior?12:Ht,[te,oe]=[Ct,Ct+Yt*Zt].sort((Ie,Ee)=>Ie-Ee),[ue,me]=xt?[At[0],At[2]]:[At[1],At[3]];if(mt(xt,ue,me,Math.min(wt,Xt),Math.max(wt,Xt),te,oe,J.exterior?_(3093559):nt),!J.exterior)for(let[Ie,Ee]of[[te,-1],[oe,1]])Tt(xt,ue,me,Math.min(wt,Xt),Math.max(wt,Xt),Ie,Ee);let ye=he(new ve,"door",J.id);ye.position.set(bt,0,Rt),ye.userData.wall=[xt?1:0,Ct],d.add(ye);let Ye=Math.atan2(-J.closed[1],J.closed[0]),Ue=-Math.sign(Math.sin(Ye)*J.swing[0]+Math.cos(Ye)*J.swing[1]),dn=(Ie,Ee,tn,$e,pn)=>{let Sn=new Ge(Ie,Ee);Sn.position.set(tn,$e,pn),Sn.castShadow=Sn.receiveShadow=!0,ye.add(Sn)};if(J.exterior){dn(new Le(J.w,ft,4),_(3685954),J.w/2,ft/2+.8,Ue*2);let Ie=($e,pn,Sn)=>dn(new Fe(new Se($e.map(Lr=>new Ut(...Lr))),{depth:pn,bevelEnabled:!1}).translate(0,0,-pn/2),Sn,0,0,Ue*2),Ee=$e=>30+22*(($e-98)/68)**2,tn=18;for(let[$e,pn]of[[30,58],[63,93],[99,129],[136,166]])for(let[Sn,Lr,Fo]of[[0,4.8,_(12894909,{roughness:.4})],[3.2,5.2,_(11123910,{roughness:.12})]])Ie([[Ee($e)+Sn,$e+Sn],[Ee($e)+tn-Sn,$e+Sn],[Ee(pn)+tn-Sn,pn-Sn],[Ee(pn)+Sn,pn-Sn]],Lr,Fo)}else{let Ie=Qt(J.w,J.glass);Ie.position.set(0,.8,Ue*2),ye.add(Ie)}for(let Ie of[-1,1]){let Ee=Ue*2+Ie*2.4;dn(new Le(5,5,.8),tt,J.w-6,105,Ee),dn(new Le(5,5,.8),tt,J.w-6,98,Ee),dn(new Le(1.6,1.6,4),tt,J.w-6,105,Ee+Ie*2),dn(new Le(13,1.6,1.4),tt,J.w-11.7,105,Ee+Ie*4)}P.set(J.id,Ie=>{let Ee=In.degToRad(Ie),tn=J.closed[0]*Math.cos(Ee)+J.swing[0]*Math.sin(Ee),$e=J.closed[1]*Math.cos(Ee)+J.swing[1]*Math.sin(Ee);ye.rotation.y=Math.atan2(-$e,tn)})}{let J=tr,xt=Qt(J.y1-J.y0,J.glass),bt=(J.y1-J.y0)/2;xt.rotation.y=-Math.PI/2,d.add(xt);let Rt=new ve;d.add(Rt);let At=(Ht,Zt,te)=>{let oe=new Ge(new be(Ht,Ht,Zt,28).rotateZ(Math.PI/2),te);return Rt.add(oe),oe};At(2.9,4.5,tt),At(2.2,4.7,_(3816253,{roughness:.5}));for(let Ht of[-1,1])At(2.2,.2,tt).position.set(Ht*2.36,0,0),Rt.children.at(-1).scale.z=.35;let wt=J.y1-J.y0+J.travel+6,Xt=X(F,[.13,wt/100]);Xt.map.center.set(.5,.5),Xt.map.rotation=Math.PI/2;let Ct=E(new Le(7.5,13,wt),Xt);Ct.position.set(J.x+.2,gn+1,(J.y0+J.y1-J.travel)/2),he(xt,"door",J.id),xt.userData.wall=Rt.userData.wall=Ct.userData.wall=[0,J.x];let Yt=[-1,1].map(Ht=>[Ht,E(new Le(1.5,16,4),tt)]);for(let[,Ht]of Yt)Ht.userData.wall=[0,J.x];P.set(J.id,Ht=>{let Zt=(J.y0+J.y1)/2-Ht*J.travel;xt.position.set(J.x+1.8,4,Zt-bt);for(let[te,oe]of Yt)oe.position.set(J.x-.7,gn-1,Zt+te*28);Rt.position.set(J.x+1.8,103,Zt+bt-6)})}let M=new ae({color:10474741,transparent:!0,opacity:.32,roughness:.1,depthWrite:!1}),at=_(15921388,{roughness:.4}),Q=(J,xt,bt,Rt,At=[[bt,J-bt]])=>{let wt=new Se;wt.moveTo(0,0),wt.lineTo(J,0),wt.lineTo(J,xt),wt.lineTo(0,xt),wt.closePath();for(let[Ct,Yt]of At){let Ht=new Mn;Ht.moveTo(Ct,bt),Ht.lineTo(Ct,xt-bt),Ht.lineTo(Yt,xt-bt),Ht.lineTo(Yt,bt),Ht.closePath(),wt.holes.push(Ht)}let Xt=new Ge(new Fe(wt,{depth:Rt,bevelEnabled:!1}).translate(0,0,-Rt/2),H);return Xt.castShadow=Xt.receiveShadow=!0,Xt},$=(J,xt)=>{let bt=new Ge(new ke(J,xt),M);return bt.position.set(J/2,xt/2,0),bt},ct=(J,xt,bt,Rt,At,wt,Xt,Ct)=>{let Yt=new Ge(new Le(xt,bt,Rt),Ct);return Yt.position.set(At,wt,Xt),Yt.castShadow=Yt.receiveShadow=!0,J.add(Yt),Yt},_t=(()=>{let J=document.createElement("canvas");J.width=256,J.height=32;let xt=J.getContext("2d");return xt.drawImage(G,0,0,256,256,0,0,256,32),xt.fillStyle="rgba(255,230,180,.35)",xt.fillRect(0,2,256,5),xt.fillStyle="rgba(50,25,0,.55)",xt.fillRect(0,26,256,6),J})();for(let J of $n){let[xt,bt,Rt,At]=J.rect,wt=J.outer==="n"||J.outer==="s",Xt=wt?Rt-xt:At-bt,Ct=J.z1-J.z0,Yt=he(new ve,"shutter",J.id),[Ht,Zt,te]={n:[xt,bt,0],s:[Rt,At,Math.PI],e:[Rt,bt,-Math.PI/2],w:[xt,At,Math.PI/2]}[J.outer];Yt.position.set(Ht,J.z0,Zt),Yt.rotation.y=te,Yt.userData.wall=wt?[1,bt]:[0,xt],d.add(Yt);let oe=J.outer==="s"||J.outer==="w",ue=J.sashes.length,me=Xt/ue,ye=J.sashes.map(($e,pn)=>[pn*me,(pn+1)*me]),Ye=Q(Xt,Ct,6,7,ye.map(([$e,pn],Sn)=>[$e+(Sn?3:6),pn-(Sn<ue-1?3:6)]));Ye.position.z=J.depth,Yt.add(Ye),J.sashes.forEach(($e,pn)=>{let[Sn,Lr]=ye[oe?ue-1-pn:pn],Fo=Sn+(Sn===0?4:1),$f=Lr-(Lr===Xt?4:1),el=$f-Fo,nl=Ct-8;if(!$e){let il=$(el,nl);il.position.set((Fo+$f)/2,Ct/2,J.depth),Yt.add(il);return}let Bo=he(new ve,"window",$e);Bo.position.set(Fo,4,J.depth+(J.psk?7.5:4.5));let ag=Q(el,nl,J.psk?8:7,5);Bo.add(ag,$(el,nl));let lg=Sn===0&&ue>1?el-3.5:3.5;ct(Bo,2,12,2.5,lg,Math.min(nl*.45,100),4,tt),Yt.add(Bo),P.set(`okno:${$e}`,il=>{Bo.rotation.x=In.degToRad(il)})});let Ue=Math.min(17,Ct*.22),dn=J.depth-4.5,Ie=he(new ve,"shutter",J.id);ct(Ie,Xt,Ue,dn,Xt/2,Ct-Ue/2,dn/2,et);for(let $e of[2,Xt-2])ct(Ie,4,Ct-Ue,5,$e,(Ct-Ue)/2,6,et);let Ee=new Nn(_t);Ee.colorSpace=fe,Ee.wrapS=Ee.wrapT=Tn;let tn=ct(Ie,Xt-6,1,2,Xt/2,0,6,m.apply(new ae({map:Ee,roughness:.6})));if(Yt.add(Ie),P.set(`roleta:${J.id}`,$e=>{let pn=Math.max(0,Math.min(1,$e))*(Ct-Ue);tn.visible=pn>.5,tn.scale.y=Math.max(pn,.5),tn.position.y=Ct-Ue-pn/2,Ee.repeat.set(1,pn/5.5)}),J.z0>0&&J.id!=="kuchnia"){let $e=wt?At-bt:Rt-xt;ct(Yt,Xt+8,3,14,Xt/2,1.5,$e+2,J.id.startsWith("pokoj_")||J.id==="kotlownia"?et:at)}}let ot=new Sa(16777215,10131087,1.9);p.add(ot);let ut=new yo(16774374,1.15);ut.position.set(-600,1400,700),ut.castShadow=!0,ut.shadow.mapSize.set(2048,2048),Object.assign(ut.shadow.camera,{left:-950,right:950,top:950,bottom:-950,near:200,far:3200}),ut.shadow.bias=-4e-4,ut.shadow.normalBias=1.2,p.add(ut);let Et=new yo(16777215,.75);Et.position.set(-350,1400,500),p.add(Et);{let xt=[[2,2],[Ce.w-2,2],[Ce.w-2,Ce.d-2],[932.5,Ce.d-2],[932.5,892],[383.5,892],[383.5,Ce.d-2],[2,Ce.d-2]],bt=new Ge(new Ni(new Se(xt.map(([Rt,At])=>new Ut(Rt,-At)))).rotateX(-Math.PI/2),new on({colorWrite:!1,depthWrite:!1,side:we}));if(bt.position.set(-Ce.w/2,e-.8,-Ce.d/2),l&&(bt.scale.x=-1,bt.position.x*=-1),bt.castShadow=!0,p.add(bt),u!==void 0){let Rt=ui.over,At=new Se([[-Rt,-Rt],[Ce.w+Rt,-Rt],[Ce.w+Rt,Ce.d+Rt],[-Rt,Ce.d+Rt]].map(([Yt,Ht])=>new Ut(Yt,-Ht)));At.holes.push(new Mn(xt.map(([Yt,Ht])=>new Ut(Yt,-Ht))));let wt=new Ge(new Ni(At).rotateX(-Math.PI/2),bt.material);wt.position.copy(bt.position).setY(ui.soffit),wt.scale.copy(bt.scale),wt.castShadow=!0;let Xt=[];for(let{dir:Yt,pts:Ht}of Nf(e)){let[Zt,te]=[0,1].map(me=>(Ht[0][me]+Ht[2][me])/2),oe=[Zt+Yt[0]*5,te+Yt[1]*5];if(!Yt[2]&&Ht.some(me=>me[2]>0)&&(oe[0]<0||oe[1]<0||oe[0]>Ce.w||oe[1]>Ce.d||oe[0]>383.5&&oe[0]<932.5&&oe[1]>894))for(let me of[0,1,2,0,2,3])Xt.push(Ht[me][0]-Yt[0]*4,Ht[me][2],Ht[me][1]-Yt[1]*4)}let Ct=new Ge(new Oe().setAttribute("position",new ce(Xt,3)),bt.material);Ct.position.copy(bt.position).setY(0),Ct.scale.copy(bt.scale),Ct.castShadow=!0,p.add(wt,Ct)}}let kt=new Qn(24,1,100,2e4),st=[];for(let J of[-Ce.w/2,Ce.w/2])for(let xt of[-Ce.d/2-260,Ce.d/2+120])for(let bt of[-47,e])st.push(new ir(J,bt,xt));let yt=[];{let J=Ce.w/2+ui.over+5,xt=Ce.d/2+ui.over+5;for(let bt of[-J,J])for(let Rt of[-xt,xt])for(let At of[-47,ui.fascia])yt.push(new ir(bt,At,Rt));for(let bt of[-190,190])yt.push(new ir(bt,627,0))}let vt=!1,zt=!1,Ot=new ir(0,0,-50),jt=3e3,Jt=(J,xt)=>{let bt=In.degToRad(J),Rt=In.degToRad(xt);kt.position.set(Math.sin(Rt)*Math.cos(bt),Math.sin(bt),Math.cos(Rt)*Math.cos(bt)).multiplyScalar(jt).add(Ot),kt.lookAt(Ot),kt.updateMatrixWorld()},Bt=50,Pt=J=>{let[xt,bt,Rt,At]=Kt.rect,wt=[];for(let Xt of[xt,Rt])for(let Ct of[bt,At])for(let Yt of[0,e])wt.push(d.localToWorld(new ir(Xt,Yt,Ct)));d.localToWorld(Ot.set((xt+Rt)/2,e*.36,(bt+At)/2)),jt=1500;for(let Xt=0;Xt<6;Xt++){let Ct=0;for(let Yt=0;Yt<360;Yt+=30){Jt(Bt,Yt);for(let Ht of wt){let Zt=Ht.clone().project(kt);Ct=Math.max(Ct,Math.abs(Zt.x),Math.abs(Zt.y))}}jt*=Ct/.9}Jt(Bt,J)},Nt=()=>{if(Kt)return Pt(q.getAzimuthalAngle()*In.RAD2DEG);let J=vt?9:n,xt=vt?24:s,bt=vt?yt:st;Ot.set(0,0,-50);for(let Rt=0;Rt<8;Rt++){Jt(J,xt);let At=bt.map(Zt=>Zt.clone().project(kt)),wt=At.map(Zt=>Zt.x),Xt=At.map(Zt=>Zt.y),Ct=(Math.max(...wt)+Math.min(...wt))/2,Yt=(Math.max(...Xt)+Math.min(...Xt))/2,Ht=Math.tan(In.degToRad(kt.fov/2))*jt;Ot.addScaledVector(new ir().setFromMatrixColumn(kt.matrixWorld,0),Ct*Ht*kt.aspect),Ot.addScaledVector(new ir().setFromMatrixColumn(kt.matrixWorld,1),Yt*Ht),jt*=Math.max((Math.max(...wt)-Math.min(...wt))/2,(Math.max(...Xt)-Math.min(...Xt))/2)/.96}Jt(J,xt)},Wt=0,$t=()=>{Wt||(Wt=requestAnimationFrame(()=>{Wt=0,Oo()}))},de=d.children.filter(J=>J.isSprite),Kt=null,Qe=0,xn=0;p.traverse(J=>{J.isLight&&J.layers.enable(1)});let Ci=[[1,0],[0,1],[-1,0],[0,-1]].map(([J,xt])=>new ai(new ir(J,0,xt),0)),ri=new Ge(new ke(2,2),new gi({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{a:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float a;void main(){gl_FragColor=vec4(.035,.045,.06,a);}"}));ri.frustumCulled=!1;let Do=new dr;Do.add(ri);let ts=[],Cr=[];d.updateWorldMatrix(!0,!0);{let J=d.matrixWorld.clone().invert(),xt=new Di;d.traverse(Rt=>{Rt.isMesh&&!Rt.userData.solid&&(xt.setFromObject(Rt).applyMatrix4(J),Cr.push({o:Rt,a:[xt.min.x,xt.min.z],z:[xt.min.y,xt.max.y],b:[xt.max.x,xt.max.z]}))});let bt=Rt=>{if(Rt.isMesh&&!Rt.userData.wall&&!Rt.userData.keep){let{min:At,max:wt}=xt.setFromObject(Rt).applyMatrix4(J),Xt=At.y>20&&Uf((At.x+wt.x)/2,(At.z+wt.z)/2,20),Ct=Xt&&Oh(Xt).rect;Ct&&[[wt.x-Ct[0],At.x-Ct[0]],[wt.z-Ct[1],At.z-Ct[1]],[Ct[2]-At.x,Ct[2]-wt.x],[Ct[3]-At.z,Ct[3]-wt.z]].forEach(([Yt,Ht],Zt)=>{Yt>0&&(Yt<3.95||Yt<12&&Yt+Ht<1)&&(Rt.userData.wall=[Zt%2,Ct[Zt]])})}Rt.userData.wall?ts.push(Rt):Rt.children.forEach(bt)};bt(d)}let No=new dr,ar=No.add(new ve).children[0];ar.matrixAutoUpdate=!1,ar.matrix.copy(d.matrixWorld);let Us=[0,1,2,3].map(()=>{let J=new Ge(new ke(1,e),new on({color:4146509,side:we}));return J.visible=!1,ar.add(J),J}),Ka=[[903.5,965.5,0,e],[877,903.5,gn,e]].map(([J,xt,bt,Rt])=>{let At=new Ge(new ke(xt-J,Rt-bt),Us[0].material);return At.position.set((J+xt)/2,(bt+Rt)/2,578.85),At.visible=!1,ar.add(At),At}),Uo=J=>[J.userData.wall,J.userData.corner].some(xt=>xt&&[xt[0],xt[0]+2].some(bt=>Kt.near[bt]&&Math.abs(xt[1]-Kt.rect[bt])<40)),Os=()=>{let J=d.worldToLocal(kt.position.clone()),{rect:xt,walls:bt}=Kt;Kt.near=[],Kt.at=[],Ci.forEach((Rt,At)=>{let wt=At<2?-1:1,Xt=wt*((At%2?J.z:J.x)-xt[At])>0,Ct=xt[At]+wt*(Xt?-.2:bt[At]&&bt[At]-.3);Kt.near[At]=Xt,Kt.at[At]=Ct,Rt.normal.set(At%2?0:-wt,0,At%2?-wt:0),Rt.constant=wt*Ct,Rt.applyMatrix4(d.matrixWorld)})},Ja=66,Qa=96,Pr=new Map,Xh=(J,xt)=>{let bt=J+xt,{rect:Rt,walls:At}=Oh(J),wt=xt%2;if(Pr.has(bt))return Pr.get(bt);let Xt=ue=>xt<2?ue.b[wt]-Rt[xt]:Rt[xt]-ue.a[wt],Ct=ue=>xt<2?ue.a[wt]-Rt[xt]:Rt[xt]-ue.b[wt],Yt=(ue,me)=>(ue.a[me]+ue.b[me])/2,Ht=(ue,me,ye)=>Math.min(ue.b[ye],me.b[ye])-Math.max(ue.a[ye],me.a[ye]),Zt=At[xt]?Cr.filter(ue=>(ue.o.userData.stands??xt)===xt&&ue.z[1]>4&&ue.z[0]<215&&Xt(ue)>0&&Xt(ue)<=Qa&&[0,1].every(me=>Yt(ue,me)>Rt[me]&&Yt(ue,me)<Rt[me+2])):[],te=new Set(Zt.filter(ue=>ue.z[1]>90&&ue.z[0]<150&&(Xt(ue)<=Ja||Ct(ue)<8)));for(let ue=!0;ue;){ue=!1;for(let me of Zt){if(te.has(me))continue;let ye=Ye=>[0,1].every(Ue=>Yt(me,Ue)>Ye.a[Ue]-3&&Yt(me,Ue)<Ye.b[Ue]+3)||Xt(me)<=Ja&&[0,1].every(Ue=>Ht(me,Ye,Ue)>Math.min(1,(me.b[Ue]-me.a[Ue])/2));[...te].some(ye)&&(te.add(me),ue=!0)}}let oe=[...te].map(ue=>ue.o);return Pr.set(bt,oe),oe},tl=()=>new Set(Kt.near.flatMap((J,xt)=>J?Xh(Kt.id,xt):[])),qh=J=>{let xt=[...new Set([...J].flatMap(bt=>bt.material))].map(bt=>[bt,{blending:bt.blending,blendSrc:bt.blendSrc,blendDst:bt.blendDst,blendSrcAlpha:bt.blendSrcAlpha,blendDstAlpha:bt.blendDstAlpha,blendAlpha:bt.blendAlpha,colorWrite:bt.colorWrite,depthWrite:bt.depthWrite}]);kt.layers.set(1);for(let[bt]of xt)Object.assign(bt,{colorWrite:!1,depthWrite:!0});f.render(p,kt);for(let[bt,Rt]of xt)Object.assign(bt,{colorWrite:Rt.colorWrite,depthWrite:!1,blending:Sc,blendSrc:Ec,blendDst:Tc,blendSrcAlpha:Mc,blendDstAlpha:wc,blendAlpha:.3});f.render(p,kt);for(let[bt,Rt]of xt)Object.assign(bt,Rt);kt.layers.set(0)},Oo=()=>{if(f.render(p,kt),!Kt||!Qe)return;Os();let J=f.shadowMap.autoUpdate;f.autoClear=!1,f.shadowMap.autoUpdate=!1,ri.material.uniforms.a.value=.74*Qe,f.render(Do,kt),f.clearDepth(),f.clippingPlanes=Ci;let xt=ts.filter(wt=>wt.visible&&Uo(wt));xt.forEach(wt=>{wt.visible=!1});let bt=0;for(let wt=0;wt<4;wt++)for(let Xt of[(wt+1)%4,(wt+3)%4]){if(Kt.near[wt]||!Kt.walls[wt]||!Kt.near[Xt]||!Kt.walls[Xt])continue;let Ct=Us[bt++],Yt=wt<2?-1:1,Ht=Kt.rect[wt]+Yt*(Kt.walls[wt]-.8)/2,Zt=Kt.at[Xt]+(Xt<2?-.05:.05);Ct.scale.x=Kt.walls[wt]+.8,Ct.rotation.y=wt%2?Math.PI/2:0,Ct.position.set(wt%2?Zt:Ht,e/2,wt%2?Ht:Zt),Ct.visible=!0}let Rt=Kt.id==="jadalnia"&&Kt.near[3];for(let wt of Ka)wt.visible=Rt;let At=tl();At.forEach(wt=>wt.layers.set(1)),f.render(p,kt),At.size&&qh(At),At.forEach(wt=>wt.layers.set(0));for(let wt of xt)wt.visible=!0;f.clippingPlanes=[],f.render(No,kt);for(let wt of Us)wt.visible=!1;f.autoClear=!0,f.shadowMap.autoUpdate=J},q=new Sh(kt,f.domElement);q.enabled=a,q.enablePan=!1,q.minPolarAngle=.02,q.maxPolarAngle=Math.PI/2.6,q.addEventListener("change",$t);let St=()=>{q.maxPolarAngle=vt?In.degToRad(99):Kt?In.degToRad(84):Math.PI/2.6,q.minDistance=Kt?jt*.35:0,q.maxDistance=Kt?jt*1.4:1/0},Vt=()=>{let J=new qs().setFromVector3(kt.position.clone().sub(q.target));return{t:q.target.clone(),r:J.radius,el:90-J.phi*In.RAD2DEG,az:J.theta*In.RAD2DEG}},It=(J,xt=!0)=>{cancelAnimationFrame(xn),xn=0;let bt=Vt(),Rt=Qe,At=J?1:0,wt=Kt;Kt=J?{id:J,...Oh(J)}:null,ie=!1,Nt();let Xt={t:Ot.clone(),r:jt,el:J?Bt:n,az:J?yi.find(Zt=>Zt.id===J).view??bt.az:s};Xt.az=bt.az+((Xt.az-bt.az+540)%360+360)%360-180,Kt??=wt,de.forEach(Zt=>{Zt.visible=!J&&!vt});let Ct=performance.now(),Yt=In.lerp,Ht=Zt=>{let te=xt?Math.min(1,Math.max(0,Zt-Ct)/650):1,oe=te*te*(3-2*te);if(Ot.lerpVectors(bt.t,Xt.t,oe),jt=Yt(bt.r,Xt.r,oe),Qe=Yt(Rt,At,oe),Jt(Yt(bt.el,Xt.el,oe),Yt(bt.az,Xt.az,oe)),te<1){q.enabled=!1,xn=requestAnimationFrame(Ht),Oo();return}xn=0,J||(Kt=null),q.target.copy(Ot),St(),q.enabled=a,q.update(),$t()};Ht(Ct)},Dt=0,ie=!1;q.addEventListener("start",()=>{ie=!0});let pe=()=>{let J=i.clientWidth,xt=i.clientHeight;!J||!xt||(f.setSize(J,xt),kt.aspect=J/xt,kt.updateProjectionMatrix(),!ie&&!xn&&(Nt(),q.target.copy(Ot),St(),q.update()),$t())},ne=o0({wash:m,oak:G,wallHeight:e}),se=u===void 0?null:t0(d,e),_e={},Re={},He=new Map,ge=null,Be=null,hn=!0;se&&(se.cover(d),se.cover(ne.group),Object.assign(ut.shadow.camera,{left:-1010,right:1010,top:1010,bottom:-1010}));let sn=new re(10335452),rn=new re(16777215),Hn=new re(14673646),xe=new re(15791615),Wn=()=>{let{azimuth:J,elevation:xt,weather:bt}=ge,Rt=Ym(xt,bt),At=se.uniforms;hn&&(Be=Km(_e,Re),se.fill(Be),hn=!1);let wt=xe.clone().lerp(Hn,bt.clouds);if(At.uDark.value.copy(sn).lerp(rn,Rt.dusk*.6).multiplyScalar(.33),At.uDayIn.value.copy(wt).multiplyScalar(Rt.day*.78),At.uDayOut.value.copy(sn).multiplyScalar(.263*(1-Rt.dusk)).add(wt.multiplyScalar(Rt.day)),ot.intensity=1.9,ot.color.set(16777215),Et.intensity=.75,qt.emissiveIntensity=.32*(.35+.65*Rt.day),xt>-.6){let[Xt,Ct,Yt]=Xm(J,Math.max(xt,.5),u);ut.position.set(l?-Xt:Xt,Ct,Yt).multiplyScalar(1700),ut.color.set(16774114).lerp(new re(16751698),Rt.warm**2),ut.intensity=2.3*Rt.direct}else ut.position.set(-600,1400,700),ut.color.set(11453678),ut.intensity=.22*(1-Rt.dusk);for(let[Xt,Ct]of He){let Yt=yi.find(Zt=>Zt.id===Xt),Ht=.33+.78*Rt.day*Jm(Be,Yt.rect);if(Math.abs((g[Xt]??1)-Ht)>.02){g[Xt]=Ht;for(let Zt of Ct.values())Zt()}}},qe=(J,xt,bt)=>{se&&(He.has(J)||He.set(J,new Map),He.get(J).set(xt,bt)),bt()},xs={lustro_wc:"wc",sypialnia_1:"sypialnia",sypialnia_2:"sypialnia",panele_pn:"pokoj_pn",pasek_pd:"pokoj_pd"},wn=()=>{if(ge)return Wn();let J=vt&&zt;ot.intensity=J?.5:1.9,ot.color.set(J?10335452:16777215),ut.intensity=J?.22:1.15,ut.color.set(J?11453678:16774374),Et.intensity=J?.1:.75},Ir=J=>{J!==vt&&(Kt&&It(null,!1),vt=J,J?d.add(ne.group):d.remove(ne.group),de.forEach(xt=>{xt.visible=!J}),m.uniforms.uOutside.value=J?1:0,pt(),wn(),ie=!1,pe())},Fi=new ResizeObserver(pe);Fi.observe(i);let Pi=new Aa,We=null,En=0,pi=Hm();return f.domElement.addEventListener("pointerdown",J=>{We=[J.clientX,J.clientY],En=J.timeStamp}),f.domElement.addEventListener("pointerup",J=>{if(!We||Math.hypot(J.clientX-We[0],J.clientY-We[1])>6||xn)return;let xt=f.domElement.getBoundingClientRect(),bt=([Ht,Zt])=>Pi.setFromCamera(new Ut((J.clientX+Ht-xt.left)/xt.width*2-1,1-(J.clientY+Zt-xt.top)/xt.height*2),kt);Kt&&Os();let Rt=Kt?tl():null,At=Ht=>{if(Rt.has(Ht))return!0;for(;Ht;Ht=Ht.parent)if(Uo(Ht))return!0;return!1},wt=Ht=>{for(;Ht;Ht=Ht.parent)if(!Ht.visible)return!1;return!0},Xt=Ht=>Pi.intersectObjects(Ht,!0).find(Zt=>!Zt.object.isSprite&&wt(Zt.object)&&(!Kt||Ci.every(te=>te.distanceToPoint(Zt.point)>=0)&&!At(Zt.object)));bt([0,0]);let Ct=Xt(d.children);if(Ct&&h&&!vt&&!Kt&&J.timeStamp-En<500){let Ht=Ct.point.clone();Ct.face&&Ht.addScaledVector(Ct.face.normal.clone().transformDirection(Ct.object.matrixWorld),20),d.worldToLocal(Ht);let Zt=Uf(Ht.x,Ht.z);Zt&&h(Zt);return}let Yt=Ya(Ct?.object);if(!Yt||Yt[0]==="surface"){let Ht=[];d.traverse(Zt=>{km(Zt.userData.tap)&&Ht.push(Zt)});for(let Zt of zm){bt(Zt);let te=Xt(Ht);if(te&&Ya(Xt(d.children)?.object)===Ya(te.object)){Yt=Ya(te.object);break}}}if(Kt&&J.isPrimary&&!Ct&&!Yt){bt([0,0]);let Ht=d.worldToLocal(Pi.ray.origin.clone()),Zt=d.worldToLocal(Pi.ray.at(1,new lt)).sub(Ht);if(!l0([Ht.x,Ht.z,Ht.y],[Zt.x,Zt.z,Zt.y],Kt.at,Kt.walls.map(te=>!te&&a0.includes(Kt.id)),e)){pi(J.clientX,J.clientY,J.timeStamp)&&h?.(null);return}}pi(),Yt&&c?.(...Yt)}),f.domElement.addEventListener("dblclick",()=>{ie=!1,pe()}),{set(J,xt){if(P.get(J)?.(xt),pt(),se&&!J.startsWith("okno:")){let bt=J.startsWith("roleta:"),Rt=Er.find(At=>At.id===J);bt?_e[J.slice(7)]=xt:Re[J]=Math.min(1,.015*((Rt??tr).glass??0)+(Rt?xt/60:xt)),hn=!0,ge&&!Dt&&(Dt=requestAnimationFrame(()=>{Dt=0,wn(),$t()}))}$t()},setNature(J){se&&(ge=J,wn(),$t())},setRoomLight(J,xt,bt=[255,253,250],Rt=1){let At=V.get(J)?.material;if(!At)return;At.emissive.setRGB(bt[0]/255,bt[1]/255,bt[2]/255,fe),At.emissiveMap=At.map;let wt=xt?.25+.55*Rt:0;At.emissiveIntensity=wt*(Ch.includes(J)?.08:1);let Xt={wc:B.setPlafon,spizarnia:it.setCeiling,kotlownia:rt.setCeiling,lazienka:k.setCeiling,wiatrolap:W.setCeiling,garderoba:z.setCeiling,salon:dt.setCeiling,pokoj_pd:Z.setCeiling,pokoj_pn:O.setCeiling}[J];Xt&&qe(J,"sufit",()=>Xt(xt,bt,Rt)),$t()},setLamp(J,xt,bt,Rt){let At={lustro_wc:B.setLamp,panele_pn:O.setTiles,pasek_pd:Z.setStrip}[J]??(ym.includes(J)&&((...wt)=>K.setLamp(J,...wt)));c0.includes(J)?dt.setLamp(J,xt,bt,Rt):J==="pasek_pd"?(At(xt,bt,Rt),qe("pokoj_pd",J,Z.adapt)):At&&qe(xs[J],J,()=>At(xt,bt,Rt)),$t()},setPicture(J,xt){Z.setPicture(J,xt),$t()},setOutside:Ir,zoomTo(J){vt||It(J)},setNight(J){J!==zt&&(zt=J,wn(),$t())},setOutdoor(J,xt,bt,Rt){(ji.some(At=>At.id===J)?gt:ne).set(J,xt,bt,Rt),$t()},setLeds(J,xt){c0.includes(J)?dt.setLeds(J,xt):(J==="pasek_pd"?Z:ne).setLeds(xt),$t()},setTv(J,xt){dt.setTv(J,xt),$t()},setAquarium(J,xt){dt.setAquarium(J,xt),$t()},setTime(J,xt){for(let bt of[dt,O,Z,K])bt.setTime(J,xt);$t()},setSeason(J){ne.setSeason(J),dt.setSeason(J),$t()},dispose(){Fi.disconnect(),cancelAnimationFrame(Wt),cancelAnimationFrame(Dt),cancelAnimationFrame(xn),q.dispose(),f.dispose(),f.forceContextLoss(),f.domElement.remove()}}}var ib=i=>Math.round(Math.asin(9/i)*1800/Math.PI)/10,Fh=[...Er.map(i=>({id:i.id,key:i.id,kind:"door",open:15,idle:15})),{id:tr.id,key:tr.id,kind:"door",open:.25,idle:.25},...$n.flatMap(i=>i.sashes.filter(Boolean).map(t=>({id:t,key:`okno:${t}`,kind:"window",open:ib(i.z1-i.z0),idle:0})))],Bh=$n.map(i=>i.id);function f0(i,t,e){let n=e?.state;return n==="on"||n==="open"?t?.open_angle??t?.tilt_angle??i.open:n==="off"||n==="closed"||t?.entity?0:i.idle}function d0(i){let t=i?.attributes?.current_position;return typeof t=="number"?1-t/100:i?.state==="closed"?1:0}function p0(i){let t=i?.attributes||{};return t.effect&&!/^(none|off|solid)$/i.test(t.effect)?null:t.rgb_color??[255,214,170]}function m0(i,t){return t[i?.season]?.state==="on"}function Ls(i,t){return t[i?.entity]?.state==="on"&&(!i.master||t[i.master]?.state==="on")}function g0(i,t,e){let n=t[i?.entity]?.state;return n===void 0?e:n==="below_horizon"||n==="on"}function zh(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in i&&i.BYTES_PER_ELEMENT===1}var kh=i=>i?`"${i}" `:"";function x0(i,t=""){if(typeof i!="boolean")throw new TypeError(kh(t)+"expected boolean, got type="+typeof i);return i}function Of(i,t=""){if(typeof i!="number")throw new TypeError(kh(t)+"expected number, got "+typeof i);if(!Number.isSafeInteger(i)||i<0)throw new RangeError(kh(t)+"expected integer >= 0, got "+i);return i}function bi(i,t,e=""){if(zh(i)&&(t===void 0||i.length===t))return i;t!==void 0&&Of(t,"length");let n=zh(i),s=t!==void 0?` of length ${t}`:"",r=n?`length=${i.length}`:`type=${typeof i}`,o=kh(e)+"expected Uint8Array"+s+", got "+r;throw n?new RangeError(o):new TypeError(o)}function Hh(i){return new Uint32Array(i.buffer,i.byteOffset,Math.floor(i.byteLength/4))}var sr=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function sb(i){return i<<24&4278190080|i<<8&16711680|i>>>8&65280|i>>>24&255}function rb(i){for(let t=0;t<i.length;t++)i[t]=sb(i[t]);return i}var Gh=sr?i=>i:rb;function Ar(i,t){return!i.byteLength||!t.byteLength?!1:i.buffer===t.buffer&&i.byteOffset<t.byteOffset+t.byteLength&&t.byteOffset<i.byteOffset+i.byteLength}function _0(i,t){if(i=bi(i),t=bi(t),i.length!==t.length)return!1;let e=0;for(let n=0;n<i.length;n++)e|=i[n]^t[n];return e===0}function Ff(i,t,e=0){for(let n=e;n<i.length;n++)if(zh(i[n]))throw new TypeError(t?"AAD expected as a single argument":"AAD not supported")}function ob(i){if(!i)return!0;let t=new Error("cannot encrypt() twice with same key + nonce");throw Object.defineProperty(t,"code",{value:"ERR_CIPHER_ENCRYPT_TWICE"}),t}var y0=(i,t)=>{function e(n,...s){if(bi(n,void 0,"key"),i.nonceLength!==void 0){let u=s[0];bi(u,i.varSizeNonce?void 0:i.nonceLength,"nonce"),s[0]=S0(u)}let r=i.tagLength,o=i.nonceLength!==void 0?1:0;i.withAAD||Ff(s,!1,o),i.withAAD&&s[o]!==void 0&&bi(s[o],void 0,"AAD");let l=t(n,...s),a=(u,f)=>{if(f!==void 0){if(u!==2)throw new TypeError("cipher output not supported");bi(f,void 0,"output")}},c=!1;return{encrypt(u,f){return c=ob(c),bi(u,void 0,"data"),a(l.encrypt.length,f),l.encrypt(u,f)},decrypt(u,f){if(bi(u,void 0,"data"),r&&u.length<r)throw new Error('"ciphertext" expected length >= tagLength='+r);return a(l.decrypt.length,f),l.decrypt(u,f)}}}return Object.assign(e,i),e};function v0(i,t,e=!0){if(Of(i,"expectedLength"),x0(e,"onlyAligned"),t===void 0)return new Uint8Array(i);if(bi(t,i,"output"),e&&!b0(t))throw new Error("invalid output, must be aligned");return t}function b0(i){return i.byteOffset%4===0}function S0(i){bi(i);let t=new Uint8Array(i.length);return t.set(i),t}function je(i,t){return i<<t|i>>>32-t}function Bf(i,t,e,n,s){let r=v0(i,t,!1);if(t&&(Ar(r,e)||Ar(r,n)))throw new RangeError("output overlapping key or nonce is not supported");if(t&&s&&Ar(r,s))throw new RangeError("output overlapping AAD is not supported");return r}var M0=4194304,Si=1/4194304,lb=1/4294967296;function w0(i,t){let e=0;for(let r=0;r<5;r++){let o=i[t+r]+e;e=Math.floor(o*Si),i[t+r]=o-e*M0}let n=i[t+5]+e;e=Math.floor(n/1048576),i[t+5]=n-e*1048576;let s=i[t]+e*5;e=Math.floor(s*Si),i[t]=s-e*M0;for(let r=1;r<5;r++){let o=i[t+r]+e;e=o>>>22,i[t+r]=o&4194303}n=i[t+5]+e,e=n>>>20,i[t+5]=n&1048575,s=i[t]+e*5,e=s>>>22,i[t]=s&4194303,i[t+1]+=e}function cb(i){let t=i[6],e=i[7],n=i[8],s=i[9],r=i[10],o=i[11],l=20*e,a=20*n,c=20*s,h=20*r,u=20*o;i[12]=t*t+e*u+n*h+s*c+r*a+o*l,i[13]=t*e+e*t+n*u+s*h+r*c+o*a,i[14]=t*n+e*e+n*t+s*u+r*h+o*c,i[15]=t*s+e*n+n*e+s*t+r*u+o*h,i[16]=t*r+e*s+n*n+s*e+r*t+o*u,i[17]=t*o+e*r+n*s+s*n+r*e+o*t,w0(i,12)}function zf(i,t,e){let n=i[0],s=i[1],r=i[2],o=i[3],l=i[4],a=i[5],c=i[6],h=i[7],u=i[8],f=i[9],p=i[10],d=i[11],y=i[12],m=i[13],g=i[14],v=i[15],T=i[16],_=i[17],E=20*h,w=20*u,x=20*f,S=20*p,Y=20*d,b=20*m,A=20*g,B=20*v,I=20*T,N=20*_;for(let C=0;C<e;C+=8){let D=t[C],L=t[C+1],U=t[C+2],R=t[C+3],V=t[C+4],K=t[C+5],O=t[C+6],Z=t[C+7];n+=D&4194303,s+=(D>>>22|L<<10)&4194303,r+=(L>>>12|U<<20)&4194303,o+=U>>>2&4194303,l+=(U>>>24|R<<8)&4194303,a+=R>>>14|262144;let k=V&4194303,W=(V>>>22|K<<10)&4194303,z=(K>>>12|O<<20)&4194303,it=O>>>2&4194303,rt=(O>>>24|Z<<8)&4194303,dt=Z>>>14|262144,gt=n*y+s*N+r*I+o*B+l*A+a*b+k*c+W*Y+z*S+it*x+rt*w+dt*E,pt=n*m+s*y+r*N+o*I+l*B+a*A+k*h+W*c+z*Y+it*S+rt*x+dt*w,Mt=n*g+s*m+r*y+o*N+l*I+a*B+k*u+W*h+z*c+it*Y+rt*S+dt*x,ht=n*v+s*g+r*m+o*y+l*N+a*I+k*f+W*u+z*h+it*c+rt*Y+dt*S,X=n*T+s*v+r*g+o*m+l*y+a*N+k*p+W*f+z*u+it*h+rt*c+dt*Y,G=n*_+s*T+r*v+o*g+l*m+a*y+k*d+W*p+z*f+it*u+rt*h+dt*c,F=gt*Si|0,H=pt*Si|0,et=Mt*Si|0,nt=ht*Si|0,tt=X*Si|0,mt=G*Si|0,Tt=(gt&4194303)+mt*20,ft=(pt&4194303)+F,j=(Mt&4194303)+H,Lt=(ht&4194303)+et,Ft=(X&4194303)+nt,qt=(G&4194303)+tt;n=(Tt&4194303)+(qt>>>22)*20,s=(ft&4194303)+(Tt>>>22),r=(j&4194303)+(ft>>>22),o=(Lt&4194303)+(j>>>22),l=(Ft&4194303)+(Lt>>>22),a=(qt&4194303)+(Ft>>>22)}i[0]=n,i[1]=s,i[2]=r,i[3]=o,i[4]=l,i[5]=a}function Vh(i,t,e,n,s,r=262144){let o=i[6],l=i[7],a=i[8],c=i[9],h=i[10],u=i[11],f=20*l,p=20*a,d=20*c,y=20*h,m=20*u,g=i[0]+(t&4194303),v=i[1]+((t>>>22|e<<10)&4194303),T=i[2]+((e>>>12|n<<20)&4194303),_=i[3]+(n>>>2&4194303),E=i[4]+((n>>>24|s<<8)&4194303),w=i[5]+(s>>>14|r),x=g*o+v*m+T*y+_*d+E*p+w*f,S=g*l+v*o+T*m+_*y+E*d+w*p,Y=g*a+v*l+T*o+_*m+E*y+w*d,b=g*c+v*a+T*l+_*o+E*m+w*y,A=g*h+v*c+T*a+_*l+E*o+w*m,B=g*u+v*h+T*c+_*a+E*l+w*o,I=x*Si|0,N=S*Si|0,C=Y*Si|0,D=b*Si|0,L=A*Si|0,U=B*Si|0,R=(x&4194303)+U*20,V=(S&4194303)+I,K=(Y&4194303)+N,O=(b&4194303)+C,Z=(A&4194303)+D,k=(B&4194303)+L;i[0]=(R&4194303)+(k>>>22)*20,i[1]=(V&4194303)+(R>>>22),i[2]=(K&4194303)+(V>>>22),i[3]=(O&4194303)+(K>>>22),i[4]=(Z&4194303)+(O>>>22),i[5]=(k&4194303)+(Z>>>22)}function kf(i,t,e,n,s,r){t&=268435455,e&=268435452,n&=268435452,s&=268435452,i.fill(0,0,6),i[6]=t&4194303,i[7]=(t>>>22|e<<10)&4194303,i[8]=(e>>>12|n<<20)&4194303,i[9]=n>>>2&4194303,i[10]=(n>>>24|s<<8)&4194303,i[11]=s>>>14,r&&cb(i)}function E0(i,t,e,n){w0(i,0);let s=i[0],r=i[1],o=i[2],l=i[3],a=i[4],c=i[5],h=s+5,u=h>>>22;h&=4194303;let f=r+u;u=f>>>22,f&=4194303;let p=o+u;u=p>>>22,p&=4194303;let d=l+u;u=d>>>22,d&=4194303;let y=a+u;u=y>>>22,y&=4194303;let m=c+u;u=m>>>20,m&=1048575;let g=-u,v=~g;s=s&v|h&g,r=r&v|f&g,o=o&v|p&g,l=l&v|d&g,a=a&v|y&g,c=c&v|m&g;let T=0;for(let _=0;_<4;_++){T=(_===0?(s|r<<22)>>>0:_===1?(r>>>10|o<<12)>>>0:_===2?(o>>>20|l<<2|a<<24)>>>0:(a>>>8|c<<14)>>>0)+t[_]+Math.floor(T*lb);let w=T|0;e[n+_*4]=w,e[n+_*4+1]=w>>>8,e[n+_*4+2]=w>>>16,e[n+_*4+3]=w>>>24}}function Za(i,t,e,n,s,r=20){let o=i[0],l=i[1],a=i[2],c=i[3],h=t[0],u=t[1],f=t[2],p=t[3],d=t[4],y=t[5],m=t[6],g=t[7],v=s,T=e[0],_=e[1],E=e[2],w=o,x=l,S=a,Y=c,b=h,A=u,B=f,I=p,N=d,C=y,D=m,L=g,U=v,R=T,V=_,K=E;for(let Z=0;Z<r;Z+=2)w=w+b|0,U=je(U^w,16),N=N+U|0,b=je(b^N,12),w=w+b|0,U=je(U^w,8),N=N+U|0,b=je(b^N,7),x=x+A|0,R=je(R^x,16),C=C+R|0,A=je(A^C,12),x=x+A|0,R=je(R^x,8),C=C+R|0,A=je(A^C,7),S=S+B|0,V=je(V^S,16),D=D+V|0,B=je(B^D,12),S=S+B|0,V=je(V^S,8),D=D+V|0,B=je(B^D,7),Y=Y+I|0,K=je(K^Y,16),L=L+K|0,I=je(I^L,12),Y=Y+I|0,K=je(K^Y,8),L=L+K|0,I=je(I^L,7),w=w+A|0,K=je(K^w,16),D=D+K|0,A=je(A^D,12),w=w+A|0,K=je(K^w,8),D=D+K|0,A=je(A^D,7),x=x+B|0,U=je(U^x,16),L=L+U|0,B=je(B^L,12),x=x+B|0,U=je(U^x,8),L=L+U|0,B=je(B^L,7),S=S+I|0,R=je(R^S,16),N=N+R|0,I=je(I^N,12),S=S+I|0,R=je(R^S,8),N=N+R|0,I=je(I^N,7),Y=Y+b|0,V=je(V^Y,16),C=C+V|0,b=je(b^C,12),Y=Y+b|0,V=je(V^Y,8),C=C+V|0,b=je(b^C,7);let O=0;n[O++]=o+w|0,n[O++]=l+x|0,n[O++]=a+S|0,n[O++]=c+Y|0,n[O++]=h+b|0,n[O++]=u+A|0,n[O++]=f+B|0,n[O++]=p+I|0,n[O++]=d+N|0,n[O++]=y+C|0,n[O++]=m+D|0,n[O++]=g+L|0,n[O++]=v+U|0,n[O++]=T+R|0,n[O++]=_+V|0,n[O++]=E+K|0}var Ds=Uint32Array.of(1634760805,857760878,2036477234,1797285236),di=new Uint32Array(8),Ji=new Uint32Array(3),rr=new Uint32Array(4),hb=rr.subarray(1),or=new Uint8Array(64),fn=new Uint32Array(or.buffer),N0=new Uint8Array(4096),T0=new Int32Array(N0.buffer),Ns=new Float64Array(18),Rr=new Uint32Array(4),Hf=new Uint8Array(16);function Dn(i,t){return i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24}var ub=4294967294*64;function A0(i){if(i>ub)throw new Error("arx: counter overflow")}function R0(i,t,e){i.length!==32&&bi(i,32,"arx key");for(let n=0;n<8;n++)di[n]=Dn(i,n*4);if(e){if(t.length!==24)throw new Error("arx: extended nonce must be 24 bytes");for(let n=0;n<4;n++)rr[n]=Dn(t,n*4);Za(Ds,di,hb,fn,rr[0]),di[0]=fn[0]-Ds[0]|0,di[1]=fn[1]-Ds[1]|0,di[2]=fn[2]-Ds[2]|0,di[3]=fn[3]-Ds[3]|0,di[4]=fn[12]-rr[0]|0,di[5]=fn[13]-rr[1]|0,di[6]=fn[14]-rr[2]|0,di[7]=fn[15]-rr[3]|0,Ji[0]=0,Ji[1]=Dn(t,16),Ji[2]=Dn(t,20)}else{if(t.length!==12)throw new Error("arx: nonce must be 12 or 16 bytes");Ji[0]=Dn(t,0),Ji[1]=Dn(t,4),Ji[2]=Dn(t,8)}}function C0(i,t){let e=i.length,n=e-e%64,s=1;if(n>0)if(sr&&((i.byteOffset|t.byteOffset)&3)===0){let o=Hh(i),l=Hh(t),a=n/4;for(let c=0;c<a;c+=16,s++){Za(Ds,di,Ji,fn,s);for(let h=0;h<16;h++)l[c+h]=o[c+h]^fn[h]}}else for(let o=0;o<n;o+=64,s++){Za(Ds,di,Ji,fn,s),sr||Gh(fn);for(let l=0;l<64;l++)t[o+l]=i[o+l]^or[l]}let r=e-n;if(r>0){Za(Ds,di,Ji,fn,s),sr||Gh(fn);for(let o=0;o<r;o++)t[n+o]=i[n+o]^or[o]}}function P0(i){let t=i.length,e=0;if(t>=128&&sr){let r=t-t%32;if((i.byteOffset&3)===0)zf(Ns,new Int32Array(i.buffer,i.byteOffset,r/4),r/4),e=r;else{for(;e<r;){let o=Math.min(4096,r-e);N0.set(i.subarray(e,e+o)),zf(Ns,T0,o>>>2),e+=o}T0.fill(0)}}let n=t-t%16;for(;e<n;e+=16)Vh(Ns,Dn(i,e),Dn(i,e+4),Dn(i,e+8),Dn(i,e+12));let s=t-n;if(s>0){fn.fill(0,0,4);for(let r=0;r<s;r++)or[r]=i[n+r];Vh(Ns,Dn(or,0),Dn(or,4),Dn(or,8),Dn(or,12))}}function I0(i,t,e,n,s){let r=t?t.length:0,o=sr&&(i.length>=128||r>=128);if(s){for(let l=0;l<4;l++)Rr[l]=Dn(s,16+l*4)>>>0;kf(Ns,Dn(s,0),Dn(s,4),Dn(s,8),Dn(s,12),o)}else Za(Ds,di,Ji,fn,0),Rr[0]=fn[4],Rr[1]=fn[5],Rr[2]=fn[6],Rr[3]=fn[7],kf(Ns,fn[0]|0,fn[1]|0,fn[2]|0,fn[3]|0,o);r>0&&P0(t),i.length>0&&P0(i),Vh(Ns,r|0,Math.floor(r/4294967296)|0,i.length|0,Math.floor(i.length/4294967296)|0),E0(Ns,Rr,e,n)}function L0(i){di.fill(0),Ji.fill(0),rr.fill(0),fn.fill(0),Ns.fill(0),Rr.fill(0),i&&Hf.fill(0)}function D0(i){return i===void 0?void 0:bi(i,void 0,"AAD").subarray(0,i.length)}function fb(i){return(t,e,n,...s)=>(Ff(s,!0),{encrypt(r,o){let l=D0(n),a=r.length;A0(a);let c=Bf(a+16,o,t,e,l),h=c.subarray(0,a);try{R0(t,e,i);let u=r;return o&&Ar(r,h)&&r.byteOffset<h.byteOffset&&(h.set(r),u=h),C0(u,h),I0(h,l,c,a),c}finally{L0(!1)}},decrypt(r,o){let l=D0(n),a=r.length-16;A0(a);let c=Bf(a,o,t,e),h=r.subarray(0,a),u=r.subarray(a);try{if(R0(t,e,i),I0(h,l,Hf,0),!_0(u,Hf))throw new Error("invalid tag");let f=h;return o&&Ar(h,c)&&h.byteOffset<c.byteOffset&&(c.set(h),f=c),C0(f,c),c}finally{L0(!0)}}})}var U0=y0({blockSize:64,nonceLength:24,tagLength:16,withAAD:!0},fb(!0));var O0=24,db=i=>{if(!/^[0-9a-f]{64}$/i.test(i))throw new Error("pictures_key: 64 znaki szesnastkowe");return Uint8Array.from(i.match(/../g),t=>parseInt(t,16))};function F0(i,t){let e=new Uint8Array(i),n=t?U0(db(t),e.subarray(0,O0)).decrypt(e.subarray(O0)):e;return JSON.parse(new TextDecoder().decode(n))}function B0(i,t){let e=[...String(i).matchAll(/rgb\((\d+),(\d+),(\d+)\)/g)].map(n=>[+n[1],+n[2],+n[3]]);return e.length?t?Array.from({length:t},(n,s)=>e[Math.min(e.length-1,Math.floor((s+.5)*e.length/t))]):e:null}var pb=100,mb=6e3;function z0(i,t){let e,n,s,r=0,o=!1,l=Date.now(),a=()=>{l=Date.now();let h=new URL(`/api/wled_ws/${encodeURIComponent(i)}`,location.href);h.protocol=h.protocol==="https:"?"wss:":"ws:";let u=e=new WebSocket(h);u.onmessage=f=>{o||u!==e||(l=Date.now(),n=f.data,r||(r=setTimeout(()=>{r=0,!o&&n!==s&&t(s=n)},pb)))}},c=setInterval(()=>{if(document.hidden){l=0,e?.close();return}Date.now()-l<mb||(s&&t(s=null),e?.close(),a())},2e3);return a(),()=>{o=!0,clearInterval(c),clearTimeout(r),e?.close()}}var gb={light:["mdi:lightbulb-outline","💡"],input_boolean:["mdi:toggle-switch-outline","⚙️"],sensor:["mdi:thermometer","🌡️"],climate:["mdi:thermostat","🌡️"],switch:["mdi:power-plug-outline","🔌"],cover:["mdi:window-shutter","▤"]},xb=500,_b=700,yb=5*6e4,H0=1e3,vb={heat:"Grzanie",off:"Wył.",cool:"Chłodzenie",auto:"Auto",heat_cool:"Auto",dry:"Osuszanie",fan_only:"Nawiew"},bb={none:"Zwykły",away:"Poza domem",activity:"Aktywność",home:"W domu",eco:"Eko",comfort:"Komfort",sleep:"Sen",boost:"Boost"},Sb={auto:"Auto",quiet:"Cichy",low:"Niski",medium_low:"Średnio niski",medium:"Średni",medium_high:"Średnio wysoki",high:"Wysoki",turbo:"Turbo"},Po=i=>typeof i=="string"?{entity:i}:i,Mb=({kind:i,entity:t,slider:e,toggle:n,hold:s,modes:r})=>{if(i)return i;let o=t.split(".")[0];return s?"gate":o==="cover"?"cover":o==="climate"&&r?"modes":o==="light"?e?"slider":"switch":o==="climate"?"thermostat":o==="input_boolean"||o==="switch"&&n?"switch":o==="sensor"?"chip":"info"},k0=i=>String(i??"–").replace(".",","),gs=i=>!i||i.state==="unavailable"||i.state==="unknown",Wh=i=>({opening:"otwiera się",closing:"zamyka się"})[i?.state];function ja(i,t,e){let n=!1,s;i.addEventListener("pointerdown",()=>{n=!1,clearTimeout(s),e&&(s=setTimeout(()=>{n=!0,e()},xb))});for(let r of["pointerup","pointerleave","pointercancel"])i.addEventListener(r,()=>clearTimeout(s));i.addEventListener("contextmenu",r=>r.preventDefault()),i.addEventListener("click",()=>{n||t(),n=!1})}function Qi({entity:i,icon:t},e){let[n,s]=gb[i?.split(".")[0]]??["mdi:circle-small","•"],r=customElements.get("ha-icon"),o=Object.assign(document.createElement(r?"ha-icon":"span"),{className:"icon"});r?o.setAttribute("icon",t||n):o.textContent=s,e.appendChild(o)}var wb=(i,t)=>i?.state==="active"&&i.attributes?.finishes_at?Math.max(0,Math.round((new Date(i.attributes.finishes_at)-t)/1e3)):0,Eb=i=>[...i>=3600?[Math.floor(i/3600)]:[],Math.floor(i/60)%60,i%60].map((t,e)=>e?String(t).padStart(2,"0"):t).join(":"),Tb=i=>String(i||"").split(":").reduce((t,e)=>t*60+ +e,0);function Ab(i,t,e,n=96){let s=i.map(p=>[(p.lu??p.lc)*1e3,parseFloat(p.s)]).filter(p=>Number.isFinite(p[1])&&Number.isFinite(p[0]));if(!s.length)return null;let r=[],o=0,l=s[0][1];for(let p=0;p<n;p++){let d=t+(e-t)*(p+1)/n,y=0,m=0;for(;o<s.length&&s[o][0]<=d;)l=s[o++][1],y+=l,m++;r.push(m?y/m:l)}let a=Math.min(...r),c=Math.max(...r),h=Math.max(.1,(c-a)*.1),u=a-h,f=c+h;return{low:a,high:c,points:r.map((p,d)=>[d/(n-1),(p-u)/(f-u)])}}function Gf(i,{onToggle:t,onMore:e,onCall:n,onHistory:s,onHide:r,dock:o=!1}){let l=i.appendChild(document.createElement("div"));l.className=o?"popup dock":"popup",l.hidden=!0;let a=(b,A,B,I={})=>B.appendChild(Object.assign(document.createElement(b),{className:A},I)),c=a("div","sheet",l),h=a("header","",c),u=a("b","",h),f=a("button","close",h,{type:"button",textContent:"✕"}),p=a("div","list",c);f.setAttribute("aria-label","Zamknij");let d=null,y=null,m=[],g=null,v=0,T=()=>{l.hidden=!0,clearInterval(g),m.forEach(b=>b.stop?.())};f.onclick=()=>{T(),r?.()},l.onclick=b=>{b.target===l&&T()};for(let b of["pointerdown","pointermove","keydown"])l.addEventListener(b,()=>{v=Date.now()});let _=({entity:b,name:A})=>A||y?.states[b]?.attributes?.friendly_name||b,E=gs,w=(b,A,B)=>ja(b,B,()=>e(A)),x=(b,A)=>{let B=a("div",`choice wide ${b}`,p),I=A&&a("small","",B,{textContent:A}),N=a("div","row",B),C=null,D=0,L,U=[];return{set(R,V,K,O=!1){B.hidden=!R?.length,I&&(I.hidden=B.hidden);let Z=JSON.stringify(R);Z!==L&&(L=Z,N.replaceChildren(),U=(R||[]).map(W=>{let z=a("button","option",N,{type:"button"});return W.icon&&Qi({icon:W.icon},z),a("span","",z,{textContent:W.name}),z.onclick=()=>{C=W.value,D=Date.now()+4e3,k(),z.send(W.value)},z}));let k=()=>U.forEach((W,z)=>{let it=R[z].value===(C??V);W.classList.toggle("on",it),W.setAttribute("aria-pressed",it)});(C===V||Date.now()>D)&&(C=null),U.forEach(W=>{W.disabled=O,W.send=K}),k()}}},S={chip(b){let A=a("button","chip",p,{type:"button"});Qi(b,A);let B=a("span","",A);w(A,b.entity,()=>e(b.entity));let I=()=>{let N=y?.states[b.entity];B.textContent=E(N)?`${_(b)}: niedostępne`:`${N.state} ${N.attributes?.unit_of_measurement??""}`.trim(),A.title=_(b)};return b.graph?[{draw:I},S.graph(b)]:{draw:I}},graph(b){let A=a("button","tile wide graph",p,{type:"button"}),B=a("div","top",A),I=a("span","name",B),N=a("span","value",B),C=A.appendChild(document.createElementNS("http://www.w3.org/2000/svg","svg"));C.setAttribute("viewBox","0 0 300 70"),C.setAttribute("preserveAspectRatio","none");let[D,L]=["fill","line"].map(K=>{let O=document.createElementNS("http://www.w3.org/2000/svg","path");return O.setAttribute("class",K),C.appendChild(O),O});w(A,b.entity,()=>e(b.entity));let U=!0,R=async()=>{let K=Date.now(),O=K-24*36e5;try{let Z=(await s(b.entity,new Date(O),new Date(K)))?.[b.entity]||[],k=Ab(Z,O,K);if(!U)return;if(!k){N.textContent="brak danych";return}let W=k.points.map(([z,it],rt)=>`${rt?"L":"M"}${(z*300).toFixed(1)} ${(68-it*64).toFixed(1)}`).join("");L.setAttribute("d",W),D.setAttribute("d",W+"L300 70L0 70Z"),N.textContent=`${k.low.toFixed(1)}–${k.high.toFixed(1)} ${y?.states[b.entity]?.attributes?.unit_of_measurement??""}`}catch{U&&(N.textContent="brak historii")}};R();let V=setInterval(R,yb);return{draw(){I.textContent=`${_(b)}, 24 h`},stop(){U=!1,clearInterval(V)}}},info(b){let A=a("button",`tile${b.wide?" wide":""}`,p,{type:"button"});Qi(b,A);let B=a("span","name",A),I=a("span","value",A);return w(A,b.entity,()=>e(b.entity)),{draw(){let N=y?.states[b.entity];B.textContent=_(b),A.classList.toggle("on",N?.state==="on"),I.textContent=E(N)?"niedostępne":N.state==="on"?"wł.":N.state==="off"?"wył.":N.state}}},switch(b){let A=a("button",`tile${b.wide?" wide":""}`,p,{type:"button"});Qi(b,A);let B=a("span","name",A),I=a("span","value",A);w(A,b.entity,()=>{E(y?.states[b.entity])||t(b.entity)});let N=b.timer&&a("div","timer wide",p),C=N&&a("i","",N),D=N&&a("span","",N),L=()=>{if(!N)return;let U=y?.states[b.timer],R=wb(U,Date.now()),V=Tb(U?.attributes?.duration);N.hidden=y?.states[b.entity]?.state!=="on"||!R,D.textContent=`${_(b)}: zostało ${Eb(R)}`,C.style.width=`${V?Math.min(100,R/V*100):0}%`};return{tick:L,draw(){let U=y?.states[b.entity],R=U?.state==="on",V=U?.attributes?.brightness;B.textContent=_(b),A.classList.toggle("on",R),A.disabled=E(U),I.textContent=E(U)?"niedostępne":R?V?`${Math.round(V/2.55)}%`:"wł.":"wył.",L()}}},slider(b){let A=a("div",`tile slider${b.wide?" wide":""}`,p),B=a("i","",A),I=a("span","name",A),N=a("span","value",A),C=a("input","",A,{type:"range",min:0,max:100,step:1}),D=a("button","power",A,{type:"button"});Qi(b,D),C.setAttribute("aria-label",_(b)),D.setAttribute("aria-label",`${_(b)}: włącz lub wyłącz`);let L=0,U=V=>{B.style.width=`${V}%`,N.textContent=V?`${V}%`:"wył.",A.classList.toggle("on",V>0)};C.oninput=()=>{L=Date.now()+6e4,U(+C.value)},C.onchange=()=>{L=Date.now()+1500;let V=+C.value;n("light",V?"turn_on":"turn_off",{entity_id:b.entity,...V&&{brightness_pct:V}})},w(D,b.entity,()=>{L=0,t(b.entity)});let R=()=>{let V=y?.states[b.entity];if(I.textContent=_(b),C.disabled=D.disabled=E(V),E(V)){B.style.width=0,N.textContent="niedostępne";return}if(Date.now()<L)return;let K=V.state==="on"?Math.max(1,Math.round((V.attributes?.brightness??255)/2.55)):0;C.value=K,U(K)};return{draw:R,tick:R}},thermostat(b){let A=a("div","tile wide thermostat",p);Qi(b,A);let B=a("button","name",A,{type:"button"}),I=a("span","",B),N=a("small","",B),[C,D,L]=[a("button","step",A,{type:"button",textContent:"−"}),a("span","target",A),a("button","step",A,{type:"button",textContent:"+"})];C.setAttribute("aria-label","Zmniejsz temperaturę"),L.setAttribute("aria-label","Zwiększ temperaturę"),w(B,b.entity,()=>e(b.entity));let U=null,R=null,V=0,K=Z=>{let k=y?.states[b.entity]?.attributes||{},W=k.target_temp_step||.5,z=U??k.temperature;z!=null&&(U=+Math.min(k.max_temp??99,Math.max(k.min_temp??0,z+Z*W)).toFixed(2),V=1/0,O(),clearTimeout(R),R=setTimeout(()=>{R=null,V=Date.now()+3e3,n("climate","set_temperature",{entity_id:b.entity,temperature:U})},_b))};C.onclick=()=>K(-1),L.onclick=()=>K(1);let O=()=>{let Z=y?.states[b.entity],k=Z?.attributes||{};U!==null&&(Date.now()>V||V!==1/0&&k.temperature===U)&&(U=null),I.textContent=b.modes?"Temperatura":_(b),C.disabled=L.disabled=E(Z)||(k.temperature??null)===null,N.textContent=E(Z)?"niedostępne":`teraz ${k0(k.current_temperature)} °C, ${Z.state==="off"?"wyłączone":{heating:"grzeje",cooling:"chłodzi",drying:"osusza",fan:"wieje"}[k.hvac_action]||(Z.state==="heat"?"nie grzeje":"czeka")}`,D.textContent=`${k0(U??k.temperature)} °C`};return{draw:O,tick:O}},modes(b){let A=S.thermostat(b),B=[["hvac_modes","",vb,"set_hvac_mode","hvac_mode"],["preset_modes","Program",bb,"set_preset_mode","preset_mode"],["fan_modes","Wentylator",Sb,"set_fan_mode","fan_mode"]].map(([N,C,D,L,U])=>({row:x(N,C),key:N,names:D,service:L,field:U})),I=()=>{A.draw();let N=y?.states[b.entity],C=N?.attributes||{};for(let{row:D,key:L,names:U,service:R,field:V}of B)D.set((C[L]||[]).map(K=>({value:K,name:U[K]||K})),V==="hvac_mode"?N?.state:C[V],K=>n("climate",R,{entity_id:b.entity,[V]:K}),E(N))};return{draw:I,tick:I}},cover(b){let A=a("div","tile slider wide cover",p),B=a("i","",A),I=a("span","name",A,{textContent:"Otwarcie"}),N=a("span","value",A),C=a("input","",A,{type:"range",min:0,max:100,step:5});C.setAttribute("aria-label",`${_(b)}: otwarcie`);let D=a("div","row wide",p),L=0,U=(O,Z)=>n("cover",O,{entity_id:b.entity,...Z}),R=[["Otwórz","open_cover"],["Stop","stop_cover"],["Zamknij","close_cover"]].map(([O,Z])=>a("button","option",D,{type:"button",textContent:O,onclick:()=>{L=0,U(Z)}})),V=O=>{B.style.width=`${O}%`,N.textContent=O?`${O}%`:"zamknięta"};C.oninput=()=>{L=Date.now()+6e4,V(+C.value)},C.onchange=()=>{L=Date.now()+2e3,U("set_cover_position",{position:+C.value})};let K=()=>{let O=y?.states[b.entity];if(C.disabled=E(O),R.forEach(k=>{k.disabled=E(O)}),I.textContent=Wh(O)||"Otwarcie",E(O)){B.style.width=0,N.textContent="niedostępna";return}if(Date.now()<L)return;let Z=O.attributes?.current_position??(O.state==="closed"?0:100);C.value=Z,V(Z)};return{draw:K,tick:K}},gate(b){let A=a("button","confirm wide",p,{type:"button"}),B=a("i","",A),I=a("span","",A),N=a("button","option wide",p,{type:"button",textContent:"Stop"}),C=!b.entity.startsWith("cover."),D=null,L=0,U=()=>{let O=y?.states[b.entity];D=null,A.classList.remove("go"),!E(O)&&(C?n("homeassistant","turn_on",{entity_id:b.entity}):n("cover",O.state==="closed"?"open_cover":"close_cover",{entity_id:b.entity}),L=Date.now()+2500,K())},R=()=>{clearTimeout(D),D=null,A.classList.remove("go")},V=()=>{A.disabled||D||(A.classList.add("go"),D=setTimeout(U,H0))};A.addEventListener("pointerdown",V),A.addEventListener("contextmenu",O=>O.preventDefault()),A.addEventListener("keydown",O=>{(O.key===" "||O.key==="Enter")&&(O.preventDefault(),O.repeat||V())});for(let O of["pointerup","pointerleave","pointercancel","keyup","blur"])A.addEventListener(O,R);N.onclick=()=>n("cover","stop_cover",{entity_id:b.entity});let K=()=>{let O=y?.states[b.entity],Z=Wh(O);N.hidden=C||!Z,A.disabled=E(O)||!!Z||Date.now()<L,I.textContent=E(O)?"Niedostępna":Z?Z[0].toUpperCase()+Z.slice(1):Date.now()<L?"Wysłano":`Przytrzymaj, aby ${C||O.state==="closed"?"otworzyć":"zamknąć"}`};return{draw:K,tick:K,stop:R}},ventilation(b){let A=R=>y?.states[R],B=R=>A(R)?.state==="on",I=(R,V=1)=>{let K=A(R);return E(K)?"–":`${Number.isFinite(+K.state)?(+K.state).toFixed(V).replace(".",","):K.state} ${K.attributes?.unit_of_measurement??""}`.trim()},N=a("div","row wide vent",p),C=[["power","ON/OFF","mdi:power"],["bypass","Bypass","mdi:arrow-decision"],["winter","Zima","mdi:snowflake"],["auto","Auto","mdi:home-floor-a"]].filter(([R])=>b[R]).map(([R,V,K])=>{let O=a("button","option",N,{type:"button"}),Z=a("span","mark",O),k=a("span","",O),W;return w(O,b[R],()=>t(b[R])),()=>{let z=B(b[R]),it=R==="winter";O.disabled=E(A(b[R])),O.classList.toggle("on",z||it),O.classList.toggle("off",R==="power"&&!z);let rt=it&&!z?"mdi:weather-sunny":K;rt!==W&&(W=rt,Z.replaceChildren(),Qi({icon:rt},Z)),k.textContent=it&&!z?"Lato":V}}),D=a("div","flow wide",p);D.innerHTML=`<svg viewBox="0 0 360 212" role="img" aria-label="Przepływ powietrza przez rekuperator">
        <defs><linearGradient id="vent-in"><stop offset=".25" stop-color="#5aa9ff"/><stop offset=".75" stop-color="#ffb35c"/></linearGradient><linearGradient id="vent-out"><stop offset=".25" stop-color="#8fa3bd"/><stop offset=".75" stop-color="#ff7d66"/></linearGradient></defs>
        <rect class="unit" x="106" y="30" width="148" height="116" rx="12"/><path class="core" d="M180 42L226 88L180 134L134 88Z"/>
        <path class="pipe" stroke="url(#vent-in)" d="M8 54H132L228 122H352"/><path class="pipe" stroke="url(#vent-out)" d="M352 54H228L132 122H8"/>
        <path class="tip" fill="#ffb35c" d="M344 115L356 122L344 129Z"/><path class="tip" fill="#8fa3bd" d="M16 115L4 122L16 129Z"/>
        <g class="text"><text x="6" y="18">Czerpnia</text><text class="v" data-k="outdoor" x="6" y="42"/><text x="354" y="18" text-anchor="end">Wywiew</text><text class="v" data-k="extract" x="354" y="42" text-anchor="end"/>
        <text x="6" y="104">Wyrzutnia</text><text class="v" data-k="exhaust" x="6" y="148"/><text x="354" y="104" text-anchor="end">Nawiew</text><text class="v" data-k="supply" x="354" y="148" text-anchor="end"/>
        <text class="d" data-k="extract_flow" x="354" y="76" text-anchor="end"/><text class="d" data-k="supply_flow" x="354" y="166" text-anchor="end"/>
        <text x="180" y="18" text-anchor="middle" data-k="consumption"/><text class="flag" data-f="bypass_open" x="98" y="180" text-anchor="end">Bypass</text><text class="flag" data-f="frost" x="98" y="200" text-anchor="end">Ochrona FPX</text>
        <text class="v" data-k="recovered" x="180" y="172" text-anchor="middle"/><text data-k="efficiency" x="180" y="194" text-anchor="middle"/></g></svg>`;let L=(R,V)=>{D.querySelector(`[data-k=${R}]`).textContent=V},U=x("vent","");return{draw(){C.forEach(R=>R());for(let R of["outdoor","extract","supply","exhaust"])L(R,I(b[R]));for(let R of["supply","extract"])L(`${R}_flow`,`${I(b[`${R}_flow`],0)}${b[`${R}_speed`]?` · ${I(b[`${R}_speed`],0)}`:""}`);L("consumption",E(A(b.consumption))?"":`pobiera ${I(b.consumption,0)}`),L("recovered",`odzysk ${I(b.recovered,0)}`),L("efficiency",`sprawność ${I(b.efficiency)}`);for(let R of["bypass_open","frost"]){let V=A(b[R])?.state;D.querySelector(`[data-f=${R}]`).classList.toggle("lit",V==="on"||V==="1")}D.classList.toggle("run",b.running?B(b.running):B(b.power)),U.set((b.modes||[]).map(R=>typeof R=="string"?{value:R,name:R}:{value:R.option,name:R.name||R.option,icon:R.icon}),A(b.mode)?.state,R=>n("select","select_option",{entity_id:b.mode,option:R}),E(A(b.mode)))}}}},Y=()=>{l.hidden||m.forEach(b=>b.draw())};return{open(b){T(),d=b,p.replaceChildren(),u.textContent=b.title||"Akwarium",m=(b.entities||[]).map(Po).flatMap(A=>S[Mb(A)](A)),l.hidden=!1,c.scrollTop=0,v=Date.now(),Y(),g=setInterval(()=>{m.forEach(A=>A.tick?.()),d.auto_close&&Date.now()-v>d.auto_close*1e3&&T()},1e3)},update(b){y=b,Y()},hide:T,height:()=>l.hidden?0:c.offsetHeight+14}}var G0=`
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
  .popup .confirm i{position:absolute;inset:0;background:#a8641b;transform:scaleX(0);transform-origin:left}.popup .confirm.go i{transform:scaleX(1);transition:transform ${H0}ms linear}
  .popup .flow svg{height:auto;margin:4px 0}.popup .flow .unit{fill:#1a2436;stroke:rgba(var(--a),.35)}.popup .flow .core{fill:#0f1623;stroke:rgba(var(--a),.35)}
  .popup .flow .pipe{fill:none;stroke-width:9;stroke-linejoin:round;opacity:.35}.popup .flow.run .pipe{opacity:.95}.popup .flow text{fill:#b7c3d4;font-size:13px}.popup .flow .v{fill:#f4f7ff;font-size:17px;font-weight:650}.popup .flow .flag{opacity:.4}.popup .flow .flag.lit{opacity:1;fill:#ffa53c;font-weight:650}`;var Io=86,Lo=99,V0=Lo*.75,Rb=56,W0=4,X0="43,2 84,26 84,73 43,97 2,73 2,26",Cb={cover:"mdi:window-shutter",climate:"mdi:thermometer",light:"mdi:lightbulb-outline",script:"mdi:play-circle-outline",input_boolean:"mdi:toggle-switch-outline",switch:"mdi:power",media_player:"mdi:television",sensor:"mdi:gauge",binary_sensor:"mdi:window-open-variant"},Wf=i=>i.entity?.split(".")[0],Vf=i=>Number.isFinite(i)?`${i.toFixed(1).replace(".",",")}°`:"–";function Pb(i){let t=[];for(let e=0;t.length<i;e++){let n=e%2?3:2,s=Math.min(n,i-t.length);for(let r=0;r<s;r++)t.push([r+(3-s)-(n===2?.5:0),e])}return t}var q0=(i,t)=>[...i.slice(0,W0),t,...i.slice(W0)],Xf=(i,t)=>i.master?Ls(i,t):t[i.entity]?.state==="on",qf=i=>!gs(i)&&i.state!=="closed",Ib=i=>i?.attributes?.current_position??(qf(i)?100:0);function Y0(i,t){let e=t[i.entity],n=e?.attributes||{},s=Wf(i),r={label:i.name||n.friendly_name||i.entity,icon:i.icon||Cb[s],tone:""};if(s==="script")return{...r,sub:e?.state==="on"?"trwa":i.hold?"otwórz":"uruchom"};if(gs(e))return{...r,sub:"brak",tone:"dead"};if(s==="cover"){let l=qf(e),a=Wh(e);if(i.hold)return{...r,sub:a||(l?"otwarta":"zamknięta"),tone:l?"bad":""};let c=Ib(e);return{...r,...c>0&&{big:`${c}%`,icon:null},sub:a||(l?i.all?"otwarte":"otwarta":i.all?"zamknięte":"zamknięta"),tone:l?"on":"",fill:1-c/100}}if(s==="climate"){let l=e.state==="off";return{...r,icon:null,big:Vf(n.current_temperature),sub:l?"wył.":`cel ${Vf(n.temperature)}`,tone:n.hvac_action==="heating"?"heat":l?"":n.hvac_action==="cooling"?"on":""}}if(s==="binary_sensor")return{...r,sub:e.state==="on"?i.text||"otwarte":"zamknięte",tone:e.state==="on"?"bad":""};if(s==="sensor")return{...r,big:e.state,icon:null,sub:n.unit_of_measurement||""};let o=s==="media_player"?e.state!=="off"&&e.state!=="standby":Xf(i,t);return{...r,sub:o?"wł.":"wył.",tone:o?"on":""}}var Lb=(i,t)=>(i||[]).map(Po).filter(e=>{let n=t[e.entity];return!gs(n)&&!["off","closed"].includes(n.state)});function Db(i,t){let e=Lb(i,t),n={label:"Menu",icon:"mdi:menu",tone:""};if(!e.length)return n;if(e.length>1)return{...n,icon:"mdi:alert-outline",sub:`otwarte: ${e.length}`,tone:"bad"};let{label:s,icon:r,sub:o}=Y0({hold:!0,...e[0]},t);return{label:s,icon:r,sub:o,tone:"bad"}}function Nb(i,t){let e=(i.items||[]).map(Po),n={label:i.name,icon:i.icon,tone:"",sub:""};if(i.popup){let a=t[i.entity];return{...n,sub:gs(a)?"":a.state}}let s=a=>e.filter(c=>Wf(c)===a),r=s("cover"),o=s("climate"),l=s("light");if(r.length){let a=r.filter(c=>qf(t[c.entity])).length;return{...n,sub:a?`otwarte: ${a}`:"zamknięte",tone:a?i.hold?"bad":"on":""}}if(o.length)return{...n,sub:Vf(t[o[0].entity]?.attributes?.current_temperature),tone:o.some(a=>t[a.entity]?.attributes?.hvac_action==="heating")?"heat":""};if(l.length){let a=[...l,...s("switch")].filter(c=>Xf(c,t)).length;return{...n,sub:a?`świeci: ${a}`:"zgaszone",tone:a?"on":""}}return n}function $0(i,t,{onToggle:e,onOff:n,onMore:s,onPick:r,onUnpick:o,onPopup:l,onOpen:a}){let c=(C,D,L)=>L.appendChild(Object.assign(document.createElement(C),{className:D})),h=c("div","hive-dim",i),u=c("nav","hive",i);u.setAttribute("aria-label","Sterowanie domem");let f={},p=null,d=null,y=null,m=[],g=null,v=0,T=t.groups||[],_=()=>(t.rooms?.[p]||[]).map(Po),E=C=>({view:()=>Y0(C,f),item:C,hold:()=>s(C.entity),tap:()=>{let D=Wf(C);["cover","climate"].includes(D)||C.hold?(y=C,r(C),Y()):["light","switch","input_boolean","script"].includes(D)?gs(f[C.entity])||e(C):s(C.entity)}}),w=C=>()=>{d=C,S(),B(!0)},x=()=>{if(!d)return[{nav:!0,view:()=>Db(t.alerts,f),tap:w("home")}];if(d==="home"){let L=p?_():[],U=L.length?L.map(E):T.map(R=>({view:()=>Nb(R,f),tap:R.popup?()=>{I(),l(R.popup)}:w(R)}));return q0(U,{nav:!0,view:()=>({label:"Zamknij",icon:"mdi:close"}),tap:w(null)})}let C=d.items.map(Po).map(L=>({...d.hold&&{hold:!0},...L})),D=[];return d.all&&D.push(E({entity:d.all,name:"Wszystkie",all:!0})),d.off&&D.push({view:()=>({label:"Zgaś",sub:"te światła",icon:"mdi:lightbulb-off-outline"}),tap:()=>{let L=C.filter(U=>Xf(U,f));L.length&&n(L)}}),q0([...D,...C.map(E)],{nav:!0,view:()=>({label:"Wróć",icon:"mdi:chevron-left"}),tap:w("home")})},S=()=>{y&&(y=null,o())},Y=()=>m.forEach(C=>C.node.classList.toggle("sel",!!y&&C.item?.entity===y.entity)),b=()=>{let C=i.getBoundingClientRect(),D=C.width<700,L=Pb(m.length),R=(L.at(-1)?.[1]??0)*V0+Lo,V=(a(!!d)||2)+16,K=C.height-12-(D?v||(d?Rb:0):0),O=Math.max(.6,Math.min(1,(K-V)/R));h.hidden=!d||!D,u.style.transform=`scale(${O})`,u.style.height=`${R}px`,u.style.top=`${K-R*O}px`,m.forEach((Z,k)=>{let[W,z]=d?L[k]:[2,0];Z.node.style.left=`${W*Io}px`,Z.node.style.top=`${z*V0}px`})},A=()=>{for(let C of m)C.draw()},B=C=>{u.replaceChildren(),m=x().map((D,L)=>{let U=c("button",`cell${D.nav?" nav":""}`,u);U.type="button",C?U.style.animationDelay=`${L*20}ms`:U.style.animation="none",U.innerHTML=`<svg viewBox="0 0 ${Io} ${Lo}" aria-hidden="true"><polygon class="face" points="${X0}"/><g class="slats"></g><polygon class="edge" points="${X0}"/></svg><span class="in"></span>`;let R=U.querySelector(".in"),V=U.querySelector(".slats"),K;return ja(U,D.tap,D.hold),{...D,node:U,draw(){let O=D.view(),Z=JSON.stringify(O);if(Z===K)return;K=Z;for(let W of["on","heat","bad","dead"])U.classList.toggle(W,O.tone===W);R.replaceChildren();let k=c("span","top",R);R.classList.toggle("short",!O.sub),O.big?c("b","",k).textContent=O.big:Qi({entity:D.item?.entity,icon:O.icon},k),c("span","label",R).textContent=O.label,O.sub&&(c("small","sub",R).textContent=O.sub),V.innerHTML=O.fill>0?`<rect width="${Io}" height="${Lo*O.fill}"/>`+Array.from({length:9},(W,z)=>z*11+8).filter(W=>W<Lo*O.fill).map(W=>`<path d="M0 ${W}H${Io}"/>`).join(""):""}}}),A(),Y(),b()},I=()=>{d=null,S(),B(!1)};h.onclick=I;let N=new ResizeObserver(b);return N.observe(i),B(!1),{update(C){C?.states!==g&&(g=C?.states,f=g||{},A())},show(C){C!==p&&(p=C,S(),d&&(d="home"),B(!!d))},open(C){let D=T.find(L=>L.name===C);D&&(S(),d=D,B(!0))},dock(C){v=C,C||(y=null),Y(),b()},close:I,dispose:()=>N.disconnect()}}var Z0=`
  .hive{--a:var(--dom-accent-rgb,138,180,248);position:absolute;right:10px;width:${Io*3}px;transform-origin:100% 0;pointer-events:none;z-index:1;color:#eaf0f8;font:500 12px Manrope,system-ui,sans-serif}
  .hive-dim{position:absolute;inset:0;background:rgba(5,5,6,.45);z-index:1}.hive-dim[hidden]{display:none}
  .hive .cell{position:absolute;width:${Io}px;height:${Lo}px;padding:0;border:0;background:none;font:inherit;color:inherit;cursor:pointer;pointer-events:auto;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);animation:hive-in .24s both cubic-bezier(.2,.9,.3,1.2);-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}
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
  .hive b{font-size:19px;line-height:1.05;font-weight:650;font-variant-numeric:tabular-nums}.hive .label{line-height:1.1;max-width:74px;overflow-wrap:anywhere}.hive small{font-size:12px;line-height:1.1;color:#c3cfdf}`;var Ub=(i,t)=>i.normal===void 0||!gs(t[i.entity])&&t[i.entity].state!==String(i.normal),Ob=(i,t)=>new RegExp("^"+t.replaceAll(".","\\.").replaceAll("*",".*")+"$").test(i),j0=(i,t,e=[])=>Object.keys(t).filter(n=>n.startsWith(i+".")&&!gs(t[n])&&!["off","closed"].includes(t[n].state)&&!e.some(s=>Ob(n,s))).sort();function K0(i,t,{onOpen:e,onMore:n,onToggle:s}){let r=i.appendChild(Object.assign(document.createElement("div"),{className:"badges",hidden:!0})),o=null,l=t.map(a=>{let c=r.appendChild(Object.assign(document.createElement("button"),{type:"button",className:a.normal===void 0?"":"alert",title:a.name||""}));c.setAttribute("aria-label",a.name||a.entity),Qi(a,c);let h=0,u=a.double?()=>{h?(clearTimeout(h),h=0,s(a.double)):h=setTimeout(()=>{h=0,e(a)},280)}:()=>e(a);return ja(c,u,a.entity&&(()=>n(a.entity))),c.hidden=a.normal!==void 0,()=>{c.hidden=!Ub(a,o)}});return{update(a){a?.states!==o&&(o=a?.states||{},l.forEach(c=>c()))},show(a){r.hidden=!a},height:()=>r.hidden?0:r.offsetHeight}}var J0=`
.badges{position:absolute;left:10px;top:10px;right:10px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;pointer-events:none;z-index:1}
  .badges button{pointer-events:auto;display:flex;align-items:center;justify-content:center;width:38px;height:38px;padding:0;border-radius:50%;color:#b4b4b4;background:#2a2a2a;border:0;cursor:pointer;animation:hive-in .2s both;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  .badges[hidden],.badges button[hidden]{display:none}.badges .alert{color:#f00}.badges .icon{display:flex;--mdc-icon-size:21px}.badges button:active{background:#444}
  @media(prefers-reduced-motion:reduce){.badges button{animation:none}}@container (min-width:700px){.badges button{width:44px;height:44px}}`;var Q0=i=>Fh.filter(t=>t.kind===i).map(t=>t.id),Fb={rooms:["Pomieszczenie",yi.map(i=>i.id)],doors:["Drzwi",Q0("door")],windows:["Okno",Q0("window")],shutters:["Roleta",Bh],lamps:["Lampa",Ah],outdoor:["Światło zewnętrzne",Xa]},Bb=/^[a-z_]+\.[a-z0-9_]+$/,zb=["type","name","title","icon","pictures","pictures_key","card_mod","visibility","navigate","text","exclude"];function tg(i){let t={...i},e=[];for(let[n,[s,r]]of Object.entries(Fb))i[n]&&(t[n]=Object.fromEntries(Object.entries(i[n]).filter(([o,l])=>r.includes(o)?!0:(e.push({kind:s,id:o,entity:l?.entity??l?.light}),!1))));return{config:t,unknown:e}}function eg(i){let t=new Map,e=(n,s)=>{if(typeof n=="string")Bb.test(n)&&!t.has(n)&&t.set(n,s.join(" › "));else if(n&&typeof n=="object")for(let[r,o]of Object.entries(n))zb.includes(r)||e(o,Array.isArray(n)?s:[...s,r])};return e(i,[]),[...t].map(([n,s])=>({entity:n,where:s}))}var ng=(i,t)=>i.filter(({entity:e})=>!t[e]);function ig(i,t){let e=i.appendChild(document.createElement("div"));e.className="popup problems",e.hidden=!0;let n=(h,u,f,p="")=>f.appendChild(Object.assign(document.createElement(h),{className:u,textContent:p})),s=n("div","sheet",e),r=n("header","",s),o=n("div","",s);n("b","",r,"Nieznane encje");let l=n("button","close",r,"✕");l.type="button",l.setAttribute("aria-label","Zamknij");let a=()=>{e.hidden=!0};l.onclick=a,e.onclick=h=>{h.target===e&&a()},t.onclick=()=>{e.hidden=!1};let c;return{hide:a,show(h,u){let f=JSON.stringify([h,u]),p=h.length+u.length;if(f===c)return;c=f,t.hidden=!p,t.textContent=`⚠ Nieznane: ${p}`,p||a();let d=(y,m,g)=>{if(g.length){n("h4","",o,y),n("small","",o,m);for(let[v,T]of g){let _=n("div","problem",o);n("b","",_,v),n("small","",_,T)}}};o.replaceChildren(),d("Nie ma ich w Home Assistant","Encja została usunięta, ma inną nazwę albo jej integracja jeszcze się nie uruchomiła.",u.map(y=>[y.entity,y.where])),d("Tej wersji karty nieznane","Zwykle znaczy to, że aplikacja trzyma w pamięci starszą wersję karty: zamknij ją całkiem i otwórz ponownie. Inaczej sprawdź pisownię.",h.map(y=>[`${y.kind}: ${y.id}`,y.entity||"bez encji"]))}}}var sg=`
  .bar button.warn{background:#5a3d12;border-color:#c98a2b;color:#ffe2b0}
  .problems h4{margin:12px 4px 2px;font-size:16px}.problems small{margin:0 4px}
  .problems .problem{margin-top:8px;padding:9px 12px;border:1px solid rgba(var(--a),.2);border-radius:12px;overflow-wrap:anywhere}.problems .problem b{font-weight:600}.problems .problem small{margin:2px 0 0}`;var rg=[255,253,250],og=(i,t)=>i.lamps?.[t]?.entity??(t.startsWith("sypialnia_")?i.rooms?.sypialnia?.light:void 0),kb={halogen_rogi:"Rogi",halogen_srodki:"Środki",led_front:"LED front",sople:"Sople",taras:"Taras",kinkiet_sypialnia:"Kinkiet",kinkiety_wejscie:"Wejście"},Hb=["pasek_pd","pasek_salon","pasek_rtv"],Yf=class extends HTMLElement{setConfig(t){if(t.view&&!["inside","outside"].includes(t.view))throw new Error("view: inside albo outside");if(t.daylight&&!Number.isFinite(t.daylight.orientation))throw new Error("daylight.orientation: azymut (stopnie), w który patrzy górna krawędź rzutu");let e=tg(t);this._config=e.config,this._unknown=e.unknown,this._used=eg(e.config),this._outside=t.view==="outside",this._zoom=null,this._destroy(),this.isConnected&&this._build()}set hass(t){this._hass=t,this._sync()}connectedCallback(){this._config&&!this._scene&&this._build()}disconnectedCallback(){this._destroy()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8}}static getStubConfig(){return{}}_destroy(){this._zoom=null,clearInterval(this._clock),this._nature=null,this._stopLive(),this._hive?.dispose(),this._hive=this._dock=this._badges=null,this._scene?.dispose(),this._scene=null,this._last=null,this._shownTime=null}_build(){let t=this._config,e=this.shadowRoot||this.attachShadow({mode:"open"});e.innerHTML=`<style>
      :host{display:block;height:100%}
      ha-card,.wrap{display:block;width:100%;height:100%;overflow:hidden}
      .view{width:100%;height:100%;min-height:280px;aspect-ratio:${t.aspect_ratio||"4 / 3"};touch-action:none}
      ha-card{position:relative;container-type:inline-size}
      .bar{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 20px)}
      .bar button{font:500 13px system-ui,sans-serif;color:#e6ebf2;background:rgba(38,45,56,.86);border:1px solid #4a5569;border-radius:16px;padding:7px 13px;cursor:pointer}
      .bar button.on{background:#e8b04a;border-color:#e8b04a;color:#1d1a12}
      .bar button[hidden],.room[hidden]{display:none}
      .room{align-self:center;margin-left:6px;pointer-events:none;font:600 17px system-ui,sans-serif;color:#e6ebf2;text-shadow:0 1px 4px #000}
      .bar .back{font-size:16px;padding:11px 20px;border-radius:22px}${G0}${sg}${Z0}${J0}
    </style><ha-card><div class="view"></div><div class="bar"></div></ha-card>`;let n=e.querySelector(".bar"),s=e.querySelector("ha-card"),r={onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a}),onMore:a=>this._moreInfo(a),onCall:(a,c,h)=>this._hass?.callService(a,c,h),onHistory:(a,c,h)=>this._hass.callWS({type:"history/history_during_period",start_time:c.toISOString(),end_time:h.toISOString(),entity_ids:[a],minimal_response:!0,no_attributes:!0})};t.menu&&(this._hive=$0(s,t.menu,{onToggle:a=>a.master?this._toggle(a):r.onToggle(a.entity),onOff:a=>this._hass?.callService("homeassistant","turn_off",{entity_id:a.map(c=>c.master||c.entity)}),onMore:a=>this._moreInfo(a),onPick:a=>{this._dock.open({title:a.name||this._hass?.states[a.entity]?.attributes?.friendly_name||a.entity,entities:[{...a,modes:!0}]}),this._hive.dock(this._dock.height())},onUnpick:()=>{this._dock.hide(),this._hive?.dock(0)},onPopup:a=>this._openPopup(a),onOpen:a=>(this._badges?.show(a),this._badges?.height()||0)}),t.menu.badges?.length&&(this._badges=K0(s,t.menu.badges,{onOpen:a=>this._openBadge(a),onMore:a=>this._moreInfo(a),onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a})})),this._dock=Gf(s,{...r,dock:!0,onHide:()=>this._hive.dock(0)})),this._popup=Gf(s,r);let o=(a,c)=>n.appendChild(Object.assign(document.createElement("button"),{type:"button",textContent:a,onclick:c}));this._backButton=o("← Powrót",()=>this._zoomTo(null)),this._backButton.className="back",this._roomTitle=n.appendChild(Object.assign(document.createElement("div"),{className:"room"})),this._viewButton=o("",()=>{this._outside=!this._outside,this._showView()}),this._chips=Xa.filter(a=>t.outdoor?.[a]?.entity).map(a=>[a,o(kb[a],()=>this._toggle(t.outdoor[a]))]);let l=o("");l.className="warn",l.hidden=!0,this._problems=ig(e.querySelector("ha-card"),l);try{this._scene=u0(e.querySelector(".view"),{wallHeight:Math.max(wh,t.wall_height??wh),elevation:t.elevation??70,azimuth:t.azimuth??0,labels:t.labels??!0,names:Object.fromEntries(Object.entries(t.rooms||{}).map(([a,c])=>[a,c.name])),mirror:t.mirror??!1,orientation:t.daylight?.orientation,interactive:t.interactive??!0,onZoom:t.room_zoom===!1?void 0:a=>this._zoomTo(a),onTap:(a,c)=>{let h=this._config;if(a==="surface"){if(Ch.includes(c))return;a="room"}if(a==="aquarium"&&h.aquarium){this._popup.open(h.aquarium);return}if(a==="lamp"&&h.lamps?.[c]?.master){this._toggle(h.lamps[c]);return}let u={room:h.rooms?.[c]?.light,door:h.doors?.[c]?.entity,window:h.windows?.[c]?.entity??h.shutters?.[$n.find(f=>f.sashes.includes(c))?.id]?.entity,shutter:h.shutters?.[c]?.entity,lamp:og(h,c),outdoor:h.outdoor?.[c]?.entity,tv:h.tv?.entity}[a];u&&(["room","lamp","outdoor"].includes(a)?this._hass?.callService("homeassistant","toggle",{entity_id:u}):this._moreInfo(u))}})}catch(a){console.error("floorplan-3d-card",a),n.remove(),this._sync();let c=e.querySelector(".view");c.style.cssText="display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)",c.textContent=`Nie udało się uruchomić widoku 3D: ${a.message}`;return}this._clock=setInterval(()=>{this._tick(),this._syncNature()},5e3),this._sync(),this._showView(),this._loadPictures(this._scene)}async _loadPictures(t){let e=this._config.pictures;if(e)try{let n=typeof e=="string"?await fetch(e):null;if(n&&!n.ok)throw new Error(`${e}: ${n.status}`);let s=n?F0(await n.arrayBuffer(),this._config.pictures_key):e;await Promise.all(um.filter(r=>String(s[r]).startsWith("data:image/")).map(async r=>{let o=await h0(s[r]);this._scene===t?t.setPicture(r,o):o.dispose()}))}catch(n){console.warn("floorplan-3d-card: nie wczytano obrazów",n)}}_tick(){let t=gm(new Date,this._hass?.config?.time_zone);t.join()!==this._shownTime&&(this._shownTime=t.join(),this._scene.setTime(...t))}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_openPopup(t){let e=this._config[t];e&&this._popup.open(t==="ventilation"?{title:e.title||"Rekuperacja",entities:[{...e,kind:"ventilation"}]}:e)}_navigate(t){history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}_openBadge(t){t.open?this._openPopup(t.open):t.group?this._hive.open(t.group):t.list?this._popup.open({title:t.name,entities:j0(t.list,this._hass?.states||{},t.exclude)}):t.navigate?this._navigate(t.navigate):this._moreInfo(t.entity)}_toggle(t){this._hass?.callService("homeassistant",Ls(t,this._hass.states)?"turn_off":"turn_on",{entity_id:t.master||t.entity}),t.master&&this._hass?.states[t.entity]?.state==="off"&&this._hass.callService("homeassistant","turn_on",{entity_id:t.entity})}_zoomTo(t){this._popup.hide(),this._problems.hide(),this._zoom=t,this._hive?.show(t),this._scene.zoomTo(t),this._showView()}_showView(){this._scene.setOutside(this._outside),this._backButton.hidden=this._roomTitle.hidden=!this._zoom,this._roomTitle.textContent=this._zoom?this._config.rooms?.[this._zoom]?.name||yi.find(t=>t.id===this._zoom).name:"",this._viewButton.hidden=!!this._zoom||this._config.view_switch===!1,this._viewButton.textContent=this._outside?"Pokaż wnętrze":"Pokaż z zewnątrz";for(let[t,e]of this._chips)e.hidden=!this._outside||t==="sople"&&!this._season;this._syncLive()}_syncLive(){let t=this._config,e=this._hass?.states||{},n=t.outdoor?.led_front,s=r=>e[r.live]?.attributes?.entry_id;this._watch("led_front",this._outside&&Ls(n,e)?s(n):void 0,30);for(let r of Hb)this._watch(r,!this._outside&&Ls(t.lamps?.[r],e)?s(t.lamps[r]):void 0)}_watch(t,e,n){let s=this._live[t];if(s?.entryId===e||(s?.end(),delete this._live[t],s?.leds&&this._plain(t),!e))return;let r=this._live[t]={entryId:e,leds:null};r.end=z0(e,o=>{r.leds=o&&B0(o,n),r.leds?this._scene.setLeds(t,r.leds):this._plain(t)})}_stopLive(){for(let t of Object.values(this._live||{}))t.end();this._live={}}_plain(t){t==="led_front"?this._plainLeds():this._plainLamp(t)}_plainLeds(){let t=this._config.outdoor?.led_front,e=this._hass?.states||{},n=e[t?.entity]?.attributes;this._scene.setOutdoor("led_front",Ls(t,e),n?.rgb_color??void 0,(n?.brightness??255)/255)}_plainLamp(t){let e=this._config,n=this._hass?.states[og(e,t)],s=e.lamps?.[t]?.master,r=t==="lustro_wc"?p0(n):n?.attributes?.rgb_color??e.lamps?.[t]?.color??rg;this._scene.setLamp(t,n?.state==="on"&&(!s||this._hass.states[s]?.state==="on"),r,(n?.attributes?.brightness??255)/255)}_syncNature(){let t=this._config.daylight,e=this._hass;if(!t||!e||!this._scene)return;let n=e.config,s=e.states[t.sun]?.attributes,r=Number.isFinite(n?.latitude)&&!t.sun?Qm(new Date,n.latitude,n.longitude):s;if(!Number.isFinite(r?.elevation))return;let o={azimuth:r.azimuth,elevation:r.elevation,weather:qm(e.states[t.weather])},l=this._nature;l&&Math.abs(l.azimuth-o.azimuth)<.5&&Math.abs(l.elevation-o.elevation)<.15&&l.weather.clouds===o.weather.clouds&&l.weather.wet===o.weather.wet||(this._nature=o,this._scene.setNature(o))}_sync(){for(let c of[this._popup,this._dock,this._badges,this._hive])c?.update(this._hass);if(!this._scene)return;this._tick(),this._syncNature(),this._problems.show(this._unknown,this._hass?ng(this._used,this._hass.states):[]);let t=this._config,e=this._hass?.states||{},s=[...Object.values(t.rooms||{}).map(c=>c.light),...["doors","windows","shutters","lamps","outdoor"].flatMap(c=>Object.values(t[c]||{}).flatMap(h=>[h.entity,h.master,h.live])),t.outdoor?.sople?.season,t.night?.entity,t.tv?.entity,t.tv?.ambilight,t.aquarium?.light].map(c=>e[c]);if(this._last&&s.every((c,h)=>c===this._last[h]))return;this._last=s;for(let[c,{light:h,color:u}]of Object.entries(t.rooms||{})){let f=e[h];this._scene.setRoomLight(c,f?.state==="on",f?.attributes?.rgb_color??u??rg,(f?.attributes?.brightness??255)/255)}for(let c of Ah)(!this._live[c]?.leds||!Ls(t.lamps[c],e))&&this._plainLamp(c);let r=e[t.tv?.ambilight],o=r?.attributes?.rgb_color,l=e[t.aquarium?.light];this._scene.setTv(Cm(e[t.tv?.entity]),r?.state==="on"&&(o&&/manual|custom_color/i.test(r.attributes.effect||"")?[...o]:!0)),this._scene.setAquarium(l?.state==="on",(l?.attributes?.brightness??255)/255);let a=Xa.map(c=>{let h=e[t.outdoor?.[c]?.entity],u=Ls(t.outdoor?.[c],e);return c==="led_front"?(!u||!this._live.led_front?.leds)&&this._plainLeds():this._scene.setOutdoor(c,u,h?.attributes?.rgb_color??void 0,(h?.attributes?.brightness??255)/255),this._chips.find(([f])=>f===c)?.[1].classList.toggle("on",u),u});this._season=m0(t.outdoor?.sople,e),this._scene.setSeason(this._season),this._scene.setNight(g0(t.night,e,a.some(Boolean))),this._showView();for(let c of Fh){let h=(c.kind==="door"?t.doors:t.windows)?.[c.id];this._scene.set(c.key,f0(c,h,e[h?.entity]))}for(let c of Bh)this._scene.set(`roleta:${c}`,d0(e[t.shutters?.[c]?.entity]))}};customElements.get("floorplan-3d-card")||(customElements.define("floorplan-3d-card",Yf),window.customCards=window.customCards||[],window.customCards.push({type:"floorplan-3d-card",name:"Rzut domu 2,5D",description:"Własny widok domu z góry"}));})();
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
