(()=>{var Cs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ps={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ud=0,ou=1,fd=2;var tr=1,dd=2,ro=3,Is=0,Fn=1,Ee=2,er=0,oo=1,ps=2,au=3,lu=4,nc=5;var nr=100,pd=101,md=102,gd=103,xd=104,ic=200,sc=201,_d=202,yd=203,cu=204,hu=205,vd=206,Sd=207,Md=208,bd=209,Ed=210,wd=211,Td=212,rc=213,oc=214,Ml=0,bl=1,El=2,Fr=3,wl=4,Tl=5,Al=6,Rl=7,uu=0,Ad=1,Rd=2,ji=0,fu=1,du=2,pu=3,mu=4,gu=5,xu=6,_u=7;var yu=300,ms=301,Ls=302,fa=303,da=304,Mn=1e3,Xi=1001,Cl=1002,hn=1003,ac=1004;var vu=1005;var un=1006,Cd=1007;var ir=1008;var ri=1009,Su=1010,Mu=1011,ao=1012,lc=1013,Ui=1014,Qn=1015,Oi=1016,cc=1017,hc=1018,sr=1020,bu=35902,Eu=35899,wu=1021,Tu=1022,Fi=1023,Zi=1026,Ji=1027,uc=1028,fc=1029,Ds=1030,dc=1031;var pc=1033,pa=33776,ma=33777,ga=33778,xa=33779,mc=35840,gc=35841,xc=35842,_c=35843,yc=36196,vc=37492,Sc=37496,Mc=37488,bc=37489,_a=37490,Ec=37491,wc=37808,Tc=37809,Ac=37810,Rc=37811,Cc=37812,Pc=37813,Ic=37814,Lc=37815,Dc=37816,Nc=37817,Uc=37818,Oc=37819,Fc=37820,Bc=37821,zc=36492,Hc=36494,kc=36495,Gc=36283,Vc=36284,ya=36285,Wc=36286;var Oo=2300,Pl=2301,yl=2302,Yh=2303,Zh=2400,$h=2401,jh=2402;var Pd=3200;var Xc=0,Id=1,gs="",pe="srgb",Fo="srgb-linear",Bo="linear",je="srgb";var vl=7680;var Ld=519,Dd=512,Nd=513,Ud=514,Au=515,Od=516,Fd=517,Ru=518,Cu=519,Pu=35044;var Iu="300 es",yi=2e3,Br=2001;function Km(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Qm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qm.Float16Array=Float16Array);function t0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bd(){let i=zr("canvas");return i.style.display="block",i}var _f={},Hr=null;function zo(...i){let t="THREE."+i.shift();Hr?Hr("log",t,...i):console.log(t,...i)}function zd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ve(...i){i=zd(i);let t="THREE."+i.shift();if(Hr)Hr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ye(...i){i=zd(i);let t="THREE."+i.shift();if(Hr)Hr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qi(...i){let t=i.join(" ");t in _f||(_f[t]=!0,ve(...i))}function Hd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var kd={[Ml]:Ml,[El]:Al,[wl]:wl,[Fr]:Tl,[bl]:bl,[Al]:El,[Rl]:Rl,[Tl]:Fr},Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yf=1234567,Lo=Math.PI/180,kr=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function Lu(i,t){return(i%t+t)%t}function e0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function n0(i,t,e){return i!==t?(e-i)/(t-i):0}function Do(i,t,e){return(1-e)*i+e*t}function i0(i,t,e,n){return Do(i,t,1-Math.exp(-e*n))}function s0(i,t=1){return t-Math.abs(Lu(i,t*2)-t)}function r0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function o0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function a0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function l0(i,t){return i+Math.random()*(t-i)}function c0(i){return i*(.5-Math.random())}function h0(i){i!==void 0&&(yf=i);let t=yf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function u0(i){return i*Lo}function f0(i){return i*kr}function d0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function p0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function va(i){return Math.pow(2,Math.floor(Math.log2(i)))}function m0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*d,l*p,a*c);break;case"YXY":i.set(l*p,a*u,l*d,a*c);break;case"ZYZ":i.set(l*d,l*p,a*u,a*c);break;default:ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Du(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Nu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var yn={DEG2RAD:Lo,RAD2DEG:kr,generateUUID:xs,clamp:Re,euclideanModulo:Lu,mapLinear:e0,inverseLerp:n0,lerp:Do,damp:i0,pingpong:s0,smoothstep:r0,smootherstep:o0,randInt:a0,randFloat:l0,randFloatSpread:c0,seededRandom:h0,degToRad:u0,radToDeg:f0,isPowerOfTwo:d0,ceilPowerOfTwo:p0,floorPowerOfTwo:va,setQuaternionFromProperEuler:m0,normalize:Nu,denormalize:Du},Nt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],p=r[o+1],d=r[o+2],v=r[o+3];if(h!==v||l!==f||c!==p||u!==d){let m=l*f+c*p+u*d+h*v;m<0&&(f=-f,p=-p,d=-d,v=-v,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),E=Math.sin(_);g=Math.sin(g*_)/E,a=Math.sin(a*_)/E,l=l*g+f*a,c=c*g+p*a,u=u*g+d*a,h=h*g+v*a}else{l=l*g+f*a,c=c*g+p*a,u=u*g+d*a,h=h*g+v*a;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return t[e]=a*d+u*h+l*p-c*f,t[e+1]=l*d+u*f+c*h-a*p,t[e+2]=c*d+u*p+a*f-l*h,t[e+3]=u*d-a*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h-f*p*d;break;case"YXZ":this._x=f*u*h+c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h+f*p*d;break;case"ZXY":this._x=f*u*h-c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h-f*p*d;break;case"ZYX":this._x=f*u*h-c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h+f*p*d;break;case"YZX":this._x=f*u*h+c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h-f*p*d;break;case"XZY":this._x=f*u*h-c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h+f*p*d;break;default:ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vh.copy(this).projectOnVector(t),this.sub(vh)}reflect(t){return this.sub(vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vh=new K,vf=new Jn,we=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],d=n[8],v=s[0],m=s[3],g=s[6],_=s[1],E=s[4],y=s[7],T=s[2],M=s[5],x=s[8];return r[0]=o*v+a*_+l*T,r[3]=o*m+a*E+l*M,r[6]=o*g+a*y+l*x,r[1]=c*v+u*_+h*T,r[4]=c*m+u*E+h*M,r[7]=c*g+u*y+h*x,r[2]=f*v+p*_+d*T,r[5]=f*m+p*E+d*M,r[8]=f*g+p*y+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,d=e*h+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sh.makeScale(t,e)),this}rotate(t){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sh.makeRotation(-t)),this}translate(t,e){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sh=new we,Sf=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mf=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g0(){let i={enabled:!0,workingColorSpace:Fo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===je&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===je&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fo]:{primaries:t,whitePoint:n,transfer:Bo,toXYZ:Sf,fromXYZ:Mf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pe},outputColorSpaceConfig:{drawingBufferColorSpace:pe}},[pe]:{primaries:t,whitePoint:n,transfer:je,toXYZ:Sf,fromXYZ:Mf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pe}}}),i}var Fe=g0();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xr,Il=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xr===void 0&&(xr=zr("canvas")),xr.width=t.width,xr.height=t.height;let s=xr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},x0=0,Gr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mh(s[o].image)):r.push(Mh(s[o]))}else r=Mh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Mh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Il.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ve("Texture: Unable to serialize Texture."),{})}var _0=0,bh=new K,Vn=class i extends Pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xi,s=Xi,r=un,o=ir,a=Fi,l=ri,c=i.DEFAULT_ANISOTROPY,u=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=xs(),this.name="",this.source=new Gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ve(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ve(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mn:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mn:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=yu;Vn.DEFAULT_ANISOTROPY=1;var en=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],d=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,y=(p+1)/2,T=(g+1)/2,M=(u+f)/4,x=(h+v)/4,S=(d+m)/4;return E>y&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=M/n,r=x/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=S/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-d)*(m-d)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-d)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ll=class extends Pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends Ll{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ho=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dl=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Oe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,h,f,p,d,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,f,p,d,v,m)}set(t,e,n,s,r,o,a,l,c,u,h,f,p,d,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=p,g[7]=d,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_r.setFromMatrixColumn(t,0).length(),r=1/_r.setFromMatrixColumn(t,1).length(),o=1/_r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,p=o*h,d=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+d*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=d+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,p=l*h,d=c*u,v=c*h;e[0]=f+v*a,e[4]=d*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-d,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,p=l*h,d=c*u,v=c*h;e[0]=f-v*a,e[4]=-o*h,e[8]=d+p*a,e[1]=p+d*a,e[5]=o*u,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,p=o*h,d=a*u,v=a*h;e[0]=l*u,e[4]=d*c-p,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=p*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,d=a*l,v=a*c;e[0]=l*u,e[4]=v-f*h,e[8]=d*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*h+d,e[10]=f-v*h}else if(t.order==="XZY"){let f=o*l,p=o*c,d=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=o*u,e[9]=p*h-d,e[2]=d*h-p,e[6]=a*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(y0,t,v0)}lookAt(t,e,n){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),vs.crossVectors(n,ui),vs.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),vs.crossVectors(n,ui)),vs.normalize(),Ba.crossVectors(ui,vs),s[0]=vs.x,s[4]=Ba.x,s[8]=ui.x,s[1]=vs.y,s[5]=Ba.y,s[9]=ui.y,s[2]=vs.z,s[6]=Ba.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],d=n[2],v=n[6],m=n[10],g=n[14],_=n[3],E=n[7],y=n[11],T=n[15],M=s[0],x=s[4],S=s[8],A=s[12],b=s[1],R=s[5],C=s[9],N=s[13],W=s[2],k=s[6],it=s[10],tt=s[14],Z=s[3],Y=s[7],q=s[11],V=s[15];return r[0]=o*M+a*b+l*W+c*Z,r[4]=o*x+a*R+l*k+c*Y,r[8]=o*S+a*C+l*it+c*q,r[12]=o*A+a*N+l*tt+c*V,r[1]=u*M+h*b+f*W+p*Z,r[5]=u*x+h*R+f*k+p*Y,r[9]=u*S+h*C+f*it+p*q,r[13]=u*A+h*N+f*tt+p*V,r[2]=d*M+v*b+m*W+g*Z,r[6]=d*x+v*R+m*k+g*Y,r[10]=d*S+v*C+m*it+g*q,r[14]=d*A+v*N+m*tt+g*V,r[3]=_*M+E*b+y*W+T*Z,r[7]=_*x+E*R+y*k+T*Y,r[11]=_*S+E*C+y*it+T*q,r[15]=_*A+E*N+y*tt+T*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],p=t[14],d=t[3],v=t[7],m=t[11],g=t[15],_=l*p-c*f,E=a*p-c*h,y=a*f-l*h,T=o*p-c*u,M=o*f-l*u,x=o*h-a*u;return e*(v*_-m*E+g*y)-n*(d*_-m*T+g*M)+s*(d*E-v*T+g*x)-r*(d*y-v*M+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],p=t[11],d=t[12],v=t[13],m=t[14],g=t[15],_=e*a-n*o,E=e*l-s*o,y=e*c-r*o,T=n*l-s*a,M=n*c-r*a,x=s*c-r*l,S=u*v-h*d,A=u*m-f*d,b=u*g-p*d,R=h*m-f*v,C=h*g-p*v,N=f*g-p*m,W=_*N-E*C+y*R+T*b-M*A+x*S;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/W;return t[0]=(a*N-l*C+c*R)*k,t[1]=(s*C-n*N-r*R)*k,t[2]=(v*x-m*M+g*T)*k,t[3]=(f*M-h*x-p*T)*k,t[4]=(l*b-o*N-c*A)*k,t[5]=(e*N-s*b+r*A)*k,t[6]=(m*y-d*x-g*E)*k,t[7]=(u*x-f*y+p*E)*k,t[8]=(o*C-a*b+c*S)*k,t[9]=(n*b-e*C-r*S)*k,t[10]=(d*M-v*y+g*_)*k,t[11]=(h*y-u*M-p*_)*k,t[12]=(a*A-o*R-l*S)*k,t[13]=(e*R-n*A+s*S)*k,t[14]=(v*E-d*T-m*_)*k,t[15]=(u*T-h*E+f*_)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,d=r*h,v=o*u,m=o*h,g=a*h,_=l*c,E=l*u,y=l*h,T=n.x,M=n.y,x=n.z;return s[0]=(1-(v+g))*T,s[1]=(p+y)*T,s[2]=(d-E)*T,s[3]=0,s[4]=(p-y)*M,s[5]=(1-(f+g))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(d+E)*x,s[9]=(m-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=_r.set(s[0],s[1],s[2]).length(),a=_r.set(s[4],s[5],s[6]).length(),l=_r.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ti.copy(this);let c=1/o,u=1/a,h=1/l;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=h,Ti.elements[9]*=h,Ti.elements[10]*=h,e.setFromRotationMatrix(Ti),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=yi,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===yi)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Br)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=yi,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===yi)d=-2/(o-r),v=-(o+r)/(o-r);else if(a===Br)d=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_r=new K,Ti=new Oe,y0=new K(0,0,0),v0=new K(1,1,1),vs=new K,Ba=new K,ui=new K,bf=new Oe,Ef=new Jn,Ii=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ef.setFromEuler(this),this.setFromQuaternion(Ef,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},S0=0,wf=new K,yr=new Jn,ns=new Oe,za=new K,So=new K,M0=new K,b0=new Jn,Tf=new K(1,0,0),Af=new K(0,1,0),Rf=new K(0,0,1),Cf={type:"added"},E0={type:"removed"},vr={type:"childadded",child:null},Eh={type:"childremoved",child:null},wh=!0,Th=!0,bn=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new Ii,n=new Jn,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new we}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=wh,this.matrixWorldAutoUpdate=Th,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(Tf,t)}rotateY(t){return this.rotateOnAxis(Af,t)}rotateZ(t){return this.rotateOnAxis(Rf,t)}translateOnAxis(t,e){return wf.copy(t).applyQuaternion(this.quaternion),this.position.add(wf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tf,t)}translateY(t){return this.translateOnAxis(Af,t)}translateZ(t){return this.translateOnAxis(Rf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?za.copy(t):za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(So,za,this.up):ns.lookAt(za,So,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(ns),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cf),vr.child=t,this.dispatchEvent(vr),vr.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(E0),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cf),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,t,M0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,b0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),p=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Th}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Th=t}};bn.DEFAULT_UP=new K(0,1,0);var Ce=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},w0={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function Ah(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Fe.workingColorSpace){if(t=Lu(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ah(o,r,t+1/3),this.g=Ah(o,r,t),this.b=Ah(o,r,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=pe){function n(r){r!==void 0&&parseFloat(r)<1&&ve("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ve("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ve("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){let n=Gd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ve("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return Fe.workingToColorSpace(kn.copy(this),t),Math.round(Re(kn.r*255,0,255))*65536+Math.round(Re(kn.g*255,0,255))*256+Math.round(Re(kn.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(kn.copy(this),e);let n=kn.r,s=kn.g,r=kn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(kn.copy(this),e),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=pe){Fe.workingToColorSpace(kn.copy(this),t);let e=kn.r,n=kn.g,s=kn.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(Xs),Ai.s===0&&(Ai.h=Xs.h),Xs.s===0&&(Xs.h=Ai.h);let n=Do(Ai.h,Xs.h,e),s=Do(Ai.s,Xs.s,e),r=Do(Ai.l,Xs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new ee;ee.NAMES=Gd;var js=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ri=new K,is=new K,Rh=new K,ss=new K,Sr=new K,Mr=new K,Pf=new K,Ch=new K,Ph=new K,Ih=new K,Lh=new en,Dh=new en,Nh=new en,Xr=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ri.subVectors(t,e),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ri.subVectors(s,e),is.subVectors(n,e),Rh.subVectors(t,e);let o=Ri.dot(Ri),a=Ri.dot(is),l=Ri.dot(Rh),c=is.dot(is),u=is.dot(Rh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,d=(o*u-a*l)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(o,ss.y),l.addScaledVector(a,ss.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Lh.setScalar(0),Dh.setScalar(0),Nh.setScalar(0),Lh.fromBufferAttribute(t,e),Dh.fromBufferAttribute(t,n),Nh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Lh,r.x),o.addScaledVector(Dh,r.y),o.addScaledVector(Nh,r.z),o}static isFrontFacing(t,e,n,s){return Ri.subVectors(n,e),is.subVectors(t,e),Ri.cross(is).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Ri.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Sr.subVectors(s,n),Mr.subVectors(r,n),Ch.subVectors(t,n);let l=Sr.dot(Ch),c=Mr.dot(Ch);if(l<=0&&c<=0)return e.copy(n);Ph.subVectors(t,s);let u=Sr.dot(Ph),h=Mr.dot(Ph);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Sr,o);Ih.subVectors(t,r);let p=Sr.dot(Ih),d=Mr.dot(Ih);if(d>=0&&p<=d)return e.copy(r);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Mr,a);let m=u*d-p*h;if(m<=0&&h-u>=0&&p-d>=0)return Pf.subVectors(r,s),a=(h-u)/(h-u+(p-d)),e.copy(s).addScaledVector(Pf,a);let g=1/(m+v+f);return o=v*g,a=f*g,e.copy(n).addScaledVector(Sr,o).addScaledVector(Mr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vi=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(t.matrixWorld),this.union(Ha)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Mo),ka.subVectors(this.max,Mo),br.subVectors(t.a,Mo),Er.subVectors(t.b,Mo),wr.subVectors(t.c,Mo),!Uh(T0,br,Er,wr,ka)))return!1;Ss.subVectors(Er,br),Ms.subVectors(wr,Er),qs.subVectors(br,wr);let e=[0,-Ss.z,Ss.y,0,-Ms.z,Ms.y,0,-qs.z,qs.y,Ss.z,0,-Ss.x,Ms.z,0,-Ms.x,qs.z,0,-qs.x,-Ss.y,Ss.x,0,-Ms.y,Ms.x,0,-qs.y,qs.x,0];return Uh(e,br,Er,wr,ka)?(Ga.crossVectors(Ss,Ms),e=[Ga.x,Ga.y,Ga.z],Uh(e,br,Er,wr,ka)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rs=[new K,new K,new K,new K,new K,new K,new K,new K],Ci=new K,Ha=new vi,br=new K,Er=new K,wr=new K,Ss=new K,Ms=new K,qs=new K,Mo=new K,ka=new K,Ga=new K,Ys=new K,T0=[1,0,0,0,1,0,0,0,1];function Uh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ys.fromArray(i,r);let a=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),l=t.dot(Ys),c=e.dot(Ys),u=n.dot(Ys);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var _n=new K,Va=new Nt,A0=0,si=class extends Pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pu,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=t!==void 0?qc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix3(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Du(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nu(t,this.array)}};var qr=class extends si{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yr=class extends si{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends si{constructor(t,e,n){super(new Float32Array(t),e,n)}},R0=new vi,bo=new K,Oh=new K,$i=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):R0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bo.subVectors(t,this.center);let e=bo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bo.copy(t.center).add(Oh)),this.expandByPoint(bo.copy(t.center).sub(Oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},C0=0,_i=new Oe,Fh=new bn,Tr=new K,fi=new vi,Eo=new vi,Vi=new K,Wa=new K,Xa=new K,Be=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Km(t)?Yr:qr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new we().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,n){return _i.makeTranslation(t,e,n),this.applyMatrix4(_i),this}scale(t,e,n){return _i.makeScale(t,e,n),this.applyMatrix4(_i),this}lookAt(t){return Fh.lookAt(t),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Wa.addVectors(this.boundingBox.min,fi.min),Xa.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Wa),this.boundingBox.expandByPoint(Xa)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Eo.setFromBufferAttribute(a),this.morphTargetsRelative?(Wa.addVectors(fi.min,Eo.min),Xa.addVectors(fi.max,Eo.max),fi.expandByPoint(Wa),fi.expandByPoint(Xa)):(fi.expandByPoint(Eo.min),fi.expandByPoint(Eo.max))}fi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Vi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Vi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Vi.fromBufferAttribute(a,c),l&&(Tr.fromBufferAttribute(t,c),Vi.add(Tr)),s=Math.max(s,n.distanceToSquared(Vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new si(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new K,l[A]=new K;let u=new K,h=new K,f=new K,p=new Nt,d=new Nt,v=new Nt,m=new K,g=new K;function _(A,b,R){c[A]=c[b]=c[R]=1,u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,R),p.fromBufferAttribute(r,A),d.fromBufferAttribute(r,b),v.fromBufferAttribute(r,R),h.sub(u),f.sub(u),d.sub(p),v.sub(p);let C=1/(d.x*v.y-v.x*d.y);isFinite(C)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(C),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(C),a[A].add(m),a[b].add(m),a[R].add(m),l[A].add(g),l[b].add(g),l[R].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let A=0,b=E.length;A<b;++A){let R=E[A],C=R.start,N=R.count;for(let W=C,k=Math.min(t.count,C+N);W<k;W+=3)_(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let y=new K,T=new K,M=new K,x=new K;function S(A){M.fromBufferAttribute(s,A),x.copy(M);let b=a[A];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),T.crossVectors(x,b);let C=T.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,C)}for(let A=0,b=n.count;A<b;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new si(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new K,r=new K,o=new K,a=new K,l=new K,c=new K,u=new K,h=new K;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vi.fromBufferAttribute(t,e),Vi.normalize(),t.setXYZ(e,Vi.x,Vi.y,Vi.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,d=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*u;for(let g=0;g<u;g++)f[d++]=c[p++]}return new si(f,u,h)}if(this.index===null)return ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ko=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pu,this.updateRanges=[],this.version=0,this.uuid=xs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=If(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=If(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function If(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=xs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var $n=new K,Zr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?qc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix4(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyNormalMatrix(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.transformDirection(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){zo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new si(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){zo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Du(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nu(t,this.data.array)}},Bh=new K,P0=new K,I0=new we,jn=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Bh.subVectors(n,e).cross(P0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Bh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||I0.getNormalMatrix(t),s=this.coplanarPoint(Bh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},L0=0,Li=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=oo,this.side=Is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cu,this.blendDst=hu,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vl,this.stencilZFail=vl,this.stencilZPass=vl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ve(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ve(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$r=class extends Li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ar,wo=new K,Rr=new K,Cr=new K,Pr=new Nt,To=new Nt,Vd=new Oe,qa=new K,Ao=new K,Ya=new K,Lf=new Nt,zh=new Nt,Df=new Nt,Go=class extends bn{constructor(t=new $r){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ko(e,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new Zr(n,3,0,!1)),Ar.setAttribute("uv",new Zr(n,2,3,!1))}this.geometry=Ar,this.material=t,this.center=new Nt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),Vd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Cr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Za(qa.set(-.5,-.5,0),Cr,o,Rr,s,r),Za(Ao.set(.5,-.5,0),Cr,o,Rr,s,r),Za(Ya.set(.5,.5,0),Cr,o,Rr,s,r),Lf.set(0,0),zh.set(1,0),Df.set(1,1);let a=t.ray.intersectTriangle(qa,Ao,Ya,!1,wo);if(a===null&&(Za(Ao.set(-.5,.5,0),Cr,o,Rr,s,r),zh.set(0,1),a=t.ray.intersectTriangle(qa,Ya,Ao,!1,wo),a===null))return;let l=t.ray.origin.distanceTo(wo);l<t.near||l>t.far||e.push({distance:l,point:wo.clone(),uv:Xr.getInterpolation(wo,qa,Ao,Ya,Lf,zh,Df,new Nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Za(i,t,e,n,s,r){Pr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(To.x=r*Pr.x-s*Pr.y,To.y=s*Pr.x+r*Pr.y):To.copy(Pr),i.copy(t),i.x+=To.x,i.y+=To.y,i.applyMatrix4(Vd)}var os=new K,Hh=new K,$a=new K,ja=new K,ls=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Hh.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),ja.copy(this.origin).sub(Hh);let r=t.distanceTo(e)*.5,o=-this.direction.dot($a),a=ja.dot(this.direction),l=-ja.dot($a),c=ja.lengthSq(),u=Math.abs(1-o*o),h,f,p,d;if(u>0)if(h=o*l-a,f=o*a-l,d=r*u,h>=0)if(f>=-d)if(f<=d){let v=1/u;h*=v,f*=v,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-d?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=d?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Hh).addScaledVector($a,f),p}intersectSphere(t,e){if(t.radius<0)return null;os.subVectors(t.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,f=t.y-o.y,p=t.z-o.z,d=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=n.x-o.x,_=n.y-o.y,E=n.z-o.z,y=Math.abs(l),T=Math.abs(c),M=Math.abs(u),x,S,A,b,R,C,N,W,k,it,tt,Z;if(y>=T&&y>=M?(A=l,C=h,k=d,Z=g,l>=0?(x=c,S=u,b=f,R=p,N=v,W=m,it=_,tt=E):(x=u,S=c,b=p,R=f,N=m,W=v,it=E,tt=_)):T>=M?(A=c,C=f,k=v,Z=_,c>=0?(x=u,S=l,b=p,R=h,N=m,W=d,it=E,tt=g):(x=l,S=u,b=h,R=p,N=d,W=m,it=g,tt=E)):(A=u,C=p,k=m,Z=E,u>=0?(x=l,S=c,b=h,R=f,N=d,W=v,it=g,tt=_):(x=c,S=l,b=f,R=h,N=v,W=d,it=_,tt=g)),A===0)return null;let Y=x/A,q=S/A,V=1/A,X=b-Y*C,Q=R-q*C,G=N-Y*k,U=W-q*k,B=it-Y*Z,at=tt-q*Z,et=B*U-at*G,xt=X*at-Q*B,pt=G*Q-U*X;if(s){if(et<0||xt<0||pt<0)return null}else if((et<0||xt<0||pt<0)&&(et>0||xt>0||pt>0))return null;let _t=et+xt+pt;if(_t===0)return null;let nt=V*(et*C+xt*k+pt*Z);return(_t>0?nt<0:nt>0)?null:this.at(nt/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ln=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nf=new Oe,Zs=new ls,Ja=new $i,Uf=new K,Ka=new K,Qa=new K,tl=new K,Of=new K,Ff=new K,Bf=new K,el=new Nt,nl=new Nt,il=new Nt,kh=new en,sl=new en,zf=new K,rl=new K,ze=class extends bn{constructor(t=new Be,e=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){sl.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(kh.fromBufferAttribute(o[c],e),a?sl.addScaledVector(kh,h):sl.addScaledVector(kh.sub(n),h))}n.add(sl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(Ja.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(Ja,Uf)===null||Zs.origin.distanceToSquared(Uf)>(t.far-t.near)**2))&&(Nf.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(Nf),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=o[m.materialIndex],_=Math.max(m.start,p.start),E=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,T=E;y<T;y+=3){let M=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);s=ol(this,g,t,n,c,u,h,M,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=d,g=v;m<g;m+=3){let _=a.getX(m),E=a.getX(m+1),y=a.getX(m+2);s=ol(this,o,t,n,c,u,h,_,E,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=o[m.materialIndex],_=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,T=E;y<T;y+=3){let M=y,x=y+1,S=y+2;s=ol(this,g,t,n,c,u,h,M,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=d,g=v;m<g;m+=3){let _=m,E=m+1,y=m+2;s=ol(this,o,t,n,c,u,h,_,E,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function D0(i,t,e,n,s,r,o,a){let l;if(t.side===Fn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Is,a),l===null)return null;rl.copy(a),rl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(rl);return c<e.near||c>e.far?null:{distance:c,point:rl.clone(),object:i}}function ol(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ka),i.getVertexAttribute("position",l,Qa),i.getVertexAttribute("position",c,tl);let u=D0(i,t,e,n,Ka,Qa,tl,zf);if(u){let h=new K;Xr.getBarycoord(zf,Ka,Qa,tl,h),s&&(i.getVertexAttribute("uv",a,el),i.getVertexAttribute("uv",l,nl),i.getVertexAttribute("uv",c,il),u.uv=new Nt().addScaledVector(el,h.x).addScaledVector(nl,h.y).addScaledVector(il,h.z)),r&&(i.getVertexAttribute("uv1",a,el),i.getVertexAttribute("uv1",l,nl),i.getVertexAttribute("uv1",c,il),u.uv1=new Nt().addScaledVector(el,h.x).addScaledVector(nl,h.y).addScaledVector(il,h.z)),o&&(i.getVertexAttribute("normal",a,Of),i.getVertexAttribute("normal",l,Ff),i.getVertexAttribute("normal",c,Bf),u.normal=new K().addScaledVector(Of,h.x).addScaledVector(Ff,h.y).addScaledVector(Bf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new K,materialIndex:0};Xr.getNormal(Ka,Qa,tl,f.normal),u.face=f,u.barycoord=h}return u}var Kn=class extends Vn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=hn,u=hn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jr=class extends si{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ir=new Oe,Hf=new Oe,al=[],kf=new vi,N0=new Oe,Ro=new ze,Co=new $i,Di=class extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,N0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),kf.copy(t.boundingBox).applyMatrix4(Ir),this.boundingBox.union(kf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),Co.copy(t.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(Co)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(n),t.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ir),Hf.multiplyMatrices(n,Ir),Ro.matrixWorld=Hf,Ro.raycast(t,al);for(let o=0,a=al.length;o<a;o++){let l=al[o];l.instanceId=r,l.object=this,e.push(l)}al.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kn(new Float32Array(s*this.count),s,this.count,uc,Qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},$s=new $i,U0=new Nt(.5,.5),ll=new K,Es=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],d=r[8],v=r[9],m=r[10],g=r[11],_=r[12],E=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-o,p-u,g-d,T-_).normalize(),s[1].setComponents(c+o,p+u,g+d,T+_).normalize(),s[2].setComponents(c+a,p+h,g+v,T+E).normalize(),s[3].setComponents(c-a,p-h,g-v,T-E).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,p-f,g-m,T-y).normalize();else if(s[4].setComponents(c-l,p-f,g-m,T-y).normalize(),e===yi)s[5].setComponents(c+l,p+f,g+m,T+y).normalize();else if(e===Br)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){$s.center.set(0,0,0);let e=U0.distanceTo(t.center);return $s.radius=.7071067811865476+e,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ll.x=s.normal.x>0?t.max.x:t.min.x,ll.y=s.normal.y>0?t.max.y:t.min.y,ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gf=new Oe,Nl=class i{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Es),n[s].setFromProjectionMatrix(Gf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Es),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Jr=class extends Li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ul=new K,Ol=new K,Vf=new Oe,Po=new ls,cl=new $i,Gh=new K,Wf=new K,Fl=class extends bn{constructor(t=new Be,e=new Jr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ul.fromBufferAttribute(e,s-1),Ol.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ul.distanceTo(Ol);t.setAttribute("lineDistance",new he(n,1))}else ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,t.ray.intersectsSphere(cl)===!1)return;Vf.copy(s).invert(),Po.copy(t.ray).applyMatrix4(Vf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let v=p,m=d-1;v<m;v+=c){let g=u.getX(v),_=u.getX(v+1),E=hl(this,t,Po,l,g,_,v);E&&e.push(E)}if(this.isLineLoop){let v=u.getX(d-1),m=u.getX(p),g=hl(this,t,Po,l,v,m,d-1);g&&e.push(g)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let v=p,m=d-1;v<m;v+=c){let g=hl(this,t,Po,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=hl(this,t,Po,l,d-1,p,d-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ul.fromBufferAttribute(a,s),Ol.fromBufferAttribute(a,r),e.distanceSqToSegment(Ul,Ol,Gh,Wf)>n)return;Gh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Gh);if(!(c<t.near||c>t.far))return{distance:c,point:Wf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Xf=new K,qf=new K,Vo=class extends Fl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Xf.fromBufferAttribute(e,s),qf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xf.distanceTo(qf);t.setAttribute("lineDistance",new he(n,1))}else ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Kr=class extends Li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yf=new Oe,Jh=new ls,ul=new $i,fl=new K,Wo=class extends bn{constructor(t=new Be,e=new Kr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(s),ul.radius+=r,t.ray.intersectsSphere(ul)===!1)return;Yf.copy(s).invert(),Jh.copy(t.ray).applyMatrix4(Yf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=f,v=p;d<v;d++){let m=c.getX(d);fl.fromBufferAttribute(h,m),Zf(fl,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let d=f,v=p;d<v;d++)fl.fromBufferAttribute(h,d),Zf(fl,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zf(i,t,e,n,s,r,o){let a=Jh.distanceSqToPoint(i);if(a<e){let l=new K;Jh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Xo=class extends Vn{constructor(t=[],e=ms,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},En=class extends Vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cs=class extends Vn{constructor(t,e,n=Ui,s,r,o,a=hn,l=hn,c,u=Zi,h=1){if(u!==Zi&&u!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qo=class extends cs{constructor(t,e=Ui,n=ms,s,r,o=hn,a=hn,l,c=Zi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Yo=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Le=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(h,2));function d(v,m,g,_,E,y,T,M,x,S,A){let b=y/x,R=T/S,C=y/2,N=T/2,W=M/2,k=x+1,it=S+1,tt=0,Z=0,Y=new K;for(let q=0;q<it;q++){let V=q*R-N;for(let X=0;X<k;X++){let Q=X*b-C;Y[v]=Q*_,Y[m]=V*E,Y[g]=W,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[g]=M>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(X/x),h.push(1-q/S),tt+=1}}for(let q=0;q<S;q++)for(let V=0;V<x;V++){let X=f+V+k*q,Q=f+V+k*(q+1),G=f+(V+1)+k*(q+1),U=f+(V+1)+k*q;l.push(X,Q,U),l.push(Q,G,U),Z+=6}a.addGroup(p,Z,A),p+=Z,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Js=class i extends Be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=e/2,h=Math.PI/2*t,f=e,p=2*h+f,d=n*2+r,v=s+1,m=new K,g=new K;for(let _=0;_<=d;_++){let E=0,y=0,T=0,M=0;if(_<=n){let A=_/n,b=A*Math.PI/2;y=-u-t*Math.cos(b),T=t*Math.sin(b),M=-t*Math.cos(b),E=A*h}else if(_<=n+r){let A=(_-n)/r;y=-u+A*e,T=t,M=0,E=h+A*f}else{let A=(_-n-r)/n,b=A*Math.PI/2;y=u+t*Math.sin(b),T=t*Math.cos(b),M=t*Math.sin(b),E=h+f+A*h}let x=Math.max(0,Math.min(1,E/p)),S=0;_===0?S=-.5/s:_===d&&(S=.5/s);for(let A=0;A<=s;A++){let b=A/s,R=b*Math.PI*2,C=Math.sin(R),N=Math.cos(R);g.x=-T*N,g.y=y,g.z=T*C,a.push(g.x,g.y,g.z),m.set(-T*N,M,T*C),m.normalize(),l.push(m.x,m.y,m.z),c.push(b+S,x)}if(_>0){let A=(_-1)*v;for(let b=0;b<s;b++){let R=A+b,C=A+b+1,N=_*v+b,W=_*v+b+1;o.push(R,C,N),o.push(C,W,N)}}}this.setIndex(o),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ni=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new K,u=new Nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let p=n+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(a,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ne=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],d=0,v=[],m=n/2,g=0;_(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new he(h,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(p,2));function _(){let y=new K,T=new K,M=0,x=(e-t)/n;for(let S=0;S<=r;S++){let A=[],b=S/r,R=b*(e-t)+t;for(let C=0;C<=s;C++){let N=C/s,W=N*l+a,k=Math.sin(W),it=Math.cos(W);T.x=R*k,T.y=-b*n+m,T.z=R*it,h.push(T.x,T.y,T.z),y.set(k,x,it).normalize(),f.push(y.x,y.y,y.z),p.push(N,1-b),A.push(d++)}v.push(A)}for(let S=0;S<s;S++)for(let A=0;A<r;A++){let b=v[A][S],R=v[A+1][S],C=v[A+1][S+1],N=v[A][S+1];(t>0||A!==0)&&(u.push(b,R,N),M+=3),(e>0||A!==r-1)&&(u.push(R,C,N),M+=3)}c.addGroup(g,M,0),g+=M}function E(y){let T=d,M=new Nt,x=new K,S=0,A=y===!0?t:e,b=y===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),d++;let R=d;for(let C=0;C<=s;C++){let W=C/s*l+a,k=Math.cos(W),it=Math.sin(W);x.x=A*it,x.y=m*b,x.z=A*k,h.push(x.x,x.y,x.z),f.push(0,b,0),M.x=k*.5+.5,M.y=it*.5*b+.5,p.push(M.x,M.y),d++}for(let C=0;C<s;C++){let N=T+C,W=R+C;y===!0?u.push(W,W+1,N):u.push(W+1,W,N),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hs=class i extends Ne{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zo=class i extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let E=new K,y=new K,T=new K;for(let M=0;M<e.length;M+=3)p(e[M+0],E),p(e[M+1],y),p(e[M+2],T),l(E,y,T,_)}function l(_,E,y,T){let M=T+1,x=[];for(let S=0;S<=M;S++){x[S]=[];let A=_.clone().lerp(y,S/M),b=E.clone().lerp(y,S/M),R=M-S;for(let C=0;C<=R;C++)C===0&&S===M?x[S][C]=A:x[S][C]=A.clone().lerp(b,C/R)}for(let S=0;S<M;S++)for(let A=0;A<2*(M-S)-1;A++){let b=Math.floor(A/2);A%2===0?(f(x[S][b+1]),f(x[S+1][b]),f(x[S][b])):(f(x[S][b+1]),f(x[S+1][b+1]),f(x[S+1][b]))}}function c(_){let E=new K;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(_),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function u(){let _=new K;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];let y=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;o.push(y,1-T)}d(),h()}function h(){for(let _=0;_<o.length;_+=6){let E=o[_+0],y=o[_+2],T=o[_+4],M=Math.max(E,y,T),x=Math.min(E,y,T);M>.9&&x<.1&&(E<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,E){let y=_*3;E.x=t[y+0],E.y=t[y+1],E.z=t[y+2]}function d(){let _=new K,E=new K,y=new K,T=new K,M=new Nt,x=new Nt,S=new Nt;for(let A=0,b=0;A<r.length;A+=9,b+=6){_.set(r[A+0],r[A+1],r[A+2]),E.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),M.set(o[b+0],o[b+1]),x.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),T.copy(_).add(E).add(y).divideScalar(3);let R=m(T);v(M,b+0,_,R),v(x,b+2,E,R),v(S,b+4,y,R)}}function v(_,E,y,T){T<0&&_.x===1&&(o[E]=_.x-1),y.x===0&&y.z===0&&(o[E]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ve("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(o-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Nt:new K);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new K,s=[],r=[],o=[],a=new K,l=new Oe;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new K)}r[0]=new K,o[0]=new K;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(Re(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Re(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qr=class extends pi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bl=class extends Qr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,p*=u,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var $f=new K,jf=new K,Vh=new Uu,Wh=new Uu,Xh=new Uu,mi=class extends pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new K){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(jf.subVectors(s[0],s[1]).add(s[0]),c=jf);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:($f.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=$f),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),Vh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,d,v,m),Wh.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,d,v,m),Xh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,d,v,m)}else this.curveType==="catmullrom"&&(Vh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Wh.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Xh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Vh.calc(l),Wh.calc(l),Xh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Jf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function O0(i,t){let e=1-i;return e*e*t}function F0(i,t){return 2*(1-i)*i*t}function B0(i,t){return i*i*t}function No(i,t,e,n){return O0(i,t)+F0(i,e)+B0(i,n)}function z0(i,t){let e=1-i;return e*e*e*t}function H0(i,t){let e=1-i;return 3*e*e*i*t}function k0(i,t){return 3*(1-i)*i*i*t}function G0(i,t){return i*i*i*t}function Uo(i,t,e,n,s){return z0(i,t)+H0(i,e)+k0(i,n)+G0(i,s)}var $o=class extends pi{constructor(t=new Nt,e=new Nt,n=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Uo(t,s.x,r.x,o.x,a.x),Uo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zl=class extends pi{constructor(t=new K,e=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Uo(t,s.x,r.x,o.x,a.x),Uo(t,s.y,r.y,o.y,a.y),Uo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jo=class extends pi{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},us=class extends pi{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends pi{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(No(t,s.x,r.x,o.x),No(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends pi{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(No(t,s.x,r.x,o.x),No(t,s.y,r.y,o.y),No(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fs=class extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Jf(a,l.x,c.x,u.x,h.x),Jf(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}},Hl=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:mi,CubicBezierCurve:$o,CubicBezierCurve3:zl,EllipseCurve:Qr,LineCurve:jo,LineCurve3:us,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:Ko,SplineCurve:fs}),kl=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Hl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},On=class extends kl{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new jo(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Jo(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new $o(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s),new Nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Qr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Pe=class extends On{constructor(t){super(t),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new On().fromJSON(s))}return this}};function V0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Wd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Z0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,h=l;for(let f=e;f<s;f+=e){let p=i[f],d=i[f+1];p<a&&(a=p),d<l&&(l=d),p>u&&(u=p),d>h&&(h=d)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Qo(r,o,e,a,l,c,0),o}function Wd(i,t,e,n,s){let r;if(s===rg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Kf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Kf(o/n|0,i[o],i[o+1],r);return r&&to(r,r.next)&&(ea(r),r=r.next),r}function Ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(to(e,e.next)||cn(e.prev,e,e.next)===0)){if(ea(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Q0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?X0(i,n,s,r):W0(i)){t.push(l.i,i.i,c.i),ea(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=q0(Ks(i),t),Qo(i,t,e,n,s,r,2)):o===2&&Y0(i,t,e,n,s,r):Qo(Ks(i),t,e,n,s,r,1);break}}}function W0(i){let t=i.prev,e=i,n=i.next;if(cn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),d=n.next;for(;d!==t;){if(d.x>=u&&d.x<=f&&d.y>=h&&d.y<=p&&Io(s,a,r,l,o,c,d.x,d.y)&&cn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function X0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(cn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,p=Math.min(a,l,c),d=Math.min(u,h,f),v=Math.max(a,l,c),m=Math.max(u,h,f),g=Kh(p,d,t,e,n),_=Kh(v,m,t,e,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=g&&y&&y.z<=_;){if(E.x>=p&&E.x<=v&&E.y>=d&&E.y<=m&&E!==s&&E!==o&&Io(a,u,l,h,c,f,E.x,E.y)&&cn(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=p&&y.x<=v&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&Io(a,u,l,h,c,f,y.x,y.y)&&cn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=g;){if(E.x>=p&&E.x<=v&&E.y>=d&&E.y<=m&&E!==s&&E!==o&&Io(a,u,l,h,c,f,E.x,E.y)&&cn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&Io(a,u,l,h,c,f,y.x,y.y)&&cn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function q0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!to(n,s)&&qd(n,e,e.next,s)&&ta(n,s)&&ta(s,n)&&(t.push(n.i,e.i,s.i),ea(e),ea(e.next),e=i=s),e=e.next}while(e!==i);return Ks(e)}function Y0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ng(o,a)){let l=Yd(o,a);o=Ks(o,o.next),l=Ks(l,l.next),Qo(o,t,e,n,s,r,0),Qo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Z0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Wd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(eg(c))}s.sort($0);for(let r=0;r<s.length;r++)e=j0(s[r],e);return e}function $0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function j0(i,t){let e=J0(i,t);if(!e)return t;let n=Yd(e,i);return Ks(n,n.next),Ks(e,e.next)}function J0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(to(i,e))return e;do{if(to(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Xd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);ta(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&K0(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function K0(i,t){return cn(i.prev,i,t.prev)<0&&cn(t.next,i,i.next)<0}function Q0(i,t,e,n){let s=i;do s.z===0&&(s.z=Kh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tg(s)}function tg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Kh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function eg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Io(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Xd(i,t,e,n,s,r,o,a)}function ng(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ig(i,t)&&(ta(i,t)&&ta(t,i)&&sg(i,t)&&(cn(i.prev,i,t.prev)||cn(i,t.prev,t))||to(i,t)&&cn(i.prev,i,i.next)>0&&cn(t.prev,t,t.next)>0)}function cn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function to(i,t){return i.x===t.x&&i.y===t.y}function qd(i,t,e,n){let s=pl(cn(i,t,e)),r=pl(cn(i,t,n)),o=pl(cn(e,n,i)),a=pl(cn(e,n,t));return!!(s!==r&&o!==a||s===0&&dl(i,e,t)||r===0&&dl(i,n,t)||o===0&&dl(e,i,n)||a===0&&dl(e,t,n))}function dl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function pl(i){return i>0?1:i<0?-1:0}function ig(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ta(i,t){return cn(i.prev,i,i.next)<0?cn(i,t,i.next)>=0&&cn(i,i.prev,t)>=0:cn(i,t,i.prev)<0||cn(i,i.next,t)<0}function sg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Yd(i,t){let e=Qh(i.i,i.x,i.y),n=Qh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Kf(i,t,e,n){let s=Qh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var tu=class{static triangulate(t,e,n=2){return V0(t,e,n)}},Yi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Qf(t),td(n,t);let o=t.length;e.forEach(Qf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,td(n,e[l]);let a=tu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Qf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function td(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ve=class i extends Be{constructor(t=new Pe([new Nt(.5,.5),new Nt(-.5,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:og,E,y=!1,T,M,x,S;if(g){E=g.getSpacedPoints(u),y=!0,f=!1;let L=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(u,L),M=new K,x=new K,S=new K}f||(m=0,p=0,d=0,v=0);let A=a.extractPoints(c),b=A.shape,R=A.holes;!Yi.isClockWise(b)&&(b=b.reverse());for(let L=0,I=R.length;L<I;L++){let O=R[L];Yi.isClockWise(O)&&(R[L]=O.reverse())}function N(L){let O=10000000000000001e-36,$=L[0];for(let j=1;j<=L.length;j++){let rt=j%L.length,lt=L[rt],Ct=lt.x-$.x,z=lt.y-$.y,J=Ct*Ct+z*z,P=Math.max(Math.abs(lt.x),Math.abs(lt.y),Math.abs($.x),Math.abs($.y)),St=O*P*P;if(J<=St){L.splice(rt,1),j--;continue}$=lt}}N(b),R.forEach(N);let W=R.length,k=b;for(let L=0;L<W;L++){let I=R[L];b=b.concat(I)}function it(L,I,O){return I||ye("ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(I,O)}let tt=b.length;function Z(L,I,O){let $,j,rt,lt=L.x-I.x,Ct=L.y-I.y,z=O.x-L.x,J=O.y-L.y,P=lt*lt+Ct*Ct,St=lt*J-Ct*z;if(Math.abs(St)>Number.EPSILON){let ct=Math.sqrt(P),Lt=Math.sqrt(z*z+J*J),Mt=I.x-Ct/ct,Ot=I.y+lt/ct,Bt=O.x-J/Lt,Gt=O.y+z/Lt,F=((Bt-Mt)*J-(Gt-Ot)*z)/(lt*J-Ct*z);$=Mt+lt*F-L.x,j=Ot+Ct*F-L.y;let w=$*$+j*j;if(w<=2)return new Nt($,j);rt=Math.sqrt(w/2)}else{let ct=!1;lt>Number.EPSILON?z>Number.EPSILON&&(ct=!0):lt<-Number.EPSILON?z<-Number.EPSILON&&(ct=!0):Math.sign(Ct)===Math.sign(J)&&(ct=!0),ct?($=-Ct,j=lt,rt=Math.sqrt(P)):($=lt,j=Ct,rt=Math.sqrt(P/2))}return new Nt($/rt,j/rt)}let Y=[];for(let L=0,I=k.length,O=I-1,$=L+1;L<I;L++,O++,$++)O===I&&(O=0),$===I&&($=0),Y[L]=Z(k[L],k[O],k[$]);let q=[],V,X=Y.concat();for(let L=0,I=W;L<I;L++){let O=R[L];V=[];for(let $=0,j=O.length,rt=j-1,lt=$+1;$<j;$++,rt++,lt++)rt===j&&(rt=0),lt===j&&(lt=0),V[$]=Z(O[$],O[rt],O[lt]);q.push(V),X=X.concat(V)}let Q;if(m===0)Q=Yi.triangulateShape(k,R);else{let L=[],I=[];for(let O=0;O<m;O++){let $=O/m,j=p*Math.cos($*Math.PI/2),rt=d*Math.sin($*Math.PI/2)+v;for(let lt=0,Ct=k.length;lt<Ct;lt++){let z=it(k[lt],Y[lt],rt);xt(z.x,z.y,-j),$===0&&L.push(z)}for(let lt=0,Ct=W;lt<Ct;lt++){let z=R[lt];V=q[lt];let J=[];for(let P=0,St=z.length;P<St;P++){let ct=it(z[P],V[P],rt);xt(ct.x,ct.y,-j),$===0&&J.push(ct)}$===0&&I.push(J)}}Q=Yi.triangulateShape(L,I)}let G=Q.length,U=d+v;for(let L=0;L<tt;L++){let I=f?it(b[L],X[L],U):b[L];y?(x.copy(T.normals[0]).multiplyScalar(I.x),M.copy(T.binormals[0]).multiplyScalar(I.y),S.copy(E[0]).add(x).add(M),xt(S.x,S.y,S.z)):xt(I.x,I.y,0)}for(let L=1;L<=u;L++)for(let I=0;I<tt;I++){let O=f?it(b[I],X[I],U):b[I];y?(x.copy(T.normals[L]).multiplyScalar(O.x),M.copy(T.binormals[L]).multiplyScalar(O.y),S.copy(E[L]).add(x).add(M),xt(S.x,S.y,S.z)):xt(O.x,O.y,h/u*L)}for(let L=m-1;L>=0;L--){let I=L/m,O=p*Math.cos(I*Math.PI/2),$=d*Math.sin(I*Math.PI/2)+v;for(let j=0,rt=k.length;j<rt;j++){let lt=it(k[j],Y[j],$);xt(lt.x,lt.y,h+O)}for(let j=0,rt=R.length;j<rt;j++){let lt=R[j];V=q[j];for(let Ct=0,z=lt.length;Ct<z;Ct++){let J=it(lt[Ct],V[Ct],$);y?xt(J.x,J.y+E[u-1].y,E[u-1].x+O):xt(J.x,J.y,h+O)}}}B(),at();function B(){let L=s.length/3;if(f){let I=0,O=tt*I;for(let $=0;$<G;$++){let j=Q[$];pt(j[2]+O,j[1]+O,j[0]+O)}I=u+m*2,O=tt*I;for(let $=0;$<G;$++){let j=Q[$];pt(j[0]+O,j[1]+O,j[2]+O)}}else{for(let I=0;I<G;I++){let O=Q[I];pt(O[2],O[1],O[0])}for(let I=0;I<G;I++){let O=Q[I];pt(O[0]+tt*u,O[1]+tt*u,O[2]+tt*u)}}n.addGroup(L,s.length/3-L,0)}function at(){let L=s.length/3,I=0;et(k,I),I+=k.length;for(let O=0,$=R.length;O<$;O++){let j=R[O];et(j,I),I+=j.length}n.addGroup(L,s.length/3-L,1)}function et(L,I){let O=L.length;for(;--O>=0;){let $=O,j=O-1;j<0&&(j=L.length-1);for(let rt=0,lt=u+m*2;rt<lt;rt++){let Ct=tt*rt,z=tt*(rt+1),J=I+$+Ct,P=I+j+Ct,St=I+j+z,ct=I+$+z;_t(J,P,St,ct)}}}function xt(L,I,O){l.push(L),l.push(I),l.push(O)}function pt(L,I,O){nt(L),nt(I),nt(O);let $=s.length/3,j=_.generateTopUV(n,s,$-3,$-2,$-1);st(j[0]),st(j[1]),st(j[2])}function _t(L,I,O,$){nt(L),nt(I),nt($),nt(I),nt(O),nt($);let j=s.length/3,rt=_.generateSideWallUV(n,s,j-6,j-3,j-2,j-1);st(rt[0]),st(rt[1]),st(rt[3]),st(rt[1]),st(rt[2]),st(rt[3])}function nt(L){s.push(l[L*3+0]),s.push(l[L*3+1]),s.push(l[L*3+2])}function st(L){r.push(L.x),r.push(L.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ag(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Hl[s.type]().fromJSON(s)),new i(n,t.options)}},og={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new Nt(r,o),new Nt(a,l),new Nt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],p=t[s*3+1],d=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Nt(o,1-l),new Nt(c,1-h),new Nt(f,1-d),new Nt(v,1-g)]:[new Nt(a,1-l),new Nt(u,1-h),new Nt(p,1-d),new Nt(m,1-g)]}};function ag(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qs=class i extends Zo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ds=class i extends Be{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Re(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new K,f=new Nt,p=new K,d=new K,v=new K,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,p.x=g*1,p.y=-m,p.z=g*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(d)}for(let _=0;_<=e;_++){let E=n+_*u*s,y=Math.sin(E),T=Math.cos(E);for(let M=0;M<=t.length-1;M++){h.x=t[M].x*y,h.y=t[M].y,h.z=t[M].x*T,o.push(h.x,h.y,h.z),f.x=_/e,f.y=M/(t.length-1),a.push(f.x,f.y);let x=l[3*M+0]*y,S=l[3*M+1],A=l[3*M+0]*T;c.push(x,S,A)}}for(let _=0;_<e;_++)for(let E=0;E<t.length-1;E++){let y=E+_*t.length,T=y,M=y+t.length,x=y+t.length+1,S=y+1;r.push(T,M,S),r.push(x,S,M)}this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("uv",new he(a,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},na=class i extends Zo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},We=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,p=[],d=[],v=[],m=[];for(let g=0;g<u;g++){let _=g*f-o;for(let E=0;E<c;E++){let y=E*h-r;d.push(y,-_,0),v.push(0,0,1),m.push(E/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let E=_+c*g,y=_+c*(g+1),T=_+1+c*(g+1),M=_+1+c*g;p.push(E,y,M),p.push(y,T,M)}this.setIndex(p),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Si=class i extends Be{constructor(t=new Pe([new Nt(0,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(r,3)),this.setAttribute("uv",new he(o,2));function c(u){let h=s.length/3,f=u.extractPoints(e),p=f.shape,d=f.holes;Yi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let _=d[m];Yi.isClockWise(_)===!0&&(d[m]=_.reverse())}let v=Yi.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let _=d[m];p=p.concat(_)}for(let m=0,g=p.length;m<g;m++){let _=p[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],E=_[0]+h,y=_[1]+h,T=_[2]+h;n.push(E,y,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return lg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function lg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ue=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new K,f=new K,p=[],d=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],E=g/n,y=o+E*a,T=t*Math.cos(y),M=Math.sqrt(t*t-T*T),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let A=S/e,b=s+A*r;h.x=-M*Math.cos(b),h.y=T,h.z=M*Math.sin(b),d.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(A+x,1-E),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let E=u[g][_+1],y=u[g][_],T=u[g+1][_],M=u[g+1][_+1];(g!==0||o>0)&&p.push(E,y,M),(g!==n-1||l<Math.PI)&&p.push(y,T,M)}this.setIndex(p),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fn=class i extends Be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new K,p=new K,d=new K;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=s;g++){let _=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(_),p.y=(t+e*Math.cos(m))*Math.sin(_),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),d.subVectors(p,f).normalize(),u.push(d.x,d.y,d.z),h.push(g/s),h.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,E=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(g,_,y),l.push(_,E,y)}this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Wn=class i extends Be{constructor(t=new Ko(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new K,l=new K,c=new Nt,u=new K,h=[],f=[],p=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new he(h,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(p,2));function v(){for(let E=0;E<e;E++)m(E);m(r===!1?e:0),_(),g()}function m(E){u=t.getPointAt(E/e,u);let y=o.normals[E],T=o.binormals[E];for(let M=0;M<=s;M++){let x=M/s*Math.PI*2,S=Math.sin(x),A=-Math.cos(x);l.x=A*y.x+S*T.x,l.y=A*y.y+S*T.y,l.z=A*y.z+S*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let E=1;E<=e;E++)for(let y=1;y<=s;y++){let T=(s+1)*(E-1)+(y-1),M=(s+1)*E+(y-1),x=(s+1)*E+y,S=(s+1)*(E-1)+y;d.push(T,M,S),d.push(M,x,S)}}function _(){for(let E=0;E<=e;E++)for(let y=0;y<=s;y++)c.x=E/e,c.y=y/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Hl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function rr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ed(s))s.isRenderTargetTexture?(ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ed(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Xn(i){let t={};for(let e=0;e<i.length;e++){let n=rr(i[e]);for(let s in n)t[s]=n[s]}return t}function ed(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ou(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var Zd={clone:rr,merge:Xn},hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mi=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hg,this.fragmentShader=ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=cg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new en().fromArray(s.value);break;case"m3":this.uniforms[n].value=new we().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Gl=class extends Mi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ue=class extends Li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Vl=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wl=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Lr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ml(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ws=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xl=class extends ws{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zh,endingEnd:Zh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $h:r=t,a=2*e-n;break;case jh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:o=t,l=2*n-e;break;case jh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),v=d*d,m=v*d,g=-f*m+2*f*v-f*d,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*d+1,E=(-1-p)*m+(1.5+p)*v+.5*d,y=p*m-p*v;for(let T=0;T!==a;++T)r[T]=g*o[u+T]+_*o[c+T]+E*o[l+T]+y*o[h+T];return r}},ql=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Yl=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zl=class extends ws{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let d=(n-e)/(s-e),v=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*d;return r}let f=a*2,p=t-1;for(let d=0;d!==a;++d){let v=o[c+d],m=o[l+d],g=p*f+d*2,_=h[g],E=h[g+1],y=t*f+d*2,T=u[y],M=u[y+1],x=dg(n,e,_,T,s);r[d]=$d(x,v,E,M,m)}return r}};function $d(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function fg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function dg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=$d(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=fg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var gi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lr(e,this.TimeBufferType),this.values=Lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Lr(t.times,Array),values:Lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ml(t.settings)&&(n.settings={inTangents:Lr(t.settings.inTangents,Array),outTangents:Lr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Oo:e=this.InterpolantFactoryMethodDiscrete;break;case Pl:e=this.InterpolantFactoryMethodLinear;break;case yl:e=this.InterpolantFactoryMethodSmooth;break;case Yh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ve("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return Pl;case this.InterpolantFactoryMethodSmooth:return yl;case this.InterpolantFactoryMethodBezier:return Yh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ml(this.settings)&&(nd(this.settings.inTangents,t),nd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ml(this.settings)&&(id(this.settings.inTangents,t),id(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ye("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ye("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ye("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ye("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&t0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ye("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,f=h-n,p=h+n;for(let d=0;d!==n;++d){let v=e[h+d];if(v!==e[f+d]||v!==e[p+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ml(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function id(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Pl;var Ts=class extends gi{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Oo;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}};$l.prototype.ValueTypeName="color";var jl=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}};jl.prototype.ValueTypeName="number";var Jl=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Jn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ia=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends gi{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Oo;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}};Kl.prototype.ValueTypeName="vector";var Sl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(sd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!sd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function sd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ql=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],d=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jd=new Ql,eo=class{constructor(t){this.manager=t!==void 0?t:jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=new WeakMap,tc=class extends eo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Sl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Dr.get(o);h===void 0&&(h=[],Dr.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=zr("img");function l(){u(),e&&e(this);let h=Dr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}Dr.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),Sl.remove(`image:${t}`);let f=Dr.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(h)}Dr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Sl.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var sa=class extends eo{constructor(t){super(t)}load(t,e,n,s){let r=new Vn,o=new tc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},no=class extends bn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ra=class extends no{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},qh=new Oe,rd=new K,od=new K,oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(rd),od.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(od),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){qh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(qh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Br||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(qh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},gl=new K,xl=new Jn,Wi=new K,aa=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gl,xl,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,xl,Wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(gl,xl,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,xl,Wi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bs=new K,ad=new Nt,ld=new Nt,Gn=class extends aa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,ad,ld),e.subVectors(ld,ad)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var eu=class extends oa{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}},la=class extends no{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new eu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ca=class extends aa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nu=class extends oa{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},io=class extends no{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new nu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Nr=-90,Ur=1,so=class extends bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gn(Nr,Ur,t,e);s.layers=this.layers,this.add(s);let r=new Gn(Nr,Ur,t,e);r.layers=this.layers,this.add(r);let o=new Gn(Nr,Ur,t,e);o.layers=this.layers,this.add(o);let a=new Gn(Nr,Ur,t,e);a.layers=this.layers,this.add(a);let l=new Gn(Nr,Ur,t,e);l.layers=this.layers,this.add(l);let c=new Gn(Nr,Ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},ec=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fu="\\[\\]\\.:\\/",pg=new RegExp("["+Fu+"]","g"),Bu="[^"+Fu+"]",mg="[^"+Fu.replace("\\.","")+"]",gg=/((?:WC+[\/:])*)/.source.replace("WC",Bu),xg=/(WCOD+)?/.source.replace("WCOD",mg),_g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bu),yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bu),vg=new RegExp("^"+gg+xg+_g+yg+"$"),Sg=["material","materials","bones","map"],_l=["__proto__","constructor","prototype"],iu=class{constructor(t,e,n){let s=n||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},on=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pg,"")}static parseTrackName(t){let e=vg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(_l.includes(n)||_l.includes(e.objectIndex)||_l.includes(s)||_l.includes(r)){ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=iu;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aS=new Float32Array(1);var cd=new Oe,ha=class{constructor(t,e,n=0,s=1/0){this.ray=new ls(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ye("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cd),this}intersectObject(t,e=!0,n=[]){return su(t,this,n,e),n.sort(hd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)su(t[s],this,n,e);return n.sort(hd),n}};function hd(i,t){return i.distance-t.distance}function su(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)su(r[o],t,e,!0)}}var Rs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ru=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var ua=class extends Pi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function zu(i,t,e,n){let s=Mg(n);switch(e){case wu:return i*t;case uc:return i*t/s.components*s.byteLength;case fc:return i*t/s.components*s.byteLength;case Ds:return i*t*2/s.components*s.byteLength;case dc:return i*t*2/s.components*s.byteLength;case Tu:return i*t*3/s.components*s.byteLength;case Fi:return i*t*4/s.components*s.byteLength;case pc:return i*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:case _c:return Math.max(i,16)*Math.max(t,8)/4;case mc:case xc:return Math.max(i,8)*Math.max(t,8)/2;case yc:case vc:case Mc:case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sc:case _a:case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zc:case Hc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Gc:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ya:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mg(i){switch(i){case ri:case Su:return{byteLength:1,components:1};case ao:case Mu:case Oi:return{byteLength:2,components:1};case cc:case hc:return{byteLength:2,components:4};case Ui:case lc:case Qn:return{byteLength:4,components:1};case bu:case Eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _p(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ag(i){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,f=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,h),l.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let p=0;for(let d=1;d<f.length;d++){let v=f[p],m=f[d];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,f[p]=m)}f.length=p+1;for(let d=0,v=f.length;d<v;d++){let m=f[d];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cg=`#ifdef USE_ALPHAHASH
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
#endif`,Pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ng=`#ifdef USE_AOMAP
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
#endif`,Ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Og=`#ifdef USE_BATCHING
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
#endif`,Fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kg=`#ifdef USE_IRIDESCENCE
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
#endif`,Gg=`#ifdef USE_BUMPMAP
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jg=`#define PI 3.141592653589793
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
} // validated`,Kg=`vec3 transformedNormal = objectNormal;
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
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rx=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,px=`#ifdef USE_GRADIENTMAP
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
}`,mx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_x=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yx=`#ifdef USE_ANISOTROPY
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
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ex=`PhysicalMaterial material;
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
#endif`,wx=`uniform sampler2D dfgLUT;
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
}`,Tx=`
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
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fx=`#if defined( USE_POINTS_UV )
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
#endif`,Bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`#ifdef USE_MORPHTARGETS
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
#endif`,Wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jx=`#ifdef USE_NORMALMAP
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
#endif`,Jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f_=`float getShadowMask() {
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
}`,d_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p_=`#ifdef USE_SKINNING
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
#endif`,m_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g_=`#ifdef USE_SKINNING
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
#endif`,x_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,__=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#ifdef USE_TRANSMISSION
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R_=`uniform sampler2D t2D;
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform float backgroundBlurriness;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`#include <common>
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
}`,N_=`#if DEPTH_PACKING == 3200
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
}`,U_=`#define DISTANCE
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
}`,O_=`#define DISTANCE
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
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`uniform float scale;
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
}`,H_=`uniform vec3 diffuse;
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
}`,G_=`uniform vec3 diffuse;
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
}`,V_=`#define LAMBERT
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
}`,W_=`#define LAMBERT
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
}`,X_=`#define MATCAP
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
}`,q_=`#define MATCAP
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
}`,Y_=`#define NORMAL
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
}`,Z_=`#define NORMAL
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
}`,j_=`#define PHONG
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
}`,J_=`#define STANDARD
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
}`,Q_=`#define TOON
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
}`,ty=`#define TOON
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
}`,ey=`uniform float size;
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
}`,ny=`uniform vec3 diffuse;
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
}`,iy=`#include <common>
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
}`,sy=`uniform vec3 color;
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
}`,ry=`uniform float rotation;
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
}`,oy=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:Rg,alphahash_pars_fragment:Cg,alphamap_fragment:Pg,alphamap_pars_fragment:Ig,alphatest_fragment:Lg,alphatest_pars_fragment:Dg,aomap_fragment:Ng,aomap_pars_fragment:Ug,batching_pars_vertex:Og,batching_vertex:Fg,begin_vertex:Bg,beginnormal_vertex:zg,bsdfs:Hg,iridescence_fragment:kg,bumpmap_pars_fragment:Gg,clipping_planes_fragment:Vg,clipping_planes_pars_fragment:Wg,clipping_planes_pars_vertex:Xg,clipping_planes_vertex:qg,color_fragment:Yg,color_pars_fragment:Zg,color_pars_vertex:$g,color_vertex:jg,common:Jg,defaultnormal_vertex:Kg,displacementmap_pars_vertex:Qg,displacementmap_vertex:tx,emissivemap_fragment:ex,emissivemap_pars_fragment:nx,colorspace_fragment:ix,colorspace_pars_fragment:sx,envmap_fragment:rx,envmap_common_pars_fragment:ox,envmap_pars_fragment:ax,envmap_pars_vertex:lx,envmap_physical_pars_fragment:yx,envmap_vertex:cx,fog_vertex:hx,fog_pars_vertex:ux,fog_fragment:fx,fog_pars_fragment:dx,gradientmap_pars_fragment:px,lightmap_pars_fragment:mx,lights_lambert_fragment:gx,lights_lambert_pars_fragment:xx,lights_pars_begin:_x,lights_toon_fragment:vx,lights_toon_pars_fragment:Sx,lights_phong_fragment:Mx,lights_phong_pars_fragment:bx,lights_physical_fragment:Ex,lights_physical_pars_fragment:wx,lights_fragment_begin:Tx,lights_fragment_maps:Ax,lights_fragment_end:Rx,lightprobes_pars_fragment:Cx,logdepthbuf_fragment:Px,logdepthbuf_pars_fragment:Ix,logdepthbuf_pars_vertex:Lx,logdepthbuf_vertex:Dx,map_fragment:Nx,map_pars_fragment:Ux,map_particle_fragment:Ox,map_particle_pars_fragment:Fx,metalnessmap_fragment:Bx,metalnessmap_pars_fragment:zx,morphinstance_vertex:Hx,morphcolor_vertex:kx,morphnormal_vertex:Gx,morphtarget_pars_vertex:Vx,morphtarget_vertex:Wx,normal_fragment_begin:Xx,normal_fragment_maps:qx,normal_pars_fragment:Yx,normal_pars_vertex:Zx,normal_vertex:$x,normalmap_pars_fragment:jx,clearcoat_normal_fragment_begin:Jx,clearcoat_normal_fragment_maps:Kx,clearcoat_pars_fragment:Qx,iridescence_pars_fragment:t_,opaque_fragment:e_,packing:n_,premultiplied_alpha_fragment:i_,project_vertex:s_,dithering_fragment:r_,dithering_pars_fragment:o_,roughnessmap_fragment:a_,roughnessmap_pars_fragment:l_,shadowmap_pars_fragment:c_,shadowmap_pars_vertex:h_,shadowmap_vertex:u_,shadowmask_pars_fragment:f_,skinbase_vertex:d_,skinning_pars_vertex:p_,skinning_vertex:m_,skinnormal_vertex:g_,specularmap_fragment:x_,specularmap_pars_fragment:__,tonemapping_fragment:y_,tonemapping_pars_fragment:v_,transmission_fragment:S_,transmission_pars_fragment:M_,uv_pars_fragment:b_,uv_pars_vertex:E_,uv_vertex:w_,worldpos_vertex:T_,background_vert:A_,background_frag:R_,backgroundCube_vert:C_,backgroundCube_frag:P_,cube_vert:I_,cube_frag:L_,depth_vert:D_,depth_frag:N_,distance_vert:U_,distance_frag:O_,equirect_vert:F_,equirect_frag:B_,linedashed_vert:z_,linedashed_frag:H_,meshbasic_vert:k_,meshbasic_frag:G_,meshlambert_vert:V_,meshlambert_frag:W_,meshmatcap_vert:X_,meshmatcap_frag:q_,meshnormal_vert:Y_,meshnormal_frag:Z_,meshphong_vert:$_,meshphong_frag:j_,meshphysical_vert:J_,meshphysical_frag:K_,meshtoon_vert:Q_,meshtoon_frag:ty,points_vert:ey,points_frag:ny,shadow_vert:iy,shadow_frag:sy,sprite_vert:ry,sprite_frag:oy},ba=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Le(5,5,5),r=new Mi({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:er});r.uniforms.tEquirect.value=e;let o=new ze(s,r),a=e.minFilter;return e.minFilter===ir&&(e.minFilter=un),new so(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},$c=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new so(1,10,null),this._boxMesh=new ze(new Le(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ms||t.mapping===Ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jc(i,t,e){return new ba(i,{minFilter:ir,generateMipmaps:t,type:Oi,colorSpace:Fo,depthBuffer:e})}function co(i,t,e){return new Mi({name:i,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:Fn,blending:er,depthTest:!1,depthWrite:!1})}function Jd(i){return co(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kd(i){return co(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ay=256,Qd=256,ly=512,Gu=class{constructor(t){this._cubeMapGenerator=new $c(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(va(6/r),16),ay),a=Math.min(2*o,Qd),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=jc(o,!1,!1),n.texture.minFilter=un);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=cy());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ms||t.mapping===Ls?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(va(s),Qd),ly);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function cy(){return co("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var te={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},Qi={basic:{uniforms:Xn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Xn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Xn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Xn([te.common,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.roughnessmap,te.metalnessmap,te.fog,te.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Xn([te.common,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.gradientmap,te.fog,te.lights,{emissive:{value:new ee(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Xn([te.common,te.bumpmap,te.normalmap,te.displacementmap,te.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Xn([te.points,te.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Xn([te.common,te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Xn([te.common,te.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Xn([te.common,te.bumpmap,te.normalmap,te.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Xn([te.sprite,te.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:Xn([te.common,te.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:Xn([te.lights,te.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Qi.physical={uniforms:Xn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new we},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var Yc={r:0,b:0,g:0},hy=new Oe,yp=new we;yp.set(-1,0,0,0,1,0,0,0,1);function uy(i,t,e,n,s,r){let o=new ee(0),a=s===!0?0:1,l,c,u=null,h=0,f=null,p=new WeakMap,d=null;function v(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let x=M.mapping;(x===ms||x===Ls||x===fa||x===da)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(T):M=t.get(M)}return M}function m(T){let M=T.background,x=p.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(T,x));let S=T.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let A=M.image;if(!(A&&(M.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;d===null&&(d=new Gu(i)),x.renderTarget=d.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(T){let M=!1,x=v(T);x===null?E(o,a):x&&x.isColor&&(E(x,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,M){let x=v(M);x&&x.isCubeTexture?(c===void 0&&(c=new ze(new Le(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:rr(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,A,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hy.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yp),c.material.toneMapped=Fe.getTransfer(x.colorSpace)!==je,(u!==x||h!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ze(new We(2,2),new Mi({name:"BackgroundMaterial",uniforms:rr(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(x.colorSpace)!==je,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,M){T.getRGB(Yc,Ou(i)),e.buffers.color.setClear(Yc.r,Yc.g,Yc.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),a=M,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,E(o,a)},render:g,addToRenderList:_,dispose:y}}function fy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(R,C,N,W,k){let it=!1,tt=h(R,W,N,C);r!==tt&&(r=tt,c(r.object)),it=p(R,W,N,k),it&&d(R,W,N,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(it||o)&&(o=!1,y(R,C,N,W),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function h(R,C,N,W){let k=W.wireframe===!0,it=n[C.id];it===void 0&&(it={},n[C.id]=it);let tt=R.isInstancedMesh===!0?R.id:0,Z=it[tt];Z===void 0&&(Z={},it[tt]=Z);let Y=Z[N.id];Y===void 0&&(Y={},Z[N.id]=Y);let q=Y[k];return q===void 0&&(q=f(l()),Y[k]=q),q}function f(R){let C=[],N=[],W=[];for(let k=0;k<e;k++)C[k]=0,N[k]=0,W[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:W,object:R,attributes:{},index:null}}function p(R,C,N,W){let k=r.attributes,it=C.attributes,tt=0,Z=N.getAttributes();for(let Y in Z)if(Z[Y].location>=0){let V=k[Y],X=it[Y];if(X===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(X=R.instanceColor)),V===void 0||V.attribute!==X||X&&V.data!==X.data)return!0;tt++}return r.attributesNum!==tt||r.index!==W}function d(R,C,N,W){let k={},it=C.attributes,tt=0,Z=N.getAttributes();for(let Y in Z)if(Z[Y].location>=0){let V=it[Y];V===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(V=R.instanceColor));let X={};X.attribute=V,V&&V.data&&(X.data=V.data),k[Y]=X,tt++}r.attributes=k,r.attributesNum=tt,r.index=W}function v(){let R=r.newAttributes;for(let C=0,N=R.length;C<N;C++)R[C]=0}function m(R){g(R,0)}function g(R,C){let N=r.newAttributes,W=r.enabledAttributes,k=r.attributeDivisors;N[R]=1,W[R]===0&&(i.enableVertexAttribArray(R),W[R]=1),k[R]!==C&&(i.vertexAttribDivisor(R,C),k[R]=C)}function _(){let R=r.newAttributes,C=r.enabledAttributes;for(let N=0,W=C.length;N<W;N++)C[N]!==R[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function E(R,C,N,W,k,it,tt){tt===!0?i.vertexAttribIPointer(R,C,N,k,it):i.vertexAttribPointer(R,C,N,W,k,it)}function y(R,C,N,W){v();let k=W.attributes,it=N.getAttributes(),tt=C.defaultAttributeValues;for(let Z in it){let Y=it[Z];if(Y.location>=0){let q=k[Z];if(q===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),q!==void 0){let V=q.normalized,X=q.itemSize,Q=t.get(q);if(Q===void 0)continue;let G=Q.buffer,U=Q.type,B=Q.bytesPerElement,at=U===i.INT||U===i.UNSIGNED_INT||q.gpuType===lc;if(q.isInterleavedBufferAttribute){let et=q.data,xt=et.isInterleavedBuffer===!0?et.stride:et.itemSize,pt=q.offset;if(et.isInstancedInterleavedBuffer||et.isInstancedBufferAttribute){for(let _t=0;_t<Y.locationSize;_t++)g(Y.location+_t,et.meshPerAttribute);R.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let _t=0;_t<Y.locationSize;_t++)m(Y.location+_t);i.bindBuffer(i.ARRAY_BUFFER,G);for(let _t=0;_t<Y.locationSize;_t++)E(Y.location+_t,X/Y.locationSize,U,V,xt*B,(pt+X/Y.locationSize*_t)*B,at)}else{if(q.isInstancedBufferAttribute){for(let et=0;et<Y.locationSize;et++)g(Y.location+et,q.meshPerAttribute);R.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let et=0;et<Y.locationSize;et++)m(Y.location+et);i.bindBuffer(i.ARRAY_BUFFER,G);for(let et=0;et<Y.locationSize;et++)E(Y.location+et,X/Y.locationSize,U,V,X*B,X/Y.locationSize*et*B,at)}}else if(tt!==void 0){let V=tt[Z];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(Y.location,V);break;case 3:i.vertexAttrib3fv(Y.location,V);break;case 4:i.vertexAttrib4fv(Y.location,V);break;default:i.vertexAttrib1fv(Y.location,V)}}}}_()}function T(){A();for(let R in n){let C=n[R];for(let N in C){let W=C[N];for(let k in W){let it=W[k];for(let tt in it)u(it[tt].object),delete it[tt];delete W[k]}}delete n[R]}}function M(R){if(n[R.id]===void 0)return;let C=n[R.id];for(let N in C){let W=C[N];for(let k in W){let it=W[k];for(let tt in it)u(it[tt].object),delete it[tt];delete W[k]}}delete n[R.id]}function x(R){for(let C in n){let N=n[C];for(let W in N){let k=N[W];if(k[R.id]===void 0)continue;let it=k[R.id];for(let tt in it)u(it[tt].object),delete it[tt];delete k[R.id]}}}function S(R){for(let C in n){let N=n[C],W=R.isInstancedMesh===!0?R.id:0,k=N[W];if(k!==void 0){for(let it in k){let tt=k[it];for(let Z in tt)u(tt[Z].object),delete tt[Z];delete k[it]}delete N[W],Object.keys(N).length===0&&delete n[C]}}}function A(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function dy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function py(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Fi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ri&&x!==Qn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ve("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:y,maxSamples:T,samples:M}}function my(i){let t=this,e=null,n=0,s=!1,r=!1,o=new jn,a=new we,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,p){let d=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||d===null||d.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,E=_*4,y=g.clippingState||null;l.value=y,y=u(d,f,E,p);for(let T=0;T!==E;++T)y[T]=e[T];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,p,d){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,d!==!0||m===null){let g=p+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,y=p;E!==v;++E,y+=4)o.copy(h[E]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var tp=256,gy=3,xy=20,vp=256,Sp=16,_y=3,yy=new K,vy=new ee,Jc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $c(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=yy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(vy));let m=new so(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(tp,va(t))}_fromTexture(t,e){t.mapping===ms||t.mapping===Ls?this._setSize(t.image.length===0?tp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jc(t,!1,!1),n=Math.log2(t)-gy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sy(),this._integrationMaterial=My());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-_y)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(vp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=by());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Sy(){return co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vp}u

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
	`)}function My(){return co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sp}},`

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
	`)}function by(){return co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xy}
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
	`)}function Ey(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===fa||p===da)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let v=new ba(d.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===fa||p===da,v=p===ms||p===Ls;if(d||v){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Jc(i)),m=d?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return d&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Jc(i)),m=d?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,p){return p===fa?f.mapping=ms:p===da&&(f.mapping=Ls),f}function l(f){let p=0,d=6;for(let v=0;v<d;v++)f[v]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function wy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qi("WebGLRenderer: "+n+" extension not supported."),s}}}function Ty(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let v=r.get(d);v&&(t.remove(v),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function u(d){let v=d.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function h(d){let v=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,E=m.count>=65535?Yr:qr,y=new E(Math.ceil(_/3)*6,1),T=y.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,A=0;S<_;S+=3){let b=x[S+0],R=x[S+1],C=x[S+2];T[A++]=b,T[A++]=R,T[A++]=R,T[A++]=C,T[A++]=C,T[A++]=b}}else{g=m.version;for(let x=0,S=0;x<_;x+=3){let A=x+0,b=x+1,R=x+2;T[S++]=A,T[S++]=b,T[S++]=b,T[S++]=R,T[S++]=R,T[S++]=A}}y.version=g;let M=r.get(d);M&&t.remove(M),r.set(d,y)}function f(d){let v=r.get(d);if(v){let m=d.index;m!==null&&v.version<m.version&&h(d)}else h(d);return r.get(d)}function p(){for(let d in s){let v=s[d].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function Ay(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),e.update(f,n,1)}function c(h,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,h*o,p),e.update(f,n,p))}function u(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let v=0;for(let m=0;m<p;m++)v+=f[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ry(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ye("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cy(i,t,e){let n=new WeakMap,s=new en;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let A=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],E=0;p===!0&&(E=1),d===!0&&(E=2),v===!0&&(E=3);let y=a.attributes.position.count*E,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*T*4*h),x=new Ho(M,y,T,h);x.type=Qn,x.needsUpdate=!0;let S=E*4;for(let b=0;b<h;b++){let R=m[b],C=g[b],N=_[b],W=y*T*4*b;for(let k=0;k<R.count;k++){let it=k*S;p===!0&&(s.fromBufferAttribute(R,k),M[W+it+0]=s.x,M[W+it+1]=s.y,M[W+it+2]=s.z,M[W+it+3]=0),d===!0&&(s.fromBufferAttribute(C,k),M[W+it+4]=s.x,M[W+it+5]=s.y,M[W+it+6]=s.z,M[W+it+7]=0),v===!0&&(s.fromBufferAttribute(N,k),M[W+it+8]=s.x,M[W+it+9]=s.y,M[W+it+10]=s.z,M[W+it+11]=N.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new Nt(y,T)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Py(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Iy={[fu]:"LINEAR_TONE_MAPPING",[du]:"REINHARD_TONE_MAPPING",[pu]:"CINEON_TONE_MAPPING",[mu]:"ACES_FILMIC_TONE_MAPPING",[xu]:"AGX_TONE_MAPPING",[_u]:"NEUTRAL_TONE_MAPPING",[gu]:"CUSTOM_TONE_MAPPING"};function Ly(i,t,e,n,s,r){let o=new di(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Be;u.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new he([0,2,0,0,2,0],2));let h=new Gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ze(u,h),p=new ca(-1,1,1,-1,0,1),d=null,v=null,m=!1,g,_=null,E=[],y=!1,T=performance.now();this.setSize=function(M,x){o.setSize(M,x),a!==null&&a.setSize(M,x),l!==null&&l.setSize(M,x);for(let S=0;S<E.length;S++){let A=E[S];A.setSize&&A.setSize(M,x)}},this.setEffects=function(M){E=M,y=E.length>0&&E[0].isRenderPass===!0;let x=o.width,S=o.height;E.length>0&&a===null&&(a=new di(x,S,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),l=new di(x,S,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&E.some(b=>b.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new cs(x,S),r===!0&&(c.format=Ji,c.type=sr)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let b=0;b<E.length;b++){let R=E[b];R.setSize&&R.setSize(x,S),A&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===ji&&E.length===0)return!1;if(_=x,x!==null){let S=x.width,A=x.height;(o.width!==S||o.height!==A)&&this.setSize(S,A)}return y===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=ji,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let x=performance.now(),S=(x-T)/1e3;T=x;let A=o,b=a;for(let R=0;R<E.length;R++){let C=E[R];C.enabled!==!1&&(C.render(M,b,A,S),C.needsSwap!==!1&&(A=b,b=b===a?l:a))}if(d!==M.outputColorSpace||v!==M.toneMapping){d=M.outputColorSpace,v=M.toneMapping,h.defines={},Fe.getTransfer(d)===je&&(h.defines.SRGB_TRANSFER="");let R=Iy[v];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=A.texture,M.setRenderTarget(_),M.render(f,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Mp=new Vn,bp=new cs(1,1),Ep=new qo(1),wp=new Ho,Tp=new Dl,Ap=new Xo,ep=[],np=[],ip=new Float32Array(16),sp=new Float32Array(9),rp=new Float32Array(4);function ho(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ep[s];if(r===void 0&&(r=new Float32Array(s),ep[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function wn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qc(i,t){let e=np[t];e===void 0&&(e=new Int32Array(t),np[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2fv(this.addr,t),Tn(e,t)}}function Uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(wn(e,t))return;i.uniform3fv(this.addr,t),Tn(e,t)}}function Oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4fv(this.addr,t),Tn(e,t)}}function Fy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,n))return;rp.set(n),i.uniformMatrix2fv(this.addr,!1,rp),Tn(e,n)}}function By(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,n))return;sp.set(n),i.uniformMatrix3fv(this.addr,!1,sp),Tn(e,n)}}function zy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,n))return;ip.set(n),i.uniformMatrix4fv(this.addr,!1,ip),Tn(e,n)}}function Hy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2iv(this.addr,t),Tn(e,t)}}function Gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;i.uniform3iv(this.addr,t),Tn(e,t)}}function Vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4iv(this.addr,t),Tn(e,t)}}function Wy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2uiv(this.addr,t),Tn(e,t)}}function qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;i.uniform3uiv(this.addr,t),Tn(e,t)}}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4uiv(this.addr,t),Tn(e,t)}}function th(i){return i.version===0&&(i.compareFunction=Cu,i.needsUpdate=!0),i}function Zy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=th(bp):r=Mp,e.setTexture2D(t||r,s)}function $y(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tp,s)}function jy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=th(Ep):r=Ap,e.setTextureCube(t||r,s)}function Jy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wp,s)}function Ky(i){switch(i){case 5126:return Dy;case 35664:return Ny;case 35665:return Uy;case 35666:return Oy;case 35674:return Fy;case 35675:return By;case 35676:return zy;case 5124:case 35670:return Hy;case 35667:case 35671:return ky;case 35668:case 35672:return Gy;case 35669:case 35673:return Vy;case 5125:return Wy;case 36294:return Xy;case 36295:return qy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return Zy;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return Jy}}function Qy(i,t){i.uniform1fv(this.addr,t)}function t1(i,t){let e=ho(t,this.size,2);i.uniform2fv(this.addr,e)}function e1(i,t){let e=ho(t,this.size,3);i.uniform3fv(this.addr,e)}function n1(i,t){let e=ho(t,this.size,4);i.uniform4fv(this.addr,e)}function i1(i,t){let e=ho(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function s1(i,t){let e=ho(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function r1(i,t){let e=ho(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function o1(i,t){i.uniform1iv(this.addr,t)}function a1(i,t){i.uniform2iv(this.addr,t)}function l1(i,t){i.uniform3iv(this.addr,t)}function c1(i,t){i.uniform4iv(this.addr,t)}function h1(i,t){i.uniform1uiv(this.addr,t)}function u1(i,t){i.uniform2uiv(this.addr,t)}function f1(i,t){i.uniform3uiv(this.addr,t)}function d1(i,t){i.uniform4uiv(this.addr,t)}function p1(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=th(bp):o=Mp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function m1(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Tp,r[o])}function g1(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=th(Ep):o=Ap;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function x1(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wp,r[o])}function _1(i){switch(i){case 5126:return Qy;case 35664:return t1;case 35665:return e1;case 35666:return n1;case 35674:return i1;case 35675:return s1;case 35676:return r1;case 5124:case 35670:return o1;case 35667:case 35671:return a1;case 35668:case 35672:return l1;case 35669:case 35673:return c1;case 5125:return h1;case 36294:return u1;case 36295:return f1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return p1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return x1}}var Vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ky(e.type)}},Wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_1(e.type)}},Xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Hu=/(\w+)(\])?(\[|\.)?/g;function op(i,t){i.seq.push(t),i.map[t.id]=t}function y1(i,t,e){let n=i.name,s=n.length;for(Hu.lastIndex=0;;){let r=Hu.exec(n),o=Hu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){op(e,c===void 0?new Vu(a,i,t):new Wu(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Xu(a),op(e,h)),e=h}}}var lo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);y1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ap(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var v1=37297,S1=0;function M1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var lp=new we;function b1(i){Fe._getMatrix(lp,Fe.workingColorSpace,i);let t=`mat3( ${lp.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(i)){case Bo:return[t,"LinearTransferOETF"];case je:return[t,"sRGBTransferOETF"];default:return ve("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+M1(i.getShaderSource(t),a)}else return r}function E1(i,t){let e=b1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var w1={[fu]:"Linear",[du]:"Reinhard",[pu]:"Cineon",[mu]:"ACESFilmic",[xu]:"AgX",[_u]:"Neutral",[gu]:"Custom"};function T1(i,t){let e=w1[t];return e===void 0?(ve("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zc=new K;function A1(){Fe.getLuminanceCoefficients(Zc);let i=Zc.x.toFixed(4),t=Zc.y.toFixed(4),e=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function C1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function P1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ma(i){return i!==""}function hp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function up(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var I1=/^[ \t]*#include +<([\w\d./]+)>/gm;function qu(i){return i.replace(I1,L1)}function L1(i,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qu(e)}var D1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fp(i){return i.replace(D1,N1)}function N1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var U1={[tr]:"SHADOWMAP_TYPE_PCF",[ro]:"SHADOWMAP_TYPE_VSM"};function O1(i){return U1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var F1={[Ls]:"ENVMAP_MODE_REFRACTION"};function B1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":F1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var z1={[uu]:"ENVMAP_BLENDING_MULTIPLY",[Ad]:"ENVMAP_BLENDING_MIX",[Rd]:"ENVMAP_BLENDING_ADD"};function H1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":z1[i.combine]||"ENVMAP_BLENDING_NONE"}function k1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=O1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=B1(e),h=H1(e),f=R1(e),p=C1(r),d=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ma).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ma).join(`
`),m.length>0&&(m+=`
`)):(v=[dp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),m=[dp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ji?"#define TONE_MAPPING":"",e.toneMapping!==ji?Me.tonemapping_pars_fragment:"",e.toneMapping!==ji?T1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,E1("linearToOutputTexel",e.outputColorSpace),A1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ma).join(`
`)),o=qu(o),o=hp(o,e),o=up(o,e),a=qu(a),a=hp(a,e),a=up(a,e),o=fp(o),a=fp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+o,E=g+m+a,y=ap(s,s.VERTEX_SHADER,_),T=ap(s,s.FRAGMENT_SHADER,E);s.attachShader(d,y),s.attachShader(d,T),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(b){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(d)||"",C=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(T)||"",W=R.trim(),k=C.trim(),it=N.trim(),tt=!0,Z=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,y,T);else{let Y=cp(s,y,"vertex"),q=cp(s,T,"fragment");ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+W+`
`+Y+`
`+q)}else W!==""?ve("WebGLProgram: Program Info Log:",W):(k===""||it==="")&&(Z=!1);Z&&(b.diagnostics={runnable:tt,programLog:W,vertexShader:{log:k,prefix:v},fragmentShader:{log:it,prefix:m}})}s.deleteShader(y),s.deleteShader(T),x=new lo(s,d),S=P1(s,d)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(d,v1)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S1++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=T,this}var G1=0,Yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zu(t),e.set(t,n)),n}},Zu=class{constructor(t){this.id=G1++,this.code=t,this.usedTimes=0}};function V1(i){return i===Ds||i===_a||i===ya}function W1(i,t,e,n,s,r){let o=new Vr,a=new Yu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,S,A,b,R,C){let N=b.fog,W=R.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,it=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,tt=t.get(x.envMap||k,it),Z=f[x.type],Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&ve("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let q=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,V=q!==void 0?q.length:0,X=0;W.morphAttributes.position!==void 0&&(X=1),W.morphAttributes.normal!==void 0&&(X=2),W.morphAttributes.color!==void 0&&(X=3);let Q,G,U,B;if(Z){let kt=Qi[Z];Q=kt.vertexShader,G=kt.fragmentShader}else{Q=x.vertexShader,G=x.fragmentShader;let kt=a.getVertexShaderStage(x),Te=a.getFragmentShaderStage(x);a.update(x,kt,Te),U=kt.id,B=Te.id}let at=i.getRenderTarget(),et=i.state.buffers.depth.getReversed(),xt=R.isInstancedMesh===!0,pt=R.isBatchedMesh===!0,_t=!!x.map,nt=!!x.matcap,st=!!tt,L=st&&tt.isPMREMTexture===!0,I=!!x.aoMap,O=!!x.lightMap,$=!!x.bumpMap&&x.wireframe===!1,j=!!x.normalMap,rt=!!x.displacementMap,lt=!!x.emissiveMap,Ct=!!x.metalnessMap,z=!!x.roughnessMap,J=x.anisotropy>0,P=x.clearcoat>0,St=x.diffuseRoughness>0,ct=x.dispersion>0,Lt=x.retroreflectivity>0,Mt=x.iridescence>0,Ot=x.sheen>0,Bt=x.transmission>0,Gt=J&&!!x.anisotropyMap,F=P&&!!x.clearcoatMap,w=P&&!!x.clearcoatNormalMap,ht=P&&!!x.clearcoatRoughnessMap,Et=St&&!!x.diffuseRoughnessMap,Tt=Mt&&!!x.iridescenceMap,Pt=Mt&&!!x.iridescenceThicknessMap,Ft=Ot&&!!x.sheenColorMap,vt=Ot&&!!x.sheenRoughnessMap,It=!!x.specularMap,Wt=!!x.specularColorMap,Zt=!!x.specularIntensityMap,ot=Bt&&!!x.transmissionMap,Ut=Bt&&!!x.thicknessMap,Ht=!!x.gradientMap,Xt=!!x.alphaMap,jt=x.alphaTest>0,Kt=!!x.alphaHash,ge=!!x.extensions,Vt=ji;x.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Vt=i.toneMapping);let fe=L?tt.isCompressedCubeTexture?tt.image[0].mipmaps:tt.mipmaps:null,le={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:Q,fragmentShader:G,defines:x.defines,customVertexShaderID:U,customFragmentShaderID:B,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:pt,batchingColor:pt&&R._colorsTexture!==null,instancing:xt,instancingColor:xt&&R.instanceColor!==null,instancingMorph:xt&&R.morphTexture!==null,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:_t,matcap:nt,envMap:st,envMapMode:st&&tt.mapping,envMapPMREM:L,envMapMaxLod:L?fe.length-1:null,envMapSize:L?fe[0].width:null,aoMap:I,lightMap:O,bumpMap:$,normalMap:j,displacementMap:rt,emissiveMap:lt,normalMapObjectSpace:j&&x.normalMapType===Id,normalMapTangentSpace:j&&x.normalMapType===Xc,packedNormalMap:j&&x.normalMapType===Xc&&V1(x.normalMap.format),metalnessMap:Ct,roughnessMap:z,anisotropy:J,anisotropyMap:Gt,clearcoat:P,clearcoatMap:F,clearcoatNormalMap:w,clearcoatRoughnessMap:ht,diffuseRoughness:St,diffuseRoughnessMap:Et,dispersion:ct,retroreflection:Lt,iridescence:Mt,iridescenceMap:Tt,iridescenceThicknessMap:Pt,sheen:Ot,sheenColorMap:Ft,sheenRoughnessMap:vt,specularMap:It,specularColorMap:Wt,specularIntensityMap:Zt,transmission:Bt,transmissionMap:ot,thicknessMap:Ut,gradientMap:Ht,opaque:x.transparent===!1&&x.blending===oo&&x.alphaToCoverage===!1,alphaMap:Xt,alphaTest:jt,alphaHash:Kt,combine:x.combine,mapUv:_t&&p(x.map.channel),aoMapUv:I&&p(x.aoMap.channel),lightMapUv:O&&p(x.lightMap.channel),bumpMapUv:$&&p(x.bumpMap.channel),normalMapUv:j&&p(x.normalMap.channel),displacementMapUv:rt&&p(x.displacementMap.channel),emissiveMapUv:lt&&p(x.emissiveMap.channel),metalnessMapUv:Ct&&p(x.metalnessMap.channel),roughnessMapUv:z&&p(x.roughnessMap.channel),anisotropyMapUv:Gt&&p(x.anisotropyMap.channel),clearcoatMapUv:F&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Et&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:Tt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:vt&&p(x.sheenRoughnessMap.channel),specularMapUv:It&&p(x.specularMap.channel),specularColorMapUv:Wt&&p(x.specularColorMap.channel),specularIntensityMapUv:Zt&&p(x.specularIntensityMap.channel),transmissionMapUv:ot&&p(x.transmissionMap.channel),thicknessMapUv:Ut&&p(x.thicknessMap.channel),alphaMapUv:Xt&&p(x.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(j||J),vertexNormals:!!W.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!W.attributes.uv&&(_t||Xt),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||W.attributes.normal===void 0&&j===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:et,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:X,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(kt=>kt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:_t&&x.map.isVideoTexture===!0&&Fe.getTransfer(x.map.colorSpace)===je,decodeVideoTextureEmissive:lt&&x.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(x.emissiveMap.colorSpace)===je,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ee,flipSided:x.side===Fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ge&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&x.extensions.multiDraw===!0||pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)S.push(A),S.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let S=f[x.type],A;if(S){let b=Qi[S];A=Zd.clone(b.uniforms)}else A=x.uniforms;return A}function E(x,S){let A=u.get(S);return A!==void 0?++A.usedTimes:(A=new k1(i,S,x,s),c.push(A),u.set(S,A)),A}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function M(){a.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:_,acquireProgram:E,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:M}}function X1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function q1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function pp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,d,v,m,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:p,material:d,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=d,_.materialVariant=o(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function l(f,p,d,v,m,g,_){_.reversedDepth===!0&&(m=-m);let E=a(f,p,d,v,m,g);d.transmission>0?n.push(E):d.transparent===!0?s.push(E):e.push(E)}function c(f,p,d,v,m,g){let _=a(f,p,d,v,m,g);d.transmission>0?n.unshift(_):d.transparent===!0?s.unshift(_):e.unshift(_)}function u(f,p){e.length>1&&e.sort(f||q1),n.length>1&&n.sort(p||pp),s.length>1&&s.sort(p||pp)}function h(){for(let f=t,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Y1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new mp,i.set(n,[o])):s>=r.length?(o=new mp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Z1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new ee};break;case"SpotLight":e={position:new K,direction:new K,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function $1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var j1=0;function J1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function K1(i){let t=new Z1,e=$1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new K,r=new Oe,o=new Oe;function a(c){let u=0,h=0,f=0,p=0,d=0,v=0,m=0,g=0,_=0,E=0,y=0,T=0,M=0,x=0,S=0,A=0;c.sort(J1);for(let R=0,C=c.length;R<C;R++){let N=c[R],W=N.color,k=N.intensity,it=N.distance,tt=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ds?tt=N.shadow.map.texture:tt=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=W.r*k,h+=W.g*k,f+=W.b*k;else if(N.isSunLight){let Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,q=e.get(N);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[d]=q,n.sunShadowMap[d]=tt;let V=Y.getViewportCount();for(let X=0;X<V;X++)n.sunShadowMatrix[v+X]=Y.getMatrix(X),n.sunShadowCascade[v+X]=Y._cascadeData[X];v+=V,d++}n.sun[p]=Z,p++}else if(N.isDirectionalLight){let Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,q=e.get(N);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=tt,n.directionalShadowMatrix[m]=N.shadow.matrix,T++}n.directional[m]=Z,m++}else if(N.isSpotLight){let Z=t.get(N);Z.position.setFromMatrixPosition(N.matrixWorld),Z.color.copy(W).multiplyScalar(k),Z.distance=it,Z.coneCos=Math.cos(N.angle),Z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Z.decay=N.decay,n.spot[_]=Z;let Y=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,Y.updateMatrices(N),N.castShadow&&A++),n.spotLightMatrix[_]=Y.matrix,N.castShadow){let q=e.get(N);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=tt,x++}_++}else if(N.isRectAreaLight){let Z=t.get(N);Z.color.copy(W).multiplyScalar(k),Z.halfWidth.set(N.width*.5,0,0),Z.halfHeight.set(0,N.height*.5,0),n.rectArea[E]=Z,E++}else if(N.isPointLight){let Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),Z.distance=N.distance,Z.decay=N.decay,N.castShadow){let Y=N.shadow,q=e.get(N);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,q.shadowCameraNear=Y.camera.near,q.shadowCameraFar=Y.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=tt,n.pointShadowMatrix[g]=N.shadow.matrix,M++}n.point[g]=Z,g++}else if(N.isHemisphereLight){let Z=t.get(N);Z.skyColor.copy(N.color).multiplyScalar(k),Z.groundColor.copy(N.groundColor).multiplyScalar(k),n.hemi[y]=Z,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=te.LTC_FLOAT_1,n.rectAreaLTC2=te.LTC_FLOAT_2):(n.rectAreaLTC1=te.LTC_HALF_1,n.rectAreaLTC2=te.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let b=n.hash;(b.sunLength!==p||b.directionalLength!==m||b.pointLength!==g||b.spotLength!==_||b.rectAreaLength!==E||b.hemiLength!==y||b.numSunShadows!==d||b.numDirectionalShadows!==T||b.numPointShadows!==M||b.numSpotShadows!==x||b.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=m,n.spot.length=_,n.rectArea.length=E,n.point.length=g,n.hemi.length=y,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,b.sunLength=p,b.directionalLength=m,b.pointLength=g,b.spotLength=_,b.rectAreaLength=E,b.hemiLength=y,b.numSunShadows=d,b.numDirectionalShadows=T,b.numPointShadows=M,b.numSpotShadows=x,b.numSpotMaps=S,n.version=j1++)}function l(c,u){let h=0,f=0,p=0,d=0,v=0,m=0,g=u.matrixWorldInverse;for(let _=0,E=c.length;_<E;_++){let y=c[_];if(y.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(y.isSpotLight){let T=n.spot[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function gp(i){let t=new K1(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Q1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new gp(i),t.set(s,[a])):r>=o.length?(a=new gp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ev=`uniform sampler2D shadow_pass;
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
}`,nv=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],iv=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],xp=new Oe,Sa=new K,ku=new K;function sv(i,t,e){let n=new Es,s=new Nt,r=new Nt,o=new en,a=new Vl,l=new Wl,c={},u=e.maxTextureSize,h={[Is]:Fn,[Fn]:Is,[Ee]:Ee},f=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:tv,fragmentShader:ev}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new Be;d.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ze(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let g=this.type;this.render=function(M,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===dd&&(ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tr);let A=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),C=i.state;C.setBlending(er),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let N=g!==this.type;N&&x.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(k=>k.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,k=M.length;W<k;W++){let it=M[W],tt=it.shadow;if(tt===void 0){ve("WebGLShadowMap:",it,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let Z=tt.getFrameExtents();s.multiply(Z),r.copy(tt.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,tt.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,tt.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(tt.camera._reversedDepth=Y,tt.map===null||N===!0){if(tt.map!==null&&(tt.map.depthTexture!==null&&(tt.map.depthTexture.dispose(),tt.map.depthTexture=null),tt.map.dispose()),this.type===ro){if(it.isPointLight){ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}tt.map=new di(s.x,s.y,{format:Ds,type:Oi,minFilter:un,magFilter:un,generateMipmaps:!1}),tt.map.texture.name=it.name+".shadowMap",tt.map.depthTexture=new cs(s.x,s.y,Qn),tt.map.depthTexture.name=it.name+".shadowMapDepth",tt.map.depthTexture.format=Zi,tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=hn,tt.map.depthTexture.magFilter=hn}else it.isPointLight?(tt.map=new ba(s.x),tt.map.depthTexture=new qo(s.x,Ui)):(tt.map=new di(s.x,s.y),tt.map.depthTexture=new cs(s.x,s.y,Ui)),tt.map.depthTexture.name=it.name+".shadowMap",tt.map.depthTexture.format=Zi,this.type===tr?(tt.map.depthTexture.compareFunction=Y?Ru:Au,tt.map.depthTexture.minFilter=un,tt.map.depthTexture.magFilter=un):(tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=hn,tt.map.depthTexture.magFilter=hn);tt.camera.updateProjectionMatrix()}tt.map.isWebGLCubeRenderTarget!==!0&&(tt.map.width!==s.x||tt.map.height!==s.y)&&tt.map.setSize(s.x,s.y);let q=tt.map.isWebGLCubeRenderTarget?6:tt.getViewportCount();it.isPointLight!==!0&&tt.updateMatrices(it,S);let V=(tt.camera.layers.mask&4294967294)!==0?tt.camera.layers:S.layers;for(let X=0;X<q;X++){let Q=tt.getCamera(X);if(it.isPointLight){let G=tt.camera,U=tt.matrix,B=it.distance||G.far;B!==G.far&&(G.far=B,G.updateProjectionMatrix()),Sa.setFromMatrixPosition(it.matrixWorld),G.position.copy(Sa),ku.copy(G.position),ku.add(nv[X]),G.up.copy(iv[X]),G.lookAt(ku),G.updateMatrixWorld(),U.makeTranslation(-Sa.x,-Sa.y,-Sa.z),xp.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),tt._frustum.setFromProjectionMatrix(xp,G.coordinateSystem,G.reversedDepth)}if(tt.map.isWebGLCubeRenderTarget)i.setRenderTarget(tt.map,X),i.clear();else{X===0&&(i.setRenderTarget(tt.map),i.clear());let G=tt.getViewport(X);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),C.viewport(o)}n=tt.getFrustum(X),y(x,S,Q,it,V,this.type)}tt.isPointLightShadow!==!0&&this.type===ro&&_(tt,S),tt.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(A,b,R)};function _(M,x){let S=t.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new di(s.x,s.y,{format:Ds,type:Oi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,S,p,v,null)}function E(M,x,S,A){let b=null,R=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)b=R;else if(b=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let C=b.uuid,N=x.uuid,W=c[C];W===void 0&&(W={},c[C]=W);let k=W[N];k===void 0&&(k=b.clone(),W[N]=k,x.addEventListener("dispose",T)),b=k}if(b.visible=x.visible,b.wireframe=x.wireframe,A===ro?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:h[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let C=i.properties.get(b);C.light=S}return b}function y(M,x,S,A,b,R){if(M.visible===!1)return;if(M.layers.test(b)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===ro)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let W=t.update(M),k=M.material;if(Array.isArray(k)){let it=W.groups;for(let tt=0,Z=it.length;tt<Z;tt++){let Y=it[tt],q=k[Y.materialIndex];if(q&&q.visible){let V=E(M,q,A,R);M.onBeforeShadow(i,M,x,S,W,V,Y),i.renderBufferDirect(S,null,W,V,M,Y),M.onAfterShadow(i,M,x,S,W,V,Y)}}}else if(k.visible){let it=E(M,k,A,R);M.onBeforeShadow(i,M,x,S,W,it,null),i.renderBufferDirect(S,null,W,it,M,null),M.onAfterShadow(i,M,x,S,W,it,null)}}let N=M.children;for(let W=0,k=N.length;W<k;W++)y(N[W],x,S,A,b,R)}function T(M){M.target.removeEventListener("dispose",T);for(let S in c){let A=c[S],b=M.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}function rv(i,t){function e(){let ot=!1,Ut=new en,Ht=null,Xt=new en(0,0,0,0);return{setMask:function(jt){Ht!==jt&&!ot&&(i.colorMask(jt,jt,jt,jt),Ht=jt)},setLocked:function(jt){ot=jt},setClear:function(jt,Kt,ge,Vt,fe){fe===!0&&(jt*=Vt,Kt*=Vt,ge*=Vt),Ut.set(jt,Kt,ge,Vt),Xt.equals(Ut)===!1&&(i.clearColor(jt,Kt,ge,Vt),Xt.copy(Ut))},reset:function(){ot=!1,Ht=null,Xt.set(-1,0,0,0)}}}function n(){let ot=!1,Ut=!1,Ht=null,Xt=null,jt=null;return{setReversed:function(Kt){if(Ut!==Kt){let ge=t.get("EXT_clip_control");Kt?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),Ut=Kt;let Vt=jt;jt=null,this.setClear(Vt)}},getReversed:function(){return Ut},setTest:function(Kt){Kt?et(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(Kt){Ht!==Kt&&!ot&&(i.depthMask(Kt),Ht=Kt)},setFunc:function(Kt){if(Ut&&(Kt=kd[Kt]),Xt!==Kt){switch(Kt){case Ml:i.depthFunc(i.NEVER);break;case bl:i.depthFunc(i.ALWAYS);break;case El:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case wl:i.depthFunc(i.EQUAL);break;case Tl:i.depthFunc(i.GEQUAL);break;case Al:i.depthFunc(i.GREATER);break;case Rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xt=Kt}},setLocked:function(Kt){ot=Kt},setClear:function(Kt){jt!==Kt&&(jt=Kt,Ut&&(Kt=1-Kt),i.clearDepth(Kt))},reset:function(){ot=!1,Ht=null,Xt=null,jt=null,Ut=!1}}}function s(){let ot=!1,Ut=null,Ht=null,Xt=null,jt=null,Kt=null,ge=null,Vt=null,fe=null;return{setTest:function(le){ot||(le?et(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(le){Ut!==le&&!ot&&(i.stencilMask(le),Ut=le)},setFunc:function(le,kt,Te){(Ht!==le||Xt!==kt||jt!==Te)&&(i.stencilFunc(le,kt,Te),Ht=le,Xt=kt,jt=Te)},setOp:function(le,kt,Te){(Kt!==le||ge!==kt||Vt!==Te)&&(i.stencilOp(le,kt,Te),Kt=le,ge=kt,Vt=Te)},setLocked:function(le){ot=le},setClear:function(le){fe!==le&&(i.clearStencil(le),fe=le)},reset:function(){ot=!1,Ut=null,Ht=null,Xt=null,jt=null,Kt=null,ge=null,Vt=null,fe=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},p=new WeakMap,d=[],v=null,m=!1,g=null,_=null,E=null,y=null,T=null,M=null,x=null,S=new ee(0,0,0),A=0,b=!1,R=null,C=null,N=null,W=null,k=null,it=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,Z=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(Y)[1]),tt=Z>=1):Y.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),tt=Z>=2);let q=null,V={},X=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),G=new en().fromArray(X),U=new en().fromArray(Q);function B(ot,Ut,Ht,Xt){let jt=new Uint8Array(4),Kt=i.createTexture();i.bindTexture(ot,Kt),i.texParameteri(ot,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ot,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<Ht;ge++)ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?i.texImage3D(Ut,0,i.RGBA,1,1,Xt,0,i.RGBA,i.UNSIGNED_BYTE,jt):i.texImage2D(Ut+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,jt);return Kt}let at={};at[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(i.DEPTH_TEST),o.setFunc(Fr),j(!1),rt(ou),et(i.CULL_FACE),O(er);function et(ot){u[ot]!==!0&&(i.enable(ot),u[ot]=!0)}function xt(ot){u[ot]!==!1&&(i.disable(ot),u[ot]=!1)}function pt(ot,Ut){return ot===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Ut&&f[i.READ_FRAMEBUFFER]===Ut?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Ut),f[i.DRAW_FRAMEBUFFER]=Ut,f[i.READ_FRAMEBUFFER]=Ut,!0):f[ot]===Ut?!1:(i.bindFramebuffer(ot,Ut),f[ot]=Ut,!0)}function _t(ot){return ot===i.FRAMEBUFFER&&(ot=i.DRAW_FRAMEBUFFER),f[ot]||null}function nt(ot,Ut){let Ht=d,Xt=!1;if(ot){Ht=p.get(Ut),Ht===void 0&&(Ht=[],p.set(Ut,Ht));let jt=ot.textures;if(Ht.length!==jt.length||Ht[0]!==i.COLOR_ATTACHMENT0){for(let Kt=0,ge=jt.length;Kt<ge;Kt++)Ht[Kt]=i.COLOR_ATTACHMENT0+Kt;Ht.length=jt.length,Xt=!0}}else Ht[0]!==i.BACK&&(Ht[0]=i.BACK,Xt=!0);Xt&&i.drawBuffers(Ht)}function st(ot){return v!==ot?(i.useProgram(ot),v=ot,!0):!1}let L={[nr]:i.FUNC_ADD,[pd]:i.FUNC_SUBTRACT,[md]:i.FUNC_REVERSE_SUBTRACT};L[gd]=i.MIN,L[xd]=i.MAX;let I={[ic]:i.ZERO,[sc]:i.ONE,[_d]:i.SRC_COLOR,[cu]:i.SRC_ALPHA,[Ed]:i.SRC_ALPHA_SATURATE,[Md]:i.DST_COLOR,[vd]:i.DST_ALPHA,[yd]:i.ONE_MINUS_SRC_COLOR,[hu]:i.ONE_MINUS_SRC_ALPHA,[bd]:i.ONE_MINUS_DST_COLOR,[Sd]:i.ONE_MINUS_DST_ALPHA,[wd]:i.CONSTANT_COLOR,[Td]:i.ONE_MINUS_CONSTANT_COLOR,[rc]:i.CONSTANT_ALPHA,[oc]:i.ONE_MINUS_CONSTANT_ALPHA};function O(ot,Ut,Ht,Xt,jt,Kt,ge,Vt,fe,le){if(ot===er){m===!0&&(xt(i.BLEND),m=!1);return}if(m===!1&&(et(i.BLEND),m=!0),ot!==nc){if(ot!==g||le!==b){if((_!==nr||T!==nr)&&(i.blendEquation(i.FUNC_ADD),_=nr,T=nr),le)switch(ot){case oo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFunc(i.ONE,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ye("WebGLState: Invalid blending: ",ot);break}else switch(ot){case oo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case au:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lu:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",ot);break}E=null,y=null,M=null,x=null,S.set(0,0,0),A=0,g=ot,b=le}return}jt=jt||Ut,Kt=Kt||Ht,ge=ge||Xt,(Ut!==_||jt!==T)&&(i.blendEquationSeparate(L[Ut],L[jt]),_=Ut,T=jt),(Ht!==E||Xt!==y||Kt!==M||ge!==x)&&(i.blendFuncSeparate(I[Ht],I[Xt],I[Kt],I[ge]),E=Ht,y=Xt,M=Kt,x=ge),(Vt.equals(S)===!1||fe!==A)&&(i.blendColor(Vt.r,Vt.g,Vt.b,fe),S.copy(Vt),A=fe),g=ot,b=!1}function $(ot,Ut){ot.side===Ee?xt(i.CULL_FACE):et(i.CULL_FACE);let Ht=ot.side===Fn;Ut&&(Ht=!Ht),j(Ht),ot.blending===oo&&ot.transparent===!1?O(er):O(ot.blending,ot.blendEquation,ot.blendSrc,ot.blendDst,ot.blendEquationAlpha,ot.blendSrcAlpha,ot.blendDstAlpha,ot.blendColor,ot.blendAlpha,ot.premultipliedAlpha),o.setFunc(ot.depthFunc),o.setTest(ot.depthTest),o.setMask(ot.depthWrite),r.setMask(ot.colorWrite);let Xt=ot.stencilWrite;a.setTest(Xt),Xt&&(a.setMask(ot.stencilWriteMask),a.setFunc(ot.stencilFunc,ot.stencilRef,ot.stencilFuncMask),a.setOp(ot.stencilFail,ot.stencilZFail,ot.stencilZPass)),Ct(ot.polygonOffset,ot.polygonOffsetFactor,ot.polygonOffsetUnits),ot.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(ot){R!==ot&&(ot?i.frontFace(i.CW):i.frontFace(i.CCW),R=ot)}function rt(ot){ot!==ud?(et(i.CULL_FACE),ot!==C&&(ot===ou?i.cullFace(i.BACK):ot===fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),C=ot}function lt(ot){ot!==N&&(tt&&i.lineWidth(ot),N=ot)}function Ct(ot,Ut,Ht){ot?(et(i.POLYGON_OFFSET_FILL),(W!==Ut||k!==Ht)&&(W=Ut,k=Ht,o.getReversed()&&(Ut=-Ut,Ht=-Ht),i.polygonOffset(Ut,Ht))):xt(i.POLYGON_OFFSET_FILL)}function z(ot){ot?et(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function J(ot){ot===void 0&&(ot=i.TEXTURE0+it-1),q!==ot&&(i.activeTexture(ot),q=ot)}function P(ot,Ut,Ht){Ht===void 0&&(q===null?Ht=i.TEXTURE0+it-1:Ht=q);let Xt=V[Ht];Xt===void 0&&(Xt={type:void 0,texture:void 0},V[Ht]=Xt),(Xt.type!==ot||Xt.texture!==Ut)&&(q!==Ht&&(i.activeTexture(Ht),q=Ht),i.bindTexture(ot,Ut||at[ot]),Xt.type=ot,Xt.texture=Ut)}function St(){let ot=V[q];ot!==void 0&&ot.type!==void 0&&(i.bindTexture(ot.type,null),ot.type=void 0,ot.texture=void 0)}function ct(){try{i.compressedTexImage2D(...arguments)}catch(ot){ye("WebGLState:",ot)}}function Lt(){try{i.compressedTexImage3D(...arguments)}catch(ot){ye("WebGLState:",ot)}}function Mt(){try{i.texSubImage2D(...arguments)}catch(ot){ye("WebGLState:",ot)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(ot){ye("WebGLState:",ot)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(ot){ye("WebGLState:",ot)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(ot){ye("WebGLState:",ot)}}function F(){try{i.texStorage2D(...arguments)}catch(ot){ye("WebGLState:",ot)}}function w(){try{i.texStorage3D(...arguments)}catch(ot){ye("WebGLState:",ot)}}function ht(){try{i.texImage2D(...arguments)}catch(ot){ye("WebGLState:",ot)}}function Et(){try{i.texImage3D(...arguments)}catch(ot){ye("WebGLState:",ot)}}function Tt(ot){return h[ot]!==void 0?h[ot]:i.getParameter(ot)}function Pt(ot,Ut){h[ot]!==Ut&&(i.pixelStorei(ot,Ut),h[ot]=Ut)}function Ft(ot){G.equals(ot)===!1&&(i.scissor(ot.x,ot.y,ot.z,ot.w),G.copy(ot))}function vt(ot){U.equals(ot)===!1&&(i.viewport(ot.x,ot.y,ot.z,ot.w),U.copy(ot))}function It(ot,Ut){let Ht=c.get(Ut);Ht===void 0&&(Ht=new WeakMap,c.set(Ut,Ht));let Xt=Ht.get(ot);Xt===void 0&&(Xt=i.getUniformBlockIndex(Ut,ot.name),i.uniformBlockBinding(Ut,Xt,Xt),Ht.set(ot,Xt))}function Wt(ot,Ut,Ht){let jt=c.get(Ut).get(ot);l[jt]!==Ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,jt,Ht),l[jt]=Ht)}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,V={},f={},l={},p=new WeakMap,d=[],v=null,m=!1,g=null,_=null,E=null,y=null,T=null,M=null,x=null,S=new ee(0,0,0),A=0,b=!1,R=null,C=null,N=null,W=null,k=null,G.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:xt,bindFramebuffer:pt,getBoundFramebuffer:_t,drawBuffers:nt,useProgram:st,setBlending:O,setMaterial:$,setFlipSided:j,setCullFace:rt,setLineWidth:lt,setPolygonOffset:Ct,setScissorTest:z,activeTexture:J,bindTexture:P,unbindTexture:St,compressedTexImage2D:ct,compressedTexImage3D:Lt,texImage2D:ht,texImage3D:Et,pixelStorei:Pt,getParameter:Tt,updateUBOMapping:It,uniformBlockBinding:Wt,texStorage2D:F,texStorage3D:w,texSubImage2D:Mt,texSubImage3D:Ot,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Gt,scissor:Ft,viewport:vt,reset:Zt}}function ov(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,u=new WeakMap,h=new Set,f,p=new WeakMap,d=new Set,v=new FinalizationRegistry(F=>d.delete(F)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,w){return m?new OffscreenCanvas(F,w):zr("canvas")}function _(F,w,ht){let Et=1,Tt=Gt(F);if((Tt.width>ht||Tt.height>ht)&&(Et=ht/Math.max(Tt.width,Tt.height)),Et<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Pt=Math.floor(Et*Tt.width),Ft=Math.floor(Et*Tt.height);f===void 0&&(f=g(Pt,Ft));let vt=w?g(Pt,Ft):f;return vt.width=Pt,vt.height=Ft,vt.getContext("2d").drawImage(F,0,0,Pt,Ft),ve("WebGLRenderer: Texture has been resized from ("+Tt.width+"x"+Tt.height+") to ("+Pt+"x"+Ft+")."),vt}else return"data"in F&&ve("WebGLRenderer: Image in DataTexture is too big ("+Tt.width+"x"+Tt.height+")."),F;return F}function E(F){return F.type===Qn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function y(F){i.generateMipmap(F)}function T(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(F,w,ht,Et,Tt,Pt=!1){if(F!==null){if(i[F]!==void 0)return i[F];ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ft;Et&&(Ft=t.get("EXT_texture_norm16"),Ft||ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let vt=w;if(w===i.RED&&(ht===i.FLOAT&&(vt=i.R32F),ht===i.HALF_FLOAT&&(vt=i.R16F),ht===i.UNSIGNED_BYTE&&(vt=i.R8),ht===i.UNSIGNED_SHORT&&Ft&&(vt=Ft.R16_EXT),ht===i.SHORT&&Ft&&(vt=Ft.R16_SNORM_EXT)),w===i.RED_INTEGER&&(ht===i.UNSIGNED_BYTE&&(vt=i.R8UI),ht===i.UNSIGNED_SHORT&&(vt=i.R16UI),ht===i.UNSIGNED_INT&&(vt=i.R32UI),ht===i.BYTE&&(vt=i.R8I),ht===i.SHORT&&(vt=i.R16I),ht===i.INT&&(vt=i.R32I)),w===i.RG&&(ht===i.FLOAT&&(vt=i.RG32F),ht===i.HALF_FLOAT&&(vt=i.RG16F),ht===i.UNSIGNED_BYTE&&(vt=i.RG8),ht===i.UNSIGNED_SHORT&&Ft&&(vt=Ft.RG16_EXT),ht===i.SHORT&&Ft&&(vt=Ft.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(ht===i.UNSIGNED_BYTE&&(vt=i.RG8UI),ht===i.UNSIGNED_SHORT&&(vt=i.RG16UI),ht===i.UNSIGNED_INT&&(vt=i.RG32UI),ht===i.BYTE&&(vt=i.RG8I),ht===i.SHORT&&(vt=i.RG16I),ht===i.INT&&(vt=i.RG32I)),w===i.RGB_INTEGER&&(ht===i.UNSIGNED_BYTE&&(vt=i.RGB8UI),ht===i.UNSIGNED_SHORT&&(vt=i.RGB16UI),ht===i.UNSIGNED_INT&&(vt=i.RGB32UI),ht===i.BYTE&&(vt=i.RGB8I),ht===i.SHORT&&(vt=i.RGB16I),ht===i.INT&&(vt=i.RGB32I)),w===i.RGBA_INTEGER&&(ht===i.UNSIGNED_BYTE&&(vt=i.RGBA8UI),ht===i.UNSIGNED_SHORT&&(vt=i.RGBA16UI),ht===i.UNSIGNED_INT&&(vt=i.RGBA32UI),ht===i.BYTE&&(vt=i.RGBA8I),ht===i.SHORT&&(vt=i.RGBA16I),ht===i.INT&&(vt=i.RGBA32I)),w===i.RGB&&(ht===i.UNSIGNED_SHORT&&Ft&&(vt=Ft.RGB16_EXT),ht===i.SHORT&&Ft&&(vt=Ft.RGB16_SNORM_EXT),ht===i.UNSIGNED_INT_5_9_9_9_REV&&(vt=i.RGB9_E5),ht===i.UNSIGNED_INT_10F_11F_11F_REV&&(vt=i.R11F_G11F_B10F)),w===i.RGBA){let It=Pt?Bo:Fe.getTransfer(Tt);ht===i.FLOAT&&(vt=i.RGBA32F),ht===i.HALF_FLOAT&&(vt=i.RGBA16F),ht===i.UNSIGNED_BYTE&&(vt=It===je?i.SRGB8_ALPHA8:i.RGBA8),ht===i.UNSIGNED_SHORT&&Ft&&(vt=Ft.RGBA16_EXT),ht===i.SHORT&&Ft&&(vt=Ft.RGBA16_SNORM_EXT),ht===i.UNSIGNED_SHORT_4_4_4_4&&(vt=i.RGBA4),ht===i.UNSIGNED_SHORT_5_5_5_1&&(vt=i.RGB5_A1)}return(vt===i.R16F||vt===i.R32F||vt===i.RG16F||vt===i.RG32F||vt===i.RGBA16F||vt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function x(F,w){let ht;return F?w===null||w===Ui||w===sr?ht=i.DEPTH24_STENCIL8:w===Qn?ht=i.DEPTH32F_STENCIL8:w===ao&&(ht=i.DEPTH24_STENCIL8,ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ui||w===sr?ht=i.DEPTH_COMPONENT24:w===Qn?ht=i.DEPTH_COMPONENT32F:w===ao&&(ht=i.DEPTH_COMPONENT16),ht}function S(F,w){return E(F)===!0||F.isFramebufferTexture&&F.minFilter!==hn&&F.minFilter!==un?Math.log2(Math.max(w.width,w.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?w.mipmaps.length:1}function A(F){let w=new WeakRef(F);n.get(F).__ref=w,d.add(w),v.register(F,w,w)}function b(F){let w=n.get(F).__ref;w!==void 0&&(d.delete(w),v.unregister(w))}function R(F){N(F.target)}function C(F){W(F.target)}function N(F){F.removeEventListener("dispose",R),b(F),it(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&h.delete(F)}function W(F){F.removeEventListener("dispose",C),b(F),Z(F)}function k(){for(let F of d){let w=F.deref();w!==void 0&&(w.isRenderTarget===!0?W(w):N(w))}d.clear(),h.clear()}function it(F){let w=n.get(F);if(w.__webglInit===void 0)return;let ht=F.source,Et=p.get(ht);if(Et){let Tt=Et[w.__cacheKey];Tt.usedTimes--,Tt.usedTimes===0&&tt(F),Object.keys(Et).length===0&&p.delete(ht)}n.remove(F)}function tt(F){let w=n.get(F);i.deleteTexture(w.__webglTexture);let ht=F.source,Et=p.get(ht);delete Et[w.__cacheKey],o.memory.textures--}function Z(F){let w=n.get(F);w.__depthDisposeCallback&&w.__depthDisposeCallback();let ht=F.depthTexture;if(ht&&ht.renderTarget===F&&N(ht),F.isWebGLCubeRenderTarget)for(let Tt=0;Tt<6;Tt++){if(Array.isArray(w.__webglFramebuffer[Tt]))for(let Pt=0;Pt<w.__webglFramebuffer[Tt].length;Pt++)i.deleteFramebuffer(w.__webglFramebuffer[Tt][Pt]);else i.deleteFramebuffer(w.__webglFramebuffer[Tt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Tt])}else{if(Array.isArray(w.__webglFramebuffer))for(let Tt=0;Tt<w.__webglFramebuffer.length;Tt++)i.deleteFramebuffer(w.__webglFramebuffer[Tt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Tt=0;Tt<w.__webglColorRenderbuffer.length;Tt++)w.__webglColorRenderbuffer[Tt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Tt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Et=F.textures;for(let Tt=0,Pt=Et.length;Tt<Pt;Tt++){let Ft=n.get(Et[Tt]);Ft.__webglTexture&&(i.deleteTexture(Ft.__webglTexture),o.memory.textures--),n.remove(Et[Tt])}n.remove(F)}let Y=0;function q(){Y=0}function V(){return Y}function X(F){Y=F}function Q(){let F=Y;return F>=s.maxTextures&&ve("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,F}function G(F){let w=[];return w.push(F.wrapS),w.push(F.wrapT),w.push(F.wrapR||0),w.push(F.magFilter),w.push(F.minFilter),w.push(F.anisotropy),w.push(F.internalFormat),w.push(F.format),w.push(F.type),w.push(F.generateMipmaps),w.push(F.mipmapsAutoUpdate),w.push(F.premultiplyAlpha),w.push(F.flipY),w.push(F.unpackAlignment),w.push(F.colorSpace),w.join()}function U(F,w){let ht=n.get(F);if(F.isVideoTexture&&Ot(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ht.__version!==F.version){let Et=F.image;if(Et===null)ve("WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)ve("WebGLRenderer: Texture marked for update but image is incomplete");else{O(ht,F,w);return}}else F.isExternalTexture&&(ht.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture,i.TEXTURE0+w)}function B(F,w){let ht=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ht.__version!==F.version){O(ht,F,w);return}else F.isExternalTexture&&(ht.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ht.__webglTexture,i.TEXTURE0+w)}function at(F,w){let ht=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ht.__version!==F.version){O(ht,F,w);return}e.bindTexture(i.TEXTURE_3D,ht.__webglTexture,i.TEXTURE0+w)}function et(F,w){let ht=n.get(F);if(F.version>0&&ht.__version!==F.version){$(ht,F,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture,i.TEXTURE0+w)}let xt={[Mn]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[Cl]:i.MIRRORED_REPEAT},pt={[hn]:i.NEAREST,[ac]:i.NEAREST_MIPMAP_NEAREST,[vu]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[Cd]:i.LINEAR_MIPMAP_NEAREST,[ir]:i.LINEAR_MIPMAP_LINEAR},_t={[Dd]:i.NEVER,[Cu]:i.ALWAYS,[Nd]:i.LESS,[Au]:i.LEQUAL,[Ud]:i.EQUAL,[Ru]:i.GEQUAL,[Od]:i.GREATER,[Fd]:i.NOTEQUAL};function nt(F,w){let ht=w.magFilter,Et=w.minFilter;if(w.type===Qn&&w.format!==Zi&&w.format!==Ji&&t.has("OES_texture_float_linear")===!1&&((ht!==hn||Et!==hn&&Et!==ac)&&qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ht=hn,Et=Et!==hn&&Et!==un&&w.mipmaps.length>0?ac:hn),i.texParameteri(F,i.TEXTURE_WRAP_S,xt[w.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,xt[w.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,xt[w.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,pt[ht]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,pt[Et]),w.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,_t[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===hn||w.minFilter!==vu&&w.minFilter!==ir||w.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function st(F,w){let ht=!1;F.__webglInit===void 0&&(F.__webglInit=!0,w.addEventListener("dispose",R),A(w));let Et=w.source,Tt=p.get(Et);Tt===void 0&&(Tt={},p.set(Et,Tt));let Pt=G(w);if(Pt!==F.__cacheKey){Tt[Pt]===void 0&&(Tt[Pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ht=!0),Tt[Pt].usedTimes++;let Ft=Tt[F.__cacheKey];Ft!==void 0&&(Tt[F.__cacheKey].usedTimes--,Ft.usedTimes===0&&tt(w)),F.__cacheKey=Pt,F.__webglTexture=Tt[Pt].texture}return ht}function L(F,w,ht){return Math.floor(Math.floor(F/ht)/w)}function I(F,w,ht,Et){let Pt=F.updateRanges;if(Pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,ht,Et,w.data);else{Pt.sort((Zt,ot)=>Zt.start-ot.start);let Ft=0;for(let Zt=1;Zt<Pt.length;Zt++){let ot=Pt[Ft],Ut=Pt[Zt],Ht=ot.start+ot.count,Xt=L(Ut.start,w.width,4),jt=L(ot.start,w.width,4);Ut.start<=Ht+1&&Xt===jt&&L(Ut.start+Ut.count-1,w.width,4)===Xt?ot.count=Math.max(ot.count,Ut.start+Ut.count-ot.start):(++Ft,Pt[Ft]=Ut)}Pt.length=Ft+1;let vt=e.getParameter(i.UNPACK_ROW_LENGTH),It=e.getParameter(i.UNPACK_SKIP_PIXELS),Wt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Zt=0,ot=Pt.length;Zt<ot;Zt++){let Ut=Pt[Zt],Ht=Math.floor(Ut.start/4),Xt=Math.ceil(Ut.count/4),jt=Ht%w.width,Kt=Math.floor(Ht/w.width),ge=Xt,Vt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,jt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Kt),e.texSubImage2D(i.TEXTURE_2D,0,jt,Kt,ge,Vt,ht,Et,w.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,vt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Wt)}}function O(F,w,ht){let Et=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Et=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Et=i.TEXTURE_3D);let Tt=st(F,w),Pt=w.source;e.bindTexture(Et,F.__webglTexture,i.TEXTURE0+ht);let Ft=n.get(Pt);if(Pt.version!==Ft.__version||Tt===!0){if(e.activeTexture(i.TEXTURE0+ht),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Vt=Fe.getPrimaries(Fe.workingColorSpace),fe=w.colorSpace===gs?null:Fe.getPrimaries(w.colorSpace),le=w.colorSpace===gs||Vt===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let It=_(w.image,!1,s.maxTextureSize);It=Bt(w,It);let Wt=r.convert(w.format,w.colorSpace),Zt=r.convert(w.type),ot=M(w.internalFormat,Wt,Zt,w.normalized,w.colorSpace,w.isVideoTexture);nt(Et,w);let Ut,Ht=w.mipmaps,Xt=w.isVideoTexture!==!0,jt=Ft.__version===void 0||Tt===!0,Kt=Pt.dataReady,ge=S(w,It);if(w.isDepthTexture)ot=x(w.format===Ji,w.type),jt&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,ot,It.width,It.height):e.texImage2D(i.TEXTURE_2D,0,ot,It.width,It.height,0,Wt,Zt,null));else if(w.isDataTexture)if(Ht.length>0){Xt&&jt&&e.texStorage2D(i.TEXTURE_2D,ge,ot,Ht[0].width,Ht[0].height);for(let Vt=0,fe=Ht.length;Vt<fe;Vt++)Ut=Ht[Vt],Xt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Vt,0,0,Ut.width,Ut.height,Wt,Zt,Ut.data):e.texImage2D(i.TEXTURE_2D,Vt,ot,Ut.width,Ut.height,0,Wt,Zt,Ut.data);w.generateMipmaps=!1}else Xt?(jt&&e.texStorage2D(i.TEXTURE_2D,ge,ot,It.width,It.height),Kt&&I(w,It,Wt,Zt)):e.texImage2D(i.TEXTURE_2D,0,ot,It.width,It.height,0,Wt,Zt,It.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Xt&&jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,ot,Ht[0].width,Ht[0].height,It.depth);for(let Vt=0,fe=Ht.length;Vt<fe;Vt++)if(Ut=Ht[Vt],w.format!==Fi)if(Wt!==null)if(Xt){if(Kt)if(w.layerUpdates.size>0){let le=zu(Ut.width,Ut.height,w.format,w.type);for(let kt of w.layerUpdates){let Te=Ut.data.subarray(kt*le/Ut.data.BYTES_PER_ELEMENT,(kt+1)*le/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Vt,0,0,kt,Ut.width,Ut.height,1,Wt,Te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Vt,0,0,0,Ut.width,Ut.height,It.depth,Wt,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Vt,ot,Ut.width,Ut.height,It.depth,0,Ut.data,0,0);else ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?Kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Vt,0,0,0,Ut.width,Ut.height,It.depth,Wt,Zt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Vt,ot,Ut.width,Ut.height,It.depth,0,Wt,Zt,Ut.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Xt&&jt&&e.texStorage2D(i.TEXTURE_2D,ge,ot,Ht[0].width,Ht[0].height);for(let Vt=0,fe=Ht.length;Vt<fe;Vt++)Ut=Ht[Vt],w.format!==Fi?Wt!==null?Xt?Kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Vt,0,0,Ut.width,Ut.height,Wt,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,Vt,ot,Ut.width,Ut.height,0,Ut.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Vt,0,0,Ut.width,Ut.height,Wt,Zt,Ut.data):e.texImage2D(i.TEXTURE_2D,Vt,ot,Ut.width,Ut.height,0,Wt,Zt,Ut.data)}else if(w.isDataArrayTexture)if(Xt){if(jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,ot,It.width,It.height,It.depth),Kt)if(w.layerUpdates.size>0){let Vt=zu(It.width,It.height,w.format,w.type);for(let fe of w.layerUpdates){let le=It.data.subarray(fe*Vt/It.data.BYTES_PER_ELEMENT,(fe+1)*Vt/It.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,It.width,It.height,1,Wt,Zt,le)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,It.width,It.height,It.depth,Wt,Zt,It.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,It.width,It.height,It.depth,0,Wt,Zt,It.data);else if(w.isData3DTexture)Xt?(jt&&e.texStorage3D(i.TEXTURE_3D,ge,ot,It.width,It.height,It.depth),Kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,It.width,It.height,It.depth,Wt,Zt,It.data)):e.texImage3D(i.TEXTURE_3D,0,ot,It.width,It.height,It.depth,0,Wt,Zt,It.data);else if(w.isFramebufferTexture){if(jt)if(Xt)e.texStorage2D(i.TEXTURE_2D,ge,ot,It.width,It.height);else{let Vt=It.width,fe=It.height;for(let le=0;le<ge;le++)e.texImage2D(i.TEXTURE_2D,le,ot,Vt,fe,0,Wt,Zt,null),Vt>>=1,fe>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Vt=i.canvas;if(Vt.getAttribute("content")!=="drawable"&&Vt.setAttribute("content","drawable"),It.hasAttribute("drawable")||It.setAttribute("drawable",""),It.parentNode!==Vt){Vt.appendChild(It),h.add(w),Vt.onpaint=Te=>{let Qe=Te.changedElements;for(let Zn of h)Qe.includes(Zn.image)&&(Zn.needsUpdate=!0)},Vt.requestPaint();return}let fe;try{fe=Vt.getElementImageDefaultSize(It)}catch(Te){if(Te.name!=="InvalidStateError")throw Te;Vt.requestPaint();return}let le=Math.ceil(fe.width),kt=Math.ceil(fe.height);if(le===0||kt===0)return;(jt||F.__width!==le||F.__height!==kt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,le,kt,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=le,F.__height=kt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,It,{width:le,height:kt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ht.length>0){if(Xt&&jt){let Vt=Gt(Ht[0]);e.texStorage2D(i.TEXTURE_2D,ge,ot,Vt.width,Vt.height)}for(let Vt=0,fe=Ht.length;Vt<fe;Vt++)Ut=Ht[Vt],Xt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Vt,0,0,Wt,Zt,Ut):e.texImage2D(i.TEXTURE_2D,Vt,ot,Wt,Zt,Ut);w.generateMipmaps=!1}else if(Xt){if(jt){let Vt=Gt(It);e.texStorage2D(i.TEXTURE_2D,ge,ot,Vt.width,Vt.height)}Kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Wt,Zt,It)}else e.texImage2D(i.TEXTURE_2D,0,ot,Wt,Zt,It);E(w)&&w.mipmapsAutoUpdate===!0&&y(Et),Ft.__version=Pt.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function $(F,w,ht){if(w.image.length!==6)return;let Et=st(F,w),Tt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+ht);let Pt=n.get(Tt);if(Tt.version!==Pt.__version||Et===!0){e.activeTexture(i.TEXTURE0+ht);let Ft=Fe.getPrimaries(Fe.workingColorSpace),vt=w.colorSpace===gs?null:Fe.getPrimaries(w.colorSpace),It=w.colorSpace===gs||Ft===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Wt=w.isCompressedTexture||w.image[0].isCompressedTexture,Zt=w.image[0]&&w.image[0].isDataTexture,ot=[];for(let kt=0;kt<6;kt++)!Wt&&!Zt?ot[kt]=_(w.image[kt],!0,s.maxCubemapSize):ot[kt]=Zt?w.image[kt].image:w.image[kt],ot[kt]=Bt(w,ot[kt]);let Ut=ot[0],Ht=r.convert(w.format,w.colorSpace),Xt=r.convert(w.type),jt=M(w.internalFormat,Ht,Xt,w.normalized,w.colorSpace),Kt=w.isVideoTexture!==!0,ge=Pt.__version===void 0||Et===!0,Vt=Tt.dataReady,fe=S(w,Ut);nt(i.TEXTURE_CUBE_MAP,w);let le;if(w.isDepthTexture){if(jt=x(w.format===Ji,w.type),ge)if(Kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,jt,Ut.width,Ut.height);else for(let kt=0;kt<6;kt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,jt,Ut.width,Ut.height,0,Ht,Xt,null)}else if(Wt){Kt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,jt,Ut.width,Ut.height);for(let kt=0;kt<6;kt++){le=ot[kt].mipmaps;for(let Te=0;Te<le.length;Te++){let Qe=le[Te];w.format!==Fi?Ht!==null?Kt?Vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te,0,0,Qe.width,Qe.height,Ht,Qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te,jt,Qe.width,Qe.height,0,Qe.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te,0,0,Qe.width,Qe.height,Ht,Xt,Qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te,jt,Qe.width,Qe.height,0,Ht,Xt,Qe.data)}}}else{if(le=w.mipmaps,Kt&&ge){le.length>0&&fe++;let kt=Gt(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,jt,kt.width,kt.height)}for(let kt=0;kt<6;kt++)if(Zt){Kt?Vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,ot[kt].width,ot[kt].height,Ht,Xt,ot[kt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,jt,ot[kt].width,ot[kt].height,0,Ht,Xt,ot[kt].data);for(let Te=0;Te<le.length;Te++){let Zn=le[Te].image[kt].image;Kt?Vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te+1,0,0,Zn.width,Zn.height,Ht,Xt,Zn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te+1,jt,Zn.width,Zn.height,0,Ht,Xt,Zn.data)}}else{Kt?Vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,Ht,Xt,ot[kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,jt,Ht,Xt,ot[kt]);for(let Te=0;Te<le.length;Te++){let Qe=le[Te];Kt?Vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te+1,0,0,Ht,Xt,Qe.image[kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te+1,jt,Ht,Xt,Qe.image[kt])}}}E(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Pt.__version=Tt.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function j(F,w,ht,Et,Tt,Pt){let Ft=r.convert(ht.format,ht.colorSpace),vt=r.convert(ht.type),It=M(ht.internalFormat,Ft,vt,ht.normalized,ht.colorSpace),Wt=n.get(w),Zt=n.get(ht);if(Zt.__renderTarget=w,!Wt.__hasExternalTextures){let ot=Math.max(1,w.width>>Pt),Ut=Math.max(1,w.height>>Pt);Tt===i.TEXTURE_3D||Tt===i.TEXTURE_2D_ARRAY?e.texImage3D(Tt,Pt,It,ot,Ut,w.depth,0,Ft,vt,null):e.texImage2D(Tt,Pt,It,ot,Ut,0,Ft,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),Mt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,Tt,Zt.__webglTexture,0,Lt(w)):(Tt===i.TEXTURE_2D||Tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Et,Tt,Zt.__webglTexture,Pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(F,w,ht){if(i.bindRenderbuffer(i.RENDERBUFFER,F),w.depthBuffer){let Et=w.depthTexture,Tt=Et&&Et.isDepthTexture?Et.type:null,Pt=x(w.stencilBuffer,Tt),Ft=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(w),Pt,w.width,w.height):ht?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(w),Pt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,F)}else{let Et=w.textures;for(let Tt=0;Tt<Et.length;Tt++){let Pt=Et[Tt],Ft=r.convert(Pt.format,Pt.colorSpace),vt=r.convert(Pt.type),It=M(Pt.internalFormat,Ft,vt,Pt.normalized,Pt.colorSpace);Mt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(w),It,w.width,w.height):ht?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(w),It,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,It,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(F,w,ht){let Et=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Tt=n.get(w.depthTexture);Tt.__renderTarget=w;let Pt=Et?w.depthTexture.image[0]:w.depthTexture.image;(!Tt.__webglTexture||Pt.width!==w.width||Pt.height!==w.height)&&(Pt.width=w.width,Pt.height=w.height,w.depthTexture.needsUpdate=!0),Et?et(w.depthTexture,0):U(w.depthTexture,0);let Ft=Tt.__webglTexture,vt=Lt(w),It=Et?i.TEXTURE_CUBE_MAP_POSITIVE_X+ht:i.TEXTURE_2D,Wt=w.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Zi)Mt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Wt,It,Ft,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,Wt,It,Ft,0);else if(w.depthTexture.format===Ji)Mt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Wt,It,Ft,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,Wt,It,Ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ct(F){let w=n.get(F),ht=F.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==F.depthTexture){let Et=F.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Et){let Tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Et.removeEventListener("dispose",Tt)};Et.addEventListener("dispose",Tt),w.__depthDisposeCallback=Tt}w.__boundDepthTexture=Et}if(F.depthTexture&&!w.__autoAllocateDepthBuffer)if(ht)for(let Et=0;Et<6;Et++)lt(w.__webglFramebuffer[Et],F,Et);else F.texture.mipmaps.length>0?lt(w.__webglFramebuffer[0],F,0):lt(w.__webglFramebuffer,F,0);else if(ht){w.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Et]),w.__webglDepthbuffer[Et]===void 0)w.__webglDepthbuffer[Et]=i.createRenderbuffer(),rt(w.__webglDepthbuffer[Et],F,!1);else{let Tt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=w.__webglDepthbuffer[Et];i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,Pt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),rt(w.__webglDepthbuffer,F,!1);else{let Tt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,Pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function z(F,w,ht){let Et=n.get(F);w!==void 0&&j(Et.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ht!==void 0&&Ct(F)}function J(F){let w=F.texture,ht=n.get(F),Et=n.get(w);F.addEventListener("dispose",C),A(F);let Tt=F.textures,Pt=F.isWebGLCubeRenderTarget===!0,Ft=Tt.length>1;if(Ft||(Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture()),Et.__version=w.version,o.memory.textures++),Pt){ht.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(w.mipmaps.length>0){ht.__webglFramebuffer[vt]=[];for(let It=0;It<w.mipmaps.length;It++)ht.__webglFramebuffer[vt][It]=i.createFramebuffer()}else ht.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){ht.__webglFramebuffer=[];for(let vt=0;vt<w.mipmaps.length;vt++)ht.__webglFramebuffer[vt]=i.createFramebuffer()}else ht.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let vt=0,It=Tt.length;vt<It;vt++){let Wt=n.get(Tt[vt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Mt(F)===!1){ht.__webglMultisampledFramebuffer=i.createFramebuffer(),ht.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer);for(let vt=0;vt<Tt.length;vt++){let It=Tt[vt];ht.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ht.__webglColorRenderbuffer[vt]);let Wt=r.convert(It.format,It.colorSpace),Zt=r.convert(It.type),ot=M(It.internalFormat,Wt,Zt,It.normalized,It.colorSpace,F.isXRRenderTarget===!0),Ut=Lt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,ot,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(ht.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(ht.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(i.TEXTURE_CUBE_MAP,Et.__webglTexture),nt(i.TEXTURE_CUBE_MAP,w);for(let vt=0;vt<6;vt++)if(w.mipmaps.length>0)for(let It=0;It<w.mipmaps.length;It++)j(ht.__webglFramebuffer[vt][It],F,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,It);else j(ht.__webglFramebuffer[vt],F,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);E(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Ft){for(let vt=0,It=Tt.length;vt<It;vt++){let Wt=Tt[vt],Zt=n.get(Wt),ot=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ot=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,Zt.__webglTexture),nt(ot,Wt),j(ht.__webglFramebuffer,F,Wt,i.COLOR_ATTACHMENT0+vt,ot,0),E(Wt)&&y(ot)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(vt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,Et.__webglTexture),nt(vt,w),w.mipmaps.length>0)for(let It=0;It<w.mipmaps.length;It++)j(ht.__webglFramebuffer[It],F,w,i.COLOR_ATTACHMENT0,vt,It);else j(ht.__webglFramebuffer,F,w,i.COLOR_ATTACHMENT0,vt,0);E(w)?y(vt):w.mipmaps.length>0&&i.texParameteri(vt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&Ct(F)}function P(F){let w=F.textures;for(let ht=0,Et=w.length;ht<Et;ht++){let Tt=w[ht];if(E(Tt)&&Tt.mipmapsAutoUpdate===!0){let Pt=T(F),Ft=n.get(Tt).__webglTexture;e.bindTexture(Pt,Ft),y(Pt),e.unbindTexture()}}}let St=[];function ct(F){if(F.samples>0){if(Mt(F)===!1){let w=F.textures,ht=F.width,Et=F.height,Tt=i.COLOR_BUFFER_BIT,Pt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(F),vt=w.length>1;if(vt)for(let Wt=0;Wt<w.length;Wt++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Wt=0;Wt<w.length;Wt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Tt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Tt|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Wt]);let Zt=n.get(w[Wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Zt,0)}i.blitFramebuffer(0,0,ht,Et,0,0,ht,Et,Tt,i.NEAREST),l===!0&&(St.length=0,St.push(i.COLOR_ATTACHMENT0+Wt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&St.push(Pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Wt=0;Wt<w.length;Wt++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Wt]);let Zt=n.get(w[Wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let w=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Lt(F){return Math.min(s.maxSamples,F.samples)}function Mt(F){let w=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ot(F){let w=o.render.frame;u.get(F)!==w&&(u.set(F,w),F.update())}function Bt(F,w){let ht=F.colorSpace,Et=F.format,Tt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ht!==Fo&&ht!==gs&&(Fe.getTransfer(ht)===je?(Et!==Fi||Tt!==ri)&&ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",ht)),w}function Gt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=q,this.getTextureUnits=V,this.setTextureUnits=X,this.setTexture2D=U,this.setTexture2DArray=B,this.setTexture3D=at,this.setTextureCube=et,this.rebindTextures=z,this.setupRenderTarget=J,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Mt,this.dispose=k}function av(i,t){function e(n,s=gs){let r,o=Fe.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Su)return i.BYTE;if(n===Mu)return i.SHORT;if(n===ao)return i.UNSIGNED_SHORT;if(n===lc)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===Oi)return i.HALF_FLOAT;if(n===wu)return i.ALPHA;if(n===Tu)return i.RGB;if(n===Fi)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===uc)return i.RED;if(n===fc)return i.RED_INTEGER;if(n===Ds)return i.RG;if(n===dc)return i.RG_INTEGER;if(n===pc)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===xa)if(o===je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mc||n===gc||n===xc||n===_c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yc||n===vc||n===Sc||n===Mc||n===bc||n===_a||n===Ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yc||n===vc)return o===je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mc)return r.COMPRESSED_R11_EAC;if(n===bc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_a)return r.COMPRESSED_RG11_EAC;if(n===Ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wc||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Uc||n===Oc||n===Fc||n===Bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zc||n===Hc||n===kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zc)return o===je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gc||n===Vc||n===ya||n===Wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Yo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Mi({vertexShader:lv,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new We(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends Pi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,d=null,v=typeof XRWebGLBinding<"u",m=new $u,g={},_=e.getContextAttributes(),E=null,y=null,T=[],M=[],x=new Nt,S=null,A=null,b=new Gn;b.viewport=new en;let R=new Gn;R.viewport=new en;let C=[b,R],N=new ec,W=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let U=T[G];return U===void 0&&(U=new Wr,T[G]=U),U.getTargetRaySpace()},this.getControllerGrip=function(G){let U=T[G];return U===void 0&&(U=new Wr,T[G]=U),U.getGripSpace()},this.getHand=function(G){let U=T[G];return U===void 0&&(U=new Wr,T[G]=U),U.getHandSpace()};function it(G){let U=M.indexOf(G.inputSource);if(U===-1)return;let B=T[U];B!==void 0&&(B.update(G.inputSource,G.frame,c||o),B.dispatchEvent({type:G.type,data:G.inputSource}))}function tt(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",Z);for(let G=0;G<T.length;G++){let U=M[G];U!==null&&(M[G]=null,T[G].disconnect(U))}W=null,k=null,m.reset();for(let G in g)delete g[G];if(t.setRenderTarget(E),p=null,f=null,h=null,s=null,y=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),A!==null){let G=A.camera;G.fov=A.fov,G.zoom=A.zoom,G.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,at=null,et=null;_.depth&&(et=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,B=_.stencil?Ji:Zi,at=_.stencil?sr:Ui);let xt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new di(f.textureWidth,f.textureHeight,{format:Fi,type:ri,depthTexture:new cs(f.textureWidth,f.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let B={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,B),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new di(p.framebufferWidth,p.framebufferHeight,{format:Fi,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(G){for(let U=0;U<G.removed.length;U++){let B=G.removed[U],at=M.indexOf(B);at>=0&&(M[at]=null,T[at].disconnect(B))}for(let U=0;U<G.added.length;U++){let B=G.added[U],at=M.indexOf(B);if(at===-1){for(let xt=0;xt<T.length;xt++)if(xt>=M.length){M.push(B),at=xt;break}else if(M[xt]===null){M[xt]=B,at=xt;break}if(at===-1)break}let et=T[at];et&&et.connect(B)}}function Y(G,U){U===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(U.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let U=G.near,B=G.far;m.texture!==null&&(m.depthNear>0&&(U=m.depthNear),m.depthFar>0&&(B=m.depthFar)),N.near=R.near=b.near=U,N.far=R.far=b.far=B,(W!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),W=N.near,k=N.far),N.layers.mask=G.layers.mask|6,b.layers.mask=N.layers.mask&-5,R.layers.mask=N.layers.mask&-3;let at=G.parent,et=N.cameras;Y(N,at);for(let xt=0;xt<et.length;xt++)Y(et[xt],at);N.projectionMatrix.copy(b.projectionMatrix),N.projectionMatrixInverse.copy(b.projectionMatrixInverse),A===null&&G.isPerspectiveCamera&&(A={camera:G,fov:G.fov,zoom:G.zoom}),q(G,N,at)};function q(G,U,B){B===null?G.matrix.copy(U.matrixWorld):(G.matrix.copy(B.matrixWorld),G.matrix.invert(),G.matrix.multiply(U.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(U.projectionMatrix),G.projectionMatrixInverse.copy(U.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=kr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(G){return g[G]};let V=null;function X(G,U){if(u=U.getViewerPose(c||o),d=U,u!==null){let B=u.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let at=!1;B.length!==N.cameras.length&&(N.cameras.length=0,at=!0);for(let _t=0;_t<B.length;_t++){let nt=B[_t],st=null;if(p!==null)st=p.getViewport(nt);else{let I=h.getViewSubImage(f,nt);st=I.viewport,_t===0&&(t.setRenderTargetTextures(y,I.colorTexture,I.depthStencilTexture),t.setRenderTarget(y))}let L=C[_t];L===void 0&&(L=new Gn,L.layers.enable(_t),L.viewport=new en,C[_t]=L),L.matrix.fromArray(nt.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(nt.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(st.x,st.y,st.width,st.height),_t===0&&(N.matrix.copy(L.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),at===!0&&N.cameras.push(L)}let et=s.enabledFeatures;if(et&&et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let _t=h.getDepthInformation(B[0]);_t&&_t.isValid&&_t.texture&&m.init(_t,s.renderState)}if(et&&et.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let _t=0;_t<B.length;_t++){let nt=B[_t].camera;if(nt){let st=g[nt];st||(st=new Yo,g[nt]=st);let L=h.getCameraImage(nt);st.sourceTexture=L}}}}for(let B=0;B<T.length;B++){let at=M[B],et=T[B];at!==null&&et!==void 0&&et.update(at,U,c||o)}V&&V(G,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),d=null}let Q=new _p;Q.setAnimationLoop(X),this.setAnimationLoop=function(G){V=G},this.dispose=function(){}}},hv=new Oe,Rp=new we;Rp.set(-1,0,0,0,1,0,0,0,1);function uv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ou(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,E,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),E=_.envMap,y=_.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(hv.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Rp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fv(i,t,e,n){let s={},r={};function o(_,E){let y=E.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,E){let y=s[_.id];y===void 0&&(d(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let T=E.program;n.updateUBOMapping(_,T);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let E=i.createBuffer(),y=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(_){let E=s[_.id],y=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let M=0,x=y.length;M<x;M++){let S=y[M];if(Array.isArray(S))for(let A=0,b=S.length;A<b;A++)u(S[A],M,A,T);else u(S,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,E,y,T){if(f(_,E,y,T)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let A=0;A<x.length;A++){let b=x[A],R=v(b,!0);h(b,_.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function h(_,E,y){typeof _=="number"||typeof _=="boolean"?E[y]=_:_.isMatrix3?(E[y]=_.elements[0],E[y+1]=_.elements[1],E[y+2]=_.elements[2],E[y+3]=0,E[y+4]=_.elements[3],E[y+5]=_.elements[4],E[y+6]=_.elements[5],E[y+7]=0,E[y+8]=_.elements[6],E[y+9]=_.elements[7],E[y+10]=_.elements[8],E[y+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-y),y):_.toArray(E,y)}function f(_,E,y,T){let M=_.value,x=E+"_"+y;if(Array.isArray(M)){T[x]===void 0&&(T[x]=[]);let S=T[x],A=!1;for(let b=0;b<M.length;b++)p(M[b],S,b)===!0&&(A=!0);return A}return p(M,T,x)}function p(_,E,y){if(E[y]===void 0)return typeof _=="number"||typeof _=="boolean"?E[y]=_:ArrayBuffer.isView(_)?E[y]=_.slice():E[y]=_.clone(),!0;{let T=E[y];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return E[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function d(_){let E=_.uniforms,y=0,T=16;for(let x=0,S=E.length;x<S;x++){let A=Array.isArray(E[x])?E[x]:[E[x]];for(let b=0,R=A.length;b<R;b++){let C=A[b],N=Array.isArray(C.value)?C.value:[C.value],W=Array.isArray(E[x])||Array.isArray(C.value),k=y;for(let tt=0,Z=N.length;tt<Z;tt++){let Y=N[tt],q=v(Y,W),V=y%T,X=V%q.boundary,Q=V+X;y+=X,Q!==0&&T-Q<q.storage&&(y+=T-Q),tt===0&&(k=y),y+=q.storage}let it=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new it((y-k)/Float32Array.BYTES_PER_ELEMENT),C.__offset=k}}let M=y%T;return M>0&&(y+=T-M),_.__size=y,_.__cache={},this}function v(_,E){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):ve("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let E=_.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var dv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function pv(){return Ki===null&&(Ki=new Kn(dv,16,16,Ds,Oi),Ki.name="DFG_LUT",Ki.minFilter=un,Ki.magFilter=un,Ki.wrapS=Xi,Ki.wrapT=Xi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var Kc=class{constructor(t={}){let{canvas:e=Bd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ri}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=p,m=new Set([pc,dc,fc]),g=new Set([ri,Ui,ao,sr,cc,hc]),_=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,x=[],S=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,R=!1,C=null,N=null,W=null,k=null;this._outputColorSpace=pe;let it=0,tt=0,Z=null,Y=-1,q=null,V=new en,X=new en,Q=null,G=new ee(0),U=0,B=e.width,at=e.height,et=1,xt=null,pt=null,_t=new en(0,0,B,at),nt=new en(0,0,B,at),st=!1,L=new Es,I=new Nl,O=!1,$=!1,j=new Oe,rt=new K,lt=new en,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},z=!1;function J(){return Z===null?et:1}let P=n;function St(D,ut){return e.getContext(D,ut)}let ct,Lt,Mt,Ot,Bt,Gt,F,w,ht,Et,Tt,Pt,Ft,vt,It,Wt,Zt,ot,Ut,Ht,Xt,jt,Kt;try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",kt,!1),P===null){let ut="webgl2";if(P=St(ut,D),P===null)throw St(ut)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ge()}catch(D){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),ye("WebGLRenderer: "+D.message),D}function ge(){ct=new wy(P),ct.init(),Xt=new av(P,ct),Lt=new py(P,ct,t,Xt),Mt=new rv(P,ct),Lt.reversedDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),N=P.createFramebuffer(),W=P.createFramebuffer(),k=P.createFramebuffer(),Ot=new Ry(P),Bt=new X1,Gt=new ov(P,ct,Mt,Bt,Lt,Xt,Ot),F=new Ey(b),w=new Ag(P),jt=new fy(P,w),ht=new Ty(P,w,Ot,jt),Et=new Py(P,ht,w,jt,Ot),ot=new Cy(P,Lt,Gt),It=new my(Bt),Tt=new W1(b,F,ct,Lt,jt,It),Pt=new uv(b,Bt),Ft=new Y1,vt=new Q1(ct),Zt=new uy(b,F,Mt,Et,d,l),Wt=new sv(b,Et,Lt),Kt=new fv(P,Ot,Lt,Mt),Ut=new dy(P,ct,Ot),Ht=new Ay(P,ct,Ot),Ot.programs=Tt.programs,b.capabilities=Lt,b.extensions=ct,b.properties=Bt,b.renderLists=Ft,b.shadowMap=Wt,b.state=Mt,b.info=Ot}v!==ri&&(A=new Ly(v,e.width,e.height,a,s,r));let Vt=new ju(b,P);this.xr=Vt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let D=ct.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=ct.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(D){D===void 0||D===et||(et=D,this.setSize(B,at,!1))},this.getSize=function(D){return D.set(B,at)},this.setSize=function(D,ut,Dt=!0){if(Vt.isPresenting){ve("WebGLRenderer: Can't change size while VR device is presenting.");return}B=D,at=ut,e.width=Math.floor(D*et),e.height=Math.floor(ut*et),Dt===!0&&(e.style.width=D+"px",e.style.height=ut+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,D,ut)},this.getDrawingBufferSize=function(D){return D.set(B*et,at*et).floor()},this.setDrawingBufferSize=function(D,ut,Dt){B=D,at=ut,et=Dt,e.width=Math.floor(D*Dt),e.height=Math.floor(ut*Dt),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,D,ut)},this.setEffects=function(D){if(v===ri){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let ut=0;ut<D.length;ut++)if(D[ut].isOutputPass===!0){ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(V)},this.getViewport=function(D){return D.copy(_t)},this.setViewport=function(D,ut,Dt,At){D.isVector4?_t.set(D.x,D.y,D.z,D.w):_t.set(D,ut,Dt,At),Mt.viewport(V.copy(_t).multiplyScalar(J()).round())},this.getScissor=function(D){return D.copy(nt)},this.setScissor=function(D,ut,Dt,At){D.isVector4?nt.set(D.x,D.y,D.z,D.w):nt.set(D,ut,Dt,At),Mt.scissor(X.copy(nt).multiplyScalar(J()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(D){Mt.setScissorTest(st=D)},this.setOpaqueSort=function(D){xt=D},this.setTransparentSort=function(D){pt=D},this.getClearColor=function(D){return D.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(D=!0,ut=!0,Dt=!0){let At=0;if(D){let Rt=!1;if(Z!==null){let $t=Z.texture.format;Rt=m.has($t)}if(Rt){let $t=Z.texture.type,re=g.has($t),Yt=Zt.getClearColor(),Qt=Zt.getClearAlpha(),de=Yt.r,xe=Yt.g,De=Yt.b;re?(_[0]=de,_[1]=xe,_[2]=De,_[3]=Qt,P.clearBufferuiv(P.COLOR,0,_)):(E[0]=de,E[1]=xe,E[2]=De,E[3]=Qt,P.clearBufferiv(P.COLOR,0,E))}else At|=P.COLOR_BUFFER_BIT}ut&&(At|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Dt&&(At|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),At!==0&&P.clear(At)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),C=D},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),A!==null&&A.dispose(),Zt.dispose(),Ft.dispose(),vt.dispose(),Gt.dispose(),Bt.dispose(),F.dispose(),Et.dispose(),ht.dispose(),jt.dispose(),Kt.dispose(),Tt.dispose(),Vt.dispose(),Vt.removeEventListener("sessionstart",fo),Vt.removeEventListener("sessionend",po),wi.stop()};function fe(D){D.preventDefault(),zo("WebGLRenderer: Context Lost."),R=!0}function le(){zo("WebGLRenderer: Context Restored."),R=!1;let D=Ot.autoReset,ut=Wt.enabled,Dt=Wt.autoUpdate,At=Wt.needsUpdate,Rt=Wt.type;ge(),Ot.autoReset=D,Wt.enabled=ut,Wt.autoUpdate=Dt,Wt.needsUpdate=At,Wt.type=Rt}function kt(D){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Te(D){let ut=D.target;ut.removeEventListener("dispose",Te),Qe(ut)}function Qe(D){Zn(D),Bt.remove(D)}function Zn(D){let ut=Bt.get(D).programs;ut!==void 0&&(ut.forEach(function(Dt){Tt.releaseProgram(Dt)}),(D.isShaderMaterial||D.isNodeMaterial)&&Tt.releaseShaderCache(D))}this.renderBufferDirect=function(D,ut,Dt,At,Rt,$t){ut===null&&(ut=Ct);let re=Rt.isMesh&&Rt.matrixWorld.determinantAffine()<0,Yt=mn(D,ut,Dt,At,Rt);Mt.setMaterial(At,re);let Qt=Dt.index,de=1;if(At.wireframe===!0){if(Qt=ht.getWireframeAttribute(Dt),Qt===void 0)return;de=2}let xe=Dt.drawRange,De=Dt.attributes.position,ce=xe.start*de,Ie=(xe.start+xe.count)*de;$t!==null&&(ce=Math.max(ce,$t.start*de),Ie=Math.min(Ie,($t.start+$t.count)*de)),Qt!==null?(ce=Math.max(ce,0),Ie=Math.min(Ie,Qt.count)):De!=null&&(ce=Math.max(ce,0),Ie=Math.min(Ie,De.count));let an=Ie-ce;if(an<0||an===1/0)return;jt.setup(Rt,At,Yt,Dt,Qt);let tn,Ye=Ut;if(Qt!==null&&(tn=w.get(Qt),Ye=Ht,Ye.setIndex(tn)),Rt.isMesh)At.wireframe===!0?(Mt.setLineWidth(At.wireframeLinewidth*J()),Ye.setMode(P.LINES)):Ye.setMode(P.TRIANGLES);else if(Rt.isLine){let In=At.linewidth;In===void 0&&(In=1),Mt.setLineWidth(In*J()),Rt.isLineSegments?Ye.setMode(P.LINES):Rt.isLineLoop?Ye.setMode(P.LINE_LOOP):Ye.setMode(P.LINE_STRIP)}else Rt.isPoints?Ye.setMode(P.POINTS):Rt.isSprite&&Ye.setMode(P.TRIANGLES);if(Rt.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Ye.renderMultiDraw(Rt._multiDrawStarts,Rt._multiDrawCounts,Rt._multiDrawCount);else{let In=Rt._multiDrawStarts,ie=Rt._multiDrawCounts,Un=Rt._multiDrawCount,ke=Qt?w.get(Qt).bytesPerElement:1,Gi=Bt.get(At).currentProgram.getUniforms();for(let gn=0;gn<Un;gn++)Gi.setValue(P,"_gl_DrawID",gn),Ye.render(In[gn]/ke,ie[gn])}else if(Rt.isInstancedMesh)Ye.renderInstances(ce,an,Rt.count);else if(Dt.isInstancedBufferGeometry){let In=Dt._maxInstanceCount!==void 0?Dt._maxInstanceCount:1/0,ie=Math.min(Dt.instanceCount,In);Ye.renderInstances(ce,an,ie)}else Ye.render(ce,an)};function fr(D,ut,Dt,At){C!==null&&D.isNodeMaterial&&C.setObject(At,D),O===!0&&It.setState(D,Dt,!1),D.transparent===!0&&D.side===Ee&&D.forceSinglePass===!1?(D.side=Fn,D.needsUpdate=!0,Vs(D,ut,At),D.side=Is,D.needsUpdate=!0,Vs(D,ut,At),D.side=Ee):Vs(D,ut,At)}this.compile=function(D,ut,Dt=null){Dt===null&&(Dt=D),C!==null&&C.renderStart(D,ut,Dt),M=vt.get(Dt),M.init(ut),S.push(M),Dt.traverseVisible(function(Rt){Rt.isLight&&Rt.layers.test(ut.layers)&&(M.pushLight(Rt),Rt.castShadow&&M.pushShadow(Rt))}),D!==Dt&&D.traverseVisible(function(Rt){Rt.isLight&&Rt.layers.test(ut.layers)&&(M.pushLight(Rt),Rt.castShadow&&M.pushShadow(Rt))}),M.setupLights(),C!==null&&C.updateLights(M.state.lightsArray),$=this.localClippingEnabled,O=It.init(this.clippingPlanes,$),O===!0&&It.setGlobalState(this.clippingPlanes,ut),C!==null&&Wt.render(M.state.shadowsArray,Dt,ut);let At=new Set;return D.traverse(function(Rt){if(!(Rt.isMesh||Rt.isPoints||Rt.isLine||Rt.isSprite))return;let $t=Rt.material;if($t)if(Array.isArray($t))for(let re=0;re<$t.length;re++){let Yt=$t[re];fr(Yt,Dt,ut,Rt),At.add(Yt)}else fr($t,Dt,ut,Rt),At.add($t)}),M=S.pop(),C!==null&&C.renderEnd(),At},this.compileAsync=function(D,ut,Dt=null){let At=this.compile(D,ut,Dt);return new Promise(Rt=>{function $t(){if(At.forEach(function(re){let Qt=Bt.get(re).currentProgram;(Qt===void 0||Qt.isReady())&&At.delete(re)}),At.size===0){Rt(D);return}setTimeout($t,10)}ct.get("KHR_parallel_shader_compile")!==null?$t():setTimeout($t,10)})};let dr=null;function Pa(D){dr&&dr(D)}function fo(){wi.stop()}function po(){wi.start()}let wi=new _p;wi.setAnimationLoop(Pa),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(D){dr=D,Vt.setAnimationLoop(D),D===null?wi.stop():wi.start()},Vt.addEventListener("sessionstart",fo),Vt.addEventListener("sessionend",po),this.render=function(D,ut){if(ut!==void 0&&ut.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;C!==null&&C.renderStart(D,ut);let Dt=Vt.enabled===!0&&Vt.isPresenting===!0,At=A!==null&&(Z===null||Dt)&&A.begin(b,Z);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ut.parent===null&&ut.matrixWorldAutoUpdate===!0&&ut.updateMatrixWorld(),Vt.enabled===!0&&Vt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Vt.cameraAutoUpdate===!0&&Vt.updateCamera(ut),ut=Vt.getCamera()),D.isScene===!0&&D.onBeforeRender(b,D,ut,Z),M=vt.get(D,S.length),M.init(ut),M.state.textureUnits=Gt.getTextureUnits(),S.push(M),j.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),ut.isArrayCamera?I.setFromArrayCamera(ut):L.setFromProjectionMatrix(j,yi,ut.reversedDepth),$=this.localClippingEnabled,O=It.init(this.clippingPlanes,$),T=Ft.get(D,x.length),T.init(),x.push(T),this.info.render.frame++,Vt.enabled===!0&&Vt.isPresenting===!0){let re=b.xr.getDepthSensingMesh();re!==null&&pr(re,ut,-1/0,b.sortObjects)}pr(D,ut,0,b.sortObjects),T.finish(),C!==null&&C.updateLights(M.state.lightsArray),b.sortObjects===!0&&T.sort(xt,pt),z=Vt.enabled===!1||Vt.isPresenting===!1||Vt.hasDepthSensing()===!1,z&&Zt.addToRenderList(T,D),this.info.autoReset===!0&&this.info.reset(),O===!0&&It.beginShadows();let Rt=M.state.shadowsArray;if(Wt.render(Rt,D,ut),O===!0&&It.endShadows(),(At&&A.hasRenderPass())===!1){let re=T.opaque,Yt=T.transmissive;if(M.setupLights(),ut.isArrayCamera){let Qt=ut.cameras;if(Yt.length>0)for(let de=0,xe=Qt.length;de<xe;de++){let De=Qt[de];go(re,Yt,D,De)}z&&Zt.render(D);for(let de=0,xe=Qt.length;de<xe;de++){let De=Qt[de];mo(T,D,De,De.viewport)}}else Yt.length>0&&go(re,Yt,D,ut),z&&Zt.render(D),mo(T,D,ut)}Z!==null&&tt===0&&(Gt.updateMultisampleRenderTarget(Z),Gt.updateRenderTargetMipmap(Z)),At&&A.end(b),D.isScene===!0&&D.onAfterRender(b,D,ut),jt.resetDefaultState(),Y=-1,q=null,S.pop(),S.length>0?(M=S[S.length-1],Gt.setTextureUnits(M.state.textureUnits),O===!0&&It.setGlobalState(b.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,C!==null&&C.renderEnd()};function pr(D,ut,Dt,At){if(D.visible===!1)return;if(D.layers.test(ut.layers)){if(D.isGroup)Dt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(ut);else if(D.isLight)M.pushLight(D),D.castShadow&&M.pushShadow(D);else if(D.isSprite){let re=ut.isArrayCamera?I:L;if(!D.frustumCulled||D.intersectsFrustum(re)){At&&lt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(j);let Yt=Et.update(D),Qt=D.material;Qt.visible&&T.push(D,Yt,Qt,Dt,lt.z,null,ut)}}else if(D.isMesh||D.isLine||D.isPoints){let re=ut.isArrayCamera?I:L;if(!D.frustumCulled||D.intersectsFrustum(re)){let Yt=Et.update(D),Qt=D.material;if(At&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),lt.copy(D.boundingSphere.center)):(Yt.boundingSphere===null&&Yt.computeBoundingSphere(),lt.copy(Yt.boundingSphere.center)),lt.applyMatrix4(D.matrixWorld).applyMatrix4(j)),Array.isArray(Qt)){let de=Yt.groups;for(let xe=0,De=de.length;xe<De;xe++){let ce=de[xe],Ie=Qt[ce.materialIndex];Ie&&Ie.visible&&T.push(D,Yt,Ie,Dt,lt.z,ce,ut)}}else Qt.visible&&T.push(D,Yt,Qt,Dt,lt.z,null,ut)}}}let $t=D.children;for(let re=0,Yt=$t.length;re<Yt;re++)pr($t[re],ut,Dt,At)}function mo(D,ut,Dt,At){let{opaque:Rt,transmissive:$t,transparent:re}=D;M.setupLightsView(Dt),O===!0&&It.setGlobalState(b.clippingPlanes,Dt),At&&Mt.viewport(V.copy(At)),Rt.length>0&&Gs(Rt,ut,Dt),$t.length>0&&Gs($t,ut,Dt),re.length>0&&Gs(re,ut,Dt),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function go(D,ut,Dt,At){if((Dt.isScene===!0?Dt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[At.id]===void 0){let ce=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[At.id]=new di(1,1,{generateMipmaps:!0,type:ce?Oi:ri,minFilter:ir,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}let $t=M.state.transmissionRenderTarget[At.id],re=At.viewport||V;$t.setSize(re.z*b.transmissionResolutionScale,re.w*b.transmissionResolutionScale);let Yt=b.getRenderTarget(),Qt=b.getActiveCubeFace(),de=b.getActiveMipmapLevel();b.setRenderTarget($t),b.getClearColor(G),U=b.getClearAlpha(),U<1&&b.setClearColor(16777215,.5),b.clear(),z&&Zt.render(Dt);let xe=b.toneMapping;b.toneMapping=ji;let De=At.viewport;if(At.viewport!==void 0&&(At.viewport=void 0),M.setupLightsView(At),O===!0&&It.setGlobalState(b.clippingPlanes,At),Gs(D,Dt,At),Gt.updateMultisampleRenderTarget($t),Gt.updateRenderTargetMipmap($t),ct.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Ie=0,an=ut.length;Ie<an;Ie++){let tn=ut[Ie],{object:Ye,geometry:In,material:ie,group:Un}=tn;if(ie.side===Ee&&Ye.layers.test(At.layers)){let ke=ie.side;ie.side=Fn,ie.needsUpdate=!0,Ia(Ye,Dt,At,In,ie,Un),ie.side=ke,ie.needsUpdate=!0,ce=!0}}ce===!0&&(Gt.updateMultisampleRenderTarget($t),Gt.updateRenderTargetMipmap($t))}b.setRenderTarget(Yt,Qt,de),b.setClearColor(G,U),De!==void 0&&(At.viewport=De),b.toneMapping=xe}function Gs(D,ut,Dt){let At=ut.isScene===!0?ut.overrideMaterial:null;for(let Rt=0,$t=D.length;Rt<$t;Rt++){let re=D[Rt],{object:Yt,geometry:Qt,group:de}=re,xe=re.material;xe.allowOverride===!0&&At!==null&&(xe=At),Yt.layers.test(Dt.layers)&&Ia(Yt,ut,Dt,Qt,xe,de)}}function Ia(D,ut,Dt,At,Rt,$t){C!==null&&Rt.isNodeMaterial&&C.setObject(D,Rt),D.onBeforeRender(b,ut,Dt,At,Rt,$t),D.modelViewMatrix.multiplyMatrices(Dt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Rt.onBeforeRender(b,ut,Dt,At,D,$t),Rt.transparent===!0&&Rt.side===Ee&&Rt.forceSinglePass===!1?(Rt.side=Fn,Rt.needsUpdate=!0,b.renderBufferDirect(Dt,ut,At,Rt,D,$t),Rt.side=Is,Rt.needsUpdate=!0,b.renderBufferDirect(Dt,ut,At,Rt,D,$t),Rt.side=Ee):b.renderBufferDirect(Dt,ut,At,Rt,D,$t),D.onAfterRender(b,ut,Dt,At,Rt,$t)}function mr(D){let ut=0;for(let Dt of D)Dt.texture!==null&&ut++;return ut}function Vs(D,ut,Dt){ut.isScene!==!0&&(ut=Ct);let At=Bt.get(D),Rt=M.state.lights,$t=M.state.shadowsArray,re=Rt.state.version,Yt=Tt.getParameters(D,Rt.state,$t,ut,Dt,M.state.lightProbeGridArray),Qt=Tt.getProgramCacheKey(Yt),de=At.programs;At.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?ut.environment:null,At.fog=ut.fog;let xe=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;At.envMap=F.get(D.envMap||At.environment,xe),At.envMapRotation=At.environment!==null&&D.envMap===null?ut.environmentRotation:D.envMapRotation,de===void 0&&(D.addEventListener("dispose",Te),de=new Map,At.programs=de,At.programVariants=new Map);let De=de.get(Qt);if(De!==void 0){if(At.currentProgram===De&&At.lightsStateVersion===re)return xo(D,Yt),De}else Yt.uniforms=Tt.getUniforms(D),C!==null&&D.isNodeMaterial&&C.build(D,Dt,Yt),D.onBeforeCompile(Yt,b),De=Tt.acquireProgram(Yt,Qt),de.set(Qt,De),At.uniforms=Yt.uniforms;let ce=At.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ce.clippingPlanes=It.uniform),xo(D,Yt),At.needsLights=yh(D),At.lightsStateVersion=re,At.needsLights&&(ce.ambientLightColor.value=Rt.state.ambient,ce.sunLights.value=Rt.state.sun,ce.sunLightShadows.value=Rt.state.sunShadow,ce.directionalLights.value=Rt.state.directional,ce.directionalLightShadows.value=Rt.state.directionalShadow,ce.spotLights.value=Rt.state.spot,ce.spotLightShadows.value=Rt.state.spotShadow,ce.rectAreaLights.value=Rt.state.rectArea,ce.ltc_1.value=Rt.state.rectAreaLTC1,ce.ltc_2.value=Rt.state.rectAreaLTC2,ce.pointLights.value=Rt.state.point,ce.pointLightShadows.value=Rt.state.pointShadow,ce.hemisphereLights.value=Rt.state.hemi,ce.sunShadowMatrix.value=Rt.state.sunShadowMatrix,ce.sunShadowCascade.value=Rt.state.sunShadowCascade,ce.directionalShadowMatrix.value=Rt.state.directionalShadowMatrix,ce.spotLightMatrix.value=Rt.state.spotLightMatrix,ce.spotLightMap.value=Rt.state.spotLightMap,ce.pointShadowMatrix.value=Rt.state.pointShadowMatrix),At.numLightProbeGrids=mr(M.state.lightProbeGridArray),At.currentProgram=De,At.uniformsList=null,De}function La(D,ut,Dt,At,Rt){let $t=Bt.get(D),re=$t.currentProgram.id+","+At+","+Rt,Yt=$t.programVariants.get(re);return Yt===void 0?(Yt=Vs(D,ut,Dt),$t.programVariants.set(re,Yt)):($t.currentProgram=Yt,$t.uniformsList=null,$t.outputColorSpace=At,$t.toneMapping=Rt),Yt}function Da(D){if(D.uniformsList===null){let ut=D.currentProgram.getUniforms();D.uniformsList=lo.seqWithValue(ut.seq,D.uniforms)}return D.uniformsList}function xo(D,ut){let Dt=Bt.get(D);Dt.outputColorSpace=ut.outputColorSpace,Dt.batching=ut.batching,Dt.batchingColor=ut.batchingColor,Dt.instancing=ut.instancing,Dt.instancingColor=ut.instancingColor,Dt.instancingMorph=ut.instancingMorph,Dt.skinning=ut.skinning,Dt.morphTargets=ut.morphTargets,Dt.morphNormals=ut.morphNormals,Dt.morphColors=ut.morphColors,Dt.morphTargetsCount=ut.morphTargetsCount,Dt.numClippingPlanes=ut.numClippingPlanes,Dt.numIntersection=ut.numClipIntersection,Dt.vertexAlphas=ut.vertexAlphas,Dt.vertexTangents=ut.vertexTangents,Dt.toneMapping=ut.toneMapping}function mn(D,ut,Dt,At,Rt){ut.isScene!==!0&&(ut=Ct),Gt.resetTextureUnits();let $t=ut.fog,re=At.isMeshStandardMaterial||At.isMeshLambertMaterial||At.isMeshPhongMaterial?ut.environment:null,Yt=Z===null?b.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Fe.workingColorSpace,Qt=At.isMeshStandardMaterial||At.isMeshLambertMaterial&&!At.envMap||At.isMeshPhongMaterial&&!At.envMap,de=F.get(At.envMap||re,Qt),xe=At.vertexColors===!0&&!!Dt.attributes.color&&Dt.attributes.color.itemSize===4,De=!!Dt.attributes.tangent&&(!!At.normalMap||At.anisotropy>0),ce=!!Dt.morphAttributes.position,Ie=!!Dt.morphAttributes.normal,an=!!Dt.morphAttributes.color,tn=ji;At.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(tn=b.toneMapping);let Ye=Dt.morphAttributes.position||Dt.morphAttributes.normal||Dt.morphAttributes.color,In=Ye!==void 0?Ye.length:0,ie=Bt.get(At),Un=M.state.lights;if(O===!0&&($===!0||D!==q)){let mt=D===q&&At.id===Y;It.setState(At,D,mt)}let ke=!1,Gi=!1;At.version===ie.__version?ie.needsLights&&ie.lightsStateVersion!==Un.state.version||Rt.isBatchedMesh&&ie.batching===!1||!Rt.isBatchedMesh&&ie.batching===!0||Rt.isBatchedMesh&&ie.batchingColor===!0&&Rt._colorsTexture===null||Rt.isBatchedMesh&&ie.batchingColor===!1&&Rt._colorsTexture!==null||Rt.isInstancedMesh&&ie.instancing===!1||!Rt.isInstancedMesh&&ie.instancing===!0||Rt.isSkinnedMesh&&ie.skinning===!1||!Rt.isSkinnedMesh&&ie.skinning===!0||Rt.isInstancedMesh&&ie.instancingColor===!0&&Rt.instanceColor===null||Rt.isInstancedMesh&&ie.instancingColor===!1&&Rt.instanceColor!==null||Rt.isInstancedMesh&&ie.instancingMorph===!0&&Rt.morphTexture===null||Rt.isInstancedMesh&&ie.instancingMorph===!1&&Rt.morphTexture!==null||ie.envMap!==de||At.fog===!0&&ie.fog!==$t||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==It.numPlanes||ie.numIntersection!==It.numIntersection)||ie.vertexAlphas!==xe||ie.vertexTangents!==De||ie.morphTargets!==ce||ie.morphNormals!==Ie||ie.morphColors!==an||ie.morphTargetsCount!==In||ie.numLightProbeGrids!==mr(M.state.lightProbeGridArray)?ke=!0:(ie.outputColorSpace!==Yt||ie.toneMapping!==tn)&&(Gi=!0):(ke=!0,ie.__version=At.version);let gn=ie.currentProgram;(ke===!0||Gi===!0)&&(gn=Gi===!0?La(At,ut,Rt,Yt,tn):Vs(At,ut,Rt),C&&At.isNodeMaterial&&C.onUpdateProgram(At,gn,ie));let Ws=!1,H=!1,ft=!1,dt=gn.getUniforms(),yt=ie.uniforms;if(Mt.useProgram(gn.program)&&(Ws=!0,H=!0,ft=!0),At.id!==Y&&(Y=At.id,H=!0),Ws||q!==D){Mt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),dt.setValue(P,"projectionMatrix",D.projectionMatrix),dt.setValue(P,"viewMatrix",D.matrixWorldInverse);let bt=dt.map.cameraPosition;bt!==void 0&&bt.setValue(P,rt.setFromMatrixPosition(D.matrixWorld)),Lt.logarithmicDepthBuffer&&dt.setValue(P,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(At.isMeshPhongMaterial||At.isMeshToonMaterial||At.isMeshLambertMaterial||At.isMeshBasicMaterial||At.isMeshStandardMaterial||At.isShaderMaterial)&&dt.setValue(P,"isOrthographic",D.isOrthographicCamera===!0),q!==D&&(q=D,H=!0,ft=!0)}if(ie.needsLights&&(Un.state.sunShadowMap.length>0&&dt.setValue(P,"sunShadowMap",Un.state.sunShadowMap,Gt),Un.state.directionalShadowMap.length>0&&dt.setValue(P,"directionalShadowMap",Un.state.directionalShadowMap,Gt),Un.state.spotShadowMap.length>0&&dt.setValue(P,"spotShadowMap",Un.state.spotShadowMap,Gt),Un.state.pointShadowMap.length>0&&dt.setValue(P,"pointShadowMap",Un.state.pointShadowMap,Gt)),Rt.isSkinnedMesh){dt.setOptional(P,Rt,"bindMatrix"),dt.setOptional(P,Rt,"bindMatrixInverse");let mt=Rt.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),dt.setValue(P,"boneTexture",mt.boneTexture,Gt))}Rt.isBatchedMesh&&(dt.setOptional(P,Rt,"batchingTexture"),dt.setValue(P,"batchingTexture",Rt._matricesTexture,Gt),dt.setOptional(P,Rt,"batchingIdTexture"),dt.setValue(P,"batchingIdTexture",Rt._indirectTexture,Gt),dt.setOptional(P,Rt,"batchingColorTexture"),Rt._colorsTexture!==null&&dt.setValue(P,"batchingColorTexture",Rt._colorsTexture,Gt));let gt=Dt.morphAttributes;if((gt.position!==void 0||gt.normal!==void 0||gt.color!==void 0)&&ot.update(Rt,Dt,gn),(H||ie.receiveShadow!==Rt.receiveShadow)&&(ie.receiveShadow=Rt.receiveShadow,dt.setValue(P,"receiveShadow",Rt.receiveShadow)),(At.isMeshStandardMaterial||At.isMeshLambertMaterial||At.isMeshPhongMaterial)&&At.envMap===null&&ut.environment!==null&&(yt.envMapIntensity.value=ut.environmentIntensity),yt.dfgLUT!==void 0&&(yt.dfgLUT.value=pv()),H){if(dt.setValue(P,"toneMappingExposure",b.toneMappingExposure),ie.needsLights&&Na(yt,ft),$t&&At.fog===!0&&Pt.refreshFogUniforms(yt,$t),Pt.refreshMaterialUniforms(yt,At,et,at,M.state.transmissionRenderTarget[D.id]),ie.needsLights&&ie.numLightProbeGrids>0){let mt=y,bt=0;for(let wt of M.state.lightProbeGridArray)wt.texture!==null&&(mt.textures[bt]=wt.texture,mt.min[bt]=wt.boundingBox.min,mt.max[bt]=wt.boundingBox.max,mt.resolution[bt]=wt.resolution,mt.intensity[bt]=wt.intensity,bt++);for(let wt in mt)mt[wt].length=bt;yt.probesSH.value=mt.textures,yt.probesMin.value=mt.min,yt.probesMax.value=mt.max,yt.probesResolution.value=mt.resolution,yt.probesIntensity.value=mt.intensity}lo.upload(P,Da(ie),yt,Gt)}if(At.isShaderMaterial&&At.uniformsNeedUpdate===!0&&(lo.upload(P,Da(ie),yt,Gt),At.uniformsNeedUpdate=!1),At.isSpriteMaterial&&dt.setValue(P,"center",Rt.center),dt.setValue(P,"modelViewMatrix",Rt.modelViewMatrix),dt.setValue(P,"normalMatrix",Rt.normalMatrix),dt.setValue(P,"modelMatrix",Rt.matrixWorld),At.uniformsGroups!==void 0){let mt=At.uniformsGroups;for(let bt=0,wt=mt.length;bt<wt;bt++){let zt=mt[bt];Kt.update(zt,gn),Kt.bind(zt,gn)}}return gn}function Na(D,ut){D.ambientLightColor.needsUpdate=ut,D.sunLights.needsUpdate=ut,D.sunLightShadows.needsUpdate=ut,D.directionalLights.needsUpdate=ut,D.directionalLightShadows.needsUpdate=ut,D.pointLights.needsUpdate=ut,D.pointLightShadows.needsUpdate=ut,D.spotLights.needsUpdate=ut,D.spotLightShadows.needsUpdate=ut,D.rectAreaLights.needsUpdate=ut,D.hemisphereLights.needsUpdate=ut}function yh(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(D,ut,Dt){let At=Bt.get(D);At.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,At.__autoAllocateDepthBuffer===!1&&(At.__useRenderToTexture=!1),Bt.get(D.texture).__webglTexture=ut,Bt.get(D.depthTexture).__webglTexture=At.__autoAllocateDepthBuffer?void 0:Dt,At.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,ut){let Dt=Bt.get(D);Dt.__webglFramebuffer=ut,Dt.__useDefaultFramebuffer=ut===void 0},this.setRenderTarget=function(D,ut=0,Dt=0){Z=D,it=ut,tt=Dt;let At=null,Rt=!1,$t=!1;if(D){let Yt=Bt.get(D);if(Yt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(P.FRAMEBUFFER,Yt.__webglFramebuffer),V.copy(D.viewport),X.copy(D.scissor),Q=D.scissorTest,Mt.viewport(V),Mt.scissor(X),Mt.setScissorTest(Q),Y=-1;return}else if(Yt.__webglFramebuffer===void 0)Gt.setupRenderTarget(D);else if(Yt.__hasExternalTextures)Gt.rebindTextures(D,Bt.get(D.texture).__webglTexture,Bt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let xe=D.depthTexture;if(Yt.__boundDepthTexture!==xe){if(xe!==null&&Bt.has(xe)&&(D.width!==xe.image.width||D.height!==xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(D)}}let Qt=D.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&($t=!0);let de=Bt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(de[ut])?At=de[ut][Dt]:At=de[ut],Rt=!0):D.samples>0&&Gt.useMultisampledRTT(D)===!1?At=Bt.get(D).__webglMultisampledFramebuffer:Array.isArray(de)?At=de[Dt]:At=de,V.copy(D.viewport),X.copy(D.scissor),Q=D.scissorTest}else V.copy(_t).multiplyScalar(et).round(),X.copy(nt).multiplyScalar(et).round(),Q=st;if(Dt!==0&&(At=N),Mt.bindFramebuffer(P.FRAMEBUFFER,At)&&Mt.drawBuffers(D,At),Mt.viewport(V),Mt.scissor(X),Mt.setScissorTest(Q),Rt){let Yt=Bt.get(D.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Yt.__webglTexture,Dt)}else if($t){let Yt=ut;for(let Qt=0;Qt<D.textures.length;Qt++){let de=Bt.get(D.textures[Qt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Qt,de.__webglTexture,Dt,Yt)}}else if(D!==null&&Dt!==0){let Yt=Bt.get(D.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Yt.__webglTexture,Dt)}Y=-1};function _o(D){let ut=Bt.get(D);return(ut.__readFormat!==D.format||ut.__readType!==D.type)&&(ut.__readFormat=D.format,ut.__readType=D.type,ut.__formatReadable=Lt.textureFormatReadable(D.format),ut.__typeReadable=Lt.textureTypeReadable(D.type)),ut}this.readRenderTargetPixels=function(D,ut,Dt,At,Rt,$t,re,Yt=0){if(!(D&&D.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=Bt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&re!==void 0&&(Qt=Qt[re]),Array.isArray(Qt)&&(Qt=Qt[0]),Qt){let de=Mt.getBoundFramebuffer(P.READ_FRAMEBUFFER);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,Qt);try{let xe=D.textures[Yt],De=xe.format,ce=xe.type;D.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Yt);let Ie=_o(xe);if(Ie.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ut>=0&&ut<=D.width-At&&Dt>=0&&Dt<=D.height-Rt&&P.readPixels(ut,Dt,At,Rt,Xt.convert(De),Xt.convert(ce),$t)}finally{Mt.bindFramebuffer(P.READ_FRAMEBUFFER,de)}}},this.readRenderTargetPixelsAsync=async function(D,ut,Dt,At,Rt,$t,re,Yt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=Bt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&re!==void 0&&(Qt=Qt[re]),Array.isArray(Qt)&&(Qt=Qt[0]),Qt)if(ut>=0&&ut<=D.width-At&&Dt>=0&&Dt<=D.height-Rt){let de=Mt.getBoundFramebuffer(P.READ_FRAMEBUFFER);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,Qt);let xe=D.textures[Yt],De=xe.format,ce=xe.type;D.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Yt);let Ie=_o(xe);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let an=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,an),P.bufferData(P.PIXEL_PACK_BUFFER,$t.byteLength,P.STREAM_READ),P.readPixels(ut,Dt,At,Rt,Xt.convert(De),Xt.convert(ce),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(P.READ_FRAMEBUFFER,de);let tn=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Hd(P,tn,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,an),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,$t),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(an),P.deleteSync(tn),$t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,ut=null,Dt=0){let At=Math.pow(2,-Dt),Rt=Math.floor(D.image.width*At),$t=Math.floor(D.image.height*At),re=ut!==null?ut.x:0,Yt=ut!==null?ut.y:0;Gt.setTexture2D(D,0),Mt.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,Dt,0,0,re,Yt,Rt,$t),Mt.unbindTexture()},this.copyTextureToTexture=function(D,ut,Dt=null,At=null,Rt=0,$t=0){let re,Yt,Qt,de,xe,De,ce,Ie,an,tn=D.isCompressedTexture?D.mipmaps[$t]:D.image;if(Dt!==null)re=Dt.max.x-Dt.min.x,Yt=Dt.max.y-Dt.min.y,Qt=Dt.isBox3?Dt.max.z-Dt.min.z:1,de=Dt.min.x,xe=Dt.min.y,De=Dt.isBox3?Dt.min.z:0;else{let dt=Math.pow(2,-Rt);re=Math.floor(D.width*dt),Yt=Math.floor(D.height*dt),D.isDataArrayTexture?Qt=tn.depth:D.isData3DTexture?Qt=Math.floor(tn.depth*dt):Qt=1,de=0,xe=0,De=0}At!==null?(ce=At.x,Ie=At.y,an=At.z):(ce=0,Ie=0,an=0);let Ye=Xt.convert(ut.format),In=Xt.convert(ut.type),ie;ut.isData3DTexture?(Gt.setTexture3D(ut,0),ie=P.TEXTURE_3D):ut.isDataArrayTexture||ut.isCompressedArrayTexture?(Gt.setTexture2DArray(ut,0),ie=P.TEXTURE_2D_ARRAY):(Gt.setTexture2D(ut,0),ie=P.TEXTURE_2D),Mt.activeTexture(P.TEXTURE0),Mt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,ut.flipY),Mt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ut.premultiplyAlpha),Mt.pixelStorei(P.UNPACK_ALIGNMENT,ut.unpackAlignment);let Un=Mt.getParameter(P.UNPACK_ROW_LENGTH),ke=Mt.getParameter(P.UNPACK_IMAGE_HEIGHT),Gi=Mt.getParameter(P.UNPACK_SKIP_PIXELS),gn=Mt.getParameter(P.UNPACK_SKIP_ROWS),Ws=Mt.getParameter(P.UNPACK_SKIP_IMAGES);Mt.pixelStorei(P.UNPACK_ROW_LENGTH,tn.width),Mt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,tn.height),Mt.pixelStorei(P.UNPACK_SKIP_PIXELS,de),Mt.pixelStorei(P.UNPACK_SKIP_ROWS,xe),Mt.pixelStorei(P.UNPACK_SKIP_IMAGES,De);let H=D.isDataArrayTexture||D.isData3DTexture,ft=ut.isDataArrayTexture||ut.isData3DTexture;if(D.isDepthTexture){let dt=Bt.get(D),yt=Bt.get(ut),gt=Bt.get(dt.__renderTarget),mt=Bt.get(yt.__renderTarget);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,gt.__webglFramebuffer),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let bt=0;bt<Qt;bt++)H&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Bt.get(D).__webglTexture,Rt,De+bt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Bt.get(ut).__webglTexture,$t,an+bt)),P.blitFramebuffer(de,xe,de+re,xe+Yt,ce,Ie,ce+re,Ie+Yt,P.DEPTH_BUFFER_BIT,P.NEAREST);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Rt!==0||D.isRenderTargetTexture||Bt.has(D)){let dt=Bt.get(D),yt=Bt.get(ut);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,W),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,k);for(let gt=0;gt<Qt;gt++)H?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,dt.__webglTexture,Rt,De+gt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,dt.__webglTexture,Rt),ft?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yt.__webglTexture,$t,an+gt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,yt.__webglTexture,$t),Rt!==0?P.blitFramebuffer(de,xe,de+re,xe+Yt,ce,Ie,ce+re,Ie+Yt,P.COLOR_BUFFER_BIT,P.NEAREST):ft?P.copyTexSubImage3D(ie,$t,ce,Ie,an+gt,de,xe,re,Yt):P.copyTexSubImage2D(ie,$t,ce,Ie,de,xe,re,Yt);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ft?D.isDataTexture||D.isData3DTexture?P.texSubImage3D(ie,$t,ce,Ie,an,re,Yt,Qt,Ye,In,tn.data):ut.isCompressedArrayTexture?P.compressedTexSubImage3D(ie,$t,ce,Ie,an,tn.width,tn.height,Qt,Ye,tn.data):P.texSubImage3D(ie,$t,ce,Ie,an,re,Yt,Qt,Ye,In,tn):D.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,$t,ce,Ie,re,Yt,Ye,In,tn.data):D.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,$t,ce,Ie,tn.width,tn.height,Ye,tn.data):P.texSubImage2D(P.TEXTURE_2D,$t,ce,Ie,re,Yt,Ye,In,tn);Mt.pixelStorei(P.UNPACK_ROW_LENGTH,Un),Mt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ke),Mt.pixelStorei(P.UNPACK_SKIP_PIXELS,Gi),Mt.pixelStorei(P.UNPACK_SKIP_ROWS,gn),Mt.pixelStorei(P.UNPACK_SKIP_IMAGES,Ws),$t===0&&ut.generateMipmaps===!0&&ut.mipmapsAutoUpdate===!0&&P.generateMipmap(ie),Mt.unbindTexture()},this.initRenderTarget=function(D){Bt.get(D).__webglFramebuffer===void 0&&Gt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Gt.setTextureCube(D,0):D.isData3DTexture?Gt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Gt.setTexture2DArray(D,0):Gt.setTexture2D(D,0),Mt.unbindTexture()},this.resetState=function(){it=0,tt=0,Z=null,Mt.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};var Cp={type:"change"},Ku={type:"start"},Ip={type:"end"},eh=new ls,Pp=new jn,mv=Math.cos(70*yn.DEG2RAD),An=new K,oi=2*Math.PI,Ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ju=1e-6,nh=class extends ua{constructor(t,e=null){super(t,e),this.state=Ze.NONE,this.target=new K,this.cursor=new K,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cs.ROTATE,MIDDLE:Cs.DOLLY,RIGHT:Cs.PAN},this.touches={ONE:Ps.ROTATE,TWO:Ps.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new K,this._lastQuaternion=new Jn,this._lastTargetPosition=new K,this._quat=new Jn().setFromUnitVectors(t.up,new K(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rs,this._sphericalDelta=new Rs,this._scale=1,this._panOffset=new K,this._rotateStart=new Nt,this._rotateEnd=new Nt,this._rotateDelta=new Nt,this._panStart=new Nt,this._panEnd=new Nt,this._panDelta=new Nt,this._dollyStart=new Nt,this._dollyEnd=new Nt,this._dollyDelta=new Nt,this._dollyDirection=new K,this._mouse=new Nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xv.bind(this),this._onPointerDown=gv.bind(this),this._onPointerUp=_v.bind(this),this._onContextMenu=wv.bind(this),this._onMouseWheel=Sv.bind(this),this._onKeyDown=Mv.bind(this),this._onTouchStart=bv.bind(this),this._onTouchMove=Ev.bind(this),this._onMouseDown=yv.bind(this),this._onMouseMove=vv.bind(this),this._interceptControlDown=Tv.bind(this),this._interceptControlUp=Av.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ze.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Cp),this.update(),this.state=Ze.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;An.copy(e).sub(this.target),An.applyQuaternion(this._quat),this._spherical.setFromVector3(An),this.autoRotate&&this.state===Ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=oi:n>Math.PI&&(n-=oi),s<-Math.PI?s+=oi:s>Math.PI&&(s-=oi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(An.setFromSpherical(this._spherical),An.applyQuaternion(this._quatInverse),e.copy(this.target).add(An),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=An.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new K(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new K(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=An.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(eh.origin.copy(this.object.position),eh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(eh.direction))<mv?this.object.lookAt(this.target):(Pp.setFromNormalAndCoplanarPoint(this.object.up,this.target),eh.intersectPlane(Pp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ju||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ju||this._lastTargetPosition.distanceToSquared(this.target)>Ju?(this.dispatchEvent(Cp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?oi/60*this.autoRotateSpeed*t:oi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){An.setFromMatrixColumn(e,0),An.multiplyScalar(-t),this._panOffset.add(An)}_panUp(t,e){this.screenSpacePanning===!0?An.setFromMatrixColumn(e,1):(An.setFromMatrixColumn(e,0),An.crossVectors(this.object.up,An)),An.multiplyScalar(t),this._panOffset.add(An)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;An.copy(s).sub(this.target);let r=An.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/e.clientHeight),this._rotateUp(oi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/e.clientHeight),this._rotateUp(oi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function gv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function xv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function _v(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ip),this.state=Ze.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function yv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ze.DOLLY;break;case Cs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ze.ROTATE}break;case Cs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ze.PAN}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(Ku)}function vv(i){switch(this.state){case Ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Sv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ze.NONE||(i.preventDefault(),this.dispatchEvent(Ku),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Ip))}function Mv(i){this.enabled!==!1&&this._handleKeyDown(i)}function bv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ps.ROTATE:if(this.enableRotate===!1){this.state=Ze.NONE;break}this._handleTouchStartRotate(i),this.state=Ze.TOUCH_ROTATE;break;case Ps.PAN:if(this.enablePan===!1){this.state=Ze.NONE;break}this._handleTouchStartPan(i),this.state=Ze.TOUCH_PAN;break;default:this.state=Ze.NONE}break;case 2:switch(this.touches.TWO){case Ps.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ze.TOUCH_DOLLY_PAN;break;case Ps.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ze.TOUCH_DOLLY_ROTATE;break;default:this.state=Ze.NONE}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(Ku)}function Ev(i){switch(this._trackPointer(i),this.state){case Ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ze.NONE}}function wv(i){this.enabled!==!1&&i.preventDefault()}function Tv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Av(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Se={w:1316,d:944},Ns=-28,Dn=205,sh=260,rh=[[0,0,1316,32],[0,0,32,944],[1284,0,1316,944],[0,912,383.5,944],[351,862,383.5,944],[351,862,965.5,894],[932.5,862,965.5,944],[932.5,912,1316,944],[217,32,227,402],[217,364.5,227,552],[32,211.5,217,221.5],[557,32,567,364.5],[867,32,877,364.5],[217,364.5,877,392],[32,552,965.5,579],[351,579,361.5,912],[607.5,579,617.5,862],[804,579,814,862],[814,715.5,965.5,725],[954.5,552,965.5,862],[556,579,607.5,616]],or=[[217,37,227,117],[217,402,227,492],[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579],[698,552,798.5,579],[814,552,903.5,579],[607.5,767,617.5,857],[804,730,814,800],[698.5,862,798,894]],ar=[{id:"wejsciowe",hinge:[792.5,862],closed:[-1,0],swing:[0,-1],w:88.5,exterior:!0},{id:"kotlownia",hinge:[617.5,852],closed:[0,-1],swing:[1,0],w:80,glass:0},{id:"wiatrolap",hinge:[704,552],closed:[1,0],swing:[0,-1],w:89,glass:0},{id:"wc",hinge:[899,552],closed:[-1,0],swing:[0,-1],w:80.5,glass:2},{id:"pokoj_pd",hinge:[345.5,579],closed:[-1,0],swing:[0,1],w:80,glass:5},{id:"sypialnia",hinge:[266,364.5],closed:[1,0],swing:[0,-1],w:80,glass:5},{id:"pokoj_pn",hinge:[783,364.5],closed:[-1,0],swing:[0,-1],w:80,glass:5},{id:"garderoba",hinge:[227,42],closed:[0,1],swing:[1,0],w:70,glass:5},{id:"lazienka",hinge:[227,406.5],closed:[0,1],swing:[1,0],w:80,glass:2}],Us={id:"spizarnia",x:800,y0:726,y1:804,travel:72,open:.25,glass:5},xi=[{id:"sypialnia",rect:[297,0,437,32],z0:0,z1:230,outer:"n",depth:19,sashes:["sypialnia_l","sypialnia_p"]},{id:"pokoj_pn",rect:[637,0,777,32],z0:90,z1:230,outer:"n",depth:19,sashes:["pokoj_pn_l","pokoj_pn_p"]},{id:"salon",rect:[946,0,1215,32],z0:0,z1:230,outer:"n",depth:16,sashes:["salon",null],psk:!0},{id:"jadalnia",rect:[1284,426.5,1316,517],z0:0,z1:230,outer:"e",depth:19,sashes:["jadalnia"]},{id:"lazienka",rect:[0,301,32,421],z0:160,z1:230,outer:"w",depth:19,sashes:["lazienka"]},{id:"pokoj_pd",rect:[121.5,912,261.5,944],z0:90,z1:230,outer:"s",depth:19,sashes:["pokoj_pd_l","pokoj_pd_p"]},{id:"kotlownia",rect:[452.5,862,542.5,894],z0:90,z1:210,outer:"s",depth:19,sashes:["kotlownia"]},{id:"kuchnia",rect:[1054,912,1194,944],z0:90,z1:230,outer:"s",depth:19,sashes:["kuchnia_l","kuchnia_p"]}],Bi=[{id:"garderoba",name:"Garderoba",floor:"panel",rect:[32,32,217,211.5],view:125,progi:[[217,37,227,117]]},{id:"lazienka",name:"Łazienka",floor:"jasny",rect:[32,221.5,217,552],label:[168,520],progi:[[217,402,227,492]]},{id:"sypialnia",name:"Sypialnia",floor:"panel",rect:[227,32,557,364.5],label:[318,335]},{id:"pokoj_pn",name:"Pokój",floor:"panel",rect:[567,32,867,364.5],label:[622,341]},{id:"salon",name:"Salon",floor:"gres",rect:[877,32,1284,364.5]},{id:"jadalnia",name:"Jadalnia",floor:"gres",rect:[877,364.5,1284,579],poly:[[877,364.5],[1284,364.5],[1284,579],[965.5,579],[965.5,552],[877,552]]},{id:"kuchnia",name:"Kuchnia",floor:"gres",rect:[965.5,579,1284,912]},{id:"przedpokoj",name:"Przedpokój",floor:"gres",rect:[227,392,877,552],progi:[[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579]]},{id:"pokoj_pd",name:"Pokój",floor:"panel",rect:[32,579,351,912],label:[292,700]},{id:"kotlownia",name:"Kotłownia",floor:"beton",rect:[361.5,579,607.5,862]},{id:"wiatrolap",name:"Wiatrołap",floor:"marmur",rect:[617.5,579,804,862],label:[718,752],progi:[[698,552,798.5,579],[607.5,767,617.5,857]]},{id:"wc",name:"WC",floor:"bialy",rect:[814,579,954.5,715.5],label:[848,594],progi:[[814,552,903.5,579]]},{id:"spizarnia",name:"Spiżarnia",floor:"marmur",rect:[814,725,954.5,862],progi:[[804,730,814,800]]}],Dp=[{room:"wc",n:"s",at:579,span:[814,954.5],joint:879.5,door:[814,903.5]},{room:"wc",n:"n",at:715.5,span:[814,954.5],joint:889},{room:"wc",n:"e",at:814,span:[579,715.5],joint:640.5},{room:"wc",n:"w",at:954.5,span:[579,715.5],joint:640.5}],Ea={room:"wc",rect:[936.5,579.4,954.1,667],h:120},ai={room:[814,579,954.5,715.5],toilet:{wall:936.5,y:635,len:52,width:36,top:43},flush:{w:24,h:17,z:102},vanity:{rect:[825,677.5,873,715.1],bottom:30,top:86},shelf:{rect:[920,687,951,713],h:78,trays:[10,38,66]},mirror:{x:851,z:171,r:24,hook:221,wall:715.5},plafon:{x:884,y:647,r:15},wallArt:{y:637,z:172,w:26,h:28}},qn={room:[227,32,557,364.5],walls:[{n:"s",at:32,span:[227,557],color:10984902,open:[297,437,230]},{n:"n",at:364.5,span:[227,557],color:10984902,open:[261.5,351]},{n:"e",at:227,span:[32,364.5],color:10984902,open:[37,117]},{n:"w",at:557,span:[32,364.5],color:10984902}],bed:{y:212,w:180,len:200,head:6},stand:{w:45,d:38,h:42},stands:[[336,1],[88,-1]],chest:{y0:146,y1:282,d:40,h:86},tv:{w:110,h:63},rug:[274,150,338,290],curtains:{rod:[250,492],z:244,panels:[[256,312],[424,486]]},picture:{x:462,z:165,w:23,h:31},switches:[[362,378],[388,396]],chandelier:{x:392,y:198,canopy:19,power2:25,power1:14,adapt:.02,pendants:{sypialnia_2:[[-11,8,82],[12,5,52]],sypialnia_1:[[0,-12,68]]}}},Xe={room:[567,32,867,364.5],walls:[{n:"s",at:32,span:[567,867],color:10263714,open:[637,777,230,90]},{n:"n",at:364.5,span:[567,867],color:12826296,open:[698,788]},{n:"e",at:567,span:[32,364.5],color:12826296},{n:"w",at:867,span:[32,364.5],color:10263714}],sofa:[568.5,112,656,312],desk:{rect:[646,45,786,107],h:74},chair:{x:712,y:126},wardrobe:{rect:[815,34,865.5,124],h:185},trolley:{rect:[832,129,864,161],h:80},chest:{rect:[821,167,865.5,281],h:85},shelf:{rect:[826,284,865.5,362],h:130},rug:[680,158,768,312],tables:{x:724,ys:[193,239],a:45,h:42},blind:{rod:[617,797],z:246,span:[626,788],bottom:160},clock:{y:228,z:185,r:18},poster:{y:216,z:200,w:34,h:46},tiles:{x:605,z:180,a:15,cells:[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3]],power:7},switches:[[655,663],[672,680]],lamp:{x:717,y:198,r:21,top:235,bottom:197,power:34,adapt:.012}},Je={room:[32,579,351,912],walls:[{n:"s",at:579,span:[32,351],color:10726056,open:[261.5,351]},{n:"n",at:912,span:[32,351],color:10726056,open:[121.5,261.5,230,90]},{n:"e",at:32,span:[579,912],color:10726056},{n:"w",at:351,span:[579,912],color:2763056}],corner:{x:122,y:674,d:38,h:194},shelves:[[674.5,730],[821,876]],chest:{y0:730.5,y1:820.5,h:119.5},depth:37,tv:{w:85,h:56},desk:{rect:[122.5,581,241,657],h:72},chair:{x:193,y:678},posters:{xs:[156,188,220],z:168.3,w:29,h:40},switches:[[204,212],[227,235]],sofa:[242,766,350,911],graffiti:{y:826.5,z:160,w:100,h:70},rug:{x:172.5,y:830,r:51},table:{x:173,y:832,a:41,h:45},basket:{x:50,y:893},blind:{rod:[98,285],z:246,span:[110,273],bottom:160},strip:{x:349,y:910,power:9},lamp:{x:191.5,y:745,z:215,power:26,adapt:.012}},Rn={room:[32,221.5,217,552],walls:[{n:"s",at:221.5,span:[32,217],joint:37},{n:"e",at:32,span:[221.5,456],joint:251,open:[301,421,230,160]},{n:"e",at:32,span:[456,552],joint:462,dark:!0},{n:"n",at:552,span:[32,128],joint:38,dark:!0},{n:"n",at:552,span:[128,217],joint:128},{n:"w",at:217,span:[221.5,552],joint:312,open:[402,492]}],band:120,bath:{rect:[33,222.5,208,297],h:57},mixer:{x:128,shower:104,z:86},vanity:{rect:[170,303,216.5,391],bottom:33,top:78},mirror:{y:352,z:155,w:72,h:50},switches:[[299,307],[307.4,315.4]],cistern:{rect:[32.5,328,53,388],h:108},toilet:{y:358,len:53,width:37,top:43},paper:{x:62,y:397},rack:{rect:[34,410,66,444],h:80},shower:{rect:[33,462,123,551],h:5,glass:195,column:76},rug:[92,316,150,416],pendants:[[128,292],[128,470]],lamp:{x:128,y:384,z:200,power:30,adapt:.022}},ti={room:[617.5,579,804,862],walls:[{n:"s",at:579,span:[617.5,804],color:8365499,open:[698,798.5]},{n:"n",at:862,span:[617.5,804],color:8365499,open:[698.5,798]},{n:"e",at:617.5,span:[579,862],color:8365499,open:[767,857]},{n:"w",at:804,span:[579,862],color:8365499,open:[730,800]}],cabinet:{rect:[618.5,581,656,627],h:206,split:166},bench:{y1:731,h:46,panel:204,rail:[160,177]},vase:{x:634,y:744},mats:{leaves:[710,584,788,626],entrance:[704,803,784,857]},charms:[[684,168],[658,163]],switches:[667,691],keys:{y0:818,y1:846,z:152},plafon:{x:711,y:712,r:21,power:32,adapt:.022}},wa={room:[32,32,217,211.5],walls:[{n:"s",at:32,span:[32,217],color:11775655},{n:"n",at:211.5,span:[32,217],color:11775655},{n:"e",at:32,span:[32,211.5],color:11775655},{n:"w",at:217,span:[32,211.5],color:11775655,open:[37,117]}],facing:{rect:[32.5,33,91,133],h:201},left:{rect:[32.5,153,133,211],h:201},lamp:{x:146,y:104,z:203,power:26,adapt:.02}},pn={room:[877,32,1284,364.5],walls:[{n:"s",at:32,span:[877,1284],color:8368560,open:[946,1215,230]},{n:"e",at:877,span:[32,392],color:8368560},{n:"w",at:1284,span:[32,426.5],color:13026241}],tv:{y:180,z:130,w:145,h:83},cabinet:{y0:72,y1:292,d:42,z0:8,h:40,splits:[[156,163],[218,225]]},speakers:[[879,295,914,321],[879,45.5,914,71.5]],aquarium:{rect:[880,326,915,361],h:84,tank:38},curtains:{rod:[890,1272],z:245,panels:[[899,948],[1213,1262]]},sofa:{x0:1078,x1:1282,y0:46,y1:300,d:98},table:{x:1124,y:204,w:80,l:80,h:42},rug:{x:1124,y:204,r:50},clock:{y:186,z:172,r:40},ac:{y0:246,y1:346,z0:214,z1:244},strip:{x:1279,y:37,h:200,power:6},under:{power:4},tree:{x:1010,y:92,r:50,h:165},lamp:{x:1080,y:205,z:230,power:36,adapt:.008}},Np=["plakat_1","plakat_2","plakat_3","obraz","szalik","koszulka"],Qu=["lustro_wc","sypialnia_2","sypialnia_1","panele_pn","pasek_pd","pasek_salon","pasek_rtv","choinka","domki"],Up=[[383.5,894,932.5,951,-2.5],[383.5,951,932.5,979,-16.5]],Lp=(([i,,t])=>(i+t)/2)(xi.find(i=>i.id==="salon").rect),Bn={x:[Lp-200,Lp+200],depth:400,top:Ns+14,board:14,gap:.5,thick:2.5},tf=Array.from({length:Math.floor(Bn.depth/(Bn.board+Bn.gap))},(i,t)=>{let e=-Bn.gap-t*(Bn.board+Bn.gap);return[e-Bn.board,e]}),Ta={x:[383.5,932.5],levels:[[894,952,0,-14,4],[952,981,-14,Ns,2]],skirting:8},ei={over:60,soffit:sh,fascia:297,pitch:30,chimney:[551,575,613,620],chimneyTop:596},xn={x0:383.5,x1:932.5,y:894},ih=(i,t,e)=>Array.from({length:e},(n,s)=>i+(t-i)*s/(e-1)),lr=(()=>{let i=ei.over/2,t=ih(-i,Se.w+i,4),e=-i,n=Se.d+i,s=Se.d/2;return[[t[0],n],[t[1],n],[t[2],n],[t[3],n],[t[3],s],[t[3],e],[t[2],e],[t[1],e],[t[0],e],[t[0],s]].map(([r,o],a)=>({n:a+1,x:r,y:o,group:[0,3,5,8].includes(a)?"halogen_rogi":"halogen_srodki"}))})(),Op=(()=>{let t=Se.d+15,e=xn.y+15,n=xn.x1-15,s=xn.x0+15;return[...ih(Se.w+15,n,9).map(r=>({x:r,y:t})),...ih(n,s,12).map(r=>({x:r,y:e})),...ih(s,-15,9).map(r=>({x:r,y:t}))]})(),oh=(()=>{let i=[29,33,25,34,38,25,33,27,39,32,40,32,26,23,40,31,28,38,33,25,39,34],t=ei.over+3,e=[[-t,-t],[Se.w+t,-t],[Se.w+t,Se.d+t],[-t,Se.d+t]],n=[];return e.forEach(([s,r],o)=>{let[a,l]=e[(o+1)%4],c=Math.round(Math.hypot(a-s,l-r)/20);for(let u=0;u<c;u++)n.push({x:s+(a-s)*u/c,y:r+(l-r)*u/c,len:i[n.length%i.length]})}),n})(),zi=[{id:"taras",x:916,y:0,dir:-1,top:230},{id:"taras",x:1245,y:0,dir:-1,top:230},{id:"kinkiet_sypialnia",x:267,y:0,dir:-1,top:230},{id:"kinkiety_wejscie",x:668.5,y:894,dir:1,top:230},{id:"kinkiety_wejscie",x:828,y:894,dir:1,top:230}],ah=["halogen_rogi","halogen_srodki","led_front","sople","taras","kinkiet_sypialnia","kinkiety_wejscie"];{let i=(n,s)=>{for(let[r,o]of s){if(!Me[n].includes(r))throw new Error(`Inna wersja three: ${n}`);Me[n]=Me[n].replaceAll(r,o)}},t="varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];",e=[["vPointShadowCoord[ i ]","( pointShadowMatrix[ i ] * vPointShadowWorld )"]];i("shadowmap_pars_vertex",[[t,"varying vec4 vPointShadowWorld;"]]),i("shadowmap_vertex",[["vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;","vPointShadowWorld = shadowWorldPosition;"]]),i("shadowmap_pars_fragment",[[t,`varying vec4 vPointShadowWorld;
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];`]]),i("lights_fragment_begin",e),i("shadowmask_pars_fragment",e)}function Nn(i,t,e,n){let s=new la(16777215,0,1100,.45);return s.position.set(t,e,n),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{near:10,far:1100}),s.shadow.bias=-1e-4,s.shadow.normalBias=1,s.shadow.radius=3,s.shadow.autoUpdate=!1,s.visible=!1,i.add(s),{tint(r,o){s.color.setRGB(...r.map(a=>a/255),pe),s.intensity=o},refresh(){s.shadow.needsUpdate=!0},set(r,o,a){s.visible=r,s.color.setRGB(...o.map(l=>l/255),pe),s.intensity=a,s.shadow.needsUpdate=!0}}}function lh(i){let t;return e=>{t??=[...new Set(i())].map(n=>[n,n.color.clone()]);for(let[n,s]of t)n.color.copy(s).multiplyScalar(e)}}var ef=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new En(n);return s.colorSpace=pe,s.anisotropy=8,s};function Fp({add:i,box:t,rod:e,mat:n}){let s=17,r=()=>(s=s*16807%2147483647)/2147483647,o=n(1776413,{roughness:.5}),a=n(13214546,{roughness:.3,metalness:.4}),l=(b,R,C,N,W,k,it)=>i(new Ne(b,R,C,28),N,W,k+C/2,it),c=(b,R,C,N,W,k=1,it=1,tt=1)=>i(new Ue(b,24,16).scale(k,it,tt),R,C,N,W),u=(b,R,C,N,[W,k],it,tt,Z)=>{let Y=[];for(let V=0;V<N;V++){let X=r()*Math.PI*2,Q=W+r()*(k-W),G=it*(.2+r()*.8),U=-Math.sin(X),B=Math.cos(X),at=et=>[b+Math.cos(X)*(1+G*et*et),R+Q*(et-.18*et*et*G/it),C+Math.sin(X)*(1+G*et*et)];for(let et=0;et<5;et++){let xt=at(et/5),pt=at((et+1)/5),_t=tt*(1-et/5),nt=tt*(1-(et+1)/5),st=[xt[0]-U*_t,xt[1],xt[2]-B*_t],L=[xt[0]+U*_t,xt[1],xt[2]+B*_t],I=[pt[0]+U*nt,pt[1],pt[2]+B*nt],O=[pt[0]-U*nt,pt[1],pt[2]-B*nt];Y.push(...st,...L,...I,...st,...I,...O)}}let q=new Be;q.setAttribute("position",new he(Y,3)),q.computeVertexNormals(),i(q,Z)},h=n(5073724,{side:Ee}),f=n(3360570,{side:Ee}),[p,d,v,m]=ai.shelf.rect,[g,_,E]=ai.shelf.trays.map(b=>b+1),y=(d+m)/2;{let b=v-11;l(6,5,12,o,b,E,y),u(b,E+11,y,70,[38,72],13,.45,h);for(let[R,C,N]of[[7,-8,74],[-10,-4,70]])e([b,E+11,y],[b+R,E+N-8,y+C],.25,n(12167288)),c(2.4,n(15128244,{roughness:1}),b+R*1.08,E+N,y+C*1.08,1,3.6,1)}{let b=p+7.5;l(3.6,3.6,9,n(10119989,{roughness:.5}),b,E,y-3),l(3.9,3.9,12,n(14674154,{transparent:!0,opacity:.35,roughness:.1,depthWrite:!1}),b,E,y-3).castShadow=!1,l(2.6,2.6,2,n(12159573),b,E+12,y-3)}t([p+5,d+3,v-5,m-3],_,_+.8,n(5600636,{roughness:1})),l(4.6,3.8,7,o,(p+v)/2,_+.8,y),u((p+v)/2,_+7.5,y,26,[6,10],5,.8,f);{let b=p+9,R=y-5;l(3.2,2.8,5,o,b,g,R),e([b,g+5,R],[b+1,g+13,R],.3,h);for(let[C,N,W]of[[0,13,0],[-3,11,1],[3.5,12,-1],[1,16,1]])c(2.3,n(14256796,{roughness:.9}),b+C,g+N,R+W,1,.7,1),c(.8,n(11026268),b+C,g+N+1,R+W)}{let b=v-9,R=y+3;l(3.6,3.6,.6,o,b,g,R),i(new fn(3.9,.3,8,40).rotateX(Math.PI/2),n(6253170,{roughness:.3}),b,g+1,R),c(5,n(3422011,{roughness:1}),b,g+4.9,R,1,.9,1)}{let{rect:[b,,R,C],top:N}=ai.vanity,W=(b+R)/2+12,k=C-5,it=new ue({roughness:.3,map:ef(256,256,(tt,Z,Y)=>{tt.fillStyle="#19181a",tt.fillRect(0,0,Z,Y);for(let q=0;q<7;q++){let V=r()*Z,X=r()*Y;tt.beginPath(),tt.moveTo(V,X);for(let Q=0;Q<6;Q++)tt.lineTo(V+=(r()-.3)*50,X+=(r()-.4)*50);tt.strokeStyle=q%3?"#b98f45":"#d8d2c8",tt.lineWidth=1.5+r()*2.5,tt.stroke()}})});l(3.4,3.4,13,it,W,N,k),l(1.4,1.4,2,a,W,N+13,k),l(.5,.5,3,a,W,N+15,k),e([W,N+18,k+1],[W,N+17.6,k-4],.6,a)}let[T,M,x]=Ea.rect,S=Ea.h,A=(T+x)/2;{let b=M+11;l(6.2,6.2,9,a,A,S,b),l(6.5,6.5,2,a,A,S+8,b);let R=S+10;t([A-3,b-3,A+3,b+3],R+.4,R+3.5,n(12618302,{roughness:.4})),t([A-3.4,b-3.4,A+3.4,b+3.4],R,R+8.5,n(15199726,{transparent:!0,opacity:.4,roughness:.1,depthWrite:!1})).castShadow=!1,l(1.6,1.6,2.5,n(13225168,{roughness:.25,metalness:.35}),A,R+8.5,b);for(let[C,N]of[[-3,-6],[2,-4],[3,1],[-2,4],[1,7]])e([A,R+3,b],[A+C,R+22,b+N],.22,n(12618318))}{let b=M+26,R=42,C=20,N=x-7,W=[[0,6],[3,9.5],[0,13],[31,13],[31,17],[R,9.5],[31,2],[31,6]],k=new Pe(W.map(q=>new Nt(...q))),it=q=>q.rotateY(-Math.PI/2),tt=n(12853279,{roughness:.5});i(it(new Ve(k,{depth:2,bevelEnabled:!1})),tt,N,S,b),t([N-2,b+3,N,b+7],S,S+7,tt),t([N-2,b+26,N,b+30],S,S+7,tt);let Z=new ue({transparent:!0,roughness:.6,depthWrite:!1,map:ef(840,400,q=>{q.textAlign="center",q.lineJoin="round",q.strokeStyle="#c4201f",q.fillStyle="#f4efe8",q.font="italic bold 170px Georgia, serif",q.lineWidth=34,q.strokeText("Santa",330,142),q.fillText("Santa",330,142),q.font="bold 84px Arial, sans-serif",q.fillText("Stop here!",350,228)})});i(it(new We(R,C)),Z,N-2.15,S+C/2,b+R/2).castShadow=!1;let Y=n(16447212,{roughness:.3});for(let[q,V]of[[5,6.7],[11,6.7],[17,6.7],[23,6.7],[29,6.7],[32.4,4.6],[35.6,7],[38.8,9.5],[35.6,12],[32.4,14.4]])c(.7,Y,N-2.3,S+V,b+q)}{let{y:b,z:R,w:C,h:N}=ai.wallArt,W=ai.room[0]+.5,k=new ue({roughness:.8,map:ef(520,560,(Z,Y,q)=>{Z.fillStyle="#27474a",Z.fillRect(0,0,Y,q),Z.fillStyle="#d9bd8e",Z.fillRect(10,10,Y-20,q-20);let V=(G,U,B,at)=>{Z.fillStyle=at;for(let et of[0,Math.PI/4])Z.save(),Z.translate(G,U),Z.rotate(et),Z.fillRect(-B,-B,2*B,2*B),Z.restore()},X=46;for(let G=36;G<Y-20;G+=X*.96)for(let U=36;U<q-20;U+=X*.97){if(G>80&&G<Y-80&&U>80&&U<q-80)continue;let B=(Math.round(G/X)+Math.round(U/X))%2;V(G,U,13,B?"#1f5a60":"#8a6a45"),V(G,U,6,"#e7d1a8")}Z.fillStyle="#e6cfa4",Z.fillRect(74,74,Y-148,q-148),Z.strokeStyle="#9c7a4d",Z.lineWidth=3,Z.strokeRect(74,74,Y-148,q-148);for(let G=130;G<q-100;G+=34)Z.beginPath(),Z.moveTo(78,G),Z.lineTo(Y-78,G),Z.globalAlpha=.35,Z.stroke(),Z.globalAlpha=1;let Q=Y/2;Z.beginPath(),Z.moveTo(Q-72,q-118),Z.lineTo(Q-72,250),Z.arc(Q,250,72,Math.PI,0),Z.lineTo(Q+72,q-118),Z.closePath(),Z.fillStyle="#b4c1c7",Z.fill(),Z.lineWidth=12,Z.strokeStyle="#2c2a28",Z.stroke(),Z.fillStyle="#6b4c2c",Z.font="bold 34px Georgia, serif",Z.textAlign="center",Z.fillText("TUNISIA",Q,q-84)})}),it=Z=>Z*C/520,tt=n(11571039);t([W,b-C/2,W+1.2,b+C/2],R-N/2,R+N/2,tt),i(new We(C,N).rotateY(Math.PI/2),k,W+1.3,R,b).castShadow=!1,t([W+1.2,b-it(115),W+3.4,b+it(115)],R+N/2-it(150),R+N/2-it(112),n(3116966,{roughness:.6}));for(let[Z,Y]of[[-1,10119740],[1,2382430]]){let q=i(new Le(.4,it(250),it(72)).translate(0,0,Z*it(36)),n(Y),W+1.6,R-it(52),b+Z*it(76));q.rotation.y=Z*1.05}}}var Rv=Array.from({length:13},(i,t)=>new ee().setHSL(t/12,1,.55)),Cv=.62,Pv=34;function Bp({root:i,mat:t,wallHeight:e,ambient:n,surfaces:s=[]}){let r=new Map,o=(U,B)=>{let at=t(U,B);return r.has(at)||r.set(at,at.clone()),r.get(at)},a=new Ce;a.userData.tap=["room","wc"],i.add(a);let l=(U,B,at=0,et=0,xt=0,pt=a)=>{let _t=new ze(U,B);return _t.position.set(at,et,xt),_t.castShadow=_t.receiveShadow=!0,pt.add(_t),_t},c=([U,B,at,et],xt,pt,_t,nt)=>l(new Le(at-U,pt-xt,et-B),_t,(U+at)/2,(xt+pt)/2,(B+et)/2,nt),u=([U,B,at,et],[xt,pt,_t,nt],st,L,I)=>{let O=new Pe([[U,-B],[at,-B],[at,-et],[U,-et]].map($=>new Nt(...$)));return O.holes.push(new On([[xt,-pt],[_t,-pt],[_t,-nt],[xt,-nt]].map($=>new Nt(...$)))),l(new Ve(O,{depth:L-st,bevelEnabled:!1}).rotateX(-Math.PI/2),I,0,st)},h=(U,B,at,et,xt)=>{let pt=new K(...U),_t=new K(...B),nt=l(new Ne(at,at,pt.distanceTo(_t),12),et,0,0,0,xt);return nt.position.copy(pt).add(_t).multiplyScalar(.5),nt.quaternion.setFromUnitVectors(new K(0,1,0),_t.sub(pt).normalize()),nt},f=o(15987180,{roughness:.25}),p=o(13225168,{roughness:.25,metalness:.35}),d=o(1776413,{roughness:.5});{let{wall:U,y:B,len:at,width:et,top:xt}=ai.toilet,pt=[],_t=at*.45;pt.push([0,-et*.46]);for(let rt=0;rt<=24;rt++){let lt=-Math.PI/2+Math.PI*rt/24;pt.push([_t+Math.cos(lt)*(at-_t),Math.sin(lt)*et/2])}pt.push([0,et*.46]);let nt=[[8,.5,.45],[14,.62,.62],[24,.82,.85],[32,.95,.97],[xt-5,.97,.98]],st=pt.length,L=[],I=[];for(let[rt,lt,Ct]of nt)for(let[z,J]of pt)L.push(U-z*lt,rt,B+J*Ct);for(let rt=0;rt<nt.length-1;rt++)for(let lt=0;lt<st;lt++){let Ct=rt*st+lt,z=rt*st+(lt+1)%st;I.push(Ct,z,Ct+st,z,z+st,Ct+st)}for(let rt=1;rt<st-1;rt++)I.push(0,rt+1,rt);let O=new Be;O.setAttribute("position",new he(L,3)),O.setIndex(I),O.computeVertexNormals(),l(O,o(15987180,{roughness:.25,side:Ee}));let $=(rt,lt,Ct)=>l(new Ve(new Pe(pt.map(([z,J])=>new Nt(U-1.5-z*rt,-(B+J*rt)))),{depth:Ct,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}).rotateX(-Math.PI/2),f,0,lt);$(.96,xt-4.4,1.2),$(.97,xt-1.6,1.4);let j=ai.flush;c([U-1,B-j.w/2,U,B+j.w/2],j.z-j.h/2,j.z+j.h/2,p),c([U-1.5,B-j.w/2+2,U-1,B+2.6],j.z-j.h/2+2,j.z+j.h/2-2,d),c([U-1.5,B+3.2,U-1,B+j.w/2-2],j.z-j.h/2+2,j.z+j.h/2-2,d)}{let{rect:[U,B,at,et],bottom:xt,top:pt}=ai.vanity,_t=(U+at)/2,nt=[U+5,B+4.5,at-5,et-10],st=o(3420984,{roughness:.3});u([U+1,B+1,at-1,et],nt,xt,pt-4,st),u([U,B,at,et],nt,pt-4,pt,f);let L=new Le(nt[2]-nt[0],11,nt[3]-nt[1]);l(L,o(15987180,{roughness:.25,side:Fn}),(nt[0]+nt[2])/2,pt-5.6,(nt[1]+nt[3])/2).castShadow=!1,l(new Ne(2.6,2.6,.8,24),p,_t,pt-10.6,(nt[1]+nt[3])/2),c([U+1,B+.8,at-1,B+1.1],pt-16.3,pt-15.7,d),h([_t-8,pt-19,B-1],[_t+8,pt-19,B-1],.6,p);for(let I of[-7,7])h([_t+I,pt-19,B-1],[_t+I,pt-19,B+1],.4,p);l(new Ne(2.2,2.4,9,20),p,_t,pt+4.5,et-5),h([_t,pt+6,et-5],[_t,pt+5,et-16],1.1,p),h([_t,pt+9.5,et-5],[_t,pt+12,et-11],.8,p)}{let{rect:[U,B,at,et],h:xt,trays:pt}=ai.shelf,_t=o(13082472,{roughness:.6}),nt=1.8;for(let st of[U,at-nt])c([st,B,st+nt,B+nt],0,xt-nt,_t),c([st,et-nt,st+nt,et],0,xt-nt,_t),c([st,B,st+nt,et],xt-nt,xt,_t);for(let st of pt){let L=[U+nt,B+1,at-nt,et-1];c(L,st,st+1,d),u(L,[L[0]+1,L[1]+1,L[2]-1,L[3]-1],st+1,st+6,d)}}let v=new Ce;v.userData.tap=["lamp","lustro_wc"],v.userData.wall=[1,ai.mirror.wall],i.add(v);let{x:m,z:g,r:_,hook:E,wall:y}=ai.mirror,T=_-2.6,M=T-.7,x=2.4,S=5,A=U=>U.rotateY(Math.PI);l(new Ne(_-.6,_-.6,x-.2,64).rotateX(Math.PI/2),d,m,g,y-x/2,v),l(A(new Ni(T,96)),o(11846087,{roughness:.12}),m,g,y-x,v);let b=new Pe().absarc(0,0,_,0,Math.PI*2);b.holes.push(new On().absarc(0,0,T,0,Math.PI*2,!0)),l(new Ve(b,{depth:S-x+.2,bevelEnabled:!1,curveSegments:64}),d,m,g,y-S,v);let R=new Ne(M,T,S-x-.3,96,1,!0).rotateX(Math.PI/2);R.setAttribute("color",new he(new Float32Array(R.attributes.position.count*3).fill(1),3)),l(R,new ln({vertexColors:!0,toneMapped:!1,side:Ee}),m,g,y-(S+x)/2+.1,v).castShadow=!1;for(let U of[-1,1])h([m,E,y-1.5],[m+U*_*.86,g+_*.5,y-1.5],.6,d,v);l(new Ne(2.4,2.4,4,24).rotateX(Math.PI/2),d,m,E,y-2,v);let C=document.createElement("canvas");C.width=C.height=256;let N=C.getContext("2d"),W=new En(C);W.colorSpace=pe;let k=new ze(A(new Ni(M,96)),new ln({map:W,transparent:!0,depthWrite:!1,toneMapped:!1}));k.position.set(m,g,y-x-.15),v.add(k);let it=(U,B,at=1)=>{let et=B?[new ee().setRGB(...B.map(I=>I/255),pe)]:Rv,xt=I=>{let O=I*(et.length-1),$=Math.min(Math.floor(O),Math.max(0,et.length-2));return et.length===1?et[0]:et[$].clone().lerp(et[$+1],O-$)},pt=R.attributes.color,_t=R.attributes.position,nt=new ee(14276562);for(let I=0;I<pt.count;I++){let O=U?xt((Math.atan2(_t.getY(I),_t.getX(I))/(2*Math.PI)+1)%1):nt;pt.setXYZ(I,O.r,O.g,O.b)}if(pt.needsUpdate=!0,k.visible=U,!U)return;N.globalCompositeOperation="source-over",N.clearRect(0,0,256,256);let st=N.createConicGradient(Math.PI,128,128);for(let I=0;I<=12;I++)st.addColorStop(I/12,`#${xt(I/12).getHexString()}`);N.fillStyle=st,N.fillRect(0,0,256,256),N.globalCompositeOperation="destination-in";let L=N.createRadialGradient(128,128,0,128,128,128);L.addColorStop(0,"rgba(0,0,0,.03)"),L.addColorStop(.55,"rgba(0,0,0,.12)"),L.addColorStop(.82,"rgba(0,0,0,.42)"),L.addColorStop(1,"rgba(0,0,0,1)"),N.fillStyle=L,N.fillRect(0,0,256,256),k.material.opacity=.35+.65*at,W.needsUpdate=!0};it(!1),Fp({add:l,box:c,rod:h,mat:o});let{x:tt,y:Z,r:Y}=ai.plafon,q=new ue({color:16052974,roughness:.4,transparent:!0,opacity:.45,emissive:0}),V=l(new Ne(Y,Y-1.5,6,48),q,tt,e-4,Z);V.castShadow=!1,l(new fn(Y,.9,10,64).rotateX(Math.PI/2),o(16052974,{roughness:.4}),tt,e-1,Z).castShadow=!1;let X=Nn(i,tt,e-12,Z),Q=lh(()=>[...r.values(),...s]);return{setLamp:it,setPlafon:(U,B,at=1)=>{X.set(U,B,Pv*(.3+.7*at)),Q(U?n.eye("wc",1/Cv-1):1),q.emissive.setRGB(...B.map(et=>et/255),pe),q.emissiveIntensity=U?.6+.6*at:0,q.opacity=U?.8:.45},refreshShadows:X.refresh}}var Aa=new K;function bi(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Aa.copy(t),Aa[n]=0,Aa.normalize();let c=.5*o/(o+a),u=1-Aa.angleTo(i)/l;return Math.sign(Aa[e])===1?u*c:a/(o+a)+c+c*(1-u)}var ts=class i extends Le{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new K,c=new K,u=new K(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,d=h.length/6,v=new K,m=.5/o;for(let g=0,_=0;g<h.length;g+=3,_+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*r,h[g+1]=u.y*Math.sign(l.y)+c.y*r,h[g+2]=u.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/d)){case 0:v.set(1,0,0),p[_+0]=bi(v,c,"z","y",r,n),p[_+1]=1-bi(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),p[_+0]=1-bi(v,c,"z","y",r,n),p[_+1]=1-bi(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),p[_+0]=1-bi(v,c,"x","z",r,t),p[_+1]=bi(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),p[_+0]=1-bi(v,c,"x","z",r,t),p[_+1]=1-bi(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),p[_+0]=1-bi(v,c,"x","y",r,t),p[_+1]=1-bi(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),p[_+0]=bi(v,c,"x","y",r,t),p[_+1]=1-bi(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Ke=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new En(n);return s.colorSpace=pe,s.anisotropy=8,s};function li({root:i,mat:t,wallHeight:e,room:n}){let s=new Map,r=[],o=(A,b)=>{let R=t(A,b);return s.has(R)||s.set(R,R.clone()),s.get(R)},a=(A,b={})=>{let R=new ue({map:A,emissiveMap:A,emissive:0,roughness:.95,...b});return r.push(R),R},l=new Ce;l.userData.tap=["room",n],i.add(l);let c=(A,b,R=0,C=0,N=0,W=l)=>{let k=new ze(A,b);return k.position.set(R,C,N),k.castShadow=k.receiveShadow=!0,W.add(k),k},u=([A,b,R,C],N,W,k,it=0,tt=l)=>c(it?new ts(R-A,W-N,C-b,4,it):new Le(R-A,W-N,C-b),k,(A+R)/2,(N+W)/2,(b+C)/2,tt),h=(A,b,R,C,N,W,k,it)=>c(new Ne(A,b,R,28),C,N,W+R/2,k,it),f=(A,b,R,C,N)=>{let W=new K(...A),k=new K(...b),it=c(new Ne(R,R,W.distanceTo(k),8),C,0,0,0,N);return it.position.copy(W).add(k).multiplyScalar(.5),it.quaternion.setFromUnitVectors(new K(0,1,0),k.sub(W).normalize()),it},p=(A,b,R,C,N,W,k,it)=>{let tt=new Ue(1,40,24),Z=tt.attributes.position,Y=V=>Math.sign(V)*Math.abs(V)**.45;for(let V=0;V<Z.count;V++){let X=Z.getX(V),Q=Z.getY(V),G=Z.getZ(V),U=Math.hypot(X,G)||1,B=Math.max(Math.abs(X),Math.abs(G))/U||1,at=X/U*U**.6/B**.8,et=G/U*U**.6/B**.8;Z.setXYZ(V,at*A/2,Y(Q)*Math.abs(Q)**.35*R/2,et*b/2),tt.attributes.uv.setXY(V,at/2+.5,et/2+.5)}tt.computeVertexNormals();let q=c(tt,C,N,W,k);return q.rotation.z=it,q},d=([A,b,R,C],N,W,k,it,tt,Z)=>{let Y=(X,Q,G)=>{let U=new X,[B,at,et,xt]=[A+Q,b+Q,R-Q,C-Q];return U.moveTo(B+G,at),U.lineTo(et-G,at),U.quadraticCurveTo(et,at,et,at+G),U.lineTo(et,xt-G),U.quadraticCurveTo(et,xt,et-G,xt),U.lineTo(B+G,xt),U.quadraticCurveTo(B,xt,B,xt-G),U.lineTo(B,at+G),U.quadraticCurveTo(B,at,B+G,at),U},q=(X,Q,G)=>c(new Ve(X,{depth:G-Q,bevelEnabled:!1,curveSegments:10}).rotateX(Math.PI/2),Z,0,G,0);q(Y(Pe,.4,tt),N,k);let V=Y(Pe,0,tt);V.holes.push(Y(On,it,Math.max(tt-it*.4,1))),q(V,N,W)},v=A=>{let b=o(12169896,{roughness:.7});for(let{n:R,at:C,span:[N,W],open:k,color:it,tile:tt,joint:Z=N}of A){let Y=tt||o(it,{roughness:.95,side:Ee}),q=k?.[3]||0,V=R==="n"||R==="s",X=R==="s"||R==="e"?1:-1,Q=e-.2,G=[[N,0]];k&&!q&&G.push([k[0],0],[k[0],k[2]??Dn],[k[1],k[2]??Dn],[k[1],0]),G.push([W,0],[W,Q],[N,Q]);let U=O=>O.map($=>new Nt(...$)),B=new Pe(U(G));q&&B.holes.push(new On(U([[k[0],q],[k[0],k[2]],[k[1],k[2]],[k[1],q]])));let at=new Si(B),{position:et,normal:xt,uv:pt}=at.attributes,_t=C+X*.4;for(let O=0;O<et.count;O++){let $=et.getX(O),j=et.getY(O);tt&&pt.setXY(O,($-Z)/tt.userData.w,j/tt.userData.h),V?(et.setXYZ(O,$,j,_t),xt.setXYZ(O,0,0,X)):(et.setXYZ(O,_t,j,$),xt.setXYZ(O,X,0,0))}let nt=[V?1:0,C],st=c(at,Y);st.castShadow=!1,st.userData.wall=nt;let L=(O,$,j,rt,lt,Ct)=>{let[z,J]=[C,C+X*j].sort((St,ct)=>St-ct),P=u(V?[O,z,$,J]:[z,O,J,$],rt,lt,Ct);P.castShadow=!1,P.userData.wall=nt};if(L(N,W,2.5,e-5,e-.3,o(15855596,{roughness:.45})),tt)continue;let I=8;for(let[O,$]of k&&!q?[[N,k[0]-I],[k[1]+I,W]]:[[N,W]])$>O&&L(O,$,1.4,.3,6,b)}},m=(A,b,R,C)=>c(new Ve(new Pe(A.map(N=>new Nt(...N))),{depth:R-b,bevelEnabled:!1}).rotateX(Math.PI/2),C,0,R,0),g=(A,b,R,C,N,W,k,it,tt=1.5)=>{let Z=A==="s"||A==="e"?1:-1,Y=A==="s"||A==="n",[q,V]=[b+Z*.5,b+Z*2].sort((G,U)=>G-U);u(Y?[R-N/2,q,R+N/2,V]:[q,R-N/2,V,R+N/2],C-W/2,C+W/2,k);let X=new We(N-2*tt,W-2*tt).rotateY({s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[A]),Q=b+Z*2.1;c(X,it,Y?R:Q,C,Y?Q:R).castShadow=!1},_=(A,b)=>{let R=new Ce;return R.userData.wall=[A,b],l.add(R),R},E=({rod:[A,b],z:R,span:[C,N],bottom:W},k,it,tt,Z)=>{let Y=_(1,k),q=k+it*9,V=R-9,X=(V-W)/3;f([A,R,q],[b,R,q],1.1,Z,Y);for(let Q of[A,b])c(new Ue(2.4,14,10),Z,Q,R,q,Y);for(let Q=0;Q<9;Q++){let G=C+3+(N-C-6)*Q/8;u([G-2.5,q-1.3,G+2.5,q+1.3],V-.5,R+1.3,tt,0,Y)}for(let Q=0;Q<3;Q++)u([C,q-.6-Q*.5,N,q+.6+Q*.5],V-(Q+1)*X+.4,V-Q*X,tt,0,Y);u([C,q-2.6,N,q+2.6],W-3,W+4,tt,1.2,Y)},y=(A,b,R)=>{u([A-3,R-11,A+3,R+11],b,b+7.6,o(15855596,{roughness:.45}),1);let C=Ke(128,40,N=>{N.fillStyle="#05070c",N.fillRect(0,0,128,40),N.fillStyle="#31b8ff",["111101101101111","010110010010111","000010000010000","111001111100111","111101111001111"].forEach((W,k)=>[...W].forEach((it,tt)=>it==="1"&&N.fillRect(16+k*20+tt%3*5,7+Math.floor(tt/3)*5,4,4))),N.fillStyle="#ff4a3d",N.fillRect(100,34,18,3)});c(new We(20,6).rotateY(Math.PI/2),new ln({map:C,toneMapped:!1}),A+3.1,b+3.8,R).castShadow=!1},T=(A,b,R,C,N=29)=>{for(let W=0;W<5;W++){let k=W*1.2566+.3,it=A+Math.cos(k)*N,tt=b+Math.sin(k)*N;f([A,12,b],[it,7.5,tt],1.8,R),c(new Ue(3,12,10),C,it,3.4,tt)}h(2.4,2.4,32,R,A,10,b)},M=()=>[...s.values(),...r],x;return{group:l,onWall:_,mat:o,textured:a,add:c,tub:d,box:u,cyl:h,rod:f,cushion:p,prism:m,picture:g,blind:E,pixelClock:y,starBase:T,paintWalls:v,materials:M,respond:(A,b,R=[])=>{x??=[...M().map(C=>[C,C.color.clone(),!0]),...R.map(C=>[C,C.color.clone(),!1])];for(let[C,N,W]of x)C.color.copy(N).multiplyScalar(A),W&&C.emissive.copy(N).multiply(b)}}}var Ei=(i,t)=>{let e=new ee(0,0,0),n=new ee;for(let{on:s,rgb:r,power:o}of i)s&&e.add(n.setRGB(...r.map(a=>a/255),pe).multiplyScalar(o*t));return e};function zp({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let{onWall:r,mat:o,textured:a,add:l,box:c,cyl:u,rod:h,cushion:f,paintWalls:p,pixelClock:d,materials:v}=li({root:i,mat:t,wallHeight:e,room:"sypialnia"}),m=23,g=()=>(m=m*16807%2147483647)/2147483647,_=o(15855596,{roughness:.45}),E=o(4396863,{roughness:.12,metalness:.15}),y=o(12896203,{roughness:.3,metalness:.4}),T=o(1513242,{roughness:.35}),[M,x,S,A]=qn.room;p(qn.walls);{let{y:V,w:X,len:Q,head:G}=qn.bed,U=V-X/2,B=V+X/2,at=S-G,et=at-Q;c([et-4,U-4,at,U],12,36,_),c([et-4,B,at,B+4],12,36,_),c([et-4,U,et,B],12,36,_),c([et+6,U+6,at-6,B-6],.3,12,T),c([et,U,at,B],20,50,o(8358540,{roughness:1}),5),c([at,U+9,S-1,B-9],12,96,E);for(let rt of[U-5,B-9])c([at-1,rt,S-.5,rt+14],.3,98,_);let xt=(rt,lt,Ct,z)=>{rt.fillStyle="#7d62a8";for(let J=0;J<6;J++)rt.save(),rt.translate(lt,Ct),rt.rotate(J*Math.PI/3),rt.beginPath(),rt.ellipse(z*.6,0,z*.55,z*.22,0,0,7),rt.fill(),rt.restore()},pt=rt=>Ke(1024,640,(lt,Ct,z)=>{let J=0;for(let[P,St,ct]of rt){lt.fillStyle=St,lt.fillRect(J*Ct,0,(P-J)*Ct+1,z);let Lt=(P-J)*Ct;if(ct)for(let Mt=0;Mt<ct;Mt++){let Ot=J*Ct+Lt*(.15+g()*.7),Bt=z*(Mt+.2+g()*.6)/ct;lt.strokeStyle=ct>6?"rgba(70,52,92,.75)":"rgba(80,50,110,.6)",lt.lineWidth=2,lt.beginPath(),lt.moveTo(Ot,Bt),lt.quadraticCurveTo(Ot+(g()-.5)*90,Bt+60,J*Ct+Lt*(.2+g()*.6),Math.min(z,Bt+130)),lt.stroke(),ct>6?xt(lt,Ot,Bt,20+g()*9):(lt.fillStyle="#d9c9ea",lt.beginPath(),lt.ellipse(Ot,Bt,9,4,g()*3,0,7),lt.fill())}J=P}lt.globalAlpha=.025;for(let P=0;P<40;P++)lt.fillStyle=g()<.5?"#000":"#fff",lt.beginPath(),lt.ellipse(g()*Ct,g()*z,30+g()*130,6+g()*16,g()*3,0,7),lt.fill();lt.globalAlpha=1}),_t="#33285c",nt="#a77fc0",I=a(pt([[.1,_t],[.32,nt,5],[.58,"#4c3a58"],[.86,"#e9e1da",9],[1,_t]])),O=at-38,$=et-3;for(let[rt,lt]of[[U-7,V-.5],[V+.5,B+7]]){let Ct=O-$,z=lt-rt,J=new ts(Ct,26,z,6,7),P=J.attributes.position;for(let St=0;St<P.count;St++){let ct=P.getX(St)/Ct,Lt=P.getZ(St)/z;J.attributes.uv.setXY(St,.5-ct,.5-Lt)}l(J,I,($+O)/2,48,(rt+lt)/2)}let j=a(Ke(128,128,rt=>{rt.fillStyle=nt,rt.fillRect(0,0,128,128),rt.fillStyle=_t,rt.fillRect(0,78,128,50)}));for(let rt of[-1,1])f(46,74,16,j,at-22,58,V+rt*45,.35)}let b=(V,X,Q,G)=>{let U=o(4864562),B=o(11545186,{roughness:.7,side:Ee});u(2.6,2,12,o(14279910,{transparent:!0,opacity:.5,roughness:.1,depthWrite:!1}),V,X,Q).castShadow=!1;let at=[V,X+2,Q];for(let et=1;et<=7;et++){let xt=[V+Math.sin(et*.9)*3-et*.7,X+2+G*et/7,Q+Math.cos(et*1.3)*3];if(h(at,xt,.3,U),at=xt,et>2)for(let pt=0;pt<5;pt++){let _t=pt*1.257+et;l(new Ue(2,10,6).scale(1,.35,.7),B,xt[0]+Math.cos(_t)*2,xt[1],xt[2]+Math.sin(_t)*2).rotation.set(.4,-_t,.3)}}};for(let[V,X]of qn.stands){let{w:Q,d:G,h:U}=qn.stand,B=S-1-G,at=V-Q/2,et=V+Q/2;c([B+1.6,at,S-1,et],2,U-2,_),c([B-.5,at-.5,S-1,et+.5],U-2,U,_),c([B,at+.4,B+1.6,et-.4],U/2+.3,U-2.4,E),c([B,at+.4,B+1.6,et-.4],2.4,U/2-.3,_);for(let nt of[U*.73,U*.28])h([B-1.6,nt,V-8],[B-1.6,nt,V+8],.6,y);let xt=S-17,pt=V-X*3;u(5,5.5,1.5,_,xt,U,pt),u(.7,.7,7,y,xt,U+1.5,pt),u(8,5.5,13,o(15327437,{roughness:.9}),xt,U+8,pt),b(S-9,U,V+X*15,34);let _t=c([S-32,V+X*8-6,S-30.6,V+X*8+6],U,U+17,X>0?o(15129796):o(3811874));if(_t.rotation.z=-.15,X<0){let nt=S-27,st=V+14;u(3.6,3.6,.6,T,nt,U,st),l(new fn(3.9,.3,8,40).rotateX(Math.PI/2),o(6253170,{roughness:.3}),nt,U+1,st),l(new Ue(5,28,18).scale(1,.9,1),o(3422011,{roughness:1}),nt,U+4.9,st)}}{let{y0:V,y1:X,d:Q,h:G}=qn.chest,U=M+1.5,B=U+Q,at=X-V,et=at*.33;c([U,V,B-1.8,X],2,G-2,_),c([U,V-.6,B+.6,X+.6],G-2,G,_);for(let[L,I]of[[V,V+et],[X-et,X]]){c([B-1.8,L+.3,B,I-.3],2.4,G-2.4,_);let O=(L+I)/2;h([B+1.8,G-13,O-9],[B+1.8,G-13,O+9],.7,y)}let xt=(G-4.8)/4;for(let L=0;L<4;L++){c([B-1.8,V+et+.3,B,X-et-.3],2.4+L*xt+.3,2.4+(L+1)*xt-.3,E);let I=2.4+(L+.72)*xt,O=(V+X)/2;h([B+1.8,I,O-10],[B+1.8,I,O+10],.7,y)}let pt=(V+X)/2,_t=U+14,{w:nt,h:st}=qn.tv;c([_t-2,pt-nt/2,_t+1.6,pt+nt/2],G+7,G+7+st,T),c([_t+1.6,pt-nt/2+1,_t+1.8,pt+nt/2-1],G+8.5,G+6+st,o(723984,{roughness:.12}));for(let L of[-1,1])h([_t,G+7,pt+L*12],[_t+15,G+.8,pt+L*30],.8,y),h([_t,G+7,pt+L*12],[_t-9,G+.8,pt+L*26],.8,y);c([B-25,pt-24,B-2,pt+24],G,G+.4,o(2828846,{roughness:1})),d(B-11,G+.4,pt)}{let V=Ke(256,512,(X,Q,G)=>{X.fillStyle="#6d4660",X.fillRect(0,0,Q,G);for(let U=0;U<9e3;U++)X.fillStyle=["rgba(150,108,134,.5)","rgba(62,34,54,.5)","rgba(112,72,98,.6)"][U%3],X.fillRect(g()*Q,g()*G,2,3)});c(qn.rug,.4,2.2,a(V,{roughness:1}),.8)}{let{rod:[V,X],z:Q,panels:G}=qn.curtains,U=r(1,x),B=x+11,at=o(15328993,{roughness:1,side:Ee});h([V,Q,B],[X,Q,B],1.2,y,U);for(let et of[V,X])l(new Ue(2.2,16,12),y,et,Q,B,U);for(let[et,xt]of G){let pt=Math.round((xt-et)/11),_t=new We(xt-et,Q+2,pt*10,1),nt=_t.attributes.position;for(let st=0;st<nt.count;st++)nt.setZ(st,Math.sin((nt.getX(st)/(xt-et)+.5)*pt*Math.PI*2)*(nt.getY(st)>0?3.6:4.8));_t.computeVertexNormals(),l(_t,at,(et+xt)/2,(Q+4)/2+1,B,U)}}{let{x:V,z:X,w:Q,h:G}=qn.picture,U=a(Ke(128,176,B=>{B.fillStyle="#e6dcd0",B.fillRect(0,0,128,176),B.fillStyle="rgba(120,80,104,.8)";for(let[at,et,xt]of[[60,60,9],[34,104,12],[98,96,9],[84,136,12]])B.beginPath(),B.ellipse(at,et,xt,xt*.55,.3,0,7),B.fill()}));c([V-Q/2,A-2,V+Q/2,A-.5],X-G/2,X+G/2,o(11041605,{roughness:.4})),l(new We(Q-3,G-3).rotateY(Math.PI),U,V,X,A-2.1).castShadow=!1;for(let[B,at]of qn.switches)c([B,A-1.6,at,A-.4],101,109,_)}let{x:R,y:C,canopy:N,pendants:W}=qn.chandelier,k=new ue({color:10984075,roughness:.5,transparent:!0,opacity:.35,depthWrite:!1}),it=[l(new Ne(N,N,3,48),k,R,e-3,C),l(new fn(N,.7,8,64).rotateX(Math.PI/2),o(10984075),R,e-3,C)];for(let V of it)V.castShadow=!1,V.raycast=()=>{};let tt=(()=>{let V=[[-11,5.5],[-5,8],[2,8],[8,6],[11,3.5]],X=7,Q=(U,B)=>{let at=(B+U%2/2)/X*Math.PI*2;return new K(Math.cos(at)*V[U][1],V[U][0],Math.sin(at)*V[U][1])},G=[];for(let U=0;U<V.length;U++)for(let B=0;B<X;B++)G.push([Q(U,B),Q(U,B+1)]),U+1<V.length&&G.push([Q(U,B),Q(U+1,B)],[Q(U,B),Q(U+1,U%2?B+1:B-1)]);return G})(),Z={},Y=new ln({colorWrite:!1,depthWrite:!1});for(let[V,X]of[["sypialnia_2",qn.chandelier.power2],["sypialnia_1",qn.chandelier.power1]]){let Q=new Ce;Q.userData.tap=["lamp",V],i.add(Q);let G=new ue({color:14203274,roughness:.4,emissive:0}),U=new ue({color:15921128,roughness:.4,emissive:0}),B=W[V];for(let[et,xt,pt]of B){let _t=R+et,nt=C+xt,st=e-pt;h([_t,e-4,nt],[_t,st+11,nt],.25,o(13617858),Q).castShadow=!1;let L=new Di(new Ne(.38,.38,1,5),G,tt.length),I=new bn;tt.forEach(([O,$],j)=>{I.position.copy(O).add($).multiplyScalar(.5),I.scale.set(1,O.distanceTo($),1),I.quaternion.setFromUnitVectors(new K(0,1,0),$.clone().sub(O).normalize()),I.updateMatrix(),L.setMatrixAt(j,I.matrix)}),L.position.set(_t,st,nt),Q.add(L),l(new Ue(12,12,8),Y,_t,st,nt,Q).castShadow=!1,l(new Ue(4.2,20,14),U,_t,st,nt,Q).castShadow=!1}let at=et=>B.reduce((xt,pt)=>xt+pt[et],0)/B.length;Z[V]={bulb:Nn(i,R+at(0),e-at(2),C+at(1)),cage:G,glow:U,power:X,on:!1}}let q=lh(()=>[...v(),s]);return{refreshShadows(){for(let V of Object.values(Z))V.bulb.refresh()},setLamp(V,X,Q,G=1){let U=Z[V];U.on=X,U.bulb.set(X,Q,U.power*(.3+.7*G)),U.glow.emissive.setRGB(...Q.map(at=>at/255),pe),U.cage.emissive.copy(U.glow.emissive),U.glow.emissiveIntensity=X?1:0,U.cage.emissiveIntensity=X?.35:0;let B=Object.values(Z).reduce((at,et)=>at+(et.on?et.power:0),0);q(B?n.eye("sypialnia",B*qn.chandelier.adapt):1)}}}var Hp=["sypialnia_2","sypialnia_1"];function es(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Be;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let d=0;d<p.count;++d)h.push(p.getX(d)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=kp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let v=0;v<o[u].length;++v)p.push(o[u][v][f]);let d=kp(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(d)}}}return l}function kp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?Qn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new si(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,p=u.count;f<p;f++)for(let d=0;d<e;d++){let v=u.getComponent(f,d);a.setComponent(f+h,d,v)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var Iv=new Float64Array(1),pE=new Int32Array(Iv.buffer);function Gp({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=41,o=()=>(r=r*16807%2147483647)/2147483647,{group:a,mat:l,textured:c,add:u,box:h,cyl:f,rod:p,cushion:d,picture:v,blind:m,starBase:g,paintWalls:_,respond:E}=li({root:i,mat:t,wallHeight:e,room:"pokoj_pn"}),[y,T,M,x]=Xe.room,S=l(15724011,{roughness:.5}),A=l(14924206,{roughness:.6}),b=l(1776672,{roughness:.55}),R=l(12172223,{roughness:.3,metalness:.4}),C=l(13608563,{roughness:.6});_(Xe.walls);{let[nt,st,L,I]=Xe.sofa,O=c(Ke(64,128,(rt,lt,Ct)=>{for(let z=0;z<Ct;z++){let J=Math.abs(Math.sin(z/Ct*Math.PI*4))**.6;rt.fillStyle=`rgb(${34+44*J},${40+48*J},${52+54*J})`,rt.fillRect(0,z,lt,1)}rt.globalAlpha=.1;for(let z=0;z<40;z++)rt.fillStyle=o()<.5?"#000":"#cfd6e6",rt.fillRect(o()*lt,o()*Ct,12,5)}),{roughness:1});O.map.wrapS=O.map.wrapT=Mn;let $=rt=>{let{position:lt,uv:Ct}=rt.geometry.attributes;for(let z=0;z<lt.count;z++)Ct.setXY(z,lt.getZ(z)/60,(lt.getX(z)-lt.getY(z))/13);return rt};$(h([nt+2,st,L,I],2,42,O,4)),$(h([nt+2,st+5,nt+17,I-5],40,74,O,5));let j=(st+I)/2;for(let rt of[-1,1])$(d(50,82,20,O,nt+27,63,j+rt*42,-1.2)),$(u(new Js(11,52,8,20).rotateZ(Math.PI/2),O,nt+52,52,j+rt*((I-st)/2-12)))}{let{rect:[nt,st,L,I],h:O}=Xe.desk;h([nt,st,L,I],O-2.5,O,b,1);for(let ct of[nt+20,L-20])h([ct-3.5,st+2,ct+3.5,I-2],.4,3.5,b),h([ct-4,st+25,ct+4,st+33],3,O-2,b);let $=nt+23,j=st+28,rt=17,lt=[];f(rt+3,rt+4,1.5,S,$,O,j),f(rt,rt-1,10,S,$,O+1.5,j);for(let ct=0;ct<14;ct++){let Lt=ct/14*Math.PI*2,Mt=(Ot,Bt)=>new K(Math.cos(Lt)*Ot,Bt,Math.sin(Lt)*Ot);lt.push(new Wn(new mi([Mt(rt-1,11),Mt(rt-1,28),Mt(rt-1,44),Mt(rt*.8,53),Mt(rt*.4,58),Mt(1,60)]),14,.22,4))}for(let ct=14;ct<46;ct+=4)lt.push(new fn(rt-1,.18,4,32).rotateX(Math.PI/2).translate(0,ct,0));u(es(lt.map(ct=>ct.toNonIndexed())),S,$,O,j),f(4,5,3,S,$,O+59,j),p([$-rt+1,O+24,j],[$+rt-1,O+24,j],.7,C);let Ct=L-38,z=st+22;f(7,7.5,1.5,S,Ct,O,z),p([Ct,O+1,z],[Ct,O+32,z],1,S),h([Ct-20,z-2.5,Ct+2,z+2.5],O+31,O+33,S,.8);let J=ct=>l(ct,{transparent:!0,opacity:.85,roughness:.25});[15186123,15116740,10476754].forEach((ct,Lt)=>h([L-25,st+4,L-4,st+32],O+Lt*9,O+Lt*9+8.4,J(ct),1));let P=93,St=T-1;h([691,St-5,701,St+5],P,P+14,l(16053490,{transparent:!0,opacity:.8})),u(new hs(8,7,4).rotateY(Math.PI/4),S,696,P+17.5,St),f(.8,.8,8,C,724,P,St);for(let ct=0;ct<4;ct++)h([715+ct*2,St-.8,733-ct*2,St+.8],P+7+ct*6,P+13+ct*6,S);h([752,St-6,772,St+6],P,P+16,l(14258096)),[8367690,14205258,13194828,15328474].forEach((ct,Lt)=>h([754+Lt*4,St-4,757+Lt*4,St+4],P+1,P+24-Lt*2,l(ct)))}{let{x:nt,y:st}=Xe.chair;g(nt,st,S,S),h([nt-22,st-22,nt+22,st+20],42,49,l(14258069,{roughness:.9}),3);let L=h([nt-20,st+20,nt+20,st+24],56,96,S,1.9);L.rotation.x=.12,h([nt-3,st+14,nt+3,st+24],42,60,S);for(let I of[-1,1])p([nt+I*21,45,st],[nt+I*26,64,st],1,S),h([nt+I*26-2.5,st-12,nt+I*26+2.5,st+10],64,66.5,S,1);u(new Ne(14,11,34,28,1,!0),l(2237223,{side:Ee}),Xe.desk.rect[2]-42,17.5,Xe.desk.rect[1]+22)}let N=(nt,st,L)=>{p([nt,st,L],[nt-3,st,L],.8,A),u(new Ue(2,14,10).scale(.6,1,1),S,nt-3.4,st,L)},W=([nt,st,L,I],O)=>{h([nt-1.5,st-1,L,I+1],O-2.5,O,A);for(let $ of[st,I-4])for(let j of[nt,L-5])h([j,$,j+5,$+4],.3,O-2.5,S)},k=l(9276298),it=(nt,st,L,I,O)=>{h([nt+.5,st,nt+1.5,L],I,O,k),h([nt,st+.4,nt+1.4,L-.4],I+.4,O-.4,S)};{let nt=Xe.wardrobe.rect,st=Xe.wardrobe.h,[L,I,O,$]=nt,j=(I+$)/2;W(nt,st),h([L+1.5,I+1,O,$-1],9,st-2.5,S),it(L+.3,I+4,j,35,st-6),it(L+.3,j,$-4,35,st-6),it(L+.3,I+4,$-4,12,32),h([L,I+4,L+1.5,$-4],32,34,A);for(let rt of[-1,1])N(L,98,j+rt*6),N(L,22,j+rt*26)}{let nt=Xe.chest.rect,st=Xe.chest.h,[L,I,O,$]=nt,j=(I+$)/2;W(nt,st),h([L+1.5,I+1,O,$-1],9,st-2.5,S);for(let[J,P]of[[I+4,j],[j,$-4]])for(let[St,ct]of[[31,55],[55,st-4]])it(L+.3,J,P,St,ct),N(L,(St+ct)/2,(J+P)/2);it(L+.3,I+4,$-4,11,28),h([L,I+4,L+1.5,$-4],28,30,A);for(let J of[-1,1])N(L,19,j+J*28);let rt=104,lt=new Pe;lt.moveTo(-rt/2,0),lt.lineTo(rt/2,0),lt.lineTo(rt/2,62),lt.bezierCurveTo(rt/2-14,74,34,62,24,72),lt.bezierCurveTo(12,84,-12,84,-24,72),lt.bezierCurveTo(-34,62,-rt/2+14,74,-rt/2,62),u(new Ve(lt,{depth:1.8,bevelEnabled:!1,curveSegments:20}).rotateY(-Math.PI/2),S,O-3,st,j).userData.keep=!0;let Ct=new Ni(1,48).scale(17,23,1).rotateY(-Math.PI/2);u(Ct,l(11450818,{roughness:.08,metalness:.35}),O-5,st+40,j);let z=[15316899,15785082,12034012,9422746,15986664,14252175];for(let J of[-1,1]){h([O-18,j+J*(rt/2)-.8,O-4,j+J*(rt/2)+.8],st,st+60,S);for(let P of[16,34,50]){u(new Ne(13,13,1.4,20,1,!1,J>0?Math.PI:-Math.PI/2,Math.PI/2),S,O-5,st+P,j+J*(rt/2-1));for(let St=0;St<2;St++){let ct=7+o()*5;f(1.5,1.6,ct,l(z[Math.floor(o()*6)],{roughness:.4}),O-8-St*3,st+P+.7,j+J*(rt/2-4-St*3))}}}for(let[J,P]of[[-34,15255245],[4,2763310],[30,15044533]])h([O-28,j+J-8,O-16,j+J+8],st,st+7,l(P),1)}{let nt=Xe.shelf.rect,st=Xe.shelf.h,[L,I,O,$]=nt;W(nt,st),h([O-1.5,I,O,$],9,st-2,S);for(let rt of[I,$-1.8])h([L,rt,O,rt+1.8],6,st-2,S);for(let rt of[30,62,84,106])h([L+1,I,O,$],rt-2,rt,S);it(L+.3,I+4,$-4,10,27);for(let rt of[-1,1])N(L,18,(I+$)/2+rt*20);h([L+5,I+5,O-4,I+36],30,52,l(2068374),2),h([L+5,I+40,O-4,$-5],30,52,l(9083445),2);for(let rt=0;rt<13;rt++){let lt=12+o()*7;h([O-22,I+6+rt*3.4,O-4,I+9+rt*3.4],62,62+lt,l([6000442,13589068,4157360,15058250,14253992][rt%5]))}[[84,15380934,12],[84,15786692,40],[106,15770938,10],[106,6268632,38],[106,13208122,56]].forEach(([rt,lt,Ct])=>h([O-28,I+Ct,O-6,I+Ct+15],rt,rt+12,l(lt),1.5));let j=new Ce;j.position.set(L+20,st,(I+$)/2),j.rotation.y=-.3,a.add(j),h([-1.5,-36,1.5,36],4,47,b,1,j),h([-7,-12,7,12],0,1,b,0,j),h([-1,-3,1,3],1,5,b,0,j),h([-1.8,-34.5,-1.5,34.5],6,45.5,l(723984,{roughness:.12}),0,j)}{let{rect:[nt,st,L,I],h:O}=Xe.trolley;for(let $ of[nt,L-2])for(let j of[st,I-2])h([$,j,$+2,j+2],.3,O,C);for(let $ of[10,38,66]){h([nt+1,st+1,L-1,I-1],$,$+1.5,S);for(let j of[st+1,I-2.4])h([nt+1,j,L-1,j+1.4],$,$+10,S);for(let j of[nt+1,L-2.4])h([j,st+1,j+1.4,I-1],$,$+10,S)}h([nt+6,st+5,L-6,I-6],11.5,26,l(14197705),1),h([nt+6,st+5,L-6,I-6],39.5,52,l(14276826),1),[[15311807,9,9],[10121144,20,12],[15326411,13,22]].forEach(([$,j,rt])=>u(new Ue(6,18,14),l($,{roughness:1}),nt+j,74,st+rt))}{let nt=c(Ke(256,420,(z,J,P)=>{z.fillStyle="#a2a4a6",z.fillRect(0,0,J,P);for(let St=0;St<700;St++)z.fillStyle=St%2?"rgba(200,202,204,.13)":"rgba(112,115,119,.12)",z.beginPath(),z.ellipse(o()*J,o()*P,6+o()*14,3+o()*6,o()*3,0,7),z.fill()}),{roughness:1});h(Xe.rug,.4,3,nt,1.2);let{x:st,ys:L,a:I,h:O}=Xe.tables,$=I/2,j=c(Ke(256,256,z=>{z.fillStyle="#d9c3a4",z.fillRect(0,0,256,256),z.strokeStyle="rgba(140,110,78,.4)",z.lineWidth=1.6;for(let J=5;J<128;J+=6)z.beginPath(),z.arc(128,128,J,0,7),z.stroke()}));L.forEach((z,J)=>{h([st-$,z-$,st+$,z+$],O-1.8,O,b),h([st-$,z-$,st+$,z+$],3,4.8,b);for(let St of[-1,1])h([st-$,z+St*($-.9)-.9,st+$,z+St*($-.9)+.9],3,O,b);let P=J?z+$:z-$;for(let St=0;St<9;St++)h([st-$+1+St*5,P-.7,st-$+4+St*5,P+.7],3.5,O-2,C);f(20,20,.7,j,st,O,z)});let rt=L[0]-2,lt=[10230847,13187688,11740238];f(3.4,2.8,15,l(14674670,{transparent:!0,opacity:.45,roughness:.1,depthWrite:!1}),st,O+.7,rt).castShadow=!1;for(let z=0;z<7;z++){let J=z?6:0,P=z*1.047,St=st+Math.cos(P)*J,ct=rt+Math.sin(P)*J,Lt=O+(z?24:27);p([st,O+3,rt],[St,Lt,ct],.3,l(5143109)),u(new Qs(4,1),l(lt[z%3],{roughness:.9,flatShading:!0}),St,Lt,ct)}let Ct=c(Ke(64,64,z=>{z.fillStyle="#f0ead9",z.fillRect(0,0,64,64);for(let J=0;J<26;J++){z.fillStyle=["#2f62b5","#c23a3a","#2f9c77"][J%3];let P=J*2.4,St=6+J;z.fillRect(29+Math.cos(P)*St,29+Math.sin(P)*St,6,6)}}));f(5.5,5.5,1.4,Ct,st,O+.7,L[1])}{let nt=c(Ke(512,128,(lt,Ct,z)=>{lt.fillStyle="#efe6e6",lt.fillRect(0,0,Ct,z);for(let J=0;J<15;J++){let P=18+J*34,St=26+J%3*36;if(lt.fillStyle=["#eba9b8","#cfe3dc","#f0d9b5"][J%3],J%3){lt.beginPath();for(let ct=0;ct<10;ct++){let Lt=ct*Math.PI/5,Mt=ct%2?4:9;lt.lineTo(P+Math.sin(Lt)*Mt,St-Math.cos(Lt)*Mt)}lt.fill()}else lt.beginPath(),lt.moveTo(P,St-12),lt.quadraticCurveTo(P+4,St+2,P+15,St+10),lt.lineTo(P-15,St+10),lt.quadraticCurveTo(P-4,St+2,P,St-12),lt.fill()}}));m(Xe.blind,T,1,nt,R);let{y:st,z:L,r:I}=Xe.clock,O=l(13214285,{roughness:.3,metalness:.5}),$=c(Ke(256,256,lt=>{for(let Ct=0;Ct<16;Ct++)lt.fillStyle=Ct%2?"#e3bcc0":"#f4efee",lt.fillRect(Ct*16,0,16,256);lt.fillStyle="#a8843a",lt.font="600 26px system-ui, sans-serif",lt.textAlign="center",lt.textBaseline="middle";for(let Ct=1;Ct<=12;Ct++)lt.fillText(Ct,128+Math.sin(Ct*Math.PI/6)*100,128-Math.cos(Ct*Math.PI/6)*100)}));u(new Ni(I-.6,48).rotateY(Math.PI/2),$,y+2.4,L,st).castShadow=!1,u(new Ne(I,I,1.8,48).rotateZ(Math.PI/2),O,y+1.4,L,st),u(new fn(I,.9,10,56).rotateY(Math.PI/2),O,y+2.4,L,st);for(let[lt,Ct]of[[4.35,8],[2.1,12.5]])p([y+3,L,st],[y+3,L+Math.cos(lt)*Ct,st-Math.sin(lt)*Ct],.35,O);let j=Xe.poster,rt=c(Ke(192,264,(lt,Ct,z)=>{lt.fillStyle="#efe3df",lt.fillRect(0,0,Ct,z),lt.fillStyle="#8d8763",lt.fillRect(16,18,Ct-32,z-36),lt.fillStyle="#241f1c";for(let J=0;J<150;J++)lt.beginPath(),lt.ellipse(22+o()*(Ct-44),24+o()*(z-48),4+o()*4,3+o()*3,o()*3,0,7),lt.fill();lt.fillStyle="#e6b6cf",lt.font="700 27px system-ui, sans-serif",lt.textAlign="center",["MORE","AMOUR","AND","BISOUS","PLEASE"].forEach((J,P)=>lt.fillText(J,Ct/2,68+P*38))}));v("w",M,j.y,j.z,j.w,j.h,l(14857908,{roughness:.6}),rt,2.5);for(let[lt,Ct]of Xe.switches)h([lt,x-1.6,Ct,x-.4],101,109,S)}let tt=new Ce;tt.userData.tap=["lamp","panele_pn"],i.add(tt);let Z=new ue({color:15329510,roughness:.5,emissive:0});for(let[nt,st]of Xe.tiles.cells){let{x:L,z:I,a:O}=Xe.tiles;h([L+nt*O+.15,x-2.4,L+(nt+1)*O-.15,x-.5],I+st*O+.15,I+(st+1)*O-.15,Z,.4,tt).castShadow=!1}h([Xe.tiles.x+1,x-2.4,Xe.tiles.x+7,x-.5],Xe.tiles.z-4,Xe.tiles.z,S);let{x:Y,y:q,r:V,top:X,bottom:Q}=Xe.lamp,G=new Ce,U=l(15132650,{roughness:.5,side:Ee,flatShading:!0}),B=l(11777209,{roughness:.5,side:Ee,flatShading:!0});{i.add(G),G.userData.tap=["room","pokoj_pn"];let nt=14,st=4,L=($,j)=>{let rt=($+j%2/2)/nt*Math.PI*2;return[Math.cos(rt)*V,Q+(X-Q)*j/st,Math.sin(rt)*V]},I=[],O=[];for(let $=0;$<st;$++)for(let j=0;j<nt;j++){let rt=$%2;I.push(...L(j,$),...L(j+rt,$+1),...L(j+1,$)),O.push(...L(j,$+1),...L(j+1,$+1),...L(j+1-rt,$))}for(let[$,j]of[[I,U],[O,B]]){let rt=new Be;rt.setAttribute("position",new he($,3)),rt.computeVertexNormals(),u(rt,j,Y,0,q,G)}f(4,4,7,S,Y,e-7.5,q,G).castShadow=!1,p([Y,X-12,q],[Y,e-5,q],.4,S,G).castShadow=!1}let at=new ue({color:16052974,roughness:.4,emissive:0}),et=Q+13;u(new Ue(4.5,20,14),at,Y,et,q,G).castShadow=!1;let xt={bulb:Nn(i,Y,et,q),on:!1,rgb:[255,255,255],power:0},pt={bulb:Nn(i,Xe.tiles.x+28,Xe.tiles.z+22,x-16),on:!1,rgb:[255,255,255],power:0},_t=(nt,st,L,I,O,$)=>{Object.assign(nt,{on:I,rgb:O,power:L*(.3+.7*$)}),nt.bulb.set(I,O,nt.power),st.emissive.setRGB(...O.map(rt=>rt/255),pe),st.emissiveIntensity=I?.4+.6*$:0;let j=[xt,pt].reduce((rt,lt)=>rt+(lt.on?lt.power:0),0);E(j?n.eye("pokoj_pn",j*Xe.lamp.adapt):1,Ei([xt,pt],.006),[s])};return{refreshShadows(){xt.bulb.refresh(),pt.bulb.refresh()},setCeiling(nt,st,L=1){_t(xt,at,Xe.lamp.power,nt,st,L)},setTiles(nt,st,L=1){_t(pt,Z,Xe.tiles.power,nt,st,L)}}}function Vp({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=77,o=()=>(r=r*16807%2147483647)/2147483647,{group:a,mat:l,textured:c,add:u,box:h,cyl:f,rod:p,prism:d,picture:v,blind:m,pixelClock:g,starBase:_,paintWalls:E,respond:y}=li({root:i,mat:t,wallHeight:e,room:"pokoj_pd"}),[T,M,x,S]=Je.room,A=l(15526630,{roughness:.5}),b=l(5592410,{roughness:.6}),R=l(3618362,{roughness:.6}),C=l(1579292,{roughness:.5}),N=l(11117723,{roughness:.35,metalness:.4}),W=l(13181995,{roughness:.8}),k=l(2377375,{roughness:.8});E(Je.walls);let it={},tt=new Kn(new Uint8Array([214,212,207,255]),1,1);tt.colorSpace=pe,tt.needsUpdate=!0;let Z=(L,I)=>(it[L]={material:c(tt,I)}).material,Y=T+.8,q=Y+Je.depth;for(let[L,[I,O]]of Je.shelves.entries()){let $=Je.corner.h,j=(I+O)/2;h([Y,I,Y+1.5,O],2,$-2,R);for(let lt of[I,O-1.8])h([Y,lt,q-1.5,lt+1.8],.3,$-2,b);h([Y,I-.4,q+.8,O+.4],$-2.5,$,b);let rt=[42,78,122,155];for(let lt of rt)h([Y,I+1,q-2,O-1],lt-2,lt,b);h([q-2,I+.4,q,O-.4],2,40,A),h([q,j-15,q+2.4,j+15],30,36,R),rt.forEach((lt,Ct)=>{let z=I+5;for(;z<O-8;){let J=L?2+o()*2:5+o()*7,P=L?16+o()*8:5+o()*13;h([Y+6,z,Y+(L?20:17+o()*9),z+J],lt,lt+P,l((L?[2303534,13059901,15328474,3112847,14197306,3495055]:[7303799,5016133,9067062,3895216,14251823,12172480])[Math.floor(o()*6)])),z+=J+(L?.3:2+o()*6),L&&o()<.07*(Ct+1)&&(z+=9)}})}let V=(L,I,O,$,j,rt,lt)=>{let Ct=(I+O)/2,z=(j-$)/rt;for(let[J,P]of[[I,Ct],[Ct,O]])for(let St=0;St<rt;St++)h([J+.3,lt,P-.3,lt+1.8],$+St*z+.35,$+(St+1)*z-.35,A,0,L)},X=(L,I,O)=>{let $=new Ce;return $.position.set(L,0,I),$.rotation.y=O,a.add($),$};{let{y0:L,y1:I,h:O}=Je.chest,$=(L+I)/2,j=(I-L)/2;h([Y,L,q-2,I],.3,O-2.5,R),h([Y,L,q+.8,I],O-2.5,O,b);let rt=X(q-2,$,Math.PI/2);V(rt,-j,j,2,O-3,3,0);for(let z of[-1,1])h([z*4-3.4,1.8,z*4+3.4,4],61,93,R,0,rt);let lt=Y+14,Ct=Je.tv;h([lt-2,$-Ct.w/2,lt+1.6,$+Ct.w/2],O+5,O+5+Ct.h,C,1),h([lt-9,$-22,lt+11,$+22],O,O+1.2,C),h([lt-1.5,$-5,lt+1,$+5],O+1,O+6,C),h([lt+1.6,$-Ct.w/2+3,lt+1.8,$+Ct.w/2-3],O+9,O+2+Ct.h,l(723984,{roughness:.1})),g(q-9,O,$+2)}{let{x:L,y:I,d:O,h:$}=Je.corner,j=T+.8,rt=M+.8,lt=j+O,Ct=[[j,rt],[L,rt],[L,rt+O],[lt,I],[j,I]];d(Ct,.3,$-2.5,R),d(Ct.map(([Ot,Bt])=>[Ot+(Ot>j?.8:0),Bt]),$-2.5,$,b);let z=lt,J=I,P=L,St=rt+O,ct=Math.hypot(P-z,St-J),Lt=X((z+P)/2,(J+St)/2,Math.atan2(J-St,P-z));V(Lt,-ct/2+.6,ct/2-.6,2,$-3,5,0);for(let Ot of[-1,1])h([Ot*4-3.4,1.8,Ot*4+3.4,4],62,93,R,0,Lt);let Mt=(Ot,Bt,Gt,F,w,ht)=>{let Et=new We(Bt,w-F,24,1),Tt=Et.attributes.position;for(let Ft=0;Ft<Tt.count;Ft++)Tt.setZ(Ft,ht(Tt.getX(Ft)+Gt));Et.computeVertexNormals();let Pt=u(Et,Z(Ot,{alphaTest:.5,roughness:.9}),Gt,(F+w)/2,0,Lt);Pt.castShadow=!1,Pt.visible=!1,it[Ot].mesh=Pt};Mt("szalik",26,-ct/2+21.5,104,194,()=>2.4),Mt("koszulka",68,20,90,194,Ot=>2.6+3*Math.max(0,Math.cos((Ot-18)/30*Math.PI/2)))}{let{rect:[L,I,O,$],h:j}=Je.desk;h([L,I,O,$],j-2.5,j,C,1);for(let Mt of[L+14,O-14])h([Mt-3.5,I+2,Mt+3.5,$-2],.4,3.5,C),h([Mt-4,I+22,Mt+4,I+30],3,j-2,C);let rt=L+76;h([rt-31,I+14,rt+31,I+17],j+5,j+38,C,.8),h([rt-30,I+17,rt+30,I+17.3],j+6.5,j+37,l(789777,{roughness:.12})),h([rt-12,I+6,rt+12,I+24],j,j+1,R),h([rt-2.5,I+12,rt+2.5,I+15],j+1,j+12,R);let lt=l(4869460,{roughness:.4,metalness:.25}),Ct=L+25,z=I+15,J=j+2.4,P=(Mt,Ot=.75)=>new ln({color:new ee().setHSL(Mt*.83,.9,.5).multiplyScalar(Ot)});h([Ct-15,z+1,Ct+15,z+23],j,J,C,.8),h([Ct-17.7,z,Ct+17.7,z+25.9],J,J+2.2,lt,.7);for(let Mt=0;Mt<15;Mt++){let Ot=Ct-16+Mt*2.15,Bt=P(Mt/14);h([Ot,z+6.2,Ot+2.1,z+16.6],J+2.2,J+2.35,Bt).castShadow=!1;for(let Gt=0;Gt<5;Gt++)h([Ot+.25,z+6.4+Gt*2.05,Ot+1.85,z+8+Gt*2.05],J+2.35,J+2.7,C);h([Ct-17+Mt*2.27,z+25.7,Ct-14.8+Mt*2.27,z+26.2],J+.3,J+1,P(Mt/14,1)).castShadow=!1}h([Ct-6,z+17.8,Ct+5,z+24.4],J+2.2,J+2.35,l(3685185,{roughness:.3}));let St=new Ce;St.position.set(Ct,J+2,z+2.4),St.rotation.x=-.32,a.add(St);for(let[Mt,Ot,Bt,Gt,F]of[[35.4,23,.8,0,lt],[34.6,20.6,.2,.45,l(1316895,{roughness:.12})]])u(new Le(Mt,Ot,Bt),F,0,12,Gt,St);h([rt-25,I+30,rt+18,I+44],j,j+2.4,l(2368810),.8);for(let Mt=0;Mt<4;Mt++)for(let Ot=0;Ot<14;Ot++)h([rt-24+Ot*2.95,I+31+Mt*3.1,rt-21.6+Ot*2.95,I+33.5+Mt*3.1],j+2.4,j+3,R);h([O-28,I+27,O-1,I+57],j,j+.4,W,0),h([O-27.2,I+27.8,O-1.8,I+56.2],j+.1,j+.6,l(2302246,{roughness:1})),u(new Ue(1,16,10).scale(3,1.8,5),R,O-14,j+1.6,I+41);let ct=L+6,Lt=I+8;p([ct,j,Lt],[ct,j+52,Lt],1,C),p([ct,j+52,Lt],[ct+6,j+78,Lt+12],1,C),p([ct+6,j+78,Lt+12],[ct+20,j+74,Lt+34],1.4,C)}{let{x:L,y:I}=Je.chair,O=l(1908001,{roughness:.4});_(L,I,C,R,32),h([L-26,I-26,L+26,I+22],42,52,O,4);for(let j of[-1,1])h([L+j*31-3.5,I-14,L+j*31+3.5,I+12],64,67,C,1.2),p([L+j*26,47,I],[L+j*31,64,I],1.6,C);let $=j=>new Pe([[-18,0],[18,0],[25,26],[25,46],[16,58],[15,78],[9,84],[-9,84],[-15,78],[-16,58],[-25,46],[-25,26]].map(([rt,lt])=>new Nt(rt*j,42+(lt-42)*j)));for(let[j,rt,lt,Ct]of[[1,5,A,1.5],[.955,8,O,0]]){let z=u(new Ve($(j),{depth:rt,bevelEnabled:!1}),lt,L,48,I+19+Ct);z.rotation.x=.16}}{let{xs:L,z:I,w:O,h:$}=Je.posters;L.forEach((j,rt)=>v("s",M,j,I,O,$,A,Z(`plakat_${rt+1}`,{roughness:.6}),.2));for(let[j,rt]of Je.switches)h([j,M+.4,rt,M+1.6],110,118,A)}{let[L,I,O,$]=Je.sofa,j=l(10397101,{roughness:1}),rt=7;for(let[Ct,z]of[[I,I+rt],[$-rt,$]])h([L,Ct,O-8,z],1,60,j,3);h([L+5,I+rt,O-4,$-rt],3,43,j,3);let lt=($-I-2*rt)/3;for(let Ct=0;Ct<3;Ct++)for(let[z,J,P]of[[43,60,0],[59,77,3]])h([O-24+P,I+rt+Ct*lt,O-5,I+rt+(Ct+1)*lt],z,J,j,4);h([O-7,I+6,O-1,$-3],3,78,j,2),h([L+3.5,I+rt+2,O-22,$-rt-1],30,45,l(3816769,{roughness:1}),2.5)}{let{y:L,z:I,w:O,h:$}=Je.graffiti;v("w",x,L,I,O,$,A,Z("obraz",{roughness:.35}),.2)}{let L=c(Ke(256,256,z=>{z.fillStyle="#1c1c1f",z.fillRect(0,0,256,256);for(let J=0;J<3e3;J++)z.fillStyle=J%2?"rgba(70,70,76,.28)":"rgba(0,0,0,.3)",z.fillRect(o()*256,o()*256,2,5)}),{roughness:1});f(Je.rug.r,Je.rug.r,2.6,L,Je.rug.x,.4,Je.rug.y);let{x:I,y:O,a:$,h:j}=Je.table,rt=$/2,lt=1.1;h([I-rt,O-rt,I+rt,O+rt],j-2.5,j,l(2303533,{roughness:.35}));for(let z of[-1,1]){for(let J of[-1,1])h([I+z*(rt-lt)-lt,O+J*(rt-lt)-lt,I+z*(rt-lt)+lt,O+J*(rt-lt)+lt],3,j-2,C);h([I-rt,O+z*(rt-lt)-lt,I+rt,O+z*(rt-lt)+lt],3,5,C),h([I+z*(rt-lt)-lt,O-rt,I+z*(rt-lt)+lt,O+rt],3,5,C)}let Ct=c(Ke(512,512,z=>{z.clearRect(0,0,512,512),z.lineWidth=4;for(let J=0;J<150;J++){let P=o()*6.283,St=P+.5+o()*1.3,ct=60+o()*185,Lt=40+o()*205;z.strokeStyle=J%3?"#cbb8a6":"#efe8df",z.beginPath(),z.moveTo(256+Math.cos(P)*ct,256+Math.sin(P)*ct),z.quadraticCurveTo(256+Math.cos((P+St)/2)*235,256+Math.sin((P+St)/2)*235,256+Math.cos(St)*Lt,256+Math.sin(St)*Lt),z.stroke()}for(let J of[40,120,190,246])z.beginPath(),z.arc(256,256,J,0,7),z.stroke()}),{alphaTest:.4,side:Ee});u(new Ni(21,48).rotateX(-Math.PI/2),Ct,I,j+.5,O).castShadow=!1,u(new Ne(11.5,9.5,32,28,1,!0),l(2237223,{side:Ee}),Je.basket.x,16.4,Je.basket.y),m(Je.blind,S,-1,l(4880299,{roughness:1}),N)}let Q=new Ce;Q.userData.tap=["lamp","pasek_pd"],i.add(Q);let G=new ue({color:15132392,roughness:.6,emissive:0});{let{x:L,y:I}=Je.strip,O=e-.4,$=u(new Le(1.6,O,2.6),G,L,O/2+.2,I,Q);$.rotation.y=Math.PI/4,$.castShadow=!1}let U=Je.lamp,B=new Ce;B.userData.tap=["room","pokoj_pd"],i.add(B);let at=new ue({color:16052714,roughness:.4,emissive:0});{let L=l(10719352,{roughness:.4,metalness:.35}),I=[];I.push(f(8,8,3.5,L,U.x,e-4,U.y,B),p([U.x,U.z+34,U.y],[U.x,e-3,U.y],.5,N,B)),I.push(f(7.5,9,13,L,U.x,U.z+20,U.y,B));for(let $=0;$<4;$++)I.push(u(new fn(8.6,.8,8,32).rotateX(Math.PI/2),L,U.x,U.z+22+$*3,U.y,B));let O=[[0,-16],[7,-14.5],[12.5,-10],[15.5,-3],[15.5,3],[12.5,10],[9.5,15],[8.5,21]].map($=>new Nt(...$));I.push(u(new ds(new fs(O).getPoints(36),40),new ue({color:15265778,transparent:!0,opacity:.28,roughness:.05,side:Ee,depthWrite:!1}),U.x,U.z,U.y,B));for(let $=0;$<26;$++){let j=()=>{let Ct=o()*6.283,z=o()*2-1,J=11*Math.sqrt(1-z*z);return[U.x+Math.cos(Ct)*J,U.z+z*11,U.y+Math.sin(Ct)*J]},rt=j(),lt=j();I.push(p(rt,rt.map((Ct,z)=>Ct+(lt[z]-Ct)*.45),.13,N,B))}I.push(u(new Ue(5,20,16),at,U.x,U.z,U.y,B));for(let $ of I)$.castShadow=!1}let et={bulb:Nn(i,U.x,U.z,U.y),on:!1,rgb:[255,255,255],power:0},xt={bulb:Nn(i,Je.strip.x-13,e/2,Je.strip.y-13),on:!1,rgb:[255,255,255],power:0},pt=(L,I,O,$,j,rt)=>{Object.assign(L,{on:$,rgb:j,power:O*(.3+.7*rt)}),L.bulb.set($,j,L.power),I.emissive.setRGB(...j.map(lt=>lt/255),pe),I.emissiveIntensity=$?.4+.6*rt:0,_t()},_t=()=>{let L=[et,xt].reduce((I,O)=>I+(O.on?O.power:0),0);y(L?n.eye("pokoj_pd",L*U.adapt):1,Ei([et,xt],.004),[s])},nt=null,st=L=>{nt?.image.height!==L?.length&&(nt?.dispose(),nt=L&&new Kn(new Uint8Array(L.length*4),1,L.length),nt&&(nt.colorSpace=pe,nt.magFilter=nt.minFilter=un),!G.emissiveMap!=!nt&&(G.needsUpdate=!0),G.emissiveMap=nt),G.color.set(L?2763308:15132392),L&&(L.forEach((I,O)=>nt.image.data.set([...I,255],O*4)),nt.needsUpdate=!0)};return{setPicture(L,I){let{material:O,mesh:$}=it[L];O.map=O.emissiveMap=I,$&&($.visible=!0)},refreshShadows(){et.bulb.refresh(),xt.bulb.refresh()},setCeiling(L,I,O=1){pt(et,at,U.power,L,I,O)},adapt:_t,setStrip(L,I,O=1){st(null),pt(xt,G,Je.strip.power,L,I,O)},setLeds(L){xt.on||pt(xt,G,Je.strip.power,!0,[255,255,255],1),st(L),G.emissive.set(16777215),G.emissiveIntensity=1;let I=[0,1,2].map($=>L.reduce((j,rt)=>j+rt[$],0)/L.length),O=Math.max(...I);xt.rgb=O?I.map($=>$*255/O):[0,0,0],xt.power=Je.strip.power*Math.min(1,O/128),xt.bulb.tint(xt.rgb,xt.power),_t()}}}function Wp({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=53,o=()=>(r=r*16807%2147483647)/2147483647,{mat:a,textured:l,add:c,tub:u,box:h,cyl:f,rod:p,paintWalls:d,respond:v}=li({root:i,mat:t,wallHeight:e,room:"lazienka"}),[m,g,_,E]=Rn.room,y=a(16118767,{roughness:.2}),T=a(15855596,{roughness:.3}),M=a(13027789,{roughness:.25,metalness:.3}),x=a(13672524,{roughness:.3,metalness:.25}),S=a(1842206,{roughness:.5}),A=a(13673062,{roughness:.6}),b=({base:V,joint:X,vein:Q,waves:G})=>{let U=l(Ke(1080,1620,(B,at,et)=>{let xt=at/2,pt=et/9;for(let _t=0;_t<2;_t++)for(let nt=0;nt<9;nt++){let st=_t*xt,L=nt*pt;B.save(),B.beginPath(),B.rect(st,L,xt,pt),B.clip(),B.fillStyle=V,B.fillRect(st,L,xt,pt);for(let I=0;I<10;I++){B.save(),B.translate(st+o()*xt,L+o()*pt),B.scale(xt*(.1+o()*.2),pt*(.2+o()*.4));let O=B.createRadialGradient(0,0,0,0,0,1),$=o()<.5?"60,50,46":"255,250,244";O.addColorStop(0,`rgba(${$},.05)`),O.addColorStop(1,`rgba(${$},0)`),B.fillStyle=O,B.fillRect(-1,-1,2,2),B.restore()}for(let I=0;I<Q.n;I++){let O=st+o()*xt,$=L+o()*pt;B.strokeStyle=I%5?Q.color:Q.warm,B.lineWidth=.8+o()*1.6,B.beginPath(),B.moveTo(O,$);for(let j=0;j<7;j++)O+=8+o()*22,$+=o()*44-20,B.lineTo(O,$);B.stroke()}if(G)for(let I=0;I<8;I++){let O=st+o()*xt,$=L+pt*(.3+o()*.6);B.strokeStyle="rgba(120,112,106,.2)",B.lineWidth=4,B.beginPath(),B.moveTo(O-34,$+34),B.lineTo(O,$),B.lineTo(O+34,$+34),B.stroke()}B.restore()}B.fillStyle=X;for(let _t=0;_t<=9;_t++)B.fillRect(0,_t*pt-1.5,at,3);for(let _t=0;_t<=2;_t++)B.fillRect(_t*xt-1.5,0,3,et)}),{roughness:.35,side:Ee});return U.map.wrapS=U.map.wrapT=Mn,U.userData={w:180,h:270},U},R={base:"#dedad5",joint:"#8d857d",vein:{n:2,color:"rgba(255,255,255,.5)",warm:"rgba(170,160,150,.35)"}},C=b(R),N=b({...R,waves:!0}),W=b({base:"#635957",joint:"#3d3634",vein:{n:7,color:"rgba(214,206,202,.42)",warm:"rgba(196,142,104,.55)"}});d(Rn.walls.map(V=>({...V,tile:V.dark?W:V.n==="w"?N:C})));let k=a(9069895,{roughness:.25}),it=Rn.band;for(let{n:V,at:X,span:[Q,G],open:U}of Rn.walls)for(let[B,at]of U&&!U[3]?[[Q,U[0]-6],[U[1]+6,G]]:[[Q,G]]){let et=V==="s"||V==="e"?[X+.3,X+.9]:[X-.9,X-.3];h(V==="s"||V==="n"?[B,et[0],at,et[1]]:[et[0],B,et[1],at],it,it+2,k).castShadow=!1}let tt=(V,X,Q)=>{let G=h(V,X,Q,C),{position:U,uv:B,normal:at}=G.geometry.attributes;for(let et=0;et<U.count;et++)B.setXY(et,((Math.abs(at.getX(et))>.5?U.getZ(et):U.getX(et))+30)/180,(Math.abs(at.getY(et))>.5?U.getZ(et)+14:U.getY(et)+(Q-X)/2)/270);return G};{let{rect:[V,X,Q,G],h:U}=Rn.bath,B=[V,X,Q,G];tt([V,G-3,_-.5,G-.8],.3,U-3.4),tt([Q,X,_-.5,G-3],.3,U-2),u(B,6,U,17,6,9,y),f(3,3,.8,M,Q-34,17,(X+G)/2);let at=c(new Ne(3.4,3.4,1,24).rotateZ(Math.PI/2),M,V+6.4,U-11,(X+G)/2);at.castShadow=!1;let{x:et,shower:xt,z:pt}=Rn.mixer;h([et-14,g+3,et+14,g+8],pt-2.5,pt+2.5,x,.8);for(let nt of[-1,1])h([et+nt*9-3,g+.5,et+nt*9+3,g+4],pt-3,pt+3,x);h([et-2,g+7,et+2,g+19],pt-4.6,pt-2.6,x),h([xt-2,g+.5,xt+2,g+5],pt+4,pt+9,x),p([xt,pt-2,g+6],[xt,pt+20,g+9],1.1,x),h([xt-3,g+7,xt+3,g+11],pt+18,pt+27,x,1);let _t=[[xt,pt-2,g+6],[xt-3,pt-26,g+14],[xt+2,U-34,g+26],[xt+15,U-33,g+28],[et-4,pt-28,g+13],[et-3,pt-3,g+6]];c(new Wn(new mi(_t.map(nt=>new K(...nt))),48,.7,8),x)}{let{rect:[V,X,Q,G],bottom:U,top:B}=Rn.vanity,at=(X+G)/2,et=l(Ke(256,256,st=>{st.fillStyle="#8f8a84",st.fillRect(0,0,256,256);for(let L=0;L<400;L++)st.fillStyle=L%2?"rgba(200,195,188,.12)":"rgba(70,64,58,.12)",st.beginPath(),st.ellipse(o()*256,o()*256,3+o()*16,2+o()*9,o()*3,0,7),st.fill()}),{roughness:.7});h([V+2,X,Q,G],U,B-3,et),h([V-.5,X-.5,Q,G+.5],B-3,B,et);let xt=(U+B-3)/2;for(let[st,L]of[[U,xt-.4],[xt+.4,B-3.4]]){h([V,X+.3,V+2,G-.3],st,L,T);let I=L-7;p([V-3,I,at-13],[V-3,I,at+13],.7,M);for(let O of[-12,12])h([V-3,at+O-1,V,at+O+1],I-.7,I+.7,M)}u([V+4,at-25,V+38,at+25],B,B+14,B+3,1.6,9,y),f(3,3,1,M,V+22,B+3,at),h([Q-7,at-2.2,Q-2.6,at+2.2],B,B+29,x,.4),h([Q-20,at-2,Q-3,at+2],B+21,B+23.4,x,.4),h([Q-9,at-2,Q-3,at+2],B+29.6,B+31,x,.4);let pt=G-9,_t=Q-14;f(4,4,12,a(12163682,{roughness:.2,transparent:!0,opacity:.85}),_t,B,pt),f(1.4,2.2,3,x,_t,B+12,pt),p([_t,B+14,pt],[_t,B+19,pt],.6,x),p([_t,B+19,pt],[_t-6,B+19,pt],.6,x);let nt=Rn.mirror;h([_-3,nt.y-nt.w/2,_-.5,nt.y+nt.w/2],nt.z-nt.h/2,nt.z+nt.h/2,M),h([_-3.3,nt.y-nt.w/2+.4,_-3,nt.y+nt.w/2-.4],nt.z-nt.h/2+.4,nt.z+nt.h/2-.4,a(11977416,{roughness:.08}));for(let[st,L]of Rn.switches)h([_-1.6,st,_-.4,L],101,109,T)}{let{rect:[V,X,Q,G],h:U}=Rn.cistern,{y:B,len:at,width:et,top:xt}=Rn.toilet;tt([V,X,Q,G],.3,U);for(let I of[X,G])h([Q-.5,I-.5,Q+.4,I+.5],.3,U,k);h([Q-.5,X,Q+.4,G],U-.6,U+.3,k),h([Q,B-12,Q+1,B+12],85,101,T,.4),h([Q+1,B-8,Q+1.4,B+4],91,95,y),h([Q+1,B+4.6,Q+1.4,B+8.6],91,95,y);let pt=at*.42,_t=I=>{let O=new Pe;return O.moveTo(0,-et*.46*I),O.lineTo(pt*I,-et/2*I),O.absellipse(pt*I,0,(at-pt)*I,et/2*I,-Math.PI/2,Math.PI/2),O.lineTo(0,et*.46*I),O.closePath(),O},nt=(I,O,$,j)=>c(new Ve(_t(I),{depth:$-O,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2),j,Q+.6,$,B);for(let I=0;I<10;I++){let O=I/9;nt(.55+.43*Math.sin(O*Math.PI/2),9+O*27,12.2+O*27,y)}nt(1,xt-3.4,xt-1.8,T),nt(1.01,xt-1.4,xt+.6,T),f(5.5,5.5,7,a(11022922,{roughness:.3}),V+11,U+.3,B+4),f(5.8,5.8,1.2,x,V+11,U+7.3,B+4);let{x:st,y:L}=Rn.paper;p([st,1,L],[st,66,L],.5,x),c(new fn(8,.5,8,28).rotateX(Math.PI/2),x,st,1.4,L),c(new fn(6.6,.4,8,28).rotateX(Math.PI/2),x,st,32,L),f(5.4,5.4,10,T,st,2,L),c(new Ne(5.4,5.4,10,28).rotateX(Math.PI/2),T,st+4,56,L)}{let{rect:[V,X,Q,G],h:U}=Rn.rack;for(let L of[V,Q-2.4])for(let I of[X,G-2.4])h([L,I,L+2.4,I+2.4],.3,U,A);for(let L of[14,46,U-2]){for(let I of[X+.4,G-2])h([V,I,Q,I+1.6],L-2.6,L,A);for(let I=0;I<6;I++)h([V+1+I*5.2,X,V+4.4+I*5.2,G],L,L+1.4,A)}h([V+4,X+5,Q-4,G-5],15.4,34,T,1);let B=(V+Q)/2,at=(X+G)/2,et=[];f(6.5,5,11,S,B,U-.6,at);for(let L=0;L<70;L++){let I=o()*6.283,O=5+o()*17,$=30+o()*26,j=(rt,lt)=>new K(Math.max(m+2-B,Math.cos(I)*O*rt),lt*$,Math.sin(I)*O*rt);et.push(new Wn(new mi([j(.12,0),j(.3,.55),j(1,1-O/90)]),6,.32,4))}c(es(et),a(5929541,{roughness:.9}),B,U+9,at);let[xt,pt,_t,nt]=Rn.rug,st=a(1918807,{roughness:1});h(Rn.rug,.4,1.8,st,.5);for(let L=pt+2.6;L<nt-1;L+=4.2)h([xt+1,L-1.7,_t-1,L+1.7],1,3,st,.95)}{let{rect:[V,X,Q,G],h:U,glass:B,column:at}=Rn.shower;u([V,X,Q,G],.3,U,2.4,4,3,y),f(5,5,.6,M,V+45,2.4,X+45);let et=a(12572378,{transparent:!0,opacity:.2,roughness:.05,depthWrite:!1});for(let nt of[[Q-2.4,X+2,Q-1.8,G-2],[V+2,X+1.8,Q-2,X+2.4]])h(nt,U+1,B,et).castShadow=!1;for(let[nt,st]of[[Q-2,G-2],[V+1.4,X+2],[Q-2,X+2]])h([nt-1.3,st-1.3,nt+1.3,st+1.3],U,B,M);let xt=(V+Q)/2,pt=(X+G)/2;h([xt-.5,X+1.5,xt+.5,X+2.7],U+1,B,M),h([Q-2.7,pt-.5,Q-1.5,pt+.5],U+1,B,M);for(let nt of[0,1])h(nt?[Q-3,X+1,Q-1,G]:[V,X+1,Q-1,X+3],U,U+1.6,M);c(new Ue(1.8,16,12),M,Q-.6,105,X+14),c(new Ue(1.8,16,12),M,Q-14,105,X+.4);let _t=E-6;p([at,100,_t],[at,212,_t],1.1,M),h([at-14,_t-2.2,at+14,_t+2.2],98,102.4,M,1.6);for(let nt of[-8,8])p([at+nt,100,_t],[at+nt,100,E-.5],1.6,M);c(new Wn(new mi([[at,211,_t],[at,219,_t-5],[at,220,_t-22],[at,217,_t-33],[at,207,_t-36]].map(nt=>new K(...nt))),24,1.1,10),M),f(12,12.5,1.4,M,at,205,_t-36),p([at,190,_t],[at,190,E-.5],1,M),p([at-2,124,_t-3],[at+3,130,_t-12],1.2,M),c(new Ne(5,4.4,2,24).rotateX(1),M,at+3,129,_t-14)}{let X=m-4,Q=a(5583420,{roughness:.7}),G=a(5008198,{roughness:.8});f(5.5,4.6,10,S,X,163,366);for(let U=0;U<6;U++){let B=U*1.05,at=7+U%3*3;c(new Ue(1,14,10).scale(6.5,.7,3.6),U%2?Q:G,X+Math.cos(B)*4,177+at,366+Math.sin(B)*at).rotation.set(0,-B,.6),p([X,172,366],[X+Math.cos(B)*3,176+at,366+Math.sin(B)*(at-2)],.35,G)}f(5.2,5.2,11,T,X,163,342);for(let U=0;U<9;U++)c(new Qs(2.4,1),U%3?y:G,X+Math.cos(U*2.4)*3.6,163+12.5+U%2*1.5,342+Math.sin(U*2.4)*3.6);for(let U of[323,402]){f(3.8,3.4,6,T,X,163,U);for(let B=0;B<9;B++)p([X,168,U],[X+Math.cos(B*.7)*2.6,176+B%3*2,U+Math.sin(B*.7)*2.6],.5,B%3?a(9404334):G)}}let Z=new ue({color:16118508,roughness:.4,emissive:0});for(let[V,X]of Rn.pendants){let Q=[],G=[[4,0],[11,-17],[7.5,-25]];for(let at=0;at<12;at++){let et=at/12*6.283,xt=([pt,_t])=>new K(Math.cos(et)*pt,_t,Math.sin(et)*pt);for(let pt=0;pt<2;pt++)Q.push(new Wn(new us(xt(G[pt]),xt(G[pt+1])),1,.35,5))}for(let[at,et]of[G[0],G[2]])Q.push(new fn(at,.45,6,32).rotateX(Math.PI/2).translate(0,et,0));let U=216,B=[c(es(Q),x,V,U,X),f(3,3,9,x,V,U-8,X),p([V,U,X],[V,e-4,X],.5,S),f(6,6,3,S,V,e-4.5,X),c(new Ue(4,20,16),Z,V,U-14,X)];for(let at of B)at.castShadow=!1}let Y=Rn.lamp,q=Nn(i,Y.x,Y.z,Y.y);return{refreshShadows:q.refresh,setCeiling(V,X,Q=1){let G=Y.power*(.3+.7*Q);q.set(V,X,G),Z.emissive.setRGB(...X.map(U=>U/255),pe),Z.emissiveIntensity=V?.4+.6*Q:0,v(V?n.eye("lazienka",G*Y.adapt):1,Ei([{on:V,rgb:X,power:G}],.005),[s])}}}function Xp({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=87,o=()=>(r=r*16807%2147483647)/2147483647,{mat:a,textured:l,add:c,box:u,cyl:h,rod:f,paintWalls:p,respond:d}=li({root:i,mat:t,wallHeight:e,room:"wiatrolap"}),[v,,m,g]=ti.room,_=a(3421755,{roughness:.6}),E=a(14931656,{roughness:.85}),y=a(13870438,{roughness:.6}),T=a(1710620,{roughness:.6});p(ti.walls);{let{rect:[A,b,R,C],h:N,split:W}=ti.cabinet,{y1:k,h:it,panel:tt,rail:[Z,Y]}=ti.bench;u([A,b,R-2,C-3],.3,N-2,_);for(let V of[.3,W,N-2.2])u([A,b-.4,R+.4,C-2.4],V,V+2.2,y);u([R-2,b+.4,R,C-3],W+2.6,N-2.6,_),u([R-2,b+.4,R,C-3],2.8,W-.4,_),u([R,b+9,R+.4,C-11],16,W-19,a(11124939,{roughness:.08}));for(let[V,X]of[[it,80],[80,114],[114,146],[146,W],[W,N]])u([A+.5,C-3.4,R-.8,C],V+.2,X-.2,E,1.5);let q=(C+k)/2;u([A,C,R-2,k],.3,it-6,_),u([A,C,R,k+.4],it-6,it-4.4,y),u([A,C,R,k+.4],.3,1.8,y);for(let[V,X]of[[C,q],[q,k]]){u([R-2,V+.3,R,X-.3],2.2,it-6.4,_),u([A,V+.15,R+.4,X-.15],it-4.4,it,E,1.6);for(let[Q,G]of[[it,86],[86,124],[124,Z],[Y,tt]])u([A,V+.15,A+4,X-.15],Q+.2,G-.2,E,1.7)}u([A,C,A+3,k],Z,Y,y).userData.keep=!0;for(let V=0;V<6;V++){let X=C+9+V*(k-C-18)/5,Q=A+3;u([Q,X-.8,Q+.6,X+.8],Z+4,Y-3,T),f([Q,Y-4,X],[Q+4.5,Y-1,X],.5,T),f([Q,Z+6,X],[Q+3.5,Z+7.5,X],.5,T),c(new Ue(.9,10,8),T,Q+4.5,Y-1,X)}}{let{x:A,y:b}=ti.vase,R=[],C=[14865076,12160872];c(new ds([[0,0],[6.5,0],[8,8],[7.4,20],[5.6,31],[6.2,34]].map(W=>new Nt(...W)),8),a(15855595,{roughness:.4,flatShading:!0,side:Ee}),A,.3,b);let N=[[],[]];for(let W=0;W<11;W++){let k=W*2.4,it=5+W%4*2.6,tt=92-W%5*7,Z=new K(Math.max(-11,Math.cos(k)*it),tt,Math.sin(k)*it),Y=new K(0,28,0);R.push(new Wn(new us(Y,Z),1,.3,5));for(let q=0;q<26;q++){let V=.52+.5*q/26,X=Y.clone().lerp(Z,V),Q=q*2.4,G=4.6*Math.sin(Math.PI*Math.min(1,(V-.46)/.62))+.8;N[W%3?0:1].push(new Wn(new us(X,X.clone().add(new K(Math.cos(Q)*G,7,Math.sin(Q)*G))),1,.55,4))}}c(es(R),a(13085548),A,0,b),N.forEach((W,k)=>c(es(W),a(C[k],{roughness:1}),A,0,b))}{let A=l(Ke(512,280,(k,it,tt)=>{k.fillStyle="#b9a67a",k.fillRect(0,0,it,tt),k.strokeStyle="#ddd2ba",k.lineCap="round";for(let Z=0;Z<26;Z++){k.save(),k.translate(Z%7*82+Math.floor(Z/7)%2*40,Math.floor(Z/7)*82+30),k.rotate(o()*6.283),k.lineWidth=4,k.beginPath(),k.moveTo(-46,0),k.quadraticCurveTo(0,-8,46,0),k.stroke(),k.lineWidth=6;for(let Y=-4;Y<5;Y++)for(let q of[-1,1]){let V=26-Math.abs(Y)*3.4;k.beginPath(),k.moveTo(Y*10,-3),k.lineTo(Y*10+12,q*V-3),k.stroke()}k.restore()}}),{roughness:1}),b=([k,it,tt,Z],Y,q)=>{let V=c(new We(tt-k,Z-it).rotateX(-Math.PI/2),q,(k+tt)/2,Y,(it+Z)/2);V.castShadow=!1};u(ti.mats.leaves,.4,1.2,a(12166778,{roughness:1})),b(ti.mats.leaves,1.3,A),u(ti.mats.entrance,.4,1.2,a(2105636,{roughness:1}));let[R,C,N,W]=ti.mats.entrance;u([R+3,C+3,N-3,W-3],1,1.6,a(2895153,{roughness:1}))}for(let[A,[b,R]]of ti.charms.entries())f([b,R+6,g-1.4],[b,R+22,g-1.4],.3,a(A?3108755:12169892)),c(new Ne(6,6,1.4,A?9:28).rotateX(Math.PI/2),A?a(4166589,{roughness:.3}):a(14011318,{roughness:.3}),b,R,g-1.4),c(new Ne(3.6,3.6,.6,28).rotateX(Math.PI/2),A?a(10474214,{roughness:.3}):a(10850146),b,R,g-2.3);u([ti.switches[0],g-1.6,ti.switches[1],g-.4],101,109,T),u([675,g-1.6,683,g-.4],26,34,T);{let{y0:A,y1:b,z:R}=ti.keys;u([m-1.6,A,m-.4,b],R,R+3,T);for(let C=A+3;C<b;C+=5)f([m-1.4,R,C],[m-3.4,R-2,C],.4,T)}let M=ti.plafon,x=new ue({color:16052974,roughness:.4,transparent:!0,opacity:.4,emissive:0});h(M.r,M.r-2,6,x,M.x,e-7,M.y).castShadow=!1,c(new fn(M.r,.9,10,64).rotateX(Math.PI/2),a(16052974,{roughness:.4}),M.x,e-1,M.y).castShadow=!1;let S=Nn(i,M.x,e-12,M.y);return{refreshShadows:S.refresh,setCeiling(A,b,R=1){let C=M.power*(.3+.7*R);S.set(A,b,C),x.emissive.setRGB(...b.map(N=>N/255),pe),x.emissiveIntensity=A?.5+.5*R:0,x.opacity=A?.75:.4,d(A?n.eye("wiatrolap",C*M.adapt):1,Ei([{on:A,rgb:b,power:C}],.005),[s])}}}function qp({root:i,mat:t,wallHeight:e,floor:n,ambient:s}){let{mat:r,add:o,box:a,cyl:l,rod:c,paintWalls:u,respond:h}=li({root:i,mat:t,wallHeight:e,room:"garderoba"}),f=r(15328993,{roughness:.85}),p=r(4396863,{roughness:.12,metalness:.15}),d=r(12172480,{roughness:.3,metalness:.4}),v=r(13617859,{roughness:.8});u(wa.walls);{let{rect:[E,y,T,M],h:x}=wa.facing,S=(y+M)/2;a([E,y,T-6,M],.3,7,v),a([E,y,T-2,M],7,x,f),a([T-1.8,y+.2,T,S-.2],7.4,x-.2,f),a([T-1.8,S+.2,T-.4,M-.2],7.4,x-.2,d),a([T-.4,S+.5,T,M-.5],7.8,x-.6,r(11124939,{roughness:.08})),a([T+1.6,S-5,T+2.8,S-3.6],78,146,d);for(let A of[82,142])c([T,A,S-4.3],[T+2,A,S-4.3],.5,d)}{let{rect:[E,y,T,M],h:x}=wa.left,S=(E+T)/2;a([E,y+6,T,M],.3,7,v),a([E,y+2,T,M],7,x,f);for(let[A,b]of[[E,E+1.8],[T-1.8,T]])a([A,y,b,y+2],7,x,f);for(let[A,b]of[[E+2,S-.2],[S+.2,T-2]])a([A,y+.2,b,y+2],7.4,x-.2,p)}let m=wa.lamp,g=new ue({color:16184302,roughness:.4,emissive:0,side:Ee});l(5,5,3,f,m.x,e-4,m.y).castShadow=!1,c([m.x,m.z+24,m.y],[m.x,e-4,m.y],.3,d).castShadow=!1,o(new ds([[2.2,24],[3.6,23],[6.4,16],[8.4,8],[9,2],[8.4,0]].map(E=>new Nt(...E)),40),g,m.x,m.z,m.y).castShadow=!1;let _=Nn(i,m.x,m.z+2,m.y);return{refreshShadows:_.refresh,setCeiling(E,y,T=1){let M=m.power*(.3+.7*T);_.set(E,y,M),g.emissive.setRGB(...y.map(x=>x/255),pe),g.emissiveIntensity=E?.5+.5*T:0,h(E?s.eye("garderoba",M*m.adapt):1,Ei([{on:E,rgb:y,power:M}],.005),[n])}}}var Lv=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);function Dv(i,t,e,n,s){return Array.from({length:t},(r,o)=>{let a=e+(n-e)*(o+.5)/t,l=[0,0,0];for(let u=0;u<i.length;u++){let h=Math.exp(-((((u+.5)/i.length-a)/s)**2));for(let f=0;f<3;f++)l[f]+=h*Lv(i[u][f])}let c=1/(s*Math.sqrt(Math.PI)*i.length);return l.map(u=>Math.min(1,u*c))})}var nf=48;function ch(i,t,{from:e=0,to:n=1,spread:s=.09,tint:r=16777215,strength:o=1}){let a=new Kn(new Uint8Array(nf*4),1,nf),l=64,c=new Uint8Array(l*4);for(let f=0;f<l;f++)c.fill(255*Math.min(1,t((f+.5)/l)),f*4,f*4+4);let u=new Kn(c,l,1);for(let f of[a,u])f.magFilter=f.minFilter=un,f.needsUpdate=!0;let h=new ze(i,new ln({map:a,alphaMap:u,transparent:!0,blending:ps,depthWrite:!1,toneMapped:!1,side:Ee,color:new ee(r).multiplyScalar(o)}));return h.visible=!1,h.raycast=()=>{},{mesh:h,show(f){h.visible=!!f,f&&(Dv(f,nf,e,n,s).forEach((p,d)=>a.image.data.set([...p.map(v=>v*255),255],d*4)),a.needsUpdate=!0)}}}var Nv=[[/netflix/i,"NETFLIX",["#4a0508","#070303"],"#e50914"],[/prime ?video|amazonvideo|avod/i,"prime video",["#1a98ff","#04244a"],"#ffffff"],[/spotify/i,"Spotify",["#1ed760","#06270f"],"#ffffff"],[/youtube/i,"YouTube",["#ff2a2a","#3a0505"],"#ffffff"],[/disney/i,"Disney+",["#0f58c8","#050c2e"],"#ffffff"],[/hbo|wbd|\bmax\b/i,"HBO Max",["#5a2be0","#0b0620"],"#ffffff"],[/skyshowtime/i,"SkyShowtime",["#7a2fd0","#12062a"],"#ffffff"],[/canal/i,"CANAL+",["#3a3a3e","#060607"],"#ffffff"],[/redlabs|tvn|^player$/i,"Player",["#ff7a1a","#3a1002"],"#ffffff"],[/polsat/i,"Polsat Box Go",["#ffb020","#5a1c00"],"#ffffff"],[/tvp/i,"TVP VOD",["#d3203a","#2a0610"],"#ffffff"],[/apple/i,"Apple TV+",["#4b4b52","#0a0a0c"],"#ffffff"],[/playtv|^tv$|watch tv/i,"TV",["#2f8fd8","#0a2f1c"],"#ffffff"],[/hdmi/i,"",["#3c4c66","#0c1018"],"#ffffff"]];function Uv(i){let t=String(i||"").trim(),[,e,n,s]=Nv.find(([r])=>r.test(t))??[0,"",["#3b5f8a","#0c1424"],"#ffffff"];return{text:e||t.slice(0,18)||"TV",colors:n,ink:s}}function Yp(i){if(!i||["off","standby","unavailable","unknown"].includes(i.state))return null;let t=i.attributes||{};return t.app_name||t.source||t.app_id||"TV"}function Zp(i){let{text:t,colors:e,ink:n}=Uv(i),s=document.createElement("canvas");s.width=768,s.height=432;let r=s.getContext("2d"),o=r.createLinearGradient(0,0,500,432);o.addColorStop(0,e[0]),o.addColorStop(1,e[1]),r.fillStyle=o,r.fillRect(0,0,768,432);let a=r.createRadialGradient(170,40,0,170,40,460);a.addColorStop(0,"rgba(255,255,255,.22)"),a.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=a,r.fillRect(0,0,768,432);let l=150;do r.font=`800 ${l-=6}px system-ui, sans-serif`;while(r.measureText(t).width>620);return r.fillStyle=n,r.textAlign="center",r.textBaseline="middle",r.fillText(t,384,216),s}var $p=i=>{let t=[0,1,2].map(n=>i.reduce((s,r)=>s+r[n],0)/i.length),e=Math.max(...t);return{rgb:e?t.map(n=>n*255/e):[0,0,0],level:Math.min(1,e/128)}};function jp({root:i,mat:t,wallHeight:e,ambient:n,floors:s}){let r=51,o=()=>(r=r*16807%2147483647)/2147483647,{group:a,onWall:l,mat:c,textured:u,add:h,box:f,cyl:p,rod:d,prism:v,paintWalls:m,respond:g}=li({root:i,mat:t,wallHeight:e,room:"salon"}),[_,E,y]=pn.room,T=c(15789802,{roughness:.3}),M=c(15525852,{roughness:.5}),x=c(1381914,{roughness:.45}),S=c(12172480,{roughness:.25,metalness:.45}),A=c(4934736,{roughness:1}),b=new ue({color:12574940,transparent:!0,opacity:.3,roughness:.05,depthWrite:!1}),R=(z,J,P=i)=>{let St=new Ce;return St.userData.tap=[z,J],P.add(St),St};m(pn.walls);let C=pn.cabinet,N=_+.8+C.d;{let z=_+.8;f([z,C.y0,N-2,C.y1],C.z0,C.h-1.8,T),f([z,C.y0,N,C.y1],C.h-1.8,C.h,T);let J=[[C.y1,C.y1],...[...C.splits].reverse(),[C.y0,C.y0]];for(let P=0;P<3;P++){let[[St,ct],[Lt,Mt]]=[J[P],J[P+1]],Ot=.35,Bt=C.z0,Gt=C.h-2.1,F=new Pe([[-(St-Ot),Gt],[-(ct-Ot),Bt],[-(Mt+Ot),Bt],[-(Lt+Ot),Gt]].map(w=>new Nt(...w)));h(new Ve(F,{depth:1.8,bevelEnabled:!1}).rotateY(Math.PI/2),T,N-1.9,0,0)}for(let P of[z+4,N-6])for(let St of[C.y0+5,(C.y0+C.y1)/2,C.y1-5])f([P-1.2,St-1.2,P+1.2,St+1.2],.3,C.z0,S);f([z+6,pn.tv.y-42,z+15,pn.tv.y+42],C.h,C.h+6,x,1);for(let P of pn.speakers)f(P,.3,41,x,.8)}let W=l(0,_);W.userData.tap=["tv","salon"];let k=pn.tv,it={y0:k.y-k.w/2,y1:k.y+k.w/2,z0:k.z-k.h/2,z1:k.z+k.h/2},tt=c(658190,{roughness:.08}),Z=new ln({toneMapped:!1});f([_+4,k.y-45,_+8,k.y+45],it.z0+12,it.z1-12,x,0,W),f([_+8,it.y0,_+11,it.y1],it.z0,it.z1,S,.6,W);let Y=h(new We(k.w-1.6,k.h-3).rotateY(Math.PI/2),tt,_+11.15,k.z+.7,k.y,W);Y.castShadow=!1;let q={margin:78,w:72,h:60},V=k.w+2*q.margin,X=k.h+2*q.margin,Q=new Kn(new Uint8Array(q.w*q.h*4),q.w,q.h);Q.magFilter=Q.minFilter=un,Q.colorSpace=pe;let G=h(new We(V,X).rotateY(Math.PI/2),new ln({map:Q,color:11854047,transparent:!0,blending:ps,depthWrite:!1,toneMapped:!1}),_+.95,k.z,k.y,W);G.castShadow=G.receiveShadow=G.visible=!1,G.raycast=()=>{};let U=z=>{let J=Q.image.data,P=[0,0,0],St=0;for(let ct=0;ct<q.h;ct++)for(let Lt=0;Lt<q.w;Lt++){let Mt=(Lt+.5)/q.w*V-q.margin,Ot=(ct+.5)/q.h*X-q.margin,Bt=Math.min(k.w,Math.max(0,Mt)),Gt=Math.min(k.h,Math.max(0,Ot)),F=Math.hypot(Mt-Bt,Ot-Gt)/q.margin,w=z(Bt/k.w,Gt/k.h),ht=Math.max(0,1-F)**1.5;if(J.set([w[0]*ht,w[1]*ht,w[2]*ht,255],(ct*q.w+Lt)*4),!F){St++;for(let Et=0;Et<3;Et++)P[Et]+=w[Et]}}return Q.needsUpdate=!0,$p([P.map(ct=>ct/St)])},B=R("aquarium","salon",a),at=pn.aquarium,et=new ue({color:7313978,roughness:.8,emissive:8370234,emissiveIntensity:0}),xt=new ue({color:14673642,roughness:.5,emissive:15268863,emissiveIntensity:0}),pt=ch(new We(1,1).rotateY(Math.PI/2),z=>Math.sin(Math.PI*z)**2,{from:-.9,to:1.9,spread:.35,tint:10478312,strength:.75});{let[z,J,P,St]=at.rect,ct=at.h,Lt=ct+at.tank;f([z,J,P,St],.3,ct-.4,T,0,B),f([z+.5,J+.5,P-.5,St-.5],ct,ct+5,c(1710877,{roughness:1}),0,B),f([z+.1,J+.3,z+.7,St-.3],ct,Lt-.4,x,0,B);let Mt=30,Ot=13,Bt=new Di(new na(1,0).scale(2.3,.5,2.3),et,Mt*Ot),Gt=new Oe,F=new Jn,w=new Ii;for(let Pt=0;Pt<Mt;Pt++){let Ft=z+3+o()*20,vt=J+3.5+o()*(St-J-7),It=17+o()*13;for(let Wt=0;Wt<Ot;Wt++){w.set(o()*.8-.4,o()*6,o()*.8-.4);let Zt=.7+o()*.6;Gt.compose(new K(Ft+o()*2,ct+5+It*(Wt+1)/Ot,vt+o()*2),F.setFromEuler(w),new K(Zt,Zt,Zt)),Bt.setMatrixAt(Pt*Ot+Wt,Gt),Bt.setColorAt(Pt*Ot+Wt,new ee().setHSL(.21+o()*.08,.6,.35+o()*.3))}}Bt.castShadow=!1,Bt.receiveShadow=!0,B.add(Bt);let ht=f([z,J,P,St],ct,Lt,b,0,B);ht.castShadow=!1;for(let Pt of[z,P])for(let Ft of[J,St])f([Pt-.25,Ft-.25,Pt+.25,Ft+.25],ct,Lt,c(9418676,{roughness:.2}),0,B);f([z+9,J+1,z+21,St-1],Lt+4.4,Lt+6.6,x,.5,B);let Et=f([z+10,J+2,z+20,St-2],Lt+4,Lt+4.4,xt,0,B);Et.castShadow=!1;for(let Pt of[J+1.5,St-1.5])f([z+9,Pt-.4,z+21,Pt+.4],Lt,Lt+5,x,0,B);let Tt=l(0,_);pt.mesh.scale.set(1,72,100),pt.mesh.position.set(_+.95,Lt+12,(J+St)/2),Tt.add(pt.mesh)}{let{rod:[z,J],z:P,panels:St}=pn.curtains,ct=l(1,E),Lt=E+11;d([z,P,Lt],[J,P,Lt],1.2,S,ct);for(let Ot of[z,J])h(new Ue(2.2,16,12),S,Ot,P,Lt,ct);let Mt=u(Ke(256,1024,(Ot,Bt,Gt)=>{Ot.fillStyle="#6d6762",Ot.fillRect(0,0,Bt,Gt),Ot.fillStyle="#f0efed",Ot.fillRect(0,Gt*.26,Bt,Gt*.35);for(let F=0;F<9;F++)for(let w=0;w<6;w++){let ht=(w+.5)*Bt/6,Et=Gt*.283+F*Gt*.038;Ot.fillStyle="#4b4844",Ot.beginPath(),Ot.arc(ht,Et,15,0,7),Ot.fill(),Ot.fillStyle="rgba(0,0,0,.25)",Ot.beginPath(),Ot.arc(ht+10,Et+7,15,0,7),Ot.fill(),Ot.fillStyle="#ffffff",Ot.beginPath(),Ot.arc(ht+9,Et+4,15,0,7),Ot.fill()}for(let F of[.23,.61])Ot.fillStyle="#17171a",Ot.fillRect(0,Gt*F,Bt,Gt*.033),Ot.fillStyle="#c9c9cc",Ot.fillRect(0,Gt*(F===.23?.228:.643),Bt,3)}),{side:Ee});for(let[Ot,Bt]of St){let F=new We(Bt-Ot,P+2,50,1),w=F.attributes.position;for(let ht=0;ht<w.count;ht++)w.setZ(ht,Math.sin((w.getX(ht)/(Bt-Ot)+.5)*5*Math.PI*2)*3.8);F.computeVertexNormals(),h(F,Mt,(Ot+Bt)/2,(P+4)/2+1,Lt,ct)}}{let{x0:z,x1:J,y0:P,y1:St,d:ct}=pn.sofa,Lt=St-30,Mt=27,Ot=[22,45];v([[z+2,P+1],[J-1,P+1],[J-1,St-4],[J-ct+4,St-4],[J-ct+4,P+ct-3],[z+2,P+ct-3]],7,26,M);for(let[Gt,F]of[[z+14,P+14],[z+14,P+ct-16],[J-ct+14,St-16],[J-14,St-16],[J-14,P+14]])f([Gt-6,F-4,Gt+6,F+4],.3,7,S);f([z+2,P+Mt-4,J-ct+1,P+ct-1],...Ot,A,5),f([J-ct+1.5,P+Mt-4,J-Mt+4,P+ct-1],...Ot,A,5);let Bt=(P+ct+Lt)/2;for(let[Gt,F]of[[P+ct-.5,Bt-.4],[Bt+.4,Lt]])f([J-ct+2,Gt,J-Mt+4,F],...Ot,A,5);f([z+2,P,J,P+Mt],24,67,A,6),f([J-Mt,P+4,J,Lt+3],24,67,A,6),f([z+3,P+1,z+78,P+18],60,88,A,6);for(let[Gt,F]of[[Bt-74,Bt-.4],[Bt+.4,Bt+74]])f([J-18,Gt,J-1,F],60,88,A,6);f([J-15,P+2,J,Bt-75],56,74,A,5),f([z+79,P+1,J-4,P+15],56,74,A,5),f([J-ct,Lt,J-1,St],7,56,M,6),f([J-ct+6,Lt-2,J-2,St-1],50,64,A,5)}{let z=u(Ke(256,256,Ot=>{Ot.fillStyle="#17181c",Ot.fillRect(0,0,256,256);for(let Bt=0;Bt<3e3;Bt++)Ot.fillStyle=Bt%2?"rgba(66,68,78,.28)":"rgba(0,0,0,.3)",Ot.fillRect(o()*256,o()*256,2,5)}),{roughness:1});p(pn.rug.r,pn.rug.r,2.4,z,pn.rug.x,.4,pn.rug.y);let{x:J,y:P,w:St,l:ct,h:Lt}=pn.table;f([J-23,P-32,J+23,P+32],2.9,7,T),f([J-23,P+8,J+23,P+32],7,26,T),f([J-23,P-32,J+23,P+32],26,29,T);for(let Ot of[-1,1])p(2.2,2.2,Lt-30,S,J,29,P+Ot*21);let Mt=f([J-St/2,P-ct/2,J+St/2,P+ct/2],Lt-1,Lt,b);Mt.castShadow=!1;for(let Ot of[-1,1])f([J-St/2,P+Ot*ct/2-.2,J+St/2,P+Ot*ct/2+.2],Lt-1,Lt,c(8368296,{roughness:.2})),f([J+Ot*St/2-.2,P-ct/2,J+Ot*St/2+.2,P+ct/2],Lt-1,Lt,c(8368296,{roughness:.2}))}let _t={};{let{y:z,z:J,r:P}=pn.clock,St=l(0,y),ct=P*2+24,Lt=512/ct,Mt=new ue({transparent:!0,depthWrite:!1,roughness:.4,map:Ke(512,512,Gt=>{Gt.fillStyle="#4a4e55",Gt.textAlign="center",Gt.textBaseline="middle",["twelve","1","2","three","4","5","six","7","8","nine","10","11"].forEach((F,w)=>{let ht=w*Math.PI/6,Et=F.length>2;Gt.save(),Gt.translate(256+Math.sin(ht)*P*Lt,256-Math.cos(ht)*P*Lt),(w===0||w===6)&&Gt.rotate(-Math.PI/2),Gt.font=Et?"700 34px system-ui, sans-serif":`700 ${F==="7"?66:52}px Georgia, serif`,Gt.fillText(F,0,0),Gt.restore()})})}),Ot=h(new We(ct,ct).rotateY(-Math.PI/2),Mt,y-1.2,J,z,St);Ot.castShadow=!1;let Bt=h(new Ne(3.6,3.6,1.6,28).rotateZ(Math.PI/2),S,y-1.6,J,z,St);Bt.castShadow=!1;for(let[Gt,F,w,ht]of[["h",21,1.8,2.8],["m",31,1.3,3.4]]){let Et=h(new Le(.4,F+6,w).translate(0,F/2-3,0),S,y-ht,J,z,St);Et.castShadow=!1,_t[Gt]=Et}}{let{y0:z,y1:J,z0:P,z1:St}=pn.ac,ct=l(0,y),Lt=c(16053232,{roughness:.25});f([y-21,z,y-.6,J],P+3,St,Lt,4,ct),f([y-16,z+1,y-.6,J-1],P,P+8,Lt,3,ct),f([y-21.2,z+6,y-18,J-6],P+6.5,P+7.1,c(5593180),0,ct),f([y-19,z+7,y-12,J-7],P+1.6,P+2.6,c(14277339),0,ct)}let nt={};{let z=pn.strip,J=R("lamp","pasek_salon"),P=new ue({color:15132392,roughness:.6,emissive:0}),St=Lt=>{Lt.rotation.y=Math.PI/4,Lt.castShadow=!1,Lt.userData.keep=Lt.userData.solid=!0};St(h(new Le(2,z.h,1),S,z.x-.7,z.h/2+.3,z.y+.7,J)),St(h(new Le(2.2,z.h,1.4),P,z.x,z.h/2+.3,z.y,J));let ct=(Lt,Mt,Ot)=>{let Bt=e-6,Gt=ch(new We(Lt,Bt),F=>.12/(.12+(F*Lt/55)**2)*(1-F)**1.2,{to:Bt/z.h,spread:.075,tint:Mt?14210772:11065558,strength:.95});return Ot(Gt.mesh,Lt,Bt),l(Mt?0:1,Mt?y:E).add(Gt.mesh),Gt};nt.pasek_salon={on:!1,rgb:[255,255,255],power:0,full:z.power,tape:P,glows:[ct(68,0,(Lt,Mt,Ot)=>{Lt.scale.x=-1,Lt.position.set(y-Mt/2,Ot/2,E+.95)}),ct(170,1,(Lt,Mt,Ot)=>{Lt.rotation.y=-Math.PI/2,Lt.position.set(y-.95,Ot/2,E+Mt/2)})]}}{let z=R("lamp","pasek_rtv"),J=new ue({color:15132392,roughness:.6,emissive:0}),P=C.y1-C.y0,St=h(new Le(1.2,P-4,.6).rotateX(Math.PI/2),J,N-5,C.z0-.4,(C.y0+C.y1)/2,z);St.castShadow=!1;let ct=C.d+95,Lt=45,Mt=ch(new We(ct,P+2*Lt).rotateX(-Math.PI/2),Ot=>{let Bt=Ot*ct-(C.d-5);return Bt<0?.55+.45*Math.exp(-((Bt/16)**2)):1/(1+(Bt/20)**2)*(1-Bt/100)},{from:-Lt/P,to:1+Lt/P,spread:.07,tint:11775142,strength:1});Mt.mesh.position.set(_+.8+ct/2,.75,(C.y0+C.y1)/2),z.add(Mt.mesh),nt.pasek_rtv={on:!1,rgb:[255,255,255],power:0,full:pn.under.power,tape:J,glows:[Mt]}}let st=pn.lamp,L=new ue({color:16184302,roughness:.4,emissive:0});{let z=R("room","salon"),J=[],P=ct=>Math.sin(ct*Math.PI)*9,St=e-13;J.push(h(new Ne(8,8,2.4,36),x,st.x,e-2,st.y,z));for(let ct of[-3.5,3.5]){let Lt=new mi(Array.from({length:13},(Mt,Ot)=>{let Bt=Ot/6-1;return new K(st.x+Bt*48,St,st.y+P(Bt)+ct)}));J.push(h(new Wn(Lt,40,.8,8),S,0,0,0,z),d([st.x+ct,St,st.y+ct*.8],[st.x+ct,e-2,st.y+ct*.8],.6,S,z))}for(let ct of[-.84,-.28,.28,.84]){let Lt=st.x+ct*48,Mt=st.y+P(ct);J.push(f([Lt-1.5,Mt-6,Lt+1.5,Mt+6],St-1,St+1,x,0,z),p(1.4,1.4,5,S,Lt,St-6,Mt,z)),J.push(p(4.4,4.4,17,L,Lt,St-23,Mt,z),p(5.6,5.6,19,b,Lt,St-24.5,Mt,z))}for(let ct of J)ct.castShadow=!1}let I=new Ce;I.visible=!1,a.add(I);let O={};{let z=pn.tree,J=R("lamp","choinka",I),P=c(2639930,{roughness:1,side:Ee,flatShading:!0});p(13,10,22,c(9182244,{roughness:.6}),z.x,.4,z.y,J),p(2.5,3,30,c(5915184),z.x,20,z.y,J);let St=9,ct=26,Lt=w=>z.r*Math.max(.05,1-((w-ct)/(z.h-ct))**1.15);for(let w=0;w<St;w++){let ht=ct+(z.h-ct)*w/St,Et=Lt(ht),Tt=44,Pt=new hs(Et,30-w*.9,Tt,1,!0),Ft=Pt.attributes.position;for(let vt=0;vt<Ft.count;vt++)if(Ft.getY(vt)<0){let It=vt%(Tt+1)%Tt,Wt=(It%2?.74:1)*(.9+.1*Math.sin(It*2.7+w));Ft.setXYZ(vt,Ft.getX(vt)*Wt,Ft.getY(vt)+(It%2?4:-1.5),Ft.getZ(vt)*Wt)}Pt.computeVertexNormals(),h(Pt,P,z.x,ht+12,z.y,J).rotation.y=w*1.3}let Mt=(w,ht,Et=.93)=>[z.x+Math.cos(ht)*Lt(w)*Et,w,z.y+Math.sin(ht)*Lt(w)*Et],Ot=[c(1911902,{roughness:.2,metalness:.3}),c(13225686,{roughness:.2,metalness:.4})];for(let w=0;w<34;w++){let ht=ct+6+(z.h-ct-24)*w/34,[Et,Tt,Pt]=Mt(ht,w*2.4);h(new Ue(3,14,10),Ot[w%2],Et,Tt,Pt,J)}for(let[w,ht,Et,Tt]of[[5,0,1.7,c(11450831,{roughness:.4,metalness:.3})]]){let Pt=Array.from({length:90},(Ft,vt)=>new K(...Mt(ct+8+(z.h-ct-20)*vt/89,ht+vt/89*w*6.283,.95)));h(new Wn(new mi(Pt),260,Et,6),Tt,0,0,0,J)}let Bt=130,Gt=[3101439,15266047].map(w=>{let ht=new Di(new Ue(1.25,8,6),new ln({color:w,toneMapped:!1}),Bt/2);return ht.visible=!1,J.add(ht),ht}),F=new Oe;for(let w=0;w<Bt;w++)Gt[w%2].setMatrixAt(w>>1,F.makeTranslation(...Mt(ct+4+(z.h-ct-12)*w/Bt,w*2.39996,.99)));p(.2,1.6,12,Ot[1],z.x,z.h,z.y,J),O.choinka=w=>Gt.forEach(ht=>{ht.visible=w})}{let z=R("lamp","domki",I),J=c(15987697,{roughness:.9}),P=new ue({color:8018490,emissive:16754240,emissiveIntensity:0}),St=(Et,Tt,Pt,Ft,vt,It)=>{let Wt=C.h+3;f([Et-Ft/2,Tt-Pt/2,Et+Ft/2,Tt+Pt/2],Wt,Wt+vt,It,0,z);let Zt=new Pe([[-Pt/2-1,0],[Pt/2+1,0],[0,Pt*.55]].map(ot=>new Nt(...ot)));h(new Ve(Zt,{depth:Ft+2,bevelEnabled:!1}).rotateY(Math.PI/2),J,Et-Ft/2-1,Wt+vt,Tt,z);for(let ot of Pt>8?[-.25,.25]:[0]){let Ut=f([Et+Ft/2,Tt+ot*Pt-1,Et+Ft/2+.3,Tt+ot*Pt+1],Wt+vt*.3,Wt+vt*.75,P,0,z);Ut.castShadow=!1}},ct=_+25,Lt=c(11028538),Mt=c(14203274);for(let Et of[C.y1-36,C.y0+18])f([ct-10,Et-12,ct+10,Et+12],C.h,C.h+3,J,1.2,z);St(ct-1,C.y1-36,15,11,8,Lt),St(ct-4,C.y0+12,9,8,7,Mt),St(ct+1,C.y0+21,8,8,6,Lt),p(.3,2,12,Lt,ct-4,C.h+3,C.y0+20,z);for(let[Et,Tt]of[[ct+6,C.y1-27],[ct-5,C.y1-46],[ct+6,C.y0+9]])p(.1,2.6,9,c(3955272),Et,C.h+3,Tt,z);O.domki=Et=>{P.emissiveIntensity=Et?1.4:0};let Ot=c(12098140,{roughness:.45,metalness:.35}),Bt=c(15326388,{roughness:.5}),Gt=c(14605014,{roughness:1}),F=c(4874568,{roughness:1}),w=new Pe(Array.from({length:72},(Et,Tt)=>{let Pt=Tt/72*Math.PI*2,Ft=Tt%6===0&&Math.abs(Math.cos(Pt))<.9?.6:1;return new Nt(Math.cos(Pt)*19*Ft,Math.sin(Pt)*10.5*Ft)}));h(new Ve(w,{depth:.3,bevelEnabled:!1}).rotateX(-Math.PI/2).rotateY(Math.PI/2),Ot,ct+5,C.h+.1,187,I);for(let[Et,Tt]of[[210,1],[163,-1]]){h(new Ue(1,20,16).scale(4.6,5.6,5),Gt,ct,C.h+5.4,Et,I),h(new Ue(1.1,12,10),c(14855574),ct+4.6,C.h+8.4,Et,I);for(let vt of[-3,3])h(new Ue(1.9,14,12),J,ct+6,C.h+1.9,Et+vt,I);let Pt=new hs(4.9,20,20,8,!0),Ft=Pt.attributes.position;for(let vt=0;vt<Ft.count;vt++){let It=(Ft.getY(vt)+10)/20;Ft.setZ(vt,Ft.getZ(vt)+Tt*It*It*1.6)}Pt.computeVertexNormals(),h(Pt,J,ct,C.h+18.5,Et,I)}for(let[Et,Tt,Pt]of[[195.5,9,9.5],[177,8.5,9]]){let Ft=ct+4,vt=C.h+.4;f([Ft-Tt/2,Et-Tt/2,Ft+Tt/2,Et+Tt/2],vt,vt+Pt,Ot,.4,I),f([Ft-Tt/2-.15,Et-.8,Ft+Tt/2+.15,Et+.8],vt,vt+Pt+.15,Bt,0,I),f([Ft-.8,Et-Tt/2-.15,Ft+.8,Et+Tt/2+.15],vt,vt+Pt+.15,Bt,0,I);for(let It of[-1,1])h(new fn(1.5,.4,8,18).rotateX(It*.7),Bt,Ft,vt+Pt+1.4,Et+It*1.4,I).rotation.y=Math.PI/2;for(let It=0;It<9;It++)h(new hs(.9,8,6).translate(0,4,0),F,Ft-3,vt+Pt-.5,Et,I).rotation.set((It-4)*.36,0,.25+It%3*.2)}for(let[Et,Tt,Pt,Ft]of[[1062,62,11542058,8198176],[1070,80,12172482,9277332]]){let vt=c(Pt,{roughness:1});for(let It of[-4,4])p(1.6,1.8,44,c(Ft),Et+It,.4,Tt,I);h(new Ue(1,18,14).scale(9,13,8),c(6974064),Et,54,Tt,I),h(new Ue(6.5,16,12),J,Et,66,Tt+3,I),p(.6,7.5,46,vt,Et,70,Tt,I)}let ht=l(1,E);I.add(ht);for(let[Et,Tt,Pt]of[[1022,178,15921646],[1150,182,11739180]]){let Ft=new Pe(Array.from({length:14},(vt,It)=>{let Wt=It*Math.PI/7,Zt=It%2?9:27;return new Nt(Math.sin(Wt)*Zt,Math.cos(Wt)*Zt)}));h(new Ve(Ft,{depth:1,bevelEnabled:!0,bevelThickness:3.5,bevelSize:.1,bevelOffset:-4,bevelSegments:1}),c(Pt,{roughness:.9,flatShading:!0}),Et,Tt,E+20,ht),d([Et,Tt+24,E+20.5],[Et,228,E+20.5],.2,J,ht)}}let $={bulb:Nn(i,st.x,st.z,st.y),on:!1,rgb:[255,255,255],power:0},j={on:!1,rgb:[255,255,255],power:0},rt=()=>{let z=[$,...Object.values(nt),j];g($.on?n.eye("salon",$.power*st.adapt):1,Ei(z,.004),s)},lt=(z,J)=>{z.on=!!J;for(let P of z.glows)P.show(J);if(J){let{rgb:P,level:St}=$p(J);Object.assign(z,{rgb:P,power:z.full*St}),z.tape.emissive.setRGB(...P.map(ct=>ct/255),pe),z.tape.emissiveIntensity=St}else z.tape.emissiveIntensity=0;rt()},Ct;return{refreshShadows:$.bulb.refresh,adapt:rt,setCeiling(z,J,P=1){Object.assign($,{on:z,rgb:J,power:st.power*(.3+.7*P)}),$.bulb.set(z,J,$.power),L.emissive.setRGB(...J.map(St=>St/255),pe),L.emissiveIntensity=z?.4+.6*P:0,rt()},setLamp(z,J,P,St=1){O[z]?O[z](J):lt(nt[z],J?Array(24).fill((P??[255,255,255]).map(ct=>ct*(.35+.65*St))):null)},setLeds(z,J){lt(nt[z],J)},setTv(z,J){let P=JSON.stringify([z,J]);if(P===Ct)return;Ct=P,Z.map?.dispose();let St=z===null?null:Zp(z);if(St){let ct=new En(St);ct.colorSpace=pe,ct.anisotropy=8,Z.map||(Z.needsUpdate=!0),Z.map=ct}if(Y.material=St?Z:tt,j.on=G.visible=!!(St&&J),j.on){let ct=document.createElement("canvas");ct.width=16,ct.height=9,ct.getContext("2d").drawImage(St,0,0,16,9);let Lt=document.createElement("canvas");Lt.width=96,Lt.height=54;let Mt=Lt.getContext("2d");Mt.drawImage(ct,0,0,96,54);let Ot=Mt.getImageData(0,0,96,54).data,Bt=Array.isArray(J)&&J,{rgb:Gt,level:F}=U((w,ht)=>{if(Bt)return Bt;let Et=(Math.min(53,Math.floor((1-ht)*54))*96+Math.min(95,Math.floor(w*96)))*4,Tt=[Ot[Et],Ot[Et+1],Ot[Et+2]];return Tt.map(Pt=>Pt*Math.min(2.2,200/Math.max(80,...Tt)))});Object.assign(j,{rgb:Gt,power:5*F})}rt()},setAquarium(z,J=1){let P=z?.35+.65*J:0;xt.emissiveIntensity=P,et.emissiveIntensity=.7*P,pt.show(z?Array(8).fill([190,235,240].map(St=>St*P)):null)},setSeason(z){return I.visible===z?!1:(I.visible=z,$.bulb.refresh(),!0)},setTime(z){let J=z.getMinutes(),P=z.getHours()%12+J/60;_t.m.rotation.x=-J*Math.PI/30,_t.h.rotation.x=-P*Math.PI/6}}}var Jp=[[5.5,0],[6,5],[8.1,11.2],[11.9,16.6],[16.6,19.8],[21.6,21.4]],Ov=[[6.5,0],[7,4.8],[9,10.4],[12.7,15.5],[17.1,18.7],[21.8,20.3]],Fv=[[21.3,22.1],[19.6,22.1],[16.6,21.3],[11.9,18.9],[7.3,14.6],[5,11.6],[3.1,10.7],[0,10.5]],sf={w:8,d:21.8,h:22.1};function Kp(i,t){let e=new ue({color:3554624,roughness:.55}),n=l=>new fs(l.map(c=>new Nt(...c))).getPoints(28),s=(l,c)=>new Ve(new Pe([...l,...c]),{depth:sf.w,bevelEnabled:!1}).translate(0,0,-sf.w/2),r=s([new Nt(0,0),...n(Jp)],n(Fv)),o=s(n(Jp),n(Ov).reverse()),a={};for(let{id:l,x:c,y:u,dir:h,top:f}of zi){a[l]??=new ue({color:15330542,roughness:.35,emissive:0});let p=new Ce;p.position.set(c,f-sf.h,u),p.rotation.y=-h*Math.PI/2,p.userData.tap=["outdoor",l];for(let[d,v]of[[r,e],[o,a[l]]]){let m=new ze(d,v);m.castShadow=m.receiveShadow=!0,p.add(m)}i.add(p)}return{set(l,c,u=[255,226,186],h=1){let f=a[l];if(!f)return;let p=new ee().setRGB(...u.map(v=>v/255),pe),d=c?.4+.6*h:0;f.emissive.copy(p),f.emissiveIntensity=d,zi.forEach((v,m)=>{v.id===l&&t.uniforms.uSconceCol.value[m].copy(p).multiplyScalar(d*70)})}}}var Os=i=>i*Math.PI/180,hh=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function tm(i,t,e=0){let n=Os(i-e),s=Os(t);return[Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)]}var Bv={sunny:0,"clear-night":0,windy:.2,partlycloudy:.45,"windy-variant":.6},zv=["rainy","pouring","lightning","lightning-rainy","hail","snowy-rainy","fog"];function em(i){if(!i||["unavailable","unknown"].includes(i.state))return{clouds:0,wet:!1};let t=i.attributes?.cloud_coverage;return{clouds:typeof t=="number"?t/100:Bv[i.state]??1,wet:zv.includes(i.state)}}function nm(i,{clouds:t=0,wet:e=!1}={}){let n=hh(-6,10,i);return{dusk:n,day:n*(e?.78:.95-.08*t),direct:hh(-.6,7,i)*(1-hh(.3,.95,t)),warm:1-hh(1,22,i),clouds:t}}var Yn=8,Fs=16,vn=Math.ceil((Se.w+2*Fs)/Yn),Hi=Math.ceil((Se.d+2*Fs)/Yn),Hv=380,rf=([i,t,e,n],s,r)=>s>=i&&s<e&&r>=t&&r<n,kv=or.map(i=>ar.find(({hinge:[t,e]})=>t>=i[0]&&t<=i[2]&&e>=i[1]&&e<=i[3])?.id??Us.id),Gv=0,im=1,uh=2,sm=3,rm=4,Vv=(()=>{let i=new Uint8Array(vn*Hi),t=new Uint8Array(vn*Hi),e=new Uint8Array(vn*Hi);for(let n=0;n<Hi;n++)for(let s=0;s<vn;s++){let r=(s+.5)*Yn-Fs,o=(n+.5)*Yn-Fs,a=s+vn*n,l=(h,f)=>h<0||f<0||h>Se.w||f>Se.d||h>xn.x0&&h<xn.x1&&f>xn.y;if(l(r,o)){i[a]=uh;continue}e[a]=[[-16,0],[16,0],[0,-16],[0,16]].some(([h,f])=>l(r+h,o+f))?1:0;let c=or.findIndex(h=>rf(h,r,o)),u=xi.findIndex(h=>rf(h.rect,r,o));c>=0?(i[a]=rm,t[a]=c):u>=0?(i[a]=sm,t[a]=u):i[a]=rh.some(h=>rf(h,r,o))?Gv:im}return{kind:i,ref:t,skin:e}})(),Qp=null;function om(i={},t={}){let{kind:e,ref:n,skin:s}=Vv,r=vn*Hi,o=Qp??new Float32Array(r),a=new Float32Array(r),l=new Float32Array(r),c=(Yn/Hv)**2;for(let d=0;d<r;d++)if(e[d]===im)a[d]=1;else if(e[d]===sm){let v=xi[n[d]];a[d]=1,l[d]=.5*(1-(i[v.id]??0))*(v.z1-v.z0)/230}else if(e[d]===rm){let v=kv[n[d]],m=t[v]??0;a[d]=m,v==="wejsciowe"&&(l[d]=.5*m)}let u=[];for(let d=0;d<r;d++)a[d]>0&&u.push(d);for(let d=0;d<500;d++){let v=0;for(let m of u){let g=a[m],_=Math.min(g,a[m-1]),E=Math.min(g,a[m+1]),y=Math.min(g,a[m-vn]),T=Math.min(g,a[m+vn]),M=l[m]+_*o[m-1]+E*o[m+1]+y*o[m-vn]+T*o[m+vn],x=l[m]+c+_+E+y+T,S=1.965*(M/x-o[m]);o[m]+=S,S>v?v=S:-S>v&&(v=-S)}if(v<2e-5)break}for(let d=0;d<r;d++)a[d]||(o[d]=0);Qp=o;let h=new Float32Array(r),f=new Float32Array(r),p=new Uint8Array(r);for(let d=0;d<r;d++)(e[d]===uh||s[d])&&(f[d]=1),a[d]>0&&(h[d]=Math.min(1,Math.max(0,o[d])**.75*1.12),p[d]=1),e[d]===uh&&(h[d]=1);for(let d=0;d<4;d++){let v=[];for(let m=1;m<Hi-1;m++)for(let g=1;g<vn-1;g++){let _=g+vn*m;if(p[_]||e[_]===uh)continue;let E=[_-1,_+1,_-vn,_+vn].filter(y=>p[y]);E.length&&v.push([_,E.reduce((y,T)=>y+h[T],0)/E.length])}for(let[m,g]of v)h[m]=g,p[m]=1}return{level:h,open:f}}function am({level:i},[t,e,n,s]){let r=0,o=0;for(let a=e+Yn;a<s-Yn;a+=Yn)for(let l=t+Yn;l<n-Yn;l+=Yn)r+=i[Math.floor((l+Fs)/Yn)+vn*Math.floor((a+Fs)/Yn)],o++;return r/o}function lm(i,t,e){let n=i.getTime()/864e5-10957.5,s=n/36525,r=(280.46646+36000.76983*s)%360,o=Os(357.52911+35999.05029*s),a=(1.914602-.004817*s)*Math.sin(o)+.019993*Math.sin(2*o)+289e-6*Math.sin(3*o),l=Os(r+a-.00569),c=Os(23.439291-.0130042*s),u=Math.asin(Math.sin(c)*Math.sin(l)),h=Math.atan2(Math.cos(c)*Math.sin(l),Math.cos(l)),f=Os((280.46061837+360.98564736629*n+e)%360)-h,p=Os(t),d=Math.asin(Math.sin(p)*Math.sin(u)+Math.cos(p)*Math.cos(u)*Math.cos(f))/Math.PI*180,v=Math.atan2(-Math.sin(f)*Math.cos(u),Math.sin(u)*Math.cos(p)-Math.cos(u)*Math.cos(f)*Math.sin(p))/Math.PI*180,m=d>-1?1.02/Math.tan(Os(d+10.3/(d+5.11)))/60:0;return{azimuth:(v+360)%360,elevation:d+m}}function cm(i,t){i.updateWorldMatrix(!0,!1);let e=new Uint8Array(vn*Hi*4),n=new Kn(e,vn,Hi);n.magFilter=n.minFilter=un;let s={uDayMap:{value:n},uDayInv:{value:i.matrixWorld.clone().invert()},uDayIn:{value:new ee},uDark:{value:new ee},uDayOut:{value:new ee}},r=f=>f.toFixed(1),o=new WeakSet,a=Me.lights_fragment_begin,l="irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );",c="getDirectionalLightInfo( directionalLight, directLight );";if(!a.includes(l)||!a.includes(c))throw new Error("Inna wersja three: lights_fragment_begin");let u=`vec3 dayN = mat3(uDayInv) * inverseTransformDirection(normal, viewMatrix);
    vec2 dayAt = texture2D(uDayMap, (vDay.xz + dayN.xz * 4.0 + ${r(Fs)}) / vec2(${r(vn*Yn)}, ${r(Hi*Yn)})).rg;
    if (vDay.y > ${r(t-.6)}) dayAt = vec2(1.0);
    vec3 dayLevel = mix(uDark + uDayIn * dayAt.r, uDayOut, dayAt.g);
    `+a.replace(l,l.replace(");",") * dayLevel;")).replace(c,`${c}
      #if UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS
        directLight.color *= dayLevel;
      #endif`),h=f=>{if(!f.isMeshStandardMaterial||o.has(f))return;o.add(f);let p=f.onBeforeCompile,d=f.customProgramCacheKey();f.onBeforeCompile=(v,m)=>{p.call(f,v,m),Object.assign(v.uniforms,s),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uDayInv; varying vec3 vDay;`).replace("#include <project_vertex>",`#include <project_vertex>
          vec4 dayP = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            dayP = instanceMatrix * dayP;
          #endif
          vDay = (uDayInv * modelMatrix * dayP).xyz;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
uniform mat4 uDayInv; uniform sampler2D uDayMap; uniform vec3 uDayIn, uDark, uDayOut; varying vec3 vDay;`).replace("#include <lights_fragment_begin>",u)},f.customProgramCacheKey=()=>d+"|day",f.needsUpdate=!0};return{uniforms:s,cover(f){f.traverse(p=>{for(let d of[p.material].flat())d&&h(d)})},fill({level:f,open:p}){for(let d=0;d<vn*Hi;d++)e[d*4]=f[d]*255,e[d*4+1]=p[d]*255,e[d*4+3]=255;n.needsUpdate=!0}}}function hm(i,t){let e=19,n=()=>(e=e*16807%2147483647)/2147483647,s=6,r=Ke(2048,s*96,(p,d,v)=>{let m=v/s;for(let g=0;g<s;g++){p.save(),p.beginPath(),p.rect(0,g*m,d,m),p.clip(),p.fillStyle=["#8c664b","#85604a","#916b4e","#7f5b44","#8a644c","#947052"][g],p.fillRect(0,g*m,d,m);for(let _=0;_<90;_++){let E=n()*d,y=(g+n())*m,T=d*(.08+n()*.3),M=n()*10-5;p.globalAlpha=.12+n()*.3,p.strokeStyle=n()<.62?"#4d3427":"#b18c70",p.lineWidth=.8+n()*(_%9?1.6:5),p.beginPath(),p.moveTo(E,y),p.bezierCurveTo(E+T*.3,y+M,E+T*.7,y-M,E+T,y),p.stroke()}p.restore()}});r.wrapS=Mn;let o=t.apply(new ue({map:r,roughness:.75})),[a,l]=Ta.x,c=(p,d,v,m,g,_,E=.4)=>{let y=m-p,T=g-d,M=_-v,x=new ts(y,M,T,3,E),{position:S,uv:A}=x.attributes,b=Math.floor(n()*s),R=n(),C=y>T,N=Math.max(C?T:y,M);for(let W=0;W<S.count;W++){let k=C?S.getX(W):S.getZ(W),it=(Math.max(C?T:y,M)===M?S.getY(W):C?S.getZ(W):S.getX(W))/N+.5;A.setXY(W,k/330+R,(b+.04+it*.92)/s)}i(x,o).position.set((p+m)/2,(v+_)/2,(d+g)/2)};for(let[p,d,v,m,g]of Ta.levels){let _=(d-p)/g;for(let y=0;y<g;y++){let T=y===g-1;c(a,p+y*_+.25,v-(T?3.4:2.4),l,p+(y+1)*_-.25+(T?1.2:0),v,T?1.6:.4)}c(a,d-2,m,l,d-.4,v-3);let E=Math.max(p,Se.d);for(let y of[a-.6,l-1])c(y,E,m,y+1.6,d-.4,v-2.6)}let u=xn.y,h=Ta.levels[0][2],f=h+Ta.skirting;for(let[p,d]of[[a,698],[798.5,l]])c(p,u,h,d,u+1.8,f);c(a,u+1.8,h,a+1.8,Se.d,f),c(l-1.8,u+1.8,h,l,Se.d,f)}function um(i,t){let e=41,n=()=>(e=e*16807%2147483647)/2147483647,s=4,[r,o]=Bn.x,a=o-r,l=Ke(1024,s*256,(m,g)=>{for(let _=0;_<s;_++){let E=_*256;m.fillStyle=["#8f5a49","#895546","#94604e","#8c5848"][_],m.fillRect(0,E,g,256);for(let y=0;y<260;y++)m.globalAlpha=.05+n()*.12,m.fillStyle=n()<.5?"#5d372c":"#b98672",m.fillRect(n()*g,E+n()*256,30+n()*160,1+n()*2);m.globalAlpha=1;for(let y=0;y<17;y++){let T=E+11+y*6.3;m.fillStyle="#4a2a21",m.fillRect(0,T,g,2.6),m.fillStyle="rgba(214,166,146,.35)",m.fillRect(0,T+2.6,g,.9)}m.fillStyle="#24130e",m.fillRect(0,E,g,10),m.fillRect(0,E+118,g,12)}});l.wrapS=Mn,l.anisotropy=16;let c=t.apply(new ue({map:l,roughness:.8})),u=t.apply(new ue({color:1907224,roughness:1})),h=[],f=(m,g,_,E,y,T,M=.3)=>{let x=E-m,S=y-g,A=T-_,b=new ts(x,A,S,2,M),{position:R,normal:C,uv:N}=b.attributes,W=Math.floor(n()*s),k=n();for(let it=0;it<R.count;it++){let tt=S>5&&x>5,Y=(tt?C.getY(it)>.9:Math.abs(C.getY(it))<.5)?.02+(tt?R.getZ(it)/S+.5:R.getY(it)/A+.5)*.46:.6+(R.getY(it)/A+.5)*.3;N.setXY(it,(x>S?R.getX(it):R.getZ(it))/200+k,1-(W+Y)/s)}h.push(b.translate((m+E)/2,(_+T)/2,(g+y)/2))};tf.forEach(([m,g])=>f(r,m,Bn.top-Bn.thick,o,g,Bn.top));let p=tf.at(-1)[0],d=Bn.gap,v=Bn.thick;f(r-d-v,p-d-v,Ns,o+d+v,p-d,Bn.top);for(let m of[r-d-v,o+d])f(m,p-d,Ns,m+v,-.2,Bn.top);i(es(h),c),i(new Le(a+2*d,1,d-p),u).position.set((r+o)/2,Bn.top-v-3,(p-d)/2)}function fm(i,t){let e=[...i,...t],n=(d,v)=>[...new Set(e.flatMap(m=>[m[d],m[v]]))].sort((m,g)=>m-g),s=n("x0","x1"),r=n("y0","y1"),o=n("z0","z1"),a=s.length-1,l=r.length-1,c=o.length-1,u=new Array(a*l*c).fill(null),h=(d,v,m)=>d<0||v<0||m<0||d>=a||v>=l||m>=c?null:u[d+a*(v+l*m)],f=(d,v)=>{let m=s.indexOf(d.x0),g=s.indexOf(d.x1),_=r.indexOf(d.y0),E=r.indexOf(d.y1),y=o.indexOf(d.z0),T=o.indexOf(d.z1);for(let M=y;M<T;M++)for(let x=_;x<E;x++)for(let S=m;S<g;S++)u[S+a*(x+l*M)]=v};i.forEach(d=>f(d,d.tag)),t.forEach(d=>f(d,null));let p=[];for(let d=0;d<c;d++)for(let v=0;v<l;v++)for(let m=0;m<a;m++){let g=h(m,v,d);if(g===null)continue;let[_,E,y,T,M,x]=[s[m],s[m+1],r[v],r[v+1],o[d],o[d+1]],S=(A,b)=>{h(m+A[0],v+A[1],d+A[2])===null&&p.push({tag:g,dir:A,pts:b})};S([1,0,0],[[E,y,M],[E,T,M],[E,T,x],[E,y,x]]),S([-1,0,0],[[_,T,M],[_,y,M],[_,y,x],[_,T,x]]),S([0,1,0],[[E,T,M],[_,T,M],[_,T,x],[E,T,x]]),S([0,-1,0],[[_,y,M],[E,y,M],[E,y,x],[_,y,x]]),S([0,0,1],[[_,y,x],[E,y,x],[E,T,x],[_,T,x]]),S([0,0,-1],[[_,T,M],[E,T,M],[E,y,M],[_,y,M]])}return p}var Ra=([i,t,e,n],s,r,o)=>({x0:i,y0:t,x1:e,y1:n,z0:s,z1:r,tag:o});function of(i){let t=[[0,0,1316,862],[0,862,383.5,Se.d],[383.5,862,932.5,894],[932.5,862,1316,Se.d]],e=[...Up.map(([s,r,o,a,l])=>Ra([s,r,o,a],Ns,l,"deck")),...t.map(s=>Ra(s,Ns,0,"wall")),...rh.map(s=>Ra(s,0,i,"wall"))],n=[...or.map(s=>Ra(s,0,Dn,null)),...xi.map(s=>Ra(s.rect,s.z0,s.z1,null))];return fm(e,n)}var{over:Cn,soffit:ni}=ei,zn=Se.w,Pn=Se.d,uo=[...lr,...Op],fh=uo.length,dm=([i,t,e])=>new ee().setRGB(i/255,t/255,e/255,pe);function pm(i){i.updateWorldMatrix(!0,!1);let t={uOutside:{value:0},uPlanInv:{value:i.matrixWorld.clone().invert()},uLampPos:{value:uo.map(n=>new K(n.x,ni,n.y))},uLampCol:{value:uo.map(()=>new ee(0,0,0))},uIcicles:{value:0},uSconcePos:{value:zi.map(n=>new K(n.x,n.top-7.5,n.y+n.dir*16))},uSconceCol:{value:zi.map(()=>new ee(0,0,0))}};return{uniforms:t,apply:n=>(n.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uPlanInv; varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <project_vertex>",`#include <project_vertex>
          mat4 toPlan = uPlanInv * modelMatrix;
          vPlan = (toPlan * vec4(transformed, 1.0)).xyz; vPlanN = mat3(toPlan) * objectNormal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uOutside, uIcicles; uniform vec3 uLampPos[${fh}]; uniform vec3 uLampCol[${fh}];
          uniform vec3 uSconcePos[${zi.length}]; uniform vec3 uSconceCol[${zi.length}];
          varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          bool inRecess = vPlan.x > ${(xn.x0-1).toFixed(1)} && vPlan.x < ${(xn.x1+1).toFixed(1)} && vPlan.z > ${(xn.y-20).toFixed(1)};
          bool outer = vPlan.x < 20.0 || vPlan.x > ${(zn-20).toFixed(1)} || vPlan.z < 20.0 || vPlan.z > ${(Pn-20).toFixed(1)} || inRecess;
          if (uOutside > 0.5 && outer && vPlan.y < ${ni.toFixed(1)}) {
            vec3 n = normalize(vPlanN), sum = vec3(0.0);
            for (int i = 0; i < ${fh}; i++) {
              vec3 l = uLampPos[i] - vPlan; float d = length(l) + 0.001; l /= d;
              sum += uLampCol[i] * smoothstep(0.70, 0.97, l.y) * max(dot(n, l), 0.0) / (d + 25.0);
            }
            sum *= n.y > 0.5 ? 0.4 : 1.0;          // posadzka tarasu i ganku
            sum += vec3(0.62, 0.8, 1.0) * uIcicles * smoothstep(${(ni-173).toFixed(1)}, ${(ni-8).toFixed(1)}, vPlan.y) * (1.0 - abs(n.y));
            totalEmissiveRadiance += diffuseColor.rgb * sum;
          }
          // kinkiety: miękka plama na ścianie i na deskach przed nią, widoczna też w widoku wnętrza
          if (outer && vPlan.y < ${ni.toFixed(1)}) {
            vec3 n = normalize(vPlanN);
            for (int i = 0; i < ${zi.length}; i++) {
              vec3 l = uSconcePos[i] - vPlan; float d = length(l) + 0.001;
              totalEmissiveRadiance += diffuseColor.rgb * uSconceCol[i] * max(dot(n, l / d), 0.0) / (d + 25.0) / (1.0 + d * d / 32000.0);
            }
          }`)},n.customProgramCacheKey=()=>"wash",n)}}function mm({wash:i,oak:t,wallHeight:e}){let n=new Ce,s=(Z,Y,q=!0)=>{let V=new ze(Z,Y);return V.castShadow=V.receiveShadow=q,n.add(V),V},r=(Z,Y,q)=>{let V=document.createElement("canvas");V.width=Z,V.height=Y,q(V.getContext("2d"));let X=new En(V);return X.colorSpace=pe,X.wrapS=X.wrapT=Mn,X.anisotropy=16,X},o=new ue({color:3488320,roughness:.6}),a=Math.max(ei.fascia,e-25),l=Math.tan(yn.degToRad(ei.pitch)),c=Cn+6,u=Pn/2+c,h=a-6*l+1,f=h+u*l,p=[-c,h,-c],d=[zn+c,h,-c],v=[zn+c,h,Pn+c],m=[-c,h,Pn+c],g=[-c+u,f,Pn/2],_=[zn+c-u,f,Pn/2];{let Z=r(512,512,pt=>{let _t=11,nt=()=>(_t=_t*16807%2147483647)/2147483647;for(let st=0;st<4;st++)for(let L=0;L<4;L++){let I=L*128,O=st*128,$=(nt()-.5)*7,j=pt.createLinearGradient(I,0,I+128,0);for(let[lt,Ct]of[[0,34],[.12,44],[.38,72],[.62,60],[.88,42],[1,32]])j.addColorStop(lt,`rgb(${Ct+$},${Ct+4+$},${Ct+10+$})`);pt.fillStyle=j,pt.fillRect(I,O,128,128);let rt=pt.createLinearGradient(0,O,0,O+128);rt.addColorStop(0,"rgba(0,0,0,.55)"),rt.addColorStop(.16,"rgba(0,0,0,.08)"),rt.addColorStop(.85,"rgba(255,255,255,.03)"),rt.addColorStop(1,"rgba(255,255,255,.14)"),pt.fillStyle=rt,pt.fillRect(I,O,128,128)}}),Y=[],q=[],V=Math.cos(yn.degToRad(ei.pitch)),X=(pt,_t,nt)=>{for(let st=1;st<pt.length-1;st++)for(let L of[pt[0],pt[st],pt[st+1]])Y.push(...L),q.push(_t(L)/120,nt(L)/V/140)};X([m,v,_,g],pt=>pt[0],pt=>Pn+c-pt[2]),X([d,p,g,_],pt=>pt[0],pt=>pt[2]+c),X([p,m,g],pt=>pt[2],pt=>pt[0]+c),X([v,d,_],pt=>pt[2],pt=>zn+c-pt[0]);let Q=new Be;Q.setAttribute("position",new he(Y,3)),Q.setAttribute("uv",new he(q,2)),Q.computeVertexNormals(),s(Q,new ue({map:Z,roughness:.6,side:Ee,shadowSide:Ee}));for(let[pt,_t]of[[g,_],[p,g],[m,g],[d,_],[v,_]]){let nt=new K(...pt),st=new K(..._t),L=nt.distanceTo(st),I=s(new Js(8,L,4,12),o);I.position.copy(nt).add(st).multiplyScalar(.5),I.quaternion.setFromUnitVectors(new K(0,1,0),st.sub(nt).normalize())}let[G,U,B,at]=ei.chimney,et=Math.max(ei.chimneyTop,f+15),xt=(pt,_t,nt,st)=>s(new Le(B-G+pt,_t,at-U+pt),st).position.set((G+B)/2,nt,(U+at)/2);xt(0,200,et-106,o),xt(8,6,et-3,o)}let E=(Z,Y)=>{let q=new Z;return q.moveTo(-Y,-Y),q.lineTo(zn+Y,-Y),q.lineTo(zn+Y,Pn+Y),q.lineTo(-Y,Pn+Y),q.closePath(),q};{let Z=E(Pe,Cn+2);Z.holes.push(E(On,Cn-.5)),s(new Ve(Z,{depth:a-ni+1,bevelEnabled:!1}).rotateX(Math.PI/2),o).position.y=a}{let Z=r(500,512,X=>{for(let Q=0;Q<5;Q++)X.drawImage(t,Q*37,0,100,256,Q*100,0,100,512),X.fillStyle="rgba(60,32,8,.75)",X.fillRect(Q*100,0,5,512),X.fillStyle="rgba(255,225,170,.25)",X.fillRect(Q*100+5,0,3,512)}),Y=new ue({map:Z,roughness:.6}),q=(X,Q)=>{let G=new Si(new Pe(X.map(at=>new Nt(...at)))).rotateX(Math.PI/2),U=G.attributes.position,B=G.attributes.uv;for(let at=0;at<U.count;at++){let et=U.getX(at),xt=U.getZ(at);B.setXY(at,(Q?xt:et)/50,(Q?et:xt)/200)}s(G,Y).position.y=ni};q([[-Cn,-Cn],[zn+Cn,-Cn],[zn,0],[0,0]],!0),q([[0,Pn],[xn.x0,Pn],[xn.x0,xn.y],[xn.x1,xn.y],[xn.x1,Pn],[zn,Pn],[zn+Cn,Pn+Cn],[-Cn,Pn+Cn]],!0),q([[-Cn,-Cn],[0,0],[0,Pn],[-Cn,Pn+Cn]],!1),q([[zn,0],[zn+Cn,-Cn],[zn+Cn,Pn+Cn],[zn,Pn]],!1),s(new We(zn-8,xn.y-8).rotateX(Math.PI/2),new ue({color:16052974,roughness:1}),!1).position.set(zn/2,e-1.5,xn.y/2)}let y=new ee(10131600),T=new Di(new Ne(1,1,1,20),new ln,fh),M=new Di(new Ne(6,6,1,24),o,lr.length),x=new Oe;uo.forEach((Z,Y)=>{let q=Y<lr.length?4.4:2.4;T.setMatrixAt(Y,x.makeScale(q,1.6,q).setPosition(Z.x,ni-.6,Z.y)),T.setColorAt(Y,y),Y<lr.length&&M.setMatrixAt(Y,x.makeTranslation(Z.x,ni-.4,Z.y))}),T.frustumCulled=M.frustumCulled=!1,n.add(T,M);let S=r(64,64,Z=>{let Y=Z.createRadialGradient(32,32,0,32,32,32);Y.addColorStop(0,"rgba(255,255,255,1)"),Y.addColorStop(.18,"rgba(255,255,255,.75)"),Y.addColorStop(.45,"rgba(255,255,255,.16)"),Y.addColorStop(1,"rgba(255,255,255,0)"),Z.fillStyle=Y,Z.fillRect(0,0,64,64)}),A=1/Math.tan(yn.degToRad(12)),b=(Z,Y,q)=>{let V=new Be().setAttribute("position",new he(Z.flat(),3));q&&V.setAttribute("color",new he(new Float32Array(Z.length*3),3));let X=new Wo(V,new Kr({map:S,size:Y*A,vertexColors:!!q,color:q?16777215:14281215,transparent:!0,depthWrite:!1,blending:ps}));return X.renderOrder=5,X},R=b(uo.map(Z=>[Z.x,ni-3,Z.y]),26,!0);n.add(R);let C=new Ce,N=new Ce;{let Z=5,Y=()=>(Z=Z*16807%2147483647)/2147483647,q=[],V=[],X=[];oh.forEach((Q,G)=>{let U=oh[(G+1)%oh.length];q.push(Q.x,ni,Q.y,U.x,ni,U.y,Q.x,ni,Q.y,Q.x,ni-Q.len,Q.y);for(let B=5;B<=Q.len;B+=5.5)(Y()<.1?X:V).push([Q.x+Y()*2-1,ni-B,Q.y+Y()*2-1])}),C.add(new Vo(new Be().setAttribute("position",new he(q,3)),new Jr({color:12897492,transparent:!0,opacity:.55}))),N.add(b(V,7),b(X,17)),C.add(N),n.add(C)}let W=(Z,Y,q,V)=>{T.setColorAt(Z,Y?q.clone().lerp(new ee(1,1,1),.55):y),i.uniforms.uLampCol.value[Z].copy(q).multiplyScalar(Y?V:0);let X=Y?q:new ee(0,0,0);R.geometry.attributes.color.setXYZ(Z,X.r,X.g,X.b)},k=()=>{T.instanceColor.needsUpdate=!0,R.geometry.attributes.color.needsUpdate=!0},it={season:!1,sople:!1},tt=()=>{C.visible=it.season,N.visible=it.sople,i.uniforms.uIcicles.value=it.season&&it.sople?.18:0};return tt(),{group:n,set(Z,Y,q=[255,214,165],V=1){if(Z==="sople"){it.sople=Y,tt();return}uo.forEach((X,Q)=>{let G=Q<lr.length;(G?X.group!==Z:Z!=="led_front")||W(Q,Y,dm(q),(G?190:260)*(.25+.75*V))}),k()},setLeds(Z){Z.forEach((Y,q)=>W(lr.length+q,Math.max(...Y)>6,dm(Y),260)),k()},setSeason(Z){it.season=Z,tt()}}}function af(i,t,e=30){let n=null,s=e;for(let{id:r,rect:[o,a,l,c]}of Bi){let u=Math.hypot(Math.max(o-i,0,i-l),Math.max(a-t,0,t-c));u<s&&(s=u,n=r)}return n}function dh(i){let{rect:t}=Bi.find(n=>n.id===i),e=[0,1,2,3].map(n=>{let s=n%2,r=1-s,o=n<2?-1:1,a=Bi.filter(c=>c.id!==i&&c.rect[r]<t[r+2]&&c.rect[r+2]>t[r]).map(c=>o*(c.rect[(n+2)%4]-t[n])).filter(c=>c>=0),l=o<0?t[n]:(s?Se.d:Se.w)-t[n];return Math.abs(Math.min(32,l,...a))});return{rect:t,walls:e}}var Bs=K,gm=["pasek_salon","pasek_rtv","choinka","domki"];for(let i of["clipping_planes_pars_vertex","clipping_planes_pars_fragment"])Me[i]=Me[i].replace(/(?<!centroid )varying vec3 vClipPosition/,"centroid varying vec3 vClipPosition");async function xm(i){let t=await new sa().loadAsync(i);return t.colorSpace=pe,t.anisotropy=16,t}function _m(i,t){let{wallHeight:e,elevation:n,azimuth:s,labels:r,names:o={},mirror:a,interactive:l,onTap:c,onZoom:u,orientation:h}=t,f=new Kc({antialias:!0,alpha:!0});f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.shadowMap.enabled=!0,f.shadowMap.type=tr,i.appendChild(f.domElement),f.domElement.style.display="block";let p=new js,d=new Ce;d.position.set(-Se.w/2,0,-Se.d/2);let v=new Ce;v.add(d),a&&(v.scale.x=-1),p.add(v);let m=pm(d),g={},_={eye:(H,ft)=>Math.min(1,1/((g[H]??1)+ft))},E=new Map,y=(H,ft={})=>{let dt=H+JSON.stringify(ft);return E.has(dt)||E.set(dt,new ue({color:H,roughness:.8,...ft})),E.get(dt)},T=(H,ft,dt=!0)=>{let yt=new ze(H,ft);return yt.castShadow=yt.receiveShadow=dt,d.add(yt),yt};{let H=[],ft=[],dt=[],yt=new ee;for(let{tag:mt,dir:bt,pts:wt}of of(e)){let zt=Math.max(...wt.map(Jt=>Jt[2]));mt==="deck"?yt.set(bt[2]>0?11117723:9209727):bt[2]>0&&zt===e?yt.set(4014924):zt===0&&bt[2]>0?yt.set(9402979):zt<=0?yt.set(10130570):yt.set(15855336);let qt=[wt[0],wt[3],wt[2],wt[1]];for(let Jt of[0,1,2,0,2,3])H.push(qt[Jt][0],qt[Jt][2],qt[Jt][1]),ft.push(bt[0],bt[2],bt[1]),dt.push(yt.r,yt.g,yt.b)}let gt=new Be;gt.setAttribute("position",new he(H,3)),gt.setAttribute("normal",new he(ft,3)),gt.setAttribute("color",new he(dt,3)),T(gt,m.apply(new ue({vertexColors:!0,roughness:.9})))}let M=H=>{let gt=document.createElement("canvas");gt.width=2*525,gt.height=1750;let mt=gt.getContext("2d"),bt=31,wt=()=>(bt=bt*16807%2147483647)/2147483647;for(let qt=0;qt<10;qt++)for(let Jt=0;Jt<2;Jt++){let ne=Jt*525,ae=(9-qt)*175;mt.save(),mt.beginPath(),mt.rect(ne,ae,525,175),mt.clip(),mt.fillStyle=H.base,mt.fillRect(ne,ae,525,175);for(let oe=0;oe<16;oe++){mt.save(),mt.translate(ne+wt()*525,ae+wt()*175),mt.scale(525*(.08+wt()*.2),175*(.15+wt()*.35));let se=mt.createRadialGradient(0,0,0,0,0,1),me=wt()<.5?"120,114,108":"230,227,222";se.addColorStop(0,`rgba(${me},.16)`),se.addColorStop(1,`rgba(${me},0)`),mt.fillStyle=se,mt.fillRect(-1,-1,2,2),mt.restore()}if(H.waves==="all"||qt>=4&&qt<7)for(let oe=0;oe<9;oe++){let se=ae+(oe+.5)*175/9,me=3+wt()*4,He=wt()*6;for(let[Ae,sn]of[[0,"rgba(95,89,83,.28)"],[4,"rgba(255,253,248,.3)"]]){mt.beginPath();for(let be=0;be<=525;be+=15)mt.lineTo(ne+be,se+Ae+Math.sin(be/60+He)*me+Math.sin(be/23+He*2)*1.5);mt.strokeStyle=sn,mt.lineWidth=3,mt.stroke()}}mt.restore()}mt.fillStyle=H.joint;for(let qt=0;qt<=10;qt++)mt.fillRect(0,qt*175-2,2*525,4);for(let qt=0;qt<=2;qt++)mt.fillRect(qt*525-2,0,4,1750);let zt=new En(gt);return zt.colorSpace=pe,zt.wrapS=zt.wrapT=Mn,zt.anisotropy=8,zt},x=H=>new ue({map:M(H),roughness:.45,side:Ee}),S=x({base:"#dedbd6",joint:"#6f6962"}),A=x({base:"#aba7a2",joint:"#7c7771",waves:"all"}),b=({room:H,n:ft,at:dt,span:[yt,gt],joint:mt,door:bt,z:[wt,zt]=[0,e-.2],zJoint:qt=0},Jt)=>{let ne=ft==="n"||ft==="s",ae=ft==="s"||ft==="e"?1:-1,oe=bt?[[bt[1],wt],[gt,wt],[gt,zt],[yt,zt],[yt,Dn],[bt[1],Dn]]:[[yt,wt],[gt,wt],[gt,zt],[yt,zt]],se=new Si(new Pe(oe.map(([_e,$e])=>new Nt(_e,$e)))),{position:me,uv:He,normal:Ae}=se.attributes,sn=dt+ae*.4;for(let _e=0;_e<me.count;_e++){let $e=me.getX(_e),Ge=me.getY(_e);He.setXY(_e,($e-mt)/150,(Ge-qt)/250),ne?(me.setXYZ(_e,$e,Ge,sn),Ae.setXYZ(_e,0,0,ae)):(me.setXYZ(_e,sn,Ge,$e),Ae.setXYZ(_e,ae,0,0))}let be=T(se,Jt,!1);return be.receiveShadow=!0,be.userData.tap=["room",H],{m:be,wall:[ne?1:0,dt]}};for(let H of Dp){let{m:ft,wall:dt}=b(H,S);ft.userData.wall=dt}let R=[S,A];{let{room:H,rect:[ft,dt,yt,gt],h:mt}=Ea,bt=T(new Le(yt-ft,mt,gt-dt),y(10131089));bt.position.set((ft+yt)/2,mt/2,(dt+gt)/2),bt.userData.tap=["room",H],b({room:H,n:"w",at:ft,span:[dt,gt],joint:gt-75,z:[0,mt],zJoint:mt},A),b({room:H,n:"s",at:gt,span:[ft,yt],joint:ft,z:[0,mt],zJoint:mt},A);let wt=A.clone();wt.color.setScalar(.8);let zt=new We(yt-ft,gt-dt).rotateX(-Math.PI/2).translate((ft+yt)/2,mt+.1,(dt+gt)/2);for(let ne=0,ae=zt.attributes.position;ne<ae.count;ne++)zt.attributes.uv.setXY(ne,(ae.getZ(ne)-(gt-75))/150,(ae.getX(ne)-ft+3)/250);R.push(wt);let qt=T(zt,wt,!1);qt.receiveShadow=!0,qt.userData.tap=["room",H],T(new Le(1.2,1.2,gt-dt),new ue({color:14210252,roughness:.35,metalness:.3})).position.set(ft,mt,(dt+gt)/2)}let C=Bp({root:d,mat:y,wallHeight:e,ambient:_,surfaces:R}),N={gres:{seed:41,tones:["#a8a29e","#a19b97","#aea9a5","#9b9591","#a6a19e"],dark:"98,90,85",light:"205,201,197",grain:["#776d66","#dbd6d0"],knots:.25,joint:"#2c2322",jointPx:6},panel:{seed:97,tones:["#c3bbb0","#bdb5aa","#c9c1b6","#b8b0a5","#c1b9ae"],dark:"118,107,95",light:"226,220,211",grain:["#8b7f72","#e6e0d6"],knots:.55,joint:"#4a4139",jointPx:4}},W=240,k=H=>{let dt=2048/W,yt=document.createElement("canvas");yt.width=yt.height=2048;let gt=yt.getContext("2d"),mt=H.seed,bt=()=>(mt=mt*16807%2147483647)/2147483647,wt=20*dt,zt=120*dt,qt=H.tones,Jt=document.createElement("canvas");Jt.width=Math.ceil(wt),Jt.height=Math.ceil(zt);let ne=Jt.getContext("2d");for(let ae=0;ae<12;ae++)for(let oe=0;oe<2;oe++){ne.globalAlpha=1,ne.fillStyle=qt[Math.floor(bt()*qt.length)],ne.fillRect(0,0,wt,zt);for(let me=0;me<9;me++){let He=bt()*wt,Ae=bt()*zt,sn=wt*(.08+bt()*.2),be=zt*(.12+bt()*.3);ne.save(),ne.translate(He,Ae),ne.scale(sn,be);let _e=ne.createRadialGradient(0,0,0,0,0,1),$e=bt()<.62;_e.addColorStop(0,`rgba(${$e?H.dark:H.light},.22)`),_e.addColorStop(1,`rgba(${$e?H.dark:H.light},0)`),ne.fillStyle=_e,ne.fillRect(-1,-1,2,2),ne.restore()}for(let me=0;me<170;me++){let He=bt()*wt,Ae=bt()*zt,sn=zt*(.05+bt()*.3),be=bt()*6-3;ne.globalAlpha=.08+bt()*.18,ne.strokeStyle=H.grain[bt()<.7?0:1],ne.lineWidth=.6+bt()*1.1,ne.beginPath(),ne.moveTo(He,Ae),ne.quadraticCurveTo(He+be,Ae+sn/2,He,Ae+sn),ne.stroke()}if(bt()<H.knots){let me=wt*(.25+bt()*.5),He=zt*(.1+bt()*.8);for(let Ae=4;Ae>0;Ae--)ne.globalAlpha=.08,ne.fillStyle="#5d524b",ne.beginPath(),ne.ellipse(me,He,Ae*2.2,Ae*5,0,0,7),ne.fill()}let se=(ae%2*40+oe*120)*dt;for(let me of[se,se-2048])gt.drawImage(Jt,ae*wt,me),gt.fillStyle=H.joint,gt.fillRect(ae*wt,me-H.jointPx/2,wt,H.jointPx)}gt.fillStyle=H.joint;for(let ae=0;ae<=12;ae++)gt.fillRect(ae*wt-H.jointPx/2,0,H.jointPx,2048);return yt},it={marmur:{seed:23,origin:[804,852],base:["#e9e5e0","#e6e2dd","#ebe8e3"],joint:"#6b645c",jointPx:5},beton:{seed:61,origin:[600,804],base:["#b4afa9","#b1aca6","#b7b2ac"],joint:"#4d4843",jointPx:5},jasny:{seed:13,origin:[152,312],base:["#d8d2c9","#d5cfc6","#dbd5cc"],joint:"#5a5048",jointPx:5},bialy:{seed:7,origin:[872,675.5],base:["#e8e5e0"],joint:"#4a3a30",jointPx:5}},tt=(H,ft)=>{let gt=document.createElement("canvas");gt.width=gt.height=2048;let mt=gt.getContext("2d"),bt=ft.seed,wt=()=>(bt=bt*16807%2147483647)/2147483647,zt=(Jt,ne,ae,oe,se,me)=>{mt.save(),mt.translate(Jt,ne),mt.scale(ae,oe);let He=mt.createRadialGradient(0,0,0,0,0,1);He.addColorStop(0,`rgba(${se},${me})`),He.addColorStop(1,`rgba(${se},0)`),mt.fillStyle=He,mt.fillRect(-1,-1,2,2),mt.restore()},qt=(Jt,ne,ae,oe,se)=>{let me=ae,He=[],Ae=[],sn=Math.ceil(oe/9);for(let be=0;be<=sn;be++){let _e=Math.sin(Math.PI*be/sn),$e=se*_e*(.35+wt()*.65)+.6;ae+=(wt()-.5)*.7+(me-ae)*.25,Jt+=Math.cos(ae)*9,ne+=Math.sin(ae)*9;let Ge=-Math.sin(ae),rn=Math.cos(ae);He.push([Jt+Ge*$e,ne+rn*$e]),Ae.unshift([Jt-Ge*$e*.6,ne-rn*$e*.6])}mt.beginPath(),[...He,...Ae].forEach(([be,_e],$e)=>$e?mt.lineTo(be,_e):mt.moveTo(be,_e)),mt.closePath(),mt.fillStyle="rgba(168,154,142,.55)",mt.fill(),mt.beginPath(),He.forEach(([be,_e],$e)=>$e?mt.lineTo(be,_e):mt.moveTo(be,_e)),mt.strokeStyle="rgba(128,108,94,.6)",mt.lineWidth=1.8,mt.stroke()};for(let Jt=0;Jt<4;Jt++)for(let ne=0;ne<4;ne++){let ae=Jt*512,oe=ne*512;if(mt.save(),mt.beginPath(),mt.rect(ae,oe,512,512),mt.clip(),mt.fillStyle=ft.base[Math.floor(wt()*ft.base.length)],mt.fillRect(ae,oe,512,512),H==="marmur"){let se=(wt()<.7?.95:2.2)+(wt()-.5)*.4;qt(ae+wt()*512*.45,oe-10,se,512*(.8+wt()*.6),13),wt()<.75&&qt(ae+wt()*512,oe+wt()*512*.4,se+.3,512*(.4+wt()*.5),7);for(let me=0;me<2;me++)qt(ae+wt()*512,oe+wt()*512,se-.8+wt(),512*(.2+wt()*.4),1.5)}else if(H==="beton"){for(let se=0;se<26;se++)zt(ae+wt()*512,oe+wt()*512,512*(.08+wt()*.25),512*(.06+wt()*.18),wt()<.5?"128,119,110":"214,208,199",.09);mt.fillStyle="rgba(96,88,80,.22)";for(let se=0;se<160;se++)mt.fillRect(ae+wt()*512,oe+wt()*512,1.5,1.5)}mt.restore()}mt.fillStyle=ft.joint;for(let Jt=0;Jt<=4;Jt++)mt.fillRect(Jt*512-ft.jointPx/2,0,ft.jointPx,2048),mt.fillRect(0,Jt*512-ft.jointPx/2,2048,ft.jointPx);return gt},Z=H=>{let ft=new En(N[H]?k(N[H]):tt(H,it[H]));return ft.colorSpace=pe,ft.wrapS=ft.wrapT=Mn,ft.anisotropy=8,ft},Y=Object.fromEntries([...Object.keys(N),...Object.keys(it)].map(H=>[H,Z(H)])),q=new Map;for(let H of Bi){let[ft,dt,yt,gt]=H.rect,bt=[H.poly||[[ft,dt],[yt,dt],[yt,gt],[ft,gt]],...(H.progi||[]).map(([me,He,Ae,sn])=>[[me,He],[Ae,He],[Ae,sn],[me,sn]])],wt=new Si(bt.map(me=>new Pe(me.map(([He,Ae])=>new Nt(He,-Ae))))).rotateX(-Math.PI/2),zt=wt.attributes.uv,qt=wt.attributes.position,Jt=W,[ne,ae]=it[H.floor]?.origin||[0,0];for(let me=0;me<zt.count;me++)zt.setXY(me,(qt.getX(me)-ne)/Jt,(qt.getZ(me)-ae)/Jt);let oe=new ue({map:Y[H.floor],roughness:.85}),se=T(wt,oe,!1);se.receiveShadow=!0,se.position.y=.3,se.userData.tap=["room",H.id],q.set(H.id,se),H.id==="wc"&&R.push(se.material),r&&d.add(pt(o[H.id]||H.name,...H.label||[(ft+yt)/2,(dt+gt)/2]))}let V=zp({root:d,mat:y,wallHeight:e,ambient:_,floor:q.get("sypialnia").material}),X=Gp({root:d,mat:y,wallHeight:e,ambient:_,floor:q.get("pokoj_pn").material}),Q=Vp({root:d,mat:y,wallHeight:e,ambient:_,floor:q.get("pokoj_pd").material}),G=Wp({root:d,mat:y,wallHeight:e,ambient:_,floor:q.get("lazienka").material}),U=Xp({root:d,mat:y,wallHeight:e,ambient:_,floor:q.get("wiatrolap").material}),B=qp({root:d,mat:y,wallHeight:e,ambient:_,floor:q.get("garderoba").material}),at=jp({root:d,mat:y,wallHeight:e,ambient:_,floors:["salon","jadalnia","kuchnia","przedpokoj"].map(H=>q.get(H).material)});hm(T,m),um(T,m);let et=Kp(d,m),xt=()=>{C.refreshShadows(),V.refreshShadows(),X.refreshShadows(),Q.refreshShadows(),G.refreshShadows(),U.refreshShadows(),B.refreshShadows(),at.refreshShadows()};function pt(H,ft,dt){let yt=document.createElement("canvas"),gt=yt.getContext("2d"),mt="600 40px system-ui, sans-serif";gt.font=mt,yt.width=Math.ceil(gt.measureText(H).width)+36,yt.height=60,gt.font=mt,gt.fillStyle="rgba(25,30,38,.72)",gt.beginPath(),gt.roundRect(0,0,yt.width,60,30),gt.fill(),gt.fillStyle="#fff",gt.textAlign="center",gt.textBaseline="middle",gt.fillText(H,yt.width/2,32);let bt=new En(yt);bt.colorSpace=pe;let wt=new Go(new $r({map:bt,depthTest:!1}));return wt.position.set(ft,e,dt),wt.scale.set(yt.width*.42,yt.height*.42,1),wt.renderOrder=10,wt}let _t=(H,ft)=>{let dt=document.createElement("canvas");dt.width=dt.height=256;let yt=dt.getContext("2d");yt.fillStyle=H,yt.fillRect(0,0,256,256);let gt=7,mt=()=>(gt=gt*16807%2147483647)/2147483647;for(let bt=0;bt<90;bt++){let wt=mt()*256,zt=.6+mt()*2.2,qt=mt()*6-3;yt.strokeStyle=ft[bt%ft.length],yt.lineWidth=zt,yt.globalAlpha=.25+mt()*.5,yt.beginPath(),yt.moveTo(wt,0),yt.bezierCurveTo(wt+qt,80,wt-qt,170,wt,256),yt.stroke()}return dt},nt=(H,ft)=>{let dt=new En(H);return dt.colorSpace=pe,dt.wrapS=dt.wrapT=Mn,dt.repeat.set(...ft),new ue({map:dt,roughness:.6})},st=_t("#b57d35",["#8a5418","#d29c4e","#70420f"]),L=_t("#f3f0ec",["#dfdad4","#fcfbf9","#cdc7c0"]),I=m.apply(nt(st,[1/90,1/90])),O=m.apply(nt(st,[1,1])),$=nt(L,[1/100,1/100]),j=y(11842480,{metalness:.15,roughness:.4}),rt=(H,ft,dt,yt,gt,mt,bt,wt)=>{let zt=new Pe;zt.moveTo(ft,0),zt.lineTo(ft,Dn),zt.lineTo(dt,Dn),zt.lineTo(dt,0),zt.lineTo(gt,0),zt.lineTo(gt,Dn-5),zt.lineTo(yt,Dn-5),zt.lineTo(yt,0),zt.closePath();let qt=new Ve(zt,{depth:bt-mt,bevelEnabled:!1}),Jt=T(qt,wt);H?Jt.position.z=mt:(Jt.rotation.y=-Math.PI/2,Jt.position.x=bt)},lt=(H,ft,dt,yt,gt,mt,bt)=>{let wt=new Pe,zt=5,qt=Dn+zt;wt.moveTo(ft-zt,0),wt.lineTo(ft-zt,qt),wt.lineTo(dt+zt,qt),wt.lineTo(dt+zt,0),wt.lineTo(gt,0),wt.lineTo(gt,Dn-5),wt.lineTo(yt,Dn-5),wt.lineTo(yt,0),wt.closePath();let Jt=T(new Ve(wt,{depth:1.2,bevelEnabled:!1}),$),ne=bt>0?mt:mt-1.2;Jt.userData.wall=[H?1:0,mt],H?Jt.position.z=ne:(Jt.rotation.y=-Math.PI/2,Jt.position.x=ne+1.2)},Ct=Dn-6,z=.155,J=[[.179,.206],[.327,.353],[.472,.501],[.619,.649],[.766,.797]],P=new ue({color:15923450,emissive:14675698,emissiveIntensity:.32,transparent:!0,opacity:.9,roughness:.3}),St=H=>{let yt=document.createElement("canvas");yt.width=512,yt.height=1280;let gt=yt.getContext("2d"),mt=z*512;for(let wt=0;wt<1280;wt+=160)gt.save(),gt.translate(0,wt+160),gt.rotate(-Math.PI/2),gt.drawImage(L,0,0,160,512),gt.restore();for(let wt of[0,512-mt])gt.drawImage(L,0,0,80,256,wt,0,mt,1280);let bt=(wt,zt=.45,qt=2)=>{gt.fillStyle=`rgba(70,64,58,${zt})`,gt.fillRect(mt,wt,512-2*mt,qt)};return bt(.061*1280),bt(.916*1280),gt.fillStyle="rgba(60,55,50,.7)",gt.fillRect(mt-1,0,3,1280),gt.fillRect(512-mt-2,0,3,1280),J.slice(H).forEach(([wt,zt])=>{gt.fillStyle="rgba(95,86,78,.10)",gt.fillRect(mt,wt*1280,512-2*mt,(zt-wt)*1280),bt(wt*1280,.65,3),bt(zt*1280,.65,3)}),yt},ct=new Map,Lt=(H,ft)=>{let dt=new Ce,yt=new Pe,gt=z*H;yt.moveTo(0,0),yt.lineTo(H,0),yt.lineTo(H,Ct),yt.lineTo(0,Ct),yt.closePath();for(let[bt,wt]of J.slice(0,ft)){let zt=Ct*(1-bt),qt=Ct*(1-wt),Jt=new On;Jt.moveTo(gt,qt),Jt.lineTo(gt,zt),Jt.lineTo(H-gt,zt),Jt.lineTo(H-gt,qt),Jt.closePath(),yt.holes.push(Jt);let ne=new ze(new Le(H-2*gt,zt-qt,1.2),P);ne.position.set(H/2,(qt+zt)/2,0),dt.add(ne)}ct.has(ft)||ct.set(ft,St(ft));let mt=new ze(new Ve(yt,{depth:4,bevelEnabled:!1}).translate(0,0,-2),nt(ct.get(ft),[1/H,1/Ct]));return mt.material.map.anisotropy=8,mt.castShadow=mt.receiveShadow=!0,dt.add(mt),dt},Mt=(H,ft,dt)=>(H.userData.tap=[ft,dt],H),Ot=new Map;for(let H of ar){let ft=H.closed[0]!==0,[dt,yt]=H.hinge,gt=or.find(([be,_e,$e,Ge])=>dt>=be&&dt<=$e&&yt>=_e&&yt<=Ge),mt=ft?dt:yt,bt=mt+(ft?H.closed[0]:H.closed[1])*H.w,wt=ft?yt:dt,zt=-(ft?H.swing[1]:H.swing[0]),qt=ft?gt[3]-gt[1]:gt[2]-gt[0],Jt=H.exterior?12:qt,[ne,ae]=[wt,wt+zt*Jt].sort((be,_e)=>be-_e),[oe,se]=ft?[gt[0],gt[2]]:[gt[1],gt[3]];if(rt(ft,oe,se,Math.min(mt,bt),Math.max(mt,bt),ne,ae,H.exterior?y(3093559):$),!H.exterior)for(let[be,_e]of[[ne,-1],[ae,1]])lt(ft,oe,se,Math.min(mt,bt),Math.max(mt,bt),be,_e);let me=Mt(new Ce,"door",H.id);me.position.set(dt,0,yt),me.userData.wall=[ft?1:0,wt],d.add(me);let He=Math.atan2(-H.closed[1],H.closed[0]),Ae=-Math.sign(Math.sin(He)*H.swing[0]+Math.cos(He)*H.swing[1]),sn=(be,_e,$e,Ge,rn)=>{let dn=new ze(be,_e);dn.position.set($e,Ge,rn),dn.castShadow=dn.receiveShadow=!0,me.add(dn)};if(H.exterior){sn(new Le(H.w,Ct,4),y(3685954),H.w/2,Ct/2+.8,Ae*2);let be=(Ge,rn,dn)=>sn(new Ve(new Pe(Ge.map(gr=>new Nt(...gr))),{depth:rn,bevelEnabled:!1}).translate(0,0,-rn/2),dn,0,0,Ae*2),_e=Ge=>30+22*((Ge-98)/68)**2,$e=18;for(let[Ge,rn]of[[30,58],[63,93],[99,129],[136,166]])for(let[dn,gr,yo]of[[0,4.8,y(12894909,{roughness:.4})],[3.2,5.2,y(11123910,{roughness:.12})]])be([[_e(Ge)+dn,Ge+dn],[_e(Ge)+$e-dn,Ge+dn],[_e(rn)+$e-dn,rn-dn],[_e(rn)+dn,rn-dn]],gr,yo)}else{let be=Lt(H.w,H.glass);be.position.set(0,.8,Ae*2),me.add(be)}for(let be of[-1,1]){let _e=Ae*2+be*2.4;sn(new Le(5,5,.8),j,H.w-6,105,_e),sn(new Le(5,5,.8),j,H.w-6,98,_e),sn(new Le(1.6,1.6,4),j,H.w-6,105,_e+be*2),sn(new Le(13,1.6,1.4),j,H.w-11.7,105,_e+be*4)}Ot.set(H.id,be=>{let _e=yn.degToRad(be),$e=H.closed[0]*Math.cos(_e)+H.swing[0]*Math.sin(_e),Ge=H.closed[1]*Math.cos(_e)+H.swing[1]*Math.sin(_e);me.rotation.y=Math.atan2(-Ge,$e)})}{let H=Us,ft=Lt(H.y1-H.y0,H.glass),dt=(H.y1-H.y0)/2;ft.rotation.y=-Math.PI/2,d.add(ft);let yt=T(new Le(2,30,3),j),gt=T(new Le(7.5,13,H.y1-H.y0+H.travel+6),$);gt.position.set(H.x+.2,Dn+6,(H.y0+H.y1-H.travel)/2),Mt(ft,"door",H.id),ft.userData.wall=yt.userData.wall=gt.userData.wall=[0,H.x];let mt=[-1,1].map(bt=>[bt,T(new Le(1.5,16,4),j)]);for(let[,bt]of mt)bt.userData.wall=[0,H.x];Ot.set(H.id,bt=>{let wt=(H.y0+H.y1)/2-bt*H.travel;ft.position.set(H.x+1.8,4,wt-dt);for(let[zt,qt]of mt)qt.position.set(H.x-.7,Dn-1,wt+zt*28);yt.position.set(H.x-1,103,wt+dt-6)})}let Bt=new ue({color:10474741,transparent:!0,opacity:.32,roughness:.1,depthWrite:!1}),Gt=y(15921388,{roughness:.4}),F=(H,ft,dt,yt,gt=[[dt,H-dt]])=>{let mt=new Pe;mt.moveTo(0,0),mt.lineTo(H,0),mt.lineTo(H,ft),mt.lineTo(0,ft),mt.closePath();for(let[wt,zt]of gt){let qt=new On;qt.moveTo(wt,dt),qt.lineTo(wt,ft-dt),qt.lineTo(zt,ft-dt),qt.lineTo(zt,dt),qt.closePath(),mt.holes.push(qt)}let bt=new ze(new Ve(mt,{depth:yt,bevelEnabled:!1}).translate(0,0,-yt/2),I);return bt.castShadow=bt.receiveShadow=!0,bt},w=(H,ft)=>{let dt=new ze(new We(H,ft),Bt);return dt.position.set(H/2,ft/2,0),dt},ht=(H,ft,dt,yt,gt,mt,bt,wt)=>{let zt=new ze(new Le(ft,dt,yt),wt);return zt.position.set(gt,mt,bt),zt.castShadow=zt.receiveShadow=!0,H.add(zt),zt},Et=(()=>{let H=document.createElement("canvas");H.width=256,H.height=32;let ft=H.getContext("2d");return ft.drawImage(st,0,0,256,256,0,0,256,32),ft.fillStyle="rgba(255,230,180,.35)",ft.fillRect(0,2,256,5),ft.fillStyle="rgba(50,25,0,.55)",ft.fillRect(0,26,256,6),H})();for(let H of xi){let[ft,dt,yt,gt]=H.rect,mt=H.outer==="n"||H.outer==="s",bt=mt?yt-ft:gt-dt,wt=H.z1-H.z0,zt=Mt(new Ce,"shutter",H.id),[qt,Jt,ne]={n:[ft,dt,0],s:[yt,gt,Math.PI],e:[yt,dt,-Math.PI/2],w:[ft,gt,Math.PI/2]}[H.outer];zt.position.set(qt,H.z0,Jt),zt.rotation.y=ne,zt.userData.wall=mt?[1,dt]:[0,ft],d.add(zt);let ae=H.outer==="s"||H.outer==="w",oe=H.sashes.length,se=bt/oe,me=H.sashes.map((Ge,rn)=>[rn*se,(rn+1)*se]),He=F(bt,wt,6,7,me.map(([Ge,rn],dn)=>[Ge+(dn?3:6),rn-(dn<oe-1?3:6)]));He.position.z=H.depth,zt.add(He),H.sashes.forEach((Ge,rn)=>{let[dn,gr]=me[ae?oe-1-rn:rn],yo=dn+(dn===0?4:1),xf=gr-(gr===bt?4:1),Ua=xf-yo,Oa=wt-8;if(!Ge){let Fa=w(Ua,Oa);Fa.position.set((yo+xf)/2,wt/2,H.depth),zt.add(Fa);return}let vo=Mt(new Ce,"window",Ge);vo.position.set(yo,4,H.depth+(H.psk?7.5:4.5));let jm=F(Ua,Oa,H.psk?8:7,5);vo.add(jm,w(Ua,Oa));let Jm=dn===0&&oe>1?Ua-3.5:3.5;ht(vo,2,12,2.5,Jm,Math.min(Oa*.45,100),4,j),zt.add(vo),Ot.set(`okno:${Ge}`,Fa=>{vo.rotation.x=yn.degToRad(Fa)})});let Ae=Math.min(17,wt*.22),sn=H.depth-4.5,be=Mt(new Ce,"shutter",H.id);ht(be,bt,Ae,sn,bt/2,wt-Ae/2,sn/2,O);for(let Ge of[2,bt-2])ht(be,4,wt-Ae,5,Ge,(wt-Ae)/2,6,O);let _e=new En(Et);_e.colorSpace=pe,_e.wrapS=_e.wrapT=Mn;let $e=ht(be,bt-6,1,2,bt/2,0,6,m.apply(new ue({map:_e,roughness:.6})));if(zt.add(be),Ot.set(`roleta:${H.id}`,Ge=>{let rn=Math.max(0,Math.min(1,Ge))*(wt-Ae);$e.visible=rn>.5,$e.scale.y=Math.max(rn,.5),$e.position.y=wt-Ae-rn/2,_e.repeat.set(1,rn/5.5)}),H.z0>0){let Ge=mt?gt-dt:yt-ft;ht(zt,bt+8,3,14,bt/2,1.5,Ge+2,H.id.startsWith("pokoj_")?O:Gt)}}let Tt=new ra(16777215,10131087,1.9);p.add(Tt);let Pt=new io(16774374,1.15);Pt.position.set(-600,1400,700),Pt.castShadow=!0,Pt.shadow.mapSize.set(2048,2048),Object.assign(Pt.shadow.camera,{left:-950,right:950,top:950,bottom:-950,near:200,far:3200}),Pt.shadow.bias=-4e-4,Pt.shadow.normalBias=1.2,p.add(Pt);let Ft=new io(16777215,.75);Ft.position.set(-350,1400,500),p.add(Ft);{let ft=[[2,2],[Se.w-2,2],[Se.w-2,Se.d-2],[932.5,Se.d-2],[932.5,892],[383.5,892],[383.5,Se.d-2],[2,Se.d-2]],dt=new ze(new Si(new Pe(ft.map(([yt,gt])=>new Nt(yt,-gt)))).rotateX(-Math.PI/2),new ln({colorWrite:!1,depthWrite:!1,side:Ee}));if(dt.position.set(-Se.w/2,e-.8,-Se.d/2),a&&(dt.scale.x=-1,dt.position.x*=-1),dt.castShadow=!0,p.add(dt),h!==void 0){let yt=ei.over,gt=new Pe([[-yt,-yt],[Se.w+yt,-yt],[Se.w+yt,Se.d+yt],[-yt,Se.d+yt]].map(([zt,qt])=>new Nt(zt,-qt)));gt.holes.push(new On(ft.map(([zt,qt])=>new Nt(zt,-qt))));let mt=new ze(new Si(gt).rotateX(-Math.PI/2),dt.material);mt.position.copy(dt.position).setY(ei.soffit),mt.scale.copy(dt.scale),mt.castShadow=!0;let bt=[];for(let{dir:zt,pts:qt}of of(e)){let[Jt,ne]=[0,1].map(se=>(qt[0][se]+qt[2][se])/2),ae=[Jt+zt[0]*5,ne+zt[1]*5];if(!zt[2]&&qt.some(se=>se[2]>0)&&(ae[0]<0||ae[1]<0||ae[0]>Se.w||ae[1]>Se.d||ae[0]>383.5&&ae[0]<932.5&&ae[1]>894))for(let se of[0,1,2,0,2,3])bt.push(qt[se][0]-zt[0]*4,qt[se][2],qt[se][1]-zt[1]*4)}let wt=new ze(new Be().setAttribute("position",new he(bt,3)),dt.material);wt.position.copy(dt.position).setY(0),wt.scale.copy(dt.scale),wt.castShadow=!0,p.add(mt,wt)}}let vt=new Gn(24,1,100,2e4),It=[];for(let H of[-Se.w/2,Se.w/2])for(let ft of[-Se.d/2-260,Se.d/2+120])for(let dt of[-47,e])It.push(new Bs(H,dt,ft));let Wt=[];{let H=Se.w/2+ei.over+5,ft=Se.d/2+ei.over+5;for(let dt of[-H,H])for(let yt of[-ft,ft])for(let gt of[-47,ei.fascia])Wt.push(new Bs(dt,gt,yt));for(let dt of[-190,190])Wt.push(new Bs(dt,627,0))}let Zt=!1,ot=!1,Ut=new Bs(0,0,-50),Ht=3e3,Xt=(H,ft)=>{let dt=yn.degToRad(H),yt=yn.degToRad(ft);vt.position.set(Math.sin(yt)*Math.cos(dt),Math.sin(dt),Math.cos(yt)*Math.cos(dt)).multiplyScalar(Ht).add(Ut),vt.lookAt(Ut),vt.updateMatrixWorld()},jt=50,Kt=H=>{let[ft,dt,yt,gt]=kt.rect,mt=[];for(let bt of[ft,yt])for(let wt of[dt,gt])for(let zt of[0,e])mt.push(d.localToWorld(new Bs(bt,zt,wt)));d.localToWorld(Ut.set((ft+yt)/2,e*.36,(dt+gt)/2)),Ht=1500;for(let bt=0;bt<6;bt++){let wt=0;for(let zt=0;zt<360;zt+=30){Xt(jt,zt);for(let qt of mt){let Jt=qt.clone().project(vt);wt=Math.max(wt,Math.abs(Jt.x),Math.abs(Jt.y))}}Ht*=wt/.9}Xt(jt,H)},ge=()=>{if(kt)return Kt(mn.getAzimuthalAngle()*yn.RAD2DEG);let H=Zt?9:n,ft=Zt?24:s,dt=Zt?Wt:It;Ut.set(0,0,-50);for(let yt=0;yt<8;yt++){Xt(H,ft);let gt=dt.map(Jt=>Jt.clone().project(vt)),mt=gt.map(Jt=>Jt.x),bt=gt.map(Jt=>Jt.y),wt=(Math.max(...mt)+Math.min(...mt))/2,zt=(Math.max(...bt)+Math.min(...bt))/2,qt=Math.tan(yn.degToRad(vt.fov/2))*Ht;Ut.addScaledVector(new Bs().setFromMatrixColumn(vt.matrixWorld,0),wt*qt*vt.aspect),Ut.addScaledVector(new Bs().setFromMatrixColumn(vt.matrixWorld,1),zt*qt),Ht*=Math.max((Math.max(...mt)-Math.min(...mt))/2,(Math.max(...bt)-Math.min(...bt))/2)/.96}Xt(H,ft)},Vt=0,fe=()=>{Vt||(Vt=requestAnimationFrame(()=>{Vt=0,xo()}))},le=d.children.filter(H=>H.isSprite),kt=null,Te=0,Qe=0;p.traverse(H=>{H.isLight&&H.layers.enable(1)});let Zn=[[1,0],[0,1],[-1,0],[0,-1]].map(([H,ft])=>new jn(new Bs(H,0,ft),0)),fr=new ze(new We(2,2),new Mi({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{a:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float a;void main(){gl_FragColor=vec4(.035,.045,.06,a);}"}));fr.frustumCulled=!1;let dr=new js;dr.add(fr);let Pa=[],fo=[];d.updateWorldMatrix(!0,!0);{let H=d.matrixWorld.clone().invert(),ft=new vi;d.traverse(yt=>{yt.isMesh&&!yt.userData.solid&&(ft.setFromObject(yt).applyMatrix4(H),fo.push({o:yt,a:[ft.min.x,ft.min.z],z:[ft.min.y,ft.max.y],b:[ft.max.x,ft.max.z]}))});let dt=yt=>{if(yt.isMesh&&!yt.userData.wall&&!yt.userData.keep){let{min:gt,max:mt}=ft.setFromObject(yt).applyMatrix4(H),bt=gt.y>20&&af((gt.x+mt.x)/2,(gt.z+mt.z)/2,20),wt=bt&&dh(bt).rect;wt&&[[mt.x-wt[0],gt.x-wt[0]],[mt.z-wt[1],gt.z-wt[1]],[wt[2]-gt.x,wt[2]-mt.x],[wt[3]-gt.z,wt[3]-mt.z]].forEach(([zt,qt],Jt)=>{zt>0&&(zt<3.95||zt<12&&zt+qt<1)&&(yt.userData.wall=[Jt%2,wt[Jt]])})}yt.userData.wall?Pa.push(yt):yt.children.forEach(dt)};dt(d)}let po=new js,wi=po.add(new Ce).children[0];wi.matrixAutoUpdate=!1,wi.matrix.copy(d.matrixWorld);let pr=[0,1,2,3].map(()=>{let H=new ze(new We(1,e),new ln({color:4146509,side:Ee}));return H.visible=!1,wi.add(H),H}),mo=H=>{let ft=H.userData.wall;return ft&&[ft[0],ft[0]+2].some(dt=>kt.near[dt]&&Math.abs(ft[1]-kt.rect[dt])<40)},go=()=>{let H=d.worldToLocal(vt.position.clone()),{rect:ft,walls:dt}=kt;kt.near=[],kt.at=[],Zn.forEach((yt,gt)=>{let mt=gt<2?-1:1,bt=mt*((gt%2?H.z:H.x)-ft[gt])>0,wt=ft[gt]+mt*(bt?dt[gt]?-.2:0:dt[gt]&&dt[gt]-.3);kt.near[gt]=bt,kt.at[gt]=wt,yt.normal.set(gt%2?0:-mt,0,gt%2?-mt:0),yt.constant=mt*wt,yt.applyMatrix4(d.matrixWorld)})},Gs=66,Ia=96,mr=new Map,Vs=(H,ft)=>{let dt=H+ft,{rect:yt,walls:gt}=dh(H),mt=ft%2;if(mr.has(dt))return mr.get(dt);let bt=oe=>ft<2?oe.b[mt]-yt[ft]:yt[ft]-oe.a[mt],wt=oe=>ft<2?oe.a[mt]-yt[ft]:yt[ft]-oe.b[mt],zt=(oe,se)=>(oe.a[se]+oe.b[se])/2,qt=(oe,se,me)=>Math.min(oe.b[me],se.b[me])-Math.max(oe.a[me],se.a[me]),Jt=gt[ft]?fo.filter(oe=>oe.z[1]>4&&oe.z[0]<215&&bt(oe)>0&&bt(oe)<=Ia&&[0,1].every(se=>zt(oe,se)>yt[se]&&zt(oe,se)<yt[se+2])):[],ne=new Set(Jt.filter(oe=>oe.z[1]>90&&oe.z[0]<150&&(bt(oe)<=Gs||wt(oe)<8)));for(let oe=!0;oe;){oe=!1;for(let se of Jt){if(ne.has(se))continue;let me=He=>[0,1].every(Ae=>zt(se,Ae)>He.a[Ae]-3&&zt(se,Ae)<He.b[Ae]+3)||bt(se)<=Gs&&[0,1].every(Ae=>qt(se,He,Ae)>Math.min(1,(se.b[Ae]-se.a[Ae])/2));[...ne].some(me)&&(ne.add(se),oe=!0)}}let ae=[...ne].map(oe=>oe.o);return mr.set(dt,ae),ae},La=()=>new Set(kt.near.flatMap((H,ft)=>H?Vs(kt.id,ft):[])),Da=H=>{let ft=[...new Set([...H].flatMap(dt=>dt.material))].map(dt=>[dt,{blending:dt.blending,blendSrc:dt.blendSrc,blendDst:dt.blendDst,blendSrcAlpha:dt.blendSrcAlpha,blendDstAlpha:dt.blendDstAlpha,blendAlpha:dt.blendAlpha,colorWrite:dt.colorWrite,depthWrite:dt.depthWrite}]);vt.layers.set(1);for(let[dt]of ft)Object.assign(dt,{colorWrite:!1,depthWrite:!0});f.render(p,vt);for(let[dt,yt]of ft)Object.assign(dt,{colorWrite:yt.colorWrite,depthWrite:!1,blending:nc,blendSrc:rc,blendDst:oc,blendSrcAlpha:ic,blendDstAlpha:sc,blendAlpha:.3});f.render(p,vt);for(let[dt,yt]of ft)Object.assign(dt,yt);vt.layers.set(0)},xo=()=>{if(f.render(p,vt),!kt||!Te)return;go();let H=f.shadowMap.autoUpdate;f.autoClear=!1,f.shadowMap.autoUpdate=!1,fr.material.uniforms.a.value=.74*Te,f.render(dr,vt),f.clearDepth(),f.clippingPlanes=Zn;let ft=Pa.filter(gt=>gt.visible&&mo(gt));ft.forEach(gt=>{gt.visible=!1});let dt=0;for(let gt=0;gt<4;gt++)for(let mt of[(gt+1)%4,(gt+3)%4]){if(kt.near[gt]||!kt.walls[gt]||!kt.near[mt]||!kt.walls[mt])continue;let bt=pr[dt++],wt=gt<2?-1:1,zt=kt.rect[gt]+wt*(kt.walls[gt]-.8)/2,qt=kt.at[mt]+(mt<2?-.05:.05);bt.scale.x=kt.walls[gt]+.8,bt.rotation.y=gt%2?Math.PI/2:0,bt.position.set(gt%2?qt:zt,e/2,gt%2?zt:qt),bt.visible=!0}let yt=La();yt.forEach(gt=>gt.layers.set(1)),f.render(p,vt),yt.size&&Da(yt),yt.forEach(gt=>gt.layers.set(0));for(let gt of ft)gt.visible=!0;f.clippingPlanes=[],f.render(po,vt);for(let gt of pr)gt.visible=!1;f.autoClear=!0,f.shadowMap.autoUpdate=H},mn=new nh(vt,f.domElement);mn.enabled=l,mn.enablePan=!1,mn.minPolarAngle=.02,mn.maxPolarAngle=Math.PI/2.6,mn.addEventListener("change",fe);let Na=()=>{mn.maxPolarAngle=Zt?yn.degToRad(99):kt?yn.degToRad(84):Math.PI/2.6,mn.minDistance=kt?Ht*.35:0,mn.maxDistance=kt?Ht*1.4:1/0},yh=()=>{let H=new Rs().setFromVector3(vt.position.clone().sub(mn.target));return{t:mn.target.clone(),r:H.radius,el:90-H.phi*yn.RAD2DEG,az:H.theta*yn.RAD2DEG}},_o=(H,ft=!0)=>{cancelAnimationFrame(Qe),Qe=0;let dt=yh(),yt=Te,gt=H?1:0,mt=kt;kt=H?{id:H,...dh(H)}:null,ut=!1,ge();let bt={t:Ut.clone(),r:Ht,el:H?jt:n,az:H?Bi.find(Jt=>Jt.id===H).view??dt.az:s};bt.az=dt.az+((bt.az-dt.az+540)%360+360)%360-180,kt??=mt,le.forEach(Jt=>{Jt.visible=!H&&!Zt});let wt=performance.now(),zt=yn.lerp,qt=Jt=>{let ne=ft?Math.min(1,Math.max(0,Jt-wt)/650):1,ae=ne*ne*(3-2*ne);if(Ut.lerpVectors(dt.t,bt.t,ae),Ht=zt(dt.r,bt.r,ae),Te=zt(yt,gt,ae),Xt(zt(dt.el,bt.el,ae),zt(dt.az,bt.az,ae)),ne<1){mn.enabled=!1,Qe=requestAnimationFrame(qt),xo();return}Qe=0,H||(kt=null),mn.target.copy(Ut),Na(),mn.enabled=l,mn.update(),fe()};qt(wt)},D=0,ut=!1;mn.addEventListener("start",()=>{ut=!0});let Dt=()=>{let H=i.clientWidth,ft=i.clientHeight;!H||!ft||(f.setSize(H,ft),vt.aspect=H/ft,vt.updateProjectionMatrix(),!ut&&!Qe&&(ge(),mn.target.copy(Ut),Na(),mn.update()),fe())},At=mm({wash:m,oak:st,wallHeight:e}),Rt=h===void 0?null:cm(d,e),$t={},re={},Yt=new Map,Qt=null,de=null,xe=!0;Rt&&(Rt.cover(d),Rt.cover(At.group),Object.assign(Pt.shadow.camera,{left:-1010,right:1010,top:1010,bottom:-1010}));let De=new ee(10335452),ce=new ee(16777215),Ie=new ee(14673646),an=new ee(15791615),tn=()=>{let{azimuth:H,elevation:ft,weather:dt}=Qt,yt=nm(ft,dt),gt=Rt.uniforms;xe&&(de=om($t,re),Rt.fill(de),xe=!1);let mt=an.clone().lerp(Ie,dt.clouds);if(gt.uDark.value.copy(De).lerp(ce,yt.dusk*.6).multiplyScalar(.33),gt.uDayIn.value.copy(mt).multiplyScalar(yt.day*.78),gt.uDayOut.value.copy(De).multiplyScalar(.263*(1-yt.dusk)).add(mt.multiplyScalar(yt.day)),Tt.intensity=1.9,Tt.color.set(16777215),Ft.intensity=.75,P.emissiveIntensity=.32*(.35+.65*yt.day),ft>-.6){let[bt,wt,zt]=tm(H,Math.max(ft,.5),h);Pt.position.set(a?-bt:bt,wt,zt).multiplyScalar(1700),Pt.color.set(16774114).lerp(new ee(16751698),yt.warm**2),Pt.intensity=2.3*yt.direct}else Pt.position.set(-600,1400,700),Pt.color.set(11453678),Pt.intensity=.22*(1-yt.dusk);for(let[bt,wt]of Yt){let zt=Bi.find(Jt=>Jt.id===bt),qt=.33+.78*yt.day*am(de,zt.rect);if(Math.abs((g[bt]??1)-qt)>.02){g[bt]=qt;for(let Jt of wt.values())Jt()}}},Ye=(H,ft,dt)=>{Rt&&(Yt.has(H)||Yt.set(H,new Map),Yt.get(H).set(ft,dt)),dt()},In={lustro_wc:"wc",sypialnia_1:"sypialnia",sypialnia_2:"sypialnia",panele_pn:"pokoj_pn",pasek_pd:"pokoj_pd"},ie=()=>{if(Qt)return tn();let H=Zt&&ot;Tt.intensity=H?.5:1.9,Tt.color.set(H?10335452:16777215),Pt.intensity=H?.22:1.15,Pt.color.set(H?11453678:16774374),Ft.intensity=H?.1:.75},Un=H=>{H!==Zt&&(kt&&_o(null,!1),Zt=H,H?d.add(At.group):d.remove(At.group),le.forEach(ft=>{ft.visible=!H}),m.uniforms.uOutside.value=H?1:0,xt(),ie(),ut=!1,Dt())},ke=new ResizeObserver(Dt);ke.observe(i);let Gi=new ha,gn=null,Ws=0;return f.domElement.addEventListener("pointerdown",H=>{gn=[H.clientX,H.clientY],Ws=H.timeStamp}),f.domElement.addEventListener("pointerup",H=>{if(!gn||Math.hypot(H.clientX-gn[0],H.clientY-gn[1])>6)return;let ft=f.domElement.getBoundingClientRect();if(Gi.setFromCamera(new Nt((H.clientX-ft.left)/ft.width*2-1,1-(H.clientY-ft.top)/ft.height*2),vt),Qe)return;kt&&go();let dt=kt?La():null,yt=bt=>{if(dt.has(bt))return!0;for(;bt;bt=bt.parent)if(mo(bt))return!0;return!1},gt=bt=>{for(;bt;bt=bt.parent)if(!bt.visible)return!1;return!0},mt=Gi.intersectObjects(d.children,!0).find(bt=>!bt.object.isSprite&&gt(bt.object)&&(!kt||Zn.every(wt=>wt.distanceToPoint(bt.point)>=0)&&!yt(bt.object)));if(mt&&u&&!Zt&&!kt&&H.timeStamp-Ws<500){let bt=mt.point.clone();mt.face&&bt.addScaledVector(mt.face.normal.clone().transformDirection(mt.object.matrixWorld),20),d.worldToLocal(bt);let wt=af(bt.x,bt.z);wt&&u(wt);return}for(let bt=mt?.object;bt;bt=bt.parent)if(bt.userData.tap){c?.(...bt.userData.tap);break}}),f.domElement.addEventListener("dblclick",()=>{ut=!1,Dt()}),{set(H,ft){if(Ot.get(H)?.(ft),xt(),Rt&&!H.startsWith("okno:")){let dt=H.startsWith("roleta:"),yt=ar.find(gt=>gt.id===H);dt?$t[H.slice(7)]=ft:re[H]=Math.min(1,.015*((yt??Us).glass??0)+(yt?ft/60:ft)),xe=!0,Qt&&!D&&(D=requestAnimationFrame(()=>{D=0,ie(),fe()}))}fe()},setNature(H){Rt&&(Qt=H,ie(),fe())},setRoomLight(H,ft,dt=[255,196,110],yt=1){let gt=q.get(H)?.material;if(!gt)return;gt.emissive.setRGB(dt[0]/255,dt[1]/255,dt[2]/255,pe),gt.emissiveMap=gt.map;let mt=ft?.25+.55*yt:0;gt.emissiveIntensity=mt*(["wc","garderoba","salon","sypialnia","pokoj_pn","pokoj_pd","lazienka","wiatrolap"].includes(H)?.08:1);let bt={wc:C.setPlafon,lazienka:G.setCeiling,wiatrolap:U.setCeiling,garderoba:B.setCeiling,salon:at.setCeiling,pokoj_pd:Q.setCeiling,pokoj_pn:X.setCeiling}[H];bt&&Ye(H,"sufit",()=>bt(ft,dt,yt)),fe()},setLamp(H,ft,dt,yt){let gt={lustro_wc:C.setLamp,panele_pn:X.setTiles,pasek_pd:Q.setStrip}[H]??(Hp.includes(H)&&((...mt)=>V.setLamp(H,...mt)));gm.includes(H)?at.setLamp(H,ft,dt,yt):H==="pasek_pd"?(gt(ft,dt,yt),Ye("pokoj_pd",H,Q.adapt)):gt&&Ye(In[H],H,()=>gt(ft,dt,yt)),fe()},setPicture(H,ft){Q.setPicture(H,ft),fe()},setOutside:Un,zoomTo(H){Zt||_o(H)},setNight(H){H!==ot&&(ot=H,ie(),fe())},setOutdoor(H,ft,dt,yt){(zi.some(gt=>gt.id===H)?et:At).set(H,ft,dt,yt),fe()},setLeds(H,ft){gm.includes(H)?at.setLeds(H,ft):(H==="pasek_pd"?Q:At).setLeds(ft),fe()},setTv(H,ft){at.setTv(H,ft),fe()},setAquarium(H,ft){at.setAquarium(H,ft),fe()},setTime(H){at.setTime(H),fe()},setSeason(H){At.setSeason(H),at.setSeason(H),fe()},dispose(){ke.disconnect(),cancelAnimationFrame(Vt),cancelAnimationFrame(D),cancelAnimationFrame(Qe),mn.dispose(),f.dispose(),f.forceContextLoss(),f.domElement.remove()}}}var lf=[...ar.map(i=>({id:i.id,key:i.id,kind:"door",open:15,idle:15})),{id:Us.id,key:Us.id,kind:"door",open:.25,idle:.25},...xi.flatMap(i=>i.sashes.filter(Boolean).map(t=>({id:t,key:`okno:${t}`,kind:"window",open:i.z1-i.z0>=200?8:13,idle:0})))],cf=xi.map(i=>i.id);function ym(i,t,e){let n=e?.state;return n==="on"||n==="open"?t?.open_angle??t?.tilt_angle??i.open:n==="off"||n==="closed"||t?.entity?0:i.idle}function vm(i){let t=i?.attributes?.current_position;return typeof t=="number"?1-t/100:i?.state==="closed"?1:0}function Sm(i){let t=i?.attributes||{};return t.effect&&!/^(none|off|solid)$/i.test(t.effect)?null:t.rgb_color??[255,214,170]}function Mm(i,t){return t[i?.season]?.state==="on"}function cr(i,t){return t[i?.entity]?.state==="on"&&(!i.master||t[i.master]?.state==="on")}function bm(i,t,e){let n=t[i?.entity]?.state;return n===void 0?e:n==="below_horizon"||n==="on"}function ph(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in i&&i.BYTES_PER_ELEMENT===1}var mh=i=>i?`"${i}" `:"";function Em(i,t=""){if(typeof i!="boolean")throw new TypeError(mh(t)+"expected boolean, got type="+typeof i);return i}function hf(i,t=""){if(typeof i!="number")throw new TypeError(mh(t)+"expected number, got "+typeof i);if(!Number.isSafeInteger(i)||i<0)throw new RangeError(mh(t)+"expected integer >= 0, got "+i);return i}function ci(i,t,e=""){if(ph(i)&&(t===void 0||i.length===t))return i;t!==void 0&&hf(t,"length");let n=ph(i),s=t!==void 0?` of length ${t}`:"",r=n?`length=${i.length}`:`type=${typeof i}`,o=mh(e)+"expected Uint8Array"+s+", got "+r;throw n?new RangeError(o):new TypeError(o)}function gh(i){return new Uint32Array(i.buffer,i.byteOffset,Math.floor(i.byteLength/4))}var zs=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Wv(i){return i<<24&4278190080|i<<8&16711680|i>>>8&65280|i>>>24&255}function Xv(i){for(let t=0;t<i.length;t++)i[t]=Wv(i[t]);return i}var xh=zs?i=>i:Xv;function hr(i,t){return!i.byteLength||!t.byteLength?!1:i.buffer===t.buffer&&i.byteOffset<t.byteOffset+t.byteLength&&t.byteOffset<i.byteOffset+i.byteLength}function wm(i,t){if(i=ci(i),t=ci(t),i.length!==t.length)return!1;let e=0;for(let n=0;n<i.length;n++)e|=i[n]^t[n];return e===0}function uf(i,t,e=0){for(let n=e;n<i.length;n++)if(ph(i[n]))throw new TypeError(t?"AAD expected as a single argument":"AAD not supported")}function qv(i){if(!i)return!0;let t=new Error("cannot encrypt() twice with same key + nonce");throw Object.defineProperty(t,"code",{value:"ERR_CIPHER_ENCRYPT_TWICE"}),t}var Tm=(i,t)=>{function e(n,...s){if(ci(n,void 0,"key"),i.nonceLength!==void 0){let h=s[0];ci(h,i.varSizeNonce?void 0:i.nonceLength,"nonce"),s[0]=Cm(h)}let r=i.tagLength,o=i.nonceLength!==void 0?1:0;i.withAAD||uf(s,!1,o),i.withAAD&&s[o]!==void 0&&ci(s[o],void 0,"AAD");let a=t(n,...s),l=(h,f)=>{if(f!==void 0){if(h!==2)throw new TypeError("cipher output not supported");ci(f,void 0,"output")}},c=!1;return{encrypt(h,f){return c=qv(c),ci(h,void 0,"data"),l(a.encrypt.length,f),a.encrypt(h,f)},decrypt(h,f){if(ci(h,void 0,"data"),r&&h.length<r)throw new Error('"ciphertext" expected length >= tagLength='+r);return l(a.decrypt.length,f),a.decrypt(h,f)}}}return Object.assign(e,i),e};function Am(i,t,e=!0){if(hf(i,"expectedLength"),Em(e,"onlyAligned"),t===void 0)return new Uint8Array(i);if(ci(t,i,"output"),e&&!Rm(t))throw new Error("invalid output, must be aligned");return t}function Rm(i){return i.byteOffset%4===0}function Cm(i){ci(i);let t=new Uint8Array(i.length);return t.set(i),t}function qe(i,t){return i<<t|i>>>32-t}function ff(i,t,e,n,s){let r=Am(i,t,!1);if(t&&(hr(r,e)||hr(r,n)))throw new RangeError("output overlapping key or nonce is not supported");if(t&&s&&hr(r,s))throw new RangeError("output overlapping AAD is not supported");return r}var Pm=4194304,hi=1/4194304,Zv=1/4294967296;function Im(i,t){let e=0;for(let r=0;r<5;r++){let o=i[t+r]+e;e=Math.floor(o*hi),i[t+r]=o-e*Pm}let n=i[t+5]+e;e=Math.floor(n/1048576),i[t+5]=n-e*1048576;let s=i[t]+e*5;e=Math.floor(s*hi),i[t]=s-e*Pm;for(let r=1;r<5;r++){let o=i[t+r]+e;e=o>>>22,i[t+r]=o&4194303}n=i[t+5]+e,e=n>>>20,i[t+5]=n&1048575,s=i[t]+e*5,e=s>>>22,i[t]=s&4194303,i[t+1]+=e}function $v(i){let t=i[6],e=i[7],n=i[8],s=i[9],r=i[10],o=i[11],a=20*e,l=20*n,c=20*s,u=20*r,h=20*o;i[12]=t*t+e*h+n*u+s*c+r*l+o*a,i[13]=t*e+e*t+n*h+s*u+r*c+o*l,i[14]=t*n+e*e+n*t+s*h+r*u+o*c,i[15]=t*s+e*n+n*e+s*t+r*h+o*u,i[16]=t*r+e*s+n*n+s*e+r*t+o*h,i[17]=t*o+e*r+n*s+s*n+r*e+o*t,Im(i,12)}function df(i,t,e){let n=i[0],s=i[1],r=i[2],o=i[3],a=i[4],l=i[5],c=i[6],u=i[7],h=i[8],f=i[9],p=i[10],d=i[11],v=i[12],m=i[13],g=i[14],_=i[15],E=i[16],y=i[17],T=20*u,M=20*h,x=20*f,S=20*p,A=20*d,b=20*m,R=20*g,C=20*_,N=20*E,W=20*y;for(let k=0;k<e;k+=8){let it=t[k],tt=t[k+1],Z=t[k+2],Y=t[k+3],q=t[k+4],V=t[k+5],X=t[k+6],Q=t[k+7];n+=it&4194303,s+=(it>>>22|tt<<10)&4194303,r+=(tt>>>12|Z<<20)&4194303,o+=Z>>>2&4194303,a+=(Z>>>24|Y<<8)&4194303,l+=Y>>>14|262144;let G=q&4194303,U=(q>>>22|V<<10)&4194303,B=(V>>>12|X<<20)&4194303,at=X>>>2&4194303,et=(X>>>24|Q<<8)&4194303,xt=Q>>>14|262144,pt=n*v+s*W+r*N+o*C+a*R+l*b+G*c+U*A+B*S+at*x+et*M+xt*T,_t=n*m+s*v+r*W+o*N+a*C+l*R+G*u+U*c+B*A+at*S+et*x+xt*M,nt=n*g+s*m+r*v+o*W+a*N+l*C+G*h+U*u+B*c+at*A+et*S+xt*x,st=n*_+s*g+r*m+o*v+a*W+l*N+G*f+U*h+B*u+at*c+et*A+xt*S,L=n*E+s*_+r*g+o*m+a*v+l*W+G*p+U*f+B*h+at*u+et*c+xt*A,I=n*y+s*E+r*_+o*g+a*m+l*v+G*d+U*p+B*f+at*h+et*u+xt*c,O=pt*hi|0,$=_t*hi|0,j=nt*hi|0,rt=st*hi|0,lt=L*hi|0,Ct=I*hi|0,z=(pt&4194303)+Ct*20,J=(_t&4194303)+O,P=(nt&4194303)+$,St=(st&4194303)+j,ct=(L&4194303)+rt,Lt=(I&4194303)+lt;n=(z&4194303)+(Lt>>>22)*20,s=(J&4194303)+(z>>>22),r=(P&4194303)+(J>>>22),o=(St&4194303)+(P>>>22),a=(ct&4194303)+(St>>>22),l=(Lt&4194303)+(ct>>>22)}i[0]=n,i[1]=s,i[2]=r,i[3]=o,i[4]=a,i[5]=l}function _h(i,t,e,n,s,r=262144){let o=i[6],a=i[7],l=i[8],c=i[9],u=i[10],h=i[11],f=20*a,p=20*l,d=20*c,v=20*u,m=20*h,g=i[0]+(t&4194303),_=i[1]+((t>>>22|e<<10)&4194303),E=i[2]+((e>>>12|n<<20)&4194303),y=i[3]+(n>>>2&4194303),T=i[4]+((n>>>24|s<<8)&4194303),M=i[5]+(s>>>14|r),x=g*o+_*m+E*v+y*d+T*p+M*f,S=g*a+_*o+E*m+y*v+T*d+M*p,A=g*l+_*a+E*o+y*m+T*v+M*d,b=g*c+_*l+E*a+y*o+T*m+M*v,R=g*u+_*c+E*l+y*a+T*o+M*m,C=g*h+_*u+E*c+y*l+T*a+M*o,N=x*hi|0,W=S*hi|0,k=A*hi|0,it=b*hi|0,tt=R*hi|0,Z=C*hi|0,Y=(x&4194303)+Z*20,q=(S&4194303)+N,V=(A&4194303)+W,X=(b&4194303)+k,Q=(R&4194303)+it,G=(C&4194303)+tt;i[0]=(Y&4194303)+(G>>>22)*20,i[1]=(q&4194303)+(Y>>>22),i[2]=(V&4194303)+(q>>>22),i[3]=(X&4194303)+(V>>>22),i[4]=(Q&4194303)+(X>>>22),i[5]=(G&4194303)+(Q>>>22)}function pf(i,t,e,n,s,r){t&=268435455,e&=268435452,n&=268435452,s&=268435452,i.fill(0,0,6),i[6]=t&4194303,i[7]=(t>>>22|e<<10)&4194303,i[8]=(e>>>12|n<<20)&4194303,i[9]=n>>>2&4194303,i[10]=(n>>>24|s<<8)&4194303,i[11]=s>>>14,r&&$v(i)}function Lm(i,t,e,n){Im(i,0);let s=i[0],r=i[1],o=i[2],a=i[3],l=i[4],c=i[5],u=s+5,h=u>>>22;u&=4194303;let f=r+h;h=f>>>22,f&=4194303;let p=o+h;h=p>>>22,p&=4194303;let d=a+h;h=d>>>22,d&=4194303;let v=l+h;h=v>>>22,v&=4194303;let m=c+h;h=m>>>20,m&=1048575;let g=-h,_=~g;s=s&_|u&g,r=r&_|f&g,o=o&_|p&g,a=a&_|d&g,l=l&_|v&g,c=c&_|m&g;let E=0;for(let y=0;y<4;y++){E=(y===0?(s|r<<22)>>>0:y===1?(r>>>10|o<<12)>>>0:y===2?(o>>>20|a<<2|l<<24)>>>0:(l>>>8|c<<14)>>>0)+t[y]+Math.floor(E*Zv);let M=E|0;e[n+y*4]=M,e[n+y*4+1]=M>>>8,e[n+y*4+2]=M>>>16,e[n+y*4+3]=M>>>24}}function Ca(i,t,e,n,s,r=20){let o=i[0],a=i[1],l=i[2],c=i[3],u=t[0],h=t[1],f=t[2],p=t[3],d=t[4],v=t[5],m=t[6],g=t[7],_=s,E=e[0],y=e[1],T=e[2],M=o,x=a,S=l,A=c,b=u,R=h,C=f,N=p,W=d,k=v,it=m,tt=g,Z=_,Y=E,q=y,V=T;for(let Q=0;Q<r;Q+=2)M=M+b|0,Z=qe(Z^M,16),W=W+Z|0,b=qe(b^W,12),M=M+b|0,Z=qe(Z^M,8),W=W+Z|0,b=qe(b^W,7),x=x+R|0,Y=qe(Y^x,16),k=k+Y|0,R=qe(R^k,12),x=x+R|0,Y=qe(Y^x,8),k=k+Y|0,R=qe(R^k,7),S=S+C|0,q=qe(q^S,16),it=it+q|0,C=qe(C^it,12),S=S+C|0,q=qe(q^S,8),it=it+q|0,C=qe(C^it,7),A=A+N|0,V=qe(V^A,16),tt=tt+V|0,N=qe(N^tt,12),A=A+N|0,V=qe(V^A,8),tt=tt+V|0,N=qe(N^tt,7),M=M+R|0,V=qe(V^M,16),it=it+V|0,R=qe(R^it,12),M=M+R|0,V=qe(V^M,8),it=it+V|0,R=qe(R^it,7),x=x+C|0,Z=qe(Z^x,16),tt=tt+Z|0,C=qe(C^tt,12),x=x+C|0,Z=qe(Z^x,8),tt=tt+Z|0,C=qe(C^tt,7),S=S+N|0,Y=qe(Y^S,16),W=W+Y|0,N=qe(N^W,12),S=S+N|0,Y=qe(Y^S,8),W=W+Y|0,N=qe(N^W,7),A=A+b|0,q=qe(q^A,16),k=k+q|0,b=qe(b^k,12),A=A+b|0,q=qe(q^A,8),k=k+q|0,b=qe(b^k,7);let X=0;n[X++]=o+M|0,n[X++]=a+x|0,n[X++]=l+S|0,n[X++]=c+A|0,n[X++]=u+b|0,n[X++]=h+R|0,n[X++]=f+C|0,n[X++]=p+N|0,n[X++]=d+W|0,n[X++]=v+k|0,n[X++]=m+it|0,n[X++]=g+tt|0,n[X++]=_+Z|0,n[X++]=E+Y|0,n[X++]=y+q|0,n[X++]=T+V|0}var _s=Uint32Array.of(1634760805,857760878,2036477234,1797285236),ii=new Uint32Array(8),ki=new Uint32Array(3),Hs=new Uint32Array(4),jv=Hs.subarray(1),ks=new Uint8Array(64),nn=new Uint32Array(ks.buffer),km=new Uint8Array(4096),Dm=new Int32Array(km.buffer),ys=new Float64Array(18),ur=new Uint32Array(4),mf=new Uint8Array(16);function Sn(i,t){return i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24}var Jv=4294967294*64;function Nm(i){if(i>Jv)throw new Error("arx: counter overflow")}function Um(i,t,e){i.length!==32&&ci(i,32,"arx key");for(let n=0;n<8;n++)ii[n]=Sn(i,n*4);if(e){if(t.length!==24)throw new Error("arx: extended nonce must be 24 bytes");for(let n=0;n<4;n++)Hs[n]=Sn(t,n*4);Ca(_s,ii,jv,nn,Hs[0]),ii[0]=nn[0]-_s[0]|0,ii[1]=nn[1]-_s[1]|0,ii[2]=nn[2]-_s[2]|0,ii[3]=nn[3]-_s[3]|0,ii[4]=nn[12]-Hs[0]|0,ii[5]=nn[13]-Hs[1]|0,ii[6]=nn[14]-Hs[2]|0,ii[7]=nn[15]-Hs[3]|0,ki[0]=0,ki[1]=Sn(t,16),ki[2]=Sn(t,20)}else{if(t.length!==12)throw new Error("arx: nonce must be 12 or 16 bytes");ki[0]=Sn(t,0),ki[1]=Sn(t,4),ki[2]=Sn(t,8)}}function Om(i,t){let e=i.length,n=e-e%64,s=1;if(n>0)if(zs&&((i.byteOffset|t.byteOffset)&3)===0){let o=gh(i),a=gh(t),l=n/4;for(let c=0;c<l;c+=16,s++){Ca(_s,ii,ki,nn,s);for(let u=0;u<16;u++)a[c+u]=o[c+u]^nn[u]}}else for(let o=0;o<n;o+=64,s++){Ca(_s,ii,ki,nn,s),zs||xh(nn);for(let a=0;a<64;a++)t[o+a]=i[o+a]^ks[a]}let r=e-n;if(r>0){Ca(_s,ii,ki,nn,s),zs||xh(nn);for(let o=0;o<r;o++)t[n+o]=i[n+o]^ks[o]}}function Fm(i){let t=i.length,e=0;if(t>=128&&zs){let r=t-t%32;if((i.byteOffset&3)===0)df(ys,new Int32Array(i.buffer,i.byteOffset,r/4),r/4),e=r;else{for(;e<r;){let o=Math.min(4096,r-e);km.set(i.subarray(e,e+o)),df(ys,Dm,o>>>2),e+=o}Dm.fill(0)}}let n=t-t%16;for(;e<n;e+=16)_h(ys,Sn(i,e),Sn(i,e+4),Sn(i,e+8),Sn(i,e+12));let s=t-n;if(s>0){nn.fill(0,0,4);for(let r=0;r<s;r++)ks[r]=i[n+r];_h(ys,Sn(ks,0),Sn(ks,4),Sn(ks,8),Sn(ks,12))}}function Bm(i,t,e,n,s){let r=t?t.length:0,o=zs&&(i.length>=128||r>=128);if(s){for(let a=0;a<4;a++)ur[a]=Sn(s,16+a*4)>>>0;pf(ys,Sn(s,0),Sn(s,4),Sn(s,8),Sn(s,12),o)}else Ca(_s,ii,ki,nn,0),ur[0]=nn[4],ur[1]=nn[5],ur[2]=nn[6],ur[3]=nn[7],pf(ys,nn[0]|0,nn[1]|0,nn[2]|0,nn[3]|0,o);r>0&&Fm(t),i.length>0&&Fm(i),_h(ys,r|0,Math.floor(r/4294967296)|0,i.length|0,Math.floor(i.length/4294967296)|0),Lm(ys,ur,e,n)}function zm(i){ii.fill(0),ki.fill(0),Hs.fill(0),nn.fill(0),ys.fill(0),ur.fill(0),i&&mf.fill(0)}function Hm(i){return i===void 0?void 0:ci(i,void 0,"AAD").subarray(0,i.length)}function Kv(i){return(t,e,n,...s)=>(uf(s,!0),{encrypt(r,o){let a=Hm(n),l=r.length;Nm(l);let c=ff(l+16,o,t,e,a),u=c.subarray(0,l);try{Um(t,e,i);let h=r;return o&&hr(r,u)&&r.byteOffset<u.byteOffset&&(u.set(r),h=u),Om(h,u),Bm(u,a,c,l),c}finally{zm(!1)}},decrypt(r,o){let a=Hm(n),l=r.length-16;Nm(l);let c=ff(l,o,t,e),u=r.subarray(0,l),h=r.subarray(l);try{if(Um(t,e,i),Bm(u,a,mf,0),!wm(h,mf))throw new Error("invalid tag");let f=u;return o&&hr(u,c)&&u.byteOffset<c.byteOffset&&(c.set(u),f=c),Om(f,c),c}finally{zm(!0)}}})}var Gm=Tm({blockSize:64,nonceLength:24,tagLength:16,withAAD:!0},Kv(!0));var Vm=24,Qv=i=>{if(!/^[0-9a-f]{64}$/i.test(i))throw new Error("pictures_key: 64 znaki szesnastkowe");return Uint8Array.from(i.match(/../g),t=>parseInt(t,16))};function Wm(i,t){let e=new Uint8Array(i),n=t?Gm(Qv(t),e.subarray(0,Vm)).decrypt(e.subarray(Vm)):e;return JSON.parse(new TextDecoder().decode(n))}function Xm(i,t){let e=[...String(i).matchAll(/rgb\((\d+),(\d+),(\d+)\)/g)].map(n=>[+n[1],+n[2],+n[3]]);return e.length?t?Array.from({length:t},(n,s)=>e[Math.min(e.length-1,Math.floor((s+.5)*e.length/t))]):e:null}var tS=100,eS=6e3;function qm(i,t){let e,n,s,r=0,o=!1,a=Date.now(),l=()=>{a=Date.now();let u=new URL(`/api/wled_ws/${encodeURIComponent(i)}`,location.href);u.protocol=u.protocol==="https:"?"wss:":"ws:";let h=e=new WebSocket(u);h.onmessage=f=>{o||h!==e||(a=Date.now(),n=f.data,r||(r=setTimeout(()=>{r=0,!o&&n!==s&&t(s=n)},tS)))}},c=setInterval(()=>{if(document.hidden){a=0,e?.close();return}Date.now()-a<eS||(s&&t(s=null),e?.close(),l())},2e3);return l(),()=>{o=!0,clearInterval(c),clearTimeout(r),e?.close()}}var nS={light:"💡",input_boolean:"⚙️",sensor:"🌡️",climate:"🌡️",switch:"🔌"},iS=["light","input_boolean"];function Ym(i,{onToggle:t,onMore:e}){let n=i.appendChild(document.createElement("div"));n.className="popup",n.hidden=!0;let s=n.appendChild(document.createElement("div")),r=s.appendChild(document.createElement("header")),o=s.appendChild(document.createElement("div")),a=r.appendChild(document.createElement("b")),l=r.appendChild(Object.assign(document.createElement("button"),{type:"button",textContent:"✕"}));l.setAttribute("aria-label","Zamknij");let c=()=>{n.hidden=!0};l.onclick=c,n.onclick=d=>{d.target===n&&c()};let u=null,h=null,f=d=>{if(!d||d.state==="unavailable")return"niedostępne";let v=d.attributes||{};return v.current_temperature!==void 0?`${v.current_temperature} °C → ${v.temperature??"–"} °C`:d.state==="on"?v.brightness?`włączone, ${Math.round(v.brightness/2.55)}%`:"włączone":d.state==="off"?"wyłączone":`${d.state} ${v.unit_of_measurement??""}`.trim()},p=()=>{n.hidden||!u||(a.textContent=u.title||"Akwarium",o.replaceChildren(...(u.entities||[]).map(d=>{let{entity:v,name:m}=typeof d=="string"?{entity:d}:d,g=h?.states[v],_=v.split(".")[0],E=iS.includes(_)&&!!g,y=Object.assign(document.createElement("button"),{type:"button",className:g?.state==="on"?"row on":"row",onclick:()=>(E?t:e)(v)});for(let[T,M]of[["icon",nS[_]??"•"],["name",m||g?.attributes?.friendly_name||v],["value",f(g)]])y.appendChild(Object.assign(document.createElement("span"),{className:T,textContent:M}));return y})))};return{open(d){u=d,n.hidden=!1,p()},update(d){h=d,p()},hide:c}}var Zm=`
  .popup{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(8,11,16,.55);padding:14px;box-sizing:border-box;z-index:2}
  .popup[hidden]{display:none}
  .popup>div{width:min(420px,100%);max-height:100%;overflow:auto;box-sizing:border-box;background:#222934;border:1px solid #4a5569;border-radius:18px;padding:14px;color:#e6ebf2;font:500 15px system-ui,sans-serif}
  .popup header{display:flex;align-items:center;justify-content:space-between;padding:0 4px 10px;font-size:19px}
  .popup header button{font-size:17px;line-height:1;color:inherit;background:none;border:0;padding:10px;cursor:pointer}
  .popup .row{display:flex;align-items:center;gap:10px;width:100%;min-height:46px;margin-top:6px;padding:8px 12px;font:inherit;color:inherit;text-align:left;background:#2c3543;border:1px solid transparent;border-radius:12px;cursor:pointer}
  .popup .row.on{border-color:#4fb3bf}
  .popup .name{flex:1}.popup .value{opacity:.8;font-size:14px;text-align:right}`;var sS=[255,253,250],$m=(i,t)=>i.lamps?.[t]?.entity??(t.startsWith("sypialnia_")?i.rooms?.sypialnia?.light:void 0),rS={halogen_rogi:"Rogi",halogen_srodki:"Środki",led_front:"LED front",sople:"Sople",taras:"Taras",kinkiet_sypialnia:"Kinkiet",kinkiety_wejscie:"Wejście"},oS=["pasek_pd","pasek_salon","pasek_rtv"],gf=class extends HTMLElement{setConfig(t){for(let e of Object.keys(t.rooms||{}))if(!Bi.some(n=>n.id===e))throw new Error(`Nieznane pomieszczenie: ${e}`);for(let[e,n]of[["doors","door"],["windows","window"]])for(let s of Object.keys(t[e]||{}))if(!lf.some(r=>r.id===s&&r.kind===n))throw new Error(`Nieznane ${e}: ${s}`);for(let e of Object.keys(t.shutters||{}))if(!cf.includes(e))throw new Error(`Nieznana roleta: ${e}`);for(let e of Object.keys(t.lamps||{}))if(!Qu.includes(e))throw new Error(`Nieznana lampa: ${e}`);for(let e of Object.keys(t.outdoor||{}))if(!ah.includes(e))throw new Error(`Nieznane światło zewnętrzne: ${e}`);if(t.view&&!["inside","outside"].includes(t.view))throw new Error("view: inside albo outside");if(t.daylight&&!Number.isFinite(t.daylight.orientation))throw new Error("daylight.orientation: azymut (stopnie), w który patrzy górna krawędź rzutu");this._config=t,this._outside=t.view==="outside",this._zoom=null,this._destroy(),this.isConnected&&this._build()}set hass(t){this._hass=t,this._sync()}connectedCallback(){this._config&&!this._scene&&this._build()}disconnectedCallback(){this._destroy()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8}}static getStubConfig(){return{}}_destroy(){this._zoom=null,clearInterval(this._clock),this._nature=null,this._stopLive(),this._scene?.dispose(),this._scene=null,this._last=null}_build(){let t=this._config,e=this.shadowRoot||this.attachShadow({mode:"open"});e.innerHTML=`<style>
      :host{display:block;height:100%}
      ha-card,.wrap{display:block;width:100%;height:100%;overflow:hidden}
      .view{width:100%;height:100%;min-height:280px;aspect-ratio:${t.aspect_ratio||"4 / 3"};touch-action:none}
      ha-card{position:relative}
      .bar{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 20px)}
      .bar button{font:500 13px system-ui,sans-serif;color:#e6ebf2;background:rgba(38,45,56,.86);border:1px solid #4a5569;border-radius:16px;padding:7px 13px;cursor:pointer}
      .bar button.on{background:#e8b04a;border-color:#e8b04a;color:#1d1a12}
      .bar button[hidden],.room[hidden]{display:none}
      .room{align-self:center;margin-left:6px;pointer-events:none;font:600 17px system-ui,sans-serif;color:#e6ebf2;text-shadow:0 1px 4px #000}
      .bar .back{font-size:16px;padding:11px 20px;border-radius:22px}${Zm}
    </style><ha-card><div class="view"></div><div class="bar"></div></ha-card>`;let n=e.querySelector(".bar");this._popup=Ym(e.querySelector("ha-card"),{onToggle:r=>this._hass?.callService("homeassistant","toggle",{entity_id:r}),onMore:r=>this._moreInfo(r)});let s=(r,o)=>n.appendChild(Object.assign(document.createElement("button"),{type:"button",textContent:r,onclick:o}));this._backButton=s("← Powrót",()=>this._zoomTo(null)),this._backButton.className="back",this._roomTitle=n.appendChild(Object.assign(document.createElement("div"),{className:"room"})),this._viewButton=s("",()=>{this._outside=!this._outside,this._showView()}),this._chips=ah.filter(r=>t.outdoor?.[r]?.entity).map(r=>[r,s(rS[r],()=>this._toggle(t.outdoor[r]))]);try{this._scene=_m(e.querySelector(".view"),{wallHeight:Math.max(sh,t.wall_height??sh),elevation:t.elevation??70,azimuth:t.azimuth??0,labels:t.labels??!0,names:Object.fromEntries(Object.entries(t.rooms||{}).map(([r,o])=>[r,o.name])),mirror:t.mirror??!1,orientation:t.daylight?.orientation,interactive:t.interactive??!0,onZoom:t.room_zoom===!1?void 0:r=>this._zoomTo(r),onTap:(r,o)=>{let a=this._config;if(r==="aquarium"&&a.aquarium){this._popup.open(a.aquarium);return}if(r==="lamp"&&a.lamps?.[o]?.master){this._toggle(a.lamps[o]);return}let l={room:a.rooms?.[o]?.light,door:a.doors?.[o]?.entity,window:a.windows?.[o]?.entity??a.shutters?.[xi.find(c=>c.sashes.includes(o))?.id]?.entity,shutter:a.shutters?.[o]?.entity,lamp:$m(a,o),outdoor:a.outdoor?.[o]?.entity,tv:a.tv?.entity}[r];l&&(["room","lamp","outdoor"].includes(r)?this._hass?.callService("homeassistant","toggle",{entity_id:l}):this._moreInfo(l))}})}catch(r){console.error("floorplan-3d-card",r),n.remove();let o=e.querySelector(".view");o.style.cssText="display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)",o.textContent=`Nie udało się uruchomić widoku 3D: ${r.message}`;return}this._scene.setTime(new Date),this._clock=setInterval(()=>{this._scene.setTime(new Date),this._syncNature()},6e4),this._sync(),this._showView(),this._loadPictures(this._scene)}async _loadPictures(t){let e=this._config.pictures;if(e)try{let n=typeof e=="string"?await fetch(e):null;if(n&&!n.ok)throw new Error(`${e}: ${n.status}`);let s=n?Wm(await n.arrayBuffer(),this._config.pictures_key):e;await Promise.all(Np.filter(r=>String(s[r]).startsWith("data:image/")).map(async r=>{let o=await xm(s[r]);this._scene===t?t.setPicture(r,o):o.dispose()}))}catch(n){console.warn("floorplan-3d-card: nie wczytano obrazów",n)}}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_toggle(t){this._hass?.callService("homeassistant",cr(t,this._hass.states)?"turn_off":"turn_on",{entity_id:t.master||t.entity}),t.master&&this._hass?.states[t.entity]?.state==="off"&&this._hass.callService("homeassistant","turn_on",{entity_id:t.entity})}_zoomTo(t){this._popup.hide(),this._zoom=t,this._scene.zoomTo(t),this._showView()}_showView(){this._scene.setOutside(this._outside),this._backButton.hidden=this._roomTitle.hidden=!this._zoom,this._roomTitle.textContent=this._zoom?this._config.rooms?.[this._zoom]?.name||Bi.find(t=>t.id===this._zoom).name:"",this._viewButton.hidden=!!this._zoom||this._config.view_switch===!1,this._viewButton.textContent=this._outside?"Pokaż wnętrze":"Pokaż z zewnątrz";for(let[t,e]of this._chips)e.hidden=!this._outside||t==="sople"&&!this._season;this._syncLive()}_syncLive(){let t=this._config,e=this._hass?.states||{},n=t.outdoor?.led_front,s=r=>e[r.live]?.attributes?.entry_id;this._watch("led_front",this._outside&&cr(n,e)?s(n):void 0,30);for(let r of oS)this._watch(r,!this._outside&&cr(t.lamps?.[r],e)?s(t.lamps[r]):void 0)}_watch(t,e,n){let s=this._live[t];if(s?.entryId===e||(s?.end(),delete this._live[t],s?.leds&&this._plain(t),!e))return;let r=this._live[t]={entryId:e,leds:null};r.end=qm(e,o=>{r.leds=o&&Xm(o,n),r.leds?this._scene.setLeds(t,r.leds):this._plain(t)})}_stopLive(){for(let t of Object.values(this._live||{}))t.end();this._live={}}_plain(t){t==="led_front"?this._plainLeds():this._plainLamp(t)}_plainLeds(){let t=this._config.outdoor?.led_front,e=this._hass?.states||{},n=e[t?.entity]?.attributes;this._scene.setOutdoor("led_front",cr(t,e),n?.rgb_color??void 0,(n?.brightness??255)/255)}_plainLamp(t){let e=this._config,n=this._hass?.states[$m(e,t)],s=e.lamps?.[t]?.master,r=t==="lustro_wc"?Sm(n):n?.attributes?.rgb_color??e.lamps?.[t]?.color??sS;this._scene.setLamp(t,n?.state==="on"&&(!s||this._hass.states[s]?.state==="on"),r,(n?.attributes?.brightness??255)/255)}_syncNature(){let t=this._config.daylight,e=this._hass;if(!t||!e||!this._scene)return;let n=e.config,s=e.states[t.sun]?.attributes,r=Number.isFinite(n?.latitude)&&!t.sun?lm(new Date,n.latitude,n.longitude):s;if(!Number.isFinite(r?.elevation))return;let o={azimuth:r.azimuth,elevation:r.elevation,weather:em(e.states[t.weather])},a=this._nature;a&&Math.abs(a.azimuth-o.azimuth)<.5&&Math.abs(a.elevation-o.elevation)<.15&&a.weather.clouds===o.weather.clouds&&a.weather.wet===o.weather.wet||(this._nature=o,this._scene.setNature(o))}_sync(){if(!this._scene)return;this._syncNature(),this._popup.update(this._hass);let t=this._config,e=this._hass?.states||{},s=[...Object.values(t.rooms||{}).map(c=>c.light),...["doors","windows","shutters","lamps","outdoor"].flatMap(c=>Object.values(t[c]||{}).flatMap(u=>[u.entity,u.master,u.live])),t.outdoor?.sople?.season,t.night?.entity,t.tv?.entity,t.tv?.ambilight,t.aquarium?.light].map(c=>e[c]);if(this._last&&s.every((c,u)=>c===this._last[u]))return;this._last=s;for(let[c,{light:u,color:h}]of Object.entries(t.rooms||{})){let f=e[u];this._scene.setRoomLight(c,f?.state==="on",f?.attributes?.rgb_color??h,(f?.attributes?.brightness??255)/255)}for(let c of Qu)(!this._live[c]?.leds||!cr(t.lamps[c],e))&&this._plainLamp(c);let r=e[t.tv?.ambilight],o=r?.attributes?.rgb_color,a=e[t.aquarium?.light];this._scene.setTv(Yp(e[t.tv?.entity]),r?.state==="on"&&(o&&/manual|custom_color/i.test(r.attributes.effect||"")?[...o]:!0)),this._scene.setAquarium(a?.state==="on",(a?.attributes?.brightness??255)/255);let l=ah.map(c=>{let u=e[t.outdoor?.[c]?.entity],h=cr(t.outdoor?.[c],e);return c==="led_front"?(!h||!this._live.led_front?.leds)&&this._plainLeds():this._scene.setOutdoor(c,h,u?.attributes?.rgb_color??void 0,(u?.attributes?.brightness??255)/255),this._chips.find(([f])=>f===c)?.[1].classList.toggle("on",h),h});this._season=Mm(t.outdoor?.sople,e),this._scene.setSeason(this._season),this._scene.setNight(bm(t.night,e,l.some(Boolean))),this._showView();for(let c of lf){let u=(c.kind==="door"?t.doors:t.windows)?.[c.id];this._scene.set(c.key,ym(c,u,e[u?.entity]))}for(let c of cf)this._scene.set(`roleta:${c}`,vm(e[t.shutters?.[c]?.entity]))}};customElements.get("floorplan-3d-card")||(customElements.define("floorplan-3d-card",gf),window.customCards=window.customCards||[],window.customCards.push({type:"floorplan-3d-card",name:"Rzut domu 2,5D",description:"Własny widok domu z góry"}));})();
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
