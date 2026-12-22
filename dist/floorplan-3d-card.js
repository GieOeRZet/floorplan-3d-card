(()=>{var Fs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pd=0,bu=1,Id=2;var cr=1,Ld=2,ho=3,zs=0,Bn=1,Ee=2,hr=0,uo=1,Qi=2,Su=3,Mu=4,fc=5;var ur=100,Dd=101,Nd=102,Ud=103,Od=104,dc=200,pc=201,Fd=202,Bd=203,wu=204,Eu=205,zd=206,kd=207,Hd=208,Gd=209,Vd=210,Wd=211,Xd=212,mc=213,gc=214,Ll=0,Dl=1,Nl=2,Vr=3,Ul=4,Ol=5,Fl=6,Bl=7,Tu=0,qd=1,Yd=2,ts=0,Au=1,Ru=2,Cu=3,Pu=4,Iu=5,Lu=6,Du=7;var Nu=300,bs=301,ks=302,_a=303,ya=304,Tn=1e3,Zi=1001,zl=1002,fn=1003,xc=1004;var Uu=1005;var dn=1006,Zd=1007;var fr=1008;var li=1009,Ou=1010,Fu=1011,fo=1012,_c=1013,Fi=1014,ei=1015,Bi=1016,yc=1017,vc=1018,dr=1020,Bu=35902,zu=35899,ku=1021,Hu=1022,zi=1023,Ji=1026,es=1027,bc=1028,Sc=1029,Hs=1030,Mc=1031;var wc=1033,va=33776,ba=33777,Sa=33778,Ma=33779,Ec=35840,Tc=35841,Ac=35842,Rc=35843,Cc=36196,Pc=37492,Ic=37496,Lc=37488,Dc=37489,wa=37490,Nc=37491,Uc=37808,Oc=37809,Fc=37810,Bc=37811,zc=37812,kc=37813,Hc=37814,Gc=37815,Vc=37816,Wc=37817,Xc=37818,qc=37819,Yc=37820,Zc=37821,$c=36492,jc=36494,Jc=36495,Kc=36283,Qc=36284,Ea=36285,th=36286;var Vo=2300,kl=2301,Cl=2302,lu=2303,cu=2400,hu=2401,uu=2402;var $d=3200;var eh=0,jd=1,Ss="",me="srgb",Wo="srgb-linear",Xo="linear",Je="srgb";var Pl=7680;var Jd=519,Kd=512,Qd=513,tp=514,Gu=515,ep=516,np=517,Vu=518,Wu=519,Xu=35044;var qu="300 es",bi=2e3,Wr=2001;function k0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var H0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(H0.Float16Array=Float16Array);function G0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ip(){let i=Xr("canvas");return i.style.display="block",i}var Ff={},qr=null;function qo(...i){let t="THREE."+i.shift();qr?qr("log",t,...i):console.log(t,...i)}function sp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function be(...i){i=sp(i);let t="THREE."+i.shift();if(qr)qr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ve(...i){i=sp(i);let t="THREE."+i.shift();if(qr)qr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $i(...i){let t=i.join(" ");t in Ff||(Ff[t]=!0,be(...i))}function rp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var op={[Ll]:Ll,[Nl]:Fl,[Ul]:Ul,[Vr]:Ol,[Dl]:Dl,[Fl]:Nl,[Bl]:Bl,[Ol]:Vr},Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bf=1234567,zo=Math.PI/180,Yr=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function Yu(i,t){return(i%t+t)%t}function V0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function W0(i,t,e){return i!==t?(e-i)/(t-i):0}function ko(i,t,e){return(1-e)*i+e*t}function X0(i,t,e,n){return ko(i,t,1-Math.exp(-e*n))}function q0(i,t=1){return t-Math.abs(Yu(i,t*2)-t)}function Y0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Z0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function $0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function j0(i,t){return i+Math.random()*(t-i)}function J0(i){return i*(.5-Math.random())}function K0(i){i!==void 0&&(Bf=i);let t=Bf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Q0(i){return i*zo}function tg(i){return i*Yr}function eg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ng(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ta(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ig(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),a=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(l*u,a*h,a*f,l*c);break;case"YZY":i.set(a*f,l*u,a*h,l*c);break;case"ZXZ":i.set(a*h,a*f,l*u,l*c);break;case"XZX":i.set(l*u,a*p,a*d,l*c);break;case"YXY":i.set(a*d,l*u,a*p,l*c);break;case"ZYZ":i.set(a*p,a*d,l*u,l*c);break;default:be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $u(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Sn={DEG2RAD:zo,RAD2DEG:Yr,generateUUID:Ms,clamp:Re,euclideanModulo:Yu,mapLinear:V0,inverseLerp:W0,lerp:ko,damp:X0,pingpong:q0,smoothstep:Y0,smootherstep:Z0,randInt:$0,randFloat:j0,randFloatSpread:J0,seededRandom:K0,degToRad:Q0,radToDeg:tg,isPowerOfTwo:eg,ceilPowerOfTwo:ng,floorPowerOfTwo:Ta,setQuaternionFromProperEuler:ig,normalize:$u,denormalize:Zu},Ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(h!==v||a!==f||c!==d||u!==p){let m=a*f+c*d+u*p+h*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-l;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);g=Math.sin(g*y)/T,l=Math.sin(l*y)/T,a=a*g+f*l,c=c*g+d*l,u=u*g+p*l,h=h*g+v*l}else{a=a*g+f*l,c=c*g+d*l,u=u*g+p*l,h=h*g+v*l;let y=1/Math.sqrt(a*a+c*c+u*u+h*h);a*=y,c*=y,u*=y,h*=y}}t[e]=a,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=l*p+u*h+a*d-c*f,t[e+1]=a*p+u*f+c*h-l*d,t[e+2]=c*p+u*d+l*f-a*h,t[e+3]=u*p-l*h-a*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),u=l(s/2),h=l(r/2),f=a(n/2),d=a(s/2),p=a(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:be("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],u=e[6],h=e[10],f=n+l+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-a)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>l&&n>h){let d=2*Math.sqrt(1+n-l-h);this._w=(u-a)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(l>h){let d=2*Math.sqrt(1+l-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(a+u)/d}else{let d=2*Math.sqrt(1+h-n-l);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(a+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,u=e._w;return this._x=n*u+o*l+s*c-r*a,this._y=s*u+o*a+r*l-n*c,this._z=r*u+o*c+n*a-s*l,this._w=o*u-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);a=Math.sin(a*c)/u,e=Math.sin(e*c)/u,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),u=2*(l*e-r*s),h=2*(r*n-o*e);return this.x=e+a*c+o*h-l*u,this.y=n+a*u+l*c-r*h,this.z=s+a*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uh.copy(this).projectOnVector(t),this.sub(Uh)}reflect(t){return this.sub(Uh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uh=new nt,zf=new Qn,Te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=l,u[3]=e,u[4]=r,u[5]=a,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],y=s[1],T=s[4],b=s[7],R=s[2],w=s[5],x=s[8];return r[0]=o*v+l*y+a*R,r[3]=o*m+l*T+a*w,r[6]=o*g+l*b+a*x,r[1]=c*v+u*y+h*R,r[4]=c*m+u*T+h*w,r[7]=c*g+u*b+h*x,r[2]=f*v+d*y+p*R,r[5]=f*m+d*T+p*w,r[8]=f*g+d*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],u=t[8];return e*o*u-e*l*c-n*r*u+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],u=t[8],h=u*o-l*c,f=l*a-u*r,d=c*r-o*a,p=e*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(l*n-s*o)*v,t[3]=f*v,t[4]=(u*e-s*a)*v,t[5]=(s*r-l*e)*v,t[6]=d*v,t[7]=(n*a-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oh.makeScale(t,e)),this}rotate(t){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oh.makeRotation(-t)),this}translate(t,e){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Oh=new Te,kf=new Te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hf=new Te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sg(){let i={enabled:!0,workingColorSpace:Wo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Je&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Je&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?Xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wo]:{primaries:t,whitePoint:n,transfer:Xo,toXYZ:kf,fromXYZ:Hf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:me},outputColorSpaceConfig:{drawingBufferColorSpace:me}},[me]:{primaries:t,whitePoint:n,transfer:Je,toXYZ:kf,fromXYZ:Hf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:me}}}),i}var Be=sg();function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mr,Hl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Mr===void 0&&(Mr=Xr("canvas")),Mr.width=t.width,Mr.height=t.height;let s=Mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Mr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ps(e[n]/255)*255):e[n]=ps(e[n]);return{data:e,width:t.width,height:t.height}}else return be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rg=0,Zr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Fh(s[o].image)):r.push(Fh(s[o]))}else r=Fh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(be("Texture: Unable to serialize Texture."),{})}var og=0,Bh=new nt,Wn=class i extends Li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zi,s=Zi,r=dn,o=fr,l=zi,a=li,c=i.DEFAULT_ANISOTROPY,u=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Ms(),this.name="",this.source=new Zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bh).x}get height(){return this.source.getSize(Bh).y}get depth(){return this.source.getSize(Bh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){be(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){be(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tn:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tn:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Nu;Wn.DEFAULT_ANISOTROPY=1;var tn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],u=a[4],h=a[8],f=a[1],d=a[5],p=a[9],v=a[2],m=a[6],g=a[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(d+1)/2,R=(g+1)/2,w=(u+f)/4,x=(h+v)/4,S=(p+m)/4;return T>b&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=x/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=S/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-v)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gl=class extends Li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends Gl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Yo=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vl=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Le=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,a,c,u,h,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,u,h,f,d,p,v,m)}set(t,e,n,s,r,o,l,a,c,u,h,f,d,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/wr.setFromMatrixColumn(t,0).length(),r=1/wr.setFromMatrixColumn(t,1).length(),o=1/wr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,p=l*u,v=l*h;e[0]=a*u,e[4]=-a*h,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-l*a,e[2]=v-f*c,e[6]=p+d*c,e[10]=o*a}else if(t.order==="YXZ"){let f=a*u,d=a*h,p=c*u,v=c*h;e[0]=f+v*l,e[4]=p*l-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-l,e[2]=d*l-p,e[6]=v+f*l,e[10]=o*a}else if(t.order==="ZXY"){let f=a*u,d=a*h,p=c*u,v=c*h;e[0]=f-v*l,e[4]=-o*h,e[8]=p+d*l,e[1]=d+p*l,e[5]=o*u,e[9]=v-f*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let f=o*u,d=o*h,p=l*u,v=l*h;e[0]=a*u,e[4]=p*c-d,e[8]=f*c+v,e[1]=a*h,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let f=o*a,d=o*c,p=l*a,v=l*c;e[0]=a*u,e[4]=v-f*h,e[8]=p*h+d,e[1]=h,e[5]=o*u,e[9]=-l*u,e[2]=-c*u,e[6]=d*h+p,e[10]=f-v*h}else if(t.order==="XZY"){let f=o*a,d=o*c,p=l*a,v=l*c;e[0]=a*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=o*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=l*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ag,t,lg)}lookAt(t,e,n){let s=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),As.crossVectors(n,di),As.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),As.crossVectors(n,di)),As.normalize(),Za.crossVectors(di,As),s[0]=As.x,s[4]=Za.x,s[8]=di.x,s[1]=As.y,s[5]=Za.y,s[9]=di.y,s[2]=As.z,s[6]=Za.z,s[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],T=n[7],b=n[11],R=n[15],w=s[0],x=s[4],S=s[8],G=s[12],_=s[1],A=s[5],C=s[9],E=s[13],F=s[2],O=s[6],N=s[10],X=s[14],k=s[3],L=s[7],H=s[11],j=s[15];return r[0]=o*w+l*_+a*F+c*k,r[4]=o*x+l*A+a*O+c*L,r[8]=o*S+l*C+a*N+c*H,r[12]=o*G+l*E+a*X+c*j,r[1]=u*w+h*_+f*F+d*k,r[5]=u*x+h*A+f*O+d*L,r[9]=u*S+h*C+f*N+d*H,r[13]=u*G+h*E+f*X+d*j,r[2]=p*w+v*_+m*F+g*k,r[6]=p*x+v*A+m*O+g*L,r[10]=p*S+v*C+m*N+g*H,r[14]=p*G+v*E+m*X+g*j,r[3]=y*w+T*_+b*F+R*k,r[7]=y*x+T*A+b*O+R*L,r[11]=y*S+T*C+b*N+R*H,r[15]=y*G+T*E+b*X+R*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],y=a*d-c*f,T=l*d-c*h,b=l*f-a*h,R=o*d-c*u,w=o*f-a*u,x=o*h-l*u;return e*(v*y-m*T+g*b)-n*(p*y-m*R+g*w)+s*(p*T-v*R+g*x)-r*(p*b-v*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],u=t[10];return e*(o*u-l*c)-n*(r*u-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],y=e*l-n*o,T=e*a-s*o,b=e*c-r*o,R=n*a-s*l,w=n*c-r*l,x=s*c-r*a,S=u*v-h*p,G=u*m-f*p,_=u*g-d*p,A=h*m-f*v,C=h*g-d*v,E=f*g-d*m,F=y*E-T*C+b*A+R*_-w*G+x*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return t[0]=(l*E-a*C+c*A)*O,t[1]=(s*C-n*E-r*A)*O,t[2]=(v*x-m*w+g*R)*O,t[3]=(f*w-h*x-d*R)*O,t[4]=(a*_-o*E-c*G)*O,t[5]=(e*E-s*_+r*G)*O,t[6]=(m*b-p*x-g*T)*O,t[7]=(u*x-f*b+d*T)*O,t[8]=(o*C-l*_+c*S)*O,t[9]=(n*_-e*C-r*S)*O,t[10]=(p*w-v*b+g*y)*O,t[11]=(h*b-u*w-d*y)*O,t[12]=(l*G-o*A-a*S)*O,t[13]=(e*A-n*G+s*S)*O,t[14]=(v*T-p*R-m*y)*O,t[15]=(u*R-h*T+f*y)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,u=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,u*l+n,u*a-s*o,0,c*a-s*l,u*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,u=o+o,h=l+l,f=r*c,d=r*u,p=r*h,v=o*u,m=o*h,g=l*h,y=a*c,T=a*u,b=a*h,R=n.x,w=n.y,x=n.z;return s[0]=(1-(v+g))*R,s[1]=(d+b)*R,s[2]=(p-T)*R,s[3]=0,s[4]=(d-b)*w,s[5]=(1-(f+g))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(p+T)*x,s[9]=(m-y)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=wr.set(s[0],s[1],s[2]).length(),l=wr.set(s[4],s[5],s[6]).length(),a=wr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ri.copy(this);let c=1/o,u=1/l,h=1/a;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=u,Ri.elements[5]*=u,Ri.elements[6]*=u,Ri.elements[8]*=h,Ri.elements[9]*=h,Ri.elements[10]*=h,e.setFromRotationMatrix(Ri),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=bi,a=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(a)p=r/(o-r),v=o*r/(o-r);else if(l===bi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(l===Wr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=bi,a=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(a)p=1/(o-r),v=o/(o-r);else if(l===bi)p=-2/(o-r),v=-(o+r)/(o-r);else if(l===Wr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},wr=new nt,Ri=new Le,ag=new nt(0,0,0),lg=new nt(1,1,1),As=new nt,Za=new nt,di=new nt,Gf=new Le,Vf=new Qn,Di=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:be("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vf.setFromEuler(this),this.setFromQuaternion(Vf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cg=0,Wf=new nt,Er=new Qn,cs=new Le,$a=new nt,Ro=new nt,hg=new nt,ug=new Qn,Xf=new nt(1,0,0),qf=new nt(0,1,0),Yf=new nt(0,0,1),Zf={type:"added"},fg={type:"removed"},Tr={type:"childadded",child:null},zh={type:"childremoved",child:null},kh=!0,Hh=!0,An=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new Di,n=new Qn,s=new nt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new Te}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=kh,this.matrixWorldAutoUpdate=Hh,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.multiply(Er),this}rotateOnWorldAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.premultiply(Er),this}rotateX(t){return this.rotateOnAxis(Xf,t)}rotateY(t){return this.rotateOnAxis(qf,t)}rotateZ(t){return this.rotateOnAxis(Yf,t)}translateOnAxis(t,e){return Wf.copy(t).applyQuaternion(this.quaternion),this.position.add(Wf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xf,t)}translateY(t){return this.translateOnAxis(qf,t)}translateZ(t){return this.translateOnAxis(Yf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$a.copy(t):$a.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(Ro,$a,this.up):cs.lookAt($a,Ro,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(cs),this.quaternion.premultiply(Er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zf),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fg),zh.child=t,this.dispatchEvent(zh),zh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zf),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,t,hg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,ug,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,u=a.length;c<u;c++){let h=a[c];r(t.shapes,h)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(l){let a=[];for(let c in l){let u=l[c];delete u.metadata,a.push(u)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hh=t}};An.DEFAULT_UP=new nt(0,1,0);var Ce=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},dg={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(dg)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function Gh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Be.workingColorSpace){return this.r=t,this.g=e,this.b=n,Be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Be.workingColorSpace){if(t=Yu(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Gh(o,r,t+1/3),this.g=Gh(o,r,t),this.b=Gh(o,r,t-1/3)}return Be.colorSpaceToWorking(this,s),this}setStyle(t,e=me){function n(r){r!==void 0&&parseFloat(r)<1&&be("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:be("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);be("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){let n=ap[t.toLowerCase()];return n!==void 0?this.setHex(n,e):be("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return Be.workingToColorSpace(Gn.copy(this),t),Math.round(Re(Gn.r*255,0,255))*65536+Math.round(Re(Gn.g*255,0,255))*256+Math.round(Re(Gn.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.workingToColorSpace(Gn.copy(this),e);let n=Gn.r,s=Gn.g,r=Gn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,u=(l+o)/2;if(l===o)a=0,c=0;else{let h=o-l;switch(c=u<=.5?h/(o+l):h/(2-o-l),o){case n:a=(s-r)/h+(s<r?6:0);break;case s:a=(r-n)/h+2;break;case r:a=(n-s)/h+4;break}a/=6}return t.h=a,t.s=c,t.l=u,t}getRGB(t,e=Be.workingColorSpace){return Be.workingToColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=me){Be.workingToColorSpace(Gn.copy(this),t);let e=Gn.r,n=Gn.g,s=Gn.b;return t!==me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(Qs),Ci.s===0&&(Ci.h=Qs.h),Qs.s===0&&(Qs.h=Ci.h);let n=ko(Ci.h,Qs.h,e),s=ko(Ci.s,Qs.s,e),r=ko(Ci.l,Qs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new re;re.NAMES=ap;var sr=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pi=new nt,hs=new nt,Vh=new nt,us=new nt,Ar=new nt,Rr=new nt,$f=new nt,Wh=new nt,Xh=new nt,qh=new nt,Yh=new tn,Zh=new tn,$h=new tn,Jr=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pi.subVectors(t,e),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pi.subVectors(s,e),hs.subVectors(n,e),Vh.subVectors(t,e);let o=Pi.dot(Pi),l=Pi.dot(hs),a=Pi.dot(Vh),c=hs.dot(hs),u=hs.dot(Vh),h=o*c-l*l;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*a-l*u)*f,p=(o*u-l*a)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,us)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,us.x),a.addScaledVector(o,us.y),a.addScaledVector(l,us.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return Yh.setScalar(0),Zh.setScalar(0),$h.setScalar(0),Yh.fromBufferAttribute(t,e),Zh.fromBufferAttribute(t,n),$h.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yh,r.x),o.addScaledVector(Zh,r.y),o.addScaledVector($h,r.z),o}static isFrontFacing(t,e,n,s){return Pi.subVectors(n,e),hs.subVectors(t,e),Pi.cross(hs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Pi.cross(hs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;Ar.subVectors(s,n),Rr.subVectors(r,n),Wh.subVectors(t,n);let a=Ar.dot(Wh),c=Rr.dot(Wh);if(a<=0&&c<=0)return e.copy(n);Xh.subVectors(t,s);let u=Ar.dot(Xh),h=Rr.dot(Xh);if(u>=0&&h<=u)return e.copy(s);let f=a*h-u*c;if(f<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),e.copy(n).addScaledVector(Ar,o);qh.subVectors(t,r);let d=Ar.dot(qh),p=Rr.dot(qh);if(p>=0&&d<=p)return e.copy(r);let v=d*c-a*p;if(v<=0&&c>=0&&p<=0)return l=c/(c-p),e.copy(n).addScaledVector(Rr,l);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return $f.subVectors(r,s),l=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector($f,l);let g=1/(m+v+f);return o=v*g,l=f*g,e.copy(n).addScaledVector(Ar,o).addScaledVector(Rr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Ii):Ii.fromBufferAttribute(r,o),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Co),Ja.subVectors(this.max,Co),Cr.subVectors(t.a,Co),Pr.subVectors(t.b,Co),Ir.subVectors(t.c,Co),!jh(pg,Cr,Pr,Ir,Ja)))return!1;Rs.subVectors(Pr,Cr),Cs.subVectors(Ir,Pr),tr.subVectors(Cr,Ir);let e=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-tr.z,tr.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,tr.z,0,-tr.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-tr.y,tr.x,0];return jh(e,Cr,Pr,Ir,Ja)?(Ka.crossVectors(Rs,Cs),e=[Ka.x,Ka.y,Ka.z],jh(e,Cr,Pr,Ir,Ja)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fs=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Ii=new nt,ja=new Si,Cr=new nt,Pr=new nt,Ir=new nt,Rs=new nt,Cs=new nt,tr=new nt,Co=new nt,Ja=new nt,Ka=new nt,er=new nt,pg=[1,0,0,0,1,0,0,0,1];function jh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){er.fromArray(i,r);let l=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),a=t.dot(er),c=e.dot(er),u=n.dot(er);if(Math.max(-Math.max(a,c,u),Math.min(a,c,u))>l)return!1}return!0}var bn=new nt,Qa=new Ft,mg=0,oi=class extends Li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xu,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=t!==void 0?nh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix3(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$u(t,this.array)}};var Kr=class extends oi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qr=class extends oi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends oi{constructor(t,e,n){super(new Float32Array(t),e,n)}},gg=new Si,Po=new nt,Jh=new nt,Ki=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Po.subVectors(t,this.center);let e=Po.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Po,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Po.copy(t.center).add(Jh)),this.expandByPoint(Po.copy(t.center).sub(Jh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xg=0,vi=new Le,Kh=new An,Lr=new nt,pi=new Si,Io=new Si,qi=new nt,tl=new nt,el=new nt,Fe=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(k0(t)?Qr:Kr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,n){return vi.makeTranslation(t,e,n),this.applyMatrix4(vi),this}scale(t,e,n){return vi.makeScale(t,e,n),this.applyMatrix4(vi),this}lookAt(t){return Kh.lookAt(t),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(tl.addVectors(this.boundingBox.min,pi.min),el.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(tl),this.boundingBox.expandByPoint(el)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];Io.setFromBufferAttribute(l),this.morphTargetsRelative?(tl.addVectors(pi.min,Io.min),el.addVectors(pi.max,Io.max),pi.expandByPoint(tl),pi.expandByPoint(el)):(pi.expandByPoint(Io.min),pi.expandByPoint(Io.max))}pi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)qi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qi));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)qi.fromBufferAttribute(l,c),a&&(Lr.fromBufferAttribute(t,c),qi.add(Lr)),s=Math.max(s,n.distanceToSquared(qi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new oi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let G=0;G<n.count;G++)l[G]=new nt,a[G]=new nt;let u=new nt,h=new nt,f=new nt,d=new Ft,p=new Ft,v=new Ft,m=new nt,g=new nt;function y(G,_,A){c[G]=c[_]=c[A]=1,u.fromBufferAttribute(n,G),h.fromBufferAttribute(n,_),f.fromBufferAttribute(n,A),d.fromBufferAttribute(r,G),p.fromBufferAttribute(r,_),v.fromBufferAttribute(r,A),h.sub(u),f.sub(u),p.sub(d),v.sub(d);let C=1/(p.x*v.y-v.x*p.y);isFinite(C)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(C),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(C),l[G].add(m),l[_].add(m),l[A].add(m),a[G].add(g),a[_].add(g),a[A].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let G=0,_=T.length;G<_;++G){let A=T[G],C=A.start,E=A.count;for(let F=C,O=Math.min(t.count,C+E);F<O;F+=3)y(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new nt,R=new nt,w=new nt,x=new nt;function S(G){w.fromBufferAttribute(s,G),x.copy(w);let _=l[G];b.copy(_),b.sub(w.multiplyScalar(w.dot(_))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),R.crossVectors(x,_);let C=R.dot(a[G])<0?-1:1;o.setXYZW(G,b.x,b.y,b.z,C)}for(let G=0,_=n.count;G<_;++G)c[G]&&S(G);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new oi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new nt,r=new nt,o=new nt,l=new nt,a=new nt,c=new nt,u=new nt,h=new nt;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),l.fromBufferAttribute(n,p),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),l.add(u),a.add(u),c.add(u),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qi.fromBufferAttribute(t,e),qi.normalize(),t.setXYZ(e,qi.x,qi.y,qi.z)}toNonIndexed(){function t(l,a){let c=l.array,u=l.itemSize,h=l.normalized,f=new c.constructor(a.length*u),d=0,p=0;for(let v=0,m=a.length;v<m;v++){l.isInterleavedBufferAttribute?d=a[v]*l.data.stride+l.offset:d=a[v]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new oi(f,u,h)}if(this.index===null)return be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);a.push(d)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[a]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xu,this.updateRanges=[],this.version=0,this.uuid=Ms()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function jf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ms()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Jn=new nt,to=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?nh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.applyMatrix4(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.applyNormalMatrix(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.transformDirection(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){qo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new oi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){qo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$u(t,this.data.array)}},Qh=new nt,_g=new nt,yg=new Te,Kn=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Qh.subVectors(n,e).cross(_g.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Qh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||yg.getNormalMatrix(t),s=this.coplanarPoint(Qh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},vg=0,Ni=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=uo,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Eu,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pl,this.stencilZFail=Pl,this.stencilZPass=Pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){be(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){be(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},eo=class extends Ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dr,Lo=new nt,Nr=new nt,Ur=new nt,Or=new Ft,Do=new Ft,lp=new Le,nl=new nt,No=new nt,il=new nt,Jf=new Ft,tu=new Ft,Kf=new Ft,$o=class extends An{constructor(t=new eo){if(super(),this.isSprite=!0,this.type="Sprite",Dr===void 0){Dr=new Fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zo(e,5);Dr.setIndex([0,1,2,0,2,3]),Dr.setAttribute("position",new to(n,3,0,!1)),Dr.setAttribute("uv",new to(n,2,3,!1))}this.geometry=Dr,this.material=t,this.center=new Ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nr.setFromMatrixScale(this.matrixWorld),lp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ur.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nr.multiplyScalar(-Ur.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;sl(nl.set(-.5,-.5,0),Ur,o,Nr,s,r),sl(No.set(.5,-.5,0),Ur,o,Nr,s,r),sl(il.set(.5,.5,0),Ur,o,Nr,s,r),Jf.set(0,0),tu.set(1,0),Kf.set(1,1);let l=t.ray.intersectTriangle(nl,No,il,!1,Lo);if(l===null&&(sl(No.set(-.5,.5,0),Ur,o,Nr,s,r),tu.set(0,1),l=t.ray.intersectTriangle(nl,il,No,!1,Lo),l===null))return;let a=t.ray.origin.distanceTo(Lo);a<t.near||a>t.far||e.push({distance:a,point:Lo.clone(),uv:Jr.getInterpolation(Lo,nl,No,il,Jf,tu,Kf,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function sl(i,t,e,n,s,r){Or.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Do.x=r*Or.x-s*Or.y,Do.y=s*Or.x+r*Or.y):Do.copy(Or),i.copy(t),i.x+=Do.x,i.y+=Do.y,i.applyMatrix4(lp)}var ds=new nt,eu=new nt,rl=new nt,ol=new nt,ms=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ds.copy(this.origin).addScaledVector(this.direction,e),ds.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){eu.copy(t).add(e).multiplyScalar(.5),rl.copy(e).sub(t).normalize(),ol.copy(this.origin).sub(eu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(rl),l=ol.dot(this.direction),a=-ol.dot(rl),c=ol.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*a-l,f=o*l-a,p=r*u,h>=0)if(f>=-p)if(f<=p){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*l)+f*(o*h+f+2*a)+c}else f=r,h=Math.max(0,-(o*f+l)),d=-h*h+f*(f+2*a)+c;else f=-r,h=Math.max(0,-(o*f+l)),d=-h*h+f*(f+2*a)+c;else f<=-p?(h=Math.max(0,-(-o*r+l)),f=h>0?-r:Math.min(Math.max(-r,-a),r),d=-h*h+f*(f+2*a)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-a),r),d=f*(f+2*a)+c):(h=Math.max(0,-(o*r+l)),f=h>0?r:Math.min(Math.max(-r,-a),r),d=-h*h+f*(f+2*a)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+l)),d=-h*h+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(eu).addScaledVector(rl,f),d}intersectSphere(t,e){if(t.radius<0)return null;ds.subVectors(t.center,this.origin);let n=ds.dot(this.direction),s=ds.dot(ds)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(l=(t.min.z-f.z)*h,a=(t.max.z-f.z)*h):(l=(t.max.z-f.z)*h,a=(t.min.z-f.z)*h),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ds)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,u=l.z,h=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,T=n.z-o.z,b=Math.abs(a),R=Math.abs(c),w=Math.abs(u),x,S,G,_,A,C,E,F,O,N,X,k;if(b>=R&&b>=w?(G=a,C=h,O=p,k=g,a>=0?(x=c,S=u,_=f,A=d,E=v,F=m,N=y,X=T):(x=u,S=c,_=d,A=f,E=m,F=v,N=T,X=y)):R>=w?(G=c,C=f,O=v,k=y,c>=0?(x=u,S=a,_=d,A=h,E=m,F=p,N=T,X=g):(x=a,S=u,_=h,A=d,E=p,F=m,N=g,X=T)):(G=u,C=d,O=m,k=T,u>=0?(x=a,S=c,_=h,A=f,E=p,F=v,N=g,X=y):(x=c,S=a,_=f,A=h,E=v,F=p,N=y,X=g)),G===0)return null;let L=x/G,H=S/G,j=1/G,D=_-L*C,K=A-H*C,U=E-L*O,Z=F-H*O,z=N-L*k,J=X-H*k,tt=z*Z-J*U,ct=D*J-K*z,_t=U*K-Z*D;if(s){if(tt<0||ct<0||_t<0)return null}else if((tt<0||ct<0||_t<0)&&(tt>0||ct>0||_t>0))return null;let dt=tt+ct+_t;if(dt===0)return null;let St=j*(tt*C+ct*O+_t*k);return(dt>0?St<0:St>0)?null:this.at(St/dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pn=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qf=new Le,nr=new ms,al=new Ki,td=new nt,ll=new nt,cl=new nt,hl=new nt,ed=new nt,nd=new nt,id=new nt,ul=new Ft,fl=new Ft,dl=new Ft,nu=new tn,pl=new tn,sd=new nt,ml=new nt,ze=class extends An{constructor(t=new Fe,e=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){pl.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=a[c];h!==0&&(nu.fromBufferAttribute(o[c],e),l?pl.addScaledVector(nu,h):pl.addScaledVector(nu.sub(n),h))}n.add(pl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(r),nr.copy(t.ray).recast(t.near),!(al.containsPoint(nr.origin)===!1&&(nr.intersectSphere(al,td)===null||nr.origin.distanceToSquared(td)>(t.far-t.near)**2))&&(Qf.copy(r).invert(),nr.copy(t.ray).applyMatrix4(Qf),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,nr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,R=T;b<R;b+=3){let w=l.getX(b),x=l.getX(b+1),S=l.getX(b+2);s=gl(this,g,t,n,c,u,h,w,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=l.getX(m),T=l.getX(m+1),b=l.getX(m+2);s=gl(this,o,t,n,c,u,h,y,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,R=T;b<R;b+=3){let w=b,x=b+1,S=b+2;s=gl(this,g,t,n,c,u,h,w,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=m,T=m+1,b=m+2;s=gl(this,o,t,n,c,u,h,y,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function bg(i,t,e,n,s,r,o,l){let a;if(t.side===Bn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===zs,l),a===null)return null;ml.copy(l),ml.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ml);return c<e.near||c>e.far?null:{distance:c,point:ml.clone(),object:i}}function gl(i,t,e,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,ll),i.getVertexAttribute("position",a,cl),i.getVertexAttribute("position",c,hl);let u=bg(i,t,e,n,ll,cl,hl,sd);if(u){let h=new nt;Jr.getBarycoord(sd,ll,cl,hl,h),s&&(i.getVertexAttribute("uv",l,ul),i.getVertexAttribute("uv",a,fl),i.getVertexAttribute("uv",c,dl),u.uv=new Ft().addScaledVector(ul,h.x).addScaledVector(fl,h.y).addScaledVector(dl,h.z)),r&&(i.getVertexAttribute("uv1",l,ul),i.getVertexAttribute("uv1",a,fl),i.getVertexAttribute("uv1",c,dl),u.uv1=new Ft().addScaledVector(ul,h.x).addScaledVector(fl,h.y).addScaledVector(dl,h.z)),o&&(i.getVertexAttribute("normal",l,ed),i.getVertexAttribute("normal",a,nd),i.getVertexAttribute("normal",c,id),u.normal=new nt().addScaledVector(ed,h.x).addScaledVector(nd,h.y).addScaledVector(id,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new nt,materialIndex:0};Jr.getNormal(ll,cl,hl,f.normal),u.face=f,u.barycoord=h}return u}var ti=class extends Wn{constructor(t=null,e=1,n=1,s,r,o,l,a,c=fn,u=fn,h,f){super(null,o,l,a,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var no=class extends oi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fr=new Le,rd=new Le,xl=[],od=new Si,Sg=new Le,Uo=new ze,Oo=new Ki,Ui=class extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new no(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),od.copy(t.boundingBox).applyMatrix4(Fr),this.boundingBox.union(od)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),Oo.copy(t.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(Oo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Uo.geometry=this.geometry,Uo.material=this.material,Uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(n),t.ray.intersectsSphere(Oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),rd.multiplyMatrices(n,Fr),Uo.matrixWorld=rd,Uo.raycast(t,xl);for(let o=0,l=xl.length;o<l;o++){let a=xl[o];a.instanceId=r,a.object=this,e.push(a)}xl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new no(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ti(new Float32Array(s*this.count),s,this.count,bc,ei));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ir=new Ki,Mg=new Ft(.5,.5),_l=new nt,Is=class{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bi,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],T=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-o,d-u,g-p,R-y).normalize(),s[1].setComponents(c+o,d+u,g+p,R+y).normalize(),s[2].setComponents(c+l,d+h,g+v,R+T).normalize(),s[3].setComponents(c-l,d-h,g-v,R-T).normalize(),n)s[4].setComponents(a,f,m,b).normalize(),s[5].setComponents(c-a,d-f,g-m,R-b).normalize();else if(s[4].setComponents(c-a,d-f,g-m,R-b).normalize(),e===bi)s[5].setComponents(c+a,d+f,g+m,R+b).normalize();else if(e===Wr)s[5].setComponents(a,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){ir.center.set(0,0,0);let e=Mg.distanceTo(t.center);return ir.radius=.7071067811865476+e,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_l.x=s.normal.x>0?t.max.x:t.min.x,_l.y=s.normal.y>0?t.max.y:t.min.y,_l.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_l)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ad=new Le,Wl=class i{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Is),n[s].setFromProjectionMatrix(ad,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Is),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var io=class extends Ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Xl=new nt,ql=new nt,ld=new Le,Fo=new ms,yl=new Ki,iu=new nt,cd=new nt,Yl=class extends An{constructor(t=new Fe,e=new io){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Xl.fromBufferAttribute(e,s-1),ql.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Xl.distanceTo(ql);t.setAttribute("lineDistance",new fe(n,1))}else be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(s),yl.radius+=r,t.ray.intersectsSphere(yl)===!1)return;ld.copy(s).invert(),Fo.copy(t.ray).applyMatrix4(ld);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let g=u.getX(v),y=u.getX(v+1),T=vl(this,t,Fo,a,g,y,v);T&&e.push(T)}if(this.isLineLoop){let v=u.getX(p-1),m=u.getX(d),g=vl(this,t,Fo,a,v,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let g=vl(this,t,Fo,a,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=vl(this,t,Fo,a,p-1,d,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function vl(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if(Xl.fromBufferAttribute(l,s),ql.fromBufferAttribute(l,r),e.distanceSqToSegment(Xl,ql,iu,cd)>n)return;iu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(iu);if(!(c<t.near||c>t.far))return{distance:c,point:cd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var hd=new nt,ud=new nt,jo=class extends Yl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)hd.fromBufferAttribute(e,s),ud.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hd.distanceTo(ud);t.setAttribute("lineDistance",new fe(n,1))}else be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ls=class extends Ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fd=new Le,fu=new ms,bl=new Ki,Sl=new nt,rr=class extends An{constructor(t=new Fe,e=new Ls){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(s),bl.radius+=r,t.ray.intersectsSphere(bl)===!1)return;fd.copy(s).invert(),fu.copy(t.ray).applyMatrix4(fd);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,v=d;p<v;p++){let m=c.getX(p);Sl.fromBufferAttribute(h,m),dd(Sl,m,a,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,v=d;p<v;p++)Sl.fromBufferAttribute(h,p),dd(Sl,p,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function dd(i,t,e,n,s,r,o){let l=fu.distanceSqToPoint(i);if(l<e){let a=new nt;fu.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Jo=class extends Wn{constructor(t=[],e=bs,n,s,r,o,l,a,c,u){super(t,e,n,s,r,o,l,a,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rn=class extends Wn{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gs=class extends Wn{constructor(t,e,n=Fi,s,r,o,l=fn,a=fn,c,u=Ji,h=1){if(u!==Ji&&u!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,l,a,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ko=class extends gs{constructor(t,e=Fi,n=bs,s,r,o=fn,l=fn,a,c=Ji){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,l,a,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qo=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pe=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(h,2));function p(v,m,g,y,T,b,R,w,x,S,G){let _=b/x,A=R/S,C=b/2,E=R/2,F=w/2,O=x+1,N=S+1,X=0,k=0,L=new nt;for(let H=0;H<N;H++){let j=H*A-E;for(let D=0;D<O;D++){let K=D*_-C;L[v]=K*y,L[m]=j*T,L[g]=F,c.push(L.x,L.y,L.z),L[v]=0,L[m]=0,L[g]=w>0?1:-1,u.push(L.x,L.y,L.z),h.push(D/x),h.push(1-H/S),X+=1}}for(let H=0;H<S;H++)for(let j=0;j<x;j++){let D=f+j+O*H,K=f+j+O*(H+1),U=f+(j+1)+O*(H+1),Z=f+(j+1)+O*H;a.push(D,K,Z),a.push(K,U,Z),k+=6}l.addGroup(d,k,G),d+=k,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},or=class i extends Fe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],a=[],c=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,p=n*2+r,v=s+1,m=new nt,g=new nt;for(let y=0;y<=p;y++){let T=0,b=0,R=0,w=0;if(y<=n){let G=y/n,_=G*Math.PI/2;b=-u-t*Math.cos(_),R=t*Math.sin(_),w=-t*Math.cos(_),T=G*h}else if(y<=n+r){let G=(y-n)/r;b=-u+G*e,R=t,w=0,T=h+G*f}else{let G=(y-n-r)/n,_=G*Math.PI/2;b=u+t*Math.sin(_),R=t*Math.cos(_),w=t*Math.sin(_),T=h+f+G*h}let x=Math.max(0,Math.min(1,T/d)),S=0;y===0?S=-.5/s:y===p&&(S=.5/s);for(let G=0;G<=s;G++){let _=G/s,A=_*Math.PI*2,C=Math.sin(A),E=Math.cos(A);g.x=-R*E,g.y=b,g.z=R*C,l.push(g.x,g.y,g.z),m.set(-R*E,w,R*C),m.normalize(),a.push(m.x,m.y,m.z),c.push(_+S,x)}if(y>0){let G=(y-1)*v;for(let _=0;_<s;_++){let A=G+_,C=G+_+1,E=y*v+_,F=y*v+_+1;o.push(A,C,E),o.push(C,F,E)}}}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Oi=class i extends Fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],a=[],c=new nt,u=new Ft;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,a.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ue=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,v=[],m=n/2,g=0;y(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(d,2));function y(){let b=new nt,R=new nt,w=0,x=(e-t)/n;for(let S=0;S<=r;S++){let G=[],_=S/r,A=_*(e-t)+t;for(let C=0;C<=s;C++){let E=C/s,F=E*a+l,O=Math.sin(F),N=Math.cos(F);R.x=A*O,R.y=-_*n+m,R.z=A*N,h.push(R.x,R.y,R.z),b.set(O,x,N).normalize(),f.push(b.x,b.y,b.z),d.push(E,1-_),G.push(p++)}v.push(G)}for(let S=0;S<s;S++)for(let G=0;G<r;G++){let _=v[G][S],A=v[G+1][S],C=v[G+1][S+1],E=v[G][S+1];(t>0||G!==0)&&(u.push(_,A,E),w+=3),(e>0||G!==r-1)&&(u.push(A,C,E),w+=3)}c.addGroup(g,w,0),g+=w}function T(b){let R=p,w=new Ft,x=new nt,S=0,G=b===!0?t:e,_=b===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),p++;let A=p;for(let C=0;C<=s;C++){let F=C/s*a+l,O=Math.cos(F),N=Math.sin(F);x.x=G*N,x.y=m*_,x.z=G*O,h.push(x.x,x.y,x.z),f.push(0,_,0),w.x=O*.5+.5,w.y=N*.5*_+.5,d.push(w.x,w.y),p++}for(let C=0;C<s;C++){let E=R+C,F=A+C;b===!0?u.push(F,F+1,E):u.push(F+1,F,E),S+=3}c.addGroup(g,S,b===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xs=class i extends Ue{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ta=class i extends Fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),u(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let T=new nt,b=new nt,R=new nt;for(let w=0;w<e.length;w+=3)d(e[w+0],T),d(e[w+1],b),d(e[w+2],R),a(T,b,R,y)}function a(y,T,b,R){let w=R+1,x=[];for(let S=0;S<=w;S++){x[S]=[];let G=y.clone().lerp(b,S/w),_=T.clone().lerp(b,S/w),A=w-S;for(let C=0;C<=A;C++)C===0&&S===w?x[S][C]=G:x[S][C]=G.clone().lerp(_,C/A)}for(let S=0;S<w;S++)for(let G=0;G<2*(w-S)-1;G++){let _=Math.floor(G/2);G%2===0?(f(x[S][_+1]),f(x[S+1][_]),f(x[S][_])):(f(x[S][_+1]),f(x[S+1][_+1]),f(x[S+1][_]))}}function c(y){let T=new nt;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(y),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function u(){let y=new nt;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let b=m(y)/2/Math.PI+.5,R=g(y)/Math.PI+.5;o.push(b,1-R)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){let T=o[y+0],b=o[y+2],R=o[y+4],w=Math.max(T,b,R),x=Math.min(T,b,R);w>.9&&x<.1&&(T<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,T){let b=y*3;T.x=t[b+0],T.y=t[b+1],T.z=t[b+2]}function p(){let y=new nt,T=new nt,b=new nt,R=new nt,w=new Ft,x=new Ft,S=new Ft;for(let G=0,_=0;G<r.length;G+=9,_+=6){y.set(r[G+0],r[G+1],r[G+2]),T.set(r[G+3],r[G+4],r[G+5]),b.set(r[G+6],r[G+7],r[G+8]),w.set(o[_+0],o[_+1]),x.set(o[_+2],o[_+3]),S.set(o[_+4],o[_+5]),R.copy(y).add(T).add(b).divideScalar(3);let A=m(R);v(w,_+0,y,A),v(x,_+2,T,A),v(S,_+4,b,A)}}function v(y,T,b,R){R<0&&y.x===1&&(o[T]=y.x-1),b.x===0&&b.z===0&&(o[T]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){be("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=e||(o.isVector2?new Ft:new nt);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new nt,s=[],r=[],o=[],l=new nt,a=new Le;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new nt)}r[0]=new nt,o[0]=new nt;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(Re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(a.makeRotationAxis(l,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(a.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},so=class extends gi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new Ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=a-this.aX,d=c-this.aY;a=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zl=class extends so{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ju(){let i=0,t=0,e=0,n=0;function s(r,o,l,a){i=r,t=l,e=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,u,h){let f=(o-r)/c-(l-r)/(c+u)+(l-o)/u,d=(l-o)/u-(a-o)/(u+h)+(a-l)/h;f*=u,d*=u,s(o,l,f,d)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var pd=new nt,md=new nt,su=new ju,ru=new ju,ou=new ju,xi=class extends gi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new nt){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(md.subVectors(s[0],s[1]).add(s[0]),c=md);let h=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(pd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=pd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),su.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,v,m),ru.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,v,m),ou.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(su.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),ru.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),ou.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(su.calc(a),ru.calc(a),ou.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,a=i*l;return(2*e-2*n+r+o)*a+(-3*e+3*n-2*r-o)*l+r*i+e}function wg(i,t){let e=1-i;return e*e*t}function Eg(i,t){return 2*(1-i)*i*t}function Tg(i,t){return i*i*t}function Ho(i,t,e,n){return wg(i,t)+Eg(i,e)+Tg(i,n)}function Ag(i,t){let e=1-i;return e*e*e*t}function Rg(i,t){let e=1-i;return 3*e*e*i*t}function Cg(i,t){return 3*(1-i)*i*i*t}function Pg(i,t){return i*i*i*t}function Go(i,t,e,n,s){return Ag(i,t)+Rg(i,e)+Cg(i,n)+Pg(i,s)}var ea=class extends gi{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Go(t,s.x,r.x,o.x,l.x),Go(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$l=class extends gi{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Go(t,s.x,r.x,o.x,l.x),Go(t,s.y,r.y,o.y,l.y),Go(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},na=class extends gi{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_s=class extends gi{constructor(t=new nt,e=new nt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends gi{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ho(t,s.x,r.x,o.x),Ho(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends gi{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ho(t,s.x,r.x,o.x),Ho(t,s.y,r.y,o.y),Ho(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ys=class extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(gd(l,a.x,c.x,u.x,h.x),gd(l,a.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},jl=Object.freeze({__proto__:null,ArcCurve:Zl,CatmullRomCurve3:xi,CubicBezierCurve:ea,CubicBezierCurve3:$l,EllipseCurve:so,LineCurve:na,LineCurve3:_s,QuadraticBezierCurve:ia,QuadraticBezierCurve3:sa,SplineCurve:ys}),Jl=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(l);for(let c=0;c<a.length;c++){let u=a[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new jl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fn=class extends Jl{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new na(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ia(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let l=new ea(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ys(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+l,e+a,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,l,a){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,l,a),this}absellipse(t,e,n,s,r,o,l,a){let c=new so(t,e,n,s,r,o,l,a);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ie=class extends Fn{constructor(t){super(t),this.uuid=Ms(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Fn().fromJSON(s))}return this}};function Ig(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=cp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=Og(i,t,r,e)),i.length>80*e){l=i[0],a=i[1];let u=l,h=a;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<l&&(l=d),p<a&&(a=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-l,h-a),c=c!==0?32767/c:0}return ra(r,o,e,l,a,c,0),o}function cp(i,t,e,n,s){let r;if(s===Yg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=xd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=xd(o/n|0,i[o],i[o+1],r);return r&&ro(r,r.next)&&(aa(r),r=r.next),r}function ar(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ro(e,e.next)||un(e.prev,e,e.next)===0)){if(aa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ra(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Hg(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?Dg(i,n,s,r):Lg(i)){t.push(a.i,i.i,c.i),aa(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=Ng(ar(i),t),ra(i,t,e,n,s,r,2)):o===2&&Ug(i,t,e,n,s,r):ra(ar(i),t,e,n,s,r,1);break}}}function Lg(i){let t=i.prev,e=i,n=i.next;if(un(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,l=t.y,a=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(l,a,c),f=Math.max(s,r,o),d=Math.max(l,a,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Bo(s,l,r,a,o,c,p.x,p.y)&&un(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Dg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(un(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(l,a,c),p=Math.min(u,h,f),v=Math.max(l,a,c),m=Math.max(u,h,f),g=du(d,p,t,e,n),y=du(v,m,t,e,n),T=i.prevZ,b=i.nextZ;for(;T&&T.z>=g&&b&&b.z<=y;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&Bo(l,u,a,h,c,f,T.x,T.y)&&un(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=d&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Bo(l,u,a,h,c,f,b.x,b.y)&&un(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=g;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&Bo(l,u,a,h,c,f,T.x,T.y)&&un(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=y;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Bo(l,u,a,h,c,f,b.x,b.y)&&un(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ng(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ro(n,s)&&up(n,e,e.next,s)&&oa(n,s)&&oa(s,n)&&(t.push(n.i,e.i,s.i),aa(e),aa(e.next),e=i=s),e=e.next}while(e!==i);return ar(e)}function Ug(i,t,e,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&Wg(o,l)){let a=fp(o,l);o=ar(o,o.next),a=ar(a,a.next),ra(o,t,e,n,s,r,0),ra(a,t,e,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function Og(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let l=t[r]*n,a=r<o-1?t[r+1]*n:i.length,c=cp(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(Vg(c))}s.sort(Fg);for(let r=0;r<s.length;r++)e=Bg(s[r],e);return e}function Fg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Bg(i,t){let e=zg(i,t);if(!e)return t;let n=fp(e,i);return ar(n,n.next),ar(e,e.next)}function zg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ro(i,e))return e;do{if(ro(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,a=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=a&&n!==e.x&&hp(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);oa(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&kg(o,e)))&&(o=e,u=h)}e=e.next}while(e!==l);return o}function kg(i,t){return un(i.prev,i,t.prev)<0&&un(t.next,i,i.next)<0}function Hg(i,t,e,n){let s=i;do s.z===0&&(s.z=du(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Gg(s)}function Gg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,l=0;for(let c=0;c<e&&(l++,o=o.nextZ,!!o);c++);let a=e;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function du(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Vg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function hp(i,t,e,n,s,r,o,l){return(s-o)*(t-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(n-l)}function Bo(i,t,e,n,s,r,o,l){return!(i===o&&t===l)&&hp(i,t,e,n,s,r,o,l)}function Wg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Xg(i,t)&&(oa(i,t)&&oa(t,i)&&qg(i,t)&&(un(i.prev,i,t.prev)||un(i,t.prev,t))||ro(i,t)&&un(i.prev,i,i.next)>0&&un(t.prev,t,t.next)>0)}function un(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ro(i,t){return i.x===t.x&&i.y===t.y}function up(i,t,e,n){let s=wl(un(i,t,e)),r=wl(un(i,t,n)),o=wl(un(e,n,i)),l=wl(un(e,n,t));return!!(s!==r&&o!==l||s===0&&Ml(i,e,t)||r===0&&Ml(i,n,t)||o===0&&Ml(e,i,n)||l===0&&Ml(e,t,n))}function Ml(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wl(i){return i>0?1:i<0?-1:0}function Xg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&up(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function oa(i,t){return un(i.prev,i,i.next)<0?un(i,t,i.next)>=0&&un(i,i.prev,t)>=0:un(i,t,i.prev)<0||un(i,i.next,t)<0}function qg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function fp(i,t){let e=pu(i.i,i.x,i.y),n=pu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xd(i,t,e,n){let s=pu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function aa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function pu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var mu=class{static triangulate(t,e,n=2){return Ig(t,e,n)}},ji=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];_d(t),yd(n,t);let o=t.length;e.forEach(_d);for(let a=0;a<e.length;a++)s.push(o),o+=e[a].length,yd(n,e[a]);let l=mu.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function _d(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var We=class i extends Fe{constructor(t=new Ie([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,a=t.length;l<a;l++){let c=t[l];o(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(l){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Zg,T,b=!1,R,w,x,S;if(g){T=g.getSpacedPoints(u),b=!0,f=!1;let W=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(u,W),w=new nt,x=new nt,S=new nt}f||(m=0,d=0,p=0,v=0);let G=l.extractPoints(c),_=G.shape,A=G.holes;!ji.isClockWise(_)&&(_=_.reverse());for(let W=0,V=A.length;W<V;W++){let P=A[W];ji.isClockWise(P)&&(A[W]=P.reverse())}function E(W){let P=10000000000000001e-36,Y=W[0];for(let Q=1;Q<=W.length;Q++){let it=Q%W.length,st=W[it],mt=st.x-Y.x,It=st.y-Y.y,gt=mt*mt+It*It,q=Math.max(Math.abs(st.x),Math.abs(st.y),Math.abs(Y.x),Math.abs(Y.y)),jt=P*q*q;if(gt<=jt){W.splice(it,1),Q--;continue}Y=st}}E(_),A.forEach(E);let F=A.length,O=_;for(let W=0;W<F;W++){let V=A[W];_=_.concat(V)}function N(W,V,P){return V||ve("ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(V,P)}let X=_.length;function k(W,V,P){let Y,Q,it,st=W.x-V.x,mt=W.y-V.y,It=P.x-W.x,gt=P.y-W.y,q=st*st+mt*mt,jt=st*gt-mt*It;if(Math.abs(jt)>Number.EPSILON){let Xt=Math.sqrt(q),Kt=Math.sqrt(It*It+gt*gt),Wt=V.x-mt/Xt,ht=V.y+st/Xt,lt=P.x-gt/Kt,Et=P.y+It/Kt,I=((lt-Wt)*gt-(Et-ht)*It)/(st*gt-mt*It);Y=Wt+st*I-W.x,Q=ht+mt*I-W.y;let M=Y*Y+Q*Q;if(M<=2)return new Ft(Y,Q);it=Math.sqrt(M/2)}else{let Xt=!1;st>Number.EPSILON?It>Number.EPSILON&&(Xt=!0):st<-Number.EPSILON?It<-Number.EPSILON&&(Xt=!0):Math.sign(mt)===Math.sign(gt)&&(Xt=!0),Xt?(Y=-mt,Q=st,it=Math.sqrt(q)):(Y=st,Q=mt,it=Math.sqrt(q/2))}return new Ft(Y/it,Q/it)}let L=[];for(let W=0,V=O.length,P=V-1,Y=W+1;W<V;W++,P++,Y++)P===V&&(P=0),Y===V&&(Y=0),L[W]=k(O[W],O[P],O[Y]);let H=[],j,D=L.concat();for(let W=0,V=F;W<V;W++){let P=A[W];j=[];for(let Y=0,Q=P.length,it=Q-1,st=Y+1;Y<Q;Y++,it++,st++)it===Q&&(it=0),st===Q&&(st=0),j[Y]=k(P[Y],P[it],P[st]);H.push(j),D=D.concat(j)}let K;if(m===0)K=ji.triangulateShape(O,A);else{let W=[],V=[];for(let P=0;P<m;P++){let Y=P/m,Q=d*Math.cos(Y*Math.PI/2),it=p*Math.sin(Y*Math.PI/2)+v;for(let st=0,mt=O.length;st<mt;st++){let It=N(O[st],L[st],it);ct(It.x,It.y,-Q),Y===0&&W.push(It)}for(let st=0,mt=F;st<mt;st++){let It=A[st];j=H[st];let gt=[];for(let q=0,jt=It.length;q<jt;q++){let Xt=N(It[q],j[q],it);ct(Xt.x,Xt.y,-Q),Y===0&&gt.push(Xt)}Y===0&&V.push(gt)}}K=ji.triangulateShape(W,V)}let U=K.length,Z=p+v;for(let W=0;W<X;W++){let V=f?N(_[W],D[W],Z):_[W];b?(x.copy(R.normals[0]).multiplyScalar(V.x),w.copy(R.binormals[0]).multiplyScalar(V.y),S.copy(T[0]).add(x).add(w),ct(S.x,S.y,S.z)):ct(V.x,V.y,0)}for(let W=1;W<=u;W++)for(let V=0;V<X;V++){let P=f?N(_[V],D[V],Z):_[V];b?(x.copy(R.normals[W]).multiplyScalar(P.x),w.copy(R.binormals[W]).multiplyScalar(P.y),S.copy(T[W]).add(x).add(w),ct(S.x,S.y,S.z)):ct(P.x,P.y,h/u*W)}for(let W=m-1;W>=0;W--){let V=W/m,P=d*Math.cos(V*Math.PI/2),Y=p*Math.sin(V*Math.PI/2)+v;for(let Q=0,it=O.length;Q<it;Q++){let st=N(O[Q],L[Q],Y);ct(st.x,st.y,h+P)}for(let Q=0,it=A.length;Q<it;Q++){let st=A[Q];j=H[Q];for(let mt=0,It=st.length;mt<It;mt++){let gt=N(st[mt],j[mt],Y);b?ct(gt.x,gt.y+T[u-1].y,T[u-1].x+P):ct(gt.x,gt.y,h+P)}}}z(),J();function z(){let W=s.length/3;if(f){let V=0,P=X*V;for(let Y=0;Y<U;Y++){let Q=K[Y];_t(Q[2]+P,Q[1]+P,Q[0]+P)}V=u+m*2,P=X*V;for(let Y=0;Y<U;Y++){let Q=K[Y];_t(Q[0]+P,Q[1]+P,Q[2]+P)}}else{for(let V=0;V<U;V++){let P=K[V];_t(P[2],P[1],P[0])}for(let V=0;V<U;V++){let P=K[V];_t(P[0]+X*u,P[1]+X*u,P[2]+X*u)}}n.addGroup(W,s.length/3-W,0)}function J(){let W=s.length/3,V=0;tt(O,V),V+=O.length;for(let P=0,Y=A.length;P<Y;P++){let Q=A[P];tt(Q,V),V+=Q.length}n.addGroup(W,s.length/3-W,1)}function tt(W,V){let P=W.length;for(;--P>=0;){let Y=P,Q=P-1;Q<0&&(Q=W.length-1);for(let it=0,st=u+m*2;it<st;it++){let mt=X*it,It=X*(it+1),gt=V+Y+mt,q=V+Q+mt,jt=V+Q+It,Xt=V+Y+It;dt(gt,q,jt,Xt)}}}function ct(W,V,P){a.push(W),a.push(V),a.push(P)}function _t(W,V,P){St(W),St(V),St(P);let Y=s.length/3,Q=y.generateTopUV(n,s,Y-3,Y-2,Y-1);ot(Q[0]),ot(Q[1]),ot(Q[2])}function dt(W,V,P,Y){St(W),St(V),St(Y),St(V),St(P),St(Y);let Q=s.length/3,it=y.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);ot(it[0]),ot(it[1]),ot(it[3]),ot(it[1]),ot(it[2]),ot(it[3])}function St(W){s.push(a[W*3+0]),s.push(a[W*3+1]),s.push(a[W*3+2])}function ot(W){r.push(W.x),r.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $g(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new jl[s.type]().fromJSON(s)),new i(n,t.options)}},Zg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],l=t[n*3],a=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new Ft(r,o),new Ft(l,a),new Ft(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],l=t[e*3+1],a=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(l-u)<Math.abs(o-c)?[new Ft(o,1-a),new Ft(c,1-h),new Ft(f,1-p),new Ft(v,1-g)]:[new Ft(l,1-a),new Ft(u,1-h),new Ft(d,1-p),new Ft(m,1-g)]}};function $g(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var lr=class i extends ta{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},vs=class i extends Fe{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Re(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],u=1/e,h=new nt,f=new Ft,d=new nt,p=new nt,v=new nt,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),a.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),a.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=e;y++){let T=n+y*u*s,b=Math.sin(T),R=Math.cos(T);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*b,h.y=t[w].y,h.z=t[w].x*R,o.push(h.x,h.y,h.z),f.x=y/e,f.y=w/(t.length-1),l.push(f.x,f.y);let x=a[3*w+0]*b,S=a[3*w+1],G=a[3*w+0]*R;c.push(x,S,G)}}for(let y=0;y<e;y++)for(let T=0;T<t.length-1;T++){let b=T+y*t.length,R=b,w=b+t.length,x=b+t.length+1,S=b+1;r.push(R,w,S),r.push(x,S,w)}this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("uv",new fe(l,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},la=class i extends ta{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Xe=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,u=a+1,h=t/l,f=e/a,d=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let y=g*f-o;for(let T=0;T<c;T++){let b=T*h-r;p.push(b,-y,0),v.push(0,0,1),m.push(T/l),m.push(1-g/a)}}for(let g=0;g<a;g++)for(let y=0;y<l;y++){let T=y+c*g,b=y+c*(g+1),R=y+1+c*(g+1),w=y+1+c*g;d.push(T,b,w),d.push(b,R,w)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Mi=class i extends Fe{constructor(t=new Ie([new Ft(0,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],l=0,a=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(l,a,u),l+=a,a=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(o,2));function c(u){let h=s.length/3,f=u.extractPoints(e),d=f.shape,p=f.holes;ji.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];ji.isClockWise(y)===!0&&(p[m]=y.reverse())}let v=ji.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];d=d.concat(y)}for(let m=0,g=d.length;m<g;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=v.length;m<g;m++){let y=v[m],T=y[0]+h,b=y[1]+h,R=y[2]+h;n.push(T,b,R),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return jg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function jg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Oe=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,u=[],h=new nt,f=new nt,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],T=g/n,b=o+T*l,R=t*Math.cos(b),w=Math.sqrt(t*t-R*R),x=0;g===0&&o===0?x=.5/e:g===n&&a===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let G=S/e,_=s+G*r;h.x=-w*Math.cos(_),h.y=R,h.z=w*Math.sin(_),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(G+x,1-T),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let T=u[g][y+1],b=u[g][y],R=u[g+1][y],w=u[g+1][y+1];(g!==0||o>0)&&d.push(T,b,w),(g!==n-1||a<Math.PI)&&d.push(b,R,w)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var cn=class i extends Fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],u=[],h=[],f=new nt,d=new nt,p=new nt;for(let v=0;v<=n;v++){let m=o+v/n*l;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,T=(s+1)*(v-1)+m,b=(s+1)*v+m;a.push(g,y,b),a.push(y,T,b)}this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Xn=class i extends Fe{constructor(t=new sa(new nt(-1,-1,0),new nt(-1,1,0),new nt(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new nt,a=new nt,c=new Ft,u=new nt,h=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(d,2));function v(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),y(),g()}function m(T){u=t.getPointAt(T/e,u);let b=o.normals[T],R=o.binormals[T];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,S=Math.sin(x),G=-Math.cos(x);a.x=G*b.x+S*R.x,a.y=G*b.y+S*R.y,a.z=G*b.z+S*R.z,a.normalize(),f.push(a.x,a.y,a.z),l.x=u.x+n*a.x,l.y=u.y+n*a.y,l.z=u.z+n*a.z,h.push(l.x,l.y,l.z)}}function g(){for(let T=1;T<=e;T++)for(let b=1;b<=s;b++){let R=(s+1)*(T-1)+(b-1),w=(s+1)*T+(b-1),x=(s+1)*T+b,S=(s+1)*(T-1)+b;p.push(R,w,S),p.push(w,x,S)}}function y(){for(let T=0;T<=e;T++)for(let b=0;b<=s;b++)c.x=T/e,c.y=b/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new jl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function pr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(vd(s))s.isRenderTargetTexture?(be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(vd(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function qn(i){let t={};for(let e=0;e<i.length;e++){let n=pr(i[e]);for(let s in n)t[s]=n[s]}return t}function vd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ju(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}var dp={clone:pr,merge:qn},Kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kg,this.fragmentShader=Qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pr(t.uniforms),this.uniformsGroups=Jg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Kl=class extends ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pe=class extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ql=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tc=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function El(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ec=class extends Ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cu,endingEnd:cu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case hu:r=t,l=2*e-n;break;case uu:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case hu:o=t,a=2*n-e;break;case uu:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,T=(-1-d)*m+(1.5+d)*v+.5*p,b=d*m-d*v;for(let R=0;R!==l;++R)r[R]=g*o[u+R]+y*o[c+R]+T*o[a+R]+b*o[h+R];return r}},nc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==l;++f)r[f]=o[c+f]*h+o[a+f]*u;return r}},ic=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sc=class extends Ds{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==l;++m)r[m]=o[c+m]*v+o[a+m]*p;return r}let f=l*2,d=t-1;for(let p=0;p!==l;++p){let v=o[c+p],m=o[a+p],g=d*f+p*2,y=h[g],T=h[g+1],b=t*f+p*2,R=u[b],w=u[b+1],x=ex(n,e,y,R,s);r[p]=pp(x,v,T,w,m)}return r}};function pp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function tx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ex(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=pp(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=tx(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var _i=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),El(t.settings)&&(n.settings={inTangents:Br(t.settings.inTangents,Array),outTangents:Br(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vo:e=this.InterpolantFactoryMethodDiscrete;break;case kl:e=this.InterpolantFactoryMethodLinear;break;case Cl:e=this.InterpolantFactoryMethodSmooth;break;case lu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return be("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return kl;case this.InterpolantFactoryMethodSmooth:return Cl;case this.InterpolantFactoryMethodBezier:return lu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;El(this.settings)&&(bd(this.settings.inTangents,t),bd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;El(this.settings)&&(Sd(this.settings.inTangents,t),Sd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ve("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ve("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){ve("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){ve("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&G0(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){ve("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cl,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],u=t[l+1];if(c!==u&&(l!==1||c!==t[0]))if(s)a=!0;else{let h=l*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let v=e[h+p];if(v!==e[f+p]||v!==e[d+p]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let h=l*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,El(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Sd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=kl;var Ns=class extends _i{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Vo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};rc.prototype.ValueTypeName="color";var oc=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};oc.prototype.ValueTypeName="number";var ac=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let u=c+l;c!==u;c+=4)Qn.slerpFlat(r,0,o,c-l,o,c,a);return r}},ca=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends _i{constructor(t,e,n){super(t,e,n)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Vo;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};lc.prototype.ValueTypeName="vector";var Il={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Md(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Md(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Md(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var cc=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,l),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mp=new cc,oo=class{constructor(t){this.manager=t!==void 0?t:mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr=new WeakMap,hc=class extends oo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Il.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=zr.get(o);h===void 0&&(h=[],zr.set(o,h)),h.push({onLoad:e,onError:s})}return o}let l=Xr("img");function a(){u(),e&&e(this);let h=zr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}zr.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),Il.remove(`image:${t}`);let f=zr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}zr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Il.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var ha=class extends oo{constructor(t){super(t)}load(t,e,n,s){let r=new Wn,o=new hc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ao=class extends An{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ua=class extends ao{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},au=new Le,wd=new nt,Ed=new nt,fa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wd.setFromMatrixPosition(t.matrixWorld),e.position.copy(wd),Ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ed),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){au.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(au,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Wr||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(au)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Tl=new nt,Al=new Qn,Yi=new nt,da=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Tl,Al,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,Al,Yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Tl,Al,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,Al,Yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ps=new nt,Td=new Ft,Ad=new Ft,Vn=class extends da{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z)}getViewSize(t,e){return this.getViewBounds(t,Td,Ad),e.subVectors(Ad,Td)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gu=class extends fa{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0}},pa=class extends ao{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ma=class extends da{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=u*this.view.offsetY,a=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xu=class extends fa{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lo=class extends ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new xu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var kr=-90,Hr=1,co=class extends An{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vn(kr,Hr,t,e);s.layers=this.layers,this.add(s);let r=new Vn(kr,Hr,t,e);r.layers=this.layers,this.add(r);let o=new Vn(kr,Hr,t,e);o.layers=this.layers,this.add(o);let l=new Vn(kr,Hr,t,e);l.layers=this.layers,this.add(l);let a=new Vn(kr,Hr,t,e);a.layers=this.layers,this.add(a);let c=new Vn(kr,Hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},uc=class extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ku="\\[\\]\\.:\\/",nx=new RegExp("["+Ku+"]","g"),Qu="[^"+Ku+"]",ix="[^"+Ku.replace("\\.","")+"]",sx=/((?:WC+[\/:])*)/.source.replace("WC",Qu),rx=/(WCOD+)?/.source.replace("WCOD",ix),ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qu),ax=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qu),lx=new RegExp("^"+sx+rx+ox+ax+"$"),cx=["material","materials","bones","map"],Rl=["__proto__","constructor","prototype"],_u=class{constructor(t,e,n){let s=n||ln.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ln=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nx,"")}static parseTrackName(t){let e=lx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){be("PropertyBinding: No target node found for track: "+this.path+".");return}if(Rl.includes(n)||Rl.includes(e.objectIndex)||Rl.includes(s)||Rl.includes(r)){ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=_u;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xS=new Float32Array(1);var Rd=new Le,ga=class{constructor(t,e,n=0,s=1/0){this.ray=new ms(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ve("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rd),this}intersectObject(t,e=!0,n=[]){return yu(t,this,n,e),n.sort(Cd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)yu(t[s],this,n,e);return n.sort(Cd),n}};function Cd(i,t){return i.distance-t.distance}function yu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)yu(r[o],t,e,!0)}}var Os=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var vu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var xa=class extends Li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function tf(i,t,e,n){let s=hx(n);switch(e){case ku:return i*t;case bc:return i*t/s.components*s.byteLength;case Sc:return i*t/s.components*s.byteLength;case Hs:return i*t*2/s.components*s.byteLength;case Mc:return i*t*2/s.components*s.byteLength;case Hu:return i*t*3/s.components*s.byteLength;case zi:return i*t*4/s.components*s.byteLength;case wc:return i*t*4/s.components*s.byteLength;case va:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:case Rc:return Math.max(i,16)*Math.max(t,8)/4;case Ec:case Ac:return Math.max(i,8)*Math.max(t,8)/2;case Cc:case Pc:case Lc:case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ic:case wa:case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $c:case jc:case Jc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kc:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ea:case th:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hx(i){switch(i){case li:case Ou:return{byteLength:1,components:1};case fo:case Fu:case Bi:return{byteLength:2,components:1};case yc:case vc:return{byteLength:2,components:4};case Fi:case _c:case ei:return{byteLength:4,components:1};case Bu:case zu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Fp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mx(i){let t=new WeakMap;function e(a,c){let u=a.array,h=a.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),a.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,a),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let v=f[d],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let m=f[p];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=t.get(a);if(u===void 0)t.set(a,e(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,c),u.version=a.version}}return{get:r,remove:o,update:l}}var gx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xx=`#ifdef USE_ALPHAHASH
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
#endif`,yx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sx=`#ifdef USE_AOMAP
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
#endif`,Mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wx=`#ifdef USE_BATCHING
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
#endif`,Ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cx=`#ifdef USE_IRIDESCENCE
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
#endif`,Px=`#ifdef USE_BUMPMAP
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
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,kx=`vec3 transformedNormal = objectNormal;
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
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",qx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n_=`#ifdef USE_GRADIENTMAP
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
}`,i_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,a_=`#ifdef USE_ANISOTROPY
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
#endif`,l_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f_=`PhysicalMaterial material;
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
#endif`,d_=`uniform sampler2D dfgLUT;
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
}`,p_=`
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
#endif`,m_=`#if defined( RE_IndirectDiffuse )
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
#endif`,g_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,__=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E_=`#if defined( USE_POINTS_UV )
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
#endif`,T_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C_=`#if defined( USE_MORPHCOLORS )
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
#endif`,P_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`#ifdef USE_MORPHTARGETS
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
#endif`,L_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,B_=`#ifdef USE_NORMALMAP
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
#endif`,z_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ty=`float getShadowMask() {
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
}`,ey=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ny=`#ifdef USE_SKINNING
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
#endif`,iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sy=`#ifdef USE_SKINNING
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
#endif`,ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ay=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ly=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cy=`#ifdef USE_TRANSMISSION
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
#endif`,hy=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,my=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gy=`uniform sampler2D t2D;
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`uniform float backgroundBlurriness;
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`#include <common>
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
}`,Sy=`#if DEPTH_PACKING == 3200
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
}`,My=`#define DISTANCE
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
}`,wy=`#define DISTANCE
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`uniform float scale;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Cy=`#include <common>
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
}`,Py=`uniform vec3 diffuse;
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
}`,Iy=`#define LAMBERT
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
}`,Ly=`#define LAMBERT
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
}`,Dy=`#define MATCAP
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
}`,Ny=`#define MATCAP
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
}`,Uy=`#define NORMAL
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
}`,Oy=`#define NORMAL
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
}`,Fy=`#define PHONG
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
}`,By=`#define PHONG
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
}`,zy=`#define STANDARD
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
}`,ky=`#define STANDARD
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
}`,Hy=`#define TOON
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
}`,Gy=`#define TOON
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
}`,Vy=`uniform float size;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,Xy=`#include <common>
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
}`,qy=`uniform vec3 color;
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
}`,Yy=`uniform float rotation;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:gx,alphahash_pars_fragment:xx,alphamap_fragment:_x,alphamap_pars_fragment:yx,alphatest_fragment:vx,alphatest_pars_fragment:bx,aomap_fragment:Sx,aomap_pars_fragment:Mx,batching_pars_vertex:wx,batching_vertex:Ex,begin_vertex:Tx,beginnormal_vertex:Ax,bsdfs:Rx,iridescence_fragment:Cx,bumpmap_pars_fragment:Px,clipping_planes_fragment:Ix,clipping_planes_pars_fragment:Lx,clipping_planes_pars_vertex:Dx,clipping_planes_vertex:Nx,color_fragment:Ux,color_pars_fragment:Ox,color_pars_vertex:Fx,color_vertex:Bx,common:zx,defaultnormal_vertex:kx,displacementmap_pars_vertex:Hx,displacementmap_vertex:Gx,emissivemap_fragment:Vx,emissivemap_pars_fragment:Wx,colorspace_fragment:Xx,colorspace_pars_fragment:qx,envmap_fragment:Yx,envmap_common_pars_fragment:Zx,envmap_pars_fragment:$x,envmap_pars_vertex:jx,envmap_physical_pars_fragment:a_,envmap_vertex:Jx,fog_vertex:Kx,fog_pars_vertex:Qx,fog_fragment:t_,fog_pars_fragment:e_,gradientmap_pars_fragment:n_,lightmap_pars_fragment:i_,lights_lambert_fragment:s_,lights_lambert_pars_fragment:r_,lights_pars_begin:o_,lights_toon_fragment:l_,lights_toon_pars_fragment:c_,lights_phong_fragment:h_,lights_phong_pars_fragment:u_,lights_physical_fragment:f_,lights_physical_pars_fragment:d_,lights_fragment_begin:p_,lights_fragment_maps:m_,lights_fragment_end:g_,lightprobes_pars_fragment:x_,logdepthbuf_fragment:__,logdepthbuf_pars_fragment:y_,logdepthbuf_pars_vertex:v_,logdepthbuf_vertex:b_,map_fragment:S_,map_pars_fragment:M_,map_particle_fragment:w_,map_particle_pars_fragment:E_,metalnessmap_fragment:T_,metalnessmap_pars_fragment:A_,morphinstance_vertex:R_,morphcolor_vertex:C_,morphnormal_vertex:P_,morphtarget_pars_vertex:I_,morphtarget_vertex:L_,normal_fragment_begin:D_,normal_fragment_maps:N_,normal_pars_fragment:U_,normal_pars_vertex:O_,normal_vertex:F_,normalmap_pars_fragment:B_,clearcoat_normal_fragment_begin:z_,clearcoat_normal_fragment_maps:k_,clearcoat_pars_fragment:H_,iridescence_pars_fragment:G_,opaque_fragment:V_,packing:W_,premultiplied_alpha_fragment:X_,project_vertex:q_,dithering_fragment:Y_,dithering_pars_fragment:Z_,roughnessmap_fragment:$_,roughnessmap_pars_fragment:j_,shadowmap_pars_fragment:J_,shadowmap_pars_vertex:K_,shadowmap_vertex:Q_,shadowmask_pars_fragment:ty,skinbase_vertex:ey,skinning_pars_vertex:ny,skinning_vertex:iy,skinnormal_vertex:sy,specularmap_fragment:ry,specularmap_pars_fragment:oy,tonemapping_fragment:ay,tonemapping_pars_fragment:ly,transmission_fragment:cy,transmission_pars_fragment:hy,uv_pars_fragment:uy,uv_pars_vertex:fy,uv_vertex:dy,worldpos_vertex:py,background_vert:my,background_frag:gy,backgroundCube_vert:xy,backgroundCube_frag:_y,cube_vert:yy,cube_frag:vy,depth_vert:by,depth_frag:Sy,distance_vert:My,distance_frag:wy,equirect_vert:Ey,equirect_frag:Ty,linedashed_vert:Ay,linedashed_frag:Ry,meshbasic_vert:Cy,meshbasic_frag:Py,meshlambert_vert:Iy,meshlambert_frag:Ly,meshmatcap_vert:Dy,meshmatcap_frag:Ny,meshnormal_vert:Uy,meshnormal_frag:Oy,meshphong_vert:Fy,meshphong_frag:By,meshphysical_vert:zy,meshphysical_frag:ky,meshtoon_vert:Hy,meshtoon_frag:Gy,points_vert:Vy,points_frag:Wy,shadow_vert:Xy,shadow_frag:qy,sprite_vert:Yy,sprite_frag:Zy},Ca=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:hr});r.uniforms.tEquirect.value=e;let o=new ze(s,r),l=e.minFilter;return e.minFilter===fr&&(e.minFilter=dn),new co(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},rh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new co(1,10,null),this._boxMesh=new ze(new Pe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===bs||t.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function oh(i,t,e){return new Ca(i,{minFilter:fr,generateMipmaps:t,type:Bi,colorSpace:Wo,depthBuffer:e})}function mo(i,t,e){return new ai({name:i,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:Bn,blending:hr,depthTest:!1,depthWrite:!1})}function gp(i){return mo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xp(i){return mo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $y=256,_p=256,jy=512,sf=class{constructor(t){this._cubeMapGenerator=new rh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ta(6/r),16),$y),l=Math.min(2*o,_p),a=2/l,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=oh(o,!1,!1),n.texture.minFilter=dn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Jy());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===bs||t.mapping===ks?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ta(s),_p),jy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Jy(){return mo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var oe={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Te}},envmap:{envMap:{value:null},envMapRotation:{value:new Te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Te},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0},uvTransform:{value:new Te}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}}},is={basic:{uniforms:qn([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:qn([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:qn([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:qn([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:qn([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new re(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:qn([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:qn([oe.points,oe.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:qn([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:qn([oe.common,oe.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:qn([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:qn([oe.sprite,oe.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new Te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Te}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:qn([oe.common,oe.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:qn([oe.lights,oe.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};is.physical={uniforms:qn([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Te},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Te},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Te},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Te},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Te},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Te}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var ih={r:0,b:0,g:0},Ky=new Le,Bp=new Te;Bp.set(-1,0,0,0,1,0,0,0,1);function Qy(i,t,e,n,s,r){let o=new re(0),l=s===!0?0:1,a,c,u=null,h=0,f=null,d=new WeakMap,p=null;function v(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let x=w.mapping;(x===bs||x===ks||x===_a||x===ya)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(R):w=t.get(w)}return w}function m(R){let w=R.background,x=d.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(R,x));let S=R.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==S){let G=w.image;if(!(G&&(w.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;p===null&&(p=new sf(i)),x.renderTarget=p.fromTexture(w,S,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(R){let w=!1,x=v(R);x===null?T(o,l):x&&x.isColor&&(T(x,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(R,w){let x=v(w);x&&x.isCubeTexture?(c===void 0&&(c=new ze(new Pe(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:pr(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,G,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bp),c.material.toneMapped=Be.getTransfer(x.colorSpace)!==Je,(u!==x||h!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(a===void 0&&(a=new ze(new Xe(2,2),new ai({name:"BackgroundMaterial",uniforms:pr(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=x,a.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,a.material.toneMapped=Be.getTransfer(x.colorSpace)!==Je,x.matrixAutoUpdate===!0&&x.updateMatrix(),a.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),a.layers.enableAll(),R.unshift(a,a.geometry,a.material,0,0,null))}function T(R,w){R.getRGB(ih,Ju(i)),e.buffers.color.setClear(ih.r,ih.g,ih.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(R,w=1){o.set(R),l=w,T(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,T(o,l)},render:g,addToRenderList:y,dispose:b}}function t1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(A,C,E,F,O){let N=!1,X=h(A,F,E,C);r!==X&&(r=X,c(r.object)),N=d(A,F,E,O),N&&p(A,F,E,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,b(A,C,E,F),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function a(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function u(A){return i.deleteVertexArray(A)}function h(A,C,E,F){let O=F.wireframe===!0,N=n[C.id];N===void 0&&(N={},n[C.id]=N);let X=A.isInstancedMesh===!0?A.id:0,k=N[X];k===void 0&&(k={},N[X]=k);let L=k[E.id];L===void 0&&(L={},k[E.id]=L);let H=L[O];return H===void 0&&(H=f(a()),L[O]=H),H}function f(A){let C=[],E=[],F=[];for(let O=0;O<e;O++)C[O]=0,E[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:E,attributeDivisors:F,object:A,attributes:{},index:null}}function d(A,C,E,F){let O=r.attributes,N=C.attributes,X=0,k=E.getAttributes();for(let L in k)if(k[L].location>=0){let j=O[L],D=N[L];if(D===void 0&&(L==="instanceMatrix"&&A.instanceMatrix&&(D=A.instanceMatrix),L==="instanceColor"&&A.instanceColor&&(D=A.instanceColor)),j===void 0||j.attribute!==D||D&&j.data!==D.data)return!0;X++}return r.attributesNum!==X||r.index!==F}function p(A,C,E,F){let O={},N=C.attributes,X=0,k=E.getAttributes();for(let L in k)if(k[L].location>=0){let j=N[L];j===void 0&&(L==="instanceMatrix"&&A.instanceMatrix&&(j=A.instanceMatrix),L==="instanceColor"&&A.instanceColor&&(j=A.instanceColor));let D={};D.attribute=j,j&&j.data&&(D.data=j.data),O[L]=D,X++}r.attributes=O,r.attributesNum=X,r.index=F}function v(){let A=r.newAttributes;for(let C=0,E=A.length;C<E;C++)A[C]=0}function m(A){g(A,0)}function g(A,C){let E=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;E[A]=1,F[A]===0&&(i.enableVertexAttribArray(A),F[A]=1),O[A]!==C&&(i.vertexAttribDivisor(A,C),O[A]=C)}function y(){let A=r.newAttributes,C=r.enabledAttributes;for(let E=0,F=C.length;E<F;E++)C[E]!==A[E]&&(i.disableVertexAttribArray(E),C[E]=0)}function T(A,C,E,F,O,N,X){X===!0?i.vertexAttribIPointer(A,C,E,O,N):i.vertexAttribPointer(A,C,E,F,O,N)}function b(A,C,E,F){v();let O=F.attributes,N=E.getAttributes(),X=C.defaultAttributeValues;for(let k in N){let L=N[k];if(L.location>=0){let H=O[k];if(H===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(H=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(H=A.instanceColor)),H!==void 0){let j=H.normalized,D=H.itemSize,K=t.get(H);if(K===void 0)continue;let U=K.buffer,Z=K.type,z=K.bytesPerElement,J=Z===i.INT||Z===i.UNSIGNED_INT||H.gpuType===_c;if(H.isInterleavedBufferAttribute){let tt=H.data,ct=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,_t=H.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let dt=0;dt<L.locationSize;dt++)g(L.location+dt,tt.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let dt=0;dt<L.locationSize;dt++)m(L.location+dt);i.bindBuffer(i.ARRAY_BUFFER,U);for(let dt=0;dt<L.locationSize;dt++)T(L.location+dt,D/L.locationSize,Z,j,ct*z,(_t+D/L.locationSize*dt)*z,J)}else{if(H.isInstancedBufferAttribute){for(let tt=0;tt<L.locationSize;tt++)g(L.location+tt,H.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let tt=0;tt<L.locationSize;tt++)m(L.location+tt);i.bindBuffer(i.ARRAY_BUFFER,U);for(let tt=0;tt<L.locationSize;tt++)T(L.location+tt,D/L.locationSize,Z,j,D*z,D/L.locationSize*tt*z,J)}}else if(X!==void 0){let j=X[k];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(L.location,j);break;case 3:i.vertexAttrib3fv(L.location,j);break;case 4:i.vertexAttrib4fv(L.location,j);break;default:i.vertexAttrib1fv(L.location,j)}}}}y()}function R(){G();for(let A in n){let C=n[A];for(let E in C){let F=C[E];for(let O in F){let N=F[O];for(let X in N)u(N[X].object),delete N[X];delete F[O]}}delete n[A]}}function w(A){if(n[A.id]===void 0)return;let C=n[A.id];for(let E in C){let F=C[E];for(let O in F){let N=F[O];for(let X in N)u(N[X].object),delete N[X];delete F[O]}}delete n[A.id]}function x(A){for(let C in n){let E=n[C];for(let F in E){let O=E[F];if(O[A.id]===void 0)continue;let N=O[A.id];for(let X in N)u(N[X].object),delete N[X];delete O[A.id]}}}function S(A){for(let C in n){let E=n[C],F=A.isInstancedMesh===!0?A.id:0,O=E[F];if(O!==void 0){for(let N in O){let X=O[N];for(let k in X)u(X[k].object),delete X[k];delete O[N]}delete E[F],Object.keys(E).length===0&&delete n[C]}}}function G(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:G,resetDefaultState:_,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function e1(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,u){u!==0&&(i.drawArraysInstanced(n,a,c,u),e.update(c,n,u))}function l(a,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function n1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==zi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let S=x===Bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==li&&x!==ei&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=a(c);u!==c&&(be("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:b,maxSamples:R,samples:w}}function i1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Kn,l=new Te,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,T=y*4,b=g.clippingState||null;a.value=b,b=u(p,f,T,d);for(let R=0;R!==T;++R)b[R]=e[R];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,p){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=a.value,p!==!0||m===null){let g=d+v*4,y=f.matrixWorldInverse;l.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,b=d;T!==v;++T,b+=4)o.copy(h[T]).applyMatrix4(y,l),o.normal.toArray(m,b),m[b+3]=o.constant}a.value=m,a.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var yp=256,s1=3,r1=20,zp=256,kp=16,o1=3,a1=new nt,l1=new re,ah=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=a1}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=a.autoClear,f=a.autoClearColor,d=a.autoClearDepth,p=a.autoClearStencil,v=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,v===null&&(t.background=a.getClearColor(l1));let m=new co(n,s,u);return m.position.copy(l),m.update(a,t),a.autoClear=h,a.autoClearColor=f,a.autoClearDepth=d,a.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yp,Ta(t))}_fromTexture(t,e){t.mapping===bs||t.mapping===ks?this._setSize(t.image.length===0?yp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=oh(t,!1,!1),n=Math.log2(t)-s1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=oh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=c1(),this._integrationMaterial=h1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kp);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-o1)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(zp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=u1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function c1(){return mo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zp}u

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
	`)}function h1(){return mo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kp}},`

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
	`)}function u1(){return mo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r1}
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
	`)}function f1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===_a||d===ya)if(t.has(f)){let p=t.get(f).texture;return l(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Ca(p.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),l(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===_a||d===ya,v=d===bs||d===ks;if(p||v){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new ah(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||v&&y&&a(y)?(n===null&&(n=new ah(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function l(f,d){return d===_a?f.mapping=bs:d===ya&&(f.mapping=ks),f}function a(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function d1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$i("WebGLRenderer: "+n+" extension not supported."),s}}}function p1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function l(p){a(p.target)}function a(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function h(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,T=m.count>=65535?Qr:Kr,b=new T(Math.ceil(y/3)*6,1),R=b.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,G=0;S<y;S+=3){let _=x[S+0],A=x[S+1],C=x[S+2];R[G++]=_,R[G++]=A,R[G++]=A,R[G++]=C,R[G++]=C,R[G++]=_}}else{g=m.version;for(let x=0,S=0;x<y;x+=3){let G=x+0,_=x+1,A=x+2;R[S++]=G,R[S++]=_,R[S++]=_,R[S++]=A,R[S++]=A,R[S++]=G}}b.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,b)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&a(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function m1(i,t,e){let n;function s(h){n=h}let r,o;function l(h){r=h.type,o=h.bytesPerElement}function a(h,f){i.drawElements(n,f,r,h*o),e.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),e.update(f,n,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=u}function g1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function x1(i,t,e){let n=new WeakMap,s=new tn;function r(o,l,a){let c=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(l);if(f===void 0||f.count!==h){let G=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",G)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let b=l.attributes.position.count*T,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*R*4*h),x=new Yo(w,b,R,h);x.type=ei,x.needsUpdate=!0;let S=T*4;for(let _=0;_<h;_++){let A=m[_],C=g[_],E=y[_],F=b*R*4*_;for(let O=0;O<A.count;O++){let N=O*S;d===!0&&(s.fromBufferAttribute(A,O),w[F+N+0]=s.x,w[F+N+1]=s.y,w[F+N+2]=s.z,w[F+N+3]=0),p===!0&&(s.fromBufferAttribute(C,O),w[F+N+4]=s.x,w[F+N+5]=s.y,w[F+N+6]=s.z,w[F+N+7]=0),v===!0&&(s.fromBufferAttribute(E,O),w[F+N+8]=s.x,w[F+N+9]=s.y,w[F+N+10]=s.z,w[F+N+11]=E.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new Ft(b,R)},n.set(l,f),l.addEventListener("dispose",G)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=l.morphTargetsRelative?1:1-d;a.getUniforms().setValue(i,"morphTargetBaseInfluence",p),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function _1(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function l(){r=new WeakMap}function a(c){let u=c.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:l}}var y1={[Au]:"LINEAR_TONE_MAPPING",[Ru]:"REINHARD_TONE_MAPPING",[Cu]:"CINEON_TONE_MAPPING",[Pu]:"ACES_FILMIC_TONE_MAPPING",[Lu]:"AGX_TONE_MAPPING",[Du]:"NEUTRAL_TONE_MAPPING",[Iu]:"CUSTOM_TONE_MAPPING"};function v1(i,t,e,n,s,r){let o=new mi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,u=new Fe;u.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new fe([0,2,0,0,2,0],2));let h=new Kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ze(u,h),d=new ma(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,y=null,T=[],b=!1,R=performance.now();this.setSize=function(w,x){o.setSize(w,x),l!==null&&l.setSize(w,x),a!==null&&a.setSize(w,x);for(let S=0;S<T.length;S++){let G=T[S];G.setSize&&G.setSize(w,x)}},this.setEffects=function(w){T=w,b=T.length>0&&T[0].isRenderPass===!0;let x=o.width,S=o.height;T.length>0&&l===null&&(l=new mi(x,S,{type:Bi,depthBuffer:!1,stencilBuffer:!1}),a=new mi(x,S,{type:Bi,depthBuffer:!1,stencilBuffer:!1}));let G=s===!0&&T.some(_=>_.needsDepthTexture===!0);G!==(o.depthTexture!==null)&&(G===!0&&c===null&&(c=new gs(x,S),r===!0&&(c.format=es,c.type=dr)),o.dispose(),o.depthTexture=G?c:null,o.resolveDepthBuffer=G,o.storeMultisampledDepthBuffer=G);for(let _=0;_<T.length;_++){let A=T[_];A.setSize&&A.setSize(x,S),G&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===ts&&T.length===0)return!1;if(y=x,x!==null){let S=x.width,G=x.height;(o.width!==S||o.height!==G)&&this.setSize(S,G)}return b===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=ts,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),S=(x-R)/1e3;R=x;let G=o,_=l;for(let A=0;A<T.length;A++){let C=T[A];C.enabled!==!1&&(C.render(w,_,G,S),C.needsSwap!==!1&&(G=_,_=_===l?a:l))}if(p!==w.outputColorSpace||v!==w.toneMapping){p=w.outputColorSpace,v=w.toneMapping,h.defines={},Be.getTransfer(p)===Je&&(h.defines.SRGB_TRANSFER="");let A=y1[v];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=G.texture,w.setRenderTarget(y),w.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Hp=new Wn,Gp=new gs(1,1),Vp=new Ko(1),Wp=new Yo,Xp=new Vl,qp=new Jo,vp=[],bp=[],Sp=new Float32Array(16),Mp=new Float32Array(9),wp=new Float32Array(4);function go(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vp[s];if(r===void 0&&(r=new Float32Array(s),vp[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ch(i,t){let e=bp[t];e===void 0&&(e=new Int32Array(t),bp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function b1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2fv(this.addr,t),Pn(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Cn(e,t))return;i.uniform3fv(this.addr,t),Pn(e,t)}}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4fv(this.addr,t),Pn(e,t)}}function E1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,n))return;wp.set(n),i.uniformMatrix2fv(this.addr,!1,wp),Pn(e,n)}}function T1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,n))return;Mp.set(n),i.uniformMatrix3fv(this.addr,!1,Mp),Pn(e,n)}}function A1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,n))return;Sp.set(n),i.uniformMatrix4fv(this.addr,!1,Sp),Pn(e,n)}}function R1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2iv(this.addr,t),Pn(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;i.uniform3iv(this.addr,t),Pn(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4iv(this.addr,t),Pn(e,t)}}function L1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2uiv(this.addr,t),Pn(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;i.uniform3uiv(this.addr,t),Pn(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4uiv(this.addr,t),Pn(e,t)}}function hh(i){return i.version===0&&(i.compareFunction=Wu,i.needsUpdate=!0),i}function O1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=hh(Gp):r=Hp,e.setTexture2D(t||r,s)}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xp,s)}function B1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=hh(Vp):r=qp,e.setTextureCube(t||r,s)}function z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wp,s)}function k1(i){switch(i){case 5126:return b1;case 35664:return S1;case 35665:return M1;case 35666:return w1;case 35674:return E1;case 35675:return T1;case 35676:return A1;case 5124:case 35670:return R1;case 35667:case 35671:return C1;case 35668:case 35672:return P1;case 35669:case 35673:return I1;case 5125:return L1;case 36294:return D1;case 36295:return N1;case 36296:return U1;case 35678:case 36198:case 36298:case 36306:case 35682:return O1;case 35679:case 36299:case 36307:return F1;case 35680:case 36300:case 36308:case 36293:return B1;case 36289:case 36303:case 36311:case 36292:return z1}}function H1(i,t){i.uniform1fv(this.addr,t)}function G1(i,t){let e=go(t,this.size,2);i.uniform2fv(this.addr,e)}function V1(i,t){let e=go(t,this.size,3);i.uniform3fv(this.addr,e)}function W1(i,t){let e=go(t,this.size,4);i.uniform4fv(this.addr,e)}function X1(i,t){let e=go(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function q1(i,t){let e=go(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Y1(i,t){let e=go(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Z1(i,t){i.uniform1iv(this.addr,t)}function $1(i,t){i.uniform2iv(this.addr,t)}function j1(i,t){i.uniform3iv(this.addr,t)}function J1(i,t){i.uniform4iv(this.addr,t)}function K1(i,t){i.uniform1uiv(this.addr,t)}function Q1(i,t){i.uniform2uiv(this.addr,t)}function tv(i,t){i.uniform3uiv(this.addr,t)}function ev(i,t){i.uniform4uiv(this.addr,t)}function nv(i,t,e){let n=this.cache,s=t.length,r=ch(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=hh(Gp):o=Hp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function iv(i,t,e){let n=this.cache,s=t.length,r=ch(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xp,r[o])}function sv(i,t,e){let n=this.cache,s=t.length,r=ch(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=hh(Vp):o=qp;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function rv(i,t,e){let n=this.cache,s=t.length,r=ch(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wp,r[o])}function ov(i){switch(i){case 5126:return H1;case 35664:return G1;case 35665:return V1;case 35666:return W1;case 35674:return X1;case 35675:return q1;case 35676:return Y1;case 5124:case 35670:return Z1;case 35667:case 35671:return $1;case 35668:case 35672:return j1;case 35669:case 35673:return J1;case 5125:return K1;case 36294:return Q1;case 36295:return tv;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}var rf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k1(e.type)}},of=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ov(e.type)}},af=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},ef=/(\w+)(\])?(\[|\.)?/g;function Ep(i,t){i.seq.push(t),i.map[t.id]=t}function av(i,t,e){let n=i.name,s=n.length;for(ef.lastIndex=0;;){let r=ef.exec(n),o=ef.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Ep(e,c===void 0?new rf(l,i,t):new of(l,i,t));break}else{let h=e.map[l];h===void 0&&(h=new af(l),Ep(e,h)),e=h}}}var po=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);av(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Tp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var lv=37297,cv=0;function hv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var Ap=new Te;function uv(i){Be._getMatrix(Ap,Be.workingColorSpace,i);let t=`mat3( ${Ap.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(i)){case Xo:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return be("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+hv(i.getShaderSource(t),l)}else return r}function fv(i,t){let e=uv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dv={[Au]:"Linear",[Ru]:"Reinhard",[Cu]:"Cineon",[Pu]:"ACESFilmic",[Lu]:"AgX",[Du]:"Neutral",[Iu]:"Custom"};function pv(i,t){let e=dv[t];return e===void 0?(be("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sh=new nt;function mv(){Be.getLuminanceCoefficients(sh);let i=sh.x.toFixed(4),t=sh.y.toFixed(4),e=sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function xv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _v(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Ra(i){return i!==""}function Cp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function lf(i){return i.replace(yv,vv)}function vv(i,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return lf(e)}var bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ip(i){return i.replace(bv,Sv)}function Sv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Mv={[cr]:"SHADOWMAP_TYPE_PCF",[ho]:"SHADOWMAP_TYPE_VSM"};function wv(i){return Mv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ev={[ks]:"ENVMAP_MODE_REFRACTION"};function Tv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ev[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Av={[Tu]:"ENVMAP_BLENDING_MULTIPLY",[qd]:"ENVMAP_BLENDING_MIX",[Yd]:"ENVMAP_BLENDING_ADD"};function Rv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Av[i.combine]||"ENVMAP_BLENDING_NONE"}function Cv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=wv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Tv(e),h=Rv(e),f=gv(e),d=xv(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ra).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ra).join(`
`),m.length>0&&(m+=`
`)):(v=[Lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),m=[Lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ts?"#define TONE_MAPPING":"",e.toneMapping!==ts?Me.tonemapping_pars_fragment:"",e.toneMapping!==ts?pv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,fv("linearToOutputTexel",e.outputColorSpace),mv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),o=lf(o),o=Cp(o,e),o=Pp(o,e),l=lf(l),l=Cp(l,e),l=Pp(l,e),o=Ip(o),l=Ip(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+o,T=g+m+l,b=Tp(s,s.VERTEX_SHADER,y),R=Tp(s,s.FRAGMENT_SHADER,T);s.attachShader(p,b),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(_){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(b)||"",E=s.getShaderInfoLog(R)||"",F=A.trim(),O=C.trim(),N=E.trim(),X=!0,k=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,R);else{let L=Rp(s,b,"vertex"),H=Rp(s,R,"fragment");ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+F+`
`+L+`
`+H)}else F!==""?be("WebGLProgram: Program Info Log:",F):(O===""||N==="")&&(k=!1);k&&(_.diagnostics={runnable:X,programLog:F,vertexShader:{log:O,prefix:v},fragmentShader:{log:N,prefix:m}})}s.deleteShader(b),s.deleteShader(R),x=new po(s,p),S=_v(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(p,lv)),G},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=R,this}var Pv=0,cf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hf(t),e.set(t,n)),n}},hf=class{constructor(t){this.id=Pv++,this.code=t,this.usedTimes=0}};function Iv(i){return i===Hs||i===wa||i===Ea}function Lv(i,t,e,n,s,r){let o=new $r,l=new cf,a=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return a.add(x),x===0?"uv":`uv${x}`}function p(x,S,G,_,A,C){let E=_.fog,F=A.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?_.environment:null,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=t.get(x.envMap||O,N),k=f[x.type],L=n.precision;x.precision!==null&&(L=n.getMaxPrecision(x.precision),L!==x.precision&&be("WebGLProgram.getParameters:",x.precision,"not supported, using",L,"instead."));let H=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,j=H!==void 0?H.length:0,D=0;F.morphAttributes.position!==void 0&&(D=1),F.morphAttributes.normal!==void 0&&(D=2),F.morphAttributes.color!==void 0&&(D=3);let K,U,Z,z;if(k){let Bt=is[k];K=Bt.vertexShader,U=Bt.fragmentShader}else{K=x.vertexShader,U=x.fragmentShader;let Bt=l.getVertexShaderStage(x),te=l.getFragmentShaderStage(x);l.update(x,Bt,te),Z=Bt.id,z=te.id}let J=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),ct=A.isInstancedMesh===!0,_t=A.isBatchedMesh===!0,dt=!!x.map,St=!!x.matcap,ot=!!X,W=ot&&X.isPMREMTexture===!0,V=!!x.aoMap,P=!!x.lightMap,Y=!!x.bumpMap&&x.wireframe===!1,Q=!!x.normalMap,it=!!x.displacementMap,st=!!x.emissiveMap,mt=!!x.metalnessMap,It=!!x.roughnessMap,gt=x.anisotropy>0,q=x.clearcoat>0,jt=x.diffuseRoughness>0,Xt=x.dispersion>0,Kt=x.retroreflectivity>0,Wt=x.iridescence>0,ht=x.sheen>0,lt=x.transmission>0,Et=gt&&!!x.anisotropyMap,I=q&&!!x.clearcoatMap,M=q&&!!x.clearcoatNormalMap,rt=q&&!!x.clearcoatRoughnessMap,Pt=jt&&!!x.diffuseRoughnessMap,pt=Wt&&!!x.iridescenceMap,Lt=Wt&&!!x.iridescenceThicknessMap,Dt=ht&&!!x.sheenColorMap,wt=ht&&!!x.sheenRoughnessMap,Mt=!!x.specularMap,qt=!!x.specularColorMap,Gt=!!x.specularIntensityMap,et=lt&&!!x.transmissionMap,Ct=lt&&!!x.thicknessMap,kt=!!x.gradientMap,Ht=!!x.alphaMap,$t=x.alphaTest>0,vt=!!x.alphaHash,zt=!!x.extensions,Ut=ts;x.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ut=i.toneMapping);let Jt=W?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Yt={shaderID:k,shaderType:x.type,shaderName:x.name,vertexShader:K,fragmentShader:U,defines:x.defines,customVertexShaderID:Z,customFragmentShaderID:z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:L,batching:_t,batchingColor:_t&&A._colorsTexture!==null,instancing:ct,instancingColor:ct&&A.instanceColor!==null,instancingMorph:ct&&A.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:dt,matcap:St,envMap:ot,envMapMode:ot&&X.mapping,envMapPMREM:W,envMapMaxLod:W?Jt.length-1:null,envMapSize:W?Jt[0].width:null,aoMap:V,lightMap:P,bumpMap:Y,normalMap:Q,displacementMap:it,emissiveMap:st,normalMapObjectSpace:Q&&x.normalMapType===jd,normalMapTangentSpace:Q&&x.normalMapType===eh,packedNormalMap:Q&&x.normalMapType===eh&&Iv(x.normalMap.format),metalnessMap:mt,roughnessMap:It,anisotropy:gt,anisotropyMap:Et,clearcoat:q,clearcoatMap:I,clearcoatNormalMap:M,clearcoatRoughnessMap:rt,diffuseRoughness:jt,diffuseRoughnessMap:Pt,dispersion:Xt,retroreflection:Kt,iridescence:Wt,iridescenceMap:pt,iridescenceThicknessMap:Lt,sheen:ht,sheenColorMap:Dt,sheenRoughnessMap:wt,specularMap:Mt,specularColorMap:qt,specularIntensityMap:Gt,transmission:lt,transmissionMap:et,thicknessMap:Ct,gradientMap:kt,opaque:x.transparent===!1&&x.blending===uo&&x.alphaToCoverage===!1,alphaMap:Ht,alphaTest:$t,alphaHash:vt,combine:x.combine,mapUv:dt&&d(x.map.channel),aoMapUv:V&&d(x.aoMap.channel),lightMapUv:P&&d(x.lightMap.channel),bumpMapUv:Y&&d(x.bumpMap.channel),normalMapUv:Q&&d(x.normalMap.channel),displacementMapUv:it&&d(x.displacementMap.channel),emissiveMapUv:st&&d(x.emissiveMap.channel),metalnessMapUv:mt&&d(x.metalnessMap.channel),roughnessMapUv:It&&d(x.roughnessMap.channel),anisotropyMapUv:Et&&d(x.anisotropyMap.channel),clearcoatMapUv:I&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Pt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:wt&&d(x.sheenRoughnessMap.channel),specularMapUv:Mt&&d(x.specularMap.channel),specularColorMapUv:qt&&d(x.specularColorMap.channel),specularIntensityMapUv:Gt&&d(x.specularIntensityMap.channel),transmissionMapUv:et&&d(x.transmissionMap.channel),thicknessMapUv:Ct&&d(x.thicknessMap.channel),alphaMapUv:Ht&&d(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Q||gt),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!F.attributes.uv&&(dt||Ht),fog:!!E,useFog:x.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Q===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:tt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:D,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,decodeVideoTexture:dt&&x.map.isVideoTexture===!0&&Be.getTransfer(x.map.colorSpace)===Je,decodeVideoTextureEmissive:st&&x.emissiveMap.isVideoTexture===!0&&Be.getTransfer(x.emissiveMap.colorSpace)===Je,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ee,flipSided:x.side===Bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:zt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&x.extensions.multiDraw===!0||_t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Yt.vertexUv1s=a.has(1),Yt.vertexUv2s=a.has(2),Yt.vertexUv3s=a.has(3),a.clear(),Yt}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let G in x.defines)S.push(G),S.push(x.defines[G]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let S=f[x.type],G;if(S){let _=is[S];G=dp.clone(_.uniforms)}else G=x.uniforms;return G}function T(x,S){let G=u.get(S);return G!==void 0?++G.usedTimes:(G=new Cv(i,S,x,s),c.push(G),u.set(S,G)),G}function b(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function R(x){l.remove(x)}function w(){l.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:w}}function Dv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Nv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Dp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Np(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,p,v,m,g){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function a(f,d,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);let T=l(f,d,p,v,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(f,d,p,v,m,g){let y=l(f,d,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function u(f,d){e.length>1&&e.sort(f||Nv),n.length>1&&n.sort(d||Dp),s.length>1&&s.sort(d||Dp)}function h(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:u}}function Uv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Np,i.set(n,[o])):s>=r.length?(o=new Np,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ov(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new re};break;case"SpotLight":e={position:new nt,direction:new nt,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function Fv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Bv=0;function zv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kv(i){let t=new Ov,e=Fv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new nt,r=new Le,o=new Le;function l(c){let u=0,h=0,f=0,d=0,p=0,v=0,m=0,g=0,y=0,T=0,b=0,R=0,w=0,x=0,S=0,G=0;c.sort(zv);for(let A=0,C=c.length;A<C;A++){let E=c[A],F=E.color,O=E.intensity,N=E.distance,X=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Hs?X=E.shadow.map.texture:X=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=F.r*O,h+=F.g*O,f+=F.b*O;else if(E.isSunLight){let k=t.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let L=E.shadow,H=e.get(E);H.shadowIntensity=L.intensity,H.shadowBias=L.bias,H.shadowNormalBias=L.normalBias,H.shadowRadius=L.radius,H.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[p]=H,n.sunShadowMap[p]=X;let j=L.getViewportCount();for(let D=0;D<j;D++)n.sunShadowMatrix[v+D]=L.getMatrix(D),n.sunShadowCascade[v+D]=L._cascadeData[D];v+=j,p++}n.sun[d]=k,d++}else if(E.isDirectionalLight){let k=t.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let L=E.shadow,H=e.get(E);H.shadowIntensity=L.intensity,H.shadowBias=L.bias,H.shadowNormalBias=L.normalBias,H.shadowRadius=L.radius,H.shadowMapSize=L.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=E.shadow.matrix,R++}n.directional[m]=k,m++}else if(E.isSpotLight){let k=t.get(E);k.position.setFromMatrixPosition(E.matrixWorld),k.color.copy(F).multiplyScalar(O),k.distance=N,k.coneCos=Math.cos(E.angle),k.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),k.decay=E.decay,n.spot[y]=k;let L=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,L.updateMatrices(E),E.castShadow&&G++),n.spotLightMatrix[y]=L.matrix,E.castShadow){let H=e.get(E);H.shadowIntensity=L.intensity,H.shadowBias=L.bias,H.shadowNormalBias=L.normalBias,H.shadowRadius=L.radius,H.shadowMapSize=L.mapSize,n.spotShadow[y]=H,n.spotShadowMap[y]=X,x++}y++}else if(E.isRectAreaLight){let k=t.get(E);k.color.copy(F).multiplyScalar(O),k.halfWidth.set(E.width*.5,0,0),k.halfHeight.set(0,E.height*.5,0),n.rectArea[T]=k,T++}else if(E.isPointLight){let k=t.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),k.distance=E.distance,k.decay=E.decay,E.castShadow){let L=E.shadow,H=e.get(E);H.shadowIntensity=L.intensity,H.shadowBias=L.bias,H.shadowNormalBias=L.normalBias,H.shadowRadius=L.radius,H.shadowMapSize=L.mapSize,H.shadowCameraNear=L.camera.near,H.shadowCameraFar=L.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=E.shadow.matrix,w++}n.point[g]=k,g++}else if(E.isHemisphereLight){let k=t.get(E);k.skyColor.copy(E.color).multiplyScalar(O),k.groundColor.copy(E.groundColor).multiplyScalar(O),n.hemi[b]=k,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let _=n.hash;(_.sunLength!==d||_.directionalLength!==m||_.pointLength!==g||_.spotLength!==y||_.rectAreaLength!==T||_.hemiLength!==b||_.numSunShadows!==p||_.numDirectionalShadows!==R||_.numPointShadows!==w||_.numSpotShadows!==x||_.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-G,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=G,_.sunLength=d,_.directionalLength=m,_.pointLength=g,_.spotLength=y,_.rectAreaLength=T,_.hemiLength=b,_.numSunShadows=p,_.numDirectionalShadows=R,_.numPointShadows=w,_.numSpotShadows=x,_.numSpotMaps=S,n.version=Bv++)}function a(c,u){let h=0,f=0,d=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let b=c[y];if(b.isSunLight){let R=n.sun[h];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(g),h++}else if(b.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),f++}else if(b.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:l,setupView:a,state:n}}function Up(i){let t=new kv(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function l(h){n.push(h)}function a(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function Hv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new Up(i),t.set(s,[l])):r>=o.length?(l=new Up(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vv=`uniform sampler2D shadow_pass;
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
}`,Wv=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],Xv=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],Op=new Le,Aa=new nt,nf=new nt;function qv(i,t,e){let n=new Is,s=new Ft,r=new Ft,o=new tn,l=new Ql,a=new tc,c={},u=e.maxTextureSize,h={[zs]:Bn,[Bn]:zs,[Ee]:Ee},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Gv,fragmentShader:Vv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Fe;p.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ze(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let g=this.type;this.render=function(w,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Ld&&(be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);let G=i.getRenderTarget(),_=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),C=i.state;C.setBlending(hr),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let E=g!==this.type;E&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(O=>O.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,O=w.length;F<O;F++){let N=w[F],X=N.shadow;if(X===void 0){be("WebGLShadowMap:",N,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let k=X.getFrameExtents();s.multiply(k),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,X.mapSize.y=r.y));let L=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=L,X.map===null||E===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ho){if(N.isPointLight){be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new mi(s.x,s.y,{format:Hs,type:Bi,minFilter:dn,magFilter:dn,generateMipmaps:!1}),X.map.texture.name=N.name+".shadowMap",X.map.depthTexture=new gs(s.x,s.y,ei),X.map.depthTexture.name=N.name+".shadowMapDepth",X.map.depthTexture.format=Ji,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=fn,X.map.depthTexture.magFilter=fn}else N.isPointLight?(X.map=new Ca(s.x),X.map.depthTexture=new Ko(s.x,Fi)):(X.map=new mi(s.x,s.y),X.map.depthTexture=new gs(s.x,s.y,Fi)),X.map.depthTexture.name=N.name+".shadowMap",X.map.depthTexture.format=Ji,this.type===cr?(X.map.depthTexture.compareFunction=L?Vu:Gu,X.map.depthTexture.minFilter=dn,X.map.depthTexture.magFilter=dn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=fn,X.map.depthTexture.magFilter=fn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let H=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();N.isPointLight!==!0&&X.updateMatrices(N,S);let j=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let D=0;D<H;D++){let K=X.getCamera(D);if(N.isPointLight){let U=X.camera,Z=X.matrix,z=N.distance||U.far;z!==U.far&&(U.far=z,U.updateProjectionMatrix()),Aa.setFromMatrixPosition(N.matrixWorld),U.position.copy(Aa),nf.copy(U.position),nf.add(Wv[D]),U.up.copy(Xv[D]),U.lookAt(nf),U.updateMatrixWorld(),Z.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Op.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Op,U.coordinateSystem,U.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,D),i.clear();else{D===0&&(i.setRenderTarget(X.map),i.clear());let U=X.getViewport(D);o.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),C.viewport(o)}n=X.getFrustum(D),b(x,S,K,N,j,this.type)}X.isPointLightShadow!==!0&&this.type===ho&&y(X,S),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(G,_,A)};function y(w,x){let S=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new mi(s.x,s.y,{format:Hs,type:Bi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,d,v,null)}function T(w,x,S,G){let _=null,A=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)_=A;else if(_=S.isPointLight===!0?a:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let C=_.uuid,E=x.uuid,F=c[C];F===void 0&&(F={},c[C]=F);let O=F[E];O===void 0&&(O=_.clone(),F[E]=O,x.addEventListener("dispose",R)),_=O}if(_.visible=x.visible,_.wireframe=x.wireframe,G===ho?_.side=x.shadowSide!==null?x.shadowSide:x.side:_.side=x.shadowSide!==null?x.shadowSide:h[x.side],_.alphaMap=x.alphaMap,_.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,_.map=x.map,_.clipShadows=x.clipShadows,_.clippingPlanes=x.clippingPlanes,_.clipIntersection=x.clipIntersection,_.displacementMap=x.displacementMap,_.displacementScale=x.displacementScale,_.displacementBias=x.displacementBias,_.wireframeLinewidth=x.wireframeLinewidth,_.linewidth=x.linewidth,S.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let C=i.properties.get(_);C.light=S}return _}function b(w,x,S,G,_,A){if(w.visible===!1)return;if(w.layers.test(_)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===ho)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let F=t.update(w),O=w.material;if(Array.isArray(O)){let N=F.groups;for(let X=0,k=N.length;X<k;X++){let L=N[X],H=O[L.materialIndex];if(H&&H.visible){let j=T(w,H,G,A);w.onBeforeShadow(i,w,x,S,F,j,L),i.renderBufferDirect(S,null,F,j,w,L),w.onAfterShadow(i,w,x,S,F,j,L)}}}else if(O.visible){let N=T(w,O,G,A);w.onBeforeShadow(i,w,x,S,F,N,null),i.renderBufferDirect(S,null,F,N,w,null),w.onAfterShadow(i,w,x,S,F,N,null)}}let E=w.children;for(let F=0,O=E.length;F<O;F++)b(E[F],x,S,G,_,A)}function R(w){w.target.removeEventListener("dispose",R);for(let S in c){let G=c[S],_=w.target.uuid;_ in G&&(G[_].dispose(),delete G[_])}}}function Yv(i,t){function e(){let et=!1,Ct=new tn,kt=null,Ht=new tn(0,0,0,0);return{setMask:function($t){kt!==$t&&!et&&(i.colorMask($t,$t,$t,$t),kt=$t)},setLocked:function($t){et=$t},setClear:function($t,vt,zt,Ut,Jt){Jt===!0&&($t*=Ut,vt*=Ut,zt*=Ut),Ct.set($t,vt,zt,Ut),Ht.equals(Ct)===!1&&(i.clearColor($t,vt,zt,Ut),Ht.copy(Ct))},reset:function(){et=!1,kt=null,Ht.set(-1,0,0,0)}}}function n(){let et=!1,Ct=!1,kt=null,Ht=null,$t=null;return{setReversed:function(vt){if(Ct!==vt){let zt=t.get("EXT_clip_control");vt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),Ct=vt;let Ut=$t;$t=null,this.setClear(Ut)}},getReversed:function(){return Ct},setTest:function(vt){vt?tt(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(vt){kt!==vt&&!et&&(i.depthMask(vt),kt=vt)},setFunc:function(vt){if(Ct&&(vt=op[vt]),Ht!==vt){switch(vt){case Ll:i.depthFunc(i.NEVER);break;case Dl:i.depthFunc(i.ALWAYS);break;case Nl:i.depthFunc(i.LESS);break;case Vr:i.depthFunc(i.LEQUAL);break;case Ul:i.depthFunc(i.EQUAL);break;case Ol:i.depthFunc(i.GEQUAL);break;case Fl:i.depthFunc(i.GREATER);break;case Bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ht=vt}},setLocked:function(vt){et=vt},setClear:function(vt){$t!==vt&&($t=vt,Ct&&(vt=1-vt),i.clearDepth(vt))},reset:function(){et=!1,kt=null,Ht=null,$t=null,Ct=!1}}}function s(){let et=!1,Ct=null,kt=null,Ht=null,$t=null,vt=null,zt=null,Ut=null,Jt=null;return{setTest:function(Yt){et||(Yt?tt(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(Yt){Ct!==Yt&&!et&&(i.stencilMask(Yt),Ct=Yt)},setFunc:function(Yt,Bt,te){(kt!==Yt||Ht!==Bt||$t!==te)&&(i.stencilFunc(Yt,Bt,te),kt=Yt,Ht=Bt,$t=te)},setOp:function(Yt,Bt,te){(vt!==Yt||zt!==Bt||Ut!==te)&&(i.stencilOp(Yt,Bt,te),vt=Yt,zt=Bt,Ut=te)},setLocked:function(Yt){et=Yt},setClear:function(Yt){Jt!==Yt&&(i.clearStencil(Yt),Jt=Yt)},reset:function(){et=!1,Ct=null,kt=null,Ht=null,$t=null,vt=null,zt=null,Ut=null,Jt=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,T=null,b=null,R=null,w=null,x=null,S=new re(0,0,0),G=0,_=!1,A=null,C=null,E=null,F=null,O=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,k=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(L)[1]),X=k>=1):L.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),X=k>=2);let H=null,j={},D=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),U=new tn().fromArray(D),Z=new tn().fromArray(K);function z(et,Ct,kt,Ht){let $t=new Uint8Array(4),vt=i.createTexture();i.bindTexture(et,vt),i.texParameteri(et,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(et,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<kt;zt++)et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,Ht,0,i.RGBA,i.UNSIGNED_BYTE,$t):i.texImage2D(Ct+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$t);return vt}let J={};J[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),tt(i.DEPTH_TEST),o.setFunc(Vr),Q(!1),it(bu),tt(i.CULL_FACE),P(hr);function tt(et){u[et]!==!0&&(i.enable(et),u[et]=!0)}function ct(et){u[et]!==!1&&(i.disable(et),u[et]=!1)}function _t(et,Ct){return et===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Ct&&f[i.READ_FRAMEBUFFER]===Ct?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Ct),f[i.DRAW_FRAMEBUFFER]=Ct,f[i.READ_FRAMEBUFFER]=Ct,!0):f[et]===Ct?!1:(i.bindFramebuffer(et,Ct),f[et]=Ct,!0)}function dt(et){return et===i.FRAMEBUFFER&&(et=i.DRAW_FRAMEBUFFER),f[et]||null}function St(et,Ct){let kt=p,Ht=!1;if(et){kt=d.get(Ct),kt===void 0&&(kt=[],d.set(Ct,kt));let $t=et.textures;if(kt.length!==$t.length||kt[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,zt=$t.length;vt<zt;vt++)kt[vt]=i.COLOR_ATTACHMENT0+vt;kt.length=$t.length,Ht=!0}}else kt[0]!==i.BACK&&(kt[0]=i.BACK,Ht=!0);Ht&&i.drawBuffers(kt)}function ot(et){return v!==et?(i.useProgram(et),v=et,!0):!1}let W={[ur]:i.FUNC_ADD,[Dd]:i.FUNC_SUBTRACT,[Nd]:i.FUNC_REVERSE_SUBTRACT};W[Ud]=i.MIN,W[Od]=i.MAX;let V={[dc]:i.ZERO,[pc]:i.ONE,[Fd]:i.SRC_COLOR,[wu]:i.SRC_ALPHA,[Vd]:i.SRC_ALPHA_SATURATE,[Hd]:i.DST_COLOR,[zd]:i.DST_ALPHA,[Bd]:i.ONE_MINUS_SRC_COLOR,[Eu]:i.ONE_MINUS_SRC_ALPHA,[Gd]:i.ONE_MINUS_DST_COLOR,[kd]:i.ONE_MINUS_DST_ALPHA,[Wd]:i.CONSTANT_COLOR,[Xd]:i.ONE_MINUS_CONSTANT_COLOR,[mc]:i.CONSTANT_ALPHA,[gc]:i.ONE_MINUS_CONSTANT_ALPHA};function P(et,Ct,kt,Ht,$t,vt,zt,Ut,Jt,Yt){if(et===hr){m===!0&&(ct(i.BLEND),m=!1);return}if(m===!1&&(tt(i.BLEND),m=!0),et!==fc){if(et!==g||Yt!==_){if((y!==ur||R!==ur)&&(i.blendEquation(i.FUNC_ADD),y=ur,R=ur),Yt)switch(et){case uo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFunc(i.ONE,i.ONE);break;case Su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ve("WebGLState: Invalid blending: ",et);break}else switch(et){case uo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Su:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mu:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",et);break}T=null,b=null,w=null,x=null,S.set(0,0,0),G=0,g=et,_=Yt}return}$t=$t||Ct,vt=vt||kt,zt=zt||Ht,(Ct!==y||$t!==R)&&(i.blendEquationSeparate(W[Ct],W[$t]),y=Ct,R=$t),(kt!==T||Ht!==b||vt!==w||zt!==x)&&(i.blendFuncSeparate(V[kt],V[Ht],V[vt],V[zt]),T=kt,b=Ht,w=vt,x=zt),(Ut.equals(S)===!1||Jt!==G)&&(i.blendColor(Ut.r,Ut.g,Ut.b,Jt),S.copy(Ut),G=Jt),g=et,_=!1}function Y(et,Ct){et.side===Ee?ct(i.CULL_FACE):tt(i.CULL_FACE);let kt=et.side===Bn;Ct&&(kt=!kt),Q(kt),et.blending===uo&&et.transparent===!1?P(hr):P(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),o.setFunc(et.depthFunc),o.setTest(et.depthTest),o.setMask(et.depthWrite),r.setMask(et.colorWrite);let Ht=et.stencilWrite;l.setTest(Ht),Ht&&(l.setMask(et.stencilWriteMask),l.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),l.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),mt(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(et){A!==et&&(et?i.frontFace(i.CW):i.frontFace(i.CCW),A=et)}function it(et){et!==Pd?(tt(i.CULL_FACE),et!==C&&(et===bu?i.cullFace(i.BACK):et===Id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),C=et}function st(et){et!==E&&(X&&i.lineWidth(et),E=et)}function mt(et,Ct,kt){et?(tt(i.POLYGON_OFFSET_FILL),(F!==Ct||O!==kt)&&(F=Ct,O=kt,o.getReversed()&&(Ct=-Ct,kt=-kt),i.polygonOffset(Ct,kt))):ct(i.POLYGON_OFFSET_FILL)}function It(et){et?tt(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function gt(et){et===void 0&&(et=i.TEXTURE0+N-1),H!==et&&(i.activeTexture(et),H=et)}function q(et,Ct,kt){kt===void 0&&(H===null?kt=i.TEXTURE0+N-1:kt=H);let Ht=j[kt];Ht===void 0&&(Ht={type:void 0,texture:void 0},j[kt]=Ht),(Ht.type!==et||Ht.texture!==Ct)&&(H!==kt&&(i.activeTexture(kt),H=kt),i.bindTexture(et,Ct||J[et]),Ht.type=et,Ht.texture=Ct)}function jt(){let et=j[H];et!==void 0&&et.type!==void 0&&(i.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function Xt(){try{i.compressedTexImage2D(...arguments)}catch(et){ve("WebGLState:",et)}}function Kt(){try{i.compressedTexImage3D(...arguments)}catch(et){ve("WebGLState:",et)}}function Wt(){try{i.texSubImage2D(...arguments)}catch(et){ve("WebGLState:",et)}}function ht(){try{i.texSubImage3D(...arguments)}catch(et){ve("WebGLState:",et)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(et){ve("WebGLState:",et)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(et){ve("WebGLState:",et)}}function I(){try{i.texStorage2D(...arguments)}catch(et){ve("WebGLState:",et)}}function M(){try{i.texStorage3D(...arguments)}catch(et){ve("WebGLState:",et)}}function rt(){try{i.texImage2D(...arguments)}catch(et){ve("WebGLState:",et)}}function Pt(){try{i.texImage3D(...arguments)}catch(et){ve("WebGLState:",et)}}function pt(et){return h[et]!==void 0?h[et]:i.getParameter(et)}function Lt(et,Ct){h[et]!==Ct&&(i.pixelStorei(et,Ct),h[et]=Ct)}function Dt(et){U.equals(et)===!1&&(i.scissor(et.x,et.y,et.z,et.w),U.copy(et))}function wt(et){Z.equals(et)===!1&&(i.viewport(et.x,et.y,et.z,et.w),Z.copy(et))}function Mt(et,Ct){let kt=c.get(Ct);kt===void 0&&(kt=new WeakMap,c.set(Ct,kt));let Ht=kt.get(et);Ht===void 0&&(Ht=i.getUniformBlockIndex(Ct,et.name),i.uniformBlockBinding(Ct,Ht,Ht),kt.set(et,Ht))}function qt(et,Ct,kt){let $t=c.get(Ct).get(et);a[$t]!==kt&&(i.bindBufferBase(i.UNIFORM_BUFFER,$t,kt),a[$t]=kt)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},H=null,j={},f={},a={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,T=null,b=null,R=null,w=null,x=null,S=new re(0,0,0),G=0,_=!1,A=null,C=null,E=null,F=null,O=null,U.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:tt,disable:ct,bindFramebuffer:_t,getBoundFramebuffer:dt,drawBuffers:St,useProgram:ot,setBlending:P,setMaterial:Y,setFlipSided:Q,setCullFace:it,setLineWidth:st,setPolygonOffset:mt,setScissorTest:It,activeTexture:gt,bindTexture:q,unbindTexture:jt,compressedTexImage2D:Xt,compressedTexImage3D:Kt,texImage2D:rt,texImage3D:Pt,pixelStorei:Lt,getParameter:pt,updateUBOMapping:Mt,uniformBlockBinding:qt,texStorage2D:I,texStorage3D:M,texSubImage2D:Wt,texSubImage3D:ht,compressedTexSubImage2D:lt,compressedTexSubImage3D:Et,scissor:Dt,viewport:wt,reset:Gt}}function Zv(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,M){return m?new OffscreenCanvas(I,M):Xr("canvas")}function y(I,M,rt){let Pt=1,pt=Et(I);if((pt.width>rt||pt.height>rt)&&(Pt=rt/Math.max(pt.width,pt.height)),Pt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Lt=Math.floor(Pt*pt.width),Dt=Math.floor(Pt*pt.height);f===void 0&&(f=g(Lt,Dt));let wt=M?g(Lt,Dt):f;return wt.width=Lt,wt.height=Dt,wt.getContext("2d").drawImage(I,0,0,Lt,Dt),be("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Lt+"x"+Dt+")."),wt}else return"data"in I&&be("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),I;return I}function T(I){return I.type===ei&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function b(I){i.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,M,rt,Pt,pt,Lt=!1){if(I!==null){if(i[I]!==void 0)return i[I];be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Dt;Pt&&(Dt=t.get("EXT_texture_norm16"),Dt||be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let wt=M;if(M===i.RED&&(rt===i.FLOAT&&(wt=i.R32F),rt===i.HALF_FLOAT&&(wt=i.R16F),rt===i.UNSIGNED_BYTE&&(wt=i.R8),rt===i.UNSIGNED_SHORT&&Dt&&(wt=Dt.R16_EXT),rt===i.SHORT&&Dt&&(wt=Dt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(rt===i.UNSIGNED_BYTE&&(wt=i.R8UI),rt===i.UNSIGNED_SHORT&&(wt=i.R16UI),rt===i.UNSIGNED_INT&&(wt=i.R32UI),rt===i.BYTE&&(wt=i.R8I),rt===i.SHORT&&(wt=i.R16I),rt===i.INT&&(wt=i.R32I)),M===i.RG&&(rt===i.FLOAT&&(wt=i.RG32F),rt===i.HALF_FLOAT&&(wt=i.RG16F),rt===i.UNSIGNED_BYTE&&(wt=i.RG8),rt===i.UNSIGNED_SHORT&&Dt&&(wt=Dt.RG16_EXT),rt===i.SHORT&&Dt&&(wt=Dt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(rt===i.UNSIGNED_BYTE&&(wt=i.RG8UI),rt===i.UNSIGNED_SHORT&&(wt=i.RG16UI),rt===i.UNSIGNED_INT&&(wt=i.RG32UI),rt===i.BYTE&&(wt=i.RG8I),rt===i.SHORT&&(wt=i.RG16I),rt===i.INT&&(wt=i.RG32I)),M===i.RGB_INTEGER&&(rt===i.UNSIGNED_BYTE&&(wt=i.RGB8UI),rt===i.UNSIGNED_SHORT&&(wt=i.RGB16UI),rt===i.UNSIGNED_INT&&(wt=i.RGB32UI),rt===i.BYTE&&(wt=i.RGB8I),rt===i.SHORT&&(wt=i.RGB16I),rt===i.INT&&(wt=i.RGB32I)),M===i.RGBA_INTEGER&&(rt===i.UNSIGNED_BYTE&&(wt=i.RGBA8UI),rt===i.UNSIGNED_SHORT&&(wt=i.RGBA16UI),rt===i.UNSIGNED_INT&&(wt=i.RGBA32UI),rt===i.BYTE&&(wt=i.RGBA8I),rt===i.SHORT&&(wt=i.RGBA16I),rt===i.INT&&(wt=i.RGBA32I)),M===i.RGB&&(rt===i.UNSIGNED_SHORT&&Dt&&(wt=Dt.RGB16_EXT),rt===i.SHORT&&Dt&&(wt=Dt.RGB16_SNORM_EXT),rt===i.UNSIGNED_INT_5_9_9_9_REV&&(wt=i.RGB9_E5),rt===i.UNSIGNED_INT_10F_11F_11F_REV&&(wt=i.R11F_G11F_B10F)),M===i.RGBA){let Mt=Lt?Xo:Be.getTransfer(pt);rt===i.FLOAT&&(wt=i.RGBA32F),rt===i.HALF_FLOAT&&(wt=i.RGBA16F),rt===i.UNSIGNED_BYTE&&(wt=Mt===Je?i.SRGB8_ALPHA8:i.RGBA8),rt===i.UNSIGNED_SHORT&&Dt&&(wt=Dt.RGBA16_EXT),rt===i.SHORT&&Dt&&(wt=Dt.RGBA16_SNORM_EXT),rt===i.UNSIGNED_SHORT_4_4_4_4&&(wt=i.RGBA4),rt===i.UNSIGNED_SHORT_5_5_5_1&&(wt=i.RGB5_A1)}return(wt===i.R16F||wt===i.R32F||wt===i.RG16F||wt===i.RG32F||wt===i.RGBA16F||wt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),wt}function x(I,M){let rt;return I?M===null||M===Fi||M===dr?rt=i.DEPTH24_STENCIL8:M===ei?rt=i.DEPTH32F_STENCIL8:M===fo&&(rt=i.DEPTH24_STENCIL8,be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Fi||M===dr?rt=i.DEPTH_COMPONENT24:M===ei?rt=i.DEPTH_COMPONENT32F:M===fo&&(rt=i.DEPTH_COMPONENT16),rt}function S(I,M){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==fn&&I.minFilter!==dn?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function G(I){let M=new WeakRef(I);n.get(I).__ref=M,p.add(M),v.register(I,M,M)}function _(I){let M=n.get(I).__ref;M!==void 0&&(p.delete(M),v.unregister(M))}function A(I){E(I.target)}function C(I){F(I.target)}function E(I){I.removeEventListener("dispose",A),_(I),N(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function F(I){I.removeEventListener("dispose",C),_(I),k(I)}function O(){for(let I of p){let M=I.deref();M!==void 0&&(M.isRenderTarget===!0?F(M):E(M))}p.clear(),h.clear()}function N(I){let M=n.get(I);if(M.__webglInit===void 0)return;let rt=I.source,Pt=d.get(rt);if(Pt){let pt=Pt[M.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&X(I),Object.keys(Pt).length===0&&d.delete(rt)}n.remove(I)}function X(I){let M=n.get(I);i.deleteTexture(M.__webglTexture);let rt=I.source,Pt=d.get(rt);delete Pt[M.__cacheKey],o.memory.textures--}function k(I){let M=n.get(I);M.__depthDisposeCallback&&M.__depthDisposeCallback();let rt=I.depthTexture;if(rt&&rt.renderTarget===I&&E(rt),I.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(M.__webglFramebuffer[pt]))for(let Lt=0;Lt<M.__webglFramebuffer[pt].length;Lt++)i.deleteFramebuffer(M.__webglFramebuffer[pt][Lt]);else i.deleteFramebuffer(M.__webglFramebuffer[pt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[pt])}else{if(Array.isArray(M.__webglFramebuffer))for(let pt=0;pt<M.__webglFramebuffer.length;pt++)i.deleteFramebuffer(M.__webglFramebuffer[pt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let pt=0;pt<M.__webglColorRenderbuffer.length;pt++)M.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[pt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Pt=I.textures;for(let pt=0,Lt=Pt.length;pt<Lt;pt++){let Dt=n.get(Pt[pt]);Dt.__webglTexture&&(i.deleteTexture(Dt.__webglTexture),o.memory.textures--),n.remove(Pt[pt])}n.remove(I)}let L=0;function H(){L=0}function j(){return L}function D(I){L=I}function K(){let I=L;return I>=s.maxTextures&&be("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,I}function U(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.mipmapsAutoUpdate),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function Z(I,M){let rt=n.get(I);if(I.isVideoTexture&&ht(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&rt.__version!==I.version){let Pt=I.image;if(Pt===null)be("WebGLRenderer: Texture marked for update but no image data found.");else if(Pt.complete===!1)be("WebGLRenderer: Texture marked for update but image is incomplete");else{P(rt,I,M);return}}else I.isExternalTexture&&(rt.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture,i.TEXTURE0+M)}function z(I,M){let rt=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&rt.__version!==I.version){P(rt,I,M);return}else I.isExternalTexture&&(rt.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,rt.__webglTexture,i.TEXTURE0+M)}function J(I,M){let rt=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&rt.__version!==I.version){P(rt,I,M);return}e.bindTexture(i.TEXTURE_3D,rt.__webglTexture,i.TEXTURE0+M)}function tt(I,M){let rt=n.get(I);if(I.version>0&&rt.__version!==I.version){Y(rt,I,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture,i.TEXTURE0+M)}let ct={[Tn]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[zl]:i.MIRRORED_REPEAT},_t={[fn]:i.NEAREST,[xc]:i.NEAREST_MIPMAP_NEAREST,[Uu]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Zd]:i.LINEAR_MIPMAP_NEAREST,[fr]:i.LINEAR_MIPMAP_LINEAR},dt={[Kd]:i.NEVER,[Wu]:i.ALWAYS,[Qd]:i.LESS,[Gu]:i.LEQUAL,[tp]:i.EQUAL,[Vu]:i.GEQUAL,[ep]:i.GREATER,[np]:i.NOTEQUAL};function St(I,M){let rt=M.magFilter,Pt=M.minFilter;if(M.type===ei&&M.format!==Ji&&M.format!==es&&t.has("OES_texture_float_linear")===!1&&((rt!==fn||Pt!==fn&&Pt!==xc)&&$i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),rt=fn,Pt=Pt!==fn&&Pt!==dn&&M.mipmaps.length>0?xc:fn),i.texParameteri(I,i.TEXTURE_WRAP_S,ct[M.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ct[M.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ct[M.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,_t[rt]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,_t[Pt]),M.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,dt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===fn||M.minFilter!==Uu&&M.minFilter!==fr||M.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ot(I,M){let rt=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",A),G(M));let Pt=M.source,pt=d.get(Pt);pt===void 0&&(pt={},d.set(Pt,pt));let Lt=U(M);if(Lt!==I.__cacheKey){pt[Lt]===void 0&&(pt[Lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,rt=!0),pt[Lt].usedTimes++;let Dt=pt[I.__cacheKey];Dt!==void 0&&(pt[I.__cacheKey].usedTimes--,Dt.usedTimes===0&&X(M)),I.__cacheKey=Lt,I.__webglTexture=pt[Lt].texture}return rt}function W(I,M,rt){return Math.floor(Math.floor(I/rt)/M)}function V(I,M,rt,Pt){let Lt=I.updateRanges;if(Lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,rt,Pt,M.data);else{Lt.sort((Gt,et)=>Gt.start-et.start);let Dt=0;for(let Gt=1;Gt<Lt.length;Gt++){let et=Lt[Dt],Ct=Lt[Gt],kt=et.start+et.count,Ht=W(Ct.start,M.width,4),$t=W(et.start,M.width,4);Ct.start<=kt+1&&Ht===$t&&W(Ct.start+Ct.count-1,M.width,4)===Ht?et.count=Math.max(et.count,Ct.start+Ct.count-et.start):(++Dt,Lt[Dt]=Ct)}Lt.length=Dt+1;let wt=e.getParameter(i.UNPACK_ROW_LENGTH),Mt=e.getParameter(i.UNPACK_SKIP_PIXELS),qt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Gt=0,et=Lt.length;Gt<et;Gt++){let Ct=Lt[Gt],kt=Math.floor(Ct.start/4),Ht=Math.ceil(Ct.count/4),$t=kt%M.width,vt=Math.floor(kt/M.width),zt=Ht,Ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,$t),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,$t,vt,zt,Ut,rt,Pt,M.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,wt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt)}}function P(I,M,rt){let Pt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Pt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Pt=i.TEXTURE_3D);let pt=ot(I,M),Lt=M.source;e.bindTexture(Pt,I.__webglTexture,i.TEXTURE0+rt);let Dt=n.get(Lt);if(Lt.version!==Dt.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+rt),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Ut=Be.getPrimaries(Be.workingColorSpace),Jt=M.colorSpace===Ss?null:Be.getPrimaries(M.colorSpace),Yt=M.colorSpace===Ss||Ut===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Mt=y(M.image,!1,s.maxTextureSize);Mt=lt(M,Mt);let qt=r.convert(M.format,M.colorSpace),Gt=r.convert(M.type),et=w(M.internalFormat,qt,Gt,M.normalized,M.colorSpace,M.isVideoTexture);St(Pt,M);let Ct,kt=M.mipmaps,Ht=M.isVideoTexture!==!0,$t=Dt.__version===void 0||pt===!0,vt=Lt.dataReady,zt=S(M,Mt);if(M.isDepthTexture)et=x(M.format===es,M.type),$t&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,et,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,et,Mt.width,Mt.height,0,qt,Gt,null));else if(M.isDataTexture)if(kt.length>0){Ht&&$t&&e.texStorage2D(i.TEXTURE_2D,zt,et,kt[0].width,kt[0].height);for(let Ut=0,Jt=kt.length;Ut<Jt;Ut++)Ct=kt[Ut],Ht?vt&&e.texSubImage2D(i.TEXTURE_2D,Ut,0,0,Ct.width,Ct.height,qt,Gt,Ct.data):e.texImage2D(i.TEXTURE_2D,Ut,et,Ct.width,Ct.height,0,qt,Gt,Ct.data);M.generateMipmaps=!1}else Ht?($t&&e.texStorage2D(i.TEXTURE_2D,zt,et,Mt.width,Mt.height),vt&&V(M,Mt,qt,Gt)):e.texImage2D(i.TEXTURE_2D,0,et,Mt.width,Mt.height,0,qt,Gt,Mt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ht&&$t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,et,kt[0].width,kt[0].height,Mt.depth);for(let Ut=0,Jt=kt.length;Ut<Jt;Ut++)if(Ct=kt[Ut],M.format!==zi)if(qt!==null)if(Ht){if(vt)if(M.layerUpdates.size>0){let Yt=tf(Ct.width,Ct.height,M.format,M.type);for(let Bt of M.layerUpdates){let te=Ct.data.subarray(Bt*Yt/Ct.data.BYTES_PER_ELEMENT,(Bt+1)*Yt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ut,0,0,Bt,Ct.width,Ct.height,1,qt,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ut,0,0,0,Ct.width,Ct.height,Mt.depth,qt,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ut,et,Ct.width,Ct.height,Mt.depth,0,Ct.data,0,0);else be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ut,0,0,0,Ct.width,Ct.height,Mt.depth,qt,Gt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ut,et,Ct.width,Ct.height,Mt.depth,0,qt,Gt,Ct.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Ht&&$t&&e.texStorage2D(i.TEXTURE_2D,zt,et,kt[0].width,kt[0].height);for(let Ut=0,Jt=kt.length;Ut<Jt;Ut++)Ct=kt[Ut],M.format!==zi?qt!==null?Ht?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ut,0,0,Ct.width,Ct.height,qt,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Ut,et,Ct.width,Ct.height,0,Ct.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?vt&&e.texSubImage2D(i.TEXTURE_2D,Ut,0,0,Ct.width,Ct.height,qt,Gt,Ct.data):e.texImage2D(i.TEXTURE_2D,Ut,et,Ct.width,Ct.height,0,qt,Gt,Ct.data)}else if(M.isDataArrayTexture)if(Ht){if($t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,et,Mt.width,Mt.height,Mt.depth),vt)if(M.layerUpdates.size>0){let Ut=tf(Mt.width,Mt.height,M.format,M.type);for(let Jt of M.layerUpdates){let Yt=Mt.data.subarray(Jt*Ut/Mt.data.BYTES_PER_ELEMENT,(Jt+1)*Ut/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,Mt.width,Mt.height,1,qt,Gt,Yt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,qt,Gt,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,Mt.width,Mt.height,Mt.depth,0,qt,Gt,Mt.data);else if(M.isData3DTexture)Ht?($t&&e.texStorage3D(i.TEXTURE_3D,zt,et,Mt.width,Mt.height,Mt.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,qt,Gt,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,et,Mt.width,Mt.height,Mt.depth,0,qt,Gt,Mt.data);else if(M.isFramebufferTexture){if($t)if(Ht)e.texStorage2D(i.TEXTURE_2D,zt,et,Mt.width,Mt.height);else{let Ut=Mt.width,Jt=Mt.height;for(let Yt=0;Yt<zt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,et,Ut,Jt,0,qt,Gt,null),Ut>>=1,Jt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ut=i.canvas;if(Ut.getAttribute("content")!=="drawable"&&Ut.setAttribute("content","drawable"),Mt.hasAttribute("drawable")||Mt.setAttribute("drawable",""),Mt.parentNode!==Ut){Ut.appendChild(Mt),h.add(M),Ut.onpaint=te=>{let He=te.changedElements;for(let sn of h)He.includes(sn.image)&&(sn.needsUpdate=!0)},Ut.requestPaint();return}let Jt;try{Jt=Ut.getElementImageDefaultSize(Mt)}catch(te){if(te.name!=="InvalidStateError")throw te;Ut.requestPaint();return}let Yt=Math.ceil(Jt.width),Bt=Math.ceil(Jt.height);if(Yt===0||Bt===0)return;($t||I.__width!==Yt||I.__height!==Bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Yt,Bt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Yt,I.__height=Bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Mt,{width:Yt,height:Bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(kt.length>0){if(Ht&&$t){let Ut=Et(kt[0]);e.texStorage2D(i.TEXTURE_2D,zt,et,Ut.width,Ut.height)}for(let Ut=0,Jt=kt.length;Ut<Jt;Ut++)Ct=kt[Ut],Ht?vt&&e.texSubImage2D(i.TEXTURE_2D,Ut,0,0,qt,Gt,Ct):e.texImage2D(i.TEXTURE_2D,Ut,et,qt,Gt,Ct);M.generateMipmaps=!1}else if(Ht){if($t){let Ut=Et(Mt);e.texStorage2D(i.TEXTURE_2D,zt,et,Ut.width,Ut.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,qt,Gt,Mt)}else e.texImage2D(i.TEXTURE_2D,0,et,qt,Gt,Mt);T(M)&&M.mipmapsAutoUpdate===!0&&b(Pt),Dt.__version=Lt.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Y(I,M,rt){if(M.image.length!==6)return;let Pt=ot(I,M),pt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+rt);let Lt=n.get(pt);if(pt.version!==Lt.__version||Pt===!0){e.activeTexture(i.TEXTURE0+rt);let Dt=Be.getPrimaries(Be.workingColorSpace),wt=M.colorSpace===Ss?null:Be.getPrimaries(M.colorSpace),Mt=M.colorSpace===Ss||Dt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let qt=M.isCompressedTexture||M.image[0].isCompressedTexture,Gt=M.image[0]&&M.image[0].isDataTexture,et=[];for(let Bt=0;Bt<6;Bt++)!qt&&!Gt?et[Bt]=y(M.image[Bt],!0,s.maxCubemapSize):et[Bt]=Gt?M.image[Bt].image:M.image[Bt],et[Bt]=lt(M,et[Bt]);let Ct=et[0],kt=r.convert(M.format,M.colorSpace),Ht=r.convert(M.type),$t=w(M.internalFormat,kt,Ht,M.normalized,M.colorSpace),vt=M.isVideoTexture!==!0,zt=Lt.__version===void 0||Pt===!0,Ut=pt.dataReady,Jt=S(M,Ct);St(i.TEXTURE_CUBE_MAP,M);let Yt;if(M.isDepthTexture){if($t=x(M.format===es,M.type),zt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,$t,Ct.width,Ct.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,$t,Ct.width,Ct.height,0,kt,Ht,null)}else if(qt){vt&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,$t,Ct.width,Ct.height);for(let Bt=0;Bt<6;Bt++){Yt=et[Bt].mipmaps;for(let te=0;te<Yt.length;te++){let He=Yt[te];M.format!==zi?kt!==null?vt?Ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,te,0,0,He.width,He.height,kt,He.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,te,$t,He.width,He.height,0,He.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,te,0,0,He.width,He.height,kt,Ht,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,te,$t,He.width,He.height,0,kt,Ht,He.data)}}}else{if(Yt=M.mipmaps,vt&&zt){Yt.length>0&&Jt++;let Bt=Et(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,$t,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(Gt){vt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,et[Bt].width,et[Bt].height,kt,Ht,et[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,$t,et[Bt].width,et[Bt].height,0,kt,Ht,et[Bt].data);for(let te=0;te<Yt.length;te++){let sn=Yt[te].image[Bt].image;vt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,te+1,0,0,sn.width,sn.height,kt,Ht,sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,te+1,$t,sn.width,sn.height,0,kt,Ht,sn.data)}}else{vt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,kt,Ht,et[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,$t,kt,Ht,et[Bt]);for(let te=0;te<Yt.length;te++){let He=Yt[te];vt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,te+1,0,0,kt,Ht,He.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,te+1,$t,kt,Ht,He.image[Bt])}}}T(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Lt.__version=pt.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Q(I,M,rt,Pt,pt,Lt){let Dt=r.convert(rt.format,rt.colorSpace),wt=r.convert(rt.type),Mt=w(rt.internalFormat,Dt,wt,rt.normalized,rt.colorSpace),qt=n.get(M),Gt=n.get(rt);if(Gt.__renderTarget=M,!qt.__hasExternalTextures){let et=Math.max(1,M.width>>Lt),Ct=Math.max(1,M.height>>Lt);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,Lt,Mt,et,Ct,M.depth,0,Dt,wt,null):e.texImage2D(pt,Lt,Mt,et,Ct,0,Dt,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Wt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,pt,Gt.__webglTexture,0,Kt(M)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Pt,pt,Gt.__webglTexture,Lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(I,M,rt){if(i.bindRenderbuffer(i.RENDERBUFFER,I),M.depthBuffer){let Pt=M.depthTexture,pt=Pt&&Pt.isDepthTexture?Pt.type:null,Lt=x(M.stencilBuffer,pt),Dt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Wt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(M),Lt,M.width,M.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(M),Lt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,I)}else{let Pt=M.textures;for(let pt=0;pt<Pt.length;pt++){let Lt=Pt[pt],Dt=r.convert(Lt.format,Lt.colorSpace),wt=r.convert(Lt.type),Mt=w(Lt.internalFormat,Dt,wt,Lt.normalized,Lt.colorSpace);Wt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(M),Mt,M.width,M.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(M),Mt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(I,M,rt){let Pt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(M.depthTexture);pt.__renderTarget=M;let Lt=Pt?M.depthTexture.image[0]:M.depthTexture.image;(!pt.__webglTexture||Lt.width!==M.width||Lt.height!==M.height)&&(Lt.width=M.width,Lt.height=M.height,M.depthTexture.needsUpdate=!0),Pt?tt(M.depthTexture,0):Z(M.depthTexture,0);let Dt=pt.__webglTexture,wt=Kt(M),Mt=Pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+rt:i.TEXTURE_2D,qt=M.depthTexture.format===es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ji)Wt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,qt,Mt,Dt,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,qt,Mt,Dt,0);else if(M.depthTexture.format===es)Wt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,qt,Mt,Dt,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,qt,Mt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(I){let M=n.get(I),rt=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let Pt=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Pt){let pt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Pt.removeEventListener("dispose",pt)};Pt.addEventListener("dispose",pt),M.__depthDisposeCallback=pt}M.__boundDepthTexture=Pt}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(rt)for(let Pt=0;Pt<6;Pt++)st(M.__webglFramebuffer[Pt],I,Pt);else I.texture.mipmaps.length>0?st(M.__webglFramebuffer[0],I,0):st(M.__webglFramebuffer,I,0);else if(rt){M.__webglDepthbuffer=[];for(let Pt=0;Pt<6;Pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Pt]),M.__webglDepthbuffer[Pt]===void 0)M.__webglDepthbuffer[Pt]=i.createRenderbuffer(),it(M.__webglDepthbuffer[Pt],I,!1);else{let pt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=M.__webglDepthbuffer[Pt];i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Lt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),it(M.__webglDepthbuffer,I,!1);else{let pt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(I,M,rt){let Pt=n.get(I);M!==void 0&&Q(Pt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),rt!==void 0&&mt(I)}function gt(I){let M=I.texture,rt=n.get(I),Pt=n.get(M);I.addEventListener("dispose",C),G(I);let pt=I.textures,Lt=I.isWebGLCubeRenderTarget===!0,Dt=pt.length>1;if(Dt||(Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture()),Pt.__version=M.version,o.memory.textures++),Lt){rt.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(M.mipmaps.length>0){rt.__webglFramebuffer[wt]=[];for(let Mt=0;Mt<M.mipmaps.length;Mt++)rt.__webglFramebuffer[wt][Mt]=i.createFramebuffer()}else rt.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(M.mipmaps.length>0){rt.__webglFramebuffer=[];for(let wt=0;wt<M.mipmaps.length;wt++)rt.__webglFramebuffer[wt]=i.createFramebuffer()}else rt.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let wt=0,Mt=pt.length;wt<Mt;wt++){let qt=n.get(pt[wt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Wt(I)===!1){rt.__webglMultisampledFramebuffer=i.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let wt=0;wt<pt.length;wt++){let Mt=pt[wt];rt.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,rt.__webglColorRenderbuffer[wt]);let qt=r.convert(Mt.format,Mt.colorSpace),Gt=r.convert(Mt.type),et=w(Mt.internalFormat,qt,Gt,Mt.normalized,Mt.colorSpace,I.isXRRenderTarget===!0),Ct=Kt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,et,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,rt.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(rt.__webglDepthRenderbuffer=i.createRenderbuffer(),it(rt.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(i.TEXTURE_CUBE_MAP,Pt.__webglTexture),St(i.TEXTURE_CUBE_MAP,M);for(let wt=0;wt<6;wt++)if(M.mipmaps.length>0)for(let Mt=0;Mt<M.mipmaps.length;Mt++)Q(rt.__webglFramebuffer[wt][Mt],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Mt);else Q(rt.__webglFramebuffer[wt],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);T(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let wt=0,Mt=pt.length;wt<Mt;wt++){let qt=pt[wt],Gt=n.get(qt),et=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(et=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,Gt.__webglTexture),St(et,qt),Q(rt.__webglFramebuffer,I,qt,i.COLOR_ATTACHMENT0+wt,et,0),T(qt)&&b(et)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(wt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,Pt.__webglTexture),St(wt,M),M.mipmaps.length>0)for(let Mt=0;Mt<M.mipmaps.length;Mt++)Q(rt.__webglFramebuffer[Mt],I,M,i.COLOR_ATTACHMENT0,wt,Mt);else Q(rt.__webglFramebuffer,I,M,i.COLOR_ATTACHMENT0,wt,0);T(M)?b(wt):M.mipmaps.length>0&&i.texParameteri(wt,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&mt(I)}function q(I){let M=I.textures;for(let rt=0,Pt=M.length;rt<Pt;rt++){let pt=M[rt];if(T(pt)&&pt.mipmapsAutoUpdate===!0){let Lt=R(I),Dt=n.get(pt).__webglTexture;e.bindTexture(Lt,Dt),b(Lt),e.unbindTexture()}}}let jt=[];function Xt(I){if(I.samples>0){if(Wt(I)===!1){let M=I.textures,rt=I.width,Pt=I.height,pt=i.COLOR_BUFFER_BIT,Lt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(I),wt=M.length>1;if(wt)for(let qt=0;qt<M.length;qt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let qt=0;qt<M.length;qt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[qt]);let Gt=n.get(M[qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,rt,Pt,0,0,rt,Pt,pt,i.NEAREST),a===!0&&(jt.length=0,jt.push(i.COLOR_ATTACHMENT0+qt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&jt.push(Lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,jt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let qt=0;qt<M.length;qt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[qt]);let Gt=n.get(M[qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&a){let M=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Kt(I){return Math.min(s.maxSamples,I.samples)}function Wt(I){let M=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ht(I){let M=o.render.frame;u.get(I)!==M&&(u.set(I,M),I.update())}function lt(I,M){let rt=I.colorSpace,Pt=I.format,pt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||rt!==Wo&&rt!==Ss&&(Be.getTransfer(rt)===Je?(Pt!==zi||pt!==li)&&be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",rt)),M}function Et(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=H,this.getTextureUnits=j,this.setTextureUnits=D,this.setTexture2D=Z,this.setTexture2DArray=z,this.setTexture3D=J,this.setTextureCube=tt,this.rebindTextures=It,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Wt,this.dispose=O}function $v(i,t){function e(n,s=Ss){let r,o=Be.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ou)return i.BYTE;if(n===Fu)return i.SHORT;if(n===fo)return i.UNSIGNED_SHORT;if(n===_c)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===Bi)return i.HALF_FLOAT;if(n===ku)return i.ALPHA;if(n===Hu)return i.RGB;if(n===zi)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===bc)return i.RED;if(n===Sc)return i.RED_INTEGER;if(n===Hs)return i.RG;if(n===Mc)return i.RG_INTEGER;if(n===wc)return i.RGBA_INTEGER;if(n===va||n===ba||n===Sa||n===Ma)if(o===Je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===Tc||n===Ac||n===Rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===wa||n===Nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cc||n===Pc)return o===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ic)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lc)return r.COMPRESSED_R11_EAC;if(n===Dc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wa)return r.COMPRESSED_RG11_EAC;if(n===Nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uc||n===Oc||n===Fc||n===Bc||n===zc||n===kc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$c||n===jc||n===Jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$c)return o===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kc||n===Qc||n===Ea||n===th)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jv=`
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

}`,uf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ai({vertexShader:jv,fragmentShader:Jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new Xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ff=class extends Li{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,u=null,h=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new uf,g={},y=e.getContextAttributes(),T=null,b=null,R=[],w=[],x=new Ft,S=null,G=null,_=new Vn;_.viewport=new tn;let A=new Vn;A.viewport=new tn;let C=[_,A],E=new uc,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let Z=R[U];return Z===void 0&&(Z=new jr,R[U]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(U){let Z=R[U];return Z===void 0&&(Z=new jr,R[U]=Z),Z.getGripSpace()},this.getHand=function(U){let Z=R[U];return Z===void 0&&(Z=new jr,R[U]=Z),Z.getHandSpace()};function N(U){let Z=w.indexOf(U.inputSource);if(Z===-1)return;let z=R[Z];z!==void 0&&(z.update(U.inputSource,U.frame,c||o),z.dispatchEvent({type:U.type,data:U.inputSource}))}function X(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",k);for(let U=0;U<R.length;U++){let Z=w[U];Z!==null&&(w[U]=null,R[U].disconnect(Z))}F=null,O=null,m.reset();for(let U in g)delete g[U];if(t.setRenderTarget(T),d=null,f=null,h=null,s=null,b=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),G!==null){let U=G.camera;U.fov=G.fov,U.zoom=G.zoom,U.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){l=U,n.isPresenting===!0&&be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",X),s.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,J=null,tt=null;y.depth&&(tt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=y.stencil?es:Ji,J=y.stencil?dr:Fi);let ct={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ct),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new mi(f.textureWidth,f.textureHeight,{format:zi,type:li,depthTexture:new gs(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let z={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new mi(d.framebufferWidth,d.framebufferHeight,{format:zi,type:li,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(U){for(let Z=0;Z<U.removed.length;Z++){let z=U.removed[Z],J=w.indexOf(z);J>=0&&(w[J]=null,R[J].disconnect(z))}for(let Z=0;Z<U.added.length;Z++){let z=U.added[Z],J=w.indexOf(z);if(J===-1){for(let ct=0;ct<R.length;ct++)if(ct>=w.length){w.push(z),J=ct;break}else if(w[ct]===null){w[ct]=z,J=ct;break}if(J===-1)break}let tt=R[J];tt&&tt.connect(z)}}function L(U,Z){Z===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(Z.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let Z=U.near,z=U.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(z=m.depthFar)),E.near=A.near=_.near=Z,E.far=A.far=_.far=z,(F!==E.near||O!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),F=E.near,O=E.far),E.layers.mask=U.layers.mask|6,_.layers.mask=E.layers.mask&-5,A.layers.mask=E.layers.mask&-3;let J=U.parent,tt=E.cameras;L(E,J);for(let ct=0;ct<tt.length;ct++)L(tt[ct],J);E.projectionMatrix.copy(_.projectionMatrix),E.projectionMatrixInverse.copy(_.projectionMatrixInverse),G===null&&U.isPerspectiveCamera&&(G={camera:U,fov:U.fov,zoom:U.zoom}),H(U,E,J)};function H(U,Z,z){z===null?U.matrix.copy(Z.matrixWorld):(U.matrix.copy(z.matrixWorld),U.matrix.invert(),U.matrix.multiply(Z.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(Z.projectionMatrix),U.projectionMatrixInverse.copy(Z.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Yr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return a},this.setFoveation=function(U){a=U,f!==null&&(f.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(U){return g[U]};let j=null;function D(U,Z){if(u=Z.getViewerPose(c||o),p=Z,u!==null){let z=u.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let J=!1;z.length!==E.cameras.length&&(E.cameras.length=0,J=!0);for(let dt=0;dt<z.length;dt++){let St=z[dt],ot=null;if(d!==null)ot=d.getViewport(St);else{let V=h.getViewSubImage(f,St);ot=V.viewport,dt===0&&(t.setRenderTargetTextures(b,V.colorTexture,V.depthStencilTexture),t.setRenderTarget(b))}let W=C[dt];W===void 0&&(W=new Vn,W.layers.enable(dt),W.viewport=new tn,C[dt]=W),W.matrix.fromArray(St.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(St.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(ot.x,ot.y,ot.width,ot.height),dt===0&&(E.matrix.copy(W.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),J===!0&&E.cameras.push(W)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let dt=h.getDepthInformation(z[0]);dt&&dt.isValid&&dt.texture&&m.init(dt,s.renderState)}if(tt&&tt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let dt=0;dt<z.length;dt++){let St=z[dt].camera;if(St){let ot=g[St];ot||(ot=new Qo,g[St]=ot);let W=h.getCameraImage(St);ot.sourceTexture=W}}}}for(let z=0;z<R.length;z++){let J=w[z],tt=R[z];J!==null&&tt!==void 0&&tt.update(J,Z,c||o)}j&&j(U,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),p=null}let K=new Fp;K.setAnimationLoop(D),this.setAnimationLoop=function(U){j=U},this.dispose=function(){}}},Kv=new Le,Yp=new Te;Yp.set(-1,0,0,0,1,0,0,0,1);function Qv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ju(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,T,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?a(m,g,y,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Bn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Bn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),T=y.envMap,b=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Yp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function a(m,g,y,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tb(i,t,e,n){let s={},r={};function o(y,T){let b=T.program;n.uniformBlockBinding(y,b,s[y.id])}function l(y,T){let b=s[y.id];b===void 0&&(p(y),b=a(y),s[y.id]=b,y.addEventListener("dispose",m));let R=T.program;n.updateUBOMapping(y,R);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function a(y){let T=i.createBuffer(),b=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,R),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],b=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,x=b.length;w<x;w++){let S=b[w];if(Array.isArray(S))for(let G=0,_=S.length;G<_;G++)u(S[G],w,G,R);else u(S,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,T,b,R){if(f(y,T,b,R)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let G=0;G<x.length;G++){let _=x[G],A=v(_,!0);h(_,y.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function h(y,T,b){typeof y=="number"||typeof y=="boolean"?T[b]=y:y.isMatrix3?(T[b]=y.elements[0],T[b+1]=y.elements[1],T[b+2]=y.elements[2],T[b+3]=0,T[b+4]=y.elements[3],T[b+5]=y.elements[4],T[b+6]=y.elements[5],T[b+7]=0,T[b+8]=y.elements[6],T[b+9]=y.elements[7],T[b+10]=y.elements[8],T[b+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-b),b):y.toArray(T,b)}function f(y,T,b,R){let w=y.value,x=T+"_"+b;if(Array.isArray(w)){R[x]===void 0&&(R[x]=[]);let S=R[x],G=!1;for(let _=0;_<w.length;_++)d(w[_],S,_)===!0&&(G=!0);return G}return d(w,R,x)}function d(y,T,b){if(T[b]===void 0)return typeof y=="number"||typeof y=="boolean"?T[b]=y:ArrayBuffer.isView(y)?T[b]=y.slice():T[b]=y.clone(),!0;{let R=T[b];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return T[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function p(y){let T=y.uniforms,b=0,R=16;for(let x=0,S=T.length;x<S;x++){let G=Array.isArray(T[x])?T[x]:[T[x]];for(let _=0,A=G.length;_<A;_++){let C=G[_],E=Array.isArray(C.value)?C.value:[C.value],F=Array.isArray(T[x])||Array.isArray(C.value),O=b;for(let X=0,k=E.length;X<k;X++){let L=E[X],H=v(L,F),j=b%R,D=j%H.boundary,K=j+D;b+=D,K!==0&&R-K<H.storage&&(b+=R-K),X===0&&(O=b),b+=H.storage}let N=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new N((b-O)/Float32Array.BYTES_PER_ELEMENT),C.__offset=O}}let w=b%R;return w>0&&(b+=R-w),y.__size=b,y.__cache={},this}function v(y,T){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):be("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let T=y.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:l,dispose:g}}var eb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ns=null;function nb(){return ns===null&&(ns=new ti(eb,16,16,Hs,Bi),ns.name="DFG_LUT",ns.minFilter=dn,ns.magFilter=dn,ns.wrapS=Zi,ns.wrapT=Zi,ns.generateMipmaps=!1,ns.needsUpdate=!0),ns}var lh=class{constructor(t={}){let{canvas:e=ip(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=li}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=d,m=new Set([wc,Mc,Sc]),g=new Set([li,Fi,fo,dr,yc,vc]),y=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,x=[],S=[],G=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1,C=null,E=null,F=null,O=null;this._outputColorSpace=me;let N=0,X=0,k=null,L=-1,H=null,j=new tn,D=new tn,K=null,U=new re(0),Z=0,z=e.width,J=e.height,tt=1,ct=null,_t=null,dt=new tn(0,0,z,J),St=new tn(0,0,z,J),ot=!1,W=new Is,V=new Wl,P=!1,Y=!1,Q=new Le,it=new nt,st=new tn,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function gt(){return k===null?tt:1}let q=n;function jt(B,ft){return e.getContext(B,ft)}let Xt,Kt,Wt,ht,lt,Et,I,M,rt,Pt,pt,Lt,Dt,wt,Mt,qt,Gt,et,Ct,kt,Ht,$t,vt;try{let B={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),q===null){let ft="webgl2";if(q=jt(ft,B),q===null)throw jt(ft)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(B){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),ve("WebGLRenderer: "+B.message),B}function zt(){Xt=new d1(q),Xt.init(),Ht=new $v(q,Xt),Kt=new n1(q,Xt,t,Ht),Wt=new Yv(q,Xt),Kt.reversedDepthBuffer&&f&&Wt.buffers.depth.setReversed(!0),E=q.createFramebuffer(),F=q.createFramebuffer(),O=q.createFramebuffer(),ht=new g1(q),lt=new Dv,Et=new Zv(q,Xt,Wt,lt,Kt,Ht,ht),I=new f1(_),M=new mx(q),$t=new t1(q,M),rt=new p1(q,M,ht,$t),Pt=new _1(q,rt,M,$t,ht),et=new x1(q,Kt,Et),Mt=new i1(lt),pt=new Lv(_,I,Xt,Kt,$t,Mt),Lt=new Qv(_,lt),Dt=new Uv,wt=new Hv(Xt),Gt=new Qy(_,I,Wt,Pt,p,a),qt=new qv(_,Pt,Kt),vt=new tb(q,ht,Kt,Wt),Ct=new e1(q,Xt,ht),kt=new m1(q,Xt,ht),ht.programs=pt.programs,_.capabilities=Kt,_.extensions=Xt,_.properties=lt,_.renderLists=Dt,_.shadowMap=qt,_.state=Wt,_.info=ht}v!==li&&(G=new v1(v,e.width,e.height,l,s,r));let Ut=new ff(_,q);this.xr=Ut,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let B=Xt.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=Xt.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(B){B===void 0||B===tt||(tt=B,this.setSize(z,J,!1))},this.getSize=function(B){return B.set(z,J)},this.setSize=function(B,ft,Nt=!0){if(Ut.isPresenting){be("WebGLRenderer: Can't change size while VR device is presenting.");return}z=B,J=ft,e.width=Math.floor(B*tt),e.height=Math.floor(ft*tt),Nt===!0&&(e.style.width=B+"px",e.style.height=ft+"px"),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,B,ft)},this.getDrawingBufferSize=function(B){return B.set(z*tt,J*tt).floor()},this.setDrawingBufferSize=function(B,ft,Nt){z=B,J=ft,tt=Nt,e.width=Math.floor(B*Nt),e.height=Math.floor(ft*Nt),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,B,ft)},this.setEffects=function(B){if(v===li){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let ft=0;ft<B.length;ft++)if(B[ft].isOutputPass===!0){be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(j)},this.getViewport=function(B){return B.copy(dt)},this.setViewport=function(B,ft,Nt,At){B.isVector4?dt.set(B.x,B.y,B.z,B.w):dt.set(B,ft,Nt,At),Wt.viewport(j.copy(dt).multiplyScalar(gt()).round())},this.getScissor=function(B){return B.copy(St)},this.setScissor=function(B,ft,Nt,At){B.isVector4?St.set(B.x,B.y,B.z,B.w):St.set(B,ft,Nt,At),Wt.scissor(D.copy(St).multiplyScalar(gt()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(B){Wt.setScissorTest(ot=B)},this.setOpaqueSort=function(B){ct=B},this.setTransparentSort=function(B){_t=B},this.getClearColor=function(B){return B.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(B=!0,ft=!0,Nt=!0){let At=0;if(B){let Rt=!1;if(k!==null){let ee=k.texture.format;Rt=m.has(ee)}if(Rt){let ee=k.texture.type,le=g.has(ee),ne=Gt.getClearColor(),ie=Gt.getClearAlpha(),ge=ne.r,_e=ne.g,De=ne.b;le?(y[0]=ge,y[1]=_e,y[2]=De,y[3]=ie,q.clearBufferuiv(q.COLOR,0,y)):(T[0]=ge,T[1]=_e,T[2]=De,T[3]=ie,q.clearBufferiv(q.COLOR,0,T))}else At|=q.COLOR_BUFFER_BIT}ft&&(At|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Nt&&(At|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),At!==0&&q.clear(At)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),C=B},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),G!==null&&G.dispose(),Gt.dispose(),Dt.dispose(),wt.dispose(),Et.dispose(),lt.dispose(),I.dispose(),Pt.dispose(),rt.dispose(),$t.dispose(),vt.dispose(),pt.dispose(),Ut.dispose(),Ut.removeEventListener("sessionstart",vo),Ut.removeEventListener("sessionend",bo),Wi.stop()};function Jt(B){B.preventDefault(),qo("WebGLRenderer: Context Lost."),A=!0}function Yt(){qo("WebGLRenderer: Context Restored."),A=!1;let B=ht.autoReset,ft=qt.enabled,Nt=qt.autoUpdate,At=qt.needsUpdate,Rt=qt.type;zt(),ht.autoReset=B,qt.enabled=ft,qt.autoUpdate=Nt,qt.needsUpdate=At,qt.type=Rt}function Bt(B){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function te(B){let ft=B.target;ft.removeEventListener("dispose",te),He(ft)}function He(B){sn(B),lt.remove(B)}function sn(B){let ft=lt.get(B).programs;ft!==void 0&&(ft.forEach(function(Nt){pt.releaseProgram(Nt)}),(B.isShaderMaterial||B.isNodeMaterial)&&pt.releaseShaderCache(B))}this.renderBufferDirect=function(B,ft,Nt,At,Rt,ee){ft===null&&(ft=mt);let le=Rt.isMesh&&Rt.matrixWorld.determinantAffine()<0,ne=Ga(B,ft,Nt,At,Rt);Wt.setMaterial(At,le);let ie=Nt.index,ge=1;if(At.wireframe===!0){if(ie=rt.getWireframeAttribute(Nt),ie===void 0)return;ge=2}let _e=Nt.drawRange,De=Nt.attributes.position,de=_e.start*ge,Ne=(_e.start+_e.count)*ge;ee!==null&&(de=Math.max(de,ee.start*ge),Ne=Math.min(Ne,(ee.start+ee.count)*ge)),ie!==null?(de=Math.max(de,0),Ne=Math.min(Ne,ie.count)):De!=null&&(de=Math.max(de,0),Ne=Math.min(Ne,De.count));let hn=Ne-de;if(hn<0||hn===1/0)return;$t.setup(Rt,At,ne,Nt,ie);let en,Qe=Ct;if(ie!==null&&(en=M.get(ie),Qe=kt,Qe.setIndex(en)),Rt.isMesh)At.wireframe===!0?(Wt.setLineWidth(At.wireframeLinewidth*gt()),Qe.setMode(q.LINES)):Qe.setMode(q.TRIANGLES);else if(Rt.isLine){let yn=At.linewidth;yn===void 0&&(yn=1),Wt.setLineWidth(yn*gt()),Rt.isLineSegments?Qe.setMode(q.LINES):Rt.isLineLoop?Qe.setMode(q.LINE_LOOP):Qe.setMode(q.LINE_STRIP)}else Rt.isPoints?Qe.setMode(q.POINTS):Rt.isSprite&&Qe.setMode(q.TRIANGLES);if(Rt.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))Qe.renderMultiDraw(Rt._multiDrawStarts,Rt._multiDrawCounts,Rt._multiDrawCount);else{let yn=Rt._multiDrawStarts,he=Rt._multiDrawCounts,vn=Rt._multiDrawCount,Ve=ie?M.get(ie).bytesPerElement:1,Xi=lt.get(At).currentProgram.getUniforms();for(let En=0;En<vn;En++)Xi.setValue(q,"_gl_DrawID",En),Qe.render(yn[En]/Ve,he[En])}else if(Rt.isInstancedMesh)Qe.renderInstances(de,hn,Rt.count);else if(Nt.isInstancedBufferGeometry){let yn=Nt._maxInstanceCount!==void 0?Nt._maxInstanceCount:1/0,he=Math.min(Nt.instanceCount,yn);Qe.renderInstances(de,hn,he)}else Qe.render(de,hn)};function jn(B,ft,Nt,At){C!==null&&B.isNodeMaterial&&C.setObject(At,B),P===!0&&Mt.setState(B,Nt,!1),B.transparent===!0&&B.side===Ee&&B.forceSinglePass===!1?(B.side=Bn,B.needsUpdate=!0,as(B,ft,At),B.side=zs,B.needsUpdate=!0,as(B,ft,At),B.side=Ee):as(B,ft,At)}this.compile=function(B,ft,Nt=null){Nt===null&&(Nt=B),C!==null&&C.renderStart(B,ft,Nt),w=wt.get(Nt),w.init(ft),S.push(w),Nt.traverseVisible(function(Rt){Rt.isLight&&Rt.layers.test(ft.layers)&&(w.pushLight(Rt),Rt.castShadow&&w.pushShadow(Rt))}),B!==Nt&&B.traverseVisible(function(Rt){Rt.isLight&&Rt.layers.test(ft.layers)&&(w.pushLight(Rt),Rt.castShadow&&w.pushShadow(Rt))}),w.setupLights(),C!==null&&C.updateLights(w.state.lightsArray),Y=this.localClippingEnabled,P=Mt.init(this.clippingPlanes,Y),P===!0&&Mt.setGlobalState(this.clippingPlanes,ft),C!==null&&qt.render(w.state.shadowsArray,Nt,ft);let At=new Set;return B.traverse(function(Rt){if(!(Rt.isMesh||Rt.isPoints||Rt.isLine||Rt.isSprite))return;let ee=Rt.material;if(ee)if(Array.isArray(ee))for(let le=0;le<ee.length;le++){let ne=ee[le];jn(ne,Nt,ft,Rt),At.add(ne)}else jn(ee,Nt,ft,Rt),At.add(ee)}),w=S.pop(),C!==null&&C.renderEnd(),At},this.compileAsync=function(B,ft,Nt=null){let At=this.compile(B,ft,Nt);return new Promise(Rt=>{function ee(){if(At.forEach(function(le){let ie=lt.get(le).currentProgram;(ie===void 0||ie.isReady())&&At.delete(le)}),At.size===0){Rt(B);return}setTimeout(ee,10)}Xt.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let js=null;function za(B){js&&js(B)}function vo(){Wi.stop()}function bo(){Wi.start()}let Wi=new Fp;Wi.setAnimationLoop(za),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(B){js=B,Ut.setAnimationLoop(B),B===null?Wi.stop():Wi.start()},Ut.addEventListener("sessionstart",vo),Ut.addEventListener("sessionend",bo),this.render=function(B,ft){if(ft!==void 0&&ft.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;C!==null&&C.renderStart(B,ft);let Nt=Ut.enabled===!0&&Ut.isPresenting===!0,At=G!==null&&(k===null||Nt)&&G.begin(_,k);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ft.parent===null&&ft.matrixWorldAutoUpdate===!0&&ft.updateMatrixWorld(),Ut.enabled===!0&&Ut.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(Ut.cameraAutoUpdate===!0&&Ut.updateCamera(ft),ft=Ut.getCamera()),B.isScene===!0&&B.onBeforeRender(_,B,ft,k),w=wt.get(B,S.length),w.init(ft),w.state.textureUnits=Et.getTextureUnits(),S.push(w),Q.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),ft.isArrayCamera?V.setFromArrayCamera(ft):W.setFromProjectionMatrix(Q,bi,ft.reversedDepth),Y=this.localClippingEnabled,P=Mt.init(this.clippingPlanes,Y),R=Dt.get(B,x.length),R.init(),x.push(R),this.info.render.frame++,Ut.enabled===!0&&Ut.isPresenting===!0){let le=_.xr.getDepthSensingMesh();le!==null&&Js(le,ft,-1/0,_.sortObjects)}Js(B,ft,0,_.sortObjects),R.finish(),C!==null&&C.updateLights(w.state.lightsArray),_.sortObjects===!0&&R.sort(ct,_t),It=Ut.enabled===!1||Ut.isPresenting===!1||Ut.hasDepthSensing()===!1,It&&Gt.addToRenderList(R,B),this.info.autoReset===!0&&this.info.reset(),P===!0&&Mt.beginShadows();let Rt=w.state.shadowsArray;if(qt.render(Rt,B,ft),P===!0&&Mt.endShadows(),(At&&G.hasRenderPass())===!1){let le=R.opaque,ne=R.transmissive;if(w.setupLights(),ft.isArrayCamera){let ie=ft.cameras;if(ne.length>0)for(let ge=0,_e=ie.length;ge<_e;ge++){let De=ie[ge];Mo(le,ne,B,De)}It&&Gt.render(B);for(let ge=0,_e=ie.length;ge<_e;ge++){let De=ie[ge];So(R,B,De,De.viewport)}}else ne.length>0&&Mo(le,ne,B,ft),It&&Gt.render(B),So(R,B,ft)}k!==null&&X===0&&(Et.updateMultisampleRenderTarget(k),Et.updateRenderTargetMipmap(k)),At&&G.end(_),B.isScene===!0&&B.onAfterRender(_,B,ft),$t.resetDefaultState(),L=-1,H=null,S.pop(),S.length>0?(w=S[S.length-1],Et.setTextureUnits(w.state.textureUnits),P===!0&&Mt.setGlobalState(_.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,C!==null&&C.renderEnd()};function Js(B,ft,Nt,At){if(B.visible===!1)return;if(B.layers.test(ft.layers)){if(B.isGroup)Nt=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(ft);else if(B.isLight)w.pushLight(B),B.castShadow&&w.pushShadow(B);else if(B.isSprite){let le=ft.isArrayCamera?V:W;if(!B.frustumCulled||B.intersectsFrustum(le)){At&&st.setFromMatrixPosition(B.matrixWorld).applyMatrix4(Q);let ne=Pt.update(B),ie=B.material;ie.visible&&R.push(B,ne,ie,Nt,st.z,null,ft)}}else if(B.isMesh||B.isLine||B.isPoints){let le=ft.isArrayCamera?V:W;if(!B.frustumCulled||B.intersectsFrustum(le)){let ne=Pt.update(B),ie=B.material;if(At&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),st.copy(B.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),st.copy(ne.boundingSphere.center)),st.applyMatrix4(B.matrixWorld).applyMatrix4(Q)),Array.isArray(ie)){let ge=ne.groups;for(let _e=0,De=ge.length;_e<De;_e++){let de=ge[_e],Ne=ie[de.materialIndex];Ne&&Ne.visible&&R.push(B,ne,Ne,Nt,st.z,de,ft)}}else ie.visible&&R.push(B,ne,ie,Nt,st.z,null,ft)}}}let ee=B.children;for(let le=0,ne=ee.length;le<ne;le++)Js(ee[le],ft,Nt,At)}function So(B,ft,Nt,At){let{opaque:Rt,transmissive:ee,transparent:le}=B;w.setupLightsView(Nt),P===!0&&Mt.setGlobalState(_.clippingPlanes,Nt),At&&Wt.viewport(j.copy(At)),Rt.length>0&&Ks(Rt,ft,Nt),ee.length>0&&Ks(ee,ft,Nt),le.length>0&&Ks(le,ft,Nt),Wt.buffers.depth.setTest(!0),Wt.buffers.depth.setMask(!0),Wt.buffers.color.setMask(!0),Wt.setPolygonOffset(!1)}function Mo(B,ft,Nt,At){if((Nt.isScene===!0?Nt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[At.id]===void 0){let de=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[At.id]=new mi(1,1,{generateMipmaps:!0,type:de?Bi:li,minFilter:fr,samples:Math.max(4,Kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Be.workingColorSpace})}let ee=w.state.transmissionRenderTarget[At.id],le=At.viewport||j;ee.setSize(le.z*_.transmissionResolutionScale,le.w*_.transmissionResolutionScale);let ne=_.getRenderTarget(),ie=_.getActiveCubeFace(),ge=_.getActiveMipmapLevel();_.setRenderTarget(ee),_.getClearColor(U),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),It&&Gt.render(Nt);let _e=_.toneMapping;_.toneMapping=ts;let De=At.viewport;if(At.viewport!==void 0&&(At.viewport=void 0),w.setupLightsView(At),P===!0&&Mt.setGlobalState(_.clippingPlanes,At),Ks(B,Nt,At),Et.updateMultisampleRenderTarget(ee),Et.updateRenderTargetMipmap(ee),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let Ne=0,hn=ft.length;Ne<hn;Ne++){let en=ft[Ne],{object:Qe,geometry:yn,material:he,group:vn}=en;if(he.side===Ee&&Qe.layers.test(At.layers)){let Ve=he.side;he.side=Bn,he.needsUpdate=!0,wo(Qe,Nt,At,yn,he,vn),he.side=Ve,he.needsUpdate=!0,de=!0}}de===!0&&(Et.updateMultisampleRenderTarget(ee),Et.updateRenderTargetMipmap(ee))}_.setRenderTarget(ne,ie,ge),_.setClearColor(U,Z),De!==void 0&&(At.viewport=De),_.toneMapping=_e}function Ks(B,ft,Nt){let At=ft.isScene===!0?ft.overrideMaterial:null;for(let Rt=0,ee=B.length;Rt<ee;Rt++){let le=B[Rt],{object:ne,geometry:ie,group:ge}=le,_e=le.material;_e.allowOverride===!0&&At!==null&&(_e=At),ne.layers.test(Nt.layers)&&wo(ne,ft,Nt,ie,_e,ge)}}function wo(B,ft,Nt,At,Rt,ee){C!==null&&Rt.isNodeMaterial&&C.setObject(B,Rt),B.onBeforeRender(_,ft,Nt,At,Rt,ee),B.modelViewMatrix.multiplyMatrices(Nt.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),Rt.onBeforeRender(_,ft,Nt,At,B,ee),Rt.transparent===!0&&Rt.side===Ee&&Rt.forceSinglePass===!1?(Rt.side=Bn,Rt.needsUpdate=!0,_.renderBufferDirect(Nt,ft,At,Rt,B,ee),Rt.side=zs,Rt.needsUpdate=!0,_.renderBufferDirect(Nt,ft,At,Rt,B,ee),Rt.side=Ee):_.renderBufferDirect(Nt,ft,At,Rt,B,ee),B.onAfterRender(_,ft,Nt,At,Rt,ee)}function ka(B){let ft=0;for(let Nt of B)Nt.texture!==null&&ft++;return ft}function as(B,ft,Nt){ft.isScene!==!0&&(ft=mt);let At=lt.get(B),Rt=w.state.lights,ee=w.state.shadowsArray,le=Rt.state.version,ne=pt.getParameters(B,Rt.state,ee,ft,Nt,w.state.lightProbeGridArray),ie=pt.getProgramCacheKey(ne),ge=At.programs;At.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?ft.environment:null,At.fog=ft.fog;let _e=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;At.envMap=I.get(B.envMap||At.environment,_e),At.envMapRotation=At.environment!==null&&B.envMap===null?ft.environmentRotation:B.envMapRotation,ge===void 0&&(B.addEventListener("dispose",te),ge=new Map,At.programs=ge,At.programVariants=new Map);let De=ge.get(ie);if(De!==void 0){if(At.currentProgram===De&&At.lightsStateVersion===le)return Ha(B,ne),De}else ne.uniforms=pt.getUniforms(B),C!==null&&B.isNodeMaterial&&C.build(B,Nt,ne),B.onBeforeCompile(ne,_),De=pt.acquireProgram(ne,ie),ge.set(ie,De),At.uniforms=ne.uniforms;let de=At.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(de.clippingPlanes=Mt.uniform),Ha(B,ne),At.needsLights=Va(B),At.lightsStateVersion=le,At.needsLights&&(de.ambientLightColor.value=Rt.state.ambient,de.sunLights.value=Rt.state.sun,de.sunLightShadows.value=Rt.state.sunShadow,de.directionalLights.value=Rt.state.directional,de.directionalLightShadows.value=Rt.state.directionalShadow,de.spotLights.value=Rt.state.spot,de.spotLightShadows.value=Rt.state.spotShadow,de.rectAreaLights.value=Rt.state.rectArea,de.ltc_1.value=Rt.state.rectAreaLTC1,de.ltc_2.value=Rt.state.rectAreaLTC2,de.pointLights.value=Rt.state.point,de.pointLightShadows.value=Rt.state.pointShadow,de.hemisphereLights.value=Rt.state.hemi,de.sunShadowMatrix.value=Rt.state.sunShadowMatrix,de.sunShadowCascade.value=Rt.state.sunShadowCascade,de.directionalShadowMatrix.value=Rt.state.directionalShadowMatrix,de.spotLightMatrix.value=Rt.state.spotLightMatrix,de.spotLightMap.value=Rt.state.spotLightMap,de.pointShadowMatrix.value=Rt.state.pointShadowMatrix),At.numLightProbeGrids=ka(w.state.lightProbeGridArray),At.currentProgram=De,At.uniformsList=null,De}function Nh(B,ft,Nt,At,Rt){let ee=lt.get(B),le=ee.currentProgram.id+","+At+","+Rt,ne=ee.programVariants.get(le);return ne===void 0?(ne=as(B,ft,Nt),ee.programVariants.set(le,ne)):(ee.currentProgram=ne,ee.uniformsList=null,ee.outputColorSpace=At,ee.toneMapping=Rt),ne}function Eo(B){if(B.uniformsList===null){let ft=B.currentProgram.getUniforms();B.uniformsList=po.seqWithValue(ft.seq,B.uniforms)}return B.uniformsList}function Ha(B,ft){let Nt=lt.get(B);Nt.outputColorSpace=ft.outputColorSpace,Nt.batching=ft.batching,Nt.batchingColor=ft.batchingColor,Nt.instancing=ft.instancing,Nt.instancingColor=ft.instancingColor,Nt.instancingMorph=ft.instancingMorph,Nt.skinning=ft.skinning,Nt.morphTargets=ft.morphTargets,Nt.morphNormals=ft.morphNormals,Nt.morphColors=ft.morphColors,Nt.morphTargetsCount=ft.morphTargetsCount,Nt.numClippingPlanes=ft.numClippingPlanes,Nt.numIntersection=ft.numClipIntersection,Nt.vertexAlphas=ft.vertexAlphas,Nt.vertexTangents=ft.vertexTangents,Nt.toneMapping=ft.toneMapping}function Ga(B,ft,Nt,At,Rt){ft.isScene!==!0&&(ft=mt),Et.resetTextureUnits();let ee=ft.fog,le=At.isMeshStandardMaterial||At.isMeshLambertMaterial||At.isMeshPhongMaterial?ft.environment:null,ne=k===null?_.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Be.workingColorSpace,ie=At.isMeshStandardMaterial||At.isMeshLambertMaterial&&!At.envMap||At.isMeshPhongMaterial&&!At.envMap,ge=I.get(At.envMap||le,ie),_e=At.vertexColors===!0&&!!Nt.attributes.color&&Nt.attributes.color.itemSize===4,De=!!Nt.attributes.tangent&&(!!At.normalMap||At.anisotropy>0),de=!!Nt.morphAttributes.position,Ne=!!Nt.morphAttributes.normal,hn=!!Nt.morphAttributes.color,en=ts;At.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(en=_.toneMapping);let Qe=Nt.morphAttributes.position||Nt.morphAttributes.normal||Nt.morphAttributes.color,yn=Qe!==void 0?Qe.length:0,he=lt.get(At),vn=w.state.lights;if(P===!0&&(Y===!0||B!==H)){let ut=B===H&&At.id===L;Mt.setState(At,B,ut)}let Ve=!1,Xi=!1;At.version===he.__version?he.needsLights&&he.lightsStateVersion!==vn.state.version||Rt.isBatchedMesh&&he.batching===!1||!Rt.isBatchedMesh&&he.batching===!0||Rt.isBatchedMesh&&he.batchingColor===!0&&Rt._colorsTexture===null||Rt.isBatchedMesh&&he.batchingColor===!1&&Rt._colorsTexture!==null||Rt.isInstancedMesh&&he.instancing===!1||!Rt.isInstancedMesh&&he.instancing===!0||Rt.isSkinnedMesh&&he.skinning===!1||!Rt.isSkinnedMesh&&he.skinning===!0||Rt.isInstancedMesh&&he.instancingColor===!0&&Rt.instanceColor===null||Rt.isInstancedMesh&&he.instancingColor===!1&&Rt.instanceColor!==null||Rt.isInstancedMesh&&he.instancingMorph===!0&&Rt.morphTexture===null||Rt.isInstancedMesh&&he.instancingMorph===!1&&Rt.morphTexture!==null||he.envMap!==ge||At.fog===!0&&he.fog!==ee||he.numClippingPlanes!==void 0&&(he.numClippingPlanes!==Mt.numPlanes||he.numIntersection!==Mt.numIntersection)||he.vertexAlphas!==_e||he.vertexTangents!==De||he.morphTargets!==de||he.morphNormals!==Ne||he.morphColors!==hn||he.morphTargetsCount!==yn||he.numLightProbeGrids!==ka(w.state.lightProbeGridArray)?Ve=!0:(he.outputColorSpace!==ne||he.toneMapping!==en)&&(Xi=!0):(Ve=!0,he.__version=At.version);let En=he.currentProgram;(Ve===!0||Xi===!0)&&(En=Xi===!0?Nh(At,ft,Rt,ne,en):as(At,ft,Rt),C&&At.isNodeMaterial&&C.onUpdateProgram(At,En,he));let ls=!1,Ai=!1,$=!1,at=En.getUniforms(),xt=he.uniforms;if(Wt.useProgram(En.program)&&(ls=!0,Ai=!0,$=!0),At.id!==L&&(L=At.id,Ai=!0),ls||H!==B){Wt.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),at.setValue(q,"projectionMatrix",B.projectionMatrix),at.setValue(q,"viewMatrix",B.matrixWorldInverse);let yt=at.map.cameraPosition;yt!==void 0&&yt.setValue(q,it.setFromMatrixPosition(B.matrixWorld)),Kt.logarithmicDepthBuffer&&at.setValue(q,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(At.isMeshPhongMaterial||At.isMeshToonMaterial||At.isMeshLambertMaterial||At.isMeshBasicMaterial||At.isMeshStandardMaterial||At.isShaderMaterial)&&at.setValue(q,"isOrthographic",B.isOrthographicCamera===!0),H!==B&&(H=B,Ai=!0,$=!0)}if(he.needsLights&&(vn.state.sunShadowMap.length>0&&at.setValue(q,"sunShadowMap",vn.state.sunShadowMap,Et),vn.state.directionalShadowMap.length>0&&at.setValue(q,"directionalShadowMap",vn.state.directionalShadowMap,Et),vn.state.spotShadowMap.length>0&&at.setValue(q,"spotShadowMap",vn.state.spotShadowMap,Et),vn.state.pointShadowMap.length>0&&at.setValue(q,"pointShadowMap",vn.state.pointShadowMap,Et)),Rt.isSkinnedMesh){at.setOptional(q,Rt,"bindMatrix"),at.setOptional(q,Rt,"bindMatrixInverse");let ut=Rt.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),at.setValue(q,"boneTexture",ut.boneTexture,Et))}Rt.isBatchedMesh&&(at.setOptional(q,Rt,"batchingTexture"),at.setValue(q,"batchingTexture",Rt._matricesTexture,Et),at.setOptional(q,Rt,"batchingIdTexture"),at.setValue(q,"batchingIdTexture",Rt._indirectTexture,Et),at.setOptional(q,Rt,"batchingColorTexture"),Rt._colorsTexture!==null&&at.setValue(q,"batchingColorTexture",Rt._colorsTexture,Et));let bt=Nt.morphAttributes;if((bt.position!==void 0||bt.normal!==void 0||bt.color!==void 0)&&et.update(Rt,Nt,En),(Ai||he.receiveShadow!==Rt.receiveShadow)&&(he.receiveShadow=Rt.receiveShadow,at.setValue(q,"receiveShadow",Rt.receiveShadow)),(At.isMeshStandardMaterial||At.isMeshLambertMaterial||At.isMeshPhongMaterial)&&At.envMap===null&&ft.environment!==null&&(xt.envMapIntensity.value=ft.environmentIntensity),xt.dfgLUT!==void 0&&(xt.dfgLUT.value=nb()),Ai){if(at.setValue(q,"toneMappingExposure",_.toneMappingExposure),he.needsLights&&gn(xt,$),ee&&At.fog===!0&&Lt.refreshFogUniforms(xt,ee),Lt.refreshMaterialUniforms(xt,At,tt,J,w.state.transmissionRenderTarget[B.id]),he.needsLights&&he.numLightProbeGrids>0){let ut=b,yt=0;for(let Ot of w.state.lightProbeGridArray)Ot.texture!==null&&(ut.textures[yt]=Ot.texture,ut.min[yt]=Ot.boundingBox.min,ut.max[yt]=Ot.boundingBox.max,ut.resolution[yt]=Ot.resolution,ut.intensity[yt]=Ot.intensity,yt++);for(let Ot in ut)ut[Ot].length=yt;xt.probesSH.value=ut.textures,xt.probesMin.value=ut.min,xt.probesMax.value=ut.max,xt.probesResolution.value=ut.resolution,xt.probesIntensity.value=ut.intensity}po.upload(q,Eo(he),xt,Et)}if(At.isShaderMaterial&&At.uniformsNeedUpdate===!0&&(po.upload(q,Eo(he),xt,Et),At.uniformsNeedUpdate=!1),At.isSpriteMaterial&&at.setValue(q,"center",Rt.center),at.setValue(q,"modelViewMatrix",Rt.modelViewMatrix),at.setValue(q,"normalMatrix",Rt.normalMatrix),at.setValue(q,"modelMatrix",Rt.matrixWorld),At.uniformsGroups!==void 0){let ut=At.uniformsGroups;for(let yt=0,Ot=ut.length;yt<Ot;yt++){let Tt=ut[yt];vt.update(Tt,En),vt.bind(Tt,En)}}return En}function gn(B,ft){B.ambientLightColor.needsUpdate=ft,B.sunLights.needsUpdate=ft,B.sunLightShadows.needsUpdate=ft,B.directionalLights.needsUpdate=ft,B.directionalLightShadows.needsUpdate=ft,B.pointLights.needsUpdate=ft,B.pointLightShadows.needsUpdate=ft,B.spotLights.needsUpdate=ft,B.spotLightShadows.needsUpdate=ft,B.rectAreaLights.needsUpdate=ft,B.hemisphereLights.needsUpdate=ft}function Va(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(B,ft,Nt){let At=lt.get(B);At.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,At.__autoAllocateDepthBuffer===!1&&(At.__useRenderToTexture=!1),lt.get(B.texture).__webglTexture=ft,lt.get(B.depthTexture).__webglTexture=At.__autoAllocateDepthBuffer?void 0:Nt,At.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,ft){let Nt=lt.get(B);Nt.__webglFramebuffer=ft,Nt.__useDefaultFramebuffer=ft===void 0},this.setRenderTarget=function(B,ft=0,Nt=0){k=B,N=ft,X=Nt;let At=null,Rt=!1,ee=!1;if(B){let ne=lt.get(B);if(ne.__useDefaultFramebuffer!==void 0){Wt.bindFramebuffer(q.FRAMEBUFFER,ne.__webglFramebuffer),j.copy(B.viewport),D.copy(B.scissor),K=B.scissorTest,Wt.viewport(j),Wt.scissor(D),Wt.setScissorTest(K),L=-1;return}else if(ne.__webglFramebuffer===void 0)Et.setupRenderTarget(B);else if(ne.__hasExternalTextures)Et.rebindTextures(B,lt.get(B.texture).__webglTexture,lt.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let _e=B.depthTexture;if(ne.__boundDepthTexture!==_e){if(_e!==null&&lt.has(_e)&&(B.width!==_e.image.width||B.height!==_e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(B)}}let ie=B.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(ee=!0);let ge=lt.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(ge[ft])?At=ge[ft][Nt]:At=ge[ft],Rt=!0):B.samples>0&&Et.useMultisampledRTT(B)===!1?At=lt.get(B).__webglMultisampledFramebuffer:Array.isArray(ge)?At=ge[Nt]:At=ge,j.copy(B.viewport),D.copy(B.scissor),K=B.scissorTest}else j.copy(dt).multiplyScalar(tt).round(),D.copy(St).multiplyScalar(tt).round(),K=ot;if(Nt!==0&&(At=E),Wt.bindFramebuffer(q.FRAMEBUFFER,At)&&Wt.drawBuffers(B,At),Wt.viewport(j),Wt.scissor(D),Wt.setScissorTest(K),Rt){let ne=lt.get(B.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ne.__webglTexture,Nt)}else if(ee){let ne=ft;for(let ie=0;ie<B.textures.length;ie++){let ge=lt.get(B.textures[ie]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+ie,ge.__webglTexture,Nt,ne)}}else if(B!==null&&Nt!==0){let ne=lt.get(B.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ne.__webglTexture,Nt)}L=-1};function Wa(B){let ft=lt.get(B);return(ft.__readFormat!==B.format||ft.__readType!==B.type)&&(ft.__readFormat=B.format,ft.__readType=B.type,ft.__formatReadable=Kt.textureFormatReadable(B.format),ft.__typeReadable=Kt.textureTypeReadable(B.type)),ft}this.readRenderTargetPixels=function(B,ft,Nt,At,Rt,ee,le,ne=0){if(!(B&&B.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ie=lt.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&le!==void 0&&(ie=ie[le]),Array.isArray(ie)&&(ie=ie[0]),ie){let ge=Wt.getBoundFramebuffer(q.READ_FRAMEBUFFER);Wt.bindFramebuffer(q.READ_FRAMEBUFFER,ie);try{let _e=B.textures[ne],De=_e.format,de=_e.type;B.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ne);let Ne=Wa(_e);if(Ne.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ft>=0&&ft<=B.width-At&&Nt>=0&&Nt<=B.height-Rt&&q.readPixels(ft,Nt,At,Rt,Ht.convert(De),Ht.convert(de),ee)}finally{Wt.bindFramebuffer(q.READ_FRAMEBUFFER,ge)}}},this.readRenderTargetPixelsAsync=async function(B,ft,Nt,At,Rt,ee,le,ne=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ie=lt.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&le!==void 0&&(ie=ie[le]),Array.isArray(ie)&&(ie=ie[0]),ie)if(ft>=0&&ft<=B.width-At&&Nt>=0&&Nt<=B.height-Rt){let ge=Wt.getBoundFramebuffer(q.READ_FRAMEBUFFER);Wt.bindFramebuffer(q.READ_FRAMEBUFFER,ie);let _e=B.textures[ne],De=_e.format,de=_e.type;B.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ne);let Ne=Wa(_e);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hn=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,hn),q.bufferData(q.PIXEL_PACK_BUFFER,ee.byteLength,q.STREAM_READ),q.readPixels(ft,Nt,At,Rt,Ht.convert(De),Ht.convert(de),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),Wt.bindFramebuffer(q.READ_FRAMEBUFFER,ge);let en=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await rp(q,en,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,hn),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,ee),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(hn),q.deleteSync(en),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,ft=null,Nt=0){let At=Math.pow(2,-Nt),Rt=Math.floor(B.image.width*At),ee=Math.floor(B.image.height*At),le=ft!==null?ft.x:0,ne=ft!==null?ft.y:0;Et.setTexture2D(B,0),Wt.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,Nt,0,0,le,ne,Rt,ee),Wt.unbindTexture()},this.copyTextureToTexture=function(B,ft,Nt=null,At=null,Rt=0,ee=0){let le,ne,ie,ge,_e,De,de,Ne,hn,en=B.isCompressedTexture?B.mipmaps[ee]:B.image;if(Nt!==null)le=Nt.max.x-Nt.min.x,ne=Nt.max.y-Nt.min.y,ie=Nt.isBox3?Nt.max.z-Nt.min.z:1,ge=Nt.min.x,_e=Nt.min.y,De=Nt.isBox3?Nt.min.z:0;else{let at=Math.pow(2,-Rt);le=Math.floor(B.width*at),ne=Math.floor(B.height*at),B.isDataArrayTexture?ie=en.depth:B.isData3DTexture?ie=Math.floor(en.depth*at):ie=1,ge=0,_e=0,De=0}At!==null?(de=At.x,Ne=At.y,hn=At.z):(de=0,Ne=0,hn=0);let Qe=Ht.convert(ft.format),yn=Ht.convert(ft.type),he;ft.isData3DTexture?(Et.setTexture3D(ft,0),he=q.TEXTURE_3D):ft.isDataArrayTexture||ft.isCompressedArrayTexture?(Et.setTexture2DArray(ft,0),he=q.TEXTURE_2D_ARRAY):(Et.setTexture2D(ft,0),he=q.TEXTURE_2D),Wt.activeTexture(q.TEXTURE0),Wt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,ft.flipY),Wt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ft.premultiplyAlpha),Wt.pixelStorei(q.UNPACK_ALIGNMENT,ft.unpackAlignment);let vn=Wt.getParameter(q.UNPACK_ROW_LENGTH),Ve=Wt.getParameter(q.UNPACK_IMAGE_HEIGHT),Xi=Wt.getParameter(q.UNPACK_SKIP_PIXELS),En=Wt.getParameter(q.UNPACK_SKIP_ROWS),ls=Wt.getParameter(q.UNPACK_SKIP_IMAGES);Wt.pixelStorei(q.UNPACK_ROW_LENGTH,en.width),Wt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,en.height),Wt.pixelStorei(q.UNPACK_SKIP_PIXELS,ge),Wt.pixelStorei(q.UNPACK_SKIP_ROWS,_e),Wt.pixelStorei(q.UNPACK_SKIP_IMAGES,De);let Ai=B.isDataArrayTexture||B.isData3DTexture,$=ft.isDataArrayTexture||ft.isData3DTexture;if(B.isDepthTexture){let at=lt.get(B),xt=lt.get(ft),bt=lt.get(at.__renderTarget),ut=lt.get(xt.__renderTarget);Wt.bindFramebuffer(q.READ_FRAMEBUFFER,bt.__webglFramebuffer),Wt.bindFramebuffer(q.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let yt=0;yt<ie;yt++)Ai&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,lt.get(B).__webglTexture,Rt,De+yt),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,lt.get(ft).__webglTexture,ee,hn+yt)),q.blitFramebuffer(ge,_e,ge+le,_e+ne,de,Ne,de+le,Ne+ne,q.DEPTH_BUFFER_BIT,q.NEAREST);Wt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Wt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Rt!==0||B.isRenderTargetTexture||lt.has(B)){let at=lt.get(B),xt=lt.get(ft);Wt.bindFramebuffer(q.READ_FRAMEBUFFER,F),Wt.bindFramebuffer(q.DRAW_FRAMEBUFFER,O);for(let bt=0;bt<ie;bt++)Ai?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,at.__webglTexture,Rt,De+bt):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,at.__webglTexture,Rt),$?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,xt.__webglTexture,ee,hn+bt):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,xt.__webglTexture,ee),Rt!==0?q.blitFramebuffer(ge,_e,ge+le,_e+ne,de,Ne,de+le,Ne+ne,q.COLOR_BUFFER_BIT,q.NEAREST):$?q.copyTexSubImage3D(he,ee,de,Ne,hn+bt,ge,_e,le,ne):q.copyTexSubImage2D(he,ee,de,Ne,ge,_e,le,ne);Wt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Wt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else $?B.isDataTexture||B.isData3DTexture?q.texSubImage3D(he,ee,de,Ne,hn,le,ne,ie,Qe,yn,en.data):ft.isCompressedArrayTexture?q.compressedTexSubImage3D(he,ee,de,Ne,hn,en.width,en.height,ie,Qe,en.data):q.texSubImage3D(he,ee,de,Ne,hn,le,ne,ie,Qe,yn,en):B.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,ee,de,Ne,le,ne,Qe,yn,en.data):B.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,ee,de,Ne,en.width,en.height,Qe,en.data):q.texSubImage2D(q.TEXTURE_2D,ee,de,Ne,le,ne,Qe,yn,en);Wt.pixelStorei(q.UNPACK_ROW_LENGTH,vn),Wt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ve),Wt.pixelStorei(q.UNPACK_SKIP_PIXELS,Xi),Wt.pixelStorei(q.UNPACK_SKIP_ROWS,En),Wt.pixelStorei(q.UNPACK_SKIP_IMAGES,ls),ee===0&&ft.generateMipmaps===!0&&ft.mipmapsAutoUpdate===!0&&q.generateMipmap(he),Wt.unbindTexture()},this.initRenderTarget=function(B){lt.get(B).__webglFramebuffer===void 0&&Et.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?Et.setTextureCube(B,0):B.isData3DTexture?Et.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?Et.setTexture2DArray(B,0):Et.setTexture2D(B,0),Wt.unbindTexture()},this.resetState=function(){N=0,X=0,k=null,Wt.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}};var Zp={type:"change"},pf={type:"start"},jp={type:"end"},uh=new ms,$p=new Kn,ib=Math.cos(70*Sn.DEG2RAD),In=new nt,ci=2*Math.PI,Ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},df=1e-6,fh=class extends xa{constructor(t,e=null){super(t,e),this.state=Ze.NONE,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fs.ROTATE,MIDDLE:Fs.DOLLY,RIGHT:Fs.PAN},this.touches={ONE:Bs.ROTATE,TWO:Bs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new Qn,this._lastTargetPosition=new nt,this._quat=new Qn().setFromUnitVectors(t.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Os,this._sphericalDelta=new Os,this._scale=1,this._panOffset=new nt,this._rotateStart=new Ft,this._rotateEnd=new Ft,this._rotateDelta=new Ft,this._panStart=new Ft,this._panEnd=new Ft,this._panDelta=new Ft,this._dollyStart=new Ft,this._dollyEnd=new Ft,this._dollyDelta=new Ft,this._dollyDirection=new nt,this._mouse=new Ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=rb.bind(this),this._onPointerDown=sb.bind(this),this._onPointerUp=ob.bind(this),this._onContextMenu=db.bind(this),this._onMouseWheel=cb.bind(this),this._onKeyDown=hb.bind(this),this._onTouchStart=ub.bind(this),this._onTouchMove=fb.bind(this),this._onMouseDown=ab.bind(this),this._onMouseMove=lb.bind(this),this._interceptControlDown=pb.bind(this),this._interceptControlUp=mb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ze.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Zp),this.update(),this.state=Ze.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;In.copy(e).sub(this.target),In.applyQuaternion(this._quat),this._spherical.setFromVector3(In),this.autoRotate&&this.state===Ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ci:n>Math.PI&&(n-=ci),s<-Math.PI?s+=ci:s>Math.PI&&(s-=ci),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(In.setFromSpherical(this._spherical),In.applyQuaternion(this._quatInverse),e.copy(this.target).add(In),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let l=In.length();o=this._clampDistance(l*this._scale);let a=l-o;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),r=!!a}else if(this.object.isOrthographicCamera){let l=new nt(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=a!==this.object.zoom;let c=new nt(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),o=In.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(uh.origin.copy(this.object.position),uh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(uh.direction))<ib?this.object.lookAt(this.target):($p.setFromNormalAndCoplanarPoint(this.object.up,this.target),uh.intersectPlane($p,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>df||8*(1-this._lastQuaternion.dot(this.object.quaternion))>df||this._lastTargetPosition.distanceToSquared(this.target)>df?(this.dispatchEvent(Zp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ci/60*this.autoRotateSpeed*t:ci/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){In.setFromMatrixColumn(e,0),In.multiplyScalar(-t),this._panOffset.add(In)}_panUp(t,e){this.screenSpacePanning===!0?In.setFromMatrixColumn(e,1):(In.setFromMatrixColumn(e,0),In.crossVectors(this.object.up,In)),In.multiplyScalar(t),this._panOffset.add(In)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;In.copy(s).sub(this.target);let r=In.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,l=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ci*this._rotateDelta.x/e.clientHeight),this._rotateUp(ci*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ci*this._rotateDelta.x/e.clientHeight),this._rotateUp(ci*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(o,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function sb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function rb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ob(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(jp),this.state=Ze.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ab(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Fs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ze.DOLLY;break;case Fs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ze.ROTATE}break;case Fs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ze.PAN}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(pf)}function lb(i){switch(this.state){case Ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function cb(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ze.NONE||(i.preventDefault(),this.dispatchEvent(pf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(jp))}function hb(i){this.enabled!==!1&&this._handleKeyDown(i)}function ub(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Bs.ROTATE:if(this.enableRotate===!1){this.state=Ze.NONE;break}this._handleTouchStartRotate(i),this.state=Ze.TOUCH_ROTATE;break;case Bs.PAN:if(this.enablePan===!1){this.state=Ze.NONE;break}this._handleTouchStartPan(i),this.state=Ze.TOUCH_PAN;break;default:this.state=Ze.NONE}break;case 2:switch(this.touches.TWO){case Bs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ze.TOUCH_DOLLY_PAN;break;case Bs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ze.TOUCH_DOLLY_ROTATE;break;default:this.state=Ze.NONE}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(pf)}function fb(i){switch(this._trackPointer(i),this.state){case Ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ze.NONE}}function db(i){this.enabled!==!1&&i.preventDefault()}function pb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function mb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Se={w:1316,d:944},Gs=-28,Un=205,ph=260,mh=[[0,0,1316,32],[0,0,32,944],[1284,0,1316,944],[0,912,383.5,944],[351,862,383.5,944],[351,862,965.5,894],[932.5,862,965.5,944],[932.5,912,1316,944],[217,32,227,402],[217,364.5,227,552],[32,211.5,217,221.5],[557,32,567,364.5],[867,32,877,364.5],[217,364.5,877,392],[32,552,965.5,579],[351,579,361.5,912],[607.5,579,617.5,862],[804,579,814,862],[814,715.5,965.5,725],[954.5,552,965.5,862],[556,579,607.5,616]],mr=[[217,37,227,117],[217,402,227,492],[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579],[698,552,798.5,579],[814,552,903.5,579],[607.5,767,617.5,857],[804,730,814,800],[698.5,862,798,894]],gr=[{id:"wejsciowe",hinge:[792.5,862],closed:[-1,0],swing:[0,-1],w:88.5,exterior:!0},{id:"kotlownia",hinge:[617.5,852],closed:[0,-1],swing:[1,0],w:80,glass:0},{id:"wiatrolap",hinge:[704,552],closed:[1,0],swing:[0,-1],w:89,glass:0},{id:"wc",hinge:[899,552],closed:[-1,0],swing:[0,-1],w:80.5,glass:2},{id:"pokoj_pd",hinge:[345.5,579],closed:[-1,0],swing:[0,1],w:80,glass:5},{id:"sypialnia",hinge:[266,364.5],closed:[1,0],swing:[0,-1],w:80,glass:5},{id:"pokoj_pn",hinge:[783,364.5],closed:[-1,0],swing:[0,-1],w:80,glass:5},{id:"garderoba",hinge:[227,42],closed:[0,1],swing:[1,0],w:70,glass:5},{id:"lazienka",hinge:[227,406.5],closed:[0,1],swing:[1,0],w:80,glass:2}],Vs={id:"spizarnia",x:800,y0:726,y1:804,travel:72,open:.25,glass:5},yi=[{id:"sypialnia",rect:[297,0,437,32],z0:0,z1:230,outer:"n",depth:19,sashes:["sypialnia_l","sypialnia_p"]},{id:"pokoj_pn",rect:[637,0,777,32],z0:90,z1:230,outer:"n",depth:19,sashes:["pokoj_pn_l","pokoj_pn_p"]},{id:"salon",rect:[946,0,1215,32],z0:0,z1:230,outer:"n",depth:16,sashes:["salon",null],psk:!0},{id:"jadalnia",rect:[1284,426.5,1316,517],z0:0,z1:230,outer:"e",depth:19,sashes:["jadalnia"]},{id:"lazienka",rect:[0,301,32,421],z0:160,z1:230,outer:"w",depth:19,sashes:["lazienka"]},{id:"pokoj_pd",rect:[121.5,912,261.5,944],z0:90,z1:230,outer:"s",depth:19,sashes:["pokoj_pd_l","pokoj_pd_p"]},{id:"kotlownia",rect:[452.5,862,542.5,894],z0:90,z1:210,outer:"s",depth:19,sashes:["kotlownia"]},{id:"kuchnia",rect:[1054,912,1194,944],z0:90,z1:230,outer:"s",depth:19,sashes:["kuchnia_l","kuchnia_p"]}],wi=[{id:"garderoba",name:"Garderoba",floor:"panel",rect:[32,32,217,211.5],view:125,progi:[[217,37,227,117]]},{id:"lazienka",name:"Łazienka",floor:"jasny",rect:[32,221.5,217,552],label:[168,520],progi:[[217,402,227,492]]},{id:"sypialnia",name:"Sypialnia",floor:"panel",rect:[227,32,557,364.5],label:[318,335]},{id:"pokoj_pn",name:"Pokój",floor:"panel",rect:[567,32,867,364.5],label:[622,341]},{id:"salon",name:"Salon",floor:"gres",rect:[877,32,1284,364.5]},{id:"jadalnia",name:"Jadalnia",floor:"gres",rect:[877,364.5,1284,579],poly:[[877,364.5],[1284,364.5],[1284,579],[965.5,579],[965.5,552],[877,552]]},{id:"kuchnia",name:"Kuchnia",floor:"gres",rect:[965.5,579,1284,912]},{id:"przedpokoj",name:"Przedpokój",floor:"gres",rect:[227,392,877,552],progi:[[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579]]},{id:"pokoj_pd",name:"Pokój",floor:"panel",rect:[32,579,351,912],label:[292,700]},{id:"kotlownia",name:"Kotłownia",floor:"beton",rect:[361.5,579,607.5,862]},{id:"wiatrolap",name:"Wiatrołap",floor:"marmur",rect:[617.5,579,804,862],label:[718,752],progi:[[698,552,798.5,579],[607.5,767,617.5,857]]},{id:"wc",name:"WC",floor:"bialy",rect:[814,579,954.5,715.5],label:[848,594],progi:[[814,552,903.5,579]]},{id:"spizarnia",name:"Spiżarnia",floor:"marmur",rect:[814,725,954.5,862],view:-125,progi:[[804,730,814,800]]}],Kp=[{room:"wc",n:"s",at:579,span:[814,954.5],joint:879.5,door:[814,903.5]},{room:"wc",n:"n",at:715.5,span:[814,954.5],joint:889},{room:"wc",n:"e",at:814,span:[579,715.5],joint:640.5},{room:"wc",n:"w",at:954.5,span:[579,715.5],joint:640.5}],Pa={room:"wc",rect:[936.5,579.4,954.1,667],h:120},hi={room:[814,579,954.5,715.5],toilet:{wall:936.5,y:635,len:52,width:36,top:43},flush:{w:24,h:17,z:102},vanity:{rect:[825,677.5,873,715.1],bottom:30,top:86},shelf:{rect:[920,687,951,713],h:78,trays:[10,38,66]},mirror:{x:851,z:171,r:24,hook:221,wall:715.5},plafon:{x:884,y:647,r:15},wallArt:{y:637,z:172,w:26,h:28}},Yn={room:[227,32,557,364.5],walls:[{n:"s",at:32,span:[227,557],color:10984902,open:[297,437,230]},{n:"n",at:364.5,span:[227,557],color:10984902,open:[261.5,351]},{n:"e",at:227,span:[32,364.5],color:10984902,open:[37,117]},{n:"w",at:557,span:[32,364.5],color:10984902}],bed:{y:212,w:180,len:200,head:6},stand:{w:45,d:38,h:42},stands:[[336,1],[88,-1]],chest:{y0:146,y1:282,d:40,h:86},tv:{w:110,h:63},rug:[274,150,338,290],curtains:{rod:[250,492],z:244,panels:[[256,312],[424,486]]},picture:{x:462,z:165,w:23,h:31},switches:[[362,378],[388,396]],chandelier:{x:392,y:198,canopy:19,power2:25,power1:14,adapt:.02,pendants:{sypialnia_2:[[-11,8,82],[12,5,52]],sypialnia_1:[[0,-12,68]]}}},qe={room:[567,32,867,364.5],walls:[{n:"s",at:32,span:[567,867],color:10263714,open:[637,777,230,90]},{n:"n",at:364.5,span:[567,867],color:12826296,open:[698,788]},{n:"e",at:567,span:[32,364.5],color:12826296},{n:"w",at:867,span:[32,364.5],color:10263714}],sofa:[568.5,112,656,312],desk:{rect:[646,45,786,107],h:74},chair:{x:712,y:126},wardrobe:{rect:[815,34,865.5,124],h:185},trolley:{rect:[832,129,864,161],h:80},chest:{rect:[821,167,865.5,281],h:85},shelf:{rect:[826,284,865.5,362],h:130},rug:[680,158,768,312],tables:{x:724,ys:[193,239],a:45,h:42},blind:{rod:[617,797],z:246,span:[626,788],bottom:160},clock:{y:228,z:185,r:18},poster:{y:216,z:200,w:34,h:46},tiles:{x:605,z:180,a:15,cells:[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3]],power:7},switches:[[655,663],[672,680]],lamp:{x:717,y:198,r:21,top:235,bottom:197,power:34,adapt:.012}},Ke={room:[32,579,351,912],walls:[{n:"s",at:579,span:[32,351],color:10726056,open:[261.5,351]},{n:"n",at:912,span:[32,351],color:10726056,open:[121.5,261.5,230,90]},{n:"e",at:32,span:[579,912],color:10726056},{n:"w",at:351,span:[579,912],color:2763056}],corner:{x:122,y:674,d:38,h:194},shelves:[[674.5,730],[821,876]],chest:{y0:730.5,y1:820.5,h:119.5},depth:37,tv:{w:85,h:56},desk:{rect:[122.5,581,241,657],h:72},chair:{x:193,y:678},posters:{xs:[156,188,220],z:168.3,w:29,h:40},switches:[[204,212],[227,235]],sofa:[242,766,350,911],graffiti:{y:826.5,z:160,w:100,h:70},rug:{x:172.5,y:830,r:51},table:{x:173,y:832,a:41,h:45},basket:{x:50,y:893},blind:{rod:[98,285],z:246,span:[110,273],bottom:160},strip:{x:349,y:910,power:9},lamp:{x:191.5,y:745,z:215,power:26,adapt:.012}},Ln={room:[32,221.5,217,552],walls:[{n:"s",at:221.5,span:[32,217],joint:37},{n:"e",at:32,span:[221.5,456],joint:251,open:[301,421,230,160]},{n:"e",at:32,span:[456,552],joint:462,dark:!0},{n:"n",at:552,span:[32,128],joint:38,dark:!0},{n:"n",at:552,span:[128,217],joint:128},{n:"w",at:217,span:[221.5,552],joint:312,open:[402,492]}],band:120,bath:{rect:[33,222.5,208,297],h:57},mixer:{x:128,shower:104,z:86},vanity:{rect:[170,303,216.5,391],bottom:33,top:78},mirror:{y:352,z:155,w:72,h:50},switches:[[299,307],[307.4,315.4]],cistern:{rect:[32.5,328,53,388],h:108},toilet:{y:358,len:53,width:37,top:43},paper:{x:62,y:397},rack:{rect:[34,410,66,444],h:80},shower:{rect:[33,462,123,551],h:5,glass:195,column:76},rug:[92,316,150,416],pendants:[[128,292],[128,470]],lamp:{x:128,y:384,z:200,power:30,adapt:.022}},ni={room:[617.5,579,804,862],walls:[{n:"s",at:579,span:[617.5,804],color:8365499,open:[698,798.5]},{n:"n",at:862,span:[617.5,804],color:8365499,open:[698.5,798]},{n:"e",at:617.5,span:[579,862],color:8365499,open:[767,857]},{n:"w",at:804,span:[579,862],color:8365499,open:[730,800]}],cabinet:{rect:[618.5,581,656,627],h:206,split:166},bench:{y1:731,h:46,panel:204,rail:[160,177]},vase:{x:634,y:744},mats:{leaves:[710,584,788,626],entrance:[704,803,784,857]},charms:[[684,168],[658,163]],switches:[667,691],keys:{y0:818,y1:846,z:152},plafon:{x:711,y:712,r:21,power:32,adapt:.022}},Ia={room:[32,32,217,211.5],walls:[{n:"s",at:32,span:[32,217],color:11775655},{n:"n",at:211.5,span:[32,217],color:11775655},{n:"e",at:32,span:[32,211.5],color:11775655},{n:"w",at:217,span:[32,211.5],color:11775655,open:[37,117]}],facing:{rect:[32.5,33,91,133],h:201},left:{rect:[32.5,153,133,211],h:201},lamp:{x:146,y:104,z:203,power:26,adapt:.02}},gh={walls:[{n:"s",at:725,span:[814,954.5],color:10724776},{n:"n",at:862,span:[814,954.5],color:10724776},{n:"e",at:814,span:[725,862],color:10724776,open:[726,804]},{n:"w",at:954.5,span:[725,862],color:10724776}],racks:[{rect:[913,726.5,953,816.5],h:180,shelves:5,side:2},{rect:[863,820.5,953,860.5],h:180,shelves:5,side:3}],lamp:{x:884.25,y:793.5,power:1.05}},nn={room:[877,32,1284,364.5],walls:[{n:"s",at:32,span:[877,1284],color:8368560,open:[946,1215,230]},{n:"e",at:877,span:[32,392],color:8368560},{n:"w",at:1284,span:[32,426.5],color:13026241}],tv:{y:180,z:130,w:145,h:83},cabinet:{y0:72,y1:292,d:42,z0:8,h:40,splits:[[156,163],[218,225]]},speakers:[[879,295,914,321],[879,45.5,914,71.5]],aquarium:{rect:[880,326,915,361],h:84,tank:38},curtains:{rod:[890,1272],z:245,panels:[[899,948],[1213,1262]]},sofa:{x0:1078,x1:1282,y0:46,y1:300,d:98},table:{x:1124,y:204,w:80,l:80,h:42},rug:{x:1124,y:204,r:50},clock:{y:186,z:172,r:40},ac:{y0:246,y1:346,z0:214,z1:244},strip:{x:1279,y:37,h:200,power:6},under:{power:4},tree:{x:1010,y:92,r:50,h:165},moose:[[932,61],[949,73]],gift:{x:938,y:104,w:21,h:21},bauble:{x:1e3,y:176,r:27},lamp:{x:1080,y:205,z:230,power:36,adapt:.008}},Qp=["plakat_1","plakat_2","plakat_3","obraz","szalik","koszulka"],xh=["lustro_wc","sypialnia_2","sypialnia_1","panele_pn","pasek_pd","pasek_salon","pasek_rtv","choinka","domki"],tm=[[383.5,894,932.5,951,-2.5],[383.5,951,932.5,979,-16.5]],Jp=(([i,,t])=>(i+t)/2)(yi.find(i=>i.id==="salon").rect),zn={x:[Jp-200,Jp+200],depth:400,top:Gs+14,board:14,gap:.5,thick:2.5},mf=Array.from({length:Math.floor(zn.depth/(zn.board+zn.gap))},(i,t)=>{let e=-zn.gap-t*(zn.board+zn.gap);return[e-zn.board,e]}),La={x:[383.5,932.5],levels:[[894,952,0,-14,4],[952,981,-14,Gs,2]],skirting:8},ii={over:60,soffit:ph,fascia:297,pitch:30,chimney:[551,575,613,620],chimneyTop:596},_n={x0:383.5,x1:932.5,y:894},dh=(i,t,e)=>Array.from({length:e},(n,s)=>i+(t-i)*s/(e-1)),xr=(()=>{let i=ii.over/2,t=dh(-i,Se.w+i,4),e=-i,n=Se.d+i,s=Se.d/2;return[[t[0],n],[t[1],n],[t[2],n],[t[3],n],[t[3],s],[t[3],e],[t[2],e],[t[1],e],[t[0],e],[t[0],s]].map(([r,o],l)=>({n:l+1,x:r,y:o,group:[0,3,5,8].includes(l)?"halogen_rogi":"halogen_srodki"}))})(),em=(()=>{let t=Se.d+15,e=_n.y+15,n=_n.x1-15,s=_n.x0+15;return[...dh(Se.w+15,n,9).map(r=>({x:r,y:t})),...dh(n,s,12).map(r=>({x:r,y:e})),...dh(s,-15,9).map(r=>({x:r,y:t}))]})(),_h=(()=>{let i=[29,33,25,34,38,25,33,27,39,32,40,32,26,23,40,31,28,38,33,25,39,34],t=ii.over+3,e=[[-t,-t],[Se.w+t,-t],[Se.w+t,Se.d+t],[-t,Se.d+t]],n=[];return e.forEach(([s,r],o)=>{let[l,a]=e[(o+1)%4],c=Math.round(Math.hypot(l-s,a-r)/20);for(let u=0;u<c;u++)n.push({x:s+(l-s)*u/c,y:r+(a-r)*u/c,len:i[n.length%i.length]})}),n})(),ki=[{id:"taras",x:916,y:0,dir:-1,top:230},{id:"taras",x:1245,y:0,dir:-1,top:230},{id:"kinkiet_sypialnia",x:267,y:0,dir:-1,top:230},{id:"kinkiety_wejscie",x:668.5,y:894,dir:1,top:230},{id:"kinkiety_wejscie",x:828,y:894,dir:1,top:230}],Da=["halogen_rogi","halogen_srodki","led_front","sople","taras","kinkiet_sypialnia","kinkiety_wejscie"],yh=["wc","garderoba","salon","sypialnia","pokoj_pn","pokoj_pd","lazienka","wiatrolap","spizarnia"];{let i=(n,s)=>{for(let[r,o]of s){if(!Me[n].includes(r))throw new Error(`Inna wersja three: ${n}`);Me[n]=Me[n].replaceAll(r,o)}},t="varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];",e=[["vPointShadowCoord[ i ]","( pointShadowMatrix[ i ] * vPointShadowWorld )"]];i("shadowmap_pars_vertex",[[t,"varying vec4 vPointShadowWorld;"]]),i("shadowmap_vertex",[["vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;","vPointShadowWorld = shadowWorldPosition;"]]),i("shadowmap_pars_fragment",[[t,`varying vec4 vPointShadowWorld;
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];`]]),i("lights_fragment_begin",e),i("shadowmask_pars_fragment",e)}function On(i,t,e,n){let s=new pa(16777215,0,1100,.45);return s.position.set(t,e,n),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{near:10,far:1100}),s.shadow.bias=-1e-4,s.shadow.normalBias=1,s.shadow.radius=3,s.shadow.autoUpdate=!1,s.visible=!1,i.add(s),{tint(r,o){s.color.setRGB(...r.map(l=>l/255),me),s.intensity=o},refresh(){s.shadow.needsUpdate=!0},set(r,o,l){s.visible=r,s.color.setRGB(...o.map(a=>a/255),me),s.intensity=l,s.shadow.needsUpdate=!0}}}function vh(i){let t;return e=>{t??=[...new Set(i())].map(n=>[n,n.color.clone()]);for(let[n,s]of t)n.color.copy(s).multiplyScalar(e)}}var gf=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Rn(n);return s.colorSpace=me,s.anisotropy=8,s};function nm({add:i,box:t,rod:e,mat:n}){let s=17,r=()=>(s=s*16807%2147483647)/2147483647,o=n(1776413,{roughness:.5}),l=n(13214546,{roughness:.3,metalness:.4}),a=(_,A,C,E,F,O,N)=>i(new Ue(_,A,C,28),E,F,O+C/2,N),c=(_,A,C,E,F,O=1,N=1,X=1)=>i(new Oe(_,24,16).scale(O,N,X),A,C,E,F),u=(_,A,C,E,[F,O],N,X,k)=>{let L=[];for(let j=0;j<E;j++){let D=r()*Math.PI*2,K=F+r()*(O-F),U=N*(.2+r()*.8),Z=-Math.sin(D),z=Math.cos(D),J=tt=>[_+Math.cos(D)*(1+U*tt*tt),A+K*(tt-.18*tt*tt*U/N),C+Math.sin(D)*(1+U*tt*tt)];for(let tt=0;tt<5;tt++){let ct=J(tt/5),_t=J((tt+1)/5),dt=X*(1-tt/5),St=X*(1-(tt+1)/5),ot=[ct[0]-Z*dt,ct[1],ct[2]-z*dt],W=[ct[0]+Z*dt,ct[1],ct[2]+z*dt],V=[_t[0]+Z*St,_t[1],_t[2]+z*St],P=[_t[0]-Z*St,_t[1],_t[2]-z*St];L.push(...ot,...W,...V,...ot,...V,...P)}}let H=new Fe;H.setAttribute("position",new fe(L,3)),H.computeVertexNormals(),i(H,k)},h=n(5073724,{side:Ee}),f=n(3360570,{side:Ee}),[d,p,v,m]=hi.shelf.rect,[g,y,T]=hi.shelf.trays.map(_=>_+1),b=(p+m)/2;{let _=v-11;a(6,5,12,o,_,T,b),u(_,T+11,b,70,[38,72],13,.45,h);for(let[A,C,E]of[[7,-8,74],[-10,-4,70]])e([_,T+11,b],[_+A,T+E-8,b+C],.25,n(12167288)),c(2.4,n(15128244,{roughness:1}),_+A*1.08,T+E,b+C*1.08,1,3.6,1)}{let _=d+7.5;a(3.6,3.6,9,n(10119989,{roughness:.5}),_,T,b-3),a(3.9,3.9,12,n(14674154,{transparent:!0,opacity:.35,roughness:.1,depthWrite:!1}),_,T,b-3).castShadow=!1,a(2.6,2.6,2,n(12159573),_,T+12,b-3)}t([d+5,p+3,v-5,m-3],y,y+.8,n(5600636,{roughness:1})),a(4.6,3.8,7,o,(d+v)/2,y+.8,b),u((d+v)/2,y+7.5,b,26,[6,10],5,.8,f);{let _=d+9,A=b-5;a(3.2,2.8,5,o,_,g,A),e([_,g+5,A],[_+1,g+13,A],.3,h);for(let[C,E,F]of[[0,13,0],[-3,11,1],[3.5,12,-1],[1,16,1]])c(2.3,n(14256796,{roughness:.9}),_+C,g+E,A+F,1,.7,1),c(.8,n(11026268),_+C,g+E+1,A+F)}{let _=v-9,A=b+3;a(3.6,3.6,.6,o,_,g,A),i(new cn(3.9,.3,8,40).rotateX(Math.PI/2),n(6253170,{roughness:.3}),_,g+1,A),c(5,n(3422011,{roughness:1}),_,g+4.9,A,1,.9,1)}{let{rect:[_,,A,C],top:E}=hi.vanity,F=(_+A)/2+12,O=C-5,N=new pe({roughness:.3,map:gf(256,256,(X,k,L)=>{X.fillStyle="#19181a",X.fillRect(0,0,k,L);for(let H=0;H<7;H++){let j=r()*k,D=r()*L;X.beginPath(),X.moveTo(j,D);for(let K=0;K<6;K++)X.lineTo(j+=(r()-.3)*50,D+=(r()-.4)*50);X.strokeStyle=H%3?"#b98f45":"#d8d2c8",X.lineWidth=1.5+r()*2.5,X.stroke()}})});a(3.4,3.4,13,N,F,E,O),a(1.4,1.4,2,l,F,E+13,O),a(.5,.5,3,l,F,E+15,O),e([F,E+18,O+1],[F,E+17.6,O-4],.6,l)}let[R,w,x]=Pa.rect,S=Pa.h,G=(R+x)/2;{let _=w+11;a(6.2,6.2,9,l,G,S,_),a(6.5,6.5,2,l,G,S+8,_);let A=S+10;t([G-3,_-3,G+3,_+3],A+.4,A+3.5,n(12618302,{roughness:.4})),t([G-3.4,_-3.4,G+3.4,_+3.4],A,A+8.5,n(15199726,{transparent:!0,opacity:.4,roughness:.1,depthWrite:!1})).castShadow=!1,a(1.6,1.6,2.5,n(13225168,{roughness:.25,metalness:.35}),G,A+8.5,_);for(let[C,E]of[[-3,-6],[2,-4],[3,1],[-2,4],[1,7]])e([G,A+3,_],[G+C,A+22,_+E],.22,n(12618318))}{let _=w+26,A=42,C=20,E=x-7,F=[[0,6],[3,9.5],[0,13],[31,13],[31,17],[A,9.5],[31,2],[31,6]],O=new Ie(F.map(H=>new Ft(...H))),N=H=>H.rotateY(-Math.PI/2),X=n(12853279,{roughness:.5});i(N(new We(O,{depth:2,bevelEnabled:!1})),X,E,S,_),t([E-2,_+3,E,_+7],S,S+7,X),t([E-2,_+26,E,_+30],S,S+7,X);let k=new pe({transparent:!0,roughness:.6,depthWrite:!1,map:gf(840,400,H=>{H.textAlign="center",H.lineJoin="round",H.strokeStyle="#c4201f",H.fillStyle="#f4efe8",H.font="italic bold 170px Georgia, serif",H.lineWidth=34,H.strokeText("Santa",330,142),H.fillText("Santa",330,142),H.font="bold 84px Arial, sans-serif",H.fillText("Stop here!",350,228)})});i(N(new Xe(A,C)),k,E-2.15,S+C/2,_+A/2).castShadow=!1;let L=n(16447212,{roughness:.3});for(let[H,j]of[[5,6.7],[11,6.7],[17,6.7],[23,6.7],[29,6.7],[32.4,4.6],[35.6,7],[38.8,9.5],[35.6,12],[32.4,14.4]])c(.7,L,E-2.3,S+j,_+H)}{let{y:_,z:A,w:C,h:E}=hi.wallArt,F=hi.room[0]+.5,O=new pe({roughness:.8,map:gf(520,560,(k,L,H)=>{k.fillStyle="#27474a",k.fillRect(0,0,L,H),k.fillStyle="#d9bd8e",k.fillRect(10,10,L-20,H-20);let j=(U,Z,z,J)=>{k.fillStyle=J;for(let tt of[0,Math.PI/4])k.save(),k.translate(U,Z),k.rotate(tt),k.fillRect(-z,-z,2*z,2*z),k.restore()},D=46;for(let U=36;U<L-20;U+=D*.96)for(let Z=36;Z<H-20;Z+=D*.97){if(U>80&&U<L-80&&Z>80&&Z<H-80)continue;let z=(Math.round(U/D)+Math.round(Z/D))%2;j(U,Z,13,z?"#1f5a60":"#8a6a45"),j(U,Z,6,"#e7d1a8")}k.fillStyle="#e6cfa4",k.fillRect(74,74,L-148,H-148),k.strokeStyle="#9c7a4d",k.lineWidth=3,k.strokeRect(74,74,L-148,H-148);for(let U=130;U<H-100;U+=34)k.beginPath(),k.moveTo(78,U),k.lineTo(L-78,U),k.globalAlpha=.35,k.stroke(),k.globalAlpha=1;let K=L/2;k.beginPath(),k.moveTo(K-72,H-118),k.lineTo(K-72,250),k.arc(K,250,72,Math.PI,0),k.lineTo(K+72,H-118),k.closePath(),k.fillStyle="#b4c1c7",k.fill(),k.lineWidth=12,k.strokeStyle="#2c2a28",k.stroke(),k.fillStyle="#6b4c2c",k.font="bold 34px Georgia, serif",k.textAlign="center",k.fillText("TUNISIA",K,H-84)})}),N=k=>k*C/520,X=n(11571039);t([F,_-C/2,F+1.2,_+C/2],A-E/2,A+E/2,X),i(new Xe(C,E).rotateY(Math.PI/2),O,F+1.3,A,_).castShadow=!1,t([F+1.2,_-N(115),F+3.4,_+N(115)],A+E/2-N(150),A+E/2-N(112),n(3116966,{roughness:.6}));for(let[k,L]of[[-1,10119740],[1,2382430]]){let H=i(new Pe(.4,N(250),N(72)).translate(0,0,k*N(36)),n(L),F+1.6,A-N(52),_+k*N(76));H.rotation.y=k*1.05}}}var gb=Array.from({length:13},(i,t)=>new re().setHSL(t/12,1,.55)),xb=.62,_b=34;function im({root:i,mat:t,wallHeight:e,ambient:n,surfaces:s=[]}){let r=new Map,o=(z,J)=>{let tt=t(z,J);return r.has(tt)||r.set(tt,tt.clone()),r.get(tt)},l=new Ce;l.userData.tap=["surface","wc"],i.add(l);let a=(z,J,tt=0,ct=0,_t=0,dt=l)=>{let St=new ze(z,J);return St.position.set(tt,ct,_t),St.castShadow=St.receiveShadow=!0,dt.add(St),St},c=([z,J,tt,ct],_t,dt,St,ot)=>a(new Pe(tt-z,dt-_t,ct-J),St,(z+tt)/2,(_t+dt)/2,(J+ct)/2,ot),u=([z,J,tt,ct],[_t,dt,St,ot],W,V,P)=>{let Y=new Ie([[z,-J],[tt,-J],[tt,-ct],[z,-ct]].map(Q=>new Ft(...Q)));return Y.holes.push(new Fn([[_t,-dt],[St,-dt],[St,-ot],[_t,-ot]].map(Q=>new Ft(...Q)))),a(new We(Y,{depth:V-W,bevelEnabled:!1}).rotateX(-Math.PI/2),P,0,W)},h=(z,J,tt,ct,_t)=>{let dt=new nt(...z),St=new nt(...J),ot=a(new Ue(tt,tt,dt.distanceTo(St),12),ct,0,0,0,_t);return ot.position.copy(dt).add(St).multiplyScalar(.5),ot.quaternion.setFromUnitVectors(new nt(0,1,0),St.sub(dt).normalize()),ot},f=o(15987180,{roughness:.25}),d=o(13225168,{roughness:.25,metalness:.35}),p=o(1776413,{roughness:.5});{let{wall:z,y:J,len:tt,width:ct,top:_t}=hi.toilet,dt=[],St=tt*.45;dt.push([0,-ct*.46]);for(let st=0;st<=24;st++){let mt=-Math.PI/2+Math.PI*st/24;dt.push([St+Math.cos(mt)*(tt-St),Math.sin(mt)*ct/2])}dt.push([0,ct*.46]);let ot=[[8,.5,.45],[14,.62,.62],[24,.82,.85],[32,.95,.97],[_t-5,.97,.98]],W=dt.length,V=[],P=[];for(let[st,mt,It]of ot)for(let[gt,q]of dt)V.push(z-gt*mt,st,J+q*It);for(let st=0;st<ot.length-1;st++)for(let mt=0;mt<W;mt++){let It=st*W+mt,gt=st*W+(mt+1)%W;P.push(It,gt,It+W,gt,gt+W,It+W)}for(let st=1;st<W-1;st++)P.push(0,st+1,st);let Y=new Fe;Y.setAttribute("position",new fe(V,3)),Y.setIndex(P),Y.computeVertexNormals(),a(Y,o(15987180,{roughness:.25,side:Ee}));let Q=(st,mt,It)=>a(new We(new Ie(dt.map(([gt,q])=>new Ft(z-1.5-gt*st,-(J+q*st)))),{depth:It,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}).rotateX(-Math.PI/2),f,0,mt);Q(.96,_t-4.4,1.2),Q(.97,_t-1.6,1.4);let it=hi.flush;c([z-1,J-it.w/2,z,J+it.w/2],it.z-it.h/2,it.z+it.h/2,d),c([z-1.5,J-it.w/2+2,z-1,J+2.6],it.z-it.h/2+2,it.z+it.h/2-2,p),c([z-1.5,J+3.2,z-1,J+it.w/2-2],it.z-it.h/2+2,it.z+it.h/2-2,p)}{let{rect:[z,J,tt,ct],bottom:_t,top:dt}=hi.vanity,St=(z+tt)/2,ot=[z+5,J+4.5,tt-5,ct-10],W=o(3420984,{roughness:.3});u([z+1,J+1,tt-1,ct],ot,_t,dt-4,W),u([z,J,tt,ct],ot,dt-4,dt,f);let V=new Pe(ot[2]-ot[0],11,ot[3]-ot[1]);a(V,o(15987180,{roughness:.25,side:Bn}),(ot[0]+ot[2])/2,dt-5.6,(ot[1]+ot[3])/2).castShadow=!1,a(new Ue(2.6,2.6,.8,24),d,St,dt-10.6,(ot[1]+ot[3])/2),c([z+1,J+.8,tt-1,J+1.1],dt-16.3,dt-15.7,p),h([St-8,dt-19,J-1],[St+8,dt-19,J-1],.6,d);for(let P of[-7,7])h([St+P,dt-19,J-1],[St+P,dt-19,J+1],.4,d);a(new Ue(2.2,2.4,9,20),d,St,dt+4.5,ct-5),h([St,dt+6,ct-5],[St,dt+5,ct-16],1.1,d),h([St,dt+9.5,ct-5],[St,dt+12,ct-11],.8,d)}{let{rect:[z,J,tt,ct],h:_t,trays:dt}=hi.shelf,St=o(13082472,{roughness:.6}),ot=1.8;for(let W of[z,tt-ot])c([W,J,W+ot,J+ot],0,_t-ot,St),c([W,ct-ot,W+ot,ct],0,_t-ot,St),c([W,J,W+ot,ct],_t-ot,_t,St);for(let W of dt){let V=[z+ot,J+1,tt-ot,ct-1];c(V,W,W+1,p),u(V,[V[0]+1,V[1]+1,V[2]-1,V[3]-1],W+1,W+6,p)}}let v=new Ce;v.userData.tap=["lamp","lustro_wc"],v.userData.wall=[1,hi.mirror.wall],i.add(v);let{x:m,z:g,r:y,hook:T,wall:b}=hi.mirror,R=y-2.6,w=R-.7,x=2.4,S=5,G=z=>z.rotateY(Math.PI);a(new Ue(y-.6,y-.6,x-.2,64).rotateX(Math.PI/2),p,m,g,b-x/2,v),a(G(new Oi(R,96)),o(11846087,{roughness:.12}),m,g,b-x,v);let _=new Ie().absarc(0,0,y,0,Math.PI*2);_.holes.push(new Fn().absarc(0,0,R,0,Math.PI*2,!0)),a(new We(_,{depth:S-x+.2,bevelEnabled:!1,curveSegments:64}),p,m,g,b-S,v);let A=new Ue(w,R,S-x-.3,96,1,!0).rotateX(Math.PI/2);A.setAttribute("color",new fe(new Float32Array(A.attributes.position.count*3).fill(1),3)),a(A,new pn({vertexColors:!0,toneMapped:!1,side:Ee}),m,g,b-(S+x)/2+.1,v).castShadow=!1;for(let z of[-1,1])h([m,T,b-1.5],[m+z*y*.86,g+y*.5,b-1.5],.6,p,v);a(new Ue(2.4,2.4,4,24).rotateX(Math.PI/2),p,m,T,b-2,v);let C=document.createElement("canvas");C.width=C.height=256;let E=C.getContext("2d"),F=new Rn(C);F.colorSpace=me;let O=new ze(G(new Oi(w,96)),new pn({map:F,transparent:!0,depthWrite:!1,toneMapped:!1}));O.position.set(m,g,b-x-.15),v.add(O);let N=(z,J,tt=1)=>{let ct=J?[new re().setRGB(...J.map(P=>P/255),me)]:gb,_t=P=>{let Y=P*(ct.length-1),Q=Math.min(Math.floor(Y),Math.max(0,ct.length-2));return ct.length===1?ct[0]:ct[Q].clone().lerp(ct[Q+1],Y-Q)},dt=A.attributes.color,St=A.attributes.position,ot=new re(14276562);for(let P=0;P<dt.count;P++){let Y=z?_t((Math.atan2(St.getY(P),St.getX(P))/(2*Math.PI)+1)%1):ot;dt.setXYZ(P,Y.r,Y.g,Y.b)}if(dt.needsUpdate=!0,O.visible=z,!z)return;E.globalCompositeOperation="source-over",E.clearRect(0,0,256,256);let W=E.createConicGradient(Math.PI,128,128);for(let P=0;P<=12;P++)W.addColorStop(P/12,`#${_t(P/12).getHexString()}`);E.fillStyle=W,E.fillRect(0,0,256,256),E.globalCompositeOperation="destination-in";let V=E.createRadialGradient(128,128,0,128,128,128);V.addColorStop(0,"rgba(0,0,0,.03)"),V.addColorStop(.55,"rgba(0,0,0,.12)"),V.addColorStop(.82,"rgba(0,0,0,.42)"),V.addColorStop(1,"rgba(0,0,0,1)"),E.fillStyle=V,E.fillRect(0,0,256,256),O.material.opacity=.35+.65*tt,F.needsUpdate=!0};N(!1),nm({add:a,box:c,rod:h,mat:o});let{x:X,y:k,r:L}=hi.plafon,H=new pe({color:16052974,roughness:.4,transparent:!0,opacity:.45,emissive:0}),j=a(new Ue(L,L-1.5,6,48),H,X,e-4,k);j.castShadow=!1,j.userData.tap=["room","wc"];let D=a(new cn(L,.9,10,64).rotateX(Math.PI/2),o(16052974,{roughness:.4}),X,e-1,k);D.castShadow=!1,D.userData.tap=["room","wc"];let K=On(i,X,e-12,k),U=vh(()=>[...r.values(),...s]);return{setLamp:N,setPlafon:(z,J,tt=1)=>{K.set(z,J,_b*(.3+.7*tt)),U(z?n.eye("wc",1/xb-1):1),H.emissive.setRGB(...J.map(ct=>ct/255),me),H.emissiveIntensity=z?.6+.6*tt:0,H.opacity=z?.8:.45},refreshShadows:K.refresh}}var Na=new nt;function Ei(i,t,e,n,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),a=Math.PI/4;Na.copy(t),Na[n]=0,Na.normalize();let c=.5*o/(o+l),u=1-Na.angleTo(i)/a;return Math.sign(Na[e])===1?u*c:l/(o+l)+c+c*(1-u)}var ss=class i extends Pe{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let a=new nt,c=new nt,u=new nt(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,v=new nt,m=.5/o;for(let g=0,y=0;g<h.length;g+=3,y+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[g+0]=u.x*Math.sign(a.x)+c.x*r,h[g+1]=u.y*Math.sign(a.y)+c.y*r,h[g+2]=u.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:v.set(1,0,0),d[y+0]=Ei(v,c,"z","y",r,n),d[y+1]=1-Ei(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[y+0]=1-Ei(v,c,"z","y",r,n),d[y+1]=1-Ei(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[y+0]=1-Ei(v,c,"x","z",r,t),d[y+1]=Ei(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[y+0]=1-Ei(v,c,"x","z",r,t),d[y+1]=1-Ei(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[y+0]=1-Ei(v,c,"x","y",r,t),d[y+1]=1-Ei(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[y+0]=Ei(v,c,"x","y",r,t),d[y+1]=1-Ei(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function sm(i,t){try{let e=new Intl.DateTimeFormat("en-GB",{hour:"numeric",minute:"numeric",hourCycle:"h23",timeZone:t}).formatToParts(i);return["hour","minute"].map(n=>+e.find(s=>s.type===n).value)}catch{return[i.getHours(),i.getMinutes()]}}var rm=(i,t)=>[i,t].map(e=>String(e).padStart(2,"0")).join(":");var $e=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Rn(n);return s.colorSpace=me,s.anisotropy=8,s},yb={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111",":":"000010000010000"},_r=new pn({colorWrite:!1,depthWrite:!1});function Zn({root:i,mat:t,wallHeight:e,room:n}){let s=new Map,r=[],o=(_,A)=>{let C=t(_,A);return s.has(C)||s.set(C,C.clone()),s.get(C)},l=(_,A={})=>{let C=new pe({map:_,emissiveMap:_,emissive:0,roughness:.95,...A});return r.push(C),C},a=new Ce;a.userData.tap=["surface",n],i.add(a);let c=(_,A,C=0,E=0,F=0,O=a)=>{let N=new ze(_,A);return N.position.set(C,E,F),N.castShadow=N.receiveShadow=!0,O.add(N),N},u=(..._)=>{for(let A of _)A.userData.tap=["room",n],A.castShadow=!1},h=([_,A,C,E],F,O,N,X=0,k=a)=>c(X?new ss(C-_,O-F,E-A,4,X):new Pe(C-_,O-F,E-A),N,(_+C)/2,(F+O)/2,(A+E)/2,k),f=(_,A,C,E,F,O,N,X)=>c(new Ue(_,A,C,28),E,F,O+C/2,N,X),d=(_,A,C,E,F)=>{let O=new nt(..._),N=new nt(...A),X=c(new Ue(C,C,O.distanceTo(N),8),E,0,0,0,F);return X.position.copy(O).add(N).multiplyScalar(.5),X.quaternion.setFromUnitVectors(new nt(0,1,0),N.sub(O).normalize()),X},p=(_,A,C,E,F,O,N,X)=>{let k=new Oe(1,40,24),L=k.attributes.position,H=D=>Math.sign(D)*Math.abs(D)**.45;for(let D=0;D<L.count;D++){let K=L.getX(D),U=L.getY(D),Z=L.getZ(D),z=Math.hypot(K,Z)||1,J=Math.max(Math.abs(K),Math.abs(Z))/z||1,tt=K/z*z**.6/J**.8,ct=Z/z*z**.6/J**.8;L.setXYZ(D,tt*_/2,H(U)*Math.abs(U)**.35*C/2,ct*A/2),k.attributes.uv.setXY(D,tt/2+.5,ct/2+.5)}k.computeVertexNormals();let j=c(k,E,F,O,N);return j.rotation.z=X,j},v=([_,A,C,E],F,O,N,X,k,L)=>{let H=(K,U,Z)=>{let z=new K,[J,tt,ct,_t]=[_+U,A+U,C-U,E-U];return z.moveTo(J+Z,tt),z.lineTo(ct-Z,tt),z.quadraticCurveTo(ct,tt,ct,tt+Z),z.lineTo(ct,_t-Z),z.quadraticCurveTo(ct,_t,ct-Z,_t),z.lineTo(J+Z,_t),z.quadraticCurveTo(J,_t,J,_t-Z),z.lineTo(J,tt+Z),z.quadraticCurveTo(J,tt,J+Z,tt),z},j=(K,U,Z)=>c(new We(K,{depth:Z-U,bevelEnabled:!1,curveSegments:10}).rotateX(Math.PI/2),L,0,Z,0);j(H(Ie,.4,k),F,N);let D=H(Ie,0,k);D.holes.push(H(Fn,X,Math.max(k-X*.4,1))),j(D,F,O)},m=_=>{let A=o(12169896,{roughness:.7});for(let{n:C,at:E,span:[F,O],open:N,color:X,tile:k,joint:L=F}of _){let H=k||o(X,{roughness:.95,side:Ee}),j=N?.[3]||0,D=C==="n"||C==="s",K=C==="s"||C==="e"?1:-1,U=e-.2,Z=[[F,0]];N&&!j&&Z.push([N[0],0],[N[0],N[2]??Un],[N[1],N[2]??Un],[N[1],0]),Z.push([O,0],[O,U],[F,U]);let z=Y=>Y.map(Q=>new Ft(...Q)),J=new Ie(z(Z));j&&J.holes.push(new Fn(z([[N[0],j],[N[0],N[2]],[N[1],N[2]],[N[1],j]])));let tt=new Mi(J),{position:ct,normal:_t,uv:dt}=tt.attributes,St=E+K*.4;for(let Y=0;Y<ct.count;Y++){let Q=ct.getX(Y),it=ct.getY(Y);k&&dt.setXY(Y,(Q-L)/k.userData.w,it/k.userData.h),D?(ct.setXYZ(Y,Q,it,St),_t.setXYZ(Y,0,0,K)):(ct.setXYZ(Y,St,it,Q),_t.setXYZ(Y,K,0,0))}(C==="n"||C==="e")&&tt.index.array.reverse();let ot=[D?1:0,E],W=c(tt,H);W.castShadow=!1,W.userData.wall=ot;let V=(Y,Q,it,st,mt,It)=>{let[gt,q]=[E,E+K*it].sort((Xt,Kt)=>Xt-Kt),jt=h(D?[Y,gt,Q,q]:[gt,Y,q,Q],st,mt,It);jt.castShadow=!1,jt.userData.wall=ot};if(V(F,O,2.5,e-5,e-.3,o(15855596,{roughness:.45})),k)continue;let P=8;for(let[Y,Q]of N&&!j?[[F,N[0]-P],[N[1]+P,O]]:[[F,O]])Q>Y&&V(Y,Q,1.4,.3,6,A)}},g=(_,A,C,E)=>c(new We(new Ie(_.map(F=>new Ft(...F))),{depth:C-A,bevelEnabled:!1}).rotateX(Math.PI/2),E,0,C,0),y=(_,A,C,E,F,O,N,X,k=1.5)=>{let L=_==="s"||_==="e"?1:-1,H=_==="s"||_==="n",[j,D]=[A+L*.5,A+L*2].sort((Z,z)=>Z-z);h(H?[C-F/2,j,C+F/2,D]:[j,C-F/2,D,C+F/2],E-O/2,E+O/2,N);let K=new Xe(F-2*k,O-2*k).rotateY({s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[_]),U=A+L*2.1;c(K,X,H?C:U,E,H?U:C).castShadow=!1},T=(_,A)=>{let C=new Ce;return C.userData.wall=[_,A],a.add(C),C},b=({rod:[_,A],z:C,span:[E,F],bottom:O},N,X,k,L)=>{let H=T(1,N),j=N+X*9,D=C-9,K=(D-O)/3;d([_,C,j],[A,C,j],1.1,L,H);for(let U of[_,A])c(new Oe(2.4,14,10),L,U,C,j,H);for(let U=0;U<9;U++){let Z=E+3+(F-E-6)*U/8;h([Z-2.5,j-1.3,Z+2.5,j+1.3],D-.5,C+1.3,k,0,H)}for(let U=0;U<3;U++)h([E,j-.6-U*.5,F,j+.6+U*.5],D-(U+1)*K+.4,D-U*K,k,0,H);h([E,j-2.6,F,j+2.6],O-3,O+4,k,1.2,H)},R=(_,A,C)=>{h([_-3,C-11,_+3,C+11],A,A+7.6,o(15855596,{roughness:.45}),1);let E=$e(128,40,()=>{});c(new Xe(20,6).rotateY(Math.PI/2),new pn({map:E,toneMapped:!1}),_+3.1,A+3.8,C).castShadow=!1;let F=(O,N)=>{let X=E.image.getContext("2d");X.fillStyle="#05070c",X.fillRect(0,0,128,40),X.fillStyle="#31b8ff",[...rm(O,N)].forEach((k,L)=>[...yb[k]].forEach((H,j)=>H==="1"&&X.fillRect(16+L*20+j%3*5,7+Math.floor(j/3)*5,4,4))),X.fillStyle="#ff4a3d",X.fillRect(100,34,18,3),E.needsUpdate=!0};return F(12,0),F},w=(_,A,C,E,F=29)=>{for(let O=0;O<5;O++){let N=O*1.2566+.3,X=_+Math.cos(N)*F,k=A+Math.sin(N)*F;d([_,12,A],[X,7.5,k],1.8,C),c(new Oe(3,12,10),E,X,3.4,k)}f(2.4,2.4,32,C,_,10,A)},x=()=>[...s.values(),...r],S;return{group:a,onWall:T,isLamp:u,mat:o,textured:l,add:c,tub:v,box:h,cyl:f,rod:d,cushion:p,prism:g,picture:y,blind:b,pixelClock:R,starBase:w,paintWalls:m,materials:x,respond:(_,A,C=[])=>{S??=[...x().map(E=>[E,E.color.clone(),!0]),...C.map(E=>[E,E.color.clone(),!1])];for(let[E,F,O]of S)E.color.copy(F).multiplyScalar(_),O&&E.emissive.copy(F).multiply(A)}}}var Ti=(i,t)=>{let e=new re(0,0,0),n=new re;for(let{on:s,rgb:r,power:o}of i)s&&e.add(n.setRGB(...r.map(l=>l/255),me).multiplyScalar(o*t));return e};function om({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let{onWall:r,mat:o,textured:l,add:a,box:c,cyl:u,rod:h,cushion:f,paintWalls:d,pixelClock:p,materials:v}=Zn({root:i,mat:t,wallHeight:e,room:"sypialnia"}),m=23,g=()=>(m=m*16807%2147483647)/2147483647,y=o(15855596,{roughness:.45}),T=o(4396863,{roughness:.12,metalness:.15}),b=o(12896203,{roughness:.3,metalness:.4}),R=o(1513242,{roughness:.35}),[w,x,S,G]=Yn.room;d(Yn.walls);{let{y:j,w:D,len:K,head:U}=Yn.bed,Z=j-D/2,z=j+D/2,J=S-U,tt=J-K;c([tt-4,Z-4,J,Z],12,36,y),c([tt-4,z,J,z+4],12,36,y),c([tt-4,Z,tt,z],12,36,y),c([tt+6,Z+6,J-6,z-6],.3,12,R),c([tt,Z,J,z],20,50,o(8358540,{roughness:1}),5),c([J,Z+9,S-1,z-9],12,96,T);for(let it of[Z-5,z-9])c([J-1,it,S-.5,it+14],.3,98,y);let ct=(it,st,mt,It)=>{it.fillStyle="#7d62a8";for(let gt=0;gt<6;gt++)it.save(),it.translate(st,mt),it.rotate(gt*Math.PI/3),it.beginPath(),it.ellipse(It*.6,0,It*.55,It*.22,0,0,7),it.fill(),it.restore()},_t=it=>$e(1024,640,(st,mt,It)=>{let gt=0;for(let[q,jt,Xt]of it){st.fillStyle=jt,st.fillRect(gt*mt,0,(q-gt)*mt+1,It);let Kt=(q-gt)*mt;if(Xt)for(let Wt=0;Wt<Xt;Wt++){let ht=gt*mt+Kt*(.15+g()*.7),lt=It*(Wt+.2+g()*.6)/Xt;st.strokeStyle=Xt>6?"rgba(70,52,92,.75)":"rgba(80,50,110,.6)",st.lineWidth=2,st.beginPath(),st.moveTo(ht,lt),st.quadraticCurveTo(ht+(g()-.5)*90,lt+60,gt*mt+Kt*(.2+g()*.6),Math.min(It,lt+130)),st.stroke(),Xt>6?ct(st,ht,lt,20+g()*9):(st.fillStyle="#d9c9ea",st.beginPath(),st.ellipse(ht,lt,9,4,g()*3,0,7),st.fill())}gt=q}st.globalAlpha=.025;for(let q=0;q<40;q++)st.fillStyle=g()<.5?"#000":"#fff",st.beginPath(),st.ellipse(g()*mt,g()*It,30+g()*130,6+g()*16,g()*3,0,7),st.fill();st.globalAlpha=1}),dt="#33285c",St="#a77fc0",V=l(_t([[.1,dt],[.32,St,5],[.58,"#4c3a58"],[.86,"#e9e1da",9],[1,dt]])),P=J-38,Y=tt-3;for(let[it,st]of[[Z-7,j-.5],[j+.5,z+7]]){let mt=P-Y,It=st-it,gt=new ss(mt,26,It,6,7),q=gt.attributes.position;for(let jt=0;jt<q.count;jt++){let Xt=q.getX(jt)/mt,Kt=q.getZ(jt)/It;gt.attributes.uv.setXY(jt,.5-Xt,.5-Kt)}a(gt,V,(Y+P)/2,48,(it+st)/2)}let Q=l($e(128,128,it=>{it.fillStyle=St,it.fillRect(0,0,128,128),it.fillStyle=dt,it.fillRect(0,78,128,50)}));for(let it of[-1,1])f(46,74,16,Q,J-22,58,j+it*45,.35)}let _=(j,D,K,U)=>{let Z=o(4864562),z=o(11545186,{roughness:.7,side:Ee});u(2.6,2,12,o(14279910,{transparent:!0,opacity:.5,roughness:.1,depthWrite:!1}),j,D,K).castShadow=!1;let J=[j,D+2,K];for(let tt=1;tt<=7;tt++){let ct=[j+Math.sin(tt*.9)*3-tt*.7,D+2+U*tt/7,K+Math.cos(tt*1.3)*3];if(h(J,ct,.3,Z),J=ct,tt>2)for(let _t=0;_t<5;_t++){let dt=_t*1.257+tt;a(new Oe(2,10,6).scale(1,.35,.7),z,ct[0]+Math.cos(dt)*2,ct[1],ct[2]+Math.sin(dt)*2).rotation.set(.4,-dt,.3)}}};for(let[j,D]of Yn.stands){let{w:K,d:U,h:Z}=Yn.stand,z=S-1-U,J=j-K/2,tt=j+K/2;c([z+1.6,J,S-1,tt],2,Z-2,y),c([z-.5,J-.5,S-1,tt+.5],Z-2,Z,y),c([z,J+.4,z+1.6,tt-.4],Z/2+.3,Z-2.4,T),c([z,J+.4,z+1.6,tt-.4],2.4,Z/2-.3,y);for(let St of[Z*.73,Z*.28])h([z-1.6,St,j-8],[z-1.6,St,j+8],.6,b);let ct=S-17,_t=j-D*3;u(5,5.5,1.5,y,ct,Z,_t),u(.7,.7,7,b,ct,Z+1.5,_t),u(8,5.5,13,o(15327437,{roughness:.9}),ct,Z+8,_t),_(S-9,Z,j+D*15,34);let dt=c([S-32,j+D*8-6,S-30.6,j+D*8+6],Z,Z+17,D>0?o(15129796):o(3811874));if(dt.rotation.z=-.15,D<0){let St=S-27,ot=j+14;u(3.6,3.6,.6,R,St,Z,ot),a(new cn(3.9,.3,8,40).rotateX(Math.PI/2),o(6253170,{roughness:.3}),St,Z+1,ot),a(new Oe(5,28,18).scale(1,.9,1),o(3422011,{roughness:1}),St,Z+4.9,ot)}}let A;{let{y0:j,y1:D,d:K,h:U}=Yn.chest,Z=w+1.5,z=Z+K,J=D-j,tt=J*.33;c([Z,j,z-1.8,D],2,U-2,y),c([Z,j-.6,z+.6,D+.6],U-2,U,y);for(let[W,V]of[[j,j+tt],[D-tt,D]]){c([z-1.8,W+.3,z,V-.3],2.4,U-2.4,y);let P=(W+V)/2;h([z+1.8,U-13,P-9],[z+1.8,U-13,P+9],.7,b)}let ct=(U-4.8)/4;for(let W=0;W<4;W++){c([z-1.8,j+tt+.3,z,D-tt-.3],2.4+W*ct+.3,2.4+(W+1)*ct-.3,T);let V=2.4+(W+.72)*ct,P=(j+D)/2;h([z+1.8,V,P-10],[z+1.8,V,P+10],.7,b)}let _t=(j+D)/2,dt=Z+14,{w:St,h:ot}=Yn.tv;c([dt-2,_t-St/2,dt+1.6,_t+St/2],U+7,U+7+ot,R),c([dt+1.6,_t-St/2+1,dt+1.8,_t+St/2-1],U+8.5,U+6+ot,o(723984,{roughness:.12}));for(let W of[-1,1])h([dt,U+7,_t+W*12],[dt+15,U+.8,_t+W*30],.8,b),h([dt,U+7,_t+W*12],[dt-9,U+.8,_t+W*26],.8,b);c([z-25,_t-24,z-2,_t+24],U,U+.4,o(2828846,{roughness:1})),A=p(z-11,U+.4,_t)}{let j=$e(256,512,(D,K,U)=>{D.fillStyle="#6d4660",D.fillRect(0,0,K,U);for(let Z=0;Z<9e3;Z++)D.fillStyle=["rgba(150,108,134,.5)","rgba(62,34,54,.5)","rgba(112,72,98,.6)"][Z%3],D.fillRect(g()*K,g()*U,2,3)});c(Yn.rug,.4,2.2,l(j,{roughness:1}),.8)}{let{rod:[j,D],z:K,panels:U}=Yn.curtains,Z=r(1,x),z=x+11,J=o(15328993,{roughness:1,side:Ee});h([j,K,z],[D,K,z],1.2,b,Z);for(let tt of[j,D])a(new Oe(2.2,16,12),b,tt,K,z,Z);for(let[tt,ct]of U){let _t=Math.round((ct-tt)/11),dt=new Xe(ct-tt,K+2,_t*10,1),St=dt.attributes.position;for(let ot=0;ot<St.count;ot++)St.setZ(ot,Math.sin((St.getX(ot)/(ct-tt)+.5)*_t*Math.PI*2)*(St.getY(ot)>0?3.6:4.8));dt.computeVertexNormals(),a(dt,J,(tt+ct)/2,(K+4)/2+1,z,Z)}}{let{x:j,z:D,w:K,h:U}=Yn.picture,Z=l($e(128,176,z=>{z.fillStyle="#e6dcd0",z.fillRect(0,0,128,176),z.fillStyle="rgba(120,80,104,.8)";for(let[J,tt,ct]of[[60,60,9],[34,104,12],[98,96,9],[84,136,12]])z.beginPath(),z.ellipse(J,tt,ct,ct*.55,.3,0,7),z.fill()}));c([j-K/2,G-2,j+K/2,G-.5],D-U/2,D+U/2,o(11041605,{roughness:.4})),a(new Xe(K-3,U-3).rotateY(Math.PI),Z,j,D,G-2.1).castShadow=!1;for(let[z,J]of Yn.switches)c([z,G-1.6,J,G-.4],101,109,y)}let{x:C,y:E,canopy:F,pendants:O}=Yn.chandelier,N=new pe({color:10984075,roughness:.5,transparent:!0,opacity:.35,depthWrite:!1}),X=[a(new Ue(F,F,3,48),N,C,e-3,E),a(new cn(F,.7,8,64).rotateX(Math.PI/2),o(10984075),C,e-3,E)];for(let j of X)j.castShadow=!1,j.raycast=()=>{};let k=(()=>{let j=[[-11,5.5],[-5,8],[2,8],[8,6],[11,3.5]],D=7,K=(Z,z)=>{let J=(z+Z%2/2)/D*Math.PI*2;return new nt(Math.cos(J)*j[Z][1],j[Z][0],Math.sin(J)*j[Z][1])},U=[];for(let Z=0;Z<j.length;Z++)for(let z=0;z<D;z++)U.push([K(Z,z),K(Z,z+1)]),Z+1<j.length&&U.push([K(Z,z),K(Z+1,z)],[K(Z,z),K(Z+1,Z%2?z+1:z-1)]);return U})(),L={};for(let[j,D]of[["sypialnia_2",Yn.chandelier.power2],["sypialnia_1",Yn.chandelier.power1]]){let K=new Ce;K.userData.tap=["lamp",j],i.add(K);let U=new pe({color:14203274,roughness:.4,emissive:0}),Z=new pe({color:15921128,roughness:.4,emissive:0}),z=O[j];for(let[tt,ct,_t]of z){let dt=C+tt,St=E+ct,ot=e-_t;h([dt,e-4,St],[dt,ot+11,St],.25,o(13617858),K).castShadow=!1;let W=new Ui(new Ue(.38,.38,1,5),U,k.length),V=new An;k.forEach(([P,Y],Q)=>{V.position.copy(P).add(Y).multiplyScalar(.5),V.scale.set(1,P.distanceTo(Y),1),V.quaternion.setFromUnitVectors(new nt(0,1,0),Y.clone().sub(P).normalize()),V.updateMatrix(),W.setMatrixAt(Q,V.matrix)}),W.position.set(dt,ot,St),K.add(W),a(new Oe(12,12,8),_r,dt,ot,St,K).castShadow=!1,a(new Oe(4.2,20,14),Z,dt,ot,St,K).castShadow=!1}let J=tt=>z.reduce((ct,_t)=>ct+_t[tt],0)/z.length;L[j]={bulb:On(i,C+J(0),e-J(2),E+J(1)),cage:U,glow:Z,power:D,on:!1}}let H=vh(()=>[...v(),s]);return{setTime:A,refreshShadows(){for(let j of Object.values(L))j.bulb.refresh()},setLamp(j,D,K,U=1){let Z=L[j];Z.on=D,Z.bulb.set(D,K,Z.power*(.3+.7*U)),Z.glow.emissive.setRGB(...K.map(J=>J/255),me),Z.cage.emissive.copy(Z.glow.emissive),Z.glow.emissiveIntensity=D?1:0,Z.cage.emissiveIntensity=D?.35:0;let z=Object.values(L).reduce((J,tt)=>J+(tt.on?tt.power:0),0);H(z?n.eye("sypialnia",z*Yn.chandelier.adapt):1)}}}var am=["sypialnia_2","sypialnia_1"];function rs(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new Fe;a.morphTargetsRelative=l;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=i[f].attributes.position.count}a.setIndex(h)}for(let u in r){let h=lm(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let p=lm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(p)}}}return a}function lm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?ei:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),l=new oi(o,e,n),a=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=a/e;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<e;p++){let v=u.getComponent(f,p);l.setComponent(f+h,p,v)}}else o.set(u.array,a);a+=u.count*e}return s!==void 0&&(l.gpuType=s),l}var vb=new Float64Array(1),T2=new Int32Array(vb.buffer);function cm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=41,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:u,box:h,cyl:f,rod:d,cushion:p,picture:v,blind:m,starBase:g,paintWalls:y,respond:T}=Zn({root:i,mat:t,wallHeight:e,room:"pokoj_pn"}),[b,R,w,x]=qe.room,S=a(15724011,{roughness:.5}),G=a(14924206,{roughness:.6}),_=a(1776672,{roughness:.55}),A=a(12172223,{roughness:.3,metalness:.4}),C=a(13608563,{roughness:.6});y(qe.walls);{let[ot,W,V,P]=qe.sofa,Y=c($e(64,128,(st,mt,It)=>{for(let gt=0;gt<It;gt++){let q=Math.abs(Math.sin(gt/It*Math.PI*4))**.6;st.fillStyle=`rgb(${34+44*q},${40+48*q},${52+54*q})`,st.fillRect(0,gt,mt,1)}st.globalAlpha=.1;for(let gt=0;gt<40;gt++)st.fillStyle=o()<.5?"#000":"#cfd6e6",st.fillRect(o()*mt,o()*It,12,5)}),{roughness:1});Y.map.wrapS=Y.map.wrapT=Tn;let Q=st=>{let{position:mt,uv:It}=st.geometry.attributes;for(let gt=0;gt<mt.count;gt++)It.setXY(gt,mt.getZ(gt)/60,(mt.getX(gt)-mt.getY(gt))/13);return st};Q(h([ot+2,W,V,P],2,42,Y,4)),Q(h([ot+2,W+5,ot+17,P-5],40,74,Y,5));let it=(W+P)/2;for(let st of[-1,1])Q(p(50,82,20,Y,ot+27,63,it+st*42,-1.2)),Q(u(new or(11,52,8,20).rotateZ(Math.PI/2),Y,ot+52,52,it+st*((P-W)/2-12)))}{let{rect:[ot,W,V,P],h:Y}=qe.desk;h([ot,W,V,P],Y-2.5,Y,_,1);for(let Kt of[ot+20,V-20])h([Kt-3.5,W+2,Kt+3.5,P-2],.4,3.5,_),h([Kt-4,W+25,Kt+4,W+33],3,Y-2,_);let Q=ot+23,it=W+28,st=17,mt=[];f(st+3,st+4,1.5,S,Q,Y,it),f(st,st-1,10,S,Q,Y+1.5,it);for(let Kt=0;Kt<14;Kt++){let Wt=Kt/14*Math.PI*2,ht=(lt,Et)=>new nt(Math.cos(Wt)*lt,Et,Math.sin(Wt)*lt);mt.push(new Xn(new xi([ht(st-1,11),ht(st-1,28),ht(st-1,44),ht(st*.8,53),ht(st*.4,58),ht(1,60)]),14,.22,4))}for(let Kt=14;Kt<46;Kt+=4)mt.push(new cn(st-1,.18,4,32).rotateX(Math.PI/2).translate(0,Kt,0));u(rs(mt.map(Kt=>Kt.toNonIndexed())),S,Q,Y,it),f(4,5,3,S,Q,Y+59,it),d([Q-st+1,Y+24,it],[Q+st-1,Y+24,it],.7,C);let It=V-38,gt=W+22;f(7,7.5,1.5,S,It,Y,gt),d([It,Y+1,gt],[It,Y+32,gt],1,S),h([It-20,gt-2.5,It+2,gt+2.5],Y+31,Y+33,S,.8);let q=Kt=>a(Kt,{transparent:!0,opacity:.85,roughness:.25});[15186123,15116740,10476754].forEach((Kt,Wt)=>h([V-25,W+4,V-4,W+32],Y+Wt*9,Y+Wt*9+8.4,q(Kt),1));let jt=93,Xt=R-1;h([691,Xt-5,701,Xt+5],jt,jt+14,a(16053490,{transparent:!0,opacity:.8})),u(new xs(8,7,4).rotateY(Math.PI/4),S,696,jt+17.5,Xt),f(.8,.8,8,C,724,jt,Xt);for(let Kt=0;Kt<4;Kt++)h([715+Kt*2,Xt-.8,733-Kt*2,Xt+.8],jt+7+Kt*6,jt+13+Kt*6,S);h([752,Xt-6,772,Xt+6],jt,jt+16,a(14258096)),[8367690,14205258,13194828,15328474].forEach((Kt,Wt)=>h([754+Wt*4,Xt-4,757+Wt*4,Xt+4],jt+1,jt+24-Wt*2,a(Kt)))}{let{x:ot,y:W}=qe.chair;g(ot,W,S,S),h([ot-22,W-22,ot+22,W+20],42,49,a(14258069,{roughness:.9}),3);let V=h([ot-20,W+20,ot+20,W+24],56,96,S,1.9);V.rotation.x=.12,h([ot-3,W+14,ot+3,W+24],42,60,S);for(let P of[-1,1])d([ot+P*21,45,W],[ot+P*26,64,W],1,S),h([ot+P*26-2.5,W-12,ot+P*26+2.5,W+10],64,66.5,S,1);u(new Ue(14,11,34,28,1,!0),a(2237223,{side:Ee}),qe.desk.rect[2]-42,17.5,qe.desk.rect[1]+22)}let E=(ot,W,V)=>{d([ot,W,V],[ot-3,W,V],.8,G),u(new Oe(2,14,10).scale(.6,1,1),S,ot-3.4,W,V)},F=([ot,W,V,P],Y)=>{h([ot-1.5,W-1,V,P+1],Y-2.5,Y,G);for(let Q of[W,P-4])for(let it of[ot,V-5])h([it,Q,it+5,Q+4],.3,Y-2.5,S)},O=a(9276298),N=(ot,W,V,P,Y)=>{h([ot+.5,W,ot+1.5,V],P,Y,O),h([ot,W+.4,ot+1.4,V-.4],P+.4,Y-.4,S)};{let ot=qe.wardrobe.rect,W=qe.wardrobe.h,[V,P,Y,Q]=ot,it=(P+Q)/2;F(ot,W),h([V+1.5,P+1,Y,Q-1],9,W-2.5,S),N(V+.3,P+4,it,35,W-6),N(V+.3,it,Q-4,35,W-6),N(V+.3,P+4,Q-4,12,32),h([V,P+4,V+1.5,Q-4],32,34,G);for(let st of[-1,1])E(V,98,it+st*6),E(V,22,it+st*26)}{let ot=qe.chest.rect,W=qe.chest.h,[V,P,Y,Q]=ot,it=(P+Q)/2;F(ot,W),h([V+1.5,P+1,Y,Q-1],9,W-2.5,S);for(let[q,jt]of[[P+4,it],[it,Q-4]])for(let[Xt,Kt]of[[31,55],[55,W-4]])N(V+.3,q,jt,Xt,Kt),E(V,(Xt+Kt)/2,(q+jt)/2);N(V+.3,P+4,Q-4,11,28),h([V,P+4,V+1.5,Q-4],28,30,G);for(let q of[-1,1])E(V,19,it+q*28);let st=104,mt=new Ie;mt.moveTo(-st/2,0),mt.lineTo(st/2,0),mt.lineTo(st/2,62),mt.bezierCurveTo(st/2-14,74,34,62,24,72),mt.bezierCurveTo(12,84,-12,84,-24,72),mt.bezierCurveTo(-34,62,-st/2+14,74,-st/2,62),u(new We(mt,{depth:1.8,bevelEnabled:!1,curveSegments:20}).rotateY(-Math.PI/2),S,Y-3,W,it).userData.keep=!0;let It=new Oi(1,48).scale(17,23,1).rotateY(-Math.PI/2);u(It,a(11450818,{roughness:.08,metalness:.35}),Y-5,W+40,it);let gt=[15316899,15785082,12034012,9422746,15986664,14252175];for(let q of[-1,1]){h([Y-18,it+q*(st/2)-.8,Y-4,it+q*(st/2)+.8],W,W+60,S);for(let jt of[16,34,50]){u(new Ue(13,13,1.4,20,1,!1,q>0?Math.PI:-Math.PI/2,Math.PI/2),S,Y-5,W+jt,it+q*(st/2-1));for(let Xt=0;Xt<2;Xt++){let Kt=7+o()*5;f(1.5,1.6,Kt,a(gt[Math.floor(o()*6)],{roughness:.4}),Y-8-Xt*3,W+jt+.7,it+q*(st/2-4-Xt*3))}}}for(let[q,jt]of[[-34,15255245],[4,2763310],[30,15044533]])h([Y-28,it+q-8,Y-16,it+q+8],W,W+7,a(jt),1)}{let ot=qe.shelf.rect,W=qe.shelf.h,[V,P,Y,Q]=ot;F(ot,W),h([Y-1.5,P,Y,Q],9,W-2,S);for(let st of[P,Q-1.8])h([V,st,Y,st+1.8],6,W-2,S);for(let st of[30,62,84,106])h([V+1,P,Y,Q],st-2,st,S);N(V+.3,P+4,Q-4,10,27);for(let st of[-1,1])E(V,18,(P+Q)/2+st*20);h([V+5,P+5,Y-4,P+36],30,52,a(2068374),2),h([V+5,P+40,Y-4,Q-5],30,52,a(9083445),2);for(let st=0;st<13;st++){let mt=12+o()*7;h([Y-22,P+6+st*3.4,Y-4,P+9+st*3.4],62,62+mt,a([6000442,13589068,4157360,15058250,14253992][st%5]))}[[84,15380934,12],[84,15786692,40],[106,15770938,10],[106,6268632,38],[106,13208122,56]].forEach(([st,mt,It])=>h([Y-28,P+It,Y-6,P+It+15],st,st+12,a(mt),1.5));let it=new Ce;it.position.set(V+20,W,(P+Q)/2),it.rotation.y=-.3,l.add(it),h([-1.5,-36,1.5,36],4,47,_,1,it),h([-7,-12,7,12],0,1,_,0,it),h([-1,-3,1,3],1,5,_,0,it),h([-1.8,-34.5,-1.5,34.5],6,45.5,a(723984,{roughness:.12}),0,it)}{let{rect:[ot,W,V,P],h:Y}=qe.trolley;for(let Q of[ot,V-2])for(let it of[W,P-2])h([Q,it,Q+2,it+2],.3,Y,C);for(let Q of[10,38,66]){h([ot+1,W+1,V-1,P-1],Q,Q+1.5,S);for(let it of[W+1,P-2.4])h([ot+1,it,V-1,it+1.4],Q,Q+10,S);for(let it of[ot+1,V-2.4])h([it,W+1,it+1.4,P-1],Q,Q+10,S)}h([ot+6,W+5,V-6,P-6],11.5,26,a(14197705),1),h([ot+6,W+5,V-6,P-6],39.5,52,a(14276826),1),[[15311807,9,9],[10121144,20,12],[15326411,13,22]].forEach(([Q,it,st])=>u(new Oe(6,18,14),a(Q,{roughness:1}),ot+it,74,W+st))}{let ot=c($e(256,420,(gt,q,jt)=>{gt.fillStyle="#a2a4a6",gt.fillRect(0,0,q,jt);for(let Xt=0;Xt<700;Xt++)gt.fillStyle=Xt%2?"rgba(200,202,204,.13)":"rgba(112,115,119,.12)",gt.beginPath(),gt.ellipse(o()*q,o()*jt,6+o()*14,3+o()*6,o()*3,0,7),gt.fill()}),{roughness:1});h(qe.rug,.4,3,ot,1.2);let{x:W,ys:V,a:P,h:Y}=qe.tables,Q=P/2,it=c($e(256,256,gt=>{gt.fillStyle="#d9c3a4",gt.fillRect(0,0,256,256),gt.strokeStyle="rgba(140,110,78,.4)",gt.lineWidth=1.6;for(let q=5;q<128;q+=6)gt.beginPath(),gt.arc(128,128,q,0,7),gt.stroke()}));V.forEach((gt,q)=>{h([W-Q,gt-Q,W+Q,gt+Q],Y-1.8,Y,_),h([W-Q,gt-Q,W+Q,gt+Q],3,4.8,_);for(let Xt of[-1,1])h([W-Q,gt+Xt*(Q-.9)-.9,W+Q,gt+Xt*(Q-.9)+.9],3,Y,_);let jt=q?gt+Q:gt-Q;for(let Xt=0;Xt<9;Xt++)h([W-Q+1+Xt*5,jt-.7,W-Q+4+Xt*5,jt+.7],3.5,Y-2,C);f(20,20,.7,it,W,Y,gt)});let st=V[0]-2,mt=[10230847,13187688,11740238];f(3.4,2.8,15,a(14674670,{transparent:!0,opacity:.45,roughness:.1,depthWrite:!1}),W,Y+.7,st).castShadow=!1;for(let gt=0;gt<7;gt++){let q=gt?6:0,jt=gt*1.047,Xt=W+Math.cos(jt)*q,Kt=st+Math.sin(jt)*q,Wt=Y+(gt?24:27);d([W,Y+3,st],[Xt,Wt,Kt],.3,a(5143109)),u(new lr(4,1),a(mt[gt%3],{roughness:.9,flatShading:!0}),Xt,Wt,Kt)}let It=c($e(64,64,gt=>{gt.fillStyle="#f0ead9",gt.fillRect(0,0,64,64);for(let q=0;q<26;q++){gt.fillStyle=["#2f62b5","#c23a3a","#2f9c77"][q%3];let jt=q*2.4,Xt=6+q;gt.fillRect(29+Math.cos(jt)*Xt,29+Math.sin(jt)*Xt,6,6)}}));f(5.5,5.5,1.4,It,W,Y+.7,V[1])}let X={};{let ot=c($e(512,128,(mt,It,gt)=>{mt.fillStyle="#efe6e6",mt.fillRect(0,0,It,gt);for(let q=0;q<15;q++){let jt=18+q*34,Xt=26+q%3*36;if(mt.fillStyle=["#eba9b8","#cfe3dc","#f0d9b5"][q%3],q%3){mt.beginPath();for(let Kt=0;Kt<10;Kt++){let Wt=Kt*Math.PI/5,ht=Kt%2?4:9;mt.lineTo(jt+Math.sin(Wt)*ht,Xt-Math.cos(Wt)*ht)}mt.fill()}else mt.beginPath(),mt.moveTo(jt,Xt-12),mt.quadraticCurveTo(jt+4,Xt+2,jt+15,Xt+10),mt.lineTo(jt-15,Xt+10),mt.quadraticCurveTo(jt-4,Xt+2,jt,Xt-12),mt.fill()}}));m(qe.blind,R,1,ot,A);let{y:W,z:V,r:P}=qe.clock,Y=a(13214285,{roughness:.3,metalness:.5}),Q=c($e(256,256,mt=>{for(let It=0;It<16;It++)mt.fillStyle=It%2?"#e3bcc0":"#f4efee",mt.fillRect(It*16,0,16,256);mt.fillStyle="#a8843a",mt.font="600 26px system-ui, sans-serif",mt.textAlign="center",mt.textBaseline="middle";for(let It=1;It<=12;It++)mt.fillText(It,128+Math.sin(It*Math.PI/6)*100,128-Math.cos(It*Math.PI/6)*100)}));u(new Oi(P-.6,48).rotateY(Math.PI/2),Q,b+2.4,V,W).castShadow=!1,u(new Ue(P,P,1.8,48).rotateZ(Math.PI/2),Y,b+1.4,V,W),u(new cn(P,.9,10,56).rotateY(Math.PI/2),Y,b+2.4,V,W);for(let[mt,It]of[["h",8],["m",12.5]])X[mt]=u(new Ue(.35,.35,It,8).translate(0,It/2,0),Y,b+3,V,W);let it=qe.poster,st=c($e(192,264,(mt,It,gt)=>{mt.fillStyle="#efe3df",mt.fillRect(0,0,It,gt),mt.fillStyle="#8d8763",mt.fillRect(16,18,It-32,gt-36),mt.fillStyle="#241f1c";for(let q=0;q<150;q++)mt.beginPath(),mt.ellipse(22+o()*(It-44),24+o()*(gt-48),4+o()*4,3+o()*3,o()*3,0,7),mt.fill();mt.fillStyle="#e6b6cf",mt.font="700 27px system-ui, sans-serif",mt.textAlign="center",["MORE","AMOUR","AND","BISOUS","PLEASE"].forEach((q,jt)=>mt.fillText(q,It/2,68+jt*38))}));v("w",w,it.y,it.z,it.w,it.h,a(14857908,{roughness:.6}),st,2.5);for(let[mt,It]of qe.switches)h([mt,x-1.6,It,x-.4],101,109,S)}let k=new Ce;k.userData.tap=["lamp","panele_pn"],i.add(k);let L=new pe({color:15329510,roughness:.5,emissive:0});for(let[ot,W]of qe.tiles.cells){let{x:V,z:P,a:Y}=qe.tiles;h([V+ot*Y+.15,x-2.4,V+(ot+1)*Y-.15,x-.5],P+W*Y+.15,P+(W+1)*Y-.15,L,.4,k).castShadow=!1}h([qe.tiles.x+1,x-2.4,qe.tiles.x+7,x-.5],qe.tiles.z-4,qe.tiles.z,S);let{x:H,y:j,r:D,top:K,bottom:U}=qe.lamp,Z=new Ce,z=a(15132650,{roughness:.5,side:Ee,flatShading:!0}),J=a(11777209,{roughness:.5,side:Ee,flatShading:!0});{i.add(Z),Z.userData.tap=["room","pokoj_pn"];let ot=14,W=4,V=(Q,it)=>{let st=(Q+it%2/2)/ot*Math.PI*2;return[Math.cos(st)*D,U+(K-U)*it/W,Math.sin(st)*D]},P=[],Y=[];for(let Q=0;Q<W;Q++)for(let it=0;it<ot;it++){let st=Q%2;P.push(...V(it,Q),...V(it+st,Q+1),...V(it+1,Q)),Y.push(...V(it,Q+1),...V(it+1,Q+1),...V(it+1-st,Q))}for(let[Q,it]of[[P,z],[Y,J]]){let st=new Fe;st.setAttribute("position",new fe(Q,3)),st.computeVertexNormals(),u(st,it,H,0,j,Z)}f(4,4,7,S,H,e-7.5,j,Z).castShadow=!1,d([H,K-12,j],[H,e-5,j],.4,S,Z).castShadow=!1}let tt=new pe({color:16052974,roughness:.4,emissive:0}),ct=U+13;u(new Oe(4.5,20,14),tt,H,ct,j,Z).castShadow=!1;let _t={bulb:On(i,H,ct,j),on:!1,rgb:[255,255,255],power:0},dt={bulb:On(i,qe.tiles.x+28,qe.tiles.z+22,x-16),on:!1,rgb:[255,255,255],power:0},St=(ot,W,V,P,Y,Q)=>{Object.assign(ot,{on:P,rgb:Y,power:V*(.3+.7*Q)}),ot.bulb.set(P,Y,ot.power),W.emissive.setRGB(...Y.map(st=>st/255),me),W.emissiveIntensity=P?.4+.6*Q:0;let it=[_t,dt].reduce((st,mt)=>st+(mt.on?mt.power:0),0);T(it?n.eye("pokoj_pn",it*qe.lamp.adapt):1,Ti([_t,dt],.006),[s])};return{setTime(ot,W){X.m.rotation.x=-W*Math.PI/30,X.h.rotation.x=-(ot%12+W/60)*Math.PI/6},refreshShadows(){_t.bulb.refresh(),dt.bulb.refresh()},setCeiling(ot,W,V=1){St(_t,tt,qe.lamp.power,ot,W,V)},setTiles(ot,W,V=1){St(dt,L,qe.tiles.power,ot,W,V)}}}function hm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=77,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:u,box:h,cyl:f,rod:d,prism:p,picture:v,blind:m,pixelClock:g,starBase:y,paintWalls:T,respond:b}=Zn({root:i,mat:t,wallHeight:e,room:"pokoj_pd"}),[R,w,x,S]=Ke.room,G=a(15526630,{roughness:.5}),_=a(5592410,{roughness:.6}),A=a(3618362,{roughness:.6}),C=a(1579292,{roughness:.5}),E=a(11117723,{roughness:.35,metalness:.4}),F=a(13181995,{roughness:.8}),O=a(2377375,{roughness:.8});T(Ke.walls);let N={},X=new ti(new Uint8Array([214,212,207,255]),1,1);X.colorSpace=me,X.needsUpdate=!0;let k=(V,P)=>(N[V]={material:c(X,P)}).material,L=R+.8,H=L+Ke.depth;for(let[V,[P,Y]]of Ke.shelves.entries()){let Q=Ke.corner.h,it=(P+Y)/2;h([L,P,L+1.5,Y],2,Q-2,A);for(let mt of[P,Y-1.8])h([L,mt,H-1.5,mt+1.8],.3,Q-2,_);h([L,P-.4,H+.8,Y+.4],Q-2.5,Q,_);let st=[42,78,122,155];for(let mt of st)h([L,P+1,H-2,Y-1],mt-2,mt,_);h([H-2,P+.4,H,Y-.4],2,40,G),h([H,it-15,H+2.4,it+15],30,36,A),st.forEach((mt,It)=>{let gt=P+5;for(;gt<Y-8;){let q=V?2+o()*2:5+o()*7,jt=V?16+o()*8:5+o()*13;h([L+6,gt,L+(V?20:17+o()*9),gt+q],mt,mt+jt,a((V?[2303534,13059901,15328474,3112847,14197306,3495055]:[7303799,5016133,9067062,3895216,14251823,12172480])[Math.floor(o()*6)])),gt+=q+(V?.3:2+o()*6),V&&o()<.07*(It+1)&&(gt+=9)}})}let j,D=(V,P,Y,Q,it,st,mt)=>{let It=(P+Y)/2,gt=(it-Q)/st;for(let[q,jt]of[[P,It],[It,Y]])for(let Xt=0;Xt<st;Xt++)h([q+.3,mt,jt-.3,mt+1.8],Q+Xt*gt+.35,Q+(Xt+1)*gt-.35,G,0,V)},K=(V,P,Y)=>{let Q=new Ce;return Q.position.set(V,0,P),Q.rotation.y=Y,l.add(Q),Q};{let{y0:V,y1:P,h:Y}=Ke.chest,Q=(V+P)/2,it=(P-V)/2;h([L,V,H-2,P],.3,Y-2.5,A),h([L,V,H+.8,P],Y-2.5,Y,_);let st=K(H-2,Q,Math.PI/2);D(st,-it,it,2,Y-3,3,0);for(let gt of[-1,1])h([gt*4-3.4,1.8,gt*4+3.4,4],61,93,A,0,st);let mt=L+14,It=Ke.tv;h([mt-2,Q-It.w/2,mt+1.6,Q+It.w/2],Y+5,Y+5+It.h,C,1),h([mt-9,Q-22,mt+11,Q+22],Y,Y+1.2,C),h([mt-1.5,Q-5,mt+1,Q+5],Y+1,Y+6,C),h([mt+1.6,Q-It.w/2+3,mt+1.8,Q+It.w/2-3],Y+9,Y+2+It.h,a(723984,{roughness:.1})),j=g(H-9,Y,Q+2)}{let{x:V,y:P,d:Y,h:Q}=Ke.corner,it=R+.8,st=w+.8,mt=it+Y,It=[[it,st],[V,st],[V,st+Y],[mt,P],[it,P]];p(It,.3,Q-2.5,A),p(It.map(([lt,Et])=>[lt+(lt>it?.8:0),Et]),Q-2.5,Q,_);let gt=mt,q=P,jt=V,Xt=st+Y,Kt=Math.hypot(jt-gt,Xt-q),Wt=K((gt+jt)/2,(q+Xt)/2,Math.atan2(q-Xt,jt-gt));D(Wt,-Kt/2+.6,Kt/2-.6,2,Q-3,5,0);for(let lt of[-1,1])h([lt*4-3.4,1.8,lt*4+3.4,4],62,93,A,0,Wt);let ht=(lt,Et,I,M,rt,Pt)=>{let pt=new Xe(Et,rt-M,24,1),Lt=pt.attributes.position;for(let wt=0;wt<Lt.count;wt++)Lt.setZ(wt,Pt(Lt.getX(wt)+I));pt.computeVertexNormals();let Dt=u(pt,k(lt,{alphaTest:.5,roughness:.9}),I,(M+rt)/2,0,Wt);Dt.castShadow=!1,Dt.visible=!1,N[lt].mesh=Dt};ht("szalik",26,-Kt/2+21.5,104,194,()=>2.4),ht("koszulka",68,20,90,194,lt=>2.6+3*Math.max(0,Math.cos((lt-18)/30*Math.PI/2)))}{let{rect:[V,P,Y,Q],h:it}=Ke.desk;h([V,P,Y,Q],it-2.5,it,C,1);for(let ht of[V+14,Y-14])h([ht-3.5,P+2,ht+3.5,Q-2],.4,3.5,C),h([ht-4,P+22,ht+4,P+30],3,it-2,C);let st=V+76;h([st-31,P+14,st+31,P+17],it+5,it+38,C,.8),h([st-30,P+17,st+30,P+17.3],it+6.5,it+37,a(789777,{roughness:.12})),h([st-12,P+6,st+12,P+24],it,it+1,A),h([st-2.5,P+12,st+2.5,P+15],it+1,it+12,A);let mt=a(4869460,{roughness:.4,metalness:.25}),It=V+25,gt=P+15,q=it+2.4,jt=(ht,lt=.75)=>new pn({color:new re().setHSL(ht*.83,.9,.5).multiplyScalar(lt)});h([It-15,gt+1,It+15,gt+23],it,q,C,.8),h([It-17.7,gt,It+17.7,gt+25.9],q,q+2.2,mt,.7);for(let ht=0;ht<15;ht++){let lt=It-16+ht*2.15,Et=jt(ht/14);h([lt,gt+6.2,lt+2.1,gt+16.6],q+2.2,q+2.35,Et).castShadow=!1;for(let I=0;I<5;I++)h([lt+.25,gt+6.4+I*2.05,lt+1.85,gt+8+I*2.05],q+2.35,q+2.7,C);h([It-17+ht*2.27,gt+25.7,It-14.8+ht*2.27,gt+26.2],q+.3,q+1,jt(ht/14,1)).castShadow=!1}h([It-6,gt+17.8,It+5,gt+24.4],q+2.2,q+2.35,a(3685185,{roughness:.3}));let Xt=new Ce;Xt.position.set(It,q+2,gt+2.4),Xt.rotation.x=-.32,l.add(Xt);for(let[ht,lt,Et,I,M]of[[35.4,23,.8,0,mt],[34.6,20.6,.2,.45,a(1316895,{roughness:.12})]])u(new Pe(ht,lt,Et),M,0,12,I,Xt);h([st-25,P+30,st+18,P+44],it,it+2.4,a(2368810),.8);for(let ht=0;ht<4;ht++)for(let lt=0;lt<14;lt++)h([st-24+lt*2.95,P+31+ht*3.1,st-21.6+lt*2.95,P+33.5+ht*3.1],it+2.4,it+3,A);h([Y-28,P+27,Y-1,P+57],it,it+.4,F,0),h([Y-27.2,P+27.8,Y-1.8,P+56.2],it+.1,it+.6,a(2302246,{roughness:1})),u(new Oe(1,16,10).scale(3,1.8,5),A,Y-14,it+1.6,P+41);let Kt=V+6,Wt=P+8;d([Kt,it,Wt],[Kt,it+52,Wt],1,C),d([Kt,it+52,Wt],[Kt+6,it+78,Wt+12],1,C),d([Kt+6,it+78,Wt+12],[Kt+20,it+74,Wt+34],1.4,C)}{let{x:V,y:P}=Ke.chair,Y=a(1908001,{roughness:.4});y(V,P,C,A,32),h([V-26,P-26,V+26,P+22],42,52,Y,4);for(let it of[-1,1])h([V+it*31-3.5,P-14,V+it*31+3.5,P+12],64,67,C,1.2),d([V+it*26,47,P],[V+it*31,64,P],1.6,C);let Q=it=>new Ie([[-18,0],[18,0],[25,26],[25,46],[16,58],[15,78],[9,84],[-9,84],[-15,78],[-16,58],[-25,46],[-25,26]].map(([st,mt])=>new Ft(st*it,42+(mt-42)*it)));for(let[it,st,mt,It]of[[1,5,G,1.5],[.955,8,Y,0]]){let gt=u(new We(Q(it),{depth:st,bevelEnabled:!1}),mt,V,48,P+19+It);gt.rotation.x=.16}}{let{xs:V,z:P,w:Y,h:Q}=Ke.posters;V.forEach((it,st)=>v("s",w,it,P,Y,Q,G,k(`plakat_${st+1}`,{roughness:.6}),.2));for(let[it,st]of Ke.switches)h([it,w+.4,st,w+1.6],110,118,G)}{let[V,P,Y,Q]=Ke.sofa,it=a(10397101,{roughness:1}),st=7;for(let[It,gt]of[[P,P+st],[Q-st,Q]])h([V,It,Y-8,gt],1,60,it,3);h([V+5,P+st,Y-4,Q-st],3,43,it,3);let mt=(Q-P-2*st)/3;for(let It=0;It<3;It++)for(let[gt,q,jt]of[[43,60,0],[59,77,3]])h([Y-24+jt,P+st+It*mt,Y-5,P+st+(It+1)*mt],gt,q,it,4);h([Y-7,P+6,Y-1,Q-3],3,78,it,2),h([V+3.5,P+st+2,Y-22,Q-st-1],30,45,a(3816769,{roughness:1}),2.5)}{let{y:V,z:P,w:Y,h:Q}=Ke.graffiti;v("w",x,V,P,Y,Q,G,k("obraz",{roughness:.35}),.2)}{let V=c($e(256,256,gt=>{gt.fillStyle="#1c1c1f",gt.fillRect(0,0,256,256);for(let q=0;q<3e3;q++)gt.fillStyle=q%2?"rgba(70,70,76,.28)":"rgba(0,0,0,.3)",gt.fillRect(o()*256,o()*256,2,5)}),{roughness:1});f(Ke.rug.r,Ke.rug.r,2.6,V,Ke.rug.x,.4,Ke.rug.y);let{x:P,y:Y,a:Q,h:it}=Ke.table,st=Q/2,mt=1.1;h([P-st,Y-st,P+st,Y+st],it-2.5,it,a(2303533,{roughness:.35}));for(let gt of[-1,1]){for(let q of[-1,1])h([P+gt*(st-mt)-mt,Y+q*(st-mt)-mt,P+gt*(st-mt)+mt,Y+q*(st-mt)+mt],3,it-2,C);h([P-st,Y+gt*(st-mt)-mt,P+st,Y+gt*(st-mt)+mt],3,5,C),h([P+gt*(st-mt)-mt,Y-st,P+gt*(st-mt)+mt,Y+st],3,5,C)}let It=c($e(512,512,gt=>{gt.clearRect(0,0,512,512),gt.lineWidth=4;for(let q=0;q<150;q++){let jt=o()*6.283,Xt=jt+.5+o()*1.3,Kt=60+o()*185,Wt=40+o()*205;gt.strokeStyle=q%3?"#cbb8a6":"#efe8df",gt.beginPath(),gt.moveTo(256+Math.cos(jt)*Kt,256+Math.sin(jt)*Kt),gt.quadraticCurveTo(256+Math.cos((jt+Xt)/2)*235,256+Math.sin((jt+Xt)/2)*235,256+Math.cos(Xt)*Wt,256+Math.sin(Xt)*Wt),gt.stroke()}for(let q of[40,120,190,246])gt.beginPath(),gt.arc(256,256,q,0,7),gt.stroke()}),{alphaTest:.4,side:Ee});u(new Oi(21,48).rotateX(-Math.PI/2),It,P,it+.5,Y).castShadow=!1,u(new Ue(11.5,9.5,32,28,1,!0),a(2237223,{side:Ee}),Ke.basket.x,16.4,Ke.basket.y),m(Ke.blind,S,-1,a(4880299,{roughness:1}),E)}let U=new Ce;U.userData.tap=["lamp","pasek_pd"],i.add(U);let Z=new pe({color:15132392,roughness:.6,emissive:0});{let{x:V,y:P}=Ke.strip,Y=e-.4,Q=u(new Pe(1.6,Y,2.6),Z,V,Y/2+.2,P,U);Q.rotation.y=Math.PI/4,Q.castShadow=!1,u(new Pe(20,Y,20),_r,V-7,Y/2+.2,P-7,U).castShadow=!1}let z=Ke.lamp,J=new Ce;J.userData.tap=["room","pokoj_pd"],i.add(J);let tt=new pe({color:16052714,roughness:.4,emissive:0});{let V=a(10719352,{roughness:.4,metalness:.35}),P=[];P.push(f(8,8,3.5,V,z.x,e-4,z.y,J),d([z.x,z.z+34,z.y],[z.x,e-3,z.y],.5,E,J)),P.push(f(7.5,9,13,V,z.x,z.z+20,z.y,J));for(let Q=0;Q<4;Q++)P.push(u(new cn(8.6,.8,8,32).rotateX(Math.PI/2),V,z.x,z.z+22+Q*3,z.y,J));let Y=[[0,-16],[7,-14.5],[12.5,-10],[15.5,-3],[15.5,3],[12.5,10],[9.5,15],[8.5,21]].map(Q=>new Ft(...Q));P.push(u(new vs(new ys(Y).getPoints(36),40),new pe({color:15265778,transparent:!0,opacity:.28,roughness:.05,side:Ee,depthWrite:!1}),z.x,z.z,z.y,J));for(let Q=0;Q<26;Q++){let it=()=>{let It=o()*6.283,gt=o()*2-1,q=11*Math.sqrt(1-gt*gt);return[z.x+Math.cos(It)*q,z.z+gt*11,z.y+Math.sin(It)*q]},st=it(),mt=it();P.push(d(st,st.map((It,gt)=>It+(mt[gt]-It)*.45),.13,E,J))}P.push(u(new Oe(5,20,16),tt,z.x,z.z,z.y,J));for(let Q of P)Q.castShadow=!1}let ct={bulb:On(i,z.x,z.z,z.y),on:!1,rgb:[255,255,255],power:0},_t={bulb:On(i,Ke.strip.x-13,e/2,Ke.strip.y-13),on:!1,rgb:[255,255,255],power:0},dt=(V,P,Y,Q,it,st)=>{Object.assign(V,{on:Q,rgb:it,power:Y*(.3+.7*st)}),V.bulb.set(Q,it,V.power),P.emissive.setRGB(...it.map(mt=>mt/255),me),P.emissiveIntensity=Q?.4+.6*st:0,St()},St=()=>{let V=[ct,_t].reduce((P,Y)=>P+(Y.on?Y.power:0),0);b(V?n.eye("pokoj_pd",V*z.adapt):1,Ti([ct,_t],.004),[s])},ot=null,W=V=>{ot?.image.height!==V?.length&&(ot?.dispose(),ot=V&&new ti(new Uint8Array(V.length*4),1,V.length),ot&&(ot.colorSpace=me,ot.magFilter=ot.minFilter=dn),!Z.emissiveMap!=!ot&&(Z.needsUpdate=!0),Z.emissiveMap=ot),Z.color.set(V?2763308:15132392),V&&(V.forEach((P,Y)=>ot.image.data.set([...P,255],Y*4)),ot.needsUpdate=!0)};return{setTime:j,setPicture(V,P){let{material:Y,mesh:Q}=N[V];Y.map=Y.emissiveMap=P,Q&&(Q.visible=!0)},refreshShadows(){ct.bulb.refresh(),_t.bulb.refresh()},setCeiling(V,P,Y=1){dt(ct,tt,z.power,V,P,Y)},adapt:St,setStrip(V,P,Y=1){W(null),dt(_t,Z,Ke.strip.power,V,P,Y)},setLeds(V){_t.on||dt(_t,Z,Ke.strip.power,!0,[255,255,255],1),W(V),Z.emissive.set(16777215),Z.emissiveIntensity=1;let P=[0,1,2].map(Q=>V.reduce((it,st)=>it+st[Q],0)/V.length),Y=Math.max(...P);_t.rgb=Y?P.map(Q=>Q*255/Y):[0,0,0],_t.power=Ke.strip.power*Math.min(1,Y/128),_t.bulb.tint(_t.rgb,_t.power),St()}}}function um({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=53,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,tub:u,box:h,cyl:f,rod:d,paintWalls:p,respond:v,isLamp:m}=Zn({root:i,mat:t,wallHeight:e,room:"lazienka"}),[g,y,T,b]=Ln.room,R=l(16118767,{roughness:.2}),w=l(15855596,{roughness:.3}),x=l(13027789,{roughness:.25,metalness:.3}),S=l(13672524,{roughness:.3,metalness:.25}),G=l(1842206,{roughness:.5}),_=l(13673062,{roughness:.6}),A=({base:D,joint:K,vein:U,waves:Z})=>{let z=a($e(1080,1620,(J,tt,ct)=>{let _t=tt/2,dt=ct/9;for(let St=0;St<2;St++)for(let ot=0;ot<9;ot++){let W=St*_t,V=ot*dt;J.save(),J.beginPath(),J.rect(W,V,_t,dt),J.clip(),J.fillStyle=D,J.fillRect(W,V,_t,dt);for(let P=0;P<10;P++){J.save(),J.translate(W+o()*_t,V+o()*dt),J.scale(_t*(.1+o()*.2),dt*(.2+o()*.4));let Y=J.createRadialGradient(0,0,0,0,0,1),Q=o()<.5?"60,50,46":"255,250,244";Y.addColorStop(0,`rgba(${Q},.05)`),Y.addColorStop(1,`rgba(${Q},0)`),J.fillStyle=Y,J.fillRect(-1,-1,2,2),J.restore()}for(let P=0;P<U.n;P++){let Y=W+o()*_t,Q=V+o()*dt;J.strokeStyle=P%5?U.color:U.warm,J.lineWidth=.8+o()*1.6,J.beginPath(),J.moveTo(Y,Q);for(let it=0;it<7;it++)Y+=8+o()*22,Q+=o()*44-20,J.lineTo(Y,Q);J.stroke()}if(Z)for(let P=0;P<8;P++){let Y=W+o()*_t,Q=V+dt*(.3+o()*.6);J.strokeStyle="rgba(120,112,106,.2)",J.lineWidth=4,J.beginPath(),J.moveTo(Y-34,Q+34),J.lineTo(Y,Q),J.lineTo(Y+34,Q+34),J.stroke()}J.restore()}J.fillStyle=K;for(let St=0;St<=9;St++)J.fillRect(0,St*dt-1.5,tt,3);for(let St=0;St<=2;St++)J.fillRect(St*_t-1.5,0,3,ct)}),{roughness:.35,side:Ee});return z.map.wrapS=z.map.wrapT=Tn,z.userData={w:180,h:270},z},C={base:"#dedad5",joint:"#8d857d",vein:{n:2,color:"rgba(255,255,255,.5)",warm:"rgba(170,160,150,.35)"}},E=A(C),F=A({...C,waves:!0}),O=A({base:"#635957",joint:"#3d3634",vein:{n:7,color:"rgba(214,206,202,.42)",warm:"rgba(196,142,104,.55)"}});p(Ln.walls.map(D=>({...D,tile:D.dark?O:D.n==="w"?F:E})));let N=l(9069895,{roughness:.25}),X=Ln.band;for(let{n:D,at:K,span:[U,Z],open:z}of Ln.walls)for(let[J,tt]of z&&!z[3]?[[U,z[0]-6],[z[1]+6,Z]]:[[U,Z]]){let ct=D==="s"||D==="e"?[K+.3,K+.9]:[K-.9,K-.3];h(D==="s"||D==="n"?[J,ct[0],tt,ct[1]]:[ct[0],J,ct[1],tt],X,X+2,N).castShadow=!1}let k=(D,K,U)=>{let Z=h(D,K,U,E),{position:z,uv:J,normal:tt}=Z.geometry.attributes;for(let ct=0;ct<z.count;ct++)J.setXY(ct,((Math.abs(tt.getX(ct))>.5?z.getZ(ct):z.getX(ct))+30)/180,(Math.abs(tt.getY(ct))>.5?z.getZ(ct)+14:z.getY(ct)+(U-K)/2)/270);return Z};{let{rect:[D,K,U,Z],h:z}=Ln.bath,J=[D,K,U,Z];k([D,Z-3,T-.5,Z-.8],.3,z-3.4),k([U,K,T-.5,Z-3],.3,z-2),u(J,6,z,17,6,9,R),f(3,3,.8,x,U-34,17,(K+Z)/2);let tt=c(new Ue(3.4,3.4,1,24).rotateZ(Math.PI/2),x,D+6.4,z-11,(K+Z)/2);tt.castShadow=!1;let{x:ct,shower:_t,z:dt}=Ln.mixer;h([ct-14,y+3,ct+14,y+8],dt-2.5,dt+2.5,S,.8);for(let ot of[-1,1])h([ct+ot*9-3,y+.5,ct+ot*9+3,y+4],dt-3,dt+3,S);h([ct-2,y+7,ct+2,y+19],dt-4.6,dt-2.6,S),h([_t-2,y+.5,_t+2,y+5],dt+4,dt+9,S),d([_t,dt-2,y+6],[_t,dt+20,y+9],1.1,S),h([_t-3,y+7,_t+3,y+11],dt+18,dt+27,S,1);let St=[[_t,dt-2,y+6],[_t-3,dt-26,y+14],[_t+2,z-34,y+26],[_t+15,z-33,y+28],[ct-4,dt-28,y+13],[ct-3,dt-3,y+6]];c(new Xn(new xi(St.map(ot=>new nt(...ot))),48,.7,8),S)}{let{rect:[D,K,U,Z],bottom:z,top:J}=Ln.vanity,tt=(K+Z)/2,ct=a($e(256,256,W=>{W.fillStyle="#8f8a84",W.fillRect(0,0,256,256);for(let V=0;V<400;V++)W.fillStyle=V%2?"rgba(200,195,188,.12)":"rgba(70,64,58,.12)",W.beginPath(),W.ellipse(o()*256,o()*256,3+o()*16,2+o()*9,o()*3,0,7),W.fill()}),{roughness:.7});h([D+2,K,U,Z],z,J-3,ct),h([D-.5,K-.5,U,Z+.5],J-3,J,ct);let _t=(z+J-3)/2;for(let[W,V]of[[z,_t-.4],[_t+.4,J-3.4]]){h([D,K+.3,D+2,Z-.3],W,V,w);let P=V-7;d([D-3,P,tt-13],[D-3,P,tt+13],.7,x);for(let Y of[-12,12])h([D-3,tt+Y-1,D,tt+Y+1],P-.7,P+.7,x)}u([D+4,tt-25,D+38,tt+25],J,J+14,J+3,1.6,9,R),f(3,3,1,x,D+22,J+3,tt),h([U-7,tt-2.2,U-2.6,tt+2.2],J,J+29,S,.4),h([U-20,tt-2,U-3,tt+2],J+21,J+23.4,S,.4),h([U-9,tt-2,U-3,tt+2],J+29.6,J+31,S,.4);let dt=Z-9,St=U-14;f(4,4,12,l(12163682,{roughness:.2,transparent:!0,opacity:.85}),St,J,dt),f(1.4,2.2,3,S,St,J+12,dt),d([St,J+14,dt],[St,J+19,dt],.6,S),d([St,J+19,dt],[St-6,J+19,dt],.6,S);let ot=Ln.mirror;h([T-3,ot.y-ot.w/2,T-.5,ot.y+ot.w/2],ot.z-ot.h/2,ot.z+ot.h/2,x),h([T-3.3,ot.y-ot.w/2+.4,T-3,ot.y+ot.w/2-.4],ot.z-ot.h/2+.4,ot.z+ot.h/2-.4,l(11977416,{roughness:.08}));for(let[W,V]of Ln.switches)h([T-1.6,W,T-.4,V],101,109,w)}{let{rect:[D,K,U,Z],h:z}=Ln.cistern,{y:J,len:tt,width:ct,top:_t}=Ln.toilet;k([D,K,U,Z],.3,z);for(let P of[K,Z])h([U-.5,P-.5,U+.4,P+.5],.3,z,N);h([U-.5,K,U+.4,Z],z-.6,z+.3,N),h([U,J-12,U+1,J+12],85,101,w,.4),h([U+1,J-8,U+1.4,J+4],91,95,R),h([U+1,J+4.6,U+1.4,J+8.6],91,95,R);let dt=tt*.42,St=P=>{let Y=new Ie;return Y.moveTo(0,-ct*.46*P),Y.lineTo(dt*P,-ct/2*P),Y.absellipse(dt*P,0,(tt-dt)*P,ct/2*P,-Math.PI/2,Math.PI/2),Y.lineTo(0,ct*.46*P),Y.closePath(),Y},ot=(P,Y,Q,it)=>c(new We(St(P),{depth:Q-Y,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2),it,U+.6,Q,J);for(let P=0;P<10;P++){let Y=P/9;ot(.55+.43*Math.sin(Y*Math.PI/2),9+Y*27,12.2+Y*27,R)}ot(1,_t-3.4,_t-1.8,w),ot(1.01,_t-1.4,_t+.6,w),f(5.5,5.5,7,l(11022922,{roughness:.3}),D+11,z+.3,J+4),f(5.8,5.8,1.2,S,D+11,z+7.3,J+4);let{x:W,y:V}=Ln.paper;d([W,1,V],[W,66,V],.5,S),c(new cn(8,.5,8,28).rotateX(Math.PI/2),S,W,1.4,V),c(new cn(6.6,.4,8,28).rotateX(Math.PI/2),S,W,32,V),f(5.4,5.4,10,w,W,2,V),c(new Ue(5.4,5.4,10,28).rotateX(Math.PI/2),w,W+4,56,V)}{let{rect:[D,K,U,Z],h:z}=Ln.rack;for(let V of[D,U-2.4])for(let P of[K,Z-2.4])h([V,P,V+2.4,P+2.4],.3,z,_);for(let V of[14,46,z-2]){for(let P of[K+.4,Z-2])h([D,P,U,P+1.6],V-2.6,V,_);for(let P=0;P<6;P++)h([D+1+P*5.2,K,D+4.4+P*5.2,Z],V,V+1.4,_)}h([D+4,K+5,U-4,Z-5],15.4,34,w,1);let J=(D+U)/2,tt=(K+Z)/2,ct=[];f(6.5,5,11,G,J,z-.6,tt);for(let V=0;V<70;V++){let P=o()*6.283,Y=5+o()*17,Q=30+o()*26,it=(st,mt)=>new nt(Math.max(g+2-J,Math.cos(P)*Y*st),mt*Q,Math.sin(P)*Y*st);ct.push(new Xn(new xi([it(.12,0),it(.3,.55),it(1,1-Y/90)]),6,.32,4))}c(rs(ct),l(5929541,{roughness:.9}),J,z+9,tt);let[_t,dt,St,ot]=Ln.rug,W=l(1918807,{roughness:1});h(Ln.rug,.4,1.8,W,.5);for(let V=dt+2.6;V<ot-1;V+=4.2)h([_t+1,V-1.7,St-1,V+1.7],1,3,W,.95)}{let{rect:[D,K,U,Z],h:z,glass:J,column:tt}=Ln.shower;u([D,K,U,Z],.3,z,2.4,4,3,R),f(5,5,.6,x,D+45,2.4,K+45);let ct=l(12572378,{transparent:!0,opacity:.2,roughness:.05,depthWrite:!1});for(let ot of[[U-2.4,K+2,U-1.8,Z-2],[D+2,K+1.8,U-2,K+2.4]])h(ot,z+1,J,ct).castShadow=!1;for(let[ot,W]of[[U-2,Z-2],[D+1.4,K+2],[U-2,K+2]])h([ot-1.3,W-1.3,ot+1.3,W+1.3],z,J,x);let _t=(D+U)/2,dt=(K+Z)/2;h([_t-.5,K+1.5,_t+.5,K+2.7],z+1,J,x),h([U-2.7,dt-.5,U-1.5,dt+.5],z+1,J,x);for(let ot of[0,1])h(ot?[U-3,K+1,U-1,Z]:[D,K+1,U-1,K+3],z,z+1.6,x);c(new Oe(1.8,16,12),x,U-.6,105,K+14),c(new Oe(1.8,16,12),x,U-14,105,K+.4);let St=b-6;d([tt,100,St],[tt,212,St],1.1,x),h([tt-14,St-2.2,tt+14,St+2.2],98,102.4,x,1.6);for(let ot of[-8,8])d([tt+ot,100,St],[tt+ot,100,b-.5],1.6,x);c(new Xn(new xi([[tt,211,St],[tt,219,St-5],[tt,220,St-22],[tt,217,St-33],[tt,207,St-36]].map(ot=>new nt(...ot))),24,1.1,10),x),f(12,12.5,1.4,x,tt,205,St-36),d([tt,190,St],[tt,190,b-.5],1,x),d([tt-2,124,St-3],[tt+3,130,St-12],1.2,x),c(new Ue(5,4.4,2,24).rotateX(1),x,tt+3,129,St-14)}{let K=g-4,U=l(5583420,{roughness:.7}),Z=l(5008198,{roughness:.8});f(5.5,4.6,10,G,K,163,366);for(let z=0;z<6;z++){let J=z*1.05,tt=7+z%3*3;c(new Oe(1,14,10).scale(6.5,.7,3.6),z%2?U:Z,K+Math.cos(J)*4,177+tt,366+Math.sin(J)*tt).rotation.set(0,-J,.6),d([K,172,366],[K+Math.cos(J)*3,176+tt,366+Math.sin(J)*(tt-2)],.35,Z)}f(5.2,5.2,11,w,K,163,342);for(let z=0;z<9;z++)c(new lr(2.4,1),z%3?R:Z,K+Math.cos(z*2.4)*3.6,163+12.5+z%2*1.5,342+Math.sin(z*2.4)*3.6);for(let z of[323,402]){f(3.8,3.4,6,w,K,163,z);for(let J=0;J<9;J++)d([K,168,z],[K+Math.cos(J*.7)*2.6,176+J%3*2,z+Math.sin(J*.7)*2.6],.5,J%3?l(9404334):Z)}}let L=new pe({color:16118508,roughness:.4,emissive:0});for(let[D,K]of Ln.pendants){let U=[],Z=[[4,0],[11,-17],[7.5,-25]];for(let tt=0;tt<12;tt++){let ct=tt/12*6.283,_t=([dt,St])=>new nt(Math.cos(ct)*dt,St,Math.sin(ct)*dt);for(let dt=0;dt<2;dt++)U.push(new Xn(new _s(_t(Z[dt]),_t(Z[dt+1])),1,.35,5))}for(let[tt,ct]of[Z[0],Z[2]])U.push(new cn(tt,.45,6,32).rotateX(Math.PI/2).translate(0,ct,0));let z=216,J=[c(rs(U),S,D,z,K),f(3,3,9,S,D,z-8,K),d([D,z,K],[D,e-4,K],.5,G),f(6,6,3,G,D,e-4.5,K),c(new Oe(4,20,16),L,D,z-14,K)];m(...J)}let H=Ln.lamp,j=On(i,H.x,H.z,H.y);return{refreshShadows:j.refresh,setCeiling(D,K,U=1){let Z=H.power*(.3+.7*U);j.set(D,K,Z),L.emissive.setRGB(...K.map(z=>z/255),me),L.emissiveIntensity=D?.4+.6*U:0,v(D?n.eye("lazienka",Z*H.adapt):1,Ti([{on:D,rgb:K,power:Z}],.005),[s])}}}function fm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=87,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,box:u,cyl:h,rod:f,paintWalls:d,respond:p,isLamp:v}=Zn({root:i,mat:t,wallHeight:e,room:"wiatrolap"}),[m,,g,y]=ni.room,T=l(3421755,{roughness:.6}),b=l(14931656,{roughness:.85}),R=l(13870438,{roughness:.6}),w=l(1710620,{roughness:.6});d(ni.walls);{let{rect:[_,A,C,E],h:F,split:O}=ni.cabinet,{y1:N,h:X,panel:k,rail:[L,H]}=ni.bench;u([_,A,C-2,E-3],.3,F-2,T);for(let D of[.3,O,F-2.2])u([_,A-.4,C+.4,E-2.4],D,D+2.2,R);u([C-2,A+.4,C,E-3],O+2.6,F-2.6,T),u([C-2,A+.4,C,E-3],2.8,O-.4,T),u([C,A+9,C+.4,E-11],16,O-19,l(11124939,{roughness:.08}));for(let[D,K]of[[X,80],[80,114],[114,146],[146,O],[O,F]])u([_+.5,E-3.4,C-.8,E],D+.2,K-.2,b,1.5);let j=(E+N)/2;u([_,E,C-2,N],.3,X-6,T),u([_,E,C,N+.4],X-6,X-4.4,R),u([_,E,C,N+.4],.3,1.8,R);for(let[D,K]of[[E,j],[j,N]]){u([C-2,D+.3,C,K-.3],2.2,X-6.4,T),u([_,D+.15,C+.4,K-.15],X-4.4,X,b,1.6);for(let[U,Z]of[[X,86],[86,124],[124,L],[H,k]])u([_,D+.15,_+4,K-.15],U+.2,Z-.2,b,1.7)}u([_,E,_+3,N],L,H,R).userData.keep=!0;for(let D=0;D<6;D++){let K=E+9+D*(N-E-18)/5,U=_+3;u([U,K-.8,U+.6,K+.8],L+4,H-3,w),f([U,H-4,K],[U+4.5,H-1,K],.5,w),f([U,L+6,K],[U+3.5,L+7.5,K],.5,w),c(new Oe(.9,10,8),w,U+4.5,H-1,K)}}{let{x:_,y:A}=ni.vase,C=[],E=[14865076,12160872];c(new vs([[0,0],[6.5,0],[8,8],[7.4,20],[5.6,31],[6.2,34]].map(O=>new Ft(...O)),8),l(15855595,{roughness:.4,flatShading:!0,side:Ee}),_,.3,A);let F=[[],[]];for(let O=0;O<11;O++){let N=O*2.4,X=5+O%4*2.6,k=92-O%5*7,L=new nt(Math.max(-11,Math.cos(N)*X),k,Math.sin(N)*X),H=new nt(0,28,0);C.push(new Xn(new _s(H,L),1,.3,5));for(let j=0;j<26;j++){let D=.52+.5*j/26,K=H.clone().lerp(L,D),U=j*2.4,Z=4.6*Math.sin(Math.PI*Math.min(1,(D-.46)/.62))+.8;F[O%3?0:1].push(new Xn(new _s(K,K.clone().add(new nt(Math.cos(U)*Z,7,Math.sin(U)*Z))),1,.55,4))}}c(rs(C),l(13085548),_,0,A),F.forEach((O,N)=>c(rs(O),l(E[N],{roughness:1}),_,0,A))}{let _=a($e(512,280,(N,X,k)=>{N.fillStyle="#b9a67a",N.fillRect(0,0,X,k),N.strokeStyle="#ddd2ba",N.lineCap="round";for(let L=0;L<26;L++){N.save(),N.translate(L%7*82+Math.floor(L/7)%2*40,Math.floor(L/7)*82+30),N.rotate(o()*6.283),N.lineWidth=4,N.beginPath(),N.moveTo(-46,0),N.quadraticCurveTo(0,-8,46,0),N.stroke(),N.lineWidth=6;for(let H=-4;H<5;H++)for(let j of[-1,1]){let D=26-Math.abs(H)*3.4;N.beginPath(),N.moveTo(H*10,-3),N.lineTo(H*10+12,j*D-3),N.stroke()}N.restore()}}),{roughness:1}),A=([N,X,k,L],H,j)=>{let D=c(new Xe(k-N,L-X).rotateX(-Math.PI/2),j,(N+k)/2,H,(X+L)/2);D.castShadow=!1};u(ni.mats.leaves,.4,1.2,l(12166778,{roughness:1})),A(ni.mats.leaves,1.3,_),u(ni.mats.entrance,.4,1.2,l(2105636,{roughness:1}));let[C,E,F,O]=ni.mats.entrance;u([C+3,E+3,F-3,O-3],1,1.6,l(2895153,{roughness:1}))}for(let[_,[A,C]]of ni.charms.entries())f([A,C+6,y-1.4],[A,C+22,y-1.4],.3,l(_?3108755:12169892)),c(new Ue(6,6,1.4,_?9:28).rotateX(Math.PI/2),_?l(4166589,{roughness:.3}):l(14011318,{roughness:.3}),A,C,y-1.4),c(new Ue(3.6,3.6,.6,28).rotateX(Math.PI/2),_?l(10474214,{roughness:.3}):l(10850146),A,C,y-2.3);u([ni.switches[0],y-1.6,ni.switches[1],y-.4],101,109,w),u([675,y-1.6,683,y-.4],26,34,w);{let{y0:_,y1:A,z:C}=ni.keys;u([g-1.6,_,g-.4,A],C,C+3,w);for(let E=_+3;E<A;E+=5)f([g-1.4,C,E],[g-3.4,C-2,E],.4,w)}let x=ni.plafon,S=new pe({color:16052974,roughness:.4,transparent:!0,opacity:.4,emissive:0});v(h(x.r,x.r-2,6,S,x.x,e-7,x.y),c(new cn(x.r,.9,10,64).rotateX(Math.PI/2),l(16052974,{roughness:.4}),x.x,e-1,x.y));let G=On(i,x.x,e-12,x.y);return{refreshShadows:G.refresh,setCeiling(_,A,C=1){let E=x.power*(.3+.7*C);G.set(_,A,E),S.emissive.setRGB(...A.map(F=>F/255),me),S.emissiveIntensity=_?.5+.5*C:0,S.opacity=_?.75:.4,p(_?n.eye("wiatrolap",E*x.adapt):1,Ti([{on:_,rgb:A,power:E}],.005),[s])}}}function dm({root:i,mat:t,wallHeight:e,floor:n,ambient:s}){let{mat:r,add:o,box:l,cyl:a,rod:c,paintWalls:u,respond:h,isLamp:f}=Zn({root:i,mat:t,wallHeight:e,room:"garderoba"}),d=r(15328993,{roughness:.85}),p=r(4396863,{roughness:.12,metalness:.15}),v=r(12172480,{roughness:.3,metalness:.4}),m=r(13617859,{roughness:.8});u(Ia.walls);{let{rect:[b,R,w,x],h:S}=Ia.facing,G=(R+x)/2;l([b,R,w-6,x],.3,7,m),l([b,R,w-2,x],7,S,d),l([w-1.8,R+.2,w,G-.2],7.4,S-.2,d),l([w-1.8,G+.2,w-.4,x-.2],7.4,S-.2,v),l([w-.4,G+.5,w,x-.5],7.8,S-.6,r(11124939,{roughness:.08})),l([w+1.6,G-5,w+2.8,G-3.6],78,146,v);for(let _ of[82,142])c([w,_,G-4.3],[w+2,_,G-4.3],.5,v)}{let{rect:[b,R,w,x],h:S}=Ia.left,G=(b+w)/2;l([b,R+6,w,x],.3,7,m),l([b,R+2,w,x],7,S,d);for(let[_,A]of[[b,b+1.8],[w-1.8,w]])l([_,R,A,R+2],7,S,d);for(let[_,A]of[[b+2,G-.2],[G+.2,w-2]])l([_,R+.2,A,R+2],7.4,S-.2,p)}let g=Ia.lamp,y=new pe({color:16184302,roughness:.4,emissive:0,side:Ee});f(a(5,5,3,d,g.x,e-4,g.y),c([g.x,g.z+24,g.y],[g.x,e-4,g.y],.3,v),o(new vs([[2.2,24],[3.6,23],[6.4,16],[8.4,8],[9,2],[8.4,0]].map(b=>new Ft(...b)),40),y,g.x,g.z,g.y));let T=On(i,g.x,g.z+2,g.y);return{refreshShadows:T.refresh,setCeiling(b,R,w=1){let x=g.power*(.3+.7*w);T.set(b,R,x),y.emissive.setRGB(...R.map(S=>S/255),me),y.emissiveIntensity=b?.5+.5*w:0,h(b?s.eye("garderoba",x*g.adapt):1,Ti([{on:b,rgb:R,power:x}],.005),[n])}}}function pm(i,[t,e,n],s=[]){let r={uLampInv:{value:new Le},uLampAt:{value:new nt(t,n,e)},uLampColor:{value:new re(0,0,0)}},o=c=>Number(c).toFixed(2),l=s.map(([c,u,h,f,d])=>`shade *= lampGap(vLampP, vec4(${o(c)}, ${o(u)}, ${o(h)}, ${o(f)}), ${o(d)});`).join(`
`);return{patch:c=>{let u=c.onBeforeCompile,h=c.customProgramCacheKey();c.onBeforeCompile=(f,d)=>{u.call(c,f,d),i.updateWorldMatrix(!0,!1),r.uLampInv.value.copy(i.matrixWorld).invert(),Object.assign(f.uniforms,r),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uLampInv; varying vec3 vLampP;`).replace("#include <project_vertex>",`#include <project_vertex>
vLampP = (uLampInv * modelMatrix * vec4(transformed, 1.0)).xyz;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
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
            ${l}
            float facing = max(dot(mat3(uLampInv) * inverseTransformDirection(normal, viewMatrix), toLamp / far), 0.0);
            totalEmissiveRadiance += diffuseColor.rgb * uLampColor * (0.16 + shade * facing * pow(130.0 / max(far, 40.0), 0.6));
          }`)},c.customProgramCacheKey=()=>h+"|lamp"+l,c.needsUpdate=!0},set(c,u,h){r.uLampColor.value.setRGB(...u.map(f=>f/255),me).multiplyScalar(c?h:0)}}}function mm({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,box:r,cyl:o,paintWalls:l,materials:a,isLamp:c}=Zn({root:i,mat:t,wallHeight:e,room:"spizarnia"}),u=s(9409947,{roughness:.45,metalness:.35}),h=s(13216636,{roughness:.9}),f=s(1908257),d=[];l(gh.walls);for(let{rect:[T,b,R,w],h:x,shelves:S,side:G}of gh.racks){let C=(...E)=>{r(...E).userData.stands=G};for(let[E,F]of[[T,1],[R,-1]])for(let[O,N]of[[b,1],[w,-1]]){let X=(z,J,tt)=>J>0?[z,z+tt]:[z-tt,z],[k,L]=X(E,F,3.5),[H,j]=X(O,N,.35),[D,K]=X(E,F,.35),[U,Z]=X(O,N,3.5);C([k,H,L,j],1,x,u),C([D,U,K,Z],1,x,u),C([k,U,L,Z],.3,1,f)}for(let E=0;E<S;E++){let F=12+(x-13.2)*E/(S-1);for(let O of[b+.4,w-1.2])C([T+.4,O,R-.4,O+.8],F-4,F,u);for(let O of[T+.4,R-1.2])C([O,b+.4,O+.8,w-.4],F-4,F,u);C([T+1.3,b+1.3,R-1.3,w-1.3],F-1,F+.2,h),d.push([T,b,R,w,F])}}let{x:p,y:v,power:m}=gh.lamp,g=pm(i,[p,v,e-6],d);for(let T of[...a(),n])g.patch(T);let y=new pe({color:16052974,roughness:.4,emissive:0});return c(o(5.5,5.5,1.6,y,p,e-2,v),o(4,4,.6,y,p,e-2.5,v)),{setCeiling(T,b,R=1){g.set(T,b,m*(.3+.7*R)),y.emissive.setRGB(...b.map(w=>w/255),me),y.emissiveIntensity=T?1:0}}}function gm(i,t,e){let n=t.length,s={uSoftInv:{value:new Le},uSoftOn:{value:!1},uSoftAt:{value:t.map(({at:[r,o,l],reach:a})=>new tn(r,l,o,a))},uSoftColor:{value:t.map(()=>new nt)}};return{patch(r){let o=r.onBeforeCompile,l=r.customProgramCacheKey();r.onBeforeCompile=(a,c)=>{o.call(r,a,c),i.updateWorldMatrix(!0,!1),s.uSoftInv.value.copy(i.matrixWorld).invert(),Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
            }`)},r.customProgramCacheKey=()=>l+"|soft"+n,r.needsUpdate=!0},set(r,o){o.forEach((l,a)=>s.uSoftColor.value[r+a].set(...l)),s.uSoftOn.value=s.uSoftColor.value.some(l=>l.lengthSq()>0)}}}var bb=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);function _f(i,t,e,n,s){return Array.from({length:t},(r,o)=>{let l=e+(n-e)*(o+.5)/t,a=[0,0,0];for(let u=0;u<i.length;u++){let h=Math.exp(-((((u+.5)/i.length-l)/s)**2));for(let f=0;f<3;f++)a[f]+=h*bb(i[u][f])}let c=1/(s*Math.sqrt(Math.PI)*i.length);return a.map(u=>Math.min(1,u*c))})}var xf=48;function bh(i,t,{from:e=0,to:n=1,spread:s=.09,tint:r=16777215,strength:o=1}){let l=new ti(new Uint8Array(xf*4),1,xf),a=64,c=new Uint8Array(a*4);for(let f=0;f<a;f++)c.fill(255*Math.min(1,t((f+.5)/a)),f*4,f*4+4);let u=new ti(c,a,1);for(let f of[l,u])f.magFilter=f.minFilter=dn,f.needsUpdate=!0;let h=new ze(i,new pn({map:l,alphaMap:u,transparent:!0,blending:Qi,depthWrite:!1,toneMapped:!1,side:Ee,color:new re(r).multiplyScalar(o)}));return h.visible=!1,h.raycast=()=>{},{mesh:h,show(f){h.visible=!!f,f&&(_f(f,xf,e,n,s).forEach((d,p)=>l.image.data.set([...d.map(v=>v*255),255],p*4)),l.needsUpdate=!0)}}}var Sb=[[/netflix/i,"NETFLIX",["#4a0508","#070303"],"#e50914"],[/prime ?video|amazonvideo|avod/i,"prime video",["#1a98ff","#04244a"],"#ffffff"],[/spotify/i,"Spotify",["#1ed760","#06270f"],"#ffffff"],[/youtube/i,"YouTube",["#ff2a2a","#3a0505"],"#ffffff"],[/disney/i,"Disney+",["#0f58c8","#050c2e"],"#ffffff"],[/hbo|wbd|\bmax\b/i,"HBO Max",["#5a2be0","#0b0620"],"#ffffff"],[/skyshowtime/i,"SkyShowtime",["#7a2fd0","#12062a"],"#ffffff"],[/canal/i,"CANAL+",["#3a3a3e","#060607"],"#ffffff"],[/redlabs|tvn|^player$/i,"Player",["#ff7a1a","#3a1002"],"#ffffff"],[/polsat/i,"Polsat Box Go",["#ffb020","#5a1c00"],"#ffffff"],[/tvp/i,"TVP VOD",["#d3203a","#2a0610"],"#ffffff"],[/apple/i,"Apple TV+",["#4b4b52","#0a0a0c"],"#ffffff"],[/playtv|^tv$|watch tv/i,"TV",["#2f8fd8","#0a2f1c"],"#ffffff"],[/hdmi/i,"",["#3c4c66","#0c1018"],"#ffffff"]];function Mb(i){let t=String(i||"").trim(),[,e,n,s]=Sb.find(([r])=>r.test(t))??[0,"",["#3b5f8a","#0c1424"],"#ffffff"];return{text:e||t.slice(0,18)||"TV",colors:n,ink:s}}function xm(i){if(!i||["off","standby","unavailable","unknown"].includes(i.state))return null;let t=i.attributes||{};return t.app_name||t.source||t.app_id||"TV"}function _m(i){let{text:t,colors:e,ink:n}=Mb(i),s=document.createElement("canvas");s.width=768,s.height=432;let r=s.getContext("2d"),o=r.createLinearGradient(0,0,500,432);o.addColorStop(0,e[0]),o.addColorStop(1,e[1]),r.fillStyle=o,r.fillRect(0,0,768,432);let l=r.createRadialGradient(170,40,0,170,40,460);l.addColorStop(0,"rgba(255,255,255,.22)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,768,432);let a=150;do r.font=`800 ${a-=6}px system-ui, sans-serif`;while(r.measureText(t).width>620);return r.fillStyle=n,r.textAlign="center",r.textBaseline="middle",r.fillText(t,384,216),s}var ym=i=>{let t=[0,1,2].map(n=>i.reduce((s,r)=>s+r[n],0)/i.length),e=Math.max(...t);return{rgb:e?t.map(n=>n*255/e):[0,0,0],level:Math.min(1,e/128)}};function vm({root:i,mat:t,wallHeight:e,ambient:n,floors:s}){let r=51,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,onWall:a,mat:c,textured:u,add:h,box:f,cyl:d,rod:p,prism:v,paintWalls:m,respond:g,materials:y}=Zn({root:i,mat:t,wallHeight:e,room:"salon"}),[T,b,R]=nn.room,w=c(15789802,{roughness:.3}),x=c(15525852,{roughness:.5}),S=c(1381914,{roughness:.45}),G=c(12172480,{roughness:.25,metalness:.45}),_=c(4934736,{roughness:1}),A=new pe({color:12574940,transparent:!0,opacity:.3,roughness:.05,depthWrite:!1}),C=(ht,lt,Et=i)=>{let I=new Ce;return I.userData.tap=[ht,lt],Et.add(I),I};m(nn.walls);let E=nn.cabinet,F=T+.8+E.d;{let ht=T+.8;f([ht,E.y0,F-2,E.y1],E.z0,E.h-1.8,w),f([ht,E.y0,F,E.y1],E.h-1.8,E.h,w);let lt=[[E.y1,E.y1],...[...E.splits].reverse(),[E.y0,E.y0]];for(let Et=0;Et<3;Et++){let[[I,M],[rt,Pt]]=[lt[Et],lt[Et+1]],pt=.35,Lt=E.z0,Dt=E.h-2.1,wt=new Ie([[-(I-pt),Dt],[-(M-pt),Lt],[-(Pt+pt),Lt],[-(rt+pt),Dt]].map(Mt=>new Ft(...Mt)));h(new We(wt,{depth:1.8,bevelEnabled:!1}).rotateY(Math.PI/2),w,F-1.9,0,0)}for(let Et of[ht+4,F-6])for(let I of[E.y0+5,(E.y0+E.y1)/2,E.y1-5])f([Et-1.2,I-1.2,Et+1.2,I+1.2],.3,E.z0,G);f([ht+6,nn.tv.y-42,ht+15,nn.tv.y+42],E.h,E.h+6,S,1);for(let Et of nn.speakers)f(Et,.3,41,S,.8)}let O=a(0,T);O.userData.tap=["tv","salon"];let N=nn.tv,X={y0:N.y-N.w/2,y1:N.y+N.w/2,z0:N.z-N.h/2,z1:N.z+N.h/2},k=c(658190,{roughness:.08}),L=new pn({toneMapped:!1});f([T+4,N.y-45,T+8,N.y+45],X.z0+12,X.z1-12,S,0,O),f([T+8,X.y0,T+11,X.y1],X.z0,X.z1,G,.6,O);let H=h(new Xe(N.w-1.6,N.h-3).rotateY(Math.PI/2),k,T+11.15,N.z+.7,N.y,O);H.castShadow=!1;let j={margin:78,w:72,h:60},D=N.w+2*j.margin,K=N.h+2*j.margin,U=new ti(new Uint8Array(j.w*j.h*4),j.w,j.h);U.magFilter=U.minFilter=dn,U.colorSpace=me;let Z=h(new Xe(D,K).rotateY(Math.PI/2),new pn({map:U,color:11854047,transparent:!0,blending:Qi,depthWrite:!1,toneMapped:!1}),T+.95,N.z,N.y,O);Z.castShadow=Z.receiveShadow=Z.visible=!1,Z.raycast=()=>{};let z=ht=>{let lt=U.image.data,Et=[0,0,0],I=0;for(let M=0;M<j.h;M++)for(let rt=0;rt<j.w;rt++){let Pt=(rt+.5)/j.w*D-j.margin,pt=(M+.5)/j.h*K-j.margin,Lt=Math.min(N.w,Math.max(0,Pt)),Dt=Math.min(N.h,Math.max(0,pt)),wt=Math.hypot(Pt-Lt,pt-Dt)/j.margin,Mt=ht(Lt/N.w,Dt/N.h),qt=Math.max(0,1-wt)**1.5;if(lt.set([Mt[0]*qt,Mt[1]*qt,Mt[2]*qt,255],(M*j.w+rt)*4),!wt){I++;for(let Gt=0;Gt<3;Gt++)Et[Gt]+=Mt[Gt]}}return U.needsUpdate=!0,ym([Et.map(M=>M/I)])},J=C("aquarium","salon",l),tt=nn.aquarium,ct=new pe({color:7313978,roughness:.8,emissive:8370234,emissiveIntensity:0}),_t=new pe({color:14673642,roughness:.5,emissive:15268863,emissiveIntensity:0}),dt=bh(new Xe(1,1).rotateY(Math.PI/2),ht=>Math.sin(Math.PI*ht)**2,{from:-.9,to:1.9,spread:.35,tint:10478312,strength:.75});{let[ht,lt,Et,I]=tt.rect,M=tt.h,rt=M+tt.tank;f([ht,lt,Et,I],.3,M-.4,w,0,J),f([ht+.5,lt+.5,Et-.5,I-.5],M,M+5,c(1710877,{roughness:1}),0,J),f([ht+.1,lt+.3,ht+.7,I-.3],M,rt-.4,S,0,J);let Pt=30,pt=13,Lt=new Ui(new la(1,0).scale(2.3,.5,2.3),ct,Pt*pt),Dt=new Le,wt=new Qn,Mt=new Di;for(let Ct=0;Ct<Pt;Ct++){let kt=ht+3+o()*20,Ht=lt+3.5+o()*(I-lt-7),$t=17+o()*13;for(let vt=0;vt<pt;vt++){Mt.set(o()*.8-.4,o()*6,o()*.8-.4);let zt=.7+o()*.6;Dt.compose(new nt(kt+o()*2,M+5+$t*(vt+1)/pt,Ht+o()*2),wt.setFromEuler(Mt),new nt(zt,zt,zt)),Lt.setMatrixAt(Ct*pt+vt,Dt),Lt.setColorAt(Ct*pt+vt,new re().setHSL(.21+o()*.08,.6,.35+o()*.3))}}Lt.castShadow=!1,Lt.receiveShadow=!0,J.add(Lt);let qt=f([ht,lt,Et,I],M,rt,A,0,J);qt.castShadow=!1;for(let Ct of[ht,Et])for(let kt of[lt,I])f([Ct-.25,kt-.25,Ct+.25,kt+.25],M,rt,c(9418676,{roughness:.2}),0,J);f([ht+9,lt+1,ht+21,I-1],rt+4.4,rt+6.6,S,.5,J);let Gt=f([ht+10,lt+2,ht+20,I-2],rt+4,rt+4.4,_t,0,J);Gt.castShadow=!1;for(let Ct of[lt+1.5,I-1.5])f([ht+9,Ct-.4,ht+21,Ct+.4],rt,rt+5,S,0,J);let et=a(0,T);dt.mesh.scale.set(1,72,100),dt.mesh.position.set(T+.95,rt+12,(lt+I)/2),et.add(dt.mesh)}{let{rod:[ht,lt],z:Et,panels:I}=nn.curtains,M=a(1,b),rt=b+11;p([ht,Et,rt],[lt,Et,rt],1.2,G,M);for(let pt of[ht,lt])h(new Oe(2.2,16,12),G,pt,Et,rt,M);let Pt=u($e(256,1024,(pt,Lt,Dt)=>{pt.fillStyle="#6d6762",pt.fillRect(0,0,Lt,Dt),pt.fillStyle="#f0efed",pt.fillRect(0,Dt*.26,Lt,Dt*.35);for(let wt=0;wt<9;wt++)for(let Mt=0;Mt<6;Mt++){let qt=(Mt+.5)*Lt/6,Gt=Dt*.283+wt*Dt*.038;pt.fillStyle="#4b4844",pt.beginPath(),pt.arc(qt,Gt,15,0,7),pt.fill(),pt.fillStyle="rgba(0,0,0,.25)",pt.beginPath(),pt.arc(qt+10,Gt+7,15,0,7),pt.fill(),pt.fillStyle="#ffffff",pt.beginPath(),pt.arc(qt+9,Gt+4,15,0,7),pt.fill()}for(let wt of[.23,.61])pt.fillStyle="#17171a",pt.fillRect(0,Dt*wt,Lt,Dt*.033),pt.fillStyle="#c9c9cc",pt.fillRect(0,Dt*(wt===.23?.228:.643),Lt,3)}),{side:Ee});for(let[pt,Lt]of I){let wt=new Xe(Lt-pt,Et+2,50,1),Mt=wt.attributes.position;for(let qt=0;qt<Mt.count;qt++)Mt.setZ(qt,Math.sin((Mt.getX(qt)/(Lt-pt)+.5)*5*Math.PI*2)*3.8);wt.computeVertexNormals(),h(wt,Pt,(pt+Lt)/2,(Et+4)/2+1,rt,M)}}{let{x0:ht,x1:lt,y0:Et,y1:I,d:M}=nn.sofa,rt=I-30,Pt=27,pt=[22,45];v([[ht+2,Et+1],[lt-1,Et+1],[lt-1,I-4],[lt-M+4,I-4],[lt-M+4,Et+M-3],[ht+2,Et+M-3]],7,26,x);for(let[Dt,wt]of[[ht+14,Et+14],[ht+14,Et+M-16],[lt-M+14,I-16],[lt-14,I-16],[lt-14,Et+14]])f([Dt-6,wt-4,Dt+6,wt+4],.3,7,G);f([ht+2,Et+Pt-4,lt-M+1,Et+M-1],...pt,_,5),f([lt-M+1.5,Et+Pt-4,lt-Pt+4,Et+M-1],...pt,_,5);let Lt=(Et+M+rt)/2;for(let[Dt,wt]of[[Et+M-.5,Lt-.4],[Lt+.4,rt]])f([lt-M+2,Dt,lt-Pt+4,wt],...pt,_,5);f([ht+2,Et,lt,Et+Pt],24,67,_,6),f([lt-Pt,Et+4,lt,rt+3],24,67,_,6),f([ht+3,Et+1,ht+78,Et+18],60,88,_,6);for(let[Dt,wt]of[[Lt-74,Lt-.4],[Lt+.4,Lt+74]])f([lt-18,Dt,lt-1,wt],60,88,_,6);f([lt-15,Et+2,lt,Lt-75],56,74,_,5),f([ht+79,Et+1,lt-4,Et+15],56,74,_,5),f([lt-M,rt,lt-1,I],7,56,x,6),f([lt-M+6,rt-2,lt-2,I-1],50,64,_,5)}{let ht=u($e(256,256,pt=>{pt.fillStyle="#17181c",pt.fillRect(0,0,256,256);for(let Lt=0;Lt<3e3;Lt++)pt.fillStyle=Lt%2?"rgba(66,68,78,.28)":"rgba(0,0,0,.3)",pt.fillRect(o()*256,o()*256,2,5)}),{roughness:1});d(nn.rug.r,nn.rug.r,2.4,ht,nn.rug.x,.4,nn.rug.y);let{x:lt,y:Et,w:I,l:M,h:rt}=nn.table;f([lt-23,Et-32,lt+23,Et+32],2.9,7,w),f([lt-23,Et+8,lt+23,Et+32],7,26,w),f([lt-23,Et-32,lt+23,Et+32],26,29,w);for(let pt of[-1,1])d(2.2,2.2,rt-30,G,lt,29,Et+pt*21);let Pt=f([lt-I/2,Et-M/2,lt+I/2,Et+M/2],rt-1,rt,A);Pt.castShadow=!1;for(let pt of[-1,1])f([lt-I/2,Et+pt*M/2-.2,lt+I/2,Et+pt*M/2+.2],rt-1,rt,c(8368296,{roughness:.2})),f([lt+pt*I/2-.2,Et-M/2,lt+pt*I/2+.2,Et+M/2],rt-1,rt,c(8368296,{roughness:.2}))}let St={};{let{y:ht,z:lt,r:Et}=nn.clock,I=a(0,R),M=Et*2+24,rt=512/M,Pt=new pe({transparent:!0,depthWrite:!1,roughness:.4,map:$e(512,512,Dt=>{Dt.fillStyle="#4a4e55",Dt.textAlign="center",Dt.textBaseline="middle",["twelve","1","2","three","4","5","six","7","8","nine","10","11"].forEach((wt,Mt)=>{let qt=Mt*Math.PI/6,Gt=wt.length>2;Dt.save(),Dt.translate(256+Math.sin(qt)*Et*rt,256-Math.cos(qt)*Et*rt),(Mt===0||Mt===6)&&Dt.rotate(-Math.PI/2),Dt.font=Gt?"700 34px system-ui, sans-serif":`700 ${wt==="7"?66:52}px Georgia, serif`,Dt.fillText(wt,0,0),Dt.restore()})})}),pt=h(new Xe(M,M).rotateY(-Math.PI/2),Pt,R-1.2,lt,ht,I);pt.castShadow=!1;let Lt=h(new Ue(3.6,3.6,1.6,28).rotateZ(Math.PI/2),G,R-1.6,lt,ht,I);Lt.castShadow=!1;for(let[Dt,wt,Mt,qt]of[["h",20,2.6,2.8],["m",31,1.7,3.4]]){let Gt=h(new Pe(.4,wt+6,Mt).translate(0,wt/2-3,0),c(4014150,{roughness:.3,metalness:.3}),R-qt,lt,ht,I);Gt.castShadow=!1,St[Dt]=Gt}}{let{y0:ht,y1:lt,z0:Et,z1:I}=nn.ac,M=a(0,R),rt=c(16053232,{roughness:.25});f([R-21,ht,R-.6,lt],Et+3,I,rt,4,M),f([R-16,ht+1,R-.6,lt-1],Et,Et+8,rt,3,M),f([R-21.2,ht+6,R-18,lt-6],Et+6.5,Et+7.1,c(5593180),0,M),f([R-19,ht+7,R-12,lt-7],Et+1.6,Et+2.6,c(14277339),0,M)}let ot={};{let ht=nn.strip,lt=C("lamp","pasek_salon"),Et=new pe({color:15132392,roughness:.6,emissive:0}),I=rt=>{rt.rotation.y=Math.PI/4,rt.castShadow=!1,rt.userData.keep=rt.userData.solid=!0};I(h(new Pe(2,ht.h,1),G,ht.x-.7,ht.h/2+.3,ht.y+.7,lt)),I(h(new Pe(2.2,ht.h,1.4),Et,ht.x,ht.h/2+.3,ht.y,lt)),h(new Pe(20,ht.h,20),_r,ht.x-7,ht.h/2+.3,ht.y+7,lt).castShadow=!1;let M=(rt,Pt,pt)=>{let Lt=e-6,Dt=bh(new Xe(rt,Lt),wt=>.12/(.12+(wt*rt/55)**2)*(1-wt)**1.2,{to:Lt/ht.h,spread:.075,tint:Pt?14210772:11065558,strength:.95});return pt(Dt.mesh,rt,Lt),a(Pt?0:1,Pt?R:b).add(Dt.mesh),Dt};ot.pasek_salon={on:!1,rgb:[255,255,255],power:0,full:ht.power,tape:Et,glows:[M(68,0,(rt,Pt,pt)=>{rt.scale.x=-1,rt.position.set(R-Pt/2,pt/2,b+.95)}),M(170,1,(rt,Pt,pt)=>{rt.rotation.y=-Math.PI/2,rt.position.set(R-.95,pt/2,b+Pt/2)})]}}{let ht=C("lamp","pasek_rtv"),lt=new pe({color:15132392,roughness:.6,emissive:0}),Et=E.y1-E.y0,I=h(new Pe(1.2,Et-4,.6).rotateX(Math.PI/2),lt,F-5,E.z0-.4,(E.y0+E.y1)/2,ht);I.castShadow=!1,f([F-6,E.y0,F+20,E.y1],.4,E.z0-.5,_r,0,ht).castShadow=!1;let M=E.d+95,rt=45,Pt=bh(new Xe(M,Et+2*rt).rotateX(-Math.PI/2),pt=>{let Lt=pt*M-(E.d-5);return Lt<0?.55+.45*Math.exp(-((Lt/16)**2)):1/(1+(Lt/20)**2)*(1-Lt/100)},{from:-rt/Et,to:1+rt/Et,spread:.07,tint:11775142,strength:1});Pt.mesh.position.set(T+.8+M/2,.75,(E.y0+E.y1)/2),ht.add(Pt.mesh),ot.pasek_rtv={on:!1,rgb:[255,255,255],power:0,full:nn.under.power,tape:lt,glows:[Pt]}}let W=nn.lamp,V=new pe({color:16184302,roughness:.4,emissive:0});{let ht=C("room","salon"),lt=[],Et=M=>Math.sin(M*Math.PI)*9,I=e-13;lt.push(h(new Ue(8,8,2.4,36),S,W.x,e-2,W.y,ht));for(let M of[-3.5,3.5]){let rt=new xi(Array.from({length:13},(Pt,pt)=>{let Lt=pt/6-1;return new nt(W.x+Lt*48,I,W.y+Et(Lt)+M)}));lt.push(h(new Xn(rt,40,.8,8),G,0,0,0,ht),p([W.x+M,I,W.y+M*.8],[W.x+M,e-2,W.y+M*.8],.6,G,ht))}for(let M of[-.84,-.28,.28,.84]){let rt=W.x+M*48,Pt=W.y+Et(M);lt.push(f([rt-1.5,Pt-6,rt+1.5,Pt+6],I-1,I+1,S,0,ht),d(1.4,1.4,5,G,rt,I-6,Pt,ht)),lt.push(d(4.4,4.4,17,V,rt,I-23,Pt,ht),d(5.6,5.6,19,A,rt,I-24.5,Pt,ht))}for(let M of lt)M.castShadow=!1}let P=new Ce;P.visible=!1,l.add(P);let Y={};{let ht=nn.tree,lt=C("lamp","choinka",P),Et=c(2639930,{roughness:1,side:Ee,flatShading:!0});d(13,10,22,c(9182244,{roughness:.6}),ht.x,.4,ht.y,lt),d(2.5,3,30,c(5915184),ht.x,20,ht.y,lt);let I=9,M=26,rt=Gt=>ht.r*Math.max(.05,1-((Gt-M)/(ht.h-M))**1.15);for(let Gt=0;Gt<I;Gt++){let et=M+(ht.h-M)*Gt/I,Ct=rt(et),kt=44,Ht=new xs(Ct,30-Gt*.9,kt,1,!0),$t=Ht.attributes.position;for(let vt=0;vt<$t.count;vt++)if($t.getY(vt)<0){let zt=vt%(kt+1)%kt,Ut=(zt%2?.74:1)*(.9+.1*Math.sin(zt*2.7+Gt));$t.setXYZ(vt,$t.getX(vt)*Ut,$t.getY(vt)+(zt%2?4:-1.5),$t.getZ(vt)*Ut)}Ht.computeVertexNormals(),h(Ht,Et,ht.x,et+12,ht.y,lt).rotation.y=Gt*1.3}let Pt=(Gt,et,Ct=.93)=>[ht.x+Math.cos(et)*rt(Gt)*Ct,Gt,ht.y+Math.sin(et)*rt(Gt)*Ct],pt=[c(1911902,{roughness:.2,metalness:.3}),c(13225686,{roughness:.2,metalness:.4})];for(let Gt=0;Gt<34;Gt++){let et=M+6+(ht.h-M-24)*Gt/34,[Ct,kt,Ht]=Pt(et,Gt*2.4);h(new Oe(3,14,10),pt[Gt%2],Ct,kt,Ht,lt)}for(let[Gt,et,Ct,kt]of[[5,0,1.7,c(11450831,{roughness:.4,metalness:.3})]]){let Ht=Array.from({length:90},($t,vt)=>new nt(...Pt(M+8+(ht.h-M-20)*vt/89,et+vt/89*Gt*6.283,.95)));h(new Xn(new xi(Ht),260,Ct,6),kt,0,0,0,lt)}let Lt=130,Dt=[3101439,15266047].map(Gt=>{let et=new Ui(new Oe(1.25,8,6),new pn({color:Gt,toneMapped:!1}),Lt/2);return et.visible=!1,lt.add(et),et}),wt=new Le;for(let Gt=0;Gt<Lt;Gt++)Dt[Gt%2].setMatrixAt(Gt>>1,wt.makeTranslation(...Pt(M+4+(ht.h-M-12)*Gt/Lt,Gt*2.39996,.99)));d(.2,1.6,12,pt[1],ht.x,ht.h,ht.y,lt);let Mt=$e(32,32,Gt=>{let et=Gt.createRadialGradient(16,16,0,16,16,16);et.addColorStop(0,"rgba(255,255,255,.85)"),et.addColorStop(.3,"rgba(255,255,255,.3)"),et.addColorStop(1,"rgba(255,255,255,0)"),Gt.fillStyle=et,Gt.fillRect(0,0,32,32)}),qt=[4877567,13622527].map((Gt,et)=>{let Ct=Array.from({length:Lt/2},($t,vt)=>vt*2+et).flatMap($t=>Pt(M+4+(ht.h-M-12)*$t/Lt,$t*2.39996,1.03)),kt=new Fe;kt.setAttribute("position",new fe(Ct,3));let Ht=new rr(kt,new Ls({map:Mt,color:Gt,size:24,transparent:!0,depthWrite:!1,blending:Qi,toneMapped:!1}));return Ht.visible=!1,Ht.raycast=()=>{},lt.add(Ht),Ht});Y.choinka=Gt=>{[...Dt,...qt].forEach(et=>{et.visible=Gt}),gt("choinka",Gt&&[[.2,.32,1.25],[.42,.57,1.25],[.37,.52,1.25]])}}{let ht=C("lamp","domki",P),lt=c(15987697,{roughness:.9}),Et=new pe({color:8018490,emissive:16754240,emissiveIntensity:0}),I=(vt,zt,Ut,Jt,Yt,Bt)=>{let te=E.h+3;f([vt-Jt/2,zt-Ut/2,vt+Jt/2,zt+Ut/2],te,te+Yt,Bt,0,ht);let He=new Ie([[-Ut/2-1,0],[Ut/2+1,0],[0,Ut*.55]].map(sn=>new Ft(...sn)));h(new We(He,{depth:Jt+2,bevelEnabled:!1}).rotateY(Math.PI/2),lt,vt-Jt/2-1,te+Yt,zt,ht);for(let sn of Ut>8?[-.25,.25]:[0]){let jn=f([vt+Jt/2,zt+sn*Ut-1,vt+Jt/2+.3,zt+sn*Ut+1],te+Yt*.3,te+Yt*.75,Et,0,ht);jn.castShadow=!1}},M=T+25,rt=c(11028538),Pt=c(14203274);for(let vt of[E.y1-36,E.y0+18])f([M-10,vt-12,M+10,vt+12],E.h,E.h+3,lt,1.2,ht);I(M-1,E.y1-36,15,11,8,rt),I(M-4,E.y0+12,9,8,7,Pt),I(M+1,E.y0+21,8,8,6,rt),d(.3,2,12,rt,M-4,E.h+3,E.y0+20,ht);for(let[vt,zt]of[[M+6,E.y1-27],[M-5,E.y1-46],[M+6,E.y0+9]])d(.1,2.6,9,c(3955272),vt,E.h+3,zt,ht);Y.domki=vt=>{Et.emissiveIntensity=vt?1.4:0,gt("domki",vt&&[[1,.42,.1],[1,.42,.1]])};let pt=c(12098140,{roughness:.45,metalness:.35}),Lt=c(15326388,{roughness:.5}),Dt=c(14605014,{roughness:1}),wt=c(4874568,{roughness:1}),Mt=new Ie(Array.from({length:72},(vt,zt)=>{let Ut=zt/72*Math.PI*2,Jt=zt%6===0&&Math.abs(Math.cos(Ut))<.9?.6:1;return new Ft(Math.cos(Ut)*19*Jt,Math.sin(Ut)*10.5*Jt)}));h(new We(Mt,{depth:.3,bevelEnabled:!1}).rotateX(-Math.PI/2).rotateY(Math.PI/2),pt,M+5,E.h+.1,187,P);for(let[vt,zt]of[[210,1],[163,-1]]){h(new Oe(1,20,16).scale(4.6,5.6,5),Dt,M,E.h+5.4,vt,P),h(new Oe(1.1,12,10),c(14855574),M+4.6,E.h+8.4,vt,P);for(let Yt of[-3,3])h(new Oe(1.9,14,12),lt,M+6,E.h+1.9,vt+Yt,P);let Ut=new xs(4.9,20,20,8,!0),Jt=Ut.attributes.position;for(let Yt=0;Yt<Jt.count;Yt++){let Bt=(Jt.getY(Yt)+10)/20;Jt.setZ(Yt,Jt.getZ(Yt)+zt*Bt*Bt*1.6)}Ut.computeVertexNormals(),h(Ut,lt,M,E.h+18.5,vt,P)}for(let[vt,zt,Ut]of[[195.5,9,9.5],[177,8.5,9]]){let Jt=M+4,Yt=E.h+.4;f([Jt-zt/2,vt-zt/2,Jt+zt/2,vt+zt/2],Yt,Yt+Ut,pt,.4,P),f([Jt-zt/2-.15,vt-.8,Jt+zt/2+.15,vt+.8],Yt,Yt+Ut+.15,Lt,0,P),f([Jt-.8,vt-zt/2-.15,Jt+.8,vt+zt/2+.15],Yt,Yt+Ut+.15,Lt,0,P);for(let Bt of[-1,1])h(new cn(1.5,.4,8,18).rotateX(Bt*.7),Lt,Jt,Yt+Ut+1.4,vt+Bt*1.4,P).rotation.y=Math.PI/2;for(let Bt=0;Bt<9;Bt++)h(new xs(.9,8,6).translate(0,4,0),wt,Jt-3,Yt+Ut-.5,vt,P).rotation.set((Bt-4)*.36,0,.25+Bt%3*.2)}for(let[vt,zt,Ut,Jt]of[[1062,62,11542058,8198176],[1070,80,12172482,9277332]]){let Yt=c(Ut,{roughness:1});for(let Bt of[-4,4])d(1.6,1.8,44,c(Jt),vt+Bt,.4,zt,P);h(new Oe(1,18,14).scale(9,13,8),c(6974064),vt,54,zt,P),h(new Oe(6.5,16,12),lt,vt,66,zt+3,P),d(.6,7.5,46,Yt,vt,70,zt,P)}let qt=c(11102015,{roughness:1}),Gt=c(14997702,{roughness:1}),et=c(10194822,{roughness:1}),Ct=c(6175270,{roughness:1}),kt=c(1513242,{roughness:.4}),Ht=(vt,zt,Ut,Jt,Yt,[Bt,te,He]=[1,1,1])=>h(new Oe(vt,20,14).scale(Bt,te,He),zt,Ut,Jt,Yt,P);nn.moose.forEach(([vt,zt],Ut)=>{let Jt=62-Ut*5,Yt=Ut?1:-1;for(let Bt of[-3.4,3.4])p([vt+Bt,2,zt],[vt+Bt,Jt,zt],1.3,qt,P),Ht(2.6,kt,vt+Bt,2.2,zt+1.4,[1,.8,1.5]);Ht(8,Ut?Gt:qt,vt,Jt+3,zt,[1,.7,.85]);for(let Bt=0;Bt<4;Bt++)Ht(8.6-Bt*.7,Gt,vt,Jt+7+Bt*4.6,zt,[1,.42,.85]);for(let Bt of[-1,1])p([vt+Bt*7,Jt+20,zt],[vt+Bt*11.5,Jt+8,zt+3],2.4,Gt,P),Ht(2.4,qt,vt+Bt*11.8,Jt+6.4,zt+3.2);for(let Bt of[0,1,2])Ht(.8,kt,vt,Jt+8.4+Bt*4.6,zt+7.2-Bt*.5);Ht(6,qt,vt,Jt+28,zt+1,[.95,1.1,.95]),Ht(5.4,qt,vt,Jt+25,zt+6,[1.15,.8,1]);for(let Bt of[-1,1])Ht(1.4,lt,vt+Bt*2.3,Jt+31,zt+5.8),Ht(.7,kt,vt+Bt*2.3,Jt+31,zt+7),p([vt+Bt*5,Jt+31,zt],[vt+Bt*11,Jt+35,zt],1,Ct,P),p([vt+Bt*8.5,Jt+33.4,zt],[vt+Bt*9.4,Jt+39,zt],.9,Ct,P);for(let Bt=0;Bt<7;Bt++)d(5.2-Bt*.68,5.6-Bt*.68,3.4,Bt%2?et:Gt,vt+Yt*Bt*Bt*.16,Jt+32.5+Bt*3.2,zt,P);Ht(2.7,Gt,vt+Yt*7.5,Jt+56,zt)});{let{x:vt,y:zt,w:Ut,h:Jt}=nn.gift,Yt=c(11866655,{roughness:.45}),Bt=Ut/2;f([vt-Bt,zt-Bt,vt+Bt,zt+Bt],.4,Jt,lt,.3,P),f([vt-1.4,zt-Bt-.2,vt+1.4,zt+Bt+.2],.5,Jt+.25,Yt,0,P),f([vt-Bt-.2,zt-1.4,vt+Bt+.2,zt+1.4],.5,Jt+.25,Yt,0,P);for(let te of[-1,1])h(new cn(3,1,8,20).scale(1.3,.8,1.4),Yt,vt+te*4,Jt+2.4,zt,P).rotation.z=te*.35}{let{x:vt,y:zt,r:Ut}=nn.bauble,Jt=c(12753466,{roughness:.3,metalness:.5}),Yt=c(12728870,{roughness:.8}),Bt=c(10246708,{roughness:.8}),te=c(15124900,{roughness:.8}),He=Ht(Ut,new pe({color:15266552,transparent:!0,opacity:.17,roughness:.04,depthWrite:!1}),vt,Ut+.6,zt);He.castShadow=!1;let sn=h(new Oe(Ut,40,28),new ai({transparent:!0,depthWrite:!1,clipping:!0,vertexShader:`#include <clipping_planes_pars_vertex>
varying vec3 n, v; void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-mvPosition.xyz); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`#include <clipping_planes_pars_fragment>
varying vec3 n, v; void main(){
#include <clipping_planes_fragment>
float k = pow(1. - abs(dot(normalize(n), normalize(v))), 3.); gl_FragColor = vec4(.82, .9, .96, k * .55); }`}),vt,Ut+.6,zt,P);sn.castShadow=!1,d(5.4,5.8,7,Jt,vt,Ut*2-.6,zt,P),h(new cn(2.4,.5,8,20),Jt,vt,Ut*2+8,zt,P),d(12,13,1.6,lt,vt,2.6,zt,P),Ht(8.6,Yt,vt,14,zt,[1,1.25,.9]),Ht(7.2,Bt,vt,29,zt,[1,1.2,.95]),Ht(4.6,te,vt,26.4,zt+4.4,[1.1,.9,.8]),Ht(2,Yt,vt,28.6,zt+8),Ht(2.6,te,vt,33.6,zt+5,[.8,1.5,.7]);for(let jn of[-1,1])Ht(.9,kt,vt+jn*2.8,31.6,zt+6.1),Ht(2.4,Bt,vt+jn*7.4,34.5,zt,[1.3,.7,.5]),p([vt+jn*3,36,zt],[vt+jn*6,43,zt],.8,Ct,P),p([vt+jn*4.6,39.6,zt],[vt+jn*8,41,zt],.7,Ct,P);Ht(3,c(5012026,{roughness:.9}),vt,13,zt+7,[1.3,.6,.5])}let $t=a(1,b);P.add($t);for(let[vt,zt,Ut]of[[1022,178,15921646],[1150,182,11739180]]){let Jt=new Ie(Array.from({length:14},(Yt,Bt)=>{let te=Bt*Math.PI/7,He=Bt%2?9:27;return new Ft(Math.sin(te)*He,Math.cos(te)*He)}));h(new We(Jt,{depth:1,bevelEnabled:!0,bevelThickness:3.5,bevelSize:.1,bevelOffset:-4,bevelSegments:1}),c(Ut,{roughness:.9,flatShading:!0}),vt,zt,b+20,$t),p([vt,zt+24,b+20.5],[vt,228,b+20.5],.2,lt,$t)}}let Q=nn.tree,it=nn.strip,st=ht=>(ht+.5)/4,mt={pasek_salon:[0,1,2,3].map(ht=>({at:[it.x-14,it.y+14,it.h*st(ht)],reach:60})),pasek_rtv:[0,1,2,3].map(ht=>({at:[F+4,E.y1-(E.y1-E.y0)*st(ht),7],reach:45})),choinka:[45,90,135].map(ht=>({at:[Q.x,Q.y,ht],reach:75})),domki:[E.y1-36,E.y0+18].map(ht=>({at:[T+38,ht,E.h+9],reach:22}))},It=gm(i,Object.values(mt).flat(),T-1);for(let ht of new Set([...y(),...s]))It.patch(ht);function gt(ht,lt){let Et=Object.keys(mt),I=Et.slice(0,Et.indexOf(ht)).reduce((M,rt)=>M+mt[rt].length,0);It.set(I,mt[ht].map((M,rt)=>lt?lt[rt]:[0,0,0]))}let q={bulb:On(i,W.x,W.z,W.y),on:!1,rgb:[255,255,255],power:0},jt={on:!1,rgb:[255,255,255],power:0},Xt=()=>{let ht=[q,...Object.values(ot),jt];g(q.on?n.eye("salon",q.power*W.adapt):1,Ti(ht,.004),s)},Kt=(ht,lt)=>{let Et=ot[ht];Et.on=!!lt,gt(ht,lt&&_f(lt,4,0,1,.14).map(I=>I.map(M=>M*.9)));for(let I of Et.glows)I.show(lt);if(lt){let{rgb:I,level:M}=ym(lt);Object.assign(Et,{rgb:I,power:Et.full*M}),Et.tape.emissive.setRGB(...I.map(rt=>rt/255),me),Et.tape.emissiveIntensity=M}else Et.tape.emissiveIntensity=0;Xt()},Wt;return{refreshShadows:q.bulb.refresh,adapt:Xt,setCeiling(ht,lt,Et=1){Object.assign(q,{on:ht,rgb:lt,power:W.power*(.3+.7*Et)}),q.bulb.set(ht,lt,q.power),V.emissive.setRGB(...lt.map(I=>I/255),me),V.emissiveIntensity=ht?.4+.6*Et:0,Xt()},setLamp(ht,lt,Et,I=1){Y[ht]?Y[ht](lt):Kt(ht,lt?Array(24).fill((Et??[255,255,255]).map(M=>M*(.35+.65*I))):null)},setLeds(ht,lt){Kt(ht,lt)},setTv(ht,lt){let Et=JSON.stringify([ht,lt]);if(Et===Wt)return;Wt=Et,L.map?.dispose();let I=ht===null?null:_m(ht);if(I){let M=new Rn(I);M.colorSpace=me,M.anisotropy=8,L.map||(L.needsUpdate=!0),L.map=M}if(H.material=I?L:k,jt.on=Z.visible=!!(I&&lt),jt.on){let M=document.createElement("canvas");M.width=16,M.height=9,M.getContext("2d").drawImage(I,0,0,16,9);let rt=document.createElement("canvas");rt.width=96,rt.height=54;let Pt=rt.getContext("2d");Pt.drawImage(M,0,0,96,54);let pt=Pt.getImageData(0,0,96,54).data,Lt=Array.isArray(lt)&&lt,{rgb:Dt,level:wt}=z((Mt,qt)=>{if(Lt)return Lt;let Gt=(Math.min(53,Math.floor((1-qt)*54))*96+Math.min(95,Math.floor(Mt*96)))*4,et=[pt[Gt],pt[Gt+1],pt[Gt+2]];return et.map(Ct=>Ct*Math.min(2.2,200/Math.max(80,...et)))});Object.assign(jt,{rgb:Dt,power:5*wt})}Xt()},setAquarium(ht,lt=1){let Et=ht?.35+.65*lt:0;_t.emissiveIntensity=Et,ct.emissiveIntensity=.7*Et,dt.show(ht?Array(8).fill([190,235,240].map(I=>I*Et)):null)},setSeason(ht){return P.visible===ht?!1:(P.visible=ht,q.bulb.refresh(),!0)},setTime(ht,lt){let Et=ht%12+lt/60;St.m.rotation.x=lt*Math.PI/30,St.h.rotation.x=Et*Math.PI/6}}}var bm=[7,14,21].flatMap(i=>Array.from({length:8},(t,e)=>[Math.cos(e*Math.PI/4)*i,Math.sin(e*Math.PI/4)*i])),Sm=i=>!!i&&["lamp","room","outdoor"].includes(i[0]),Ua=i=>{for(;i;i=i.parent)if(i.userData.tap)return i.userData.tap;return null};var Mm=[[5.5,0],[6,5],[8.1,11.2],[11.9,16.6],[16.6,19.8],[21.6,21.4]],wb=[[6.5,0],[7,4.8],[9,10.4],[12.7,15.5],[17.1,18.7],[21.8,20.3]],Eb=[[21.3,22.1],[19.6,22.1],[16.6,21.3],[11.9,18.9],[7.3,14.6],[5,11.6],[3.1,10.7],[0,10.5]],yf={w:8,d:21.8,h:22.1};function wm(i,t){let e=new pe({color:3554624,roughness:.55}),n=a=>new ys(a.map(c=>new Ft(...c))).getPoints(28),s=(a,c)=>new We(new Ie([...a,...c]),{depth:yf.w,bevelEnabled:!1}).translate(0,0,-yf.w/2),r=s([new Ft(0,0),...n(Mm)],n(Eb)),o=s(n(Mm),n(wb).reverse()),l={};for(let{id:a,x:c,y:u,dir:h,top:f}of ki){l[a]??=new pe({color:15330542,roughness:.35,emissive:0});let d=new Ce;d.position.set(c,f-yf.h,u),d.rotation.y=-h*Math.PI/2,d.userData.tap=["outdoor",a];for(let[p,v]of[[r,e],[o,l[a]]]){let m=new ze(p,v);m.castShadow=m.receiveShadow=!0,d.add(m)}i.add(d)}return{set(a,c,u=[255,226,186],h=1){let f=l[a];if(!f)return;let d=new re().setRGB(...u.map(v=>v/255),me),p=c?.4+.6*h:0;f.emissive.copy(d),f.emissiveIntensity=p,ki.forEach((v,m)=>{v.id===a&&t.uniforms.uSconceCol.value[m].copy(d).multiplyScalar(p*70)})}}}var Ws=i=>i*Math.PI/180,Sh=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function Tm(i,t,e=0){let n=Ws(i-e),s=Ws(t);return[Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)]}var Tb={sunny:0,"clear-night":0,windy:.2,partlycloudy:.45,"windy-variant":.6},Ab=["rainy","pouring","lightning","lightning-rainy","hail","snowy-rainy","fog"];function Am(i){if(!i||["unavailable","unknown"].includes(i.state))return{clouds:0,wet:!1};let t=i.attributes?.cloud_coverage;return{clouds:typeof t=="number"?t/100:Tb[i.state]??1,wet:Ab.includes(i.state)}}function Rm(i,{clouds:t=0,wet:e=!1}={}){let n=Sh(-6,10,i);return{dusk:n,day:n*(e?.78:.95-.08*t),direct:Sh(-.6,7,i)*(1-Sh(.3,.95,t)),warm:1-Sh(1,22,i),clouds:t}}var $n=8,Xs=16,Mn=Math.ceil((Se.w+2*Xs)/$n),Hi=Math.ceil((Se.d+2*Xs)/$n),Rb=380,vf=([i,t,e,n],s,r)=>s>=i&&s<e&&r>=t&&r<n,Cb=mr.map(i=>gr.find(({hinge:[t,e]})=>t>=i[0]&&t<=i[2]&&e>=i[1]&&e<=i[3])?.id??Vs.id),Pb=0,Cm=1,Mh=2,Pm=3,Im=4,Ib=(()=>{let i=new Uint8Array(Mn*Hi),t=new Uint8Array(Mn*Hi),e=new Uint8Array(Mn*Hi);for(let n=0;n<Hi;n++)for(let s=0;s<Mn;s++){let r=(s+.5)*$n-Xs,o=(n+.5)*$n-Xs,l=s+Mn*n,a=(h,f)=>h<0||f<0||h>Se.w||f>Se.d||h>_n.x0&&h<_n.x1&&f>_n.y;if(a(r,o)){i[l]=Mh;continue}e[l]=[[-16,0],[16,0],[0,-16],[0,16]].some(([h,f])=>a(r+h,o+f))?1:0;let c=mr.findIndex(h=>vf(h,r,o)),u=yi.findIndex(h=>vf(h.rect,r,o));c>=0?(i[l]=Im,t[l]=c):u>=0?(i[l]=Pm,t[l]=u):i[l]=mh.some(h=>vf(h,r,o))?Pb:Cm}return{kind:i,ref:t,skin:e}})(),Em=null;function Lm(i={},t={}){let{kind:e,ref:n,skin:s}=Ib,r=Mn*Hi,o=Em??new Float32Array(r),l=new Float32Array(r),a=new Float32Array(r),c=($n/Rb)**2;for(let p=0;p<r;p++)if(e[p]===Cm)l[p]=1;else if(e[p]===Pm){let v=yi[n[p]];l[p]=1,a[p]=.5*(1-(i[v.id]??0))*(v.z1-v.z0)/230}else if(e[p]===Im){let v=Cb[n[p]],m=t[v]??0;l[p]=m,v==="wejsciowe"&&(a[p]=.5*m)}let u=[];for(let p=0;p<r;p++)l[p]>0&&u.push(p);for(let p=0;p<500;p++){let v=0;for(let m of u){let g=l[m],y=Math.min(g,l[m-1]),T=Math.min(g,l[m+1]),b=Math.min(g,l[m-Mn]),R=Math.min(g,l[m+Mn]),w=a[m]+y*o[m-1]+T*o[m+1]+b*o[m-Mn]+R*o[m+Mn],x=a[m]+c+y+T+b+R,S=1.965*(w/x-o[m]);o[m]+=S,S>v?v=S:-S>v&&(v=-S)}if(v<2e-5)break}for(let p=0;p<r;p++)l[p]||(o[p]=0);Em=o;let h=new Float32Array(r),f=new Float32Array(r),d=new Uint8Array(r);for(let p=0;p<r;p++)(e[p]===Mh||s[p])&&(f[p]=1),l[p]>0&&(h[p]=Math.min(1,Math.max(0,o[p])**.75*1.12),d[p]=1),e[p]===Mh&&(h[p]=1);for(let p=0;p<4;p++){let v=[];for(let m=1;m<Hi-1;m++)for(let g=1;g<Mn-1;g++){let y=g+Mn*m;if(d[y]||e[y]===Mh)continue;let T=[y-1,y+1,y-Mn,y+Mn].filter(b=>d[b]);T.length&&v.push([y,T.reduce((b,R)=>b+h[R],0)/T.length])}for(let[m,g]of v)h[m]=g,d[m]=1}return{level:h,open:f}}function Dm({level:i},[t,e,n,s]){let r=0,o=0;for(let l=e+$n;l<s-$n;l+=$n)for(let a=t+$n;a<n-$n;a+=$n)r+=i[Math.floor((a+Xs)/$n)+Mn*Math.floor((l+Xs)/$n)],o++;return r/o}function Nm(i,t,e){let n=i.getTime()/864e5-10957.5,s=n/36525,r=(280.46646+36000.76983*s)%360,o=Ws(357.52911+35999.05029*s),l=(1.914602-.004817*s)*Math.sin(o)+.019993*Math.sin(2*o)+289e-6*Math.sin(3*o),a=Ws(r+l-.00569),c=Ws(23.439291-.0130042*s),u=Math.asin(Math.sin(c)*Math.sin(a)),h=Math.atan2(Math.cos(c)*Math.sin(a),Math.cos(a)),f=Ws((280.46061837+360.98564736629*n+e)%360)-h,d=Ws(t),p=Math.asin(Math.sin(d)*Math.sin(u)+Math.cos(d)*Math.cos(u)*Math.cos(f))/Math.PI*180,v=Math.atan2(-Math.sin(f)*Math.cos(u),Math.sin(u)*Math.cos(d)-Math.cos(u)*Math.cos(f)*Math.sin(d))/Math.PI*180,m=p>-1?1.02/Math.tan(Ws(p+10.3/(p+5.11)))/60:0;return{azimuth:(v+360)%360,elevation:p+m}}function Um(i,t){i.updateWorldMatrix(!0,!1);let e=new Uint8Array(Mn*Hi*4),n=new ti(e,Mn,Hi);n.magFilter=n.minFilter=dn;let s={uDayMap:{value:n},uDayInv:{value:i.matrixWorld.clone().invert()},uDayIn:{value:new re},uDark:{value:new re},uDayOut:{value:new re}},r=f=>f.toFixed(1),o=new WeakSet,l=Me.lights_fragment_begin,a="irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );",c="getDirectionalLightInfo( directionalLight, directLight );";if(!l.includes(a)||!l.includes(c))throw new Error("Inna wersja three: lights_fragment_begin");let u=`vec3 dayN = mat3(uDayInv) * inverseTransformDirection(normal, viewMatrix);
    vec2 dayAt = texture2D(uDayMap, (vDay.xz + dayN.xz * 4.0 + ${r(Xs)}) / vec2(${r(Mn*$n)}, ${r(Hi*$n)})).rg;
    if (vDay.y > ${r(t-.6)}) dayAt = vec2(1.0);
    vec3 dayLevel = mix(uDark + uDayIn * dayAt.r, uDayOut, dayAt.g);
    `+l.replace(a,a.replace(");",") * dayLevel;")).replace(c,`${c}
      #if UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS
        directLight.color *= dayLevel;
      #endif`),h=f=>{if(!f.isMeshStandardMaterial||o.has(f))return;o.add(f);let d=f.onBeforeCompile,p=f.customProgramCacheKey();f.onBeforeCompile=(v,m)=>{d.call(f,v,m),Object.assign(v.uniforms,s),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uDayInv; varying vec3 vDay;`).replace("#include <project_vertex>",`#include <project_vertex>
          vec4 dayP = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            dayP = instanceMatrix * dayP;
          #endif
          vDay = (uDayInv * modelMatrix * dayP).xyz;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
uniform mat4 uDayInv; uniform sampler2D uDayMap; uniform vec3 uDayIn, uDark, uDayOut; varying vec3 vDay;`).replace("#include <lights_fragment_begin>",u)},f.customProgramCacheKey=()=>p+"|day",f.needsUpdate=!0};return{uniforms:s,cover(f){f.traverse(d=>{for(let p of[d.material].flat())p&&h(p)})},fill({level:f,open:d}){for(let p=0;p<Mn*Hi;p++)e[p*4]=f[p]*255,e[p*4+1]=d[p]*255,e[p*4+3]=255;n.needsUpdate=!0}}}function Om(i,t){let e=19,n=()=>(e=e*16807%2147483647)/2147483647,s=6,r=$e(2048,s*96,(d,p,v)=>{let m=v/s;for(let g=0;g<s;g++){d.save(),d.beginPath(),d.rect(0,g*m,p,m),d.clip(),d.fillStyle=["#8c664b","#85604a","#916b4e","#7f5b44","#8a644c","#947052"][g],d.fillRect(0,g*m,p,m);for(let y=0;y<90;y++){let T=n()*p,b=(g+n())*m,R=p*(.08+n()*.3),w=n()*10-5;d.globalAlpha=.12+n()*.3,d.strokeStyle=n()<.62?"#4d3427":"#b18c70",d.lineWidth=.8+n()*(y%9?1.6:5),d.beginPath(),d.moveTo(T,b),d.bezierCurveTo(T+R*.3,b+w,T+R*.7,b-w,T+R,b),d.stroke()}d.restore()}});r.wrapS=Tn;let o=t.apply(new pe({map:r,roughness:.75})),[l,a]=La.x,c=(d,p,v,m,g,y,T=.4)=>{let b=m-d,R=g-p,w=y-v,x=new ss(b,w,R,3,T),{position:S,uv:G}=x.attributes,_=Math.floor(n()*s),A=n(),C=b>R,E=Math.max(C?R:b,w);for(let F=0;F<S.count;F++){let O=C?S.getX(F):S.getZ(F),N=(Math.max(C?R:b,w)===w?S.getY(F):C?S.getZ(F):S.getX(F))/E+.5;G.setXY(F,O/330+A,(_+.04+N*.92)/s)}i(x,o).position.set((d+m)/2,(v+y)/2,(p+g)/2)};for(let[d,p,v,m,g]of La.levels){let y=(p-d)/g;for(let b=0;b<g;b++){let R=b===g-1;c(l,d+b*y+.25,v-(R?3.4:2.4),a,d+(b+1)*y-.25+(R?1.2:0),v,R?1.6:.4)}c(l,p-2,m,a,p-.4,v-3);let T=Math.max(d,Se.d);for(let b of[l-.6,a-1])c(b,T,m,b+1.6,p-.4,v-2.6)}let u=_n.y,h=La.levels[0][2],f=h+La.skirting;for(let[d,p]of[[l,698],[798.5,a]])c(d,u,h,p,u+1.8,f);c(l,u+1.8,h,l+1.8,Se.d,f),c(a-1.8,u+1.8,h,a,Se.d,f)}function Fm(i,t){let e=41,n=()=>(e=e*16807%2147483647)/2147483647,s=4,[r,o]=zn.x,l=o-r,a=$e(1024,s*256,(m,g)=>{for(let y=0;y<s;y++){let T=y*256;m.fillStyle=["#8f5a49","#895546","#94604e","#8c5848"][y],m.fillRect(0,T,g,256);for(let b=0;b<260;b++)m.globalAlpha=.05+n()*.12,m.fillStyle=n()<.5?"#5d372c":"#b98672",m.fillRect(n()*g,T+n()*256,30+n()*160,1+n()*2);m.globalAlpha=1;for(let b=0;b<17;b++){let R=T+11+b*6.3;m.fillStyle="#4a2a21",m.fillRect(0,R,g,2.6),m.fillStyle="rgba(214,166,146,.35)",m.fillRect(0,R+2.6,g,.9)}m.fillStyle="#24130e",m.fillRect(0,T,g,10),m.fillRect(0,T+118,g,12)}});a.wrapS=Tn,a.anisotropy=16;let c=t.apply(new pe({map:a,roughness:.8})),u=t.apply(new pe({color:1907224,roughness:1})),h=[],f=(m,g,y,T,b,R,w=.3)=>{let x=T-m,S=b-g,G=R-y,_=new ss(x,G,S,2,w),{position:A,normal:C,uv:E}=_.attributes,F=Math.floor(n()*s),O=n();for(let N=0;N<A.count;N++){let X=S>5&&x>5,L=(X?C.getY(N)>.9:Math.abs(C.getY(N))<.5)?.02+(X?A.getZ(N)/S+.5:A.getY(N)/G+.5)*.46:.6+(A.getY(N)/G+.5)*.3;E.setXY(N,(x>S?A.getX(N):A.getZ(N))/200+O,1-(F+L)/s)}h.push(_.translate((m+T)/2,(y+R)/2,(g+b)/2))};mf.forEach(([m,g])=>f(r,m,zn.top-zn.thick,o,g,zn.top));let d=mf.at(-1)[0],p=zn.gap,v=zn.thick;f(r-p-v,d-p-v,Gs,o+p+v,d-p,zn.top);for(let m of[r-p-v,o+p])f(m,d-p,Gs,m+v,-.2,zn.top);i(rs(h),c),i(new Pe(l+2*p,1,p-d),u).position.set((r+o)/2,zn.top-v-3,(d-p)/2)}function Bm(i,t){let e=[...i,...t],n=(p,v)=>[...new Set(e.flatMap(m=>[m[p],m[v]]))].sort((m,g)=>m-g),s=n("x0","x1"),r=n("y0","y1"),o=n("z0","z1"),l=s.length-1,a=r.length-1,c=o.length-1,u=new Array(l*a*c).fill(null),h=(p,v,m)=>p<0||v<0||m<0||p>=l||v>=a||m>=c?null:u[p+l*(v+a*m)],f=(p,v)=>{let m=s.indexOf(p.x0),g=s.indexOf(p.x1),y=r.indexOf(p.y0),T=r.indexOf(p.y1),b=o.indexOf(p.z0),R=o.indexOf(p.z1);for(let w=b;w<R;w++)for(let x=y;x<T;x++)for(let S=m;S<g;S++)u[S+l*(x+a*w)]=v};i.forEach(p=>f(p,p.tag)),t.forEach(p=>f(p,null));let d=[];for(let p=0;p<c;p++)for(let v=0;v<a;v++)for(let m=0;m<l;m++){let g=h(m,v,p);if(g===null)continue;let[y,T,b,R,w,x]=[s[m],s[m+1],r[v],r[v+1],o[p],o[p+1]],S=(G,_)=>{h(m+G[0],v+G[1],p+G[2])===null&&d.push({tag:g,dir:G,pts:_})};S([1,0,0],[[T,b,w],[T,R,w],[T,R,x],[T,b,x]]),S([-1,0,0],[[y,R,w],[y,b,w],[y,b,x],[y,R,x]]),S([0,1,0],[[T,R,w],[y,R,w],[y,R,x],[T,R,x]]),S([0,-1,0],[[y,b,w],[T,b,w],[T,b,x],[y,b,x]]),S([0,0,1],[[y,b,x],[T,b,x],[T,R,x],[y,R,x]]),S([0,0,-1],[[y,R,w],[T,R,w],[T,b,w],[y,b,w]])}return d}var Oa=([i,t,e,n],s,r,o)=>({x0:i,y0:t,x1:e,y1:n,z0:s,z1:r,tag:o});function bf(i){let t=[[0,0,1316,862],[0,862,383.5,Se.d],[383.5,862,932.5,894],[932.5,862,1316,Se.d]],e=[...tm.map(([s,r,o,l,a])=>Oa([s,r,o,l],Gs,a,"deck")),...t.map(s=>Oa(s,Gs,0,"wall")),...mh.map(s=>Oa(s,0,i,"wall"))],n=[...mr.map(s=>Oa(s,0,Un,null)),...yi.map(s=>Oa(s.rect,s.z0,s.z1,null))];return Bm(e,n)}var{over:Dn,soffit:si}=ii,kn=Se.w,Nn=Se.d,xo=[...xr,...em],wh=xo.length,zm=([i,t,e])=>new re().setRGB(i/255,t/255,e/255,me);function km(i){i.updateWorldMatrix(!0,!1);let t={uOutside:{value:0},uPlanInv:{value:i.matrixWorld.clone().invert()},uLampPos:{value:xo.map(n=>new nt(n.x,si,n.y))},uLampCol:{value:xo.map(()=>new re(0,0,0))},uIcicles:{value:0},uSconcePos:{value:ki.map(n=>new nt(n.x,n.top-7.5,n.y+n.dir*16))},uSconceCol:{value:ki.map(()=>new re(0,0,0))}};return{uniforms:t,apply:n=>(n.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uPlanInv; varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <project_vertex>",`#include <project_vertex>
          mat4 toPlan = uPlanInv * modelMatrix;
          vPlan = (toPlan * vec4(transformed, 1.0)).xyz; vPlanN = mat3(toPlan) * objectNormal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uOutside, uIcicles; uniform vec3 uLampPos[${wh}]; uniform vec3 uLampCol[${wh}];
          uniform vec3 uSconcePos[${ki.length}]; uniform vec3 uSconceCol[${ki.length}];
          varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          bool inRecess = vPlan.x > ${(_n.x0-1).toFixed(1)} && vPlan.x < ${(_n.x1+1).toFixed(1)} && vPlan.z > ${(_n.y-20).toFixed(1)};
          bool outer = vPlan.x < 20.0 || vPlan.x > ${(kn-20).toFixed(1)} || vPlan.z < 20.0 || vPlan.z > ${(Nn-20).toFixed(1)} || inRecess;
          if (uOutside > 0.5 && outer && vPlan.y < ${si.toFixed(1)}) {
            vec3 n = normalize(vPlanN), sum = vec3(0.0);
            for (int i = 0; i < ${wh}; i++) {
              vec3 l = uLampPos[i] - vPlan; float d = length(l) + 0.001; l /= d;
              sum += uLampCol[i] * smoothstep(0.70, 0.97, l.y) * max(dot(n, l), 0.0) / (d + 25.0);
            }
            sum *= n.y > 0.5 ? 0.4 : 1.0;          // posadzka tarasu i ganku
            sum += vec3(0.62, 0.8, 1.0) * uIcicles * smoothstep(${(si-173).toFixed(1)}, ${(si-8).toFixed(1)}, vPlan.y) * (1.0 - abs(n.y));
            totalEmissiveRadiance += diffuseColor.rgb * sum;
          }
          // kinkiety: miękka plama na ścianie i na deskach przed nią, widoczna też w widoku wnętrza
          if (outer && vPlan.y < ${si.toFixed(1)}) {
            vec3 n = normalize(vPlanN);
            for (int i = 0; i < ${ki.length}; i++) {
              vec3 l = uSconcePos[i] - vPlan; float d = length(l) + 0.001;
              totalEmissiveRadiance += diffuseColor.rgb * uSconceCol[i] * max(dot(n, l / d), 0.0) / (d + 25.0) / (1.0 + d * d / 32000.0);
            }
          }`)},n.customProgramCacheKey=()=>"wash",n)}}function Hm({wash:i,oak:t,wallHeight:e}){let n=new Ce,s=(k,L,H=!0)=>{let j=new ze(k,L);return j.castShadow=j.receiveShadow=H,n.add(j),j},r=(k,L,H)=>{let j=document.createElement("canvas");j.width=k,j.height=L,H(j.getContext("2d"));let D=new Rn(j);return D.colorSpace=me,D.wrapS=D.wrapT=Tn,D.anisotropy=16,D},o=new pe({color:3488320,roughness:.6}),l=Math.max(ii.fascia,e-25),a=Math.tan(Sn.degToRad(ii.pitch)),c=Dn+6,u=Nn/2+c,h=l-6*a+1,f=h+u*a,d=[-c,h,-c],p=[kn+c,h,-c],v=[kn+c,h,Nn+c],m=[-c,h,Nn+c],g=[-c+u,f,Nn/2],y=[kn+c-u,f,Nn/2];{let k=r(512,512,_t=>{let dt=11,St=()=>(dt=dt*16807%2147483647)/2147483647;for(let ot=0;ot<4;ot++)for(let W=0;W<4;W++){let V=W*128,P=ot*128,Y=(St()-.5)*7,Q=_t.createLinearGradient(V,0,V+128,0);for(let[st,mt]of[[0,34],[.12,44],[.38,72],[.62,60],[.88,42],[1,32]])Q.addColorStop(st,`rgb(${mt+Y},${mt+4+Y},${mt+10+Y})`);_t.fillStyle=Q,_t.fillRect(V,P,128,128);let it=_t.createLinearGradient(0,P,0,P+128);it.addColorStop(0,"rgba(0,0,0,.55)"),it.addColorStop(.16,"rgba(0,0,0,.08)"),it.addColorStop(.85,"rgba(255,255,255,.03)"),it.addColorStop(1,"rgba(255,255,255,.14)"),_t.fillStyle=it,_t.fillRect(V,P,128,128)}}),L=[],H=[],j=Math.cos(Sn.degToRad(ii.pitch)),D=(_t,dt,St)=>{for(let ot=1;ot<_t.length-1;ot++)for(let W of[_t[0],_t[ot],_t[ot+1]])L.push(...W),H.push(dt(W)/120,St(W)/j/140)};D([m,v,y,g],_t=>_t[0],_t=>Nn+c-_t[2]),D([p,d,g,y],_t=>_t[0],_t=>_t[2]+c),D([d,m,g],_t=>_t[2],_t=>_t[0]+c),D([v,p,y],_t=>_t[2],_t=>kn+c-_t[0]);let K=new Fe;K.setAttribute("position",new fe(L,3)),K.setAttribute("uv",new fe(H,2)),K.computeVertexNormals(),s(K,new pe({map:k,roughness:.6,side:Ee,shadowSide:Ee}));for(let[_t,dt]of[[g,y],[d,g],[m,g],[p,y],[v,y]]){let St=new nt(..._t),ot=new nt(...dt),W=St.distanceTo(ot),V=s(new or(8,W,4,12),o);V.position.copy(St).add(ot).multiplyScalar(.5),V.quaternion.setFromUnitVectors(new nt(0,1,0),ot.sub(St).normalize())}let[U,Z,z,J]=ii.chimney,tt=Math.max(ii.chimneyTop,f+15),ct=(_t,dt,St,ot)=>s(new Pe(z-U+_t,dt,J-Z+_t),ot).position.set((U+z)/2,St,(Z+J)/2);ct(0,200,tt-106,o),ct(8,6,tt-3,o)}let T=(k,L)=>{let H=new k;return H.moveTo(-L,-L),H.lineTo(kn+L,-L),H.lineTo(kn+L,Nn+L),H.lineTo(-L,Nn+L),H.closePath(),H};{let k=T(Ie,Dn+2);k.holes.push(T(Fn,Dn-.5)),s(new We(k,{depth:l-si+1,bevelEnabled:!1}).rotateX(Math.PI/2),o).position.y=l}{let k=r(500,512,D=>{for(let K=0;K<5;K++)D.drawImage(t,K*37,0,100,256,K*100,0,100,512),D.fillStyle="rgba(60,32,8,.75)",D.fillRect(K*100,0,5,512),D.fillStyle="rgba(255,225,170,.25)",D.fillRect(K*100+5,0,3,512)}),L=new pe({map:k,roughness:.6}),H=(D,K)=>{let U=new Mi(new Ie(D.map(J=>new Ft(...J)))).rotateX(Math.PI/2),Z=U.attributes.position,z=U.attributes.uv;for(let J=0;J<Z.count;J++){let tt=Z.getX(J),ct=Z.getZ(J);z.setXY(J,(K?ct:tt)/50,(K?tt:ct)/200)}s(U,L).position.y=si};H([[-Dn,-Dn],[kn+Dn,-Dn],[kn,0],[0,0]],!0),H([[0,Nn],[_n.x0,Nn],[_n.x0,_n.y],[_n.x1,_n.y],[_n.x1,Nn],[kn,Nn],[kn+Dn,Nn+Dn],[-Dn,Nn+Dn]],!0),H([[-Dn,-Dn],[0,0],[0,Nn],[-Dn,Nn+Dn]],!1),H([[kn,0],[kn+Dn,-Dn],[kn+Dn,Nn+Dn],[kn,Nn]],!1),s(new Xe(kn-8,_n.y-8).rotateX(Math.PI/2),new pe({color:16052974,roughness:1}),!1).position.set(kn/2,e-1.5,_n.y/2)}let b=new re(10131600),R=new Ui(new Ue(1,1,1,20),new pn,wh),w=new Ui(new Ue(6,6,1,24),o,xr.length),x=new Le;xo.forEach((k,L)=>{let H=L<xr.length?4.4:2.4;R.setMatrixAt(L,x.makeScale(H,1.6,H).setPosition(k.x,si-.6,k.y)),R.setColorAt(L,b),L<xr.length&&w.setMatrixAt(L,x.makeTranslation(k.x,si-.4,k.y))}),R.frustumCulled=w.frustumCulled=!1,n.add(R,w);let S=r(64,64,k=>{let L=k.createRadialGradient(32,32,0,32,32,32);L.addColorStop(0,"rgba(255,255,255,1)"),L.addColorStop(.18,"rgba(255,255,255,.75)"),L.addColorStop(.45,"rgba(255,255,255,.16)"),L.addColorStop(1,"rgba(255,255,255,0)"),k.fillStyle=L,k.fillRect(0,0,64,64)}),G=1/Math.tan(Sn.degToRad(12)),_=(k,L,H)=>{let j=new Fe().setAttribute("position",new fe(k.flat(),3));H&&j.setAttribute("color",new fe(new Float32Array(k.length*3),3));let D=new rr(j,new Ls({map:S,size:L*G,vertexColors:!!H,color:H?16777215:14281215,transparent:!0,depthWrite:!1,blending:Qi}));return D.renderOrder=5,D},A=_(xo.map(k=>[k.x,si-3,k.y]),26,!0);n.add(A);let C=new Ce,E=new Ce;{let k=5,L=()=>(k=k*16807%2147483647)/2147483647,H=[],j=[],D=[];_h.forEach((K,U)=>{let Z=_h[(U+1)%_h.length];H.push(K.x,si,K.y,Z.x,si,Z.y,K.x,si,K.y,K.x,si-K.len,K.y);for(let z=5;z<=K.len;z+=5.5)(L()<.1?D:j).push([K.x+L()*2-1,si-z,K.y+L()*2-1])}),C.add(new jo(new Fe().setAttribute("position",new fe(H,3)),new io({color:12897492,transparent:!0,opacity:.55}))),E.add(_(j,7),_(D,17)),C.add(E),n.add(C)}let F=(k,L,H,j)=>{R.setColorAt(k,L?H.clone().lerp(new re(1,1,1),.55):b),i.uniforms.uLampCol.value[k].copy(H).multiplyScalar(L?j:0);let D=L?H:new re(0,0,0);A.geometry.attributes.color.setXYZ(k,D.r,D.g,D.b)},O=()=>{R.instanceColor.needsUpdate=!0,A.geometry.attributes.color.needsUpdate=!0},N={season:!1,sople:!1},X=()=>{C.visible=N.season,E.visible=N.sople,i.uniforms.uIcicles.value=N.season&&N.sople?.18:0};return X(),{group:n,set(k,L,H=[255,214,165],j=1){if(k==="sople"){N.sople=L,X();return}xo.forEach((D,K)=>{let U=K<xr.length;(U?D.group!==k:k!=="led_front")||F(K,L,zm(H),(U?190:260)*(.25+.75*j))}),O()},setLeds(k){k.forEach((L,H)=>F(xr.length+H,Math.max(...L)>6,zm(L),260)),O()},setSeason(k){N.season=k,X()}}}function Sf(i,t,e=30){let n=null,s=e;for(let{id:r,rect:[o,l,a,c]}of wi){let u=Math.hypot(Math.max(o-i,0,i-a),Math.max(l-t,0,t-c));u<s&&(s=u,n=r)}return n}function Eh(i){let{rect:t}=wi.find(n=>n.id===i),e=[0,1,2,3].map(n=>{let s=n%2,r=1-s,o=n<2?-1:1,l=wi.filter(c=>c.id!==i&&c.rect[r]<t[r+2]&&c.rect[r+2]>t[r]).map(c=>o*(c.rect[(n+2)%4]-t[n])).filter(c=>c>=0),a=o<0?t[n]:(s?Se.d:Se.w)-t[n];return Math.abs(Math.min(32,a,...l))});return{rect:t,walls:e}}var qs=nt,Gm=["pasek_salon","pasek_rtv","choinka","domki"];for(let i of["clipping_planes_pars_vertex","clipping_planes_pars_fragment"])Me[i]=Me[i].replace(/(?<!centroid )varying vec3 vClipPosition/,"centroid varying vec3 vClipPosition");async function Vm(i){let t=await new ha().loadAsync(i);return t.colorSpace=me,t.anisotropy=16,t}function Wm(i,t){let{wallHeight:e,elevation:n,azimuth:s,labels:r,names:o={},mirror:l,interactive:a,onTap:c,onZoom:u,orientation:h}=t,f=new lh({antialias:!0,alpha:!0});f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.shadowMap.enabled=!0,f.shadowMap.type=cr,i.appendChild(f.domElement),f.domElement.style.display="block";let d=new sr,p=new Ce;p.position.set(-Se.w/2,0,-Se.d/2);let v=new Ce;v.add(p),l&&(v.scale.x=-1),d.add(v);let m=km(p),g={},y={eye:($,at)=>Math.min(1,1/((g[$]??1)+at))},T=new Map,b=($,at={})=>{let xt=$+JSON.stringify(at);return T.has(xt)||T.set(xt,new pe({color:$,roughness:.8,...at})),T.get(xt)},R=($,at,xt=!0)=>{let bt=new ze($,at);return bt.castShadow=bt.receiveShadow=xt,p.add(bt),bt};{let $=[],at=[],xt=[],bt=new re;for(let{tag:yt,dir:Ot,pts:Tt}of bf(e)){let Vt=Math.max(...Tt.map(Qt=>Qt[2]));yt==="deck"?bt.set(Ot[2]>0?11117723:9209727):Ot[2]>0&&Vt===e?bt.set(4014924):Vt===0&&Ot[2]>0?bt.set(9402979):Vt<=0?bt.set(10130570):bt.set(15855336);let Zt=[Tt[0],Tt[3],Tt[2],Tt[1]];for(let Qt of[0,1,2,0,2,3])$.push(Zt[Qt][0],Zt[Qt][2],Zt[Qt][1]),at.push(Ot[0],Ot[2],Ot[1]),xt.push(bt.r,bt.g,bt.b)}let ut=new Fe;ut.setAttribute("position",new fe($,3)),ut.setAttribute("normal",new fe(at,3)),ut.setAttribute("color",new fe(xt,3)),R(ut,m.apply(new pe({vertexColors:!0,roughness:.9})))}let w=$=>{let ut=document.createElement("canvas");ut.width=2*525,ut.height=1750;let yt=ut.getContext("2d"),Ot=31,Tt=()=>(Ot=Ot*16807%2147483647)/2147483647;for(let Zt=0;Zt<10;Zt++)for(let Qt=0;Qt<2;Qt++){let se=Qt*525,ue=(9-Zt)*175;yt.save(),yt.beginPath(),yt.rect(se,ue,525,175),yt.clip(),yt.fillStyle=$.base,yt.fillRect(se,ue,525,175);for(let ce=0;ce<16;ce++){yt.save(),yt.translate(se+Tt()*525,ue+Tt()*175),yt.scale(525*(.08+Tt()*.2),175*(.15+Tt()*.35));let ae=yt.createRadialGradient(0,0,0,0,0,1),xe=Tt()<.5?"120,114,108":"230,227,222";ae.addColorStop(0,`rgba(${xe},.16)`),ae.addColorStop(1,`rgba(${xe},0)`),yt.fillStyle=ae,yt.fillRect(-1,-1,2,2),yt.restore()}if($.waves==="all"||Zt>=4&&Zt<7)for(let ce=0;ce<9;ce++){let ae=ue+(ce+.5)*175/9,xe=3+Tt()*4,ke=Tt()*6;for(let[Ae,on]of[[0,"rgba(95,89,83,.28)"],[4,"rgba(255,253,248,.3)"]]){yt.beginPath();for(let we=0;we<=525;we+=15)yt.lineTo(se+we,ae+Ae+Math.sin(we/60+ke)*xe+Math.sin(we/23+ke*2)*1.5);yt.strokeStyle=on,yt.lineWidth=3,yt.stroke()}}yt.restore()}yt.fillStyle=$.joint;for(let Zt=0;Zt<=10;Zt++)yt.fillRect(0,Zt*175-2,2*525,4);for(let Zt=0;Zt<=2;Zt++)yt.fillRect(Zt*525-2,0,4,1750);let Vt=new Rn(ut);return Vt.colorSpace=me,Vt.wrapS=Vt.wrapT=Tn,Vt.anisotropy=8,Vt},x=$=>new pe({map:w($),roughness:.45,side:Ee}),S=x({base:"#dedbd6",joint:"#6f6962"}),G=x({base:"#aba7a2",joint:"#7c7771",waves:"all"}),_=({room:$,n:at,at:xt,span:[bt,ut],joint:yt,door:Ot,z:[Tt,Vt]=[0,e-.2],zJoint:Zt=0},Qt)=>{let se=at==="n"||at==="s",ue=at==="s"||at==="e"?1:-1,ce=Ot?[[Ot[1],Tt],[ut,Tt],[ut,Vt],[bt,Vt],[bt,Un],[Ot[1],Un]]:[[bt,Tt],[ut,Tt],[ut,Vt],[bt,Vt]],ae=new Mi(new Ie(ce.map(([ye,je])=>new Ft(ye,je)))),{position:xe,uv:ke,normal:Ae}=ae.attributes,on=xt+ue*.4;for(let ye=0;ye<xe.count;ye++){let je=xe.getX(ye),Ge=xe.getY(ye);ke.setXY(ye,(je-yt)/150,(Ge-Zt)/250),se?(xe.setXYZ(ye,je,Ge,on),Ae.setXYZ(ye,0,0,ue)):(xe.setXYZ(ye,on,Ge,je),Ae.setXYZ(ye,ue,0,0))}let we=R(ae,Qt,!1);return we.receiveShadow=!0,we.userData.tap=["surface",$],{m:we,wall:[se?1:0,xt]}};for(let $ of Kp){let{m:at,wall:xt}=_($,S);at.userData.wall=xt}let A=[S,G];{let{room:$,rect:[at,xt,bt,ut],h:yt}=Pa,Ot=R(new Pe(bt-at,yt,ut-xt),b(10131089));Ot.position.set((at+bt)/2,yt/2,(xt+ut)/2),Ot.userData.tap=["surface",$],_({room:$,n:"w",at,span:[xt,ut],joint:ut-75,z:[0,yt],zJoint:yt},G),_({room:$,n:"s",at:ut,span:[at,bt],joint:at,z:[0,yt],zJoint:yt},G);let Tt=G.clone();Tt.color.setScalar(.8);let Vt=new Xe(bt-at,ut-xt).rotateX(-Math.PI/2).translate((at+bt)/2,yt+.1,(xt+ut)/2);for(let se=0,ue=Vt.attributes.position;se<ue.count;se++)Vt.attributes.uv.setXY(se,(ue.getZ(se)-(ut-75))/150,(ue.getX(se)-at+3)/250);A.push(Tt);let Zt=R(Vt,Tt,!1);Zt.receiveShadow=!0,Zt.userData.tap=["surface",$],R(new Pe(1.2,1.2,ut-xt),new pe({color:14210252,roughness:.35,metalness:.3})).position.set(at,yt,(xt+ut)/2)}let C=im({root:p,mat:b,wallHeight:e,ambient:y,surfaces:A}),E={gres:{seed:41,tones:["#a8a29e","#a19b97","#aea9a5","#9b9591","#a6a19e"],dark:"98,90,85",light:"205,201,197",grain:["#776d66","#dbd6d0"],knots:.25,joint:"#2c2322",jointPx:6},panel:{seed:97,tones:["#c3bbb0","#bdb5aa","#c9c1b6","#b8b0a5","#c1b9ae"],dark:"118,107,95",light:"226,220,211",grain:["#8b7f72","#e6e0d6"],knots:.55,joint:"#4a4139",jointPx:4}},F=240,O=$=>{let xt=2048/F,bt=document.createElement("canvas");bt.width=bt.height=2048;let ut=bt.getContext("2d"),yt=$.seed,Ot=()=>(yt=yt*16807%2147483647)/2147483647,Tt=20*xt,Vt=120*xt,Zt=$.tones,Qt=document.createElement("canvas");Qt.width=Math.ceil(Tt),Qt.height=Math.ceil(Vt);let se=Qt.getContext("2d");for(let ue=0;ue<12;ue++)for(let ce=0;ce<2;ce++){se.globalAlpha=1,se.fillStyle=Zt[Math.floor(Ot()*Zt.length)],se.fillRect(0,0,Tt,Vt);for(let xe=0;xe<9;xe++){let ke=Ot()*Tt,Ae=Ot()*Vt,on=Tt*(.08+Ot()*.2),we=Vt*(.12+Ot()*.3);se.save(),se.translate(ke,Ae),se.scale(on,we);let ye=se.createRadialGradient(0,0,0,0,0,1),je=Ot()<.62;ye.addColorStop(0,`rgba(${je?$.dark:$.light},.22)`),ye.addColorStop(1,`rgba(${je?$.dark:$.light},0)`),se.fillStyle=ye,se.fillRect(-1,-1,2,2),se.restore()}for(let xe=0;xe<170;xe++){let ke=Ot()*Tt,Ae=Ot()*Vt,on=Vt*(.05+Ot()*.3),we=Ot()*6-3;se.globalAlpha=.08+Ot()*.18,se.strokeStyle=$.grain[Ot()<.7?0:1],se.lineWidth=.6+Ot()*1.1,se.beginPath(),se.moveTo(ke,Ae),se.quadraticCurveTo(ke+we,Ae+on/2,ke,Ae+on),se.stroke()}if(Ot()<$.knots){let xe=Tt*(.25+Ot()*.5),ke=Vt*(.1+Ot()*.8);for(let Ae=4;Ae>0;Ae--)se.globalAlpha=.08,se.fillStyle="#5d524b",se.beginPath(),se.ellipse(xe,ke,Ae*2.2,Ae*5,0,0,7),se.fill()}let ae=(ue%2*40+ce*120)*xt;for(let xe of[ae,ae-2048])ut.drawImage(Qt,ue*Tt,xe),ut.fillStyle=$.joint,ut.fillRect(ue*Tt,xe-$.jointPx/2,Tt,$.jointPx)}ut.fillStyle=$.joint;for(let ue=0;ue<=12;ue++)ut.fillRect(ue*Tt-$.jointPx/2,0,$.jointPx,2048);return bt},N={marmur:{seed:23,origin:[804,852],base:["#e9e5e0","#e6e2dd","#ebe8e3"],joint:"#6b645c",jointPx:5},beton:{seed:61,origin:[600,804],base:["#b4afa9","#b1aca6","#b7b2ac"],joint:"#4d4843",jointPx:5},jasny:{seed:13,origin:[152,312],base:["#d8d2c9","#d5cfc6","#dbd5cc"],joint:"#5a5048",jointPx:5},bialy:{seed:7,origin:[872,675.5],base:["#e8e5e0"],joint:"#4a3a30",jointPx:5}},X=($,at)=>{let ut=document.createElement("canvas");ut.width=ut.height=2048;let yt=ut.getContext("2d"),Ot=at.seed,Tt=()=>(Ot=Ot*16807%2147483647)/2147483647,Vt=(Qt,se,ue,ce,ae,xe)=>{yt.save(),yt.translate(Qt,se),yt.scale(ue,ce);let ke=yt.createRadialGradient(0,0,0,0,0,1);ke.addColorStop(0,`rgba(${ae},${xe})`),ke.addColorStop(1,`rgba(${ae},0)`),yt.fillStyle=ke,yt.fillRect(-1,-1,2,2),yt.restore()},Zt=(Qt,se,ue,ce,ae)=>{let xe=ue,ke=[],Ae=[],on=Math.ceil(ce/9);for(let we=0;we<=on;we++){let ye=Math.sin(Math.PI*we/on),je=ae*ye*(.35+Tt()*.65)+.6;ue+=(Tt()-.5)*.7+(xe-ue)*.25,Qt+=Math.cos(ue)*9,se+=Math.sin(ue)*9;let Ge=-Math.sin(ue),an=Math.cos(ue);ke.push([Qt+Ge*je,se+an*je]),Ae.unshift([Qt-Ge*je*.6,se-an*je*.6])}yt.beginPath(),[...ke,...Ae].forEach(([we,ye],je)=>je?yt.lineTo(we,ye):yt.moveTo(we,ye)),yt.closePath(),yt.fillStyle="rgba(168,154,142,.55)",yt.fill(),yt.beginPath(),ke.forEach(([we,ye],je)=>je?yt.lineTo(we,ye):yt.moveTo(we,ye)),yt.strokeStyle="rgba(128,108,94,.6)",yt.lineWidth=1.8,yt.stroke()};for(let Qt=0;Qt<4;Qt++)for(let se=0;se<4;se++){let ue=Qt*512,ce=se*512;if(yt.save(),yt.beginPath(),yt.rect(ue,ce,512,512),yt.clip(),yt.fillStyle=at.base[Math.floor(Tt()*at.base.length)],yt.fillRect(ue,ce,512,512),$==="marmur"){let ae=(Tt()<.7?.95:2.2)+(Tt()-.5)*.4;Zt(ue+Tt()*512*.45,ce-10,ae,512*(.8+Tt()*.6),13),Tt()<.75&&Zt(ue+Tt()*512,ce+Tt()*512*.4,ae+.3,512*(.4+Tt()*.5),7);for(let xe=0;xe<2;xe++)Zt(ue+Tt()*512,ce+Tt()*512,ae-.8+Tt(),512*(.2+Tt()*.4),1.5)}else if($==="beton"){for(let ae=0;ae<26;ae++)Vt(ue+Tt()*512,ce+Tt()*512,512*(.08+Tt()*.25),512*(.06+Tt()*.18),Tt()<.5?"128,119,110":"214,208,199",.09);yt.fillStyle="rgba(96,88,80,.22)";for(let ae=0;ae<160;ae++)yt.fillRect(ue+Tt()*512,ce+Tt()*512,1.5,1.5)}yt.restore()}yt.fillStyle=at.joint;for(let Qt=0;Qt<=4;Qt++)yt.fillRect(Qt*512-at.jointPx/2,0,at.jointPx,2048),yt.fillRect(0,Qt*512-at.jointPx/2,2048,at.jointPx);return ut},k=$=>{let at=new Rn(E[$]?O(E[$]):X($,N[$]));return at.colorSpace=me,at.wrapS=at.wrapT=Tn,at.anisotropy=8,at},L=Object.fromEntries([...Object.keys(E),...Object.keys(N)].map($=>[$,k($)])),H=new Map;for(let $ of wi){let[at,xt,bt,ut]=$.rect,Ot=[$.poly||[[at,xt],[bt,xt],[bt,ut],[at,ut]],...($.progi||[]).map(([xe,ke,Ae,on])=>[[xe,ke],[Ae,ke],[Ae,on],[xe,on]])],Tt=new Mi(Ot.map(xe=>new Ie(xe.map(([ke,Ae])=>new Ft(ke,-Ae))))).rotateX(-Math.PI/2),Vt=Tt.attributes.uv,Zt=Tt.attributes.position,Qt=F,[se,ue]=N[$.floor]?.origin||[0,0];for(let xe=0;xe<Vt.count;xe++)Vt.setXY(xe,(Zt.getX(xe)-se)/Qt,(Zt.getZ(xe)-ue)/Qt);let ce=new pe({map:L[$.floor],roughness:.85}),ae=R(Tt,ce,!1);ae.receiveShadow=!0,ae.position.y=.3,ae.userData.tap=["surface",$.id],H.set($.id,ae),$.id==="wc"&&A.push(ae.material),r&&p.add(dt(o[$.id]||$.name,...$.label||[(at+bt)/2,(xt+ut)/2]))}let j=om({root:p,mat:b,wallHeight:e,ambient:y,floor:H.get("sypialnia").material}),D=cm({root:p,mat:b,wallHeight:e,ambient:y,floor:H.get("pokoj_pn").material}),K=hm({root:p,mat:b,wallHeight:e,ambient:y,floor:H.get("pokoj_pd").material}),U=um({root:p,mat:b,wallHeight:e,ambient:y,floor:H.get("lazienka").material}),Z=fm({root:p,mat:b,wallHeight:e,ambient:y,floor:H.get("wiatrolap").material}),z=dm({root:p,mat:b,wallHeight:e,ambient:y,floor:H.get("garderoba").material}),J=mm({root:p,mat:b,wallHeight:e,floor:H.get("spizarnia").material}),tt=vm({root:p,mat:b,wallHeight:e,ambient:y,floors:["salon","jadalnia","kuchnia","przedpokoj"].map($=>H.get($).material)});Om(R,m),Fm(R,m);let ct=wm(p,m),_t=()=>{C.refreshShadows(),j.refreshShadows(),D.refreshShadows(),K.refreshShadows(),U.refreshShadows(),Z.refreshShadows(),z.refreshShadows(),tt.refreshShadows()};function dt($,at,xt){let bt=document.createElement("canvas"),ut=bt.getContext("2d"),yt="600 40px system-ui, sans-serif";ut.font=yt,bt.width=Math.ceil(ut.measureText($).width)+36,bt.height=60,ut.font=yt,ut.fillStyle="rgba(25,30,38,.72)",ut.beginPath(),ut.roundRect(0,0,bt.width,60,30),ut.fill(),ut.fillStyle="#fff",ut.textAlign="center",ut.textBaseline="middle",ut.fillText($,bt.width/2,32);let Ot=new Rn(bt);Ot.colorSpace=me;let Tt=new $o(new eo({map:Ot,depthTest:!1}));return Tt.position.set(at,e,xt),Tt.scale.set(bt.width*.42,bt.height*.42,1),Tt.renderOrder=10,Tt}let St=($,at)=>{let xt=document.createElement("canvas");xt.width=xt.height=256;let bt=xt.getContext("2d");bt.fillStyle=$,bt.fillRect(0,0,256,256);let ut=7,yt=()=>(ut=ut*16807%2147483647)/2147483647;for(let Ot=0;Ot<90;Ot++){let Tt=yt()*256,Vt=.6+yt()*2.2,Zt=yt()*6-3;bt.strokeStyle=at[Ot%at.length],bt.lineWidth=Vt,bt.globalAlpha=.25+yt()*.5,bt.beginPath(),bt.moveTo(Tt,0),bt.bezierCurveTo(Tt+Zt,80,Tt-Zt,170,Tt,256),bt.stroke()}return xt},ot=($,at)=>{let xt=new Rn($);return xt.colorSpace=me,xt.wrapS=xt.wrapT=Tn,xt.repeat.set(...at),new pe({map:xt,roughness:.6})},W=St("#b57d35",["#8a5418","#d29c4e","#70420f"]),V=St("#f3f0ec",["#dfdad4","#fcfbf9","#cdc7c0"]),P=m.apply(ot(W,[1/90,1/90])),Y=m.apply(ot(W,[1,1])),Q=ot(V,[1/100,1/100]),it=b(11842480,{metalness:.15,roughness:.4}),st=($,at,xt,bt,ut,yt,Ot,Tt)=>{let Vt=new Ie;Vt.moveTo(at,0),Vt.lineTo(at,Un),Vt.lineTo(xt,Un),Vt.lineTo(xt,0),Vt.lineTo(ut,0),Vt.lineTo(ut,Un-5),Vt.lineTo(bt,Un-5),Vt.lineTo(bt,0),Vt.closePath();let Zt=new We(Vt,{depth:Ot-yt,bevelEnabled:!1}),Qt=R(Zt,Tt);$?Qt.position.z=yt:(Qt.rotation.y=-Math.PI/2,Qt.position.x=Ot)},mt=($,at,xt,bt,ut,yt,Ot)=>{let Tt=new Ie,Vt=5,Zt=Un+Vt;Tt.moveTo(at-Vt,0),Tt.lineTo(at-Vt,Zt),Tt.lineTo(xt+Vt,Zt),Tt.lineTo(xt+Vt,0),Tt.lineTo(ut,0),Tt.lineTo(ut,Un-5),Tt.lineTo(bt,Un-5),Tt.lineTo(bt,0),Tt.closePath();let Qt=R(new We(Tt,{depth:1.2,bevelEnabled:!1}),Q),se=Ot>0?yt:yt-1.2;Qt.userData.wall=[$?1:0,yt],$?Qt.position.z=se:(Qt.rotation.y=-Math.PI/2,Qt.position.x=se+1.2)},It=Un-6,gt=.155,q=[[.179,.206],[.327,.353],[.472,.501],[.619,.649],[.766,.797]],jt=new pe({color:15923450,emissive:14675698,emissiveIntensity:.32,transparent:!0,opacity:.9,roughness:.3}),Xt=$=>{let bt=document.createElement("canvas");bt.width=512,bt.height=1280;let ut=bt.getContext("2d"),yt=gt*512;for(let Tt=0;Tt<1280;Tt+=160)ut.save(),ut.translate(0,Tt+160),ut.rotate(-Math.PI/2),ut.drawImage(V,0,0,160,512),ut.restore();for(let Tt of[0,512-yt])ut.drawImage(V,0,0,80,256,Tt,0,yt,1280);let Ot=(Tt,Vt=.45,Zt=2)=>{ut.fillStyle=`rgba(70,64,58,${Vt})`,ut.fillRect(yt,Tt,512-2*yt,Zt)};return Ot(.061*1280),Ot(.916*1280),ut.fillStyle="rgba(60,55,50,.7)",ut.fillRect(yt-1,0,3,1280),ut.fillRect(512-yt-2,0,3,1280),q.slice($).forEach(([Tt,Vt])=>{ut.fillStyle="rgba(95,86,78,.10)",ut.fillRect(yt,Tt*1280,512-2*yt,(Vt-Tt)*1280),Ot(Tt*1280,.65,3),Ot(Vt*1280,.65,3)}),bt},Kt=new Map,Wt=($,at)=>{let xt=new Ce,bt=new Ie,ut=gt*$;bt.moveTo(0,0),bt.lineTo($,0),bt.lineTo($,It),bt.lineTo(0,It),bt.closePath();for(let[Ot,Tt]of q.slice(0,at)){let Vt=It*(1-Ot),Zt=It*(1-Tt),Qt=new Fn;Qt.moveTo(ut,Zt),Qt.lineTo(ut,Vt),Qt.lineTo($-ut,Vt),Qt.lineTo($-ut,Zt),Qt.closePath(),bt.holes.push(Qt);let se=new ze(new Pe($-2*ut,Vt-Zt,1.2),jt);se.position.set($/2,(Zt+Vt)/2,0),xt.add(se)}Kt.has(at)||Kt.set(at,Xt(at));let yt=new ze(new We(bt,{depth:4,bevelEnabled:!1}).translate(0,0,-2),ot(Kt.get(at),[1/$,1/It]));return yt.material.map.anisotropy=8,yt.castShadow=yt.receiveShadow=!0,xt.add(yt),xt},ht=($,at,xt)=>($.userData.tap=[at,xt],$),lt=new Map;for(let $ of gr){let at=$.closed[0]!==0,[xt,bt]=$.hinge,ut=mr.find(([we,ye,je,Ge])=>xt>=we&&xt<=je&&bt>=ye&&bt<=Ge),yt=at?xt:bt,Ot=yt+(at?$.closed[0]:$.closed[1])*$.w,Tt=at?bt:xt,Vt=-(at?$.swing[1]:$.swing[0]),Zt=at?ut[3]-ut[1]:ut[2]-ut[0],Qt=$.exterior?12:Zt,[se,ue]=[Tt,Tt+Vt*Qt].sort((we,ye)=>we-ye),[ce,ae]=at?[ut[0],ut[2]]:[ut[1],ut[3]];if(st(at,ce,ae,Math.min(yt,Ot),Math.max(yt,Ot),se,ue,$.exterior?b(3093559):Q),!$.exterior)for(let[we,ye]of[[se,-1],[ue,1]])mt(at,ce,ae,Math.min(yt,Ot),Math.max(yt,Ot),we,ye);let xe=ht(new Ce,"door",$.id);xe.position.set(xt,0,bt),xe.userData.wall=[at?1:0,Tt],p.add(xe);let ke=Math.atan2(-$.closed[1],$.closed[0]),Ae=-Math.sign(Math.sin(ke)*$.swing[0]+Math.cos(ke)*$.swing[1]),on=(we,ye,je,Ge,an)=>{let mn=new ze(we,ye);mn.position.set(je,Ge,an),mn.castShadow=mn.receiveShadow=!0,xe.add(mn)};if($.exterior){on(new Pe($.w,It,4),b(3685954),$.w/2,It/2+.8,Ae*2);let we=(Ge,an,mn)=>on(new We(new Ie(Ge.map(Sr=>new Ft(...Sr))),{depth:an,bevelEnabled:!1}).translate(0,0,-an/2),mn,0,0,Ae*2),ye=Ge=>30+22*((Ge-98)/68)**2,je=18;for(let[Ge,an]of[[30,58],[63,93],[99,129],[136,166]])for(let[mn,Sr,To]of[[0,4.8,b(12894909,{roughness:.4})],[3.2,5.2,b(11123910,{roughness:.12})]])we([[ye(Ge)+mn,Ge+mn],[ye(Ge)+je-mn,Ge+mn],[ye(an)+je-mn,an-mn],[ye(an)+mn,an-mn]],Sr,To)}else{let we=Wt($.w,$.glass);we.position.set(0,.8,Ae*2),xe.add(we)}for(let we of[-1,1]){let ye=Ae*2+we*2.4;on(new Pe(5,5,.8),it,$.w-6,105,ye),on(new Pe(5,5,.8),it,$.w-6,98,ye),on(new Pe(1.6,1.6,4),it,$.w-6,105,ye+we*2),on(new Pe(13,1.6,1.4),it,$.w-11.7,105,ye+we*4)}lt.set($.id,we=>{let ye=Sn.degToRad(we),je=$.closed[0]*Math.cos(ye)+$.swing[0]*Math.sin(ye),Ge=$.closed[1]*Math.cos(ye)+$.swing[1]*Math.sin(ye);xe.rotation.y=Math.atan2(-Ge,je)})}{let $=Vs,at=Wt($.y1-$.y0,$.glass),xt=($.y1-$.y0)/2;at.rotation.y=-Math.PI/2,p.add(at);let bt=R(new Pe(2,30,3),it),ut=R(new Pe(7.5,13,$.y1-$.y0+$.travel+6),Q);ut.position.set($.x+.2,Un+6,($.y0+$.y1-$.travel)/2),ht(at,"door",$.id),at.userData.wall=bt.userData.wall=ut.userData.wall=[0,$.x];let yt=[-1,1].map(Ot=>[Ot,R(new Pe(1.5,16,4),it)]);for(let[,Ot]of yt)Ot.userData.wall=[0,$.x];lt.set($.id,Ot=>{let Tt=($.y0+$.y1)/2-Ot*$.travel;at.position.set($.x+1.8,4,Tt-xt);for(let[Vt,Zt]of yt)Zt.position.set($.x-.7,Un-1,Tt+Vt*28);bt.position.set($.x-1,103,Tt+xt-6)})}let Et=new pe({color:10474741,transparent:!0,opacity:.32,roughness:.1,depthWrite:!1}),I=b(15921388,{roughness:.4}),M=($,at,xt,bt,ut=[[xt,$-xt]])=>{let yt=new Ie;yt.moveTo(0,0),yt.lineTo($,0),yt.lineTo($,at),yt.lineTo(0,at),yt.closePath();for(let[Tt,Vt]of ut){let Zt=new Fn;Zt.moveTo(Tt,xt),Zt.lineTo(Tt,at-xt),Zt.lineTo(Vt,at-xt),Zt.lineTo(Vt,xt),Zt.closePath(),yt.holes.push(Zt)}let Ot=new ze(new We(yt,{depth:bt,bevelEnabled:!1}).translate(0,0,-bt/2),P);return Ot.castShadow=Ot.receiveShadow=!0,Ot},rt=($,at)=>{let xt=new ze(new Xe($,at),Et);return xt.position.set($/2,at/2,0),xt},Pt=($,at,xt,bt,ut,yt,Ot,Tt)=>{let Vt=new ze(new Pe(at,xt,bt),Tt);return Vt.position.set(ut,yt,Ot),Vt.castShadow=Vt.receiveShadow=!0,$.add(Vt),Vt},pt=(()=>{let $=document.createElement("canvas");$.width=256,$.height=32;let at=$.getContext("2d");return at.drawImage(W,0,0,256,256,0,0,256,32),at.fillStyle="rgba(255,230,180,.35)",at.fillRect(0,2,256,5),at.fillStyle="rgba(50,25,0,.55)",at.fillRect(0,26,256,6),$})();for(let $ of yi){let[at,xt,bt,ut]=$.rect,yt=$.outer==="n"||$.outer==="s",Ot=yt?bt-at:ut-xt,Tt=$.z1-$.z0,Vt=ht(new Ce,"shutter",$.id),[Zt,Qt,se]={n:[at,xt,0],s:[bt,ut,Math.PI],e:[bt,xt,-Math.PI/2],w:[at,ut,Math.PI/2]}[$.outer];Vt.position.set(Zt,$.z0,Qt),Vt.rotation.y=se,Vt.userData.wall=yt?[1,xt]:[0,at],p.add(Vt);let ue=$.outer==="s"||$.outer==="w",ce=$.sashes.length,ae=Ot/ce,xe=$.sashes.map((Ge,an)=>[an*ae,(an+1)*ae]),ke=M(Ot,Tt,6,7,xe.map(([Ge,an],mn)=>[Ge+(mn?3:6),an-(mn<ce-1?3:6)]));ke.position.z=$.depth,Vt.add(ke),$.sashes.forEach((Ge,an)=>{let[mn,Sr]=xe[ue?ce-1-an:an],To=mn+(mn===0?4:1),Of=Sr-(Sr===Ot?4:1),Xa=Of-To,qa=Tt-8;if(!Ge){let Ya=rt(Xa,qa);Ya.position.set((To+Of)/2,Tt/2,$.depth),Vt.add(Ya);return}let Ao=ht(new Ce,"window",Ge);Ao.position.set(To,4,$.depth+($.psk?7.5:4.5));let B0=M(Xa,qa,$.psk?8:7,5);Ao.add(B0,rt(Xa,qa));let z0=mn===0&&ce>1?Xa-3.5:3.5;Pt(Ao,2,12,2.5,z0,Math.min(qa*.45,100),4,it),Vt.add(Ao),lt.set(`okno:${Ge}`,Ya=>{Ao.rotation.x=Sn.degToRad(Ya)})});let Ae=Math.min(17,Tt*.22),on=$.depth-4.5,we=ht(new Ce,"shutter",$.id);Pt(we,Ot,Ae,on,Ot/2,Tt-Ae/2,on/2,Y);for(let Ge of[2,Ot-2])Pt(we,4,Tt-Ae,5,Ge,(Tt-Ae)/2,6,Y);let ye=new Rn(pt);ye.colorSpace=me,ye.wrapS=ye.wrapT=Tn;let je=Pt(we,Ot-6,1,2,Ot/2,0,6,m.apply(new pe({map:ye,roughness:.6})));if(Vt.add(we),lt.set(`roleta:${$.id}`,Ge=>{let an=Math.max(0,Math.min(1,Ge))*(Tt-Ae);je.visible=an>.5,je.scale.y=Math.max(an,.5),je.position.y=Tt-Ae-an/2,ye.repeat.set(1,an/5.5)}),$.z0>0){let Ge=yt?ut-xt:bt-at;Pt(Vt,Ot+8,3,14,Ot/2,1.5,Ge+2,$.id.startsWith("pokoj_")?Y:I)}}let Lt=new ua(16777215,10131087,1.9);d.add(Lt);let Dt=new lo(16774374,1.15);Dt.position.set(-600,1400,700),Dt.castShadow=!0,Dt.shadow.mapSize.set(2048,2048),Object.assign(Dt.shadow.camera,{left:-950,right:950,top:950,bottom:-950,near:200,far:3200}),Dt.shadow.bias=-4e-4,Dt.shadow.normalBias=1.2,d.add(Dt);let wt=new lo(16777215,.75);wt.position.set(-350,1400,500),d.add(wt);{let at=[[2,2],[Se.w-2,2],[Se.w-2,Se.d-2],[932.5,Se.d-2],[932.5,892],[383.5,892],[383.5,Se.d-2],[2,Se.d-2]],xt=new ze(new Mi(new Ie(at.map(([bt,ut])=>new Ft(bt,-ut)))).rotateX(-Math.PI/2),new pn({colorWrite:!1,depthWrite:!1,side:Ee}));if(xt.position.set(-Se.w/2,e-.8,-Se.d/2),l&&(xt.scale.x=-1,xt.position.x*=-1),xt.castShadow=!0,d.add(xt),h!==void 0){let bt=ii.over,ut=new Ie([[-bt,-bt],[Se.w+bt,-bt],[Se.w+bt,Se.d+bt],[-bt,Se.d+bt]].map(([Vt,Zt])=>new Ft(Vt,-Zt)));ut.holes.push(new Fn(at.map(([Vt,Zt])=>new Ft(Vt,-Zt))));let yt=new ze(new Mi(ut).rotateX(-Math.PI/2),xt.material);yt.position.copy(xt.position).setY(ii.soffit),yt.scale.copy(xt.scale),yt.castShadow=!0;let Ot=[];for(let{dir:Vt,pts:Zt}of bf(e)){let[Qt,se]=[0,1].map(ae=>(Zt[0][ae]+Zt[2][ae])/2),ue=[Qt+Vt[0]*5,se+Vt[1]*5];if(!Vt[2]&&Zt.some(ae=>ae[2]>0)&&(ue[0]<0||ue[1]<0||ue[0]>Se.w||ue[1]>Se.d||ue[0]>383.5&&ue[0]<932.5&&ue[1]>894))for(let ae of[0,1,2,0,2,3])Ot.push(Zt[ae][0]-Vt[0]*4,Zt[ae][2],Zt[ae][1]-Vt[1]*4)}let Tt=new ze(new Fe().setAttribute("position",new fe(Ot,3)),xt.material);Tt.position.copy(xt.position).setY(0),Tt.scale.copy(xt.scale),Tt.castShadow=!0,d.add(yt,Tt)}}let Mt=new Vn(24,1,100,2e4),qt=[];for(let $ of[-Se.w/2,Se.w/2])for(let at of[-Se.d/2-260,Se.d/2+120])for(let xt of[-47,e])qt.push(new qs($,xt,at));let Gt=[];{let $=Se.w/2+ii.over+5,at=Se.d/2+ii.over+5;for(let xt of[-$,$])for(let bt of[-at,at])for(let ut of[-47,ii.fascia])Gt.push(new qs(xt,ut,bt));for(let xt of[-190,190])Gt.push(new qs(xt,627,0))}let et=!1,Ct=!1,kt=new qs(0,0,-50),Ht=3e3,$t=($,at)=>{let xt=Sn.degToRad($),bt=Sn.degToRad(at);Mt.position.set(Math.sin(bt)*Math.cos(xt),Math.sin(xt),Math.cos(bt)*Math.cos(xt)).multiplyScalar(Ht).add(kt),Mt.lookAt(kt),Mt.updateMatrixWorld()},vt=50,zt=$=>{let[at,xt,bt,ut]=te.rect,yt=[];for(let Ot of[at,bt])for(let Tt of[xt,ut])for(let Vt of[0,e])yt.push(p.localToWorld(new qs(Ot,Vt,Tt)));p.localToWorld(kt.set((at+bt)/2,e*.36,(xt+ut)/2)),Ht=1500;for(let Ot=0;Ot<6;Ot++){let Tt=0;for(let Vt=0;Vt<360;Vt+=30){$t(vt,Vt);for(let Zt of yt){let Qt=Zt.clone().project(Mt);Tt=Math.max(Tt,Math.abs(Qt.x),Math.abs(Qt.y))}}Ht*=Tt/.9}$t(vt,$)},Ut=()=>{if(te)return zt(gn.getAzimuthalAngle()*Sn.RAD2DEG);let $=et?9:n,at=et?24:s,xt=et?Gt:qt;kt.set(0,0,-50);for(let bt=0;bt<8;bt++){$t($,at);let ut=xt.map(Qt=>Qt.clone().project(Mt)),yt=ut.map(Qt=>Qt.x),Ot=ut.map(Qt=>Qt.y),Tt=(Math.max(...yt)+Math.min(...yt))/2,Vt=(Math.max(...Ot)+Math.min(...Ot))/2,Zt=Math.tan(Sn.degToRad(Mt.fov/2))*Ht;kt.addScaledVector(new qs().setFromMatrixColumn(Mt.matrixWorld,0),Tt*Zt*Mt.aspect),kt.addScaledVector(new qs().setFromMatrixColumn(Mt.matrixWorld,1),Vt*Zt),Ht*=Math.max((Math.max(...yt)-Math.min(...yt))/2,(Math.max(...Ot)-Math.min(...Ot))/2)/.96}$t($,at)},Jt=0,Yt=()=>{Jt||(Jt=requestAnimationFrame(()=>{Jt=0,Ga()}))},Bt=p.children.filter($=>$.isSprite),te=null,He=0,sn=0;d.traverse($=>{$.isLight&&$.layers.enable(1)});let jn=[[1,0],[0,1],[-1,0],[0,-1]].map(([$,at])=>new Kn(new qs($,0,at),0)),js=new ze(new Xe(2,2),new ai({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{a:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float a;void main(){gl_FragColor=vec4(.035,.045,.06,a);}"}));js.frustumCulled=!1;let za=new sr;za.add(js);let vo=[],bo=[];p.updateWorldMatrix(!0,!0);{let $=p.matrixWorld.clone().invert(),at=new Si;p.traverse(bt=>{bt.isMesh&&!bt.userData.solid&&(at.setFromObject(bt).applyMatrix4($),bo.push({o:bt,a:[at.min.x,at.min.z],z:[at.min.y,at.max.y],b:[at.max.x,at.max.z]}))});let xt=bt=>{if(bt.isMesh&&!bt.userData.wall&&!bt.userData.keep){let{min:ut,max:yt}=at.setFromObject(bt).applyMatrix4($),Ot=ut.y>20&&Sf((ut.x+yt.x)/2,(ut.z+yt.z)/2,20),Tt=Ot&&Eh(Ot).rect;Tt&&[[yt.x-Tt[0],ut.x-Tt[0]],[yt.z-Tt[1],ut.z-Tt[1]],[Tt[2]-ut.x,Tt[2]-yt.x],[Tt[3]-ut.z,Tt[3]-yt.z]].forEach(([Vt,Zt],Qt)=>{Vt>0&&(Vt<3.95||Vt<12&&Vt+Zt<1)&&(bt.userData.wall=[Qt%2,Tt[Qt]])})}bt.userData.wall?vo.push(bt):bt.children.forEach(xt)};xt(p)}let Wi=new sr,Js=Wi.add(new Ce).children[0];Js.matrixAutoUpdate=!1,Js.matrix.copy(p.matrixWorld);let So=[0,1,2,3].map(()=>{let $=new ze(new Xe(1,e),new pn({color:4146509,side:Ee}));return $.visible=!1,Js.add($),$}),Mo=$=>{let at=$.userData.wall;return at&&[at[0],at[0]+2].some(xt=>te.near[xt]&&Math.abs(at[1]-te.rect[xt])<40)},Ks=()=>{let $=p.worldToLocal(Mt.position.clone()),{rect:at,walls:xt}=te;te.near=[],te.at=[],jn.forEach((bt,ut)=>{let yt=ut<2?-1:1,Ot=yt*((ut%2?$.z:$.x)-at[ut])>0,Tt=at[ut]+yt*(Ot?xt[ut]?-.2:0:xt[ut]&&xt[ut]-.3);te.near[ut]=Ot,te.at[ut]=Tt,bt.normal.set(ut%2?0:-yt,0,ut%2?-yt:0),bt.constant=yt*Tt,bt.applyMatrix4(p.matrixWorld)})},wo=66,ka=96,as=new Map,Nh=($,at)=>{let xt=$+at,{rect:bt,walls:ut}=Eh($),yt=at%2;if(as.has(xt))return as.get(xt);let Ot=ce=>at<2?ce.b[yt]-bt[at]:bt[at]-ce.a[yt],Tt=ce=>at<2?ce.a[yt]-bt[at]:bt[at]-ce.b[yt],Vt=(ce,ae)=>(ce.a[ae]+ce.b[ae])/2,Zt=(ce,ae,xe)=>Math.min(ce.b[xe],ae.b[xe])-Math.max(ce.a[xe],ae.a[xe]),Qt=ut[at]?bo.filter(ce=>(ce.o.userData.stands??at)===at&&ce.z[1]>4&&ce.z[0]<215&&Ot(ce)>0&&Ot(ce)<=ka&&[0,1].every(ae=>Vt(ce,ae)>bt[ae]&&Vt(ce,ae)<bt[ae+2])):[],se=new Set(Qt.filter(ce=>ce.z[1]>90&&ce.z[0]<150&&(Ot(ce)<=wo||Tt(ce)<8)));for(let ce=!0;ce;){ce=!1;for(let ae of Qt){if(se.has(ae))continue;let xe=ke=>[0,1].every(Ae=>Vt(ae,Ae)>ke.a[Ae]-3&&Vt(ae,Ae)<ke.b[Ae]+3)||Ot(ae)<=wo&&[0,1].every(Ae=>Zt(ae,ke,Ae)>Math.min(1,(ae.b[Ae]-ae.a[Ae])/2));[...se].some(xe)&&(se.add(ae),ce=!0)}}let ue=[...se].map(ce=>ce.o);return as.set(xt,ue),ue},Eo=()=>new Set(te.near.flatMap(($,at)=>$?Nh(te.id,at):[])),Ha=$=>{let at=[...new Set([...$].flatMap(xt=>xt.material))].map(xt=>[xt,{blending:xt.blending,blendSrc:xt.blendSrc,blendDst:xt.blendDst,blendSrcAlpha:xt.blendSrcAlpha,blendDstAlpha:xt.blendDstAlpha,blendAlpha:xt.blendAlpha,colorWrite:xt.colorWrite,depthWrite:xt.depthWrite}]);Mt.layers.set(1);for(let[xt]of at)Object.assign(xt,{colorWrite:!1,depthWrite:!0});f.render(d,Mt);for(let[xt,bt]of at)Object.assign(xt,{colorWrite:bt.colorWrite,depthWrite:!1,blending:fc,blendSrc:mc,blendDst:gc,blendSrcAlpha:dc,blendDstAlpha:pc,blendAlpha:.3});f.render(d,Mt);for(let[xt,bt]of at)Object.assign(xt,bt);Mt.layers.set(0)},Ga=()=>{if(f.render(d,Mt),!te||!He)return;Ks();let $=f.shadowMap.autoUpdate;f.autoClear=!1,f.shadowMap.autoUpdate=!1,js.material.uniforms.a.value=.74*He,f.render(za,Mt),f.clearDepth(),f.clippingPlanes=jn;let at=vo.filter(ut=>ut.visible&&Mo(ut));at.forEach(ut=>{ut.visible=!1});let xt=0;for(let ut=0;ut<4;ut++)for(let yt of[(ut+1)%4,(ut+3)%4]){if(te.near[ut]||!te.walls[ut]||!te.near[yt]||!te.walls[yt])continue;let Ot=So[xt++],Tt=ut<2?-1:1,Vt=te.rect[ut]+Tt*(te.walls[ut]-.8)/2,Zt=te.at[yt]+(yt<2?-.05:.05);Ot.scale.x=te.walls[ut]+.8,Ot.rotation.y=ut%2?Math.PI/2:0,Ot.position.set(ut%2?Zt:Vt,e/2,ut%2?Vt:Zt),Ot.visible=!0}let bt=Eo();bt.forEach(ut=>ut.layers.set(1)),f.render(d,Mt),bt.size&&Ha(bt),bt.forEach(ut=>ut.layers.set(0));for(let ut of at)ut.visible=!0;f.clippingPlanes=[],f.render(Wi,Mt);for(let ut of So)ut.visible=!1;f.autoClear=!0,f.shadowMap.autoUpdate=$},gn=new fh(Mt,f.domElement);gn.enabled=a,gn.enablePan=!1,gn.minPolarAngle=.02,gn.maxPolarAngle=Math.PI/2.6,gn.addEventListener("change",Yt);let Va=()=>{gn.maxPolarAngle=et?Sn.degToRad(99):te?Sn.degToRad(84):Math.PI/2.6,gn.minDistance=te?Ht*.35:0,gn.maxDistance=te?Ht*1.4:1/0},Wa=()=>{let $=new Os().setFromVector3(Mt.position.clone().sub(gn.target));return{t:gn.target.clone(),r:$.radius,el:90-$.phi*Sn.RAD2DEG,az:$.theta*Sn.RAD2DEG}},B=($,at=!0)=>{cancelAnimationFrame(sn),sn=0;let xt=Wa(),bt=He,ut=$?1:0,yt=te;te=$?{id:$,...Eh($)}:null,Nt=!1,Ut();let Ot={t:kt.clone(),r:Ht,el:$?vt:n,az:$?wi.find(Qt=>Qt.id===$).view??xt.az:s};Ot.az=xt.az+((Ot.az-xt.az+540)%360+360)%360-180,te??=yt,Bt.forEach(Qt=>{Qt.visible=!$&&!et});let Tt=performance.now(),Vt=Sn.lerp,Zt=Qt=>{let se=at?Math.min(1,Math.max(0,Qt-Tt)/650):1,ue=se*se*(3-2*se);if(kt.lerpVectors(xt.t,Ot.t,ue),Ht=Vt(xt.r,Ot.r,ue),He=Vt(bt,ut,ue),$t(Vt(xt.el,Ot.el,ue),Vt(xt.az,Ot.az,ue)),se<1){gn.enabled=!1,sn=requestAnimationFrame(Zt),Ga();return}sn=0,$||(te=null),gn.target.copy(kt),Va(),gn.enabled=a,gn.update(),Yt()};Zt(Tt)},ft=0,Nt=!1;gn.addEventListener("start",()=>{Nt=!0});let At=()=>{let $=i.clientWidth,at=i.clientHeight;!$||!at||(f.setSize($,at),Mt.aspect=$/at,Mt.updateProjectionMatrix(),!Nt&&!sn&&(Ut(),gn.target.copy(kt),Va(),gn.update()),Yt())},Rt=Hm({wash:m,oak:W,wallHeight:e}),ee=h===void 0?null:Um(p,e),le={},ne={},ie=new Map,ge=null,_e=null,De=!0;ee&&(ee.cover(p),ee.cover(Rt.group),Object.assign(Dt.shadow.camera,{left:-1010,right:1010,top:1010,bottom:-1010}));let de=new re(10335452),Ne=new re(16777215),hn=new re(14673646),en=new re(15791615),Qe=()=>{let{azimuth:$,elevation:at,weather:xt}=ge,bt=Rm(at,xt),ut=ee.uniforms;De&&(_e=Lm(le,ne),ee.fill(_e),De=!1);let yt=en.clone().lerp(hn,xt.clouds);if(ut.uDark.value.copy(de).lerp(Ne,bt.dusk*.6).multiplyScalar(.33),ut.uDayIn.value.copy(yt).multiplyScalar(bt.day*.78),ut.uDayOut.value.copy(de).multiplyScalar(.263*(1-bt.dusk)).add(yt.multiplyScalar(bt.day)),Lt.intensity=1.9,Lt.color.set(16777215),wt.intensity=.75,jt.emissiveIntensity=.32*(.35+.65*bt.day),at>-.6){let[Ot,Tt,Vt]=Tm($,Math.max(at,.5),h);Dt.position.set(l?-Ot:Ot,Tt,Vt).multiplyScalar(1700),Dt.color.set(16774114).lerp(new re(16751698),bt.warm**2),Dt.intensity=2.3*bt.direct}else Dt.position.set(-600,1400,700),Dt.color.set(11453678),Dt.intensity=.22*(1-bt.dusk);for(let[Ot,Tt]of ie){let Vt=wi.find(Qt=>Qt.id===Ot),Zt=.33+.78*bt.day*Dm(_e,Vt.rect);if(Math.abs((g[Ot]??1)-Zt)>.02){g[Ot]=Zt;for(let Qt of Tt.values())Qt()}}},yn=($,at,xt)=>{ee&&(ie.has($)||ie.set($,new Map),ie.get($).set(at,xt)),xt()},he={lustro_wc:"wc",sypialnia_1:"sypialnia",sypialnia_2:"sypialnia",panele_pn:"pokoj_pn",pasek_pd:"pokoj_pd"},vn=()=>{if(ge)return Qe();let $=et&&Ct;Lt.intensity=$?.5:1.9,Lt.color.set($?10335452:16777215),Dt.intensity=$?.22:1.15,Dt.color.set($?11453678:16774374),wt.intensity=$?.1:.75},Ve=$=>{$!==et&&(te&&B(null,!1),et=$,$?p.add(Rt.group):p.remove(Rt.group),Bt.forEach(at=>{at.visible=!$}),m.uniforms.uOutside.value=$?1:0,_t(),vn(),Nt=!1,At())},Xi=new ResizeObserver(At);Xi.observe(i);let En=new ga,ls=null,Ai=0;return f.domElement.addEventListener("pointerdown",$=>{ls=[$.clientX,$.clientY],Ai=$.timeStamp}),f.domElement.addEventListener("pointerup",$=>{if(!ls||Math.hypot($.clientX-ls[0],$.clientY-ls[1])>6||sn)return;let at=f.domElement.getBoundingClientRect(),xt=([Zt,Qt])=>En.setFromCamera(new Ft(($.clientX+Zt-at.left)/at.width*2-1,1-($.clientY+Qt-at.top)/at.height*2),Mt);te&&Ks();let bt=te?Eo():null,ut=Zt=>{if(bt.has(Zt))return!0;for(;Zt;Zt=Zt.parent)if(Mo(Zt))return!0;return!1},yt=Zt=>{for(;Zt;Zt=Zt.parent)if(!Zt.visible)return!1;return!0},Ot=Zt=>En.intersectObjects(Zt,!0).find(Qt=>!Qt.object.isSprite&&yt(Qt.object)&&(!te||jn.every(se=>se.distanceToPoint(Qt.point)>=0)&&!ut(Qt.object)));xt([0,0]);let Tt=Ot(p.children);if(Tt&&u&&!et&&!te&&$.timeStamp-Ai<500){let Zt=Tt.point.clone();Tt.face&&Zt.addScaledVector(Tt.face.normal.clone().transformDirection(Tt.object.matrixWorld),20),p.worldToLocal(Zt);let Qt=Sf(Zt.x,Zt.z);Qt&&u(Qt);return}let Vt=Ua(Tt?.object);if(!Vt||Vt[0]==="surface"){let Zt=[];p.traverse(Qt=>{Sm(Qt.userData.tap)&&Zt.push(Qt)});for(let Qt of bm){xt(Qt);let se=Ot(Zt);if(se&&Ua(Ot(p.children)?.object)===Ua(se.object)){Vt=Ua(se.object);break}}}Vt&&c?.(...Vt)}),f.domElement.addEventListener("dblclick",()=>{Nt=!1,At()}),{set($,at){if(lt.get($)?.(at),_t(),ee&&!$.startsWith("okno:")){let xt=$.startsWith("roleta:"),bt=gr.find(ut=>ut.id===$);xt?le[$.slice(7)]=at:ne[$]=Math.min(1,.015*((bt??Vs).glass??0)+(bt?at/60:at)),De=!0,ge&&!ft&&(ft=requestAnimationFrame(()=>{ft=0,vn(),Yt()}))}Yt()},setNature($){ee&&(ge=$,vn(),Yt())},setRoomLight($,at,xt=[255,196,110],bt=1){let ut=H.get($)?.material;if(!ut)return;ut.emissive.setRGB(xt[0]/255,xt[1]/255,xt[2]/255,me),ut.emissiveMap=ut.map;let yt=at?.25+.55*bt:0;ut.emissiveIntensity=yt*(yh.includes($)?.08:1);let Ot={wc:C.setPlafon,spizarnia:J.setCeiling,lazienka:U.setCeiling,wiatrolap:Z.setCeiling,garderoba:z.setCeiling,salon:tt.setCeiling,pokoj_pd:K.setCeiling,pokoj_pn:D.setCeiling}[$];Ot&&yn($,"sufit",()=>Ot(at,xt,bt)),Yt()},setLamp($,at,xt,bt){let ut={lustro_wc:C.setLamp,panele_pn:D.setTiles,pasek_pd:K.setStrip}[$]??(am.includes($)&&((...yt)=>j.setLamp($,...yt)));Gm.includes($)?tt.setLamp($,at,xt,bt):$==="pasek_pd"?(ut(at,xt,bt),yn("pokoj_pd",$,K.adapt)):ut&&yn(he[$],$,()=>ut(at,xt,bt)),Yt()},setPicture($,at){K.setPicture($,at),Yt()},setOutside:Ve,zoomTo($){et||B($)},setNight($){$!==Ct&&(Ct=$,vn(),Yt())},setOutdoor($,at,xt,bt){(ki.some(ut=>ut.id===$)?ct:Rt).set($,at,xt,bt),Yt()},setLeds($,at){Gm.includes($)?tt.setLeds($,at):($==="pasek_pd"?K:Rt).setLeds(at),Yt()},setTv($,at){tt.setTv($,at),Yt()},setAquarium($,at){tt.setAquarium($,at),Yt()},setTime($,at){for(let xt of[tt,D,K,j])xt.setTime($,at);Yt()},setSeason($){Rt.setSeason($),tt.setSeason($),Yt()},dispose(){Xi.disconnect(),cancelAnimationFrame(Jt),cancelAnimationFrame(ft),cancelAnimationFrame(sn),gn.dispose(),f.dispose(),f.forceContextLoss(),f.domElement.remove()}}}var Lb=i=>Math.round(Math.asin(9/i)*1800/Math.PI)/10,Th=[...gr.map(i=>({id:i.id,key:i.id,kind:"door",open:15,idle:15})),{id:Vs.id,key:Vs.id,kind:"door",open:.25,idle:.25},...yi.flatMap(i=>i.sashes.filter(Boolean).map(t=>({id:t,key:`okno:${t}`,kind:"window",open:Lb(i.z1-i.z0),idle:0})))],Ah=yi.map(i=>i.id);function Xm(i,t,e){let n=e?.state;return n==="on"||n==="open"?t?.open_angle??t?.tilt_angle??i.open:n==="off"||n==="closed"||t?.entity?0:i.idle}function qm(i){let t=i?.attributes?.current_position;return typeof t=="number"?1-t/100:i?.state==="closed"?1:0}function Ym(i){let t=i?.attributes||{};return t.effect&&!/^(none|off|solid)$/i.test(t.effect)?null:t.rgb_color??[255,214,170]}function Zm(i,t){return t[i?.season]?.state==="on"}function ws(i,t){return t[i?.entity]?.state==="on"&&(!i.master||t[i.master]?.state==="on")}function $m(i,t,e){let n=t[i?.entity]?.state;return n===void 0?e:n==="below_horizon"||n==="on"}function Rh(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in i&&i.BYTES_PER_ELEMENT===1}var Ch=i=>i?`"${i}" `:"";function jm(i,t=""){if(typeof i!="boolean")throw new TypeError(Ch(t)+"expected boolean, got type="+typeof i);return i}function Mf(i,t=""){if(typeof i!="number")throw new TypeError(Ch(t)+"expected number, got "+typeof i);if(!Number.isSafeInteger(i)||i<0)throw new RangeError(Ch(t)+"expected integer >= 0, got "+i);return i}function ui(i,t,e=""){if(Rh(i)&&(t===void 0||i.length===t))return i;t!==void 0&&Mf(t,"length");let n=Rh(i),s=t!==void 0?` of length ${t}`:"",r=n?`length=${i.length}`:`type=${typeof i}`,o=Ch(e)+"expected Uint8Array"+s+", got "+r;throw n?new RangeError(o):new TypeError(o)}function Ph(i){return new Uint32Array(i.buffer,i.byteOffset,Math.floor(i.byteLength/4))}var Ys=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Db(i){return i<<24&4278190080|i<<8&16711680|i>>>8&65280|i>>>24&255}function Nb(i){for(let t=0;t<i.length;t++)i[t]=Db(i[t]);return i}var Ih=Ys?i=>i:Nb;function yr(i,t){return!i.byteLength||!t.byteLength?!1:i.buffer===t.buffer&&i.byteOffset<t.byteOffset+t.byteLength&&t.byteOffset<i.byteOffset+i.byteLength}function Jm(i,t){if(i=ui(i),t=ui(t),i.length!==t.length)return!1;let e=0;for(let n=0;n<i.length;n++)e|=i[n]^t[n];return e===0}function wf(i,t,e=0){for(let n=e;n<i.length;n++)if(Rh(i[n]))throw new TypeError(t?"AAD expected as a single argument":"AAD not supported")}function Ub(i){if(!i)return!0;let t=new Error("cannot encrypt() twice with same key + nonce");throw Object.defineProperty(t,"code",{value:"ERR_CIPHER_ENCRYPT_TWICE"}),t}var Km=(i,t)=>{function e(n,...s){if(ui(n,void 0,"key"),i.nonceLength!==void 0){let h=s[0];ui(h,i.varSizeNonce?void 0:i.nonceLength,"nonce"),s[0]=e0(h)}let r=i.tagLength,o=i.nonceLength!==void 0?1:0;i.withAAD||wf(s,!1,o),i.withAAD&&s[o]!==void 0&&ui(s[o],void 0,"AAD");let l=t(n,...s),a=(h,f)=>{if(f!==void 0){if(h!==2)throw new TypeError("cipher output not supported");ui(f,void 0,"output")}},c=!1;return{encrypt(h,f){return c=Ub(c),ui(h,void 0,"data"),a(l.encrypt.length,f),l.encrypt(h,f)},decrypt(h,f){if(ui(h,void 0,"data"),r&&h.length<r)throw new Error('"ciphertext" expected length >= tagLength='+r);return a(l.decrypt.length,f),l.decrypt(h,f)}}}return Object.assign(e,i),e};function Qm(i,t,e=!0){if(Mf(i,"expectedLength"),jm(e,"onlyAligned"),t===void 0)return new Uint8Array(i);if(ui(t,i,"output"),e&&!t0(t))throw new Error("invalid output, must be aligned");return t}function t0(i){return i.byteOffset%4===0}function e0(i){ui(i);let t=new Uint8Array(i.length);return t.set(i),t}function Ye(i,t){return i<<t|i>>>32-t}function Ef(i,t,e,n,s){let r=Qm(i,t,!1);if(t&&(yr(r,e)||yr(r,n)))throw new RangeError("output overlapping key or nonce is not supported");if(t&&s&&yr(r,s))throw new RangeError("output overlapping AAD is not supported");return r}var n0=4194304,fi=1/4194304,Fb=1/4294967296;function i0(i,t){let e=0;for(let r=0;r<5;r++){let o=i[t+r]+e;e=Math.floor(o*fi),i[t+r]=o-e*n0}let n=i[t+5]+e;e=Math.floor(n/1048576),i[t+5]=n-e*1048576;let s=i[t]+e*5;e=Math.floor(s*fi),i[t]=s-e*n0;for(let r=1;r<5;r++){let o=i[t+r]+e;e=o>>>22,i[t+r]=o&4194303}n=i[t+5]+e,e=n>>>20,i[t+5]=n&1048575,s=i[t]+e*5,e=s>>>22,i[t]=s&4194303,i[t+1]+=e}function Bb(i){let t=i[6],e=i[7],n=i[8],s=i[9],r=i[10],o=i[11],l=20*e,a=20*n,c=20*s,u=20*r,h=20*o;i[12]=t*t+e*h+n*u+s*c+r*a+o*l,i[13]=t*e+e*t+n*h+s*u+r*c+o*a,i[14]=t*n+e*e+n*t+s*h+r*u+o*c,i[15]=t*s+e*n+n*e+s*t+r*h+o*u,i[16]=t*r+e*s+n*n+s*e+r*t+o*h,i[17]=t*o+e*r+n*s+s*n+r*e+o*t,i0(i,12)}function Tf(i,t,e){let n=i[0],s=i[1],r=i[2],o=i[3],l=i[4],a=i[5],c=i[6],u=i[7],h=i[8],f=i[9],d=i[10],p=i[11],v=i[12],m=i[13],g=i[14],y=i[15],T=i[16],b=i[17],R=20*u,w=20*h,x=20*f,S=20*d,G=20*p,_=20*m,A=20*g,C=20*y,E=20*T,F=20*b;for(let O=0;O<e;O+=8){let N=t[O],X=t[O+1],k=t[O+2],L=t[O+3],H=t[O+4],j=t[O+5],D=t[O+6],K=t[O+7];n+=N&4194303,s+=(N>>>22|X<<10)&4194303,r+=(X>>>12|k<<20)&4194303,o+=k>>>2&4194303,l+=(k>>>24|L<<8)&4194303,a+=L>>>14|262144;let U=H&4194303,Z=(H>>>22|j<<10)&4194303,z=(j>>>12|D<<20)&4194303,J=D>>>2&4194303,tt=(D>>>24|K<<8)&4194303,ct=K>>>14|262144,_t=n*v+s*F+r*E+o*C+l*A+a*_+U*c+Z*G+z*S+J*x+tt*w+ct*R,dt=n*m+s*v+r*F+o*E+l*C+a*A+U*u+Z*c+z*G+J*S+tt*x+ct*w,St=n*g+s*m+r*v+o*F+l*E+a*C+U*h+Z*u+z*c+J*G+tt*S+ct*x,ot=n*y+s*g+r*m+o*v+l*F+a*E+U*f+Z*h+z*u+J*c+tt*G+ct*S,W=n*T+s*y+r*g+o*m+l*v+a*F+U*d+Z*f+z*h+J*u+tt*c+ct*G,V=n*b+s*T+r*y+o*g+l*m+a*v+U*p+Z*d+z*f+J*h+tt*u+ct*c,P=_t*fi|0,Y=dt*fi|0,Q=St*fi|0,it=ot*fi|0,st=W*fi|0,mt=V*fi|0,It=(_t&4194303)+mt*20,gt=(dt&4194303)+P,q=(St&4194303)+Y,jt=(ot&4194303)+Q,Xt=(W&4194303)+it,Kt=(V&4194303)+st;n=(It&4194303)+(Kt>>>22)*20,s=(gt&4194303)+(It>>>22),r=(q&4194303)+(gt>>>22),o=(jt&4194303)+(q>>>22),l=(Xt&4194303)+(jt>>>22),a=(Kt&4194303)+(Xt>>>22)}i[0]=n,i[1]=s,i[2]=r,i[3]=o,i[4]=l,i[5]=a}function Lh(i,t,e,n,s,r=262144){let o=i[6],l=i[7],a=i[8],c=i[9],u=i[10],h=i[11],f=20*l,d=20*a,p=20*c,v=20*u,m=20*h,g=i[0]+(t&4194303),y=i[1]+((t>>>22|e<<10)&4194303),T=i[2]+((e>>>12|n<<20)&4194303),b=i[3]+(n>>>2&4194303),R=i[4]+((n>>>24|s<<8)&4194303),w=i[5]+(s>>>14|r),x=g*o+y*m+T*v+b*p+R*d+w*f,S=g*l+y*o+T*m+b*v+R*p+w*d,G=g*a+y*l+T*o+b*m+R*v+w*p,_=g*c+y*a+T*l+b*o+R*m+w*v,A=g*u+y*c+T*a+b*l+R*o+w*m,C=g*h+y*u+T*c+b*a+R*l+w*o,E=x*fi|0,F=S*fi|0,O=G*fi|0,N=_*fi|0,X=A*fi|0,k=C*fi|0,L=(x&4194303)+k*20,H=(S&4194303)+E,j=(G&4194303)+F,D=(_&4194303)+O,K=(A&4194303)+N,U=(C&4194303)+X;i[0]=(L&4194303)+(U>>>22)*20,i[1]=(H&4194303)+(L>>>22),i[2]=(j&4194303)+(H>>>22),i[3]=(D&4194303)+(j>>>22),i[4]=(K&4194303)+(D>>>22),i[5]=(U&4194303)+(K>>>22)}function Af(i,t,e,n,s,r){t&=268435455,e&=268435452,n&=268435452,s&=268435452,i.fill(0,0,6),i[6]=t&4194303,i[7]=(t>>>22|e<<10)&4194303,i[8]=(e>>>12|n<<20)&4194303,i[9]=n>>>2&4194303,i[10]=(n>>>24|s<<8)&4194303,i[11]=s>>>14,r&&Bb(i)}function s0(i,t,e,n){i0(i,0);let s=i[0],r=i[1],o=i[2],l=i[3],a=i[4],c=i[5],u=s+5,h=u>>>22;u&=4194303;let f=r+h;h=f>>>22,f&=4194303;let d=o+h;h=d>>>22,d&=4194303;let p=l+h;h=p>>>22,p&=4194303;let v=a+h;h=v>>>22,v&=4194303;let m=c+h;h=m>>>20,m&=1048575;let g=-h,y=~g;s=s&y|u&g,r=r&y|f&g,o=o&y|d&g,l=l&y|p&g,a=a&y|v&g,c=c&y|m&g;let T=0;for(let b=0;b<4;b++){T=(b===0?(s|r<<22)>>>0:b===1?(r>>>10|o<<12)>>>0:b===2?(o>>>20|l<<2|a<<24)>>>0:(a>>>8|c<<14)>>>0)+t[b]+Math.floor(T*Fb);let w=T|0;e[n+b*4]=w,e[n+b*4+1]=w>>>8,e[n+b*4+2]=w>>>16,e[n+b*4+3]=w>>>24}}function Fa(i,t,e,n,s,r=20){let o=i[0],l=i[1],a=i[2],c=i[3],u=t[0],h=t[1],f=t[2],d=t[3],p=t[4],v=t[5],m=t[6],g=t[7],y=s,T=e[0],b=e[1],R=e[2],w=o,x=l,S=a,G=c,_=u,A=h,C=f,E=d,F=p,O=v,N=m,X=g,k=y,L=T,H=b,j=R;for(let K=0;K<r;K+=2)w=w+_|0,k=Ye(k^w,16),F=F+k|0,_=Ye(_^F,12),w=w+_|0,k=Ye(k^w,8),F=F+k|0,_=Ye(_^F,7),x=x+A|0,L=Ye(L^x,16),O=O+L|0,A=Ye(A^O,12),x=x+A|0,L=Ye(L^x,8),O=O+L|0,A=Ye(A^O,7),S=S+C|0,H=Ye(H^S,16),N=N+H|0,C=Ye(C^N,12),S=S+C|0,H=Ye(H^S,8),N=N+H|0,C=Ye(C^N,7),G=G+E|0,j=Ye(j^G,16),X=X+j|0,E=Ye(E^X,12),G=G+E|0,j=Ye(j^G,8),X=X+j|0,E=Ye(E^X,7),w=w+A|0,j=Ye(j^w,16),N=N+j|0,A=Ye(A^N,12),w=w+A|0,j=Ye(j^w,8),N=N+j|0,A=Ye(A^N,7),x=x+C|0,k=Ye(k^x,16),X=X+k|0,C=Ye(C^X,12),x=x+C|0,k=Ye(k^x,8),X=X+k|0,C=Ye(C^X,7),S=S+E|0,L=Ye(L^S,16),F=F+L|0,E=Ye(E^F,12),S=S+E|0,L=Ye(L^S,8),F=F+L|0,E=Ye(E^F,7),G=G+_|0,H=Ye(H^G,16),O=O+H|0,_=Ye(_^O,12),G=G+_|0,H=Ye(H^G,8),O=O+H|0,_=Ye(_^O,7);let D=0;n[D++]=o+w|0,n[D++]=l+x|0,n[D++]=a+S|0,n[D++]=c+G|0,n[D++]=u+_|0,n[D++]=h+A|0,n[D++]=f+C|0,n[D++]=d+E|0,n[D++]=p+F|0,n[D++]=v+O|0,n[D++]=m+N|0,n[D++]=g+X|0,n[D++]=y+k|0,n[D++]=T+L|0,n[D++]=b+H|0,n[D++]=R+j|0}var Es=Uint32Array.of(1634760805,857760878,2036477234,1797285236),ri=new Uint32Array(8),Gi=new Uint32Array(3),Zs=new Uint32Array(4),zb=Zs.subarray(1),$s=new Uint8Array(64),rn=new Uint32Array($s.buffer),d0=new Uint8Array(4096),r0=new Int32Array(d0.buffer),Ts=new Float64Array(18),vr=new Uint32Array(4),Rf=new Uint8Array(16);function wn(i,t){return i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24}var kb=4294967294*64;function o0(i){if(i>kb)throw new Error("arx: counter overflow")}function a0(i,t,e){i.length!==32&&ui(i,32,"arx key");for(let n=0;n<8;n++)ri[n]=wn(i,n*4);if(e){if(t.length!==24)throw new Error("arx: extended nonce must be 24 bytes");for(let n=0;n<4;n++)Zs[n]=wn(t,n*4);Fa(Es,ri,zb,rn,Zs[0]),ri[0]=rn[0]-Es[0]|0,ri[1]=rn[1]-Es[1]|0,ri[2]=rn[2]-Es[2]|0,ri[3]=rn[3]-Es[3]|0,ri[4]=rn[12]-Zs[0]|0,ri[5]=rn[13]-Zs[1]|0,ri[6]=rn[14]-Zs[2]|0,ri[7]=rn[15]-Zs[3]|0,Gi[0]=0,Gi[1]=wn(t,16),Gi[2]=wn(t,20)}else{if(t.length!==12)throw new Error("arx: nonce must be 12 or 16 bytes");Gi[0]=wn(t,0),Gi[1]=wn(t,4),Gi[2]=wn(t,8)}}function l0(i,t){let e=i.length,n=e-e%64,s=1;if(n>0)if(Ys&&((i.byteOffset|t.byteOffset)&3)===0){let o=Ph(i),l=Ph(t),a=n/4;for(let c=0;c<a;c+=16,s++){Fa(Es,ri,Gi,rn,s);for(let u=0;u<16;u++)l[c+u]=o[c+u]^rn[u]}}else for(let o=0;o<n;o+=64,s++){Fa(Es,ri,Gi,rn,s),Ys||Ih(rn);for(let l=0;l<64;l++)t[o+l]=i[o+l]^$s[l]}let r=e-n;if(r>0){Fa(Es,ri,Gi,rn,s),Ys||Ih(rn);for(let o=0;o<r;o++)t[n+o]=i[n+o]^$s[o]}}function c0(i){let t=i.length,e=0;if(t>=128&&Ys){let r=t-t%32;if((i.byteOffset&3)===0)Tf(Ts,new Int32Array(i.buffer,i.byteOffset,r/4),r/4),e=r;else{for(;e<r;){let o=Math.min(4096,r-e);d0.set(i.subarray(e,e+o)),Tf(Ts,r0,o>>>2),e+=o}r0.fill(0)}}let n=t-t%16;for(;e<n;e+=16)Lh(Ts,wn(i,e),wn(i,e+4),wn(i,e+8),wn(i,e+12));let s=t-n;if(s>0){rn.fill(0,0,4);for(let r=0;r<s;r++)$s[r]=i[n+r];Lh(Ts,wn($s,0),wn($s,4),wn($s,8),wn($s,12))}}function h0(i,t,e,n,s){let r=t?t.length:0,o=Ys&&(i.length>=128||r>=128);if(s){for(let l=0;l<4;l++)vr[l]=wn(s,16+l*4)>>>0;Af(Ts,wn(s,0),wn(s,4),wn(s,8),wn(s,12),o)}else Fa(Es,ri,Gi,rn,0),vr[0]=rn[4],vr[1]=rn[5],vr[2]=rn[6],vr[3]=rn[7],Af(Ts,rn[0]|0,rn[1]|0,rn[2]|0,rn[3]|0,o);r>0&&c0(t),i.length>0&&c0(i),Lh(Ts,r|0,Math.floor(r/4294967296)|0,i.length|0,Math.floor(i.length/4294967296)|0),s0(Ts,vr,e,n)}function u0(i){ri.fill(0),Gi.fill(0),Zs.fill(0),rn.fill(0),Ts.fill(0),vr.fill(0),i&&Rf.fill(0)}function f0(i){return i===void 0?void 0:ui(i,void 0,"AAD").subarray(0,i.length)}function Hb(i){return(t,e,n,...s)=>(wf(s,!0),{encrypt(r,o){let l=f0(n),a=r.length;o0(a);let c=Ef(a+16,o,t,e,l),u=c.subarray(0,a);try{a0(t,e,i);let h=r;return o&&yr(r,u)&&r.byteOffset<u.byteOffset&&(u.set(r),h=u),l0(h,u),h0(u,l,c,a),c}finally{u0(!1)}},decrypt(r,o){let l=f0(n),a=r.length-16;o0(a);let c=Ef(a,o,t,e),u=r.subarray(0,a),h=r.subarray(a);try{if(a0(t,e,i),h0(u,l,Rf,0),!Jm(h,Rf))throw new Error("invalid tag");let f=u;return o&&yr(u,c)&&u.byteOffset<c.byteOffset&&(c.set(u),f=c),l0(f,c),c}finally{u0(!0)}}})}var p0=Km({blockSize:64,nonceLength:24,tagLength:16,withAAD:!0},Hb(!0));var m0=24,Gb=i=>{if(!/^[0-9a-f]{64}$/i.test(i))throw new Error("pictures_key: 64 znaki szesnastkowe");return Uint8Array.from(i.match(/../g),t=>parseInt(t,16))};function g0(i,t){let e=new Uint8Array(i),n=t?p0(Gb(t),e.subarray(0,m0)).decrypt(e.subarray(m0)):e;return JSON.parse(new TextDecoder().decode(n))}function x0(i,t){let e=[...String(i).matchAll(/rgb\((\d+),(\d+),(\d+)\)/g)].map(n=>[+n[1],+n[2],+n[3]]);return e.length?t?Array.from({length:t},(n,s)=>e[Math.min(e.length-1,Math.floor((s+.5)*e.length/t))]):e:null}var Vb=100,Wb=6e3;function _0(i,t){let e,n,s,r=0,o=!1,l=Date.now(),a=()=>{l=Date.now();let u=new URL(`/api/wled_ws/${encodeURIComponent(i)}`,location.href);u.protocol=u.protocol==="https:"?"wss:":"ws:";let h=e=new WebSocket(u);h.onmessage=f=>{o||h!==e||(l=Date.now(),n=f.data,r||(r=setTimeout(()=>{r=0,!o&&n!==s&&t(s=n)},Vb)))}},c=setInterval(()=>{if(document.hidden){l=0,e?.close();return}Date.now()-l<Wb||(s&&t(s=null),e?.close(),a())},2e3);return a(),()=>{o=!0,clearInterval(c),clearTimeout(r),e?.close()}}var Xb={light:["mdi:lightbulb-outline","💡"],input_boolean:["mdi:toggle-switch-outline","⚙️"],sensor:["mdi:thermometer","🌡️"],climate:["mdi:thermostat","🌡️"],switch:["mdi:power-plug-outline","🔌"],cover:["mdi:window-shutter","▤"]},qb=500,Yb=700,Zb=5*6e4,v0=1e3,$b={heat:"Grzanie",off:"Wył.",cool:"Chłodzenie",auto:"Auto",heat_cool:"Auto",dry:"Osuszanie",fan_only:"Nawiew"},jb={none:"Zwykły",away:"Poza domem",activity:"Aktywność",home:"W domu",eco:"Eko",comfort:"Komfort",sleep:"Sen",boost:"Boost"},Jb={auto:"Auto",quiet:"Cichy",low:"Niski",medium_low:"Średnio niski",medium:"Średni",medium_high:"Średnio wysoki",high:"Wysoki",turbo:"Turbo"},_o=i=>typeof i=="string"?{entity:i}:i,Kb=({kind:i,entity:t,slider:e,toggle:n,hold:s,modes:r})=>{if(i)return i;let o=t.split(".")[0];return s?"gate":o==="cover"?"cover":o==="climate"&&r?"modes":o==="light"?e?"slider":"switch":o==="climate"?"thermostat":o==="input_boolean"||o==="switch"&&n?"switch":o==="sensor"?"chip":"info"},y0=i=>String(i??"–").replace(".",","),os=i=>!i||i.state==="unavailable"||i.state==="unknown",Dh=i=>({opening:"otwiera się",closing:"zamyka się"})[i?.state];function Ba(i,t,e){let n=!1,s;i.addEventListener("pointerdown",()=>{n=!1,clearTimeout(s),e&&(s=setTimeout(()=>{n=!0,e()},qb))});for(let r of["pointerup","pointerleave","pointercancel"])i.addEventListener(r,()=>clearTimeout(s));i.addEventListener("contextmenu",r=>r.preventDefault()),i.addEventListener("click",()=>{n||t(),n=!1})}function Vi({entity:i,icon:t},e){let[n,s]=Xb[i?.split(".")[0]]??["mdi:circle-small","•"],r=customElements.get("ha-icon"),o=Object.assign(document.createElement(r?"ha-icon":"span"),{className:"icon"});r?o.setAttribute("icon",t||n):o.textContent=s,e.appendChild(o)}var Qb=(i,t)=>i?.state==="active"&&i.attributes?.finishes_at?Math.max(0,Math.round((new Date(i.attributes.finishes_at)-t)/1e3)):0,tS=i=>[...i>=3600?[Math.floor(i/3600)]:[],Math.floor(i/60)%60,i%60].map((t,e)=>e?String(t).padStart(2,"0"):t).join(":"),eS=i=>String(i||"").split(":").reduce((t,e)=>t*60+ +e,0);function nS(i,t,e,n=96){let s=i.map(d=>[(d.lu??d.lc)*1e3,parseFloat(d.s)]).filter(d=>Number.isFinite(d[1])&&Number.isFinite(d[0]));if(!s.length)return null;let r=[],o=0,l=s[0][1];for(let d=0;d<n;d++){let p=t+(e-t)*(d+1)/n,v=0,m=0;for(;o<s.length&&s[o][0]<=p;)l=s[o++][1],v+=l,m++;r.push(m?v/m:l)}let a=Math.min(...r),c=Math.max(...r),u=Math.max(.1,(c-a)*.1),h=a-u,f=c+u;return{low:a,high:c,points:r.map((d,p)=>[p/(n-1),(d-h)/(f-h)])}}function Cf(i,{onToggle:t,onMore:e,onCall:n,onHistory:s,onHide:r,dock:o=!1}){let l=i.appendChild(document.createElement("div"));l.className=o?"popup dock":"popup",l.hidden=!0;let a=(_,A,C,E={})=>C.appendChild(Object.assign(document.createElement(_),{className:A},E)),c=a("div","sheet",l),u=a("header","",c),h=a("b","",u),f=a("button","close",u,{type:"button",textContent:"✕"}),d=a("div","list",c);f.setAttribute("aria-label","Zamknij");let p=null,v=null,m=[],g=null,y=0,T=()=>{l.hidden=!0,clearInterval(g),m.forEach(_=>_.stop?.())};f.onclick=()=>{T(),r?.()},l.onclick=_=>{_.target===l&&T()};for(let _ of["pointerdown","pointermove","keydown"])l.addEventListener(_,()=>{y=Date.now()});let b=({entity:_,name:A})=>A||v?.states[_]?.attributes?.friendly_name||_,R=os,w=(_,A,C)=>Ba(_,C,()=>e(A)),x=(_,A)=>{let C=a("div",`choice wide ${_}`,d),E=A&&a("small","",C,{textContent:A}),F=a("div","row",C),O=null,N=0,X,k=[];return{set(L,H,j,D=!1){C.hidden=!L?.length,E&&(E.hidden=C.hidden);let K=JSON.stringify(L);K!==X&&(X=K,F.replaceChildren(),k=(L||[]).map(Z=>{let z=a("button","option",F,{type:"button"});return Z.icon&&Vi({icon:Z.icon},z),a("span","",z,{textContent:Z.name}),z.onclick=()=>{O=Z.value,N=Date.now()+4e3,U(),z.send(Z.value)},z}));let U=()=>k.forEach((Z,z)=>{let J=L[z].value===(O??H);Z.classList.toggle("on",J),Z.setAttribute("aria-pressed",J)});(O===H||Date.now()>N)&&(O=null),k.forEach(Z=>{Z.disabled=D,Z.send=j}),U()}}},S={chip(_){let A=a("button","chip",d,{type:"button"});Vi(_,A);let C=a("span","",A);w(A,_.entity,()=>e(_.entity));let E=()=>{let F=v?.states[_.entity];C.textContent=R(F)?`${b(_)}: niedostępne`:`${F.state} ${F.attributes?.unit_of_measurement??""}`.trim(),A.title=b(_)};return _.graph?[{draw:E},S.graph(_)]:{draw:E}},graph(_){let A=a("button","tile wide graph",d,{type:"button"}),C=a("div","top",A),E=a("span","name",C),F=a("span","value",C),O=A.appendChild(document.createElementNS("http://www.w3.org/2000/svg","svg"));O.setAttribute("viewBox","0 0 300 70"),O.setAttribute("preserveAspectRatio","none");let[N,X]=["fill","line"].map(j=>{let D=document.createElementNS("http://www.w3.org/2000/svg","path");return D.setAttribute("class",j),O.appendChild(D),D});w(A,_.entity,()=>e(_.entity));let k=!0,L=async()=>{let j=Date.now(),D=j-24*36e5;try{let K=(await s(_.entity,new Date(D),new Date(j)))?.[_.entity]||[],U=nS(K,D,j);if(!k)return;if(!U){F.textContent="brak danych";return}let Z=U.points.map(([z,J],tt)=>`${tt?"L":"M"}${(z*300).toFixed(1)} ${(68-J*64).toFixed(1)}`).join("");X.setAttribute("d",Z),N.setAttribute("d",Z+"L300 70L0 70Z"),F.textContent=`${U.low.toFixed(1)}–${U.high.toFixed(1)} ${v?.states[_.entity]?.attributes?.unit_of_measurement??""}`}catch{k&&(F.textContent="brak historii")}};L();let H=setInterval(L,Zb);return{draw(){E.textContent=`${b(_)}, 24 h`},stop(){k=!1,clearInterval(H)}}},info(_){let A=a("button",`tile${_.wide?" wide":""}`,d,{type:"button"});Vi(_,A);let C=a("span","name",A),E=a("span","value",A);return w(A,_.entity,()=>e(_.entity)),{draw(){let F=v?.states[_.entity];C.textContent=b(_),A.classList.toggle("on",F?.state==="on"),E.textContent=R(F)?"niedostępne":F.state==="on"?"wł.":F.state==="off"?"wył.":F.state}}},switch(_){let A=a("button",`tile${_.wide?" wide":""}`,d,{type:"button"});Vi(_,A);let C=a("span","name",A),E=a("span","value",A);w(A,_.entity,()=>{R(v?.states[_.entity])||t(_.entity)});let F=_.timer&&a("div","timer wide",d),O=F&&a("i","",F),N=F&&a("span","",F),X=()=>{if(!F)return;let k=v?.states[_.timer],L=Qb(k,Date.now()),H=eS(k?.attributes?.duration);F.hidden=v?.states[_.entity]?.state!=="on"||!L,N.textContent=`${b(_)}: zostało ${tS(L)}`,O.style.width=`${H?Math.min(100,L/H*100):0}%`};return{tick:X,draw(){let k=v?.states[_.entity],L=k?.state==="on",H=k?.attributes?.brightness;C.textContent=b(_),A.classList.toggle("on",L),A.disabled=R(k),E.textContent=R(k)?"niedostępne":L?H?`${Math.round(H/2.55)}%`:"wł.":"wył.",X()}}},slider(_){let A=a("div",`tile slider${_.wide?" wide":""}`,d),C=a("i","",A),E=a("span","name",A),F=a("span","value",A),O=a("input","",A,{type:"range",min:0,max:100,step:1}),N=a("button","power",A,{type:"button"});Vi(_,N),O.setAttribute("aria-label",b(_)),N.setAttribute("aria-label",`${b(_)}: włącz lub wyłącz`);let X=0,k=H=>{C.style.width=`${H}%`,F.textContent=H?`${H}%`:"wył.",A.classList.toggle("on",H>0)};O.oninput=()=>{X=Date.now()+6e4,k(+O.value)},O.onchange=()=>{X=Date.now()+1500;let H=+O.value;n("light",H?"turn_on":"turn_off",{entity_id:_.entity,...H&&{brightness_pct:H}})},w(N,_.entity,()=>{X=0,t(_.entity)});let L=()=>{let H=v?.states[_.entity];if(E.textContent=b(_),O.disabled=N.disabled=R(H),R(H)){C.style.width=0,F.textContent="niedostępne";return}if(Date.now()<X)return;let j=H.state==="on"?Math.max(1,Math.round((H.attributes?.brightness??255)/2.55)):0;O.value=j,k(j)};return{draw:L,tick:L}},thermostat(_){let A=a("div","tile wide thermostat",d);Vi(_,A);let C=a("button","name",A,{type:"button"}),E=a("span","",C),F=a("small","",C),[O,N,X]=[a("button","step",A,{type:"button",textContent:"−"}),a("span","target",A),a("button","step",A,{type:"button",textContent:"+"})];O.setAttribute("aria-label","Zmniejsz temperaturę"),X.setAttribute("aria-label","Zwiększ temperaturę"),w(C,_.entity,()=>e(_.entity));let k=null,L=null,H=0,j=K=>{let U=v?.states[_.entity]?.attributes||{},Z=U.target_temp_step||.5,z=k??U.temperature;z!=null&&(k=+Math.min(U.max_temp??99,Math.max(U.min_temp??0,z+K*Z)).toFixed(2),H=1/0,D(),clearTimeout(L),L=setTimeout(()=>{L=null,H=Date.now()+3e3,n("climate","set_temperature",{entity_id:_.entity,temperature:k})},Yb))};O.onclick=()=>j(-1),X.onclick=()=>j(1);let D=()=>{let K=v?.states[_.entity],U=K?.attributes||{};k!==null&&(Date.now()>H||H!==1/0&&U.temperature===k)&&(k=null),E.textContent=_.modes?"Temperatura":b(_),O.disabled=X.disabled=R(K)||(U.temperature??null)===null,F.textContent=R(K)?"niedostępne":`teraz ${y0(U.current_temperature)} °C, ${K.state==="off"?"wyłączone":{heating:"grzeje",cooling:"chłodzi",drying:"osusza",fan:"wieje"}[U.hvac_action]||(K.state==="heat"?"nie grzeje":"czeka")}`,N.textContent=`${y0(k??U.temperature)} °C`};return{draw:D,tick:D}},modes(_){let A=S.thermostat(_),C=[["hvac_modes","",$b,"set_hvac_mode","hvac_mode"],["preset_modes","Program",jb,"set_preset_mode","preset_mode"],["fan_modes","Wentylator",Jb,"set_fan_mode","fan_mode"]].map(([F,O,N,X,k])=>({row:x(F,O),key:F,names:N,service:X,field:k})),E=()=>{A.draw();let F=v?.states[_.entity],O=F?.attributes||{};for(let{row:N,key:X,names:k,service:L,field:H}of C)N.set((O[X]||[]).map(j=>({value:j,name:k[j]||j})),H==="hvac_mode"?F?.state:O[H],j=>n("climate",L,{entity_id:_.entity,[H]:j}),R(F))};return{draw:E,tick:E}},cover(_){let A=a("div","tile slider wide cover",d),C=a("i","",A),E=a("span","name",A,{textContent:"Otwarcie"}),F=a("span","value",A),O=a("input","",A,{type:"range",min:0,max:100,step:5});O.setAttribute("aria-label",`${b(_)}: otwarcie`);let N=a("div","row wide",d),X=0,k=(D,K)=>n("cover",D,{entity_id:_.entity,...K}),L=[["Otwórz","open_cover"],["Stop","stop_cover"],["Zamknij","close_cover"]].map(([D,K])=>a("button","option",N,{type:"button",textContent:D,onclick:()=>{X=0,k(K)}})),H=D=>{C.style.width=`${D}%`,F.textContent=D?`${D}%`:"zamknięta"};O.oninput=()=>{X=Date.now()+6e4,H(+O.value)},O.onchange=()=>{X=Date.now()+2e3,k("set_cover_position",{position:+O.value})};let j=()=>{let D=v?.states[_.entity];if(O.disabled=R(D),L.forEach(U=>{U.disabled=R(D)}),E.textContent=Dh(D)||"Otwarcie",R(D)){C.style.width=0,F.textContent="niedostępna";return}if(Date.now()<X)return;let K=D.attributes?.current_position??(D.state==="closed"?0:100);O.value=K,H(K)};return{draw:j,tick:j}},gate(_){let A=a("button","confirm wide",d,{type:"button"}),C=a("i","",A),E=a("span","",A),F=a("button","option wide",d,{type:"button",textContent:"Stop"}),O=!_.entity.startsWith("cover."),N=null,X=0,k=()=>{let D=v?.states[_.entity];N=null,A.classList.remove("go"),!R(D)&&(O?n("homeassistant","turn_on",{entity_id:_.entity}):n("cover",D.state==="closed"?"open_cover":"close_cover",{entity_id:_.entity}),X=Date.now()+2500,j())},L=()=>{clearTimeout(N),N=null,A.classList.remove("go")},H=()=>{A.disabled||N||(A.classList.add("go"),N=setTimeout(k,v0))};A.addEventListener("pointerdown",H),A.addEventListener("contextmenu",D=>D.preventDefault()),A.addEventListener("keydown",D=>{(D.key===" "||D.key==="Enter")&&(D.preventDefault(),D.repeat||H())});for(let D of["pointerup","pointerleave","pointercancel","keyup","blur"])A.addEventListener(D,L);F.onclick=()=>n("cover","stop_cover",{entity_id:_.entity});let j=()=>{let D=v?.states[_.entity],K=Dh(D);F.hidden=O||!K,A.disabled=R(D)||!!K||Date.now()<X,E.textContent=R(D)?"Niedostępna":K?K[0].toUpperCase()+K.slice(1):Date.now()<X?"Wysłano":`Przytrzymaj, aby ${O||D.state==="closed"?"otworzyć":"zamknąć"}`};return{draw:j,tick:j,stop:L}},ventilation(_){let A=L=>v?.states[L],C=L=>A(L)?.state==="on",E=(L,H=1)=>{let j=A(L);return R(j)?"–":`${Number.isFinite(+j.state)?(+j.state).toFixed(H).replace(".",","):j.state} ${j.attributes?.unit_of_measurement??""}`.trim()},F=a("div","row wide vent",d),O=[["power","ON/OFF","mdi:power"],["bypass","Bypass","mdi:arrow-decision"],["winter","Zima","mdi:snowflake"],["auto","Auto","mdi:home-floor-a"]].filter(([L])=>_[L]).map(([L,H,j])=>{let D=a("button","option",F,{type:"button"}),K=a("span","mark",D),U=a("span","",D),Z;return w(D,_[L],()=>t(_[L])),()=>{let z=C(_[L]),J=L==="winter";D.disabled=R(A(_[L])),D.classList.toggle("on",z||J),D.classList.toggle("off",L==="power"&&!z);let tt=J&&!z?"mdi:weather-sunny":j;tt!==Z&&(Z=tt,K.replaceChildren(),Vi({icon:tt},K)),U.textContent=J&&!z?"Lato":H}}),N=a("div","flow wide",d);N.innerHTML=`<svg viewBox="0 0 360 212" role="img" aria-label="Przepływ powietrza przez rekuperator">
        <defs><linearGradient id="vent-in"><stop offset=".25" stop-color="#5aa9ff"/><stop offset=".75" stop-color="#ffb35c"/></linearGradient><linearGradient id="vent-out"><stop offset=".25" stop-color="#8fa3bd"/><stop offset=".75" stop-color="#ff7d66"/></linearGradient></defs>
        <rect class="unit" x="106" y="30" width="148" height="116" rx="12"/><path class="core" d="M180 42L226 88L180 134L134 88Z"/>
        <path class="pipe" stroke="url(#vent-in)" d="M8 54H132L228 122H352"/><path class="pipe" stroke="url(#vent-out)" d="M352 54H228L132 122H8"/>
        <path class="tip" fill="#ffb35c" d="M344 115L356 122L344 129Z"/><path class="tip" fill="#8fa3bd" d="M16 115L4 122L16 129Z"/>
        <g class="text"><text x="6" y="18">Czerpnia</text><text class="v" data-k="outdoor" x="6" y="42"/><text x="354" y="18" text-anchor="end">Wywiew</text><text class="v" data-k="extract" x="354" y="42" text-anchor="end"/>
        <text x="6" y="104">Wyrzutnia</text><text class="v" data-k="exhaust" x="6" y="148"/><text x="354" y="104" text-anchor="end">Nawiew</text><text class="v" data-k="supply" x="354" y="148" text-anchor="end"/>
        <text class="d" data-k="extract_flow" x="354" y="76" text-anchor="end"/><text class="d" data-k="supply_flow" x="354" y="166" text-anchor="end"/>
        <text x="180" y="18" text-anchor="middle" data-k="consumption"/><text class="flag" data-f="bypass_open" x="98" y="180" text-anchor="end">Bypass</text><text class="flag" data-f="frost" x="98" y="200" text-anchor="end">Ochrona FPX</text>
        <text class="v" data-k="recovered" x="180" y="172" text-anchor="middle"/><text data-k="efficiency" x="180" y="194" text-anchor="middle"/></g></svg>`;let X=(L,H)=>{N.querySelector(`[data-k=${L}]`).textContent=H},k=x("vent","");return{draw(){O.forEach(L=>L());for(let L of["outdoor","extract","supply","exhaust"])X(L,E(_[L]));for(let L of["supply","extract"])X(`${L}_flow`,`${E(_[`${L}_flow`],0)}${_[`${L}_speed`]?` · ${E(_[`${L}_speed`],0)}`:""}`);X("consumption",R(A(_.consumption))?"":`pobiera ${E(_.consumption,0)}`),X("recovered",`odzysk ${E(_.recovered,0)}`),X("efficiency",`sprawność ${E(_.efficiency)}`);for(let L of["bypass_open","frost"]){let H=A(_[L])?.state;N.querySelector(`[data-f=${L}]`).classList.toggle("lit",H==="on"||H==="1")}N.classList.toggle("run",_.running?C(_.running):C(_.power)),k.set((_.modes||[]).map(L=>typeof L=="string"?{value:L,name:L}:{value:L.option,name:L.name||L.option,icon:L.icon}),A(_.mode)?.state,L=>n("select","select_option",{entity_id:_.mode,option:L}),R(A(_.mode)))}}}},G=()=>{l.hidden||m.forEach(_=>_.draw())};return{open(_){T(),p=_,d.replaceChildren(),h.textContent=_.title||"Akwarium",m=(_.entities||[]).map(_o).flatMap(A=>S[Kb(A)](A)),l.hidden=!1,c.scrollTop=0,y=Date.now(),G(),g=setInterval(()=>{m.forEach(A=>A.tick?.()),p.auto_close&&Date.now()-y>p.auto_close*1e3&&T()},1e3)},update(_){v=_,G()},hide:T,height:()=>l.hidden?0:c.offsetHeight+14}}var b0=`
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
  .popup .confirm i{position:absolute;inset:0;background:#a8641b;transform:scaleX(0);transform-origin:left}.popup .confirm.go i{transform:scaleX(1);transition:transform ${v0}ms linear}
  .popup .flow svg{height:auto;margin:4px 0}.popup .flow .unit{fill:#1a2436;stroke:rgba(var(--a),.35)}.popup .flow .core{fill:#0f1623;stroke:rgba(var(--a),.35)}
  .popup .flow .pipe{fill:none;stroke-width:9;stroke-linejoin:round;opacity:.35}.popup .flow.run .pipe{opacity:.95}.popup .flow text{fill:#b7c3d4;font-size:13px}.popup .flow .v{fill:#f4f7ff;font-size:17px;font-weight:650}.popup .flow .flag{opacity:.4}.popup .flow .flag.lit{opacity:1;fill:#ffa53c;font-weight:650}`;var yo=86,br=99,Pf=br*.75,S0=4,M0="43,2 84,26 84,73 43,97 2,73 2,26",iS={cover:"mdi:window-shutter",climate:"mdi:thermometer",light:"mdi:lightbulb-outline",script:"mdi:play-circle-outline",input_boolean:"mdi:toggle-switch-outline",switch:"mdi:power",media_player:"mdi:television",sensor:"mdi:gauge",binary_sensor:"mdi:window-open-variant"},Lf=i=>i.entity?.split(".")[0],If=i=>Number.isFinite(i)?`${i.toFixed(1).replace(".",",")}°`:"–";function sS(i){let t=[];for(let e=0;t.length<i;e++){let n=e%2?3:2,s=Math.min(n,i-t.length);for(let r=0;r<s;r++)t.push([r+(3-s)-(n===2?.5:0),e])}return t}var w0=(i,t)=>[...i.slice(0,S0),t,...i.slice(S0)],Df=(i,t)=>i.master?ws(i,t):t[i.entity]?.state==="on",Nf=i=>!os(i)&&i.state!=="closed",rS=i=>i?.attributes?.current_position??(Nf(i)?100:0);function E0(i,t){let e=t[i.entity],n=e?.attributes||{},s=Lf(i),r={label:i.name||n.friendly_name||i.entity,icon:i.icon||iS[s],tone:""};if(s==="script")return{...r,sub:e?.state==="on"?"trwa":i.hold?"otwórz":"uruchom"};if(os(e))return{...r,sub:"brak",tone:"dead"};if(s==="cover"){let l=Nf(e),a=Dh(e);if(i.hold)return{...r,sub:a||(l?"otwarta":"zamknięta"),tone:l?"bad":""};let c=rS(e);return{...r,...c>0&&{big:`${c}%`,icon:null},sub:a||(l?i.all?"otwarte":"otwarta":i.all?"zamknięte":"zamknięta"),tone:l?"on":"",fill:1-c/100}}if(s==="climate"){let l=e.state==="off";return{...r,icon:null,big:If(n.current_temperature),sub:l?"wył.":`cel ${If(n.temperature)}`,tone:n.hvac_action==="heating"?"heat":l?"":n.hvac_action==="cooling"?"on":""}}if(s==="binary_sensor")return{...r,sub:e.state==="on"?i.text||"otwarte":"zamknięte",tone:e.state==="on"?"bad":""};if(s==="sensor")return{...r,big:e.state,icon:null,sub:n.unit_of_measurement||""};let o=s==="media_player"?e.state!=="off"&&e.state!=="standby":Df(i,t);return{...r,sub:o?"wł.":"wył.",tone:o?"on":""}}var oS=(i,t)=>(i||[]).map(_o).filter(e=>{let n=t[e.entity];return!os(n)&&!["off","closed"].includes(n.state)});function aS(i,t){let e=oS(i,t),n={label:"Menu",icon:"mdi:menu",tone:""};if(!e.length)return n;if(e.length>1)return{...n,icon:"mdi:alert-outline",sub:`otwarte: ${e.length}`,tone:"bad"};let{label:s,icon:r,sub:o}=E0({hold:!0,...e[0]},t);return{label:s,icon:r,sub:o,tone:"bad"}}function lS(i,t){let e=(i.items||[]).map(_o),n={label:i.name,icon:i.icon,tone:"",sub:""};if(i.popup){let a=t[i.entity];return{...n,sub:os(a)?"":a.state}}let s=a=>e.filter(c=>Lf(c)===a),r=s("cover"),o=s("climate"),l=s("light");if(r.length){let a=r.filter(c=>Nf(t[c.entity])).length;return{...n,sub:a?`otwarte: ${a}`:"zamknięte",tone:a?i.hold?"bad":"on":""}}if(o.length)return{...n,sub:If(t[o[0].entity]?.attributes?.current_temperature),tone:o.some(a=>t[a.entity]?.attributes?.hvac_action==="heating")?"heat":""};if(l.length){let a=l.filter(c=>Df(c,t)).length;return{...n,sub:a?`świeci: ${a}`:"zgaszone",tone:a?"on":""}}return n}function T0(i,t,{onToggle:e,onOff:n,onMore:s,onPick:r,onUnpick:o,onPopup:l,onOpen:a}){let c=(O,N,X)=>X.appendChild(Object.assign(document.createElement(O),{className:N})),u=c("div","hive-dim",i),h=c("nav","hive",i);h.setAttribute("aria-label","Sterowanie domem");let f={},d=null,p=null,v=null,m=[],g=null,y=0,T=t.groups||[],b=()=>(t.rooms?.[d]||[]).map(_o),R=O=>({view:()=>E0(O,f),item:O,hold:()=>s(O.entity),tap:()=>{let N=Lf(O);["cover","climate"].includes(N)||O.hold?(v=O,r(O),G()):["light","switch","input_boolean","script"].includes(N)?os(f[O.entity])||e(O):s(O.entity)}}),w=O=>()=>{p=O,S(),C(!0)},x=()=>{if(!p)return[{nav:!0,view:()=>aS(t.alerts,f),tap:w("home")}];if(p==="home"){let X=d?b():[],k=X.length?X.map(R):T.map(L=>({view:()=>lS(L,f),tap:L.popup?()=>{E(),l(L.popup)}:w(L)}));return w0(k,{nav:!0,view:()=>({label:"Zamknij",icon:"mdi:close"}),tap:w(null)})}let O=p.items.map(_o).map(X=>({...p.hold&&{hold:!0},...X})),N=[];return p.all&&N.push(R({entity:p.all,name:"Wszystkie",all:!0})),p.off&&N.push({view:()=>({label:"Zgaś",sub:"te światła",icon:"mdi:lightbulb-off-outline"}),tap:()=>{let X=O.filter(k=>Df(k,f));X.length&&n(X)}}),w0([...N,...O.map(R)],{nav:!0,view:()=>({label:"Wróć",icon:"mdi:chevron-left"}),tap:w("home")})},S=()=>{v&&(v=null,o())},G=()=>m.forEach(O=>O.node.classList.toggle("sel",!!v&&O.item?.entity===v.entity)),_=()=>{let O=i.getBoundingClientRect(),N=O.width<700,X=sS(m.length),k=X.at(-1)?.[1]??0,L=k*Pf+br,H=(a(!!p)||2)+16,j=O.height-12-(N?y:0),D=Math.max(.6,Math.min(1,(j-H)/L));u.hidden=!p||!N,h.style.transform=`scale(${D})`,h.style.height=`${L}px`;let K=O.height*.42-(p?Math.min(k,1)*Pf*D:0)-br*D/2;h.style.top=`${Math.max(Math.min(H,j-L*D),Math.min(K,j-L*D))}px`,m.forEach((U,Z)=>{let[z,J]=p?X[Z]:[2,0];U.node.style.left=`${z*yo}px`,U.node.style.top=`${J*Pf}px`})},A=()=>{for(let O of m)O.draw()},C=O=>{h.replaceChildren(),m=x().map((N,X)=>{let k=c("button",`cell${N.nav?" nav":""}`,h);k.type="button",O?k.style.animationDelay=`${X*20}ms`:k.style.animation="none",k.innerHTML=`<svg viewBox="0 0 ${yo} ${br}" aria-hidden="true"><polygon class="face" points="${M0}"/><g class="slats"></g><polygon class="edge" points="${M0}"/></svg><span class="in"></span>`;let L=k.querySelector(".in"),H=k.querySelector(".slats"),j;return Ba(k,N.tap,N.hold),{...N,node:k,draw(){let D=N.view(),K=JSON.stringify(D);if(K===j)return;j=K;for(let Z of["on","heat","bad","dead"])k.classList.toggle(Z,D.tone===Z);L.replaceChildren();let U=c("span","top",L);L.classList.toggle("short",!D.sub),D.big?c("b","",U).textContent=D.big:Vi({entity:N.item?.entity,icon:D.icon},U),c("span","label",L).textContent=D.label,D.sub&&(c("small","sub",L).textContent=D.sub),H.innerHTML=D.fill>0?`<rect width="${yo}" height="${br*D.fill}"/>`+Array.from({length:9},(Z,z)=>z*11+8).filter(Z=>Z<br*D.fill).map(Z=>`<path d="M0 ${Z}H${yo}"/>`).join(""):""}}}),A(),G(),_()},E=()=>{p=null,S(),C(!1)};u.onclick=E;let F=new ResizeObserver(_);return F.observe(i),C(!1),{update(O){O?.states!==g&&(g=O?.states,f=g||{},A())},show(O){O!==d&&(d=O,S(),p&&(p="home"),C(!!p))},open(O){let N=T.find(X=>X.name===O);N&&(S(),p=N,C(!0))},dock(O){y=O,O||(v=null),G(),_()},close:E,dispose:()=>F.disconnect()}}var A0=`
  .hive{--a:var(--dom-accent-rgb,138,180,248);position:absolute;right:10px;width:${yo*3}px;transform-origin:100% 0;pointer-events:none;z-index:1;color:#eaf0f8;font:500 12px Manrope,system-ui,sans-serif}
  .hive-dim{position:absolute;inset:0;background:rgba(5,5,6,.45);z-index:1}.hive-dim[hidden]{display:none}
  .hive .cell{position:absolute;width:${yo}px;height:${br}px;padding:0;border:0;background:none;font:inherit;color:inherit;cursor:pointer;pointer-events:auto;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);animation:hive-in .24s both cubic-bezier(.2,.9,.3,1.2);-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}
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
  .hive b{font-size:19px;line-height:1.05;font-weight:650;font-variant-numeric:tabular-nums}.hive .label{line-height:1.1;max-width:74px;overflow-wrap:anywhere}.hive small{font-size:12px;line-height:1.1;color:#c3cfdf}`;var cS=(i,t)=>i.normal===void 0||!os(t[i.entity])&&t[i.entity].state!==String(i.normal),hS=(i,t)=>new RegExp("^"+t.replaceAll(".","\\.").replaceAll("*",".*")+"$").test(i),R0=(i,t,e=[])=>Object.keys(t).filter(n=>n.startsWith(i+".")&&!os(t[n])&&!["off","closed"].includes(t[n].state)&&!e.some(s=>hS(n,s))).sort();function C0(i,t,{onOpen:e,onMore:n,onToggle:s}){let r=i.appendChild(Object.assign(document.createElement("div"),{className:"badges",hidden:!0})),o=null,l=t.map(a=>{let c=r.appendChild(Object.assign(document.createElement("button"),{type:"button",className:a.normal===void 0?"":"alert",title:a.name||""}));c.setAttribute("aria-label",a.name||a.entity),Vi(a,c);let u=0,h=a.double?()=>{u?(clearTimeout(u),u=0,s(a.double)):u=setTimeout(()=>{u=0,e(a)},280)}:()=>e(a);return Ba(c,h,a.entity&&(()=>n(a.entity))),c.hidden=a.normal!==void 0,()=>{c.hidden=!cS(a,o)}});return{update(a){a?.states!==o&&(o=a?.states||{},l.forEach(c=>c()))},show(a){r.hidden=!a},height:()=>r.hidden?0:r.offsetHeight}}var P0=`
.badges{position:absolute;left:10px;top:10px;right:10px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;pointer-events:none;z-index:1}
  .badges button{pointer-events:auto;display:flex;align-items:center;justify-content:center;width:38px;height:38px;padding:0;border-radius:50%;color:#b4b4b4;background:#2a2a2a;border:0;cursor:pointer;animation:hive-in .2s both;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  .badges[hidden],.badges button[hidden]{display:none}.badges .alert{color:#f00}.badges .icon{display:flex;--mdc-icon-size:21px}.badges button:active{background:#444}
  @media(prefers-reduced-motion:reduce){.badges button{animation:none}}@container (min-width:700px){.badges button{width:44px;height:44px}}`;var I0=i=>Th.filter(t=>t.kind===i).map(t=>t.id),uS={rooms:["Pomieszczenie",wi.map(i=>i.id)],doors:["Drzwi",I0("door")],windows:["Okno",I0("window")],shutters:["Roleta",Ah],lamps:["Lampa",xh],outdoor:["Światło zewnętrzne",Da]},fS=/^[a-z_]+\.[a-z0-9_]+$/,dS=["type","name","title","icon","pictures","pictures_key","card_mod","visibility","navigate","text","exclude"];function L0(i){let t={...i},e=[];for(let[n,[s,r]]of Object.entries(uS))i[n]&&(t[n]=Object.fromEntries(Object.entries(i[n]).filter(([o,l])=>r.includes(o)?!0:(e.push({kind:s,id:o,entity:l?.entity??l?.light}),!1))));return{config:t,unknown:e}}function D0(i){let t=new Map,e=(n,s)=>{if(typeof n=="string")fS.test(n)&&!t.has(n)&&t.set(n,s.join(" › "));else if(n&&typeof n=="object")for(let[r,o]of Object.entries(n))dS.includes(r)||e(o,Array.isArray(n)?s:[...s,r])};return e(i,[]),[...t].map(([n,s])=>({entity:n,where:s}))}var N0=(i,t)=>i.filter(({entity:e})=>!t[e]);function U0(i,t){let e=i.appendChild(document.createElement("div"));e.className="popup problems",e.hidden=!0;let n=(u,h,f,d="")=>f.appendChild(Object.assign(document.createElement(u),{className:h,textContent:d})),s=n("div","sheet",e),r=n("header","",s),o=n("div","",s);n("b","",r,"Nieznane encje");let l=n("button","close",r,"✕");l.type="button",l.setAttribute("aria-label","Zamknij");let a=()=>{e.hidden=!0};l.onclick=a,e.onclick=u=>{u.target===e&&a()},t.onclick=()=>{e.hidden=!1};let c;return{hide:a,show(u,h){let f=JSON.stringify([u,h]),d=u.length+h.length;if(f===c)return;c=f,t.hidden=!d,t.textContent=`⚠ Nieznane: ${d}`,d||a();let p=(v,m,g)=>{if(g.length){n("h4","",o,v),n("small","",o,m);for(let[y,T]of g){let b=n("div","problem",o);n("b","",b,y),n("small","",b,T)}}};o.replaceChildren(),p("Nie ma ich w Home Assistant","Encja została usunięta, ma inną nazwę albo jej integracja jeszcze się nie uruchomiła.",h.map(v=>[v.entity,v.where])),p("Tej wersji karty nieznane","Zwykle znaczy to, że aplikacja trzyma w pamięci starszą wersję karty: zamknij ją całkiem i otwórz ponownie. Inaczej sprawdź pisownię.",u.map(v=>[`${v.kind}: ${v.id}`,v.entity||"bez encji"]))}}}var O0=`
  .bar button.warn{background:#5a3d12;border-color:#c98a2b;color:#ffe2b0}
  .problems h4{margin:12px 4px 2px;font-size:16px}.problems small{margin:0 4px}
  .problems .problem{margin-top:8px;padding:9px 12px;border:1px solid rgba(var(--a),.2);border-radius:12px;overflow-wrap:anywhere}.problems .problem b{font-weight:600}.problems .problem small{margin:2px 0 0}`;var pS=[255,253,250],F0=(i,t)=>i.lamps?.[t]?.entity??(t.startsWith("sypialnia_")?i.rooms?.sypialnia?.light:void 0),mS={halogen_rogi:"Rogi",halogen_srodki:"Środki",led_front:"LED front",sople:"Sople",taras:"Taras",kinkiet_sypialnia:"Kinkiet",kinkiety_wejscie:"Wejście"},gS=["pasek_pd","pasek_salon","pasek_rtv"],Uf=class extends HTMLElement{setConfig(t){if(t.view&&!["inside","outside"].includes(t.view))throw new Error("view: inside albo outside");if(t.daylight&&!Number.isFinite(t.daylight.orientation))throw new Error("daylight.orientation: azymut (stopnie), w który patrzy górna krawędź rzutu");let e=L0(t);this._config=e.config,this._unknown=e.unknown,this._used=D0(e.config),this._outside=t.view==="outside",this._zoom=null,this._destroy(),this.isConnected&&this._build()}set hass(t){this._hass=t,this._sync()}connectedCallback(){this._config&&!this._scene&&this._build()}disconnectedCallback(){this._destroy()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8}}static getStubConfig(){return{}}_destroy(){this._zoom=null,clearInterval(this._clock),this._nature=null,this._stopLive(),this._hive?.dispose(),this._hive=this._dock=this._badges=null,this._scene?.dispose(),this._scene=null,this._last=null,this._shownTime=null}_build(){let t=this._config,e=this.shadowRoot||this.attachShadow({mode:"open"});e.innerHTML=`<style>
      :host{display:block;height:100%}
      ha-card,.wrap{display:block;width:100%;height:100%;overflow:hidden}
      .view{width:100%;height:100%;min-height:280px;aspect-ratio:${t.aspect_ratio||"4 / 3"};touch-action:none}
      ha-card{position:relative;container-type:inline-size}
      .bar{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 20px)}
      .bar button{font:500 13px system-ui,sans-serif;color:#e6ebf2;background:rgba(38,45,56,.86);border:1px solid #4a5569;border-radius:16px;padding:7px 13px;cursor:pointer}
      .bar button.on{background:#e8b04a;border-color:#e8b04a;color:#1d1a12}
      .bar button[hidden],.room[hidden]{display:none}
      .room{align-self:center;margin-left:6px;pointer-events:none;font:600 17px system-ui,sans-serif;color:#e6ebf2;text-shadow:0 1px 4px #000}
      .bar .back{font-size:16px;padding:11px 20px;border-radius:22px}${b0}${O0}${A0}${P0}
    </style><ha-card><div class="view"></div><div class="bar"></div></ha-card>`;let n=e.querySelector(".bar"),s=e.querySelector("ha-card"),r={onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a}),onMore:a=>this._moreInfo(a),onCall:(a,c,u)=>this._hass?.callService(a,c,u),onHistory:(a,c,u)=>this._hass.callWS({type:"history/history_during_period",start_time:c.toISOString(),end_time:u.toISOString(),entity_ids:[a],minimal_response:!0,no_attributes:!0})};t.menu&&(this._hive=T0(s,t.menu,{onToggle:a=>a.master?this._toggle(a):r.onToggle(a.entity),onOff:a=>this._hass?.callService("homeassistant","turn_off",{entity_id:a.map(c=>c.master||c.entity)}),onMore:a=>this._moreInfo(a),onPick:a=>{this._dock.open({title:a.name||this._hass?.states[a.entity]?.attributes?.friendly_name||a.entity,entities:[{...a,modes:!0}]}),this._hive.dock(this._dock.height())},onUnpick:()=>{this._dock.hide(),this._hive?.dock(0)},onPopup:a=>this._openPopup(a),onOpen:a=>(this._badges?.show(a),this._badges?.height()||0)}),t.menu.badges?.length&&(this._badges=C0(s,t.menu.badges,{onOpen:a=>this._openBadge(a),onMore:a=>this._moreInfo(a),onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a})})),this._dock=Cf(s,{...r,dock:!0,onHide:()=>this._hive.dock(0)})),this._popup=Cf(s,r);let o=(a,c)=>n.appendChild(Object.assign(document.createElement("button"),{type:"button",textContent:a,onclick:c}));this._backButton=o("← Powrót",()=>this._zoomTo(null)),this._backButton.className="back",this._roomTitle=n.appendChild(Object.assign(document.createElement("div"),{className:"room"})),this._viewButton=o("",()=>{this._outside=!this._outside,this._showView()}),this._chips=Da.filter(a=>t.outdoor?.[a]?.entity).map(a=>[a,o(mS[a],()=>this._toggle(t.outdoor[a]))]);let l=o("");l.className="warn",l.hidden=!0,this._problems=U0(e.querySelector("ha-card"),l);try{this._scene=Wm(e.querySelector(".view"),{wallHeight:Math.max(ph,t.wall_height??ph),elevation:t.elevation??70,azimuth:t.azimuth??0,labels:t.labels??!0,names:Object.fromEntries(Object.entries(t.rooms||{}).map(([a,c])=>[a,c.name])),mirror:t.mirror??!1,orientation:t.daylight?.orientation,interactive:t.interactive??!0,onZoom:t.room_zoom===!1?void 0:a=>this._zoomTo(a),onTap:(a,c)=>{let u=this._config;if(a==="surface"){if(yh.includes(c))return;a="room"}if(a==="aquarium"&&u.aquarium){this._popup.open(u.aquarium);return}if(a==="lamp"&&u.lamps?.[c]?.master){this._toggle(u.lamps[c]);return}let h={room:u.rooms?.[c]?.light,door:u.doors?.[c]?.entity,window:u.windows?.[c]?.entity??u.shutters?.[yi.find(f=>f.sashes.includes(c))?.id]?.entity,shutter:u.shutters?.[c]?.entity,lamp:F0(u,c),outdoor:u.outdoor?.[c]?.entity,tv:u.tv?.entity}[a];h&&(["room","lamp","outdoor"].includes(a)?this._hass?.callService("homeassistant","toggle",{entity_id:h}):this._moreInfo(h))}})}catch(a){console.error("floorplan-3d-card",a),n.remove(),this._sync();let c=e.querySelector(".view");c.style.cssText="display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)",c.textContent=`Nie udało się uruchomić widoku 3D: ${a.message}`;return}this._clock=setInterval(()=>{this._tick(),this._syncNature()},5e3),this._sync(),this._showView(),this._loadPictures(this._scene)}async _loadPictures(t){let e=this._config.pictures;if(e)try{let n=typeof e=="string"?await fetch(e):null;if(n&&!n.ok)throw new Error(`${e}: ${n.status}`);let s=n?g0(await n.arrayBuffer(),this._config.pictures_key):e;await Promise.all(Qp.filter(r=>String(s[r]).startsWith("data:image/")).map(async r=>{let o=await Vm(s[r]);this._scene===t?t.setPicture(r,o):o.dispose()}))}catch(n){console.warn("floorplan-3d-card: nie wczytano obrazów",n)}}_tick(){let t=sm(new Date,this._hass?.config?.time_zone);t.join()!==this._shownTime&&(this._shownTime=t.join(),this._scene.setTime(...t))}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_openPopup(t){let e=this._config[t];e&&this._popup.open(t==="ventilation"?{title:e.title||"Rekuperacja",entities:[{...e,kind:"ventilation"}]}:e)}_navigate(t){history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}_openBadge(t){t.open?this._openPopup(t.open):t.group?this._hive.open(t.group):t.list?this._popup.open({title:t.name,entities:R0(t.list,this._hass?.states||{},t.exclude)}):t.navigate?this._navigate(t.navigate):this._moreInfo(t.entity)}_toggle(t){this._hass?.callService("homeassistant",ws(t,this._hass.states)?"turn_off":"turn_on",{entity_id:t.master||t.entity}),t.master&&this._hass?.states[t.entity]?.state==="off"&&this._hass.callService("homeassistant","turn_on",{entity_id:t.entity})}_zoomTo(t){this._popup.hide(),this._problems.hide(),this._zoom=t,this._hive?.show(t),this._scene.zoomTo(t),this._showView()}_showView(){this._scene.setOutside(this._outside),this._backButton.hidden=this._roomTitle.hidden=!this._zoom,this._roomTitle.textContent=this._zoom?this._config.rooms?.[this._zoom]?.name||wi.find(t=>t.id===this._zoom).name:"",this._viewButton.hidden=!!this._zoom||this._config.view_switch===!1,this._viewButton.textContent=this._outside?"Pokaż wnętrze":"Pokaż z zewnątrz";for(let[t,e]of this._chips)e.hidden=!this._outside||t==="sople"&&!this._season;this._syncLive()}_syncLive(){let t=this._config,e=this._hass?.states||{},n=t.outdoor?.led_front,s=r=>e[r.live]?.attributes?.entry_id;this._watch("led_front",this._outside&&ws(n,e)?s(n):void 0,30);for(let r of gS)this._watch(r,!this._outside&&ws(t.lamps?.[r],e)?s(t.lamps[r]):void 0)}_watch(t,e,n){let s=this._live[t];if(s?.entryId===e||(s?.end(),delete this._live[t],s?.leds&&this._plain(t),!e))return;let r=this._live[t]={entryId:e,leds:null};r.end=_0(e,o=>{r.leds=o&&x0(o,n),r.leds?this._scene.setLeds(t,r.leds):this._plain(t)})}_stopLive(){for(let t of Object.values(this._live||{}))t.end();this._live={}}_plain(t){t==="led_front"?this._plainLeds():this._plainLamp(t)}_plainLeds(){let t=this._config.outdoor?.led_front,e=this._hass?.states||{},n=e[t?.entity]?.attributes;this._scene.setOutdoor("led_front",ws(t,e),n?.rgb_color??void 0,(n?.brightness??255)/255)}_plainLamp(t){let e=this._config,n=this._hass?.states[F0(e,t)],s=e.lamps?.[t]?.master,r=t==="lustro_wc"?Ym(n):n?.attributes?.rgb_color??e.lamps?.[t]?.color??pS;this._scene.setLamp(t,n?.state==="on"&&(!s||this._hass.states[s]?.state==="on"),r,(n?.attributes?.brightness??255)/255)}_syncNature(){let t=this._config.daylight,e=this._hass;if(!t||!e||!this._scene)return;let n=e.config,s=e.states[t.sun]?.attributes,r=Number.isFinite(n?.latitude)&&!t.sun?Nm(new Date,n.latitude,n.longitude):s;if(!Number.isFinite(r?.elevation))return;let o={azimuth:r.azimuth,elevation:r.elevation,weather:Am(e.states[t.weather])},l=this._nature;l&&Math.abs(l.azimuth-o.azimuth)<.5&&Math.abs(l.elevation-o.elevation)<.15&&l.weather.clouds===o.weather.clouds&&l.weather.wet===o.weather.wet||(this._nature=o,this._scene.setNature(o))}_sync(){for(let c of[this._popup,this._dock,this._badges,this._hive])c?.update(this._hass);if(!this._scene)return;this._tick(),this._syncNature(),this._problems.show(this._unknown,this._hass?N0(this._used,this._hass.states):[]);let t=this._config,e=this._hass?.states||{},s=[...Object.values(t.rooms||{}).map(c=>c.light),...["doors","windows","shutters","lamps","outdoor"].flatMap(c=>Object.values(t[c]||{}).flatMap(u=>[u.entity,u.master,u.live])),t.outdoor?.sople?.season,t.night?.entity,t.tv?.entity,t.tv?.ambilight,t.aquarium?.light].map(c=>e[c]);if(this._last&&s.every((c,u)=>c===this._last[u]))return;this._last=s;for(let[c,{light:u,color:h}]of Object.entries(t.rooms||{})){let f=e[u];this._scene.setRoomLight(c,f?.state==="on",f?.attributes?.rgb_color??h,(f?.attributes?.brightness??255)/255)}for(let c of xh)(!this._live[c]?.leds||!ws(t.lamps[c],e))&&this._plainLamp(c);let r=e[t.tv?.ambilight],o=r?.attributes?.rgb_color,l=e[t.aquarium?.light];this._scene.setTv(xm(e[t.tv?.entity]),r?.state==="on"&&(o&&/manual|custom_color/i.test(r.attributes.effect||"")?[...o]:!0)),this._scene.setAquarium(l?.state==="on",(l?.attributes?.brightness??255)/255);let a=Da.map(c=>{let u=e[t.outdoor?.[c]?.entity],h=ws(t.outdoor?.[c],e);return c==="led_front"?(!h||!this._live.led_front?.leds)&&this._plainLeds():this._scene.setOutdoor(c,h,u?.attributes?.rgb_color??void 0,(u?.attributes?.brightness??255)/255),this._chips.find(([f])=>f===c)?.[1].classList.toggle("on",h),h});this._season=Zm(t.outdoor?.sople,e),this._scene.setSeason(this._season),this._scene.setNight($m(t.night,e,a.some(Boolean))),this._showView();for(let c of Th){let u=(c.kind==="door"?t.doors:t.windows)?.[c.id];this._scene.set(c.key,Xm(c,u,e[u?.entity]))}for(let c of Ah)this._scene.set(`roleta:${c}`,qm(e[t.shutters?.[c]?.entity]))}};customElements.get("floorplan-3d-card")||(customElements.define("floorplan-3d-card",Uf),window.customCards=window.customCards||[],window.customCards.push({type:"floorplan-3d-card",name:"Rzut domu 2,5D",description:"Własny widok domu z góry"}));})();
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
