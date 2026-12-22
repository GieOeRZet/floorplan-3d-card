(()=>{var Ns={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Us={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xd=0,pu=1,_d=2;var or=1,yd=2,ao=3,Os=0,Bn=1,we=2,ar=0,lo=1,Ki=2,mu=3,gu=4,oc=5;var lr=100,vd=101,bd=102,Sd=103,Md=104,ac=200,lc=201,Ed=202,wd=203,xu=204,_u=205,Td=206,Ad=207,Rd=208,Cd=209,Pd=210,Id=211,Ld=212,cc=213,hc=214,Tl=0,Al=1,Rl=2,kr=3,Cl=4,Pl=5,Il=6,Ll=7,yu=0,Dd=1,Nd=2,Qi=0,vu=1,bu=2,Su=3,Mu=4,Eu=5,wu=6,Tu=7;var Au=300,ys=301,Fs=302,da=303,pa=304,Tn=1e3,Yi=1001,Dl=1002,fn=1003,uc=1004;var Ru=1005;var dn=1006,Ud=1007;var cr=1008;var li=1009,Cu=1010,Pu=1011,co=1012,fc=1013,Fi=1014,ei=1015,Bi=1016,dc=1017,pc=1018,hr=1020,Iu=35902,Lu=35899,Du=1021,Nu=1022,zi=1023,ji=1026,ts=1027,mc=1028,gc=1029,Bs=1030,xc=1031;var _c=1033,ma=33776,ga=33777,xa=33778,_a=33779,yc=35840,vc=35841,bc=35842,Sc=35843,Mc=36196,Ec=37492,wc=37496,Tc=37488,Ac=37489,ya=37490,Rc=37491,Cc=37808,Pc=37809,Ic=37810,Lc=37811,Dc=37812,Nc=37813,Uc=37814,Oc=37815,Fc=37816,Bc=37817,zc=37818,kc=37819,Hc=37820,Gc=37821,Vc=36492,Wc=36494,Xc=36495,qc=36283,Yc=36284,va=36285,Zc=36286;var Bo=2300,Nl=2301,Ml=2302,eu=2303,nu=2400,iu=2401,su=2402;var Od=3200;var $c=0,Fd=1,vs="",me="srgb",zo="srgb-linear",ko="linear",Je="srgb";var El=7680;var Bd=519,zd=512,kd=513,Hd=514,Uu=515,Gd=516,Vd=517,Ou=518,Fu=519,Bu=35044;var zu="300 es",bi=2e3,Hr=2001;function x0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var _0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_0.Float16Array=Float16Array);function y0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wd(){let i=Gr("canvas");return i.style.display="block",i}var Ef={},Vr=null;function Ho(...i){let t="THREE."+i.shift();Vr?Vr("log",t,...i):console.log(t,...i)}function Xd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function be(...i){i=Xd(i);let t="THREE."+i.shift();if(Vr)Vr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ve(...i){i=Xd(i);let t="THREE."+i.shift();if(Vr)Vr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Zi(...i){let t=i.join(" ");t in Ef||(Ef[t]=!0,be(...i))}function qd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Yd={[Tl]:Tl,[Rl]:Il,[Cl]:Cl,[kr]:Pl,[Al]:Al,[Il]:Rl,[Ll]:Ll,[Pl]:kr},Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wf=1234567,No=Math.PI/180,Wr=180/Math.PI;function bs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function ku(i,t){return(i%t+t)%t}function v0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function b0(i,t,e){return i!==t?(e-i)/(t-i):0}function Uo(i,t,e){return(1-e)*i+e*t}function S0(i,t,e,n){return Uo(i,t,1-Math.exp(-e*n))}function M0(i,t=1){return t-Math.abs(ku(i,t*2)-t)}function E0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function w0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function T0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function A0(i,t){return i+Math.random()*(t-i)}function R0(i){return i*(.5-Math.random())}function C0(i){i!==void 0&&(wf=i);let t=wf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function P0(i){return i*No}function I0(i){return i*Wr}function L0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function D0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ba(i){return Math.pow(2,Math.floor(Math.log2(i)))}function N0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Sn={DEG2RAD:No,RAD2DEG:Wr,generateUUID:bs,clamp:Re,euclideanModulo:ku,mapLinear:v0,inverseLerp:b0,lerp:Uo,damp:S0,pingpong:M0,smoothstep:E0,smootherstep:w0,randInt:T0,randFloat:A0,randFloatSpread:R0,seededRandom:C0,degToRad:P0,radToDeg:I0,isPowerOfTwo:L0,ceilPowerOfTwo:D0,floorPowerOfTwo:ba,setQuaternionFromProperEuler:N0,normalize:Gu,denormalize:Hu},Ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],b=r[o+3];if(h!==b||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*b;m<0&&(f=-f,d=-d,p=-p,b=-b,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),T=Math.sin(_);g=Math.sin(g*_)/T,a=Math.sin(a*_)/T,l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+b*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+b*a;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+u*h+l*d-c*f,t[e+1]=l*p+u*f+c*h-a*d,t[e+2]=c*p+u*d+a*f-l*h,t[e+3]=u*p-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:be("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rh.copy(this).projectOnVector(t),this.sub(Rh)}reflect(t){return this.sub(Rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rh=new nt,Tf=new Qn,Te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],b=s[0],m=s[3],g=s[6],_=s[1],T=s[4],y=s[7],A=s[2],E=s[5],x=s[8];return r[0]=o*b+a*_+l*A,r[3]=o*m+a*T+l*E,r[6]=o*g+a*y+l*x,r[1]=c*b+u*_+h*A,r[4]=c*m+u*T+h*E,r[7]=c*g+u*y+h*x,r[2]=f*b+d*_+p*A,r[5]=f*m+d*T+p*E,r[8]=f*g+d*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=e*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return t[0]=h*b,t[1]=(s*c-u*n)*b,t[2]=(a*n-s*o)*b,t[3]=f*b,t[4]=(u*e-s*l)*b,t[5]=(s*r-a*e)*b,t[6]=d*b,t[7]=(n*l-c*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ch.makeScale(t,e)),this}rotate(t){return Zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ch.makeRotation(-t)),this}translate(t,e){return Zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ch.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ch=new Te,Af=new Te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rf=new Te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U0(){let i={enabled:!0,workingColorSpace:zo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Je&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Je&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zo]:{primaries:t,whitePoint:n,transfer:ko,toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:me},outputColorSpaceConfig:{drawingBufferColorSpace:me}},[me]:{primaries:t,whitePoint:n,transfer:Je,toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:me}}}),i}var Be=U0();function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vr,Ul=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vr===void 0&&(vr=Gr("canvas")),vr.width=t.width,vr.height=t.height;let s=vr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fs(e[n]/255)*255):e[n]=fs(e[n]);return{data:e,width:t.width,height:t.height}}else return be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},O0=0,Xr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ph(s[o].image)):r.push(Ph(s[o]))}else r=Ph(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(be("Texture: Unable to serialize Texture."),{})}var F0=0,Ih=new nt,Wn=class i extends Li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yi,s=Yi,r=dn,o=cr,a=zi,l=li,c=i.DEFAULT_ANISOTROPY,u=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=bs(),this.name="",this.source=new Xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ih).x}get height(){return this.source.getSize(Ih).y}get depth(){return this.source.getSize(Ih).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){be(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){be(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tn:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case Dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tn:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case Dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Au;Wn.DEFAULT_ANISOTROPY=1;var tn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],b=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+b)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,y=(d+1)/2,A=(g+1)/2,E=(u+f)/4,x=(h+b)/4,S=(p+m)/4;return T>y&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=x/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=S/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=S/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(h-b)*(h-b)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-b)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ol=class extends Li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends Ol{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Go=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fl=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Le=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,h,f,d,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,f,d,p,b,m)}set(t,e,n,s,r,o,a,l,c,u,h,f,d,p,b,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/br.setFromMatrixColumn(t,0).length(),r=1/br.setFromMatrixColumn(t,1).length(),o=1/br.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,p=a*u,b=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=f-b*c,e[9]=-a*l,e[2]=b-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,p=c*u,b=c*h;e[0]=f+b*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-p,e[6]=b+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,p=c*u,b=c*h;e[0]=f-b*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*u,e[9]=b-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*h,p=a*u,b=a*h;e[0]=l*u,e[4]=p*c-d,e[8]=f*c+b,e[1]=l*h,e[5]=b*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,b=a*c;e[0]=l*u,e[4]=b-f*h,e[8]=p*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+p,e[10]=f-b*h}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,b=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+b,e[5]=o*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*u,e[10]=b*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(B0,t,z0)}lookAt(t,e,n){let s=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),Es.crossVectors(n,di),Es.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Es.crossVectors(n,di)),Es.normalize(),Ga.crossVectors(di,Es),s[0]=Es.x,s[4]=Ga.x,s[8]=di.x,s[1]=Es.y,s[5]=Ga.y,s[9]=di.y,s[2]=Es.z,s[6]=Ga.z,s[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],b=n[6],m=n[10],g=n[14],_=n[3],T=n[7],y=n[11],A=n[15],E=s[0],x=s[4],S=s[8],R=s[12],v=s[1],P=s[5],C=s[9],w=s[13],U=s[2],Z=s[6],z=s[10],Y=s[14],X=s[3],H=s[7],q=s[11],Q=s[15];return r[0]=o*E+a*v+l*U+c*X,r[4]=o*x+a*P+l*Z+c*H,r[8]=o*S+a*C+l*z+c*q,r[12]=o*R+a*w+l*Y+c*Q,r[1]=u*E+h*v+f*U+d*X,r[5]=u*x+h*P+f*Z+d*H,r[9]=u*S+h*C+f*z+d*q,r[13]=u*R+h*w+f*Y+d*Q,r[2]=p*E+b*v+m*U+g*X,r[6]=p*x+b*P+m*Z+g*H,r[10]=p*S+b*C+m*z+g*q,r[14]=p*R+b*w+m*Y+g*Q,r[3]=_*E+T*v+y*U+A*X,r[7]=_*x+T*P+y*Z+A*H,r[11]=_*S+T*C+y*z+A*q,r[15]=_*R+T*w+y*Y+A*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],b=t[7],m=t[11],g=t[15],_=l*d-c*f,T=a*d-c*h,y=a*f-l*h,A=o*d-c*u,E=o*f-l*u,x=o*h-a*u;return e*(b*_-m*T+g*y)-n*(p*_-m*A+g*E)+s*(p*T-b*A+g*x)-r*(p*y-b*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],b=t[13],m=t[14],g=t[15],_=e*a-n*o,T=e*l-s*o,y=e*c-r*o,A=n*l-s*a,E=n*c-r*a,x=s*c-r*l,S=u*b-h*p,R=u*m-f*p,v=u*g-d*p,P=h*m-f*b,C=h*g-d*b,w=f*g-d*m,U=_*w-T*C+y*P+A*v-E*R+x*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/U;return t[0]=(a*w-l*C+c*P)*Z,t[1]=(s*C-n*w-r*P)*Z,t[2]=(b*x-m*E+g*A)*Z,t[3]=(f*E-h*x-d*A)*Z,t[4]=(l*v-o*w-c*R)*Z,t[5]=(e*w-s*v+r*R)*Z,t[6]=(m*y-p*x-g*T)*Z,t[7]=(u*x-f*y+d*T)*Z,t[8]=(o*C-a*v+c*S)*Z,t[9]=(n*v-e*C-r*S)*Z,t[10]=(p*E-b*y+g*_)*Z,t[11]=(h*y-u*E-d*_)*Z,t[12]=(a*R-o*P-l*S)*Z,t[13]=(e*P-n*R+s*S)*Z,t[14]=(b*T-p*A-m*_)*Z,t[15]=(u*A-h*T+f*_)*Z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,b=o*u,m=o*h,g=a*h,_=l*c,T=l*u,y=l*h,A=n.x,E=n.y,x=n.z;return s[0]=(1-(b+g))*A,s[1]=(d+y)*A,s[2]=(p-T)*A,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(f+g))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(p+T)*x,s[9]=(m-_)*x,s[10]=(1-(f+b))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=br.set(s[0],s[1],s[2]).length(),a=br.set(s[4],s[5],s[6]).length(),l=br.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ri.copy(this);let c=1/o,u=1/a,h=1/l;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=u,Ri.elements[5]*=u,Ri.elements[6]*=u,Ri.elements[8]*=h,Ri.elements[9]*=h,Ri.elements[10]*=h,e.setFromRotationMatrix(Ri),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=bi,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,b;if(l)p=r/(o-r),b=o*r/(o-r);else if(a===bi)p=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Hr)p=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=bi,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,b;if(l)p=1/(o-r),b=o/(o-r);else if(a===bi)p=-2/(o-r),b=-(o+r)/(o-r);else if(a===Hr)p=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},br=new nt,Ri=new Le,B0=new nt(0,0,0),z0=new nt(1,1,1),Es=new nt,Ga=new nt,di=new nt,Cf=new Le,Pf=new Qn,Di=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:be("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},k0=0,If=new nt,Sr=new Qn,as=new Le,Va=new nt,Mo=new nt,H0=new nt,G0=new Qn,Lf=new nt(1,0,0),Df=new nt(0,1,0),Nf=new nt(0,0,1),Uf={type:"added"},V0={type:"removed"},Mr={type:"childadded",child:null},Lh={type:"childremoved",child:null},Dh=!0,Nh=!0,An=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new Di,n=new Qn,s=new nt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new Te}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=Dh,this.matrixWorldAutoUpdate=Nh,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(Lf,t)}rotateY(t){return this.rotateOnAxis(Df,t)}rotateZ(t){return this.rotateOnAxis(Nf,t)}translateOnAxis(t,e){return If.copy(t).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lf,t)}translateY(t){return this.translateOnAxis(Df,t)}translateZ(t){return this.translateOnAxis(Nf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Va.copy(t):Va.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(Mo,Va,this.up):as.lookAt(Va,Mo,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(as),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uf),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(V0),Lh.child=t,this.dispatchEvent(Lh),Lh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),as.multiply(t.parent.matrixWorld)),t.applyMatrix4(as),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uf),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,H0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,G0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nh=t}};An.DEFAULT_UP=new nt(0,1,0);var Ce=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},W0={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,n),g=this._getHandJoint(c,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(W0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},js={h:0,s:0,l:0};function Uh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Be.workingColorSpace){return this.r=t,this.g=e,this.b=n,Be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Be.workingColorSpace){if(t=ku(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Uh(o,r,t+1/3),this.g=Uh(o,r,t),this.b=Uh(o,r,t-1/3)}return Be.colorSpaceToWorking(this,s),this}setStyle(t,e=me){function n(r){r!==void 0&&parseFloat(r)<1&&be("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:be("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);be("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){let n=Zd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):be("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return Be.workingToColorSpace(Gn.copy(this),t),Math.round(Re(Gn.r*255,0,255))*65536+Math.round(Re(Gn.g*255,0,255))*256+Math.round(Re(Gn.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.workingToColorSpace(Gn.copy(this),e);let n=Gn.r,s=Gn.g,r=Gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Be.workingColorSpace){return Be.workingToColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=me){Be.workingToColorSpace(Gn.copy(this),t);let e=Gn.r,n=Gn.g,s=Gn.b;return t!==me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(js),Ci.s===0&&(Ci.h=js.h),js.s===0&&(js.h=Ci.h);let n=Uo(Ci.h,js.h,e),s=Uo(Ci.s,js.s,e),r=Uo(Ci.l,js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new re;re.NAMES=Zd;var er=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pi=new nt,ls=new nt,Oh=new nt,cs=new nt,Er=new nt,wr=new nt,Of=new nt,Fh=new nt,Bh=new nt,zh=new nt,kh=new tn,Hh=new tn,Gh=new tn,Zr=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pi.subVectors(t,e),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pi.subVectors(s,e),ls.subVectors(n,e),Oh.subVectors(t,e);let o=Pi.dot(Pi),a=Pi.dot(ls),l=Pi.dot(Oh),c=ls.dot(ls),u=ls.dot(Oh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(o,cs.y),l.addScaledVector(a,cs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return kh.setScalar(0),Hh.setScalar(0),Gh.setScalar(0),kh.fromBufferAttribute(t,e),Hh.fromBufferAttribute(t,n),Gh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(kh,r.x),o.addScaledVector(Hh,r.y),o.addScaledVector(Gh,r.z),o}static isFrontFacing(t,e,n,s){return Pi.subVectors(n,e),ls.subVectors(t,e),Pi.cross(ls).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Pi.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,n),wr.subVectors(r,n),Fh.subVectors(t,n);let l=Er.dot(Fh),c=wr.dot(Fh);if(l<=0&&c<=0)return e.copy(n);Bh.subVectors(t,s);let u=Er.dot(Bh),h=wr.dot(Bh);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Er,o);zh.subVectors(t,r);let d=Er.dot(zh),p=wr.dot(zh);if(p>=0&&d<=p)return e.copy(r);let b=d*c-l*p;if(b<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(wr,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return Of.subVectors(r,s),a=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector(Of,a);let g=1/(m+b+f);return o=b*g,a=f*g,e.copy(n).addScaledVector(Er,o).addScaledVector(wr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ii):Ii.fromBufferAttribute(r,o),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(t.matrixWorld),this.union(Wa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Eo),Xa.subVectors(this.max,Eo),Tr.subVectors(t.a,Eo),Ar.subVectors(t.b,Eo),Rr.subVectors(t.c,Eo),!Vh(X0,Tr,Ar,Rr,Xa)))return!1;ws.subVectors(Ar,Tr),Ts.subVectors(Rr,Ar),Js.subVectors(Tr,Rr);let e=[0,-ws.z,ws.y,0,-Ts.z,Ts.y,0,-Js.z,Js.y,ws.z,0,-ws.x,Ts.z,0,-Ts.x,Js.z,0,-Js.x,-ws.y,ws.x,0,-Ts.y,Ts.x,0,-Js.y,Js.x,0];return Vh(e,Tr,Ar,Rr,Xa)?(qa.crossVectors(ws,Ts),e=[qa.x,qa.y,qa.z],Vh(e,Tr,Ar,Rr,Xa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hs=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Ii=new nt,Wa=new Si,Tr=new nt,Ar=new nt,Rr=new nt,ws=new nt,Ts=new nt,Js=new nt,Eo=new nt,Xa=new nt,qa=new nt,Ks=new nt,X0=[1,0,0,0,1,0,0,0,1];function Vh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ks.fromArray(i,r);let a=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),l=t.dot(Ks),c=e.dot(Ks),u=n.dot(Ks);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var bn=new nt,Ya=new Ft,q0=0,oi=class extends Li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:q0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bu,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=t!==void 0?jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix3(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gu(t,this.array)}};var $r=class extends oi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var jr=class extends oi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends oi{constructor(t,e,n){super(new Float32Array(t),e,n)}},Y0=new Si,wo=new nt,Wh=new nt,Ji=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Y0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wo.subVectors(t,this.center);let e=wo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wo.copy(t.center).add(Wh)),this.expandByPoint(wo.copy(t.center).sub(Wh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Z0=0,vi=new Le,Xh=new An,Cr=new nt,pi=new Si,To=new Si,Xi=new nt,Za=new nt,$a=new nt,Fe=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(x0(t)?jr:$r)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,n){return vi.makeTranslation(t,e,n),this.applyMatrix4(vi),this}scale(t,e,n){return vi.makeScale(t,e,n),this.applyMatrix4(vi),this}lookAt(t){return Xh.lookAt(t),Xh.updateMatrix(),this.applyMatrix4(Xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Za.addVectors(this.boundingBox.min,pi.min),$a.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Za),this.boundingBox.expandByPoint($a)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(Za.addVectors(pi.min,To.min),$a.addVectors(pi.max,To.max),pi.expandByPoint(Za),pi.expandByPoint($a)):(pi.expandByPoint(To.min),pi.expandByPoint(To.max))}pi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Xi.fromBufferAttribute(a,c),l&&(Cr.fromBufferAttribute(t,c),Xi.add(Cr)),s=Math.max(s,n.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new oi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new nt,l[R]=new nt;let u=new nt,h=new nt,f=new nt,d=new Ft,p=new Ft,b=new Ft,m=new nt,g=new nt;function _(R,v,P){c[R]=c[v]=c[P]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,v),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,v),b.fromBufferAttribute(r,P),h.sub(u),f.sub(u),p.sub(d),b.sub(d);let C=1/(p.x*b.y-b.x*p.y);isFinite(C)&&(m.copy(h).multiplyScalar(b.y).addScaledVector(f,-p.y).multiplyScalar(C),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-b.x).multiplyScalar(C),a[R].add(m),a[v].add(m),a[P].add(m),l[R].add(g),l[v].add(g),l[P].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let R=0,v=T.length;R<v;++R){let P=T[R],C=P.start,w=P.count;for(let U=C,Z=Math.min(t.count,C+w);U<Z;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new nt,A=new nt,E=new nt,x=new nt;function S(R){E.fromBufferAttribute(s,R),x.copy(E);let v=a[R];y.copy(v),y.sub(E.multiplyScalar(E.dot(v))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),A.crossVectors(x,v);let C=A.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,C)}for(let R=0,v=n.count;R<v;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new oi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new nt,r=new nt,o=new nt,a=new nt,l=new nt,c=new nt,u=new nt,h=new nt;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),b=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xi.fromBufferAttribute(t,e),Xi.normalize(),t.setXYZ(e,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let b=0,m=l.length;b<m;b++){a.isInterleavedBufferAttribute?d=l[b]*a.data.stride+a.offset:d=l[b]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new oi(f,u,h)}if(this.index===null)return be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bu,this.updateRanges=[],this.version=0,this.uuid=bs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ff(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ff(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ff(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=bs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Jn=new nt,Jr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?jc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.applyMatrix4(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.applyNormalMatrix(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.transformDirection(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ho("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new oi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ho("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gu(t,this.data.array)}},qh=new nt,$0=new nt,j0=new Te,Kn=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=qh.subVectors(n,e).cross($0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(qh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||j0.getNormalMatrix(t),s=this.coplanarPoint(qh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},J0=0,Ni=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=lo,this.side=Os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xu,this.blendDst=_u,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=El,this.stencilZFail=El,this.stencilZPass=El,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){be(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){be(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Kr=class extends Ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pr,Ao=new nt,Ir=new nt,Lr=new nt,Dr=new Ft,Ro=new Ft,$d=new Le,ja=new nt,Co=new nt,Ja=new nt,Bf=new Ft,Yh=new Ft,zf=new Ft,Wo=class extends An{constructor(t=new Kr){if(super(),this.isSprite=!0,this.type="Sprite",Pr===void 0){Pr=new Fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vo(e,5);Pr.setIndex([0,1,2,0,2,3]),Pr.setAttribute("position",new Jr(n,3,0,!1)),Pr.setAttribute("uv",new Jr(n,2,3,!1))}this.geometry=Pr,this.material=t,this.center=new Ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ir.setFromMatrixScale(this.matrixWorld),$d.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Lr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ir.multiplyScalar(-Lr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ka(ja.set(-.5,-.5,0),Lr,o,Ir,s,r),Ka(Co.set(.5,-.5,0),Lr,o,Ir,s,r),Ka(Ja.set(.5,.5,0),Lr,o,Ir,s,r),Bf.set(0,0),Yh.set(1,0),zf.set(1,1);let a=t.ray.intersectTriangle(ja,Co,Ja,!1,Ao);if(a===null&&(Ka(Co.set(-.5,.5,0),Lr,o,Ir,s,r),Yh.set(0,1),a=t.ray.intersectTriangle(ja,Ja,Co,!1,Ao),a===null))return;let l=t.ray.origin.distanceTo(Ao);l<t.near||l>t.far||e.push({distance:l,point:Ao.clone(),uv:Zr.getInterpolation(Ao,ja,Co,Ja,Bf,Yh,zf,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ka(i,t,e,n,s,r){Dr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ro.x=r*Dr.x-s*Dr.y,Ro.y=s*Dr.x+r*Dr.y):Ro.copy(Dr),i.copy(t),i.x+=Ro.x,i.y+=Ro.y,i.applyMatrix4($d)}var us=new nt,Zh=new nt,Qa=new nt,tl=new nt,ds=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zh.copy(t).add(e).multiplyScalar(.5),Qa.copy(e).sub(t).normalize(),tl.copy(this.origin).sub(Zh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qa),a=tl.dot(this.direction),l=-tl.dot(Qa),c=tl.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let b=1/u;h*=b,f*=b,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Zh).addScaledVector(Qa,f),d}intersectSphere(t,e){if(t.radius<0)return null;us.subVectors(t.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,b=e.y-o.y,m=e.z-o.z,g=n.x-o.x,_=n.y-o.y,T=n.z-o.z,y=Math.abs(l),A=Math.abs(c),E=Math.abs(u),x,S,R,v,P,C,w,U,Z,z,Y,X;if(y>=A&&y>=E?(R=l,C=h,Z=p,X=g,l>=0?(x=c,S=u,v=f,P=d,w=b,U=m,z=_,Y=T):(x=u,S=c,v=d,P=f,w=m,U=b,z=T,Y=_)):A>=E?(R=c,C=f,Z=b,X=_,c>=0?(x=u,S=l,v=d,P=h,w=m,U=p,z=T,Y=g):(x=l,S=u,v=h,P=d,w=p,U=m,z=g,Y=T)):(R=u,C=d,Z=m,X=T,u>=0?(x=l,S=c,v=h,P=f,w=p,U=b,z=g,Y=_):(x=c,S=l,v=f,P=h,w=b,U=p,z=_,Y=g)),R===0)return null;let H=x/R,q=S/R,Q=1/R,W=v-H*C,tt=P-q*C,N=w-H*Z,$=U-q*Z,O=z-H*X,j=Y-q*X,K=O*$-j*N,ct=W*j-tt*O,_t=N*tt-$*W;if(s){if(K<0||ct<0||_t<0)return null}else if((K<0||ct<0||_t<0)&&(K>0||ct>0||_t>0))return null;let dt=K+ct+_t;if(dt===0)return null;let St=Q*(K*C+ct*Z+_t*X);return(dt>0?St<0:St>0)?null:this.at(St/dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pn=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kf=new Le,Qs=new ds,el=new Ji,Hf=new nt,nl=new nt,il=new nt,sl=new nt,Gf=new nt,Vf=new nt,Wf=new nt,rl=new Ft,ol=new Ft,al=new Ft,$h=new tn,ll=new tn,Xf=new nt,cl=new nt,ze=class extends An{constructor(t=new Fe,e=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ll.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&($h.fromBufferAttribute(o[c],e),a?ll.addScaledVector($h,h):ll.addScaledVector($h.sub(n),h))}n.add(ll)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),Qs.copy(t.ray).recast(t.near),!(el.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(el,Hf)===null||Qs.origin.distanceToSquared(Hf)>(t.far-t.near)**2))&&(kf.copy(r).invert(),Qs.copy(t.ray).applyMatrix4(kf),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,b=f.length;p<b;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),T=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,A=T;y<A;y+=3){let E=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);s=hl(this,g,t,n,c,u,h,E,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(a.count,d.start+d.count);for(let m=p,g=b;m<g;m+=3){let _=a.getX(m),T=a.getX(m+1),y=a.getX(m+2);s=hl(this,o,t,n,c,u,h,_,T,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,b=f.length;p<b;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,A=T;y<A;y+=3){let E=y,x=y+1,S=y+2;s=hl(this,g,t,n,c,u,h,E,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let m=p,g=b;m<g;m+=3){let _=m,T=m+1,y=m+2;s=hl(this,o,t,n,c,u,h,_,T,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function K0(i,t,e,n,s,r,o,a){let l;if(t.side===Bn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Os,a),l===null)return null;cl.copy(a),cl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(cl);return c<e.near||c>e.far?null:{distance:c,point:cl.clone(),object:i}}function hl(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,nl),i.getVertexAttribute("position",l,il),i.getVertexAttribute("position",c,sl);let u=K0(i,t,e,n,nl,il,sl,Xf);if(u){let h=new nt;Zr.getBarycoord(Xf,nl,il,sl,h),s&&(i.getVertexAttribute("uv",a,rl),i.getVertexAttribute("uv",l,ol),i.getVertexAttribute("uv",c,al),u.uv=new Ft().addScaledVector(rl,h.x).addScaledVector(ol,h.y).addScaledVector(al,h.z)),r&&(i.getVertexAttribute("uv1",a,rl),i.getVertexAttribute("uv1",l,ol),i.getVertexAttribute("uv1",c,al),u.uv1=new Ft().addScaledVector(rl,h.x).addScaledVector(ol,h.y).addScaledVector(al,h.z)),o&&(i.getVertexAttribute("normal",a,Gf),i.getVertexAttribute("normal",l,Vf),i.getVertexAttribute("normal",c,Wf),u.normal=new nt().addScaledVector(Gf,h.x).addScaledVector(Vf,h.y).addScaledVector(Wf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new nt,materialIndex:0};Zr.getNormal(nl,il,sl,f.normal),u.face=f,u.barycoord=h}return u}var ti=class extends Wn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=fn,u=fn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qr=class extends oi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Nr=new Le,qf=new Le,ul=[],Yf=new Si,Q0=new Le,Po=new ze,Io=new Ji,Ui=class extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Q0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nr),Yf.copy(t.boundingBox).applyMatrix4(Nr),this.boundingBox.union(Yf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nr),Io.copy(t.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Io)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Po.geometry=this.geometry,Po.material=this.material,Po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(n),t.ray.intersectsSphere(Io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nr),qf.multiplyMatrices(n,Nr),Po.matrixWorld=qf,Po.raycast(t,ul);for(let o=0,a=ul.length;o<a;o++){let l=ul[o];l.instanceId=r,l.object=this,e.push(l)}ul.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ti(new Float32Array(s*this.count),s,this.count,mc,ei));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},tr=new Ji,tg=new Ft(.5,.5),fl=new nt,Rs=class{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],b=r[9],m=r[10],g=r[11],_=r[12],T=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-o,d-u,g-p,A-_).normalize(),s[1].setComponents(c+o,d+u,g+p,A+_).normalize(),s[2].setComponents(c+a,d+h,g+b,A+T).normalize(),s[3].setComponents(c-a,d-h,g-b,A-T).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,g-m,A-y).normalize();else if(s[4].setComponents(c-l,d-f,g-m,A-y).normalize(),e===bi)s[5].setComponents(c+l,d+f,g+m,A+y).normalize();else if(e===Hr)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(t){tr.center.set(0,0,0);let e=tg.distanceTo(t.center);return tr.radius=.7071067811865476+e,tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fl.x=s.normal.x>0?t.max.x:t.min.x,fl.y=s.normal.y>0?t.max.y:t.min.y,fl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zf=new Le,Bl=class i{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Zf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Rs),n[s].setFromProjectionMatrix(Zf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Rs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var to=class extends Ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},zl=new nt,kl=new nt,$f=new Le,Lo=new ds,dl=new Ji,jh=new nt,jf=new nt,Hl=class extends An{constructor(t=new Fe,e=new to){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)zl.fromBufferAttribute(e,s-1),kl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=zl.distanceTo(kl);t.setAttribute("lineDistance",new fe(n,1))}else be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(s),dl.radius+=r,t.ray.intersectsSphere(dl)===!1)return;$f.copy(s).invert(),Lo.copy(t.ray).applyMatrix4($f);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let b=d,m=p-1;b<m;b+=c){let g=u.getX(b),_=u.getX(b+1),T=pl(this,t,Lo,l,g,_,b);T&&e.push(T)}if(this.isLineLoop){let b=u.getX(p-1),m=u.getX(d),g=pl(this,t,Lo,l,b,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let b=d,m=p-1;b<m;b+=c){let g=pl(this,t,Lo,l,b,b+1,b);g&&e.push(g)}if(this.isLineLoop){let b=pl(this,t,Lo,l,p-1,d,p-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(zl.fromBufferAttribute(a,s),kl.fromBufferAttribute(a,r),e.distanceSqToSegment(zl,kl,jh,jf)>n)return;jh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(jh);if(!(c<t.near||c>t.far))return{distance:c,point:jf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Jf=new nt,Kf=new nt,Xo=class extends Hl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Jf.fromBufferAttribute(e,s),Kf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Jf.distanceTo(Kf);t.setAttribute("lineDistance",new fe(n,1))}else be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cs=class extends Ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qf=new Le,ru=new ds,ml=new Ji,gl=new nt,nr=class extends An{constructor(t=new Fe,e=new Cs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(s),ml.radius+=r,t.ray.intersectsSphere(ml)===!1)return;Qf.copy(s).invert(),ru.copy(t.ray).applyMatrix4(Qf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,b=d;p<b;p++){let m=c.getX(p);gl.fromBufferAttribute(h,m),td(gl,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,b=d;p<b;p++)gl.fromBufferAttribute(h,p),td(gl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function td(i,t,e,n,s,r,o){let a=ru.distanceSqToPoint(i);if(a<e){let l=new nt;ru.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var qo=class extends Wn{constructor(t=[],e=ys,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rn=class extends Wn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ps=class extends Wn{constructor(t,e,n=Fi,s,r,o,a=fn,l=fn,c,u=ji,h=1){if(u!==ji&&u!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Yo=class extends ps{constructor(t,e=Fi,n=ys,s,r,o=fn,a=fn,l,c=ji){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zo=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pe=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(h,2));function p(b,m,g,_,T,y,A,E,x,S,R){let v=y/x,P=A/S,C=y/2,w=A/2,U=E/2,Z=x+1,z=S+1,Y=0,X=0,H=new nt;for(let q=0;q<z;q++){let Q=q*P-w;for(let W=0;W<Z;W++){let tt=W*v-C;H[b]=tt*_,H[m]=Q*T,H[g]=U,c.push(H.x,H.y,H.z),H[b]=0,H[m]=0,H[g]=E>0?1:-1,u.push(H.x,H.y,H.z),h.push(W/x),h.push(1-q/S),Y+=1}}for(let q=0;q<S;q++)for(let Q=0;Q<x;Q++){let W=f+Q+Z*q,tt=f+Q+Z*(q+1),N=f+(Q+1)+Z*(q+1),$=f+(Q+1)+Z*q;l.push(W,tt,$),l.push(tt,N,$),X+=6}a.addGroup(d,X,R),d+=X,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ir=class i extends Fe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,p=n*2+r,b=s+1,m=new nt,g=new nt;for(let _=0;_<=p;_++){let T=0,y=0,A=0,E=0;if(_<=n){let R=_/n,v=R*Math.PI/2;y=-u-t*Math.cos(v),A=t*Math.sin(v),E=-t*Math.cos(v),T=R*h}else if(_<=n+r){let R=(_-n)/r;y=-u+R*e,A=t,E=0,T=h+R*f}else{let R=(_-n-r)/n,v=R*Math.PI/2;y=u+t*Math.sin(v),A=t*Math.cos(v),E=t*Math.sin(v),T=h+f+R*h}let x=Math.max(0,Math.min(1,T/d)),S=0;_===0?S=-.5/s:_===p&&(S=.5/s);for(let R=0;R<=s;R++){let v=R/s,P=v*Math.PI*2,C=Math.sin(P),w=Math.cos(P);g.x=-A*w,g.y=y,g.z=A*C,a.push(g.x,g.y,g.z),m.set(-A*w,E,A*C),m.normalize(),l.push(m.x,m.y,m.z),c.push(v+S,x)}if(_>0){let R=(_-1)*b;for(let v=0;v<s;v++){let P=R+v,C=R+v+1,w=_*b+v,U=_*b+v+1;o.push(P,C,w),o.push(C,U,w)}}}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Oi=class i extends Fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new nt,u=new Ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ue=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,b=[],m=n/2,g=0;_(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(d,2));function _(){let y=new nt,A=new nt,E=0,x=(e-t)/n;for(let S=0;S<=r;S++){let R=[],v=S/r,P=v*(e-t)+t;for(let C=0;C<=s;C++){let w=C/s,U=w*l+a,Z=Math.sin(U),z=Math.cos(U);A.x=P*Z,A.y=-v*n+m,A.z=P*z,h.push(A.x,A.y,A.z),y.set(Z,x,z).normalize(),f.push(y.x,y.y,y.z),d.push(w,1-v),R.push(p++)}b.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let v=b[R][S],P=b[R+1][S],C=b[R+1][S+1],w=b[R][S+1];(t>0||R!==0)&&(u.push(v,P,w),E+=3),(e>0||R!==r-1)&&(u.push(P,C,w),E+=3)}c.addGroup(g,E,0),g+=E}function T(y){let A=p,E=new Ft,x=new nt,S=0,R=y===!0?t:e,v=y===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),p++;let P=p;for(let C=0;C<=s;C++){let U=C/s*l+a,Z=Math.cos(U),z=Math.sin(U);x.x=R*z,x.y=m*v,x.z=R*Z,h.push(x.x,x.y,x.z),f.push(0,v,0),E.x=Z*.5+.5,E.y=z*.5*v+.5,d.push(E.x,E.y),p++}for(let C=0;C<s;C++){let w=A+C,U=P+C;y===!0?u.push(U,U+1,w):u.push(U+1,U,w),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ms=class i extends Ue{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$o=class i extends Fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let T=new nt,y=new nt,A=new nt;for(let E=0;E<e.length;E+=3)d(e[E+0],T),d(e[E+1],y),d(e[E+2],A),l(T,y,A,_)}function l(_,T,y,A){let E=A+1,x=[];for(let S=0;S<=E;S++){x[S]=[];let R=_.clone().lerp(y,S/E),v=T.clone().lerp(y,S/E),P=E-S;for(let C=0;C<=P;C++)C===0&&S===E?x[S][C]=R:x[S][C]=R.clone().lerp(v,C/P)}for(let S=0;S<E;S++)for(let R=0;R<2*(E-S)-1;R++){let v=Math.floor(R/2);R%2===0?(f(x[S][v+1]),f(x[S+1][v]),f(x[S][v])):(f(x[S][v+1]),f(x[S+1][v+1]),f(x[S+1][v]))}}function c(_){let T=new nt;for(let y=0;y<r.length;y+=3)T.x=r[y+0],T.y=r[y+1],T.z=r[y+2],T.normalize().multiplyScalar(_),r[y+0]=T.x,r[y+1]=T.y,r[y+2]=T.z}function u(){let _=new nt;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let y=m(_)/2/Math.PI+.5,A=g(_)/Math.PI+.5;o.push(y,1-A)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){let T=o[_+0],y=o[_+2],A=o[_+4],E=Math.max(T,y,A),x=Math.min(T,y,A);E>.9&&x<.1&&(T<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,T){let y=_*3;T.x=t[y+0],T.y=t[y+1],T.z=t[y+2]}function p(){let _=new nt,T=new nt,y=new nt,A=new nt,E=new Ft,x=new Ft,S=new Ft;for(let R=0,v=0;R<r.length;R+=9,v+=6){_.set(r[R+0],r[R+1],r[R+2]),T.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),E.set(o[v+0],o[v+1]),x.set(o[v+2],o[v+3]),S.set(o[v+4],o[v+5]),A.copy(_).add(T).add(y).divideScalar(3);let P=m(A);b(E,v+0,_,P),b(x,v+2,T,P),b(S,v+4,y,P)}}function b(_,T,y,A){A<0&&_.x===1&&(o[T]=_.x-1),y.x===0&&y.z===0&&(o[T]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){be("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ft:new nt);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new nt,s=[],r=[],o=[],a=new nt,l=new Le;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new nt)}r[0]=new nt,o[0]=new nt;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},eo=class extends gi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Gl=class extends eo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ed=new nt,nd=new nt,Jh=new Vu,Kh=new Vu,Qh=new Vu,xi=class extends gi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new nt){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(nd.subVectors(s[0],s[1]).add(s[0]),c=nd);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ed.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ed),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),b=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),Jh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,b,m),Kh.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,b,m),Qh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,b,m)}else this.curveType==="catmullrom"&&(Jh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Kh.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Qh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Jh.calc(l),Kh.calc(l),Qh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function id(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function eg(i,t){let e=1-i;return e*e*t}function ng(i,t){return 2*(1-i)*i*t}function ig(i,t){return i*i*t}function Oo(i,t,e,n){return eg(i,t)+ng(i,e)+ig(i,n)}function sg(i,t){let e=1-i;return e*e*e*t}function rg(i,t){let e=1-i;return 3*e*e*i*t}function og(i,t){return 3*(1-i)*i*i*t}function ag(i,t){return i*i*i*t}function Fo(i,t,e,n,s){return sg(i,t)+rg(i,e)+og(i,n)+ag(i,s)}var jo=class extends gi{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fo(t,s.x,r.x,o.x,a.x),Fo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vl=class extends gi{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fo(t,s.x,r.x,o.x,a.x),Fo(t,s.y,r.y,o.y,a.y),Fo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jo=class extends gi{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gs=class extends gi{constructor(t=new nt,e=new nt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends gi{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Oo(t,s.x,r.x,o.x),Oo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends gi{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Oo(t,s.x,r.x,o.x),Oo(t,s.y,r.y,o.y),Oo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xs=class extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(id(a,l.x,c.x,u.x,h.x),id(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},Wl=Object.freeze({__proto__:null,ArcCurve:Gl,CatmullRomCurve3:xi,CubicBezierCurve:jo,CubicBezierCurve3:Vl,EllipseCurve:eo,LineCurve:Jo,LineCurve3:gs,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:Qo,SplineCurve:xs}),Xl=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Wl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fn=class extends Xl{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Jo(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ko(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new jo(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new xs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new eo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ie=class extends Fn{constructor(t){super(t),this.uuid=bs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Fn().fromJSON(s))}return this}};function lg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=jd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=dg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,h=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return ta(r,o,e,a,l,c,0),o}function jd(i,t,e,n,s){let r;if(s===Eg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=sd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=sd(o/n|0,i[o],i[o+1],r);return r&&no(r,r.next)&&(na(r),r=r.next),r}function sr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(no(e,e.next)||un(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ta(i,t,e,n,s,r,o){if(!i)return;!o&&r&&_g(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?hg(i,n,s,r):cg(i)){t.push(l.i,i.i,c.i),na(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ug(sr(i),t),ta(i,t,e,n,s,r,2)):o===2&&fg(i,t,e,n,s,r):ta(sr(i),t,e,n,s,r,1);break}}}function cg(i){let t=i.prev,e=i,n=i.next;if(un(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Do(s,a,r,l,o,c,p.x,p.y)&&un(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(un(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(u,h,f),b=Math.max(a,l,c),m=Math.max(u,h,f),g=ou(d,p,t,e,n),_=ou(b,m,t,e,n),T=i.prevZ,y=i.nextZ;for(;T&&T.z>=g&&y&&y.z<=_;){if(T.x>=d&&T.x<=b&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&Do(a,u,l,h,c,f,T.x,T.y)&&un(T.prev,T,T.next)>=0||(T=T.prevZ,y.x>=d&&y.x<=b&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Do(a,u,l,h,c,f,y.x,y.y)&&un(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;T&&T.z>=g;){if(T.x>=d&&T.x<=b&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&Do(a,u,l,h,c,f,T.x,T.y)&&un(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=b&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Do(a,u,l,h,c,f,y.x,y.y)&&un(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ug(i,t){let e=i;do{let n=e.prev,s=e.next.next;!no(n,s)&&Kd(n,e,e.next,s)&&ea(n,s)&&ea(s,n)&&(t.push(n.i,e.i,s.i),na(e),na(e.next),e=i=s),e=e.next}while(e!==i);return sr(e)}function fg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bg(o,a)){let l=Qd(o,a);o=sr(o,o.next),l=sr(l,l.next),ta(o,t,e,n,s,r,0),ta(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function dg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=jd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(vg(c))}s.sort(pg);for(let r=0;r<s.length;r++)e=mg(s[r],e);return e}function pg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function mg(i,t){let e=gg(i,t);if(!e)return t;let n=Qd(e,i);return sr(n,n.next),sr(e,e.next)}function gg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(no(i,e))return e;do{if(no(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Jd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);ea(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&xg(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function xg(i,t){return un(i.prev,i,t.prev)<0&&un(t.next,i,i.next)<0}function _g(i,t,e,n){let s=i;do s.z===0&&(s.z=ou(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yg(s)}function yg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ou(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function vg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Jd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Do(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Jd(i,t,e,n,s,r,o,a)}function bg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Sg(i,t)&&(ea(i,t)&&ea(t,i)&&Mg(i,t)&&(un(i.prev,i,t.prev)||un(i,t.prev,t))||no(i,t)&&un(i.prev,i,i.next)>0&&un(t.prev,t,t.next)>0)}function un(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function no(i,t){return i.x===t.x&&i.y===t.y}function Kd(i,t,e,n){let s=_l(un(i,t,e)),r=_l(un(i,t,n)),o=_l(un(e,n,i)),a=_l(un(e,n,t));return!!(s!==r&&o!==a||s===0&&xl(i,e,t)||r===0&&xl(i,n,t)||o===0&&xl(e,i,n)||a===0&&xl(e,t,n))}function xl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function _l(i){return i>0?1:i<0?-1:0}function Sg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Kd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ea(i,t){return un(i.prev,i,i.next)<0?un(i,t,i.next)>=0&&un(i,i.prev,t)>=0:un(i,t,i.prev)<0||un(i,i.next,t)<0}function Mg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qd(i,t){let e=au(i.i,i.x,i.y),n=au(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function sd(i,t,e,n){let s=au(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function au(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Eg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var lu=class{static triangulate(t,e,n=2){return lg(t,e,n)}},$i=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];rd(t),od(n,t);let o=t.length;e.forEach(rd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,od(n,e[l]);let a=lu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function rd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function od(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var We=class i extends Fe{constructor(t=new Ie([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:wg,T,y=!1,A,E,x,S;if(g){T=g.getSpacedPoints(u),y=!0,f=!1;let B=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(u,B),E=new nt,x=new nt,S=new nt}f||(m=0,d=0,p=0,b=0);let R=a.extractPoints(c),v=R.shape,P=R.holes;!$i.isClockWise(v)&&(v=v.reverse());for(let B=0,F=P.length;B<F;B++){let I=P[B];$i.isClockWise(I)&&(P[B]=I.reverse())}function w(B){let I=10000000000000001e-36,G=B[0];for(let J=1;J<=B.length;J++){let it=J%B.length,st=B[it],mt=st.x-G.x,It=st.y-G.y,gt=mt*mt+It*It,k=Math.max(Math.abs(st.x),Math.abs(st.y),Math.abs(G.x),Math.abs(G.y)),jt=I*k*k;if(gt<=jt){B.splice(it,1),J--;continue}G=st}}w(v),P.forEach(w);let U=P.length,Z=v;for(let B=0;B<U;B++){let F=P[B];v=v.concat(F)}function z(B,F,I){return F||ve("ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(F,I)}let Y=v.length;function X(B,F,I){let G,J,it,st=B.x-F.x,mt=B.y-F.y,It=I.x-B.x,gt=I.y-B.y,k=st*st+mt*mt,jt=st*gt-mt*It;if(Math.abs(jt)>Number.EPSILON){let Xt=Math.sqrt(k),Kt=Math.sqrt(It*It+gt*gt),Wt=F.x-mt/Xt,ht=F.y+st/Xt,lt=I.x-gt/Kt,wt=I.y+It/Kt,L=((lt-Wt)*gt-(wt-ht)*It)/(st*gt-mt*It);G=Wt+st*L-B.x,J=ht+mt*L-B.y;let M=G*G+J*J;if(M<=2)return new Ft(G,J);it=Math.sqrt(M/2)}else{let Xt=!1;st>Number.EPSILON?It>Number.EPSILON&&(Xt=!0):st<-Number.EPSILON?It<-Number.EPSILON&&(Xt=!0):Math.sign(mt)===Math.sign(gt)&&(Xt=!0),Xt?(G=-mt,J=st,it=Math.sqrt(k)):(G=st,J=mt,it=Math.sqrt(k/2))}return new Ft(G/it,J/it)}let H=[];for(let B=0,F=Z.length,I=F-1,G=B+1;B<F;B++,I++,G++)I===F&&(I=0),G===F&&(G=0),H[B]=X(Z[B],Z[I],Z[G]);let q=[],Q,W=H.concat();for(let B=0,F=U;B<F;B++){let I=P[B];Q=[];for(let G=0,J=I.length,it=J-1,st=G+1;G<J;G++,it++,st++)it===J&&(it=0),st===J&&(st=0),Q[G]=X(I[G],I[it],I[st]);q.push(Q),W=W.concat(Q)}let tt;if(m===0)tt=$i.triangulateShape(Z,P);else{let B=[],F=[];for(let I=0;I<m;I++){let G=I/m,J=d*Math.cos(G*Math.PI/2),it=p*Math.sin(G*Math.PI/2)+b;for(let st=0,mt=Z.length;st<mt;st++){let It=z(Z[st],H[st],it);ct(It.x,It.y,-J),G===0&&B.push(It)}for(let st=0,mt=U;st<mt;st++){let It=P[st];Q=q[st];let gt=[];for(let k=0,jt=It.length;k<jt;k++){let Xt=z(It[k],Q[k],it);ct(Xt.x,Xt.y,-J),G===0&&gt.push(Xt)}G===0&&F.push(gt)}}tt=$i.triangulateShape(B,F)}let N=tt.length,$=p+b;for(let B=0;B<Y;B++){let F=f?z(v[B],W[B],$):v[B];y?(x.copy(A.normals[0]).multiplyScalar(F.x),E.copy(A.binormals[0]).multiplyScalar(F.y),S.copy(T[0]).add(x).add(E),ct(S.x,S.y,S.z)):ct(F.x,F.y,0)}for(let B=1;B<=u;B++)for(let F=0;F<Y;F++){let I=f?z(v[F],W[F],$):v[F];y?(x.copy(A.normals[B]).multiplyScalar(I.x),E.copy(A.binormals[B]).multiplyScalar(I.y),S.copy(T[B]).add(x).add(E),ct(S.x,S.y,S.z)):ct(I.x,I.y,h/u*B)}for(let B=m-1;B>=0;B--){let F=B/m,I=d*Math.cos(F*Math.PI/2),G=p*Math.sin(F*Math.PI/2)+b;for(let J=0,it=Z.length;J<it;J++){let st=z(Z[J],H[J],G);ct(st.x,st.y,h+I)}for(let J=0,it=P.length;J<it;J++){let st=P[J];Q=q[J];for(let mt=0,It=st.length;mt<It;mt++){let gt=z(st[mt],Q[mt],G);y?ct(gt.x,gt.y+T[u-1].y,T[u-1].x+I):ct(gt.x,gt.y,h+I)}}}O(),j();function O(){let B=s.length/3;if(f){let F=0,I=Y*F;for(let G=0;G<N;G++){let J=tt[G];_t(J[2]+I,J[1]+I,J[0]+I)}F=u+m*2,I=Y*F;for(let G=0;G<N;G++){let J=tt[G];_t(J[0]+I,J[1]+I,J[2]+I)}}else{for(let F=0;F<N;F++){let I=tt[F];_t(I[2],I[1],I[0])}for(let F=0;F<N;F++){let I=tt[F];_t(I[0]+Y*u,I[1]+Y*u,I[2]+Y*u)}}n.addGroup(B,s.length/3-B,0)}function j(){let B=s.length/3,F=0;K(Z,F),F+=Z.length;for(let I=0,G=P.length;I<G;I++){let J=P[I];K(J,F),F+=J.length}n.addGroup(B,s.length/3-B,1)}function K(B,F){let I=B.length;for(;--I>=0;){let G=I,J=I-1;J<0&&(J=B.length-1);for(let it=0,st=u+m*2;it<st;it++){let mt=Y*it,It=Y*(it+1),gt=F+G+mt,k=F+J+mt,jt=F+J+It,Xt=F+G+It;dt(gt,k,jt,Xt)}}}function ct(B,F,I){l.push(B),l.push(F),l.push(I)}function _t(B,F,I){St(B),St(F),St(I);let G=s.length/3,J=_.generateTopUV(n,s,G-3,G-2,G-1);ot(J[0]),ot(J[1]),ot(J[2])}function dt(B,F,I,G){St(B),St(F),St(G),St(F),St(I),St(G);let J=s.length/3,it=_.generateSideWallUV(n,s,J-6,J-3,J-2,J-1);ot(it[0]),ot(it[1]),ot(it[3]),ot(it[1]),ot(it[2]),ot(it[3])}function St(B){s.push(l[B*3+0]),s.push(l[B*3+1]),s.push(l[B*3+2])}function ot(B){r.push(B.x),r.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Tg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Wl[s.type]().fromJSON(s)),new i(n,t.options)}},wg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new Ft(r,o),new Ft(a,l),new Ft(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],b=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Ft(o,1-l),new Ft(c,1-h),new Ft(f,1-p),new Ft(b,1-g)]:[new Ft(a,1-l),new Ft(u,1-h),new Ft(d,1-p),new Ft(m,1-g)]}};function Tg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var rr=class i extends $o{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},_s=class i extends Fe{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Re(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new nt,f=new Ft,d=new nt,p=new nt,b=new nt,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,b.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),l.push(d.x,d.y,d.z),b.copy(p)}for(let _=0;_<=e;_++){let T=n+_*u*s,y=Math.sin(T),A=Math.cos(T);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*y,h.y=t[E].y,h.z=t[E].x*A,o.push(h.x,h.y,h.z),f.x=_/e,f.y=E/(t.length-1),a.push(f.x,f.y);let x=l[3*E+0]*y,S=l[3*E+1],R=l[3*E+0]*A;c.push(x,S,R)}}for(let _=0;_<e;_++)for(let T=0;T<t.length-1;T++){let y=T+_*t.length,A=y,E=y+t.length,x=y+t.length+1,S=y+1;r.push(A,E,S),r.push(x,S,E)}this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("uv",new fe(a,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ia=class i extends $o{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Xe=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],p=[],b=[],m=[];for(let g=0;g<u;g++){let _=g*f-o;for(let T=0;T<c;T++){let y=T*h-r;p.push(y,-_,0),b.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let T=_+c*g,y=_+c*(g+1),A=_+1+c*(g+1),E=_+1+c*g;d.push(T,y,E),d.push(y,A,E)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(b,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Mi=class i extends Fe{constructor(t=new Ie([new Ft(0,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(o,2));function c(u){let h=s.length/3,f=u.extractPoints(e),d=f.shape,p=f.holes;$i.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];$i.isClockWise(_)===!0&&(p[m]=_.reverse())}let b=$i.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=b.length;m<g;m++){let _=b[m],T=_[0]+h,y=_[1]+h,A=_[2]+h;n.push(T,y,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ag(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Ag(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Oe=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new nt,f=new nt,d=[],p=[],b=[],m=[];for(let g=0;g<=n;g++){let _=[],T=g/n,y=o+T*a,A=t*Math.cos(y),E=Math.sqrt(t*t-A*A),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let R=S/e,v=s+R*r;h.x=-E*Math.cos(v),h.y=A,h.z=E*Math.sin(v),p.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),m.push(R+x,1-T),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let T=u[g][_+1],y=u[g][_],A=u[g+1][_],E=u[g+1][_+1];(g!==0||o>0)&&d.push(T,y,E),(g!==n-1||l<Math.PI)&&d.push(y,A,E)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(b,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var cn=class i extends Fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new nt,d=new nt,p=new nt;for(let b=0;b<=n;b++){let m=o+b/n*a;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let g=(s+1)*b+m-1,_=(s+1)*(b-1)+m-1,T=(s+1)*(b-1)+m,y=(s+1)*b+m;l.push(g,_,y),l.push(_,T,y)}this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Xn=class i extends Fe{constructor(t=new Qo(new nt(-1,-1,0),new nt(-1,1,0),new nt(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new nt,l=new nt,c=new Ft,u=new nt,h=[],f=[],d=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(d,2));function b(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),_(),g()}function m(T){u=t.getPointAt(T/e,u);let y=o.normals[T],A=o.binormals[T];for(let E=0;E<=s;E++){let x=E/s*Math.PI*2,S=Math.sin(x),R=-Math.cos(x);l.x=R*y.x+S*A.x,l.y=R*y.y+S*A.y,l.z=R*y.z+S*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let T=1;T<=e;T++)for(let y=1;y<=s;y++){let A=(s+1)*(T-1)+(y-1),E=(s+1)*T+(y-1),x=(s+1)*T+y,S=(s+1)*(T-1)+y;p.push(A,E,S),p.push(E,x,S)}}function _(){for(let T=0;T<=e;T++)for(let y=0;y<=s;y++)c.x=T/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Wl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ur(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ad(s))s.isRenderTargetTexture?(be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ad(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function qn(i){let t={};for(let e=0;e<i.length;e++){let n=ur(i[e]);for(let s in n)t[s]=n[s]}return t}function ad(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}var tp={clone:ur,merge:qn},Cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cg,this.fragmentShader=Pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ur(t.uniforms),this.uniformsGroups=Rg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ql=class extends ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pe=class extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Yl=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zl=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ur(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function yl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ps=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$l=class extends Ps{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case iu:r=t,a=2*e-n;break;case su:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case iu:o=t,l=2*n-e;break;case su:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),b=p*p,m=b*p,g=-f*m+2*f*b-f*p,_=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*p+1,T=(-1-d)*m+(1.5+d)*b+.5*p,y=d*m-d*b;for(let A=0;A!==a;++A)r[A]=g*o[u+A]+_*o[c+A]+T*o[l+A]+y*o[h+A];return r}},jl=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Jl=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kl=class extends Ps{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(s-e),b=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*b+o[l+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let b=o[c+p],m=o[l+p],g=d*f+p*2,_=h[g],T=h[g+1],y=t*f+p*2,A=u[y],E=u[y+1],x=Lg(n,e,_,A,s);r[p]=ep(x,b,T,E,m)}return r}};function ep(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ig(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Lg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=ep(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Ig(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var _i=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ur(e,this.TimeBufferType),this.values=Ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ur(t.times,Array),values:Ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),yl(t.settings)&&(n.settings={inTangents:Ur(t.settings.inTangents,Array),outTangents:Ur(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Kl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Bo:e=this.InterpolantFactoryMethodDiscrete;break;case Nl:e=this.InterpolantFactoryMethodLinear;break;case Ml:e=this.InterpolantFactoryMethodSmooth;break;case eu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return be("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return Nl;case this.InterpolantFactoryMethodSmooth:return Ml;case this.InterpolantFactoryMethodBezier:return eu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;yl(this.settings)&&(ld(this.settings.inTangents,t),ld(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;yl(this.settings)&&(cd(this.settings.inTangents,t),cd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ve("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ve("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ve("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ve("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&y0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ve("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ml,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let b=e[h+p];if(b!==e[f+p]||b!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,yl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ld(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function cd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Nl;var Is=class extends _i{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Bo;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};Ql.prototype.ValueTypeName="color";var tc=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="number";var ec=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Qn.slerpFlat(r,0,o,c-a,o,c,l);return r}},sa=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends _i{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Bo;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};nc.prototype.ValueTypeName="vector";var wl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(hd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!hd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function hd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ic=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},np=new ic,io=class{constructor(t){this.manager=t!==void 0?t:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};io.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=new WeakMap,sc=class extends io{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=wl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Or.get(o);h===void 0&&(h=[],Or.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=Gr("img");function l(){u(),e&&e(this);let h=Or.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Or.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),wl.remove(`image:${t}`);let f=Or.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Or.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),wl.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var ra=class extends io{constructor(t){super(t)}load(t,e,n,s){let r=new Wn,o=new sc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},so=class extends An{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},oa=class extends so{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},tu=new Le,ud=new nt,fd=new nt,aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(ud),fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(tu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Hr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(tu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vl=new nt,bl=new Qn,qi=new nt,la=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vl,bl,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,bl,qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(vl,bl,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,bl,qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},As=new nt,dd=new Ft,pd=new Ft,Vn=class extends la{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(As.x,As.y).multiplyScalar(-t/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(As.x,As.y).multiplyScalar(-t/As.z)}getViewSize(t,e){return this.getViewBounds(t,dd,pd),e.subVectors(pd,dd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(No*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var cu=class extends aa{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0}},ca=class extends so{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new cu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ha=class extends la{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hu=class extends aa{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ro=class extends so{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new hu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Fr=-90,Br=1,oo=class extends An{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vn(Fr,Br,t,e);s.layers=this.layers,this.add(s);let r=new Vn(Fr,Br,t,e);r.layers=this.layers,this.add(r);let o=new Vn(Fr,Br,t,e);o.layers=this.layers,this.add(o);let a=new Vn(Fr,Br,t,e);a.layers=this.layers,this.add(a);let l=new Vn(Fr,Br,t,e);l.layers=this.layers,this.add(l);let c=new Vn(Fr,Br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rc=class extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Xu="\\[\\]\\.:\\/",Dg=new RegExp("["+Xu+"]","g"),qu="[^"+Xu+"]",Ng="[^"+Xu.replace("\\.","")+"]",Ug=/((?:WC+[\/:])*)/.source.replace("WC",qu),Og=/(WCOD+)?/.source.replace("WCOD",Ng),Fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qu),Bg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qu),zg=new RegExp("^"+Ug+Og+Fg+Bg+"$"),kg=["material","materials","bones","map"],Sl=["__proto__","constructor","prototype"],uu=class{constructor(t,e,n){let s=n||ln.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ln=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dg,"")}static parseTrackName(t){let e=zg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){be("PropertyBinding: No target node found for track: "+this.path+".");return}if(Sl.includes(n)||Sl.includes(e.objectIndex)||Sl.includes(s)||Sl.includes(r)){ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=uu;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fb=new Float32Array(1);var md=new Le,ua=class{constructor(t,e,n=0,s=1/0){this.ray=new ds(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ve("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return md.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(md),this}intersectObject(t,e=!0,n=[]){return fu(t,this,n,e),n.sort(gd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)fu(t[s],this,n,e);return n.sort(gd),n}};function gd(i,t){return i.distance-t.distance}function fu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)fu(r[o],t,e,!0)}}var Ds=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var du=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var fa=class extends Li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Yu(i,t,e,n){let s=Hg(n);switch(e){case Du:return i*t;case mc:return i*t/s.components*s.byteLength;case gc:return i*t/s.components*s.byteLength;case Bs:return i*t*2/s.components*s.byteLength;case xc:return i*t*2/s.components*s.byteLength;case Nu:return i*t*3/s.components*s.byteLength;case zi:return i*t*4/s.components*s.byteLength;case _c:return i*t*4/s.components*s.byteLength;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xa:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:case Sc:return Math.max(i,16)*Math.max(t,8)/4;case yc:case bc:return Math.max(i,8)*Math.max(t,8)/2;case Mc:case Ec:case Tc:case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wc:case ya:case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vc:case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qc:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case va:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hg(i){switch(i){case li:case Cu:return{byteLength:1,components:1};case co:case Pu:case Bi:return{byteLength:2,components:1};case dc:case pc:return{byteLength:2,components:4};case Fi:case fc:case ei:return{byteLength:4,components:1};case Iu:case Lu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ep(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qg(i){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let b=f[d],m=f[p];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,b=f.length;p<b;p++){let m=f[p];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zg=`#ifdef USE_ALPHAHASH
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
#endif`,$g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qg=`#ifdef USE_AOMAP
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
#endif`,tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ex=`#ifdef USE_BATCHING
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
#endif`,nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ox=`#ifdef USE_IRIDESCENCE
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
#endif`,ax=`#ifdef USE_BUMPMAP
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
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gx=`#define PI 3.141592653589793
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
} // validated`,xx=`vec3 transformedNormal = objectNormal;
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
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ex=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dx=`#ifdef USE_GRADIENTMAP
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
}`,Nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bx=`#ifdef USE_ANISOTROPY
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
#endif`,zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vx=`PhysicalMaterial material;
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
#endif`,Wx=`uniform sampler2D dfgLUT;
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
}`,Xx=`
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
#endif`,qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n_=`#if defined( USE_POINTS_UV )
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
#endif`,i_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o_=`#if defined( USE_MORPHCOLORS )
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
#endif`,a_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`#ifdef USE_MORPHTARGETS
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
#endif`,c_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,m_=`#ifdef USE_NORMALMAP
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
#endif`,g_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,__=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I_=`float getShadowMask() {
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
}`,L_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,N_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U_=`#ifdef USE_SKINNING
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
#endif`,O_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,H_=`#ifdef USE_TRANSMISSION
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y_=`uniform sampler2D t2D;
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$_=`uniform float backgroundBlurriness;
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`#include <common>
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
}`,Q_=`#if DEPTH_PACKING == 3200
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
}`,ty=`#define DISTANCE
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
}`,ey=`#define DISTANCE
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`uniform float scale;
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
}`,ry=`uniform vec3 diffuse;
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
}`,oy=`#include <common>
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
}`,ay=`uniform vec3 diffuse;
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
}`,ly=`#define LAMBERT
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
}`,cy=`#define LAMBERT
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
}`,hy=`#define MATCAP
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
}`,uy=`#define MATCAP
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
}`,fy=`#define NORMAL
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
}`,dy=`#define NORMAL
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
}`,py=`#define PHONG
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
}`,my=`#define PHONG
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
}`,gy=`#define STANDARD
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
}`,xy=`#define STANDARD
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
}`,_y=`#define TOON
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
}`,yy=`#define TOON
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
}`,vy=`uniform float size;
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
}`,by=`uniform vec3 diffuse;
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
}`,Sy=`#include <common>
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
}`,My=`uniform vec3 color;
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
}`,Ey=`uniform float rotation;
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
}`,wy=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:Yg,alphahash_pars_fragment:Zg,alphamap_fragment:$g,alphamap_pars_fragment:jg,alphatest_fragment:Jg,alphatest_pars_fragment:Kg,aomap_fragment:Qg,aomap_pars_fragment:tx,batching_pars_vertex:ex,batching_vertex:nx,begin_vertex:ix,beginnormal_vertex:sx,bsdfs:rx,iridescence_fragment:ox,bumpmap_pars_fragment:ax,clipping_planes_fragment:lx,clipping_planes_pars_fragment:cx,clipping_planes_pars_vertex:hx,clipping_planes_vertex:ux,color_fragment:fx,color_pars_fragment:dx,color_pars_vertex:px,color_vertex:mx,common:gx,defaultnormal_vertex:xx,displacementmap_pars_vertex:_x,displacementmap_vertex:yx,emissivemap_fragment:vx,emissivemap_pars_fragment:bx,colorspace_fragment:Sx,colorspace_pars_fragment:Mx,envmap_fragment:Ex,envmap_common_pars_fragment:wx,envmap_pars_fragment:Tx,envmap_pars_vertex:Ax,envmap_physical_pars_fragment:Bx,envmap_vertex:Rx,fog_vertex:Cx,fog_pars_vertex:Px,fog_fragment:Ix,fog_pars_fragment:Lx,gradientmap_pars_fragment:Dx,lightmap_pars_fragment:Nx,lights_lambert_fragment:Ux,lights_lambert_pars_fragment:Ox,lights_pars_begin:Fx,lights_toon_fragment:zx,lights_toon_pars_fragment:kx,lights_phong_fragment:Hx,lights_phong_pars_fragment:Gx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Wx,lights_fragment_begin:Xx,lights_fragment_maps:qx,lights_fragment_end:Yx,lightprobes_pars_fragment:Zx,logdepthbuf_fragment:$x,logdepthbuf_pars_fragment:jx,logdepthbuf_pars_vertex:Jx,logdepthbuf_vertex:Kx,map_fragment:Qx,map_pars_fragment:t_,map_particle_fragment:e_,map_particle_pars_fragment:n_,metalnessmap_fragment:i_,metalnessmap_pars_fragment:s_,morphinstance_vertex:r_,morphcolor_vertex:o_,morphnormal_vertex:a_,morphtarget_pars_vertex:l_,morphtarget_vertex:c_,normal_fragment_begin:h_,normal_fragment_maps:u_,normal_pars_fragment:f_,normal_pars_vertex:d_,normal_vertex:p_,normalmap_pars_fragment:m_,clearcoat_normal_fragment_begin:g_,clearcoat_normal_fragment_maps:x_,clearcoat_pars_fragment:__,iridescence_pars_fragment:y_,opaque_fragment:v_,packing:b_,premultiplied_alpha_fragment:S_,project_vertex:M_,dithering_fragment:E_,dithering_pars_fragment:w_,roughnessmap_fragment:T_,roughnessmap_pars_fragment:A_,shadowmap_pars_fragment:R_,shadowmap_pars_vertex:C_,shadowmap_vertex:P_,shadowmask_pars_fragment:I_,skinbase_vertex:L_,skinning_pars_vertex:D_,skinning_vertex:N_,skinnormal_vertex:U_,specularmap_fragment:O_,specularmap_pars_fragment:F_,tonemapping_fragment:B_,tonemapping_pars_fragment:z_,transmission_fragment:k_,transmission_pars_fragment:H_,uv_pars_fragment:G_,uv_pars_vertex:V_,uv_vertex:W_,worldpos_vertex:X_,background_vert:q_,background_frag:Y_,backgroundCube_vert:Z_,backgroundCube_frag:$_,cube_vert:j_,cube_frag:J_,depth_vert:K_,depth_frag:Q_,distance_vert:ty,distance_frag:ey,equirect_vert:ny,equirect_frag:iy,linedashed_vert:sy,linedashed_frag:ry,meshbasic_vert:oy,meshbasic_frag:ay,meshlambert_vert:ly,meshlambert_frag:cy,meshmatcap_vert:hy,meshmatcap_frag:uy,meshnormal_vert:fy,meshnormal_frag:dy,meshphong_vert:py,meshphong_frag:my,meshphysical_vert:gy,meshphysical_frag:xy,meshtoon_vert:_y,meshtoon_frag:yy,points_vert:vy,points_frag:by,shadow_vert:Sy,shadow_frag:My,sprite_vert:Ey,sprite_frag:wy},Ea=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:ar});r.uniforms.tEquirect.value=e;let o=new ze(s,r),a=e.minFilter;return e.minFilter===cr&&(e.minFilter=dn),new oo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Qc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new oo(1,10,null),this._boxMesh=new ze(new Pe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ys||t.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function th(i,t,e){return new Ea(i,{minFilter:cr,generateMipmaps:t,type:Bi,colorSpace:zo,depthBuffer:e})}function uo(i,t,e){return new ai({name:i,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:Bn,blending:ar,depthTest:!1,depthWrite:!1})}function ip(i){return uo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sp(i){return uo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ty=256,rp=256,Ay=512,ju=class{constructor(t){this._cubeMapGenerator=new Qc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ba(6/r),16),Ty),a=Math.min(2*o,rp),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=th(o,!1,!1),n.texture.minFilter=dn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ry());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ys||t.mapping===Fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ba(s),rp),Ay);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=th(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ry(){return uo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var oe={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Te}},envmap:{envMap:{value:null},envMapRotation:{value:new Te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Te},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0},uvTransform:{value:new Te}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}}},ns={basic:{uniforms:qn([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:qn([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:qn([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:qn([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:qn([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new re(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:qn([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:qn([oe.points,oe.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:qn([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:qn([oe.common,oe.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:qn([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:qn([oe.sprite,oe.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new Te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Te}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:qn([oe.common,oe.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:qn([oe.lights,oe.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};ns.physical={uniforms:qn([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Te},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Te},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Te},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Te},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Te},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Te}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var Jc={r:0,b:0,g:0},Cy=new Le,wp=new Te;wp.set(-1,0,0,0,1,0,0,0,1);function Py(i,t,e,n,s,r){let o=new re(0),a=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,p=null;function b(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let x=E.mapping;(x===ys||x===Fs||x===da||x===pa)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(A):E=t.get(E)}return E}function m(A){let E=A.background,x=d.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(A,x));let S=A.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==S){let R=E.image;if(!(R&&(E.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new ju(i)),x.renderTarget=p.fromTexture(E,S,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(A){let E=!1,x=b(A);x===null?T(o,a):x&&x.isColor&&(T(x,1),E=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(A,E){let x=b(E);x&&x.isCubeTexture?(c===void 0&&(c=new ze(new Pe(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:ur(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wp),c.material.toneMapped=Be.getTransfer(x.colorSpace)!==Je,(u!==x||h!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ze(new Xe(2,2),new ai({name:"BackgroundMaterial",uniforms:ur(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:Os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Be.getTransfer(x.colorSpace)!==Je,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,E){A.getRGB(Jc,Wu(i)),e.buffers.color.setClear(Jc.r,Jc.g,Jc.b,E,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(A,E=1){o.set(A),a=E,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,T(o,a)},render:g,addToRenderList:_,dispose:y}}function Iy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(P,C,w,U,Z){let z=!1,Y=h(P,U,w,C);r!==Y&&(r=Y,c(r.object)),z=d(P,U,w,Z),z&&p(P,U,w,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(P,C,w,U),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,C,w,U){let Z=U.wireframe===!0,z=n[C.id];z===void 0&&(z={},n[C.id]=z);let Y=P.isInstancedMesh===!0?P.id:0,X=z[Y];X===void 0&&(X={},z[Y]=X);let H=X[w.id];H===void 0&&(H={},X[w.id]=H);let q=H[Z];return q===void 0&&(q=f(l()),H[Z]=q),q}function f(P){let C=[],w=[],U=[];for(let Z=0;Z<e;Z++)C[Z]=0,w[Z]=0,U[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:w,attributeDivisors:U,object:P,attributes:{},index:null}}function d(P,C,w,U){let Z=r.attributes,z=C.attributes,Y=0,X=w.getAttributes();for(let H in X)if(X[H].location>=0){let Q=Z[H],W=z[H];if(W===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(W=P.instanceColor)),Q===void 0||Q.attribute!==W||W&&Q.data!==W.data)return!0;Y++}return r.attributesNum!==Y||r.index!==U}function p(P,C,w,U){let Z={},z=C.attributes,Y=0,X=w.getAttributes();for(let H in X)if(X[H].location>=0){let Q=z[H];Q===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor));let W={};W.attribute=Q,Q&&Q.data&&(W.data=Q.data),Z[H]=W,Y++}r.attributes=Z,r.attributesNum=Y,r.index=U}function b(){let P=r.newAttributes;for(let C=0,w=P.length;C<w;C++)P[C]=0}function m(P){g(P,0)}function g(P,C){let w=r.newAttributes,U=r.enabledAttributes,Z=r.attributeDivisors;w[P]=1,U[P]===0&&(i.enableVertexAttribArray(P),U[P]=1),Z[P]!==C&&(i.vertexAttribDivisor(P,C),Z[P]=C)}function _(){let P=r.newAttributes,C=r.enabledAttributes;for(let w=0,U=C.length;w<U;w++)C[w]!==P[w]&&(i.disableVertexAttribArray(w),C[w]=0)}function T(P,C,w,U,Z,z,Y){Y===!0?i.vertexAttribIPointer(P,C,w,Z,z):i.vertexAttribPointer(P,C,w,U,Z,z)}function y(P,C,w,U){b();let Z=U.attributes,z=w.getAttributes(),Y=C.defaultAttributeValues;for(let X in z){let H=z[X];if(H.location>=0){let q=Z[X];if(q===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){let Q=q.normalized,W=q.itemSize,tt=t.get(q);if(tt===void 0)continue;let N=tt.buffer,$=tt.type,O=tt.bytesPerElement,j=$===i.INT||$===i.UNSIGNED_INT||q.gpuType===fc;if(q.isInterleavedBufferAttribute){let K=q.data,ct=K.isInterleavedBuffer===!0?K.stride:K.itemSize,_t=q.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let dt=0;dt<H.locationSize;dt++)g(H.location+dt,K.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let dt=0;dt<H.locationSize;dt++)m(H.location+dt);i.bindBuffer(i.ARRAY_BUFFER,N);for(let dt=0;dt<H.locationSize;dt++)T(H.location+dt,W/H.locationSize,$,Q,ct*O,(_t+W/H.locationSize*dt)*O,j)}else{if(q.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)g(H.location+K,q.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let K=0;K<H.locationSize;K++)m(H.location+K);i.bindBuffer(i.ARRAY_BUFFER,N);for(let K=0;K<H.locationSize;K++)T(H.location+K,W/H.locationSize,$,Q,W*O,W/H.locationSize*K*O,j)}}else if(Y!==void 0){let Q=Y[X];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(H.location,Q);break;case 3:i.vertexAttrib3fv(H.location,Q);break;case 4:i.vertexAttrib4fv(H.location,Q);break;default:i.vertexAttrib1fv(H.location,Q)}}}}_()}function A(){R();for(let P in n){let C=n[P];for(let w in C){let U=C[w];for(let Z in U){let z=U[Z];for(let Y in z)u(z[Y].object),delete z[Y];delete U[Z]}}delete n[P]}}function E(P){if(n[P.id]===void 0)return;let C=n[P.id];for(let w in C){let U=C[w];for(let Z in U){let z=U[Z];for(let Y in z)u(z[Y].object),delete z[Y];delete U[Z]}}delete n[P.id]}function x(P){for(let C in n){let w=n[C];for(let U in w){let Z=w[U];if(Z[P.id]===void 0)continue;let z=Z[P.id];for(let Y in z)u(z[Y].object),delete z[Y];delete Z[P.id]}}}function S(P){for(let C in n){let w=n[C],U=P.isInstancedMesh===!0?P.id:0,Z=w[U];if(Z!==void 0){for(let z in Z){let Y=Z[z];for(let X in Y)u(Y[X].object),delete Y[X];delete Z[z]}delete w[U],Object.keys(w).length===0&&delete n[C]}}}function R(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:v,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:m,disableUnusedAttributes:_}}function Ly(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Dy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==zi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==li&&x!==ei&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(be("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:y,maxSamples:A,samples:E}}function Ny(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Kn,a=new Te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,T=_*4,y=g.clippingState||null;l.value=y,y=u(p,f,T,d);for(let A=0;A!==T;++A)y[A]=e[A];g.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,p){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=l.value,p!==!0||m===null){let g=d+b*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,y=d;T!==b;++T,y+=4)o.copy(h[T]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var op=256,Uy=3,Oy=20,Tp=256,Ap=16,Fy=3,By=new nt,zy=new re,eh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=By}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(zy));let m=new oo(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=b,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(op,ba(t))}_fromTexture(t,e){t.mapping===ys||t.mapping===Fs?this._setSize(t.image.length===0?op:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=th(t,!1,!1),n=Math.log2(t)-Uy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=th(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ky(),this._integrationMaterial=Hy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ap);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Fy)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Tp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Gy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ky(){return uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tp}u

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
	`)}function Hy(){return uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ap}},`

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
	`)}function Gy(){return uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Oy}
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
	`)}function Vy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===da||d===pa)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let b=new Ea(p.height);return b.fromEquirectangularTexture(i,f),t.set(f,b),f.addEventListener("dispose",c),a(b.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===da||d===pa,b=d===ys||d===Fs;if(p||b){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new eh(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||b&&_&&l(_)?(n===null&&(n=new eh(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===da?f.mapping=ys:d===pa&&(f.mapping=Fs),f}function l(f){let d=0,p=6;for(let b=0;b<p;b++)f[b]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Wy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zi("WebGLRenderer: "+n+" extension not supported."),s}}}function Xy(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let b=r.get(p);b&&(t.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),e.memory.geometries++),b}function u(p){let b=p.attributes;for(let m in b)t.update(b[m],i.ARRAY_BUFFER)}function h(p){let b=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=b!==null?b.count:m.count-1,T=m.count>=65535?jr:$r,y=new T(Math.ceil(_/3)*6,1),A=y.array;if(b!==null){let x=b.array;g=b.version;for(let S=0,R=0;S<_;S+=3){let v=x[S+0],P=x[S+1],C=x[S+2];A[R++]=v,A[R++]=P,A[R++]=P,A[R++]=C,A[R++]=C,A[R++]=v}}else{g=m.version;for(let x=0,S=0;x<_;x+=3){let R=x+0,v=x+1,P=x+2;A[S++]=R,A[S++]=v,A[S++]=v,A[S++]=P,A[S++]=P,A[S++]=R}}y.version=g;let E=r.get(p);E&&t.remove(E),r.set(p,y)}function f(p){let b=r.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let b=s[p].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function qy(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),e.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),e.update(f,n,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let b=0;for(let m=0;m<d;m++)b+=f[m];e.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Yy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zy(i,t,e){let n=new WeakMap,s=new tn;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),b===!0&&(T=3);let y=a.attributes.position.count*T,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*A*4*h),x=new Go(E,y,A,h);x.type=ei,x.needsUpdate=!0;let S=T*4;for(let v=0;v<h;v++){let P=m[v],C=g[v],w=_[v],U=y*A*4*v;for(let Z=0;Z<P.count;Z++){let z=Z*S;d===!0&&(s.fromBufferAttribute(P,Z),E[U+z+0]=s.x,E[U+z+1]=s.y,E[U+z+2]=s.z,E[U+z+3]=0),p===!0&&(s.fromBufferAttribute(C,Z),E[U+z+4]=s.x,E[U+z+5]=s.y,E[U+z+6]=s.z,E[U+z+7]=0),b===!0&&(s.fromBufferAttribute(w,Z),E[U+z+8]=s.x,E[U+z+9]=s.y,E[U+z+10]=s.z,E[U+z+11]=w.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new Ft(y,A)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function $y(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var jy={[vu]:"LINEAR_TONE_MAPPING",[bu]:"REINHARD_TONE_MAPPING",[Su]:"CINEON_TONE_MAPPING",[Mu]:"ACES_FILMIC_TONE_MAPPING",[wu]:"AGX_TONE_MAPPING",[Tu]:"NEUTRAL_TONE_MAPPING",[Eu]:"CUSTOM_TONE_MAPPING"};function Jy(i,t,e,n,s,r){let o=new mi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Fe;u.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new fe([0,2,0,0,2,0],2));let h=new ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ze(u,h),d=new ha(-1,1,1,-1,0,1),p=null,b=null,m=!1,g,_=null,T=[],y=!1,A=performance.now();this.setSize=function(E,x){o.setSize(E,x),a!==null&&a.setSize(E,x),l!==null&&l.setSize(E,x);for(let S=0;S<T.length;S++){let R=T[S];R.setSize&&R.setSize(E,x)}},this.setEffects=function(E){T=E,y=T.length>0&&T[0].isRenderPass===!0;let x=o.width,S=o.height;T.length>0&&a===null&&(a=new mi(x,S,{type:Bi,depthBuffer:!1,stencilBuffer:!1}),l=new mi(x,S,{type:Bi,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&T.some(v=>v.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new ps(x,S),r===!0&&(c.format=ts,c.type=hr)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let v=0;v<T.length;v++){let P=T[v];P.setSize&&P.setSize(x,S),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,x){if(m||E.toneMapping===Qi&&T.length===0)return!1;if(_=x,x!==null){let S=x.width,R=x.height;(o.width!==S||o.height!==R)&&this.setSize(S,R)}return y===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=Qi,!0},this.hasRenderPass=function(){return y},this.end=function(E){E.toneMapping=g,m=!0;let x=performance.now(),S=(x-A)/1e3;A=x;let R=o,v=a;for(let P=0;P<T.length;P++){let C=T[P];C.enabled!==!1&&(C.render(E,v,R,S),C.needsSwap!==!1&&(R=v,v=v===a?l:a))}if(p!==E.outputColorSpace||b!==E.toneMapping){p=E.outputColorSpace,b=E.toneMapping,h.defines={},Be.getTransfer(p)===Je&&(h.defines.SRGB_TRANSFER="");let P=jy[b];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(_),E.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Rp=new Wn,Cp=new ps(1,1),Pp=new Yo(1),Ip=new Go,Lp=new Fl,Dp=new qo,ap=[],lp=[],cp=new Float32Array(16),hp=new Float32Array(9),up=new Float32Array(4);function fo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ap[s];if(r===void 0&&(r=new Float32Array(s),ap[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ih(i,t){let e=lp[t];e===void 0&&(e=new Int32Array(t),lp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ky(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2fv(this.addr,t),Pn(e,t)}}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Cn(e,t))return;i.uniform3fv(this.addr,t),Pn(e,t)}}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4fv(this.addr,t),Pn(e,t)}}function n1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,n))return;up.set(n),i.uniformMatrix2fv(this.addr,!1,up),Pn(e,n)}}function i1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,n))return;hp.set(n),i.uniformMatrix3fv(this.addr,!1,hp),Pn(e,n)}}function s1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,n))return;cp.set(n),i.uniformMatrix4fv(this.addr,!1,cp),Pn(e,n)}}function r1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2iv(this.addr,t),Pn(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;i.uniform3iv(this.addr,t),Pn(e,t)}}function l1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4iv(this.addr,t),Pn(e,t)}}function c1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2uiv(this.addr,t),Pn(e,t)}}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;i.uniform3uiv(this.addr,t),Pn(e,t)}}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4uiv(this.addr,t),Pn(e,t)}}function sh(i){return i.version===0&&(i.compareFunction=Fu,i.needsUpdate=!0),i}function d1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sh(Cp):r=Rp,e.setTexture2D(t||r,s)}function p1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lp,s)}function m1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sh(Pp):r=Dp,e.setTextureCube(t||r,s)}function g1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ip,s)}function x1(i){switch(i){case 5126:return Ky;case 35664:return Qy;case 35665:return t1;case 35666:return e1;case 35674:return n1;case 35675:return i1;case 35676:return s1;case 5124:case 35670:return r1;case 35667:case 35671:return o1;case 35668:case 35672:return a1;case 35669:case 35673:return l1;case 5125:return c1;case 36294:return h1;case 36295:return u1;case 36296:return f1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}function _1(i,t){i.uniform1fv(this.addr,t)}function y1(i,t){let e=fo(t,this.size,2);i.uniform2fv(this.addr,e)}function v1(i,t){let e=fo(t,this.size,3);i.uniform3fv(this.addr,e)}function b1(i,t){let e=fo(t,this.size,4);i.uniform4fv(this.addr,e)}function S1(i,t){let e=fo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function M1(i,t){let e=fo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function E1(i,t){let e=fo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function w1(i,t){i.uniform1iv(this.addr,t)}function T1(i,t){i.uniform2iv(this.addr,t)}function A1(i,t){i.uniform3iv(this.addr,t)}function R1(i,t){i.uniform4iv(this.addr,t)}function C1(i,t){i.uniform1uiv(this.addr,t)}function P1(i,t){i.uniform2uiv(this.addr,t)}function I1(i,t){i.uniform3uiv(this.addr,t)}function L1(i,t){i.uniform4uiv(this.addr,t)}function D1(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=sh(Cp):o=Rp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function N1(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Lp,r[o])}function U1(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=sh(Pp):o=Dp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function O1(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ip,r[o])}function F1(i){switch(i){case 5126:return _1;case 35664:return y1;case 35665:return v1;case 35666:return b1;case 35674:return S1;case 35675:return M1;case 35676:return E1;case 5124:case 35670:return w1;case 35667:case 35671:return T1;case 35668:case 35672:return A1;case 35669:case 35673:return R1;case 5125:return C1;case 36294:return P1;case 36295:return I1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return U1;case 36289:case 36303:case 36311:case 36292:return O1}}var Ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=x1(e.type)}},Ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F1(e.type)}},Qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Zu=/(\w+)(\])?(\[|\.)?/g;function fp(i,t){i.seq.push(t),i.map[t.id]=t}function B1(i,t,e){let n=i.name,s=n.length;for(Zu.lastIndex=0;;){let r=Zu.exec(n),o=Zu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){fp(e,c===void 0?new Ju(a,i,t):new Ku(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Qu(a),fp(e,h)),e=h}}}var ho=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);B1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function dp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var z1=37297,k1=0;function H1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var pp=new Te;function G1(i){Be._getMatrix(pp,Be.workingColorSpace,i);let t=`mat3( ${pp.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(i)){case ko:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return be("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+H1(i.getShaderSource(t),a)}else return r}function V1(i,t){let e=G1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W1={[vu]:"Linear",[bu]:"Reinhard",[Su]:"Cineon",[Mu]:"ACESFilmic",[wu]:"AgX",[Tu]:"Neutral",[Eu]:"Custom"};function X1(i,t){let e=W1[t];return e===void 0?(be("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kc=new nt;function q1(){Be.getLuminanceCoefficients(Kc);let i=Kc.x.toFixed(4),t=Kc.y.toFixed(4),e=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function Z1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ma(i){return i!==""}function gp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var j1=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(i){return i.replace(j1,J1)}function J1(i,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return tf(e)}var K1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(i){return i.replace(K1,Q1)}function Q1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var tv={[or]:"SHADOWMAP_TYPE_PCF",[ao]:"SHADOWMAP_TYPE_VSM"};function ev(i){return tv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nv={[Fs]:"ENVMAP_MODE_REFRACTION"};function iv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":nv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sv={[yu]:"ENVMAP_BLENDING_MULTIPLY",[Dd]:"ENVMAP_BLENDING_MIX",[Nd]:"ENVMAP_BLENDING_ADD"};function rv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sv[i.combine]||"ENVMAP_BLENDING_NONE"}function ov(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ev(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=iv(e),h=rv(e),f=Y1(e),d=Z1(r),p=s.createProgram(),b,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ma).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ma).join(`
`),m.length>0&&(m+=`
`)):(b=[yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),m=[yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?Me.tonemapping_pars_fragment:"",e.toneMapping!==Qi?X1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,V1("linearToOutputTexel",e.outputColorSpace),q1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ma).join(`
`)),o=tf(o),o=gp(o,e),o=xp(o,e),a=tf(a),a=gp(a,e),a=xp(a,e),o=_p(o),a=_p(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",e.glslVersion===zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+b+o,T=g+m+a,y=dp(s,s.VERTEX_SHADER,_),A=dp(s,s.FRAGMENT_SHADER,T);s.attachShader(p,y),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(v){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(y)||"",w=s.getShaderInfoLog(A)||"",U=P.trim(),Z=C.trim(),z=w.trim(),Y=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,A);else{let H=mp(s,y,"vertex"),q=mp(s,A,"fragment");ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+U+`
`+H+`
`+q)}else U!==""?be("WebGLProgram: Program Info Log:",U):(Z===""||z==="")&&(X=!1);X&&(v.diagnostics={runnable:Y,programLog:U,vertexShader:{log:Z,prefix:b},fragmentShader:{log:z,prefix:m}})}s.deleteShader(y),s.deleteShader(A),x=new ho(s,p),S=$1(s,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,z1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}var av=0,ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nf(t),e.set(t,n)),n}},nf=class{constructor(t){this.id=av++,this.code=t,this.usedTimes=0}};function lv(i){return i===Bs||i===ya||i===va}function cv(i,t,e,n,s,r){let o=new qr,a=new ef,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,R,v,P,C){let w=v.fog,U=P.geometry,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?v.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=t.get(x.envMap||Z,z),X=f[x.type],H=n.precision;x.precision!==null&&(H=n.getMaxPrecision(x.precision),H!==x.precision&&be("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Q=q!==void 0?q.length:0,W=0;U.morphAttributes.position!==void 0&&(W=1),U.morphAttributes.normal!==void 0&&(W=2),U.morphAttributes.color!==void 0&&(W=3);let tt,N,$,O;if(X){let Bt=ns[X];tt=Bt.vertexShader,N=Bt.fragmentShader}else{tt=x.vertexShader,N=x.fragmentShader;let Bt=a.getVertexShaderStage(x),te=a.getFragmentShaderStage(x);a.update(x,Bt,te),$=Bt.id,O=te.id}let j=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),ct=P.isInstancedMesh===!0,_t=P.isBatchedMesh===!0,dt=!!x.map,St=!!x.matcap,ot=!!Y,B=ot&&Y.isPMREMTexture===!0,F=!!x.aoMap,I=!!x.lightMap,G=!!x.bumpMap&&x.wireframe===!1,J=!!x.normalMap,it=!!x.displacementMap,st=!!x.emissiveMap,mt=!!x.metalnessMap,It=!!x.roughnessMap,gt=x.anisotropy>0,k=x.clearcoat>0,jt=x.diffuseRoughness>0,Xt=x.dispersion>0,Kt=x.retroreflectivity>0,Wt=x.iridescence>0,ht=x.sheen>0,lt=x.transmission>0,wt=gt&&!!x.anisotropyMap,L=k&&!!x.clearcoatMap,M=k&&!!x.clearcoatNormalMap,rt=k&&!!x.clearcoatRoughnessMap,Pt=jt&&!!x.diffuseRoughnessMap,pt=Wt&&!!x.iridescenceMap,Lt=Wt&&!!x.iridescenceThicknessMap,Dt=ht&&!!x.sheenColorMap,Et=ht&&!!x.sheenRoughnessMap,Mt=!!x.specularMap,qt=!!x.specularColorMap,Gt=!!x.specularIntensityMap,et=lt&&!!x.transmissionMap,Ct=lt&&!!x.thicknessMap,kt=!!x.gradientMap,Ht=!!x.alphaMap,$t=x.alphaTest>0,vt=!!x.alphaHash,zt=!!x.extensions,Ut=Qi;x.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ut=i.toneMapping);let Jt=B?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Yt={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:tt,fragmentShader:N,defines:x.defines,customVertexShaderID:$,customFragmentShaderID:O,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:_t,batchingColor:_t&&P._colorsTexture!==null,instancing:ct,instancingColor:ct&&P.instanceColor!==null,instancingMorph:ct&&P.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:dt,matcap:St,envMap:ot,envMapMode:ot&&Y.mapping,envMapPMREM:B,envMapMaxLod:B?Jt.length-1:null,envMapSize:B?Jt[0].width:null,aoMap:F,lightMap:I,bumpMap:G,normalMap:J,displacementMap:it,emissiveMap:st,normalMapObjectSpace:J&&x.normalMapType===Fd,normalMapTangentSpace:J&&x.normalMapType===$c,packedNormalMap:J&&x.normalMapType===$c&&lv(x.normalMap.format),metalnessMap:mt,roughnessMap:It,anisotropy:gt,anisotropyMap:wt,clearcoat:k,clearcoatMap:L,clearcoatNormalMap:M,clearcoatRoughnessMap:rt,diffuseRoughness:jt,diffuseRoughnessMap:Pt,dispersion:Xt,retroreflection:Kt,iridescence:Wt,iridescenceMap:pt,iridescenceThicknessMap:Lt,sheen:ht,sheenColorMap:Dt,sheenRoughnessMap:Et,specularMap:Mt,specularColorMap:qt,specularIntensityMap:Gt,transmission:lt,transmissionMap:et,thicknessMap:Ct,gradientMap:kt,opaque:x.transparent===!1&&x.blending===lo&&x.alphaToCoverage===!1,alphaMap:Ht,alphaTest:$t,alphaHash:vt,combine:x.combine,mapUv:dt&&d(x.map.channel),aoMapUv:F&&d(x.aoMap.channel),lightMapUv:I&&d(x.lightMap.channel),bumpMapUv:G&&d(x.bumpMap.channel),normalMapUv:J&&d(x.normalMap.channel),displacementMapUv:it&&d(x.displacementMap.channel),emissiveMapUv:st&&d(x.emissiveMap.channel),metalnessMapUv:mt&&d(x.metalnessMap.channel),roughnessMapUv:It&&d(x.roughnessMap.channel),anisotropyMapUv:wt&&d(x.anisotropyMap.channel),clearcoatMapUv:L&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Pt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Et&&d(x.sheenRoughnessMap.channel),specularMapUv:Mt&&d(x.specularMap.channel),specularColorMapUv:qt&&d(x.specularColorMap.channel),specularIntensityMapUv:Gt&&d(x.specularIntensityMap.channel),transmissionMapUv:et&&d(x.transmissionMap.channel),thicknessMapUv:Ct&&d(x.thicknessMap.channel),alphaMapUv:Ht&&d(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(J||gt),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(dt||Ht),fog:!!w,useFog:x.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&J===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:K,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:W,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,decodeVideoTexture:dt&&x.map.isVideoTexture===!0&&Be.getTransfer(x.map.colorSpace)===Je,decodeVideoTextureEmissive:st&&x.emissiveMap.isVideoTexture===!0&&Be.getTransfer(x.emissiveMap.colorSpace)===Je,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===we,flipSided:x.side===Bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:zt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&x.extensions.multiDraw===!0||_t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function b(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let S=f[x.type],R;if(S){let v=ns[S];R=tp.clone(v.uniforms)}else R=x.uniforms;return R}function T(x,S){let R=u.get(S);return R!==void 0?++R.usedTimes:(R=new ov(i,S,x,s),c.push(R),u.set(S,R)),R}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:_,acquireProgram:T,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:E}}function hv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function uv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function vp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,b,m,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:b,renderOrder:f.renderOrder,z:m,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=o(f),_.groupOrder=b,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function l(f,d,p,b,m,g,_){_.reversedDepth===!0&&(m=-m);let T=a(f,d,p,b,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(f,d,p,b,m,g){let _=a(f,d,p,b,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function u(f,d){e.length>1&&e.sort(f||uv),n.length>1&&n.sort(d||vp),s.length>1&&s.sort(d||vp)}function h(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function fv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new bp,i.set(n,[o])):s>=r.length?(o=new bp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function dv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new re};break;case"SpotLight":e={position:new nt,direction:new nt,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function pv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var mv=0;function gv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xv(i){let t=new dv,e=pv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new nt,r=new Le,o=new Le;function a(c){let u=0,h=0,f=0,d=0,p=0,b=0,m=0,g=0,_=0,T=0,y=0,A=0,E=0,x=0,S=0,R=0;c.sort(gv);for(let P=0,C=c.length;P<C;P++){let w=c[P],U=w.color,Z=w.intensity,z=w.distance,Y=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Bs?Y=w.shadow.map.texture:Y=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)u+=U.r*Z,h+=U.g*Z,f+=U.b*Z;else if(w.isSunLight){let X=t.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let H=w.shadow,q=e.get(w);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=Y;let Q=H.getViewportCount();for(let W=0;W<Q;W++)n.sunShadowMatrix[b+W]=H.getMatrix(W),n.sunShadowCascade[b+W]=H._cascadeData[W];b+=Q,p++}n.sun[d]=X,d++}else if(w.isDirectionalLight){let X=t.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let H=w.shadow,q=e.get(w);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=w.shadow.matrix,A++}n.directional[m]=X,m++}else if(w.isSpotLight){let X=t.get(w);X.position.setFromMatrixPosition(w.matrixWorld),X.color.copy(U).multiplyScalar(Z),X.distance=z,X.coneCos=Math.cos(w.angle),X.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),X.decay=w.decay,n.spot[_]=X;let H=w.shadow;if(w.map&&(n.spotLightMap[S]=w.map,S++,H.updateMatrices(w),w.castShadow&&R++),n.spotLightMatrix[_]=H.matrix,w.castShadow){let q=e.get(w);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=Y,x++}_++}else if(w.isRectAreaLight){let X=t.get(w);X.color.copy(U).multiplyScalar(Z),X.halfWidth.set(w.width*.5,0,0),X.halfHeight.set(0,w.height*.5,0),n.rectArea[T]=X,T++}else if(w.isPointLight){let X=t.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),X.distance=w.distance,X.decay=w.decay,w.castShadow){let H=w.shadow,q=e.get(w);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,q.shadowCameraNear=H.camera.near,q.shadowCameraFar=H.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=w.shadow.matrix,E++}n.point[g]=X,g++}else if(w.isHemisphereLight){let X=t.get(w);X.skyColor.copy(w.color).multiplyScalar(Z),X.groundColor.copy(w.groundColor).multiplyScalar(Z),n.hemi[y]=X,y++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let v=n.hash;(v.sunLength!==d||v.directionalLength!==m||v.pointLength!==g||v.spotLength!==_||v.rectAreaLength!==T||v.hemiLength!==y||v.numSunShadows!==p||v.numDirectionalShadows!==A||v.numPointShadows!==E||v.numSpotShadows!==x||v.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=T,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,v.sunLength=d,v.directionalLength=m,v.pointLength=g,v.spotLength=_,v.rectAreaLength=T,v.hemiLength=y,v.numSunShadows=p,v.numDirectionalShadows=A,v.numPointShadows=E,v.numSpotShadows=x,v.numSpotMaps=S,n.version=mv++)}function l(c,u){let h=0,f=0,d=0,p=0,b=0,m=0,g=u.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let y=c[_];if(y.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(y.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let A=n.rectArea[b];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),b++}else if(y.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Sp(i){let t=new xv(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function _v(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Sp(i),t.set(s,[a])):r>=o.length?(a=new Sp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
}`,bv=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],Sv=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],Mp=new Le,Sa=new nt,$u=new nt;function Mv(i,t,e){let n=new Rs,s=new Ft,r=new Ft,o=new tn,a=new Yl,l=new Zl,c={},u=e.maxTextureSize,h={[Os]:Bn,[Bn]:Os,[we]:we},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:yv,fragmentShader:vv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Fe;p.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ze(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let g=this.type;this.render=function(E,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===yd&&(be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=or);let R=i.getRenderTarget(),v=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),C=i.state;C.setBlending(ar),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let w=g!==this.type;w&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(Z=>Z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,Z=E.length;U<Z;U++){let z=E[U],Y=z.shadow;if(Y===void 0){be("WebGLShadowMap:",z,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let X=Y.getFrameExtents();s.multiply(X),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,Y.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=H,Y.map===null||w===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===ao){if(z.isPointLight){be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new mi(s.x,s.y,{format:Bs,type:Bi,minFilter:dn,magFilter:dn,generateMipmaps:!1}),Y.map.texture.name=z.name+".shadowMap",Y.map.depthTexture=new ps(s.x,s.y,ei),Y.map.depthTexture.name=z.name+".shadowMapDepth",Y.map.depthTexture.format=ji,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=fn,Y.map.depthTexture.magFilter=fn}else z.isPointLight?(Y.map=new Ea(s.x),Y.map.depthTexture=new Yo(s.x,Fi)):(Y.map=new mi(s.x,s.y),Y.map.depthTexture=new ps(s.x,s.y,Fi)),Y.map.depthTexture.name=z.name+".shadowMap",Y.map.depthTexture.format=ji,this.type===or?(Y.map.depthTexture.compareFunction=H?Ou:Uu,Y.map.depthTexture.minFilter=dn,Y.map.depthTexture.magFilter=dn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=fn,Y.map.depthTexture.magFilter=fn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let q=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();z.isPointLight!==!0&&Y.updateMatrices(z,S);let Q=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:S.layers;for(let W=0;W<q;W++){let tt=Y.getCamera(W);if(z.isPointLight){let N=Y.camera,$=Y.matrix,O=z.distance||N.far;O!==N.far&&(N.far=O,N.updateProjectionMatrix()),Sa.setFromMatrixPosition(z.matrixWorld),N.position.copy(Sa),$u.copy(N.position),$u.add(bv[W]),N.up.copy(Sv[W]),N.lookAt($u),N.updateMatrixWorld(),$.makeTranslation(-Sa.x,-Sa.y,-Sa.z),Mp.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Mp,N.coordinateSystem,N.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,W),i.clear();else{W===0&&(i.setRenderTarget(Y.map),i.clear());let N=Y.getViewport(W);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),C.viewport(o)}n=Y.getFrustum(W),y(x,S,tt,z,Q,this.type)}Y.isPointLightShadow!==!0&&this.type===ao&&_(Y,S),Y.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,v,P)};function _(E,x){let S=t.update(b);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new mi(s.x,s.y,{format:Bs,type:Bi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,b,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,S,d,b,null)}function T(E,x,S,R){let v=null,P=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)v=P;else if(v=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let C=v.uuid,w=x.uuid,U=c[C];U===void 0&&(U={},c[C]=U);let Z=U[w];Z===void 0&&(Z=v.clone(),U[w]=Z,x.addEventListener("dispose",A)),v=Z}if(v.visible=x.visible,v.wireframe=x.wireframe,R===ao?v.side=x.shadowSide!==null?x.shadowSide:x.side:v.side=x.shadowSide!==null?x.shadowSide:h[x.side],v.alphaMap=x.alphaMap,v.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,v.map=x.map,v.clipShadows=x.clipShadows,v.clippingPlanes=x.clippingPlanes,v.clipIntersection=x.clipIntersection,v.displacementMap=x.displacementMap,v.displacementScale=x.displacementScale,v.displacementBias=x.displacementBias,v.wireframeLinewidth=x.wireframeLinewidth,v.linewidth=x.linewidth,S.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let C=i.properties.get(v);C.light=S}return v}function y(E,x,S,R,v,P){if(E.visible===!1)return;if(E.layers.test(v)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===ao)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let U=t.update(E),Z=E.material;if(Array.isArray(Z)){let z=U.groups;for(let Y=0,X=z.length;Y<X;Y++){let H=z[Y],q=Z[H.materialIndex];if(q&&q.visible){let Q=T(E,q,R,P);E.onBeforeShadow(i,E,x,S,U,Q,H),i.renderBufferDirect(S,null,U,Q,E,H),E.onAfterShadow(i,E,x,S,U,Q,H)}}}else if(Z.visible){let z=T(E,Z,R,P);E.onBeforeShadow(i,E,x,S,U,z,null),i.renderBufferDirect(S,null,U,z,E,null),E.onAfterShadow(i,E,x,S,U,z,null)}}let w=E.children;for(let U=0,Z=w.length;U<Z;U++)y(w[U],x,S,R,v,P)}function A(E){E.target.removeEventListener("dispose",A);for(let S in c){let R=c[S],v=E.target.uuid;v in R&&(R[v].dispose(),delete R[v])}}}function Ev(i,t){function e(){let et=!1,Ct=new tn,kt=null,Ht=new tn(0,0,0,0);return{setMask:function($t){kt!==$t&&!et&&(i.colorMask($t,$t,$t,$t),kt=$t)},setLocked:function($t){et=$t},setClear:function($t,vt,zt,Ut,Jt){Jt===!0&&($t*=Ut,vt*=Ut,zt*=Ut),Ct.set($t,vt,zt,Ut),Ht.equals(Ct)===!1&&(i.clearColor($t,vt,zt,Ut),Ht.copy(Ct))},reset:function(){et=!1,kt=null,Ht.set(-1,0,0,0)}}}function n(){let et=!1,Ct=!1,kt=null,Ht=null,$t=null;return{setReversed:function(vt){if(Ct!==vt){let zt=t.get("EXT_clip_control");vt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),Ct=vt;let Ut=$t;$t=null,this.setClear(Ut)}},getReversed:function(){return Ct},setTest:function(vt){vt?K(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(vt){kt!==vt&&!et&&(i.depthMask(vt),kt=vt)},setFunc:function(vt){if(Ct&&(vt=Yd[vt]),Ht!==vt){switch(vt){case Tl:i.depthFunc(i.NEVER);break;case Al:i.depthFunc(i.ALWAYS);break;case Rl:i.depthFunc(i.LESS);break;case kr:i.depthFunc(i.LEQUAL);break;case Cl:i.depthFunc(i.EQUAL);break;case Pl:i.depthFunc(i.GEQUAL);break;case Il:i.depthFunc(i.GREATER);break;case Ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ht=vt}},setLocked:function(vt){et=vt},setClear:function(vt){$t!==vt&&($t=vt,Ct&&(vt=1-vt),i.clearDepth(vt))},reset:function(){et=!1,kt=null,Ht=null,$t=null,Ct=!1}}}function s(){let et=!1,Ct=null,kt=null,Ht=null,$t=null,vt=null,zt=null,Ut=null,Jt=null;return{setTest:function(Yt){et||(Yt?K(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(Yt){Ct!==Yt&&!et&&(i.stencilMask(Yt),Ct=Yt)},setFunc:function(Yt,Bt,te){(kt!==Yt||Ht!==Bt||$t!==te)&&(i.stencilFunc(Yt,Bt,te),kt=Yt,Ht=Bt,$t=te)},setOp:function(Yt,Bt,te){(vt!==Yt||zt!==Bt||Ut!==te)&&(i.stencilOp(Yt,Bt,te),vt=Yt,zt=Bt,Ut=te)},setLocked:function(Yt){et=Yt},setClear:function(Yt){Jt!==Yt&&(i.clearStencil(Yt),Jt=Yt)},reset:function(){et=!1,Ct=null,kt=null,Ht=null,$t=null,vt=null,zt=null,Ut=null,Jt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],b=null,m=!1,g=null,_=null,T=null,y=null,A=null,E=null,x=null,S=new re(0,0,0),R=0,v=!1,P=null,C=null,w=null,U=null,Z=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,X=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),Y=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),Y=X>=2);let q=null,Q={},W=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),N=new tn().fromArray(W),$=new tn().fromArray(tt);function O(et,Ct,kt,Ht){let $t=new Uint8Array(4),vt=i.createTexture();i.bindTexture(et,vt),i.texParameteri(et,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(et,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<kt;zt++)et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,Ht,0,i.RGBA,i.UNSIGNED_BYTE,$t):i.texImage2D(Ct+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$t);return vt}let j={};j[i.TEXTURE_2D]=O(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=O(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=O(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=O(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(kr),J(!1),it(pu),K(i.CULL_FACE),I(ar);function K(et){u[et]!==!0&&(i.enable(et),u[et]=!0)}function ct(et){u[et]!==!1&&(i.disable(et),u[et]=!1)}function _t(et,Ct){return et===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Ct&&f[i.READ_FRAMEBUFFER]===Ct?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Ct),f[i.DRAW_FRAMEBUFFER]=Ct,f[i.READ_FRAMEBUFFER]=Ct,!0):f[et]===Ct?!1:(i.bindFramebuffer(et,Ct),f[et]=Ct,!0)}function dt(et){return et===i.FRAMEBUFFER&&(et=i.DRAW_FRAMEBUFFER),f[et]||null}function St(et,Ct){let kt=p,Ht=!1;if(et){kt=d.get(Ct),kt===void 0&&(kt=[],d.set(Ct,kt));let $t=et.textures;if(kt.length!==$t.length||kt[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,zt=$t.length;vt<zt;vt++)kt[vt]=i.COLOR_ATTACHMENT0+vt;kt.length=$t.length,Ht=!0}}else kt[0]!==i.BACK&&(kt[0]=i.BACK,Ht=!0);Ht&&i.drawBuffers(kt)}function ot(et){return b!==et?(i.useProgram(et),b=et,!0):!1}let B={[lr]:i.FUNC_ADD,[vd]:i.FUNC_SUBTRACT,[bd]:i.FUNC_REVERSE_SUBTRACT};B[Sd]=i.MIN,B[Md]=i.MAX;let F={[ac]:i.ZERO,[lc]:i.ONE,[Ed]:i.SRC_COLOR,[xu]:i.SRC_ALPHA,[Pd]:i.SRC_ALPHA_SATURATE,[Rd]:i.DST_COLOR,[Td]:i.DST_ALPHA,[wd]:i.ONE_MINUS_SRC_COLOR,[_u]:i.ONE_MINUS_SRC_ALPHA,[Cd]:i.ONE_MINUS_DST_COLOR,[Ad]:i.ONE_MINUS_DST_ALPHA,[Id]:i.CONSTANT_COLOR,[Ld]:i.ONE_MINUS_CONSTANT_COLOR,[cc]:i.CONSTANT_ALPHA,[hc]:i.ONE_MINUS_CONSTANT_ALPHA};function I(et,Ct,kt,Ht,$t,vt,zt,Ut,Jt,Yt){if(et===ar){m===!0&&(ct(i.BLEND),m=!1);return}if(m===!1&&(K(i.BLEND),m=!0),et!==oc){if(et!==g||Yt!==v){if((_!==lr||A!==lr)&&(i.blendEquation(i.FUNC_ADD),_=lr,A=lr),Yt)switch(et){case lo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ki:i.blendFunc(i.ONE,i.ONE);break;case mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ve("WebGLState: Invalid blending: ",et);break}else switch(et){case lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mu:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gu:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",et);break}T=null,y=null,E=null,x=null,S.set(0,0,0),R=0,g=et,v=Yt}return}$t=$t||Ct,vt=vt||kt,zt=zt||Ht,(Ct!==_||$t!==A)&&(i.blendEquationSeparate(B[Ct],B[$t]),_=Ct,A=$t),(kt!==T||Ht!==y||vt!==E||zt!==x)&&(i.blendFuncSeparate(F[kt],F[Ht],F[vt],F[zt]),T=kt,y=Ht,E=vt,x=zt),(Ut.equals(S)===!1||Jt!==R)&&(i.blendColor(Ut.r,Ut.g,Ut.b,Jt),S.copy(Ut),R=Jt),g=et,v=!1}function G(et,Ct){et.side===we?ct(i.CULL_FACE):K(i.CULL_FACE);let kt=et.side===Bn;Ct&&(kt=!kt),J(kt),et.blending===lo&&et.transparent===!1?I(ar):I(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),o.setFunc(et.depthFunc),o.setTest(et.depthTest),o.setMask(et.depthWrite),r.setMask(et.colorWrite);let Ht=et.stencilWrite;a.setTest(Ht),Ht&&(a.setMask(et.stencilWriteMask),a.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),a.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),mt(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(et){P!==et&&(et?i.frontFace(i.CW):i.frontFace(i.CCW),P=et)}function it(et){et!==xd?(K(i.CULL_FACE),et!==C&&(et===pu?i.cullFace(i.BACK):et===_d?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),C=et}function st(et){et!==w&&(Y&&i.lineWidth(et),w=et)}function mt(et,Ct,kt){et?(K(i.POLYGON_OFFSET_FILL),(U!==Ct||Z!==kt)&&(U=Ct,Z=kt,o.getReversed()&&(Ct=-Ct,kt=-kt),i.polygonOffset(Ct,kt))):ct(i.POLYGON_OFFSET_FILL)}function It(et){et?K(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function gt(et){et===void 0&&(et=i.TEXTURE0+z-1),q!==et&&(i.activeTexture(et),q=et)}function k(et,Ct,kt){kt===void 0&&(q===null?kt=i.TEXTURE0+z-1:kt=q);let Ht=Q[kt];Ht===void 0&&(Ht={type:void 0,texture:void 0},Q[kt]=Ht),(Ht.type!==et||Ht.texture!==Ct)&&(q!==kt&&(i.activeTexture(kt),q=kt),i.bindTexture(et,Ct||j[et]),Ht.type=et,Ht.texture=Ct)}function jt(){let et=Q[q];et!==void 0&&et.type!==void 0&&(i.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function Xt(){try{i.compressedTexImage2D(...arguments)}catch(et){ve("WebGLState:",et)}}function Kt(){try{i.compressedTexImage3D(...arguments)}catch(et){ve("WebGLState:",et)}}function Wt(){try{i.texSubImage2D(...arguments)}catch(et){ve("WebGLState:",et)}}function ht(){try{i.texSubImage3D(...arguments)}catch(et){ve("WebGLState:",et)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(et){ve("WebGLState:",et)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(et){ve("WebGLState:",et)}}function L(){try{i.texStorage2D(...arguments)}catch(et){ve("WebGLState:",et)}}function M(){try{i.texStorage3D(...arguments)}catch(et){ve("WebGLState:",et)}}function rt(){try{i.texImage2D(...arguments)}catch(et){ve("WebGLState:",et)}}function Pt(){try{i.texImage3D(...arguments)}catch(et){ve("WebGLState:",et)}}function pt(et){return h[et]!==void 0?h[et]:i.getParameter(et)}function Lt(et,Ct){h[et]!==Ct&&(i.pixelStorei(et,Ct),h[et]=Ct)}function Dt(et){N.equals(et)===!1&&(i.scissor(et.x,et.y,et.z,et.w),N.copy(et))}function Et(et){$.equals(et)===!1&&(i.viewport(et.x,et.y,et.z,et.w),$.copy(et))}function Mt(et,Ct){let kt=c.get(Ct);kt===void 0&&(kt=new WeakMap,c.set(Ct,kt));let Ht=kt.get(et);Ht===void 0&&(Ht=i.getUniformBlockIndex(Ct,et.name),i.uniformBlockBinding(Ct,Ht,Ht),kt.set(et,Ht))}function qt(et,Ct,kt){let $t=c.get(Ct).get(et);l[$t]!==kt&&(i.bindBufferBase(i.UNIFORM_BUFFER,$t,kt),l[$t]=kt)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,Q={},f={},l={},d=new WeakMap,p=[],b=null,m=!1,g=null,_=null,T=null,y=null,A=null,E=null,x=null,S=new re(0,0,0),R=0,v=!1,P=null,C=null,w=null,U=null,Z=null,N.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:ct,bindFramebuffer:_t,getBoundFramebuffer:dt,drawBuffers:St,useProgram:ot,setBlending:I,setMaterial:G,setFlipSided:J,setCullFace:it,setLineWidth:st,setPolygonOffset:mt,setScissorTest:It,activeTexture:gt,bindTexture:k,unbindTexture:jt,compressedTexImage2D:Xt,compressedTexImage3D:Kt,texImage2D:rt,texImage3D:Pt,pixelStorei:Lt,getParameter:pt,updateUBOMapping:Mt,uniformBlockBinding:qt,texStorage2D:L,texStorage3D:M,texSubImage2D:Wt,texSubImage3D:ht,compressedTexSubImage2D:lt,compressedTexSubImage3D:wt,scissor:Dt,viewport:Et,reset:Gt}}function wv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,b=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,M){return m?new OffscreenCanvas(L,M):Gr("canvas")}function _(L,M,rt){let Pt=1,pt=wt(L);if((pt.width>rt||pt.height>rt)&&(Pt=rt/Math.max(pt.width,pt.height)),Pt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Lt=Math.floor(Pt*pt.width),Dt=Math.floor(Pt*pt.height);f===void 0&&(f=g(Lt,Dt));let Et=M?g(Lt,Dt):f;return Et.width=Lt,Et.height=Dt,Et.getContext("2d").drawImage(L,0,0,Lt,Dt),be("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Lt+"x"+Dt+")."),Et}else return"data"in L&&be("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),L;return L}function T(L){return L.type===ei&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function y(L){i.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(L,M,rt,Pt,pt,Lt=!1){if(L!==null){if(i[L]!==void 0)return i[L];be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Dt;Pt&&(Dt=t.get("EXT_texture_norm16"),Dt||be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Et=M;if(M===i.RED&&(rt===i.FLOAT&&(Et=i.R32F),rt===i.HALF_FLOAT&&(Et=i.R16F),rt===i.UNSIGNED_BYTE&&(Et=i.R8),rt===i.UNSIGNED_SHORT&&Dt&&(Et=Dt.R16_EXT),rt===i.SHORT&&Dt&&(Et=Dt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Et=i.R8UI),rt===i.UNSIGNED_SHORT&&(Et=i.R16UI),rt===i.UNSIGNED_INT&&(Et=i.R32UI),rt===i.BYTE&&(Et=i.R8I),rt===i.SHORT&&(Et=i.R16I),rt===i.INT&&(Et=i.R32I)),M===i.RG&&(rt===i.FLOAT&&(Et=i.RG32F),rt===i.HALF_FLOAT&&(Et=i.RG16F),rt===i.UNSIGNED_BYTE&&(Et=i.RG8),rt===i.UNSIGNED_SHORT&&Dt&&(Et=Dt.RG16_EXT),rt===i.SHORT&&Dt&&(Et=Dt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Et=i.RG8UI),rt===i.UNSIGNED_SHORT&&(Et=i.RG16UI),rt===i.UNSIGNED_INT&&(Et=i.RG32UI),rt===i.BYTE&&(Et=i.RG8I),rt===i.SHORT&&(Et=i.RG16I),rt===i.INT&&(Et=i.RG32I)),M===i.RGB_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Et=i.RGB8UI),rt===i.UNSIGNED_SHORT&&(Et=i.RGB16UI),rt===i.UNSIGNED_INT&&(Et=i.RGB32UI),rt===i.BYTE&&(Et=i.RGB8I),rt===i.SHORT&&(Et=i.RGB16I),rt===i.INT&&(Et=i.RGB32I)),M===i.RGBA_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Et=i.RGBA8UI),rt===i.UNSIGNED_SHORT&&(Et=i.RGBA16UI),rt===i.UNSIGNED_INT&&(Et=i.RGBA32UI),rt===i.BYTE&&(Et=i.RGBA8I),rt===i.SHORT&&(Et=i.RGBA16I),rt===i.INT&&(Et=i.RGBA32I)),M===i.RGB&&(rt===i.UNSIGNED_SHORT&&Dt&&(Et=Dt.RGB16_EXT),rt===i.SHORT&&Dt&&(Et=Dt.RGB16_SNORM_EXT),rt===i.UNSIGNED_INT_5_9_9_9_REV&&(Et=i.RGB9_E5),rt===i.UNSIGNED_INT_10F_11F_11F_REV&&(Et=i.R11F_G11F_B10F)),M===i.RGBA){let Mt=Lt?ko:Be.getTransfer(pt);rt===i.FLOAT&&(Et=i.RGBA32F),rt===i.HALF_FLOAT&&(Et=i.RGBA16F),rt===i.UNSIGNED_BYTE&&(Et=Mt===Je?i.SRGB8_ALPHA8:i.RGBA8),rt===i.UNSIGNED_SHORT&&Dt&&(Et=Dt.RGBA16_EXT),rt===i.SHORT&&Dt&&(Et=Dt.RGBA16_SNORM_EXT),rt===i.UNSIGNED_SHORT_4_4_4_4&&(Et=i.RGBA4),rt===i.UNSIGNED_SHORT_5_5_5_1&&(Et=i.RGB5_A1)}return(Et===i.R16F||Et===i.R32F||Et===i.RG16F||Et===i.RG32F||Et===i.RGBA16F||Et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Et}function x(L,M){let rt;return L?M===null||M===Fi||M===hr?rt=i.DEPTH24_STENCIL8:M===ei?rt=i.DEPTH32F_STENCIL8:M===co&&(rt=i.DEPTH24_STENCIL8,be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Fi||M===hr?rt=i.DEPTH_COMPONENT24:M===ei?rt=i.DEPTH_COMPONENT32F:M===co&&(rt=i.DEPTH_COMPONENT16),rt}function S(L,M){return T(L)===!0||L.isFramebufferTexture&&L.minFilter!==fn&&L.minFilter!==dn?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function R(L){let M=new WeakRef(L);n.get(L).__ref=M,p.add(M),b.register(L,M,M)}function v(L){let M=n.get(L).__ref;M!==void 0&&(p.delete(M),b.unregister(M))}function P(L){w(L.target)}function C(L){U(L.target)}function w(L){L.removeEventListener("dispose",P),v(L),z(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function U(L){L.removeEventListener("dispose",C),v(L),X(L)}function Z(){for(let L of p){let M=L.deref();M!==void 0&&(M.isRenderTarget===!0?U(M):w(M))}p.clear(),h.clear()}function z(L){let M=n.get(L);if(M.__webglInit===void 0)return;let rt=L.source,Pt=d.get(rt);if(Pt){let pt=Pt[M.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&Y(L),Object.keys(Pt).length===0&&d.delete(rt)}n.remove(L)}function Y(L){let M=n.get(L);i.deleteTexture(M.__webglTexture);let rt=L.source,Pt=d.get(rt);delete Pt[M.__cacheKey],o.memory.textures--}function X(L){let M=n.get(L);M.__depthDisposeCallback&&M.__depthDisposeCallback();let rt=L.depthTexture;if(rt&&rt.renderTarget===L&&w(rt),L.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(M.__webglFramebuffer[pt]))for(let Lt=0;Lt<M.__webglFramebuffer[pt].length;Lt++)i.deleteFramebuffer(M.__webglFramebuffer[pt][Lt]);else i.deleteFramebuffer(M.__webglFramebuffer[pt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[pt])}else{if(Array.isArray(M.__webglFramebuffer))for(let pt=0;pt<M.__webglFramebuffer.length;pt++)i.deleteFramebuffer(M.__webglFramebuffer[pt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let pt=0;pt<M.__webglColorRenderbuffer.length;pt++)M.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[pt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Pt=L.textures;for(let pt=0,Lt=Pt.length;pt<Lt;pt++){let Dt=n.get(Pt[pt]);Dt.__webglTexture&&(i.deleteTexture(Dt.__webglTexture),o.memory.textures--),n.remove(Pt[pt])}n.remove(L)}let H=0;function q(){H=0}function Q(){return H}function W(L){H=L}function tt(){let L=H;return L>=s.maxTextures&&be("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,L}function N(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.mipmapsAutoUpdate),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function $(L,M){let rt=n.get(L);if(L.isVideoTexture&&ht(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&rt.__version!==L.version){let Pt=L.image;if(Pt===null)be("WebGLRenderer: Texture marked for update but no image data found.");else if(Pt.complete===!1)be("WebGLRenderer: Texture marked for update but image is incomplete");else{I(rt,L,M);return}}else L.isExternalTexture&&(rt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture,i.TEXTURE0+M)}function O(L,M){let rt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&rt.__version!==L.version){I(rt,L,M);return}else L.isExternalTexture&&(rt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,rt.__webglTexture,i.TEXTURE0+M)}function j(L,M){let rt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&rt.__version!==L.version){I(rt,L,M);return}e.bindTexture(i.TEXTURE_3D,rt.__webglTexture,i.TEXTURE0+M)}function K(L,M){let rt=n.get(L);if(L.version>0&&rt.__version!==L.version){G(rt,L,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture,i.TEXTURE0+M)}let ct={[Tn]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[Dl]:i.MIRRORED_REPEAT},_t={[fn]:i.NEAREST,[uc]:i.NEAREST_MIPMAP_NEAREST,[Ru]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Ud]:i.LINEAR_MIPMAP_NEAREST,[cr]:i.LINEAR_MIPMAP_LINEAR},dt={[zd]:i.NEVER,[Fu]:i.ALWAYS,[kd]:i.LESS,[Uu]:i.LEQUAL,[Hd]:i.EQUAL,[Ou]:i.GEQUAL,[Gd]:i.GREATER,[Vd]:i.NOTEQUAL};function St(L,M){let rt=M.magFilter,Pt=M.minFilter;if(M.type===ei&&M.format!==ji&&M.format!==ts&&t.has("OES_texture_float_linear")===!1&&((rt!==fn||Pt!==fn&&Pt!==uc)&&Zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),rt=fn,Pt=Pt!==fn&&Pt!==dn&&M.mipmaps.length>0?uc:fn),i.texParameteri(L,i.TEXTURE_WRAP_S,ct[M.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ct[M.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ct[M.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,_t[rt]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,_t[Pt]),M.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,dt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===fn||M.minFilter!==Ru&&M.minFilter!==cr||M.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ot(L,M){let rt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",P),R(M));let Pt=M.source,pt=d.get(Pt);pt===void 0&&(pt={},d.set(Pt,pt));let Lt=N(M);if(Lt!==L.__cacheKey){pt[Lt]===void 0&&(pt[Lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,rt=!0),pt[Lt].usedTimes++;let Dt=pt[L.__cacheKey];Dt!==void 0&&(pt[L.__cacheKey].usedTimes--,Dt.usedTimes===0&&Y(M)),L.__cacheKey=Lt,L.__webglTexture=pt[Lt].texture}return rt}function B(L,M,rt){return Math.floor(Math.floor(L/rt)/M)}function F(L,M,rt,Pt){let Lt=L.updateRanges;if(Lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,rt,Pt,M.data);else{Lt.sort((Gt,et)=>Gt.start-et.start);let Dt=0;for(let Gt=1;Gt<Lt.length;Gt++){let et=Lt[Dt],Ct=Lt[Gt],kt=et.start+et.count,Ht=B(Ct.start,M.width,4),$t=B(et.start,M.width,4);Ct.start<=kt+1&&Ht===$t&&B(Ct.start+Ct.count-1,M.width,4)===Ht?et.count=Math.max(et.count,Ct.start+Ct.count-et.start):(++Dt,Lt[Dt]=Ct)}Lt.length=Dt+1;let Et=e.getParameter(i.UNPACK_ROW_LENGTH),Mt=e.getParameter(i.UNPACK_SKIP_PIXELS),qt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Gt=0,et=Lt.length;Gt<et;Gt++){let Ct=Lt[Gt],kt=Math.floor(Ct.start/4),Ht=Math.ceil(Ct.count/4),$t=kt%M.width,vt=Math.floor(kt/M.width),zt=Ht,Ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,$t),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,$t,vt,zt,Ut,rt,Pt,M.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt)}}function I(L,M,rt){let Pt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Pt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Pt=i.TEXTURE_3D);let pt=ot(L,M),Lt=M.source;e.bindTexture(Pt,L.__webglTexture,i.TEXTURE0+rt);let Dt=n.get(Lt);if(Lt.version!==Dt.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+rt),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Ut=Be.getPrimaries(Be.workingColorSpace),Jt=M.colorSpace===vs?null:Be.getPrimaries(M.colorSpace),Yt=M.colorSpace===vs||Ut===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Mt=_(M.image,!1,s.maxTextureSize);Mt=lt(M,Mt);let qt=r.convert(M.format,M.colorSpace),Gt=r.convert(M.type),et=E(M.internalFormat,qt,Gt,M.normalized,M.colorSpace,M.isVideoTexture);St(Pt,M);let Ct,kt=M.mipmaps,Ht=M.isVideoTexture!==!0,$t=Dt.__version===void 0||pt===!0,vt=Lt.dataReady,zt=S(M,Mt);if(M.isDepthTexture)et=x(M.format===ts,M.type),$t&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,et,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,et,Mt.width,Mt.height,0,qt,Gt,null));else if(M.isDataTexture)if(kt.length>0){Ht&&$t&&e.texStorage2D(i.TEXTURE_2D,zt,et,kt[0].width,kt[0].height);for(let Ut=0,Jt=kt.length;Ut<Jt;Ut++)Ct=kt[Ut],Ht?vt&&e.texSubImage2D(i.TEXTURE_2D,Ut,0,0,Ct.width,Ct.height,qt,Gt,Ct.data):e.texImage2D(i.TEXTURE_2D,Ut,et,Ct.width,Ct.height,0,qt,Gt,Ct.data);M.generateMipmaps=!1}else Ht?($t&&e.texStorage2D(i.TEXTURE_2D,zt,et,Mt.width,Mt.height),vt&&F(M,Mt,qt,Gt)):e.texImage2D(i.TEXTURE_2D,0,et,Mt.width,Mt.height,0,qt,Gt,Mt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ht&&$t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,et,kt[0].width,kt[0].height,Mt.depth);for(let Ut=0,Jt=kt.length;Ut<Jt;Ut++)if(Ct=kt[Ut],M.format!==zi)if(qt!==null)if(Ht){if(vt)if(M.layerUpdates.size>0){let Yt=Yu(Ct.width,Ct.height,M.format,M.type);for(let Bt of M.layerUpdates){let te=Ct.data.subarray(Bt*Yt/Ct.data.BYTES_PER_ELEMENT,(Bt+1)*Yt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ut,0,0,Bt,Ct.width,Ct.height,1,qt,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ut,0,0,0,Ct.width,Ct.height,Mt.depth,qt,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ut,et,Ct.width,Ct.height,Mt.depth,0,Ct.data,0,0);else be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ut,0,0,0,Ct.width,Ct.height,Mt.depth,qt,Gt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ut,et,Ct.width,Ct.height,Mt.depth,0,qt,Gt,Ct.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Ht&&$t&&e.texStorage2D(i.TEXTURE_2D,zt,et,kt[0].width,kt[0].height);for(let Ut=0,Jt=kt.length;Ut<Jt;Ut++)Ct=kt[Ut],M.format!==zi?qt!==null?Ht?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ut,0,0,Ct.width,Ct.height,qt,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Ut,et,Ct.width,Ct.height,0,Ct.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?vt&&e.texSubImage2D(i.TEXTURE_2D,Ut,0,0,Ct.width,Ct.height,qt,Gt,Ct.data):e.texImage2D(i.TEXTURE_2D,Ut,et,Ct.width,Ct.height,0,qt,Gt,Ct.data)}else if(M.isDataArrayTexture)if(Ht){if($t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,et,Mt.width,Mt.height,Mt.depth),vt)if(M.layerUpdates.size>0){let Ut=Yu(Mt.width,Mt.height,M.format,M.type);for(let Jt of M.layerUpdates){let Yt=Mt.data.subarray(Jt*Ut/Mt.data.BYTES_PER_ELEMENT,(Jt+1)*Ut/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,Mt.width,Mt.height,1,qt,Gt,Yt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,qt,Gt,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,Mt.width,Mt.height,Mt.depth,0,qt,Gt,Mt.data);else if(M.isData3DTexture)Ht?($t&&e.texStorage3D(i.TEXTURE_3D,zt,et,Mt.width,Mt.height,Mt.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,qt,Gt,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,et,Mt.width,Mt.height,Mt.depth,0,qt,Gt,Mt.data);else if(M.isFramebufferTexture){if($t)if(Ht)e.texStorage2D(i.TEXTURE_2D,zt,et,Mt.width,Mt.height);else{let Ut=Mt.width,Jt=Mt.height;for(let Yt=0;Yt<zt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,et,Ut,Jt,0,qt,Gt,null),Ut>>=1,Jt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ut=i.canvas;if(Ut.getAttribute("content")!=="drawable"&&Ut.setAttribute("content","drawable"),Mt.hasAttribute("drawable")||Mt.setAttribute("drawable",""),Mt.parentNode!==Ut){Ut.appendChild(Mt),h.add(M),Ut.onpaint=te=>{let He=te.changedElements;for(let sn of h)He.includes(sn.image)&&(sn.needsUpdate=!0)},Ut.requestPaint();return}let Jt;try{Jt=Ut.getElementImageDefaultSize(Mt)}catch(te){if(te.name!=="InvalidStateError")throw te;Ut.requestPaint();return}let Yt=Math.ceil(Jt.width),Bt=Math.ceil(Jt.height);if(Yt===0||Bt===0)return;($t||L.__width!==Yt||L.__height!==Bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Yt,Bt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Yt,L.__height=Bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Mt,{width:Yt,height:Bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(kt.length>0){if(Ht&&$t){let Ut=wt(kt[0]);e.texStorage2D(i.TEXTURE_2D,zt,et,Ut.width,Ut.height)}for(let Ut=0,Jt=kt.length;Ut<Jt;Ut++)Ct=kt[Ut],Ht?vt&&e.texSubImage2D(i.TEXTURE_2D,Ut,0,0,qt,Gt,Ct):e.texImage2D(i.TEXTURE_2D,Ut,et,qt,Gt,Ct);M.generateMipmaps=!1}else if(Ht){if($t){let Ut=wt(Mt);e.texStorage2D(i.TEXTURE_2D,zt,et,Ut.width,Ut.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,qt,Gt,Mt)}else e.texImage2D(i.TEXTURE_2D,0,et,qt,Gt,Mt);T(M)&&M.mipmapsAutoUpdate===!0&&y(Pt),Dt.__version=Lt.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function G(L,M,rt){if(M.image.length!==6)return;let Pt=ot(L,M),pt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+rt);let Lt=n.get(pt);if(pt.version!==Lt.__version||Pt===!0){e.activeTexture(i.TEXTURE0+rt);let Dt=Be.getPrimaries(Be.workingColorSpace),Et=M.colorSpace===vs?null:Be.getPrimaries(M.colorSpace),Mt=M.colorSpace===vs||Dt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let qt=M.isCompressedTexture||M.image[0].isCompressedTexture,Gt=M.image[0]&&M.image[0].isDataTexture,et=[];for(let Bt=0;Bt<6;Bt++)!qt&&!Gt?et[Bt]=_(M.image[Bt],!0,s.maxCubemapSize):et[Bt]=Gt?M.image[Bt].image:M.image[Bt],et[Bt]=lt(M,et[Bt]);let Ct=et[0],kt=r.convert(M.format,M.colorSpace),Ht=r.convert(M.type),$t=E(M.internalFormat,kt,Ht,M.normalized,M.colorSpace),vt=M.isVideoTexture!==!0,zt=Lt.__version===void 0||Pt===!0,Ut=pt.dataReady,Jt=S(M,Ct);St(i.TEXTURE_CUBE_MAP,M);let Yt;if(M.isDepthTexture){if($t=x(M.format===ts,M.type),zt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,$t,Ct.width,Ct.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,$t,Ct.width,Ct.height,0,kt,Ht,null)}else if(qt){vt&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,$t,Ct.width,Ct.height);for(let Bt=0;Bt<6;Bt++){Yt=et[Bt].mipmaps;for(let te=0;te<Yt.length;te++){let He=Yt[te];M.format!==zi?kt!==null?vt?Ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,te,0,0,He.width,He.height,kt,He.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,te,$t,He.width,He.height,0,He.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,te,0,0,He.width,He.height,kt,Ht,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,te,$t,He.width,He.height,0,kt,Ht,He.data)}}}else{if(Yt=M.mipmaps,vt&&zt){Yt.length>0&&Jt++;let Bt=wt(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,$t,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(Gt){vt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,et[Bt].width,et[Bt].height,kt,Ht,et[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,$t,et[Bt].width,et[Bt].height,0,kt,Ht,et[Bt].data);for(let te=0;te<Yt.length;te++){let sn=Yt[te].image[Bt].image;vt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,te+1,0,0,sn.width,sn.height,kt,Ht,sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,te+1,$t,sn.width,sn.height,0,kt,Ht,sn.data)}}else{vt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,kt,Ht,et[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,$t,kt,Ht,et[Bt]);for(let te=0;te<Yt.length;te++){let He=Yt[te];vt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,te+1,0,0,kt,Ht,He.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,te+1,$t,kt,Ht,He.image[Bt])}}}T(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Lt.__version=pt.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function J(L,M,rt,Pt,pt,Lt){let Dt=r.convert(rt.format,rt.colorSpace),Et=r.convert(rt.type),Mt=E(rt.internalFormat,Dt,Et,rt.normalized,rt.colorSpace),qt=n.get(M),Gt=n.get(rt);if(Gt.__renderTarget=M,!qt.__hasExternalTextures){let et=Math.max(1,M.width>>Lt),Ct=Math.max(1,M.height>>Lt);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,Lt,Mt,et,Ct,M.depth,0,Dt,Et,null):e.texImage2D(pt,Lt,Mt,et,Ct,0,Dt,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Wt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,pt,Gt.__webglTexture,0,Kt(M)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Pt,pt,Gt.__webglTexture,Lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(L,M,rt){if(i.bindRenderbuffer(i.RENDERBUFFER,L),M.depthBuffer){let Pt=M.depthTexture,pt=Pt&&Pt.isDepthTexture?Pt.type:null,Lt=x(M.stencilBuffer,pt),Dt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Wt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(M),Lt,M.width,M.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(M),Lt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,L)}else{let Pt=M.textures;for(let pt=0;pt<Pt.length;pt++){let Lt=Pt[pt],Dt=r.convert(Lt.format,Lt.colorSpace),Et=r.convert(Lt.type),Mt=E(Lt.internalFormat,Dt,Et,Lt.normalized,Lt.colorSpace);Wt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(M),Mt,M.width,M.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(M),Mt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(L,M,rt){let Pt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(M.depthTexture);pt.__renderTarget=M;let Lt=Pt?M.depthTexture.image[0]:M.depthTexture.image;(!pt.__webglTexture||Lt.width!==M.width||Lt.height!==M.height)&&(Lt.width=M.width,Lt.height=M.height,M.depthTexture.needsUpdate=!0),Pt?K(M.depthTexture,0):$(M.depthTexture,0);let Dt=pt.__webglTexture,Et=Kt(M),Mt=Pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+rt:i.TEXTURE_2D,qt=M.depthTexture.format===ts?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ji)Wt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,qt,Mt,Dt,0,Et):i.framebufferTexture2D(i.FRAMEBUFFER,qt,Mt,Dt,0);else if(M.depthTexture.format===ts)Wt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,qt,Mt,Dt,0,Et):i.framebufferTexture2D(i.FRAMEBUFFER,qt,Mt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(L){let M=n.get(L),rt=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let Pt=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Pt){let pt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Pt.removeEventListener("dispose",pt)};Pt.addEventListener("dispose",pt),M.__depthDisposeCallback=pt}M.__boundDepthTexture=Pt}if(L.depthTexture&&!M.__autoAllocateDepthBuffer)if(rt)for(let Pt=0;Pt<6;Pt++)st(M.__webglFramebuffer[Pt],L,Pt);else L.texture.mipmaps.length>0?st(M.__webglFramebuffer[0],L,0):st(M.__webglFramebuffer,L,0);else if(rt){M.__webglDepthbuffer=[];for(let Pt=0;Pt<6;Pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Pt]),M.__webglDepthbuffer[Pt]===void 0)M.__webglDepthbuffer[Pt]=i.createRenderbuffer(),it(M.__webglDepthbuffer[Pt],L,!1);else{let pt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=M.__webglDepthbuffer[Pt];i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Lt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),it(M.__webglDepthbuffer,L,!1);else{let pt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(L,M,rt){let Pt=n.get(L);M!==void 0&&J(Pt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),rt!==void 0&&mt(L)}function gt(L){let M=L.texture,rt=n.get(L),Pt=n.get(M);L.addEventListener("dispose",C),R(L);let pt=L.textures,Lt=L.isWebGLCubeRenderTarget===!0,Dt=pt.length>1;if(Dt||(Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture()),Pt.__version=M.version,o.memory.textures++),Lt){rt.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(M.mipmaps.length>0){rt.__webglFramebuffer[Et]=[];for(let Mt=0;Mt<M.mipmaps.length;Mt++)rt.__webglFramebuffer[Et][Mt]=i.createFramebuffer()}else rt.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(M.mipmaps.length>0){rt.__webglFramebuffer=[];for(let Et=0;Et<M.mipmaps.length;Et++)rt.__webglFramebuffer[Et]=i.createFramebuffer()}else rt.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let Et=0,Mt=pt.length;Et<Mt;Et++){let qt=n.get(pt[Et]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Wt(L)===!1){rt.__webglMultisampledFramebuffer=i.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let Et=0;Et<pt.length;Et++){let Mt=pt[Et];rt.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,rt.__webglColorRenderbuffer[Et]);let qt=r.convert(Mt.format,Mt.colorSpace),Gt=r.convert(Mt.type),et=E(Mt.internalFormat,qt,Gt,Mt.normalized,Mt.colorSpace,L.isXRRenderTarget===!0),Ct=Kt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,et,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,rt.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(rt.__webglDepthRenderbuffer=i.createRenderbuffer(),it(rt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(i.TEXTURE_CUBE_MAP,Pt.__webglTexture),St(i.TEXTURE_CUBE_MAP,M);for(let Et=0;Et<6;Et++)if(M.mipmaps.length>0)for(let Mt=0;Mt<M.mipmaps.length;Mt++)J(rt.__webglFramebuffer[Et][Mt],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Mt);else J(rt.__webglFramebuffer[Et],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);T(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let Et=0,Mt=pt.length;Et<Mt;Et++){let qt=pt[Et],Gt=n.get(qt),et=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(et=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,Gt.__webglTexture),St(et,qt),J(rt.__webglFramebuffer,L,qt,i.COLOR_ATTACHMENT0+Et,et,0),T(qt)&&y(et)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Et=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,Pt.__webglTexture),St(Et,M),M.mipmaps.length>0)for(let Mt=0;Mt<M.mipmaps.length;Mt++)J(rt.__webglFramebuffer[Mt],L,M,i.COLOR_ATTACHMENT0,Et,Mt);else J(rt.__webglFramebuffer,L,M,i.COLOR_ATTACHMENT0,Et,0);T(M)?y(Et):M.mipmaps.length>0&&i.texParameteri(Et,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&mt(L)}function k(L){let M=L.textures;for(let rt=0,Pt=M.length;rt<Pt;rt++){let pt=M[rt];if(T(pt)&&pt.mipmapsAutoUpdate===!0){let Lt=A(L),Dt=n.get(pt).__webglTexture;e.bindTexture(Lt,Dt),y(Lt),e.unbindTexture()}}}let jt=[];function Xt(L){if(L.samples>0){if(Wt(L)===!1){let M=L.textures,rt=L.width,Pt=L.height,pt=i.COLOR_BUFFER_BIT,Lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(L),Et=M.length>1;if(Et)for(let qt=0;qt<M.length;qt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let qt=0;qt<M.length;qt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[qt]);let Gt=n.get(M[qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,rt,Pt,0,0,rt,Pt,pt,i.NEAREST),l===!0&&(jt.length=0,jt.push(i.COLOR_ATTACHMENT0+qt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&jt.push(Lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,jt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let qt=0;qt<M.length;qt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[qt]);let Gt=n.get(M[qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let M=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Kt(L){return Math.min(s.maxSamples,L.samples)}function Wt(L){let M=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ht(L){let M=o.render.frame;u.get(L)!==M&&(u.set(L,M),L.update())}function lt(L,M){let rt=L.colorSpace,Pt=L.format,pt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||rt!==zo&&rt!==vs&&(Be.getTransfer(rt)===Je?(Pt!==zi||pt!==li)&&be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",rt)),M}function wt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=q,this.getTextureUnits=Q,this.setTextureUnits=W,this.setTexture2D=$,this.setTexture2DArray=O,this.setTexture3D=j,this.setTextureCube=K,this.rebindTextures=It,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=Wt,this.dispose=Z}function Tv(i,t){function e(n,s=vs){let r,o=Be.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cu)return i.BYTE;if(n===Pu)return i.SHORT;if(n===co)return i.UNSIGNED_SHORT;if(n===fc)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===Bi)return i.HALF_FLOAT;if(n===Du)return i.ALPHA;if(n===Nu)return i.RGB;if(n===zi)return i.RGBA;if(n===ji)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===mc)return i.RED;if(n===gc)return i.RED_INTEGER;if(n===Bs)return i.RG;if(n===xc)return i.RG_INTEGER;if(n===_c)return i.RGBA_INTEGER;if(n===ma||n===ga||n===xa||n===_a)if(o===Je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yc||n===vc||n===bc||n===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mc||n===Ec||n===wc||n===Tc||n===Ac||n===ya||n===Rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mc||n===Ec)return o===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tc)return r.COMPRESSED_R11_EAC;if(n===Ac)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return r.COMPRESSED_RG11_EAC;if(n===Rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Uc||n===Oc||n===Fc||n===Bc||n===zc||n===kc||n===Hc||n===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ic)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vc||n===Wc||n===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vc)return o===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qc||n===Yc||n===va||n===Zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rv=`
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

}`,sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ai({vertexShader:Av,fragmentShader:Rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new Xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rf=class extends Li{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,b=typeof XRWebGLBinding<"u",m=new sf,g={},_=e.getContextAttributes(),T=null,y=null,A=[],E=[],x=new Ft,S=null,R=null,v=new Vn;v.viewport=new tn;let P=new Vn;P.viewport=new tn;let C=[v,P],w=new rc,U=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let $=A[N];return $===void 0&&($=new Yr,A[N]=$),$.getTargetRaySpace()},this.getControllerGrip=function(N){let $=A[N];return $===void 0&&($=new Yr,A[N]=$),$.getGripSpace()},this.getHand=function(N){let $=A[N];return $===void 0&&($=new Yr,A[N]=$),$.getHandSpace()};function z(N){let $=E.indexOf(N.inputSource);if($===-1)return;let O=A[$];O!==void 0&&(O.update(N.inputSource,N.frame,c||o),O.dispatchEvent({type:N.type,data:N.inputSource}))}function Y(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",X);for(let N=0;N<A.length;N++){let $=E[N];$!==null&&(E[N]=null,A[N].disconnect($))}U=null,Z=null,m.reset();for(let N in g)delete g[N];if(t.setRenderTarget(T),d=null,f=null,h=null,s=null,y=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),R!==null){let N=R.camera;N.fov=R.fov,N.zoom=R.zoom,N.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let O=null,j=null,K=null;_.depth&&(K=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=_.stencil?ts:ji,j=_.stencil?hr:Fi);let ct={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ct),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new mi(f.textureWidth,f.textureHeight,{format:zi,type:li,depthTexture:new ps(f.textureWidth,f.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let O={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new mi(d.framebufferWidth,d.framebufferHeight,{format:zi,type:li,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(N){for(let $=0;$<N.removed.length;$++){let O=N.removed[$],j=E.indexOf(O);j>=0&&(E[j]=null,A[j].disconnect(O))}for(let $=0;$<N.added.length;$++){let O=N.added[$],j=E.indexOf(O);if(j===-1){for(let ct=0;ct<A.length;ct++)if(ct>=E.length){E.push(O),j=ct;break}else if(E[ct]===null){E[ct]=O,j=ct;break}if(j===-1)break}let K=A[j];K&&K.connect(O)}}function H(N,$){$===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices($.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let $=N.near,O=N.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(O=m.depthFar)),w.near=P.near=v.near=$,w.far=P.far=v.far=O,(U!==w.near||Z!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),U=w.near,Z=w.far),w.layers.mask=N.layers.mask|6,v.layers.mask=w.layers.mask&-5,P.layers.mask=w.layers.mask&-3;let j=N.parent,K=w.cameras;H(w,j);for(let ct=0;ct<K.length;ct++)H(K[ct],j);w.projectionMatrix.copy(v.projectionMatrix),w.projectionMatrixInverse.copy(v.projectionMatrixInverse),R===null&&N.isPerspectiveCamera&&(R={camera:N,fov:N.fov,zoom:N.zoom}),q(N,w,j)};function q(N,$,O){O===null?N.matrix.copy($.matrixWorld):(N.matrix.copy(O.matrixWorld),N.matrix.invert(),N.matrix.multiply($.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy($.projectionMatrix),N.projectionMatrixInverse.copy($.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Wr*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(N){l=N,f!==null&&(f.fixedFoveation=N),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=N)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(w)},this.getCameraTexture=function(N){return g[N]};let Q=null;function W(N,$){if(u=$.getViewerPose(c||o),p=$,u!==null){let O=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let j=!1;O.length!==w.cameras.length&&(w.cameras.length=0,j=!0);for(let dt=0;dt<O.length;dt++){let St=O[dt],ot=null;if(d!==null)ot=d.getViewport(St);else{let F=h.getViewSubImage(f,St);ot=F.viewport,dt===0&&(t.setRenderTargetTextures(y,F.colorTexture,F.depthStencilTexture),t.setRenderTarget(y))}let B=C[dt];B===void 0&&(B=new Vn,B.layers.enable(dt),B.viewport=new tn,C[dt]=B),B.matrix.fromArray(St.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(St.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(ot.x,ot.y,ot.width,ot.height),dt===0&&(w.matrix.copy(B.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),j===!0&&w.cameras.push(B)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let dt=h.getDepthInformation(O[0]);dt&&dt.isValid&&dt.texture&&m.init(dt,s.renderState)}if(K&&K.includes("camera-access")&&b){t.state.unbindTexture(),h=n.getBinding();for(let dt=0;dt<O.length;dt++){let St=O[dt].camera;if(St){let ot=g[St];ot||(ot=new Zo,g[St]=ot);let B=h.getCameraImage(St);ot.sourceTexture=B}}}}for(let O=0;O<A.length;O++){let j=E[O],K=A[O];j!==null&&K!==void 0&&K.update(j,$,c||o)}Q&&Q(N,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),p=null}let tt=new Ep;tt.setAnimationLoop(W),this.setAnimationLoop=function(N){Q=N},this.dispose=function(){}}},Cv=new Le,Np=new Te;Np.set(-1,0,0,0,1,0,0,0,1);function Pv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Wu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,T,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Bn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Bn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),T=_.envMap,y=_.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Np),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Iv(i,t,e,n){let s={},r={};function o(_,T){let y=T.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,T){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let A=T.program;n.updateUBOMapping(_,A);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let T=i.createBuffer(),y=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(_){let T=s[_.id],y=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,x=y.length;E<x;E++){let S=y[E];if(Array.isArray(S))for(let R=0,v=S.length;R<v;R++)u(S[R],E,R,A);else u(S,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,T,y,A){if(f(_,T,y,A)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let R=0;R<x.length;R++){let v=x[R],P=b(v,!0);h(v,_.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function h(_,T,y){typeof _=="number"||typeof _=="boolean"?T[y]=_:_.isMatrix3?(T[y]=_.elements[0],T[y+1]=_.elements[1],T[y+2]=_.elements[2],T[y+3]=0,T[y+4]=_.elements[3],T[y+5]=_.elements[4],T[y+6]=_.elements[5],T[y+7]=0,T[y+8]=_.elements[6],T[y+9]=_.elements[7],T[y+10]=_.elements[8],T[y+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-y),y):_.toArray(T,y)}function f(_,T,y,A){let E=_.value,x=T+"_"+y;if(Array.isArray(E)){A[x]===void 0&&(A[x]=[]);let S=A[x],R=!1;for(let v=0;v<E.length;v++)d(E[v],S,v)===!0&&(R=!0);return R}return d(E,A,x)}function d(_,T,y){if(T[y]===void 0)return typeof _=="number"||typeof _=="boolean"?T[y]=_:ArrayBuffer.isView(_)?T[y]=_.slice():T[y]=_.clone(),!0;{let A=T[y];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return T[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(_){let T=_.uniforms,y=0,A=16;for(let x=0,S=T.length;x<S;x++){let R=Array.isArray(T[x])?T[x]:[T[x]];for(let v=0,P=R.length;v<P;v++){let C=R[v],w=Array.isArray(C.value)?C.value:[C.value],U=Array.isArray(T[x])||Array.isArray(C.value),Z=y;for(let Y=0,X=w.length;Y<X;Y++){let H=w[Y],q=b(H,U),Q=y%A,W=Q%q.boundary,tt=Q+W;y+=W,tt!==0&&A-tt<q.storage&&(y+=A-tt),Y===0&&(Z=y),y+=q.storage}let z=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new z((y-Z)/Float32Array.BYTES_PER_ELEMENT),C.__offset=Z}}let E=y%A;return E>0&&(y+=A-E),_.__size=y,_.__cache={},this}function b(_,T){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):be("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let T=_.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var Lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),es=null;function Dv(){return es===null&&(es=new ti(Lv,16,16,Bs,Bi),es.name="DFG_LUT",es.minFilter=dn,es.magFilter=dn,es.wrapS=Yi,es.wrapT=Yi,es.generateMipmaps=!1,es.needsUpdate=!0),es}var nh=class{constructor(t={}){let{canvas:e=Wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=li}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let b=d,m=new Set([_c,xc,gc]),g=new Set([li,Fi,co,hr,dc,pc]),_=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,x=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,P=!1,C=null,w=null,U=null,Z=null;this._outputColorSpace=me;let z=0,Y=0,X=null,H=-1,q=null,Q=new tn,W=new tn,tt=null,N=new re(0),$=0,O=e.width,j=e.height,K=1,ct=null,_t=null,dt=new tn(0,0,O,j),St=new tn(0,0,O,j),ot=!1,B=new Rs,F=new Bl,I=!1,G=!1,J=new Le,it=new nt,st=new tn,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function gt(){return X===null?K:1}let k=n;function jt(D,ft){return e.getContext(D,ft)}let Xt,Kt,Wt,ht,lt,wt,L,M,rt,Pt,pt,Lt,Dt,Et,Mt,qt,Gt,et,Ct,kt,Ht,$t,vt;try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),k===null){let ft="webgl2";if(k=jt(ft,D),k===null)throw jt(ft)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(D){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),ve("WebGLRenderer: "+D.message),D}function zt(){Xt=new Wy(k),Xt.init(),Ht=new Tv(k,Xt),Kt=new Dy(k,Xt,t,Ht),Wt=new Ev(k,Xt),Kt.reversedDepthBuffer&&f&&Wt.buffers.depth.setReversed(!0),w=k.createFramebuffer(),U=k.createFramebuffer(),Z=k.createFramebuffer(),ht=new Yy(k),lt=new hv,wt=new wv(k,Xt,Wt,lt,Kt,Ht,ht),L=new Vy(v),M=new qg(k),$t=new Iy(k,M),rt=new Xy(k,M,ht,$t),Pt=new $y(k,rt,M,$t,ht),et=new Zy(k,Kt,wt),Mt=new Ny(lt),pt=new cv(v,L,Xt,Kt,$t,Mt),Lt=new Pv(v,lt),Dt=new fv,Et=new _v(Xt),Gt=new Py(v,L,Wt,Pt,p,l),qt=new Mv(v,Pt,Kt),vt=new Iv(k,ht,Kt,Wt),Ct=new Ly(k,Xt,ht),kt=new qy(k,Xt,ht),ht.programs=pt.programs,v.capabilities=Kt,v.extensions=Xt,v.properties=lt,v.renderLists=Dt,v.shadowMap=qt,v.state=Wt,v.info=ht}b!==li&&(R=new Jy(b,e.width,e.height,a,s,r));let Ut=new rf(v,k);this.xr=Ut,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let D=Xt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Xt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(D){D===void 0||D===K||(K=D,this.setSize(O,j,!1))},this.getSize=function(D){return D.set(O,j)},this.setSize=function(D,ft,Nt=!0){if(Ut.isPresenting){be("WebGLRenderer: Can't change size while VR device is presenting.");return}O=D,j=ft,e.width=Math.floor(D*K),e.height=Math.floor(ft*K),Nt===!0&&(e.style.width=D+"px",e.style.height=ft+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,D,ft)},this.getDrawingBufferSize=function(D){return D.set(O*K,j*K).floor()},this.setDrawingBufferSize=function(D,ft,Nt){O=D,j=ft,K=Nt,e.width=Math.floor(D*Nt),e.height=Math.floor(ft*Nt),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,D,ft)},this.setEffects=function(D){if(b===li){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let ft=0;ft<D.length;ft++)if(D[ft].isOutputPass===!0){be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(Q)},this.getViewport=function(D){return D.copy(dt)},this.setViewport=function(D,ft,Nt,At){D.isVector4?dt.set(D.x,D.y,D.z,D.w):dt.set(D,ft,Nt,At),Wt.viewport(Q.copy(dt).multiplyScalar(gt()).round())},this.getScissor=function(D){return D.copy(St)},this.setScissor=function(D,ft,Nt,At){D.isVector4?St.set(D.x,D.y,D.z,D.w):St.set(D,ft,Nt,At),Wt.scissor(W.copy(St).multiplyScalar(gt()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(D){Wt.setScissorTest(ot=D)},this.setOpaqueSort=function(D){ct=D},this.setTransparentSort=function(D){_t=D},this.getClearColor=function(D){return D.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(D=!0,ft=!0,Nt=!0){let At=0;if(D){let Rt=!1;if(X!==null){let ee=X.texture.format;Rt=m.has(ee)}if(Rt){let ee=X.texture.type,le=g.has(ee),ne=Gt.getClearColor(),ie=Gt.getClearAlpha(),ge=ne.r,_e=ne.g,De=ne.b;le?(_[0]=ge,_[1]=_e,_[2]=De,_[3]=ie,k.clearBufferuiv(k.COLOR,0,_)):(T[0]=ge,T[1]=_e,T[2]=De,T[3]=ie,k.clearBufferiv(k.COLOR,0,T))}else At|=k.COLOR_BUFFER_BIT}ft&&(At|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Nt&&(At|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),At!==0&&k.clear(At)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),C=D},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),R!==null&&R.dispose(),Gt.dispose(),Dt.dispose(),Et.dispose(),wt.dispose(),lt.dispose(),L.dispose(),Pt.dispose(),rt.dispose(),$t.dispose(),vt.dispose(),pt.dispose(),Ut.dispose(),Ut.removeEventListener("sessionstart",mo),Ut.removeEventListener("sessionend",go),Vi.stop()};function Jt(D){D.preventDefault(),Ho("WebGLRenderer: Context Lost."),P=!0}function Yt(){Ho("WebGLRenderer: Context Restored."),P=!1;let D=ht.autoReset,ft=qt.enabled,Nt=qt.autoUpdate,At=qt.needsUpdate,Rt=qt.type;zt(),ht.autoReset=D,qt.enabled=ft,qt.autoUpdate=Nt,qt.needsUpdate=At,qt.type=Rt}function Bt(D){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function te(D){let ft=D.target;ft.removeEventListener("dispose",te),He(ft)}function He(D){sn(D),lt.remove(D)}function sn(D){let ft=lt.get(D).programs;ft!==void 0&&(ft.forEach(function(Nt){pt.releaseProgram(Nt)}),(D.isShaderMaterial||D.isNodeMaterial)&&pt.releaseShaderCache(D))}this.renderBufferDirect=function(D,ft,Nt,At,Rt,ee){ft===null&&(ft=mt);let le=Rt.isMesh&&Rt.matrixWorld.determinantAffine()<0,ne=Oa(D,ft,Nt,At,Rt);Wt.setMaterial(At,le);let ie=Nt.index,ge=1;if(At.wireframe===!0){if(ie=rt.getWireframeAttribute(Nt),ie===void 0)return;ge=2}let _e=Nt.drawRange,De=Nt.attributes.position,de=_e.start*ge,Ne=(_e.start+_e.count)*ge;ee!==null&&(de=Math.max(de,ee.start*ge),Ne=Math.min(Ne,(ee.start+ee.count)*ge)),ie!==null?(de=Math.max(de,0),Ne=Math.min(Ne,ie.count)):De!=null&&(de=Math.max(de,0),Ne=Math.min(Ne,De.count));let hn=Ne-de;if(hn<0||hn===1/0)return;$t.setup(Rt,At,ne,Nt,ie);let en,Qe=Ct;if(ie!==null&&(en=M.get(ie),Qe=kt,Qe.setIndex(en)),Rt.isMesh)At.wireframe===!0?(Wt.setLineWidth(At.wireframeLinewidth*gt()),Qe.setMode(k.LINES)):Qe.setMode(k.TRIANGLES);else if(Rt.isLine){let yn=At.linewidth;yn===void 0&&(yn=1),Wt.setLineWidth(yn*gt()),Rt.isLineSegments?Qe.setMode(k.LINES):Rt.isLineLoop?Qe.setMode(k.LINE_LOOP):Qe.setMode(k.LINE_STRIP)}else Rt.isPoints?Qe.setMode(k.POINTS):Rt.isSprite&&Qe.setMode(k.TRIANGLES);if(Rt.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))Qe.renderMultiDraw(Rt._multiDrawStarts,Rt._multiDrawCounts,Rt._multiDrawCount);else{let yn=Rt._multiDrawStarts,he=Rt._multiDrawCounts,vn=Rt._multiDrawCount,Ve=ie?M.get(ie).bytesPerElement:1,Wi=lt.get(At).currentProgram.getUniforms();for(let wn=0;wn<vn;wn++)Wi.setValue(k,"_gl_DrawID",wn),Qe.render(yn[wn]/Ve,he[wn])}else if(Rt.isInstancedMesh)Qe.renderInstances(de,hn,Rt.count);else if(Nt.isInstancedBufferGeometry){let yn=Nt._maxInstanceCount!==void 0?Nt._maxInstanceCount:1/0,he=Math.min(Nt.instanceCount,yn);Qe.renderInstances(de,hn,he)}else Qe.render(de,hn)};function jn(D,ft,Nt,At){C!==null&&D.isNodeMaterial&&C.setObject(At,D),I===!0&&Mt.setState(D,Nt,!1),D.transparent===!0&&D.side===we&&D.forceSinglePass===!1?(D.side=Bn,D.needsUpdate=!0,rs(D,ft,At),D.side=Os,D.needsUpdate=!0,rs(D,ft,At),D.side=we):rs(D,ft,At)}this.compile=function(D,ft,Nt=null){Nt===null&&(Nt=D),C!==null&&C.renderStart(D,ft,Nt),E=Et.get(Nt),E.init(ft),S.push(E),Nt.traverseVisible(function(Rt){Rt.isLight&&Rt.layers.test(ft.layers)&&(E.pushLight(Rt),Rt.castShadow&&E.pushShadow(Rt))}),D!==Nt&&D.traverseVisible(function(Rt){Rt.isLight&&Rt.layers.test(ft.layers)&&(E.pushLight(Rt),Rt.castShadow&&E.pushShadow(Rt))}),E.setupLights(),C!==null&&C.updateLights(E.state.lightsArray),G=this.localClippingEnabled,I=Mt.init(this.clippingPlanes,G),I===!0&&Mt.setGlobalState(this.clippingPlanes,ft),C!==null&&qt.render(E.state.shadowsArray,Nt,ft);let At=new Set;return D.traverse(function(Rt){if(!(Rt.isMesh||Rt.isPoints||Rt.isLine||Rt.isSprite))return;let ee=Rt.material;if(ee)if(Array.isArray(ee))for(let le=0;le<ee.length;le++){let ne=ee[le];jn(ne,Nt,ft,Rt),At.add(ne)}else jn(ee,Nt,ft,Rt),At.add(ee)}),E=S.pop(),C!==null&&C.renderEnd(),At},this.compileAsync=function(D,ft,Nt=null){let At=this.compile(D,ft,Nt);return new Promise(Rt=>{function ee(){if(At.forEach(function(le){let ie=lt.get(le).currentProgram;(ie===void 0||ie.isReady())&&At.delete(le)}),At.size===0){Rt(D);return}setTimeout(ee,10)}Xt.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Ys=null;function Da(D){Ys&&Ys(D)}function mo(){Vi.stop()}function go(){Vi.start()}let Vi=new Ep;Vi.setAnimationLoop(Da),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(D){Ys=D,Ut.setAnimationLoop(D),D===null?Vi.stop():Vi.start()},Ut.addEventListener("sessionstart",mo),Ut.addEventListener("sessionend",go),this.render=function(D,ft){if(ft!==void 0&&ft.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;C!==null&&C.renderStart(D,ft);let Nt=Ut.enabled===!0&&Ut.isPresenting===!0,At=R!==null&&(X===null||Nt)&&R.begin(v,X);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ft.parent===null&&ft.matrixWorldAutoUpdate===!0&&ft.updateMatrixWorld(),Ut.enabled===!0&&Ut.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Ut.cameraAutoUpdate===!0&&Ut.updateCamera(ft),ft=Ut.getCamera()),D.isScene===!0&&D.onBeforeRender(v,D,ft,X),E=Et.get(D,S.length),E.init(ft),E.state.textureUnits=wt.getTextureUnits(),S.push(E),J.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),ft.isArrayCamera?F.setFromArrayCamera(ft):B.setFromProjectionMatrix(J,bi,ft.reversedDepth),G=this.localClippingEnabled,I=Mt.init(this.clippingPlanes,G),A=Dt.get(D,x.length),A.init(),x.push(A),this.info.render.frame++,Ut.enabled===!0&&Ut.isPresenting===!0){let le=v.xr.getDepthSensingMesh();le!==null&&Zs(le,ft,-1/0,v.sortObjects)}Zs(D,ft,0,v.sortObjects),A.finish(),C!==null&&C.updateLights(E.state.lightsArray),v.sortObjects===!0&&A.sort(ct,_t),It=Ut.enabled===!1||Ut.isPresenting===!1||Ut.hasDepthSensing()===!1,It&&Gt.addToRenderList(A,D),this.info.autoReset===!0&&this.info.reset(),I===!0&&Mt.beginShadows();let Rt=E.state.shadowsArray;if(qt.render(Rt,D,ft),I===!0&&Mt.endShadows(),(At&&R.hasRenderPass())===!1){let le=A.opaque,ne=A.transmissive;if(E.setupLights(),ft.isArrayCamera){let ie=ft.cameras;if(ne.length>0)for(let ge=0,_e=ie.length;ge<_e;ge++){let De=ie[ge];_o(le,ne,D,De)}It&&Gt.render(D);for(let ge=0,_e=ie.length;ge<_e;ge++){let De=ie[ge];xo(A,D,De,De.viewport)}}else ne.length>0&&_o(le,ne,D,ft),It&&Gt.render(D),xo(A,D,ft)}X!==null&&Y===0&&(wt.updateMultisampleRenderTarget(X),wt.updateRenderTargetMipmap(X)),At&&R.end(v),D.isScene===!0&&D.onAfterRender(v,D,ft),$t.resetDefaultState(),H=-1,q=null,S.pop(),S.length>0?(E=S[S.length-1],wt.setTextureUnits(E.state.textureUnits),I===!0&&Mt.setGlobalState(v.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,C!==null&&C.renderEnd()};function Zs(D,ft,Nt,At){if(D.visible===!1)return;if(D.layers.test(ft.layers)){if(D.isGroup)Nt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(ft);else if(D.isLight)E.pushLight(D),D.castShadow&&E.pushShadow(D);else if(D.isSprite){let le=ft.isArrayCamera?F:B;if(!D.frustumCulled||D.intersectsFrustum(le)){At&&st.setFromMatrixPosition(D.matrixWorld).applyMatrix4(J);let ne=Pt.update(D),ie=D.material;ie.visible&&A.push(D,ne,ie,Nt,st.z,null,ft)}}else if(D.isMesh||D.isLine||D.isPoints){let le=ft.isArrayCamera?F:B;if(!D.frustumCulled||D.intersectsFrustum(le)){let ne=Pt.update(D),ie=D.material;if(At&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),st.copy(D.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),st.copy(ne.boundingSphere.center)),st.applyMatrix4(D.matrixWorld).applyMatrix4(J)),Array.isArray(ie)){let ge=ne.groups;for(let _e=0,De=ge.length;_e<De;_e++){let de=ge[_e],Ne=ie[de.materialIndex];Ne&&Ne.visible&&A.push(D,ne,Ne,Nt,st.z,de,ft)}}else ie.visible&&A.push(D,ne,ie,Nt,st.z,null,ft)}}}let ee=D.children;for(let le=0,ne=ee.length;le<ne;le++)Zs(ee[le],ft,Nt,At)}function xo(D,ft,Nt,At){let{opaque:Rt,transmissive:ee,transparent:le}=D;E.setupLightsView(Nt),I===!0&&Mt.setGlobalState(v.clippingPlanes,Nt),At&&Wt.viewport(Q.copy(At)),Rt.length>0&&$s(Rt,ft,Nt),ee.length>0&&$s(ee,ft,Nt),le.length>0&&$s(le,ft,Nt),Wt.buffers.depth.setTest(!0),Wt.buffers.depth.setMask(!0),Wt.buffers.color.setMask(!0),Wt.setPolygonOffset(!1)}function _o(D,ft,Nt,At){if((Nt.isScene===!0?Nt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[At.id]===void 0){let de=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[At.id]=new mi(1,1,{generateMipmaps:!0,type:de?Bi:li,minFilter:cr,samples:Math.max(4,Kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Be.workingColorSpace})}let ee=E.state.transmissionRenderTarget[At.id],le=At.viewport||Q;ee.setSize(le.z*v.transmissionResolutionScale,le.w*v.transmissionResolutionScale);let ne=v.getRenderTarget(),ie=v.getActiveCubeFace(),ge=v.getActiveMipmapLevel();v.setRenderTarget(ee),v.getClearColor(N),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),It&&Gt.render(Nt);let _e=v.toneMapping;v.toneMapping=Qi;let De=At.viewport;if(At.viewport!==void 0&&(At.viewport=void 0),E.setupLightsView(At),I===!0&&Mt.setGlobalState(v.clippingPlanes,At),$s(D,Nt,At),wt.updateMultisampleRenderTarget(ee),wt.updateRenderTargetMipmap(ee),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let Ne=0,hn=ft.length;Ne<hn;Ne++){let en=ft[Ne],{object:Qe,geometry:yn,material:he,group:vn}=en;if(he.side===we&&Qe.layers.test(At.layers)){let Ve=he.side;he.side=Bn,he.needsUpdate=!0,yo(Qe,Nt,At,yn,he,vn),he.side=Ve,he.needsUpdate=!0,de=!0}}de===!0&&(wt.updateMultisampleRenderTarget(ee),wt.updateRenderTargetMipmap(ee))}v.setRenderTarget(ne,ie,ge),v.setClearColor(N,$),De!==void 0&&(At.viewport=De),v.toneMapping=_e}function $s(D,ft,Nt){let At=ft.isScene===!0?ft.overrideMaterial:null;for(let Rt=0,ee=D.length;Rt<ee;Rt++){let le=D[Rt],{object:ne,geometry:ie,group:ge}=le,_e=le.material;_e.allowOverride===!0&&At!==null&&(_e=At),ne.layers.test(Nt.layers)&&yo(ne,ft,Nt,ie,_e,ge)}}function yo(D,ft,Nt,At,Rt,ee){C!==null&&Rt.isNodeMaterial&&C.setObject(D,Rt),D.onBeforeRender(v,ft,Nt,At,Rt,ee),D.modelViewMatrix.multiplyMatrices(Nt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Rt.onBeforeRender(v,ft,Nt,At,D,ee),Rt.transparent===!0&&Rt.side===we&&Rt.forceSinglePass===!1?(Rt.side=Bn,Rt.needsUpdate=!0,v.renderBufferDirect(Nt,ft,At,Rt,D,ee),Rt.side=Os,Rt.needsUpdate=!0,v.renderBufferDirect(Nt,ft,At,Rt,D,ee),Rt.side=we):v.renderBufferDirect(Nt,ft,At,Rt,D,ee),D.onAfterRender(v,ft,Nt,At,Rt,ee)}function Na(D){let ft=0;for(let Nt of D)Nt.texture!==null&&ft++;return ft}function rs(D,ft,Nt){ft.isScene!==!0&&(ft=mt);let At=lt.get(D),Rt=E.state.lights,ee=E.state.shadowsArray,le=Rt.state.version,ne=pt.getParameters(D,Rt.state,ee,ft,Nt,E.state.lightProbeGridArray),ie=pt.getProgramCacheKey(ne),ge=At.programs;At.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?ft.environment:null,At.fog=ft.fog;let _e=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;At.envMap=L.get(D.envMap||At.environment,_e),At.envMapRotation=At.environment!==null&&D.envMap===null?ft.environmentRotation:D.envMapRotation,ge===void 0&&(D.addEventListener("dispose",te),ge=new Map,At.programs=ge,At.programVariants=new Map);let De=ge.get(ie);if(De!==void 0){if(At.currentProgram===De&&At.lightsStateVersion===le)return Ua(D,ne),De}else ne.uniforms=pt.getUniforms(D),C!==null&&D.isNodeMaterial&&C.build(D,Nt,ne),D.onBeforeCompile(ne,v),De=pt.acquireProgram(ne,ie),ge.set(ie,De),At.uniforms=ne.uniforms;let de=At.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(de.clippingPlanes=Mt.uniform),Ua(D,ne),At.needsLights=Fa(D),At.lightsStateVersion=le,At.needsLights&&(de.ambientLightColor.value=Rt.state.ambient,de.sunLights.value=Rt.state.sun,de.sunLightShadows.value=Rt.state.sunShadow,de.directionalLights.value=Rt.state.directional,de.directionalLightShadows.value=Rt.state.directionalShadow,de.spotLights.value=Rt.state.spot,de.spotLightShadows.value=Rt.state.spotShadow,de.rectAreaLights.value=Rt.state.rectArea,de.ltc_1.value=Rt.state.rectAreaLTC1,de.ltc_2.value=Rt.state.rectAreaLTC2,de.pointLights.value=Rt.state.point,de.pointLightShadows.value=Rt.state.pointShadow,de.hemisphereLights.value=Rt.state.hemi,de.sunShadowMatrix.value=Rt.state.sunShadowMatrix,de.sunShadowCascade.value=Rt.state.sunShadowCascade,de.directionalShadowMatrix.value=Rt.state.directionalShadowMatrix,de.spotLightMatrix.value=Rt.state.spotLightMatrix,de.spotLightMap.value=Rt.state.spotLightMap,de.pointShadowMatrix.value=Rt.state.pointShadowMatrix),At.numLightProbeGrids=Na(E.state.lightProbeGridArray),At.currentProgram=De,At.uniformsList=null,De}function Ah(D,ft,Nt,At,Rt){let ee=lt.get(D),le=ee.currentProgram.id+","+At+","+Rt,ne=ee.programVariants.get(le);return ne===void 0?(ne=rs(D,ft,Nt),ee.programVariants.set(le,ne)):(ee.currentProgram=ne,ee.uniformsList=null,ee.outputColorSpace=At,ee.toneMapping=Rt),ne}function vo(D){if(D.uniformsList===null){let ft=D.currentProgram.getUniforms();D.uniformsList=ho.seqWithValue(ft.seq,D.uniforms)}return D.uniformsList}function Ua(D,ft){let Nt=lt.get(D);Nt.outputColorSpace=ft.outputColorSpace,Nt.batching=ft.batching,Nt.batchingColor=ft.batchingColor,Nt.instancing=ft.instancing,Nt.instancingColor=ft.instancingColor,Nt.instancingMorph=ft.instancingMorph,Nt.skinning=ft.skinning,Nt.morphTargets=ft.morphTargets,Nt.morphNormals=ft.morphNormals,Nt.morphColors=ft.morphColors,Nt.morphTargetsCount=ft.morphTargetsCount,Nt.numClippingPlanes=ft.numClippingPlanes,Nt.numIntersection=ft.numClipIntersection,Nt.vertexAlphas=ft.vertexAlphas,Nt.vertexTangents=ft.vertexTangents,Nt.toneMapping=ft.toneMapping}function Oa(D,ft,Nt,At,Rt){ft.isScene!==!0&&(ft=mt),wt.resetTextureUnits();let ee=ft.fog,le=At.isMeshStandardMaterial||At.isMeshLambertMaterial||At.isMeshPhongMaterial?ft.environment:null,ne=X===null?v.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Be.workingColorSpace,ie=At.isMeshStandardMaterial||At.isMeshLambertMaterial&&!At.envMap||At.isMeshPhongMaterial&&!At.envMap,ge=L.get(At.envMap||le,ie),_e=At.vertexColors===!0&&!!Nt.attributes.color&&Nt.attributes.color.itemSize===4,De=!!Nt.attributes.tangent&&(!!At.normalMap||At.anisotropy>0),de=!!Nt.morphAttributes.position,Ne=!!Nt.morphAttributes.normal,hn=!!Nt.morphAttributes.color,en=Qi;At.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(en=v.toneMapping);let Qe=Nt.morphAttributes.position||Nt.morphAttributes.normal||Nt.morphAttributes.color,yn=Qe!==void 0?Qe.length:0,he=lt.get(At),vn=E.state.lights;if(I===!0&&(G===!0||D!==q)){let ut=D===q&&At.id===H;Mt.setState(At,D,ut)}let Ve=!1,Wi=!1;At.version===he.__version?he.needsLights&&he.lightsStateVersion!==vn.state.version||Rt.isBatchedMesh&&he.batching===!1||!Rt.isBatchedMesh&&he.batching===!0||Rt.isBatchedMesh&&he.batchingColor===!0&&Rt._colorsTexture===null||Rt.isBatchedMesh&&he.batchingColor===!1&&Rt._colorsTexture!==null||Rt.isInstancedMesh&&he.instancing===!1||!Rt.isInstancedMesh&&he.instancing===!0||Rt.isSkinnedMesh&&he.skinning===!1||!Rt.isSkinnedMesh&&he.skinning===!0||Rt.isInstancedMesh&&he.instancingColor===!0&&Rt.instanceColor===null||Rt.isInstancedMesh&&he.instancingColor===!1&&Rt.instanceColor!==null||Rt.isInstancedMesh&&he.instancingMorph===!0&&Rt.morphTexture===null||Rt.isInstancedMesh&&he.instancingMorph===!1&&Rt.morphTexture!==null||he.envMap!==ge||At.fog===!0&&he.fog!==ee||he.numClippingPlanes!==void 0&&(he.numClippingPlanes!==Mt.numPlanes||he.numIntersection!==Mt.numIntersection)||he.vertexAlphas!==_e||he.vertexTangents!==De||he.morphTargets!==de||he.morphNormals!==Ne||he.morphColors!==hn||he.morphTargetsCount!==yn||he.numLightProbeGrids!==Na(E.state.lightProbeGridArray)?Ve=!0:(he.outputColorSpace!==ne||he.toneMapping!==en)&&(Wi=!0):(Ve=!0,he.__version=At.version);let wn=he.currentProgram;(Ve===!0||Wi===!0)&&(wn=Wi===!0?Ah(At,ft,Rt,ne,en):rs(At,ft,Rt),C&&At.isNodeMaterial&&C.onUpdateProgram(At,wn,he));let os=!1,Ai=!1,V=!1,at=wn.getUniforms(),xt=he.uniforms;if(Wt.useProgram(wn.program)&&(os=!0,Ai=!0,V=!0),At.id!==H&&(H=At.id,Ai=!0),os||q!==D){Wt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),at.setValue(k,"projectionMatrix",D.projectionMatrix),at.setValue(k,"viewMatrix",D.matrixWorldInverse);let yt=at.map.cameraPosition;yt!==void 0&&yt.setValue(k,it.setFromMatrixPosition(D.matrixWorld)),Kt.logarithmicDepthBuffer&&at.setValue(k,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(At.isMeshPhongMaterial||At.isMeshToonMaterial||At.isMeshLambertMaterial||At.isMeshBasicMaterial||At.isMeshStandardMaterial||At.isShaderMaterial)&&at.setValue(k,"isOrthographic",D.isOrthographicCamera===!0),q!==D&&(q=D,Ai=!0,V=!0)}if(he.needsLights&&(vn.state.sunShadowMap.length>0&&at.setValue(k,"sunShadowMap",vn.state.sunShadowMap,wt),vn.state.directionalShadowMap.length>0&&at.setValue(k,"directionalShadowMap",vn.state.directionalShadowMap,wt),vn.state.spotShadowMap.length>0&&at.setValue(k,"spotShadowMap",vn.state.spotShadowMap,wt),vn.state.pointShadowMap.length>0&&at.setValue(k,"pointShadowMap",vn.state.pointShadowMap,wt)),Rt.isSkinnedMesh){at.setOptional(k,Rt,"bindMatrix"),at.setOptional(k,Rt,"bindMatrixInverse");let ut=Rt.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),at.setValue(k,"boneTexture",ut.boneTexture,wt))}Rt.isBatchedMesh&&(at.setOptional(k,Rt,"batchingTexture"),at.setValue(k,"batchingTexture",Rt._matricesTexture,wt),at.setOptional(k,Rt,"batchingIdTexture"),at.setValue(k,"batchingIdTexture",Rt._indirectTexture,wt),at.setOptional(k,Rt,"batchingColorTexture"),Rt._colorsTexture!==null&&at.setValue(k,"batchingColorTexture",Rt._colorsTexture,wt));let bt=Nt.morphAttributes;if((bt.position!==void 0||bt.normal!==void 0||bt.color!==void 0)&&et.update(Rt,Nt,wn),(Ai||he.receiveShadow!==Rt.receiveShadow)&&(he.receiveShadow=Rt.receiveShadow,at.setValue(k,"receiveShadow",Rt.receiveShadow)),(At.isMeshStandardMaterial||At.isMeshLambertMaterial||At.isMeshPhongMaterial)&&At.envMap===null&&ft.environment!==null&&(xt.envMapIntensity.value=ft.environmentIntensity),xt.dfgLUT!==void 0&&(xt.dfgLUT.value=Dv()),Ai){if(at.setValue(k,"toneMappingExposure",v.toneMappingExposure),he.needsLights&&gn(xt,V),ee&&At.fog===!0&&Lt.refreshFogUniforms(xt,ee),Lt.refreshMaterialUniforms(xt,At,K,j,E.state.transmissionRenderTarget[D.id]),he.needsLights&&he.numLightProbeGrids>0){let ut=y,yt=0;for(let Ot of E.state.lightProbeGridArray)Ot.texture!==null&&(ut.textures[yt]=Ot.texture,ut.min[yt]=Ot.boundingBox.min,ut.max[yt]=Ot.boundingBox.max,ut.resolution[yt]=Ot.resolution,ut.intensity[yt]=Ot.intensity,yt++);for(let Ot in ut)ut[Ot].length=yt;xt.probesSH.value=ut.textures,xt.probesMin.value=ut.min,xt.probesMax.value=ut.max,xt.probesResolution.value=ut.resolution,xt.probesIntensity.value=ut.intensity}ho.upload(k,vo(he),xt,wt)}if(At.isShaderMaterial&&At.uniformsNeedUpdate===!0&&(ho.upload(k,vo(he),xt,wt),At.uniformsNeedUpdate=!1),At.isSpriteMaterial&&at.setValue(k,"center",Rt.center),at.setValue(k,"modelViewMatrix",Rt.modelViewMatrix),at.setValue(k,"normalMatrix",Rt.normalMatrix),at.setValue(k,"modelMatrix",Rt.matrixWorld),At.uniformsGroups!==void 0){let ut=At.uniformsGroups;for(let yt=0,Ot=ut.length;yt<Ot;yt++){let Tt=ut[yt];vt.update(Tt,wn),vt.bind(Tt,wn)}}return wn}function gn(D,ft){D.ambientLightColor.needsUpdate=ft,D.sunLights.needsUpdate=ft,D.sunLightShadows.needsUpdate=ft,D.directionalLights.needsUpdate=ft,D.directionalLightShadows.needsUpdate=ft,D.pointLights.needsUpdate=ft,D.pointLightShadows.needsUpdate=ft,D.spotLights.needsUpdate=ft,D.spotLightShadows.needsUpdate=ft,D.rectAreaLights.needsUpdate=ft,D.hemisphereLights.needsUpdate=ft}function Fa(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(D,ft,Nt){let At=lt.get(D);At.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,At.__autoAllocateDepthBuffer===!1&&(At.__useRenderToTexture=!1),lt.get(D.texture).__webglTexture=ft,lt.get(D.depthTexture).__webglTexture=At.__autoAllocateDepthBuffer?void 0:Nt,At.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,ft){let Nt=lt.get(D);Nt.__webglFramebuffer=ft,Nt.__useDefaultFramebuffer=ft===void 0},this.setRenderTarget=function(D,ft=0,Nt=0){X=D,z=ft,Y=Nt;let At=null,Rt=!1,ee=!1;if(D){let ne=lt.get(D);if(ne.__useDefaultFramebuffer!==void 0){Wt.bindFramebuffer(k.FRAMEBUFFER,ne.__webglFramebuffer),Q.copy(D.viewport),W.copy(D.scissor),tt=D.scissorTest,Wt.viewport(Q),Wt.scissor(W),Wt.setScissorTest(tt),H=-1;return}else if(ne.__webglFramebuffer===void 0)wt.setupRenderTarget(D);else if(ne.__hasExternalTextures)wt.rebindTextures(D,lt.get(D.texture).__webglTexture,lt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let _e=D.depthTexture;if(ne.__boundDepthTexture!==_e){if(_e!==null&&lt.has(_e)&&(D.width!==_e.image.width||D.height!==_e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");wt.setupDepthRenderbuffer(D)}}let ie=D.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(ee=!0);let ge=lt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ge[ft])?At=ge[ft][Nt]:At=ge[ft],Rt=!0):D.samples>0&&wt.useMultisampledRTT(D)===!1?At=lt.get(D).__webglMultisampledFramebuffer:Array.isArray(ge)?At=ge[Nt]:At=ge,Q.copy(D.viewport),W.copy(D.scissor),tt=D.scissorTest}else Q.copy(dt).multiplyScalar(K).round(),W.copy(St).multiplyScalar(K).round(),tt=ot;if(Nt!==0&&(At=w),Wt.bindFramebuffer(k.FRAMEBUFFER,At)&&Wt.drawBuffers(D,At),Wt.viewport(Q),Wt.scissor(W),Wt.setScissorTest(tt),Rt){let ne=lt.get(D.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ne.__webglTexture,Nt)}else if(ee){let ne=ft;for(let ie=0;ie<D.textures.length;ie++){let ge=lt.get(D.textures[ie]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+ie,ge.__webglTexture,Nt,ne)}}else if(D!==null&&Nt!==0){let ne=lt.get(D.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ne.__webglTexture,Nt)}H=-1};function Ba(D){let ft=lt.get(D);return(ft.__readFormat!==D.format||ft.__readType!==D.type)&&(ft.__readFormat=D.format,ft.__readType=D.type,ft.__formatReadable=Kt.textureFormatReadable(D.format),ft.__typeReadable=Kt.textureTypeReadable(D.type)),ft}this.readRenderTargetPixels=function(D,ft,Nt,At,Rt,ee,le,ne=0){if(!(D&&D.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ie=lt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&le!==void 0&&(ie=ie[le]),Array.isArray(ie)&&(ie=ie[0]),ie){let ge=Wt.getBoundFramebuffer(k.READ_FRAMEBUFFER);Wt.bindFramebuffer(k.READ_FRAMEBUFFER,ie);try{let _e=D.textures[ne],De=_e.format,de=_e.type;D.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ne);let Ne=Ba(_e);if(Ne.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ft>=0&&ft<=D.width-At&&Nt>=0&&Nt<=D.height-Rt&&k.readPixels(ft,Nt,At,Rt,Ht.convert(De),Ht.convert(de),ee)}finally{Wt.bindFramebuffer(k.READ_FRAMEBUFFER,ge)}}},this.readRenderTargetPixelsAsync=async function(D,ft,Nt,At,Rt,ee,le,ne=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ie=lt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&le!==void 0&&(ie=ie[le]),Array.isArray(ie)&&(ie=ie[0]),ie)if(ft>=0&&ft<=D.width-At&&Nt>=0&&Nt<=D.height-Rt){let ge=Wt.getBoundFramebuffer(k.READ_FRAMEBUFFER);Wt.bindFramebuffer(k.READ_FRAMEBUFFER,ie);let _e=D.textures[ne],De=_e.format,de=_e.type;D.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ne);let Ne=Ba(_e);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hn=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,hn),k.bufferData(k.PIXEL_PACK_BUFFER,ee.byteLength,k.STREAM_READ),k.readPixels(ft,Nt,At,Rt,Ht.convert(De),Ht.convert(de),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Wt.bindFramebuffer(k.READ_FRAMEBUFFER,ge);let en=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await qd(k,en,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,hn),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ee),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(hn),k.deleteSync(en),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,ft=null,Nt=0){let At=Math.pow(2,-Nt),Rt=Math.floor(D.image.width*At),ee=Math.floor(D.image.height*At),le=ft!==null?ft.x:0,ne=ft!==null?ft.y:0;wt.setTexture2D(D,0),Wt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Nt,0,0,le,ne,Rt,ee),Wt.unbindTexture()},this.copyTextureToTexture=function(D,ft,Nt=null,At=null,Rt=0,ee=0){let le,ne,ie,ge,_e,De,de,Ne,hn,en=D.isCompressedTexture?D.mipmaps[ee]:D.image;if(Nt!==null)le=Nt.max.x-Nt.min.x,ne=Nt.max.y-Nt.min.y,ie=Nt.isBox3?Nt.max.z-Nt.min.z:1,ge=Nt.min.x,_e=Nt.min.y,De=Nt.isBox3?Nt.min.z:0;else{let at=Math.pow(2,-Rt);le=Math.floor(D.width*at),ne=Math.floor(D.height*at),D.isDataArrayTexture?ie=en.depth:D.isData3DTexture?ie=Math.floor(en.depth*at):ie=1,ge=0,_e=0,De=0}At!==null?(de=At.x,Ne=At.y,hn=At.z):(de=0,Ne=0,hn=0);let Qe=Ht.convert(ft.format),yn=Ht.convert(ft.type),he;ft.isData3DTexture?(wt.setTexture3D(ft,0),he=k.TEXTURE_3D):ft.isDataArrayTexture||ft.isCompressedArrayTexture?(wt.setTexture2DArray(ft,0),he=k.TEXTURE_2D_ARRAY):(wt.setTexture2D(ft,0),he=k.TEXTURE_2D),Wt.activeTexture(k.TEXTURE0),Wt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,ft.flipY),Wt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ft.premultiplyAlpha),Wt.pixelStorei(k.UNPACK_ALIGNMENT,ft.unpackAlignment);let vn=Wt.getParameter(k.UNPACK_ROW_LENGTH),Ve=Wt.getParameter(k.UNPACK_IMAGE_HEIGHT),Wi=Wt.getParameter(k.UNPACK_SKIP_PIXELS),wn=Wt.getParameter(k.UNPACK_SKIP_ROWS),os=Wt.getParameter(k.UNPACK_SKIP_IMAGES);Wt.pixelStorei(k.UNPACK_ROW_LENGTH,en.width),Wt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,en.height),Wt.pixelStorei(k.UNPACK_SKIP_PIXELS,ge),Wt.pixelStorei(k.UNPACK_SKIP_ROWS,_e),Wt.pixelStorei(k.UNPACK_SKIP_IMAGES,De);let Ai=D.isDataArrayTexture||D.isData3DTexture,V=ft.isDataArrayTexture||ft.isData3DTexture;if(D.isDepthTexture){let at=lt.get(D),xt=lt.get(ft),bt=lt.get(at.__renderTarget),ut=lt.get(xt.__renderTarget);Wt.bindFramebuffer(k.READ_FRAMEBUFFER,bt.__webglFramebuffer),Wt.bindFramebuffer(k.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let yt=0;yt<ie;yt++)Ai&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,lt.get(D).__webglTexture,Rt,De+yt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,lt.get(ft).__webglTexture,ee,hn+yt)),k.blitFramebuffer(ge,_e,ge+le,_e+ne,de,Ne,de+le,Ne+ne,k.DEPTH_BUFFER_BIT,k.NEAREST);Wt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Wt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Rt!==0||D.isRenderTargetTexture||lt.has(D)){let at=lt.get(D),xt=lt.get(ft);Wt.bindFramebuffer(k.READ_FRAMEBUFFER,U),Wt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Z);for(let bt=0;bt<ie;bt++)Ai?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,at.__webglTexture,Rt,De+bt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,at.__webglTexture,Rt),V?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,xt.__webglTexture,ee,hn+bt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,xt.__webglTexture,ee),Rt!==0?k.blitFramebuffer(ge,_e,ge+le,_e+ne,de,Ne,de+le,Ne+ne,k.COLOR_BUFFER_BIT,k.NEAREST):V?k.copyTexSubImage3D(he,ee,de,Ne,hn+bt,ge,_e,le,ne):k.copyTexSubImage2D(he,ee,de,Ne,ge,_e,le,ne);Wt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Wt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else V?D.isDataTexture||D.isData3DTexture?k.texSubImage3D(he,ee,de,Ne,hn,le,ne,ie,Qe,yn,en.data):ft.isCompressedArrayTexture?k.compressedTexSubImage3D(he,ee,de,Ne,hn,en.width,en.height,ie,Qe,en.data):k.texSubImage3D(he,ee,de,Ne,hn,le,ne,ie,Qe,yn,en):D.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ee,de,Ne,le,ne,Qe,yn,en.data):D.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ee,de,Ne,en.width,en.height,Qe,en.data):k.texSubImage2D(k.TEXTURE_2D,ee,de,Ne,le,ne,Qe,yn,en);Wt.pixelStorei(k.UNPACK_ROW_LENGTH,vn),Wt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ve),Wt.pixelStorei(k.UNPACK_SKIP_PIXELS,Wi),Wt.pixelStorei(k.UNPACK_SKIP_ROWS,wn),Wt.pixelStorei(k.UNPACK_SKIP_IMAGES,os),ee===0&&ft.generateMipmaps===!0&&ft.mipmapsAutoUpdate===!0&&k.generateMipmap(he),Wt.unbindTexture()},this.initRenderTarget=function(D){lt.get(D).__webglFramebuffer===void 0&&wt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?wt.setTextureCube(D,0):D.isData3DTexture?wt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?wt.setTexture2DArray(D,0):wt.setTexture2D(D,0),Wt.unbindTexture()},this.resetState=function(){z=0,Y=0,X=null,Wt.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}};var Up={type:"change"},af={type:"start"},Fp={type:"end"},rh=new ds,Op=new Kn,Nv=Math.cos(70*Sn.DEG2RAD),In=new nt,ci=2*Math.PI,Ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},of=1e-6,oh=class extends fa{constructor(t,e=null){super(t,e),this.state=Ze.NONE,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ns.ROTATE,MIDDLE:Ns.DOLLY,RIGHT:Ns.PAN},this.touches={ONE:Us.ROTATE,TWO:Us.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new Qn,this._lastTargetPosition=new nt,this._quat=new Qn().setFromUnitVectors(t.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ds,this._sphericalDelta=new Ds,this._scale=1,this._panOffset=new nt,this._rotateStart=new Ft,this._rotateEnd=new Ft,this._rotateDelta=new Ft,this._panStart=new Ft,this._panEnd=new Ft,this._panDelta=new Ft,this._dollyStart=new Ft,this._dollyEnd=new Ft,this._dollyDelta=new Ft,this._dollyDirection=new nt,this._mouse=new Ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ov.bind(this),this._onPointerDown=Uv.bind(this),this._onPointerUp=Fv.bind(this),this._onContextMenu=Wv.bind(this),this._onMouseWheel=kv.bind(this),this._onKeyDown=Hv.bind(this),this._onTouchStart=Gv.bind(this),this._onTouchMove=Vv.bind(this),this._onMouseDown=Bv.bind(this),this._onMouseMove=zv.bind(this),this._interceptControlDown=Xv.bind(this),this._interceptControlUp=qv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ze.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Up),this.update(),this.state=Ze.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;In.copy(e).sub(this.target),In.applyQuaternion(this._quat),this._spherical.setFromVector3(In),this.autoRotate&&this.state===Ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ci:n>Math.PI&&(n-=ci),s<-Math.PI?s+=ci:s>Math.PI&&(s-=ci),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(In.setFromSpherical(this._spherical),In.applyQuaternion(this._quatInverse),e.copy(this.target).add(In),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=In.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new nt(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new nt(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=In.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(rh.origin.copy(this.object.position),rh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(rh.direction))<Nv?this.object.lookAt(this.target):(Op.setFromNormalAndCoplanarPoint(this.object.up,this.target),rh.intersectPlane(Op,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>of||8*(1-this._lastQuaternion.dot(this.object.quaternion))>of||this._lastTargetPosition.distanceToSquared(this.target)>of?(this.dispatchEvent(Up),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ci/60*this.autoRotateSpeed*t:ci/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){In.setFromMatrixColumn(e,0),In.multiplyScalar(-t),this._panOffset.add(In)}_panUp(t,e){this.screenSpacePanning===!0?In.setFromMatrixColumn(e,1):(In.setFromMatrixColumn(e,0),In.crossVectors(this.object.up,In)),In.multiplyScalar(t),this._panOffset.add(In)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;In.copy(s).sub(this.target);let r=In.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ci*this._rotateDelta.x/e.clientHeight),this._rotateUp(ci*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ci*this._rotateDelta.x/e.clientHeight),this._rotateUp(ci*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Uv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ov(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Fv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fp),this.state=Ze.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Bv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ns.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ze.DOLLY;break;case Ns.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ze.ROTATE}break;case Ns.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ze.PAN}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(af)}function zv(i){switch(this.state){case Ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function kv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ze.NONE||(i.preventDefault(),this.dispatchEvent(af),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Fp))}function Hv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Gv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Us.ROTATE:if(this.enableRotate===!1){this.state=Ze.NONE;break}this._handleTouchStartRotate(i),this.state=Ze.TOUCH_ROTATE;break;case Us.PAN:if(this.enablePan===!1){this.state=Ze.NONE;break}this._handleTouchStartPan(i),this.state=Ze.TOUCH_PAN;break;default:this.state=Ze.NONE}break;case 2:switch(this.touches.TWO){case Us.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ze.TOUCH_DOLLY_PAN;break;case Us.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ze.TOUCH_DOLLY_ROTATE;break;default:this.state=Ze.NONE}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(af)}function Vv(i){switch(this._trackPointer(i),this.state){case Ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ze.NONE}}function Wv(i){this.enabled!==!1&&i.preventDefault()}function Xv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Se={w:1316,d:944},zs=-28,Un=205,lh=260,ch=[[0,0,1316,32],[0,0,32,944],[1284,0,1316,944],[0,912,383.5,944],[351,862,383.5,944],[351,862,965.5,894],[932.5,862,965.5,944],[932.5,912,1316,944],[217,32,227,402],[217,364.5,227,552],[32,211.5,217,221.5],[557,32,567,364.5],[867,32,877,364.5],[217,364.5,877,392],[32,552,965.5,579],[351,579,361.5,912],[607.5,579,617.5,862],[804,579,814,862],[814,715.5,965.5,725],[954.5,552,965.5,862],[556,579,607.5,616]],fr=[[217,37,227,117],[217,402,227,492],[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579],[698,552,798.5,579],[814,552,903.5,579],[607.5,767,617.5,857],[804,730,814,800],[698.5,862,798,894]],dr=[{id:"wejsciowe",hinge:[792.5,862],closed:[-1,0],swing:[0,-1],w:88.5,exterior:!0},{id:"kotlownia",hinge:[617.5,852],closed:[0,-1],swing:[1,0],w:80,glass:0},{id:"wiatrolap",hinge:[704,552],closed:[1,0],swing:[0,-1],w:89,glass:0},{id:"wc",hinge:[899,552],closed:[-1,0],swing:[0,-1],w:80.5,glass:2},{id:"pokoj_pd",hinge:[345.5,579],closed:[-1,0],swing:[0,1],w:80,glass:5},{id:"sypialnia",hinge:[266,364.5],closed:[1,0],swing:[0,-1],w:80,glass:5},{id:"pokoj_pn",hinge:[783,364.5],closed:[-1,0],swing:[0,-1],w:80,glass:5},{id:"garderoba",hinge:[227,42],closed:[0,1],swing:[1,0],w:70,glass:5},{id:"lazienka",hinge:[227,406.5],closed:[0,1],swing:[1,0],w:80,glass:2}],ks={id:"spizarnia",x:800,y0:726,y1:804,travel:72,open:.25,glass:5},yi=[{id:"sypialnia",rect:[297,0,437,32],z0:0,z1:230,outer:"n",depth:19,sashes:["sypialnia_l","sypialnia_p"]},{id:"pokoj_pn",rect:[637,0,777,32],z0:90,z1:230,outer:"n",depth:19,sashes:["pokoj_pn_l","pokoj_pn_p"]},{id:"salon",rect:[946,0,1215,32],z0:0,z1:230,outer:"n",depth:16,sashes:["salon",null],psk:!0},{id:"jadalnia",rect:[1284,426.5,1316,517],z0:0,z1:230,outer:"e",depth:19,sashes:["jadalnia"]},{id:"lazienka",rect:[0,301,32,421],z0:160,z1:230,outer:"w",depth:19,sashes:["lazienka"]},{id:"pokoj_pd",rect:[121.5,912,261.5,944],z0:90,z1:230,outer:"s",depth:19,sashes:["pokoj_pd_l","pokoj_pd_p"]},{id:"kotlownia",rect:[452.5,862,542.5,894],z0:90,z1:210,outer:"s",depth:19,sashes:["kotlownia"]},{id:"kuchnia",rect:[1054,912,1194,944],z0:90,z1:230,outer:"s",depth:19,sashes:["kuchnia_l","kuchnia_p"]}],Ei=[{id:"garderoba",name:"Garderoba",floor:"panel",rect:[32,32,217,211.5],view:125,progi:[[217,37,227,117]]},{id:"lazienka",name:"Łazienka",floor:"jasny",rect:[32,221.5,217,552],label:[168,520],progi:[[217,402,227,492]]},{id:"sypialnia",name:"Sypialnia",floor:"panel",rect:[227,32,557,364.5],label:[318,335]},{id:"pokoj_pn",name:"Pokój",floor:"panel",rect:[567,32,867,364.5],label:[622,341]},{id:"salon",name:"Salon",floor:"gres",rect:[877,32,1284,364.5]},{id:"jadalnia",name:"Jadalnia",floor:"gres",rect:[877,364.5,1284,579],poly:[[877,364.5],[1284,364.5],[1284,579],[965.5,579],[965.5,552],[877,552]]},{id:"kuchnia",name:"Kuchnia",floor:"gres",rect:[965.5,579,1284,912]},{id:"przedpokoj",name:"Przedpokój",floor:"gres",rect:[227,392,877,552],progi:[[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579]]},{id:"pokoj_pd",name:"Pokój",floor:"panel",rect:[32,579,351,912],label:[292,700]},{id:"kotlownia",name:"Kotłownia",floor:"beton",rect:[361.5,579,607.5,862]},{id:"wiatrolap",name:"Wiatrołap",floor:"marmur",rect:[617.5,579,804,862],label:[718,752],progi:[[698,552,798.5,579],[607.5,767,617.5,857]]},{id:"wc",name:"WC",floor:"bialy",rect:[814,579,954.5,715.5],label:[848,594],progi:[[814,552,903.5,579]]},{id:"spizarnia",name:"Spiżarnia",floor:"marmur",rect:[814,725,954.5,862],view:-125,progi:[[804,730,814,800]]}],zp=[{room:"wc",n:"s",at:579,span:[814,954.5],joint:879.5,door:[814,903.5]},{room:"wc",n:"n",at:715.5,span:[814,954.5],joint:889},{room:"wc",n:"e",at:814,span:[579,715.5],joint:640.5},{room:"wc",n:"w",at:954.5,span:[579,715.5],joint:640.5}],wa={room:"wc",rect:[936.5,579.4,954.1,667],h:120},hi={room:[814,579,954.5,715.5],toilet:{wall:936.5,y:635,len:52,width:36,top:43},flush:{w:24,h:17,z:102},vanity:{rect:[825,677.5,873,715.1],bottom:30,top:86},shelf:{rect:[920,687,951,713],h:78,trays:[10,38,66]},mirror:{x:851,z:171,r:24,hook:221,wall:715.5},plafon:{x:884,y:647,r:15},wallArt:{y:637,z:172,w:26,h:28}},Yn={room:[227,32,557,364.5],walls:[{n:"s",at:32,span:[227,557],color:10984902,open:[297,437,230]},{n:"n",at:364.5,span:[227,557],color:10984902,open:[261.5,351]},{n:"e",at:227,span:[32,364.5],color:10984902,open:[37,117]},{n:"w",at:557,span:[32,364.5],color:10984902}],bed:{y:212,w:180,len:200,head:6},stand:{w:45,d:38,h:42},stands:[[336,1],[88,-1]],chest:{y0:146,y1:282,d:40,h:86},tv:{w:110,h:63},rug:[274,150,338,290],curtains:{rod:[250,492],z:244,panels:[[256,312],[424,486]]},picture:{x:462,z:165,w:23,h:31},switches:[[362,378],[388,396]],chandelier:{x:392,y:198,canopy:19,power2:25,power1:14,adapt:.02,pendants:{sypialnia_2:[[-11,8,82],[12,5,52]],sypialnia_1:[[0,-12,68]]}}},qe={room:[567,32,867,364.5],walls:[{n:"s",at:32,span:[567,867],color:10263714,open:[637,777,230,90]},{n:"n",at:364.5,span:[567,867],color:12826296,open:[698,788]},{n:"e",at:567,span:[32,364.5],color:12826296},{n:"w",at:867,span:[32,364.5],color:10263714}],sofa:[568.5,112,656,312],desk:{rect:[646,45,786,107],h:74},chair:{x:712,y:126},wardrobe:{rect:[815,34,865.5,124],h:185},trolley:{rect:[832,129,864,161],h:80},chest:{rect:[821,167,865.5,281],h:85},shelf:{rect:[826,284,865.5,362],h:130},rug:[680,158,768,312],tables:{x:724,ys:[193,239],a:45,h:42},blind:{rod:[617,797],z:246,span:[626,788],bottom:160},clock:{y:228,z:185,r:18},poster:{y:216,z:200,w:34,h:46},tiles:{x:605,z:180,a:15,cells:[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3]],power:7},switches:[[655,663],[672,680]],lamp:{x:717,y:198,r:21,top:235,bottom:197,power:34,adapt:.012}},Ke={room:[32,579,351,912],walls:[{n:"s",at:579,span:[32,351],color:10726056,open:[261.5,351]},{n:"n",at:912,span:[32,351],color:10726056,open:[121.5,261.5,230,90]},{n:"e",at:32,span:[579,912],color:10726056},{n:"w",at:351,span:[579,912],color:2763056}],corner:{x:122,y:674,d:38,h:194},shelves:[[674.5,730],[821,876]],chest:{y0:730.5,y1:820.5,h:119.5},depth:37,tv:{w:85,h:56},desk:{rect:[122.5,581,241,657],h:72},chair:{x:193,y:678},posters:{xs:[156,188,220],z:168.3,w:29,h:40},switches:[[204,212],[227,235]],sofa:[242,766,350,911],graffiti:{y:826.5,z:160,w:100,h:70},rug:{x:172.5,y:830,r:51},table:{x:173,y:832,a:41,h:45},basket:{x:50,y:893},blind:{rod:[98,285],z:246,span:[110,273],bottom:160},strip:{x:349,y:910,power:9},lamp:{x:191.5,y:745,z:215,power:26,adapt:.012}},Ln={room:[32,221.5,217,552],walls:[{n:"s",at:221.5,span:[32,217],joint:37},{n:"e",at:32,span:[221.5,456],joint:251,open:[301,421,230,160]},{n:"e",at:32,span:[456,552],joint:462,dark:!0},{n:"n",at:552,span:[32,128],joint:38,dark:!0},{n:"n",at:552,span:[128,217],joint:128},{n:"w",at:217,span:[221.5,552],joint:312,open:[402,492]}],band:120,bath:{rect:[33,222.5,208,297],h:57},mixer:{x:128,shower:104,z:86},vanity:{rect:[170,303,216.5,391],bottom:33,top:78},mirror:{y:352,z:155,w:72,h:50},switches:[[299,307],[307.4,315.4]],cistern:{rect:[32.5,328,53,388],h:108},toilet:{y:358,len:53,width:37,top:43},paper:{x:62,y:397},rack:{rect:[34,410,66,444],h:80},shower:{rect:[33,462,123,551],h:5,glass:195,column:76},rug:[92,316,150,416],pendants:[[128,292],[128,470]],lamp:{x:128,y:384,z:200,power:30,adapt:.022}},ni={room:[617.5,579,804,862],walls:[{n:"s",at:579,span:[617.5,804],color:8365499,open:[698,798.5]},{n:"n",at:862,span:[617.5,804],color:8365499,open:[698.5,798]},{n:"e",at:617.5,span:[579,862],color:8365499,open:[767,857]},{n:"w",at:804,span:[579,862],color:8365499,open:[730,800]}],cabinet:{rect:[618.5,581,656,627],h:206,split:166},bench:{y1:731,h:46,panel:204,rail:[160,177]},vase:{x:634,y:744},mats:{leaves:[710,584,788,626],entrance:[704,803,784,857]},charms:[[684,168],[658,163]],switches:[667,691],keys:{y0:818,y1:846,z:152},plafon:{x:711,y:712,r:21,power:32,adapt:.022}},Ta={room:[32,32,217,211.5],walls:[{n:"s",at:32,span:[32,217],color:11775655},{n:"n",at:211.5,span:[32,217],color:11775655},{n:"e",at:32,span:[32,211.5],color:11775655},{n:"w",at:217,span:[32,211.5],color:11775655,open:[37,117]}],facing:{rect:[32.5,33,91,133],h:201},left:{rect:[32.5,153,133,211],h:201},lamp:{x:146,y:104,z:203,power:26,adapt:.02}},hh={walls:[{n:"s",at:725,span:[814,954.5],color:10724776},{n:"n",at:862,span:[814,954.5],color:10724776},{n:"e",at:814,span:[725,862],color:10724776,open:[726,804]},{n:"w",at:954.5,span:[725,862],color:10724776}],racks:[{rect:[913,726.5,953,816.5],h:180,shelves:5,side:2},{rect:[863,820.5,953,860.5],h:180,shelves:5,side:3}],lamp:{x:884.25,y:793.5,power:1.05}},nn={room:[877,32,1284,364.5],walls:[{n:"s",at:32,span:[877,1284],color:8368560,open:[946,1215,230]},{n:"e",at:877,span:[32,392],color:8368560},{n:"w",at:1284,span:[32,426.5],color:13026241}],tv:{y:180,z:130,w:145,h:83},cabinet:{y0:72,y1:292,d:42,z0:8,h:40,splits:[[156,163],[218,225]]},speakers:[[879,295,914,321],[879,45.5,914,71.5]],aquarium:{rect:[880,326,915,361],h:84,tank:38},curtains:{rod:[890,1272],z:245,panels:[[899,948],[1213,1262]]},sofa:{x0:1078,x1:1282,y0:46,y1:300,d:98},table:{x:1124,y:204,w:80,l:80,h:42},rug:{x:1124,y:204,r:50},clock:{y:186,z:172,r:40},ac:{y0:246,y1:346,z0:214,z1:244},strip:{x:1279,y:37,h:200,power:6},under:{power:4},tree:{x:1010,y:92,r:50,h:165},moose:[[932,61],[949,73]],gift:{x:938,y:104,w:21,h:21},bauble:{x:1e3,y:176,r:27},lamp:{x:1080,y:205,z:230,power:36,adapt:.008}},kp=["plakat_1","plakat_2","plakat_3","obraz","szalik","koszulka"],uh=["lustro_wc","sypialnia_2","sypialnia_1","panele_pn","pasek_pd","pasek_salon","pasek_rtv","choinka","domki"],Hp=[[383.5,894,932.5,951,-2.5],[383.5,951,932.5,979,-16.5]],Bp=(([i,,t])=>(i+t)/2)(yi.find(i=>i.id==="salon").rect),zn={x:[Bp-200,Bp+200],depth:400,top:zs+14,board:14,gap:.5,thick:2.5},lf=Array.from({length:Math.floor(zn.depth/(zn.board+zn.gap))},(i,t)=>{let e=-zn.gap-t*(zn.board+zn.gap);return[e-zn.board,e]}),Aa={x:[383.5,932.5],levels:[[894,952,0,-14,4],[952,981,-14,zs,2]],skirting:8},ii={over:60,soffit:lh,fascia:297,pitch:30,chimney:[551,575,613,620],chimneyTop:596},_n={x0:383.5,x1:932.5,y:894},ah=(i,t,e)=>Array.from({length:e},(n,s)=>i+(t-i)*s/(e-1)),pr=(()=>{let i=ii.over/2,t=ah(-i,Se.w+i,4),e=-i,n=Se.d+i,s=Se.d/2;return[[t[0],n],[t[1],n],[t[2],n],[t[3],n],[t[3],s],[t[3],e],[t[2],e],[t[1],e],[t[0],e],[t[0],s]].map(([r,o],a)=>({n:a+1,x:r,y:o,group:[0,3,5,8].includes(a)?"halogen_rogi":"halogen_srodki"}))})(),Gp=(()=>{let t=Se.d+15,e=_n.y+15,n=_n.x1-15,s=_n.x0+15;return[...ah(Se.w+15,n,9).map(r=>({x:r,y:t})),...ah(n,s,12).map(r=>({x:r,y:e})),...ah(s,-15,9).map(r=>({x:r,y:t}))]})(),fh=(()=>{let i=[29,33,25,34,38,25,33,27,39,32,40,32,26,23,40,31,28,38,33,25,39,34],t=ii.over+3,e=[[-t,-t],[Se.w+t,-t],[Se.w+t,Se.d+t],[-t,Se.d+t]],n=[];return e.forEach(([s,r],o)=>{let[a,l]=e[(o+1)%4],c=Math.round(Math.hypot(a-s,l-r)/20);for(let u=0;u<c;u++)n.push({x:s+(a-s)*u/c,y:r+(l-r)*u/c,len:i[n.length%i.length]})}),n})(),ki=[{id:"taras",x:916,y:0,dir:-1,top:230},{id:"taras",x:1245,y:0,dir:-1,top:230},{id:"kinkiet_sypialnia",x:267,y:0,dir:-1,top:230},{id:"kinkiety_wejscie",x:668.5,y:894,dir:1,top:230},{id:"kinkiety_wejscie",x:828,y:894,dir:1,top:230}],Ra=["halogen_rogi","halogen_srodki","led_front","sople","taras","kinkiet_sypialnia","kinkiety_wejscie"],dh=["wc","garderoba","salon","sypialnia","pokoj_pn","pokoj_pd","lazienka","wiatrolap","spizarnia"];{let i=(n,s)=>{for(let[r,o]of s){if(!Me[n].includes(r))throw new Error(`Inna wersja three: ${n}`);Me[n]=Me[n].replaceAll(r,o)}},t="varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];",e=[["vPointShadowCoord[ i ]","( pointShadowMatrix[ i ] * vPointShadowWorld )"]];i("shadowmap_pars_vertex",[[t,"varying vec4 vPointShadowWorld;"]]),i("shadowmap_vertex",[["vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;","vPointShadowWorld = shadowWorldPosition;"]]),i("shadowmap_pars_fragment",[[t,`varying vec4 vPointShadowWorld;
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];`]]),i("lights_fragment_begin",e),i("shadowmask_pars_fragment",e)}function On(i,t,e,n){let s=new ca(16777215,0,1100,.45);return s.position.set(t,e,n),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{near:10,far:1100}),s.shadow.bias=-1e-4,s.shadow.normalBias=1,s.shadow.radius=3,s.shadow.autoUpdate=!1,s.visible=!1,i.add(s),{tint(r,o){s.color.setRGB(...r.map(a=>a/255),me),s.intensity=o},refresh(){s.shadow.needsUpdate=!0},set(r,o,a){s.visible=r,s.color.setRGB(...o.map(l=>l/255),me),s.intensity=a,s.shadow.needsUpdate=!0}}}function ph(i){let t;return e=>{t??=[...new Set(i())].map(n=>[n,n.color.clone()]);for(let[n,s]of t)n.color.copy(s).multiplyScalar(e)}}var cf=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Rn(n);return s.colorSpace=me,s.anisotropy=8,s};function Vp({add:i,box:t,rod:e,mat:n}){let s=17,r=()=>(s=s*16807%2147483647)/2147483647,o=n(1776413,{roughness:.5}),a=n(13214546,{roughness:.3,metalness:.4}),l=(v,P,C,w,U,Z,z)=>i(new Ue(v,P,C,28),w,U,Z+C/2,z),c=(v,P,C,w,U,Z=1,z=1,Y=1)=>i(new Oe(v,24,16).scale(Z,z,Y),P,C,w,U),u=(v,P,C,w,[U,Z],z,Y,X)=>{let H=[];for(let Q=0;Q<w;Q++){let W=r()*Math.PI*2,tt=U+r()*(Z-U),N=z*(.2+r()*.8),$=-Math.sin(W),O=Math.cos(W),j=K=>[v+Math.cos(W)*(1+N*K*K),P+tt*(K-.18*K*K*N/z),C+Math.sin(W)*(1+N*K*K)];for(let K=0;K<5;K++){let ct=j(K/5),_t=j((K+1)/5),dt=Y*(1-K/5),St=Y*(1-(K+1)/5),ot=[ct[0]-$*dt,ct[1],ct[2]-O*dt],B=[ct[0]+$*dt,ct[1],ct[2]+O*dt],F=[_t[0]+$*St,_t[1],_t[2]+O*St],I=[_t[0]-$*St,_t[1],_t[2]-O*St];H.push(...ot,...B,...F,...ot,...F,...I)}}let q=new Fe;q.setAttribute("position",new fe(H,3)),q.computeVertexNormals(),i(q,X)},h=n(5073724,{side:we}),f=n(3360570,{side:we}),[d,p,b,m]=hi.shelf.rect,[g,_,T]=hi.shelf.trays.map(v=>v+1),y=(p+m)/2;{let v=b-11;l(6,5,12,o,v,T,y),u(v,T+11,y,70,[38,72],13,.45,h);for(let[P,C,w]of[[7,-8,74],[-10,-4,70]])e([v,T+11,y],[v+P,T+w-8,y+C],.25,n(12167288)),c(2.4,n(15128244,{roughness:1}),v+P*1.08,T+w,y+C*1.08,1,3.6,1)}{let v=d+7.5;l(3.6,3.6,9,n(10119989,{roughness:.5}),v,T,y-3),l(3.9,3.9,12,n(14674154,{transparent:!0,opacity:.35,roughness:.1,depthWrite:!1}),v,T,y-3).castShadow=!1,l(2.6,2.6,2,n(12159573),v,T+12,y-3)}t([d+5,p+3,b-5,m-3],_,_+.8,n(5600636,{roughness:1})),l(4.6,3.8,7,o,(d+b)/2,_+.8,y),u((d+b)/2,_+7.5,y,26,[6,10],5,.8,f);{let v=d+9,P=y-5;l(3.2,2.8,5,o,v,g,P),e([v,g+5,P],[v+1,g+13,P],.3,h);for(let[C,w,U]of[[0,13,0],[-3,11,1],[3.5,12,-1],[1,16,1]])c(2.3,n(14256796,{roughness:.9}),v+C,g+w,P+U,1,.7,1),c(.8,n(11026268),v+C,g+w+1,P+U)}{let v=b-9,P=y+3;l(3.6,3.6,.6,o,v,g,P),i(new cn(3.9,.3,8,40).rotateX(Math.PI/2),n(6253170,{roughness:.3}),v,g+1,P),c(5,n(3422011,{roughness:1}),v,g+4.9,P,1,.9,1)}{let{rect:[v,,P,C],top:w}=hi.vanity,U=(v+P)/2+12,Z=C-5,z=new pe({roughness:.3,map:cf(256,256,(Y,X,H)=>{Y.fillStyle="#19181a",Y.fillRect(0,0,X,H);for(let q=0;q<7;q++){let Q=r()*X,W=r()*H;Y.beginPath(),Y.moveTo(Q,W);for(let tt=0;tt<6;tt++)Y.lineTo(Q+=(r()-.3)*50,W+=(r()-.4)*50);Y.strokeStyle=q%3?"#b98f45":"#d8d2c8",Y.lineWidth=1.5+r()*2.5,Y.stroke()}})});l(3.4,3.4,13,z,U,w,Z),l(1.4,1.4,2,a,U,w+13,Z),l(.5,.5,3,a,U,w+15,Z),e([U,w+18,Z+1],[U,w+17.6,Z-4],.6,a)}let[A,E,x]=wa.rect,S=wa.h,R=(A+x)/2;{let v=E+11;l(6.2,6.2,9,a,R,S,v),l(6.5,6.5,2,a,R,S+8,v);let P=S+10;t([R-3,v-3,R+3,v+3],P+.4,P+3.5,n(12618302,{roughness:.4})),t([R-3.4,v-3.4,R+3.4,v+3.4],P,P+8.5,n(15199726,{transparent:!0,opacity:.4,roughness:.1,depthWrite:!1})).castShadow=!1,l(1.6,1.6,2.5,n(13225168,{roughness:.25,metalness:.35}),R,P+8.5,v);for(let[C,w]of[[-3,-6],[2,-4],[3,1],[-2,4],[1,7]])e([R,P+3,v],[R+C,P+22,v+w],.22,n(12618318))}{let v=E+26,P=42,C=20,w=x-7,U=[[0,6],[3,9.5],[0,13],[31,13],[31,17],[P,9.5],[31,2],[31,6]],Z=new Ie(U.map(q=>new Ft(...q))),z=q=>q.rotateY(-Math.PI/2),Y=n(12853279,{roughness:.5});i(z(new We(Z,{depth:2,bevelEnabled:!1})),Y,w,S,v),t([w-2,v+3,w,v+7],S,S+7,Y),t([w-2,v+26,w,v+30],S,S+7,Y);let X=new pe({transparent:!0,roughness:.6,depthWrite:!1,map:cf(840,400,q=>{q.textAlign="center",q.lineJoin="round",q.strokeStyle="#c4201f",q.fillStyle="#f4efe8",q.font="italic bold 170px Georgia, serif",q.lineWidth=34,q.strokeText("Santa",330,142),q.fillText("Santa",330,142),q.font="bold 84px Arial, sans-serif",q.fillText("Stop here!",350,228)})});i(z(new Xe(P,C)),X,w-2.15,S+C/2,v+P/2).castShadow=!1;let H=n(16447212,{roughness:.3});for(let[q,Q]of[[5,6.7],[11,6.7],[17,6.7],[23,6.7],[29,6.7],[32.4,4.6],[35.6,7],[38.8,9.5],[35.6,12],[32.4,14.4]])c(.7,H,w-2.3,S+Q,v+q)}{let{y:v,z:P,w:C,h:w}=hi.wallArt,U=hi.room[0]+.5,Z=new pe({roughness:.8,map:cf(520,560,(X,H,q)=>{X.fillStyle="#27474a",X.fillRect(0,0,H,q),X.fillStyle="#d9bd8e",X.fillRect(10,10,H-20,q-20);let Q=(N,$,O,j)=>{X.fillStyle=j;for(let K of[0,Math.PI/4])X.save(),X.translate(N,$),X.rotate(K),X.fillRect(-O,-O,2*O,2*O),X.restore()},W=46;for(let N=36;N<H-20;N+=W*.96)for(let $=36;$<q-20;$+=W*.97){if(N>80&&N<H-80&&$>80&&$<q-80)continue;let O=(Math.round(N/W)+Math.round($/W))%2;Q(N,$,13,O?"#1f5a60":"#8a6a45"),Q(N,$,6,"#e7d1a8")}X.fillStyle="#e6cfa4",X.fillRect(74,74,H-148,q-148),X.strokeStyle="#9c7a4d",X.lineWidth=3,X.strokeRect(74,74,H-148,q-148);for(let N=130;N<q-100;N+=34)X.beginPath(),X.moveTo(78,N),X.lineTo(H-78,N),X.globalAlpha=.35,X.stroke(),X.globalAlpha=1;let tt=H/2;X.beginPath(),X.moveTo(tt-72,q-118),X.lineTo(tt-72,250),X.arc(tt,250,72,Math.PI,0),X.lineTo(tt+72,q-118),X.closePath(),X.fillStyle="#b4c1c7",X.fill(),X.lineWidth=12,X.strokeStyle="#2c2a28",X.stroke(),X.fillStyle="#6b4c2c",X.font="bold 34px Georgia, serif",X.textAlign="center",X.fillText("TUNISIA",tt,q-84)})}),z=X=>X*C/520,Y=n(11571039);t([U,v-C/2,U+1.2,v+C/2],P-w/2,P+w/2,Y),i(new Xe(C,w).rotateY(Math.PI/2),Z,U+1.3,P,v).castShadow=!1,t([U+1.2,v-z(115),U+3.4,v+z(115)],P+w/2-z(150),P+w/2-z(112),n(3116966,{roughness:.6}));for(let[X,H]of[[-1,10119740],[1,2382430]]){let q=i(new Pe(.4,z(250),z(72)).translate(0,0,X*z(36)),n(H),U+1.6,P-z(52),v+X*z(76));q.rotation.y=X*1.05}}}var Yv=Array.from({length:13},(i,t)=>new re().setHSL(t/12,1,.55)),Zv=.62,$v=34;function Wp({root:i,mat:t,wallHeight:e,ambient:n,surfaces:s=[]}){let r=new Map,o=(O,j)=>{let K=t(O,j);return r.has(K)||r.set(K,K.clone()),r.get(K)},a=new Ce;a.userData.tap=["surface","wc"],i.add(a);let l=(O,j,K=0,ct=0,_t=0,dt=a)=>{let St=new ze(O,j);return St.position.set(K,ct,_t),St.castShadow=St.receiveShadow=!0,dt.add(St),St},c=([O,j,K,ct],_t,dt,St,ot)=>l(new Pe(K-O,dt-_t,ct-j),St,(O+K)/2,(_t+dt)/2,(j+ct)/2,ot),u=([O,j,K,ct],[_t,dt,St,ot],B,F,I)=>{let G=new Ie([[O,-j],[K,-j],[K,-ct],[O,-ct]].map(J=>new Ft(...J)));return G.holes.push(new Fn([[_t,-dt],[St,-dt],[St,-ot],[_t,-ot]].map(J=>new Ft(...J)))),l(new We(G,{depth:F-B,bevelEnabled:!1}).rotateX(-Math.PI/2),I,0,B)},h=(O,j,K,ct,_t)=>{let dt=new nt(...O),St=new nt(...j),ot=l(new Ue(K,K,dt.distanceTo(St),12),ct,0,0,0,_t);return ot.position.copy(dt).add(St).multiplyScalar(.5),ot.quaternion.setFromUnitVectors(new nt(0,1,0),St.sub(dt).normalize()),ot},f=o(15987180,{roughness:.25}),d=o(13225168,{roughness:.25,metalness:.35}),p=o(1776413,{roughness:.5});{let{wall:O,y:j,len:K,width:ct,top:_t}=hi.toilet,dt=[],St=K*.45;dt.push([0,-ct*.46]);for(let st=0;st<=24;st++){let mt=-Math.PI/2+Math.PI*st/24;dt.push([St+Math.cos(mt)*(K-St),Math.sin(mt)*ct/2])}dt.push([0,ct*.46]);let ot=[[8,.5,.45],[14,.62,.62],[24,.82,.85],[32,.95,.97],[_t-5,.97,.98]],B=dt.length,F=[],I=[];for(let[st,mt,It]of ot)for(let[gt,k]of dt)F.push(O-gt*mt,st,j+k*It);for(let st=0;st<ot.length-1;st++)for(let mt=0;mt<B;mt++){let It=st*B+mt,gt=st*B+(mt+1)%B;I.push(It,gt,It+B,gt,gt+B,It+B)}for(let st=1;st<B-1;st++)I.push(0,st+1,st);let G=new Fe;G.setAttribute("position",new fe(F,3)),G.setIndex(I),G.computeVertexNormals(),l(G,o(15987180,{roughness:.25,side:we}));let J=(st,mt,It)=>l(new We(new Ie(dt.map(([gt,k])=>new Ft(O-1.5-gt*st,-(j+k*st)))),{depth:It,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}).rotateX(-Math.PI/2),f,0,mt);J(.96,_t-4.4,1.2),J(.97,_t-1.6,1.4);let it=hi.flush;c([O-1,j-it.w/2,O,j+it.w/2],it.z-it.h/2,it.z+it.h/2,d),c([O-1.5,j-it.w/2+2,O-1,j+2.6],it.z-it.h/2+2,it.z+it.h/2-2,p),c([O-1.5,j+3.2,O-1,j+it.w/2-2],it.z-it.h/2+2,it.z+it.h/2-2,p)}{let{rect:[O,j,K,ct],bottom:_t,top:dt}=hi.vanity,St=(O+K)/2,ot=[O+5,j+4.5,K-5,ct-10],B=o(3420984,{roughness:.3});u([O+1,j+1,K-1,ct],ot,_t,dt-4,B),u([O,j,K,ct],ot,dt-4,dt,f);let F=new Pe(ot[2]-ot[0],11,ot[3]-ot[1]);l(F,o(15987180,{roughness:.25,side:Bn}),(ot[0]+ot[2])/2,dt-5.6,(ot[1]+ot[3])/2).castShadow=!1,l(new Ue(2.6,2.6,.8,24),d,St,dt-10.6,(ot[1]+ot[3])/2),c([O+1,j+.8,K-1,j+1.1],dt-16.3,dt-15.7,p),h([St-8,dt-19,j-1],[St+8,dt-19,j-1],.6,d);for(let I of[-7,7])h([St+I,dt-19,j-1],[St+I,dt-19,j+1],.4,d);l(new Ue(2.2,2.4,9,20),d,St,dt+4.5,ct-5),h([St,dt+6,ct-5],[St,dt+5,ct-16],1.1,d),h([St,dt+9.5,ct-5],[St,dt+12,ct-11],.8,d)}{let{rect:[O,j,K,ct],h:_t,trays:dt}=hi.shelf,St=o(13082472,{roughness:.6}),ot=1.8;for(let B of[O,K-ot])c([B,j,B+ot,j+ot],0,_t-ot,St),c([B,ct-ot,B+ot,ct],0,_t-ot,St),c([B,j,B+ot,ct],_t-ot,_t,St);for(let B of dt){let F=[O+ot,j+1,K-ot,ct-1];c(F,B,B+1,p),u(F,[F[0]+1,F[1]+1,F[2]-1,F[3]-1],B+1,B+6,p)}}let b=new Ce;b.userData.tap=["lamp","lustro_wc"],b.userData.wall=[1,hi.mirror.wall],i.add(b);let{x:m,z:g,r:_,hook:T,wall:y}=hi.mirror,A=_-2.6,E=A-.7,x=2.4,S=5,R=O=>O.rotateY(Math.PI);l(new Ue(_-.6,_-.6,x-.2,64).rotateX(Math.PI/2),p,m,g,y-x/2,b),l(R(new Oi(A,96)),o(11846087,{roughness:.12}),m,g,y-x,b);let v=new Ie().absarc(0,0,_,0,Math.PI*2);v.holes.push(new Fn().absarc(0,0,A,0,Math.PI*2,!0)),l(new We(v,{depth:S-x+.2,bevelEnabled:!1,curveSegments:64}),p,m,g,y-S,b);let P=new Ue(E,A,S-x-.3,96,1,!0).rotateX(Math.PI/2);P.setAttribute("color",new fe(new Float32Array(P.attributes.position.count*3).fill(1),3)),l(P,new pn({vertexColors:!0,toneMapped:!1,side:we}),m,g,y-(S+x)/2+.1,b).castShadow=!1;for(let O of[-1,1])h([m,T,y-1.5],[m+O*_*.86,g+_*.5,y-1.5],.6,p,b);l(new Ue(2.4,2.4,4,24).rotateX(Math.PI/2),p,m,T,y-2,b);let C=document.createElement("canvas");C.width=C.height=256;let w=C.getContext("2d"),U=new Rn(C);U.colorSpace=me;let Z=new ze(R(new Oi(E,96)),new pn({map:U,transparent:!0,depthWrite:!1,toneMapped:!1}));Z.position.set(m,g,y-x-.15),b.add(Z);let z=(O,j,K=1)=>{let ct=j?[new re().setRGB(...j.map(I=>I/255),me)]:Yv,_t=I=>{let G=I*(ct.length-1),J=Math.min(Math.floor(G),Math.max(0,ct.length-2));return ct.length===1?ct[0]:ct[J].clone().lerp(ct[J+1],G-J)},dt=P.attributes.color,St=P.attributes.position,ot=new re(14276562);for(let I=0;I<dt.count;I++){let G=O?_t((Math.atan2(St.getY(I),St.getX(I))/(2*Math.PI)+1)%1):ot;dt.setXYZ(I,G.r,G.g,G.b)}if(dt.needsUpdate=!0,Z.visible=O,!O)return;w.globalCompositeOperation="source-over",w.clearRect(0,0,256,256);let B=w.createConicGradient(Math.PI,128,128);for(let I=0;I<=12;I++)B.addColorStop(I/12,`#${_t(I/12).getHexString()}`);w.fillStyle=B,w.fillRect(0,0,256,256),w.globalCompositeOperation="destination-in";let F=w.createRadialGradient(128,128,0,128,128,128);F.addColorStop(0,"rgba(0,0,0,.03)"),F.addColorStop(.55,"rgba(0,0,0,.12)"),F.addColorStop(.82,"rgba(0,0,0,.42)"),F.addColorStop(1,"rgba(0,0,0,1)"),w.fillStyle=F,w.fillRect(0,0,256,256),Z.material.opacity=.35+.65*K,U.needsUpdate=!0};z(!1),Vp({add:l,box:c,rod:h,mat:o});let{x:Y,y:X,r:H}=hi.plafon,q=new pe({color:16052974,roughness:.4,transparent:!0,opacity:.45,emissive:0}),Q=l(new Ue(H,H-1.5,6,48),q,Y,e-4,X);Q.castShadow=!1,Q.userData.tap=["room","wc"];let W=l(new cn(H,.9,10,64).rotateX(Math.PI/2),o(16052974,{roughness:.4}),Y,e-1,X);W.castShadow=!1,W.userData.tap=["room","wc"];let tt=On(i,Y,e-12,X),N=ph(()=>[...r.values(),...s]);return{setLamp:z,setPlafon:(O,j,K=1)=>{tt.set(O,j,$v*(.3+.7*K)),N(O?n.eye("wc",1/Zv-1):1),q.emissive.setRGB(...j.map(ct=>ct/255),me),q.emissiveIntensity=O?.6+.6*K:0,q.opacity=O?.8:.45},refreshShadows:tt.refresh}}var Ca=new nt;function wi(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ca.copy(t),Ca[n]=0,Ca.normalize();let c=.5*o/(o+a),u=1-Ca.angleTo(i)/l;return Math.sign(Ca[e])===1?u*c:a/(o+a)+c+c*(1-u)}var is=class i extends Pe{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new nt,c=new nt,u=new nt(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,b=new nt,m=.5/o;for(let g=0,_=0;g<h.length;g+=3,_+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*r,h[g+1]=u.y*Math.sign(l.y)+c.y*r,h[g+2]=u.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:b.set(1,0,0),d[_+0]=wi(b,c,"z","y",r,n),d[_+1]=1-wi(b,c,"y","z",r,e);break;case 1:b.set(-1,0,0),d[_+0]=1-wi(b,c,"z","y",r,n),d[_+1]=1-wi(b,c,"y","z",r,e);break;case 2:b.set(0,1,0),d[_+0]=1-wi(b,c,"x","z",r,t),d[_+1]=wi(b,c,"z","x",r,n);break;case 3:b.set(0,-1,0),d[_+0]=1-wi(b,c,"x","z",r,t),d[_+1]=1-wi(b,c,"z","x",r,n);break;case 4:b.set(0,0,1),d[_+0]=1-wi(b,c,"x","y",r,t),d[_+1]=1-wi(b,c,"y","x",r,e);break;case 5:b.set(0,0,-1),d[_+0]=wi(b,c,"x","y",r,t),d[_+1]=1-wi(b,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Xp(i,t){try{let e=new Intl.DateTimeFormat("en-GB",{hour:"numeric",minute:"numeric",hourCycle:"h23",timeZone:t}).formatToParts(i);return["hour","minute"].map(n=>+e.find(s=>s.type===n).value)}catch{return[i.getHours(),i.getMinutes()]}}var qp=(i,t)=>[i,t].map(e=>String(e).padStart(2,"0")).join(":");var $e=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Rn(n);return s.colorSpace=me,s.anisotropy=8,s},jv={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111",":":"000010000010000"},mr=new pn({colorWrite:!1,depthWrite:!1});function Zn({root:i,mat:t,wallHeight:e,room:n}){let s=new Map,r=[],o=(v,P)=>{let C=t(v,P);return s.has(C)||s.set(C,C.clone()),s.get(C)},a=(v,P={})=>{let C=new pe({map:v,emissiveMap:v,emissive:0,roughness:.95,...P});return r.push(C),C},l=new Ce;l.userData.tap=["surface",n],i.add(l);let c=(v,P,C=0,w=0,U=0,Z=l)=>{let z=new ze(v,P);return z.position.set(C,w,U),z.castShadow=z.receiveShadow=!0,Z.add(z),z},u=(...v)=>{for(let P of v)P.userData.tap=["room",n],P.castShadow=!1},h=([v,P,C,w],U,Z,z,Y=0,X=l)=>c(Y?new is(C-v,Z-U,w-P,4,Y):new Pe(C-v,Z-U,w-P),z,(v+C)/2,(U+Z)/2,(P+w)/2,X),f=(v,P,C,w,U,Z,z,Y)=>c(new Ue(v,P,C,28),w,U,Z+C/2,z,Y),d=(v,P,C,w,U)=>{let Z=new nt(...v),z=new nt(...P),Y=c(new Ue(C,C,Z.distanceTo(z),8),w,0,0,0,U);return Y.position.copy(Z).add(z).multiplyScalar(.5),Y.quaternion.setFromUnitVectors(new nt(0,1,0),z.sub(Z).normalize()),Y},p=(v,P,C,w,U,Z,z,Y)=>{let X=new Oe(1,40,24),H=X.attributes.position,q=W=>Math.sign(W)*Math.abs(W)**.45;for(let W=0;W<H.count;W++){let tt=H.getX(W),N=H.getY(W),$=H.getZ(W),O=Math.hypot(tt,$)||1,j=Math.max(Math.abs(tt),Math.abs($))/O||1,K=tt/O*O**.6/j**.8,ct=$/O*O**.6/j**.8;H.setXYZ(W,K*v/2,q(N)*Math.abs(N)**.35*C/2,ct*P/2),X.attributes.uv.setXY(W,K/2+.5,ct/2+.5)}X.computeVertexNormals();let Q=c(X,w,U,Z,z);return Q.rotation.z=Y,Q},b=([v,P,C,w],U,Z,z,Y,X,H)=>{let q=(tt,N,$)=>{let O=new tt,[j,K,ct,_t]=[v+N,P+N,C-N,w-N];return O.moveTo(j+$,K),O.lineTo(ct-$,K),O.quadraticCurveTo(ct,K,ct,K+$),O.lineTo(ct,_t-$),O.quadraticCurveTo(ct,_t,ct-$,_t),O.lineTo(j+$,_t),O.quadraticCurveTo(j,_t,j,_t-$),O.lineTo(j,K+$),O.quadraticCurveTo(j,K,j+$,K),O},Q=(tt,N,$)=>c(new We(tt,{depth:$-N,bevelEnabled:!1,curveSegments:10}).rotateX(Math.PI/2),H,0,$,0);Q(q(Ie,.4,X),U,z);let W=q(Ie,0,X);W.holes.push(q(Fn,Y,Math.max(X-Y*.4,1))),Q(W,U,Z)},m=v=>{let P=o(12169896,{roughness:.7});for(let{n:C,at:w,span:[U,Z],open:z,color:Y,tile:X,joint:H=U}of v){let q=X||o(Y,{roughness:.95,side:we}),Q=z?.[3]||0,W=C==="n"||C==="s",tt=C==="s"||C==="e"?1:-1,N=e-.2,$=[[U,0]];z&&!Q&&$.push([z[0],0],[z[0],z[2]??Un],[z[1],z[2]??Un],[z[1],0]),$.push([Z,0],[Z,N],[U,N]);let O=G=>G.map(J=>new Ft(...J)),j=new Ie(O($));Q&&j.holes.push(new Fn(O([[z[0],Q],[z[0],z[2]],[z[1],z[2]],[z[1],Q]])));let K=new Mi(j),{position:ct,normal:_t,uv:dt}=K.attributes,St=w+tt*.4;for(let G=0;G<ct.count;G++){let J=ct.getX(G),it=ct.getY(G);X&&dt.setXY(G,(J-H)/X.userData.w,it/X.userData.h),W?(ct.setXYZ(G,J,it,St),_t.setXYZ(G,0,0,tt)):(ct.setXYZ(G,St,it,J),_t.setXYZ(G,tt,0,0))}(C==="n"||C==="e")&&K.index.array.reverse();let ot=[W?1:0,w],B=c(K,q);B.castShadow=!1,B.userData.wall=ot;let F=(G,J,it,st,mt,It)=>{let[gt,k]=[w,w+tt*it].sort((Xt,Kt)=>Xt-Kt),jt=h(W?[G,gt,J,k]:[gt,G,k,J],st,mt,It);jt.castShadow=!1,jt.userData.wall=ot};if(F(U,Z,2.5,e-5,e-.3,o(15855596,{roughness:.45})),X)continue;let I=8;for(let[G,J]of z&&!Q?[[U,z[0]-I],[z[1]+I,Z]]:[[U,Z]])J>G&&F(G,J,1.4,.3,6,P)}},g=(v,P,C,w)=>c(new We(new Ie(v.map(U=>new Ft(...U))),{depth:C-P,bevelEnabled:!1}).rotateX(Math.PI/2),w,0,C,0),_=(v,P,C,w,U,Z,z,Y,X=1.5)=>{let H=v==="s"||v==="e"?1:-1,q=v==="s"||v==="n",[Q,W]=[P+H*.5,P+H*2].sort(($,O)=>$-O);h(q?[C-U/2,Q,C+U/2,W]:[Q,C-U/2,W,C+U/2],w-Z/2,w+Z/2,z);let tt=new Xe(U-2*X,Z-2*X).rotateY({s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[v]),N=P+H*2.1;c(tt,Y,q?C:N,w,q?N:C).castShadow=!1},T=(v,P)=>{let C=new Ce;return C.userData.wall=[v,P],l.add(C),C},y=({rod:[v,P],z:C,span:[w,U],bottom:Z},z,Y,X,H)=>{let q=T(1,z),Q=z+Y*9,W=C-9,tt=(W-Z)/3;d([v,C,Q],[P,C,Q],1.1,H,q);for(let N of[v,P])c(new Oe(2.4,14,10),H,N,C,Q,q);for(let N=0;N<9;N++){let $=w+3+(U-w-6)*N/8;h([$-2.5,Q-1.3,$+2.5,Q+1.3],W-.5,C+1.3,X,0,q)}for(let N=0;N<3;N++)h([w,Q-.6-N*.5,U,Q+.6+N*.5],W-(N+1)*tt+.4,W-N*tt,X,0,q);h([w,Q-2.6,U,Q+2.6],Z-3,Z+4,X,1.2,q)},A=(v,P,C)=>{h([v-3,C-11,v+3,C+11],P,P+7.6,o(15855596,{roughness:.45}),1);let w=$e(128,40,()=>{});c(new Xe(20,6).rotateY(Math.PI/2),new pn({map:w,toneMapped:!1}),v+3.1,P+3.8,C).castShadow=!1;let U=(Z,z)=>{let Y=w.image.getContext("2d");Y.fillStyle="#05070c",Y.fillRect(0,0,128,40),Y.fillStyle="#31b8ff",[...qp(Z,z)].forEach((X,H)=>[...jv[X]].forEach((q,Q)=>q==="1"&&Y.fillRect(16+H*20+Q%3*5,7+Math.floor(Q/3)*5,4,4))),Y.fillStyle="#ff4a3d",Y.fillRect(100,34,18,3),w.needsUpdate=!0};return U(12,0),U},E=(v,P,C,w,U=29)=>{for(let Z=0;Z<5;Z++){let z=Z*1.2566+.3,Y=v+Math.cos(z)*U,X=P+Math.sin(z)*U;d([v,12,P],[Y,7.5,X],1.8,C),c(new Oe(3,12,10),w,Y,3.4,X)}f(2.4,2.4,32,C,v,10,P)},x=()=>[...s.values(),...r],S;return{group:l,onWall:T,isLamp:u,mat:o,textured:a,add:c,tub:b,box:h,cyl:f,rod:d,cushion:p,prism:g,picture:_,blind:y,pixelClock:A,starBase:E,paintWalls:m,materials:x,respond:(v,P,C=[])=>{S??=[...x().map(w=>[w,w.color.clone(),!0]),...C.map(w=>[w,w.color.clone(),!1])];for(let[w,U,Z]of S)w.color.copy(U).multiplyScalar(v),Z&&w.emissive.copy(U).multiply(P)}}}var Ti=(i,t)=>{let e=new re(0,0,0),n=new re;for(let{on:s,rgb:r,power:o}of i)s&&e.add(n.setRGB(...r.map(a=>a/255),me).multiplyScalar(o*t));return e};function Yp({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let{onWall:r,mat:o,textured:a,add:l,box:c,cyl:u,rod:h,cushion:f,paintWalls:d,pixelClock:p,materials:b}=Zn({root:i,mat:t,wallHeight:e,room:"sypialnia"}),m=23,g=()=>(m=m*16807%2147483647)/2147483647,_=o(15855596,{roughness:.45}),T=o(4396863,{roughness:.12,metalness:.15}),y=o(12896203,{roughness:.3,metalness:.4}),A=o(1513242,{roughness:.35}),[E,x,S,R]=Yn.room;d(Yn.walls);{let{y:Q,w:W,len:tt,head:N}=Yn.bed,$=Q-W/2,O=Q+W/2,j=S-N,K=j-tt;c([K-4,$-4,j,$],12,36,_),c([K-4,O,j,O+4],12,36,_),c([K-4,$,K,O],12,36,_),c([K+6,$+6,j-6,O-6],.3,12,A),c([K,$,j,O],20,50,o(8358540,{roughness:1}),5),c([j,$+9,S-1,O-9],12,96,T);for(let it of[$-5,O-9])c([j-1,it,S-.5,it+14],.3,98,_);let ct=(it,st,mt,It)=>{it.fillStyle="#7d62a8";for(let gt=0;gt<6;gt++)it.save(),it.translate(st,mt),it.rotate(gt*Math.PI/3),it.beginPath(),it.ellipse(It*.6,0,It*.55,It*.22,0,0,7),it.fill(),it.restore()},_t=it=>$e(1024,640,(st,mt,It)=>{let gt=0;for(let[k,jt,Xt]of it){st.fillStyle=jt,st.fillRect(gt*mt,0,(k-gt)*mt+1,It);let Kt=(k-gt)*mt;if(Xt)for(let Wt=0;Wt<Xt;Wt++){let ht=gt*mt+Kt*(.15+g()*.7),lt=It*(Wt+.2+g()*.6)/Xt;st.strokeStyle=Xt>6?"rgba(70,52,92,.75)":"rgba(80,50,110,.6)",st.lineWidth=2,st.beginPath(),st.moveTo(ht,lt),st.quadraticCurveTo(ht+(g()-.5)*90,lt+60,gt*mt+Kt*(.2+g()*.6),Math.min(It,lt+130)),st.stroke(),Xt>6?ct(st,ht,lt,20+g()*9):(st.fillStyle="#d9c9ea",st.beginPath(),st.ellipse(ht,lt,9,4,g()*3,0,7),st.fill())}gt=k}st.globalAlpha=.025;for(let k=0;k<40;k++)st.fillStyle=g()<.5?"#000":"#fff",st.beginPath(),st.ellipse(g()*mt,g()*It,30+g()*130,6+g()*16,g()*3,0,7),st.fill();st.globalAlpha=1}),dt="#33285c",St="#a77fc0",F=a(_t([[.1,dt],[.32,St,5],[.58,"#4c3a58"],[.86,"#e9e1da",9],[1,dt]])),I=j-38,G=K-3;for(let[it,st]of[[$-7,Q-.5],[Q+.5,O+7]]){let mt=I-G,It=st-it,gt=new is(mt,26,It,6,7),k=gt.attributes.position;for(let jt=0;jt<k.count;jt++){let Xt=k.getX(jt)/mt,Kt=k.getZ(jt)/It;gt.attributes.uv.setXY(jt,.5-Xt,.5-Kt)}l(gt,F,(G+I)/2,48,(it+st)/2)}let J=a($e(128,128,it=>{it.fillStyle=St,it.fillRect(0,0,128,128),it.fillStyle=dt,it.fillRect(0,78,128,50)}));for(let it of[-1,1])f(46,74,16,J,j-22,58,Q+it*45,.35)}let v=(Q,W,tt,N)=>{let $=o(4864562),O=o(11545186,{roughness:.7,side:we});u(2.6,2,12,o(14279910,{transparent:!0,opacity:.5,roughness:.1,depthWrite:!1}),Q,W,tt).castShadow=!1;let j=[Q,W+2,tt];for(let K=1;K<=7;K++){let ct=[Q+Math.sin(K*.9)*3-K*.7,W+2+N*K/7,tt+Math.cos(K*1.3)*3];if(h(j,ct,.3,$),j=ct,K>2)for(let _t=0;_t<5;_t++){let dt=_t*1.257+K;l(new Oe(2,10,6).scale(1,.35,.7),O,ct[0]+Math.cos(dt)*2,ct[1],ct[2]+Math.sin(dt)*2).rotation.set(.4,-dt,.3)}}};for(let[Q,W]of Yn.stands){let{w:tt,d:N,h:$}=Yn.stand,O=S-1-N,j=Q-tt/2,K=Q+tt/2;c([O+1.6,j,S-1,K],2,$-2,_),c([O-.5,j-.5,S-1,K+.5],$-2,$,_),c([O,j+.4,O+1.6,K-.4],$/2+.3,$-2.4,T),c([O,j+.4,O+1.6,K-.4],2.4,$/2-.3,_);for(let St of[$*.73,$*.28])h([O-1.6,St,Q-8],[O-1.6,St,Q+8],.6,y);let ct=S-17,_t=Q-W*3;u(5,5.5,1.5,_,ct,$,_t),u(.7,.7,7,y,ct,$+1.5,_t),u(8,5.5,13,o(15327437,{roughness:.9}),ct,$+8,_t),v(S-9,$,Q+W*15,34);let dt=c([S-32,Q+W*8-6,S-30.6,Q+W*8+6],$,$+17,W>0?o(15129796):o(3811874));if(dt.rotation.z=-.15,W<0){let St=S-27,ot=Q+14;u(3.6,3.6,.6,A,St,$,ot),l(new cn(3.9,.3,8,40).rotateX(Math.PI/2),o(6253170,{roughness:.3}),St,$+1,ot),l(new Oe(5,28,18).scale(1,.9,1),o(3422011,{roughness:1}),St,$+4.9,ot)}}let P;{let{y0:Q,y1:W,d:tt,h:N}=Yn.chest,$=E+1.5,O=$+tt,j=W-Q,K=j*.33;c([$,Q,O-1.8,W],2,N-2,_),c([$,Q-.6,O+.6,W+.6],N-2,N,_);for(let[B,F]of[[Q,Q+K],[W-K,W]]){c([O-1.8,B+.3,O,F-.3],2.4,N-2.4,_);let I=(B+F)/2;h([O+1.8,N-13,I-9],[O+1.8,N-13,I+9],.7,y)}let ct=(N-4.8)/4;for(let B=0;B<4;B++){c([O-1.8,Q+K+.3,O,W-K-.3],2.4+B*ct+.3,2.4+(B+1)*ct-.3,T);let F=2.4+(B+.72)*ct,I=(Q+W)/2;h([O+1.8,F,I-10],[O+1.8,F,I+10],.7,y)}let _t=(Q+W)/2,dt=$+14,{w:St,h:ot}=Yn.tv;c([dt-2,_t-St/2,dt+1.6,_t+St/2],N+7,N+7+ot,A),c([dt+1.6,_t-St/2+1,dt+1.8,_t+St/2-1],N+8.5,N+6+ot,o(723984,{roughness:.12}));for(let B of[-1,1])h([dt,N+7,_t+B*12],[dt+15,N+.8,_t+B*30],.8,y),h([dt,N+7,_t+B*12],[dt-9,N+.8,_t+B*26],.8,y);c([O-25,_t-24,O-2,_t+24],N,N+.4,o(2828846,{roughness:1})),P=p(O-11,N+.4,_t)}{let Q=$e(256,512,(W,tt,N)=>{W.fillStyle="#6d4660",W.fillRect(0,0,tt,N);for(let $=0;$<9e3;$++)W.fillStyle=["rgba(150,108,134,.5)","rgba(62,34,54,.5)","rgba(112,72,98,.6)"][$%3],W.fillRect(g()*tt,g()*N,2,3)});c(Yn.rug,.4,2.2,a(Q,{roughness:1}),.8)}{let{rod:[Q,W],z:tt,panels:N}=Yn.curtains,$=r(1,x),O=x+11,j=o(15328993,{roughness:1,side:we});h([Q,tt,O],[W,tt,O],1.2,y,$);for(let K of[Q,W])l(new Oe(2.2,16,12),y,K,tt,O,$);for(let[K,ct]of N){let _t=Math.round((ct-K)/11),dt=new Xe(ct-K,tt+2,_t*10,1),St=dt.attributes.position;for(let ot=0;ot<St.count;ot++)St.setZ(ot,Math.sin((St.getX(ot)/(ct-K)+.5)*_t*Math.PI*2)*(St.getY(ot)>0?3.6:4.8));dt.computeVertexNormals(),l(dt,j,(K+ct)/2,(tt+4)/2+1,O,$)}}{let{x:Q,z:W,w:tt,h:N}=Yn.picture,$=a($e(128,176,O=>{O.fillStyle="#e6dcd0",O.fillRect(0,0,128,176),O.fillStyle="rgba(120,80,104,.8)";for(let[j,K,ct]of[[60,60,9],[34,104,12],[98,96,9],[84,136,12]])O.beginPath(),O.ellipse(j,K,ct,ct*.55,.3,0,7),O.fill()}));c([Q-tt/2,R-2,Q+tt/2,R-.5],W-N/2,W+N/2,o(11041605,{roughness:.4})),l(new Xe(tt-3,N-3).rotateY(Math.PI),$,Q,W,R-2.1).castShadow=!1;for(let[O,j]of Yn.switches)c([O,R-1.6,j,R-.4],101,109,_)}let{x:C,y:w,canopy:U,pendants:Z}=Yn.chandelier,z=new pe({color:10984075,roughness:.5,transparent:!0,opacity:.35,depthWrite:!1}),Y=[l(new Ue(U,U,3,48),z,C,e-3,w),l(new cn(U,.7,8,64).rotateX(Math.PI/2),o(10984075),C,e-3,w)];for(let Q of Y)Q.castShadow=!1,Q.raycast=()=>{};let X=(()=>{let Q=[[-11,5.5],[-5,8],[2,8],[8,6],[11,3.5]],W=7,tt=($,O)=>{let j=(O+$%2/2)/W*Math.PI*2;return new nt(Math.cos(j)*Q[$][1],Q[$][0],Math.sin(j)*Q[$][1])},N=[];for(let $=0;$<Q.length;$++)for(let O=0;O<W;O++)N.push([tt($,O),tt($,O+1)]),$+1<Q.length&&N.push([tt($,O),tt($+1,O)],[tt($,O),tt($+1,$%2?O+1:O-1)]);return N})(),H={};for(let[Q,W]of[["sypialnia_2",Yn.chandelier.power2],["sypialnia_1",Yn.chandelier.power1]]){let tt=new Ce;tt.userData.tap=["lamp",Q],i.add(tt);let N=new pe({color:14203274,roughness:.4,emissive:0}),$=new pe({color:15921128,roughness:.4,emissive:0}),O=Z[Q];for(let[K,ct,_t]of O){let dt=C+K,St=w+ct,ot=e-_t;h([dt,e-4,St],[dt,ot+11,St],.25,o(13617858),tt).castShadow=!1;let B=new Ui(new Ue(.38,.38,1,5),N,X.length),F=new An;X.forEach(([I,G],J)=>{F.position.copy(I).add(G).multiplyScalar(.5),F.scale.set(1,I.distanceTo(G),1),F.quaternion.setFromUnitVectors(new nt(0,1,0),G.clone().sub(I).normalize()),F.updateMatrix(),B.setMatrixAt(J,F.matrix)}),B.position.set(dt,ot,St),tt.add(B),l(new Oe(12,12,8),mr,dt,ot,St,tt).castShadow=!1,l(new Oe(4.2,20,14),$,dt,ot,St,tt).castShadow=!1}let j=K=>O.reduce((ct,_t)=>ct+_t[K],0)/O.length;H[Q]={bulb:On(i,C+j(0),e-j(2),w+j(1)),cage:N,glow:$,power:W,on:!1}}let q=ph(()=>[...b(),s]);return{setTime:P,refreshShadows(){for(let Q of Object.values(H))Q.bulb.refresh()},setLamp(Q,W,tt,N=1){let $=H[Q];$.on=W,$.bulb.set(W,tt,$.power*(.3+.7*N)),$.glow.emissive.setRGB(...tt.map(j=>j/255),me),$.cage.emissive.copy($.glow.emissive),$.glow.emissiveIntensity=W?1:0,$.cage.emissiveIntensity=W?.35:0;let O=Object.values(H).reduce((j,K)=>j+(K.on?K.power:0),0);q(O?n.eye("sypialnia",O*Yn.chandelier.adapt):1)}}}var Zp=["sypialnia_2","sypialnia_1"];function ss(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Fe;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=$p(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let b=0;b<o[u].length;++b)d.push(o[u][b][f]);let p=$p(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function $p(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?ei:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new oi(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<e;p++){let b=u.getComponent(f,p);a.setComponent(f+h,p,b)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var Jv=new Float64Array(1),qE=new Int32Array(Jv.buffer);function jp({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=41,o=()=>(r=r*16807%2147483647)/2147483647,{group:a,mat:l,textured:c,add:u,box:h,cyl:f,rod:d,cushion:p,picture:b,blind:m,starBase:g,paintWalls:_,respond:T}=Zn({root:i,mat:t,wallHeight:e,room:"pokoj_pn"}),[y,A,E,x]=qe.room,S=l(15724011,{roughness:.5}),R=l(14924206,{roughness:.6}),v=l(1776672,{roughness:.55}),P=l(12172223,{roughness:.3,metalness:.4}),C=l(13608563,{roughness:.6});_(qe.walls);{let[ot,B,F,I]=qe.sofa,G=c($e(64,128,(st,mt,It)=>{for(let gt=0;gt<It;gt++){let k=Math.abs(Math.sin(gt/It*Math.PI*4))**.6;st.fillStyle=`rgb(${34+44*k},${40+48*k},${52+54*k})`,st.fillRect(0,gt,mt,1)}st.globalAlpha=.1;for(let gt=0;gt<40;gt++)st.fillStyle=o()<.5?"#000":"#cfd6e6",st.fillRect(o()*mt,o()*It,12,5)}),{roughness:1});G.map.wrapS=G.map.wrapT=Tn;let J=st=>{let{position:mt,uv:It}=st.geometry.attributes;for(let gt=0;gt<mt.count;gt++)It.setXY(gt,mt.getZ(gt)/60,(mt.getX(gt)-mt.getY(gt))/13);return st};J(h([ot+2,B,F,I],2,42,G,4)),J(h([ot+2,B+5,ot+17,I-5],40,74,G,5));let it=(B+I)/2;for(let st of[-1,1])J(p(50,82,20,G,ot+27,63,it+st*42,-1.2)),J(u(new ir(11,52,8,20).rotateZ(Math.PI/2),G,ot+52,52,it+st*((I-B)/2-12)))}{let{rect:[ot,B,F,I],h:G}=qe.desk;h([ot,B,F,I],G-2.5,G,v,1);for(let Kt of[ot+20,F-20])h([Kt-3.5,B+2,Kt+3.5,I-2],.4,3.5,v),h([Kt-4,B+25,Kt+4,B+33],3,G-2,v);let J=ot+23,it=B+28,st=17,mt=[];f(st+3,st+4,1.5,S,J,G,it),f(st,st-1,10,S,J,G+1.5,it);for(let Kt=0;Kt<14;Kt++){let Wt=Kt/14*Math.PI*2,ht=(lt,wt)=>new nt(Math.cos(Wt)*lt,wt,Math.sin(Wt)*lt);mt.push(new Xn(new xi([ht(st-1,11),ht(st-1,28),ht(st-1,44),ht(st*.8,53),ht(st*.4,58),ht(1,60)]),14,.22,4))}for(let Kt=14;Kt<46;Kt+=4)mt.push(new cn(st-1,.18,4,32).rotateX(Math.PI/2).translate(0,Kt,0));u(ss(mt.map(Kt=>Kt.toNonIndexed())),S,J,G,it),f(4,5,3,S,J,G+59,it),d([J-st+1,G+24,it],[J+st-1,G+24,it],.7,C);let It=F-38,gt=B+22;f(7,7.5,1.5,S,It,G,gt),d([It,G+1,gt],[It,G+32,gt],1,S),h([It-20,gt-2.5,It+2,gt+2.5],G+31,G+33,S,.8);let k=Kt=>l(Kt,{transparent:!0,opacity:.85,roughness:.25});[15186123,15116740,10476754].forEach((Kt,Wt)=>h([F-25,B+4,F-4,B+32],G+Wt*9,G+Wt*9+8.4,k(Kt),1));let jt=93,Xt=A-1;h([691,Xt-5,701,Xt+5],jt,jt+14,l(16053490,{transparent:!0,opacity:.8})),u(new ms(8,7,4).rotateY(Math.PI/4),S,696,jt+17.5,Xt),f(.8,.8,8,C,724,jt,Xt);for(let Kt=0;Kt<4;Kt++)h([715+Kt*2,Xt-.8,733-Kt*2,Xt+.8],jt+7+Kt*6,jt+13+Kt*6,S);h([752,Xt-6,772,Xt+6],jt,jt+16,l(14258096)),[8367690,14205258,13194828,15328474].forEach((Kt,Wt)=>h([754+Wt*4,Xt-4,757+Wt*4,Xt+4],jt+1,jt+24-Wt*2,l(Kt)))}{let{x:ot,y:B}=qe.chair;g(ot,B,S,S),h([ot-22,B-22,ot+22,B+20],42,49,l(14258069,{roughness:.9}),3);let F=h([ot-20,B+20,ot+20,B+24],56,96,S,1.9);F.rotation.x=.12,h([ot-3,B+14,ot+3,B+24],42,60,S);for(let I of[-1,1])d([ot+I*21,45,B],[ot+I*26,64,B],1,S),h([ot+I*26-2.5,B-12,ot+I*26+2.5,B+10],64,66.5,S,1);u(new Ue(14,11,34,28,1,!0),l(2237223,{side:we}),qe.desk.rect[2]-42,17.5,qe.desk.rect[1]+22)}let w=(ot,B,F)=>{d([ot,B,F],[ot-3,B,F],.8,R),u(new Oe(2,14,10).scale(.6,1,1),S,ot-3.4,B,F)},U=([ot,B,F,I],G)=>{h([ot-1.5,B-1,F,I+1],G-2.5,G,R);for(let J of[B,I-4])for(let it of[ot,F-5])h([it,J,it+5,J+4],.3,G-2.5,S)},Z=l(9276298),z=(ot,B,F,I,G)=>{h([ot+.5,B,ot+1.5,F],I,G,Z),h([ot,B+.4,ot+1.4,F-.4],I+.4,G-.4,S)};{let ot=qe.wardrobe.rect,B=qe.wardrobe.h,[F,I,G,J]=ot,it=(I+J)/2;U(ot,B),h([F+1.5,I+1,G,J-1],9,B-2.5,S),z(F+.3,I+4,it,35,B-6),z(F+.3,it,J-4,35,B-6),z(F+.3,I+4,J-4,12,32),h([F,I+4,F+1.5,J-4],32,34,R);for(let st of[-1,1])w(F,98,it+st*6),w(F,22,it+st*26)}{let ot=qe.chest.rect,B=qe.chest.h,[F,I,G,J]=ot,it=(I+J)/2;U(ot,B),h([F+1.5,I+1,G,J-1],9,B-2.5,S);for(let[k,jt]of[[I+4,it],[it,J-4]])for(let[Xt,Kt]of[[31,55],[55,B-4]])z(F+.3,k,jt,Xt,Kt),w(F,(Xt+Kt)/2,(k+jt)/2);z(F+.3,I+4,J-4,11,28),h([F,I+4,F+1.5,J-4],28,30,R);for(let k of[-1,1])w(F,19,it+k*28);let st=104,mt=new Ie;mt.moveTo(-st/2,0),mt.lineTo(st/2,0),mt.lineTo(st/2,62),mt.bezierCurveTo(st/2-14,74,34,62,24,72),mt.bezierCurveTo(12,84,-12,84,-24,72),mt.bezierCurveTo(-34,62,-st/2+14,74,-st/2,62),u(new We(mt,{depth:1.8,bevelEnabled:!1,curveSegments:20}).rotateY(-Math.PI/2),S,G-3,B,it).userData.keep=!0;let It=new Oi(1,48).scale(17,23,1).rotateY(-Math.PI/2);u(It,l(11450818,{roughness:.08,metalness:.35}),G-5,B+40,it);let gt=[15316899,15785082,12034012,9422746,15986664,14252175];for(let k of[-1,1]){h([G-18,it+k*(st/2)-.8,G-4,it+k*(st/2)+.8],B,B+60,S);for(let jt of[16,34,50]){u(new Ue(13,13,1.4,20,1,!1,k>0?Math.PI:-Math.PI/2,Math.PI/2),S,G-5,B+jt,it+k*(st/2-1));for(let Xt=0;Xt<2;Xt++){let Kt=7+o()*5;f(1.5,1.6,Kt,l(gt[Math.floor(o()*6)],{roughness:.4}),G-8-Xt*3,B+jt+.7,it+k*(st/2-4-Xt*3))}}}for(let[k,jt]of[[-34,15255245],[4,2763310],[30,15044533]])h([G-28,it+k-8,G-16,it+k+8],B,B+7,l(jt),1)}{let ot=qe.shelf.rect,B=qe.shelf.h,[F,I,G,J]=ot;U(ot,B),h([G-1.5,I,G,J],9,B-2,S);for(let st of[I,J-1.8])h([F,st,G,st+1.8],6,B-2,S);for(let st of[30,62,84,106])h([F+1,I,G,J],st-2,st,S);z(F+.3,I+4,J-4,10,27);for(let st of[-1,1])w(F,18,(I+J)/2+st*20);h([F+5,I+5,G-4,I+36],30,52,l(2068374),2),h([F+5,I+40,G-4,J-5],30,52,l(9083445),2);for(let st=0;st<13;st++){let mt=12+o()*7;h([G-22,I+6+st*3.4,G-4,I+9+st*3.4],62,62+mt,l([6000442,13589068,4157360,15058250,14253992][st%5]))}[[84,15380934,12],[84,15786692,40],[106,15770938,10],[106,6268632,38],[106,13208122,56]].forEach(([st,mt,It])=>h([G-28,I+It,G-6,I+It+15],st,st+12,l(mt),1.5));let it=new Ce;it.position.set(F+20,B,(I+J)/2),it.rotation.y=-.3,a.add(it),h([-1.5,-36,1.5,36],4,47,v,1,it),h([-7,-12,7,12],0,1,v,0,it),h([-1,-3,1,3],1,5,v,0,it),h([-1.8,-34.5,-1.5,34.5],6,45.5,l(723984,{roughness:.12}),0,it)}{let{rect:[ot,B,F,I],h:G}=qe.trolley;for(let J of[ot,F-2])for(let it of[B,I-2])h([J,it,J+2,it+2],.3,G,C);for(let J of[10,38,66]){h([ot+1,B+1,F-1,I-1],J,J+1.5,S);for(let it of[B+1,I-2.4])h([ot+1,it,F-1,it+1.4],J,J+10,S);for(let it of[ot+1,F-2.4])h([it,B+1,it+1.4,I-1],J,J+10,S)}h([ot+6,B+5,F-6,I-6],11.5,26,l(14197705),1),h([ot+6,B+5,F-6,I-6],39.5,52,l(14276826),1),[[15311807,9,9],[10121144,20,12],[15326411,13,22]].forEach(([J,it,st])=>u(new Oe(6,18,14),l(J,{roughness:1}),ot+it,74,B+st))}{let ot=c($e(256,420,(gt,k,jt)=>{gt.fillStyle="#a2a4a6",gt.fillRect(0,0,k,jt);for(let Xt=0;Xt<700;Xt++)gt.fillStyle=Xt%2?"rgba(200,202,204,.13)":"rgba(112,115,119,.12)",gt.beginPath(),gt.ellipse(o()*k,o()*jt,6+o()*14,3+o()*6,o()*3,0,7),gt.fill()}),{roughness:1});h(qe.rug,.4,3,ot,1.2);let{x:B,ys:F,a:I,h:G}=qe.tables,J=I/2,it=c($e(256,256,gt=>{gt.fillStyle="#d9c3a4",gt.fillRect(0,0,256,256),gt.strokeStyle="rgba(140,110,78,.4)",gt.lineWidth=1.6;for(let k=5;k<128;k+=6)gt.beginPath(),gt.arc(128,128,k,0,7),gt.stroke()}));F.forEach((gt,k)=>{h([B-J,gt-J,B+J,gt+J],G-1.8,G,v),h([B-J,gt-J,B+J,gt+J],3,4.8,v);for(let Xt of[-1,1])h([B-J,gt+Xt*(J-.9)-.9,B+J,gt+Xt*(J-.9)+.9],3,G,v);let jt=k?gt+J:gt-J;for(let Xt=0;Xt<9;Xt++)h([B-J+1+Xt*5,jt-.7,B-J+4+Xt*5,jt+.7],3.5,G-2,C);f(20,20,.7,it,B,G,gt)});let st=F[0]-2,mt=[10230847,13187688,11740238];f(3.4,2.8,15,l(14674670,{transparent:!0,opacity:.45,roughness:.1,depthWrite:!1}),B,G+.7,st).castShadow=!1;for(let gt=0;gt<7;gt++){let k=gt?6:0,jt=gt*1.047,Xt=B+Math.cos(jt)*k,Kt=st+Math.sin(jt)*k,Wt=G+(gt?24:27);d([B,G+3,st],[Xt,Wt,Kt],.3,l(5143109)),u(new rr(4,1),l(mt[gt%3],{roughness:.9,flatShading:!0}),Xt,Wt,Kt)}let It=c($e(64,64,gt=>{gt.fillStyle="#f0ead9",gt.fillRect(0,0,64,64);for(let k=0;k<26;k++){gt.fillStyle=["#2f62b5","#c23a3a","#2f9c77"][k%3];let jt=k*2.4,Xt=6+k;gt.fillRect(29+Math.cos(jt)*Xt,29+Math.sin(jt)*Xt,6,6)}}));f(5.5,5.5,1.4,It,B,G+.7,F[1])}let Y={};{let ot=c($e(512,128,(mt,It,gt)=>{mt.fillStyle="#efe6e6",mt.fillRect(0,0,It,gt);for(let k=0;k<15;k++){let jt=18+k*34,Xt=26+k%3*36;if(mt.fillStyle=["#eba9b8","#cfe3dc","#f0d9b5"][k%3],k%3){mt.beginPath();for(let Kt=0;Kt<10;Kt++){let Wt=Kt*Math.PI/5,ht=Kt%2?4:9;mt.lineTo(jt+Math.sin(Wt)*ht,Xt-Math.cos(Wt)*ht)}mt.fill()}else mt.beginPath(),mt.moveTo(jt,Xt-12),mt.quadraticCurveTo(jt+4,Xt+2,jt+15,Xt+10),mt.lineTo(jt-15,Xt+10),mt.quadraticCurveTo(jt-4,Xt+2,jt,Xt-12),mt.fill()}}));m(qe.blind,A,1,ot,P);let{y:B,z:F,r:I}=qe.clock,G=l(13214285,{roughness:.3,metalness:.5}),J=c($e(256,256,mt=>{for(let It=0;It<16;It++)mt.fillStyle=It%2?"#e3bcc0":"#f4efee",mt.fillRect(It*16,0,16,256);mt.fillStyle="#a8843a",mt.font="600 26px system-ui, sans-serif",mt.textAlign="center",mt.textBaseline="middle";for(let It=1;It<=12;It++)mt.fillText(It,128+Math.sin(It*Math.PI/6)*100,128-Math.cos(It*Math.PI/6)*100)}));u(new Oi(I-.6,48).rotateY(Math.PI/2),J,y+2.4,F,B).castShadow=!1,u(new Ue(I,I,1.8,48).rotateZ(Math.PI/2),G,y+1.4,F,B),u(new cn(I,.9,10,56).rotateY(Math.PI/2),G,y+2.4,F,B);for(let[mt,It]of[["h",8],["m",12.5]])Y[mt]=u(new Ue(.35,.35,It,8).translate(0,It/2,0),G,y+3,F,B);let it=qe.poster,st=c($e(192,264,(mt,It,gt)=>{mt.fillStyle="#efe3df",mt.fillRect(0,0,It,gt),mt.fillStyle="#8d8763",mt.fillRect(16,18,It-32,gt-36),mt.fillStyle="#241f1c";for(let k=0;k<150;k++)mt.beginPath(),mt.ellipse(22+o()*(It-44),24+o()*(gt-48),4+o()*4,3+o()*3,o()*3,0,7),mt.fill();mt.fillStyle="#e6b6cf",mt.font="700 27px system-ui, sans-serif",mt.textAlign="center",["MORE","AMOUR","AND","BISOUS","PLEASE"].forEach((k,jt)=>mt.fillText(k,It/2,68+jt*38))}));b("w",E,it.y,it.z,it.w,it.h,l(14857908,{roughness:.6}),st,2.5);for(let[mt,It]of qe.switches)h([mt,x-1.6,It,x-.4],101,109,S)}let X=new Ce;X.userData.tap=["lamp","panele_pn"],i.add(X);let H=new pe({color:15329510,roughness:.5,emissive:0});for(let[ot,B]of qe.tiles.cells){let{x:F,z:I,a:G}=qe.tiles;h([F+ot*G+.15,x-2.4,F+(ot+1)*G-.15,x-.5],I+B*G+.15,I+(B+1)*G-.15,H,.4,X).castShadow=!1}h([qe.tiles.x+1,x-2.4,qe.tiles.x+7,x-.5],qe.tiles.z-4,qe.tiles.z,S);let{x:q,y:Q,r:W,top:tt,bottom:N}=qe.lamp,$=new Ce,O=l(15132650,{roughness:.5,side:we,flatShading:!0}),j=l(11777209,{roughness:.5,side:we,flatShading:!0});{i.add($),$.userData.tap=["room","pokoj_pn"];let ot=14,B=4,F=(J,it)=>{let st=(J+it%2/2)/ot*Math.PI*2;return[Math.cos(st)*W,N+(tt-N)*it/B,Math.sin(st)*W]},I=[],G=[];for(let J=0;J<B;J++)for(let it=0;it<ot;it++){let st=J%2;I.push(...F(it,J),...F(it+st,J+1),...F(it+1,J)),G.push(...F(it,J+1),...F(it+1,J+1),...F(it+1-st,J))}for(let[J,it]of[[I,O],[G,j]]){let st=new Fe;st.setAttribute("position",new fe(J,3)),st.computeVertexNormals(),u(st,it,q,0,Q,$)}f(4,4,7,S,q,e-7.5,Q,$).castShadow=!1,d([q,tt-12,Q],[q,e-5,Q],.4,S,$).castShadow=!1}let K=new pe({color:16052974,roughness:.4,emissive:0}),ct=N+13;u(new Oe(4.5,20,14),K,q,ct,Q,$).castShadow=!1;let _t={bulb:On(i,q,ct,Q),on:!1,rgb:[255,255,255],power:0},dt={bulb:On(i,qe.tiles.x+28,qe.tiles.z+22,x-16),on:!1,rgb:[255,255,255],power:0},St=(ot,B,F,I,G,J)=>{Object.assign(ot,{on:I,rgb:G,power:F*(.3+.7*J)}),ot.bulb.set(I,G,ot.power),B.emissive.setRGB(...G.map(st=>st/255),me),B.emissiveIntensity=I?.4+.6*J:0;let it=[_t,dt].reduce((st,mt)=>st+(mt.on?mt.power:0),0);T(it?n.eye("pokoj_pn",it*qe.lamp.adapt):1,Ti([_t,dt],.006),[s])};return{setTime(ot,B){Y.m.rotation.x=-B*Math.PI/30,Y.h.rotation.x=-(ot%12+B/60)*Math.PI/6},refreshShadows(){_t.bulb.refresh(),dt.bulb.refresh()},setCeiling(ot,B,F=1){St(_t,K,qe.lamp.power,ot,B,F)},setTiles(ot,B,F=1){St(dt,H,qe.tiles.power,ot,B,F)}}}function Jp({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=77,o=()=>(r=r*16807%2147483647)/2147483647,{group:a,mat:l,textured:c,add:u,box:h,cyl:f,rod:d,prism:p,picture:b,blind:m,pixelClock:g,starBase:_,paintWalls:T,respond:y}=Zn({root:i,mat:t,wallHeight:e,room:"pokoj_pd"}),[A,E,x,S]=Ke.room,R=l(15526630,{roughness:.5}),v=l(5592410,{roughness:.6}),P=l(3618362,{roughness:.6}),C=l(1579292,{roughness:.5}),w=l(11117723,{roughness:.35,metalness:.4}),U=l(13181995,{roughness:.8}),Z=l(2377375,{roughness:.8});T(Ke.walls);let z={},Y=new ti(new Uint8Array([214,212,207,255]),1,1);Y.colorSpace=me,Y.needsUpdate=!0;let X=(F,I)=>(z[F]={material:c(Y,I)}).material,H=A+.8,q=H+Ke.depth;for(let[F,[I,G]]of Ke.shelves.entries()){let J=Ke.corner.h,it=(I+G)/2;h([H,I,H+1.5,G],2,J-2,P);for(let mt of[I,G-1.8])h([H,mt,q-1.5,mt+1.8],.3,J-2,v);h([H,I-.4,q+.8,G+.4],J-2.5,J,v);let st=[42,78,122,155];for(let mt of st)h([H,I+1,q-2,G-1],mt-2,mt,v);h([q-2,I+.4,q,G-.4],2,40,R),h([q,it-15,q+2.4,it+15],30,36,P),st.forEach((mt,It)=>{let gt=I+5;for(;gt<G-8;){let k=F?2+o()*2:5+o()*7,jt=F?16+o()*8:5+o()*13;h([H+6,gt,H+(F?20:17+o()*9),gt+k],mt,mt+jt,l((F?[2303534,13059901,15328474,3112847,14197306,3495055]:[7303799,5016133,9067062,3895216,14251823,12172480])[Math.floor(o()*6)])),gt+=k+(F?.3:2+o()*6),F&&o()<.07*(It+1)&&(gt+=9)}})}let Q,W=(F,I,G,J,it,st,mt)=>{let It=(I+G)/2,gt=(it-J)/st;for(let[k,jt]of[[I,It],[It,G]])for(let Xt=0;Xt<st;Xt++)h([k+.3,mt,jt-.3,mt+1.8],J+Xt*gt+.35,J+(Xt+1)*gt-.35,R,0,F)},tt=(F,I,G)=>{let J=new Ce;return J.position.set(F,0,I),J.rotation.y=G,a.add(J),J};{let{y0:F,y1:I,h:G}=Ke.chest,J=(F+I)/2,it=(I-F)/2;h([H,F,q-2,I],.3,G-2.5,P),h([H,F,q+.8,I],G-2.5,G,v);let st=tt(q-2,J,Math.PI/2);W(st,-it,it,2,G-3,3,0);for(let gt of[-1,1])h([gt*4-3.4,1.8,gt*4+3.4,4],61,93,P,0,st);let mt=H+14,It=Ke.tv;h([mt-2,J-It.w/2,mt+1.6,J+It.w/2],G+5,G+5+It.h,C,1),h([mt-9,J-22,mt+11,J+22],G,G+1.2,C),h([mt-1.5,J-5,mt+1,J+5],G+1,G+6,C),h([mt+1.6,J-It.w/2+3,mt+1.8,J+It.w/2-3],G+9,G+2+It.h,l(723984,{roughness:.1})),Q=g(q-9,G,J+2)}{let{x:F,y:I,d:G,h:J}=Ke.corner,it=A+.8,st=E+.8,mt=it+G,It=[[it,st],[F,st],[F,st+G],[mt,I],[it,I]];p(It,.3,J-2.5,P),p(It.map(([lt,wt])=>[lt+(lt>it?.8:0),wt]),J-2.5,J,v);let gt=mt,k=I,jt=F,Xt=st+G,Kt=Math.hypot(jt-gt,Xt-k),Wt=tt((gt+jt)/2,(k+Xt)/2,Math.atan2(k-Xt,jt-gt));W(Wt,-Kt/2+.6,Kt/2-.6,2,J-3,5,0);for(let lt of[-1,1])h([lt*4-3.4,1.8,lt*4+3.4,4],62,93,P,0,Wt);let ht=(lt,wt,L,M,rt,Pt)=>{let pt=new Xe(wt,rt-M,24,1),Lt=pt.attributes.position;for(let Et=0;Et<Lt.count;Et++)Lt.setZ(Et,Pt(Lt.getX(Et)+L));pt.computeVertexNormals();let Dt=u(pt,X(lt,{alphaTest:.5,roughness:.9}),L,(M+rt)/2,0,Wt);Dt.castShadow=!1,Dt.visible=!1,z[lt].mesh=Dt};ht("szalik",26,-Kt/2+21.5,104,194,()=>2.4),ht("koszulka",68,20,90,194,lt=>2.6+3*Math.max(0,Math.cos((lt-18)/30*Math.PI/2)))}{let{rect:[F,I,G,J],h:it}=Ke.desk;h([F,I,G,J],it-2.5,it,C,1);for(let ht of[F+14,G-14])h([ht-3.5,I+2,ht+3.5,J-2],.4,3.5,C),h([ht-4,I+22,ht+4,I+30],3,it-2,C);let st=F+76;h([st-31,I+14,st+31,I+17],it+5,it+38,C,.8),h([st-30,I+17,st+30,I+17.3],it+6.5,it+37,l(789777,{roughness:.12})),h([st-12,I+6,st+12,I+24],it,it+1,P),h([st-2.5,I+12,st+2.5,I+15],it+1,it+12,P);let mt=l(4869460,{roughness:.4,metalness:.25}),It=F+25,gt=I+15,k=it+2.4,jt=(ht,lt=.75)=>new pn({color:new re().setHSL(ht*.83,.9,.5).multiplyScalar(lt)});h([It-15,gt+1,It+15,gt+23],it,k,C,.8),h([It-17.7,gt,It+17.7,gt+25.9],k,k+2.2,mt,.7);for(let ht=0;ht<15;ht++){let lt=It-16+ht*2.15,wt=jt(ht/14);h([lt,gt+6.2,lt+2.1,gt+16.6],k+2.2,k+2.35,wt).castShadow=!1;for(let L=0;L<5;L++)h([lt+.25,gt+6.4+L*2.05,lt+1.85,gt+8+L*2.05],k+2.35,k+2.7,C);h([It-17+ht*2.27,gt+25.7,It-14.8+ht*2.27,gt+26.2],k+.3,k+1,jt(ht/14,1)).castShadow=!1}h([It-6,gt+17.8,It+5,gt+24.4],k+2.2,k+2.35,l(3685185,{roughness:.3}));let Xt=new Ce;Xt.position.set(It,k+2,gt+2.4),Xt.rotation.x=-.32,a.add(Xt);for(let[ht,lt,wt,L,M]of[[35.4,23,.8,0,mt],[34.6,20.6,.2,.45,l(1316895,{roughness:.12})]])u(new Pe(ht,lt,wt),M,0,12,L,Xt);h([st-25,I+30,st+18,I+44],it,it+2.4,l(2368810),.8);for(let ht=0;ht<4;ht++)for(let lt=0;lt<14;lt++)h([st-24+lt*2.95,I+31+ht*3.1,st-21.6+lt*2.95,I+33.5+ht*3.1],it+2.4,it+3,P);h([G-28,I+27,G-1,I+57],it,it+.4,U,0),h([G-27.2,I+27.8,G-1.8,I+56.2],it+.1,it+.6,l(2302246,{roughness:1})),u(new Oe(1,16,10).scale(3,1.8,5),P,G-14,it+1.6,I+41);let Kt=F+6,Wt=I+8;d([Kt,it,Wt],[Kt,it+52,Wt],1,C),d([Kt,it+52,Wt],[Kt+6,it+78,Wt+12],1,C),d([Kt+6,it+78,Wt+12],[Kt+20,it+74,Wt+34],1.4,C)}{let{x:F,y:I}=Ke.chair,G=l(1908001,{roughness:.4});_(F,I,C,P,32),h([F-26,I-26,F+26,I+22],42,52,G,4);for(let it of[-1,1])h([F+it*31-3.5,I-14,F+it*31+3.5,I+12],64,67,C,1.2),d([F+it*26,47,I],[F+it*31,64,I],1.6,C);let J=it=>new Ie([[-18,0],[18,0],[25,26],[25,46],[16,58],[15,78],[9,84],[-9,84],[-15,78],[-16,58],[-25,46],[-25,26]].map(([st,mt])=>new Ft(st*it,42+(mt-42)*it)));for(let[it,st,mt,It]of[[1,5,R,1.5],[.955,8,G,0]]){let gt=u(new We(J(it),{depth:st,bevelEnabled:!1}),mt,F,48,I+19+It);gt.rotation.x=.16}}{let{xs:F,z:I,w:G,h:J}=Ke.posters;F.forEach((it,st)=>b("s",E,it,I,G,J,R,X(`plakat_${st+1}`,{roughness:.6}),.2));for(let[it,st]of Ke.switches)h([it,E+.4,st,E+1.6],110,118,R)}{let[F,I,G,J]=Ke.sofa,it=l(10397101,{roughness:1}),st=7;for(let[It,gt]of[[I,I+st],[J-st,J]])h([F,It,G-8,gt],1,60,it,3);h([F+5,I+st,G-4,J-st],3,43,it,3);let mt=(J-I-2*st)/3;for(let It=0;It<3;It++)for(let[gt,k,jt]of[[43,60,0],[59,77,3]])h([G-24+jt,I+st+It*mt,G-5,I+st+(It+1)*mt],gt,k,it,4);h([G-7,I+6,G-1,J-3],3,78,it,2),h([F+3.5,I+st+2,G-22,J-st-1],30,45,l(3816769,{roughness:1}),2.5)}{let{y:F,z:I,w:G,h:J}=Ke.graffiti;b("w",x,F,I,G,J,R,X("obraz",{roughness:.35}),.2)}{let F=c($e(256,256,gt=>{gt.fillStyle="#1c1c1f",gt.fillRect(0,0,256,256);for(let k=0;k<3e3;k++)gt.fillStyle=k%2?"rgba(70,70,76,.28)":"rgba(0,0,0,.3)",gt.fillRect(o()*256,o()*256,2,5)}),{roughness:1});f(Ke.rug.r,Ke.rug.r,2.6,F,Ke.rug.x,.4,Ke.rug.y);let{x:I,y:G,a:J,h:it}=Ke.table,st=J/2,mt=1.1;h([I-st,G-st,I+st,G+st],it-2.5,it,l(2303533,{roughness:.35}));for(let gt of[-1,1]){for(let k of[-1,1])h([I+gt*(st-mt)-mt,G+k*(st-mt)-mt,I+gt*(st-mt)+mt,G+k*(st-mt)+mt],3,it-2,C);h([I-st,G+gt*(st-mt)-mt,I+st,G+gt*(st-mt)+mt],3,5,C),h([I+gt*(st-mt)-mt,G-st,I+gt*(st-mt)+mt,G+st],3,5,C)}let It=c($e(512,512,gt=>{gt.clearRect(0,0,512,512),gt.lineWidth=4;for(let k=0;k<150;k++){let jt=o()*6.283,Xt=jt+.5+o()*1.3,Kt=60+o()*185,Wt=40+o()*205;gt.strokeStyle=k%3?"#cbb8a6":"#efe8df",gt.beginPath(),gt.moveTo(256+Math.cos(jt)*Kt,256+Math.sin(jt)*Kt),gt.quadraticCurveTo(256+Math.cos((jt+Xt)/2)*235,256+Math.sin((jt+Xt)/2)*235,256+Math.cos(Xt)*Wt,256+Math.sin(Xt)*Wt),gt.stroke()}for(let k of[40,120,190,246])gt.beginPath(),gt.arc(256,256,k,0,7),gt.stroke()}),{alphaTest:.4,side:we});u(new Oi(21,48).rotateX(-Math.PI/2),It,I,it+.5,G).castShadow=!1,u(new Ue(11.5,9.5,32,28,1,!0),l(2237223,{side:we}),Ke.basket.x,16.4,Ke.basket.y),m(Ke.blind,S,-1,l(4880299,{roughness:1}),w)}let N=new Ce;N.userData.tap=["lamp","pasek_pd"],i.add(N);let $=new pe({color:15132392,roughness:.6,emissive:0});{let{x:F,y:I}=Ke.strip,G=e-.4,J=u(new Pe(1.6,G,2.6),$,F,G/2+.2,I,N);J.rotation.y=Math.PI/4,J.castShadow=!1,u(new Pe(20,G,20),mr,F-7,G/2+.2,I-7,N).castShadow=!1}let O=Ke.lamp,j=new Ce;j.userData.tap=["room","pokoj_pd"],i.add(j);let K=new pe({color:16052714,roughness:.4,emissive:0});{let F=l(10719352,{roughness:.4,metalness:.35}),I=[];I.push(f(8,8,3.5,F,O.x,e-4,O.y,j),d([O.x,O.z+34,O.y],[O.x,e-3,O.y],.5,w,j)),I.push(f(7.5,9,13,F,O.x,O.z+20,O.y,j));for(let J=0;J<4;J++)I.push(u(new cn(8.6,.8,8,32).rotateX(Math.PI/2),F,O.x,O.z+22+J*3,O.y,j));let G=[[0,-16],[7,-14.5],[12.5,-10],[15.5,-3],[15.5,3],[12.5,10],[9.5,15],[8.5,21]].map(J=>new Ft(...J));I.push(u(new _s(new xs(G).getPoints(36),40),new pe({color:15265778,transparent:!0,opacity:.28,roughness:.05,side:we,depthWrite:!1}),O.x,O.z,O.y,j));for(let J=0;J<26;J++){let it=()=>{let It=o()*6.283,gt=o()*2-1,k=11*Math.sqrt(1-gt*gt);return[O.x+Math.cos(It)*k,O.z+gt*11,O.y+Math.sin(It)*k]},st=it(),mt=it();I.push(d(st,st.map((It,gt)=>It+(mt[gt]-It)*.45),.13,w,j))}I.push(u(new Oe(5,20,16),K,O.x,O.z,O.y,j));for(let J of I)J.castShadow=!1}let ct={bulb:On(i,O.x,O.z,O.y),on:!1,rgb:[255,255,255],power:0},_t={bulb:On(i,Ke.strip.x-13,e/2,Ke.strip.y-13),on:!1,rgb:[255,255,255],power:0},dt=(F,I,G,J,it,st)=>{Object.assign(F,{on:J,rgb:it,power:G*(.3+.7*st)}),F.bulb.set(J,it,F.power),I.emissive.setRGB(...it.map(mt=>mt/255),me),I.emissiveIntensity=J?.4+.6*st:0,St()},St=()=>{let F=[ct,_t].reduce((I,G)=>I+(G.on?G.power:0),0);y(F?n.eye("pokoj_pd",F*O.adapt):1,Ti([ct,_t],.004),[s])},ot=null,B=F=>{ot?.image.height!==F?.length&&(ot?.dispose(),ot=F&&new ti(new Uint8Array(F.length*4),1,F.length),ot&&(ot.colorSpace=me,ot.magFilter=ot.minFilter=dn),!$.emissiveMap!=!ot&&($.needsUpdate=!0),$.emissiveMap=ot),$.color.set(F?2763308:15132392),F&&(F.forEach((I,G)=>ot.image.data.set([...I,255],G*4)),ot.needsUpdate=!0)};return{setTime:Q,setPicture(F,I){let{material:G,mesh:J}=z[F];G.map=G.emissiveMap=I,J&&(J.visible=!0)},refreshShadows(){ct.bulb.refresh(),_t.bulb.refresh()},setCeiling(F,I,G=1){dt(ct,K,O.power,F,I,G)},adapt:St,setStrip(F,I,G=1){B(null),dt(_t,$,Ke.strip.power,F,I,G)},setLeds(F){_t.on||dt(_t,$,Ke.strip.power,!0,[255,255,255],1),B(F),$.emissive.set(16777215),$.emissiveIntensity=1;let I=[0,1,2].map(J=>F.reduce((it,st)=>it+st[J],0)/F.length),G=Math.max(...I);_t.rgb=G?I.map(J=>J*255/G):[0,0,0],_t.power=Ke.strip.power*Math.min(1,G/128),_t.bulb.tint(_t.rgb,_t.power),St()}}}function Kp({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=53,o=()=>(r=r*16807%2147483647)/2147483647,{mat:a,textured:l,add:c,tub:u,box:h,cyl:f,rod:d,paintWalls:p,respond:b,isLamp:m}=Zn({root:i,mat:t,wallHeight:e,room:"lazienka"}),[g,_,T,y]=Ln.room,A=a(16118767,{roughness:.2}),E=a(15855596,{roughness:.3}),x=a(13027789,{roughness:.25,metalness:.3}),S=a(13672524,{roughness:.3,metalness:.25}),R=a(1842206,{roughness:.5}),v=a(13673062,{roughness:.6}),P=({base:W,joint:tt,vein:N,waves:$})=>{let O=l($e(1080,1620,(j,K,ct)=>{let _t=K/2,dt=ct/9;for(let St=0;St<2;St++)for(let ot=0;ot<9;ot++){let B=St*_t,F=ot*dt;j.save(),j.beginPath(),j.rect(B,F,_t,dt),j.clip(),j.fillStyle=W,j.fillRect(B,F,_t,dt);for(let I=0;I<10;I++){j.save(),j.translate(B+o()*_t,F+o()*dt),j.scale(_t*(.1+o()*.2),dt*(.2+o()*.4));let G=j.createRadialGradient(0,0,0,0,0,1),J=o()<.5?"60,50,46":"255,250,244";G.addColorStop(0,`rgba(${J},.05)`),G.addColorStop(1,`rgba(${J},0)`),j.fillStyle=G,j.fillRect(-1,-1,2,2),j.restore()}for(let I=0;I<N.n;I++){let G=B+o()*_t,J=F+o()*dt;j.strokeStyle=I%5?N.color:N.warm,j.lineWidth=.8+o()*1.6,j.beginPath(),j.moveTo(G,J);for(let it=0;it<7;it++)G+=8+o()*22,J+=o()*44-20,j.lineTo(G,J);j.stroke()}if($)for(let I=0;I<8;I++){let G=B+o()*_t,J=F+dt*(.3+o()*.6);j.strokeStyle="rgba(120,112,106,.2)",j.lineWidth=4,j.beginPath(),j.moveTo(G-34,J+34),j.lineTo(G,J),j.lineTo(G+34,J+34),j.stroke()}j.restore()}j.fillStyle=tt;for(let St=0;St<=9;St++)j.fillRect(0,St*dt-1.5,K,3);for(let St=0;St<=2;St++)j.fillRect(St*_t-1.5,0,3,ct)}),{roughness:.35,side:we});return O.map.wrapS=O.map.wrapT=Tn,O.userData={w:180,h:270},O},C={base:"#dedad5",joint:"#8d857d",vein:{n:2,color:"rgba(255,255,255,.5)",warm:"rgba(170,160,150,.35)"}},w=P(C),U=P({...C,waves:!0}),Z=P({base:"#635957",joint:"#3d3634",vein:{n:7,color:"rgba(214,206,202,.42)",warm:"rgba(196,142,104,.55)"}});p(Ln.walls.map(W=>({...W,tile:W.dark?Z:W.n==="w"?U:w})));let z=a(9069895,{roughness:.25}),Y=Ln.band;for(let{n:W,at:tt,span:[N,$],open:O}of Ln.walls)for(let[j,K]of O&&!O[3]?[[N,O[0]-6],[O[1]+6,$]]:[[N,$]]){let ct=W==="s"||W==="e"?[tt+.3,tt+.9]:[tt-.9,tt-.3];h(W==="s"||W==="n"?[j,ct[0],K,ct[1]]:[ct[0],j,ct[1],K],Y,Y+2,z).castShadow=!1}let X=(W,tt,N)=>{let $=h(W,tt,N,w),{position:O,uv:j,normal:K}=$.geometry.attributes;for(let ct=0;ct<O.count;ct++)j.setXY(ct,((Math.abs(K.getX(ct))>.5?O.getZ(ct):O.getX(ct))+30)/180,(Math.abs(K.getY(ct))>.5?O.getZ(ct)+14:O.getY(ct)+(N-tt)/2)/270);return $};{let{rect:[W,tt,N,$],h:O}=Ln.bath,j=[W,tt,N,$];X([W,$-3,T-.5,$-.8],.3,O-3.4),X([N,tt,T-.5,$-3],.3,O-2),u(j,6,O,17,6,9,A),f(3,3,.8,x,N-34,17,(tt+$)/2);let K=c(new Ue(3.4,3.4,1,24).rotateZ(Math.PI/2),x,W+6.4,O-11,(tt+$)/2);K.castShadow=!1;let{x:ct,shower:_t,z:dt}=Ln.mixer;h([ct-14,_+3,ct+14,_+8],dt-2.5,dt+2.5,S,.8);for(let ot of[-1,1])h([ct+ot*9-3,_+.5,ct+ot*9+3,_+4],dt-3,dt+3,S);h([ct-2,_+7,ct+2,_+19],dt-4.6,dt-2.6,S),h([_t-2,_+.5,_t+2,_+5],dt+4,dt+9,S),d([_t,dt-2,_+6],[_t,dt+20,_+9],1.1,S),h([_t-3,_+7,_t+3,_+11],dt+18,dt+27,S,1);let St=[[_t,dt-2,_+6],[_t-3,dt-26,_+14],[_t+2,O-34,_+26],[_t+15,O-33,_+28],[ct-4,dt-28,_+13],[ct-3,dt-3,_+6]];c(new Xn(new xi(St.map(ot=>new nt(...ot))),48,.7,8),S)}{let{rect:[W,tt,N,$],bottom:O,top:j}=Ln.vanity,K=(tt+$)/2,ct=l($e(256,256,B=>{B.fillStyle="#8f8a84",B.fillRect(0,0,256,256);for(let F=0;F<400;F++)B.fillStyle=F%2?"rgba(200,195,188,.12)":"rgba(70,64,58,.12)",B.beginPath(),B.ellipse(o()*256,o()*256,3+o()*16,2+o()*9,o()*3,0,7),B.fill()}),{roughness:.7});h([W+2,tt,N,$],O,j-3,ct),h([W-.5,tt-.5,N,$+.5],j-3,j,ct);let _t=(O+j-3)/2;for(let[B,F]of[[O,_t-.4],[_t+.4,j-3.4]]){h([W,tt+.3,W+2,$-.3],B,F,E);let I=F-7;d([W-3,I,K-13],[W-3,I,K+13],.7,x);for(let G of[-12,12])h([W-3,K+G-1,W,K+G+1],I-.7,I+.7,x)}u([W+4,K-25,W+38,K+25],j,j+14,j+3,1.6,9,A),f(3,3,1,x,W+22,j+3,K),h([N-7,K-2.2,N-2.6,K+2.2],j,j+29,S,.4),h([N-20,K-2,N-3,K+2],j+21,j+23.4,S,.4),h([N-9,K-2,N-3,K+2],j+29.6,j+31,S,.4);let dt=$-9,St=N-14;f(4,4,12,a(12163682,{roughness:.2,transparent:!0,opacity:.85}),St,j,dt),f(1.4,2.2,3,S,St,j+12,dt),d([St,j+14,dt],[St,j+19,dt],.6,S),d([St,j+19,dt],[St-6,j+19,dt],.6,S);let ot=Ln.mirror;h([T-3,ot.y-ot.w/2,T-.5,ot.y+ot.w/2],ot.z-ot.h/2,ot.z+ot.h/2,x),h([T-3.3,ot.y-ot.w/2+.4,T-3,ot.y+ot.w/2-.4],ot.z-ot.h/2+.4,ot.z+ot.h/2-.4,a(11977416,{roughness:.08}));for(let[B,F]of Ln.switches)h([T-1.6,B,T-.4,F],101,109,E)}{let{rect:[W,tt,N,$],h:O}=Ln.cistern,{y:j,len:K,width:ct,top:_t}=Ln.toilet;X([W,tt,N,$],.3,O);for(let I of[tt,$])h([N-.5,I-.5,N+.4,I+.5],.3,O,z);h([N-.5,tt,N+.4,$],O-.6,O+.3,z),h([N,j-12,N+1,j+12],85,101,E,.4),h([N+1,j-8,N+1.4,j+4],91,95,A),h([N+1,j+4.6,N+1.4,j+8.6],91,95,A);let dt=K*.42,St=I=>{let G=new Ie;return G.moveTo(0,-ct*.46*I),G.lineTo(dt*I,-ct/2*I),G.absellipse(dt*I,0,(K-dt)*I,ct/2*I,-Math.PI/2,Math.PI/2),G.lineTo(0,ct*.46*I),G.closePath(),G},ot=(I,G,J,it)=>c(new We(St(I),{depth:J-G,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2),it,N+.6,J,j);for(let I=0;I<10;I++){let G=I/9;ot(.55+.43*Math.sin(G*Math.PI/2),9+G*27,12.2+G*27,A)}ot(1,_t-3.4,_t-1.8,E),ot(1.01,_t-1.4,_t+.6,E),f(5.5,5.5,7,a(11022922,{roughness:.3}),W+11,O+.3,j+4),f(5.8,5.8,1.2,S,W+11,O+7.3,j+4);let{x:B,y:F}=Ln.paper;d([B,1,F],[B,66,F],.5,S),c(new cn(8,.5,8,28).rotateX(Math.PI/2),S,B,1.4,F),c(new cn(6.6,.4,8,28).rotateX(Math.PI/2),S,B,32,F),f(5.4,5.4,10,E,B,2,F),c(new Ue(5.4,5.4,10,28).rotateX(Math.PI/2),E,B+4,56,F)}{let{rect:[W,tt,N,$],h:O}=Ln.rack;for(let F of[W,N-2.4])for(let I of[tt,$-2.4])h([F,I,F+2.4,I+2.4],.3,O,v);for(let F of[14,46,O-2]){for(let I of[tt+.4,$-2])h([W,I,N,I+1.6],F-2.6,F,v);for(let I=0;I<6;I++)h([W+1+I*5.2,tt,W+4.4+I*5.2,$],F,F+1.4,v)}h([W+4,tt+5,N-4,$-5],15.4,34,E,1);let j=(W+N)/2,K=(tt+$)/2,ct=[];f(6.5,5,11,R,j,O-.6,K);for(let F=0;F<70;F++){let I=o()*6.283,G=5+o()*17,J=30+o()*26,it=(st,mt)=>new nt(Math.max(g+2-j,Math.cos(I)*G*st),mt*J,Math.sin(I)*G*st);ct.push(new Xn(new xi([it(.12,0),it(.3,.55),it(1,1-G/90)]),6,.32,4))}c(ss(ct),a(5929541,{roughness:.9}),j,O+9,K);let[_t,dt,St,ot]=Ln.rug,B=a(1918807,{roughness:1});h(Ln.rug,.4,1.8,B,.5);for(let F=dt+2.6;F<ot-1;F+=4.2)h([_t+1,F-1.7,St-1,F+1.7],1,3,B,.95)}{let{rect:[W,tt,N,$],h:O,glass:j,column:K}=Ln.shower;u([W,tt,N,$],.3,O,2.4,4,3,A),f(5,5,.6,x,W+45,2.4,tt+45);let ct=a(12572378,{transparent:!0,opacity:.2,roughness:.05,depthWrite:!1});for(let ot of[[N-2.4,tt+2,N-1.8,$-2],[W+2,tt+1.8,N-2,tt+2.4]])h(ot,O+1,j,ct).castShadow=!1;for(let[ot,B]of[[N-2,$-2],[W+1.4,tt+2],[N-2,tt+2]])h([ot-1.3,B-1.3,ot+1.3,B+1.3],O,j,x);let _t=(W+N)/2,dt=(tt+$)/2;h([_t-.5,tt+1.5,_t+.5,tt+2.7],O+1,j,x),h([N-2.7,dt-.5,N-1.5,dt+.5],O+1,j,x);for(let ot of[0,1])h(ot?[N-3,tt+1,N-1,$]:[W,tt+1,N-1,tt+3],O,O+1.6,x);c(new Oe(1.8,16,12),x,N-.6,105,tt+14),c(new Oe(1.8,16,12),x,N-14,105,tt+.4);let St=y-6;d([K,100,St],[K,212,St],1.1,x),h([K-14,St-2.2,K+14,St+2.2],98,102.4,x,1.6);for(let ot of[-8,8])d([K+ot,100,St],[K+ot,100,y-.5],1.6,x);c(new Xn(new xi([[K,211,St],[K,219,St-5],[K,220,St-22],[K,217,St-33],[K,207,St-36]].map(ot=>new nt(...ot))),24,1.1,10),x),f(12,12.5,1.4,x,K,205,St-36),d([K,190,St],[K,190,y-.5],1,x),d([K-2,124,St-3],[K+3,130,St-12],1.2,x),c(new Ue(5,4.4,2,24).rotateX(1),x,K+3,129,St-14)}{let tt=g-4,N=a(5583420,{roughness:.7}),$=a(5008198,{roughness:.8});f(5.5,4.6,10,R,tt,163,366);for(let O=0;O<6;O++){let j=O*1.05,K=7+O%3*3;c(new Oe(1,14,10).scale(6.5,.7,3.6),O%2?N:$,tt+Math.cos(j)*4,177+K,366+Math.sin(j)*K).rotation.set(0,-j,.6),d([tt,172,366],[tt+Math.cos(j)*3,176+K,366+Math.sin(j)*(K-2)],.35,$)}f(5.2,5.2,11,E,tt,163,342);for(let O=0;O<9;O++)c(new rr(2.4,1),O%3?A:$,tt+Math.cos(O*2.4)*3.6,163+12.5+O%2*1.5,342+Math.sin(O*2.4)*3.6);for(let O of[323,402]){f(3.8,3.4,6,E,tt,163,O);for(let j=0;j<9;j++)d([tt,168,O],[tt+Math.cos(j*.7)*2.6,176+j%3*2,O+Math.sin(j*.7)*2.6],.5,j%3?a(9404334):$)}}let H=new pe({color:16118508,roughness:.4,emissive:0});for(let[W,tt]of Ln.pendants){let N=[],$=[[4,0],[11,-17],[7.5,-25]];for(let K=0;K<12;K++){let ct=K/12*6.283,_t=([dt,St])=>new nt(Math.cos(ct)*dt,St,Math.sin(ct)*dt);for(let dt=0;dt<2;dt++)N.push(new Xn(new gs(_t($[dt]),_t($[dt+1])),1,.35,5))}for(let[K,ct]of[$[0],$[2]])N.push(new cn(K,.45,6,32).rotateX(Math.PI/2).translate(0,ct,0));let O=216,j=[c(ss(N),S,W,O,tt),f(3,3,9,S,W,O-8,tt),d([W,O,tt],[W,e-4,tt],.5,R),f(6,6,3,R,W,e-4.5,tt),c(new Oe(4,20,16),H,W,O-14,tt)];m(...j)}let q=Ln.lamp,Q=On(i,q.x,q.z,q.y);return{refreshShadows:Q.refresh,setCeiling(W,tt,N=1){let $=q.power*(.3+.7*N);Q.set(W,tt,$),H.emissive.setRGB(...tt.map(O=>O/255),me),H.emissiveIntensity=W?.4+.6*N:0,b(W?n.eye("lazienka",$*q.adapt):1,Ti([{on:W,rgb:tt,power:$}],.005),[s])}}}function Qp({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=87,o=()=>(r=r*16807%2147483647)/2147483647,{mat:a,textured:l,add:c,box:u,cyl:h,rod:f,paintWalls:d,respond:p,isLamp:b}=Zn({root:i,mat:t,wallHeight:e,room:"wiatrolap"}),[m,,g,_]=ni.room,T=a(3421755,{roughness:.6}),y=a(14931656,{roughness:.85}),A=a(13870438,{roughness:.6}),E=a(1710620,{roughness:.6});d(ni.walls);{let{rect:[v,P,C,w],h:U,split:Z}=ni.cabinet,{y1:z,h:Y,panel:X,rail:[H,q]}=ni.bench;u([v,P,C-2,w-3],.3,U-2,T);for(let W of[.3,Z,U-2.2])u([v,P-.4,C+.4,w-2.4],W,W+2.2,A);u([C-2,P+.4,C,w-3],Z+2.6,U-2.6,T),u([C-2,P+.4,C,w-3],2.8,Z-.4,T),u([C,P+9,C+.4,w-11],16,Z-19,a(11124939,{roughness:.08}));for(let[W,tt]of[[Y,80],[80,114],[114,146],[146,Z],[Z,U]])u([v+.5,w-3.4,C-.8,w],W+.2,tt-.2,y,1.5);let Q=(w+z)/2;u([v,w,C-2,z],.3,Y-6,T),u([v,w,C,z+.4],Y-6,Y-4.4,A),u([v,w,C,z+.4],.3,1.8,A);for(let[W,tt]of[[w,Q],[Q,z]]){u([C-2,W+.3,C,tt-.3],2.2,Y-6.4,T),u([v,W+.15,C+.4,tt-.15],Y-4.4,Y,y,1.6);for(let[N,$]of[[Y,86],[86,124],[124,H],[q,X]])u([v,W+.15,v+4,tt-.15],N+.2,$-.2,y,1.7)}u([v,w,v+3,z],H,q,A).userData.keep=!0;for(let W=0;W<6;W++){let tt=w+9+W*(z-w-18)/5,N=v+3;u([N,tt-.8,N+.6,tt+.8],H+4,q-3,E),f([N,q-4,tt],[N+4.5,q-1,tt],.5,E),f([N,H+6,tt],[N+3.5,H+7.5,tt],.5,E),c(new Oe(.9,10,8),E,N+4.5,q-1,tt)}}{let{x:v,y:P}=ni.vase,C=[],w=[14865076,12160872];c(new _s([[0,0],[6.5,0],[8,8],[7.4,20],[5.6,31],[6.2,34]].map(Z=>new Ft(...Z)),8),a(15855595,{roughness:.4,flatShading:!0,side:we}),v,.3,P);let U=[[],[]];for(let Z=0;Z<11;Z++){let z=Z*2.4,Y=5+Z%4*2.6,X=92-Z%5*7,H=new nt(Math.max(-11,Math.cos(z)*Y),X,Math.sin(z)*Y),q=new nt(0,28,0);C.push(new Xn(new gs(q,H),1,.3,5));for(let Q=0;Q<26;Q++){let W=.52+.5*Q/26,tt=q.clone().lerp(H,W),N=Q*2.4,$=4.6*Math.sin(Math.PI*Math.min(1,(W-.46)/.62))+.8;U[Z%3?0:1].push(new Xn(new gs(tt,tt.clone().add(new nt(Math.cos(N)*$,7,Math.sin(N)*$))),1,.55,4))}}c(ss(C),a(13085548),v,0,P),U.forEach((Z,z)=>c(ss(Z),a(w[z],{roughness:1}),v,0,P))}{let v=l($e(512,280,(z,Y,X)=>{z.fillStyle="#b9a67a",z.fillRect(0,0,Y,X),z.strokeStyle="#ddd2ba",z.lineCap="round";for(let H=0;H<26;H++){z.save(),z.translate(H%7*82+Math.floor(H/7)%2*40,Math.floor(H/7)*82+30),z.rotate(o()*6.283),z.lineWidth=4,z.beginPath(),z.moveTo(-46,0),z.quadraticCurveTo(0,-8,46,0),z.stroke(),z.lineWidth=6;for(let q=-4;q<5;q++)for(let Q of[-1,1]){let W=26-Math.abs(q)*3.4;z.beginPath(),z.moveTo(q*10,-3),z.lineTo(q*10+12,Q*W-3),z.stroke()}z.restore()}}),{roughness:1}),P=([z,Y,X,H],q,Q)=>{let W=c(new Xe(X-z,H-Y).rotateX(-Math.PI/2),Q,(z+X)/2,q,(Y+H)/2);W.castShadow=!1};u(ni.mats.leaves,.4,1.2,a(12166778,{roughness:1})),P(ni.mats.leaves,1.3,v),u(ni.mats.entrance,.4,1.2,a(2105636,{roughness:1}));let[C,w,U,Z]=ni.mats.entrance;u([C+3,w+3,U-3,Z-3],1,1.6,a(2895153,{roughness:1}))}for(let[v,[P,C]]of ni.charms.entries())f([P,C+6,_-1.4],[P,C+22,_-1.4],.3,a(v?3108755:12169892)),c(new Ue(6,6,1.4,v?9:28).rotateX(Math.PI/2),v?a(4166589,{roughness:.3}):a(14011318,{roughness:.3}),P,C,_-1.4),c(new Ue(3.6,3.6,.6,28).rotateX(Math.PI/2),v?a(10474214,{roughness:.3}):a(10850146),P,C,_-2.3);u([ni.switches[0],_-1.6,ni.switches[1],_-.4],101,109,E),u([675,_-1.6,683,_-.4],26,34,E);{let{y0:v,y1:P,z:C}=ni.keys;u([g-1.6,v,g-.4,P],C,C+3,E);for(let w=v+3;w<P;w+=5)f([g-1.4,C,w],[g-3.4,C-2,w],.4,E)}let x=ni.plafon,S=new pe({color:16052974,roughness:.4,transparent:!0,opacity:.4,emissive:0});b(h(x.r,x.r-2,6,S,x.x,e-7,x.y),c(new cn(x.r,.9,10,64).rotateX(Math.PI/2),a(16052974,{roughness:.4}),x.x,e-1,x.y));let R=On(i,x.x,e-12,x.y);return{refreshShadows:R.refresh,setCeiling(v,P,C=1){let w=x.power*(.3+.7*C);R.set(v,P,w),S.emissive.setRGB(...P.map(U=>U/255),me),S.emissiveIntensity=v?.5+.5*C:0,S.opacity=v?.75:.4,p(v?n.eye("wiatrolap",w*x.adapt):1,Ti([{on:v,rgb:P,power:w}],.005),[s])}}}function tm({root:i,mat:t,wallHeight:e,floor:n,ambient:s}){let{mat:r,add:o,box:a,cyl:l,rod:c,paintWalls:u,respond:h,isLamp:f}=Zn({root:i,mat:t,wallHeight:e,room:"garderoba"}),d=r(15328993,{roughness:.85}),p=r(4396863,{roughness:.12,metalness:.15}),b=r(12172480,{roughness:.3,metalness:.4}),m=r(13617859,{roughness:.8});u(Ta.walls);{let{rect:[y,A,E,x],h:S}=Ta.facing,R=(A+x)/2;a([y,A,E-6,x],.3,7,m),a([y,A,E-2,x],7,S,d),a([E-1.8,A+.2,E,R-.2],7.4,S-.2,d),a([E-1.8,R+.2,E-.4,x-.2],7.4,S-.2,b),a([E-.4,R+.5,E,x-.5],7.8,S-.6,r(11124939,{roughness:.08})),a([E+1.6,R-5,E+2.8,R-3.6],78,146,b);for(let v of[82,142])c([E,v,R-4.3],[E+2,v,R-4.3],.5,b)}{let{rect:[y,A,E,x],h:S}=Ta.left,R=(y+E)/2;a([y,A+6,E,x],.3,7,m),a([y,A+2,E,x],7,S,d);for(let[v,P]of[[y,y+1.8],[E-1.8,E]])a([v,A,P,A+2],7,S,d);for(let[v,P]of[[y+2,R-.2],[R+.2,E-2]])a([v,A+.2,P,A+2],7.4,S-.2,p)}let g=Ta.lamp,_=new pe({color:16184302,roughness:.4,emissive:0,side:we});f(l(5,5,3,d,g.x,e-4,g.y),c([g.x,g.z+24,g.y],[g.x,e-4,g.y],.3,b),o(new _s([[2.2,24],[3.6,23],[6.4,16],[8.4,8],[9,2],[8.4,0]].map(y=>new Ft(...y)),40),_,g.x,g.z,g.y));let T=On(i,g.x,g.z+2,g.y);return{refreshShadows:T.refresh,setCeiling(y,A,E=1){let x=g.power*(.3+.7*E);T.set(y,A,x),_.emissive.setRGB(...A.map(S=>S/255),me),_.emissiveIntensity=y?.5+.5*E:0,h(y?s.eye("garderoba",x*g.adapt):1,Ti([{on:y,rgb:A,power:x}],.005),[n])}}}function em(i,[t,e,n],s=[]){let r={uLampInv:{value:new Le},uLampAt:{value:new nt(t,n,e)},uLampColor:{value:new re(0,0,0)}},o=c=>Number(c).toFixed(2),a=s.map(([c,u,h,f,d])=>`shade *= lampGap(vLampP, vec4(${o(c)}, ${o(u)}, ${o(h)}, ${o(f)}), ${o(d)});`).join(`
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
            ${a}
            float facing = max(dot(mat3(uLampInv) * inverseTransformDirection(normal, viewMatrix), toLamp / far), 0.0);
            totalEmissiveRadiance += diffuseColor.rgb * uLampColor * (0.16 + shade * facing * pow(130.0 / max(far, 40.0), 0.6));
          }`)},c.customProgramCacheKey=()=>h+"|lamp"+a,c.needsUpdate=!0},set(c,u,h){r.uLampColor.value.setRGB(...u.map(f=>f/255),me).multiplyScalar(c?h:0)}}}function nm({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,box:r,cyl:o,paintWalls:a,materials:l,isLamp:c}=Zn({root:i,mat:t,wallHeight:e,room:"spizarnia"}),u=s(9409947,{roughness:.45,metalness:.35}),h=s(13216636,{roughness:.9}),f=s(1908257),d=[];a(hh.walls);for(let{rect:[T,y,A,E],h:x,shelves:S,side:R}of hh.racks){let C=(...w)=>{r(...w).userData.stands=R};for(let[w,U]of[[T,1],[A,-1]])for(let[Z,z]of[[y,1],[E,-1]]){let Y=(O,j,K)=>j>0?[O,O+K]:[O-K,O],[X,H]=Y(w,U,3.5),[q,Q]=Y(Z,z,.35),[W,tt]=Y(w,U,.35),[N,$]=Y(Z,z,3.5);C([X,q,H,Q],1,x,u),C([W,N,tt,$],1,x,u),C([X,N,H,$],.3,1,f)}for(let w=0;w<S;w++){let U=12+(x-13.2)*w/(S-1);for(let Z of[y+.4,E-1.2])C([T+.4,Z,A-.4,Z+.8],U-4,U,u);for(let Z of[T+.4,A-1.2])C([Z,y+.4,Z+.8,E-.4],U-4,U,u);C([T+1.3,y+1.3,A-1.3,E-1.3],U-1,U+.2,h),d.push([T,y,A,E,U])}}let{x:p,y:b,power:m}=hh.lamp,g=em(i,[p,b,e-6],d);for(let T of[...l(),n])g.patch(T);let _=new pe({color:16052974,roughness:.4,emissive:0});return c(o(5.5,5.5,1.6,_,p,e-2,b),o(4,4,.6,_,p,e-2.5,b)),{setCeiling(T,y,A=1){g.set(T,y,m*(.3+.7*A)),_.emissive.setRGB(...y.map(E=>E/255),me),_.emissiveIntensity=T?1:0}}}function im(i,t,e){let n=t.length,s={uSoftInv:{value:new Le},uSoftOn:{value:!1},uSoftAt:{value:t.map(({at:[r,o,a],reach:l})=>new tn(r,a,o,l))},uSoftColor:{value:t.map(()=>new nt)}};return{patch(r){let o=r.onBeforeCompile,a=r.customProgramCacheKey();r.onBeforeCompile=(l,c)=>{o.call(r,l,c),i.updateWorldMatrix(!0,!1),s.uSoftInv.value.copy(i.matrixWorld).invert(),Object.assign(l.uniforms,s),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uSoftInv; varying vec3 vSoftP;`).replace("#include <project_vertex>",`#include <project_vertex>
vSoftP = (uSoftInv * modelMatrix * vec4(transformed, 1.0)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
            uniform mat4 uSoftInv; uniform bool uSoftOn; uniform vec4 uSoftAt[${n}]; uniform vec3 uSoftColor[${n}]; varying vec3 vSoftP;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
            if (uSoftOn && vSoftP.x > ${e.toFixed(1)}) {
              vec3 softN = mat3(uSoftInv) * inverseTransformDirection(normal, viewMatrix), soft = vec3(0.0);
              for (int i = 0; i < ${n}; i++) {
                vec3 d = uSoftAt[i].xyz - vSoftP; float far = length(d), k = far / uSoftAt[i].w;
                soft += uSoftColor[i] * (0.3 + 0.7 * max(dot(softN, d / max(far, 1.0)), 0.0)) / (1.0 + k * k * (1.0 + k));
              }
              totalEmissiveRadiance += diffuseColor.rgb * soft;
            }`)},r.customProgramCacheKey=()=>a+"|soft"+n,r.needsUpdate=!0},set(r,o){o.forEach((a,l)=>s.uSoftColor.value[r+l].set(...a)),s.uSoftOn.value=s.uSoftColor.value.some(a=>a.lengthSq()>0)}}}var Kv=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);function uf(i,t,e,n,s){return Array.from({length:t},(r,o)=>{let a=e+(n-e)*(o+.5)/t,l=[0,0,0];for(let u=0;u<i.length;u++){let h=Math.exp(-((((u+.5)/i.length-a)/s)**2));for(let f=0;f<3;f++)l[f]+=h*Kv(i[u][f])}let c=1/(s*Math.sqrt(Math.PI)*i.length);return l.map(u=>Math.min(1,u*c))})}var hf=48;function mh(i,t,{from:e=0,to:n=1,spread:s=.09,tint:r=16777215,strength:o=1}){let a=new ti(new Uint8Array(hf*4),1,hf),l=64,c=new Uint8Array(l*4);for(let f=0;f<l;f++)c.fill(255*Math.min(1,t((f+.5)/l)),f*4,f*4+4);let u=new ti(c,l,1);for(let f of[a,u])f.magFilter=f.minFilter=dn,f.needsUpdate=!0;let h=new ze(i,new pn({map:a,alphaMap:u,transparent:!0,blending:Ki,depthWrite:!1,toneMapped:!1,side:we,color:new re(r).multiplyScalar(o)}));return h.visible=!1,h.raycast=()=>{},{mesh:h,show(f){h.visible=!!f,f&&(uf(f,hf,e,n,s).forEach((d,p)=>a.image.data.set([...d.map(b=>b*255),255],p*4)),a.needsUpdate=!0)}}}var Qv=[[/netflix/i,"NETFLIX",["#4a0508","#070303"],"#e50914"],[/prime ?video|amazonvideo|avod/i,"prime video",["#1a98ff","#04244a"],"#ffffff"],[/spotify/i,"Spotify",["#1ed760","#06270f"],"#ffffff"],[/youtube/i,"YouTube",["#ff2a2a","#3a0505"],"#ffffff"],[/disney/i,"Disney+",["#0f58c8","#050c2e"],"#ffffff"],[/hbo|wbd|\bmax\b/i,"HBO Max",["#5a2be0","#0b0620"],"#ffffff"],[/skyshowtime/i,"SkyShowtime",["#7a2fd0","#12062a"],"#ffffff"],[/canal/i,"CANAL+",["#3a3a3e","#060607"],"#ffffff"],[/redlabs|tvn|^player$/i,"Player",["#ff7a1a","#3a1002"],"#ffffff"],[/polsat/i,"Polsat Box Go",["#ffb020","#5a1c00"],"#ffffff"],[/tvp/i,"TVP VOD",["#d3203a","#2a0610"],"#ffffff"],[/apple/i,"Apple TV+",["#4b4b52","#0a0a0c"],"#ffffff"],[/playtv|^tv$|watch tv/i,"TV",["#2f8fd8","#0a2f1c"],"#ffffff"],[/hdmi/i,"",["#3c4c66","#0c1018"],"#ffffff"]];function tb(i){let t=String(i||"").trim(),[,e,n,s]=Qv.find(([r])=>r.test(t))??[0,"",["#3b5f8a","#0c1424"],"#ffffff"];return{text:e||t.slice(0,18)||"TV",colors:n,ink:s}}function sm(i){if(!i||["off","standby","unavailable","unknown"].includes(i.state))return null;let t=i.attributes||{};return t.app_name||t.source||t.app_id||"TV"}function rm(i){let{text:t,colors:e,ink:n}=tb(i),s=document.createElement("canvas");s.width=768,s.height=432;let r=s.getContext("2d"),o=r.createLinearGradient(0,0,500,432);o.addColorStop(0,e[0]),o.addColorStop(1,e[1]),r.fillStyle=o,r.fillRect(0,0,768,432);let a=r.createRadialGradient(170,40,0,170,40,460);a.addColorStop(0,"rgba(255,255,255,.22)"),a.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=a,r.fillRect(0,0,768,432);let l=150;do r.font=`800 ${l-=6}px system-ui, sans-serif`;while(r.measureText(t).width>620);return r.fillStyle=n,r.textAlign="center",r.textBaseline="middle",r.fillText(t,384,216),s}var om=i=>{let t=[0,1,2].map(n=>i.reduce((s,r)=>s+r[n],0)/i.length),e=Math.max(...t);return{rgb:e?t.map(n=>n*255/e):[0,0,0],level:Math.min(1,e/128)}};function am({root:i,mat:t,wallHeight:e,ambient:n,floors:s}){let r=51,o=()=>(r=r*16807%2147483647)/2147483647,{group:a,onWall:l,mat:c,textured:u,add:h,box:f,cyl:d,rod:p,prism:b,paintWalls:m,respond:g,materials:_}=Zn({root:i,mat:t,wallHeight:e,room:"salon"}),[T,y,A]=nn.room,E=c(15789802,{roughness:.3}),x=c(15525852,{roughness:.5}),S=c(1381914,{roughness:.45}),R=c(12172480,{roughness:.25,metalness:.45}),v=c(4934736,{roughness:1}),P=new pe({color:12574940,transparent:!0,opacity:.3,roughness:.05,depthWrite:!1}),C=(ht,lt,wt=i)=>{let L=new Ce;return L.userData.tap=[ht,lt],wt.add(L),L};m(nn.walls);let w=nn.cabinet,U=T+.8+w.d;{let ht=T+.8;f([ht,w.y0,U-2,w.y1],w.z0,w.h-1.8,E),f([ht,w.y0,U,w.y1],w.h-1.8,w.h,E);let lt=[[w.y1,w.y1],...[...w.splits].reverse(),[w.y0,w.y0]];for(let wt=0;wt<3;wt++){let[[L,M],[rt,Pt]]=[lt[wt],lt[wt+1]],pt=.35,Lt=w.z0,Dt=w.h-2.1,Et=new Ie([[-(L-pt),Dt],[-(M-pt),Lt],[-(Pt+pt),Lt],[-(rt+pt),Dt]].map(Mt=>new Ft(...Mt)));h(new We(Et,{depth:1.8,bevelEnabled:!1}).rotateY(Math.PI/2),E,U-1.9,0,0)}for(let wt of[ht+4,U-6])for(let L of[w.y0+5,(w.y0+w.y1)/2,w.y1-5])f([wt-1.2,L-1.2,wt+1.2,L+1.2],.3,w.z0,R);f([ht+6,nn.tv.y-42,ht+15,nn.tv.y+42],w.h,w.h+6,S,1);for(let wt of nn.speakers)f(wt,.3,41,S,.8)}let Z=l(0,T);Z.userData.tap=["tv","salon"];let z=nn.tv,Y={y0:z.y-z.w/2,y1:z.y+z.w/2,z0:z.z-z.h/2,z1:z.z+z.h/2},X=c(658190,{roughness:.08}),H=new pn({toneMapped:!1});f([T+4,z.y-45,T+8,z.y+45],Y.z0+12,Y.z1-12,S,0,Z),f([T+8,Y.y0,T+11,Y.y1],Y.z0,Y.z1,R,.6,Z);let q=h(new Xe(z.w-1.6,z.h-3).rotateY(Math.PI/2),X,T+11.15,z.z+.7,z.y,Z);q.castShadow=!1;let Q={margin:78,w:72,h:60},W=z.w+2*Q.margin,tt=z.h+2*Q.margin,N=new ti(new Uint8Array(Q.w*Q.h*4),Q.w,Q.h);N.magFilter=N.minFilter=dn,N.colorSpace=me;let $=h(new Xe(W,tt).rotateY(Math.PI/2),new pn({map:N,color:11854047,transparent:!0,blending:Ki,depthWrite:!1,toneMapped:!1}),T+.95,z.z,z.y,Z);$.castShadow=$.receiveShadow=$.visible=!1,$.raycast=()=>{};let O=ht=>{let lt=N.image.data,wt=[0,0,0],L=0;for(let M=0;M<Q.h;M++)for(let rt=0;rt<Q.w;rt++){let Pt=(rt+.5)/Q.w*W-Q.margin,pt=(M+.5)/Q.h*tt-Q.margin,Lt=Math.min(z.w,Math.max(0,Pt)),Dt=Math.min(z.h,Math.max(0,pt)),Et=Math.hypot(Pt-Lt,pt-Dt)/Q.margin,Mt=ht(Lt/z.w,Dt/z.h),qt=Math.max(0,1-Et)**1.5;if(lt.set([Mt[0]*qt,Mt[1]*qt,Mt[2]*qt,255],(M*Q.w+rt)*4),!Et){L++;for(let Gt=0;Gt<3;Gt++)wt[Gt]+=Mt[Gt]}}return N.needsUpdate=!0,om([wt.map(M=>M/L)])},j=C("aquarium","salon",a),K=nn.aquarium,ct=new pe({color:7313978,roughness:.8,emissive:8370234,emissiveIntensity:0}),_t=new pe({color:14673642,roughness:.5,emissive:15268863,emissiveIntensity:0}),dt=mh(new Xe(1,1).rotateY(Math.PI/2),ht=>Math.sin(Math.PI*ht)**2,{from:-.9,to:1.9,spread:.35,tint:10478312,strength:.75});{let[ht,lt,wt,L]=K.rect,M=K.h,rt=M+K.tank;f([ht,lt,wt,L],.3,M-.4,E,0,j),f([ht+.5,lt+.5,wt-.5,L-.5],M,M+5,c(1710877,{roughness:1}),0,j),f([ht+.1,lt+.3,ht+.7,L-.3],M,rt-.4,S,0,j);let Pt=30,pt=13,Lt=new Ui(new ia(1,0).scale(2.3,.5,2.3),ct,Pt*pt),Dt=new Le,Et=new Qn,Mt=new Di;for(let Ct=0;Ct<Pt;Ct++){let kt=ht+3+o()*20,Ht=lt+3.5+o()*(L-lt-7),$t=17+o()*13;for(let vt=0;vt<pt;vt++){Mt.set(o()*.8-.4,o()*6,o()*.8-.4);let zt=.7+o()*.6;Dt.compose(new nt(kt+o()*2,M+5+$t*(vt+1)/pt,Ht+o()*2),Et.setFromEuler(Mt),new nt(zt,zt,zt)),Lt.setMatrixAt(Ct*pt+vt,Dt),Lt.setColorAt(Ct*pt+vt,new re().setHSL(.21+o()*.08,.6,.35+o()*.3))}}Lt.castShadow=!1,Lt.receiveShadow=!0,j.add(Lt);let qt=f([ht,lt,wt,L],M,rt,P,0,j);qt.castShadow=!1;for(let Ct of[ht,wt])for(let kt of[lt,L])f([Ct-.25,kt-.25,Ct+.25,kt+.25],M,rt,c(9418676,{roughness:.2}),0,j);f([ht+9,lt+1,ht+21,L-1],rt+4.4,rt+6.6,S,.5,j);let Gt=f([ht+10,lt+2,ht+20,L-2],rt+4,rt+4.4,_t,0,j);Gt.castShadow=!1;for(let Ct of[lt+1.5,L-1.5])f([ht+9,Ct-.4,ht+21,Ct+.4],rt,rt+5,S,0,j);let et=l(0,T);dt.mesh.scale.set(1,72,100),dt.mesh.position.set(T+.95,rt+12,(lt+L)/2),et.add(dt.mesh)}{let{rod:[ht,lt],z:wt,panels:L}=nn.curtains,M=l(1,y),rt=y+11;p([ht,wt,rt],[lt,wt,rt],1.2,R,M);for(let pt of[ht,lt])h(new Oe(2.2,16,12),R,pt,wt,rt,M);let Pt=u($e(256,1024,(pt,Lt,Dt)=>{pt.fillStyle="#6d6762",pt.fillRect(0,0,Lt,Dt),pt.fillStyle="#f0efed",pt.fillRect(0,Dt*.26,Lt,Dt*.35);for(let Et=0;Et<9;Et++)for(let Mt=0;Mt<6;Mt++){let qt=(Mt+.5)*Lt/6,Gt=Dt*.283+Et*Dt*.038;pt.fillStyle="#4b4844",pt.beginPath(),pt.arc(qt,Gt,15,0,7),pt.fill(),pt.fillStyle="rgba(0,0,0,.25)",pt.beginPath(),pt.arc(qt+10,Gt+7,15,0,7),pt.fill(),pt.fillStyle="#ffffff",pt.beginPath(),pt.arc(qt+9,Gt+4,15,0,7),pt.fill()}for(let Et of[.23,.61])pt.fillStyle="#17171a",pt.fillRect(0,Dt*Et,Lt,Dt*.033),pt.fillStyle="#c9c9cc",pt.fillRect(0,Dt*(Et===.23?.228:.643),Lt,3)}),{side:we});for(let[pt,Lt]of L){let Et=new Xe(Lt-pt,wt+2,50,1),Mt=Et.attributes.position;for(let qt=0;qt<Mt.count;qt++)Mt.setZ(qt,Math.sin((Mt.getX(qt)/(Lt-pt)+.5)*5*Math.PI*2)*3.8);Et.computeVertexNormals(),h(Et,Pt,(pt+Lt)/2,(wt+4)/2+1,rt,M)}}{let{x0:ht,x1:lt,y0:wt,y1:L,d:M}=nn.sofa,rt=L-30,Pt=27,pt=[22,45];b([[ht+2,wt+1],[lt-1,wt+1],[lt-1,L-4],[lt-M+4,L-4],[lt-M+4,wt+M-3],[ht+2,wt+M-3]],7,26,x);for(let[Dt,Et]of[[ht+14,wt+14],[ht+14,wt+M-16],[lt-M+14,L-16],[lt-14,L-16],[lt-14,wt+14]])f([Dt-6,Et-4,Dt+6,Et+4],.3,7,R);f([ht+2,wt+Pt-4,lt-M+1,wt+M-1],...pt,v,5),f([lt-M+1.5,wt+Pt-4,lt-Pt+4,wt+M-1],...pt,v,5);let Lt=(wt+M+rt)/2;for(let[Dt,Et]of[[wt+M-.5,Lt-.4],[Lt+.4,rt]])f([lt-M+2,Dt,lt-Pt+4,Et],...pt,v,5);f([ht+2,wt,lt,wt+Pt],24,67,v,6),f([lt-Pt,wt+4,lt,rt+3],24,67,v,6),f([ht+3,wt+1,ht+78,wt+18],60,88,v,6);for(let[Dt,Et]of[[Lt-74,Lt-.4],[Lt+.4,Lt+74]])f([lt-18,Dt,lt-1,Et],60,88,v,6);f([lt-15,wt+2,lt,Lt-75],56,74,v,5),f([ht+79,wt+1,lt-4,wt+15],56,74,v,5),f([lt-M,rt,lt-1,L],7,56,x,6),f([lt-M+6,rt-2,lt-2,L-1],50,64,v,5)}{let ht=u($e(256,256,pt=>{pt.fillStyle="#17181c",pt.fillRect(0,0,256,256);for(let Lt=0;Lt<3e3;Lt++)pt.fillStyle=Lt%2?"rgba(66,68,78,.28)":"rgba(0,0,0,.3)",pt.fillRect(o()*256,o()*256,2,5)}),{roughness:1});d(nn.rug.r,nn.rug.r,2.4,ht,nn.rug.x,.4,nn.rug.y);let{x:lt,y:wt,w:L,l:M,h:rt}=nn.table;f([lt-23,wt-32,lt+23,wt+32],2.9,7,E),f([lt-23,wt+8,lt+23,wt+32],7,26,E),f([lt-23,wt-32,lt+23,wt+32],26,29,E);for(let pt of[-1,1])d(2.2,2.2,rt-30,R,lt,29,wt+pt*21);let Pt=f([lt-L/2,wt-M/2,lt+L/2,wt+M/2],rt-1,rt,P);Pt.castShadow=!1;for(let pt of[-1,1])f([lt-L/2,wt+pt*M/2-.2,lt+L/2,wt+pt*M/2+.2],rt-1,rt,c(8368296,{roughness:.2})),f([lt+pt*L/2-.2,wt-M/2,lt+pt*L/2+.2,wt+M/2],rt-1,rt,c(8368296,{roughness:.2}))}let St={};{let{y:ht,z:lt,r:wt}=nn.clock,L=l(0,A),M=wt*2+24,rt=512/M,Pt=new pe({transparent:!0,depthWrite:!1,roughness:.4,map:$e(512,512,Dt=>{Dt.fillStyle="#4a4e55",Dt.textAlign="center",Dt.textBaseline="middle",["twelve","1","2","three","4","5","six","7","8","nine","10","11"].forEach((Et,Mt)=>{let qt=Mt*Math.PI/6,Gt=Et.length>2;Dt.save(),Dt.translate(256+Math.sin(qt)*wt*rt,256-Math.cos(qt)*wt*rt),(Mt===0||Mt===6)&&Dt.rotate(-Math.PI/2),Dt.font=Gt?"700 34px system-ui, sans-serif":`700 ${Et==="7"?66:52}px Georgia, serif`,Dt.fillText(Et,0,0),Dt.restore()})})}),pt=h(new Xe(M,M).rotateY(-Math.PI/2),Pt,A-1.2,lt,ht,L);pt.castShadow=!1;let Lt=h(new Ue(3.6,3.6,1.6,28).rotateZ(Math.PI/2),R,A-1.6,lt,ht,L);Lt.castShadow=!1;for(let[Dt,Et,Mt,qt]of[["h",20,2.6,2.8],["m",31,1.7,3.4]]){let Gt=h(new Pe(.4,Et+6,Mt).translate(0,Et/2-3,0),c(4014150,{roughness:.3,metalness:.3}),A-qt,lt,ht,L);Gt.castShadow=!1,St[Dt]=Gt}}{let{y0:ht,y1:lt,z0:wt,z1:L}=nn.ac,M=l(0,A),rt=c(16053232,{roughness:.25});f([A-21,ht,A-.6,lt],wt+3,L,rt,4,M),f([A-16,ht+1,A-.6,lt-1],wt,wt+8,rt,3,M),f([A-21.2,ht+6,A-18,lt-6],wt+6.5,wt+7.1,c(5593180),0,M),f([A-19,ht+7,A-12,lt-7],wt+1.6,wt+2.6,c(14277339),0,M)}let ot={};{let ht=nn.strip,lt=C("lamp","pasek_salon"),wt=new pe({color:15132392,roughness:.6,emissive:0}),L=rt=>{rt.rotation.y=Math.PI/4,rt.castShadow=!1,rt.userData.keep=rt.userData.solid=!0};L(h(new Pe(2,ht.h,1),R,ht.x-.7,ht.h/2+.3,ht.y+.7,lt)),L(h(new Pe(2.2,ht.h,1.4),wt,ht.x,ht.h/2+.3,ht.y,lt)),h(new Pe(20,ht.h,20),mr,ht.x-7,ht.h/2+.3,ht.y+7,lt).castShadow=!1;let M=(rt,Pt,pt)=>{let Lt=e-6,Dt=mh(new Xe(rt,Lt),Et=>.12/(.12+(Et*rt/55)**2)*(1-Et)**1.2,{to:Lt/ht.h,spread:.075,tint:Pt?14210772:11065558,strength:.95});return pt(Dt.mesh,rt,Lt),l(Pt?0:1,Pt?A:y).add(Dt.mesh),Dt};ot.pasek_salon={on:!1,rgb:[255,255,255],power:0,full:ht.power,tape:wt,glows:[M(68,0,(rt,Pt,pt)=>{rt.scale.x=-1,rt.position.set(A-Pt/2,pt/2,y+.95)}),M(170,1,(rt,Pt,pt)=>{rt.rotation.y=-Math.PI/2,rt.position.set(A-.95,pt/2,y+Pt/2)})]}}{let ht=C("lamp","pasek_rtv"),lt=new pe({color:15132392,roughness:.6,emissive:0}),wt=w.y1-w.y0,L=h(new Pe(1.2,wt-4,.6).rotateX(Math.PI/2),lt,U-5,w.z0-.4,(w.y0+w.y1)/2,ht);L.castShadow=!1,f([U-6,w.y0,U+20,w.y1],.4,w.z0-.5,mr,0,ht).castShadow=!1;let M=w.d+95,rt=45,Pt=mh(new Xe(M,wt+2*rt).rotateX(-Math.PI/2),pt=>{let Lt=pt*M-(w.d-5);return Lt<0?.55+.45*Math.exp(-((Lt/16)**2)):1/(1+(Lt/20)**2)*(1-Lt/100)},{from:-rt/wt,to:1+rt/wt,spread:.07,tint:11775142,strength:1});Pt.mesh.position.set(T+.8+M/2,.75,(w.y0+w.y1)/2),ht.add(Pt.mesh),ot.pasek_rtv={on:!1,rgb:[255,255,255],power:0,full:nn.under.power,tape:lt,glows:[Pt]}}let B=nn.lamp,F=new pe({color:16184302,roughness:.4,emissive:0});{let ht=C("room","salon"),lt=[],wt=M=>Math.sin(M*Math.PI)*9,L=e-13;lt.push(h(new Ue(8,8,2.4,36),S,B.x,e-2,B.y,ht));for(let M of[-3.5,3.5]){let rt=new xi(Array.from({length:13},(Pt,pt)=>{let Lt=pt/6-1;return new nt(B.x+Lt*48,L,B.y+wt(Lt)+M)}));lt.push(h(new Xn(rt,40,.8,8),R,0,0,0,ht),p([B.x+M,L,B.y+M*.8],[B.x+M,e-2,B.y+M*.8],.6,R,ht))}for(let M of[-.84,-.28,.28,.84]){let rt=B.x+M*48,Pt=B.y+wt(M);lt.push(f([rt-1.5,Pt-6,rt+1.5,Pt+6],L-1,L+1,S,0,ht),d(1.4,1.4,5,R,rt,L-6,Pt,ht)),lt.push(d(4.4,4.4,17,F,rt,L-23,Pt,ht),d(5.6,5.6,19,P,rt,L-24.5,Pt,ht))}for(let M of lt)M.castShadow=!1}let I=new Ce;I.visible=!1,a.add(I);let G={};{let ht=nn.tree,lt=C("lamp","choinka",I),wt=c(2639930,{roughness:1,side:we,flatShading:!0});d(13,10,22,c(9182244,{roughness:.6}),ht.x,.4,ht.y,lt),d(2.5,3,30,c(5915184),ht.x,20,ht.y,lt);let L=9,M=26,rt=Gt=>ht.r*Math.max(.05,1-((Gt-M)/(ht.h-M))**1.15);for(let Gt=0;Gt<L;Gt++){let et=M+(ht.h-M)*Gt/L,Ct=rt(et),kt=44,Ht=new ms(Ct,30-Gt*.9,kt,1,!0),$t=Ht.attributes.position;for(let vt=0;vt<$t.count;vt++)if($t.getY(vt)<0){let zt=vt%(kt+1)%kt,Ut=(zt%2?.74:1)*(.9+.1*Math.sin(zt*2.7+Gt));$t.setXYZ(vt,$t.getX(vt)*Ut,$t.getY(vt)+(zt%2?4:-1.5),$t.getZ(vt)*Ut)}Ht.computeVertexNormals(),h(Ht,wt,ht.x,et+12,ht.y,lt).rotation.y=Gt*1.3}let Pt=(Gt,et,Ct=.93)=>[ht.x+Math.cos(et)*rt(Gt)*Ct,Gt,ht.y+Math.sin(et)*rt(Gt)*Ct],pt=[c(1911902,{roughness:.2,metalness:.3}),c(13225686,{roughness:.2,metalness:.4})];for(let Gt=0;Gt<34;Gt++){let et=M+6+(ht.h-M-24)*Gt/34,[Ct,kt,Ht]=Pt(et,Gt*2.4);h(new Oe(3,14,10),pt[Gt%2],Ct,kt,Ht,lt)}for(let[Gt,et,Ct,kt]of[[5,0,1.7,c(11450831,{roughness:.4,metalness:.3})]]){let Ht=Array.from({length:90},($t,vt)=>new nt(...Pt(M+8+(ht.h-M-20)*vt/89,et+vt/89*Gt*6.283,.95)));h(new Xn(new xi(Ht),260,Ct,6),kt,0,0,0,lt)}let Lt=130,Dt=[3101439,15266047].map(Gt=>{let et=new Ui(new Oe(1.25,8,6),new pn({color:Gt,toneMapped:!1}),Lt/2);return et.visible=!1,lt.add(et),et}),Et=new Le;for(let Gt=0;Gt<Lt;Gt++)Dt[Gt%2].setMatrixAt(Gt>>1,Et.makeTranslation(...Pt(M+4+(ht.h-M-12)*Gt/Lt,Gt*2.39996,.99)));d(.2,1.6,12,pt[1],ht.x,ht.h,ht.y,lt);let Mt=$e(32,32,Gt=>{let et=Gt.createRadialGradient(16,16,0,16,16,16);et.addColorStop(0,"rgba(255,255,255,.85)"),et.addColorStop(.3,"rgba(255,255,255,.3)"),et.addColorStop(1,"rgba(255,255,255,0)"),Gt.fillStyle=et,Gt.fillRect(0,0,32,32)}),qt=[4877567,13622527].map((Gt,et)=>{let Ct=Array.from({length:Lt/2},($t,vt)=>vt*2+et).flatMap($t=>Pt(M+4+(ht.h-M-12)*$t/Lt,$t*2.39996,1.03)),kt=new Fe;kt.setAttribute("position",new fe(Ct,3));let Ht=new nr(kt,new Cs({map:Mt,color:Gt,size:24,transparent:!0,depthWrite:!1,blending:Ki,toneMapped:!1}));return Ht.visible=!1,Ht.raycast=()=>{},lt.add(Ht),Ht});G.choinka=Gt=>{[...Dt,...qt].forEach(et=>{et.visible=Gt}),gt("choinka",Gt&&[[.2,.32,1.25],[.42,.57,1.25],[.37,.52,1.25]])}}{let ht=C("lamp","domki",I),lt=c(15987697,{roughness:.9}),wt=new pe({color:8018490,emissive:16754240,emissiveIntensity:0}),L=(vt,zt,Ut,Jt,Yt,Bt)=>{let te=w.h+3;f([vt-Jt/2,zt-Ut/2,vt+Jt/2,zt+Ut/2],te,te+Yt,Bt,0,ht);let He=new Ie([[-Ut/2-1,0],[Ut/2+1,0],[0,Ut*.55]].map(sn=>new Ft(...sn)));h(new We(He,{depth:Jt+2,bevelEnabled:!1}).rotateY(Math.PI/2),lt,vt-Jt/2-1,te+Yt,zt,ht);for(let sn of Ut>8?[-.25,.25]:[0]){let jn=f([vt+Jt/2,zt+sn*Ut-1,vt+Jt/2+.3,zt+sn*Ut+1],te+Yt*.3,te+Yt*.75,wt,0,ht);jn.castShadow=!1}},M=T+25,rt=c(11028538),Pt=c(14203274);for(let vt of[w.y1-36,w.y0+18])f([M-10,vt-12,M+10,vt+12],w.h,w.h+3,lt,1.2,ht);L(M-1,w.y1-36,15,11,8,rt),L(M-4,w.y0+12,9,8,7,Pt),L(M+1,w.y0+21,8,8,6,rt),d(.3,2,12,rt,M-4,w.h+3,w.y0+20,ht);for(let[vt,zt]of[[M+6,w.y1-27],[M-5,w.y1-46],[M+6,w.y0+9]])d(.1,2.6,9,c(3955272),vt,w.h+3,zt,ht);G.domki=vt=>{wt.emissiveIntensity=vt?1.4:0,gt("domki",vt&&[[1,.42,.1],[1,.42,.1]])};let pt=c(12098140,{roughness:.45,metalness:.35}),Lt=c(15326388,{roughness:.5}),Dt=c(14605014,{roughness:1}),Et=c(4874568,{roughness:1}),Mt=new Ie(Array.from({length:72},(vt,zt)=>{let Ut=zt/72*Math.PI*2,Jt=zt%6===0&&Math.abs(Math.cos(Ut))<.9?.6:1;return new Ft(Math.cos(Ut)*19*Jt,Math.sin(Ut)*10.5*Jt)}));h(new We(Mt,{depth:.3,bevelEnabled:!1}).rotateX(-Math.PI/2).rotateY(Math.PI/2),pt,M+5,w.h+.1,187,I);for(let[vt,zt]of[[210,1],[163,-1]]){h(new Oe(1,20,16).scale(4.6,5.6,5),Dt,M,w.h+5.4,vt,I),h(new Oe(1.1,12,10),c(14855574),M+4.6,w.h+8.4,vt,I);for(let Yt of[-3,3])h(new Oe(1.9,14,12),lt,M+6,w.h+1.9,vt+Yt,I);let Ut=new ms(4.9,20,20,8,!0),Jt=Ut.attributes.position;for(let Yt=0;Yt<Jt.count;Yt++){let Bt=(Jt.getY(Yt)+10)/20;Jt.setZ(Yt,Jt.getZ(Yt)+zt*Bt*Bt*1.6)}Ut.computeVertexNormals(),h(Ut,lt,M,w.h+18.5,vt,I)}for(let[vt,zt,Ut]of[[195.5,9,9.5],[177,8.5,9]]){let Jt=M+4,Yt=w.h+.4;f([Jt-zt/2,vt-zt/2,Jt+zt/2,vt+zt/2],Yt,Yt+Ut,pt,.4,I),f([Jt-zt/2-.15,vt-.8,Jt+zt/2+.15,vt+.8],Yt,Yt+Ut+.15,Lt,0,I),f([Jt-.8,vt-zt/2-.15,Jt+.8,vt+zt/2+.15],Yt,Yt+Ut+.15,Lt,0,I);for(let Bt of[-1,1])h(new cn(1.5,.4,8,18).rotateX(Bt*.7),Lt,Jt,Yt+Ut+1.4,vt+Bt*1.4,I).rotation.y=Math.PI/2;for(let Bt=0;Bt<9;Bt++)h(new ms(.9,8,6).translate(0,4,0),Et,Jt-3,Yt+Ut-.5,vt,I).rotation.set((Bt-4)*.36,0,.25+Bt%3*.2)}for(let[vt,zt,Ut,Jt]of[[1062,62,11542058,8198176],[1070,80,12172482,9277332]]){let Yt=c(Ut,{roughness:1});for(let Bt of[-4,4])d(1.6,1.8,44,c(Jt),vt+Bt,.4,zt,I);h(new Oe(1,18,14).scale(9,13,8),c(6974064),vt,54,zt,I),h(new Oe(6.5,16,12),lt,vt,66,zt+3,I),d(.6,7.5,46,Yt,vt,70,zt,I)}let qt=c(11102015,{roughness:1}),Gt=c(14997702,{roughness:1}),et=c(10194822,{roughness:1}),Ct=c(6175270,{roughness:1}),kt=c(1513242,{roughness:.4}),Ht=(vt,zt,Ut,Jt,Yt,[Bt,te,He]=[1,1,1])=>h(new Oe(vt,20,14).scale(Bt,te,He),zt,Ut,Jt,Yt,I);nn.moose.forEach(([vt,zt],Ut)=>{let Jt=62-Ut*5,Yt=Ut?1:-1;for(let Bt of[-3.4,3.4])p([vt+Bt,2,zt],[vt+Bt,Jt,zt],1.3,qt,I),Ht(2.6,kt,vt+Bt,2.2,zt+1.4,[1,.8,1.5]);Ht(8,Ut?Gt:qt,vt,Jt+3,zt,[1,.7,.85]);for(let Bt=0;Bt<4;Bt++)Ht(8.6-Bt*.7,Gt,vt,Jt+7+Bt*4.6,zt,[1,.42,.85]);for(let Bt of[-1,1])p([vt+Bt*7,Jt+20,zt],[vt+Bt*11.5,Jt+8,zt+3],2.4,Gt,I),Ht(2.4,qt,vt+Bt*11.8,Jt+6.4,zt+3.2);for(let Bt of[0,1,2])Ht(.8,kt,vt,Jt+8.4+Bt*4.6,zt+7.2-Bt*.5);Ht(6,qt,vt,Jt+28,zt+1,[.95,1.1,.95]),Ht(5.4,qt,vt,Jt+25,zt+6,[1.15,.8,1]);for(let Bt of[-1,1])Ht(1.4,lt,vt+Bt*2.3,Jt+31,zt+5.8),Ht(.7,kt,vt+Bt*2.3,Jt+31,zt+7),p([vt+Bt*5,Jt+31,zt],[vt+Bt*11,Jt+35,zt],1,Ct,I),p([vt+Bt*8.5,Jt+33.4,zt],[vt+Bt*9.4,Jt+39,zt],.9,Ct,I);for(let Bt=0;Bt<7;Bt++)d(5.2-Bt*.68,5.6-Bt*.68,3.4,Bt%2?et:Gt,vt+Yt*Bt*Bt*.16,Jt+32.5+Bt*3.2,zt,I);Ht(2.7,Gt,vt+Yt*7.5,Jt+56,zt)});{let{x:vt,y:zt,w:Ut,h:Jt}=nn.gift,Yt=c(11866655,{roughness:.45}),Bt=Ut/2;f([vt-Bt,zt-Bt,vt+Bt,zt+Bt],.4,Jt,lt,.3,I),f([vt-1.4,zt-Bt-.2,vt+1.4,zt+Bt+.2],.5,Jt+.25,Yt,0,I),f([vt-Bt-.2,zt-1.4,vt+Bt+.2,zt+1.4],.5,Jt+.25,Yt,0,I);for(let te of[-1,1])h(new cn(3,1,8,20).scale(1.3,.8,1.4),Yt,vt+te*4,Jt+2.4,zt,I).rotation.z=te*.35}{let{x:vt,y:zt,r:Ut}=nn.bauble,Jt=c(12753466,{roughness:.3,metalness:.5}),Yt=c(12728870,{roughness:.8}),Bt=c(10246708,{roughness:.8}),te=c(15124900,{roughness:.8}),He=Ht(Ut,new pe({color:15266552,transparent:!0,opacity:.17,roughness:.04,depthWrite:!1}),vt,Ut+.6,zt);He.castShadow=!1;let sn=h(new Oe(Ut,40,28),new ai({transparent:!0,depthWrite:!1,clipping:!0,vertexShader:`#include <clipping_planes_pars_vertex>
varying vec3 n, v; void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-mvPosition.xyz); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`#include <clipping_planes_pars_fragment>
varying vec3 n, v; void main(){
#include <clipping_planes_fragment>
float k = pow(1. - abs(dot(normalize(n), normalize(v))), 3.); gl_FragColor = vec4(.82, .9, .96, k * .55); }`}),vt,Ut+.6,zt,I);sn.castShadow=!1,d(5.4,5.8,7,Jt,vt,Ut*2-.6,zt,I),h(new cn(2.4,.5,8,20),Jt,vt,Ut*2+8,zt,I),d(12,13,1.6,lt,vt,2.6,zt,I),Ht(8.6,Yt,vt,14,zt,[1,1.25,.9]),Ht(7.2,Bt,vt,29,zt,[1,1.2,.95]),Ht(4.6,te,vt,26.4,zt+4.4,[1.1,.9,.8]),Ht(2,Yt,vt,28.6,zt+8),Ht(2.6,te,vt,33.6,zt+5,[.8,1.5,.7]);for(let jn of[-1,1])Ht(.9,kt,vt+jn*2.8,31.6,zt+6.1),Ht(2.4,Bt,vt+jn*7.4,34.5,zt,[1.3,.7,.5]),p([vt+jn*3,36,zt],[vt+jn*6,43,zt],.8,Ct,I),p([vt+jn*4.6,39.6,zt],[vt+jn*8,41,zt],.7,Ct,I);Ht(3,c(5012026,{roughness:.9}),vt,13,zt+7,[1.3,.6,.5])}let $t=l(1,y);I.add($t);for(let[vt,zt,Ut]of[[1022,178,15921646],[1150,182,11739180]]){let Jt=new Ie(Array.from({length:14},(Yt,Bt)=>{let te=Bt*Math.PI/7,He=Bt%2?9:27;return new Ft(Math.sin(te)*He,Math.cos(te)*He)}));h(new We(Jt,{depth:1,bevelEnabled:!0,bevelThickness:3.5,bevelSize:.1,bevelOffset:-4,bevelSegments:1}),c(Ut,{roughness:.9,flatShading:!0}),vt,zt,y+20,$t),p([vt,zt+24,y+20.5],[vt,228,y+20.5],.2,lt,$t)}}let J=nn.tree,it=nn.strip,st=ht=>(ht+.5)/4,mt={pasek_salon:[0,1,2,3].map(ht=>({at:[it.x-14,it.y+14,it.h*st(ht)],reach:60})),pasek_rtv:[0,1,2,3].map(ht=>({at:[U+4,w.y1-(w.y1-w.y0)*st(ht),7],reach:45})),choinka:[45,90,135].map(ht=>({at:[J.x,J.y,ht],reach:75})),domki:[w.y1-36,w.y0+18].map(ht=>({at:[T+38,ht,w.h+9],reach:22}))},It=im(i,Object.values(mt).flat(),T-1);for(let ht of new Set([..._(),...s]))It.patch(ht);function gt(ht,lt){let wt=Object.keys(mt),L=wt.slice(0,wt.indexOf(ht)).reduce((M,rt)=>M+mt[rt].length,0);It.set(L,mt[ht].map((M,rt)=>lt?lt[rt]:[0,0,0]))}let k={bulb:On(i,B.x,B.z,B.y),on:!1,rgb:[255,255,255],power:0},jt={on:!1,rgb:[255,255,255],power:0},Xt=()=>{let ht=[k,...Object.values(ot),jt];g(k.on?n.eye("salon",k.power*B.adapt):1,Ti(ht,.004),s)},Kt=(ht,lt)=>{let wt=ot[ht];wt.on=!!lt,gt(ht,lt&&uf(lt,4,0,1,.14).map(L=>L.map(M=>M*.9)));for(let L of wt.glows)L.show(lt);if(lt){let{rgb:L,level:M}=om(lt);Object.assign(wt,{rgb:L,power:wt.full*M}),wt.tape.emissive.setRGB(...L.map(rt=>rt/255),me),wt.tape.emissiveIntensity=M}else wt.tape.emissiveIntensity=0;Xt()},Wt;return{refreshShadows:k.bulb.refresh,adapt:Xt,setCeiling(ht,lt,wt=1){Object.assign(k,{on:ht,rgb:lt,power:B.power*(.3+.7*wt)}),k.bulb.set(ht,lt,k.power),F.emissive.setRGB(...lt.map(L=>L/255),me),F.emissiveIntensity=ht?.4+.6*wt:0,Xt()},setLamp(ht,lt,wt,L=1){G[ht]?G[ht](lt):Kt(ht,lt?Array(24).fill((wt??[255,255,255]).map(M=>M*(.35+.65*L))):null)},setLeds(ht,lt){Kt(ht,lt)},setTv(ht,lt){let wt=JSON.stringify([ht,lt]);if(wt===Wt)return;Wt=wt,H.map?.dispose();let L=ht===null?null:rm(ht);if(L){let M=new Rn(L);M.colorSpace=me,M.anisotropy=8,H.map||(H.needsUpdate=!0),H.map=M}if(q.material=L?H:X,jt.on=$.visible=!!(L&&lt),jt.on){let M=document.createElement("canvas");M.width=16,M.height=9,M.getContext("2d").drawImage(L,0,0,16,9);let rt=document.createElement("canvas");rt.width=96,rt.height=54;let Pt=rt.getContext("2d");Pt.drawImage(M,0,0,96,54);let pt=Pt.getImageData(0,0,96,54).data,Lt=Array.isArray(lt)&&lt,{rgb:Dt,level:Et}=O((Mt,qt)=>{if(Lt)return Lt;let Gt=(Math.min(53,Math.floor((1-qt)*54))*96+Math.min(95,Math.floor(Mt*96)))*4,et=[pt[Gt],pt[Gt+1],pt[Gt+2]];return et.map(Ct=>Ct*Math.min(2.2,200/Math.max(80,...et)))});Object.assign(jt,{rgb:Dt,power:5*Et})}Xt()},setAquarium(ht,lt=1){let wt=ht?.35+.65*lt:0;_t.emissiveIntensity=wt,ct.emissiveIntensity=.7*wt,dt.show(ht?Array(8).fill([190,235,240].map(L=>L*wt)):null)},setSeason(ht){return I.visible===ht?!1:(I.visible=ht,k.bulb.refresh(),!0)},setTime(ht,lt){let wt=ht%12+lt/60;St.m.rotation.x=lt*Math.PI/30,St.h.rotation.x=wt*Math.PI/6}}}var lm=[7,14,21].flatMap(i=>Array.from({length:8},(t,e)=>[Math.cos(e*Math.PI/4)*i,Math.sin(e*Math.PI/4)*i])),cm=i=>!!i&&["lamp","room","outdoor"].includes(i[0]),Pa=i=>{for(;i;i=i.parent)if(i.userData.tap)return i.userData.tap;return null};var hm=[[5.5,0],[6,5],[8.1,11.2],[11.9,16.6],[16.6,19.8],[21.6,21.4]],eb=[[6.5,0],[7,4.8],[9,10.4],[12.7,15.5],[17.1,18.7],[21.8,20.3]],nb=[[21.3,22.1],[19.6,22.1],[16.6,21.3],[11.9,18.9],[7.3,14.6],[5,11.6],[3.1,10.7],[0,10.5]],ff={w:8,d:21.8,h:22.1};function um(i,t){let e=new pe({color:3554624,roughness:.55}),n=l=>new xs(l.map(c=>new Ft(...c))).getPoints(28),s=(l,c)=>new We(new Ie([...l,...c]),{depth:ff.w,bevelEnabled:!1}).translate(0,0,-ff.w/2),r=s([new Ft(0,0),...n(hm)],n(nb)),o=s(n(hm),n(eb).reverse()),a={};for(let{id:l,x:c,y:u,dir:h,top:f}of ki){a[l]??=new pe({color:15330542,roughness:.35,emissive:0});let d=new Ce;d.position.set(c,f-ff.h,u),d.rotation.y=-h*Math.PI/2,d.userData.tap=["outdoor",l];for(let[p,b]of[[r,e],[o,a[l]]]){let m=new ze(p,b);m.castShadow=m.receiveShadow=!0,d.add(m)}i.add(d)}return{set(l,c,u=[255,226,186],h=1){let f=a[l];if(!f)return;let d=new re().setRGB(...u.map(b=>b/255),me),p=c?.4+.6*h:0;f.emissive.copy(d),f.emissiveIntensity=p,ki.forEach((b,m)=>{b.id===l&&t.uniforms.uSconceCol.value[m].copy(d).multiplyScalar(p*70)})}}}var Hs=i=>i*Math.PI/180,gh=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function dm(i,t,e=0){let n=Hs(i-e),s=Hs(t);return[Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)]}var ib={sunny:0,"clear-night":0,windy:.2,partlycloudy:.45,"windy-variant":.6},sb=["rainy","pouring","lightning","lightning-rainy","hail","snowy-rainy","fog"];function pm(i){if(!i||["unavailable","unknown"].includes(i.state))return{clouds:0,wet:!1};let t=i.attributes?.cloud_coverage;return{clouds:typeof t=="number"?t/100:ib[i.state]??1,wet:sb.includes(i.state)}}function mm(i,{clouds:t=0,wet:e=!1}={}){let n=gh(-6,10,i);return{dusk:n,day:n*(e?.78:.95-.08*t),direct:gh(-.6,7,i)*(1-gh(.3,.95,t)),warm:1-gh(1,22,i),clouds:t}}var $n=8,Gs=16,Mn=Math.ceil((Se.w+2*Gs)/$n),Hi=Math.ceil((Se.d+2*Gs)/$n),rb=380,df=([i,t,e,n],s,r)=>s>=i&&s<e&&r>=t&&r<n,ob=fr.map(i=>dr.find(({hinge:[t,e]})=>t>=i[0]&&t<=i[2]&&e>=i[1]&&e<=i[3])?.id??ks.id),ab=0,gm=1,xh=2,xm=3,_m=4,lb=(()=>{let i=new Uint8Array(Mn*Hi),t=new Uint8Array(Mn*Hi),e=new Uint8Array(Mn*Hi);for(let n=0;n<Hi;n++)for(let s=0;s<Mn;s++){let r=(s+.5)*$n-Gs,o=(n+.5)*$n-Gs,a=s+Mn*n,l=(h,f)=>h<0||f<0||h>Se.w||f>Se.d||h>_n.x0&&h<_n.x1&&f>_n.y;if(l(r,o)){i[a]=xh;continue}e[a]=[[-16,0],[16,0],[0,-16],[0,16]].some(([h,f])=>l(r+h,o+f))?1:0;let c=fr.findIndex(h=>df(h,r,o)),u=yi.findIndex(h=>df(h.rect,r,o));c>=0?(i[a]=_m,t[a]=c):u>=0?(i[a]=xm,t[a]=u):i[a]=ch.some(h=>df(h,r,o))?ab:gm}return{kind:i,ref:t,skin:e}})(),fm=null;function ym(i={},t={}){let{kind:e,ref:n,skin:s}=lb,r=Mn*Hi,o=fm??new Float32Array(r),a=new Float32Array(r),l=new Float32Array(r),c=($n/rb)**2;for(let p=0;p<r;p++)if(e[p]===gm)a[p]=1;else if(e[p]===xm){let b=yi[n[p]];a[p]=1,l[p]=.5*(1-(i[b.id]??0))*(b.z1-b.z0)/230}else if(e[p]===_m){let b=ob[n[p]],m=t[b]??0;a[p]=m,b==="wejsciowe"&&(l[p]=.5*m)}let u=[];for(let p=0;p<r;p++)a[p]>0&&u.push(p);for(let p=0;p<500;p++){let b=0;for(let m of u){let g=a[m],_=Math.min(g,a[m-1]),T=Math.min(g,a[m+1]),y=Math.min(g,a[m-Mn]),A=Math.min(g,a[m+Mn]),E=l[m]+_*o[m-1]+T*o[m+1]+y*o[m-Mn]+A*o[m+Mn],x=l[m]+c+_+T+y+A,S=1.965*(E/x-o[m]);o[m]+=S,S>b?b=S:-S>b&&(b=-S)}if(b<2e-5)break}for(let p=0;p<r;p++)a[p]||(o[p]=0);fm=o;let h=new Float32Array(r),f=new Float32Array(r),d=new Uint8Array(r);for(let p=0;p<r;p++)(e[p]===xh||s[p])&&(f[p]=1),a[p]>0&&(h[p]=Math.min(1,Math.max(0,o[p])**.75*1.12),d[p]=1),e[p]===xh&&(h[p]=1);for(let p=0;p<4;p++){let b=[];for(let m=1;m<Hi-1;m++)for(let g=1;g<Mn-1;g++){let _=g+Mn*m;if(d[_]||e[_]===xh)continue;let T=[_-1,_+1,_-Mn,_+Mn].filter(y=>d[y]);T.length&&b.push([_,T.reduce((y,A)=>y+h[A],0)/T.length])}for(let[m,g]of b)h[m]=g,d[m]=1}return{level:h,open:f}}function vm({level:i},[t,e,n,s]){let r=0,o=0;for(let a=e+$n;a<s-$n;a+=$n)for(let l=t+$n;l<n-$n;l+=$n)r+=i[Math.floor((l+Gs)/$n)+Mn*Math.floor((a+Gs)/$n)],o++;return r/o}function bm(i,t,e){let n=i.getTime()/864e5-10957.5,s=n/36525,r=(280.46646+36000.76983*s)%360,o=Hs(357.52911+35999.05029*s),a=(1.914602-.004817*s)*Math.sin(o)+.019993*Math.sin(2*o)+289e-6*Math.sin(3*o),l=Hs(r+a-.00569),c=Hs(23.439291-.0130042*s),u=Math.asin(Math.sin(c)*Math.sin(l)),h=Math.atan2(Math.cos(c)*Math.sin(l),Math.cos(l)),f=Hs((280.46061837+360.98564736629*n+e)%360)-h,d=Hs(t),p=Math.asin(Math.sin(d)*Math.sin(u)+Math.cos(d)*Math.cos(u)*Math.cos(f))/Math.PI*180,b=Math.atan2(-Math.sin(f)*Math.cos(u),Math.sin(u)*Math.cos(d)-Math.cos(u)*Math.cos(f)*Math.sin(d))/Math.PI*180,m=p>-1?1.02/Math.tan(Hs(p+10.3/(p+5.11)))/60:0;return{azimuth:(b+360)%360,elevation:p+m}}function Sm(i,t){i.updateWorldMatrix(!0,!1);let e=new Uint8Array(Mn*Hi*4),n=new ti(e,Mn,Hi);n.magFilter=n.minFilter=dn;let s={uDayMap:{value:n},uDayInv:{value:i.matrixWorld.clone().invert()},uDayIn:{value:new re},uDark:{value:new re},uDayOut:{value:new re}},r=f=>f.toFixed(1),o=new WeakSet,a=Me.lights_fragment_begin,l="irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );",c="getDirectionalLightInfo( directionalLight, directLight );";if(!a.includes(l)||!a.includes(c))throw new Error("Inna wersja three: lights_fragment_begin");let u=`vec3 dayN = mat3(uDayInv) * inverseTransformDirection(normal, viewMatrix);
    vec2 dayAt = texture2D(uDayMap, (vDay.xz + dayN.xz * 4.0 + ${r(Gs)}) / vec2(${r(Mn*$n)}, ${r(Hi*$n)})).rg;
    if (vDay.y > ${r(t-.6)}) dayAt = vec2(1.0);
    vec3 dayLevel = mix(uDark + uDayIn * dayAt.r, uDayOut, dayAt.g);
    `+a.replace(l,l.replace(");",") * dayLevel;")).replace(c,`${c}
      #if UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS
        directLight.color *= dayLevel;
      #endif`),h=f=>{if(!f.isMeshStandardMaterial||o.has(f))return;o.add(f);let d=f.onBeforeCompile,p=f.customProgramCacheKey();f.onBeforeCompile=(b,m)=>{d.call(f,b,m),Object.assign(b.uniforms,s),b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uDayInv; varying vec3 vDay;`).replace("#include <project_vertex>",`#include <project_vertex>
          vec4 dayP = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            dayP = instanceMatrix * dayP;
          #endif
          vDay = (uDayInv * modelMatrix * dayP).xyz;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
uniform mat4 uDayInv; uniform sampler2D uDayMap; uniform vec3 uDayIn, uDark, uDayOut; varying vec3 vDay;`).replace("#include <lights_fragment_begin>",u)},f.customProgramCacheKey=()=>p+"|day",f.needsUpdate=!0};return{uniforms:s,cover(f){f.traverse(d=>{for(let p of[d.material].flat())p&&h(p)})},fill({level:f,open:d}){for(let p=0;p<Mn*Hi;p++)e[p*4]=f[p]*255,e[p*4+1]=d[p]*255,e[p*4+3]=255;n.needsUpdate=!0}}}function Mm(i,t){let e=19,n=()=>(e=e*16807%2147483647)/2147483647,s=6,r=$e(2048,s*96,(d,p,b)=>{let m=b/s;for(let g=0;g<s;g++){d.save(),d.beginPath(),d.rect(0,g*m,p,m),d.clip(),d.fillStyle=["#8c664b","#85604a","#916b4e","#7f5b44","#8a644c","#947052"][g],d.fillRect(0,g*m,p,m);for(let _=0;_<90;_++){let T=n()*p,y=(g+n())*m,A=p*(.08+n()*.3),E=n()*10-5;d.globalAlpha=.12+n()*.3,d.strokeStyle=n()<.62?"#4d3427":"#b18c70",d.lineWidth=.8+n()*(_%9?1.6:5),d.beginPath(),d.moveTo(T,y),d.bezierCurveTo(T+A*.3,y+E,T+A*.7,y-E,T+A,y),d.stroke()}d.restore()}});r.wrapS=Tn;let o=t.apply(new pe({map:r,roughness:.75})),[a,l]=Aa.x,c=(d,p,b,m,g,_,T=.4)=>{let y=m-d,A=g-p,E=_-b,x=new is(y,E,A,3,T),{position:S,uv:R}=x.attributes,v=Math.floor(n()*s),P=n(),C=y>A,w=Math.max(C?A:y,E);for(let U=0;U<S.count;U++){let Z=C?S.getX(U):S.getZ(U),z=(Math.max(C?A:y,E)===E?S.getY(U):C?S.getZ(U):S.getX(U))/w+.5;R.setXY(U,Z/330+P,(v+.04+z*.92)/s)}i(x,o).position.set((d+m)/2,(b+_)/2,(p+g)/2)};for(let[d,p,b,m,g]of Aa.levels){let _=(p-d)/g;for(let y=0;y<g;y++){let A=y===g-1;c(a,d+y*_+.25,b-(A?3.4:2.4),l,d+(y+1)*_-.25+(A?1.2:0),b,A?1.6:.4)}c(a,p-2,m,l,p-.4,b-3);let T=Math.max(d,Se.d);for(let y of[a-.6,l-1])c(y,T,m,y+1.6,p-.4,b-2.6)}let u=_n.y,h=Aa.levels[0][2],f=h+Aa.skirting;for(let[d,p]of[[a,698],[798.5,l]])c(d,u,h,p,u+1.8,f);c(a,u+1.8,h,a+1.8,Se.d,f),c(l-1.8,u+1.8,h,l,Se.d,f)}function Em(i,t){let e=41,n=()=>(e=e*16807%2147483647)/2147483647,s=4,[r,o]=zn.x,a=o-r,l=$e(1024,s*256,(m,g)=>{for(let _=0;_<s;_++){let T=_*256;m.fillStyle=["#8f5a49","#895546","#94604e","#8c5848"][_],m.fillRect(0,T,g,256);for(let y=0;y<260;y++)m.globalAlpha=.05+n()*.12,m.fillStyle=n()<.5?"#5d372c":"#b98672",m.fillRect(n()*g,T+n()*256,30+n()*160,1+n()*2);m.globalAlpha=1;for(let y=0;y<17;y++){let A=T+11+y*6.3;m.fillStyle="#4a2a21",m.fillRect(0,A,g,2.6),m.fillStyle="rgba(214,166,146,.35)",m.fillRect(0,A+2.6,g,.9)}m.fillStyle="#24130e",m.fillRect(0,T,g,10),m.fillRect(0,T+118,g,12)}});l.wrapS=Tn,l.anisotropy=16;let c=t.apply(new pe({map:l,roughness:.8})),u=t.apply(new pe({color:1907224,roughness:1})),h=[],f=(m,g,_,T,y,A,E=.3)=>{let x=T-m,S=y-g,R=A-_,v=new is(x,R,S,2,E),{position:P,normal:C,uv:w}=v.attributes,U=Math.floor(n()*s),Z=n();for(let z=0;z<P.count;z++){let Y=S>5&&x>5,H=(Y?C.getY(z)>.9:Math.abs(C.getY(z))<.5)?.02+(Y?P.getZ(z)/S+.5:P.getY(z)/R+.5)*.46:.6+(P.getY(z)/R+.5)*.3;w.setXY(z,(x>S?P.getX(z):P.getZ(z))/200+Z,1-(U+H)/s)}h.push(v.translate((m+T)/2,(_+A)/2,(g+y)/2))};lf.forEach(([m,g])=>f(r,m,zn.top-zn.thick,o,g,zn.top));let d=lf.at(-1)[0],p=zn.gap,b=zn.thick;f(r-p-b,d-p-b,zs,o+p+b,d-p,zn.top);for(let m of[r-p-b,o+p])f(m,d-p,zs,m+b,-.2,zn.top);i(ss(h),c),i(new Pe(a+2*p,1,p-d),u).position.set((r+o)/2,zn.top-b-3,(d-p)/2)}function wm(i,t){let e=[...i,...t],n=(p,b)=>[...new Set(e.flatMap(m=>[m[p],m[b]]))].sort((m,g)=>m-g),s=n("x0","x1"),r=n("y0","y1"),o=n("z0","z1"),a=s.length-1,l=r.length-1,c=o.length-1,u=new Array(a*l*c).fill(null),h=(p,b,m)=>p<0||b<0||m<0||p>=a||b>=l||m>=c?null:u[p+a*(b+l*m)],f=(p,b)=>{let m=s.indexOf(p.x0),g=s.indexOf(p.x1),_=r.indexOf(p.y0),T=r.indexOf(p.y1),y=o.indexOf(p.z0),A=o.indexOf(p.z1);for(let E=y;E<A;E++)for(let x=_;x<T;x++)for(let S=m;S<g;S++)u[S+a*(x+l*E)]=b};i.forEach(p=>f(p,p.tag)),t.forEach(p=>f(p,null));let d=[];for(let p=0;p<c;p++)for(let b=0;b<l;b++)for(let m=0;m<a;m++){let g=h(m,b,p);if(g===null)continue;let[_,T,y,A,E,x]=[s[m],s[m+1],r[b],r[b+1],o[p],o[p+1]],S=(R,v)=>{h(m+R[0],b+R[1],p+R[2])===null&&d.push({tag:g,dir:R,pts:v})};S([1,0,0],[[T,y,E],[T,A,E],[T,A,x],[T,y,x]]),S([-1,0,0],[[_,A,E],[_,y,E],[_,y,x],[_,A,x]]),S([0,1,0],[[T,A,E],[_,A,E],[_,A,x],[T,A,x]]),S([0,-1,0],[[_,y,E],[T,y,E],[T,y,x],[_,y,x]]),S([0,0,1],[[_,y,x],[T,y,x],[T,A,x],[_,A,x]]),S([0,0,-1],[[_,A,E],[T,A,E],[T,y,E],[_,y,E]])}return d}var Ia=([i,t,e,n],s,r,o)=>({x0:i,y0:t,x1:e,y1:n,z0:s,z1:r,tag:o});function pf(i){let t=[[0,0,1316,862],[0,862,383.5,Se.d],[383.5,862,932.5,894],[932.5,862,1316,Se.d]],e=[...Hp.map(([s,r,o,a,l])=>Ia([s,r,o,a],zs,l,"deck")),...t.map(s=>Ia(s,zs,0,"wall")),...ch.map(s=>Ia(s,0,i,"wall"))],n=[...fr.map(s=>Ia(s,0,Un,null)),...yi.map(s=>Ia(s.rect,s.z0,s.z1,null))];return wm(e,n)}var{over:Dn,soffit:si}=ii,kn=Se.w,Nn=Se.d,po=[...pr,...Gp],_h=po.length,Tm=([i,t,e])=>new re().setRGB(i/255,t/255,e/255,me);function Am(i){i.updateWorldMatrix(!0,!1);let t={uOutside:{value:0},uPlanInv:{value:i.matrixWorld.clone().invert()},uLampPos:{value:po.map(n=>new nt(n.x,si,n.y))},uLampCol:{value:po.map(()=>new re(0,0,0))},uIcicles:{value:0},uSconcePos:{value:ki.map(n=>new nt(n.x,n.top-7.5,n.y+n.dir*16))},uSconceCol:{value:ki.map(()=>new re(0,0,0))}};return{uniforms:t,apply:n=>(n.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uPlanInv; varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <project_vertex>",`#include <project_vertex>
          mat4 toPlan = uPlanInv * modelMatrix;
          vPlan = (toPlan * vec4(transformed, 1.0)).xyz; vPlanN = mat3(toPlan) * objectNormal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uOutside, uIcicles; uniform vec3 uLampPos[${_h}]; uniform vec3 uLampCol[${_h}];
          uniform vec3 uSconcePos[${ki.length}]; uniform vec3 uSconceCol[${ki.length}];
          varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          bool inRecess = vPlan.x > ${(_n.x0-1).toFixed(1)} && vPlan.x < ${(_n.x1+1).toFixed(1)} && vPlan.z > ${(_n.y-20).toFixed(1)};
          bool outer = vPlan.x < 20.0 || vPlan.x > ${(kn-20).toFixed(1)} || vPlan.z < 20.0 || vPlan.z > ${(Nn-20).toFixed(1)} || inRecess;
          if (uOutside > 0.5 && outer && vPlan.y < ${si.toFixed(1)}) {
            vec3 n = normalize(vPlanN), sum = vec3(0.0);
            for (int i = 0; i < ${_h}; i++) {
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
          }`)},n.customProgramCacheKey=()=>"wash",n)}}function Rm({wash:i,oak:t,wallHeight:e}){let n=new Ce,s=(X,H,q=!0)=>{let Q=new ze(X,H);return Q.castShadow=Q.receiveShadow=q,n.add(Q),Q},r=(X,H,q)=>{let Q=document.createElement("canvas");Q.width=X,Q.height=H,q(Q.getContext("2d"));let W=new Rn(Q);return W.colorSpace=me,W.wrapS=W.wrapT=Tn,W.anisotropy=16,W},o=new pe({color:3488320,roughness:.6}),a=Math.max(ii.fascia,e-25),l=Math.tan(Sn.degToRad(ii.pitch)),c=Dn+6,u=Nn/2+c,h=a-6*l+1,f=h+u*l,d=[-c,h,-c],p=[kn+c,h,-c],b=[kn+c,h,Nn+c],m=[-c,h,Nn+c],g=[-c+u,f,Nn/2],_=[kn+c-u,f,Nn/2];{let X=r(512,512,_t=>{let dt=11,St=()=>(dt=dt*16807%2147483647)/2147483647;for(let ot=0;ot<4;ot++)for(let B=0;B<4;B++){let F=B*128,I=ot*128,G=(St()-.5)*7,J=_t.createLinearGradient(F,0,F+128,0);for(let[st,mt]of[[0,34],[.12,44],[.38,72],[.62,60],[.88,42],[1,32]])J.addColorStop(st,`rgb(${mt+G},${mt+4+G},${mt+10+G})`);_t.fillStyle=J,_t.fillRect(F,I,128,128);let it=_t.createLinearGradient(0,I,0,I+128);it.addColorStop(0,"rgba(0,0,0,.55)"),it.addColorStop(.16,"rgba(0,0,0,.08)"),it.addColorStop(.85,"rgba(255,255,255,.03)"),it.addColorStop(1,"rgba(255,255,255,.14)"),_t.fillStyle=it,_t.fillRect(F,I,128,128)}}),H=[],q=[],Q=Math.cos(Sn.degToRad(ii.pitch)),W=(_t,dt,St)=>{for(let ot=1;ot<_t.length-1;ot++)for(let B of[_t[0],_t[ot],_t[ot+1]])H.push(...B),q.push(dt(B)/120,St(B)/Q/140)};W([m,b,_,g],_t=>_t[0],_t=>Nn+c-_t[2]),W([p,d,g,_],_t=>_t[0],_t=>_t[2]+c),W([d,m,g],_t=>_t[2],_t=>_t[0]+c),W([b,p,_],_t=>_t[2],_t=>kn+c-_t[0]);let tt=new Fe;tt.setAttribute("position",new fe(H,3)),tt.setAttribute("uv",new fe(q,2)),tt.computeVertexNormals(),s(tt,new pe({map:X,roughness:.6,side:we,shadowSide:we}));for(let[_t,dt]of[[g,_],[d,g],[m,g],[p,_],[b,_]]){let St=new nt(..._t),ot=new nt(...dt),B=St.distanceTo(ot),F=s(new ir(8,B,4,12),o);F.position.copy(St).add(ot).multiplyScalar(.5),F.quaternion.setFromUnitVectors(new nt(0,1,0),ot.sub(St).normalize())}let[N,$,O,j]=ii.chimney,K=Math.max(ii.chimneyTop,f+15),ct=(_t,dt,St,ot)=>s(new Pe(O-N+_t,dt,j-$+_t),ot).position.set((N+O)/2,St,($+j)/2);ct(0,200,K-106,o),ct(8,6,K-3,o)}let T=(X,H)=>{let q=new X;return q.moveTo(-H,-H),q.lineTo(kn+H,-H),q.lineTo(kn+H,Nn+H),q.lineTo(-H,Nn+H),q.closePath(),q};{let X=T(Ie,Dn+2);X.holes.push(T(Fn,Dn-.5)),s(new We(X,{depth:a-si+1,bevelEnabled:!1}).rotateX(Math.PI/2),o).position.y=a}{let X=r(500,512,W=>{for(let tt=0;tt<5;tt++)W.drawImage(t,tt*37,0,100,256,tt*100,0,100,512),W.fillStyle="rgba(60,32,8,.75)",W.fillRect(tt*100,0,5,512),W.fillStyle="rgba(255,225,170,.25)",W.fillRect(tt*100+5,0,3,512)}),H=new pe({map:X,roughness:.6}),q=(W,tt)=>{let N=new Mi(new Ie(W.map(j=>new Ft(...j)))).rotateX(Math.PI/2),$=N.attributes.position,O=N.attributes.uv;for(let j=0;j<$.count;j++){let K=$.getX(j),ct=$.getZ(j);O.setXY(j,(tt?ct:K)/50,(tt?K:ct)/200)}s(N,H).position.y=si};q([[-Dn,-Dn],[kn+Dn,-Dn],[kn,0],[0,0]],!0),q([[0,Nn],[_n.x0,Nn],[_n.x0,_n.y],[_n.x1,_n.y],[_n.x1,Nn],[kn,Nn],[kn+Dn,Nn+Dn],[-Dn,Nn+Dn]],!0),q([[-Dn,-Dn],[0,0],[0,Nn],[-Dn,Nn+Dn]],!1),q([[kn,0],[kn+Dn,-Dn],[kn+Dn,Nn+Dn],[kn,Nn]],!1),s(new Xe(kn-8,_n.y-8).rotateX(Math.PI/2),new pe({color:16052974,roughness:1}),!1).position.set(kn/2,e-1.5,_n.y/2)}let y=new re(10131600),A=new Ui(new Ue(1,1,1,20),new pn,_h),E=new Ui(new Ue(6,6,1,24),o,pr.length),x=new Le;po.forEach((X,H)=>{let q=H<pr.length?4.4:2.4;A.setMatrixAt(H,x.makeScale(q,1.6,q).setPosition(X.x,si-.6,X.y)),A.setColorAt(H,y),H<pr.length&&E.setMatrixAt(H,x.makeTranslation(X.x,si-.4,X.y))}),A.frustumCulled=E.frustumCulled=!1,n.add(A,E);let S=r(64,64,X=>{let H=X.createRadialGradient(32,32,0,32,32,32);H.addColorStop(0,"rgba(255,255,255,1)"),H.addColorStop(.18,"rgba(255,255,255,.75)"),H.addColorStop(.45,"rgba(255,255,255,.16)"),H.addColorStop(1,"rgba(255,255,255,0)"),X.fillStyle=H,X.fillRect(0,0,64,64)}),R=1/Math.tan(Sn.degToRad(12)),v=(X,H,q)=>{let Q=new Fe().setAttribute("position",new fe(X.flat(),3));q&&Q.setAttribute("color",new fe(new Float32Array(X.length*3),3));let W=new nr(Q,new Cs({map:S,size:H*R,vertexColors:!!q,color:q?16777215:14281215,transparent:!0,depthWrite:!1,blending:Ki}));return W.renderOrder=5,W},P=v(po.map(X=>[X.x,si-3,X.y]),26,!0);n.add(P);let C=new Ce,w=new Ce;{let X=5,H=()=>(X=X*16807%2147483647)/2147483647,q=[],Q=[],W=[];fh.forEach((tt,N)=>{let $=fh[(N+1)%fh.length];q.push(tt.x,si,tt.y,$.x,si,$.y,tt.x,si,tt.y,tt.x,si-tt.len,tt.y);for(let O=5;O<=tt.len;O+=5.5)(H()<.1?W:Q).push([tt.x+H()*2-1,si-O,tt.y+H()*2-1])}),C.add(new Xo(new Fe().setAttribute("position",new fe(q,3)),new to({color:12897492,transparent:!0,opacity:.55}))),w.add(v(Q,7),v(W,17)),C.add(w),n.add(C)}let U=(X,H,q,Q)=>{A.setColorAt(X,H?q.clone().lerp(new re(1,1,1),.55):y),i.uniforms.uLampCol.value[X].copy(q).multiplyScalar(H?Q:0);let W=H?q:new re(0,0,0);P.geometry.attributes.color.setXYZ(X,W.r,W.g,W.b)},Z=()=>{A.instanceColor.needsUpdate=!0,P.geometry.attributes.color.needsUpdate=!0},z={season:!1,sople:!1},Y=()=>{C.visible=z.season,w.visible=z.sople,i.uniforms.uIcicles.value=z.season&&z.sople?.18:0};return Y(),{group:n,set(X,H,q=[255,214,165],Q=1){if(X==="sople"){z.sople=H,Y();return}po.forEach((W,tt)=>{let N=tt<pr.length;(N?W.group!==X:X!=="led_front")||U(tt,H,Tm(q),(N?190:260)*(.25+.75*Q))}),Z()},setLeds(X){X.forEach((H,q)=>U(pr.length+q,Math.max(...H)>6,Tm(H),260)),Z()},setSeason(X){z.season=X,Y()}}}function mf(i,t,e=30){let n=null,s=e;for(let{id:r,rect:[o,a,l,c]}of Ei){let u=Math.hypot(Math.max(o-i,0,i-l),Math.max(a-t,0,t-c));u<s&&(s=u,n=r)}return n}function yh(i){let{rect:t}=Ei.find(n=>n.id===i),e=[0,1,2,3].map(n=>{let s=n%2,r=1-s,o=n<2?-1:1,a=Ei.filter(c=>c.id!==i&&c.rect[r]<t[r+2]&&c.rect[r+2]>t[r]).map(c=>o*(c.rect[(n+2)%4]-t[n])).filter(c=>c>=0),l=o<0?t[n]:(s?Se.d:Se.w)-t[n];return Math.abs(Math.min(32,l,...a))});return{rect:t,walls:e}}var Vs=nt,Cm=["pasek_salon","pasek_rtv","choinka","domki"];for(let i of["clipping_planes_pars_vertex","clipping_planes_pars_fragment"])Me[i]=Me[i].replace(/(?<!centroid )varying vec3 vClipPosition/,"centroid varying vec3 vClipPosition");async function Pm(i){let t=await new ra().loadAsync(i);return t.colorSpace=me,t.anisotropy=16,t}function Im(i,t){let{wallHeight:e,elevation:n,azimuth:s,labels:r,names:o={},mirror:a,interactive:l,onTap:c,onZoom:u,orientation:h}=t,f=new nh({antialias:!0,alpha:!0});f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.shadowMap.enabled=!0,f.shadowMap.type=or,i.appendChild(f.domElement),f.domElement.style.display="block";let d=new er,p=new Ce;p.position.set(-Se.w/2,0,-Se.d/2);let b=new Ce;b.add(p),a&&(b.scale.x=-1),d.add(b);let m=Am(p),g={},_={eye:(V,at)=>Math.min(1,1/((g[V]??1)+at))},T=new Map,y=(V,at={})=>{let xt=V+JSON.stringify(at);return T.has(xt)||T.set(xt,new pe({color:V,roughness:.8,...at})),T.get(xt)},A=(V,at,xt=!0)=>{let bt=new ze(V,at);return bt.castShadow=bt.receiveShadow=xt,p.add(bt),bt};{let V=[],at=[],xt=[],bt=new re;for(let{tag:yt,dir:Ot,pts:Tt}of pf(e)){let Vt=Math.max(...Tt.map(Qt=>Qt[2]));yt==="deck"?bt.set(Ot[2]>0?11117723:9209727):Ot[2]>0&&Vt===e?bt.set(4014924):Vt===0&&Ot[2]>0?bt.set(9402979):Vt<=0?bt.set(10130570):bt.set(15855336);let Zt=[Tt[0],Tt[3],Tt[2],Tt[1]];for(let Qt of[0,1,2,0,2,3])V.push(Zt[Qt][0],Zt[Qt][2],Zt[Qt][1]),at.push(Ot[0],Ot[2],Ot[1]),xt.push(bt.r,bt.g,bt.b)}let ut=new Fe;ut.setAttribute("position",new fe(V,3)),ut.setAttribute("normal",new fe(at,3)),ut.setAttribute("color",new fe(xt,3)),A(ut,m.apply(new pe({vertexColors:!0,roughness:.9})))}let E=V=>{let ut=document.createElement("canvas");ut.width=2*525,ut.height=1750;let yt=ut.getContext("2d"),Ot=31,Tt=()=>(Ot=Ot*16807%2147483647)/2147483647;for(let Zt=0;Zt<10;Zt++)for(let Qt=0;Qt<2;Qt++){let se=Qt*525,ue=(9-Zt)*175;yt.save(),yt.beginPath(),yt.rect(se,ue,525,175),yt.clip(),yt.fillStyle=V.base,yt.fillRect(se,ue,525,175);for(let ce=0;ce<16;ce++){yt.save(),yt.translate(se+Tt()*525,ue+Tt()*175),yt.scale(525*(.08+Tt()*.2),175*(.15+Tt()*.35));let ae=yt.createRadialGradient(0,0,0,0,0,1),xe=Tt()<.5?"120,114,108":"230,227,222";ae.addColorStop(0,`rgba(${xe},.16)`),ae.addColorStop(1,`rgba(${xe},0)`),yt.fillStyle=ae,yt.fillRect(-1,-1,2,2),yt.restore()}if(V.waves==="all"||Zt>=4&&Zt<7)for(let ce=0;ce<9;ce++){let ae=ue+(ce+.5)*175/9,xe=3+Tt()*4,ke=Tt()*6;for(let[Ae,on]of[[0,"rgba(95,89,83,.28)"],[4,"rgba(255,253,248,.3)"]]){yt.beginPath();for(let Ee=0;Ee<=525;Ee+=15)yt.lineTo(se+Ee,ae+Ae+Math.sin(Ee/60+ke)*xe+Math.sin(Ee/23+ke*2)*1.5);yt.strokeStyle=on,yt.lineWidth=3,yt.stroke()}}yt.restore()}yt.fillStyle=V.joint;for(let Zt=0;Zt<=10;Zt++)yt.fillRect(0,Zt*175-2,2*525,4);for(let Zt=0;Zt<=2;Zt++)yt.fillRect(Zt*525-2,0,4,1750);let Vt=new Rn(ut);return Vt.colorSpace=me,Vt.wrapS=Vt.wrapT=Tn,Vt.anisotropy=8,Vt},x=V=>new pe({map:E(V),roughness:.45,side:we}),S=x({base:"#dedbd6",joint:"#6f6962"}),R=x({base:"#aba7a2",joint:"#7c7771",waves:"all"}),v=({room:V,n:at,at:xt,span:[bt,ut],joint:yt,door:Ot,z:[Tt,Vt]=[0,e-.2],zJoint:Zt=0},Qt)=>{let se=at==="n"||at==="s",ue=at==="s"||at==="e"?1:-1,ce=Ot?[[Ot[1],Tt],[ut,Tt],[ut,Vt],[bt,Vt],[bt,Un],[Ot[1],Un]]:[[bt,Tt],[ut,Tt],[ut,Vt],[bt,Vt]],ae=new Mi(new Ie(ce.map(([ye,je])=>new Ft(ye,je)))),{position:xe,uv:ke,normal:Ae}=ae.attributes,on=xt+ue*.4;for(let ye=0;ye<xe.count;ye++){let je=xe.getX(ye),Ge=xe.getY(ye);ke.setXY(ye,(je-yt)/150,(Ge-Zt)/250),se?(xe.setXYZ(ye,je,Ge,on),Ae.setXYZ(ye,0,0,ue)):(xe.setXYZ(ye,on,Ge,je),Ae.setXYZ(ye,ue,0,0))}let Ee=A(ae,Qt,!1);return Ee.receiveShadow=!0,Ee.userData.tap=["surface",V],{m:Ee,wall:[se?1:0,xt]}};for(let V of zp){let{m:at,wall:xt}=v(V,S);at.userData.wall=xt}let P=[S,R];{let{room:V,rect:[at,xt,bt,ut],h:yt}=wa,Ot=A(new Pe(bt-at,yt,ut-xt),y(10131089));Ot.position.set((at+bt)/2,yt/2,(xt+ut)/2),Ot.userData.tap=["surface",V],v({room:V,n:"w",at,span:[xt,ut],joint:ut-75,z:[0,yt],zJoint:yt},R),v({room:V,n:"s",at:ut,span:[at,bt],joint:at,z:[0,yt],zJoint:yt},R);let Tt=R.clone();Tt.color.setScalar(.8);let Vt=new Xe(bt-at,ut-xt).rotateX(-Math.PI/2).translate((at+bt)/2,yt+.1,(xt+ut)/2);for(let se=0,ue=Vt.attributes.position;se<ue.count;se++)Vt.attributes.uv.setXY(se,(ue.getZ(se)-(ut-75))/150,(ue.getX(se)-at+3)/250);P.push(Tt);let Zt=A(Vt,Tt,!1);Zt.receiveShadow=!0,Zt.userData.tap=["surface",V],A(new Pe(1.2,1.2,ut-xt),new pe({color:14210252,roughness:.35,metalness:.3})).position.set(at,yt,(xt+ut)/2)}let C=Wp({root:p,mat:y,wallHeight:e,ambient:_,surfaces:P}),w={gres:{seed:41,tones:["#a8a29e","#a19b97","#aea9a5","#9b9591","#a6a19e"],dark:"98,90,85",light:"205,201,197",grain:["#776d66","#dbd6d0"],knots:.25,joint:"#2c2322",jointPx:6},panel:{seed:97,tones:["#c3bbb0","#bdb5aa","#c9c1b6","#b8b0a5","#c1b9ae"],dark:"118,107,95",light:"226,220,211",grain:["#8b7f72","#e6e0d6"],knots:.55,joint:"#4a4139",jointPx:4}},U=240,Z=V=>{let xt=2048/U,bt=document.createElement("canvas");bt.width=bt.height=2048;let ut=bt.getContext("2d"),yt=V.seed,Ot=()=>(yt=yt*16807%2147483647)/2147483647,Tt=20*xt,Vt=120*xt,Zt=V.tones,Qt=document.createElement("canvas");Qt.width=Math.ceil(Tt),Qt.height=Math.ceil(Vt);let se=Qt.getContext("2d");for(let ue=0;ue<12;ue++)for(let ce=0;ce<2;ce++){se.globalAlpha=1,se.fillStyle=Zt[Math.floor(Ot()*Zt.length)],se.fillRect(0,0,Tt,Vt);for(let xe=0;xe<9;xe++){let ke=Ot()*Tt,Ae=Ot()*Vt,on=Tt*(.08+Ot()*.2),Ee=Vt*(.12+Ot()*.3);se.save(),se.translate(ke,Ae),se.scale(on,Ee);let ye=se.createRadialGradient(0,0,0,0,0,1),je=Ot()<.62;ye.addColorStop(0,`rgba(${je?V.dark:V.light},.22)`),ye.addColorStop(1,`rgba(${je?V.dark:V.light},0)`),se.fillStyle=ye,se.fillRect(-1,-1,2,2),se.restore()}for(let xe=0;xe<170;xe++){let ke=Ot()*Tt,Ae=Ot()*Vt,on=Vt*(.05+Ot()*.3),Ee=Ot()*6-3;se.globalAlpha=.08+Ot()*.18,se.strokeStyle=V.grain[Ot()<.7?0:1],se.lineWidth=.6+Ot()*1.1,se.beginPath(),se.moveTo(ke,Ae),se.quadraticCurveTo(ke+Ee,Ae+on/2,ke,Ae+on),se.stroke()}if(Ot()<V.knots){let xe=Tt*(.25+Ot()*.5),ke=Vt*(.1+Ot()*.8);for(let Ae=4;Ae>0;Ae--)se.globalAlpha=.08,se.fillStyle="#5d524b",se.beginPath(),se.ellipse(xe,ke,Ae*2.2,Ae*5,0,0,7),se.fill()}let ae=(ue%2*40+ce*120)*xt;for(let xe of[ae,ae-2048])ut.drawImage(Qt,ue*Tt,xe),ut.fillStyle=V.joint,ut.fillRect(ue*Tt,xe-V.jointPx/2,Tt,V.jointPx)}ut.fillStyle=V.joint;for(let ue=0;ue<=12;ue++)ut.fillRect(ue*Tt-V.jointPx/2,0,V.jointPx,2048);return bt},z={marmur:{seed:23,origin:[804,852],base:["#e9e5e0","#e6e2dd","#ebe8e3"],joint:"#6b645c",jointPx:5},beton:{seed:61,origin:[600,804],base:["#b4afa9","#b1aca6","#b7b2ac"],joint:"#4d4843",jointPx:5},jasny:{seed:13,origin:[152,312],base:["#d8d2c9","#d5cfc6","#dbd5cc"],joint:"#5a5048",jointPx:5},bialy:{seed:7,origin:[872,675.5],base:["#e8e5e0"],joint:"#4a3a30",jointPx:5}},Y=(V,at)=>{let ut=document.createElement("canvas");ut.width=ut.height=2048;let yt=ut.getContext("2d"),Ot=at.seed,Tt=()=>(Ot=Ot*16807%2147483647)/2147483647,Vt=(Qt,se,ue,ce,ae,xe)=>{yt.save(),yt.translate(Qt,se),yt.scale(ue,ce);let ke=yt.createRadialGradient(0,0,0,0,0,1);ke.addColorStop(0,`rgba(${ae},${xe})`),ke.addColorStop(1,`rgba(${ae},0)`),yt.fillStyle=ke,yt.fillRect(-1,-1,2,2),yt.restore()},Zt=(Qt,se,ue,ce,ae)=>{let xe=ue,ke=[],Ae=[],on=Math.ceil(ce/9);for(let Ee=0;Ee<=on;Ee++){let ye=Math.sin(Math.PI*Ee/on),je=ae*ye*(.35+Tt()*.65)+.6;ue+=(Tt()-.5)*.7+(xe-ue)*.25,Qt+=Math.cos(ue)*9,se+=Math.sin(ue)*9;let Ge=-Math.sin(ue),an=Math.cos(ue);ke.push([Qt+Ge*je,se+an*je]),Ae.unshift([Qt-Ge*je*.6,se-an*je*.6])}yt.beginPath(),[...ke,...Ae].forEach(([Ee,ye],je)=>je?yt.lineTo(Ee,ye):yt.moveTo(Ee,ye)),yt.closePath(),yt.fillStyle="rgba(168,154,142,.55)",yt.fill(),yt.beginPath(),ke.forEach(([Ee,ye],je)=>je?yt.lineTo(Ee,ye):yt.moveTo(Ee,ye)),yt.strokeStyle="rgba(128,108,94,.6)",yt.lineWidth=1.8,yt.stroke()};for(let Qt=0;Qt<4;Qt++)for(let se=0;se<4;se++){let ue=Qt*512,ce=se*512;if(yt.save(),yt.beginPath(),yt.rect(ue,ce,512,512),yt.clip(),yt.fillStyle=at.base[Math.floor(Tt()*at.base.length)],yt.fillRect(ue,ce,512,512),V==="marmur"){let ae=(Tt()<.7?.95:2.2)+(Tt()-.5)*.4;Zt(ue+Tt()*512*.45,ce-10,ae,512*(.8+Tt()*.6),13),Tt()<.75&&Zt(ue+Tt()*512,ce+Tt()*512*.4,ae+.3,512*(.4+Tt()*.5),7);for(let xe=0;xe<2;xe++)Zt(ue+Tt()*512,ce+Tt()*512,ae-.8+Tt(),512*(.2+Tt()*.4),1.5)}else if(V==="beton"){for(let ae=0;ae<26;ae++)Vt(ue+Tt()*512,ce+Tt()*512,512*(.08+Tt()*.25),512*(.06+Tt()*.18),Tt()<.5?"128,119,110":"214,208,199",.09);yt.fillStyle="rgba(96,88,80,.22)";for(let ae=0;ae<160;ae++)yt.fillRect(ue+Tt()*512,ce+Tt()*512,1.5,1.5)}yt.restore()}yt.fillStyle=at.joint;for(let Qt=0;Qt<=4;Qt++)yt.fillRect(Qt*512-at.jointPx/2,0,at.jointPx,2048),yt.fillRect(0,Qt*512-at.jointPx/2,2048,at.jointPx);return ut},X=V=>{let at=new Rn(w[V]?Z(w[V]):Y(V,z[V]));return at.colorSpace=me,at.wrapS=at.wrapT=Tn,at.anisotropy=8,at},H=Object.fromEntries([...Object.keys(w),...Object.keys(z)].map(V=>[V,X(V)])),q=new Map;for(let V of Ei){let[at,xt,bt,ut]=V.rect,Ot=[V.poly||[[at,xt],[bt,xt],[bt,ut],[at,ut]],...(V.progi||[]).map(([xe,ke,Ae,on])=>[[xe,ke],[Ae,ke],[Ae,on],[xe,on]])],Tt=new Mi(Ot.map(xe=>new Ie(xe.map(([ke,Ae])=>new Ft(ke,-Ae))))).rotateX(-Math.PI/2),Vt=Tt.attributes.uv,Zt=Tt.attributes.position,Qt=U,[se,ue]=z[V.floor]?.origin||[0,0];for(let xe=0;xe<Vt.count;xe++)Vt.setXY(xe,(Zt.getX(xe)-se)/Qt,(Zt.getZ(xe)-ue)/Qt);let ce=new pe({map:H[V.floor],roughness:.85}),ae=A(Tt,ce,!1);ae.receiveShadow=!0,ae.position.y=.3,ae.userData.tap=["surface",V.id],q.set(V.id,ae),V.id==="wc"&&P.push(ae.material),r&&p.add(dt(o[V.id]||V.name,...V.label||[(at+bt)/2,(xt+ut)/2]))}let Q=Yp({root:p,mat:y,wallHeight:e,ambient:_,floor:q.get("sypialnia").material}),W=jp({root:p,mat:y,wallHeight:e,ambient:_,floor:q.get("pokoj_pn").material}),tt=Jp({root:p,mat:y,wallHeight:e,ambient:_,floor:q.get("pokoj_pd").material}),N=Kp({root:p,mat:y,wallHeight:e,ambient:_,floor:q.get("lazienka").material}),$=Qp({root:p,mat:y,wallHeight:e,ambient:_,floor:q.get("wiatrolap").material}),O=tm({root:p,mat:y,wallHeight:e,ambient:_,floor:q.get("garderoba").material}),j=nm({root:p,mat:y,wallHeight:e,floor:q.get("spizarnia").material}),K=am({root:p,mat:y,wallHeight:e,ambient:_,floors:["salon","jadalnia","kuchnia","przedpokoj"].map(V=>q.get(V).material)});Mm(A,m),Em(A,m);let ct=um(p,m),_t=()=>{C.refreshShadows(),Q.refreshShadows(),W.refreshShadows(),tt.refreshShadows(),N.refreshShadows(),$.refreshShadows(),O.refreshShadows(),K.refreshShadows()};function dt(V,at,xt){let bt=document.createElement("canvas"),ut=bt.getContext("2d"),yt="600 40px system-ui, sans-serif";ut.font=yt,bt.width=Math.ceil(ut.measureText(V).width)+36,bt.height=60,ut.font=yt,ut.fillStyle="rgba(25,30,38,.72)",ut.beginPath(),ut.roundRect(0,0,bt.width,60,30),ut.fill(),ut.fillStyle="#fff",ut.textAlign="center",ut.textBaseline="middle",ut.fillText(V,bt.width/2,32);let Ot=new Rn(bt);Ot.colorSpace=me;let Tt=new Wo(new Kr({map:Ot,depthTest:!1}));return Tt.position.set(at,e,xt),Tt.scale.set(bt.width*.42,bt.height*.42,1),Tt.renderOrder=10,Tt}let St=(V,at)=>{let xt=document.createElement("canvas");xt.width=xt.height=256;let bt=xt.getContext("2d");bt.fillStyle=V,bt.fillRect(0,0,256,256);let ut=7,yt=()=>(ut=ut*16807%2147483647)/2147483647;for(let Ot=0;Ot<90;Ot++){let Tt=yt()*256,Vt=.6+yt()*2.2,Zt=yt()*6-3;bt.strokeStyle=at[Ot%at.length],bt.lineWidth=Vt,bt.globalAlpha=.25+yt()*.5,bt.beginPath(),bt.moveTo(Tt,0),bt.bezierCurveTo(Tt+Zt,80,Tt-Zt,170,Tt,256),bt.stroke()}return xt},ot=(V,at)=>{let xt=new Rn(V);return xt.colorSpace=me,xt.wrapS=xt.wrapT=Tn,xt.repeat.set(...at),new pe({map:xt,roughness:.6})},B=St("#b57d35",["#8a5418","#d29c4e","#70420f"]),F=St("#f3f0ec",["#dfdad4","#fcfbf9","#cdc7c0"]),I=m.apply(ot(B,[1/90,1/90])),G=m.apply(ot(B,[1,1])),J=ot(F,[1/100,1/100]),it=y(11842480,{metalness:.15,roughness:.4}),st=(V,at,xt,bt,ut,yt,Ot,Tt)=>{let Vt=new Ie;Vt.moveTo(at,0),Vt.lineTo(at,Un),Vt.lineTo(xt,Un),Vt.lineTo(xt,0),Vt.lineTo(ut,0),Vt.lineTo(ut,Un-5),Vt.lineTo(bt,Un-5),Vt.lineTo(bt,0),Vt.closePath();let Zt=new We(Vt,{depth:Ot-yt,bevelEnabled:!1}),Qt=A(Zt,Tt);V?Qt.position.z=yt:(Qt.rotation.y=-Math.PI/2,Qt.position.x=Ot)},mt=(V,at,xt,bt,ut,yt,Ot)=>{let Tt=new Ie,Vt=5,Zt=Un+Vt;Tt.moveTo(at-Vt,0),Tt.lineTo(at-Vt,Zt),Tt.lineTo(xt+Vt,Zt),Tt.lineTo(xt+Vt,0),Tt.lineTo(ut,0),Tt.lineTo(ut,Un-5),Tt.lineTo(bt,Un-5),Tt.lineTo(bt,0),Tt.closePath();let Qt=A(new We(Tt,{depth:1.2,bevelEnabled:!1}),J),se=Ot>0?yt:yt-1.2;Qt.userData.wall=[V?1:0,yt],V?Qt.position.z=se:(Qt.rotation.y=-Math.PI/2,Qt.position.x=se+1.2)},It=Un-6,gt=.155,k=[[.179,.206],[.327,.353],[.472,.501],[.619,.649],[.766,.797]],jt=new pe({color:15923450,emissive:14675698,emissiveIntensity:.32,transparent:!0,opacity:.9,roughness:.3}),Xt=V=>{let bt=document.createElement("canvas");bt.width=512,bt.height=1280;let ut=bt.getContext("2d"),yt=gt*512;for(let Tt=0;Tt<1280;Tt+=160)ut.save(),ut.translate(0,Tt+160),ut.rotate(-Math.PI/2),ut.drawImage(F,0,0,160,512),ut.restore();for(let Tt of[0,512-yt])ut.drawImage(F,0,0,80,256,Tt,0,yt,1280);let Ot=(Tt,Vt=.45,Zt=2)=>{ut.fillStyle=`rgba(70,64,58,${Vt})`,ut.fillRect(yt,Tt,512-2*yt,Zt)};return Ot(.061*1280),Ot(.916*1280),ut.fillStyle="rgba(60,55,50,.7)",ut.fillRect(yt-1,0,3,1280),ut.fillRect(512-yt-2,0,3,1280),k.slice(V).forEach(([Tt,Vt])=>{ut.fillStyle="rgba(95,86,78,.10)",ut.fillRect(yt,Tt*1280,512-2*yt,(Vt-Tt)*1280),Ot(Tt*1280,.65,3),Ot(Vt*1280,.65,3)}),bt},Kt=new Map,Wt=(V,at)=>{let xt=new Ce,bt=new Ie,ut=gt*V;bt.moveTo(0,0),bt.lineTo(V,0),bt.lineTo(V,It),bt.lineTo(0,It),bt.closePath();for(let[Ot,Tt]of k.slice(0,at)){let Vt=It*(1-Ot),Zt=It*(1-Tt),Qt=new Fn;Qt.moveTo(ut,Zt),Qt.lineTo(ut,Vt),Qt.lineTo(V-ut,Vt),Qt.lineTo(V-ut,Zt),Qt.closePath(),bt.holes.push(Qt);let se=new ze(new Pe(V-2*ut,Vt-Zt,1.2),jt);se.position.set(V/2,(Zt+Vt)/2,0),xt.add(se)}Kt.has(at)||Kt.set(at,Xt(at));let yt=new ze(new We(bt,{depth:4,bevelEnabled:!1}).translate(0,0,-2),ot(Kt.get(at),[1/V,1/It]));return yt.material.map.anisotropy=8,yt.castShadow=yt.receiveShadow=!0,xt.add(yt),xt},ht=(V,at,xt)=>(V.userData.tap=[at,xt],V),lt=new Map;for(let V of dr){let at=V.closed[0]!==0,[xt,bt]=V.hinge,ut=fr.find(([Ee,ye,je,Ge])=>xt>=Ee&&xt<=je&&bt>=ye&&bt<=Ge),yt=at?xt:bt,Ot=yt+(at?V.closed[0]:V.closed[1])*V.w,Tt=at?bt:xt,Vt=-(at?V.swing[1]:V.swing[0]),Zt=at?ut[3]-ut[1]:ut[2]-ut[0],Qt=V.exterior?12:Zt,[se,ue]=[Tt,Tt+Vt*Qt].sort((Ee,ye)=>Ee-ye),[ce,ae]=at?[ut[0],ut[2]]:[ut[1],ut[3]];if(st(at,ce,ae,Math.min(yt,Ot),Math.max(yt,Ot),se,ue,V.exterior?y(3093559):J),!V.exterior)for(let[Ee,ye]of[[se,-1],[ue,1]])mt(at,ce,ae,Math.min(yt,Ot),Math.max(yt,Ot),Ee,ye);let xe=ht(new Ce,"door",V.id);xe.position.set(xt,0,bt),xe.userData.wall=[at?1:0,Tt],p.add(xe);let ke=Math.atan2(-V.closed[1],V.closed[0]),Ae=-Math.sign(Math.sin(ke)*V.swing[0]+Math.cos(ke)*V.swing[1]),on=(Ee,ye,je,Ge,an)=>{let mn=new ze(Ee,ye);mn.position.set(je,Ge,an),mn.castShadow=mn.receiveShadow=!0,xe.add(mn)};if(V.exterior){on(new Pe(V.w,It,4),y(3685954),V.w/2,It/2+.8,Ae*2);let Ee=(Ge,an,mn)=>on(new We(new Ie(Ge.map(yr=>new Ft(...yr))),{depth:an,bevelEnabled:!1}).translate(0,0,-an/2),mn,0,0,Ae*2),ye=Ge=>30+22*((Ge-98)/68)**2,je=18;for(let[Ge,an]of[[30,58],[63,93],[99,129],[136,166]])for(let[mn,yr,bo]of[[0,4.8,y(12894909,{roughness:.4})],[3.2,5.2,y(11123910,{roughness:.12})]])Ee([[ye(Ge)+mn,Ge+mn],[ye(Ge)+je-mn,Ge+mn],[ye(an)+je-mn,an-mn],[ye(an)+mn,an-mn]],yr,bo)}else{let Ee=Wt(V.w,V.glass);Ee.position.set(0,.8,Ae*2),xe.add(Ee)}for(let Ee of[-1,1]){let ye=Ae*2+Ee*2.4;on(new Pe(5,5,.8),it,V.w-6,105,ye),on(new Pe(5,5,.8),it,V.w-6,98,ye),on(new Pe(1.6,1.6,4),it,V.w-6,105,ye+Ee*2),on(new Pe(13,1.6,1.4),it,V.w-11.7,105,ye+Ee*4)}lt.set(V.id,Ee=>{let ye=Sn.degToRad(Ee),je=V.closed[0]*Math.cos(ye)+V.swing[0]*Math.sin(ye),Ge=V.closed[1]*Math.cos(ye)+V.swing[1]*Math.sin(ye);xe.rotation.y=Math.atan2(-Ge,je)})}{let V=ks,at=Wt(V.y1-V.y0,V.glass),xt=(V.y1-V.y0)/2;at.rotation.y=-Math.PI/2,p.add(at);let bt=A(new Pe(2,30,3),it),ut=A(new Pe(7.5,13,V.y1-V.y0+V.travel+6),J);ut.position.set(V.x+.2,Un+6,(V.y0+V.y1-V.travel)/2),ht(at,"door",V.id),at.userData.wall=bt.userData.wall=ut.userData.wall=[0,V.x];let yt=[-1,1].map(Ot=>[Ot,A(new Pe(1.5,16,4),it)]);for(let[,Ot]of yt)Ot.userData.wall=[0,V.x];lt.set(V.id,Ot=>{let Tt=(V.y0+V.y1)/2-Ot*V.travel;at.position.set(V.x+1.8,4,Tt-xt);for(let[Vt,Zt]of yt)Zt.position.set(V.x-.7,Un-1,Tt+Vt*28);bt.position.set(V.x-1,103,Tt+xt-6)})}let wt=new pe({color:10474741,transparent:!0,opacity:.32,roughness:.1,depthWrite:!1}),L=y(15921388,{roughness:.4}),M=(V,at,xt,bt,ut=[[xt,V-xt]])=>{let yt=new Ie;yt.moveTo(0,0),yt.lineTo(V,0),yt.lineTo(V,at),yt.lineTo(0,at),yt.closePath();for(let[Tt,Vt]of ut){let Zt=new Fn;Zt.moveTo(Tt,xt),Zt.lineTo(Tt,at-xt),Zt.lineTo(Vt,at-xt),Zt.lineTo(Vt,xt),Zt.closePath(),yt.holes.push(Zt)}let Ot=new ze(new We(yt,{depth:bt,bevelEnabled:!1}).translate(0,0,-bt/2),I);return Ot.castShadow=Ot.receiveShadow=!0,Ot},rt=(V,at)=>{let xt=new ze(new Xe(V,at),wt);return xt.position.set(V/2,at/2,0),xt},Pt=(V,at,xt,bt,ut,yt,Ot,Tt)=>{let Vt=new ze(new Pe(at,xt,bt),Tt);return Vt.position.set(ut,yt,Ot),Vt.castShadow=Vt.receiveShadow=!0,V.add(Vt),Vt},pt=(()=>{let V=document.createElement("canvas");V.width=256,V.height=32;let at=V.getContext("2d");return at.drawImage(B,0,0,256,256,0,0,256,32),at.fillStyle="rgba(255,230,180,.35)",at.fillRect(0,2,256,5),at.fillStyle="rgba(50,25,0,.55)",at.fillRect(0,26,256,6),V})();for(let V of yi){let[at,xt,bt,ut]=V.rect,yt=V.outer==="n"||V.outer==="s",Ot=yt?bt-at:ut-xt,Tt=V.z1-V.z0,Vt=ht(new Ce,"shutter",V.id),[Zt,Qt,se]={n:[at,xt,0],s:[bt,ut,Math.PI],e:[bt,xt,-Math.PI/2],w:[at,ut,Math.PI/2]}[V.outer];Vt.position.set(Zt,V.z0,Qt),Vt.rotation.y=se,Vt.userData.wall=yt?[1,xt]:[0,at],p.add(Vt);let ue=V.outer==="s"||V.outer==="w",ce=V.sashes.length,ae=Ot/ce,xe=V.sashes.map((Ge,an)=>[an*ae,(an+1)*ae]),ke=M(Ot,Tt,6,7,xe.map(([Ge,an],mn)=>[Ge+(mn?3:6),an-(mn<ce-1?3:6)]));ke.position.z=V.depth,Vt.add(ke),V.sashes.forEach((Ge,an)=>{let[mn,yr]=xe[ue?ce-1-an:an],bo=mn+(mn===0?4:1),Mf=yr-(yr===Ot?4:1),za=Mf-bo,ka=Tt-8;if(!Ge){let Ha=rt(za,ka);Ha.position.set((bo+Mf)/2,Tt/2,V.depth),Vt.add(Ha);return}let So=ht(new Ce,"window",Ge);So.position.set(bo,4,V.depth+(V.psk?7.5:4.5));let m0=M(za,ka,V.psk?8:7,5);So.add(m0,rt(za,ka));let g0=mn===0&&ce>1?za-3.5:3.5;Pt(So,2,12,2.5,g0,Math.min(ka*.45,100),4,it),Vt.add(So),lt.set(`okno:${Ge}`,Ha=>{So.rotation.x=Sn.degToRad(Ha)})});let Ae=Math.min(17,Tt*.22),on=V.depth-4.5,Ee=ht(new Ce,"shutter",V.id);Pt(Ee,Ot,Ae,on,Ot/2,Tt-Ae/2,on/2,G);for(let Ge of[2,Ot-2])Pt(Ee,4,Tt-Ae,5,Ge,(Tt-Ae)/2,6,G);let ye=new Rn(pt);ye.colorSpace=me,ye.wrapS=ye.wrapT=Tn;let je=Pt(Ee,Ot-6,1,2,Ot/2,0,6,m.apply(new pe({map:ye,roughness:.6})));if(Vt.add(Ee),lt.set(`roleta:${V.id}`,Ge=>{let an=Math.max(0,Math.min(1,Ge))*(Tt-Ae);je.visible=an>.5,je.scale.y=Math.max(an,.5),je.position.y=Tt-Ae-an/2,ye.repeat.set(1,an/5.5)}),V.z0>0){let Ge=yt?ut-xt:bt-at;Pt(Vt,Ot+8,3,14,Ot/2,1.5,Ge+2,V.id.startsWith("pokoj_")?G:L)}}let Lt=new oa(16777215,10131087,1.9);d.add(Lt);let Dt=new ro(16774374,1.15);Dt.position.set(-600,1400,700),Dt.castShadow=!0,Dt.shadow.mapSize.set(2048,2048),Object.assign(Dt.shadow.camera,{left:-950,right:950,top:950,bottom:-950,near:200,far:3200}),Dt.shadow.bias=-4e-4,Dt.shadow.normalBias=1.2,d.add(Dt);let Et=new ro(16777215,.75);Et.position.set(-350,1400,500),d.add(Et);{let at=[[2,2],[Se.w-2,2],[Se.w-2,Se.d-2],[932.5,Se.d-2],[932.5,892],[383.5,892],[383.5,Se.d-2],[2,Se.d-2]],xt=new ze(new Mi(new Ie(at.map(([bt,ut])=>new Ft(bt,-ut)))).rotateX(-Math.PI/2),new pn({colorWrite:!1,depthWrite:!1,side:we}));if(xt.position.set(-Se.w/2,e-.8,-Se.d/2),a&&(xt.scale.x=-1,xt.position.x*=-1),xt.castShadow=!0,d.add(xt),h!==void 0){let bt=ii.over,ut=new Ie([[-bt,-bt],[Se.w+bt,-bt],[Se.w+bt,Se.d+bt],[-bt,Se.d+bt]].map(([Vt,Zt])=>new Ft(Vt,-Zt)));ut.holes.push(new Fn(at.map(([Vt,Zt])=>new Ft(Vt,-Zt))));let yt=new ze(new Mi(ut).rotateX(-Math.PI/2),xt.material);yt.position.copy(xt.position).setY(ii.soffit),yt.scale.copy(xt.scale),yt.castShadow=!0;let Ot=[];for(let{dir:Vt,pts:Zt}of pf(e)){let[Qt,se]=[0,1].map(ae=>(Zt[0][ae]+Zt[2][ae])/2),ue=[Qt+Vt[0]*5,se+Vt[1]*5];if(!Vt[2]&&Zt.some(ae=>ae[2]>0)&&(ue[0]<0||ue[1]<0||ue[0]>Se.w||ue[1]>Se.d||ue[0]>383.5&&ue[0]<932.5&&ue[1]>894))for(let ae of[0,1,2,0,2,3])Ot.push(Zt[ae][0]-Vt[0]*4,Zt[ae][2],Zt[ae][1]-Vt[1]*4)}let Tt=new ze(new Fe().setAttribute("position",new fe(Ot,3)),xt.material);Tt.position.copy(xt.position).setY(0),Tt.scale.copy(xt.scale),Tt.castShadow=!0,d.add(yt,Tt)}}let Mt=new Vn(24,1,100,2e4),qt=[];for(let V of[-Se.w/2,Se.w/2])for(let at of[-Se.d/2-260,Se.d/2+120])for(let xt of[-47,e])qt.push(new Vs(V,xt,at));let Gt=[];{let V=Se.w/2+ii.over+5,at=Se.d/2+ii.over+5;for(let xt of[-V,V])for(let bt of[-at,at])for(let ut of[-47,ii.fascia])Gt.push(new Vs(xt,ut,bt));for(let xt of[-190,190])Gt.push(new Vs(xt,627,0))}let et=!1,Ct=!1,kt=new Vs(0,0,-50),Ht=3e3,$t=(V,at)=>{let xt=Sn.degToRad(V),bt=Sn.degToRad(at);Mt.position.set(Math.sin(bt)*Math.cos(xt),Math.sin(xt),Math.cos(bt)*Math.cos(xt)).multiplyScalar(Ht).add(kt),Mt.lookAt(kt),Mt.updateMatrixWorld()},vt=50,zt=V=>{let[at,xt,bt,ut]=te.rect,yt=[];for(let Ot of[at,bt])for(let Tt of[xt,ut])for(let Vt of[0,e])yt.push(p.localToWorld(new Vs(Ot,Vt,Tt)));p.localToWorld(kt.set((at+bt)/2,e*.36,(xt+ut)/2)),Ht=1500;for(let Ot=0;Ot<6;Ot++){let Tt=0;for(let Vt=0;Vt<360;Vt+=30){$t(vt,Vt);for(let Zt of yt){let Qt=Zt.clone().project(Mt);Tt=Math.max(Tt,Math.abs(Qt.x),Math.abs(Qt.y))}}Ht*=Tt/.9}$t(vt,V)},Ut=()=>{if(te)return zt(gn.getAzimuthalAngle()*Sn.RAD2DEG);let V=et?9:n,at=et?24:s,xt=et?Gt:qt;kt.set(0,0,-50);for(let bt=0;bt<8;bt++){$t(V,at);let ut=xt.map(Qt=>Qt.clone().project(Mt)),yt=ut.map(Qt=>Qt.x),Ot=ut.map(Qt=>Qt.y),Tt=(Math.max(...yt)+Math.min(...yt))/2,Vt=(Math.max(...Ot)+Math.min(...Ot))/2,Zt=Math.tan(Sn.degToRad(Mt.fov/2))*Ht;kt.addScaledVector(new Vs().setFromMatrixColumn(Mt.matrixWorld,0),Tt*Zt*Mt.aspect),kt.addScaledVector(new Vs().setFromMatrixColumn(Mt.matrixWorld,1),Vt*Zt),Ht*=Math.max((Math.max(...yt)-Math.min(...yt))/2,(Math.max(...Ot)-Math.min(...Ot))/2)/.96}$t(V,at)},Jt=0,Yt=()=>{Jt||(Jt=requestAnimationFrame(()=>{Jt=0,Oa()}))},Bt=p.children.filter(V=>V.isSprite),te=null,He=0,sn=0;d.traverse(V=>{V.isLight&&V.layers.enable(1)});let jn=[[1,0],[0,1],[-1,0],[0,-1]].map(([V,at])=>new Kn(new Vs(V,0,at),0)),Ys=new ze(new Xe(2,2),new ai({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{a:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float a;void main(){gl_FragColor=vec4(.035,.045,.06,a);}"}));Ys.frustumCulled=!1;let Da=new er;Da.add(Ys);let mo=[],go=[];p.updateWorldMatrix(!0,!0);{let V=p.matrixWorld.clone().invert(),at=new Si;p.traverse(bt=>{bt.isMesh&&!bt.userData.solid&&(at.setFromObject(bt).applyMatrix4(V),go.push({o:bt,a:[at.min.x,at.min.z],z:[at.min.y,at.max.y],b:[at.max.x,at.max.z]}))});let xt=bt=>{if(bt.isMesh&&!bt.userData.wall&&!bt.userData.keep){let{min:ut,max:yt}=at.setFromObject(bt).applyMatrix4(V),Ot=ut.y>20&&mf((ut.x+yt.x)/2,(ut.z+yt.z)/2,20),Tt=Ot&&yh(Ot).rect;Tt&&[[yt.x-Tt[0],ut.x-Tt[0]],[yt.z-Tt[1],ut.z-Tt[1]],[Tt[2]-ut.x,Tt[2]-yt.x],[Tt[3]-ut.z,Tt[3]-yt.z]].forEach(([Vt,Zt],Qt)=>{Vt>0&&(Vt<3.95||Vt<12&&Vt+Zt<1)&&(bt.userData.wall=[Qt%2,Tt[Qt]])})}bt.userData.wall?mo.push(bt):bt.children.forEach(xt)};xt(p)}let Vi=new er,Zs=Vi.add(new Ce).children[0];Zs.matrixAutoUpdate=!1,Zs.matrix.copy(p.matrixWorld);let xo=[0,1,2,3].map(()=>{let V=new ze(new Xe(1,e),new pn({color:4146509,side:we}));return V.visible=!1,Zs.add(V),V}),_o=V=>{let at=V.userData.wall;return at&&[at[0],at[0]+2].some(xt=>te.near[xt]&&Math.abs(at[1]-te.rect[xt])<40)},$s=()=>{let V=p.worldToLocal(Mt.position.clone()),{rect:at,walls:xt}=te;te.near=[],te.at=[],jn.forEach((bt,ut)=>{let yt=ut<2?-1:1,Ot=yt*((ut%2?V.z:V.x)-at[ut])>0,Tt=at[ut]+yt*(Ot?xt[ut]?-.2:0:xt[ut]&&xt[ut]-.3);te.near[ut]=Ot,te.at[ut]=Tt,bt.normal.set(ut%2?0:-yt,0,ut%2?-yt:0),bt.constant=yt*Tt,bt.applyMatrix4(p.matrixWorld)})},yo=66,Na=96,rs=new Map,Ah=(V,at)=>{let xt=V+at,{rect:bt,walls:ut}=yh(V),yt=at%2;if(rs.has(xt))return rs.get(xt);let Ot=ce=>at<2?ce.b[yt]-bt[at]:bt[at]-ce.a[yt],Tt=ce=>at<2?ce.a[yt]-bt[at]:bt[at]-ce.b[yt],Vt=(ce,ae)=>(ce.a[ae]+ce.b[ae])/2,Zt=(ce,ae,xe)=>Math.min(ce.b[xe],ae.b[xe])-Math.max(ce.a[xe],ae.a[xe]),Qt=ut[at]?go.filter(ce=>(ce.o.userData.stands??at)===at&&ce.z[1]>4&&ce.z[0]<215&&Ot(ce)>0&&Ot(ce)<=Na&&[0,1].every(ae=>Vt(ce,ae)>bt[ae]&&Vt(ce,ae)<bt[ae+2])):[],se=new Set(Qt.filter(ce=>ce.z[1]>90&&ce.z[0]<150&&(Ot(ce)<=yo||Tt(ce)<8)));for(let ce=!0;ce;){ce=!1;for(let ae of Qt){if(se.has(ae))continue;let xe=ke=>[0,1].every(Ae=>Vt(ae,Ae)>ke.a[Ae]-3&&Vt(ae,Ae)<ke.b[Ae]+3)||Ot(ae)<=yo&&[0,1].every(Ae=>Zt(ae,ke,Ae)>Math.min(1,(ae.b[Ae]-ae.a[Ae])/2));[...se].some(xe)&&(se.add(ae),ce=!0)}}let ue=[...se].map(ce=>ce.o);return rs.set(xt,ue),ue},vo=()=>new Set(te.near.flatMap((V,at)=>V?Ah(te.id,at):[])),Ua=V=>{let at=[...new Set([...V].flatMap(xt=>xt.material))].map(xt=>[xt,{blending:xt.blending,blendSrc:xt.blendSrc,blendDst:xt.blendDst,blendSrcAlpha:xt.blendSrcAlpha,blendDstAlpha:xt.blendDstAlpha,blendAlpha:xt.blendAlpha,colorWrite:xt.colorWrite,depthWrite:xt.depthWrite}]);Mt.layers.set(1);for(let[xt]of at)Object.assign(xt,{colorWrite:!1,depthWrite:!0});f.render(d,Mt);for(let[xt,bt]of at)Object.assign(xt,{colorWrite:bt.colorWrite,depthWrite:!1,blending:oc,blendSrc:cc,blendDst:hc,blendSrcAlpha:ac,blendDstAlpha:lc,blendAlpha:.3});f.render(d,Mt);for(let[xt,bt]of at)Object.assign(xt,bt);Mt.layers.set(0)},Oa=()=>{if(f.render(d,Mt),!te||!He)return;$s();let V=f.shadowMap.autoUpdate;f.autoClear=!1,f.shadowMap.autoUpdate=!1,Ys.material.uniforms.a.value=.74*He,f.render(Da,Mt),f.clearDepth(),f.clippingPlanes=jn;let at=mo.filter(ut=>ut.visible&&_o(ut));at.forEach(ut=>{ut.visible=!1});let xt=0;for(let ut=0;ut<4;ut++)for(let yt of[(ut+1)%4,(ut+3)%4]){if(te.near[ut]||!te.walls[ut]||!te.near[yt]||!te.walls[yt])continue;let Ot=xo[xt++],Tt=ut<2?-1:1,Vt=te.rect[ut]+Tt*(te.walls[ut]-.8)/2,Zt=te.at[yt]+(yt<2?-.05:.05);Ot.scale.x=te.walls[ut]+.8,Ot.rotation.y=ut%2?Math.PI/2:0,Ot.position.set(ut%2?Zt:Vt,e/2,ut%2?Vt:Zt),Ot.visible=!0}let bt=vo();bt.forEach(ut=>ut.layers.set(1)),f.render(d,Mt),bt.size&&Ua(bt),bt.forEach(ut=>ut.layers.set(0));for(let ut of at)ut.visible=!0;f.clippingPlanes=[],f.render(Vi,Mt);for(let ut of xo)ut.visible=!1;f.autoClear=!0,f.shadowMap.autoUpdate=V},gn=new oh(Mt,f.domElement);gn.enabled=l,gn.enablePan=!1,gn.minPolarAngle=.02,gn.maxPolarAngle=Math.PI/2.6,gn.addEventListener("change",Yt);let Fa=()=>{gn.maxPolarAngle=et?Sn.degToRad(99):te?Sn.degToRad(84):Math.PI/2.6,gn.minDistance=te?Ht*.35:0,gn.maxDistance=te?Ht*1.4:1/0},Ba=()=>{let V=new Ds().setFromVector3(Mt.position.clone().sub(gn.target));return{t:gn.target.clone(),r:V.radius,el:90-V.phi*Sn.RAD2DEG,az:V.theta*Sn.RAD2DEG}},D=(V,at=!0)=>{cancelAnimationFrame(sn),sn=0;let xt=Ba(),bt=He,ut=V?1:0,yt=te;te=V?{id:V,...yh(V)}:null,Nt=!1,Ut();let Ot={t:kt.clone(),r:Ht,el:V?vt:n,az:V?Ei.find(Qt=>Qt.id===V).view??xt.az:s};Ot.az=xt.az+((Ot.az-xt.az+540)%360+360)%360-180,te??=yt,Bt.forEach(Qt=>{Qt.visible=!V&&!et});let Tt=performance.now(),Vt=Sn.lerp,Zt=Qt=>{let se=at?Math.min(1,Math.max(0,Qt-Tt)/650):1,ue=se*se*(3-2*se);if(kt.lerpVectors(xt.t,Ot.t,ue),Ht=Vt(xt.r,Ot.r,ue),He=Vt(bt,ut,ue),$t(Vt(xt.el,Ot.el,ue),Vt(xt.az,Ot.az,ue)),se<1){gn.enabled=!1,sn=requestAnimationFrame(Zt),Oa();return}sn=0,V||(te=null),gn.target.copy(kt),Fa(),gn.enabled=l,gn.update(),Yt()};Zt(Tt)},ft=0,Nt=!1;gn.addEventListener("start",()=>{Nt=!0});let At=()=>{let V=i.clientWidth,at=i.clientHeight;!V||!at||(f.setSize(V,at),Mt.aspect=V/at,Mt.updateProjectionMatrix(),!Nt&&!sn&&(Ut(),gn.target.copy(kt),Fa(),gn.update()),Yt())},Rt=Rm({wash:m,oak:B,wallHeight:e}),ee=h===void 0?null:Sm(p,e),le={},ne={},ie=new Map,ge=null,_e=null,De=!0;ee&&(ee.cover(p),ee.cover(Rt.group),Object.assign(Dt.shadow.camera,{left:-1010,right:1010,top:1010,bottom:-1010}));let de=new re(10335452),Ne=new re(16777215),hn=new re(14673646),en=new re(15791615),Qe=()=>{let{azimuth:V,elevation:at,weather:xt}=ge,bt=mm(at,xt),ut=ee.uniforms;De&&(_e=ym(le,ne),ee.fill(_e),De=!1);let yt=en.clone().lerp(hn,xt.clouds);if(ut.uDark.value.copy(de).lerp(Ne,bt.dusk*.6).multiplyScalar(.33),ut.uDayIn.value.copy(yt).multiplyScalar(bt.day*.78),ut.uDayOut.value.copy(de).multiplyScalar(.263*(1-bt.dusk)).add(yt.multiplyScalar(bt.day)),Lt.intensity=1.9,Lt.color.set(16777215),Et.intensity=.75,jt.emissiveIntensity=.32*(.35+.65*bt.day),at>-.6){let[Ot,Tt,Vt]=dm(V,Math.max(at,.5),h);Dt.position.set(a?-Ot:Ot,Tt,Vt).multiplyScalar(1700),Dt.color.set(16774114).lerp(new re(16751698),bt.warm**2),Dt.intensity=2.3*bt.direct}else Dt.position.set(-600,1400,700),Dt.color.set(11453678),Dt.intensity=.22*(1-bt.dusk);for(let[Ot,Tt]of ie){let Vt=Ei.find(Qt=>Qt.id===Ot),Zt=.33+.78*bt.day*vm(_e,Vt.rect);if(Math.abs((g[Ot]??1)-Zt)>.02){g[Ot]=Zt;for(let Qt of Tt.values())Qt()}}},yn=(V,at,xt)=>{ee&&(ie.has(V)||ie.set(V,new Map),ie.get(V).set(at,xt)),xt()},he={lustro_wc:"wc",sypialnia_1:"sypialnia",sypialnia_2:"sypialnia",panele_pn:"pokoj_pn",pasek_pd:"pokoj_pd"},vn=()=>{if(ge)return Qe();let V=et&&Ct;Lt.intensity=V?.5:1.9,Lt.color.set(V?10335452:16777215),Dt.intensity=V?.22:1.15,Dt.color.set(V?11453678:16774374),Et.intensity=V?.1:.75},Ve=V=>{V!==et&&(te&&D(null,!1),et=V,V?p.add(Rt.group):p.remove(Rt.group),Bt.forEach(at=>{at.visible=!V}),m.uniforms.uOutside.value=V?1:0,_t(),vn(),Nt=!1,At())},Wi=new ResizeObserver(At);Wi.observe(i);let wn=new ua,os=null,Ai=0;return f.domElement.addEventListener("pointerdown",V=>{os=[V.clientX,V.clientY],Ai=V.timeStamp}),f.domElement.addEventListener("pointerup",V=>{if(!os||Math.hypot(V.clientX-os[0],V.clientY-os[1])>6||sn)return;let at=f.domElement.getBoundingClientRect(),xt=([Zt,Qt])=>wn.setFromCamera(new Ft((V.clientX+Zt-at.left)/at.width*2-1,1-(V.clientY+Qt-at.top)/at.height*2),Mt);te&&$s();let bt=te?vo():null,ut=Zt=>{if(bt.has(Zt))return!0;for(;Zt;Zt=Zt.parent)if(_o(Zt))return!0;return!1},yt=Zt=>{for(;Zt;Zt=Zt.parent)if(!Zt.visible)return!1;return!0},Ot=Zt=>wn.intersectObjects(Zt,!0).find(Qt=>!Qt.object.isSprite&&yt(Qt.object)&&(!te||jn.every(se=>se.distanceToPoint(Qt.point)>=0)&&!ut(Qt.object)));xt([0,0]);let Tt=Ot(p.children);if(Tt&&u&&!et&&!te&&V.timeStamp-Ai<500){let Zt=Tt.point.clone();Tt.face&&Zt.addScaledVector(Tt.face.normal.clone().transformDirection(Tt.object.matrixWorld),20),p.worldToLocal(Zt);let Qt=mf(Zt.x,Zt.z);Qt&&u(Qt);return}let Vt=Pa(Tt?.object);if(!Vt||Vt[0]==="surface"){let Zt=[];p.traverse(Qt=>{cm(Qt.userData.tap)&&Zt.push(Qt)});for(let Qt of lm){xt(Qt);let se=Ot(Zt);if(se&&Pa(Ot(p.children)?.object)===Pa(se.object)){Vt=Pa(se.object);break}}}Vt&&c?.(...Vt)}),f.domElement.addEventListener("dblclick",()=>{Nt=!1,At()}),{set(V,at){if(lt.get(V)?.(at),_t(),ee&&!V.startsWith("okno:")){let xt=V.startsWith("roleta:"),bt=dr.find(ut=>ut.id===V);xt?le[V.slice(7)]=at:ne[V]=Math.min(1,.015*((bt??ks).glass??0)+(bt?at/60:at)),De=!0,ge&&!ft&&(ft=requestAnimationFrame(()=>{ft=0,vn(),Yt()}))}Yt()},setNature(V){ee&&(ge=V,vn(),Yt())},setRoomLight(V,at,xt=[255,196,110],bt=1){let ut=q.get(V)?.material;if(!ut)return;ut.emissive.setRGB(xt[0]/255,xt[1]/255,xt[2]/255,me),ut.emissiveMap=ut.map;let yt=at?.25+.55*bt:0;ut.emissiveIntensity=yt*(dh.includes(V)?.08:1);let Ot={wc:C.setPlafon,spizarnia:j.setCeiling,lazienka:N.setCeiling,wiatrolap:$.setCeiling,garderoba:O.setCeiling,salon:K.setCeiling,pokoj_pd:tt.setCeiling,pokoj_pn:W.setCeiling}[V];Ot&&yn(V,"sufit",()=>Ot(at,xt,bt)),Yt()},setLamp(V,at,xt,bt){let ut={lustro_wc:C.setLamp,panele_pn:W.setTiles,pasek_pd:tt.setStrip}[V]??(Zp.includes(V)&&((...yt)=>Q.setLamp(V,...yt)));Cm.includes(V)?K.setLamp(V,at,xt,bt):V==="pasek_pd"?(ut(at,xt,bt),yn("pokoj_pd",V,tt.adapt)):ut&&yn(he[V],V,()=>ut(at,xt,bt)),Yt()},setPicture(V,at){tt.setPicture(V,at),Yt()},setOutside:Ve,zoomTo(V){et||D(V)},setNight(V){V!==Ct&&(Ct=V,vn(),Yt())},setOutdoor(V,at,xt,bt){(ki.some(ut=>ut.id===V)?ct:Rt).set(V,at,xt,bt),Yt()},setLeds(V,at){Cm.includes(V)?K.setLeds(V,at):(V==="pasek_pd"?tt:Rt).setLeds(at),Yt()},setTv(V,at){K.setTv(V,at),Yt()},setAquarium(V,at){K.setAquarium(V,at),Yt()},setTime(V,at){for(let xt of[K,W,tt,Q])xt.setTime(V,at);Yt()},setSeason(V){Rt.setSeason(V),K.setSeason(V),Yt()},dispose(){Wi.disconnect(),cancelAnimationFrame(Jt),cancelAnimationFrame(ft),cancelAnimationFrame(sn),gn.dispose(),f.dispose(),f.forceContextLoss(),f.domElement.remove()}}}var vh=[...dr.map(i=>({id:i.id,key:i.id,kind:"door",open:15,idle:15})),{id:ks.id,key:ks.id,kind:"door",open:.25,idle:.25},...yi.flatMap(i=>i.sashes.filter(Boolean).map(t=>({id:t,key:`okno:${t}`,kind:"window",open:i.z1-i.z0>=200?8:13,idle:0})))],bh=yi.map(i=>i.id);function Lm(i,t,e){let n=e?.state;return n==="on"||n==="open"?t?.open_angle??t?.tilt_angle??i.open:n==="off"||n==="closed"||t?.entity?0:i.idle}function Dm(i){let t=i?.attributes?.current_position;return typeof t=="number"?1-t/100:i?.state==="closed"?1:0}function Nm(i){let t=i?.attributes||{};return t.effect&&!/^(none|off|solid)$/i.test(t.effect)?null:t.rgb_color??[255,214,170]}function Um(i,t){return t[i?.season]?.state==="on"}function gr(i,t){return t[i?.entity]?.state==="on"&&(!i.master||t[i.master]?.state==="on")}function Om(i,t,e){let n=t[i?.entity]?.state;return n===void 0?e:n==="below_horizon"||n==="on"}function Sh(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in i&&i.BYTES_PER_ELEMENT===1}var Mh=i=>i?`"${i}" `:"";function Fm(i,t=""){if(typeof i!="boolean")throw new TypeError(Mh(t)+"expected boolean, got type="+typeof i);return i}function gf(i,t=""){if(typeof i!="number")throw new TypeError(Mh(t)+"expected number, got "+typeof i);if(!Number.isSafeInteger(i)||i<0)throw new RangeError(Mh(t)+"expected integer >= 0, got "+i);return i}function ui(i,t,e=""){if(Sh(i)&&(t===void 0||i.length===t))return i;t!==void 0&&gf(t,"length");let n=Sh(i),s=t!==void 0?` of length ${t}`:"",r=n?`length=${i.length}`:`type=${typeof i}`,o=Mh(e)+"expected Uint8Array"+s+", got "+r;throw n?new RangeError(o):new TypeError(o)}function Eh(i){return new Uint32Array(i.buffer,i.byteOffset,Math.floor(i.byteLength/4))}var Ws=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function cb(i){return i<<24&4278190080|i<<8&16711680|i>>>8&65280|i>>>24&255}function hb(i){for(let t=0;t<i.length;t++)i[t]=cb(i[t]);return i}var wh=Ws?i=>i:hb;function xr(i,t){return!i.byteLength||!t.byteLength?!1:i.buffer===t.buffer&&i.byteOffset<t.byteOffset+t.byteLength&&t.byteOffset<i.byteOffset+i.byteLength}function Bm(i,t){if(i=ui(i),t=ui(t),i.length!==t.length)return!1;let e=0;for(let n=0;n<i.length;n++)e|=i[n]^t[n];return e===0}function xf(i,t,e=0){for(let n=e;n<i.length;n++)if(Sh(i[n]))throw new TypeError(t?"AAD expected as a single argument":"AAD not supported")}function ub(i){if(!i)return!0;let t=new Error("cannot encrypt() twice with same key + nonce");throw Object.defineProperty(t,"code",{value:"ERR_CIPHER_ENCRYPT_TWICE"}),t}var zm=(i,t)=>{function e(n,...s){if(ui(n,void 0,"key"),i.nonceLength!==void 0){let h=s[0];ui(h,i.varSizeNonce?void 0:i.nonceLength,"nonce"),s[0]=Gm(h)}let r=i.tagLength,o=i.nonceLength!==void 0?1:0;i.withAAD||xf(s,!1,o),i.withAAD&&s[o]!==void 0&&ui(s[o],void 0,"AAD");let a=t(n,...s),l=(h,f)=>{if(f!==void 0){if(h!==2)throw new TypeError("cipher output not supported");ui(f,void 0,"output")}},c=!1;return{encrypt(h,f){return c=ub(c),ui(h,void 0,"data"),l(a.encrypt.length,f),a.encrypt(h,f)},decrypt(h,f){if(ui(h,void 0,"data"),r&&h.length<r)throw new Error('"ciphertext" expected length >= tagLength='+r);return l(a.decrypt.length,f),a.decrypt(h,f)}}}return Object.assign(e,i),e};function km(i,t,e=!0){if(gf(i,"expectedLength"),Fm(e,"onlyAligned"),t===void 0)return new Uint8Array(i);if(ui(t,i,"output"),e&&!Hm(t))throw new Error("invalid output, must be aligned");return t}function Hm(i){return i.byteOffset%4===0}function Gm(i){ui(i);let t=new Uint8Array(i.length);return t.set(i),t}function Ye(i,t){return i<<t|i>>>32-t}function _f(i,t,e,n,s){let r=km(i,t,!1);if(t&&(xr(r,e)||xr(r,n)))throw new RangeError("output overlapping key or nonce is not supported");if(t&&s&&xr(r,s))throw new RangeError("output overlapping AAD is not supported");return r}var Vm=4194304,fi=1/4194304,db=1/4294967296;function Wm(i,t){let e=0;for(let r=0;r<5;r++){let o=i[t+r]+e;e=Math.floor(o*fi),i[t+r]=o-e*Vm}let n=i[t+5]+e;e=Math.floor(n/1048576),i[t+5]=n-e*1048576;let s=i[t]+e*5;e=Math.floor(s*fi),i[t]=s-e*Vm;for(let r=1;r<5;r++){let o=i[t+r]+e;e=o>>>22,i[t+r]=o&4194303}n=i[t+5]+e,e=n>>>20,i[t+5]=n&1048575,s=i[t]+e*5,e=s>>>22,i[t]=s&4194303,i[t+1]+=e}function pb(i){let t=i[6],e=i[7],n=i[8],s=i[9],r=i[10],o=i[11],a=20*e,l=20*n,c=20*s,u=20*r,h=20*o;i[12]=t*t+e*h+n*u+s*c+r*l+o*a,i[13]=t*e+e*t+n*h+s*u+r*c+o*l,i[14]=t*n+e*e+n*t+s*h+r*u+o*c,i[15]=t*s+e*n+n*e+s*t+r*h+o*u,i[16]=t*r+e*s+n*n+s*e+r*t+o*h,i[17]=t*o+e*r+n*s+s*n+r*e+o*t,Wm(i,12)}function yf(i,t,e){let n=i[0],s=i[1],r=i[2],o=i[3],a=i[4],l=i[5],c=i[6],u=i[7],h=i[8],f=i[9],d=i[10],p=i[11],b=i[12],m=i[13],g=i[14],_=i[15],T=i[16],y=i[17],A=20*u,E=20*h,x=20*f,S=20*d,R=20*p,v=20*m,P=20*g,C=20*_,w=20*T,U=20*y;for(let Z=0;Z<e;Z+=8){let z=t[Z],Y=t[Z+1],X=t[Z+2],H=t[Z+3],q=t[Z+4],Q=t[Z+5],W=t[Z+6],tt=t[Z+7];n+=z&4194303,s+=(z>>>22|Y<<10)&4194303,r+=(Y>>>12|X<<20)&4194303,o+=X>>>2&4194303,a+=(X>>>24|H<<8)&4194303,l+=H>>>14|262144;let N=q&4194303,$=(q>>>22|Q<<10)&4194303,O=(Q>>>12|W<<20)&4194303,j=W>>>2&4194303,K=(W>>>24|tt<<8)&4194303,ct=tt>>>14|262144,_t=n*b+s*U+r*w+o*C+a*P+l*v+N*c+$*R+O*S+j*x+K*E+ct*A,dt=n*m+s*b+r*U+o*w+a*C+l*P+N*u+$*c+O*R+j*S+K*x+ct*E,St=n*g+s*m+r*b+o*U+a*w+l*C+N*h+$*u+O*c+j*R+K*S+ct*x,ot=n*_+s*g+r*m+o*b+a*U+l*w+N*f+$*h+O*u+j*c+K*R+ct*S,B=n*T+s*_+r*g+o*m+a*b+l*U+N*d+$*f+O*h+j*u+K*c+ct*R,F=n*y+s*T+r*_+o*g+a*m+l*b+N*p+$*d+O*f+j*h+K*u+ct*c,I=_t*fi|0,G=dt*fi|0,J=St*fi|0,it=ot*fi|0,st=B*fi|0,mt=F*fi|0,It=(_t&4194303)+mt*20,gt=(dt&4194303)+I,k=(St&4194303)+G,jt=(ot&4194303)+J,Xt=(B&4194303)+it,Kt=(F&4194303)+st;n=(It&4194303)+(Kt>>>22)*20,s=(gt&4194303)+(It>>>22),r=(k&4194303)+(gt>>>22),o=(jt&4194303)+(k>>>22),a=(Xt&4194303)+(jt>>>22),l=(Kt&4194303)+(Xt>>>22)}i[0]=n,i[1]=s,i[2]=r,i[3]=o,i[4]=a,i[5]=l}function Th(i,t,e,n,s,r=262144){let o=i[6],a=i[7],l=i[8],c=i[9],u=i[10],h=i[11],f=20*a,d=20*l,p=20*c,b=20*u,m=20*h,g=i[0]+(t&4194303),_=i[1]+((t>>>22|e<<10)&4194303),T=i[2]+((e>>>12|n<<20)&4194303),y=i[3]+(n>>>2&4194303),A=i[4]+((n>>>24|s<<8)&4194303),E=i[5]+(s>>>14|r),x=g*o+_*m+T*b+y*p+A*d+E*f,S=g*a+_*o+T*m+y*b+A*p+E*d,R=g*l+_*a+T*o+y*m+A*b+E*p,v=g*c+_*l+T*a+y*o+A*m+E*b,P=g*u+_*c+T*l+y*a+A*o+E*m,C=g*h+_*u+T*c+y*l+A*a+E*o,w=x*fi|0,U=S*fi|0,Z=R*fi|0,z=v*fi|0,Y=P*fi|0,X=C*fi|0,H=(x&4194303)+X*20,q=(S&4194303)+w,Q=(R&4194303)+U,W=(v&4194303)+Z,tt=(P&4194303)+z,N=(C&4194303)+Y;i[0]=(H&4194303)+(N>>>22)*20,i[1]=(q&4194303)+(H>>>22),i[2]=(Q&4194303)+(q>>>22),i[3]=(W&4194303)+(Q>>>22),i[4]=(tt&4194303)+(W>>>22),i[5]=(N&4194303)+(tt>>>22)}function vf(i,t,e,n,s,r){t&=268435455,e&=268435452,n&=268435452,s&=268435452,i.fill(0,0,6),i[6]=t&4194303,i[7]=(t>>>22|e<<10)&4194303,i[8]=(e>>>12|n<<20)&4194303,i[9]=n>>>2&4194303,i[10]=(n>>>24|s<<8)&4194303,i[11]=s>>>14,r&&pb(i)}function Xm(i,t,e,n){Wm(i,0);let s=i[0],r=i[1],o=i[2],a=i[3],l=i[4],c=i[5],u=s+5,h=u>>>22;u&=4194303;let f=r+h;h=f>>>22,f&=4194303;let d=o+h;h=d>>>22,d&=4194303;let p=a+h;h=p>>>22,p&=4194303;let b=l+h;h=b>>>22,b&=4194303;let m=c+h;h=m>>>20,m&=1048575;let g=-h,_=~g;s=s&_|u&g,r=r&_|f&g,o=o&_|d&g,a=a&_|p&g,l=l&_|b&g,c=c&_|m&g;let T=0;for(let y=0;y<4;y++){T=(y===0?(s|r<<22)>>>0:y===1?(r>>>10|o<<12)>>>0:y===2?(o>>>20|a<<2|l<<24)>>>0:(l>>>8|c<<14)>>>0)+t[y]+Math.floor(T*db);let E=T|0;e[n+y*4]=E,e[n+y*4+1]=E>>>8,e[n+y*4+2]=E>>>16,e[n+y*4+3]=E>>>24}}function La(i,t,e,n,s,r=20){let o=i[0],a=i[1],l=i[2],c=i[3],u=t[0],h=t[1],f=t[2],d=t[3],p=t[4],b=t[5],m=t[6],g=t[7],_=s,T=e[0],y=e[1],A=e[2],E=o,x=a,S=l,R=c,v=u,P=h,C=f,w=d,U=p,Z=b,z=m,Y=g,X=_,H=T,q=y,Q=A;for(let tt=0;tt<r;tt+=2)E=E+v|0,X=Ye(X^E,16),U=U+X|0,v=Ye(v^U,12),E=E+v|0,X=Ye(X^E,8),U=U+X|0,v=Ye(v^U,7),x=x+P|0,H=Ye(H^x,16),Z=Z+H|0,P=Ye(P^Z,12),x=x+P|0,H=Ye(H^x,8),Z=Z+H|0,P=Ye(P^Z,7),S=S+C|0,q=Ye(q^S,16),z=z+q|0,C=Ye(C^z,12),S=S+C|0,q=Ye(q^S,8),z=z+q|0,C=Ye(C^z,7),R=R+w|0,Q=Ye(Q^R,16),Y=Y+Q|0,w=Ye(w^Y,12),R=R+w|0,Q=Ye(Q^R,8),Y=Y+Q|0,w=Ye(w^Y,7),E=E+P|0,Q=Ye(Q^E,16),z=z+Q|0,P=Ye(P^z,12),E=E+P|0,Q=Ye(Q^E,8),z=z+Q|0,P=Ye(P^z,7),x=x+C|0,X=Ye(X^x,16),Y=Y+X|0,C=Ye(C^Y,12),x=x+C|0,X=Ye(X^x,8),Y=Y+X|0,C=Ye(C^Y,7),S=S+w|0,H=Ye(H^S,16),U=U+H|0,w=Ye(w^U,12),S=S+w|0,H=Ye(H^S,8),U=U+H|0,w=Ye(w^U,7),R=R+v|0,q=Ye(q^R,16),Z=Z+q|0,v=Ye(v^Z,12),R=R+v|0,q=Ye(q^R,8),Z=Z+q|0,v=Ye(v^Z,7);let W=0;n[W++]=o+E|0,n[W++]=a+x|0,n[W++]=l+S|0,n[W++]=c+R|0,n[W++]=u+v|0,n[W++]=h+P|0,n[W++]=f+C|0,n[W++]=d+w|0,n[W++]=p+U|0,n[W++]=b+Z|0,n[W++]=m+z|0,n[W++]=g+Y|0,n[W++]=_+X|0,n[W++]=T+H|0,n[W++]=y+q|0,n[W++]=A+Q|0}var Ss=Uint32Array.of(1634760805,857760878,2036477234,1797285236),ri=new Uint32Array(8),Gi=new Uint32Array(3),Xs=new Uint32Array(4),mb=Xs.subarray(1),qs=new Uint8Array(64),rn=new Uint32Array(qs.buffer),t0=new Uint8Array(4096),qm=new Int32Array(t0.buffer),Ms=new Float64Array(18),_r=new Uint32Array(4),bf=new Uint8Array(16);function En(i,t){return i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24}var gb=4294967294*64;function Ym(i){if(i>gb)throw new Error("arx: counter overflow")}function Zm(i,t,e){i.length!==32&&ui(i,32,"arx key");for(let n=0;n<8;n++)ri[n]=En(i,n*4);if(e){if(t.length!==24)throw new Error("arx: extended nonce must be 24 bytes");for(let n=0;n<4;n++)Xs[n]=En(t,n*4);La(Ss,ri,mb,rn,Xs[0]),ri[0]=rn[0]-Ss[0]|0,ri[1]=rn[1]-Ss[1]|0,ri[2]=rn[2]-Ss[2]|0,ri[3]=rn[3]-Ss[3]|0,ri[4]=rn[12]-Xs[0]|0,ri[5]=rn[13]-Xs[1]|0,ri[6]=rn[14]-Xs[2]|0,ri[7]=rn[15]-Xs[3]|0,Gi[0]=0,Gi[1]=En(t,16),Gi[2]=En(t,20)}else{if(t.length!==12)throw new Error("arx: nonce must be 12 or 16 bytes");Gi[0]=En(t,0),Gi[1]=En(t,4),Gi[2]=En(t,8)}}function $m(i,t){let e=i.length,n=e-e%64,s=1;if(n>0)if(Ws&&((i.byteOffset|t.byteOffset)&3)===0){let o=Eh(i),a=Eh(t),l=n/4;for(let c=0;c<l;c+=16,s++){La(Ss,ri,Gi,rn,s);for(let u=0;u<16;u++)a[c+u]=o[c+u]^rn[u]}}else for(let o=0;o<n;o+=64,s++){La(Ss,ri,Gi,rn,s),Ws||wh(rn);for(let a=0;a<64;a++)t[o+a]=i[o+a]^qs[a]}let r=e-n;if(r>0){La(Ss,ri,Gi,rn,s),Ws||wh(rn);for(let o=0;o<r;o++)t[n+o]=i[n+o]^qs[o]}}function jm(i){let t=i.length,e=0;if(t>=128&&Ws){let r=t-t%32;if((i.byteOffset&3)===0)yf(Ms,new Int32Array(i.buffer,i.byteOffset,r/4),r/4),e=r;else{for(;e<r;){let o=Math.min(4096,r-e);t0.set(i.subarray(e,e+o)),yf(Ms,qm,o>>>2),e+=o}qm.fill(0)}}let n=t-t%16;for(;e<n;e+=16)Th(Ms,En(i,e),En(i,e+4),En(i,e+8),En(i,e+12));let s=t-n;if(s>0){rn.fill(0,0,4);for(let r=0;r<s;r++)qs[r]=i[n+r];Th(Ms,En(qs,0),En(qs,4),En(qs,8),En(qs,12))}}function Jm(i,t,e,n,s){let r=t?t.length:0,o=Ws&&(i.length>=128||r>=128);if(s){for(let a=0;a<4;a++)_r[a]=En(s,16+a*4)>>>0;vf(Ms,En(s,0),En(s,4),En(s,8),En(s,12),o)}else La(Ss,ri,Gi,rn,0),_r[0]=rn[4],_r[1]=rn[5],_r[2]=rn[6],_r[3]=rn[7],vf(Ms,rn[0]|0,rn[1]|0,rn[2]|0,rn[3]|0,o);r>0&&jm(t),i.length>0&&jm(i),Th(Ms,r|0,Math.floor(r/4294967296)|0,i.length|0,Math.floor(i.length/4294967296)|0),Xm(Ms,_r,e,n)}function Km(i){ri.fill(0),Gi.fill(0),Xs.fill(0),rn.fill(0),Ms.fill(0),_r.fill(0),i&&bf.fill(0)}function Qm(i){return i===void 0?void 0:ui(i,void 0,"AAD").subarray(0,i.length)}function xb(i){return(t,e,n,...s)=>(xf(s,!0),{encrypt(r,o){let a=Qm(n),l=r.length;Ym(l);let c=_f(l+16,o,t,e,a),u=c.subarray(0,l);try{Zm(t,e,i);let h=r;return o&&xr(r,u)&&r.byteOffset<u.byteOffset&&(u.set(r),h=u),$m(h,u),Jm(u,a,c,l),c}finally{Km(!1)}},decrypt(r,o){let a=Qm(n),l=r.length-16;Ym(l);let c=_f(l,o,t,e),u=r.subarray(0,l),h=r.subarray(l);try{if(Zm(t,e,i),Jm(u,a,bf,0),!Bm(h,bf))throw new Error("invalid tag");let f=u;return o&&xr(u,c)&&u.byteOffset<c.byteOffset&&(c.set(u),f=c),$m(f,c),c}finally{Km(!0)}}})}var e0=zm({blockSize:64,nonceLength:24,tagLength:16,withAAD:!0},xb(!0));var n0=24,_b=i=>{if(!/^[0-9a-f]{64}$/i.test(i))throw new Error("pictures_key: 64 znaki szesnastkowe");return Uint8Array.from(i.match(/../g),t=>parseInt(t,16))};function i0(i,t){let e=new Uint8Array(i),n=t?e0(_b(t),e.subarray(0,n0)).decrypt(e.subarray(n0)):e;return JSON.parse(new TextDecoder().decode(n))}function s0(i,t){let e=[...String(i).matchAll(/rgb\((\d+),(\d+),(\d+)\)/g)].map(n=>[+n[1],+n[2],+n[3]]);return e.length?t?Array.from({length:t},(n,s)=>e[Math.min(e.length-1,Math.floor((s+.5)*e.length/t))]):e:null}var yb=100,vb=6e3;function r0(i,t){let e,n,s,r=0,o=!1,a=Date.now(),l=()=>{a=Date.now();let u=new URL(`/api/wled_ws/${encodeURIComponent(i)}`,location.href);u.protocol=u.protocol==="https:"?"wss:":"ws:";let h=e=new WebSocket(u);h.onmessage=f=>{o||h!==e||(a=Date.now(),n=f.data,r||(r=setTimeout(()=>{r=0,!o&&n!==s&&t(s=n)},yb)))}},c=setInterval(()=>{if(document.hidden){a=0,e?.close();return}Date.now()-a<vb||(s&&t(s=null),e?.close(),l())},2e3);return l(),()=>{o=!0,clearInterval(c),clearTimeout(r),e?.close()}}var bb={light:["mdi:lightbulb-outline","💡"],input_boolean:["mdi:toggle-switch-outline","⚙️"],sensor:["mdi:thermometer","🌡️"],climate:["mdi:thermostat","🌡️"],switch:["mdi:power-plug-outline","🔌"]},Sb=500,Mb=700,Eb=5*6e4,wb=i=>typeof i=="string"?{entity:i}:i,Tb=({entity:i,slider:t,toggle:e})=>{let n=i.split(".")[0];return n==="light"?t?"slider":"switch":n==="climate"?"thermostat":n==="input_boolean"||n==="switch"&&e?"switch":n==="sensor"?"chip":"info"},Ab=(i,t)=>i?.state==="active"&&i.attributes?.finishes_at?Math.max(0,Math.round((new Date(i.attributes.finishes_at)-t)/1e3)):0,Rb=i=>[...i>=3600?[Math.floor(i/3600)]:[],Math.floor(i/60)%60,i%60].map((t,e)=>e?String(t).padStart(2,"0"):t).join(":"),Cb=i=>String(i||"").split(":").reduce((t,e)=>t*60+ +e,0);function Pb(i,t,e,n=96){let s=i.map(d=>[(d.lu??d.lc)*1e3,parseFloat(d.s)]).filter(d=>Number.isFinite(d[1])&&Number.isFinite(d[0]));if(!s.length)return null;let r=[],o=0,a=s[0][1];for(let d=0;d<n;d++){let p=t+(e-t)*(d+1)/n,b=0,m=0;for(;o<s.length&&s[o][0]<=p;)a=s[o++][1],b+=a,m++;r.push(m?b/m:a)}let l=Math.min(...r),c=Math.max(...r),u=Math.max(.1,(c-l)*.1),h=l-u,f=c+u;return{low:l,high:c,points:r.map((d,p)=>[p/(n-1),(d-h)/(f-h)])}}function o0(i,{onToggle:t,onMore:e,onCall:n,onHistory:s}){let r=i.appendChild(document.createElement("div"));r.className="popup",r.hidden=!0;let o=(R,v,P,C={})=>P.appendChild(Object.assign(document.createElement(R),{className:v},C)),a=o("div","sheet",r),l=o("header","",a),c=o("b","",l),u=o("button","close",l,{type:"button",textContent:"✕"}),h=o("div","list",a);u.setAttribute("aria-label","Zamknij");let f=null,d=null,p=[],b=null,m=0,g=null,_=()=>{r.hidden=!0,clearInterval(b),clearTimeout(g),p.forEach(R=>R.stop?.())};u.onclick=_,r.onclick=R=>{R.target===r&&_()};for(let R of["pointerdown","pointermove","keydown"])r.addEventListener(R,()=>{m=Date.now()});let T=({entity:R,icon:v},P)=>{let[C,w]=bb[R.split(".")[0]]??["mdi:circle-small","•"],U=customElements.get("ha-icon")?o("ha-icon","icon",P):o("span","icon",P,{textContent:w});U.localName==="ha-icon"&&U.setAttribute("icon",v||C)},y=({entity:R,name:v})=>v||d?.states[R]?.attributes?.friendly_name||R,A=R=>!R||R.state==="unavailable"||R.state==="unknown",E=(R,v,P)=>{let C=!1;R.addEventListener("pointerdown",()=>{C=!1,clearTimeout(g),g=setTimeout(()=>{C=!0,e(v)},Sb)});for(let w of["pointerup","pointerleave","pointercancel"])R.addEventListener(w,()=>clearTimeout(g));R.addEventListener("contextmenu",w=>w.preventDefault()),R.addEventListener("click",()=>{C||P(),C=!1})},x={chip(R){let v=o("button","chip",h,{type:"button"});T(R,v);let P=o("span","",v);E(v,R.entity,()=>e(R.entity));let C=()=>{let w=d?.states[R.entity];P.textContent=A(w)?`${y(R)}: niedostępne`:`${w.state} ${w.attributes?.unit_of_measurement??""}`.trim(),v.title=y(R)};return R.graph?[{draw:C},x.graph(R)]:{draw:C}},graph(R){let v=o("button","tile wide graph",h,{type:"button"}),P=o("div","top",v),C=o("span","name",P),w=o("span","value",P),U=v.appendChild(document.createElementNS("http://www.w3.org/2000/svg","svg"));U.setAttribute("viewBox","0 0 300 70"),U.setAttribute("preserveAspectRatio","none");let[Z,z]=["fill","line"].map(q=>{let Q=document.createElementNS("http://www.w3.org/2000/svg","path");return Q.setAttribute("class",q),U.appendChild(Q),Q});E(v,R.entity,()=>e(R.entity));let Y=!0,X=async()=>{let q=Date.now(),Q=q-24*36e5;try{let W=(await s(R.entity,new Date(Q),new Date(q)))?.[R.entity]||[],tt=Pb(W,Q,q);if(!Y)return;if(!tt){w.textContent="brak danych";return}let N=tt.points.map(([$,O],j)=>`${j?"L":"M"}${($*300).toFixed(1)} ${(68-O*64).toFixed(1)}`).join("");z.setAttribute("d",N),Z.setAttribute("d",N+"L300 70L0 70Z"),w.textContent=`${tt.low.toFixed(1)}–${tt.high.toFixed(1)} ${d?.states[R.entity]?.attributes?.unit_of_measurement??""}`}catch{Y&&(w.textContent="brak historii")}};X();let H=setInterval(X,Eb);return{draw(){C.textContent=`${y(R)}, 24 h`},stop(){Y=!1,clearInterval(H)}}},info(R){let v=o("button",`tile${R.wide?" wide":""}`,h,{type:"button"});T(R,v);let P=o("span","name",v),C=o("span","value",v);return E(v,R.entity,()=>e(R.entity)),{draw(){let w=d?.states[R.entity];P.textContent=y(R),v.classList.toggle("on",w?.state==="on"),C.textContent=A(w)?"niedostępne":w.state==="on"?"wł.":w.state==="off"?"wył.":w.state}}},switch(R){let v=o("button",`tile${R.wide?" wide":""}`,h,{type:"button"});T(R,v);let P=o("span","name",v),C=o("span","value",v);E(v,R.entity,()=>{A(d?.states[R.entity])||t(R.entity)});let w=R.timer&&o("div","timer wide",h),U=w&&o("i","",w),Z=w&&o("span","",w),z=()=>{if(!w)return;let Y=d?.states[R.timer],X=Ab(Y,Date.now()),H=Cb(Y?.attributes?.duration);w.hidden=d?.states[R.entity]?.state!=="on"||!X,Z.textContent=`${y(R)}: zostało ${Rb(X)}`,U.style.width=`${H?Math.min(100,X/H*100):0}%`};return{tick:z,draw(){let Y=d?.states[R.entity],X=Y?.state==="on",H=Y?.attributes?.brightness;P.textContent=y(R),v.classList.toggle("on",X),v.disabled=A(Y),C.textContent=A(Y)?"niedostępne":X?H?`${Math.round(H/2.55)}%`:"wł.":"wył.",z()}}},slider(R){let v=o("div",`tile slider${R.wide?" wide":""}`,h),P=o("i","",v),C=o("span","name",v),w=o("span","value",v),U=o("input","",v,{type:"range",min:0,max:100,step:1}),Z=o("button","power",v,{type:"button"});T(R,Z),U.setAttribute("aria-label",y(R)),Z.setAttribute("aria-label",`${y(R)}: włącz lub wyłącz`);let z=0,Y=H=>{P.style.width=`${H}%`,w.textContent=H?`${H}%`:"wył.",v.classList.toggle("on",H>0)};U.oninput=()=>{z=Date.now()+6e4,Y(+U.value)},U.onchange=()=>{z=Date.now()+1500;let H=+U.value;n("light",H?"turn_on":"turn_off",{entity_id:R.entity,...H&&{brightness_pct:H}})},E(Z,R.entity,()=>{z=0,t(R.entity)});let X=()=>{let H=d?.states[R.entity];if(C.textContent=y(R),U.disabled=Z.disabled=A(H),A(H)){P.style.width=0,w.textContent="niedostępne";return}if(Date.now()<z)return;let q=H.state==="on"?Math.max(1,Math.round((H.attributes?.brightness??255)/2.55)):0;U.value=q,Y(q)};return{draw:X,tick:X}},thermostat(R){let v=o("div","tile wide thermostat",h);T(R,v);let P=o("button","name",v,{type:"button"}),C=o("span","",P),w=o("small","",P),[U,Z,z]=[o("button","step",v,{type:"button",textContent:"−"}),o("span","target",v),o("button","step",v,{type:"button",textContent:"+"})];U.setAttribute("aria-label","Zmniejsz temperaturę"),z.setAttribute("aria-label","Zwiększ temperaturę"),E(P,R.entity,()=>e(R.entity));let Y=null,X=null,H=0,q=W=>{let tt=d?.states[R.entity]?.attributes||{},N=tt.target_temp_step||.5,$=Y??tt.temperature;$!=null&&(Y=+Math.min(tt.max_temp??99,Math.max(tt.min_temp??0,$+W*N)).toFixed(2),H=1/0,Q(),clearTimeout(X),X=setTimeout(()=>{X=null,H=Date.now()+3e3,n("climate","set_temperature",{entity_id:R.entity,temperature:Y})},Mb))};U.onclick=()=>q(-1),z.onclick=()=>q(1);let Q=()=>{let W=d?.states[R.entity],tt=W?.attributes||{};Y!==null&&(Date.now()>H||H!==1/0&&tt.temperature===Y)&&(Y=null),C.textContent=y(R),U.disabled=z.disabled=A(W)||(tt.temperature??null)===null,w.textContent=A(W)?"niedostępne":`teraz ${tt.current_temperature??"–"} °C, ${W.state==="off"?"wyłączony":tt.hvac_action==="heating"?"grzeje":"nie grzeje"}`,Z.textContent=`${Y??tt.temperature??"–"} °C`};return{draw:Q,tick:Q}}},S=()=>{r.hidden||p.forEach(R=>R.draw())};return{open(R){_(),f=R,h.replaceChildren(),c.textContent=R.title||"Akwarium",p=(R.entities||[]).map(wb).flatMap(v=>x[Tb(v)](v)),r.hidden=!1,a.scrollTop=0,m=Date.now(),S(),b=setInterval(()=>{p.forEach(v=>v.tick?.()),f.auto_close&&Date.now()-m>f.auto_close*1e3&&_()},1e3)},update(R){d=R,S()},hide:_}}var a0=`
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
  .popup .step{flex:none;width:44px;height:44px;font-size:22px;line-height:1;background:rgba(var(--a),.12);border:1px solid rgba(var(--a),.3);border-radius:12px}.popup .target{min-width:66px;text-align:center;font-size:17px}`;var l0=i=>vh.filter(t=>t.kind===i).map(t=>t.id),Ib={rooms:["Pomieszczenie",Ei.map(i=>i.id)],doors:["Drzwi",l0("door")],windows:["Okno",l0("window")],shutters:["Roleta",bh],lamps:["Lampa",uh],outdoor:["Światło zewnętrzne",Ra]},Lb=/^[a-z_]+\.[a-z0-9_]+$/,Db=["type","name","title","icon","pictures","pictures_key","card_mod","visibility"];function c0(i){let t={...i},e=[];for(let[n,[s,r]]of Object.entries(Ib))i[n]&&(t[n]=Object.fromEntries(Object.entries(i[n]).filter(([o,a])=>r.includes(o)?!0:(e.push({kind:s,id:o,entity:a?.entity??a?.light}),!1))));return{config:t,unknown:e}}function h0(i){let t=new Map,e=(n,s)=>{if(typeof n=="string")Lb.test(n)&&!t.has(n)&&t.set(n,s.join(" › "));else if(n&&typeof n=="object")for(let[r,o]of Object.entries(n))Db.includes(r)||e(o,Array.isArray(n)?s:[...s,r])};return e(i,[]),[...t].map(([n,s])=>({entity:n,where:s}))}var u0=(i,t)=>i.filter(({entity:e})=>!t[e]);function f0(i,t){let e=i.appendChild(document.createElement("div"));e.className="popup problems",e.hidden=!0;let n=(u,h,f,d="")=>f.appendChild(Object.assign(document.createElement(u),{className:h,textContent:d})),s=n("div","sheet",e),r=n("header","",s),o=n("div","",s);n("b","",r,"Nieznane encje");let a=n("button","close",r,"✕");a.type="button",a.setAttribute("aria-label","Zamknij");let l=()=>{e.hidden=!0};a.onclick=l,e.onclick=u=>{u.target===e&&l()},t.onclick=()=>{e.hidden=!1};let c;return{hide:l,show(u,h){let f=JSON.stringify([u,h]),d=u.length+h.length;if(f===c)return;c=f,t.hidden=!d,t.textContent=`⚠ Nieznane: ${d}`,d||l();let p=(b,m,g)=>{if(g.length){n("h4","",o,b),n("small","",o,m);for(let[_,T]of g){let y=n("div","problem",o);n("b","",y,_),n("small","",y,T)}}};o.replaceChildren(),p("Nie ma ich w Home Assistant","Encja została usunięta, ma inną nazwę albo jej integracja jeszcze się nie uruchomiła.",h.map(b=>[b.entity,b.where])),p("Tej wersji karty nieznane","Zwykle znaczy to, że aplikacja trzyma w pamięci starszą wersję karty: zamknij ją całkiem i otwórz ponownie. Inaczej sprawdź pisownię.",u.map(b=>[`${b.kind}: ${b.id}`,b.entity||"bez encji"]))}}}var d0=`
  .bar button.warn{background:#5a3d12;border-color:#c98a2b;color:#ffe2b0}
  .problems h4{margin:12px 4px 2px;font-size:16px}.problems small{margin:0 4px}
  .problems .problem{margin-top:8px;padding:9px 12px;border:1px solid rgba(var(--a),.2);border-radius:12px;overflow-wrap:anywhere}.problems .problem b{font-weight:600}.problems .problem small{margin:2px 0 0}`;var Nb=[255,253,250],p0=(i,t)=>i.lamps?.[t]?.entity??(t.startsWith("sypialnia_")?i.rooms?.sypialnia?.light:void 0),Ub={halogen_rogi:"Rogi",halogen_srodki:"Środki",led_front:"LED front",sople:"Sople",taras:"Taras",kinkiet_sypialnia:"Kinkiet",kinkiety_wejscie:"Wejście"},Ob=["pasek_pd","pasek_salon","pasek_rtv"],Sf=class extends HTMLElement{setConfig(t){if(t.view&&!["inside","outside"].includes(t.view))throw new Error("view: inside albo outside");if(t.daylight&&!Number.isFinite(t.daylight.orientation))throw new Error("daylight.orientation: azymut (stopnie), w który patrzy górna krawędź rzutu");let e=c0(t);this._config=e.config,this._unknown=e.unknown,this._used=h0(e.config),this._outside=t.view==="outside",this._zoom=null,this._destroy(),this.isConnected&&this._build()}set hass(t){this._hass=t,this._sync()}connectedCallback(){this._config&&!this._scene&&this._build()}disconnectedCallback(){this._destroy()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8}}static getStubConfig(){return{}}_destroy(){this._zoom=null,clearInterval(this._clock),this._nature=null,this._stopLive(),this._scene?.dispose(),this._scene=null,this._last=null,this._shownTime=null}_build(){let t=this._config,e=this.shadowRoot||this.attachShadow({mode:"open"});e.innerHTML=`<style>
      :host{display:block;height:100%}
      ha-card,.wrap{display:block;width:100%;height:100%;overflow:hidden}
      .view{width:100%;height:100%;min-height:280px;aspect-ratio:${t.aspect_ratio||"4 / 3"};touch-action:none}
      ha-card{position:relative}
      .bar{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 20px)}
      .bar button{font:500 13px system-ui,sans-serif;color:#e6ebf2;background:rgba(38,45,56,.86);border:1px solid #4a5569;border-radius:16px;padding:7px 13px;cursor:pointer}
      .bar button.on{background:#e8b04a;border-color:#e8b04a;color:#1d1a12}
      .bar button[hidden],.room[hidden]{display:none}
      .room{align-self:center;margin-left:6px;pointer-events:none;font:600 17px system-ui,sans-serif;color:#e6ebf2;text-shadow:0 1px 4px #000}
      .bar .back{font-size:16px;padding:11px 20px;border-radius:22px}${a0}${d0}
    </style><ha-card><div class="view"></div><div class="bar"></div></ha-card>`;let n=e.querySelector(".bar");this._popup=o0(e.querySelector("ha-card"),{onToggle:o=>this._hass?.callService("homeassistant","toggle",{entity_id:o}),onMore:o=>this._moreInfo(o),onCall:(o,a,l)=>this._hass?.callService(o,a,l),onHistory:(o,a,l)=>this._hass.callWS({type:"history/history_during_period",start_time:a.toISOString(),end_time:l.toISOString(),entity_ids:[o],minimal_response:!0,no_attributes:!0})});let s=(o,a)=>n.appendChild(Object.assign(document.createElement("button"),{type:"button",textContent:o,onclick:a}));this._backButton=s("← Powrót",()=>this._zoomTo(null)),this._backButton.className="back",this._roomTitle=n.appendChild(Object.assign(document.createElement("div"),{className:"room"})),this._viewButton=s("",()=>{this._outside=!this._outside,this._showView()}),this._chips=Ra.filter(o=>t.outdoor?.[o]?.entity).map(o=>[o,s(Ub[o],()=>this._toggle(t.outdoor[o]))]);let r=s("");r.className="warn",r.hidden=!0,this._problems=f0(e.querySelector("ha-card"),r);try{this._scene=Im(e.querySelector(".view"),{wallHeight:Math.max(lh,t.wall_height??lh),elevation:t.elevation??70,azimuth:t.azimuth??0,labels:t.labels??!0,names:Object.fromEntries(Object.entries(t.rooms||{}).map(([o,a])=>[o,a.name])),mirror:t.mirror??!1,orientation:t.daylight?.orientation,interactive:t.interactive??!0,onZoom:t.room_zoom===!1?void 0:o=>this._zoomTo(o),onTap:(o,a)=>{let l=this._config;if(o==="surface"){if(dh.includes(a))return;o="room"}if(o==="aquarium"&&l.aquarium){this._popup.open(l.aquarium);return}if(o==="lamp"&&l.lamps?.[a]?.master){this._toggle(l.lamps[a]);return}let c={room:l.rooms?.[a]?.light,door:l.doors?.[a]?.entity,window:l.windows?.[a]?.entity??l.shutters?.[yi.find(u=>u.sashes.includes(a))?.id]?.entity,shutter:l.shutters?.[a]?.entity,lamp:p0(l,a),outdoor:l.outdoor?.[a]?.entity,tv:l.tv?.entity}[o];c&&(["room","lamp","outdoor"].includes(o)?this._hass?.callService("homeassistant","toggle",{entity_id:c}):this._moreInfo(c))}})}catch(o){console.error("floorplan-3d-card",o),n.remove();let a=e.querySelector(".view");a.style.cssText="display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)",a.textContent=`Nie udało się uruchomić widoku 3D: ${o.message}`;return}this._clock=setInterval(()=>{this._tick(),this._syncNature()},5e3),this._sync(),this._showView(),this._loadPictures(this._scene)}async _loadPictures(t){let e=this._config.pictures;if(e)try{let n=typeof e=="string"?await fetch(e):null;if(n&&!n.ok)throw new Error(`${e}: ${n.status}`);let s=n?i0(await n.arrayBuffer(),this._config.pictures_key):e;await Promise.all(kp.filter(r=>String(s[r]).startsWith("data:image/")).map(async r=>{let o=await Pm(s[r]);this._scene===t?t.setPicture(r,o):o.dispose()}))}catch(n){console.warn("floorplan-3d-card: nie wczytano obrazów",n)}}_tick(){let t=Xp(new Date,this._hass?.config?.time_zone);t.join()!==this._shownTime&&(this._shownTime=t.join(),this._scene.setTime(...t))}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_toggle(t){this._hass?.callService("homeassistant",gr(t,this._hass.states)?"turn_off":"turn_on",{entity_id:t.master||t.entity}),t.master&&this._hass?.states[t.entity]?.state==="off"&&this._hass.callService("homeassistant","turn_on",{entity_id:t.entity})}_zoomTo(t){this._popup.hide(),this._problems.hide(),this._zoom=t,this._scene.zoomTo(t),this._showView()}_showView(){this._scene.setOutside(this._outside),this._backButton.hidden=this._roomTitle.hidden=!this._zoom,this._roomTitle.textContent=this._zoom?this._config.rooms?.[this._zoom]?.name||Ei.find(t=>t.id===this._zoom).name:"",this._viewButton.hidden=!!this._zoom||this._config.view_switch===!1,this._viewButton.textContent=this._outside?"Pokaż wnętrze":"Pokaż z zewnątrz";for(let[t,e]of this._chips)e.hidden=!this._outside||t==="sople"&&!this._season;this._syncLive()}_syncLive(){let t=this._config,e=this._hass?.states||{},n=t.outdoor?.led_front,s=r=>e[r.live]?.attributes?.entry_id;this._watch("led_front",this._outside&&gr(n,e)?s(n):void 0,30);for(let r of Ob)this._watch(r,!this._outside&&gr(t.lamps?.[r],e)?s(t.lamps[r]):void 0)}_watch(t,e,n){let s=this._live[t];if(s?.entryId===e||(s?.end(),delete this._live[t],s?.leds&&this._plain(t),!e))return;let r=this._live[t]={entryId:e,leds:null};r.end=r0(e,o=>{r.leds=o&&s0(o,n),r.leds?this._scene.setLeds(t,r.leds):this._plain(t)})}_stopLive(){for(let t of Object.values(this._live||{}))t.end();this._live={}}_plain(t){t==="led_front"?this._plainLeds():this._plainLamp(t)}_plainLeds(){let t=this._config.outdoor?.led_front,e=this._hass?.states||{},n=e[t?.entity]?.attributes;this._scene.setOutdoor("led_front",gr(t,e),n?.rgb_color??void 0,(n?.brightness??255)/255)}_plainLamp(t){let e=this._config,n=this._hass?.states[p0(e,t)],s=e.lamps?.[t]?.master,r=t==="lustro_wc"?Nm(n):n?.attributes?.rgb_color??e.lamps?.[t]?.color??Nb;this._scene.setLamp(t,n?.state==="on"&&(!s||this._hass.states[s]?.state==="on"),r,(n?.attributes?.brightness??255)/255)}_syncNature(){let t=this._config.daylight,e=this._hass;if(!t||!e||!this._scene)return;let n=e.config,s=e.states[t.sun]?.attributes,r=Number.isFinite(n?.latitude)&&!t.sun?bm(new Date,n.latitude,n.longitude):s;if(!Number.isFinite(r?.elevation))return;let o={azimuth:r.azimuth,elevation:r.elevation,weather:pm(e.states[t.weather])},a=this._nature;a&&Math.abs(a.azimuth-o.azimuth)<.5&&Math.abs(a.elevation-o.elevation)<.15&&a.weather.clouds===o.weather.clouds&&a.weather.wet===o.weather.wet||(this._nature=o,this._scene.setNature(o))}_sync(){if(!this._scene)return;this._tick(),this._syncNature(),this._popup.update(this._hass),this._problems.show(this._unknown,this._hass?u0(this._used,this._hass.states):[]);let t=this._config,e=this._hass?.states||{},s=[...Object.values(t.rooms||{}).map(c=>c.light),...["doors","windows","shutters","lamps","outdoor"].flatMap(c=>Object.values(t[c]||{}).flatMap(u=>[u.entity,u.master,u.live])),t.outdoor?.sople?.season,t.night?.entity,t.tv?.entity,t.tv?.ambilight,t.aquarium?.light].map(c=>e[c]);if(this._last&&s.every((c,u)=>c===this._last[u]))return;this._last=s;for(let[c,{light:u,color:h}]of Object.entries(t.rooms||{})){let f=e[u];this._scene.setRoomLight(c,f?.state==="on",f?.attributes?.rgb_color??h,(f?.attributes?.brightness??255)/255)}for(let c of uh)(!this._live[c]?.leds||!gr(t.lamps[c],e))&&this._plainLamp(c);let r=e[t.tv?.ambilight],o=r?.attributes?.rgb_color,a=e[t.aquarium?.light];this._scene.setTv(sm(e[t.tv?.entity]),r?.state==="on"&&(o&&/manual|custom_color/i.test(r.attributes.effect||"")?[...o]:!0)),this._scene.setAquarium(a?.state==="on",(a?.attributes?.brightness??255)/255);let l=Ra.map(c=>{let u=e[t.outdoor?.[c]?.entity],h=gr(t.outdoor?.[c],e);return c==="led_front"?(!h||!this._live.led_front?.leds)&&this._plainLeds():this._scene.setOutdoor(c,h,u?.attributes?.rgb_color??void 0,(u?.attributes?.brightness??255)/255),this._chips.find(([f])=>f===c)?.[1].classList.toggle("on",h),h});this._season=Um(t.outdoor?.sople,e),this._scene.setSeason(this._season),this._scene.setNight(Om(t.night,e,l.some(Boolean))),this._showView();for(let c of vh){let u=(c.kind==="door"?t.doors:t.windows)?.[c.id];this._scene.set(c.key,Lm(c,u,e[u?.entity]))}for(let c of bh)this._scene.set(`roleta:${c}`,Dm(e[t.shutters?.[c]?.entity]))}};customElements.get("floorplan-3d-card")||(customElements.define("floorplan-3d-card",Sf),window.customCards=window.customCards||[],window.customCards.push({type:"floorplan-3d-card",name:"Rzut domu 2,5D",description:"Własny widok domu z góry"}));})();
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
