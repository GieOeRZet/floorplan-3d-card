(()=>{var Ls={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ds={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},dd=0,uu=1,pd=2;var ir=1,md=2,ro=3,Ns=0,Bn=1,Ee=2,sr=0,oo=1,xs=2,fu=3,du=4,sc=5;var rr=100,gd=101,xd=102,_d=103,yd=104,rc=200,oc=201,vd=202,bd=203,pu=204,mu=205,Sd=206,Md=207,Ed=208,wd=209,Td=210,Ad=211,Rd=212,ac=213,lc=214,El=0,wl=1,Tl=2,Fr=3,Al=4,Rl=5,Cl=6,Pl=7,gu=0,Cd=1,Pd=2,Ji=0,xu=1,_u=2,yu=3,vu=4,bu=5,Su=6,Mu=7;var Eu=300,_s=301,Us=302,fa=303,da=304,Tn=1e3,qi=1001,Il=1002,fn=1003,cc=1004;var wu=1005;var dn=1006,Id=1007;var or=1008;var ai=1009,Tu=1010,Au=1011,ao=1012,hc=1013,Oi=1014,ti=1015,Fi=1016,uc=1017,fc=1018,ar=1020,Ru=35902,Cu=35899,Pu=1021,Iu=1022,Bi=1023,$i=1026,Ki=1027,dc=1028,pc=1029,Os=1030,mc=1031;var gc=1033,pa=33776,ma=33777,ga=33778,xa=33779,xc=35840,_c=35841,yc=35842,vc=35843,bc=36196,Sc=37492,Mc=37496,Ec=37488,wc=37489,_a=37490,Tc=37491,Ac=37808,Rc=37809,Cc=37810,Pc=37811,Ic=37812,Lc=37813,Dc=37814,Nc=37815,Uc=37816,Oc=37817,Fc=37818,Bc=37819,zc=37820,kc=37821,Hc=36492,Gc=36494,Vc=36495,Wc=36283,Xc=36284,ya=36285,qc=36286;var Oo=2300,Ll=2301,bl=2302,Kh=2303,Qh=2400,tu=2401,eu=2402;var Ld=3200;var Yc=0,Dd=1,ys="",de="srgb",Fo="srgb-linear",Bo="linear",$e="srgb";var Sl=7680;var Nd=519,Ud=512,Od=513,Fd=514,Lu=515,Bd=516,zd=517,Du=518,Nu=519,Uu=35044;var Ou="300 es",vi=2e3,Br=2001;function l0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var c0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(c0.Float16Array=Float16Array);function h0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kd(){let i=zr("canvas");return i.style.display="block",i}var vf={},kr=null;function zo(...i){let t="THREE."+i.shift();kr?kr("log",t,...i):console.log(t,...i)}function Hd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ve(...i){i=Hd(i);let t="THREE."+i.shift();if(kr)kr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ye(...i){i=Hd(i);let t="THREE."+i.shift();if(kr)kr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Yi(...i){let t=i.join(" ");t in vf||(vf[t]=!0,ve(...i))}function Gd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Vd={[El]:El,[Tl]:Cl,[Al]:Al,[Fr]:Rl,[wl]:wl,[Cl]:Tl,[Pl]:Pl,[Rl]:Fr},Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bf=1234567,Lo=Math.PI/180,Hr=180/Math.PI;function vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function Fu(i,t){return(i%t+t)%t}function u0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function f0(i,t,e){return i!==t?(e-i)/(t-i):0}function Do(i,t,e){return(1-e)*i+e*t}function d0(i,t,e,n){return Do(i,t,1-Math.exp(-e*n))}function p0(i,t=1){return t-Math.abs(Fu(i,t*2)-t)}function m0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function g0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function x0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function _0(i,t){return i+Math.random()*(t-i)}function y0(i){return i*(.5-Math.random())}function v0(i){i!==void 0&&(bf=i);let t=bf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function b0(i){return i*Lo}function S0(i){return i*Hr}function M0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function E0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function va(i){return Math.pow(2,Math.floor(Math.log2(i)))}function w0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function zu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var vn={DEG2RAD:Lo,RAD2DEG:Hr,generateUUID:vs,clamp:Re,euclideanModulo:Fu,mapLinear:u0,inverseLerp:f0,lerp:Do,damp:d0,pingpong:p0,smoothstep:m0,smootherstep:g0,randInt:x0,randFloat:_0,randFloatSpread:y0,seededRandom:v0,degToRad:b0,radToDeg:S0,isPowerOfTwo:M0,ceilPowerOfTwo:E0,floorPowerOfTwo:va,setQuaternionFromProperEuler:w0,normalize:zu,denormalize:Bu},Ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(h!==v||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);g=Math.sin(g*_)/w,a=Math.sin(a*_)/w,l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+v*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+v*a;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+u*h+l*d-c*f,t[e+1]=l*p+u*f+c*h-a*d,t[e+2]=c*p+u*d+a*f-l*h,t[e+3]=u*p-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wh.copy(this).projectOnVector(t),this.sub(wh)}reflect(t){return this.sub(wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wh=new nt,Sf=new Kn,Te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],_=s[1],w=s[4],y=s[7],A=s[2],E=s[5],x=s[8];return r[0]=o*v+a*_+l*A,r[3]=o*m+a*w+l*E,r[6]=o*g+a*y+l*x,r[1]=c*v+u*_+h*A,r[4]=c*m+u*w+h*E,r[7]=c*g+u*y+h*x,r[2]=f*v+d*_+p*A,r[5]=f*m+d*w+p*E,r[8]=f*g+d*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=e*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(t,e)),this}rotate(t){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-t)),this}translate(t,e){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Th=new Te,Mf=new Te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ef=new Te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){let i={enabled:!0,workingColorSpace:Fo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===$e&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===$e&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ys?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fo]:{primaries:t,whitePoint:n,transfer:Bo,toXYZ:Mf,fromXYZ:Ef,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:de},outputColorSpaceConfig:{drawingBufferColorSpace:de}},[de]:{primaries:t,whitePoint:n,transfer:$e,toXYZ:Mf,fromXYZ:Ef,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:de}}}),i}var Fe=T0();function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xr,Dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xr===void 0&&(xr=zr("canvas")),xr.width=t.width,xr.height=t.height;let s=xr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hs(e[n]/255)*255):e[n]=hs(e[n]);return{data:e,width:t.width,height:t.height}}else return ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},A0=0,Gr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ah(s[o].image)):r.push(Ah(s[o]))}else r=Ah(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ah(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ve("Texture: Unable to serialize Texture."),{})}var R0=0,Rh=new nt,Wn=class i extends Ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qi,s=qi,r=dn,o=or,a=Bi,l=ai,c=i.DEFAULT_ANISOTROPY,u=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=vs(),this.name="",this.source=new Gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ve(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ve(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tn:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case Il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tn:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case Il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Eu;Wn.DEFAULT_ANISOTROPY=1;var tn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(d+1)/2,A=(g+1)/2,E=(u+f)/4,x=(h+v)/4,S=(p+m)/4;return w>y&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=x/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=S/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=S/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nl=class extends Ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends Nl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ko=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ul=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ue=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,h,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,f,d,p,v,m)}set(t,e,n,s,r,o,a,l,c,u,h,f,d,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_r.setFromMatrixColumn(t,0).length(),r=1/_r.setFromMatrixColumn(t,1).length(),o=1/_r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,p=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,p=c*u,v=c*h;e[0]=f+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-p,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,p=c*u,v=c*h;e[0]=f-v*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*u,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*h,p=a*u,v=a*h;e[0]=l*u,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*u,e[4]=v-f*h,e[8]=p*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+p,e[10]=f-v*h}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=o*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C0,t,P0)}lookAt(t,e,n){let s=this.elements;return fi.subVectors(t,e),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Ms.crossVectors(n,fi),Ms.lengthSq()===0&&(Math.abs(n.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Ms.crossVectors(n,fi)),Ms.normalize(),ka.crossVectors(fi,Ms),s[0]=Ms.x,s[4]=ka.x,s[8]=fi.x,s[1]=Ms.y,s[5]=ka.y,s[9]=fi.y,s[2]=Ms.z,s[6]=ka.z,s[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],w=n[7],y=n[11],A=n[15],E=s[0],x=s[4],S=s[8],M=s[12],b=s[1],R=s[5],C=s[9],P=s[13],B=s[2],z=s[6],Q=s[10],$=s[14],Z=s[3],V=s[7],q=s[11],W=s[15];return r[0]=o*E+a*b+l*B+c*Z,r[4]=o*x+a*R+l*z+c*V,r[8]=o*S+a*C+l*Q+c*q,r[12]=o*M+a*P+l*$+c*W,r[1]=u*E+h*b+f*B+d*Z,r[5]=u*x+h*R+f*z+d*V,r[9]=u*S+h*C+f*Q+d*q,r[13]=u*M+h*P+f*$+d*W,r[2]=p*E+v*b+m*B+g*Z,r[6]=p*x+v*R+m*z+g*V,r[10]=p*S+v*C+m*Q+g*q,r[14]=p*M+v*P+m*$+g*W,r[3]=_*E+w*b+y*B+A*Z,r[7]=_*x+w*R+y*z+A*V,r[11]=_*S+w*C+y*Q+A*q,r[15]=_*M+w*P+y*$+A*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=l*d-c*f,w=a*d-c*h,y=a*f-l*h,A=o*d-c*u,E=o*f-l*u,x=o*h-a*u;return e*(v*_-m*w+g*y)-n*(p*_-m*A+g*E)+s*(p*w-v*A+g*x)-r*(p*y-v*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*a-n*o,w=e*l-s*o,y=e*c-r*o,A=n*l-s*a,E=n*c-r*a,x=s*c-r*l,S=u*v-h*p,M=u*m-f*p,b=u*g-d*p,R=h*m-f*v,C=h*g-d*v,P=f*g-d*m,B=_*P-w*C+y*R+A*b-E*M+x*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/B;return t[0]=(a*P-l*C+c*R)*z,t[1]=(s*C-n*P-r*R)*z,t[2]=(v*x-m*E+g*A)*z,t[3]=(f*E-h*x-d*A)*z,t[4]=(l*b-o*P-c*M)*z,t[5]=(e*P-s*b+r*M)*z,t[6]=(m*y-p*x-g*w)*z,t[7]=(u*x-f*y+d*w)*z,t[8]=(o*C-a*b+c*S)*z,t[9]=(n*b-e*C-r*S)*z,t[10]=(p*E-v*y+g*_)*z,t[11]=(h*y-u*E-d*_)*z,t[12]=(a*M-o*R-l*S)*z,t[13]=(e*R-n*M+s*S)*z,t[14]=(v*w-p*A-m*_)*z,t[15]=(u*A-h*w+f*_)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,v=o*u,m=o*h,g=a*h,_=l*c,w=l*u,y=l*h,A=n.x,E=n.y,x=n.z;return s[0]=(1-(v+g))*A,s[1]=(d+y)*A,s[2]=(p-w)*A,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(f+g))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(p+w)*x,s[9]=(m-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=_r.set(s[0],s[1],s[2]).length(),a=_r.set(s[4],s[5],s[6]).length(),l=_r.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ai.copy(this);let c=1/o,u=1/a,h=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=u,Ai.elements[5]*=u,Ai.elements[6]*=u,Ai.elements[8]*=h,Ai.elements[9]*=h,Ai.elements[10]*=h,e.setFromRotationMatrix(Ai),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=vi,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===vi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Br)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vi,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===vi)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Br)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_r=new nt,Ai=new Ue,C0=new nt(0,0,0),P0=new nt(1,1,1),Ms=new nt,ka=new nt,fi=new nt,wf=new Ue,Tf=new Kn,Li=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tf.setFromEuler(this),this.setFromQuaternion(Tf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},I0=0,Af=new nt,yr=new Kn,rs=new Ue,Ha=new nt,bo=new nt,L0=new nt,D0=new Kn,Rf=new nt(1,0,0),Cf=new nt(0,1,0),Pf=new nt(0,0,1),If={type:"added"},N0={type:"removed"},vr={type:"childadded",child:null},Ch={type:"childremoved",child:null},Ph=!0,Ih=!0,An=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new Li,n=new Kn,s=new nt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Te}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=Ph,this.matrixWorldAutoUpdate=Ih,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(Rf,t)}rotateY(t){return this.rotateOnAxis(Cf,t)}rotateZ(t){return this.rotateOnAxis(Pf,t)}translateOnAxis(t,e){return Af.copy(t).applyQuaternion(this.quaternion),this.position.add(Af.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rf,t)}translateY(t){return this.translateOnAxis(Cf,t)}translateZ(t){return this.translateOnAxis(Pf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ha.copy(t):Ha.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(bo,Ha,this.up):rs.lookAt(Ha,bo,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(rs),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(If),vr.child=t,this.dispatchEvent(vr),vr.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(N0),Ch.child=t,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(If),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,t,L0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,D0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ih}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ih=t}};An.DEFAULT_UP=new nt(0,1,0);var Ce=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},U0={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function Lh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=de){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Fe.workingColorSpace){if(t=Fu(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Lh(o,r,t+1/3),this.g=Lh(o,r,t),this.b=Lh(o,r,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=de){function n(r){r!==void 0&&parseFloat(r)<1&&ve("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ve("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ve("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=de){let n=Wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ve("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=de){return Fe.workingToColorSpace(Gn.copy(this),t),Math.round(Re(Gn.r*255,0,255))*65536+Math.round(Re(Gn.g*255,0,255))*256+Math.round(Re(Gn.b*255,0,255))}getHexString(t=de){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(Gn.copy(this),e);let n=Gn.r,s=Gn.g,r=Gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=de){Fe.workingToColorSpace(Gn.copy(this),t);let e=Gn.r,n=Gn.g,s=Gn.b;return t!==de?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Zs),Ri.s===0&&(Ri.h=Zs.h),Zs.s===0&&(Zs.h=Ri.h);let n=Do(Ri.h,Zs.h,e),s=Do(Ri.s,Zs.s,e),r=Do(Ri.l,Zs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new ee;ee.NAMES=Wd;var Qs=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ci=new nt,os=new nt,Dh=new nt,as=new nt,br=new nt,Sr=new nt,Lf=new nt,Nh=new nt,Uh=new nt,Oh=new nt,Fh=new tn,Bh=new tn,zh=new tn,Xr=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ci.subVectors(t,e),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ci.subVectors(s,e),os.subVectors(n,e),Dh.subVectors(t,e);let o=Ci.dot(Ci),a=Ci.dot(os),l=Ci.dot(Dh),c=os.dot(os),u=os.dot(Dh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(o,as.y),l.addScaledVector(a,as.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Fh.setScalar(0),Bh.setScalar(0),zh.setScalar(0),Fh.fromBufferAttribute(t,e),Bh.fromBufferAttribute(t,n),zh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Fh,r.x),o.addScaledVector(Bh,r.y),o.addScaledVector(zh,r.z),o}static isFrontFacing(t,e,n,s){return Ci.subVectors(n,e),os.subVectors(t,e),Ci.cross(os).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Ci.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;br.subVectors(s,n),Sr.subVectors(r,n),Nh.subVectors(t,n);let l=br.dot(Nh),c=Sr.dot(Nh);if(l<=0&&c<=0)return e.copy(n);Uh.subVectors(t,s);let u=br.dot(Uh),h=Sr.dot(Uh);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(br,o);Oh.subVectors(t,r);let d=br.dot(Oh),p=Sr.dot(Oh);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Sr,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return Lf.subVectors(r,s),a=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector(Lf,a);let g=1/(m+v+f);return o=v*g,a=f*g,e.copy(n).addScaledVector(br,o).addScaledVector(Sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bi=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(So),Va.subVectors(this.max,So),Mr.subVectors(t.a,So),Er.subVectors(t.b,So),wr.subVectors(t.c,So),!kh(O0,Mr,Er,wr,Va)))return!1;Es.subVectors(Er,Mr),ws.subVectors(wr,Er),$s.subVectors(Mr,wr);let e=[0,-Es.z,Es.y,0,-ws.z,ws.y,0,-$s.z,$s.y,Es.z,0,-Es.x,ws.z,0,-ws.x,$s.z,0,-$s.x,-Es.y,Es.x,0,-ws.y,ws.x,0,-$s.y,$s.x,0];return kh(e,Mr,Er,wr,Va)?(Wa.crossVectors(Es,ws),e=[Wa.x,Wa.y,Wa.z],kh(e,Mr,Er,wr,Va)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ls=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Pi=new nt,Ga=new bi,Mr=new nt,Er=new nt,wr=new nt,Es=new nt,ws=new nt,$s=new nt,So=new nt,Va=new nt,Wa=new nt,js=new nt,O0=[1,0,0,0,1,0,0,0,1];function kh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){js.fromArray(i,r);let a=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),l=t.dot(js),c=e.dot(js),u=n.dot(js);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var yn=new nt,Xa=new Ft,F0=0,ri=class extends Ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uu,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=t!==void 0?Zc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zu(t,this.array)}};var qr=class extends ri{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yr=class extends ri{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends ri{constructor(t,e,n){super(new Float32Array(t),e,n)}},B0=new bi,Mo=new nt,Hh=new nt,ji=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):B0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mo.subVectors(t,this.center);let e=Mo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Mo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mo.copy(t.center).add(Hh)),this.expandByPoint(Mo.copy(t.center).sub(Hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},z0=0,yi=new Ue,Gh=new An,Tr=new nt,di=new bi,Eo=new bi,Wi=new nt,qa=new nt,Ya=new nt,Be=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(l0(t)?Yr:qr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,n){return yi.makeTranslation(t,e,n),this.applyMatrix4(yi),this}scale(t,e,n){return yi.makeScale(t,e,n),this.applyMatrix4(yi),this}lookAt(t){return Gh.lookAt(t),Gh.updateMatrix(),this.applyMatrix4(Gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];di.setFromBufferAttribute(r),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,di.min),Ya.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Ya)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Eo.setFromBufferAttribute(a),this.morphTargetsRelative?(qa.addVectors(di.min,Eo.min),Ya.addVectors(di.max,Eo.max),di.expandByPoint(qa),di.expandByPoint(Ya)):(di.expandByPoint(Eo.min),di.expandByPoint(Eo.max))}di.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Wi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Wi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Wi.fromBufferAttribute(a,c),l&&(Tr.fromBufferAttribute(t,c),Wi.add(Tr)),s=Math.max(s,n.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ri(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let M=0;M<n.count;M++)a[M]=new nt,l[M]=new nt;let u=new nt,h=new nt,f=new nt,d=new Ft,p=new Ft,v=new Ft,m=new nt,g=new nt;function _(M,b,R){c[M]=c[b]=c[R]=1,u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,R),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,b),v.fromBufferAttribute(r,R),h.sub(u),f.sub(u),p.sub(d),v.sub(d);let C=1/(p.x*v.y-v.x*p.y);isFinite(C)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(C),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(C),a[M].add(m),a[b].add(m),a[R].add(m),l[M].add(g),l[b].add(g),l[R].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let M=0,b=w.length;M<b;++M){let R=w[M],C=R.start,P=R.count;for(let B=C,z=Math.min(t.count,C+P);B<z;B+=3)_(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new nt,A=new nt,E=new nt,x=new nt;function S(M){E.fromBufferAttribute(s,M),x.copy(E);let b=a[M];y.copy(b),y.sub(E.multiplyScalar(E.dot(b))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),A.crossVectors(x,b);let C=A.dot(l[M])<0?-1:1;o.setXYZW(M,y.x,y.y,y.z,C)}for(let M=0,b=n.count;M<b;++M)c[M]&&S(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ri(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new nt,r=new nt,o=new nt,a=new nt,l=new nt,c=new nt,u=new nt,h=new nt;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Wi.fromBufferAttribute(t,e),Wi.normalize(),t.setXYZ(e,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new ri(f,u,h)}if(this.index===null)return ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ho=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uu,this.updateRanges=[],this.version=0,this.uuid=vs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Df(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Df(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Df(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=vs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var jn=new nt,Zr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Zc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)jn.fromBufferAttribute(this,e),jn.applyMatrix4(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)jn.fromBufferAttribute(this,e),jn.applyNormalMatrix(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)jn.fromBufferAttribute(this,e),jn.transformDirection(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){zo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ri(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){zo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zu(t,this.data.array)}},Vh=new nt,k0=new nt,H0=new Te,Jn=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vh.subVectors(n,e).cross(k0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Vh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||H0.getNormalMatrix(t),s=this.coplanarPoint(Vh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},G0=0,Di=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=oo,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pu,this.blendDst=mu,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sl,this.stencilZFail=Sl,this.stencilZPass=Sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ve(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ve(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$r=class extends Di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ar,wo=new nt,Rr=new nt,Cr=new nt,Pr=new Ft,To=new Ft,Xd=new Ue,Za=new nt,Ao=new nt,$a=new nt,Nf=new Ft,Wh=new Ft,Uf=new Ft,Go=class extends An{constructor(t=new $r){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ho(e,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new Zr(n,3,0,!1)),Ar.setAttribute("uv",new Zr(n,2,3,!1))}this.geometry=Ar,this.material=t,this.center=new Ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),Xd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Cr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ja(Za.set(-.5,-.5,0),Cr,o,Rr,s,r),ja(Ao.set(.5,-.5,0),Cr,o,Rr,s,r),ja($a.set(.5,.5,0),Cr,o,Rr,s,r),Nf.set(0,0),Wh.set(1,0),Uf.set(1,1);let a=t.ray.intersectTriangle(Za,Ao,$a,!1,wo);if(a===null&&(ja(Ao.set(-.5,.5,0),Cr,o,Rr,s,r),Wh.set(0,1),a=t.ray.intersectTriangle(Za,$a,Ao,!1,wo),a===null))return;let l=t.ray.origin.distanceTo(wo);l<t.near||l>t.far||e.push({distance:l,point:wo.clone(),uv:Xr.getInterpolation(wo,Za,Ao,$a,Nf,Wh,Uf,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ja(i,t,e,n,s,r){Pr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(To.x=r*Pr.x-s*Pr.y,To.y=s*Pr.x+r*Pr.y):To.copy(Pr),i.copy(t),i.x+=To.x,i.y+=To.y,i.applyMatrix4(Xd)}var cs=new nt,Xh=new nt,Ja=new nt,Ka=new nt,us=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cs.copy(this.origin).addScaledVector(this.direction,e),cs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xh.copy(t).add(e).multiplyScalar(.5),Ja.copy(e).sub(t).normalize(),Ka.copy(this.origin).sub(Xh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ja),a=Ka.dot(this.direction),l=-Ka.dot(Ja),c=Ka.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Xh).addScaledVector(Ja,f),d}intersectSphere(t,e){if(t.radius<0)return null;cs.subVectors(t.center,this.origin);let n=cs.dot(this.direction),s=cs.dot(cs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,cs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=n.x-o.x,_=n.y-o.y,w=n.z-o.z,y=Math.abs(l),A=Math.abs(c),E=Math.abs(u),x,S,M,b,R,C,P,B,z,Q,$,Z;if(y>=A&&y>=E?(M=l,C=h,z=p,Z=g,l>=0?(x=c,S=u,b=f,R=d,P=v,B=m,Q=_,$=w):(x=u,S=c,b=d,R=f,P=m,B=v,Q=w,$=_)):A>=E?(M=c,C=f,z=v,Z=_,c>=0?(x=u,S=l,b=d,R=h,P=m,B=p,Q=w,$=g):(x=l,S=u,b=h,R=d,P=p,B=m,Q=g,$=w)):(M=u,C=d,z=m,Z=w,u>=0?(x=l,S=c,b=h,R=f,P=p,B=v,Q=g,$=_):(x=c,S=l,b=f,R=h,P=v,B=p,Q=_,$=g)),M===0)return null;let V=x/M,q=S/M,W=1/M,Y=b-V*C,K=R-q*C,G=P-V*z,U=B-q*z,F=Q-V*Z,at=$-q*Z,it=F*U-at*G,gt=Y*at-K*F,pt=G*K-U*Y;if(s){if(it<0||gt<0||pt<0)return null}else if((it<0||gt<0||pt<0)&&(it>0||gt>0||pt>0))return null;let _t=it+gt+pt;if(_t===0)return null;let rt=W*(it*C+gt*z+pt*Z);return(_t>0?rt<0:rt>0)?null:this.at(rt/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hn=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Of=new Ue,Js=new us,Qa=new ji,Ff=new nt,tl=new nt,el=new nt,nl=new nt,Bf=new nt,zf=new nt,kf=new nt,il=new Ft,sl=new Ft,rl=new Ft,qh=new tn,ol=new tn,Hf=new nt,al=new nt,ze=class extends An{constructor(t=new Be,e=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ol.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(qh.fromBufferAttribute(o[c],e),a?ol.addScaledVector(qh,h):ol.addScaledVector(qh.sub(n),h))}n.add(ol)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(Qa.containsPoint(Js.origin)===!1&&(Js.intersectSphere(Qa,Ff)===null||Js.origin.distanceToSquared(Ff)>(t.far-t.near)**2))&&(Of.copy(r).invert(),Js.copy(t.ray).applyMatrix4(Of),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,A=w;y<A;y+=3){let E=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);s=ll(this,g,t,n,c,u,h,E,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=a.getX(m),w=a.getX(m+1),y=a.getX(m+2);s=ll(this,o,t,n,c,u,h,_,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,A=w;y<A;y+=3){let E=y,x=y+1,S=y+2;s=ll(this,g,t,n,c,u,h,E,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=m,w=m+1,y=m+2;s=ll(this,o,t,n,c,u,h,_,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function V0(i,t,e,n,s,r,o,a){let l;if(t.side===Bn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ns,a),l===null)return null;al.copy(a),al.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(al);return c<e.near||c>e.far?null:{distance:c,point:al.clone(),object:i}}function ll(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,tl),i.getVertexAttribute("position",l,el),i.getVertexAttribute("position",c,nl);let u=V0(i,t,e,n,tl,el,nl,Hf);if(u){let h=new nt;Xr.getBarycoord(Hf,tl,el,nl,h),s&&(i.getVertexAttribute("uv",a,il),i.getVertexAttribute("uv",l,sl),i.getVertexAttribute("uv",c,rl),u.uv=new Ft().addScaledVector(il,h.x).addScaledVector(sl,h.y).addScaledVector(rl,h.z)),r&&(i.getVertexAttribute("uv1",a,il),i.getVertexAttribute("uv1",l,sl),i.getVertexAttribute("uv1",c,rl),u.uv1=new Ft().addScaledVector(il,h.x).addScaledVector(sl,h.y).addScaledVector(rl,h.z)),o&&(i.getVertexAttribute("normal",a,Bf),i.getVertexAttribute("normal",l,zf),i.getVertexAttribute("normal",c,kf),u.normal=new nt().addScaledVector(Bf,h.x).addScaledVector(zf,h.y).addScaledVector(kf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new nt,materialIndex:0};Xr.getNormal(tl,el,nl,f.normal),u.face=f,u.barycoord=h}return u}var Qn=class extends Wn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=fn,u=fn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jr=class extends ri{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ir=new Ue,Gf=new Ue,cl=[],Vf=new bi,W0=new Ue,Ro=new ze,Co=new ji,Ni=class extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,W0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),Vf.copy(t.boundingBox).applyMatrix4(Ir),this.boundingBox.union(Vf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),Co.copy(t.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(Co)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(n),t.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ir),Gf.multiplyMatrices(n,Ir),Ro.matrixWorld=Gf,Ro.raycast(t,cl);for(let o=0,a=cl.length;o<a;o++){let l=cl[o];l.instanceId=r,l.object=this,e.push(l)}cl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qn(new Float32Array(s*this.count),s,this.count,dc,ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ks=new ji,X0=new Ft(.5,.5),hl=new nt,As=class{constructor(t=new Jn,e=new Jn,n=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],w=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-o,d-u,g-p,A-_).normalize(),s[1].setComponents(c+o,d+u,g+p,A+_).normalize(),s[2].setComponents(c+a,d+h,g+v,A+w).normalize(),s[3].setComponents(c-a,d-h,g-v,A-w).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,g-m,A-y).normalize();else if(s[4].setComponents(c-l,d-f,g-m,A-y).normalize(),e===vi)s[5].setComponents(c+l,d+f,g+m,A+y).normalize();else if(e===Br)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);let e=X0.distanceTo(t.center);return Ks.radius=.7071067811865476+e,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(hl.x=s.normal.x>0?t.max.x:t.min.x,hl.y=s.normal.y>0?t.max.y:t.min.y,hl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wf=new Ue,Ol=class i{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new As),n[s].setFromProjectionMatrix(Wf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new As),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Jr=class extends Di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fl=new nt,Bl=new nt,Xf=new Ue,Po=new us,ul=new ji,Yh=new nt,qf=new nt,zl=class extends An{constructor(t=new Be,e=new Jr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fl.fromBufferAttribute(e,s-1),Bl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fl.distanceTo(Bl);t.setAttribute("lineDistance",new fe(n,1))}else ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(s),ul.radius+=r,t.ray.intersectsSphere(ul)===!1)return;Xf.copy(s).invert(),Po.copy(t.ray).applyMatrix4(Xf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let g=u.getX(v),_=u.getX(v+1),w=fl(this,t,Po,l,g,_,v);w&&e.push(w)}if(this.isLineLoop){let v=u.getX(p-1),m=u.getX(d),g=fl(this,t,Po,l,v,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let g=fl(this,t,Po,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=fl(this,t,Po,l,p-1,d,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Fl.fromBufferAttribute(a,s),Bl.fromBufferAttribute(a,r),e.distanceSqToSegment(Fl,Bl,Yh,qf)>n)return;Yh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Yh);if(!(c<t.near||c>t.far))return{distance:c,point:qf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Yf=new nt,Zf=new nt,Vo=class extends zl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Yf.fromBufferAttribute(e,s),Zf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yf.distanceTo(Zf);t.setAttribute("lineDistance",new fe(n,1))}else ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Kr=class extends Di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$f=new Ue,nu=new us,dl=new ji,pl=new nt,Wo=class extends An{constructor(t=new Be,e=new Kr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(s),dl.radius+=r,t.ray.intersectsSphere(dl)===!1)return;$f.copy(s).invert(),nu.copy(t.ray).applyMatrix4($f);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,v=d;p<v;p++){let m=c.getX(p);pl.fromBufferAttribute(h,m),jf(pl,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,v=d;p<v;p++)pl.fromBufferAttribute(h,p),jf(pl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jf(i,t,e,n,s,r,o){let a=nu.distanceSqToPoint(i);if(a<e){let l=new nt;nu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Xo=class extends Wn{constructor(t=[],e=_s,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rn=class extends Wn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fs=class extends Wn{constructor(t,e,n=Oi,s,r,o,a=fn,l=fn,c,u=$i,h=1){if(u!==$i&&u!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qo=class extends fs{constructor(t,e=Oi,n=_s,s,r,o=fn,a=fn,l,c=$i){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Yo=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},De=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(h,2));function p(v,m,g,_,w,y,A,E,x,S,M){let b=y/x,R=A/S,C=y/2,P=A/2,B=E/2,z=x+1,Q=S+1,$=0,Z=0,V=new nt;for(let q=0;q<Q;q++){let W=q*R-P;for(let Y=0;Y<z;Y++){let K=Y*b-C;V[v]=K*_,V[m]=W*w,V[g]=B,c.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[g]=E>0?1:-1,u.push(V.x,V.y,V.z),h.push(Y/x),h.push(1-q/S),$+=1}}for(let q=0;q<S;q++)for(let W=0;W<x;W++){let Y=f+W+z*q,K=f+W+z*(q+1),G=f+(W+1)+z*(q+1),U=f+(W+1)+z*q;l.push(Y,K,U),l.push(K,G,U),Z+=6}a.addGroup(d,Z,M),d+=Z,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},tr=class i extends Be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,p=n*2+r,v=s+1,m=new nt,g=new nt;for(let _=0;_<=p;_++){let w=0,y=0,A=0,E=0;if(_<=n){let M=_/n,b=M*Math.PI/2;y=-u-t*Math.cos(b),A=t*Math.sin(b),E=-t*Math.cos(b),w=M*h}else if(_<=n+r){let M=(_-n)/r;y=-u+M*e,A=t,E=0,w=h+M*f}else{let M=(_-n-r)/n,b=M*Math.PI/2;y=u+t*Math.sin(b),A=t*Math.cos(b),E=t*Math.sin(b),w=h+f+M*h}let x=Math.max(0,Math.min(1,w/d)),S=0;_===0?S=-.5/s:_===p&&(S=.5/s);for(let M=0;M<=s;M++){let b=M/s,R=b*Math.PI*2,C=Math.sin(R),P=Math.cos(R);g.x=-A*P,g.y=y,g.z=A*C,a.push(g.x,g.y,g.z),m.set(-A*P,E,A*C),m.normalize(),l.push(m.x,m.y,m.z),c.push(b+S,x)}if(_>0){let M=(_-1)*v;for(let b=0;b<s;b++){let R=M+b,C=M+b+1,P=_*v+b,B=_*v+b+1;o.push(R,C,P),o.push(C,B,P)}}}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ui=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new nt,u=new Ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Oe=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,v=[],m=n/2,g=0;_(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(d,2));function _(){let y=new nt,A=new nt,E=0,x=(e-t)/n;for(let S=0;S<=r;S++){let M=[],b=S/r,R=b*(e-t)+t;for(let C=0;C<=s;C++){let P=C/s,B=P*l+a,z=Math.sin(B),Q=Math.cos(B);A.x=R*z,A.y=-b*n+m,A.z=R*Q,h.push(A.x,A.y,A.z),y.set(z,x,Q).normalize(),f.push(y.x,y.y,y.z),d.push(P,1-b),M.push(p++)}v.push(M)}for(let S=0;S<s;S++)for(let M=0;M<r;M++){let b=v[M][S],R=v[M+1][S],C=v[M+1][S+1],P=v[M][S+1];(t>0||M!==0)&&(u.push(b,R,P),E+=3),(e>0||M!==r-1)&&(u.push(R,C,P),E+=3)}c.addGroup(g,E,0),g+=E}function w(y){let A=p,E=new Ft,x=new nt,S=0,M=y===!0?t:e,b=y===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),p++;let R=p;for(let C=0;C<=s;C++){let B=C/s*l+a,z=Math.cos(B),Q=Math.sin(B);x.x=M*Q,x.y=m*b,x.z=M*z,h.push(x.x,x.y,x.z),f.push(0,b,0),E.x=z*.5+.5,E.y=Q*.5*b+.5,d.push(E.x,E.y),p++}for(let C=0;C<s;C++){let P=A+C,B=R+C;y===!0?u.push(B,B+1,P):u.push(B+1,B,P),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ds=class i extends Oe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zo=class i extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let w=new nt,y=new nt,A=new nt;for(let E=0;E<e.length;E+=3)d(e[E+0],w),d(e[E+1],y),d(e[E+2],A),l(w,y,A,_)}function l(_,w,y,A){let E=A+1,x=[];for(let S=0;S<=E;S++){x[S]=[];let M=_.clone().lerp(y,S/E),b=w.clone().lerp(y,S/E),R=E-S;for(let C=0;C<=R;C++)C===0&&S===E?x[S][C]=M:x[S][C]=M.clone().lerp(b,C/R)}for(let S=0;S<E;S++)for(let M=0;M<2*(E-S)-1;M++){let b=Math.floor(M/2);M%2===0?(f(x[S][b+1]),f(x[S+1][b]),f(x[S][b])):(f(x[S][b+1]),f(x[S+1][b+1]),f(x[S+1][b]))}}function c(_){let w=new nt;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(_),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function u(){let _=new nt;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let y=m(_)/2/Math.PI+.5,A=g(_)/Math.PI+.5;o.push(y,1-A)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){let w=o[_+0],y=o[_+2],A=o[_+4],E=Math.max(w,y,A),x=Math.min(w,y,A);E>.9&&x<.1&&(w<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,w){let y=_*3;w.x=t[y+0],w.y=t[y+1],w.z=t[y+2]}function p(){let _=new nt,w=new nt,y=new nt,A=new nt,E=new Ft,x=new Ft,S=new Ft;for(let M=0,b=0;M<r.length;M+=9,b+=6){_.set(r[M+0],r[M+1],r[M+2]),w.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),E.set(o[b+0],o[b+1]),x.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),A.copy(_).add(w).add(y).divideScalar(3);let R=m(A);v(E,b+0,_,R),v(x,b+2,w,R),v(S,b+4,y,R)}}function v(_,w,y,A){A<0&&_.x===1&&(o[w]=_.x-1),y.x===0&&y.z===0&&(o[w]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ve("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ft:new nt);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new nt,s=[],r=[],o=[],a=new nt,l=new Ue;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new nt)}r[0]=new nt,o[0]=new nt;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qr=class extends mi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},kl=class extends Qr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ku(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Jf=new nt,Kf=new nt,Zh=new ku,$h=new ku,jh=new ku,gi=class extends mi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new nt){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Kf.subVectors(s[0],s[1]).add(s[0]),c=Kf);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Jf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Jf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Zh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,v,m),$h.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,v,m),jh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(Zh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),$h.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),jh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Zh.calc(l),$h.calc(l),jh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function q0(i,t){let e=1-i;return e*e*t}function Y0(i,t){return 2*(1-i)*i*t}function Z0(i,t){return i*i*t}function No(i,t,e,n){return q0(i,t)+Y0(i,e)+Z0(i,n)}function $0(i,t){let e=1-i;return e*e*e*t}function j0(i,t){let e=1-i;return 3*e*e*i*t}function J0(i,t){return 3*(1-i)*i*i*t}function K0(i,t){return i*i*i*t}function Uo(i,t,e,n,s){return $0(i,t)+j0(i,e)+J0(i,n)+K0(i,s)}var $o=class extends mi{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Uo(t,s.x,r.x,o.x,a.x),Uo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hl=class extends mi{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Uo(t,s.x,r.x,o.x,a.x),Uo(t,s.y,r.y,o.y,a.y),Uo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jo=class extends mi{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ps=class extends mi{constructor(t=new nt,e=new nt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends mi{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(No(t,s.x,r.x,o.x),No(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends mi{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(No(t,s.x,r.x,o.x),No(t,s.y,r.y,o.y),No(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ms=class extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Qf(a,l.x,c.x,u.x,h.x),Qf(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},Gl=Object.freeze({__proto__:null,ArcCurve:kl,CatmullRomCurve3:gi,CubicBezierCurve:$o,CubicBezierCurve3:Hl,EllipseCurve:Qr,LineCurve:jo,LineCurve3:ps,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:Ko,SplineCurve:ms}),Vl=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Gl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fn=class extends Vl{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new jo(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Jo(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new $o(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ms(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Qr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Pe=class extends Fn{constructor(t){super(t),this.uuid=vs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Fn().fromJSON(s))}return this}};function Q0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=qd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=sg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,h=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Qo(r,o,e,a,l,c,0),o}function qd(i,t,e,n,s){let r;if(s===mg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=td(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=td(o/n|0,i[o],i[o+1],r);return r&&to(r,r.next)&&(ea(r),r=r.next),r}function er(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(to(e,e.next)||un(e.prev,e,e.next)===0)){if(ea(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&cg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?eg(i,n,s,r):tg(i)){t.push(l.i,i.i,c.i),ea(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ng(er(i),t),Qo(i,t,e,n,s,r,2)):o===2&&ig(i,t,e,n,s,r):Qo(er(i),t,e,n,s,r,1);break}}}function tg(i){let t=i.prev,e=i,n=i.next;if(un(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Io(s,a,r,l,o,c,p.x,p.y)&&un(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function eg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(un(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(u,h,f),v=Math.max(a,l,c),m=Math.max(u,h,f),g=iu(d,p,t,e,n),_=iu(v,m,t,e,n),w=i.prevZ,y=i.nextZ;for(;w&&w.z>=g&&y&&y.z<=_;){if(w.x>=d&&w.x<=v&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&Io(a,u,l,h,c,f,w.x,w.y)&&un(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Io(a,u,l,h,c,f,y.x,y.y)&&un(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=g;){if(w.x>=d&&w.x<=v&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&Io(a,u,l,h,c,f,w.x,w.y)&&un(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Io(a,u,l,h,c,f,y.x,y.y)&&un(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ng(i,t){let e=i;do{let n=e.prev,s=e.next.next;!to(n,s)&&Zd(n,e,e.next,s)&&ta(n,s)&&ta(s,n)&&(t.push(n.i,e.i,s.i),ea(e),ea(e.next),e=i=s),e=e.next}while(e!==i);return er(e)}function ig(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fg(o,a)){let l=$d(o,a);o=er(o,o.next),l=er(l,l.next),Qo(o,t,e,n,s,r,0),Qo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function sg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=qd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ug(c))}s.sort(rg);for(let r=0;r<s.length;r++)e=og(s[r],e);return e}function rg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function og(i,t){let e=ag(i,t);if(!e)return t;let n=$d(e,i);return er(n,n.next),er(e,e.next)}function ag(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(to(i,e))return e;do{if(to(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Yd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);ta(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&lg(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function lg(i,t){return un(i.prev,i,t.prev)<0&&un(t.next,i,i.next)<0}function cg(i,t,e,n){let s=i;do s.z===0&&(s.z=iu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hg(s)}function hg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function iu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ug(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Yd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Io(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Yd(i,t,e,n,s,r,o,a)}function fg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dg(i,t)&&(ta(i,t)&&ta(t,i)&&pg(i,t)&&(un(i.prev,i,t.prev)||un(i,t.prev,t))||to(i,t)&&un(i.prev,i,i.next)>0&&un(t.prev,t,t.next)>0)}function un(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function to(i,t){return i.x===t.x&&i.y===t.y}function Zd(i,t,e,n){let s=gl(un(i,t,e)),r=gl(un(i,t,n)),o=gl(un(e,n,i)),a=gl(un(e,n,t));return!!(s!==r&&o!==a||s===0&&ml(i,e,t)||r===0&&ml(i,n,t)||o===0&&ml(e,i,n)||a===0&&ml(e,t,n))}function ml(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function gl(i){return i>0?1:i<0?-1:0}function dg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Zd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ta(i,t){return un(i.prev,i,i.next)<0?un(i,t,i.next)>=0&&un(i,i.prev,t)>=0:un(i,t,i.prev)<0||un(i,i.next,t)<0}function pg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $d(i,t){let e=su(i.i,i.x,i.y),n=su(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function td(i,t,e,n){let s=su(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function su(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ru=class{static triangulate(t,e,n=2){return Q0(t,e,n)}},Zi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ed(t),nd(n,t);let o=t.length;e.forEach(ed);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,nd(n,e[l]);let a=ru.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ed(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function nd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ve=class i extends Be{constructor(t=new Pe([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:gg,w,y=!1,A,E,x,S;if(g){w=g.getSpacedPoints(u),y=!0,f=!1;let D=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(u,D),E=new nt,x=new nt,S=new nt}f||(m=0,d=0,p=0,v=0);let M=a.extractPoints(c),b=M.shape,R=M.holes;!Zi.isClockWise(b)&&(b=b.reverse());for(let D=0,I=R.length;D<I;D++){let O=R[D];Zi.isClockWise(O)&&(R[D]=O.reverse())}function P(D){let O=10000000000000001e-36,j=D[0];for(let tt=1;tt<=D.length;tt++){let st=tt%D.length,ct=D[st],It=ct.x-j.x,H=ct.y-j.y,et=It*It+H*H,L=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(j.x),Math.abs(j.y)),bt=O*L*L;if(et<=bt){D.splice(st,1),tt--;continue}j=ct}}P(b),R.forEach(P);let B=R.length,z=b;for(let D=0;D<B;D++){let I=R[D];b=b.concat(I)}function Q(D,I,O){return I||ye("ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(I,O)}let $=b.length;function Z(D,I,O){let j,tt,st,ct=D.x-I.x,It=D.y-I.y,H=O.x-D.x,et=O.y-D.y,L=ct*ct+It*It,bt=ct*et-It*H;if(Math.abs(bt)>Number.EPSILON){let ht=Math.sqrt(L),Lt=Math.sqrt(H*H+et*et),Mt=I.x-It/ht,Bt=I.y+ct/ht,kt=O.x-et/Lt,Xt=O.y+H/Lt,k=((kt-Mt)*et-(Xt-Bt)*H)/(ct*et-It*H);j=Mt+ct*k-D.x,tt=Bt+It*k-D.y;let T=j*j+tt*tt;if(T<=2)return new Ft(j,tt);st=Math.sqrt(T/2)}else{let ht=!1;ct>Number.EPSILON?H>Number.EPSILON&&(ht=!0):ct<-Number.EPSILON?H<-Number.EPSILON&&(ht=!0):Math.sign(It)===Math.sign(et)&&(ht=!0),ht?(j=-It,tt=ct,st=Math.sqrt(L)):(j=ct,tt=It,st=Math.sqrt(L/2))}return new Ft(j/st,tt/st)}let V=[];for(let D=0,I=z.length,O=I-1,j=D+1;D<I;D++,O++,j++)O===I&&(O=0),j===I&&(j=0),V[D]=Z(z[D],z[O],z[j]);let q=[],W,Y=V.concat();for(let D=0,I=B;D<I;D++){let O=R[D];W=[];for(let j=0,tt=O.length,st=tt-1,ct=j+1;j<tt;j++,st++,ct++)st===tt&&(st=0),ct===tt&&(ct=0),W[j]=Z(O[j],O[st],O[ct]);q.push(W),Y=Y.concat(W)}let K;if(m===0)K=Zi.triangulateShape(z,R);else{let D=[],I=[];for(let O=0;O<m;O++){let j=O/m,tt=d*Math.cos(j*Math.PI/2),st=p*Math.sin(j*Math.PI/2)+v;for(let ct=0,It=z.length;ct<It;ct++){let H=Q(z[ct],V[ct],st);gt(H.x,H.y,-tt),j===0&&D.push(H)}for(let ct=0,It=B;ct<It;ct++){let H=R[ct];W=q[ct];let et=[];for(let L=0,bt=H.length;L<bt;L++){let ht=Q(H[L],W[L],st);gt(ht.x,ht.y,-tt),j===0&&et.push(ht)}j===0&&I.push(et)}}K=Zi.triangulateShape(D,I)}let G=K.length,U=p+v;for(let D=0;D<$;D++){let I=f?Q(b[D],Y[D],U):b[D];y?(x.copy(A.normals[0]).multiplyScalar(I.x),E.copy(A.binormals[0]).multiplyScalar(I.y),S.copy(w[0]).add(x).add(E),gt(S.x,S.y,S.z)):gt(I.x,I.y,0)}for(let D=1;D<=u;D++)for(let I=0;I<$;I++){let O=f?Q(b[I],Y[I],U):b[I];y?(x.copy(A.normals[D]).multiplyScalar(O.x),E.copy(A.binormals[D]).multiplyScalar(O.y),S.copy(w[D]).add(x).add(E),gt(S.x,S.y,S.z)):gt(O.x,O.y,h/u*D)}for(let D=m-1;D>=0;D--){let I=D/m,O=d*Math.cos(I*Math.PI/2),j=p*Math.sin(I*Math.PI/2)+v;for(let tt=0,st=z.length;tt<st;tt++){let ct=Q(z[tt],V[tt],j);gt(ct.x,ct.y,h+O)}for(let tt=0,st=R.length;tt<st;tt++){let ct=R[tt];W=q[tt];for(let It=0,H=ct.length;It<H;It++){let et=Q(ct[It],W[It],j);y?gt(et.x,et.y+w[u-1].y,w[u-1].x+O):gt(et.x,et.y,h+O)}}}F(),at();function F(){let D=s.length/3;if(f){let I=0,O=$*I;for(let j=0;j<G;j++){let tt=K[j];pt(tt[2]+O,tt[1]+O,tt[0]+O)}I=u+m*2,O=$*I;for(let j=0;j<G;j++){let tt=K[j];pt(tt[0]+O,tt[1]+O,tt[2]+O)}}else{for(let I=0;I<G;I++){let O=K[I];pt(O[2],O[1],O[0])}for(let I=0;I<G;I++){let O=K[I];pt(O[0]+$*u,O[1]+$*u,O[2]+$*u)}}n.addGroup(D,s.length/3-D,0)}function at(){let D=s.length/3,I=0;it(z,I),I+=z.length;for(let O=0,j=R.length;O<j;O++){let tt=R[O];it(tt,I),I+=tt.length}n.addGroup(D,s.length/3-D,1)}function it(D,I){let O=D.length;for(;--O>=0;){let j=O,tt=O-1;tt<0&&(tt=D.length-1);for(let st=0,ct=u+m*2;st<ct;st++){let It=$*st,H=$*(st+1),et=I+j+It,L=I+tt+It,bt=I+tt+H,ht=I+j+H;_t(et,L,bt,ht)}}}function gt(D,I,O){l.push(D),l.push(I),l.push(O)}function pt(D,I,O){rt(D),rt(I),rt(O);let j=s.length/3,tt=_.generateTopUV(n,s,j-3,j-2,j-1);ot(tt[0]),ot(tt[1]),ot(tt[2])}function _t(D,I,O,j){rt(D),rt(I),rt(j),rt(I),rt(O),rt(j);let tt=s.length/3,st=_.generateSideWallUV(n,s,tt-6,tt-3,tt-2,tt-1);ot(st[0]),ot(st[1]),ot(st[3]),ot(st[1]),ot(st[2]),ot(st[3])}function rt(D){s.push(l[D*3+0]),s.push(l[D*3+1]),s.push(l[D*3+2])}function ot(D){r.push(D.x),r.push(D.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Gl[s.type]().fromJSON(s)),new i(n,t.options)}},gg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new Ft(r,o),new Ft(a,l),new Ft(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Ft(o,1-l),new Ft(c,1-h),new Ft(f,1-p),new Ft(v,1-g)]:[new Ft(a,1-l),new Ft(u,1-h),new Ft(d,1-p),new Ft(m,1-g)]}};function xg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var nr=class i extends Zo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},gs=class i extends Be{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Re(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new nt,f=new Ft,d=new nt,p=new nt,v=new nt,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=e;_++){let w=n+_*u*s,y=Math.sin(w),A=Math.cos(w);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*y,h.y=t[E].y,h.z=t[E].x*A,o.push(h.x,h.y,h.z),f.x=_/e,f.y=E/(t.length-1),a.push(f.x,f.y);let x=l[3*E+0]*y,S=l[3*E+1],M=l[3*E+0]*A;c.push(x,S,M)}}for(let _=0;_<e;_++)for(let w=0;w<t.length-1;w++){let y=w+_*t.length,A=y,E=y+t.length,x=y+t.length+1,S=y+1;r.push(A,E,S),r.push(x,S,E)}this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("uv",new fe(a,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},na=class i extends Zo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},We=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let _=g*f-o;for(let w=0;w<c;w++){let y=w*h-r;p.push(y,-_,0),v.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let w=_+c*g,y=_+c*(g+1),A=_+1+c*(g+1),E=_+1+c*g;d.push(w,y,E),d.push(y,A,E)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Si=class i extends Be{constructor(t=new Pe([new Ft(0,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(o,2));function c(u){let h=s.length/3,f=u.extractPoints(e),d=f.shape,p=f.holes;Zi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];Zi.isClockWise(_)===!0&&(p[m]=_.reverse())}let v=Zi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],w=_[0]+h,y=_[1]+h,A=_[2]+h;n.push(w,y,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return _g(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function _g(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ne=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new nt,f=new nt,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],w=g/n,y=o+w*a,A=t*Math.cos(y),E=Math.sqrt(t*t-A*A),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let M=S/e,b=s+M*r;h.x=-E*Math.cos(b),h.y=A,h.z=E*Math.sin(b),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(M+x,1-w),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let w=u[g][_+1],y=u[g][_],A=u[g+1][_],E=u[g+1][_+1];(g!==0||o>0)&&d.push(w,y,E),(g!==n-1||l<Math.PI)&&d.push(y,A,E)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var an=class i extends Be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new nt,d=new nt,p=new nt;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,w=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(g,_,y),l.push(_,w,y)}this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Xn=class i extends Be{constructor(t=new Ko(new nt(-1,-1,0),new nt(-1,1,0),new nt(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new nt,l=new nt,c=new Ft,u=new nt,h=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(d,2));function v(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),_(),g()}function m(w){u=t.getPointAt(w/e,u);let y=o.normals[w],A=o.binormals[w];for(let E=0;E<=s;E++){let x=E/s*Math.PI*2,S=Math.sin(x),M=-Math.cos(x);l.x=M*y.x+S*A.x,l.y=M*y.y+S*A.y,l.z=M*y.z+S*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let w=1;w<=e;w++)for(let y=1;y<=s;y++){let A=(s+1)*(w-1)+(y-1),E=(s+1)*w+(y-1),x=(s+1)*w+y,S=(s+1)*(w-1)+y;p.push(A,E,S),p.push(E,x,S)}}function _(){for(let w=0;w<=e;w++)for(let y=0;y<=s;y++)c.x=w/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Gl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(id(s))s.isRenderTargetTexture?(ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(id(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function qn(i){let t={};for(let e=0;e<i.length;e++){let n=lr(i[e]);for(let s in n)t[s]=n[s]}return t}function id(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var jd={clone:lr,merge:qn},vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vg,this.fragmentShader=bg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=yg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wl=class extends oi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ue=class extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Xl=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ql=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Lr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yl=class extends Rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qh,endingEnd:Qh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tu:r=t,a=2*e-n;break;case eu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tu:o=t,l=2*n-e;break;case eu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,w=(-1-d)*m+(1.5+d)*v+.5*p,y=d*m-d*v;for(let A=0;A!==a;++A)r[A]=g*o[u+A]+_*o[c+A]+w*o[l+A]+y*o[h+A];return r}},Zl=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},$l=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jl=class extends Rs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],g=d*f+p*2,_=h[g],w=h[g+1],y=t*f+p*2,A=u[y],E=u[y+1],x=Mg(n,e,_,A,s);r[p]=Jd(x,v,w,E,m)}return r}};function Jd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Sg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Mg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Jd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Sg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var xi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lr(e,this.TimeBufferType),this.values=Lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Lr(t.times,Array),values:Lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),xl(t.settings)&&(n.settings={inTangents:Lr(t.settings.inTangents,Array),outTangents:Lr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new jl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Oo:e=this.InterpolantFactoryMethodDiscrete;break;case Ll:e=this.InterpolantFactoryMethodLinear;break;case bl:e=this.InterpolantFactoryMethodSmooth;break;case Kh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ve("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return Ll;case this.InterpolantFactoryMethodSmooth:return bl;case this.InterpolantFactoryMethodBezier:return Kh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;xl(this.settings)&&(sd(this.settings.inTangents,t),sd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;xl(this.settings)&&(rd(this.settings.inTangents,t),rd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ye("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ye("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ye("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ye("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&h0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ye("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let v=e[h+p];if(v!==e[f+p]||v!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,xl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function sd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function rd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Ll;var Cs=class extends xi{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Oo;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}};Jl.prototype.ValueTypeName="color";var Kl=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}};Kl.prototype.ValueTypeName="number";var Ql=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Kn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ia=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends xi{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Oo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="vector";var Ml={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(od(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!od(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function od(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ec=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kd=new ec,eo=class{constructor(t){this.manager=t!==void 0?t:Kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=new WeakMap,nc=class extends eo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ml.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Dr.get(o);h===void 0&&(h=[],Dr.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=zr("img");function l(){u(),e&&e(this);let h=Dr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Dr.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),Ml.remove(`image:${t}`);let f=Dr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Dr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ml.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var sa=class extends eo{constructor(t){super(t)}load(t,e,n,s){let r=new Wn,o=new nc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},no=class extends An{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ra=class extends no{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Jh=new Ue,ad=new nt,ld=new nt,oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ad.setFromMatrixPosition(t.matrixWorld),e.position.copy(ad),ld.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ld),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Jh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Br||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_l=new nt,yl=new Kn,Xi=new nt,aa=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_l,yl,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_l,yl,Xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(_l,yl,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_l,yl,Xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ts=new nt,cd=new Ft,hd=new Ft,Vn=class extends aa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z)}getViewSize(t,e){return this.getViewBounds(t,cd,hd),e.subVectors(hd,cd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ou=class extends oa{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0}},la=class extends no{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ou}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ca=class extends aa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},au=class extends oa{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},io=class extends no{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new au}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Nr=-90,Ur=1,so=class extends An{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vn(Nr,Ur,t,e);s.layers=this.layers,this.add(s);let r=new Vn(Nr,Ur,t,e);r.layers=this.layers,this.add(r);let o=new Vn(Nr,Ur,t,e);o.layers=this.layers,this.add(o);let a=new Vn(Nr,Ur,t,e);a.layers=this.layers,this.add(a);let l=new Vn(Nr,Ur,t,e);l.layers=this.layers,this.add(l);let c=new Vn(Nr,Ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ic=class extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Gu="\\[\\]\\.:\\/",Eg=new RegExp("["+Gu+"]","g"),Vu="[^"+Gu+"]",wg="[^"+Gu.replace("\\.","")+"]",Tg=/((?:WC+[\/:])*)/.source.replace("WC",Vu),Ag=/(WCOD+)?/.source.replace("WCOD",wg),Rg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vu),Cg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vu),Pg=new RegExp("^"+Tg+Ag+Rg+Cg+"$"),Ig=["material","materials","bones","map"],vl=["__proto__","constructor","prototype"],lu=class{constructor(t,e,n){let s=n||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},on=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Eg,"")}static parseTrackName(t){let e=Pg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ig.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(vl.includes(n)||vl.includes(e.objectIndex)||vl.includes(s)||vl.includes(r)){ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=lu;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rb=new Float32Array(1);var ud=new Ue,ha=class{constructor(t,e,n=0,s=1/0){this.ray=new us(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ye("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ud.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ud),this}intersectObject(t,e=!0,n=[]){return cu(t,this,n,e),n.sort(fd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)cu(t[s],this,n,e);return n.sort(fd),n}};function fd(i,t){return i.distance-t.distance}function cu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)cu(r[o],t,e,!0)}}var Is=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var hu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var ua=class extends Ii{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Wu(i,t,e,n){let s=Lg(n);switch(e){case Pu:return i*t;case dc:return i*t/s.components*s.byteLength;case pc:return i*t/s.components*s.byteLength;case Os:return i*t*2/s.components*s.byteLength;case mc:return i*t*2/s.components*s.byteLength;case Iu:return i*t*3/s.components*s.byteLength;case Bi:return i*t*4/s.components*s.byteLength;case gc:return i*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:case vc:return Math.max(i,16)*Math.max(t,8)/4;case xc:case yc:return Math.max(i,8)*Math.max(t,8)/2;case bc:case Sc:case Ec:case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mc:case _a:case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Hc:case Gc:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ya:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lg(i){switch(i){case ai:case Tu:return{byteLength:1,components:1};case ao:case Au:case Fi:return{byteLength:2,components:1};case uc:case fc:return{byteLength:2,components:4};case Oi:case hc:case ti:return{byteLength:4,components:1};case Ru:case Cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fg(i){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let v=f[d],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let m=f[p];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zg=`#ifdef USE_ALPHAHASH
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
#endif`,kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wg=`#ifdef USE_AOMAP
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
#endif`,Xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
#endif`,Yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jg=`#ifdef USE_IRIDESCENCE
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
#endif`,Kg=`#ifdef USE_BUMPMAP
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ax=`#define PI 3.141592653589793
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
} // validated`,lx=`vec3 transformedNormal = objectNormal;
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
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",px=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ex=`#ifdef USE_GRADIENTMAP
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
}`,wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cx=`#ifdef USE_ANISOTROPY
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
#endif`,Px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nx=`PhysicalMaterial material;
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
#endif`,Ux=`uniform sampler2D dfgLUT;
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
}`,Ox=`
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
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yx=`#if defined( USE_POINTS_UV )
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
#endif`,Zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`#ifdef USE_MORPHTARGETS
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
#endif`,t_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,o_=`#ifdef USE_NORMALMAP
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
#endif`,a_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,__=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S_=`float getShadowMask() {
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
}`,M_=`#ifdef USE_SKINNING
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
#endif`,w_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T_=`#ifdef USE_SKINNING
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
#endif`,A_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,L_=`#ifdef USE_TRANSMISSION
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B_=`uniform sampler2D t2D;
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k_=`uniform float backgroundBlurriness;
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`#include <common>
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
}`,W_=`#if DEPTH_PACKING == 3200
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
}`,X_=`#define DISTANCE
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
}`,q_=`#define DISTANCE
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
}`,Y_=`varying vec3 vWorldDirection;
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
}`,$_=`uniform float scale;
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
}`,j_=`uniform vec3 diffuse;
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
}`,K_=`uniform vec3 diffuse;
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
}`,Q_=`#define LAMBERT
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
}`,ty=`#define LAMBERT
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
}`,ey=`#define MATCAP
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
}`,ny=`#define MATCAP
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
}`,iy=`#define NORMAL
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
}`,sy=`#define NORMAL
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
}`,ry=`#define PHONG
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
}`,oy=`#define PHONG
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
}`,ay=`#define STANDARD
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
}`,ly=`#define STANDARD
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
}`,cy=`#define TOON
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
}`,hy=`#define TOON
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
}`,uy=`uniform float size;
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
}`,fy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,py=`uniform vec3 color;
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
}`,my=`uniform float rotation;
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
}`,gy=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:Bg,alphahash_pars_fragment:zg,alphamap_fragment:kg,alphamap_pars_fragment:Hg,alphatest_fragment:Gg,alphatest_pars_fragment:Vg,aomap_fragment:Wg,aomap_pars_fragment:Xg,batching_pars_vertex:qg,batching_vertex:Yg,begin_vertex:Zg,beginnormal_vertex:$g,bsdfs:jg,iridescence_fragment:Jg,bumpmap_pars_fragment:Kg,clipping_planes_fragment:Qg,clipping_planes_pars_fragment:tx,clipping_planes_pars_vertex:ex,clipping_planes_vertex:nx,color_fragment:ix,color_pars_fragment:sx,color_pars_vertex:rx,color_vertex:ox,common:ax,defaultnormal_vertex:lx,displacementmap_pars_vertex:cx,displacementmap_vertex:hx,emissivemap_fragment:ux,emissivemap_pars_fragment:fx,colorspace_fragment:dx,colorspace_pars_fragment:px,envmap_fragment:mx,envmap_common_pars_fragment:gx,envmap_pars_fragment:xx,envmap_pars_vertex:_x,envmap_physical_pars_fragment:Cx,envmap_vertex:yx,fog_vertex:vx,fog_pars_vertex:bx,fog_fragment:Sx,fog_pars_fragment:Mx,gradientmap_pars_fragment:Ex,lightmap_pars_fragment:wx,lights_lambert_fragment:Tx,lights_lambert_pars_fragment:Ax,lights_pars_begin:Rx,lights_toon_fragment:Px,lights_toon_pars_fragment:Ix,lights_phong_fragment:Lx,lights_phong_pars_fragment:Dx,lights_physical_fragment:Nx,lights_physical_pars_fragment:Ux,lights_fragment_begin:Ox,lights_fragment_maps:Fx,lights_fragment_end:Bx,lightprobes_pars_fragment:zx,logdepthbuf_fragment:kx,logdepthbuf_pars_fragment:Hx,logdepthbuf_pars_vertex:Gx,logdepthbuf_vertex:Vx,map_fragment:Wx,map_pars_fragment:Xx,map_particle_fragment:qx,map_particle_pars_fragment:Yx,metalnessmap_fragment:Zx,metalnessmap_pars_fragment:$x,morphinstance_vertex:jx,morphcolor_vertex:Jx,morphnormal_vertex:Kx,morphtarget_pars_vertex:Qx,morphtarget_vertex:t_,normal_fragment_begin:e_,normal_fragment_maps:n_,normal_pars_fragment:i_,normal_pars_vertex:s_,normal_vertex:r_,normalmap_pars_fragment:o_,clearcoat_normal_fragment_begin:a_,clearcoat_normal_fragment_maps:l_,clearcoat_pars_fragment:c_,iridescence_pars_fragment:h_,opaque_fragment:u_,packing:f_,premultiplied_alpha_fragment:d_,project_vertex:p_,dithering_fragment:m_,dithering_pars_fragment:g_,roughnessmap_fragment:x_,roughnessmap_pars_fragment:__,shadowmap_pars_fragment:y_,shadowmap_pars_vertex:v_,shadowmap_vertex:b_,shadowmask_pars_fragment:S_,skinbase_vertex:M_,skinning_pars_vertex:E_,skinning_vertex:w_,skinnormal_vertex:T_,specularmap_fragment:A_,specularmap_pars_fragment:R_,tonemapping_fragment:C_,tonemapping_pars_fragment:P_,transmission_fragment:I_,transmission_pars_fragment:L_,uv_pars_fragment:D_,uv_pars_vertex:N_,uv_vertex:U_,worldpos_vertex:O_,background_vert:F_,background_frag:B_,backgroundCube_vert:z_,backgroundCube_frag:k_,cube_vert:H_,cube_frag:G_,depth_vert:V_,depth_frag:W_,distance_vert:X_,distance_frag:q_,equirect_vert:Y_,equirect_frag:Z_,linedashed_vert:$_,linedashed_frag:j_,meshbasic_vert:J_,meshbasic_frag:K_,meshlambert_vert:Q_,meshlambert_frag:ty,meshmatcap_vert:ey,meshmatcap_frag:ny,meshnormal_vert:iy,meshnormal_frag:sy,meshphong_vert:ry,meshphong_frag:oy,meshphysical_vert:ay,meshphysical_frag:ly,meshtoon_vert:cy,meshtoon_frag:hy,points_vert:uy,points_frag:fy,shadow_vert:dy,shadow_frag:py,sprite_vert:my,sprite_frag:gy},Ma=class extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:sr});r.uniforms.tEquirect.value=e;let o=new ze(s,r),a=e.minFilter;return e.minFilter===or&&(e.minFilter=dn),new so(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Jc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new so(1,10,null),this._boxMesh=new ze(new De(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===_s||t.mapping===Us?(this._cubemapMaterial===null&&(this._cubemapMaterial=tp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Kc(i,t,e){return new Ma(i,{minFilter:or,generateMipmaps:t,type:Fi,colorSpace:Fo,depthBuffer:e})}function co(i,t,e){return new oi({name:i,uniforms:t,vertexShader:Se.cube_vert,fragmentShader:e,side:Bn,blending:sr,depthTest:!1,depthWrite:!1})}function Qd(i){return co(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tp(i){return co(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xy=256,ep=256,_y=512,Yu=class{constructor(t){this._cubeMapGenerator=new Jc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(va(6/r),16),xy),a=Math.min(2*o,ep),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Kc(o,!1,!1),n.texture.minFilter=dn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=yy());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===_s||t.mapping===Us?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(va(s),ep),_y);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function yy(){return co("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ne={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Te}},envmap:{envMap:{value:null},envMapRotation:{value:new Te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Te},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0},uvTransform:{value:new Te}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}}},ts={basic:{uniforms:qn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:qn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:qn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:qn([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:qn([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new ee(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:qn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:qn([ne.points,ne.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:qn([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:qn([ne.common,ne.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:qn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:qn([ne.sprite,ne.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new Te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Te}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:qn([ne.common,ne.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:qn([ne.lights,ne.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};ts.physical={uniforms:qn([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Te},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Te},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Te},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Te},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Te},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Te}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var $c={r:0,b:0,g:0},vy=new Ue,bp=new Te;bp.set(-1,0,0,0,1,0,0,0,1);function by(i,t,e,n,s,r){let o=new ee(0),a=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,p=null;function v(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let x=E.mapping;(x===_s||x===Us||x===fa||x===da)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(A):E=t.get(E)}return E}function m(A){let E=A.background,x=d.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(A,x));let S=A.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==S){let M=E.image;if(!(M&&(E.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;p===null&&(p=new Yu(i)),x.renderTarget=p.fromTexture(E,S,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(A){let E=!1,x=v(A);x===null?w(o,a):x&&x.isColor&&(w(x,1),E=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(A,E){let x=v(E);x&&x.isCubeTexture?(c===void 0&&(c=new ze(new De(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:lr(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vy.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bp),c.material.toneMapped=Fe.getTransfer(x.colorSpace)!==$e,(u!==x||h!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ze(new We(2,2),new oi({name:"BackgroundMaterial",uniforms:lr(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(x.colorSpace)!==$e,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,E){A.getRGB($c,Hu(i)),e.buffers.color.setClear($c.r,$c.g,$c.b,E,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(A,E=1){o.set(A),a=E,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,w(o,a)},render:g,addToRenderList:_,dispose:y}}function Sy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(R,C,P,B,z){let Q=!1,$=h(R,B,P,C);r!==$&&(r=$,c(r.object)),Q=d(R,B,P,z),Q&&p(R,B,P,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,y(R,C,P,B),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function h(R,C,P,B){let z=B.wireframe===!0,Q=n[C.id];Q===void 0&&(Q={},n[C.id]=Q);let $=R.isInstancedMesh===!0?R.id:0,Z=Q[$];Z===void 0&&(Z={},Q[$]=Z);let V=Z[P.id];V===void 0&&(V={},Z[P.id]=V);let q=V[z];return q===void 0&&(q=f(l()),V[z]=q),q}function f(R){let C=[],P=[],B=[];for(let z=0;z<e;z++)C[z]=0,P[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:B,object:R,attributes:{},index:null}}function d(R,C,P,B){let z=r.attributes,Q=C.attributes,$=0,Z=P.getAttributes();for(let V in Z)if(Z[V].location>=0){let W=z[V],Y=Q[V];if(Y===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor)),W===void 0||W.attribute!==Y||Y&&W.data!==Y.data)return!0;$++}return r.attributesNum!==$||r.index!==B}function p(R,C,P,B){let z={},Q=C.attributes,$=0,Z=P.getAttributes();for(let V in Z)if(Z[V].location>=0){let W=Q[V];W===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(W=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(W=R.instanceColor));let Y={};Y.attribute=W,W&&W.data&&(Y.data=W.data),z[V]=Y,$++}r.attributes=z,r.attributesNum=$,r.index=B}function v(){let R=r.newAttributes;for(let C=0,P=R.length;C<P;C++)R[C]=0}function m(R){g(R,0)}function g(R,C){let P=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;P[R]=1,B[R]===0&&(i.enableVertexAttribArray(R),B[R]=1),z[R]!==C&&(i.vertexAttribDivisor(R,C),z[R]=C)}function _(){let R=r.newAttributes,C=r.enabledAttributes;for(let P=0,B=C.length;P<B;P++)C[P]!==R[P]&&(i.disableVertexAttribArray(P),C[P]=0)}function w(R,C,P,B,z,Q,$){$===!0?i.vertexAttribIPointer(R,C,P,z,Q):i.vertexAttribPointer(R,C,P,B,z,Q)}function y(R,C,P,B){v();let z=B.attributes,Q=P.getAttributes(),$=C.defaultAttributeValues;for(let Z in Q){let V=Q[Z];if(V.location>=0){let q=z[Z];if(q===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),q!==void 0){let W=q.normalized,Y=q.itemSize,K=t.get(q);if(K===void 0)continue;let G=K.buffer,U=K.type,F=K.bytesPerElement,at=U===i.INT||U===i.UNSIGNED_INT||q.gpuType===hc;if(q.isInterleavedBufferAttribute){let it=q.data,gt=it.isInterleavedBuffer===!0?it.stride:it.itemSize,pt=q.offset;if(it.isInstancedInterleavedBuffer||it.isInstancedBufferAttribute){for(let _t=0;_t<V.locationSize;_t++)g(V.location+_t,it.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let _t=0;_t<V.locationSize;_t++)m(V.location+_t);i.bindBuffer(i.ARRAY_BUFFER,G);for(let _t=0;_t<V.locationSize;_t++)w(V.location+_t,Y/V.locationSize,U,W,gt*F,(pt+Y/V.locationSize*_t)*F,at)}else{if(q.isInstancedBufferAttribute){for(let it=0;it<V.locationSize;it++)g(V.location+it,q.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let it=0;it<V.locationSize;it++)m(V.location+it);i.bindBuffer(i.ARRAY_BUFFER,G);for(let it=0;it<V.locationSize;it++)w(V.location+it,Y/V.locationSize,U,W,Y*F,Y/V.locationSize*it*F,at)}}else if($!==void 0){let W=$[Z];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(V.location,W);break;case 3:i.vertexAttrib3fv(V.location,W);break;case 4:i.vertexAttrib4fv(V.location,W);break;default:i.vertexAttrib1fv(V.location,W)}}}}_()}function A(){M();for(let R in n){let C=n[R];for(let P in C){let B=C[P];for(let z in B){let Q=B[z];for(let $ in Q)u(Q[$].object),delete Q[$];delete B[z]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;let C=n[R.id];for(let P in C){let B=C[P];for(let z in B){let Q=B[z];for(let $ in Q)u(Q[$].object),delete Q[$];delete B[z]}}delete n[R.id]}function x(R){for(let C in n){let P=n[C];for(let B in P){let z=P[B];if(z[R.id]===void 0)continue;let Q=z[R.id];for(let $ in Q)u(Q[$].object),delete Q[$];delete z[R.id]}}}function S(R){for(let C in n){let P=n[C],B=R.isInstancedMesh===!0?R.id:0,z=P[B];if(z!==void 0){for(let Q in z){let $=z[Q];for(let Z in $)u($[Z].object),delete $[Z];delete z[Q]}delete P[B],Object.keys(P).length===0&&delete n[C]}}}function M(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function My(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ey(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Bi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ai&&x!==ti&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ve("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:y,maxSamples:A,samples:E}}function wy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Jn,a=new Te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,w=_*4,y=g.clippingState||null;l.value=y,y=u(p,f,w,d);for(let A=0;A!==w;++A)y[A]=e[A];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,p){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,y=d;w!==v;++w,y+=4)o.copy(h[w]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var np=256,Ty=3,Ay=20,Sp=256,Mp=16,Ry=3,Cy=new nt,Py=new ee,Qc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Cy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Py));let m=new so(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(np,va(t))}_fromTexture(t,e){t.mapping===_s||t.mapping===Us?this._setSize(t.image.length===0?np:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Kc(t,!1,!1),n=Math.log2(t)-Ty;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Iy(),this._integrationMaterial=Ly());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Mp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ry)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Sp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Dy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Iy(){return co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sp}u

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
	`)}function Ly(){return co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mp}},`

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
	`)}function Dy(){return co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ay}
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
	`)}function Ny(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===fa||d===da)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Ma(p.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===fa||d===da,v=d===_s||d===Us;if(p||v){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Qc(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Qc(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===fa?f.mapping=_s:d===da&&(f.mapping=Us),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Uy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yi("WebGLRenderer: "+n+" extension not supported."),s}}}function Oy(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function h(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,w=m.count>=65535?Yr:qr,y=new w(Math.ceil(_/3)*6,1),A=y.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,M=0;S<_;S+=3){let b=x[S+0],R=x[S+1],C=x[S+2];A[M++]=b,A[M++]=R,A[M++]=R,A[M++]=C,A[M++]=C,A[M++]=b}}else{g=m.version;for(let x=0,S=0;x<_;x+=3){let M=x+0,b=x+1,R=x+2;A[S++]=M,A[S++]=b,A[S++]=b,A[S++]=R,A[S++]=R,A[S++]=M}}y.version=g;let E=r.get(p);E&&t.remove(E),r.set(p,y)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Fy(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),e.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),e.update(f,n,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function By(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ye("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function zy(i,t,e){let n=new WeakMap,s=new tn;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let M=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let y=a.attributes.position.count*w,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*A*4*h),x=new ko(E,y,A,h);x.type=ti,x.needsUpdate=!0;let S=w*4;for(let b=0;b<h;b++){let R=m[b],C=g[b],P=_[b],B=y*A*4*b;for(let z=0;z<R.count;z++){let Q=z*S;d===!0&&(s.fromBufferAttribute(R,z),E[B+Q+0]=s.x,E[B+Q+1]=s.y,E[B+Q+2]=s.z,E[B+Q+3]=0),p===!0&&(s.fromBufferAttribute(C,z),E[B+Q+4]=s.x,E[B+Q+5]=s.y,E[B+Q+6]=s.z,E[B+Q+7]=0),v===!0&&(s.fromBufferAttribute(P,z),E[B+Q+8]=s.x,E[B+Q+9]=s.y,E[B+Q+10]=s.z,E[B+Q+11]=P.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new Ft(y,A)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ky(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Hy={[xu]:"LINEAR_TONE_MAPPING",[_u]:"REINHARD_TONE_MAPPING",[yu]:"CINEON_TONE_MAPPING",[vu]:"ACES_FILMIC_TONE_MAPPING",[Su]:"AGX_TONE_MAPPING",[Mu]:"NEUTRAL_TONE_MAPPING",[bu]:"CUSTOM_TONE_MAPPING"};function Gy(i,t,e,n,s,r){let o=new pi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Be;u.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new fe([0,2,0,0,2,0],2));let h=new Wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ze(u,h),d=new ca(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,w=[],y=!1,A=performance.now();this.setSize=function(E,x){o.setSize(E,x),a!==null&&a.setSize(E,x),l!==null&&l.setSize(E,x);for(let S=0;S<w.length;S++){let M=w[S];M.setSize&&M.setSize(E,x)}},this.setEffects=function(E){w=E,y=w.length>0&&w[0].isRenderPass===!0;let x=o.width,S=o.height;w.length>0&&a===null&&(a=new pi(x,S,{type:Fi,depthBuffer:!1,stencilBuffer:!1}),l=new pi(x,S,{type:Fi,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&w.some(b=>b.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new fs(x,S),r===!0&&(c.format=Ki,c.type=ar)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let b=0;b<w.length;b++){let R=w[b];R.setSize&&R.setSize(x,S),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,x){if(m||E.toneMapping===Ji&&w.length===0)return!1;if(_=x,x!==null){let S=x.width,M=x.height;(o.width!==S||o.height!==M)&&this.setSize(S,M)}return y===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=Ji,!0},this.hasRenderPass=function(){return y},this.end=function(E){E.toneMapping=g,m=!0;let x=performance.now(),S=(x-A)/1e3;A=x;let M=o,b=a;for(let R=0;R<w.length;R++){let C=w[R];C.enabled!==!1&&(C.render(E,b,M,S),C.needsSwap!==!1&&(M=b,b=b===a?l:a))}if(p!==E.outputColorSpace||v!==E.toneMapping){p=E.outputColorSpace,v=E.toneMapping,h.defines={},Fe.getTransfer(p)===$e&&(h.defines.SRGB_TRANSFER="");let R=Hy[v];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,E.setRenderTarget(_),E.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Ep=new Wn,wp=new fs(1,1),Tp=new qo(1),Ap=new ko,Rp=new Ul,Cp=new Xo,ip=[],sp=[],rp=new Float32Array(16),op=new Float32Array(9),ap=new Float32Array(4);function ho(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ip[s];if(r===void 0&&(r=new Float32Array(s),ip[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function eh(i,t){let e=sp[t];e===void 0&&(e=new Int32Array(t),sp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2fv(this.addr,t),Pn(e,t)}}function Xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Cn(e,t))return;i.uniform3fv(this.addr,t),Pn(e,t)}}function qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4fv(this.addr,t),Pn(e,t)}}function Yy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,n))return;ap.set(n),i.uniformMatrix2fv(this.addr,!1,ap),Pn(e,n)}}function Zy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,n))return;op.set(n),i.uniformMatrix3fv(this.addr,!1,op),Pn(e,n)}}function $y(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,n))return;rp.set(n),i.uniformMatrix4fv(this.addr,!1,rp),Pn(e,n)}}function jy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2iv(this.addr,t),Pn(e,t)}}function Ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;i.uniform3iv(this.addr,t),Pn(e,t)}}function Qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4iv(this.addr,t),Pn(e,t)}}function t1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2uiv(this.addr,t),Pn(e,t)}}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;i.uniform3uiv(this.addr,t),Pn(e,t)}}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4uiv(this.addr,t),Pn(e,t)}}function nh(i){return i.version===0&&(i.compareFunction=Nu,i.needsUpdate=!0),i}function s1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nh(wp):r=Ep,e.setTexture2D(t||r,s)}function r1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rp,s)}function o1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nh(Tp):r=Cp,e.setTextureCube(t||r,s)}function a1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ap,s)}function l1(i){switch(i){case 5126:return Vy;case 35664:return Wy;case 35665:return Xy;case 35666:return qy;case 35674:return Yy;case 35675:return Zy;case 35676:return $y;case 5124:case 35670:return jy;case 35667:case 35671:return Jy;case 35668:case 35672:return Ky;case 35669:case 35673:return Qy;case 5125:return t1;case 36294:return e1;case 36295:return n1;case 36296:return i1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return r1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return a1}}function c1(i,t){i.uniform1fv(this.addr,t)}function h1(i,t){let e=ho(t,this.size,2);i.uniform2fv(this.addr,e)}function u1(i,t){let e=ho(t,this.size,3);i.uniform3fv(this.addr,e)}function f1(i,t){let e=ho(t,this.size,4);i.uniform4fv(this.addr,e)}function d1(i,t){let e=ho(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function p1(i,t){let e=ho(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function m1(i,t){let e=ho(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function g1(i,t){i.uniform1iv(this.addr,t)}function x1(i,t){i.uniform2iv(this.addr,t)}function _1(i,t){i.uniform3iv(this.addr,t)}function y1(i,t){i.uniform4iv(this.addr,t)}function v1(i,t){i.uniform1uiv(this.addr,t)}function b1(i,t){i.uniform2uiv(this.addr,t)}function S1(i,t){i.uniform3uiv(this.addr,t)}function M1(i,t){i.uniform4uiv(this.addr,t)}function E1(i,t,e){let n=this.cache,s=t.length,r=eh(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=nh(wp):o=Ep;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function w1(i,t,e){let n=this.cache,s=t.length,r=eh(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Rp,r[o])}function T1(i,t,e){let n=this.cache,s=t.length,r=eh(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=nh(Tp):o=Cp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function A1(i,t,e){let n=this.cache,s=t.length,r=eh(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ap,r[o])}function R1(i){switch(i){case 5126:return c1;case 35664:return h1;case 35665:return u1;case 35666:return f1;case 35674:return d1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return x1;case 35668:case 35672:return _1;case 35669:case 35673:return y1;case 5125:return v1;case 36294:return b1;case 36295:return S1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return A1}}var Zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=l1(e.type)}},$u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=R1(e.type)}},ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Xu=/(\w+)(\])?(\[|\.)?/g;function lp(i,t){i.seq.push(t),i.map[t.id]=t}function C1(i,t,e){let n=i.name,s=n.length;for(Xu.lastIndex=0;;){let r=Xu.exec(n),o=Xu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){lp(e,c===void 0?new Zu(a,i,t):new $u(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new ju(a),lp(e,h)),e=h}}}var lo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);C1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function cp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var P1=37297,I1=0;function L1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var hp=new Te;function D1(i){Fe._getMatrix(hp,Fe.workingColorSpace,i);let t=`mat3( ${hp.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(i)){case Bo:return[t,"LinearTransferOETF"];case $e:return[t,"sRGBTransferOETF"];default:return ve("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function up(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+L1(i.getShaderSource(t),a)}else return r}function N1(i,t){let e=D1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var U1={[xu]:"Linear",[_u]:"Reinhard",[yu]:"Cineon",[vu]:"ACESFilmic",[Su]:"AgX",[Mu]:"Neutral",[bu]:"Custom"};function O1(i,t){let e=U1[t];return e===void 0?(ve("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jc=new nt;function F1(){Fe.getLuminanceCoefficients(jc);let i=jc.x.toFixed(4),t=jc.y.toFixed(4),e=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function z1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function k1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Sa(i){return i!==""}function fp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var H1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ju(i){return i.replace(H1,G1)}function G1(i,t){let e=Se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ju(e)}var V1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pp(i){return i.replace(V1,W1)}function W1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var X1={[ir]:"SHADOWMAP_TYPE_PCF",[ro]:"SHADOWMAP_TYPE_VSM"};function q1(i){return X1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Y1={[Us]:"ENVMAP_MODE_REFRACTION"};function Z1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Y1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $1={[gu]:"ENVMAP_BLENDING_MULTIPLY",[Cd]:"ENVMAP_BLENDING_MIX",[Pd]:"ENVMAP_BLENDING_ADD"};function j1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$1[i.combine]||"ENVMAP_BLENDING_NONE"}function J1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=q1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Z1(e),h=j1(e),f=B1(e),d=z1(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Sa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Sa).join(`
`),m.length>0&&(m+=`
`)):(v=[mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),m=[mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ji?"#define TONE_MAPPING":"",e.toneMapping!==Ji?Se.tonemapping_pars_fragment:"",e.toneMapping!==Ji?O1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,N1("linearToOutputTexel",e.outputColorSpace),F1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sa).join(`
`)),o=Ju(o),o=fp(o,e),o=dp(o,e),a=Ju(a),a=fp(a,e),a=dp(a,e),o=pp(o),a=pp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+o,w=g+m+a,y=cp(s,s.VERTEX_SHADER,_),A=cp(s,s.FRAGMENT_SHADER,w);s.attachShader(p,y),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(b){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(A)||"",B=R.trim(),z=C.trim(),Q=P.trim(),$=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,A);else{let V=up(s,y,"vertex"),q=up(s,A,"fragment");ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+B+`
`+V+`
`+q)}else B!==""?ve("WebGLProgram: Program Info Log:",B):(z===""||Q==="")&&(Z=!1);Z&&(b.diagnostics={runnable:$,programLog:B,vertexShader:{log:z,prefix:v},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(y),s.deleteShader(A),x=new lo(s,p),S=k1(s,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(p,P1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}var K1=0,Ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qu(t),e.set(t,n)),n}},Qu=class{constructor(t){this.id=K1++,this.code=t,this.usedTimes=0}};function Q1(i){return i===Os||i===_a||i===ya}function tv(i,t,e,n,s,r){let o=new Vr,a=new Ku,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,M,b,R,C){let P=b.fog,B=R.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=t.get(x.envMap||z,Q),Z=f[x.type],V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&ve("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,W=q!==void 0?q.length:0,Y=0;B.morphAttributes.position!==void 0&&(Y=1),B.morphAttributes.normal!==void 0&&(Y=2),B.morphAttributes.color!==void 0&&(Y=3);let K,G,U,F;if(Z){let Kt=ts[Z];K=Kt.vertexShader,G=Kt.fragmentShader}else{K=x.vertexShader,G=x.fragmentShader;let Kt=a.getVertexShaderStage(x),ie=a.getFragmentShaderStage(x);a.update(x,Kt,ie),U=Kt.id,F=ie.id}let at=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),gt=R.isInstancedMesh===!0,pt=R.isBatchedMesh===!0,_t=!!x.map,rt=!!x.matcap,ot=!!$,D=ot&&$.isPMREMTexture===!0,I=!!x.aoMap,O=!!x.lightMap,j=!!x.bumpMap&&x.wireframe===!1,tt=!!x.normalMap,st=!!x.displacementMap,ct=!!x.emissiveMap,It=!!x.metalnessMap,H=!!x.roughnessMap,et=x.anisotropy>0,L=x.clearcoat>0,bt=x.diffuseRoughness>0,ht=x.dispersion>0,Lt=x.retroreflectivity>0,Mt=x.iridescence>0,Bt=x.sheen>0,kt=x.transmission>0,Xt=et&&!!x.anisotropyMap,k=L&&!!x.clearcoatMap,T=L&&!!x.clearcoatNormalMap,ut=L&&!!x.clearcoatRoughnessMap,Ot=bt&&!!x.diffuseRoughnessMap,zt=Mt&&!!x.iridescenceMap,Vt=Mt&&!!x.iridescenceThicknessMap,Gt=Bt&&!!x.sheenColorMap,Tt=Bt&&!!x.sheenRoughnessMap,Pt=!!x.specularMap,St=!!x.specularColorMap,Nt=!!x.specularIntensityMap,J=kt&&!!x.transmissionMap,yt=kt&&!!x.thicknessMap,Ut=!!x.gradientMap,Ct=!!x.alphaMap,qt=x.alphaTest>0,Zt=!!x.alphaHash,me=!!x.extensions,Wt=Ji;x.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Wt=i.toneMapping);let we=D?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,te={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:K,fragmentShader:G,defines:x.defines,customVertexShaderID:U,customFragmentShaderID:F,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:pt,batchingColor:pt&&R._colorsTexture!==null,instancing:gt,instancingColor:gt&&R.instanceColor!==null,instancingMorph:gt&&R.morphTexture!==null,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:_t,matcap:rt,envMap:ot,envMapMode:ot&&$.mapping,envMapPMREM:D,envMapMaxLod:D?we.length-1:null,envMapSize:D?we[0].width:null,aoMap:I,lightMap:O,bumpMap:j,normalMap:tt,displacementMap:st,emissiveMap:ct,normalMapObjectSpace:tt&&x.normalMapType===Dd,normalMapTangentSpace:tt&&x.normalMapType===Yc,packedNormalMap:tt&&x.normalMapType===Yc&&Q1(x.normalMap.format),metalnessMap:It,roughnessMap:H,anisotropy:et,anisotropyMap:Xt,clearcoat:L,clearcoatMap:k,clearcoatNormalMap:T,clearcoatRoughnessMap:ut,diffuseRoughness:bt,diffuseRoughnessMap:Ot,dispersion:ht,retroreflection:Lt,iridescence:Mt,iridescenceMap:zt,iridescenceThicknessMap:Vt,sheen:Bt,sheenColorMap:Gt,sheenRoughnessMap:Tt,specularMap:Pt,specularColorMap:St,specularIntensityMap:Nt,transmission:kt,transmissionMap:J,thicknessMap:yt,gradientMap:Ut,opaque:x.transparent===!1&&x.blending===oo&&x.alphaToCoverage===!1,alphaMap:Ct,alphaTest:qt,alphaHash:Zt,combine:x.combine,mapUv:_t&&d(x.map.channel),aoMapUv:I&&d(x.aoMap.channel),lightMapUv:O&&d(x.lightMap.channel),bumpMapUv:j&&d(x.bumpMap.channel),normalMapUv:tt&&d(x.normalMap.channel),displacementMapUv:st&&d(x.displacementMap.channel),emissiveMapUv:ct&&d(x.emissiveMap.channel),metalnessMapUv:It&&d(x.metalnessMap.channel),roughnessMapUv:H&&d(x.roughnessMap.channel),anisotropyMapUv:Xt&&d(x.anisotropyMap.channel),clearcoatMapUv:k&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ot&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:zt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&d(x.sheenRoughnessMap.channel),specularMapUv:Pt&&d(x.specularMap.channel),specularColorMapUv:St&&d(x.specularColorMap.channel),specularIntensityMapUv:Nt&&d(x.specularIntensityMap.channel),transmissionMapUv:J&&d(x.transmissionMap.channel),thicknessMapUv:yt&&d(x.thicknessMap.channel),alphaMapUv:Ct&&d(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(tt||et),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!B.attributes.uv&&(_t||Ct),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&tt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:it,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:Y,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Kt=>Kt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:Wt,decodeVideoTexture:_t&&x.map.isVideoTexture===!0&&Fe.getTransfer(x.map.colorSpace)===$e,decodeVideoTextureEmissive:ct&&x.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(x.emissiveMap.colorSpace)===$e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ee,flipSided:x.side===Bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:me&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&x.extensions.multiDraw===!0||pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let M in x.defines)S.push(M),S.push(x.defines[M]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let S=f[x.type],M;if(S){let b=ts[S];M=jd.clone(b.uniforms)}else M=x.uniforms;return M}function w(x,S){let M=u.get(S);return M!==void 0?++M.usedTimes:(M=new J1(i,S,x,s),c.push(M),u.set(S,M)),M}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:E}}function ev(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function nv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function gp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,v,m,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=o(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function l(f,d,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let w=a(f,d,p,v,m,g);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(f,d,p,v,m,g){let _=a(f,d,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function u(f,d){e.length>1&&e.sort(f||nv),n.length>1&&n.sort(d||gp),s.length>1&&s.sort(d||gp)}function h(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function iv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new xp,i.set(n,[o])):s>=r.length?(o=new xp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function sv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new ee};break;case"SpotLight":e={position:new nt,direction:new nt,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function rv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ov=0;function av(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function lv(i){let t=new sv,e=rv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new nt,r=new Ue,o=new Ue;function a(c){let u=0,h=0,f=0,d=0,p=0,v=0,m=0,g=0,_=0,w=0,y=0,A=0,E=0,x=0,S=0,M=0;c.sort(av);for(let R=0,C=c.length;R<C;R++){let P=c[R],B=P.color,z=P.intensity,Q=P.distance,$=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Os?$=P.shadow.map.texture:$=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=B.r*z,h+=B.g*z,f+=B.b*z;else if(P.isSunLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,q=e.get(P);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=$;let W=V.getViewportCount();for(let Y=0;Y<W;Y++)n.sunShadowMatrix[v+Y]=V.getMatrix(Y),n.sunShadowCascade[v+Y]=V._cascadeData[Y];v+=W,p++}n.sun[d]=Z,d++}else if(P.isDirectionalLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,q=e.get(P);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=P.shadow.matrix,A++}n.directional[m]=Z,m++}else if(P.isSpotLight){let Z=t.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(B).multiplyScalar(z),Z.distance=Q,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,n.spot[_]=Z;let V=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,V.updateMatrices(P),P.castShadow&&M++),n.spotLightMatrix[_]=V.matrix,P.castShadow){let q=e.get(P);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=$,x++}_++}else if(P.isRectAreaLight){let Z=t.get(P);Z.color.copy(B).multiplyScalar(z),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=Z,w++}else if(P.isPointLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){let V=P.shadow,q=e.get(P);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,q.shadowCameraNear=V.camera.near,q.shadowCameraFar=V.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=P.shadow.matrix,E++}n.point[g]=Z,g++}else if(P.isHemisphereLight){let Z=t.get(P);Z.skyColor.copy(P.color).multiplyScalar(z),Z.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[y]=Z,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ne.LTC_FLOAT_1,n.rectAreaLTC2=ne.LTC_FLOAT_2):(n.rectAreaLTC1=ne.LTC_HALF_1,n.rectAreaLTC2=ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let b=n.hash;(b.sunLength!==d||b.directionalLength!==m||b.pointLength!==g||b.spotLength!==_||b.rectAreaLength!==w||b.hemiLength!==y||b.numSunShadows!==p||b.numDirectionalShadows!==A||b.numPointShadows!==E||b.numSpotShadows!==x||b.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=w,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-M,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=M,b.sunLength=d,b.directionalLength=m,b.pointLength=g,b.spotLength=_,b.rectAreaLength=w,b.hemiLength=y,b.numSunShadows=p,b.numDirectionalShadows=A,b.numPointShadows=E,b.numSpotShadows=x,b.numSpotMaps=S,n.version=ov++)}function l(c,u){let h=0,f=0,d=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let y=c[_];if(y.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(y.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function _p(i){let t=new lv(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function cv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new _p(i),t.set(s,[a])):r>=o.length?(a=new _p(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uv=`uniform sampler2D shadow_pass;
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
}`,fv=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],dv=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],yp=new Ue,ba=new nt,qu=new nt;function pv(i,t,e){let n=new As,s=new Ft,r=new Ft,o=new tn,a=new Xl,l=new ql,c={},u=e.maxTextureSize,h={[Ns]:Bn,[Bn]:Ns,[Ee]:Ee},f=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:hv,fragmentShader:uv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Be;p.setAttribute("position",new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ze(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let g=this.type;this.render=function(E,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===md&&(ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let M=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),C=i.state;C.setBlending(sr),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(z=>z.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,z=E.length;B<z;B++){let Q=E[B],$=Q.shadow;if($===void 0){ve("WebGLShadowMap:",Q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let Z=$.getFrameExtents();s.multiply(Z),r.copy($.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,$.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,$.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=V,$.map===null||P===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===ro){if(Q.isPointLight){ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new pi(s.x,s.y,{format:Os,type:Fi,minFilter:dn,magFilter:dn,generateMipmaps:!1}),$.map.texture.name=Q.name+".shadowMap",$.map.depthTexture=new fs(s.x,s.y,ti),$.map.depthTexture.name=Q.name+".shadowMapDepth",$.map.depthTexture.format=$i,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=fn,$.map.depthTexture.magFilter=fn}else Q.isPointLight?($.map=new Ma(s.x),$.map.depthTexture=new qo(s.x,Oi)):($.map=new pi(s.x,s.y),$.map.depthTexture=new fs(s.x,s.y,Oi)),$.map.depthTexture.name=Q.name+".shadowMap",$.map.depthTexture.format=$i,this.type===ir?($.map.depthTexture.compareFunction=V?Du:Lu,$.map.depthTexture.minFilter=dn,$.map.depthTexture.magFilter=dn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=fn,$.map.depthTexture.magFilter=fn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let q=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Q.isPointLight!==!0&&$.updateMatrices(Q,S);let W=($.camera.layers.mask&4294967294)!==0?$.camera.layers:S.layers;for(let Y=0;Y<q;Y++){let K=$.getCamera(Y);if(Q.isPointLight){let G=$.camera,U=$.matrix,F=Q.distance||G.far;F!==G.far&&(G.far=F,G.updateProjectionMatrix()),ba.setFromMatrixPosition(Q.matrixWorld),G.position.copy(ba),qu.copy(G.position),qu.add(fv[Y]),G.up.copy(dv[Y]),G.lookAt(qu),G.updateMatrixWorld(),U.makeTranslation(-ba.x,-ba.y,-ba.z),yp.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),$._frustum.setFromProjectionMatrix(yp,G.coordinateSystem,G.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Y),i.clear();else{Y===0&&(i.setRenderTarget($.map),i.clear());let G=$.getViewport(Y);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),C.viewport(o)}n=$.getFrustum(Y),y(x,S,K,Q,W,this.type)}$.isPointLightShadow!==!0&&this.type===ro&&_($,S),$.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,R)};function _(E,x){let S=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new pi(s.x,s.y,{format:Os,type:Fi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,S,d,v,null)}function w(E,x,S,M){let b=null,R=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let C=b.uuid,P=x.uuid,B=c[C];B===void 0&&(B={},c[C]=B);let z=B[P];z===void 0&&(z=b.clone(),B[P]=z,x.addEventListener("dispose",A)),b=z}if(b.visible=x.visible,b.wireframe=x.wireframe,M===ro?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:h[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let C=i.properties.get(b);C.light=S}return b}function y(E,x,S,M,b,R){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===ro)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let B=t.update(E),z=E.material;if(Array.isArray(z)){let Q=B.groups;for(let $=0,Z=Q.length;$<Z;$++){let V=Q[$],q=z[V.materialIndex];if(q&&q.visible){let W=w(E,q,M,R);E.onBeforeShadow(i,E,x,S,B,W,V),i.renderBufferDirect(S,null,B,W,E,V),E.onAfterShadow(i,E,x,S,B,W,V)}}}else if(z.visible){let Q=w(E,z,M,R);E.onBeforeShadow(i,E,x,S,B,Q,null),i.renderBufferDirect(S,null,B,Q,E,null),E.onAfterShadow(i,E,x,S,B,Q,null)}}let P=E.children;for(let B=0,z=P.length;B<z;B++)y(P[B],x,S,M,b,R)}function A(E){E.target.removeEventListener("dispose",A);for(let S in c){let M=c[S],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function mv(i,t){function e(){let J=!1,yt=new tn,Ut=null,Ct=new tn(0,0,0,0);return{setMask:function(qt){Ut!==qt&&!J&&(i.colorMask(qt,qt,qt,qt),Ut=qt)},setLocked:function(qt){J=qt},setClear:function(qt,Zt,me,Wt,we){we===!0&&(qt*=Wt,Zt*=Wt,me*=Wt),yt.set(qt,Zt,me,Wt),Ct.equals(yt)===!1&&(i.clearColor(qt,Zt,me,Wt),Ct.copy(yt))},reset:function(){J=!1,Ut=null,Ct.set(-1,0,0,0)}}}function n(){let J=!1,yt=!1,Ut=null,Ct=null,qt=null;return{setReversed:function(Zt){if(yt!==Zt){let me=t.get("EXT_clip_control");Zt?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),yt=Zt;let Wt=qt;qt=null,this.setClear(Wt)}},getReversed:function(){return yt},setTest:function(Zt){Zt?it(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(Zt){Ut!==Zt&&!J&&(i.depthMask(Zt),Ut=Zt)},setFunc:function(Zt){if(yt&&(Zt=Vd[Zt]),Ct!==Zt){switch(Zt){case El:i.depthFunc(i.NEVER);break;case wl:i.depthFunc(i.ALWAYS);break;case Tl:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case Al:i.depthFunc(i.EQUAL);break;case Rl:i.depthFunc(i.GEQUAL);break;case Cl:i.depthFunc(i.GREATER);break;case Pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=Zt}},setLocked:function(Zt){J=Zt},setClear:function(Zt){qt!==Zt&&(qt=Zt,yt&&(Zt=1-Zt),i.clearDepth(Zt))},reset:function(){J=!1,Ut=null,Ct=null,qt=null,yt=!1}}}function s(){let J=!1,yt=null,Ut=null,Ct=null,qt=null,Zt=null,me=null,Wt=null,we=null;return{setTest:function(te){J||(te?it(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(te){yt!==te&&!J&&(i.stencilMask(te),yt=te)},setFunc:function(te,Kt,ie){(Ut!==te||Ct!==Kt||qt!==ie)&&(i.stencilFunc(te,Kt,ie),Ut=te,Ct=Kt,qt=ie)},setOp:function(te,Kt,ie){(Zt!==te||me!==Kt||Wt!==ie)&&(i.stencilOp(te,Kt,ie),Zt=te,me=Kt,Wt=ie)},setLocked:function(te){J=te},setClear:function(te){we!==te&&(i.clearStencil(te),we=te)},reset:function(){J=!1,yt=null,Ut=null,Ct=null,qt=null,Zt=null,me=null,Wt=null,we=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,w=null,y=null,A=null,E=null,x=null,S=new ee(0,0,0),M=0,b=!1,R=null,C=null,P=null,B=null,z=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,Z=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),$=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),$=Z>=2);let q=null,W={},Y=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),G=new tn().fromArray(Y),U=new tn().fromArray(K);function F(J,yt,Ut,Ct){let qt=new Uint8Array(4),Zt=i.createTexture();i.bindTexture(J,Zt),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<Ut;me++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,qt):i.texImage2D(yt+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,qt);return Zt}let at={};at[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(i.DEPTH_TEST),o.setFunc(Fr),tt(!1),st(uu),it(i.CULL_FACE),O(sr);function it(J){u[J]!==!0&&(i.enable(J),u[J]=!0)}function gt(J){u[J]!==!1&&(i.disable(J),u[J]=!1)}function pt(J,yt){return J===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===yt&&f[i.READ_FRAMEBUFFER]===yt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,yt),f[i.DRAW_FRAMEBUFFER]=yt,f[i.READ_FRAMEBUFFER]=yt,!0):f[J]===yt?!1:(i.bindFramebuffer(J,yt),f[J]=yt,!0)}function _t(J){return J===i.FRAMEBUFFER&&(J=i.DRAW_FRAMEBUFFER),f[J]||null}function rt(J,yt){let Ut=p,Ct=!1;if(J){Ut=d.get(yt),Ut===void 0&&(Ut=[],d.set(yt,Ut));let qt=J.textures;if(Ut.length!==qt.length||Ut[0]!==i.COLOR_ATTACHMENT0){for(let Zt=0,me=qt.length;Zt<me;Zt++)Ut[Zt]=i.COLOR_ATTACHMENT0+Zt;Ut.length=qt.length,Ct=!0}}else Ut[0]!==i.BACK&&(Ut[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(Ut)}function ot(J){return v!==J?(i.useProgram(J),v=J,!0):!1}let D={[rr]:i.FUNC_ADD,[gd]:i.FUNC_SUBTRACT,[xd]:i.FUNC_REVERSE_SUBTRACT};D[_d]=i.MIN,D[yd]=i.MAX;let I={[rc]:i.ZERO,[oc]:i.ONE,[vd]:i.SRC_COLOR,[pu]:i.SRC_ALPHA,[Td]:i.SRC_ALPHA_SATURATE,[Ed]:i.DST_COLOR,[Sd]:i.DST_ALPHA,[bd]:i.ONE_MINUS_SRC_COLOR,[mu]:i.ONE_MINUS_SRC_ALPHA,[wd]:i.ONE_MINUS_DST_COLOR,[Md]:i.ONE_MINUS_DST_ALPHA,[Ad]:i.CONSTANT_COLOR,[Rd]:i.ONE_MINUS_CONSTANT_COLOR,[ac]:i.CONSTANT_ALPHA,[lc]:i.ONE_MINUS_CONSTANT_ALPHA};function O(J,yt,Ut,Ct,qt,Zt,me,Wt,we,te){if(J===sr){m===!0&&(gt(i.BLEND),m=!1);return}if(m===!1&&(it(i.BLEND),m=!0),J!==sc){if(J!==g||te!==b){if((_!==rr||A!==rr)&&(i.blendEquation(i.FUNC_ADD),_=rr,A=rr),te)switch(J){case oo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFunc(i.ONE,i.ONE);break;case fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case du:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ye("WebGLState: Invalid blending: ",J);break}else switch(J){case oo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fu:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",J);break}w=null,y=null,E=null,x=null,S.set(0,0,0),M=0,g=J,b=te}return}qt=qt||yt,Zt=Zt||Ut,me=me||Ct,(yt!==_||qt!==A)&&(i.blendEquationSeparate(D[yt],D[qt]),_=yt,A=qt),(Ut!==w||Ct!==y||Zt!==E||me!==x)&&(i.blendFuncSeparate(I[Ut],I[Ct],I[Zt],I[me]),w=Ut,y=Ct,E=Zt,x=me),(Wt.equals(S)===!1||we!==M)&&(i.blendColor(Wt.r,Wt.g,Wt.b,we),S.copy(Wt),M=we),g=J,b=!1}function j(J,yt){J.side===Ee?gt(i.CULL_FACE):it(i.CULL_FACE);let Ut=J.side===Bn;yt&&(Ut=!Ut),tt(Ut),J.blending===oo&&J.transparent===!1?O(sr):O(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),r.setMask(J.colorWrite);let Ct=J.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),It(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(J){R!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),R=J)}function st(J){J!==dd?(it(i.CULL_FACE),J!==C&&(J===uu?i.cullFace(i.BACK):J===pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),C=J}function ct(J){J!==P&&($&&i.lineWidth(J),P=J)}function It(J,yt,Ut){J?(it(i.POLYGON_OFFSET_FILL),(B!==yt||z!==Ut)&&(B=yt,z=Ut,o.getReversed()&&(yt=-yt,Ut=-Ut),i.polygonOffset(yt,Ut))):gt(i.POLYGON_OFFSET_FILL)}function H(J){J?it(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function et(J){J===void 0&&(J=i.TEXTURE0+Q-1),q!==J&&(i.activeTexture(J),q=J)}function L(J,yt,Ut){Ut===void 0&&(q===null?Ut=i.TEXTURE0+Q-1:Ut=q);let Ct=W[Ut];Ct===void 0&&(Ct={type:void 0,texture:void 0},W[Ut]=Ct),(Ct.type!==J||Ct.texture!==yt)&&(q!==Ut&&(i.activeTexture(Ut),q=Ut),i.bindTexture(J,yt||at[J]),Ct.type=J,Ct.texture=yt)}function bt(){let J=W[q];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function ht(){try{i.compressedTexImage2D(...arguments)}catch(J){ye("WebGLState:",J)}}function Lt(){try{i.compressedTexImage3D(...arguments)}catch(J){ye("WebGLState:",J)}}function Mt(){try{i.texSubImage2D(...arguments)}catch(J){ye("WebGLState:",J)}}function Bt(){try{i.texSubImage3D(...arguments)}catch(J){ye("WebGLState:",J)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(J){ye("WebGLState:",J)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(J){ye("WebGLState:",J)}}function k(){try{i.texStorage2D(...arguments)}catch(J){ye("WebGLState:",J)}}function T(){try{i.texStorage3D(...arguments)}catch(J){ye("WebGLState:",J)}}function ut(){try{i.texImage2D(...arguments)}catch(J){ye("WebGLState:",J)}}function Ot(){try{i.texImage3D(...arguments)}catch(J){ye("WebGLState:",J)}}function zt(J){return h[J]!==void 0?h[J]:i.getParameter(J)}function Vt(J,yt){h[J]!==yt&&(i.pixelStorei(J,yt),h[J]=yt)}function Gt(J){G.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),G.copy(J))}function Tt(J){U.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),U.copy(J))}function Pt(J,yt){let Ut=c.get(yt);Ut===void 0&&(Ut=new WeakMap,c.set(yt,Ut));let Ct=Ut.get(J);Ct===void 0&&(Ct=i.getUniformBlockIndex(yt,J.name),i.uniformBlockBinding(yt,Ct,Ct),Ut.set(J,Ct))}function St(J,yt,Ut){let qt=c.get(yt).get(J);l[qt]!==Ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,qt,Ut),l[qt]=Ut)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,W={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,w=null,y=null,A=null,E=null,x=null,S=new ee(0,0,0),M=0,b=!1,R=null,C=null,P=null,B=null,z=null,G.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:gt,bindFramebuffer:pt,getBoundFramebuffer:_t,drawBuffers:rt,useProgram:ot,setBlending:O,setMaterial:j,setFlipSided:tt,setCullFace:st,setLineWidth:ct,setPolygonOffset:It,setScissorTest:H,activeTexture:et,bindTexture:L,unbindTexture:bt,compressedTexImage2D:ht,compressedTexImage3D:Lt,texImage2D:ut,texImage3D:Ot,pixelStorei:Vt,getParameter:zt,updateUBOMapping:Pt,uniformBlockBinding:St,texStorage2D:k,texStorage3D:T,texSubImage2D:Mt,texSubImage3D:Bt,compressedTexSubImage2D:kt,compressedTexSubImage3D:Xt,scissor:Gt,viewport:Tt,reset:Nt}}function gv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(k=>p.delete(k)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,T){return m?new OffscreenCanvas(k,T):zr("canvas")}function _(k,T,ut){let Ot=1,zt=Xt(k);if((zt.width>ut||zt.height>ut)&&(Ot=ut/Math.max(zt.width,zt.height)),Ot<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let Vt=Math.floor(Ot*zt.width),Gt=Math.floor(Ot*zt.height);f===void 0&&(f=g(Vt,Gt));let Tt=T?g(Vt,Gt):f;return Tt.width=Vt,Tt.height=Gt,Tt.getContext("2d").drawImage(k,0,0,Vt,Gt),ve("WebGLRenderer: Texture has been resized from ("+zt.width+"x"+zt.height+") to ("+Vt+"x"+Gt+")."),Tt}else return"data"in k&&ve("WebGLRenderer: Image in DataTexture is too big ("+zt.width+"x"+zt.height+")."),k;return k}function w(k){return k.type===ti&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:k.generateMipmaps}function y(k){i.generateMipmap(k)}function A(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(k,T,ut,Ot,zt,Vt=!1){if(k!==null){if(i[k]!==void 0)return i[k];ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Gt;Ot&&(Gt=t.get("EXT_texture_norm16"),Gt||ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Tt=T;if(T===i.RED&&(ut===i.FLOAT&&(Tt=i.R32F),ut===i.HALF_FLOAT&&(Tt=i.R16F),ut===i.UNSIGNED_BYTE&&(Tt=i.R8),ut===i.UNSIGNED_SHORT&&Gt&&(Tt=Gt.R16_EXT),ut===i.SHORT&&Gt&&(Tt=Gt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(ut===i.UNSIGNED_BYTE&&(Tt=i.R8UI),ut===i.UNSIGNED_SHORT&&(Tt=i.R16UI),ut===i.UNSIGNED_INT&&(Tt=i.R32UI),ut===i.BYTE&&(Tt=i.R8I),ut===i.SHORT&&(Tt=i.R16I),ut===i.INT&&(Tt=i.R32I)),T===i.RG&&(ut===i.FLOAT&&(Tt=i.RG32F),ut===i.HALF_FLOAT&&(Tt=i.RG16F),ut===i.UNSIGNED_BYTE&&(Tt=i.RG8),ut===i.UNSIGNED_SHORT&&Gt&&(Tt=Gt.RG16_EXT),ut===i.SHORT&&Gt&&(Tt=Gt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(ut===i.UNSIGNED_BYTE&&(Tt=i.RG8UI),ut===i.UNSIGNED_SHORT&&(Tt=i.RG16UI),ut===i.UNSIGNED_INT&&(Tt=i.RG32UI),ut===i.BYTE&&(Tt=i.RG8I),ut===i.SHORT&&(Tt=i.RG16I),ut===i.INT&&(Tt=i.RG32I)),T===i.RGB_INTEGER&&(ut===i.UNSIGNED_BYTE&&(Tt=i.RGB8UI),ut===i.UNSIGNED_SHORT&&(Tt=i.RGB16UI),ut===i.UNSIGNED_INT&&(Tt=i.RGB32UI),ut===i.BYTE&&(Tt=i.RGB8I),ut===i.SHORT&&(Tt=i.RGB16I),ut===i.INT&&(Tt=i.RGB32I)),T===i.RGBA_INTEGER&&(ut===i.UNSIGNED_BYTE&&(Tt=i.RGBA8UI),ut===i.UNSIGNED_SHORT&&(Tt=i.RGBA16UI),ut===i.UNSIGNED_INT&&(Tt=i.RGBA32UI),ut===i.BYTE&&(Tt=i.RGBA8I),ut===i.SHORT&&(Tt=i.RGBA16I),ut===i.INT&&(Tt=i.RGBA32I)),T===i.RGB&&(ut===i.UNSIGNED_SHORT&&Gt&&(Tt=Gt.RGB16_EXT),ut===i.SHORT&&Gt&&(Tt=Gt.RGB16_SNORM_EXT),ut===i.UNSIGNED_INT_5_9_9_9_REV&&(Tt=i.RGB9_E5),ut===i.UNSIGNED_INT_10F_11F_11F_REV&&(Tt=i.R11F_G11F_B10F)),T===i.RGBA){let Pt=Vt?Bo:Fe.getTransfer(zt);ut===i.FLOAT&&(Tt=i.RGBA32F),ut===i.HALF_FLOAT&&(Tt=i.RGBA16F),ut===i.UNSIGNED_BYTE&&(Tt=Pt===$e?i.SRGB8_ALPHA8:i.RGBA8),ut===i.UNSIGNED_SHORT&&Gt&&(Tt=Gt.RGBA16_EXT),ut===i.SHORT&&Gt&&(Tt=Gt.RGBA16_SNORM_EXT),ut===i.UNSIGNED_SHORT_4_4_4_4&&(Tt=i.RGBA4),ut===i.UNSIGNED_SHORT_5_5_5_1&&(Tt=i.RGB5_A1)}return(Tt===i.R16F||Tt===i.R32F||Tt===i.RG16F||Tt===i.RG32F||Tt===i.RGBA16F||Tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Tt}function x(k,T){let ut;return k?T===null||T===Oi||T===ar?ut=i.DEPTH24_STENCIL8:T===ti?ut=i.DEPTH32F_STENCIL8:T===ao&&(ut=i.DEPTH24_STENCIL8,ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Oi||T===ar?ut=i.DEPTH_COMPONENT24:T===ti?ut=i.DEPTH_COMPONENT32F:T===ao&&(ut=i.DEPTH_COMPONENT16),ut}function S(k,T){return w(k)===!0||k.isFramebufferTexture&&k.minFilter!==fn&&k.minFilter!==dn?Math.log2(Math.max(T.width,T.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?T.mipmaps.length:1}function M(k){let T=new WeakRef(k);n.get(k).__ref=T,p.add(T),v.register(k,T,T)}function b(k){let T=n.get(k).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function R(k){P(k.target)}function C(k){B(k.target)}function P(k){k.removeEventListener("dispose",R),b(k),Q(k),k.isVideoTexture&&u.delete(k),k.isHTMLTexture&&h.delete(k)}function B(k){k.removeEventListener("dispose",C),b(k),Z(k)}function z(){for(let k of p){let T=k.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):P(T))}p.clear(),h.clear()}function Q(k){let T=n.get(k);if(T.__webglInit===void 0)return;let ut=k.source,Ot=d.get(ut);if(Ot){let zt=Ot[T.__cacheKey];zt.usedTimes--,zt.usedTimes===0&&$(k),Object.keys(Ot).length===0&&d.delete(ut)}n.remove(k)}function $(k){let T=n.get(k);i.deleteTexture(T.__webglTexture);let ut=k.source,Ot=d.get(ut);delete Ot[T.__cacheKey],o.memory.textures--}function Z(k){let T=n.get(k);T.__depthDisposeCallback&&T.__depthDisposeCallback();let ut=k.depthTexture;if(ut&&ut.renderTarget===k&&P(ut),k.isWebGLCubeRenderTarget)for(let zt=0;zt<6;zt++){if(Array.isArray(T.__webglFramebuffer[zt]))for(let Vt=0;Vt<T.__webglFramebuffer[zt].length;Vt++)i.deleteFramebuffer(T.__webglFramebuffer[zt][Vt]);else i.deleteFramebuffer(T.__webglFramebuffer[zt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[zt])}else{if(Array.isArray(T.__webglFramebuffer))for(let zt=0;zt<T.__webglFramebuffer.length;zt++)i.deleteFramebuffer(T.__webglFramebuffer[zt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let zt=0;zt<T.__webglColorRenderbuffer.length;zt++)T.__webglColorRenderbuffer[zt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[zt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Ot=k.textures;for(let zt=0,Vt=Ot.length;zt<Vt;zt++){let Gt=n.get(Ot[zt]);Gt.__webglTexture&&(i.deleteTexture(Gt.__webglTexture),o.memory.textures--),n.remove(Ot[zt])}n.remove(k)}let V=0;function q(){V=0}function W(){return V}function Y(k){V=k}function K(){let k=V;return k>=s.maxTextures&&ve("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,k}function G(k){let T=[];return T.push(k.wrapS),T.push(k.wrapT),T.push(k.wrapR||0),T.push(k.magFilter),T.push(k.minFilter),T.push(k.anisotropy),T.push(k.internalFormat),T.push(k.format),T.push(k.type),T.push(k.generateMipmaps),T.push(k.mipmapsAutoUpdate),T.push(k.premultiplyAlpha),T.push(k.flipY),T.push(k.unpackAlignment),T.push(k.colorSpace),T.join()}function U(k,T){let ut=n.get(k);if(k.isVideoTexture&&Bt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&ut.__version!==k.version){let Ot=k.image;if(Ot===null)ve("WebGLRenderer: Texture marked for update but no image data found.");else if(Ot.complete===!1)ve("WebGLRenderer: Texture marked for update but image is incomplete");else{O(ut,k,T);return}}else k.isExternalTexture&&(ut.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture,i.TEXTURE0+T)}function F(k,T){let ut=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ut.__version!==k.version){O(ut,k,T);return}else k.isExternalTexture&&(ut.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ut.__webglTexture,i.TEXTURE0+T)}function at(k,T){let ut=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ut.__version!==k.version){O(ut,k,T);return}e.bindTexture(i.TEXTURE_3D,ut.__webglTexture,i.TEXTURE0+T)}function it(k,T){let ut=n.get(k);if(k.version>0&&ut.__version!==k.version){j(ut,k,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture,i.TEXTURE0+T)}let gt={[Tn]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[Il]:i.MIRRORED_REPEAT},pt={[fn]:i.NEAREST,[cc]:i.NEAREST_MIPMAP_NEAREST,[wu]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Id]:i.LINEAR_MIPMAP_NEAREST,[or]:i.LINEAR_MIPMAP_LINEAR},_t={[Ud]:i.NEVER,[Nu]:i.ALWAYS,[Od]:i.LESS,[Lu]:i.LEQUAL,[Fd]:i.EQUAL,[Du]:i.GEQUAL,[Bd]:i.GREATER,[zd]:i.NOTEQUAL};function rt(k,T){let ut=T.magFilter,Ot=T.minFilter;if(T.type===ti&&T.format!==$i&&T.format!==Ki&&t.has("OES_texture_float_linear")===!1&&((ut!==fn||Ot!==fn&&Ot!==cc)&&Yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ut=fn,Ot=Ot!==fn&&Ot!==dn&&T.mipmaps.length>0?cc:fn),i.texParameteri(k,i.TEXTURE_WRAP_S,gt[T.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,gt[T.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,gt[T.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,pt[ut]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,pt[Ot]),T.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,_t[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===fn||T.minFilter!==wu&&T.minFilter!==or||T.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let zt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,zt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ot(k,T){let ut=!1;k.__webglInit===void 0&&(k.__webglInit=!0,T.addEventListener("dispose",R),M(T));let Ot=T.source,zt=d.get(Ot);zt===void 0&&(zt={},d.set(Ot,zt));let Vt=G(T);if(Vt!==k.__cacheKey){zt[Vt]===void 0&&(zt[Vt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ut=!0),zt[Vt].usedTimes++;let Gt=zt[k.__cacheKey];Gt!==void 0&&(zt[k.__cacheKey].usedTimes--,Gt.usedTimes===0&&$(T)),k.__cacheKey=Vt,k.__webglTexture=zt[Vt].texture}return ut}function D(k,T,ut){return Math.floor(Math.floor(k/ut)/T)}function I(k,T,ut,Ot){let Vt=k.updateRanges;if(Vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,ut,Ot,T.data);else{Vt.sort((Nt,J)=>Nt.start-J.start);let Gt=0;for(let Nt=1;Nt<Vt.length;Nt++){let J=Vt[Gt],yt=Vt[Nt],Ut=J.start+J.count,Ct=D(yt.start,T.width,4),qt=D(J.start,T.width,4);yt.start<=Ut+1&&Ct===qt&&D(yt.start+yt.count-1,T.width,4)===Ct?J.count=Math.max(J.count,yt.start+yt.count-J.start):(++Gt,Vt[Gt]=yt)}Vt.length=Gt+1;let Tt=e.getParameter(i.UNPACK_ROW_LENGTH),Pt=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Nt=0,J=Vt.length;Nt<J;Nt++){let yt=Vt[Nt],Ut=Math.floor(yt.start/4),Ct=Math.ceil(yt.count/4),qt=Ut%T.width,Zt=Math.floor(Ut/T.width),me=Ct,Wt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(i.TEXTURE_2D,0,qt,Zt,me,Wt,ut,Ot,T.data)}k.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function O(k,T,ut){let Ot=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Ot=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Ot=i.TEXTURE_3D);let zt=ot(k,T),Vt=T.source;e.bindTexture(Ot,k.__webglTexture,i.TEXTURE0+ut);let Gt=n.get(Vt);if(Vt.version!==Gt.__version||zt===!0){if(e.activeTexture(i.TEXTURE0+ut),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Wt=Fe.getPrimaries(Fe.workingColorSpace),we=T.colorSpace===ys?null:Fe.getPrimaries(T.colorSpace),te=T.colorSpace===ys||Wt===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let Pt=_(T.image,!1,s.maxTextureSize);Pt=kt(T,Pt);let St=r.convert(T.format,T.colorSpace),Nt=r.convert(T.type),J=E(T.internalFormat,St,Nt,T.normalized,T.colorSpace,T.isVideoTexture);rt(Ot,T);let yt,Ut=T.mipmaps,Ct=T.isVideoTexture!==!0,qt=Gt.__version===void 0||zt===!0,Zt=Vt.dataReady,me=S(T,Pt);if(T.isDepthTexture)J=x(T.format===Ki,T.type),qt&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,J,Pt.width,Pt.height):e.texImage2D(i.TEXTURE_2D,0,J,Pt.width,Pt.height,0,St,Nt,null));else if(T.isDataTexture)if(Ut.length>0){Ct&&qt&&e.texStorage2D(i.TEXTURE_2D,me,J,Ut[0].width,Ut[0].height);for(let Wt=0,we=Ut.length;Wt<we;Wt++)yt=Ut[Wt],Ct?Zt&&e.texSubImage2D(i.TEXTURE_2D,Wt,0,0,yt.width,yt.height,St,Nt,yt.data):e.texImage2D(i.TEXTURE_2D,Wt,J,yt.width,yt.height,0,St,Nt,yt.data);T.generateMipmaps=!1}else Ct?(qt&&e.texStorage2D(i.TEXTURE_2D,me,J,Pt.width,Pt.height),Zt&&I(T,Pt,St,Nt)):e.texImage2D(i.TEXTURE_2D,0,J,Pt.width,Pt.height,0,St,Nt,Pt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ct&&qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,me,J,Ut[0].width,Ut[0].height,Pt.depth);for(let Wt=0,we=Ut.length;Wt<we;Wt++)if(yt=Ut[Wt],T.format!==Bi)if(St!==null)if(Ct){if(Zt)if(T.layerUpdates.size>0){let te=Wu(yt.width,yt.height,T.format,T.type);for(let Kt of T.layerUpdates){let ie=yt.data.subarray(Kt*te/yt.data.BYTES_PER_ELEMENT,(Kt+1)*te/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Wt,0,0,Kt,yt.width,yt.height,1,St,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Wt,0,0,0,yt.width,yt.height,Pt.depth,St,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Wt,J,yt.width,yt.height,Pt.depth,0,yt.data,0,0);else ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Wt,0,0,0,yt.width,yt.height,Pt.depth,St,Nt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Wt,J,yt.width,yt.height,Pt.depth,0,St,Nt,yt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ct&&qt&&e.texStorage2D(i.TEXTURE_2D,me,J,Ut[0].width,Ut[0].height);for(let Wt=0,we=Ut.length;Wt<we;Wt++)yt=Ut[Wt],T.format!==Bi?St!==null?Ct?Zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Wt,0,0,yt.width,yt.height,St,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Wt,J,yt.width,yt.height,0,yt.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Zt&&e.texSubImage2D(i.TEXTURE_2D,Wt,0,0,yt.width,yt.height,St,Nt,yt.data):e.texImage2D(i.TEXTURE_2D,Wt,J,yt.width,yt.height,0,St,Nt,yt.data)}else if(T.isDataArrayTexture)if(Ct){if(qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,me,J,Pt.width,Pt.height,Pt.depth),Zt)if(T.layerUpdates.size>0){let Wt=Wu(Pt.width,Pt.height,T.format,T.type);for(let we of T.layerUpdates){let te=Pt.data.subarray(we*Wt/Pt.data.BYTES_PER_ELEMENT,(we+1)*Wt/Pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,Pt.width,Pt.height,1,St,Nt,te)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Pt.width,Pt.height,Pt.depth,St,Nt,Pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,J,Pt.width,Pt.height,Pt.depth,0,St,Nt,Pt.data);else if(T.isData3DTexture)Ct?(qt&&e.texStorage3D(i.TEXTURE_3D,me,J,Pt.width,Pt.height,Pt.depth),Zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Pt.width,Pt.height,Pt.depth,St,Nt,Pt.data)):e.texImage3D(i.TEXTURE_3D,0,J,Pt.width,Pt.height,Pt.depth,0,St,Nt,Pt.data);else if(T.isFramebufferTexture){if(qt)if(Ct)e.texStorage2D(i.TEXTURE_2D,me,J,Pt.width,Pt.height);else{let Wt=Pt.width,we=Pt.height;for(let te=0;te<me;te++)e.texImage2D(i.TEXTURE_2D,te,J,Wt,we,0,St,Nt,null),Wt>>=1,we>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Wt=i.canvas;if(Wt.getAttribute("content")!=="drawable"&&Wt.setAttribute("content","drawable"),Pt.hasAttribute("drawable")||Pt.setAttribute("drawable",""),Pt.parentNode!==Wt){Wt.appendChild(Pt),h.add(T),Wt.onpaint=ie=>{let nn=ie.changedElements;for(let En of h)nn.includes(En.image)&&(En.needsUpdate=!0)},Wt.requestPaint();return}let we;try{we=Wt.getElementImageDefaultSize(Pt)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;Wt.requestPaint();return}let te=Math.ceil(we.width),Kt=Math.ceil(we.height);if(te===0||Kt===0)return;(qt||k.__width!==te||k.__height!==Kt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,te,Kt,0,i.RGBA,i.UNSIGNED_BYTE,null),k.__width=te,k.__height=Kt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Pt,{width:te,height:Kt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ut.length>0){if(Ct&&qt){let Wt=Xt(Ut[0]);e.texStorage2D(i.TEXTURE_2D,me,J,Wt.width,Wt.height)}for(let Wt=0,we=Ut.length;Wt<we;Wt++)yt=Ut[Wt],Ct?Zt&&e.texSubImage2D(i.TEXTURE_2D,Wt,0,0,St,Nt,yt):e.texImage2D(i.TEXTURE_2D,Wt,J,St,Nt,yt);T.generateMipmaps=!1}else if(Ct){if(qt){let Wt=Xt(Pt);e.texStorage2D(i.TEXTURE_2D,me,J,Wt.width,Wt.height)}Zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Nt,Pt)}else e.texImage2D(i.TEXTURE_2D,0,J,St,Nt,Pt);w(T)&&T.mipmapsAutoUpdate===!0&&y(Ot),Gt.__version=Vt.version,T.onUpdate&&T.onUpdate(T)}k.__version=T.version}function j(k,T,ut){if(T.image.length!==6)return;let Ot=ot(k,T),zt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+ut);let Vt=n.get(zt);if(zt.version!==Vt.__version||Ot===!0){e.activeTexture(i.TEXTURE0+ut);let Gt=Fe.getPrimaries(Fe.workingColorSpace),Tt=T.colorSpace===ys?null:Fe.getPrimaries(T.colorSpace),Pt=T.colorSpace===ys||Gt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let St=T.isCompressedTexture||T.image[0].isCompressedTexture,Nt=T.image[0]&&T.image[0].isDataTexture,J=[];for(let Kt=0;Kt<6;Kt++)!St&&!Nt?J[Kt]=_(T.image[Kt],!0,s.maxCubemapSize):J[Kt]=Nt?T.image[Kt].image:T.image[Kt],J[Kt]=kt(T,J[Kt]);let yt=J[0],Ut=r.convert(T.format,T.colorSpace),Ct=r.convert(T.type),qt=E(T.internalFormat,Ut,Ct,T.normalized,T.colorSpace),Zt=T.isVideoTexture!==!0,me=Vt.__version===void 0||Ot===!0,Wt=zt.dataReady,we=S(T,yt);rt(i.TEXTURE_CUBE_MAP,T);let te;if(T.isDepthTexture){if(qt=x(T.format===Ki,T.type),me)if(Zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,qt,yt.width,yt.height);else for(let Kt=0;Kt<6;Kt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,qt,yt.width,yt.height,0,Ut,Ct,null)}else if(St){Zt&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,we,qt,yt.width,yt.height);for(let Kt=0;Kt<6;Kt++){te=J[Kt].mipmaps;for(let ie=0;ie<te.length;ie++){let nn=te[ie];T.format!==Bi?Ut!==null?Zt?Wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,ie,0,0,nn.width,nn.height,Ut,nn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,ie,qt,nn.width,nn.height,0,nn.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?Wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,ie,0,0,nn.width,nn.height,Ut,Ct,nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,ie,qt,nn.width,nn.height,0,Ut,Ct,nn.data)}}}else{if(te=T.mipmaps,Zt&&me){te.length>0&&we++;let Kt=Xt(J[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,we,qt,Kt.width,Kt.height)}for(let Kt=0;Kt<6;Kt++)if(Nt){Zt?Wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,0,0,J[Kt].width,J[Kt].height,Ut,Ct,J[Kt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,qt,J[Kt].width,J[Kt].height,0,Ut,Ct,J[Kt].data);for(let ie=0;ie<te.length;ie++){let En=te[ie].image[Kt].image;Zt?Wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,ie+1,0,0,En.width,En.height,Ut,Ct,En.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,ie+1,qt,En.width,En.height,0,Ut,Ct,En.data)}}else{Zt?Wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,0,0,Ut,Ct,J[Kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,qt,Ut,Ct,J[Kt]);for(let ie=0;ie<te.length;ie++){let nn=te[ie];Zt?Wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,ie+1,0,0,Ut,Ct,nn.image[Kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,ie+1,qt,Ut,Ct,nn.image[Kt])}}}w(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Vt.__version=zt.version,T.onUpdate&&T.onUpdate(T)}k.__version=T.version}function tt(k,T,ut,Ot,zt,Vt){let Gt=r.convert(ut.format,ut.colorSpace),Tt=r.convert(ut.type),Pt=E(ut.internalFormat,Gt,Tt,ut.normalized,ut.colorSpace),St=n.get(T),Nt=n.get(ut);if(Nt.__renderTarget=T,!St.__hasExternalTextures){let J=Math.max(1,T.width>>Vt),yt=Math.max(1,T.height>>Vt);zt===i.TEXTURE_3D||zt===i.TEXTURE_2D_ARRAY?e.texImage3D(zt,Vt,Pt,J,yt,T.depth,0,Gt,Tt,null):e.texImage2D(zt,Vt,Pt,J,yt,0,Gt,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),Mt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,zt,Nt.__webglTexture,0,Lt(T)):(zt===i.TEXTURE_2D||zt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&zt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ot,zt,Nt.__webglTexture,Vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(k,T,ut){if(i.bindRenderbuffer(i.RENDERBUFFER,k),T.depthBuffer){let Ot=T.depthTexture,zt=Ot&&Ot.isDepthTexture?Ot.type:null,Vt=x(T.stencilBuffer,zt),Gt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(T),Vt,T.width,T.height):ut?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(T),Vt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Vt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Gt,i.RENDERBUFFER,k)}else{let Ot=T.textures;for(let zt=0;zt<Ot.length;zt++){let Vt=Ot[zt],Gt=r.convert(Vt.format,Vt.colorSpace),Tt=r.convert(Vt.type),Pt=E(Vt.internalFormat,Gt,Tt,Vt.normalized,Vt.colorSpace);Mt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(T),Pt,T.width,T.height):ut?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(T),Pt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(k,T,ut){let Ot=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let zt=n.get(T.depthTexture);zt.__renderTarget=T;let Vt=Ot?T.depthTexture.image[0]:T.depthTexture.image;(!zt.__webglTexture||Vt.width!==T.width||Vt.height!==T.height)&&(Vt.width=T.width,Vt.height=T.height,T.depthTexture.needsUpdate=!0),Ot?it(T.depthTexture,0):U(T.depthTexture,0);let Gt=zt.__webglTexture,Tt=Lt(T),Pt=Ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+ut:i.TEXTURE_2D,St=T.depthTexture.format===Ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===$i)Mt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,Pt,Gt,0,Tt):i.framebufferTexture2D(i.FRAMEBUFFER,St,Pt,Gt,0);else if(T.depthTexture.format===Ki)Mt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,Pt,Gt,0,Tt):i.framebufferTexture2D(i.FRAMEBUFFER,St,Pt,Gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function It(k){let T=n.get(k),ut=k.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==k.depthTexture){let Ot=k.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Ot){let zt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Ot.removeEventListener("dispose",zt)};Ot.addEventListener("dispose",zt),T.__depthDisposeCallback=zt}T.__boundDepthTexture=Ot}if(k.depthTexture&&!T.__autoAllocateDepthBuffer)if(ut)for(let Ot=0;Ot<6;Ot++)ct(T.__webglFramebuffer[Ot],k,Ot);else k.texture.mipmaps.length>0?ct(T.__webglFramebuffer[0],k,0):ct(T.__webglFramebuffer,k,0);else if(ut){T.__webglDepthbuffer=[];for(let Ot=0;Ot<6;Ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Ot]),T.__webglDepthbuffer[Ot]===void 0)T.__webglDepthbuffer[Ot]=i.createRenderbuffer(),st(T.__webglDepthbuffer[Ot],k,!1);else{let zt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Vt=T.__webglDepthbuffer[Ot];i.bindRenderbuffer(i.RENDERBUFFER,Vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,Vt)}}else if(k.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),st(T.__webglDepthbuffer,k,!1);else{let zt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Vt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,Vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(k,T,ut){let Ot=n.get(k);T!==void 0&&tt(Ot.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ut!==void 0&&It(k)}function et(k){let T=k.texture,ut=n.get(k),Ot=n.get(T);k.addEventListener("dispose",C),M(k);let zt=k.textures,Vt=k.isWebGLCubeRenderTarget===!0,Gt=zt.length>1;if(Gt||(Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture()),Ot.__version=T.version,o.memory.textures++),Vt){ut.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(T.mipmaps.length>0){ut.__webglFramebuffer[Tt]=[];for(let Pt=0;Pt<T.mipmaps.length;Pt++)ut.__webglFramebuffer[Tt][Pt]=i.createFramebuffer()}else ut.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){ut.__webglFramebuffer=[];for(let Tt=0;Tt<T.mipmaps.length;Tt++)ut.__webglFramebuffer[Tt]=i.createFramebuffer()}else ut.__webglFramebuffer=i.createFramebuffer();if(Gt)for(let Tt=0,Pt=zt.length;Tt<Pt;Tt++){let St=n.get(zt[Tt]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&Mt(k)===!1){ut.__webglMultisampledFramebuffer=i.createFramebuffer(),ut.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer);for(let Tt=0;Tt<zt.length;Tt++){let Pt=zt[Tt];ut.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ut.__webglColorRenderbuffer[Tt]);let St=r.convert(Pt.format,Pt.colorSpace),Nt=r.convert(Pt.type),J=E(Pt.internalFormat,St,Nt,Pt.normalized,Pt.colorSpace,k.isXRRenderTarget===!0),yt=Lt(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,J,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(ut.__webglDepthRenderbuffer=i.createRenderbuffer(),st(ut.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Vt){e.bindTexture(i.TEXTURE_CUBE_MAP,Ot.__webglTexture),rt(i.TEXTURE_CUBE_MAP,T);for(let Tt=0;Tt<6;Tt++)if(T.mipmaps.length>0)for(let Pt=0;Pt<T.mipmaps.length;Pt++)tt(ut.__webglFramebuffer[Tt][Pt],k,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pt);else tt(ut.__webglFramebuffer[Tt],k,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);w(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Gt){for(let Tt=0,Pt=zt.length;Tt<Pt;Tt++){let St=zt[Tt],Nt=n.get(St),J=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(J=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,Nt.__webglTexture),rt(J,St),tt(ut.__webglFramebuffer,k,St,i.COLOR_ATTACHMENT0+Tt,J,0),w(St)&&y(J)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Tt=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,Ot.__webglTexture),rt(Tt,T),T.mipmaps.length>0)for(let Pt=0;Pt<T.mipmaps.length;Pt++)tt(ut.__webglFramebuffer[Pt],k,T,i.COLOR_ATTACHMENT0,Tt,Pt);else tt(ut.__webglFramebuffer,k,T,i.COLOR_ATTACHMENT0,Tt,0);w(T)?y(Tt):T.mipmaps.length>0&&i.texParameteri(Tt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}k.depthBuffer&&It(k)}function L(k){let T=k.textures;for(let ut=0,Ot=T.length;ut<Ot;ut++){let zt=T[ut];if(w(zt)&&zt.mipmapsAutoUpdate===!0){let Vt=A(k),Gt=n.get(zt).__webglTexture;e.bindTexture(Vt,Gt),y(Vt),e.unbindTexture()}}}let bt=[];function ht(k){if(k.samples>0){if(Mt(k)===!1){let T=k.textures,ut=k.width,Ot=k.height,zt=i.COLOR_BUFFER_BIT,Vt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=n.get(k),Tt=T.length>1;if(Tt)for(let St=0;St<T.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let St=0;St<T.length;St++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(zt|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(zt|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[St]);let Nt=n.get(T[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,ut,Ot,0,0,ut,Ot,zt,i.NEAREST),l===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+St),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&bt.push(Vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let St=0;St<T.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[St]);let Nt=n.get(T[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){let T=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Lt(k){return Math.min(s.maxSamples,k.samples)}function Mt(k){let T=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Bt(k){let T=o.render.frame;u.get(k)!==T&&(u.set(k,T),k.update())}function kt(k,T){let ut=k.colorSpace,Ot=k.format,zt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||ut!==Fo&&ut!==ys&&(Fe.getTransfer(ut)===$e?(Ot!==Bi||zt!==ai)&&ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",ut)),T}function Xt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=q,this.getTextureUnits=W,this.setTextureUnits=Y,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=at,this.setTextureCube=it,this.rebindTextures=H,this.setupRenderTarget=et,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Mt,this.dispose=z}function xv(i,t){function e(n,s=ys){let r,o=Fe.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tu)return i.BYTE;if(n===Au)return i.SHORT;if(n===ao)return i.UNSIGNED_SHORT;if(n===hc)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Fi)return i.HALF_FLOAT;if(n===Pu)return i.ALPHA;if(n===Iu)return i.RGB;if(n===Bi)return i.RGBA;if(n===$i)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===dc)return i.RED;if(n===pc)return i.RED_INTEGER;if(n===Os)return i.RG;if(n===mc)return i.RG_INTEGER;if(n===gc)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===xa)if(o===$e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===_c||n===yc||n===vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bc||n===Sc||n===Mc||n===Ec||n===wc||n===_a||n===Tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bc||n===Sc)return o===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ec)return r.COMPRESSED_R11_EAC;if(n===wc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_a)return r.COMPRESSED_RG11_EAC;if(n===Tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Uc||n===Oc||n===Fc||n===Bc||n===zc||n===kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ac)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ic)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hc||n===Gc||n===Vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Hc)return o===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wc||n===Xc||n===ya||n===qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var _v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,tf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Yo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new oi({vertexShader:_v,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new We(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ef=class extends Ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new tf,g={},_=e.getContextAttributes(),w=null,y=null,A=[],E=[],x=new Ft,S=null,M=null,b=new Vn;b.viewport=new tn;let R=new Vn;R.viewport=new tn;let C=[b,R],P=new ic,B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let U=A[G];return U===void 0&&(U=new Wr,A[G]=U),U.getTargetRaySpace()},this.getControllerGrip=function(G){let U=A[G];return U===void 0&&(U=new Wr,A[G]=U),U.getGripSpace()},this.getHand=function(G){let U=A[G];return U===void 0&&(U=new Wr,A[G]=U),U.getHandSpace()};function Q(G){let U=E.indexOf(G.inputSource);if(U===-1)return;let F=A[U];F!==void 0&&(F.update(G.inputSource,G.frame,c||o),F.dispatchEvent({type:G.type,data:G.inputSource}))}function $(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",Z);for(let G=0;G<A.length;G++){let U=E[G];U!==null&&(E[G]=null,A[G].disconnect(U))}B=null,z=null,m.reset();for(let G in g)delete g[G];if(t.setRenderTarget(w),d=null,f=null,h=null,s=null,y=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),M!==null){let G=M.camera;G.fov=M.fov,G.zoom=M.zoom,G.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",$),s.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let F=null,at=null,it=null;_.depth&&(it=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=_.stencil?Ki:$i,at=_.stencil?ar:Oi);let gt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new pi(f.textureWidth,f.textureHeight,{format:Bi,type:ai,depthTexture:new fs(f.textureWidth,f.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let F={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new pi(d.framebufferWidth,d.framebufferHeight,{format:Bi,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(G){for(let U=0;U<G.removed.length;U++){let F=G.removed[U],at=E.indexOf(F);at>=0&&(E[at]=null,A[at].disconnect(F))}for(let U=0;U<G.added.length;U++){let F=G.added[U],at=E.indexOf(F);if(at===-1){for(let gt=0;gt<A.length;gt++)if(gt>=E.length){E.push(F),at=gt;break}else if(E[gt]===null){E[gt]=F,at=gt;break}if(at===-1)break}let it=A[at];it&&it.connect(F)}}function V(G,U){U===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(U.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let U=G.near,F=G.far;m.texture!==null&&(m.depthNear>0&&(U=m.depthNear),m.depthFar>0&&(F=m.depthFar)),P.near=R.near=b.near=U,P.far=R.far=b.far=F,(B!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,z=P.far),P.layers.mask=G.layers.mask|6,b.layers.mask=P.layers.mask&-5,R.layers.mask=P.layers.mask&-3;let at=G.parent,it=P.cameras;V(P,at);for(let gt=0;gt<it.length;gt++)V(it[gt],at);P.projectionMatrix.copy(b.projectionMatrix),P.projectionMatrixInverse.copy(b.projectionMatrixInverse),M===null&&G.isPerspectiveCamera&&(M={camera:G,fov:G.fov,zoom:G.zoom}),q(G,P,at)};function q(G,U,F){F===null?G.matrix.copy(U.matrixWorld):(G.matrix.copy(F.matrixWorld),G.matrix.invert(),G.matrix.multiply(U.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(U.projectionMatrix),G.projectionMatrixInverse.copy(U.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Hr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(G){return g[G]};let W=null;function Y(G,U){if(u=U.getViewerPose(c||o),p=U,u!==null){let F=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let at=!1;F.length!==P.cameras.length&&(P.cameras.length=0,at=!0);for(let _t=0;_t<F.length;_t++){let rt=F[_t],ot=null;if(d!==null)ot=d.getViewport(rt);else{let I=h.getViewSubImage(f,rt);ot=I.viewport,_t===0&&(t.setRenderTargetTextures(y,I.colorTexture,I.depthStencilTexture),t.setRenderTarget(y))}let D=C[_t];D===void 0&&(D=new Vn,D.layers.enable(_t),D.viewport=new tn,C[_t]=D),D.matrix.fromArray(rt.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(rt.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(ot.x,ot.y,ot.width,ot.height),_t===0&&(P.matrix.copy(D.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),at===!0&&P.cameras.push(D)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let _t=h.getDepthInformation(F[0]);_t&&_t.isValid&&_t.texture&&m.init(_t,s.renderState)}if(it&&it.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let _t=0;_t<F.length;_t++){let rt=F[_t].camera;if(rt){let ot=g[rt];ot||(ot=new Yo,g[rt]=ot);let D=h.getCameraImage(rt);ot.sourceTexture=D}}}}for(let F=0;F<A.length;F++){let at=E[F],it=A[F];at!==null&&it!==void 0&&it.update(at,U,c||o)}W&&W(G,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),p=null}let K=new vp;K.setAnimationLoop(Y),this.setAnimationLoop=function(G){W=G},this.dispose=function(){}}},vv=new Ue,Pp=new Te;Pp.set(-1,0,0,0,1,0,0,0,1);function bv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Hu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,w,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Bn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Bn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),w=_.envMap,y=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(vv.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Pp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sv(i,t,e,n){let s={},r={};function o(_,w){let y=w.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,w){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let A=w.program;n.updateUBOMapping(_,A);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let w=i.createBuffer(),y=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],y=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,x=y.length;E<x;E++){let S=y[E];if(Array.isArray(S))for(let M=0,b=S.length;M<b;M++)u(S[M],E,M,A);else u(S,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,w,y,A){if(f(_,w,y,A)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let M=0;M<x.length;M++){let b=x[M],R=v(b,!0);h(b,_.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function h(_,w,y){typeof _=="number"||typeof _=="boolean"?w[y]=_:_.isMatrix3?(w[y]=_.elements[0],w[y+1]=_.elements[1],w[y+2]=_.elements[2],w[y+3]=0,w[y+4]=_.elements[3],w[y+5]=_.elements[4],w[y+6]=_.elements[5],w[y+7]=0,w[y+8]=_.elements[6],w[y+9]=_.elements[7],w[y+10]=_.elements[8],w[y+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-y),y):_.toArray(w,y)}function f(_,w,y,A){let E=_.value,x=w+"_"+y;if(Array.isArray(E)){A[x]===void 0&&(A[x]=[]);let S=A[x],M=!1;for(let b=0;b<E.length;b++)d(E[b],S,b)===!0&&(M=!0);return M}return d(E,A,x)}function d(_,w,y){if(w[y]===void 0)return typeof _=="number"||typeof _=="boolean"?w[y]=_:ArrayBuffer.isView(_)?w[y]=_.slice():w[y]=_.clone(),!0;{let A=w[y];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return w[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(_){let w=_.uniforms,y=0,A=16;for(let x=0,S=w.length;x<S;x++){let M=Array.isArray(w[x])?w[x]:[w[x]];for(let b=0,R=M.length;b<R;b++){let C=M[b],P=Array.isArray(C.value)?C.value:[C.value],B=Array.isArray(w[x])||Array.isArray(C.value),z=y;for(let $=0,Z=P.length;$<Z;$++){let V=P[$],q=v(V,B),W=y%A,Y=W%q.boundary,K=W+Y;y+=Y,K!==0&&A-K<q.storage&&(y+=A-K),$===0&&(z=y),y+=q.storage}let Q=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new Q((y-z)/Float32Array.BYTES_PER_ELEMENT),C.__offset=z}}let E=y%A;return E>0&&(y+=A-E),_.__size=y,_.__cache={},this}function v(_,w){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):ve("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let w=_.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var Mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function Ev(){return Qi===null&&(Qi=new Qn(Mv,16,16,Os,Fi),Qi.name="DFG_LUT",Qi.minFilter=dn,Qi.magFilter=dn,Qi.wrapS=qi,Qi.wrapT=qi,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var th=class{constructor(t={}){let{canvas:e=kd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ai}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=d,m=new Set([gc,mc,pc]),g=new Set([ai,Oi,ao,ar,uc,fc]),_=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,x=[],S=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,R=!1,C=null,P=null,B=null,z=null;this._outputColorSpace=de;let Q=0,$=0,Z=null,V=-1,q=null,W=new tn,Y=new tn,K=null,G=new ee(0),U=0,F=e.width,at=e.height,it=1,gt=null,pt=null,_t=new tn(0,0,F,at),rt=new tn(0,0,F,at),ot=!1,D=new As,I=new Ol,O=!1,j=!1,tt=new Ue,st=new nt,ct=new tn,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},H=!1;function et(){return Z===null?it:1}let L=n;function bt(N,dt){return e.getContext(N,dt)}let ht,Lt,Mt,Bt,kt,Xt,k,T,ut,Ot,zt,Vt,Gt,Tt,Pt,St,Nt,J,yt,Ut,Ct,qt,Zt;try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",we,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",Kt,!1),L===null){let dt="webgl2";if(L=bt(dt,N),L===null)throw bt(dt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}me()}catch(N){throw e.removeEventListener("webglcontextlost",we,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Kt,!1),ye("WebGLRenderer: "+N.message),N}function me(){ht=new Uy(L),ht.init(),Ct=new xv(L,ht),Lt=new Ey(L,ht,t,Ct),Mt=new mv(L,ht),Lt.reversedDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),P=L.createFramebuffer(),B=L.createFramebuffer(),z=L.createFramebuffer(),Bt=new By(L),kt=new ev,Xt=new gv(L,ht,Mt,kt,Lt,Ct,Bt),k=new Ny(b),T=new Fg(L),qt=new Sy(L,T),ut=new Oy(L,T,Bt,qt),Ot=new ky(L,ut,T,qt,Bt),J=new zy(L,Lt,Xt),Pt=new wy(kt),zt=new tv(b,k,ht,Lt,qt,Pt),Vt=new bv(b,kt),Gt=new iv,Tt=new cv(ht),Nt=new by(b,k,Mt,Ot,p,l),St=new pv(b,Ot,Lt),Zt=new Sv(L,Bt,Lt,Mt),yt=new My(L,ht,Bt),Ut=new Fy(L,ht,Bt),Bt.programs=zt.programs,b.capabilities=Lt,b.extensions=ht,b.properties=kt,b.renderLists=Gt,b.shadowMap=St,b.state=Mt,b.info=Bt}v!==ai&&(M=new Gy(v,e.width,e.height,a,s,r));let Wt=new ef(b,L);this.xr=Wt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let N=ht.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=ht.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(N){N===void 0||N===it||(it=N,this.setSize(F,at,!1))},this.getSize=function(N){return N.set(F,at)},this.setSize=function(N,dt,Dt=!0){if(Wt.isPresenting){ve("WebGLRenderer: Can't change size while VR device is presenting.");return}F=N,at=dt,e.width=Math.floor(N*it),e.height=Math.floor(dt*it),Dt===!0&&(e.style.width=N+"px",e.style.height=dt+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,N,dt)},this.getDrawingBufferSize=function(N){return N.set(F*it,at*it).floor()},this.setDrawingBufferSize=function(N,dt,Dt){F=N,at=dt,it=Dt,e.width=Math.floor(N*Dt),e.height=Math.floor(dt*Dt),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,N,dt)},this.setEffects=function(N){if(v===ai){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let dt=0;dt<N.length;dt++)if(N[dt].isOutputPass===!0){ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(W)},this.getViewport=function(N){return N.copy(_t)},this.setViewport=function(N,dt,Dt,wt){N.isVector4?_t.set(N.x,N.y,N.z,N.w):_t.set(N,dt,Dt,wt),Mt.viewport(W.copy(_t).multiplyScalar(et()).round())},this.getScissor=function(N){return N.copy(rt)},this.setScissor=function(N,dt,Dt,wt){N.isVector4?rt.set(N.x,N.y,N.z,N.w):rt.set(N,dt,Dt,wt),Mt.scissor(Y.copy(rt).multiplyScalar(et()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(N){Mt.setScissorTest(ot=N)},this.setOpaqueSort=function(N){gt=N},this.setTransparentSort=function(N){pt=N},this.getClearColor=function(N){return N.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(N=!0,dt=!0,Dt=!0){let wt=0;if(N){let Rt=!1;if(Z!==null){let Yt=Z.texture.format;Rt=m.has(Yt)}if(Rt){let Yt=Z.texture.type,oe=g.has(Yt),jt=Nt.getClearColor(),Qt=Nt.getClearAlpha(),pe=jt.r,xe=jt.g,Ie=jt.b;oe?(_[0]=pe,_[1]=xe,_[2]=Ie,_[3]=Qt,L.clearBufferuiv(L.COLOR,0,_)):(w[0]=pe,w[1]=xe,w[2]=Ie,w[3]=Qt,L.clearBufferiv(L.COLOR,0,w))}else wt|=L.COLOR_BUFFER_BIT}dt&&(wt|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Dt&&(wt|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),wt!==0&&L.clear(wt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),C=N},this.dispose=function(){e.removeEventListener("webglcontextlost",we,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Kt,!1),M!==null&&M.dispose(),Nt.dispose(),Gt.dispose(),Tt.dispose(),Xt.dispose(),kt.dispose(),k.dispose(),Ot.dispose(),ut.dispose(),qt.dispose(),Zt.dispose(),zt.dispose(),Wt.dispose(),Wt.removeEventListener("sessionstart",fo),Wt.removeEventListener("sessionend",po),Gi.stop()};function we(N){N.preventDefault(),zo("WebGLRenderer: Context Lost."),R=!0}function te(){zo("WebGLRenderer: Context Restored."),R=!1;let N=Bt.autoReset,dt=St.enabled,Dt=St.autoUpdate,wt=St.needsUpdate,Rt=St.type;me(),Bt.autoReset=N,St.enabled=dt,St.autoUpdate=Dt,St.needsUpdate=wt,St.type=Rt}function Kt(N){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ie(N){let dt=N.target;dt.removeEventListener("dispose",ie),nn(dt)}function nn(N){En(N),kt.remove(N)}function En(N){let dt=kt.get(N).programs;dt!==void 0&&(dt.forEach(function(Dt){zt.releaseProgram(Dt)}),(N.isShaderMaterial||N.isNodeMaterial)&&zt.releaseShaderCache(N))}this.renderBufferDirect=function(N,dt,Dt,wt,Rt,Yt){dt===null&&(dt=It);let oe=Rt.isMesh&&Rt.matrixWorld.determinantAffine()<0,jt=Na(N,dt,Dt,wt,Rt);Mt.setMaterial(wt,oe);let Qt=Dt.index,pe=1;if(wt.wireframe===!0){if(Qt=ut.getWireframeAttribute(Dt),Qt===void 0)return;pe=2}let xe=Dt.drawRange,Ie=Dt.attributes.position,he=xe.start*pe,Le=(xe.start+xe.count)*pe;Yt!==null&&(he=Math.max(he,Yt.start*pe),Le=Math.min(Le,(Yt.start+Yt.count)*pe)),Qt!==null?(he=Math.max(he,0),Le=Math.min(Le,Qt.count)):Ie!=null&&(he=Math.max(he,0),Le=Math.min(Le,Ie.count));let cn=Le-he;if(cn<0||cn===1/0)return;qt.setup(Rt,wt,jt,Dt,Qt);let Qe,Ke=yt;if(Qt!==null&&(Qe=T.get(Qt),Ke=Ut,Ke.setIndex(Qe)),Rt.isMesh)wt.wireframe===!0?(Mt.setLineWidth(wt.wireframeLinewidth*et()),Ke.setMode(L.LINES)):Ke.setMode(L.TRIANGLES);else if(Rt.isLine){let xn=wt.linewidth;xn===void 0&&(xn=1),Mt.setLineWidth(xn*et()),Rt.isLineSegments?Ke.setMode(L.LINES):Rt.isLineLoop?Ke.setMode(L.LINE_LOOP):Ke.setMode(L.LINE_STRIP)}else Rt.isPoints?Ke.setMode(L.POINTS):Rt.isSprite&&Ke.setMode(L.TRIANGLES);if(Rt.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))Ke.renderMultiDraw(Rt._multiDrawStarts,Rt._multiDrawCounts,Rt._multiDrawCount);else{let xn=Rt._multiDrawStarts,le=Rt._multiDrawCounts,_n=Rt._multiDrawCount,Ge=Qt?T.get(Qt).bytesPerElement:1,Vi=kt.get(wt).currentProgram.getUniforms();for(let wn=0;wn<_n;wn++)Vi.setValue(L,"_gl_DrawID",wn),Ke.render(xn[wn]/Ge,le[wn])}else if(Rt.isInstancedMesh)Ke.renderInstances(he,cn,Rt.count);else if(Dt.isInstancedBufferGeometry){let xn=Dt._maxInstanceCount!==void 0?Dt._maxInstanceCount:1/0,le=Math.min(Dt.instanceCount,xn);Ke.renderInstances(he,cn,le)}else Ke.render(he,cn)};function mr(N,dt,Dt,wt){C!==null&&N.isNodeMaterial&&C.setObject(wt,N),O===!0&&Pt.setState(N,Dt,!1),N.transparent===!0&&N.side===Ee&&N.forceSinglePass===!1?(N.side=Bn,N.needsUpdate=!0,is(N,dt,wt),N.side=Ns,N.needsUpdate=!0,is(N,dt,wt),N.side=Ee):is(N,dt,wt)}this.compile=function(N,dt,Dt=null){Dt===null&&(Dt=N),C!==null&&C.renderStart(N,dt,Dt),E=Tt.get(Dt),E.init(dt),S.push(E),Dt.traverseVisible(function(Rt){Rt.isLight&&Rt.layers.test(dt.layers)&&(E.pushLight(Rt),Rt.castShadow&&E.pushShadow(Rt))}),N!==Dt&&N.traverseVisible(function(Rt){Rt.isLight&&Rt.layers.test(dt.layers)&&(E.pushLight(Rt),Rt.castShadow&&E.pushShadow(Rt))}),E.setupLights(),C!==null&&C.updateLights(E.state.lightsArray),j=this.localClippingEnabled,O=Pt.init(this.clippingPlanes,j),O===!0&&Pt.setGlobalState(this.clippingPlanes,dt),C!==null&&St.render(E.state.shadowsArray,Dt,dt);let wt=new Set;return N.traverse(function(Rt){if(!(Rt.isMesh||Rt.isPoints||Rt.isLine||Rt.isSprite))return;let Yt=Rt.material;if(Yt)if(Array.isArray(Yt))for(let oe=0;oe<Yt.length;oe++){let jt=Yt[oe];mr(jt,Dt,dt,Rt),wt.add(jt)}else mr(Yt,Dt,dt,Rt),wt.add(Yt)}),E=S.pop(),C!==null&&C.renderEnd(),wt},this.compileAsync=function(N,dt,Dt=null){let wt=this.compile(N,dt,Dt);return new Promise(Rt=>{function Yt(){if(wt.forEach(function(oe){let Qt=kt.get(oe).currentProgram;(Qt===void 0||Qt.isReady())&&wt.delete(oe)}),wt.size===0){Rt(N);return}setTimeout(Yt,10)}ht.get("KHR_parallel_shader_compile")!==null?Yt():setTimeout(Yt,10)})};let Xs=null;function Ia(N){Xs&&Xs(N)}function fo(){Gi.stop()}function po(){Gi.start()}let Gi=new vp;Gi.setAnimationLoop(Ia),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(N){Xs=N,Wt.setAnimationLoop(N),N===null?Gi.stop():Gi.start()},Wt.addEventListener("sessionstart",fo),Wt.addEventListener("sessionend",po),this.render=function(N,dt){if(dt!==void 0&&dt.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;C!==null&&C.renderStart(N,dt);let Dt=Wt.enabled===!0&&Wt.isPresenting===!0,wt=M!==null&&(Z===null||Dt)&&M.begin(b,Z);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),dt.parent===null&&dt.matrixWorldAutoUpdate===!0&&dt.updateMatrixWorld(),Wt.enabled===!0&&Wt.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(Wt.cameraAutoUpdate===!0&&Wt.updateCamera(dt),dt=Wt.getCamera()),N.isScene===!0&&N.onBeforeRender(b,N,dt,Z),E=Tt.get(N,S.length),E.init(dt),E.state.textureUnits=Xt.getTextureUnits(),S.push(E),tt.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),dt.isArrayCamera?I.setFromArrayCamera(dt):D.setFromProjectionMatrix(tt,vi,dt.reversedDepth),j=this.localClippingEnabled,O=Pt.init(this.clippingPlanes,j),A=Gt.get(N,x.length),A.init(),x.push(A),this.info.render.frame++,Wt.enabled===!0&&Wt.isPresenting===!0){let oe=b.xr.getDepthSensingMesh();oe!==null&&qs(oe,dt,-1/0,b.sortObjects)}qs(N,dt,0,b.sortObjects),A.finish(),C!==null&&C.updateLights(E.state.lightsArray),b.sortObjects===!0&&A.sort(gt,pt),H=Wt.enabled===!1||Wt.isPresenting===!1||Wt.hasDepthSensing()===!1,H&&Nt.addToRenderList(A,N),this.info.autoReset===!0&&this.info.reset(),O===!0&&Pt.beginShadows();let Rt=E.state.shadowsArray;if(St.render(Rt,N,dt),O===!0&&Pt.endShadows(),(wt&&M.hasRenderPass())===!1){let oe=A.opaque,jt=A.transmissive;if(E.setupLights(),dt.isArrayCamera){let Qt=dt.cameras;if(jt.length>0)for(let pe=0,xe=Qt.length;pe<xe;pe++){let Ie=Qt[pe];go(oe,jt,N,Ie)}H&&Nt.render(N);for(let pe=0,xe=Qt.length;pe<xe;pe++){let Ie=Qt[pe];mo(A,N,Ie,Ie.viewport)}}else jt.length>0&&go(oe,jt,N,dt),H&&Nt.render(N),mo(A,N,dt)}Z!==null&&$===0&&(Xt.updateMultisampleRenderTarget(Z),Xt.updateRenderTargetMipmap(Z)),wt&&M.end(b),N.isScene===!0&&N.onAfterRender(b,N,dt),qt.resetDefaultState(),V=-1,q=null,S.pop(),S.length>0?(E=S[S.length-1],Xt.setTextureUnits(E.state.textureUnits),O===!0&&Pt.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,C!==null&&C.renderEnd()};function qs(N,dt,Dt,wt){if(N.visible===!1)return;if(N.layers.test(dt.layers)){if(N.isGroup)Dt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(dt);else if(N.isLight)E.pushLight(N),N.castShadow&&E.pushShadow(N);else if(N.isSprite){let oe=dt.isArrayCamera?I:D;if(!N.frustumCulled||N.intersectsFrustum(oe)){wt&&ct.setFromMatrixPosition(N.matrixWorld).applyMatrix4(tt);let jt=Ot.update(N),Qt=N.material;Qt.visible&&A.push(N,jt,Qt,Dt,ct.z,null,dt)}}else if(N.isMesh||N.isLine||N.isPoints){let oe=dt.isArrayCamera?I:D;if(!N.frustumCulled||N.intersectsFrustum(oe)){let jt=Ot.update(N),Qt=N.material;if(wt&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),ct.copy(N.boundingSphere.center)):(jt.boundingSphere===null&&jt.computeBoundingSphere(),ct.copy(jt.boundingSphere.center)),ct.applyMatrix4(N.matrixWorld).applyMatrix4(tt)),Array.isArray(Qt)){let pe=jt.groups;for(let xe=0,Ie=pe.length;xe<Ie;xe++){let he=pe[xe],Le=Qt[he.materialIndex];Le&&Le.visible&&A.push(N,jt,Le,Dt,ct.z,he,dt)}}else Qt.visible&&A.push(N,jt,Qt,Dt,ct.z,null,dt)}}}let Yt=N.children;for(let oe=0,jt=Yt.length;oe<jt;oe++)qs(Yt[oe],dt,Dt,wt)}function mo(N,dt,Dt,wt){let{opaque:Rt,transmissive:Yt,transparent:oe}=N;E.setupLightsView(Dt),O===!0&&Pt.setGlobalState(b.clippingPlanes,Dt),wt&&Mt.viewport(W.copy(wt)),Rt.length>0&&Ys(Rt,dt,Dt),Yt.length>0&&Ys(Yt,dt,Dt),oe.length>0&&Ys(oe,dt,Dt),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function go(N,dt,Dt,wt){if((Dt.isScene===!0?Dt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[wt.id]===void 0){let he=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[wt.id]=new pi(1,1,{generateMipmaps:!0,type:he?Fi:ai,minFilter:or,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}let Yt=E.state.transmissionRenderTarget[wt.id],oe=wt.viewport||W;Yt.setSize(oe.z*b.transmissionResolutionScale,oe.w*b.transmissionResolutionScale);let jt=b.getRenderTarget(),Qt=b.getActiveCubeFace(),pe=b.getActiveMipmapLevel();b.setRenderTarget(Yt),b.getClearColor(G),U=b.getClearAlpha(),U<1&&b.setClearColor(16777215,.5),b.clear(),H&&Nt.render(Dt);let xe=b.toneMapping;b.toneMapping=Ji;let Ie=wt.viewport;if(wt.viewport!==void 0&&(wt.viewport=void 0),E.setupLightsView(wt),O===!0&&Pt.setGlobalState(b.clippingPlanes,wt),Ys(N,Dt,wt),Xt.updateMultisampleRenderTarget(Yt),Xt.updateRenderTargetMipmap(Yt),ht.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Le=0,cn=dt.length;Le<cn;Le++){let Qe=dt[Le],{object:Ke,geometry:xn,material:le,group:_n}=Qe;if(le.side===Ee&&Ke.layers.test(wt.layers)){let Ge=le.side;le.side=Bn,le.needsUpdate=!0,xo(Ke,Dt,wt,xn,le,_n),le.side=Ge,le.needsUpdate=!0,he=!0}}he===!0&&(Xt.updateMultisampleRenderTarget(Yt),Xt.updateRenderTargetMipmap(Yt))}b.setRenderTarget(jt,Qt,pe),b.setClearColor(G,U),Ie!==void 0&&(wt.viewport=Ie),b.toneMapping=xe}function Ys(N,dt,Dt){let wt=dt.isScene===!0?dt.overrideMaterial:null;for(let Rt=0,Yt=N.length;Rt<Yt;Rt++){let oe=N[Rt],{object:jt,geometry:Qt,group:pe}=oe,xe=oe.material;xe.allowOverride===!0&&wt!==null&&(xe=wt),jt.layers.test(Dt.layers)&&xo(jt,dt,Dt,Qt,xe,pe)}}function xo(N,dt,Dt,wt,Rt,Yt){C!==null&&Rt.isNodeMaterial&&C.setObject(N,Rt),N.onBeforeRender(b,dt,Dt,wt,Rt,Yt),N.modelViewMatrix.multiplyMatrices(Dt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),Rt.onBeforeRender(b,dt,Dt,wt,N,Yt),Rt.transparent===!0&&Rt.side===Ee&&Rt.forceSinglePass===!1?(Rt.side=Bn,Rt.needsUpdate=!0,b.renderBufferDirect(Dt,dt,wt,Rt,N,Yt),Rt.side=Ns,Rt.needsUpdate=!0,b.renderBufferDirect(Dt,dt,wt,Rt,N,Yt),Rt.side=Ee):b.renderBufferDirect(Dt,dt,wt,Rt,N,Yt),N.onAfterRender(b,dt,Dt,wt,Rt,Yt)}function La(N){let dt=0;for(let Dt of N)Dt.texture!==null&&dt++;return dt}function is(N,dt,Dt){dt.isScene!==!0&&(dt=It);let wt=kt.get(N),Rt=E.state.lights,Yt=E.state.shadowsArray,oe=Rt.state.version,jt=zt.getParameters(N,Rt.state,Yt,dt,Dt,E.state.lightProbeGridArray),Qt=zt.getProgramCacheKey(jt),pe=wt.programs;wt.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?dt.environment:null,wt.fog=dt.fog;let xe=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;wt.envMap=k.get(N.envMap||wt.environment,xe),wt.envMapRotation=wt.environment!==null&&N.envMap===null?dt.environmentRotation:N.envMapRotation,pe===void 0&&(N.addEventListener("dispose",ie),pe=new Map,wt.programs=pe,wt.programVariants=new Map);let Ie=pe.get(Qt);if(Ie!==void 0){if(wt.currentProgram===Ie&&wt.lightsStateVersion===oe)return Da(N,jt),Ie}else jt.uniforms=zt.getUniforms(N),C!==null&&N.isNodeMaterial&&C.build(N,Dt,jt),N.onBeforeCompile(jt,b),Ie=zt.acquireProgram(jt,Qt),pe.set(Qt,Ie),wt.uniforms=jt.uniforms;let he=wt.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(he.clippingPlanes=Pt.uniform),Da(N,jt),wt.needsLights=Ua(N),wt.lightsStateVersion=oe,wt.needsLights&&(he.ambientLightColor.value=Rt.state.ambient,he.sunLights.value=Rt.state.sun,he.sunLightShadows.value=Rt.state.sunShadow,he.directionalLights.value=Rt.state.directional,he.directionalLightShadows.value=Rt.state.directionalShadow,he.spotLights.value=Rt.state.spot,he.spotLightShadows.value=Rt.state.spotShadow,he.rectAreaLights.value=Rt.state.rectArea,he.ltc_1.value=Rt.state.rectAreaLTC1,he.ltc_2.value=Rt.state.rectAreaLTC2,he.pointLights.value=Rt.state.point,he.pointLightShadows.value=Rt.state.pointShadow,he.hemisphereLights.value=Rt.state.hemi,he.sunShadowMatrix.value=Rt.state.sunShadowMatrix,he.sunShadowCascade.value=Rt.state.sunShadowCascade,he.directionalShadowMatrix.value=Rt.state.directionalShadowMatrix,he.spotLightMatrix.value=Rt.state.spotLightMatrix,he.spotLightMap.value=Rt.state.spotLightMap,he.pointShadowMatrix.value=Rt.state.pointShadowMatrix),wt.numLightProbeGrids=La(E.state.lightProbeGridArray),wt.currentProgram=Ie,wt.uniformsList=null,Ie}function Eh(N,dt,Dt,wt,Rt){let Yt=kt.get(N),oe=Yt.currentProgram.id+","+wt+","+Rt,jt=Yt.programVariants.get(oe);return jt===void 0?(jt=is(N,dt,Dt),Yt.programVariants.set(oe,jt)):(Yt.currentProgram=jt,Yt.uniformsList=null,Yt.outputColorSpace=wt,Yt.toneMapping=Rt),jt}function _o(N){if(N.uniformsList===null){let dt=N.currentProgram.getUniforms();N.uniformsList=lo.seqWithValue(dt.seq,N.uniforms)}return N.uniformsList}function Da(N,dt){let Dt=kt.get(N);Dt.outputColorSpace=dt.outputColorSpace,Dt.batching=dt.batching,Dt.batchingColor=dt.batchingColor,Dt.instancing=dt.instancing,Dt.instancingColor=dt.instancingColor,Dt.instancingMorph=dt.instancingMorph,Dt.skinning=dt.skinning,Dt.morphTargets=dt.morphTargets,Dt.morphNormals=dt.morphNormals,Dt.morphColors=dt.morphColors,Dt.morphTargetsCount=dt.morphTargetsCount,Dt.numClippingPlanes=dt.numClippingPlanes,Dt.numIntersection=dt.numClipIntersection,Dt.vertexAlphas=dt.vertexAlphas,Dt.vertexTangents=dt.vertexTangents,Dt.toneMapping=dt.toneMapping}function Na(N,dt,Dt,wt,Rt){dt.isScene!==!0&&(dt=It),Xt.resetTextureUnits();let Yt=dt.fog,oe=wt.isMeshStandardMaterial||wt.isMeshLambertMaterial||wt.isMeshPhongMaterial?dt.environment:null,jt=Z===null?b.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Fe.workingColorSpace,Qt=wt.isMeshStandardMaterial||wt.isMeshLambertMaterial&&!wt.envMap||wt.isMeshPhongMaterial&&!wt.envMap,pe=k.get(wt.envMap||oe,Qt),xe=wt.vertexColors===!0&&!!Dt.attributes.color&&Dt.attributes.color.itemSize===4,Ie=!!Dt.attributes.tangent&&(!!wt.normalMap||wt.anisotropy>0),he=!!Dt.morphAttributes.position,Le=!!Dt.morphAttributes.normal,cn=!!Dt.morphAttributes.color,Qe=Ji;wt.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Qe=b.toneMapping);let Ke=Dt.morphAttributes.position||Dt.morphAttributes.normal||Dt.morphAttributes.color,xn=Ke!==void 0?Ke.length:0,le=kt.get(wt),_n=E.state.lights;if(O===!0&&(j===!0||N!==q)){let ft=N===q&&wt.id===V;Pt.setState(wt,N,ft)}let Ge=!1,Vi=!1;wt.version===le.__version?le.needsLights&&le.lightsStateVersion!==_n.state.version||Rt.isBatchedMesh&&le.batching===!1||!Rt.isBatchedMesh&&le.batching===!0||Rt.isBatchedMesh&&le.batchingColor===!0&&Rt._colorsTexture===null||Rt.isBatchedMesh&&le.batchingColor===!1&&Rt._colorsTexture!==null||Rt.isInstancedMesh&&le.instancing===!1||!Rt.isInstancedMesh&&le.instancing===!0||Rt.isSkinnedMesh&&le.skinning===!1||!Rt.isSkinnedMesh&&le.skinning===!0||Rt.isInstancedMesh&&le.instancingColor===!0&&Rt.instanceColor===null||Rt.isInstancedMesh&&le.instancingColor===!1&&Rt.instanceColor!==null||Rt.isInstancedMesh&&le.instancingMorph===!0&&Rt.morphTexture===null||Rt.isInstancedMesh&&le.instancingMorph===!1&&Rt.morphTexture!==null||le.envMap!==pe||wt.fog===!0&&le.fog!==Yt||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==Pt.numPlanes||le.numIntersection!==Pt.numIntersection)||le.vertexAlphas!==xe||le.vertexTangents!==Ie||le.morphTargets!==he||le.morphNormals!==Le||le.morphColors!==cn||le.morphTargetsCount!==xn||le.numLightProbeGrids!==La(E.state.lightProbeGridArray)?Ge=!0:(le.outputColorSpace!==jt||le.toneMapping!==Qe)&&(Vi=!0):(Ge=!0,le.__version=wt.version);let wn=le.currentProgram;(Ge===!0||Vi===!0)&&(wn=Vi===!0?Eh(wt,dt,Rt,jt,Qe):is(wt,dt,Rt),C&&wt.isNodeMaterial&&C.onUpdateProgram(wt,wn,le));let ss=!1,Ti=!1,X=!1,lt=wn.getUniforms(),xt=le.uniforms;if(Mt.useProgram(wn.program)&&(ss=!0,Ti=!0,X=!0),wt.id!==V&&(V=wt.id,Ti=!0),ss||q!==N){Mt.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),lt.setValue(L,"projectionMatrix",N.projectionMatrix),lt.setValue(L,"viewMatrix",N.matrixWorldInverse);let mt=lt.map.cameraPosition;mt!==void 0&&mt.setValue(L,st.setFromMatrixPosition(N.matrixWorld)),Lt.logarithmicDepthBuffer&&lt.setValue(L,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(wt.isMeshPhongMaterial||wt.isMeshToonMaterial||wt.isMeshLambertMaterial||wt.isMeshBasicMaterial||wt.isMeshStandardMaterial||wt.isShaderMaterial)&&lt.setValue(L,"isOrthographic",N.isOrthographicCamera===!0),q!==N&&(q=N,Ti=!0,X=!0)}if(le.needsLights&&(_n.state.sunShadowMap.length>0&&lt.setValue(L,"sunShadowMap",_n.state.sunShadowMap,Xt),_n.state.directionalShadowMap.length>0&&lt.setValue(L,"directionalShadowMap",_n.state.directionalShadowMap,Xt),_n.state.spotShadowMap.length>0&&lt.setValue(L,"spotShadowMap",_n.state.spotShadowMap,Xt),_n.state.pointShadowMap.length>0&&lt.setValue(L,"pointShadowMap",_n.state.pointShadowMap,Xt)),Rt.isSkinnedMesh){lt.setOptional(L,Rt,"bindMatrix"),lt.setOptional(L,Rt,"bindMatrixInverse");let ft=Rt.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),lt.setValue(L,"boneTexture",ft.boneTexture,Xt))}Rt.isBatchedMesh&&(lt.setOptional(L,Rt,"batchingTexture"),lt.setValue(L,"batchingTexture",Rt._matricesTexture,Xt),lt.setOptional(L,Rt,"batchingIdTexture"),lt.setValue(L,"batchingIdTexture",Rt._indirectTexture,Xt),lt.setOptional(L,Rt,"batchingColorTexture"),Rt._colorsTexture!==null&&lt.setValue(L,"batchingColorTexture",Rt._colorsTexture,Xt));let vt=Dt.morphAttributes;if((vt.position!==void 0||vt.normal!==void 0||vt.color!==void 0)&&J.update(Rt,Dt,wn),(Ti||le.receiveShadow!==Rt.receiveShadow)&&(le.receiveShadow=Rt.receiveShadow,lt.setValue(L,"receiveShadow",Rt.receiveShadow)),(wt.isMeshStandardMaterial||wt.isMeshLambertMaterial||wt.isMeshPhongMaterial)&&wt.envMap===null&&dt.environment!==null&&(xt.envMapIntensity.value=dt.environmentIntensity),xt.dfgLUT!==void 0&&(xt.dfgLUT.value=Ev()),Ti){if(lt.setValue(L,"toneMappingExposure",b.toneMappingExposure),le.needsLights&&mn(xt,X),Yt&&wt.fog===!0&&Vt.refreshFogUniforms(xt,Yt),Vt.refreshMaterialUniforms(xt,wt,it,at,E.state.transmissionRenderTarget[N.id]),le.needsLights&&le.numLightProbeGrids>0){let ft=y,mt=0;for(let Et of E.state.lightProbeGridArray)Et.texture!==null&&(ft.textures[mt]=Et.texture,ft.min[mt]=Et.boundingBox.min,ft.max[mt]=Et.boundingBox.max,ft.resolution[mt]=Et.resolution,ft.intensity[mt]=Et.intensity,mt++);for(let Et in ft)ft[Et].length=mt;xt.probesSH.value=ft.textures,xt.probesMin.value=ft.min,xt.probesMax.value=ft.max,xt.probesResolution.value=ft.resolution,xt.probesIntensity.value=ft.intensity}lo.upload(L,_o(le),xt,Xt)}if(wt.isShaderMaterial&&wt.uniformsNeedUpdate===!0&&(lo.upload(L,_o(le),xt,Xt),wt.uniformsNeedUpdate=!1),wt.isSpriteMaterial&&lt.setValue(L,"center",Rt.center),lt.setValue(L,"modelViewMatrix",Rt.modelViewMatrix),lt.setValue(L,"normalMatrix",Rt.normalMatrix),lt.setValue(L,"modelMatrix",Rt.matrixWorld),wt.uniformsGroups!==void 0){let ft=wt.uniformsGroups;for(let mt=0,Et=ft.length;mt<Et;mt++){let At=ft[mt];Zt.update(At,wn),Zt.bind(At,wn)}}return wn}function mn(N,dt){N.ambientLightColor.needsUpdate=dt,N.sunLights.needsUpdate=dt,N.sunLightShadows.needsUpdate=dt,N.directionalLights.needsUpdate=dt,N.directionalLightShadows.needsUpdate=dt,N.pointLights.needsUpdate=dt,N.pointLightShadows.needsUpdate=dt,N.spotLights.needsUpdate=dt,N.spotLightShadows.needsUpdate=dt,N.rectAreaLights.needsUpdate=dt,N.hemisphereLights.needsUpdate=dt}function Ua(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(N,dt,Dt){let wt=kt.get(N);wt.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,wt.__autoAllocateDepthBuffer===!1&&(wt.__useRenderToTexture=!1),kt.get(N.texture).__webglTexture=dt,kt.get(N.depthTexture).__webglTexture=wt.__autoAllocateDepthBuffer?void 0:Dt,wt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,dt){let Dt=kt.get(N);Dt.__webglFramebuffer=dt,Dt.__useDefaultFramebuffer=dt===void 0},this.setRenderTarget=function(N,dt=0,Dt=0){Z=N,Q=dt,$=Dt;let wt=null,Rt=!1,Yt=!1;if(N){let jt=kt.get(N);if(jt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(L.FRAMEBUFFER,jt.__webglFramebuffer),W.copy(N.viewport),Y.copy(N.scissor),K=N.scissorTest,Mt.viewport(W),Mt.scissor(Y),Mt.setScissorTest(K),V=-1;return}else if(jt.__webglFramebuffer===void 0)Xt.setupRenderTarget(N);else if(jt.__hasExternalTextures)Xt.rebindTextures(N,kt.get(N.texture).__webglTexture,kt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let xe=N.depthTexture;if(jt.__boundDepthTexture!==xe){if(xe!==null&&kt.has(xe)&&(N.width!==xe.image.width||N.height!==xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(N)}}let Qt=N.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Yt=!0);let pe=kt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(pe[dt])?wt=pe[dt][Dt]:wt=pe[dt],Rt=!0):N.samples>0&&Xt.useMultisampledRTT(N)===!1?wt=kt.get(N).__webglMultisampledFramebuffer:Array.isArray(pe)?wt=pe[Dt]:wt=pe,W.copy(N.viewport),Y.copy(N.scissor),K=N.scissorTest}else W.copy(_t).multiplyScalar(it).round(),Y.copy(rt).multiplyScalar(it).round(),K=ot;if(Dt!==0&&(wt=P),Mt.bindFramebuffer(L.FRAMEBUFFER,wt)&&Mt.drawBuffers(N,wt),Mt.viewport(W),Mt.scissor(Y),Mt.setScissorTest(K),Rt){let jt=kt.get(N.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+dt,jt.__webglTexture,Dt)}else if(Yt){let jt=dt;for(let Qt=0;Qt<N.textures.length;Qt++){let pe=kt.get(N.textures[Qt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Qt,pe.__webglTexture,Dt,jt)}}else if(N!==null&&Dt!==0){let jt=kt.get(N.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,jt.__webglTexture,Dt)}V=-1};function Oa(N){let dt=kt.get(N);return(dt.__readFormat!==N.format||dt.__readType!==N.type)&&(dt.__readFormat=N.format,dt.__readType=N.type,dt.__formatReadable=Lt.textureFormatReadable(N.format),dt.__typeReadable=Lt.textureTypeReadable(N.type)),dt}this.readRenderTargetPixels=function(N,dt,Dt,wt,Rt,Yt,oe,jt=0){if(!(N&&N.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=kt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&oe!==void 0&&(Qt=Qt[oe]),Array.isArray(Qt)&&(Qt=Qt[0]),Qt){let pe=Mt.getBoundFramebuffer(L.READ_FRAMEBUFFER);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,Qt);try{let xe=N.textures[jt],Ie=xe.format,he=xe.type;N.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+jt);let Le=Oa(xe);if(Le.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}dt>=0&&dt<=N.width-wt&&Dt>=0&&Dt<=N.height-Rt&&L.readPixels(dt,Dt,wt,Rt,Ct.convert(Ie),Ct.convert(he),Yt)}finally{Mt.bindFramebuffer(L.READ_FRAMEBUFFER,pe)}}},this.readRenderTargetPixelsAsync=async function(N,dt,Dt,wt,Rt,Yt,oe,jt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=kt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&oe!==void 0&&(Qt=Qt[oe]),Array.isArray(Qt)&&(Qt=Qt[0]),Qt)if(dt>=0&&dt<=N.width-wt&&Dt>=0&&Dt<=N.height-Rt){let pe=Mt.getBoundFramebuffer(L.READ_FRAMEBUFFER);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,Qt);let xe=N.textures[jt],Ie=xe.format,he=xe.type;N.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+jt);let Le=Oa(xe);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cn=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,cn),L.bufferData(L.PIXEL_PACK_BUFFER,Yt.byteLength,L.STREAM_READ),L.readPixels(dt,Dt,wt,Rt,Ct.convert(Ie),Ct.convert(he),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(L.READ_FRAMEBUFFER,pe);let Qe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Gd(L,Qe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,cn),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Yt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(cn),L.deleteSync(Qe),Yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,dt=null,Dt=0){let wt=Math.pow(2,-Dt),Rt=Math.floor(N.image.width*wt),Yt=Math.floor(N.image.height*wt),oe=dt!==null?dt.x:0,jt=dt!==null?dt.y:0;Xt.setTexture2D(N,0),Mt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,Dt,0,0,oe,jt,Rt,Yt),Mt.unbindTexture()},this.copyTextureToTexture=function(N,dt,Dt=null,wt=null,Rt=0,Yt=0){let oe,jt,Qt,pe,xe,Ie,he,Le,cn,Qe=N.isCompressedTexture?N.mipmaps[Yt]:N.image;if(Dt!==null)oe=Dt.max.x-Dt.min.x,jt=Dt.max.y-Dt.min.y,Qt=Dt.isBox3?Dt.max.z-Dt.min.z:1,pe=Dt.min.x,xe=Dt.min.y,Ie=Dt.isBox3?Dt.min.z:0;else{let lt=Math.pow(2,-Rt);oe=Math.floor(N.width*lt),jt=Math.floor(N.height*lt),N.isDataArrayTexture?Qt=Qe.depth:N.isData3DTexture?Qt=Math.floor(Qe.depth*lt):Qt=1,pe=0,xe=0,Ie=0}wt!==null?(he=wt.x,Le=wt.y,cn=wt.z):(he=0,Le=0,cn=0);let Ke=Ct.convert(dt.format),xn=Ct.convert(dt.type),le;dt.isData3DTexture?(Xt.setTexture3D(dt,0),le=L.TEXTURE_3D):dt.isDataArrayTexture||dt.isCompressedArrayTexture?(Xt.setTexture2DArray(dt,0),le=L.TEXTURE_2D_ARRAY):(Xt.setTexture2D(dt,0),le=L.TEXTURE_2D),Mt.activeTexture(L.TEXTURE0),Mt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,dt.flipY),Mt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,dt.premultiplyAlpha),Mt.pixelStorei(L.UNPACK_ALIGNMENT,dt.unpackAlignment);let _n=Mt.getParameter(L.UNPACK_ROW_LENGTH),Ge=Mt.getParameter(L.UNPACK_IMAGE_HEIGHT),Vi=Mt.getParameter(L.UNPACK_SKIP_PIXELS),wn=Mt.getParameter(L.UNPACK_SKIP_ROWS),ss=Mt.getParameter(L.UNPACK_SKIP_IMAGES);Mt.pixelStorei(L.UNPACK_ROW_LENGTH,Qe.width),Mt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qe.height),Mt.pixelStorei(L.UNPACK_SKIP_PIXELS,pe),Mt.pixelStorei(L.UNPACK_SKIP_ROWS,xe),Mt.pixelStorei(L.UNPACK_SKIP_IMAGES,Ie);let Ti=N.isDataArrayTexture||N.isData3DTexture,X=dt.isDataArrayTexture||dt.isData3DTexture;if(N.isDepthTexture){let lt=kt.get(N),xt=kt.get(dt),vt=kt.get(lt.__renderTarget),ft=kt.get(xt.__renderTarget);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,vt.__webglFramebuffer),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let mt=0;mt<Qt;mt++)Ti&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,kt.get(N).__webglTexture,Rt,Ie+mt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,kt.get(dt).__webglTexture,Yt,cn+mt)),L.blitFramebuffer(pe,xe,pe+oe,xe+jt,he,Le,he+oe,Le+jt,L.DEPTH_BUFFER_BIT,L.NEAREST);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Rt!==0||N.isRenderTargetTexture||kt.has(N)){let lt=kt.get(N),xt=kt.get(dt);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,B),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,z);for(let vt=0;vt<Qt;vt++)Ti?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,lt.__webglTexture,Rt,Ie+vt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,lt.__webglTexture,Rt),X?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xt.__webglTexture,Yt,cn+vt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xt.__webglTexture,Yt),Rt!==0?L.blitFramebuffer(pe,xe,pe+oe,xe+jt,he,Le,he+oe,Le+jt,L.COLOR_BUFFER_BIT,L.NEAREST):X?L.copyTexSubImage3D(le,Yt,he,Le,cn+vt,pe,xe,oe,jt):L.copyTexSubImage2D(le,Yt,he,Le,pe,xe,oe,jt);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else X?N.isDataTexture||N.isData3DTexture?L.texSubImage3D(le,Yt,he,Le,cn,oe,jt,Qt,Ke,xn,Qe.data):dt.isCompressedArrayTexture?L.compressedTexSubImage3D(le,Yt,he,Le,cn,Qe.width,Qe.height,Qt,Ke,Qe.data):L.texSubImage3D(le,Yt,he,Le,cn,oe,jt,Qt,Ke,xn,Qe):N.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Yt,he,Le,oe,jt,Ke,xn,Qe.data):N.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Yt,he,Le,Qe.width,Qe.height,Ke,Qe.data):L.texSubImage2D(L.TEXTURE_2D,Yt,he,Le,oe,jt,Ke,xn,Qe);Mt.pixelStorei(L.UNPACK_ROW_LENGTH,_n),Mt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ge),Mt.pixelStorei(L.UNPACK_SKIP_PIXELS,Vi),Mt.pixelStorei(L.UNPACK_SKIP_ROWS,wn),Mt.pixelStorei(L.UNPACK_SKIP_IMAGES,ss),Yt===0&&dt.generateMipmaps===!0&&dt.mipmapsAutoUpdate===!0&&L.generateMipmap(le),Mt.unbindTexture()},this.initRenderTarget=function(N){kt.get(N).__webglFramebuffer===void 0&&Xt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Xt.setTextureCube(N,0):N.isData3DTexture?Xt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Xt.setTexture2DArray(N,0):Xt.setTexture2D(N,0),Mt.unbindTexture()},this.resetState=function(){Q=0,$=0,Z=null,Mt.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};var Ip={type:"change"},sf={type:"start"},Dp={type:"end"},ih=new us,Lp=new Jn,wv=Math.cos(70*vn.DEG2RAD),In=new nt,li=2*Math.PI,Ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},nf=1e-6,sh=class extends ua{constructor(t,e=null){super(t,e),this.state=Ye.NONE,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ls.ROTATE,MIDDLE:Ls.DOLLY,RIGHT:Ls.PAN},this.touches={ONE:Ds.ROTATE,TWO:Ds.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new Kn,this._lastTargetPosition=new nt,this._quat=new Kn().setFromUnitVectors(t.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Is,this._sphericalDelta=new Is,this._scale=1,this._panOffset=new nt,this._rotateStart=new Ft,this._rotateEnd=new Ft,this._rotateDelta=new Ft,this._panStart=new Ft,this._panEnd=new Ft,this._panDelta=new Ft,this._dollyStart=new Ft,this._dollyEnd=new Ft,this._dollyDelta=new Ft,this._dollyDirection=new nt,this._mouse=new Ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Av.bind(this),this._onPointerDown=Tv.bind(this),this._onPointerUp=Rv.bind(this),this._onContextMenu=Uv.bind(this),this._onMouseWheel=Iv.bind(this),this._onKeyDown=Lv.bind(this),this._onTouchStart=Dv.bind(this),this._onTouchMove=Nv.bind(this),this._onMouseDown=Cv.bind(this),this._onMouseMove=Pv.bind(this),this._interceptControlDown=Ov.bind(this),this._interceptControlUp=Fv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ye.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Ip),this.update(),this.state=Ye.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;In.copy(e).sub(this.target),In.applyQuaternion(this._quat),this._spherical.setFromVector3(In),this.autoRotate&&this.state===Ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=li:n>Math.PI&&(n-=li),s<-Math.PI?s+=li:s>Math.PI&&(s-=li),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(In.setFromSpherical(this._spherical),In.applyQuaternion(this._quatInverse),e.copy(this.target).add(In),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=In.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new nt(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new nt(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=In.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ih.origin.copy(this.object.position),ih.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ih.direction))<wv?this.object.lookAt(this.target):(Lp.setFromNormalAndCoplanarPoint(this.object.up,this.target),ih.intersectPlane(Lp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>nf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>nf||this._lastTargetPosition.distanceToSquared(this.target)>nf?(this.dispatchEvent(Ip),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?li/60*this.autoRotateSpeed*t:li/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){In.setFromMatrixColumn(e,0),In.multiplyScalar(-t),this._panOffset.add(In)}_panUp(t,e){this.screenSpacePanning===!0?In.setFromMatrixColumn(e,1):(In.setFromMatrixColumn(e,0),In.crossVectors(this.object.up,In)),In.multiplyScalar(t),this._panOffset.add(In)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;In.copy(s).sub(this.target);let r=In.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(li*this._rotateDelta.x/e.clientHeight),this._rotateUp(li*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(li*this._rotateDelta.x/e.clientHeight),this._rotateUp(li*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Tv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Av(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Rv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Dp),this.state=Ye.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Cv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ye.DOLLY;break;case Ls.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ye.ROTATE}break;case Ls.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ye.PAN}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(sf)}function Pv(i){switch(this.state){case Ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Iv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ye.NONE||(i.preventDefault(),this.dispatchEvent(sf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Dp))}function Lv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Dv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ds.ROTATE:if(this.enableRotate===!1){this.state=Ye.NONE;break}this._handleTouchStartRotate(i),this.state=Ye.TOUCH_ROTATE;break;case Ds.PAN:if(this.enablePan===!1){this.state=Ye.NONE;break}this._handleTouchStartPan(i),this.state=Ye.TOUCH_PAN;break;default:this.state=Ye.NONE}break;case 2:switch(this.touches.TWO){case Ds.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ye.TOUCH_DOLLY_PAN;break;case Ds.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ye.TOUCH_DOLLY_ROTATE;break;default:this.state=Ye.NONE}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(sf)}function Nv(i){switch(this._trackPointer(i),this.state){case Ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ye.NONE}}function Uv(i){this.enabled!==!1&&i.preventDefault()}function Ov(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Fv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var be={w:1316,d:944},Fs=-28,Un=205,oh=260,ah=[[0,0,1316,32],[0,0,32,944],[1284,0,1316,944],[0,912,383.5,944],[351,862,383.5,944],[351,862,965.5,894],[932.5,862,965.5,944],[932.5,912,1316,944],[217,32,227,402],[217,364.5,227,552],[32,211.5,217,221.5],[557,32,567,364.5],[867,32,877,364.5],[217,364.5,877,392],[32,552,965.5,579],[351,579,361.5,912],[607.5,579,617.5,862],[804,579,814,862],[814,715.5,965.5,725],[954.5,552,965.5,862],[556,579,607.5,616]],cr=[[217,37,227,117],[217,402,227,492],[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579],[698,552,798.5,579],[814,552,903.5,579],[607.5,767,617.5,857],[804,730,814,800],[698.5,862,798,894]],hr=[{id:"wejsciowe",hinge:[792.5,862],closed:[-1,0],swing:[0,-1],w:88.5,exterior:!0},{id:"kotlownia",hinge:[617.5,852],closed:[0,-1],swing:[1,0],w:80,glass:0},{id:"wiatrolap",hinge:[704,552],closed:[1,0],swing:[0,-1],w:89,glass:0},{id:"wc",hinge:[899,552],closed:[-1,0],swing:[0,-1],w:80.5,glass:2},{id:"pokoj_pd",hinge:[345.5,579],closed:[-1,0],swing:[0,1],w:80,glass:5},{id:"sypialnia",hinge:[266,364.5],closed:[1,0],swing:[0,-1],w:80,glass:5},{id:"pokoj_pn",hinge:[783,364.5],closed:[-1,0],swing:[0,-1],w:80,glass:5},{id:"garderoba",hinge:[227,42],closed:[0,1],swing:[1,0],w:70,glass:5},{id:"lazienka",hinge:[227,406.5],closed:[0,1],swing:[1,0],w:80,glass:2}],Bs={id:"spizarnia",x:800,y0:726,y1:804,travel:72,open:.25,glass:5},_i=[{id:"sypialnia",rect:[297,0,437,32],z0:0,z1:230,outer:"n",depth:19,sashes:["sypialnia_l","sypialnia_p"]},{id:"pokoj_pn",rect:[637,0,777,32],z0:90,z1:230,outer:"n",depth:19,sashes:["pokoj_pn_l","pokoj_pn_p"]},{id:"salon",rect:[946,0,1215,32],z0:0,z1:230,outer:"n",depth:16,sashes:["salon",null],psk:!0},{id:"jadalnia",rect:[1284,426.5,1316,517],z0:0,z1:230,outer:"e",depth:19,sashes:["jadalnia"]},{id:"lazienka",rect:[0,301,32,421],z0:160,z1:230,outer:"w",depth:19,sashes:["lazienka"]},{id:"pokoj_pd",rect:[121.5,912,261.5,944],z0:90,z1:230,outer:"s",depth:19,sashes:["pokoj_pd_l","pokoj_pd_p"]},{id:"kotlownia",rect:[452.5,862,542.5,894],z0:90,z1:210,outer:"s",depth:19,sashes:["kotlownia"]},{id:"kuchnia",rect:[1054,912,1194,944],z0:90,z1:230,outer:"s",depth:19,sashes:["kuchnia_l","kuchnia_p"]}],Mi=[{id:"garderoba",name:"Garderoba",floor:"panel",rect:[32,32,217,211.5],view:125,progi:[[217,37,227,117]]},{id:"lazienka",name:"Łazienka",floor:"jasny",rect:[32,221.5,217,552],label:[168,520],progi:[[217,402,227,492]]},{id:"sypialnia",name:"Sypialnia",floor:"panel",rect:[227,32,557,364.5],label:[318,335]},{id:"pokoj_pn",name:"Pokój",floor:"panel",rect:[567,32,867,364.5],label:[622,341]},{id:"salon",name:"Salon",floor:"gres",rect:[877,32,1284,364.5]},{id:"jadalnia",name:"Jadalnia",floor:"gres",rect:[877,364.5,1284,579],poly:[[877,364.5],[1284,364.5],[1284,579],[965.5,579],[965.5,552],[877,552]]},{id:"kuchnia",name:"Kuchnia",floor:"gres",rect:[965.5,579,1284,912]},{id:"przedpokoj",name:"Przedpokój",floor:"gres",rect:[227,392,877,552],progi:[[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579]]},{id:"pokoj_pd",name:"Pokój",floor:"panel",rect:[32,579,351,912],label:[292,700]},{id:"kotlownia",name:"Kotłownia",floor:"beton",rect:[361.5,579,607.5,862]},{id:"wiatrolap",name:"Wiatrołap",floor:"marmur",rect:[617.5,579,804,862],label:[718,752],progi:[[698,552,798.5,579],[607.5,767,617.5,857]]},{id:"wc",name:"WC",floor:"bialy",rect:[814,579,954.5,715.5],label:[848,594],progi:[[814,552,903.5,579]]},{id:"spizarnia",name:"Spiżarnia",floor:"marmur",rect:[814,725,954.5,862],view:-125,progi:[[804,730,814,800]]}],Up=[{room:"wc",n:"s",at:579,span:[814,954.5],joint:879.5,door:[814,903.5]},{room:"wc",n:"n",at:715.5,span:[814,954.5],joint:889},{room:"wc",n:"e",at:814,span:[579,715.5],joint:640.5},{room:"wc",n:"w",at:954.5,span:[579,715.5],joint:640.5}],Ea={room:"wc",rect:[936.5,579.4,954.1,667],h:120},ci={room:[814,579,954.5,715.5],toilet:{wall:936.5,y:635,len:52,width:36,top:43},flush:{w:24,h:17,z:102},vanity:{rect:[825,677.5,873,715.1],bottom:30,top:86},shelf:{rect:[920,687,951,713],h:78,trays:[10,38,66]},mirror:{x:851,z:171,r:24,hook:221,wall:715.5},plafon:{x:884,y:647,r:15},wallArt:{y:637,z:172,w:26,h:28}},Yn={room:[227,32,557,364.5],walls:[{n:"s",at:32,span:[227,557],color:10984902,open:[297,437,230]},{n:"n",at:364.5,span:[227,557],color:10984902,open:[261.5,351]},{n:"e",at:227,span:[32,364.5],color:10984902,open:[37,117]},{n:"w",at:557,span:[32,364.5],color:10984902}],bed:{y:212,w:180,len:200,head:6},stand:{w:45,d:38,h:42},stands:[[336,1],[88,-1]],chest:{y0:146,y1:282,d:40,h:86},tv:{w:110,h:63},rug:[274,150,338,290],curtains:{rod:[250,492],z:244,panels:[[256,312],[424,486]]},picture:{x:462,z:165,w:23,h:31},switches:[[362,378],[388,396]],chandelier:{x:392,y:198,canopy:19,power2:25,power1:14,adapt:.02,pendants:{sypialnia_2:[[-11,8,82],[12,5,52]],sypialnia_1:[[0,-12,68]]}}},Xe={room:[567,32,867,364.5],walls:[{n:"s",at:32,span:[567,867],color:10263714,open:[637,777,230,90]},{n:"n",at:364.5,span:[567,867],color:12826296,open:[698,788]},{n:"e",at:567,span:[32,364.5],color:12826296},{n:"w",at:867,span:[32,364.5],color:10263714}],sofa:[568.5,112,656,312],desk:{rect:[646,45,786,107],h:74},chair:{x:712,y:126},wardrobe:{rect:[815,34,865.5,124],h:185},trolley:{rect:[832,129,864,161],h:80},chest:{rect:[821,167,865.5,281],h:85},shelf:{rect:[826,284,865.5,362],h:130},rug:[680,158,768,312],tables:{x:724,ys:[193,239],a:45,h:42},blind:{rod:[617,797],z:246,span:[626,788],bottom:160},clock:{y:228,z:185,r:18},poster:{y:216,z:200,w:34,h:46},tiles:{x:605,z:180,a:15,cells:[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3]],power:7},switches:[[655,663],[672,680]],lamp:{x:717,y:198,r:21,top:235,bottom:197,power:34,adapt:.012}},je={room:[32,579,351,912],walls:[{n:"s",at:579,span:[32,351],color:10726056,open:[261.5,351]},{n:"n",at:912,span:[32,351],color:10726056,open:[121.5,261.5,230,90]},{n:"e",at:32,span:[579,912],color:10726056},{n:"w",at:351,span:[579,912],color:2763056}],corner:{x:122,y:674,d:38,h:194},shelves:[[674.5,730],[821,876]],chest:{y0:730.5,y1:820.5,h:119.5},depth:37,tv:{w:85,h:56},desk:{rect:[122.5,581,241,657],h:72},chair:{x:193,y:678},posters:{xs:[156,188,220],z:168.3,w:29,h:40},switches:[[204,212],[227,235]],sofa:[242,766,350,911],graffiti:{y:826.5,z:160,w:100,h:70},rug:{x:172.5,y:830,r:51},table:{x:173,y:832,a:41,h:45},basket:{x:50,y:893},blind:{rod:[98,285],z:246,span:[110,273],bottom:160},strip:{x:349,y:910,power:9},lamp:{x:191.5,y:745,z:215,power:26,adapt:.012}},Ln={room:[32,221.5,217,552],walls:[{n:"s",at:221.5,span:[32,217],joint:37},{n:"e",at:32,span:[221.5,456],joint:251,open:[301,421,230,160]},{n:"e",at:32,span:[456,552],joint:462,dark:!0},{n:"n",at:552,span:[32,128],joint:38,dark:!0},{n:"n",at:552,span:[128,217],joint:128},{n:"w",at:217,span:[221.5,552],joint:312,open:[402,492]}],band:120,bath:{rect:[33,222.5,208,297],h:57},mixer:{x:128,shower:104,z:86},vanity:{rect:[170,303,216.5,391],bottom:33,top:78},mirror:{y:352,z:155,w:72,h:50},switches:[[299,307],[307.4,315.4]],cistern:{rect:[32.5,328,53,388],h:108},toilet:{y:358,len:53,width:37,top:43},paper:{x:62,y:397},rack:{rect:[34,410,66,444],h:80},shower:{rect:[33,462,123,551],h:5,glass:195,column:76},rug:[92,316,150,416],pendants:[[128,292],[128,470]],lamp:{x:128,y:384,z:200,power:30,adapt:.022}},ei={room:[617.5,579,804,862],walls:[{n:"s",at:579,span:[617.5,804],color:8365499,open:[698,798.5]},{n:"n",at:862,span:[617.5,804],color:8365499,open:[698.5,798]},{n:"e",at:617.5,span:[579,862],color:8365499,open:[767,857]},{n:"w",at:804,span:[579,862],color:8365499,open:[730,800]}],cabinet:{rect:[618.5,581,656,627],h:206,split:166},bench:{y1:731,h:46,panel:204,rail:[160,177]},vase:{x:634,y:744},mats:{leaves:[710,584,788,626],entrance:[704,803,784,857]},charms:[[684,168],[658,163]],switches:[667,691],keys:{y0:818,y1:846,z:152},plafon:{x:711,y:712,r:21,power:32,adapt:.022}},wa={room:[32,32,217,211.5],walls:[{n:"s",at:32,span:[32,217],color:11775655},{n:"n",at:211.5,span:[32,217],color:11775655},{n:"e",at:32,span:[32,211.5],color:11775655},{n:"w",at:217,span:[32,211.5],color:11775655,open:[37,117]}],facing:{rect:[32.5,33,91,133],h:201},left:{rect:[32.5,153,133,211],h:201},lamp:{x:146,y:104,z:203,power:26,adapt:.02}},lh={walls:[{n:"s",at:725,span:[814,954.5],color:10724776},{n:"n",at:862,span:[814,954.5],color:10724776},{n:"e",at:814,span:[725,862],color:10724776,open:[726,804]},{n:"w",at:954.5,span:[725,862],color:10724776}],racks:[{rect:[913,726.5,953,816.5],h:180,shelves:5,side:2},{rect:[863,820.5,953,860.5],h:180,shelves:5,side:3}],lamp:{x:884.25,y:793.5,power:1.05}},ln={room:[877,32,1284,364.5],walls:[{n:"s",at:32,span:[877,1284],color:8368560,open:[946,1215,230]},{n:"e",at:877,span:[32,392],color:8368560},{n:"w",at:1284,span:[32,426.5],color:13026241}],tv:{y:180,z:130,w:145,h:83},cabinet:{y0:72,y1:292,d:42,z0:8,h:40,splits:[[156,163],[218,225]]},speakers:[[879,295,914,321],[879,45.5,914,71.5]],aquarium:{rect:[880,326,915,361],h:84,tank:38},curtains:{rod:[890,1272],z:245,panels:[[899,948],[1213,1262]]},sofa:{x0:1078,x1:1282,y0:46,y1:300,d:98},table:{x:1124,y:204,w:80,l:80,h:42},rug:{x:1124,y:204,r:50},clock:{y:186,z:172,r:40},ac:{y0:246,y1:346,z0:214,z1:244},strip:{x:1279,y:37,h:200,power:6},under:{power:4},tree:{x:1010,y:92,r:50,h:165},moose:[[932,61],[949,73]],gift:{x:938,y:104,w:21,h:21},bauble:{x:1e3,y:176,r:27},lamp:{x:1080,y:205,z:230,power:36,adapt:.008}},Op=["plakat_1","plakat_2","plakat_3","obraz","szalik","koszulka"],ch=["lustro_wc","sypialnia_2","sypialnia_1","panele_pn","pasek_pd","pasek_salon","pasek_rtv","choinka","domki"],Fp=[[383.5,894,932.5,951,-2.5],[383.5,951,932.5,979,-16.5]],Np=(([i,,t])=>(i+t)/2)(_i.find(i=>i.id==="salon").rect),zn={x:[Np-200,Np+200],depth:400,top:Fs+14,board:14,gap:.5,thick:2.5},rf=Array.from({length:Math.floor(zn.depth/(zn.board+zn.gap))},(i,t)=>{let e=-zn.gap-t*(zn.board+zn.gap);return[e-zn.board,e]}),Ta={x:[383.5,932.5],levels:[[894,952,0,-14,4],[952,981,-14,Fs,2]],skirting:8},ni={over:60,soffit:oh,fascia:297,pitch:30,chimney:[551,575,613,620],chimneyTop:596},gn={x0:383.5,x1:932.5,y:894},rh=(i,t,e)=>Array.from({length:e},(n,s)=>i+(t-i)*s/(e-1)),ur=(()=>{let i=ni.over/2,t=rh(-i,be.w+i,4),e=-i,n=be.d+i,s=be.d/2;return[[t[0],n],[t[1],n],[t[2],n],[t[3],n],[t[3],s],[t[3],e],[t[2],e],[t[1],e],[t[0],e],[t[0],s]].map(([r,o],a)=>({n:a+1,x:r,y:o,group:[0,3,5,8].includes(a)?"halogen_rogi":"halogen_srodki"}))})(),Bp=(()=>{let t=be.d+15,e=gn.y+15,n=gn.x1-15,s=gn.x0+15;return[...rh(be.w+15,n,9).map(r=>({x:r,y:t})),...rh(n,s,12).map(r=>({x:r,y:e})),...rh(s,-15,9).map(r=>({x:r,y:t}))]})(),hh=(()=>{let i=[29,33,25,34,38,25,33,27,39,32,40,32,26,23,40,31,28,38,33,25,39,34],t=ni.over+3,e=[[-t,-t],[be.w+t,-t],[be.w+t,be.d+t],[-t,be.d+t]],n=[];return e.forEach(([s,r],o)=>{let[a,l]=e[(o+1)%4],c=Math.round(Math.hypot(a-s,l-r)/20);for(let u=0;u<c;u++)n.push({x:s+(a-s)*u/c,y:r+(l-r)*u/c,len:i[n.length%i.length]})}),n})(),zi=[{id:"taras",x:916,y:0,dir:-1,top:230},{id:"taras",x:1245,y:0,dir:-1,top:230},{id:"kinkiet_sypialnia",x:267,y:0,dir:-1,top:230},{id:"kinkiety_wejscie",x:668.5,y:894,dir:1,top:230},{id:"kinkiety_wejscie",x:828,y:894,dir:1,top:230}],Aa=["halogen_rogi","halogen_srodki","led_front","sople","taras","kinkiet_sypialnia","kinkiety_wejscie"];{let i=(n,s)=>{for(let[r,o]of s){if(!Se[n].includes(r))throw new Error(`Inna wersja three: ${n}`);Se[n]=Se[n].replaceAll(r,o)}},t="varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];",e=[["vPointShadowCoord[ i ]","( pointShadowMatrix[ i ] * vPointShadowWorld )"]];i("shadowmap_pars_vertex",[[t,"varying vec4 vPointShadowWorld;"]]),i("shadowmap_vertex",[["vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;","vPointShadowWorld = shadowWorldPosition;"]]),i("shadowmap_pars_fragment",[[t,`varying vec4 vPointShadowWorld;
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];`]]),i("lights_fragment_begin",e),i("shadowmask_pars_fragment",e)}function On(i,t,e,n){let s=new la(16777215,0,1100,.45);return s.position.set(t,e,n),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{near:10,far:1100}),s.shadow.bias=-1e-4,s.shadow.normalBias=1,s.shadow.radius=3,s.shadow.autoUpdate=!1,s.visible=!1,i.add(s),{tint(r,o){s.color.setRGB(...r.map(a=>a/255),de),s.intensity=o},refresh(){s.shadow.needsUpdate=!0},set(r,o,a){s.visible=r,s.color.setRGB(...o.map(l=>l/255),de),s.intensity=a,s.shadow.needsUpdate=!0}}}function uh(i){let t;return e=>{t??=[...new Set(i())].map(n=>[n,n.color.clone()]);for(let[n,s]of t)n.color.copy(s).multiplyScalar(e)}}var of=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Rn(n);return s.colorSpace=de,s.anisotropy=8,s};function zp({add:i,box:t,rod:e,mat:n}){let s=17,r=()=>(s=s*16807%2147483647)/2147483647,o=n(1776413,{roughness:.5}),a=n(13214546,{roughness:.3,metalness:.4}),l=(b,R,C,P,B,z,Q)=>i(new Oe(b,R,C,28),P,B,z+C/2,Q),c=(b,R,C,P,B,z=1,Q=1,$=1)=>i(new Ne(b,24,16).scale(z,Q,$),R,C,P,B),u=(b,R,C,P,[B,z],Q,$,Z)=>{let V=[];for(let W=0;W<P;W++){let Y=r()*Math.PI*2,K=B+r()*(z-B),G=Q*(.2+r()*.8),U=-Math.sin(Y),F=Math.cos(Y),at=it=>[b+Math.cos(Y)*(1+G*it*it),R+K*(it-.18*it*it*G/Q),C+Math.sin(Y)*(1+G*it*it)];for(let it=0;it<5;it++){let gt=at(it/5),pt=at((it+1)/5),_t=$*(1-it/5),rt=$*(1-(it+1)/5),ot=[gt[0]-U*_t,gt[1],gt[2]-F*_t],D=[gt[0]+U*_t,gt[1],gt[2]+F*_t],I=[pt[0]+U*rt,pt[1],pt[2]+F*rt],O=[pt[0]-U*rt,pt[1],pt[2]-F*rt];V.push(...ot,...D,...I,...ot,...I,...O)}}let q=new Be;q.setAttribute("position",new fe(V,3)),q.computeVertexNormals(),i(q,Z)},h=n(5073724,{side:Ee}),f=n(3360570,{side:Ee}),[d,p,v,m]=ci.shelf.rect,[g,_,w]=ci.shelf.trays.map(b=>b+1),y=(p+m)/2;{let b=v-11;l(6,5,12,o,b,w,y),u(b,w+11,y,70,[38,72],13,.45,h);for(let[R,C,P]of[[7,-8,74],[-10,-4,70]])e([b,w+11,y],[b+R,w+P-8,y+C],.25,n(12167288)),c(2.4,n(15128244,{roughness:1}),b+R*1.08,w+P,y+C*1.08,1,3.6,1)}{let b=d+7.5;l(3.6,3.6,9,n(10119989,{roughness:.5}),b,w,y-3),l(3.9,3.9,12,n(14674154,{transparent:!0,opacity:.35,roughness:.1,depthWrite:!1}),b,w,y-3).castShadow=!1,l(2.6,2.6,2,n(12159573),b,w+12,y-3)}t([d+5,p+3,v-5,m-3],_,_+.8,n(5600636,{roughness:1})),l(4.6,3.8,7,o,(d+v)/2,_+.8,y),u((d+v)/2,_+7.5,y,26,[6,10],5,.8,f);{let b=d+9,R=y-5;l(3.2,2.8,5,o,b,g,R),e([b,g+5,R],[b+1,g+13,R],.3,h);for(let[C,P,B]of[[0,13,0],[-3,11,1],[3.5,12,-1],[1,16,1]])c(2.3,n(14256796,{roughness:.9}),b+C,g+P,R+B,1,.7,1),c(.8,n(11026268),b+C,g+P+1,R+B)}{let b=v-9,R=y+3;l(3.6,3.6,.6,o,b,g,R),i(new an(3.9,.3,8,40).rotateX(Math.PI/2),n(6253170,{roughness:.3}),b,g+1,R),c(5,n(3422011,{roughness:1}),b,g+4.9,R,1,.9,1)}{let{rect:[b,,R,C],top:P}=ci.vanity,B=(b+R)/2+12,z=C-5,Q=new ue({roughness:.3,map:of(256,256,($,Z,V)=>{$.fillStyle="#19181a",$.fillRect(0,0,Z,V);for(let q=0;q<7;q++){let W=r()*Z,Y=r()*V;$.beginPath(),$.moveTo(W,Y);for(let K=0;K<6;K++)$.lineTo(W+=(r()-.3)*50,Y+=(r()-.4)*50);$.strokeStyle=q%3?"#b98f45":"#d8d2c8",$.lineWidth=1.5+r()*2.5,$.stroke()}})});l(3.4,3.4,13,Q,B,P,z),l(1.4,1.4,2,a,B,P+13,z),l(.5,.5,3,a,B,P+15,z),e([B,P+18,z+1],[B,P+17.6,z-4],.6,a)}let[A,E,x]=Ea.rect,S=Ea.h,M=(A+x)/2;{let b=E+11;l(6.2,6.2,9,a,M,S,b),l(6.5,6.5,2,a,M,S+8,b);let R=S+10;t([M-3,b-3,M+3,b+3],R+.4,R+3.5,n(12618302,{roughness:.4})),t([M-3.4,b-3.4,M+3.4,b+3.4],R,R+8.5,n(15199726,{transparent:!0,opacity:.4,roughness:.1,depthWrite:!1})).castShadow=!1,l(1.6,1.6,2.5,n(13225168,{roughness:.25,metalness:.35}),M,R+8.5,b);for(let[C,P]of[[-3,-6],[2,-4],[3,1],[-2,4],[1,7]])e([M,R+3,b],[M+C,R+22,b+P],.22,n(12618318))}{let b=E+26,R=42,C=20,P=x-7,B=[[0,6],[3,9.5],[0,13],[31,13],[31,17],[R,9.5],[31,2],[31,6]],z=new Pe(B.map(q=>new Ft(...q))),Q=q=>q.rotateY(-Math.PI/2),$=n(12853279,{roughness:.5});i(Q(new Ve(z,{depth:2,bevelEnabled:!1})),$,P,S,b),t([P-2,b+3,P,b+7],S,S+7,$),t([P-2,b+26,P,b+30],S,S+7,$);let Z=new ue({transparent:!0,roughness:.6,depthWrite:!1,map:of(840,400,q=>{q.textAlign="center",q.lineJoin="round",q.strokeStyle="#c4201f",q.fillStyle="#f4efe8",q.font="italic bold 170px Georgia, serif",q.lineWidth=34,q.strokeText("Santa",330,142),q.fillText("Santa",330,142),q.font="bold 84px Arial, sans-serif",q.fillText("Stop here!",350,228)})});i(Q(new We(R,C)),Z,P-2.15,S+C/2,b+R/2).castShadow=!1;let V=n(16447212,{roughness:.3});for(let[q,W]of[[5,6.7],[11,6.7],[17,6.7],[23,6.7],[29,6.7],[32.4,4.6],[35.6,7],[38.8,9.5],[35.6,12],[32.4,14.4]])c(.7,V,P-2.3,S+W,b+q)}{let{y:b,z:R,w:C,h:P}=ci.wallArt,B=ci.room[0]+.5,z=new ue({roughness:.8,map:of(520,560,(Z,V,q)=>{Z.fillStyle="#27474a",Z.fillRect(0,0,V,q),Z.fillStyle="#d9bd8e",Z.fillRect(10,10,V-20,q-20);let W=(G,U,F,at)=>{Z.fillStyle=at;for(let it of[0,Math.PI/4])Z.save(),Z.translate(G,U),Z.rotate(it),Z.fillRect(-F,-F,2*F,2*F),Z.restore()},Y=46;for(let G=36;G<V-20;G+=Y*.96)for(let U=36;U<q-20;U+=Y*.97){if(G>80&&G<V-80&&U>80&&U<q-80)continue;let F=(Math.round(G/Y)+Math.round(U/Y))%2;W(G,U,13,F?"#1f5a60":"#8a6a45"),W(G,U,6,"#e7d1a8")}Z.fillStyle="#e6cfa4",Z.fillRect(74,74,V-148,q-148),Z.strokeStyle="#9c7a4d",Z.lineWidth=3,Z.strokeRect(74,74,V-148,q-148);for(let G=130;G<q-100;G+=34)Z.beginPath(),Z.moveTo(78,G),Z.lineTo(V-78,G),Z.globalAlpha=.35,Z.stroke(),Z.globalAlpha=1;let K=V/2;Z.beginPath(),Z.moveTo(K-72,q-118),Z.lineTo(K-72,250),Z.arc(K,250,72,Math.PI,0),Z.lineTo(K+72,q-118),Z.closePath(),Z.fillStyle="#b4c1c7",Z.fill(),Z.lineWidth=12,Z.strokeStyle="#2c2a28",Z.stroke(),Z.fillStyle="#6b4c2c",Z.font="bold 34px Georgia, serif",Z.textAlign="center",Z.fillText("TUNISIA",K,q-84)})}),Q=Z=>Z*C/520,$=n(11571039);t([B,b-C/2,B+1.2,b+C/2],R-P/2,R+P/2,$),i(new We(C,P).rotateY(Math.PI/2),z,B+1.3,R,b).castShadow=!1,t([B+1.2,b-Q(115),B+3.4,b+Q(115)],R+P/2-Q(150),R+P/2-Q(112),n(3116966,{roughness:.6}));for(let[Z,V]of[[-1,10119740],[1,2382430]]){let q=i(new De(.4,Q(250),Q(72)).translate(0,0,Z*Q(36)),n(V),B+1.6,R-Q(52),b+Z*Q(76));q.rotation.y=Z*1.05}}}var Bv=Array.from({length:13},(i,t)=>new ee().setHSL(t/12,1,.55)),zv=.62,kv=34;function kp({root:i,mat:t,wallHeight:e,ambient:n,surfaces:s=[]}){let r=new Map,o=(U,F)=>{let at=t(U,F);return r.has(at)||r.set(at,at.clone()),r.get(at)},a=new Ce;a.userData.tap=["room","wc"],i.add(a);let l=(U,F,at=0,it=0,gt=0,pt=a)=>{let _t=new ze(U,F);return _t.position.set(at,it,gt),_t.castShadow=_t.receiveShadow=!0,pt.add(_t),_t},c=([U,F,at,it],gt,pt,_t,rt)=>l(new De(at-U,pt-gt,it-F),_t,(U+at)/2,(gt+pt)/2,(F+it)/2,rt),u=([U,F,at,it],[gt,pt,_t,rt],ot,D,I)=>{let O=new Pe([[U,-F],[at,-F],[at,-it],[U,-it]].map(j=>new Ft(...j)));return O.holes.push(new Fn([[gt,-pt],[_t,-pt],[_t,-rt],[gt,-rt]].map(j=>new Ft(...j)))),l(new Ve(O,{depth:D-ot,bevelEnabled:!1}).rotateX(-Math.PI/2),I,0,ot)},h=(U,F,at,it,gt)=>{let pt=new nt(...U),_t=new nt(...F),rt=l(new Oe(at,at,pt.distanceTo(_t),12),it,0,0,0,gt);return rt.position.copy(pt).add(_t).multiplyScalar(.5),rt.quaternion.setFromUnitVectors(new nt(0,1,0),_t.sub(pt).normalize()),rt},f=o(15987180,{roughness:.25}),d=o(13225168,{roughness:.25,metalness:.35}),p=o(1776413,{roughness:.5});{let{wall:U,y:F,len:at,width:it,top:gt}=ci.toilet,pt=[],_t=at*.45;pt.push([0,-it*.46]);for(let st=0;st<=24;st++){let ct=-Math.PI/2+Math.PI*st/24;pt.push([_t+Math.cos(ct)*(at-_t),Math.sin(ct)*it/2])}pt.push([0,it*.46]);let rt=[[8,.5,.45],[14,.62,.62],[24,.82,.85],[32,.95,.97],[gt-5,.97,.98]],ot=pt.length,D=[],I=[];for(let[st,ct,It]of rt)for(let[H,et]of pt)D.push(U-H*ct,st,F+et*It);for(let st=0;st<rt.length-1;st++)for(let ct=0;ct<ot;ct++){let It=st*ot+ct,H=st*ot+(ct+1)%ot;I.push(It,H,It+ot,H,H+ot,It+ot)}for(let st=1;st<ot-1;st++)I.push(0,st+1,st);let O=new Be;O.setAttribute("position",new fe(D,3)),O.setIndex(I),O.computeVertexNormals(),l(O,o(15987180,{roughness:.25,side:Ee}));let j=(st,ct,It)=>l(new Ve(new Pe(pt.map(([H,et])=>new Ft(U-1.5-H*st,-(F+et*st)))),{depth:It,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}).rotateX(-Math.PI/2),f,0,ct);j(.96,gt-4.4,1.2),j(.97,gt-1.6,1.4);let tt=ci.flush;c([U-1,F-tt.w/2,U,F+tt.w/2],tt.z-tt.h/2,tt.z+tt.h/2,d),c([U-1.5,F-tt.w/2+2,U-1,F+2.6],tt.z-tt.h/2+2,tt.z+tt.h/2-2,p),c([U-1.5,F+3.2,U-1,F+tt.w/2-2],tt.z-tt.h/2+2,tt.z+tt.h/2-2,p)}{let{rect:[U,F,at,it],bottom:gt,top:pt}=ci.vanity,_t=(U+at)/2,rt=[U+5,F+4.5,at-5,it-10],ot=o(3420984,{roughness:.3});u([U+1,F+1,at-1,it],rt,gt,pt-4,ot),u([U,F,at,it],rt,pt-4,pt,f);let D=new De(rt[2]-rt[0],11,rt[3]-rt[1]);l(D,o(15987180,{roughness:.25,side:Bn}),(rt[0]+rt[2])/2,pt-5.6,(rt[1]+rt[3])/2).castShadow=!1,l(new Oe(2.6,2.6,.8,24),d,_t,pt-10.6,(rt[1]+rt[3])/2),c([U+1,F+.8,at-1,F+1.1],pt-16.3,pt-15.7,p),h([_t-8,pt-19,F-1],[_t+8,pt-19,F-1],.6,d);for(let I of[-7,7])h([_t+I,pt-19,F-1],[_t+I,pt-19,F+1],.4,d);l(new Oe(2.2,2.4,9,20),d,_t,pt+4.5,it-5),h([_t,pt+6,it-5],[_t,pt+5,it-16],1.1,d),h([_t,pt+9.5,it-5],[_t,pt+12,it-11],.8,d)}{let{rect:[U,F,at,it],h:gt,trays:pt}=ci.shelf,_t=o(13082472,{roughness:.6}),rt=1.8;for(let ot of[U,at-rt])c([ot,F,ot+rt,F+rt],0,gt-rt,_t),c([ot,it-rt,ot+rt,it],0,gt-rt,_t),c([ot,F,ot+rt,it],gt-rt,gt,_t);for(let ot of pt){let D=[U+rt,F+1,at-rt,it-1];c(D,ot,ot+1,p),u(D,[D[0]+1,D[1]+1,D[2]-1,D[3]-1],ot+1,ot+6,p)}}let v=new Ce;v.userData.tap=["lamp","lustro_wc"],v.userData.wall=[1,ci.mirror.wall],i.add(v);let{x:m,z:g,r:_,hook:w,wall:y}=ci.mirror,A=_-2.6,E=A-.7,x=2.4,S=5,M=U=>U.rotateY(Math.PI);l(new Oe(_-.6,_-.6,x-.2,64).rotateX(Math.PI/2),p,m,g,y-x/2,v),l(M(new Ui(A,96)),o(11846087,{roughness:.12}),m,g,y-x,v);let b=new Pe().absarc(0,0,_,0,Math.PI*2);b.holes.push(new Fn().absarc(0,0,A,0,Math.PI*2,!0)),l(new Ve(b,{depth:S-x+.2,bevelEnabled:!1,curveSegments:64}),p,m,g,y-S,v);let R=new Oe(E,A,S-x-.3,96,1,!0).rotateX(Math.PI/2);R.setAttribute("color",new fe(new Float32Array(R.attributes.position.count*3).fill(1),3)),l(R,new hn({vertexColors:!0,toneMapped:!1,side:Ee}),m,g,y-(S+x)/2+.1,v).castShadow=!1;for(let U of[-1,1])h([m,w,y-1.5],[m+U*_*.86,g+_*.5,y-1.5],.6,p,v);l(new Oe(2.4,2.4,4,24).rotateX(Math.PI/2),p,m,w,y-2,v);let C=document.createElement("canvas");C.width=C.height=256;let P=C.getContext("2d"),B=new Rn(C);B.colorSpace=de;let z=new ze(M(new Ui(E,96)),new hn({map:B,transparent:!0,depthWrite:!1,toneMapped:!1}));z.position.set(m,g,y-x-.15),v.add(z);let Q=(U,F,at=1)=>{let it=F?[new ee().setRGB(...F.map(I=>I/255),de)]:Bv,gt=I=>{let O=I*(it.length-1),j=Math.min(Math.floor(O),Math.max(0,it.length-2));return it.length===1?it[0]:it[j].clone().lerp(it[j+1],O-j)},pt=R.attributes.color,_t=R.attributes.position,rt=new ee(14276562);for(let I=0;I<pt.count;I++){let O=U?gt((Math.atan2(_t.getY(I),_t.getX(I))/(2*Math.PI)+1)%1):rt;pt.setXYZ(I,O.r,O.g,O.b)}if(pt.needsUpdate=!0,z.visible=U,!U)return;P.globalCompositeOperation="source-over",P.clearRect(0,0,256,256);let ot=P.createConicGradient(Math.PI,128,128);for(let I=0;I<=12;I++)ot.addColorStop(I/12,`#${gt(I/12).getHexString()}`);P.fillStyle=ot,P.fillRect(0,0,256,256),P.globalCompositeOperation="destination-in";let D=P.createRadialGradient(128,128,0,128,128,128);D.addColorStop(0,"rgba(0,0,0,.03)"),D.addColorStop(.55,"rgba(0,0,0,.12)"),D.addColorStop(.82,"rgba(0,0,0,.42)"),D.addColorStop(1,"rgba(0,0,0,1)"),P.fillStyle=D,P.fillRect(0,0,256,256),z.material.opacity=.35+.65*at,B.needsUpdate=!0};Q(!1),zp({add:l,box:c,rod:h,mat:o});let{x:$,y:Z,r:V}=ci.plafon,q=new ue({color:16052974,roughness:.4,transparent:!0,opacity:.45,emissive:0}),W=l(new Oe(V,V-1.5,6,48),q,$,e-4,Z);W.castShadow=!1,l(new an(V,.9,10,64).rotateX(Math.PI/2),o(16052974,{roughness:.4}),$,e-1,Z).castShadow=!1;let Y=On(i,$,e-12,Z),K=uh(()=>[...r.values(),...s]);return{setLamp:Q,setPlafon:(U,F,at=1)=>{Y.set(U,F,kv*(.3+.7*at)),K(U?n.eye("wc",1/zv-1):1),q.emissive.setRGB(...F.map(it=>it/255),de),q.emissiveIntensity=U?.6+.6*at:0,q.opacity=U?.8:.45},refreshShadows:Y.refresh}}var Ra=new nt;function Ei(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ra.copy(t),Ra[n]=0,Ra.normalize();let c=.5*o/(o+a),u=1-Ra.angleTo(i)/l;return Math.sign(Ra[e])===1?u*c:a/(o+a)+c+c*(1-u)}var es=class i extends De{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new nt,c=new nt,u=new nt(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,v=new nt,m=.5/o;for(let g=0,_=0;g<h.length;g+=3,_+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*r,h[g+1]=u.y*Math.sign(l.y)+c.y*r,h[g+2]=u.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:v.set(1,0,0),d[_+0]=Ei(v,c,"z","y",r,n),d[_+1]=1-Ei(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[_+0]=1-Ei(v,c,"z","y",r,n),d[_+1]=1-Ei(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[_+0]=1-Ei(v,c,"x","z",r,t),d[_+1]=Ei(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[_+0]=1-Ei(v,c,"x","z",r,t),d[_+1]=1-Ei(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[_+0]=1-Ei(v,c,"x","y",r,t),d[_+1]=1-Ei(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[_+0]=Ei(v,c,"x","y",r,t),d[_+1]=1-Ei(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Je=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Rn(n);return s.colorSpace=de,s.anisotropy=8,s};function Zn({root:i,mat:t,wallHeight:e,room:n}){let s=new Map,r=[],o=(M,b)=>{let R=t(M,b);return s.has(R)||s.set(R,R.clone()),s.get(R)},a=(M,b={})=>{let R=new ue({map:M,emissiveMap:M,emissive:0,roughness:.95,...b});return r.push(R),R},l=new Ce;l.userData.tap=["room",n],i.add(l);let c=(M,b,R=0,C=0,P=0,B=l)=>{let z=new ze(M,b);return z.position.set(R,C,P),z.castShadow=z.receiveShadow=!0,B.add(z),z},u=([M,b,R,C],P,B,z,Q=0,$=l)=>c(Q?new es(R-M,B-P,C-b,4,Q):new De(R-M,B-P,C-b),z,(M+R)/2,(P+B)/2,(b+C)/2,$),h=(M,b,R,C,P,B,z,Q)=>c(new Oe(M,b,R,28),C,P,B+R/2,z,Q),f=(M,b,R,C,P)=>{let B=new nt(...M),z=new nt(...b),Q=c(new Oe(R,R,B.distanceTo(z),8),C,0,0,0,P);return Q.position.copy(B).add(z).multiplyScalar(.5),Q.quaternion.setFromUnitVectors(new nt(0,1,0),z.sub(B).normalize()),Q},d=(M,b,R,C,P,B,z,Q)=>{let $=new Ne(1,40,24),Z=$.attributes.position,V=W=>Math.sign(W)*Math.abs(W)**.45;for(let W=0;W<Z.count;W++){let Y=Z.getX(W),K=Z.getY(W),G=Z.getZ(W),U=Math.hypot(Y,G)||1,F=Math.max(Math.abs(Y),Math.abs(G))/U||1,at=Y/U*U**.6/F**.8,it=G/U*U**.6/F**.8;Z.setXYZ(W,at*M/2,V(K)*Math.abs(K)**.35*R/2,it*b/2),$.attributes.uv.setXY(W,at/2+.5,it/2+.5)}$.computeVertexNormals();let q=c($,C,P,B,z);return q.rotation.z=Q,q},p=([M,b,R,C],P,B,z,Q,$,Z)=>{let V=(Y,K,G)=>{let U=new Y,[F,at,it,gt]=[M+K,b+K,R-K,C-K];return U.moveTo(F+G,at),U.lineTo(it-G,at),U.quadraticCurveTo(it,at,it,at+G),U.lineTo(it,gt-G),U.quadraticCurveTo(it,gt,it-G,gt),U.lineTo(F+G,gt),U.quadraticCurveTo(F,gt,F,gt-G),U.lineTo(F,at+G),U.quadraticCurveTo(F,at,F+G,at),U},q=(Y,K,G)=>c(new Ve(Y,{depth:G-K,bevelEnabled:!1,curveSegments:10}).rotateX(Math.PI/2),Z,0,G,0);q(V(Pe,.4,$),P,z);let W=V(Pe,0,$);W.holes.push(V(Fn,Q,Math.max($-Q*.4,1))),q(W,P,B)},v=M=>{let b=o(12169896,{roughness:.7});for(let{n:R,at:C,span:[P,B],open:z,color:Q,tile:$,joint:Z=P}of M){let V=$||o(Q,{roughness:.95,side:Ee}),q=z?.[3]||0,W=R==="n"||R==="s",Y=R==="s"||R==="e"?1:-1,K=e-.2,G=[[P,0]];z&&!q&&G.push([z[0],0],[z[0],z[2]??Un],[z[1],z[2]??Un],[z[1],0]),G.push([B,0],[B,K],[P,K]);let U=O=>O.map(j=>new Ft(...j)),F=new Pe(U(G));q&&F.holes.push(new Fn(U([[z[0],q],[z[0],z[2]],[z[1],z[2]],[z[1],q]])));let at=new Si(F),{position:it,normal:gt,uv:pt}=at.attributes,_t=C+Y*.4;for(let O=0;O<it.count;O++){let j=it.getX(O),tt=it.getY(O);$&&pt.setXY(O,(j-Z)/$.userData.w,tt/$.userData.h),W?(it.setXYZ(O,j,tt,_t),gt.setXYZ(O,0,0,Y)):(it.setXYZ(O,_t,tt,j),gt.setXYZ(O,Y,0,0))}(R==="n"||R==="e")&&at.index.array.reverse();let rt=[W?1:0,C],ot=c(at,V);ot.castShadow=!1,ot.userData.wall=rt;let D=(O,j,tt,st,ct,It)=>{let[H,et]=[C,C+Y*tt].sort((bt,ht)=>bt-ht),L=u(W?[O,H,j,et]:[H,O,et,j],st,ct,It);L.castShadow=!1,L.userData.wall=rt};if(D(P,B,2.5,e-5,e-.3,o(15855596,{roughness:.45})),$)continue;let I=8;for(let[O,j]of z&&!q?[[P,z[0]-I],[z[1]+I,B]]:[[P,B]])j>O&&D(O,j,1.4,.3,6,b)}},m=(M,b,R,C)=>c(new Ve(new Pe(M.map(P=>new Ft(...P))),{depth:R-b,bevelEnabled:!1}).rotateX(Math.PI/2),C,0,R,0),g=(M,b,R,C,P,B,z,Q,$=1.5)=>{let Z=M==="s"||M==="e"?1:-1,V=M==="s"||M==="n",[q,W]=[b+Z*.5,b+Z*2].sort((G,U)=>G-U);u(V?[R-P/2,q,R+P/2,W]:[q,R-P/2,W,R+P/2],C-B/2,C+B/2,z);let Y=new We(P-2*$,B-2*$).rotateY({s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[M]),K=b+Z*2.1;c(Y,Q,V?R:K,C,V?K:R).castShadow=!1},_=(M,b)=>{let R=new Ce;return R.userData.wall=[M,b],l.add(R),R},w=({rod:[M,b],z:R,span:[C,P],bottom:B},z,Q,$,Z)=>{let V=_(1,z),q=z+Q*9,W=R-9,Y=(W-B)/3;f([M,R,q],[b,R,q],1.1,Z,V);for(let K of[M,b])c(new Ne(2.4,14,10),Z,K,R,q,V);for(let K=0;K<9;K++){let G=C+3+(P-C-6)*K/8;u([G-2.5,q-1.3,G+2.5,q+1.3],W-.5,R+1.3,$,0,V)}for(let K=0;K<3;K++)u([C,q-.6-K*.5,P,q+.6+K*.5],W-(K+1)*Y+.4,W-K*Y,$,0,V);u([C,q-2.6,P,q+2.6],B-3,B+4,$,1.2,V)},y=(M,b,R)=>{u([M-3,R-11,M+3,R+11],b,b+7.6,o(15855596,{roughness:.45}),1);let C=Je(128,40,P=>{P.fillStyle="#05070c",P.fillRect(0,0,128,40),P.fillStyle="#31b8ff",["111101101101111","010110010010111","000010000010000","111001111100111","111101111001111"].forEach((B,z)=>[...B].forEach((Q,$)=>Q==="1"&&P.fillRect(16+z*20+$%3*5,7+Math.floor($/3)*5,4,4))),P.fillStyle="#ff4a3d",P.fillRect(100,34,18,3)});c(new We(20,6).rotateY(Math.PI/2),new hn({map:C,toneMapped:!1}),M+3.1,b+3.8,R).castShadow=!1},A=(M,b,R,C,P=29)=>{for(let B=0;B<5;B++){let z=B*1.2566+.3,Q=M+Math.cos(z)*P,$=b+Math.sin(z)*P;f([M,12,b],[Q,7.5,$],1.8,R),c(new Ne(3,12,10),C,Q,3.4,$)}h(2.4,2.4,32,R,M,10,b)},E=()=>[...s.values(),...r],x;return{group:l,onWall:_,mat:o,textured:a,add:c,tub:p,box:u,cyl:h,rod:f,cushion:d,prism:m,picture:g,blind:w,pixelClock:y,starBase:A,paintWalls:v,materials:E,respond:(M,b,R=[])=>{x??=[...E().map(C=>[C,C.color.clone(),!0]),...R.map(C=>[C,C.color.clone(),!1])];for(let[C,P,B]of x)C.color.copy(P).multiplyScalar(M),B&&C.emissive.copy(P).multiply(b)}}}var wi=(i,t)=>{let e=new ee(0,0,0),n=new ee;for(let{on:s,rgb:r,power:o}of i)s&&e.add(n.setRGB(...r.map(a=>a/255),de).multiplyScalar(o*t));return e};function Hp({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let{onWall:r,mat:o,textured:a,add:l,box:c,cyl:u,rod:h,cushion:f,paintWalls:d,pixelClock:p,materials:v}=Zn({root:i,mat:t,wallHeight:e,room:"sypialnia"}),m=23,g=()=>(m=m*16807%2147483647)/2147483647,_=o(15855596,{roughness:.45}),w=o(4396863,{roughness:.12,metalness:.15}),y=o(12896203,{roughness:.3,metalness:.4}),A=o(1513242,{roughness:.35}),[E,x,S,M]=Yn.room;d(Yn.walls);{let{y:W,w:Y,len:K,head:G}=Yn.bed,U=W-Y/2,F=W+Y/2,at=S-G,it=at-K;c([it-4,U-4,at,U],12,36,_),c([it-4,F,at,F+4],12,36,_),c([it-4,U,it,F],12,36,_),c([it+6,U+6,at-6,F-6],.3,12,A),c([it,U,at,F],20,50,o(8358540,{roughness:1}),5),c([at,U+9,S-1,F-9],12,96,w);for(let st of[U-5,F-9])c([at-1,st,S-.5,st+14],.3,98,_);let gt=(st,ct,It,H)=>{st.fillStyle="#7d62a8";for(let et=0;et<6;et++)st.save(),st.translate(ct,It),st.rotate(et*Math.PI/3),st.beginPath(),st.ellipse(H*.6,0,H*.55,H*.22,0,0,7),st.fill(),st.restore()},pt=st=>Je(1024,640,(ct,It,H)=>{let et=0;for(let[L,bt,ht]of st){ct.fillStyle=bt,ct.fillRect(et*It,0,(L-et)*It+1,H);let Lt=(L-et)*It;if(ht)for(let Mt=0;Mt<ht;Mt++){let Bt=et*It+Lt*(.15+g()*.7),kt=H*(Mt+.2+g()*.6)/ht;ct.strokeStyle=ht>6?"rgba(70,52,92,.75)":"rgba(80,50,110,.6)",ct.lineWidth=2,ct.beginPath(),ct.moveTo(Bt,kt),ct.quadraticCurveTo(Bt+(g()-.5)*90,kt+60,et*It+Lt*(.2+g()*.6),Math.min(H,kt+130)),ct.stroke(),ht>6?gt(ct,Bt,kt,20+g()*9):(ct.fillStyle="#d9c9ea",ct.beginPath(),ct.ellipse(Bt,kt,9,4,g()*3,0,7),ct.fill())}et=L}ct.globalAlpha=.025;for(let L=0;L<40;L++)ct.fillStyle=g()<.5?"#000":"#fff",ct.beginPath(),ct.ellipse(g()*It,g()*H,30+g()*130,6+g()*16,g()*3,0,7),ct.fill();ct.globalAlpha=1}),_t="#33285c",rt="#a77fc0",I=a(pt([[.1,_t],[.32,rt,5],[.58,"#4c3a58"],[.86,"#e9e1da",9],[1,_t]])),O=at-38,j=it-3;for(let[st,ct]of[[U-7,W-.5],[W+.5,F+7]]){let It=O-j,H=ct-st,et=new es(It,26,H,6,7),L=et.attributes.position;for(let bt=0;bt<L.count;bt++){let ht=L.getX(bt)/It,Lt=L.getZ(bt)/H;et.attributes.uv.setXY(bt,.5-ht,.5-Lt)}l(et,I,(j+O)/2,48,(st+ct)/2)}let tt=a(Je(128,128,st=>{st.fillStyle=rt,st.fillRect(0,0,128,128),st.fillStyle=_t,st.fillRect(0,78,128,50)}));for(let st of[-1,1])f(46,74,16,tt,at-22,58,W+st*45,.35)}let b=(W,Y,K,G)=>{let U=o(4864562),F=o(11545186,{roughness:.7,side:Ee});u(2.6,2,12,o(14279910,{transparent:!0,opacity:.5,roughness:.1,depthWrite:!1}),W,Y,K).castShadow=!1;let at=[W,Y+2,K];for(let it=1;it<=7;it++){let gt=[W+Math.sin(it*.9)*3-it*.7,Y+2+G*it/7,K+Math.cos(it*1.3)*3];if(h(at,gt,.3,U),at=gt,it>2)for(let pt=0;pt<5;pt++){let _t=pt*1.257+it;l(new Ne(2,10,6).scale(1,.35,.7),F,gt[0]+Math.cos(_t)*2,gt[1],gt[2]+Math.sin(_t)*2).rotation.set(.4,-_t,.3)}}};for(let[W,Y]of Yn.stands){let{w:K,d:G,h:U}=Yn.stand,F=S-1-G,at=W-K/2,it=W+K/2;c([F+1.6,at,S-1,it],2,U-2,_),c([F-.5,at-.5,S-1,it+.5],U-2,U,_),c([F,at+.4,F+1.6,it-.4],U/2+.3,U-2.4,w),c([F,at+.4,F+1.6,it-.4],2.4,U/2-.3,_);for(let rt of[U*.73,U*.28])h([F-1.6,rt,W-8],[F-1.6,rt,W+8],.6,y);let gt=S-17,pt=W-Y*3;u(5,5.5,1.5,_,gt,U,pt),u(.7,.7,7,y,gt,U+1.5,pt),u(8,5.5,13,o(15327437,{roughness:.9}),gt,U+8,pt),b(S-9,U,W+Y*15,34);let _t=c([S-32,W+Y*8-6,S-30.6,W+Y*8+6],U,U+17,Y>0?o(15129796):o(3811874));if(_t.rotation.z=-.15,Y<0){let rt=S-27,ot=W+14;u(3.6,3.6,.6,A,rt,U,ot),l(new an(3.9,.3,8,40).rotateX(Math.PI/2),o(6253170,{roughness:.3}),rt,U+1,ot),l(new Ne(5,28,18).scale(1,.9,1),o(3422011,{roughness:1}),rt,U+4.9,ot)}}{let{y0:W,y1:Y,d:K,h:G}=Yn.chest,U=E+1.5,F=U+K,at=Y-W,it=at*.33;c([U,W,F-1.8,Y],2,G-2,_),c([U,W-.6,F+.6,Y+.6],G-2,G,_);for(let[D,I]of[[W,W+it],[Y-it,Y]]){c([F-1.8,D+.3,F,I-.3],2.4,G-2.4,_);let O=(D+I)/2;h([F+1.8,G-13,O-9],[F+1.8,G-13,O+9],.7,y)}let gt=(G-4.8)/4;for(let D=0;D<4;D++){c([F-1.8,W+it+.3,F,Y-it-.3],2.4+D*gt+.3,2.4+(D+1)*gt-.3,w);let I=2.4+(D+.72)*gt,O=(W+Y)/2;h([F+1.8,I,O-10],[F+1.8,I,O+10],.7,y)}let pt=(W+Y)/2,_t=U+14,{w:rt,h:ot}=Yn.tv;c([_t-2,pt-rt/2,_t+1.6,pt+rt/2],G+7,G+7+ot,A),c([_t+1.6,pt-rt/2+1,_t+1.8,pt+rt/2-1],G+8.5,G+6+ot,o(723984,{roughness:.12}));for(let D of[-1,1])h([_t,G+7,pt+D*12],[_t+15,G+.8,pt+D*30],.8,y),h([_t,G+7,pt+D*12],[_t-9,G+.8,pt+D*26],.8,y);c([F-25,pt-24,F-2,pt+24],G,G+.4,o(2828846,{roughness:1})),p(F-11,G+.4,pt)}{let W=Je(256,512,(Y,K,G)=>{Y.fillStyle="#6d4660",Y.fillRect(0,0,K,G);for(let U=0;U<9e3;U++)Y.fillStyle=["rgba(150,108,134,.5)","rgba(62,34,54,.5)","rgba(112,72,98,.6)"][U%3],Y.fillRect(g()*K,g()*G,2,3)});c(Yn.rug,.4,2.2,a(W,{roughness:1}),.8)}{let{rod:[W,Y],z:K,panels:G}=Yn.curtains,U=r(1,x),F=x+11,at=o(15328993,{roughness:1,side:Ee});h([W,K,F],[Y,K,F],1.2,y,U);for(let it of[W,Y])l(new Ne(2.2,16,12),y,it,K,F,U);for(let[it,gt]of G){let pt=Math.round((gt-it)/11),_t=new We(gt-it,K+2,pt*10,1),rt=_t.attributes.position;for(let ot=0;ot<rt.count;ot++)rt.setZ(ot,Math.sin((rt.getX(ot)/(gt-it)+.5)*pt*Math.PI*2)*(rt.getY(ot)>0?3.6:4.8));_t.computeVertexNormals(),l(_t,at,(it+gt)/2,(K+4)/2+1,F,U)}}{let{x:W,z:Y,w:K,h:G}=Yn.picture,U=a(Je(128,176,F=>{F.fillStyle="#e6dcd0",F.fillRect(0,0,128,176),F.fillStyle="rgba(120,80,104,.8)";for(let[at,it,gt]of[[60,60,9],[34,104,12],[98,96,9],[84,136,12]])F.beginPath(),F.ellipse(at,it,gt,gt*.55,.3,0,7),F.fill()}));c([W-K/2,M-2,W+K/2,M-.5],Y-G/2,Y+G/2,o(11041605,{roughness:.4})),l(new We(K-3,G-3).rotateY(Math.PI),U,W,Y,M-2.1).castShadow=!1;for(let[F,at]of Yn.switches)c([F,M-1.6,at,M-.4],101,109,_)}let{x:R,y:C,canopy:P,pendants:B}=Yn.chandelier,z=new ue({color:10984075,roughness:.5,transparent:!0,opacity:.35,depthWrite:!1}),Q=[l(new Oe(P,P,3,48),z,R,e-3,C),l(new an(P,.7,8,64).rotateX(Math.PI/2),o(10984075),R,e-3,C)];for(let W of Q)W.castShadow=!1,W.raycast=()=>{};let $=(()=>{let W=[[-11,5.5],[-5,8],[2,8],[8,6],[11,3.5]],Y=7,K=(U,F)=>{let at=(F+U%2/2)/Y*Math.PI*2;return new nt(Math.cos(at)*W[U][1],W[U][0],Math.sin(at)*W[U][1])},G=[];for(let U=0;U<W.length;U++)for(let F=0;F<Y;F++)G.push([K(U,F),K(U,F+1)]),U+1<W.length&&G.push([K(U,F),K(U+1,F)],[K(U,F),K(U+1,U%2?F+1:F-1)]);return G})(),Z={},V=new hn({colorWrite:!1,depthWrite:!1});for(let[W,Y]of[["sypialnia_2",Yn.chandelier.power2],["sypialnia_1",Yn.chandelier.power1]]){let K=new Ce;K.userData.tap=["lamp",W],i.add(K);let G=new ue({color:14203274,roughness:.4,emissive:0}),U=new ue({color:15921128,roughness:.4,emissive:0}),F=B[W];for(let[it,gt,pt]of F){let _t=R+it,rt=C+gt,ot=e-pt;h([_t,e-4,rt],[_t,ot+11,rt],.25,o(13617858),K).castShadow=!1;let D=new Ni(new Oe(.38,.38,1,5),G,$.length),I=new An;$.forEach(([O,j],tt)=>{I.position.copy(O).add(j).multiplyScalar(.5),I.scale.set(1,O.distanceTo(j),1),I.quaternion.setFromUnitVectors(new nt(0,1,0),j.clone().sub(O).normalize()),I.updateMatrix(),D.setMatrixAt(tt,I.matrix)}),D.position.set(_t,ot,rt),K.add(D),l(new Ne(12,12,8),V,_t,ot,rt,K).castShadow=!1,l(new Ne(4.2,20,14),U,_t,ot,rt,K).castShadow=!1}let at=it=>F.reduce((gt,pt)=>gt+pt[it],0)/F.length;Z[W]={bulb:On(i,R+at(0),e-at(2),C+at(1)),cage:G,glow:U,power:Y,on:!1}}let q=uh(()=>[...v(),s]);return{refreshShadows(){for(let W of Object.values(Z))W.bulb.refresh()},setLamp(W,Y,K,G=1){let U=Z[W];U.on=Y,U.bulb.set(Y,K,U.power*(.3+.7*G)),U.glow.emissive.setRGB(...K.map(at=>at/255),de),U.cage.emissive.copy(U.glow.emissive),U.glow.emissiveIntensity=Y?1:0,U.cage.emissiveIntensity=Y?.35:0;let F=Object.values(Z).reduce((at,it)=>at+(it.on?it.power:0),0);q(F?n.eye("sypialnia",F*Yn.chandelier.adapt):1)}}}var Gp=["sypialnia_2","sypialnia_1"];function ns(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Be;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Vp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let p=Vp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Vp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?ti:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new ri(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<e;p++){let v=u.getComponent(f,p);a.setComponent(f+h,p,v)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var Hv=new Float64Array(1),UE=new Int32Array(Hv.buffer);function Wp({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=41,o=()=>(r=r*16807%2147483647)/2147483647,{group:a,mat:l,textured:c,add:u,box:h,cyl:f,rod:d,cushion:p,picture:v,blind:m,starBase:g,paintWalls:_,respond:w}=Zn({root:i,mat:t,wallHeight:e,room:"pokoj_pn"}),[y,A,E,x]=Xe.room,S=l(15724011,{roughness:.5}),M=l(14924206,{roughness:.6}),b=l(1776672,{roughness:.55}),R=l(12172223,{roughness:.3,metalness:.4}),C=l(13608563,{roughness:.6});_(Xe.walls);{let[rt,ot,D,I]=Xe.sofa,O=c(Je(64,128,(st,ct,It)=>{for(let H=0;H<It;H++){let et=Math.abs(Math.sin(H/It*Math.PI*4))**.6;st.fillStyle=`rgb(${34+44*et},${40+48*et},${52+54*et})`,st.fillRect(0,H,ct,1)}st.globalAlpha=.1;for(let H=0;H<40;H++)st.fillStyle=o()<.5?"#000":"#cfd6e6",st.fillRect(o()*ct,o()*It,12,5)}),{roughness:1});O.map.wrapS=O.map.wrapT=Tn;let j=st=>{let{position:ct,uv:It}=st.geometry.attributes;for(let H=0;H<ct.count;H++)It.setXY(H,ct.getZ(H)/60,(ct.getX(H)-ct.getY(H))/13);return st};j(h([rt+2,ot,D,I],2,42,O,4)),j(h([rt+2,ot+5,rt+17,I-5],40,74,O,5));let tt=(ot+I)/2;for(let st of[-1,1])j(p(50,82,20,O,rt+27,63,tt+st*42,-1.2)),j(u(new tr(11,52,8,20).rotateZ(Math.PI/2),O,rt+52,52,tt+st*((I-ot)/2-12)))}{let{rect:[rt,ot,D,I],h:O}=Xe.desk;h([rt,ot,D,I],O-2.5,O,b,1);for(let ht of[rt+20,D-20])h([ht-3.5,ot+2,ht+3.5,I-2],.4,3.5,b),h([ht-4,ot+25,ht+4,ot+33],3,O-2,b);let j=rt+23,tt=ot+28,st=17,ct=[];f(st+3,st+4,1.5,S,j,O,tt),f(st,st-1,10,S,j,O+1.5,tt);for(let ht=0;ht<14;ht++){let Lt=ht/14*Math.PI*2,Mt=(Bt,kt)=>new nt(Math.cos(Lt)*Bt,kt,Math.sin(Lt)*Bt);ct.push(new Xn(new gi([Mt(st-1,11),Mt(st-1,28),Mt(st-1,44),Mt(st*.8,53),Mt(st*.4,58),Mt(1,60)]),14,.22,4))}for(let ht=14;ht<46;ht+=4)ct.push(new an(st-1,.18,4,32).rotateX(Math.PI/2).translate(0,ht,0));u(ns(ct.map(ht=>ht.toNonIndexed())),S,j,O,tt),f(4,5,3,S,j,O+59,tt),d([j-st+1,O+24,tt],[j+st-1,O+24,tt],.7,C);let It=D-38,H=ot+22;f(7,7.5,1.5,S,It,O,H),d([It,O+1,H],[It,O+32,H],1,S),h([It-20,H-2.5,It+2,H+2.5],O+31,O+33,S,.8);let et=ht=>l(ht,{transparent:!0,opacity:.85,roughness:.25});[15186123,15116740,10476754].forEach((ht,Lt)=>h([D-25,ot+4,D-4,ot+32],O+Lt*9,O+Lt*9+8.4,et(ht),1));let L=93,bt=A-1;h([691,bt-5,701,bt+5],L,L+14,l(16053490,{transparent:!0,opacity:.8})),u(new ds(8,7,4).rotateY(Math.PI/4),S,696,L+17.5,bt),f(.8,.8,8,C,724,L,bt);for(let ht=0;ht<4;ht++)h([715+ht*2,bt-.8,733-ht*2,bt+.8],L+7+ht*6,L+13+ht*6,S);h([752,bt-6,772,bt+6],L,L+16,l(14258096)),[8367690,14205258,13194828,15328474].forEach((ht,Lt)=>h([754+Lt*4,bt-4,757+Lt*4,bt+4],L+1,L+24-Lt*2,l(ht)))}{let{x:rt,y:ot}=Xe.chair;g(rt,ot,S,S),h([rt-22,ot-22,rt+22,ot+20],42,49,l(14258069,{roughness:.9}),3);let D=h([rt-20,ot+20,rt+20,ot+24],56,96,S,1.9);D.rotation.x=.12,h([rt-3,ot+14,rt+3,ot+24],42,60,S);for(let I of[-1,1])d([rt+I*21,45,ot],[rt+I*26,64,ot],1,S),h([rt+I*26-2.5,ot-12,rt+I*26+2.5,ot+10],64,66.5,S,1);u(new Oe(14,11,34,28,1,!0),l(2237223,{side:Ee}),Xe.desk.rect[2]-42,17.5,Xe.desk.rect[1]+22)}let P=(rt,ot,D)=>{d([rt,ot,D],[rt-3,ot,D],.8,M),u(new Ne(2,14,10).scale(.6,1,1),S,rt-3.4,ot,D)},B=([rt,ot,D,I],O)=>{h([rt-1.5,ot-1,D,I+1],O-2.5,O,M);for(let j of[ot,I-4])for(let tt of[rt,D-5])h([tt,j,tt+5,j+4],.3,O-2.5,S)},z=l(9276298),Q=(rt,ot,D,I,O)=>{h([rt+.5,ot,rt+1.5,D],I,O,z),h([rt,ot+.4,rt+1.4,D-.4],I+.4,O-.4,S)};{let rt=Xe.wardrobe.rect,ot=Xe.wardrobe.h,[D,I,O,j]=rt,tt=(I+j)/2;B(rt,ot),h([D+1.5,I+1,O,j-1],9,ot-2.5,S),Q(D+.3,I+4,tt,35,ot-6),Q(D+.3,tt,j-4,35,ot-6),Q(D+.3,I+4,j-4,12,32),h([D,I+4,D+1.5,j-4],32,34,M);for(let st of[-1,1])P(D,98,tt+st*6),P(D,22,tt+st*26)}{let rt=Xe.chest.rect,ot=Xe.chest.h,[D,I,O,j]=rt,tt=(I+j)/2;B(rt,ot),h([D+1.5,I+1,O,j-1],9,ot-2.5,S);for(let[et,L]of[[I+4,tt],[tt,j-4]])for(let[bt,ht]of[[31,55],[55,ot-4]])Q(D+.3,et,L,bt,ht),P(D,(bt+ht)/2,(et+L)/2);Q(D+.3,I+4,j-4,11,28),h([D,I+4,D+1.5,j-4],28,30,M);for(let et of[-1,1])P(D,19,tt+et*28);let st=104,ct=new Pe;ct.moveTo(-st/2,0),ct.lineTo(st/2,0),ct.lineTo(st/2,62),ct.bezierCurveTo(st/2-14,74,34,62,24,72),ct.bezierCurveTo(12,84,-12,84,-24,72),ct.bezierCurveTo(-34,62,-st/2+14,74,-st/2,62),u(new Ve(ct,{depth:1.8,bevelEnabled:!1,curveSegments:20}).rotateY(-Math.PI/2),S,O-3,ot,tt).userData.keep=!0;let It=new Ui(1,48).scale(17,23,1).rotateY(-Math.PI/2);u(It,l(11450818,{roughness:.08,metalness:.35}),O-5,ot+40,tt);let H=[15316899,15785082,12034012,9422746,15986664,14252175];for(let et of[-1,1]){h([O-18,tt+et*(st/2)-.8,O-4,tt+et*(st/2)+.8],ot,ot+60,S);for(let L of[16,34,50]){u(new Oe(13,13,1.4,20,1,!1,et>0?Math.PI:-Math.PI/2,Math.PI/2),S,O-5,ot+L,tt+et*(st/2-1));for(let bt=0;bt<2;bt++){let ht=7+o()*5;f(1.5,1.6,ht,l(H[Math.floor(o()*6)],{roughness:.4}),O-8-bt*3,ot+L+.7,tt+et*(st/2-4-bt*3))}}}for(let[et,L]of[[-34,15255245],[4,2763310],[30,15044533]])h([O-28,tt+et-8,O-16,tt+et+8],ot,ot+7,l(L),1)}{let rt=Xe.shelf.rect,ot=Xe.shelf.h,[D,I,O,j]=rt;B(rt,ot),h([O-1.5,I,O,j],9,ot-2,S);for(let st of[I,j-1.8])h([D,st,O,st+1.8],6,ot-2,S);for(let st of[30,62,84,106])h([D+1,I,O,j],st-2,st,S);Q(D+.3,I+4,j-4,10,27);for(let st of[-1,1])P(D,18,(I+j)/2+st*20);h([D+5,I+5,O-4,I+36],30,52,l(2068374),2),h([D+5,I+40,O-4,j-5],30,52,l(9083445),2);for(let st=0;st<13;st++){let ct=12+o()*7;h([O-22,I+6+st*3.4,O-4,I+9+st*3.4],62,62+ct,l([6000442,13589068,4157360,15058250,14253992][st%5]))}[[84,15380934,12],[84,15786692,40],[106,15770938,10],[106,6268632,38],[106,13208122,56]].forEach(([st,ct,It])=>h([O-28,I+It,O-6,I+It+15],st,st+12,l(ct),1.5));let tt=new Ce;tt.position.set(D+20,ot,(I+j)/2),tt.rotation.y=-.3,a.add(tt),h([-1.5,-36,1.5,36],4,47,b,1,tt),h([-7,-12,7,12],0,1,b,0,tt),h([-1,-3,1,3],1,5,b,0,tt),h([-1.8,-34.5,-1.5,34.5],6,45.5,l(723984,{roughness:.12}),0,tt)}{let{rect:[rt,ot,D,I],h:O}=Xe.trolley;for(let j of[rt,D-2])for(let tt of[ot,I-2])h([j,tt,j+2,tt+2],.3,O,C);for(let j of[10,38,66]){h([rt+1,ot+1,D-1,I-1],j,j+1.5,S);for(let tt of[ot+1,I-2.4])h([rt+1,tt,D-1,tt+1.4],j,j+10,S);for(let tt of[rt+1,D-2.4])h([tt,ot+1,tt+1.4,I-1],j,j+10,S)}h([rt+6,ot+5,D-6,I-6],11.5,26,l(14197705),1),h([rt+6,ot+5,D-6,I-6],39.5,52,l(14276826),1),[[15311807,9,9],[10121144,20,12],[15326411,13,22]].forEach(([j,tt,st])=>u(new Ne(6,18,14),l(j,{roughness:1}),rt+tt,74,ot+st))}{let rt=c(Je(256,420,(H,et,L)=>{H.fillStyle="#a2a4a6",H.fillRect(0,0,et,L);for(let bt=0;bt<700;bt++)H.fillStyle=bt%2?"rgba(200,202,204,.13)":"rgba(112,115,119,.12)",H.beginPath(),H.ellipse(o()*et,o()*L,6+o()*14,3+o()*6,o()*3,0,7),H.fill()}),{roughness:1});h(Xe.rug,.4,3,rt,1.2);let{x:ot,ys:D,a:I,h:O}=Xe.tables,j=I/2,tt=c(Je(256,256,H=>{H.fillStyle="#d9c3a4",H.fillRect(0,0,256,256),H.strokeStyle="rgba(140,110,78,.4)",H.lineWidth=1.6;for(let et=5;et<128;et+=6)H.beginPath(),H.arc(128,128,et,0,7),H.stroke()}));D.forEach((H,et)=>{h([ot-j,H-j,ot+j,H+j],O-1.8,O,b),h([ot-j,H-j,ot+j,H+j],3,4.8,b);for(let bt of[-1,1])h([ot-j,H+bt*(j-.9)-.9,ot+j,H+bt*(j-.9)+.9],3,O,b);let L=et?H+j:H-j;for(let bt=0;bt<9;bt++)h([ot-j+1+bt*5,L-.7,ot-j+4+bt*5,L+.7],3.5,O-2,C);f(20,20,.7,tt,ot,O,H)});let st=D[0]-2,ct=[10230847,13187688,11740238];f(3.4,2.8,15,l(14674670,{transparent:!0,opacity:.45,roughness:.1,depthWrite:!1}),ot,O+.7,st).castShadow=!1;for(let H=0;H<7;H++){let et=H?6:0,L=H*1.047,bt=ot+Math.cos(L)*et,ht=st+Math.sin(L)*et,Lt=O+(H?24:27);d([ot,O+3,st],[bt,Lt,ht],.3,l(5143109)),u(new nr(4,1),l(ct[H%3],{roughness:.9,flatShading:!0}),bt,Lt,ht)}let It=c(Je(64,64,H=>{H.fillStyle="#f0ead9",H.fillRect(0,0,64,64);for(let et=0;et<26;et++){H.fillStyle=["#2f62b5","#c23a3a","#2f9c77"][et%3];let L=et*2.4,bt=6+et;H.fillRect(29+Math.cos(L)*bt,29+Math.sin(L)*bt,6,6)}}));f(5.5,5.5,1.4,It,ot,O+.7,D[1])}{let rt=c(Je(512,128,(ct,It,H)=>{ct.fillStyle="#efe6e6",ct.fillRect(0,0,It,H);for(let et=0;et<15;et++){let L=18+et*34,bt=26+et%3*36;if(ct.fillStyle=["#eba9b8","#cfe3dc","#f0d9b5"][et%3],et%3){ct.beginPath();for(let ht=0;ht<10;ht++){let Lt=ht*Math.PI/5,Mt=ht%2?4:9;ct.lineTo(L+Math.sin(Lt)*Mt,bt-Math.cos(Lt)*Mt)}ct.fill()}else ct.beginPath(),ct.moveTo(L,bt-12),ct.quadraticCurveTo(L+4,bt+2,L+15,bt+10),ct.lineTo(L-15,bt+10),ct.quadraticCurveTo(L-4,bt+2,L,bt-12),ct.fill()}}));m(Xe.blind,A,1,rt,R);let{y:ot,z:D,r:I}=Xe.clock,O=l(13214285,{roughness:.3,metalness:.5}),j=c(Je(256,256,ct=>{for(let It=0;It<16;It++)ct.fillStyle=It%2?"#e3bcc0":"#f4efee",ct.fillRect(It*16,0,16,256);ct.fillStyle="#a8843a",ct.font="600 26px system-ui, sans-serif",ct.textAlign="center",ct.textBaseline="middle";for(let It=1;It<=12;It++)ct.fillText(It,128+Math.sin(It*Math.PI/6)*100,128-Math.cos(It*Math.PI/6)*100)}));u(new Ui(I-.6,48).rotateY(Math.PI/2),j,y+2.4,D,ot).castShadow=!1,u(new Oe(I,I,1.8,48).rotateZ(Math.PI/2),O,y+1.4,D,ot),u(new an(I,.9,10,56).rotateY(Math.PI/2),O,y+2.4,D,ot);for(let[ct,It]of[[4.35,8],[2.1,12.5]])d([y+3,D,ot],[y+3,D+Math.cos(ct)*It,ot-Math.sin(ct)*It],.35,O);let tt=Xe.poster,st=c(Je(192,264,(ct,It,H)=>{ct.fillStyle="#efe3df",ct.fillRect(0,0,It,H),ct.fillStyle="#8d8763",ct.fillRect(16,18,It-32,H-36),ct.fillStyle="#241f1c";for(let et=0;et<150;et++)ct.beginPath(),ct.ellipse(22+o()*(It-44),24+o()*(H-48),4+o()*4,3+o()*3,o()*3,0,7),ct.fill();ct.fillStyle="#e6b6cf",ct.font="700 27px system-ui, sans-serif",ct.textAlign="center",["MORE","AMOUR","AND","BISOUS","PLEASE"].forEach((et,L)=>ct.fillText(et,It/2,68+L*38))}));v("w",E,tt.y,tt.z,tt.w,tt.h,l(14857908,{roughness:.6}),st,2.5);for(let[ct,It]of Xe.switches)h([ct,x-1.6,It,x-.4],101,109,S)}let $=new Ce;$.userData.tap=["lamp","panele_pn"],i.add($);let Z=new ue({color:15329510,roughness:.5,emissive:0});for(let[rt,ot]of Xe.tiles.cells){let{x:D,z:I,a:O}=Xe.tiles;h([D+rt*O+.15,x-2.4,D+(rt+1)*O-.15,x-.5],I+ot*O+.15,I+(ot+1)*O-.15,Z,.4,$).castShadow=!1}h([Xe.tiles.x+1,x-2.4,Xe.tiles.x+7,x-.5],Xe.tiles.z-4,Xe.tiles.z,S);let{x:V,y:q,r:W,top:Y,bottom:K}=Xe.lamp,G=new Ce,U=l(15132650,{roughness:.5,side:Ee,flatShading:!0}),F=l(11777209,{roughness:.5,side:Ee,flatShading:!0});{i.add(G),G.userData.tap=["room","pokoj_pn"];let rt=14,ot=4,D=(j,tt)=>{let st=(j+tt%2/2)/rt*Math.PI*2;return[Math.cos(st)*W,K+(Y-K)*tt/ot,Math.sin(st)*W]},I=[],O=[];for(let j=0;j<ot;j++)for(let tt=0;tt<rt;tt++){let st=j%2;I.push(...D(tt,j),...D(tt+st,j+1),...D(tt+1,j)),O.push(...D(tt,j+1),...D(tt+1,j+1),...D(tt+1-st,j))}for(let[j,tt]of[[I,U],[O,F]]){let st=new Be;st.setAttribute("position",new fe(j,3)),st.computeVertexNormals(),u(st,tt,V,0,q,G)}f(4,4,7,S,V,e-7.5,q,G).castShadow=!1,d([V,Y-12,q],[V,e-5,q],.4,S,G).castShadow=!1}let at=new ue({color:16052974,roughness:.4,emissive:0}),it=K+13;u(new Ne(4.5,20,14),at,V,it,q,G).castShadow=!1;let gt={bulb:On(i,V,it,q),on:!1,rgb:[255,255,255],power:0},pt={bulb:On(i,Xe.tiles.x+28,Xe.tiles.z+22,x-16),on:!1,rgb:[255,255,255],power:0},_t=(rt,ot,D,I,O,j)=>{Object.assign(rt,{on:I,rgb:O,power:D*(.3+.7*j)}),rt.bulb.set(I,O,rt.power),ot.emissive.setRGB(...O.map(st=>st/255),de),ot.emissiveIntensity=I?.4+.6*j:0;let tt=[gt,pt].reduce((st,ct)=>st+(ct.on?ct.power:0),0);w(tt?n.eye("pokoj_pn",tt*Xe.lamp.adapt):1,wi([gt,pt],.006),[s])};return{refreshShadows(){gt.bulb.refresh(),pt.bulb.refresh()},setCeiling(rt,ot,D=1){_t(gt,at,Xe.lamp.power,rt,ot,D)},setTiles(rt,ot,D=1){_t(pt,Z,Xe.tiles.power,rt,ot,D)}}}function Xp({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=77,o=()=>(r=r*16807%2147483647)/2147483647,{group:a,mat:l,textured:c,add:u,box:h,cyl:f,rod:d,prism:p,picture:v,blind:m,pixelClock:g,starBase:_,paintWalls:w,respond:y}=Zn({root:i,mat:t,wallHeight:e,room:"pokoj_pd"}),[A,E,x,S]=je.room,M=l(15526630,{roughness:.5}),b=l(5592410,{roughness:.6}),R=l(3618362,{roughness:.6}),C=l(1579292,{roughness:.5}),P=l(11117723,{roughness:.35,metalness:.4}),B=l(13181995,{roughness:.8}),z=l(2377375,{roughness:.8});w(je.walls);let Q={},$=new Qn(new Uint8Array([214,212,207,255]),1,1);$.colorSpace=de,$.needsUpdate=!0;let Z=(D,I)=>(Q[D]={material:c($,I)}).material,V=A+.8,q=V+je.depth;for(let[D,[I,O]]of je.shelves.entries()){let j=je.corner.h,tt=(I+O)/2;h([V,I,V+1.5,O],2,j-2,R);for(let ct of[I,O-1.8])h([V,ct,q-1.5,ct+1.8],.3,j-2,b);h([V,I-.4,q+.8,O+.4],j-2.5,j,b);let st=[42,78,122,155];for(let ct of st)h([V,I+1,q-2,O-1],ct-2,ct,b);h([q-2,I+.4,q,O-.4],2,40,M),h([q,tt-15,q+2.4,tt+15],30,36,R),st.forEach((ct,It)=>{let H=I+5;for(;H<O-8;){let et=D?2+o()*2:5+o()*7,L=D?16+o()*8:5+o()*13;h([V+6,H,V+(D?20:17+o()*9),H+et],ct,ct+L,l((D?[2303534,13059901,15328474,3112847,14197306,3495055]:[7303799,5016133,9067062,3895216,14251823,12172480])[Math.floor(o()*6)])),H+=et+(D?.3:2+o()*6),D&&o()<.07*(It+1)&&(H+=9)}})}let W=(D,I,O,j,tt,st,ct)=>{let It=(I+O)/2,H=(tt-j)/st;for(let[et,L]of[[I,It],[It,O]])for(let bt=0;bt<st;bt++)h([et+.3,ct,L-.3,ct+1.8],j+bt*H+.35,j+(bt+1)*H-.35,M,0,D)},Y=(D,I,O)=>{let j=new Ce;return j.position.set(D,0,I),j.rotation.y=O,a.add(j),j};{let{y0:D,y1:I,h:O}=je.chest,j=(D+I)/2,tt=(I-D)/2;h([V,D,q-2,I],.3,O-2.5,R),h([V,D,q+.8,I],O-2.5,O,b);let st=Y(q-2,j,Math.PI/2);W(st,-tt,tt,2,O-3,3,0);for(let H of[-1,1])h([H*4-3.4,1.8,H*4+3.4,4],61,93,R,0,st);let ct=V+14,It=je.tv;h([ct-2,j-It.w/2,ct+1.6,j+It.w/2],O+5,O+5+It.h,C,1),h([ct-9,j-22,ct+11,j+22],O,O+1.2,C),h([ct-1.5,j-5,ct+1,j+5],O+1,O+6,C),h([ct+1.6,j-It.w/2+3,ct+1.8,j+It.w/2-3],O+9,O+2+It.h,l(723984,{roughness:.1})),g(q-9,O,j+2)}{let{x:D,y:I,d:O,h:j}=je.corner,tt=A+.8,st=E+.8,ct=tt+O,It=[[tt,st],[D,st],[D,st+O],[ct,I],[tt,I]];p(It,.3,j-2.5,R),p(It.map(([Bt,kt])=>[Bt+(Bt>tt?.8:0),kt]),j-2.5,j,b);let H=ct,et=I,L=D,bt=st+O,ht=Math.hypot(L-H,bt-et),Lt=Y((H+L)/2,(et+bt)/2,Math.atan2(et-bt,L-H));W(Lt,-ht/2+.6,ht/2-.6,2,j-3,5,0);for(let Bt of[-1,1])h([Bt*4-3.4,1.8,Bt*4+3.4,4],62,93,R,0,Lt);let Mt=(Bt,kt,Xt,k,T,ut)=>{let Ot=new We(kt,T-k,24,1),zt=Ot.attributes.position;for(let Gt=0;Gt<zt.count;Gt++)zt.setZ(Gt,ut(zt.getX(Gt)+Xt));Ot.computeVertexNormals();let Vt=u(Ot,Z(Bt,{alphaTest:.5,roughness:.9}),Xt,(k+T)/2,0,Lt);Vt.castShadow=!1,Vt.visible=!1,Q[Bt].mesh=Vt};Mt("szalik",26,-ht/2+21.5,104,194,()=>2.4),Mt("koszulka",68,20,90,194,Bt=>2.6+3*Math.max(0,Math.cos((Bt-18)/30*Math.PI/2)))}{let{rect:[D,I,O,j],h:tt}=je.desk;h([D,I,O,j],tt-2.5,tt,C,1);for(let Mt of[D+14,O-14])h([Mt-3.5,I+2,Mt+3.5,j-2],.4,3.5,C),h([Mt-4,I+22,Mt+4,I+30],3,tt-2,C);let st=D+76;h([st-31,I+14,st+31,I+17],tt+5,tt+38,C,.8),h([st-30,I+17,st+30,I+17.3],tt+6.5,tt+37,l(789777,{roughness:.12})),h([st-12,I+6,st+12,I+24],tt,tt+1,R),h([st-2.5,I+12,st+2.5,I+15],tt+1,tt+12,R);let ct=l(4869460,{roughness:.4,metalness:.25}),It=D+25,H=I+15,et=tt+2.4,L=(Mt,Bt=.75)=>new hn({color:new ee().setHSL(Mt*.83,.9,.5).multiplyScalar(Bt)});h([It-15,H+1,It+15,H+23],tt,et,C,.8),h([It-17.7,H,It+17.7,H+25.9],et,et+2.2,ct,.7);for(let Mt=0;Mt<15;Mt++){let Bt=It-16+Mt*2.15,kt=L(Mt/14);h([Bt,H+6.2,Bt+2.1,H+16.6],et+2.2,et+2.35,kt).castShadow=!1;for(let Xt=0;Xt<5;Xt++)h([Bt+.25,H+6.4+Xt*2.05,Bt+1.85,H+8+Xt*2.05],et+2.35,et+2.7,C);h([It-17+Mt*2.27,H+25.7,It-14.8+Mt*2.27,H+26.2],et+.3,et+1,L(Mt/14,1)).castShadow=!1}h([It-6,H+17.8,It+5,H+24.4],et+2.2,et+2.35,l(3685185,{roughness:.3}));let bt=new Ce;bt.position.set(It,et+2,H+2.4),bt.rotation.x=-.32,a.add(bt);for(let[Mt,Bt,kt,Xt,k]of[[35.4,23,.8,0,ct],[34.6,20.6,.2,.45,l(1316895,{roughness:.12})]])u(new De(Mt,Bt,kt),k,0,12,Xt,bt);h([st-25,I+30,st+18,I+44],tt,tt+2.4,l(2368810),.8);for(let Mt=0;Mt<4;Mt++)for(let Bt=0;Bt<14;Bt++)h([st-24+Bt*2.95,I+31+Mt*3.1,st-21.6+Bt*2.95,I+33.5+Mt*3.1],tt+2.4,tt+3,R);h([O-28,I+27,O-1,I+57],tt,tt+.4,B,0),h([O-27.2,I+27.8,O-1.8,I+56.2],tt+.1,tt+.6,l(2302246,{roughness:1})),u(new Ne(1,16,10).scale(3,1.8,5),R,O-14,tt+1.6,I+41);let ht=D+6,Lt=I+8;d([ht,tt,Lt],[ht,tt+52,Lt],1,C),d([ht,tt+52,Lt],[ht+6,tt+78,Lt+12],1,C),d([ht+6,tt+78,Lt+12],[ht+20,tt+74,Lt+34],1.4,C)}{let{x:D,y:I}=je.chair,O=l(1908001,{roughness:.4});_(D,I,C,R,32),h([D-26,I-26,D+26,I+22],42,52,O,4);for(let tt of[-1,1])h([D+tt*31-3.5,I-14,D+tt*31+3.5,I+12],64,67,C,1.2),d([D+tt*26,47,I],[D+tt*31,64,I],1.6,C);let j=tt=>new Pe([[-18,0],[18,0],[25,26],[25,46],[16,58],[15,78],[9,84],[-9,84],[-15,78],[-16,58],[-25,46],[-25,26]].map(([st,ct])=>new Ft(st*tt,42+(ct-42)*tt)));for(let[tt,st,ct,It]of[[1,5,M,1.5],[.955,8,O,0]]){let H=u(new Ve(j(tt),{depth:st,bevelEnabled:!1}),ct,D,48,I+19+It);H.rotation.x=.16}}{let{xs:D,z:I,w:O,h:j}=je.posters;D.forEach((tt,st)=>v("s",E,tt,I,O,j,M,Z(`plakat_${st+1}`,{roughness:.6}),.2));for(let[tt,st]of je.switches)h([tt,E+.4,st,E+1.6],110,118,M)}{let[D,I,O,j]=je.sofa,tt=l(10397101,{roughness:1}),st=7;for(let[It,H]of[[I,I+st],[j-st,j]])h([D,It,O-8,H],1,60,tt,3);h([D+5,I+st,O-4,j-st],3,43,tt,3);let ct=(j-I-2*st)/3;for(let It=0;It<3;It++)for(let[H,et,L]of[[43,60,0],[59,77,3]])h([O-24+L,I+st+It*ct,O-5,I+st+(It+1)*ct],H,et,tt,4);h([O-7,I+6,O-1,j-3],3,78,tt,2),h([D+3.5,I+st+2,O-22,j-st-1],30,45,l(3816769,{roughness:1}),2.5)}{let{y:D,z:I,w:O,h:j}=je.graffiti;v("w",x,D,I,O,j,M,Z("obraz",{roughness:.35}),.2)}{let D=c(Je(256,256,H=>{H.fillStyle="#1c1c1f",H.fillRect(0,0,256,256);for(let et=0;et<3e3;et++)H.fillStyle=et%2?"rgba(70,70,76,.28)":"rgba(0,0,0,.3)",H.fillRect(o()*256,o()*256,2,5)}),{roughness:1});f(je.rug.r,je.rug.r,2.6,D,je.rug.x,.4,je.rug.y);let{x:I,y:O,a:j,h:tt}=je.table,st=j/2,ct=1.1;h([I-st,O-st,I+st,O+st],tt-2.5,tt,l(2303533,{roughness:.35}));for(let H of[-1,1]){for(let et of[-1,1])h([I+H*(st-ct)-ct,O+et*(st-ct)-ct,I+H*(st-ct)+ct,O+et*(st-ct)+ct],3,tt-2,C);h([I-st,O+H*(st-ct)-ct,I+st,O+H*(st-ct)+ct],3,5,C),h([I+H*(st-ct)-ct,O-st,I+H*(st-ct)+ct,O+st],3,5,C)}let It=c(Je(512,512,H=>{H.clearRect(0,0,512,512),H.lineWidth=4;for(let et=0;et<150;et++){let L=o()*6.283,bt=L+.5+o()*1.3,ht=60+o()*185,Lt=40+o()*205;H.strokeStyle=et%3?"#cbb8a6":"#efe8df",H.beginPath(),H.moveTo(256+Math.cos(L)*ht,256+Math.sin(L)*ht),H.quadraticCurveTo(256+Math.cos((L+bt)/2)*235,256+Math.sin((L+bt)/2)*235,256+Math.cos(bt)*Lt,256+Math.sin(bt)*Lt),H.stroke()}for(let et of[40,120,190,246])H.beginPath(),H.arc(256,256,et,0,7),H.stroke()}),{alphaTest:.4,side:Ee});u(new Ui(21,48).rotateX(-Math.PI/2),It,I,tt+.5,O).castShadow=!1,u(new Oe(11.5,9.5,32,28,1,!0),l(2237223,{side:Ee}),je.basket.x,16.4,je.basket.y),m(je.blind,S,-1,l(4880299,{roughness:1}),P)}let K=new Ce;K.userData.tap=["lamp","pasek_pd"],i.add(K);let G=new ue({color:15132392,roughness:.6,emissive:0});{let{x:D,y:I}=je.strip,O=e-.4,j=u(new De(1.6,O,2.6),G,D,O/2+.2,I,K);j.rotation.y=Math.PI/4,j.castShadow=!1}let U=je.lamp,F=new Ce;F.userData.tap=["room","pokoj_pd"],i.add(F);let at=new ue({color:16052714,roughness:.4,emissive:0});{let D=l(10719352,{roughness:.4,metalness:.35}),I=[];I.push(f(8,8,3.5,D,U.x,e-4,U.y,F),d([U.x,U.z+34,U.y],[U.x,e-3,U.y],.5,P,F)),I.push(f(7.5,9,13,D,U.x,U.z+20,U.y,F));for(let j=0;j<4;j++)I.push(u(new an(8.6,.8,8,32).rotateX(Math.PI/2),D,U.x,U.z+22+j*3,U.y,F));let O=[[0,-16],[7,-14.5],[12.5,-10],[15.5,-3],[15.5,3],[12.5,10],[9.5,15],[8.5,21]].map(j=>new Ft(...j));I.push(u(new gs(new ms(O).getPoints(36),40),new ue({color:15265778,transparent:!0,opacity:.28,roughness:.05,side:Ee,depthWrite:!1}),U.x,U.z,U.y,F));for(let j=0;j<26;j++){let tt=()=>{let It=o()*6.283,H=o()*2-1,et=11*Math.sqrt(1-H*H);return[U.x+Math.cos(It)*et,U.z+H*11,U.y+Math.sin(It)*et]},st=tt(),ct=tt();I.push(d(st,st.map((It,H)=>It+(ct[H]-It)*.45),.13,P,F))}I.push(u(new Ne(5,20,16),at,U.x,U.z,U.y,F));for(let j of I)j.castShadow=!1}let it={bulb:On(i,U.x,U.z,U.y),on:!1,rgb:[255,255,255],power:0},gt={bulb:On(i,je.strip.x-13,e/2,je.strip.y-13),on:!1,rgb:[255,255,255],power:0},pt=(D,I,O,j,tt,st)=>{Object.assign(D,{on:j,rgb:tt,power:O*(.3+.7*st)}),D.bulb.set(j,tt,D.power),I.emissive.setRGB(...tt.map(ct=>ct/255),de),I.emissiveIntensity=j?.4+.6*st:0,_t()},_t=()=>{let D=[it,gt].reduce((I,O)=>I+(O.on?O.power:0),0);y(D?n.eye("pokoj_pd",D*U.adapt):1,wi([it,gt],.004),[s])},rt=null,ot=D=>{rt?.image.height!==D?.length&&(rt?.dispose(),rt=D&&new Qn(new Uint8Array(D.length*4),1,D.length),rt&&(rt.colorSpace=de,rt.magFilter=rt.minFilter=dn),!G.emissiveMap!=!rt&&(G.needsUpdate=!0),G.emissiveMap=rt),G.color.set(D?2763308:15132392),D&&(D.forEach((I,O)=>rt.image.data.set([...I,255],O*4)),rt.needsUpdate=!0)};return{setPicture(D,I){let{material:O,mesh:j}=Q[D];O.map=O.emissiveMap=I,j&&(j.visible=!0)},refreshShadows(){it.bulb.refresh(),gt.bulb.refresh()},setCeiling(D,I,O=1){pt(it,at,U.power,D,I,O)},adapt:_t,setStrip(D,I,O=1){ot(null),pt(gt,G,je.strip.power,D,I,O)},setLeds(D){gt.on||pt(gt,G,je.strip.power,!0,[255,255,255],1),ot(D),G.emissive.set(16777215),G.emissiveIntensity=1;let I=[0,1,2].map(j=>D.reduce((tt,st)=>tt+st[j],0)/D.length),O=Math.max(...I);gt.rgb=O?I.map(j=>j*255/O):[0,0,0],gt.power=je.strip.power*Math.min(1,O/128),gt.bulb.tint(gt.rgb,gt.power),_t()}}}function qp({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=53,o=()=>(r=r*16807%2147483647)/2147483647,{mat:a,textured:l,add:c,tub:u,box:h,cyl:f,rod:d,paintWalls:p,respond:v}=Zn({root:i,mat:t,wallHeight:e,room:"lazienka"}),[m,g,_,w]=Ln.room,y=a(16118767,{roughness:.2}),A=a(15855596,{roughness:.3}),E=a(13027789,{roughness:.25,metalness:.3}),x=a(13672524,{roughness:.3,metalness:.25}),S=a(1842206,{roughness:.5}),M=a(13673062,{roughness:.6}),b=({base:W,joint:Y,vein:K,waves:G})=>{let U=l(Je(1080,1620,(F,at,it)=>{let gt=at/2,pt=it/9;for(let _t=0;_t<2;_t++)for(let rt=0;rt<9;rt++){let ot=_t*gt,D=rt*pt;F.save(),F.beginPath(),F.rect(ot,D,gt,pt),F.clip(),F.fillStyle=W,F.fillRect(ot,D,gt,pt);for(let I=0;I<10;I++){F.save(),F.translate(ot+o()*gt,D+o()*pt),F.scale(gt*(.1+o()*.2),pt*(.2+o()*.4));let O=F.createRadialGradient(0,0,0,0,0,1),j=o()<.5?"60,50,46":"255,250,244";O.addColorStop(0,`rgba(${j},.05)`),O.addColorStop(1,`rgba(${j},0)`),F.fillStyle=O,F.fillRect(-1,-1,2,2),F.restore()}for(let I=0;I<K.n;I++){let O=ot+o()*gt,j=D+o()*pt;F.strokeStyle=I%5?K.color:K.warm,F.lineWidth=.8+o()*1.6,F.beginPath(),F.moveTo(O,j);for(let tt=0;tt<7;tt++)O+=8+o()*22,j+=o()*44-20,F.lineTo(O,j);F.stroke()}if(G)for(let I=0;I<8;I++){let O=ot+o()*gt,j=D+pt*(.3+o()*.6);F.strokeStyle="rgba(120,112,106,.2)",F.lineWidth=4,F.beginPath(),F.moveTo(O-34,j+34),F.lineTo(O,j),F.lineTo(O+34,j+34),F.stroke()}F.restore()}F.fillStyle=Y;for(let _t=0;_t<=9;_t++)F.fillRect(0,_t*pt-1.5,at,3);for(let _t=0;_t<=2;_t++)F.fillRect(_t*gt-1.5,0,3,it)}),{roughness:.35,side:Ee});return U.map.wrapS=U.map.wrapT=Tn,U.userData={w:180,h:270},U},R={base:"#dedad5",joint:"#8d857d",vein:{n:2,color:"rgba(255,255,255,.5)",warm:"rgba(170,160,150,.35)"}},C=b(R),P=b({...R,waves:!0}),B=b({base:"#635957",joint:"#3d3634",vein:{n:7,color:"rgba(214,206,202,.42)",warm:"rgba(196,142,104,.55)"}});p(Ln.walls.map(W=>({...W,tile:W.dark?B:W.n==="w"?P:C})));let z=a(9069895,{roughness:.25}),Q=Ln.band;for(let{n:W,at:Y,span:[K,G],open:U}of Ln.walls)for(let[F,at]of U&&!U[3]?[[K,U[0]-6],[U[1]+6,G]]:[[K,G]]){let it=W==="s"||W==="e"?[Y+.3,Y+.9]:[Y-.9,Y-.3];h(W==="s"||W==="n"?[F,it[0],at,it[1]]:[it[0],F,it[1],at],Q,Q+2,z).castShadow=!1}let $=(W,Y,K)=>{let G=h(W,Y,K,C),{position:U,uv:F,normal:at}=G.geometry.attributes;for(let it=0;it<U.count;it++)F.setXY(it,((Math.abs(at.getX(it))>.5?U.getZ(it):U.getX(it))+30)/180,(Math.abs(at.getY(it))>.5?U.getZ(it)+14:U.getY(it)+(K-Y)/2)/270);return G};{let{rect:[W,Y,K,G],h:U}=Ln.bath,F=[W,Y,K,G];$([W,G-3,_-.5,G-.8],.3,U-3.4),$([K,Y,_-.5,G-3],.3,U-2),u(F,6,U,17,6,9,y),f(3,3,.8,E,K-34,17,(Y+G)/2);let at=c(new Oe(3.4,3.4,1,24).rotateZ(Math.PI/2),E,W+6.4,U-11,(Y+G)/2);at.castShadow=!1;let{x:it,shower:gt,z:pt}=Ln.mixer;h([it-14,g+3,it+14,g+8],pt-2.5,pt+2.5,x,.8);for(let rt of[-1,1])h([it+rt*9-3,g+.5,it+rt*9+3,g+4],pt-3,pt+3,x);h([it-2,g+7,it+2,g+19],pt-4.6,pt-2.6,x),h([gt-2,g+.5,gt+2,g+5],pt+4,pt+9,x),d([gt,pt-2,g+6],[gt,pt+20,g+9],1.1,x),h([gt-3,g+7,gt+3,g+11],pt+18,pt+27,x,1);let _t=[[gt,pt-2,g+6],[gt-3,pt-26,g+14],[gt+2,U-34,g+26],[gt+15,U-33,g+28],[it-4,pt-28,g+13],[it-3,pt-3,g+6]];c(new Xn(new gi(_t.map(rt=>new nt(...rt))),48,.7,8),x)}{let{rect:[W,Y,K,G],bottom:U,top:F}=Ln.vanity,at=(Y+G)/2,it=l(Je(256,256,ot=>{ot.fillStyle="#8f8a84",ot.fillRect(0,0,256,256);for(let D=0;D<400;D++)ot.fillStyle=D%2?"rgba(200,195,188,.12)":"rgba(70,64,58,.12)",ot.beginPath(),ot.ellipse(o()*256,o()*256,3+o()*16,2+o()*9,o()*3,0,7),ot.fill()}),{roughness:.7});h([W+2,Y,K,G],U,F-3,it),h([W-.5,Y-.5,K,G+.5],F-3,F,it);let gt=(U+F-3)/2;for(let[ot,D]of[[U,gt-.4],[gt+.4,F-3.4]]){h([W,Y+.3,W+2,G-.3],ot,D,A);let I=D-7;d([W-3,I,at-13],[W-3,I,at+13],.7,E);for(let O of[-12,12])h([W-3,at+O-1,W,at+O+1],I-.7,I+.7,E)}u([W+4,at-25,W+38,at+25],F,F+14,F+3,1.6,9,y),f(3,3,1,E,W+22,F+3,at),h([K-7,at-2.2,K-2.6,at+2.2],F,F+29,x,.4),h([K-20,at-2,K-3,at+2],F+21,F+23.4,x,.4),h([K-9,at-2,K-3,at+2],F+29.6,F+31,x,.4);let pt=G-9,_t=K-14;f(4,4,12,a(12163682,{roughness:.2,transparent:!0,opacity:.85}),_t,F,pt),f(1.4,2.2,3,x,_t,F+12,pt),d([_t,F+14,pt],[_t,F+19,pt],.6,x),d([_t,F+19,pt],[_t-6,F+19,pt],.6,x);let rt=Ln.mirror;h([_-3,rt.y-rt.w/2,_-.5,rt.y+rt.w/2],rt.z-rt.h/2,rt.z+rt.h/2,E),h([_-3.3,rt.y-rt.w/2+.4,_-3,rt.y+rt.w/2-.4],rt.z-rt.h/2+.4,rt.z+rt.h/2-.4,a(11977416,{roughness:.08}));for(let[ot,D]of Ln.switches)h([_-1.6,ot,_-.4,D],101,109,A)}{let{rect:[W,Y,K,G],h:U}=Ln.cistern,{y:F,len:at,width:it,top:gt}=Ln.toilet;$([W,Y,K,G],.3,U);for(let I of[Y,G])h([K-.5,I-.5,K+.4,I+.5],.3,U,z);h([K-.5,Y,K+.4,G],U-.6,U+.3,z),h([K,F-12,K+1,F+12],85,101,A,.4),h([K+1,F-8,K+1.4,F+4],91,95,y),h([K+1,F+4.6,K+1.4,F+8.6],91,95,y);let pt=at*.42,_t=I=>{let O=new Pe;return O.moveTo(0,-it*.46*I),O.lineTo(pt*I,-it/2*I),O.absellipse(pt*I,0,(at-pt)*I,it/2*I,-Math.PI/2,Math.PI/2),O.lineTo(0,it*.46*I),O.closePath(),O},rt=(I,O,j,tt)=>c(new Ve(_t(I),{depth:j-O,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2),tt,K+.6,j,F);for(let I=0;I<10;I++){let O=I/9;rt(.55+.43*Math.sin(O*Math.PI/2),9+O*27,12.2+O*27,y)}rt(1,gt-3.4,gt-1.8,A),rt(1.01,gt-1.4,gt+.6,A),f(5.5,5.5,7,a(11022922,{roughness:.3}),W+11,U+.3,F+4),f(5.8,5.8,1.2,x,W+11,U+7.3,F+4);let{x:ot,y:D}=Ln.paper;d([ot,1,D],[ot,66,D],.5,x),c(new an(8,.5,8,28).rotateX(Math.PI/2),x,ot,1.4,D),c(new an(6.6,.4,8,28).rotateX(Math.PI/2),x,ot,32,D),f(5.4,5.4,10,A,ot,2,D),c(new Oe(5.4,5.4,10,28).rotateX(Math.PI/2),A,ot+4,56,D)}{let{rect:[W,Y,K,G],h:U}=Ln.rack;for(let D of[W,K-2.4])for(let I of[Y,G-2.4])h([D,I,D+2.4,I+2.4],.3,U,M);for(let D of[14,46,U-2]){for(let I of[Y+.4,G-2])h([W,I,K,I+1.6],D-2.6,D,M);for(let I=0;I<6;I++)h([W+1+I*5.2,Y,W+4.4+I*5.2,G],D,D+1.4,M)}h([W+4,Y+5,K-4,G-5],15.4,34,A,1);let F=(W+K)/2,at=(Y+G)/2,it=[];f(6.5,5,11,S,F,U-.6,at);for(let D=0;D<70;D++){let I=o()*6.283,O=5+o()*17,j=30+o()*26,tt=(st,ct)=>new nt(Math.max(m+2-F,Math.cos(I)*O*st),ct*j,Math.sin(I)*O*st);it.push(new Xn(new gi([tt(.12,0),tt(.3,.55),tt(1,1-O/90)]),6,.32,4))}c(ns(it),a(5929541,{roughness:.9}),F,U+9,at);let[gt,pt,_t,rt]=Ln.rug,ot=a(1918807,{roughness:1});h(Ln.rug,.4,1.8,ot,.5);for(let D=pt+2.6;D<rt-1;D+=4.2)h([gt+1,D-1.7,_t-1,D+1.7],1,3,ot,.95)}{let{rect:[W,Y,K,G],h:U,glass:F,column:at}=Ln.shower;u([W,Y,K,G],.3,U,2.4,4,3,y),f(5,5,.6,E,W+45,2.4,Y+45);let it=a(12572378,{transparent:!0,opacity:.2,roughness:.05,depthWrite:!1});for(let rt of[[K-2.4,Y+2,K-1.8,G-2],[W+2,Y+1.8,K-2,Y+2.4]])h(rt,U+1,F,it).castShadow=!1;for(let[rt,ot]of[[K-2,G-2],[W+1.4,Y+2],[K-2,Y+2]])h([rt-1.3,ot-1.3,rt+1.3,ot+1.3],U,F,E);let gt=(W+K)/2,pt=(Y+G)/2;h([gt-.5,Y+1.5,gt+.5,Y+2.7],U+1,F,E),h([K-2.7,pt-.5,K-1.5,pt+.5],U+1,F,E);for(let rt of[0,1])h(rt?[K-3,Y+1,K-1,G]:[W,Y+1,K-1,Y+3],U,U+1.6,E);c(new Ne(1.8,16,12),E,K-.6,105,Y+14),c(new Ne(1.8,16,12),E,K-14,105,Y+.4);let _t=w-6;d([at,100,_t],[at,212,_t],1.1,E),h([at-14,_t-2.2,at+14,_t+2.2],98,102.4,E,1.6);for(let rt of[-8,8])d([at+rt,100,_t],[at+rt,100,w-.5],1.6,E);c(new Xn(new gi([[at,211,_t],[at,219,_t-5],[at,220,_t-22],[at,217,_t-33],[at,207,_t-36]].map(rt=>new nt(...rt))),24,1.1,10),E),f(12,12.5,1.4,E,at,205,_t-36),d([at,190,_t],[at,190,w-.5],1,E),d([at-2,124,_t-3],[at+3,130,_t-12],1.2,E),c(new Oe(5,4.4,2,24).rotateX(1),E,at+3,129,_t-14)}{let Y=m-4,K=a(5583420,{roughness:.7}),G=a(5008198,{roughness:.8});f(5.5,4.6,10,S,Y,163,366);for(let U=0;U<6;U++){let F=U*1.05,at=7+U%3*3;c(new Ne(1,14,10).scale(6.5,.7,3.6),U%2?K:G,Y+Math.cos(F)*4,177+at,366+Math.sin(F)*at).rotation.set(0,-F,.6),d([Y,172,366],[Y+Math.cos(F)*3,176+at,366+Math.sin(F)*(at-2)],.35,G)}f(5.2,5.2,11,A,Y,163,342);for(let U=0;U<9;U++)c(new nr(2.4,1),U%3?y:G,Y+Math.cos(U*2.4)*3.6,163+12.5+U%2*1.5,342+Math.sin(U*2.4)*3.6);for(let U of[323,402]){f(3.8,3.4,6,A,Y,163,U);for(let F=0;F<9;F++)d([Y,168,U],[Y+Math.cos(F*.7)*2.6,176+F%3*2,U+Math.sin(F*.7)*2.6],.5,F%3?a(9404334):G)}}let Z=new ue({color:16118508,roughness:.4,emissive:0});for(let[W,Y]of Ln.pendants){let K=[],G=[[4,0],[11,-17],[7.5,-25]];for(let at=0;at<12;at++){let it=at/12*6.283,gt=([pt,_t])=>new nt(Math.cos(it)*pt,_t,Math.sin(it)*pt);for(let pt=0;pt<2;pt++)K.push(new Xn(new ps(gt(G[pt]),gt(G[pt+1])),1,.35,5))}for(let[at,it]of[G[0],G[2]])K.push(new an(at,.45,6,32).rotateX(Math.PI/2).translate(0,it,0));let U=216,F=[c(ns(K),x,W,U,Y),f(3,3,9,x,W,U-8,Y),d([W,U,Y],[W,e-4,Y],.5,S),f(6,6,3,S,W,e-4.5,Y),c(new Ne(4,20,16),Z,W,U-14,Y)];for(let at of F)at.castShadow=!1}let V=Ln.lamp,q=On(i,V.x,V.z,V.y);return{refreshShadows:q.refresh,setCeiling(W,Y,K=1){let G=V.power*(.3+.7*K);q.set(W,Y,G),Z.emissive.setRGB(...Y.map(U=>U/255),de),Z.emissiveIntensity=W?.4+.6*K:0,v(W?n.eye("lazienka",G*V.adapt):1,wi([{on:W,rgb:Y,power:G}],.005),[s])}}}function Yp({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=87,o=()=>(r=r*16807%2147483647)/2147483647,{mat:a,textured:l,add:c,box:u,cyl:h,rod:f,paintWalls:d,respond:p}=Zn({root:i,mat:t,wallHeight:e,room:"wiatrolap"}),[v,,m,g]=ei.room,_=a(3421755,{roughness:.6}),w=a(14931656,{roughness:.85}),y=a(13870438,{roughness:.6}),A=a(1710620,{roughness:.6});d(ei.walls);{let{rect:[M,b,R,C],h:P,split:B}=ei.cabinet,{y1:z,h:Q,panel:$,rail:[Z,V]}=ei.bench;u([M,b,R-2,C-3],.3,P-2,_);for(let W of[.3,B,P-2.2])u([M,b-.4,R+.4,C-2.4],W,W+2.2,y);u([R-2,b+.4,R,C-3],B+2.6,P-2.6,_),u([R-2,b+.4,R,C-3],2.8,B-.4,_),u([R,b+9,R+.4,C-11],16,B-19,a(11124939,{roughness:.08}));for(let[W,Y]of[[Q,80],[80,114],[114,146],[146,B],[B,P]])u([M+.5,C-3.4,R-.8,C],W+.2,Y-.2,w,1.5);let q=(C+z)/2;u([M,C,R-2,z],.3,Q-6,_),u([M,C,R,z+.4],Q-6,Q-4.4,y),u([M,C,R,z+.4],.3,1.8,y);for(let[W,Y]of[[C,q],[q,z]]){u([R-2,W+.3,R,Y-.3],2.2,Q-6.4,_),u([M,W+.15,R+.4,Y-.15],Q-4.4,Q,w,1.6);for(let[K,G]of[[Q,86],[86,124],[124,Z],[V,$]])u([M,W+.15,M+4,Y-.15],K+.2,G-.2,w,1.7)}u([M,C,M+3,z],Z,V,y).userData.keep=!0;for(let W=0;W<6;W++){let Y=C+9+W*(z-C-18)/5,K=M+3;u([K,Y-.8,K+.6,Y+.8],Z+4,V-3,A),f([K,V-4,Y],[K+4.5,V-1,Y],.5,A),f([K,Z+6,Y],[K+3.5,Z+7.5,Y],.5,A),c(new Ne(.9,10,8),A,K+4.5,V-1,Y)}}{let{x:M,y:b}=ei.vase,R=[],C=[14865076,12160872];c(new gs([[0,0],[6.5,0],[8,8],[7.4,20],[5.6,31],[6.2,34]].map(B=>new Ft(...B)),8),a(15855595,{roughness:.4,flatShading:!0,side:Ee}),M,.3,b);let P=[[],[]];for(let B=0;B<11;B++){let z=B*2.4,Q=5+B%4*2.6,$=92-B%5*7,Z=new nt(Math.max(-11,Math.cos(z)*Q),$,Math.sin(z)*Q),V=new nt(0,28,0);R.push(new Xn(new ps(V,Z),1,.3,5));for(let q=0;q<26;q++){let W=.52+.5*q/26,Y=V.clone().lerp(Z,W),K=q*2.4,G=4.6*Math.sin(Math.PI*Math.min(1,(W-.46)/.62))+.8;P[B%3?0:1].push(new Xn(new ps(Y,Y.clone().add(new nt(Math.cos(K)*G,7,Math.sin(K)*G))),1,.55,4))}}c(ns(R),a(13085548),M,0,b),P.forEach((B,z)=>c(ns(B),a(C[z],{roughness:1}),M,0,b))}{let M=l(Je(512,280,(z,Q,$)=>{z.fillStyle="#b9a67a",z.fillRect(0,0,Q,$),z.strokeStyle="#ddd2ba",z.lineCap="round";for(let Z=0;Z<26;Z++){z.save(),z.translate(Z%7*82+Math.floor(Z/7)%2*40,Math.floor(Z/7)*82+30),z.rotate(o()*6.283),z.lineWidth=4,z.beginPath(),z.moveTo(-46,0),z.quadraticCurveTo(0,-8,46,0),z.stroke(),z.lineWidth=6;for(let V=-4;V<5;V++)for(let q of[-1,1]){let W=26-Math.abs(V)*3.4;z.beginPath(),z.moveTo(V*10,-3),z.lineTo(V*10+12,q*W-3),z.stroke()}z.restore()}}),{roughness:1}),b=([z,Q,$,Z],V,q)=>{let W=c(new We($-z,Z-Q).rotateX(-Math.PI/2),q,(z+$)/2,V,(Q+Z)/2);W.castShadow=!1};u(ei.mats.leaves,.4,1.2,a(12166778,{roughness:1})),b(ei.mats.leaves,1.3,M),u(ei.mats.entrance,.4,1.2,a(2105636,{roughness:1}));let[R,C,P,B]=ei.mats.entrance;u([R+3,C+3,P-3,B-3],1,1.6,a(2895153,{roughness:1}))}for(let[M,[b,R]]of ei.charms.entries())f([b,R+6,g-1.4],[b,R+22,g-1.4],.3,a(M?3108755:12169892)),c(new Oe(6,6,1.4,M?9:28).rotateX(Math.PI/2),M?a(4166589,{roughness:.3}):a(14011318,{roughness:.3}),b,R,g-1.4),c(new Oe(3.6,3.6,.6,28).rotateX(Math.PI/2),M?a(10474214,{roughness:.3}):a(10850146),b,R,g-2.3);u([ei.switches[0],g-1.6,ei.switches[1],g-.4],101,109,A),u([675,g-1.6,683,g-.4],26,34,A);{let{y0:M,y1:b,z:R}=ei.keys;u([m-1.6,M,m-.4,b],R,R+3,A);for(let C=M+3;C<b;C+=5)f([m-1.4,R,C],[m-3.4,R-2,C],.4,A)}let E=ei.plafon,x=new ue({color:16052974,roughness:.4,transparent:!0,opacity:.4,emissive:0});h(E.r,E.r-2,6,x,E.x,e-7,E.y).castShadow=!1,c(new an(E.r,.9,10,64).rotateX(Math.PI/2),a(16052974,{roughness:.4}),E.x,e-1,E.y).castShadow=!1;let S=On(i,E.x,e-12,E.y);return{refreshShadows:S.refresh,setCeiling(M,b,R=1){let C=E.power*(.3+.7*R);S.set(M,b,C),x.emissive.setRGB(...b.map(P=>P/255),de),x.emissiveIntensity=M?.5+.5*R:0,x.opacity=M?.75:.4,p(M?n.eye("wiatrolap",C*E.adapt):1,wi([{on:M,rgb:b,power:C}],.005),[s])}}}function Zp({root:i,mat:t,wallHeight:e,floor:n,ambient:s}){let{mat:r,add:o,box:a,cyl:l,rod:c,paintWalls:u,respond:h}=Zn({root:i,mat:t,wallHeight:e,room:"garderoba"}),f=r(15328993,{roughness:.85}),d=r(4396863,{roughness:.12,metalness:.15}),p=r(12172480,{roughness:.3,metalness:.4}),v=r(13617859,{roughness:.8});u(wa.walls);{let{rect:[w,y,A,E],h:x}=wa.facing,S=(y+E)/2;a([w,y,A-6,E],.3,7,v),a([w,y,A-2,E],7,x,f),a([A-1.8,y+.2,A,S-.2],7.4,x-.2,f),a([A-1.8,S+.2,A-.4,E-.2],7.4,x-.2,p),a([A-.4,S+.5,A,E-.5],7.8,x-.6,r(11124939,{roughness:.08})),a([A+1.6,S-5,A+2.8,S-3.6],78,146,p);for(let M of[82,142])c([A,M,S-4.3],[A+2,M,S-4.3],.5,p)}{let{rect:[w,y,A,E],h:x}=wa.left,S=(w+A)/2;a([w,y+6,A,E],.3,7,v),a([w,y+2,A,E],7,x,f);for(let[M,b]of[[w,w+1.8],[A-1.8,A]])a([M,y,b,y+2],7,x,f);for(let[M,b]of[[w+2,S-.2],[S+.2,A-2]])a([M,y+.2,b,y+2],7.4,x-.2,d)}let m=wa.lamp,g=new ue({color:16184302,roughness:.4,emissive:0,side:Ee});l(5,5,3,f,m.x,e-4,m.y).castShadow=!1,c([m.x,m.z+24,m.y],[m.x,e-4,m.y],.3,p).castShadow=!1,o(new gs([[2.2,24],[3.6,23],[6.4,16],[8.4,8],[9,2],[8.4,0]].map(w=>new Ft(...w)),40),g,m.x,m.z,m.y).castShadow=!1;let _=On(i,m.x,m.z+2,m.y);return{refreshShadows:_.refresh,setCeiling(w,y,A=1){let E=m.power*(.3+.7*A);_.set(w,y,E),g.emissive.setRGB(...y.map(x=>x/255),de),g.emissiveIntensity=w?.5+.5*A:0,h(w?s.eye("garderoba",E*m.adapt):1,wi([{on:w,rgb:y,power:E}],.005),[n])}}}function $p(i,[t,e,n],s=[]){let r={uLampInv:{value:new Ue},uLampAt:{value:new nt(t,n,e)},uLampColor:{value:new ee(0,0,0)}},o=c=>Number(c).toFixed(2),a=s.map(([c,u,h,f,d])=>`shade *= lampGap(vLampP, vec4(${o(c)}, ${o(u)}, ${o(h)}, ${o(f)}), ${o(d)});`).join(`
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
          }`)},c.customProgramCacheKey=()=>h+"|lamp"+a,c.needsUpdate=!0},set(c,u,h){r.uLampColor.value.setRGB(...u.map(f=>f/255),de).multiplyScalar(c?h:0)}}}function jp({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,box:r,cyl:o,paintWalls:a,materials:l}=Zn({root:i,mat:t,wallHeight:e,room:"spizarnia"}),c=s(9409947,{roughness:.45,metalness:.35}),u=s(13216636,{roughness:.9}),h=s(1908257),f=[];a(lh.walls);for(let{rect:[_,w,y,A],h:E,shelves:x,side:S}of lh.racks){let R=(...C)=>{r(...C).userData.stands=S};for(let[C,P]of[[_,1],[y,-1]])for(let[B,z]of[[w,1],[A,-1]]){let Q=(U,F,at)=>F>0?[U,U+at]:[U-at,U],[$,Z]=Q(C,P,3.5),[V,q]=Q(B,z,.35),[W,Y]=Q(C,P,.35),[K,G]=Q(B,z,3.5);R([$,V,Z,q],1,E,c),R([W,K,Y,G],1,E,c),R([$,K,Z,G],.3,1,h)}for(let C=0;C<x;C++){let P=12+(E-13.2)*C/(x-1);for(let B of[w+.4,A-1.2])R([_+.4,B,y-.4,B+.8],P-4,P,c);for(let B of[_+.4,y-1.2])R([B,w+.4,B+.8,A-.4],P-4,P,c);R([_+1.3,w+1.3,y-1.3,A-1.3],P-1,P+.2,u),f.push([_,w,y,A,P])}}let{x:d,y:p,power:v}=lh.lamp,m=$p(i,[d,p,e-6],f);for(let _ of[...l(),n])m.patch(_);let g=new ue({color:16052974,roughness:.4,emissive:0});return o(5.5,5.5,1.6,g,d,e-2,p).castShadow=!1,o(4,4,.6,g,d,e-2.5,p).castShadow=!1,{setCeiling(_,w,y=1){m.set(_,w,v*(.3+.7*y)),g.emissive.setRGB(...w.map(A=>A/255),de),g.emissiveIntensity=_?1:0}}}var Gv=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);function Vv(i,t,e,n,s){return Array.from({length:t},(r,o)=>{let a=e+(n-e)*(o+.5)/t,l=[0,0,0];for(let u=0;u<i.length;u++){let h=Math.exp(-((((u+.5)/i.length-a)/s)**2));for(let f=0;f<3;f++)l[f]+=h*Gv(i[u][f])}let c=1/(s*Math.sqrt(Math.PI)*i.length);return l.map(u=>Math.min(1,u*c))})}var af=48;function fh(i,t,{from:e=0,to:n=1,spread:s=.09,tint:r=16777215,strength:o=1}){let a=new Qn(new Uint8Array(af*4),1,af),l=64,c=new Uint8Array(l*4);for(let f=0;f<l;f++)c.fill(255*Math.min(1,t((f+.5)/l)),f*4,f*4+4);let u=new Qn(c,l,1);for(let f of[a,u])f.magFilter=f.minFilter=dn,f.needsUpdate=!0;let h=new ze(i,new hn({map:a,alphaMap:u,transparent:!0,blending:xs,depthWrite:!1,toneMapped:!1,side:Ee,color:new ee(r).multiplyScalar(o)}));return h.visible=!1,h.raycast=()=>{},{mesh:h,show(f){h.visible=!!f,f&&(Vv(f,af,e,n,s).forEach((d,p)=>a.image.data.set([...d.map(v=>v*255),255],p*4)),a.needsUpdate=!0)}}}var Wv=[[/netflix/i,"NETFLIX",["#4a0508","#070303"],"#e50914"],[/prime ?video|amazonvideo|avod/i,"prime video",["#1a98ff","#04244a"],"#ffffff"],[/spotify/i,"Spotify",["#1ed760","#06270f"],"#ffffff"],[/youtube/i,"YouTube",["#ff2a2a","#3a0505"],"#ffffff"],[/disney/i,"Disney+",["#0f58c8","#050c2e"],"#ffffff"],[/hbo|wbd|\bmax\b/i,"HBO Max",["#5a2be0","#0b0620"],"#ffffff"],[/skyshowtime/i,"SkyShowtime",["#7a2fd0","#12062a"],"#ffffff"],[/canal/i,"CANAL+",["#3a3a3e","#060607"],"#ffffff"],[/redlabs|tvn|^player$/i,"Player",["#ff7a1a","#3a1002"],"#ffffff"],[/polsat/i,"Polsat Box Go",["#ffb020","#5a1c00"],"#ffffff"],[/tvp/i,"TVP VOD",["#d3203a","#2a0610"],"#ffffff"],[/apple/i,"Apple TV+",["#4b4b52","#0a0a0c"],"#ffffff"],[/playtv|^tv$|watch tv/i,"TV",["#2f8fd8","#0a2f1c"],"#ffffff"],[/hdmi/i,"",["#3c4c66","#0c1018"],"#ffffff"]];function Xv(i){let t=String(i||"").trim(),[,e,n,s]=Wv.find(([r])=>r.test(t))??[0,"",["#3b5f8a","#0c1424"],"#ffffff"];return{text:e||t.slice(0,18)||"TV",colors:n,ink:s}}function Jp(i){if(!i||["off","standby","unavailable","unknown"].includes(i.state))return null;let t=i.attributes||{};return t.app_name||t.source||t.app_id||"TV"}function Kp(i){let{text:t,colors:e,ink:n}=Xv(i),s=document.createElement("canvas");s.width=768,s.height=432;let r=s.getContext("2d"),o=r.createLinearGradient(0,0,500,432);o.addColorStop(0,e[0]),o.addColorStop(1,e[1]),r.fillStyle=o,r.fillRect(0,0,768,432);let a=r.createRadialGradient(170,40,0,170,40,460);a.addColorStop(0,"rgba(255,255,255,.22)"),a.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=a,r.fillRect(0,0,768,432);let l=150;do r.font=`800 ${l-=6}px system-ui, sans-serif`;while(r.measureText(t).width>620);return r.fillStyle=n,r.textAlign="center",r.textBaseline="middle",r.fillText(t,384,216),s}var Qp=i=>{let t=[0,1,2].map(n=>i.reduce((s,r)=>s+r[n],0)/i.length),e=Math.max(...t);return{rgb:e?t.map(n=>n*255/e):[0,0,0],level:Math.min(1,e/128)}};function tm({root:i,mat:t,wallHeight:e,ambient:n,floors:s}){let r=51,o=()=>(r=r*16807%2147483647)/2147483647,{group:a,onWall:l,mat:c,textured:u,add:h,box:f,cyl:d,rod:p,prism:v,paintWalls:m,respond:g}=Zn({root:i,mat:t,wallHeight:e,room:"salon"}),[_,w,y]=ln.room,A=c(15789802,{roughness:.3}),E=c(15525852,{roughness:.5}),x=c(1381914,{roughness:.45}),S=c(12172480,{roughness:.25,metalness:.45}),M=c(4934736,{roughness:1}),b=new ue({color:12574940,transparent:!0,opacity:.3,roughness:.05,depthWrite:!1}),R=(H,et,L=i)=>{let bt=new Ce;return bt.userData.tap=[H,et],L.add(bt),bt};m(ln.walls);let C=ln.cabinet,P=_+.8+C.d;{let H=_+.8;f([H,C.y0,P-2,C.y1],C.z0,C.h-1.8,A),f([H,C.y0,P,C.y1],C.h-1.8,C.h,A);let et=[[C.y1,C.y1],...[...C.splits].reverse(),[C.y0,C.y0]];for(let L=0;L<3;L++){let[[bt,ht],[Lt,Mt]]=[et[L],et[L+1]],Bt=.35,kt=C.z0,Xt=C.h-2.1,k=new Pe([[-(bt-Bt),Xt],[-(ht-Bt),kt],[-(Mt+Bt),kt],[-(Lt+Bt),Xt]].map(T=>new Ft(...T)));h(new Ve(k,{depth:1.8,bevelEnabled:!1}).rotateY(Math.PI/2),A,P-1.9,0,0)}for(let L of[H+4,P-6])for(let bt of[C.y0+5,(C.y0+C.y1)/2,C.y1-5])f([L-1.2,bt-1.2,L+1.2,bt+1.2],.3,C.z0,S);f([H+6,ln.tv.y-42,H+15,ln.tv.y+42],C.h,C.h+6,x,1);for(let L of ln.speakers)f(L,.3,41,x,.8)}let B=l(0,_);B.userData.tap=["tv","salon"];let z=ln.tv,Q={y0:z.y-z.w/2,y1:z.y+z.w/2,z0:z.z-z.h/2,z1:z.z+z.h/2},$=c(658190,{roughness:.08}),Z=new hn({toneMapped:!1});f([_+4,z.y-45,_+8,z.y+45],Q.z0+12,Q.z1-12,x,0,B),f([_+8,Q.y0,_+11,Q.y1],Q.z0,Q.z1,S,.6,B);let V=h(new We(z.w-1.6,z.h-3).rotateY(Math.PI/2),$,_+11.15,z.z+.7,z.y,B);V.castShadow=!1;let q={margin:78,w:72,h:60},W=z.w+2*q.margin,Y=z.h+2*q.margin,K=new Qn(new Uint8Array(q.w*q.h*4),q.w,q.h);K.magFilter=K.minFilter=dn,K.colorSpace=de;let G=h(new We(W,Y).rotateY(Math.PI/2),new hn({map:K,color:11854047,transparent:!0,blending:xs,depthWrite:!1,toneMapped:!1}),_+.95,z.z,z.y,B);G.castShadow=G.receiveShadow=G.visible=!1,G.raycast=()=>{};let U=H=>{let et=K.image.data,L=[0,0,0],bt=0;for(let ht=0;ht<q.h;ht++)for(let Lt=0;Lt<q.w;Lt++){let Mt=(Lt+.5)/q.w*W-q.margin,Bt=(ht+.5)/q.h*Y-q.margin,kt=Math.min(z.w,Math.max(0,Mt)),Xt=Math.min(z.h,Math.max(0,Bt)),k=Math.hypot(Mt-kt,Bt-Xt)/q.margin,T=H(kt/z.w,Xt/z.h),ut=Math.max(0,1-k)**1.5;if(et.set([T[0]*ut,T[1]*ut,T[2]*ut,255],(ht*q.w+Lt)*4),!k){bt++;for(let Ot=0;Ot<3;Ot++)L[Ot]+=T[Ot]}}return K.needsUpdate=!0,Qp([L.map(ht=>ht/bt)])},F=R("aquarium","salon",a),at=ln.aquarium,it=new ue({color:7313978,roughness:.8,emissive:8370234,emissiveIntensity:0}),gt=new ue({color:14673642,roughness:.5,emissive:15268863,emissiveIntensity:0}),pt=fh(new We(1,1).rotateY(Math.PI/2),H=>Math.sin(Math.PI*H)**2,{from:-.9,to:1.9,spread:.35,tint:10478312,strength:.75});{let[H,et,L,bt]=at.rect,ht=at.h,Lt=ht+at.tank;f([H,et,L,bt],.3,ht-.4,A,0,F),f([H+.5,et+.5,L-.5,bt-.5],ht,ht+5,c(1710877,{roughness:1}),0,F),f([H+.1,et+.3,H+.7,bt-.3],ht,Lt-.4,x,0,F);let Mt=30,Bt=13,kt=new Ni(new na(1,0).scale(2.3,.5,2.3),it,Mt*Bt),Xt=new Ue,k=new Kn,T=new Li;for(let Vt=0;Vt<Mt;Vt++){let Gt=H+3+o()*20,Tt=et+3.5+o()*(bt-et-7),Pt=17+o()*13;for(let St=0;St<Bt;St++){T.set(o()*.8-.4,o()*6,o()*.8-.4);let Nt=.7+o()*.6;Xt.compose(new nt(Gt+o()*2,ht+5+Pt*(St+1)/Bt,Tt+o()*2),k.setFromEuler(T),new nt(Nt,Nt,Nt)),kt.setMatrixAt(Vt*Bt+St,Xt),kt.setColorAt(Vt*Bt+St,new ee().setHSL(.21+o()*.08,.6,.35+o()*.3))}}kt.castShadow=!1,kt.receiveShadow=!0,F.add(kt);let ut=f([H,et,L,bt],ht,Lt,b,0,F);ut.castShadow=!1;for(let Vt of[H,L])for(let Gt of[et,bt])f([Vt-.25,Gt-.25,Vt+.25,Gt+.25],ht,Lt,c(9418676,{roughness:.2}),0,F);f([H+9,et+1,H+21,bt-1],Lt+4.4,Lt+6.6,x,.5,F);let Ot=f([H+10,et+2,H+20,bt-2],Lt+4,Lt+4.4,gt,0,F);Ot.castShadow=!1;for(let Vt of[et+1.5,bt-1.5])f([H+9,Vt-.4,H+21,Vt+.4],Lt,Lt+5,x,0,F);let zt=l(0,_);pt.mesh.scale.set(1,72,100),pt.mesh.position.set(_+.95,Lt+12,(et+bt)/2),zt.add(pt.mesh)}{let{rod:[H,et],z:L,panels:bt}=ln.curtains,ht=l(1,w),Lt=w+11;p([H,L,Lt],[et,L,Lt],1.2,S,ht);for(let Bt of[H,et])h(new Ne(2.2,16,12),S,Bt,L,Lt,ht);let Mt=u(Je(256,1024,(Bt,kt,Xt)=>{Bt.fillStyle="#6d6762",Bt.fillRect(0,0,kt,Xt),Bt.fillStyle="#f0efed",Bt.fillRect(0,Xt*.26,kt,Xt*.35);for(let k=0;k<9;k++)for(let T=0;T<6;T++){let ut=(T+.5)*kt/6,Ot=Xt*.283+k*Xt*.038;Bt.fillStyle="#4b4844",Bt.beginPath(),Bt.arc(ut,Ot,15,0,7),Bt.fill(),Bt.fillStyle="rgba(0,0,0,.25)",Bt.beginPath(),Bt.arc(ut+10,Ot+7,15,0,7),Bt.fill(),Bt.fillStyle="#ffffff",Bt.beginPath(),Bt.arc(ut+9,Ot+4,15,0,7),Bt.fill()}for(let k of[.23,.61])Bt.fillStyle="#17171a",Bt.fillRect(0,Xt*k,kt,Xt*.033),Bt.fillStyle="#c9c9cc",Bt.fillRect(0,Xt*(k===.23?.228:.643),kt,3)}),{side:Ee});for(let[Bt,kt]of bt){let k=new We(kt-Bt,L+2,50,1),T=k.attributes.position;for(let ut=0;ut<T.count;ut++)T.setZ(ut,Math.sin((T.getX(ut)/(kt-Bt)+.5)*5*Math.PI*2)*3.8);k.computeVertexNormals(),h(k,Mt,(Bt+kt)/2,(L+4)/2+1,Lt,ht)}}{let{x0:H,x1:et,y0:L,y1:bt,d:ht}=ln.sofa,Lt=bt-30,Mt=27,Bt=[22,45];v([[H+2,L+1],[et-1,L+1],[et-1,bt-4],[et-ht+4,bt-4],[et-ht+4,L+ht-3],[H+2,L+ht-3]],7,26,E);for(let[Xt,k]of[[H+14,L+14],[H+14,L+ht-16],[et-ht+14,bt-16],[et-14,bt-16],[et-14,L+14]])f([Xt-6,k-4,Xt+6,k+4],.3,7,S);f([H+2,L+Mt-4,et-ht+1,L+ht-1],...Bt,M,5),f([et-ht+1.5,L+Mt-4,et-Mt+4,L+ht-1],...Bt,M,5);let kt=(L+ht+Lt)/2;for(let[Xt,k]of[[L+ht-.5,kt-.4],[kt+.4,Lt]])f([et-ht+2,Xt,et-Mt+4,k],...Bt,M,5);f([H+2,L,et,L+Mt],24,67,M,6),f([et-Mt,L+4,et,Lt+3],24,67,M,6),f([H+3,L+1,H+78,L+18],60,88,M,6);for(let[Xt,k]of[[kt-74,kt-.4],[kt+.4,kt+74]])f([et-18,Xt,et-1,k],60,88,M,6);f([et-15,L+2,et,kt-75],56,74,M,5),f([H+79,L+1,et-4,L+15],56,74,M,5),f([et-ht,Lt,et-1,bt],7,56,E,6),f([et-ht+6,Lt-2,et-2,bt-1],50,64,M,5)}{let H=u(Je(256,256,Bt=>{Bt.fillStyle="#17181c",Bt.fillRect(0,0,256,256);for(let kt=0;kt<3e3;kt++)Bt.fillStyle=kt%2?"rgba(66,68,78,.28)":"rgba(0,0,0,.3)",Bt.fillRect(o()*256,o()*256,2,5)}),{roughness:1});d(ln.rug.r,ln.rug.r,2.4,H,ln.rug.x,.4,ln.rug.y);let{x:et,y:L,w:bt,l:ht,h:Lt}=ln.table;f([et-23,L-32,et+23,L+32],2.9,7,A),f([et-23,L+8,et+23,L+32],7,26,A),f([et-23,L-32,et+23,L+32],26,29,A);for(let Bt of[-1,1])d(2.2,2.2,Lt-30,S,et,29,L+Bt*21);let Mt=f([et-bt/2,L-ht/2,et+bt/2,L+ht/2],Lt-1,Lt,b);Mt.castShadow=!1;for(let Bt of[-1,1])f([et-bt/2,L+Bt*ht/2-.2,et+bt/2,L+Bt*ht/2+.2],Lt-1,Lt,c(8368296,{roughness:.2})),f([et+Bt*bt/2-.2,L-ht/2,et+Bt*bt/2+.2,L+ht/2],Lt-1,Lt,c(8368296,{roughness:.2}))}let _t={};{let{y:H,z:et,r:L}=ln.clock,bt=l(0,y),ht=L*2+24,Lt=512/ht,Mt=new ue({transparent:!0,depthWrite:!1,roughness:.4,map:Je(512,512,Xt=>{Xt.fillStyle="#4a4e55",Xt.textAlign="center",Xt.textBaseline="middle",["twelve","1","2","three","4","5","six","7","8","nine","10","11"].forEach((k,T)=>{let ut=T*Math.PI/6,Ot=k.length>2;Xt.save(),Xt.translate(256+Math.sin(ut)*L*Lt,256-Math.cos(ut)*L*Lt),(T===0||T===6)&&Xt.rotate(-Math.PI/2),Xt.font=Ot?"700 34px system-ui, sans-serif":`700 ${k==="7"?66:52}px Georgia, serif`,Xt.fillText(k,0,0),Xt.restore()})})}),Bt=h(new We(ht,ht).rotateY(-Math.PI/2),Mt,y-1.2,et,H,bt);Bt.castShadow=!1;let kt=h(new Oe(3.6,3.6,1.6,28).rotateZ(Math.PI/2),S,y-1.6,et,H,bt);kt.castShadow=!1;for(let[Xt,k,T,ut]of[["h",21,1.8,2.8],["m",31,1.3,3.4]]){let Ot=h(new De(.4,k+6,T).translate(0,k/2-3,0),S,y-ut,et,H,bt);Ot.castShadow=!1,_t[Xt]=Ot}}{let{y0:H,y1:et,z0:L,z1:bt}=ln.ac,ht=l(0,y),Lt=c(16053232,{roughness:.25});f([y-21,H,y-.6,et],L+3,bt,Lt,4,ht),f([y-16,H+1,y-.6,et-1],L,L+8,Lt,3,ht),f([y-21.2,H+6,y-18,et-6],L+6.5,L+7.1,c(5593180),0,ht),f([y-19,H+7,y-12,et-7],L+1.6,L+2.6,c(14277339),0,ht)}let rt={};{let H=ln.strip,et=R("lamp","pasek_salon"),L=new ue({color:15132392,roughness:.6,emissive:0}),bt=Lt=>{Lt.rotation.y=Math.PI/4,Lt.castShadow=!1,Lt.userData.keep=Lt.userData.solid=!0};bt(h(new De(2,H.h,1),S,H.x-.7,H.h/2+.3,H.y+.7,et)),bt(h(new De(2.2,H.h,1.4),L,H.x,H.h/2+.3,H.y,et));let ht=(Lt,Mt,Bt)=>{let kt=e-6,Xt=fh(new We(Lt,kt),k=>.12/(.12+(k*Lt/55)**2)*(1-k)**1.2,{to:kt/H.h,spread:.075,tint:Mt?14210772:11065558,strength:.95});return Bt(Xt.mesh,Lt,kt),l(Mt?0:1,Mt?y:w).add(Xt.mesh),Xt};rt.pasek_salon={on:!1,rgb:[255,255,255],power:0,full:H.power,tape:L,glows:[ht(68,0,(Lt,Mt,Bt)=>{Lt.scale.x=-1,Lt.position.set(y-Mt/2,Bt/2,w+.95)}),ht(170,1,(Lt,Mt,Bt)=>{Lt.rotation.y=-Math.PI/2,Lt.position.set(y-.95,Bt/2,w+Mt/2)})]}}{let H=R("lamp","pasek_rtv"),et=new ue({color:15132392,roughness:.6,emissive:0}),L=C.y1-C.y0,bt=h(new De(1.2,L-4,.6).rotateX(Math.PI/2),et,P-5,C.z0-.4,(C.y0+C.y1)/2,H);bt.castShadow=!1;let ht=C.d+95,Lt=45,Mt=fh(new We(ht,L+2*Lt).rotateX(-Math.PI/2),Bt=>{let kt=Bt*ht-(C.d-5);return kt<0?.55+.45*Math.exp(-((kt/16)**2)):1/(1+(kt/20)**2)*(1-kt/100)},{from:-Lt/L,to:1+Lt/L,spread:.07,tint:11775142,strength:1});Mt.mesh.position.set(_+.8+ht/2,.75,(C.y0+C.y1)/2),H.add(Mt.mesh),rt.pasek_rtv={on:!1,rgb:[255,255,255],power:0,full:ln.under.power,tape:et,glows:[Mt]}}let ot=ln.lamp,D=new ue({color:16184302,roughness:.4,emissive:0});{let H=R("room","salon"),et=[],L=ht=>Math.sin(ht*Math.PI)*9,bt=e-13;et.push(h(new Oe(8,8,2.4,36),x,ot.x,e-2,ot.y,H));for(let ht of[-3.5,3.5]){let Lt=new gi(Array.from({length:13},(Mt,Bt)=>{let kt=Bt/6-1;return new nt(ot.x+kt*48,bt,ot.y+L(kt)+ht)}));et.push(h(new Xn(Lt,40,.8,8),S,0,0,0,H),p([ot.x+ht,bt,ot.y+ht*.8],[ot.x+ht,e-2,ot.y+ht*.8],.6,S,H))}for(let ht of[-.84,-.28,.28,.84]){let Lt=ot.x+ht*48,Mt=ot.y+L(ht);et.push(f([Lt-1.5,Mt-6,Lt+1.5,Mt+6],bt-1,bt+1,x,0,H),d(1.4,1.4,5,S,Lt,bt-6,Mt,H)),et.push(d(4.4,4.4,17,D,Lt,bt-23,Mt,H),d(5.6,5.6,19,b,Lt,bt-24.5,Mt,H))}for(let ht of et)ht.castShadow=!1}let I=new Ce;I.visible=!1,a.add(I);let O={};{let H=ln.tree,et=R("lamp","choinka",I),L=c(2639930,{roughness:1,side:Ee,flatShading:!0});d(13,10,22,c(9182244,{roughness:.6}),H.x,.4,H.y,et),d(2.5,3,30,c(5915184),H.x,20,H.y,et);let bt=9,ht=26,Lt=T=>H.r*Math.max(.05,1-((T-ht)/(H.h-ht))**1.15);for(let T=0;T<bt;T++){let ut=ht+(H.h-ht)*T/bt,Ot=Lt(ut),zt=44,Vt=new ds(Ot,30-T*.9,zt,1,!0),Gt=Vt.attributes.position;for(let Tt=0;Tt<Gt.count;Tt++)if(Gt.getY(Tt)<0){let Pt=Tt%(zt+1)%zt,St=(Pt%2?.74:1)*(.9+.1*Math.sin(Pt*2.7+T));Gt.setXYZ(Tt,Gt.getX(Tt)*St,Gt.getY(Tt)+(Pt%2?4:-1.5),Gt.getZ(Tt)*St)}Vt.computeVertexNormals(),h(Vt,L,H.x,ut+12,H.y,et).rotation.y=T*1.3}let Mt=(T,ut,Ot=.93)=>[H.x+Math.cos(ut)*Lt(T)*Ot,T,H.y+Math.sin(ut)*Lt(T)*Ot],Bt=[c(1911902,{roughness:.2,metalness:.3}),c(13225686,{roughness:.2,metalness:.4})];for(let T=0;T<34;T++){let ut=ht+6+(H.h-ht-24)*T/34,[Ot,zt,Vt]=Mt(ut,T*2.4);h(new Ne(3,14,10),Bt[T%2],Ot,zt,Vt,et)}for(let[T,ut,Ot,zt]of[[5,0,1.7,c(11450831,{roughness:.4,metalness:.3})]]){let Vt=Array.from({length:90},(Gt,Tt)=>new nt(...Mt(ht+8+(H.h-ht-20)*Tt/89,ut+Tt/89*T*6.283,.95)));h(new Xn(new gi(Vt),260,Ot,6),zt,0,0,0,et)}let kt=130,Xt=[3101439,15266047].map(T=>{let ut=new Ni(new Ne(1.25,8,6),new hn({color:T,toneMapped:!1}),kt/2);return ut.visible=!1,et.add(ut),ut}),k=new Ue;for(let T=0;T<kt;T++)Xt[T%2].setMatrixAt(T>>1,k.makeTranslation(...Mt(ht+4+(H.h-ht-12)*T/kt,T*2.39996,.99)));d(.2,1.6,12,Bt[1],H.x,H.h,H.y,et),O.choinka=T=>Xt.forEach(ut=>{ut.visible=T})}{let H=R("lamp","domki",I),et=c(15987697,{roughness:.9}),L=new ue({color:8018490,emissive:16754240,emissiveIntensity:0}),bt=(St,Nt,J,yt,Ut,Ct)=>{let qt=C.h+3;f([St-yt/2,Nt-J/2,St+yt/2,Nt+J/2],qt,qt+Ut,Ct,0,H);let Zt=new Pe([[-J/2-1,0],[J/2+1,0],[0,J*.55]].map(me=>new Ft(...me)));h(new Ve(Zt,{depth:yt+2,bevelEnabled:!1}).rotateY(Math.PI/2),et,St-yt/2-1,qt+Ut,Nt,H);for(let me of J>8?[-.25,.25]:[0]){let Wt=f([St+yt/2,Nt+me*J-1,St+yt/2+.3,Nt+me*J+1],qt+Ut*.3,qt+Ut*.75,L,0,H);Wt.castShadow=!1}},ht=_+25,Lt=c(11028538),Mt=c(14203274);for(let St of[C.y1-36,C.y0+18])f([ht-10,St-12,ht+10,St+12],C.h,C.h+3,et,1.2,H);bt(ht-1,C.y1-36,15,11,8,Lt),bt(ht-4,C.y0+12,9,8,7,Mt),bt(ht+1,C.y0+21,8,8,6,Lt),d(.3,2,12,Lt,ht-4,C.h+3,C.y0+20,H);for(let[St,Nt]of[[ht+6,C.y1-27],[ht-5,C.y1-46],[ht+6,C.y0+9]])d(.1,2.6,9,c(3955272),St,C.h+3,Nt,H);O.domki=St=>{L.emissiveIntensity=St?1.4:0};let Bt=c(12098140,{roughness:.45,metalness:.35}),kt=c(15326388,{roughness:.5}),Xt=c(14605014,{roughness:1}),k=c(4874568,{roughness:1}),T=new Pe(Array.from({length:72},(St,Nt)=>{let J=Nt/72*Math.PI*2,yt=Nt%6===0&&Math.abs(Math.cos(J))<.9?.6:1;return new Ft(Math.cos(J)*19*yt,Math.sin(J)*10.5*yt)}));h(new Ve(T,{depth:.3,bevelEnabled:!1}).rotateX(-Math.PI/2).rotateY(Math.PI/2),Bt,ht+5,C.h+.1,187,I);for(let[St,Nt]of[[210,1],[163,-1]]){h(new Ne(1,20,16).scale(4.6,5.6,5),Xt,ht,C.h+5.4,St,I),h(new Ne(1.1,12,10),c(14855574),ht+4.6,C.h+8.4,St,I);for(let Ut of[-3,3])h(new Ne(1.9,14,12),et,ht+6,C.h+1.9,St+Ut,I);let J=new ds(4.9,20,20,8,!0),yt=J.attributes.position;for(let Ut=0;Ut<yt.count;Ut++){let Ct=(yt.getY(Ut)+10)/20;yt.setZ(Ut,yt.getZ(Ut)+Nt*Ct*Ct*1.6)}J.computeVertexNormals(),h(J,et,ht,C.h+18.5,St,I)}for(let[St,Nt,J]of[[195.5,9,9.5],[177,8.5,9]]){let yt=ht+4,Ut=C.h+.4;f([yt-Nt/2,St-Nt/2,yt+Nt/2,St+Nt/2],Ut,Ut+J,Bt,.4,I),f([yt-Nt/2-.15,St-.8,yt+Nt/2+.15,St+.8],Ut,Ut+J+.15,kt,0,I),f([yt-.8,St-Nt/2-.15,yt+.8,St+Nt/2+.15],Ut,Ut+J+.15,kt,0,I);for(let Ct of[-1,1])h(new an(1.5,.4,8,18).rotateX(Ct*.7),kt,yt,Ut+J+1.4,St+Ct*1.4,I).rotation.y=Math.PI/2;for(let Ct=0;Ct<9;Ct++)h(new ds(.9,8,6).translate(0,4,0),k,yt-3,Ut+J-.5,St,I).rotation.set((Ct-4)*.36,0,.25+Ct%3*.2)}for(let[St,Nt,J,yt]of[[1062,62,11542058,8198176],[1070,80,12172482,9277332]]){let Ut=c(J,{roughness:1});for(let Ct of[-4,4])d(1.6,1.8,44,c(yt),St+Ct,.4,Nt,I);h(new Ne(1,18,14).scale(9,13,8),c(6974064),St,54,Nt,I),h(new Ne(6.5,16,12),et,St,66,Nt+3,I),d(.6,7.5,46,Ut,St,70,Nt,I)}let ut=c(11102015,{roughness:1}),Ot=c(14997702,{roughness:1}),zt=c(10194822,{roughness:1}),Vt=c(6175270,{roughness:1}),Gt=c(1513242,{roughness:.4}),Tt=(St,Nt,J,yt,Ut,[Ct,qt,Zt]=[1,1,1])=>h(new Ne(St,20,14).scale(Ct,qt,Zt),Nt,J,yt,Ut,I);ln.moose.forEach(([St,Nt],J)=>{let yt=62-J*5,Ut=J?1:-1;for(let Ct of[-3.4,3.4])p([St+Ct,2,Nt],[St+Ct,yt,Nt],1.3,ut,I),Tt(2.6,Gt,St+Ct,2.2,Nt+1.4,[1,.8,1.5]);Tt(8,J?Ot:ut,St,yt+3,Nt,[1,.7,.85]);for(let Ct=0;Ct<4;Ct++)Tt(8.6-Ct*.7,Ot,St,yt+7+Ct*4.6,Nt,[1,.42,.85]);for(let Ct of[-1,1])p([St+Ct*7,yt+20,Nt],[St+Ct*11.5,yt+8,Nt+3],2.4,Ot,I),Tt(2.4,ut,St+Ct*11.8,yt+6.4,Nt+3.2);for(let Ct of[0,1,2])Tt(.8,Gt,St,yt+8.4+Ct*4.6,Nt+7.2-Ct*.5);Tt(6,ut,St,yt+28,Nt+1,[.95,1.1,.95]),Tt(5.4,ut,St,yt+25,Nt+6,[1.15,.8,1]);for(let Ct of[-1,1])Tt(1.4,et,St+Ct*2.3,yt+31,Nt+5.8),Tt(.7,Gt,St+Ct*2.3,yt+31,Nt+7),p([St+Ct*5,yt+31,Nt],[St+Ct*11,yt+35,Nt],1,Vt,I),p([St+Ct*8.5,yt+33.4,Nt],[St+Ct*9.4,yt+39,Nt],.9,Vt,I);for(let Ct=0;Ct<7;Ct++)d(5.2-Ct*.68,5.6-Ct*.68,3.4,Ct%2?zt:Ot,St+Ut*Ct*Ct*.16,yt+32.5+Ct*3.2,Nt,I);Tt(2.7,Ot,St+Ut*7.5,yt+56,Nt)});{let{x:St,y:Nt,w:J,h:yt}=ln.gift,Ut=c(11866655,{roughness:.45}),Ct=J/2;f([St-Ct,Nt-Ct,St+Ct,Nt+Ct],.4,yt,et,.3,I),f([St-1.4,Nt-Ct-.2,St+1.4,Nt+Ct+.2],.5,yt+.25,Ut,0,I),f([St-Ct-.2,Nt-1.4,St+Ct+.2,Nt+1.4],.5,yt+.25,Ut,0,I);for(let qt of[-1,1])h(new an(3,1,8,20).scale(1.3,.8,1.4),Ut,St+qt*4,yt+2.4,Nt,I).rotation.z=qt*.35}{let{x:St,y:Nt,r:J}=ln.bauble,yt=c(12753466,{roughness:.3,metalness:.5}),Ut=c(12728870,{roughness:.8}),Ct=c(10246708,{roughness:.8}),qt=c(15124900,{roughness:.8}),Zt=Tt(J,new ue({color:15266552,transparent:!0,opacity:.17,roughness:.04,depthWrite:!1}),St,J+.6,Nt);Zt.castShadow=!1;let me=h(new Ne(J,40,28),new oi({transparent:!0,depthWrite:!1,clipping:!0,vertexShader:`#include <clipping_planes_pars_vertex>
varying vec3 n, v; void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-mvPosition.xyz); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`#include <clipping_planes_pars_fragment>
varying vec3 n, v; void main(){
#include <clipping_planes_fragment>
float k = pow(1. - abs(dot(normalize(n), normalize(v))), 3.); gl_FragColor = vec4(.82, .9, .96, k * .55); }`}),St,J+.6,Nt,I);me.castShadow=!1,d(5.4,5.8,7,yt,St,J*2-.6,Nt,I),h(new an(2.4,.5,8,20),yt,St,J*2+8,Nt,I),d(12,13,1.6,et,St,2.6,Nt,I),Tt(8.6,Ut,St,14,Nt,[1,1.25,.9]),Tt(7.2,Ct,St,29,Nt,[1,1.2,.95]),Tt(4.6,qt,St,26.4,Nt+4.4,[1.1,.9,.8]),Tt(2,Ut,St,28.6,Nt+8),Tt(2.6,qt,St,33.6,Nt+5,[.8,1.5,.7]);for(let Wt of[-1,1])Tt(.9,Gt,St+Wt*2.8,31.6,Nt+6.1),Tt(2.4,Ct,St+Wt*7.4,34.5,Nt,[1.3,.7,.5]),p([St+Wt*3,36,Nt],[St+Wt*6,43,Nt],.8,Vt,I),p([St+Wt*4.6,39.6,Nt],[St+Wt*8,41,Nt],.7,Vt,I);Tt(3,c(5012026,{roughness:.9}),St,13,Nt+7,[1.3,.6,.5])}let Pt=l(1,w);I.add(Pt);for(let[St,Nt,J]of[[1022,178,15921646],[1150,182,11739180]]){let yt=new Pe(Array.from({length:14},(Ut,Ct)=>{let qt=Ct*Math.PI/7,Zt=Ct%2?9:27;return new Ft(Math.sin(qt)*Zt,Math.cos(qt)*Zt)}));h(new Ve(yt,{depth:1,bevelEnabled:!0,bevelThickness:3.5,bevelSize:.1,bevelOffset:-4,bevelSegments:1}),c(J,{roughness:.9,flatShading:!0}),St,Nt,w+20,Pt),p([St,Nt+24,w+20.5],[St,228,w+20.5],.2,et,Pt)}}let j={bulb:On(i,ot.x,ot.z,ot.y),on:!1,rgb:[255,255,255],power:0},tt={on:!1,rgb:[255,255,255],power:0},st=()=>{let H=[j,...Object.values(rt),tt];g(j.on?n.eye("salon",j.power*ot.adapt):1,wi(H,.004),s)},ct=(H,et)=>{H.on=!!et;for(let L of H.glows)L.show(et);if(et){let{rgb:L,level:bt}=Qp(et);Object.assign(H,{rgb:L,power:H.full*bt}),H.tape.emissive.setRGB(...L.map(ht=>ht/255),de),H.tape.emissiveIntensity=bt}else H.tape.emissiveIntensity=0;st()},It;return{refreshShadows:j.bulb.refresh,adapt:st,setCeiling(H,et,L=1){Object.assign(j,{on:H,rgb:et,power:ot.power*(.3+.7*L)}),j.bulb.set(H,et,j.power),D.emissive.setRGB(...et.map(bt=>bt/255),de),D.emissiveIntensity=H?.4+.6*L:0,st()},setLamp(H,et,L,bt=1){O[H]?O[H](et):ct(rt[H],et?Array(24).fill((L??[255,255,255]).map(ht=>ht*(.35+.65*bt))):null)},setLeds(H,et){ct(rt[H],et)},setTv(H,et){let L=JSON.stringify([H,et]);if(L===It)return;It=L,Z.map?.dispose();let bt=H===null?null:Kp(H);if(bt){let ht=new Rn(bt);ht.colorSpace=de,ht.anisotropy=8,Z.map||(Z.needsUpdate=!0),Z.map=ht}if(V.material=bt?Z:$,tt.on=G.visible=!!(bt&&et),tt.on){let ht=document.createElement("canvas");ht.width=16,ht.height=9,ht.getContext("2d").drawImage(bt,0,0,16,9);let Lt=document.createElement("canvas");Lt.width=96,Lt.height=54;let Mt=Lt.getContext("2d");Mt.drawImage(ht,0,0,96,54);let Bt=Mt.getImageData(0,0,96,54).data,kt=Array.isArray(et)&&et,{rgb:Xt,level:k}=U((T,ut)=>{if(kt)return kt;let Ot=(Math.min(53,Math.floor((1-ut)*54))*96+Math.min(95,Math.floor(T*96)))*4,zt=[Bt[Ot],Bt[Ot+1],Bt[Ot+2]];return zt.map(Vt=>Vt*Math.min(2.2,200/Math.max(80,...zt)))});Object.assign(tt,{rgb:Xt,power:5*k})}st()},setAquarium(H,et=1){let L=H?.35+.65*et:0;gt.emissiveIntensity=L,it.emissiveIntensity=.7*L,pt.show(H?Array(8).fill([190,235,240].map(bt=>bt*L)):null)},setSeason(H){return I.visible===H?!1:(I.visible=H,j.bulb.refresh(),!0)},setTime(H){let et=H.getMinutes(),L=H.getHours()%12+et/60;_t.m.rotation.x=-et*Math.PI/30,_t.h.rotation.x=-L*Math.PI/6}}}var em=[[5.5,0],[6,5],[8.1,11.2],[11.9,16.6],[16.6,19.8],[21.6,21.4]],qv=[[6.5,0],[7,4.8],[9,10.4],[12.7,15.5],[17.1,18.7],[21.8,20.3]],Yv=[[21.3,22.1],[19.6,22.1],[16.6,21.3],[11.9,18.9],[7.3,14.6],[5,11.6],[3.1,10.7],[0,10.5]],lf={w:8,d:21.8,h:22.1};function nm(i,t){let e=new ue({color:3554624,roughness:.55}),n=l=>new ms(l.map(c=>new Ft(...c))).getPoints(28),s=(l,c)=>new Ve(new Pe([...l,...c]),{depth:lf.w,bevelEnabled:!1}).translate(0,0,-lf.w/2),r=s([new Ft(0,0),...n(em)],n(Yv)),o=s(n(em),n(qv).reverse()),a={};for(let{id:l,x:c,y:u,dir:h,top:f}of zi){a[l]??=new ue({color:15330542,roughness:.35,emissive:0});let d=new Ce;d.position.set(c,f-lf.h,u),d.rotation.y=-h*Math.PI/2,d.userData.tap=["outdoor",l];for(let[p,v]of[[r,e],[o,a[l]]]){let m=new ze(p,v);m.castShadow=m.receiveShadow=!0,d.add(m)}i.add(d)}return{set(l,c,u=[255,226,186],h=1){let f=a[l];if(!f)return;let d=new ee().setRGB(...u.map(v=>v/255),de),p=c?.4+.6*h:0;f.emissive.copy(d),f.emissiveIntensity=p,zi.forEach((v,m)=>{v.id===l&&t.uniforms.uSconceCol.value[m].copy(d).multiplyScalar(p*70)})}}}var zs=i=>i*Math.PI/180,dh=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function sm(i,t,e=0){let n=zs(i-e),s=zs(t);return[Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)]}var Zv={sunny:0,"clear-night":0,windy:.2,partlycloudy:.45,"windy-variant":.6},$v=["rainy","pouring","lightning","lightning-rainy","hail","snowy-rainy","fog"];function rm(i){if(!i||["unavailable","unknown"].includes(i.state))return{clouds:0,wet:!1};let t=i.attributes?.cloud_coverage;return{clouds:typeof t=="number"?t/100:Zv[i.state]??1,wet:$v.includes(i.state)}}function om(i,{clouds:t=0,wet:e=!1}={}){let n=dh(-6,10,i);return{dusk:n,day:n*(e?.78:.95-.08*t),direct:dh(-.6,7,i)*(1-dh(.3,.95,t)),warm:1-dh(1,22,i),clouds:t}}var $n=8,ks=16,Sn=Math.ceil((be.w+2*ks)/$n),ki=Math.ceil((be.d+2*ks)/$n),jv=380,cf=([i,t,e,n],s,r)=>s>=i&&s<e&&r>=t&&r<n,Jv=cr.map(i=>hr.find(({hinge:[t,e]})=>t>=i[0]&&t<=i[2]&&e>=i[1]&&e<=i[3])?.id??Bs.id),Kv=0,am=1,ph=2,lm=3,cm=4,Qv=(()=>{let i=new Uint8Array(Sn*ki),t=new Uint8Array(Sn*ki),e=new Uint8Array(Sn*ki);for(let n=0;n<ki;n++)for(let s=0;s<Sn;s++){let r=(s+.5)*$n-ks,o=(n+.5)*$n-ks,a=s+Sn*n,l=(h,f)=>h<0||f<0||h>be.w||f>be.d||h>gn.x0&&h<gn.x1&&f>gn.y;if(l(r,o)){i[a]=ph;continue}e[a]=[[-16,0],[16,0],[0,-16],[0,16]].some(([h,f])=>l(r+h,o+f))?1:0;let c=cr.findIndex(h=>cf(h,r,o)),u=_i.findIndex(h=>cf(h.rect,r,o));c>=0?(i[a]=cm,t[a]=c):u>=0?(i[a]=lm,t[a]=u):i[a]=ah.some(h=>cf(h,r,o))?Kv:am}return{kind:i,ref:t,skin:e}})(),im=null;function hm(i={},t={}){let{kind:e,ref:n,skin:s}=Qv,r=Sn*ki,o=im??new Float32Array(r),a=new Float32Array(r),l=new Float32Array(r),c=($n/jv)**2;for(let p=0;p<r;p++)if(e[p]===am)a[p]=1;else if(e[p]===lm){let v=_i[n[p]];a[p]=1,l[p]=.5*(1-(i[v.id]??0))*(v.z1-v.z0)/230}else if(e[p]===cm){let v=Jv[n[p]],m=t[v]??0;a[p]=m,v==="wejsciowe"&&(l[p]=.5*m)}let u=[];for(let p=0;p<r;p++)a[p]>0&&u.push(p);for(let p=0;p<500;p++){let v=0;for(let m of u){let g=a[m],_=Math.min(g,a[m-1]),w=Math.min(g,a[m+1]),y=Math.min(g,a[m-Sn]),A=Math.min(g,a[m+Sn]),E=l[m]+_*o[m-1]+w*o[m+1]+y*o[m-Sn]+A*o[m+Sn],x=l[m]+c+_+w+y+A,S=1.965*(E/x-o[m]);o[m]+=S,S>v?v=S:-S>v&&(v=-S)}if(v<2e-5)break}for(let p=0;p<r;p++)a[p]||(o[p]=0);im=o;let h=new Float32Array(r),f=new Float32Array(r),d=new Uint8Array(r);for(let p=0;p<r;p++)(e[p]===ph||s[p])&&(f[p]=1),a[p]>0&&(h[p]=Math.min(1,Math.max(0,o[p])**.75*1.12),d[p]=1),e[p]===ph&&(h[p]=1);for(let p=0;p<4;p++){let v=[];for(let m=1;m<ki-1;m++)for(let g=1;g<Sn-1;g++){let _=g+Sn*m;if(d[_]||e[_]===ph)continue;let w=[_-1,_+1,_-Sn,_+Sn].filter(y=>d[y]);w.length&&v.push([_,w.reduce((y,A)=>y+h[A],0)/w.length])}for(let[m,g]of v)h[m]=g,d[m]=1}return{level:h,open:f}}function um({level:i},[t,e,n,s]){let r=0,o=0;for(let a=e+$n;a<s-$n;a+=$n)for(let l=t+$n;l<n-$n;l+=$n)r+=i[Math.floor((l+ks)/$n)+Sn*Math.floor((a+ks)/$n)],o++;return r/o}function fm(i,t,e){let n=i.getTime()/864e5-10957.5,s=n/36525,r=(280.46646+36000.76983*s)%360,o=zs(357.52911+35999.05029*s),a=(1.914602-.004817*s)*Math.sin(o)+.019993*Math.sin(2*o)+289e-6*Math.sin(3*o),l=zs(r+a-.00569),c=zs(23.439291-.0130042*s),u=Math.asin(Math.sin(c)*Math.sin(l)),h=Math.atan2(Math.cos(c)*Math.sin(l),Math.cos(l)),f=zs((280.46061837+360.98564736629*n+e)%360)-h,d=zs(t),p=Math.asin(Math.sin(d)*Math.sin(u)+Math.cos(d)*Math.cos(u)*Math.cos(f))/Math.PI*180,v=Math.atan2(-Math.sin(f)*Math.cos(u),Math.sin(u)*Math.cos(d)-Math.cos(u)*Math.cos(f)*Math.sin(d))/Math.PI*180,m=p>-1?1.02/Math.tan(zs(p+10.3/(p+5.11)))/60:0;return{azimuth:(v+360)%360,elevation:p+m}}function dm(i,t){i.updateWorldMatrix(!0,!1);let e=new Uint8Array(Sn*ki*4),n=new Qn(e,Sn,ki);n.magFilter=n.minFilter=dn;let s={uDayMap:{value:n},uDayInv:{value:i.matrixWorld.clone().invert()},uDayIn:{value:new ee},uDark:{value:new ee},uDayOut:{value:new ee}},r=f=>f.toFixed(1),o=new WeakSet,a=Se.lights_fragment_begin,l="irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );",c="getDirectionalLightInfo( directionalLight, directLight );";if(!a.includes(l)||!a.includes(c))throw new Error("Inna wersja three: lights_fragment_begin");let u=`vec3 dayN = mat3(uDayInv) * inverseTransformDirection(normal, viewMatrix);
    vec2 dayAt = texture2D(uDayMap, (vDay.xz + dayN.xz * 4.0 + ${r(ks)}) / vec2(${r(Sn*$n)}, ${r(ki*$n)})).rg;
    if (vDay.y > ${r(t-.6)}) dayAt = vec2(1.0);
    vec3 dayLevel = mix(uDark + uDayIn * dayAt.r, uDayOut, dayAt.g);
    `+a.replace(l,l.replace(");",") * dayLevel;")).replace(c,`${c}
      #if UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS
        directLight.color *= dayLevel;
      #endif`),h=f=>{if(!f.isMeshStandardMaterial||o.has(f))return;o.add(f);let d=f.onBeforeCompile,p=f.customProgramCacheKey();f.onBeforeCompile=(v,m)=>{d.call(f,v,m),Object.assign(v.uniforms,s),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uDayInv; varying vec3 vDay;`).replace("#include <project_vertex>",`#include <project_vertex>
          vec4 dayP = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            dayP = instanceMatrix * dayP;
          #endif
          vDay = (uDayInv * modelMatrix * dayP).xyz;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
uniform mat4 uDayInv; uniform sampler2D uDayMap; uniform vec3 uDayIn, uDark, uDayOut; varying vec3 vDay;`).replace("#include <lights_fragment_begin>",u)},f.customProgramCacheKey=()=>p+"|day",f.needsUpdate=!0};return{uniforms:s,cover(f){f.traverse(d=>{for(let p of[d.material].flat())p&&h(p)})},fill({level:f,open:d}){for(let p=0;p<Sn*ki;p++)e[p*4]=f[p]*255,e[p*4+1]=d[p]*255,e[p*4+3]=255;n.needsUpdate=!0}}}function pm(i,t){let e=19,n=()=>(e=e*16807%2147483647)/2147483647,s=6,r=Je(2048,s*96,(d,p,v)=>{let m=v/s;for(let g=0;g<s;g++){d.save(),d.beginPath(),d.rect(0,g*m,p,m),d.clip(),d.fillStyle=["#8c664b","#85604a","#916b4e","#7f5b44","#8a644c","#947052"][g],d.fillRect(0,g*m,p,m);for(let _=0;_<90;_++){let w=n()*p,y=(g+n())*m,A=p*(.08+n()*.3),E=n()*10-5;d.globalAlpha=.12+n()*.3,d.strokeStyle=n()<.62?"#4d3427":"#b18c70",d.lineWidth=.8+n()*(_%9?1.6:5),d.beginPath(),d.moveTo(w,y),d.bezierCurveTo(w+A*.3,y+E,w+A*.7,y-E,w+A,y),d.stroke()}d.restore()}});r.wrapS=Tn;let o=t.apply(new ue({map:r,roughness:.75})),[a,l]=Ta.x,c=(d,p,v,m,g,_,w=.4)=>{let y=m-d,A=g-p,E=_-v,x=new es(y,E,A,3,w),{position:S,uv:M}=x.attributes,b=Math.floor(n()*s),R=n(),C=y>A,P=Math.max(C?A:y,E);for(let B=0;B<S.count;B++){let z=C?S.getX(B):S.getZ(B),Q=(Math.max(C?A:y,E)===E?S.getY(B):C?S.getZ(B):S.getX(B))/P+.5;M.setXY(B,z/330+R,(b+.04+Q*.92)/s)}i(x,o).position.set((d+m)/2,(v+_)/2,(p+g)/2)};for(let[d,p,v,m,g]of Ta.levels){let _=(p-d)/g;for(let y=0;y<g;y++){let A=y===g-1;c(a,d+y*_+.25,v-(A?3.4:2.4),l,d+(y+1)*_-.25+(A?1.2:0),v,A?1.6:.4)}c(a,p-2,m,l,p-.4,v-3);let w=Math.max(d,be.d);for(let y of[a-.6,l-1])c(y,w,m,y+1.6,p-.4,v-2.6)}let u=gn.y,h=Ta.levels[0][2],f=h+Ta.skirting;for(let[d,p]of[[a,698],[798.5,l]])c(d,u,h,p,u+1.8,f);c(a,u+1.8,h,a+1.8,be.d,f),c(l-1.8,u+1.8,h,l,be.d,f)}function mm(i,t){let e=41,n=()=>(e=e*16807%2147483647)/2147483647,s=4,[r,o]=zn.x,a=o-r,l=Je(1024,s*256,(m,g)=>{for(let _=0;_<s;_++){let w=_*256;m.fillStyle=["#8f5a49","#895546","#94604e","#8c5848"][_],m.fillRect(0,w,g,256);for(let y=0;y<260;y++)m.globalAlpha=.05+n()*.12,m.fillStyle=n()<.5?"#5d372c":"#b98672",m.fillRect(n()*g,w+n()*256,30+n()*160,1+n()*2);m.globalAlpha=1;for(let y=0;y<17;y++){let A=w+11+y*6.3;m.fillStyle="#4a2a21",m.fillRect(0,A,g,2.6),m.fillStyle="rgba(214,166,146,.35)",m.fillRect(0,A+2.6,g,.9)}m.fillStyle="#24130e",m.fillRect(0,w,g,10),m.fillRect(0,w+118,g,12)}});l.wrapS=Tn,l.anisotropy=16;let c=t.apply(new ue({map:l,roughness:.8})),u=t.apply(new ue({color:1907224,roughness:1})),h=[],f=(m,g,_,w,y,A,E=.3)=>{let x=w-m,S=y-g,M=A-_,b=new es(x,M,S,2,E),{position:R,normal:C,uv:P}=b.attributes,B=Math.floor(n()*s),z=n();for(let Q=0;Q<R.count;Q++){let $=S>5&&x>5,V=($?C.getY(Q)>.9:Math.abs(C.getY(Q))<.5)?.02+($?R.getZ(Q)/S+.5:R.getY(Q)/M+.5)*.46:.6+(R.getY(Q)/M+.5)*.3;P.setXY(Q,(x>S?R.getX(Q):R.getZ(Q))/200+z,1-(B+V)/s)}h.push(b.translate((m+w)/2,(_+A)/2,(g+y)/2))};rf.forEach(([m,g])=>f(r,m,zn.top-zn.thick,o,g,zn.top));let d=rf.at(-1)[0],p=zn.gap,v=zn.thick;f(r-p-v,d-p-v,Fs,o+p+v,d-p,zn.top);for(let m of[r-p-v,o+p])f(m,d-p,Fs,m+v,-.2,zn.top);i(ns(h),c),i(new De(a+2*p,1,p-d),u).position.set((r+o)/2,zn.top-v-3,(d-p)/2)}function gm(i,t){let e=[...i,...t],n=(p,v)=>[...new Set(e.flatMap(m=>[m[p],m[v]]))].sort((m,g)=>m-g),s=n("x0","x1"),r=n("y0","y1"),o=n("z0","z1"),a=s.length-1,l=r.length-1,c=o.length-1,u=new Array(a*l*c).fill(null),h=(p,v,m)=>p<0||v<0||m<0||p>=a||v>=l||m>=c?null:u[p+a*(v+l*m)],f=(p,v)=>{let m=s.indexOf(p.x0),g=s.indexOf(p.x1),_=r.indexOf(p.y0),w=r.indexOf(p.y1),y=o.indexOf(p.z0),A=o.indexOf(p.z1);for(let E=y;E<A;E++)for(let x=_;x<w;x++)for(let S=m;S<g;S++)u[S+a*(x+l*E)]=v};i.forEach(p=>f(p,p.tag)),t.forEach(p=>f(p,null));let d=[];for(let p=0;p<c;p++)for(let v=0;v<l;v++)for(let m=0;m<a;m++){let g=h(m,v,p);if(g===null)continue;let[_,w,y,A,E,x]=[s[m],s[m+1],r[v],r[v+1],o[p],o[p+1]],S=(M,b)=>{h(m+M[0],v+M[1],p+M[2])===null&&d.push({tag:g,dir:M,pts:b})};S([1,0,0],[[w,y,E],[w,A,E],[w,A,x],[w,y,x]]),S([-1,0,0],[[_,A,E],[_,y,E],[_,y,x],[_,A,x]]),S([0,1,0],[[w,A,E],[_,A,E],[_,A,x],[w,A,x]]),S([0,-1,0],[[_,y,E],[w,y,E],[w,y,x],[_,y,x]]),S([0,0,1],[[_,y,x],[w,y,x],[w,A,x],[_,A,x]]),S([0,0,-1],[[_,A,E],[w,A,E],[w,y,E],[_,y,E]])}return d}var Ca=([i,t,e,n],s,r,o)=>({x0:i,y0:t,x1:e,y1:n,z0:s,z1:r,tag:o});function hf(i){let t=[[0,0,1316,862],[0,862,383.5,be.d],[383.5,862,932.5,894],[932.5,862,1316,be.d]],e=[...Fp.map(([s,r,o,a,l])=>Ca([s,r,o,a],Fs,l,"deck")),...t.map(s=>Ca(s,Fs,0,"wall")),...ah.map(s=>Ca(s,0,i,"wall"))],n=[...cr.map(s=>Ca(s,0,Un,null)),..._i.map(s=>Ca(s.rect,s.z0,s.z1,null))];return gm(e,n)}var{over:Dn,soffit:ii}=ni,kn=be.w,Nn=be.d,uo=[...ur,...Bp],mh=uo.length,xm=([i,t,e])=>new ee().setRGB(i/255,t/255,e/255,de);function _m(i){i.updateWorldMatrix(!0,!1);let t={uOutside:{value:0},uPlanInv:{value:i.matrixWorld.clone().invert()},uLampPos:{value:uo.map(n=>new nt(n.x,ii,n.y))},uLampCol:{value:uo.map(()=>new ee(0,0,0))},uIcicles:{value:0},uSconcePos:{value:zi.map(n=>new nt(n.x,n.top-7.5,n.y+n.dir*16))},uSconceCol:{value:zi.map(()=>new ee(0,0,0))}};return{uniforms:t,apply:n=>(n.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uPlanInv; varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <project_vertex>",`#include <project_vertex>
          mat4 toPlan = uPlanInv * modelMatrix;
          vPlan = (toPlan * vec4(transformed, 1.0)).xyz; vPlanN = mat3(toPlan) * objectNormal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uOutside, uIcicles; uniform vec3 uLampPos[${mh}]; uniform vec3 uLampCol[${mh}];
          uniform vec3 uSconcePos[${zi.length}]; uniform vec3 uSconceCol[${zi.length}];
          varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          bool inRecess = vPlan.x > ${(gn.x0-1).toFixed(1)} && vPlan.x < ${(gn.x1+1).toFixed(1)} && vPlan.z > ${(gn.y-20).toFixed(1)};
          bool outer = vPlan.x < 20.0 || vPlan.x > ${(kn-20).toFixed(1)} || vPlan.z < 20.0 || vPlan.z > ${(Nn-20).toFixed(1)} || inRecess;
          if (uOutside > 0.5 && outer && vPlan.y < ${ii.toFixed(1)}) {
            vec3 n = normalize(vPlanN), sum = vec3(0.0);
            for (int i = 0; i < ${mh}; i++) {
              vec3 l = uLampPos[i] - vPlan; float d = length(l) + 0.001; l /= d;
              sum += uLampCol[i] * smoothstep(0.70, 0.97, l.y) * max(dot(n, l), 0.0) / (d + 25.0);
            }
            sum *= n.y > 0.5 ? 0.4 : 1.0;          // posadzka tarasu i ganku
            sum += vec3(0.62, 0.8, 1.0) * uIcicles * smoothstep(${(ii-173).toFixed(1)}, ${(ii-8).toFixed(1)}, vPlan.y) * (1.0 - abs(n.y));
            totalEmissiveRadiance += diffuseColor.rgb * sum;
          }
          // kinkiety: miękka plama na ścianie i na deskach przed nią, widoczna też w widoku wnętrza
          if (outer && vPlan.y < ${ii.toFixed(1)}) {
            vec3 n = normalize(vPlanN);
            for (int i = 0; i < ${zi.length}; i++) {
              vec3 l = uSconcePos[i] - vPlan; float d = length(l) + 0.001;
              totalEmissiveRadiance += diffuseColor.rgb * uSconceCol[i] * max(dot(n, l / d), 0.0) / (d + 25.0) / (1.0 + d * d / 32000.0);
            }
          }`)},n.customProgramCacheKey=()=>"wash",n)}}function ym({wash:i,oak:t,wallHeight:e}){let n=new Ce,s=(Z,V,q=!0)=>{let W=new ze(Z,V);return W.castShadow=W.receiveShadow=q,n.add(W),W},r=(Z,V,q)=>{let W=document.createElement("canvas");W.width=Z,W.height=V,q(W.getContext("2d"));let Y=new Rn(W);return Y.colorSpace=de,Y.wrapS=Y.wrapT=Tn,Y.anisotropy=16,Y},o=new ue({color:3488320,roughness:.6}),a=Math.max(ni.fascia,e-25),l=Math.tan(vn.degToRad(ni.pitch)),c=Dn+6,u=Nn/2+c,h=a-6*l+1,f=h+u*l,d=[-c,h,-c],p=[kn+c,h,-c],v=[kn+c,h,Nn+c],m=[-c,h,Nn+c],g=[-c+u,f,Nn/2],_=[kn+c-u,f,Nn/2];{let Z=r(512,512,pt=>{let _t=11,rt=()=>(_t=_t*16807%2147483647)/2147483647;for(let ot=0;ot<4;ot++)for(let D=0;D<4;D++){let I=D*128,O=ot*128,j=(rt()-.5)*7,tt=pt.createLinearGradient(I,0,I+128,0);for(let[ct,It]of[[0,34],[.12,44],[.38,72],[.62,60],[.88,42],[1,32]])tt.addColorStop(ct,`rgb(${It+j},${It+4+j},${It+10+j})`);pt.fillStyle=tt,pt.fillRect(I,O,128,128);let st=pt.createLinearGradient(0,O,0,O+128);st.addColorStop(0,"rgba(0,0,0,.55)"),st.addColorStop(.16,"rgba(0,0,0,.08)"),st.addColorStop(.85,"rgba(255,255,255,.03)"),st.addColorStop(1,"rgba(255,255,255,.14)"),pt.fillStyle=st,pt.fillRect(I,O,128,128)}}),V=[],q=[],W=Math.cos(vn.degToRad(ni.pitch)),Y=(pt,_t,rt)=>{for(let ot=1;ot<pt.length-1;ot++)for(let D of[pt[0],pt[ot],pt[ot+1]])V.push(...D),q.push(_t(D)/120,rt(D)/W/140)};Y([m,v,_,g],pt=>pt[0],pt=>Nn+c-pt[2]),Y([p,d,g,_],pt=>pt[0],pt=>pt[2]+c),Y([d,m,g],pt=>pt[2],pt=>pt[0]+c),Y([v,p,_],pt=>pt[2],pt=>kn+c-pt[0]);let K=new Be;K.setAttribute("position",new fe(V,3)),K.setAttribute("uv",new fe(q,2)),K.computeVertexNormals(),s(K,new ue({map:Z,roughness:.6,side:Ee,shadowSide:Ee}));for(let[pt,_t]of[[g,_],[d,g],[m,g],[p,_],[v,_]]){let rt=new nt(...pt),ot=new nt(..._t),D=rt.distanceTo(ot),I=s(new tr(8,D,4,12),o);I.position.copy(rt).add(ot).multiplyScalar(.5),I.quaternion.setFromUnitVectors(new nt(0,1,0),ot.sub(rt).normalize())}let[G,U,F,at]=ni.chimney,it=Math.max(ni.chimneyTop,f+15),gt=(pt,_t,rt,ot)=>s(new De(F-G+pt,_t,at-U+pt),ot).position.set((G+F)/2,rt,(U+at)/2);gt(0,200,it-106,o),gt(8,6,it-3,o)}let w=(Z,V)=>{let q=new Z;return q.moveTo(-V,-V),q.lineTo(kn+V,-V),q.lineTo(kn+V,Nn+V),q.lineTo(-V,Nn+V),q.closePath(),q};{let Z=w(Pe,Dn+2);Z.holes.push(w(Fn,Dn-.5)),s(new Ve(Z,{depth:a-ii+1,bevelEnabled:!1}).rotateX(Math.PI/2),o).position.y=a}{let Z=r(500,512,Y=>{for(let K=0;K<5;K++)Y.drawImage(t,K*37,0,100,256,K*100,0,100,512),Y.fillStyle="rgba(60,32,8,.75)",Y.fillRect(K*100,0,5,512),Y.fillStyle="rgba(255,225,170,.25)",Y.fillRect(K*100+5,0,3,512)}),V=new ue({map:Z,roughness:.6}),q=(Y,K)=>{let G=new Si(new Pe(Y.map(at=>new Ft(...at)))).rotateX(Math.PI/2),U=G.attributes.position,F=G.attributes.uv;for(let at=0;at<U.count;at++){let it=U.getX(at),gt=U.getZ(at);F.setXY(at,(K?gt:it)/50,(K?it:gt)/200)}s(G,V).position.y=ii};q([[-Dn,-Dn],[kn+Dn,-Dn],[kn,0],[0,0]],!0),q([[0,Nn],[gn.x0,Nn],[gn.x0,gn.y],[gn.x1,gn.y],[gn.x1,Nn],[kn,Nn],[kn+Dn,Nn+Dn],[-Dn,Nn+Dn]],!0),q([[-Dn,-Dn],[0,0],[0,Nn],[-Dn,Nn+Dn]],!1),q([[kn,0],[kn+Dn,-Dn],[kn+Dn,Nn+Dn],[kn,Nn]],!1),s(new We(kn-8,gn.y-8).rotateX(Math.PI/2),new ue({color:16052974,roughness:1}),!1).position.set(kn/2,e-1.5,gn.y/2)}let y=new ee(10131600),A=new Ni(new Oe(1,1,1,20),new hn,mh),E=new Ni(new Oe(6,6,1,24),o,ur.length),x=new Ue;uo.forEach((Z,V)=>{let q=V<ur.length?4.4:2.4;A.setMatrixAt(V,x.makeScale(q,1.6,q).setPosition(Z.x,ii-.6,Z.y)),A.setColorAt(V,y),V<ur.length&&E.setMatrixAt(V,x.makeTranslation(Z.x,ii-.4,Z.y))}),A.frustumCulled=E.frustumCulled=!1,n.add(A,E);let S=r(64,64,Z=>{let V=Z.createRadialGradient(32,32,0,32,32,32);V.addColorStop(0,"rgba(255,255,255,1)"),V.addColorStop(.18,"rgba(255,255,255,.75)"),V.addColorStop(.45,"rgba(255,255,255,.16)"),V.addColorStop(1,"rgba(255,255,255,0)"),Z.fillStyle=V,Z.fillRect(0,0,64,64)}),M=1/Math.tan(vn.degToRad(12)),b=(Z,V,q)=>{let W=new Be().setAttribute("position",new fe(Z.flat(),3));q&&W.setAttribute("color",new fe(new Float32Array(Z.length*3),3));let Y=new Wo(W,new Kr({map:S,size:V*M,vertexColors:!!q,color:q?16777215:14281215,transparent:!0,depthWrite:!1,blending:xs}));return Y.renderOrder=5,Y},R=b(uo.map(Z=>[Z.x,ii-3,Z.y]),26,!0);n.add(R);let C=new Ce,P=new Ce;{let Z=5,V=()=>(Z=Z*16807%2147483647)/2147483647,q=[],W=[],Y=[];hh.forEach((K,G)=>{let U=hh[(G+1)%hh.length];q.push(K.x,ii,K.y,U.x,ii,U.y,K.x,ii,K.y,K.x,ii-K.len,K.y);for(let F=5;F<=K.len;F+=5.5)(V()<.1?Y:W).push([K.x+V()*2-1,ii-F,K.y+V()*2-1])}),C.add(new Vo(new Be().setAttribute("position",new fe(q,3)),new Jr({color:12897492,transparent:!0,opacity:.55}))),P.add(b(W,7),b(Y,17)),C.add(P),n.add(C)}let B=(Z,V,q,W)=>{A.setColorAt(Z,V?q.clone().lerp(new ee(1,1,1),.55):y),i.uniforms.uLampCol.value[Z].copy(q).multiplyScalar(V?W:0);let Y=V?q:new ee(0,0,0);R.geometry.attributes.color.setXYZ(Z,Y.r,Y.g,Y.b)},z=()=>{A.instanceColor.needsUpdate=!0,R.geometry.attributes.color.needsUpdate=!0},Q={season:!1,sople:!1},$=()=>{C.visible=Q.season,P.visible=Q.sople,i.uniforms.uIcicles.value=Q.season&&Q.sople?.18:0};return $(),{group:n,set(Z,V,q=[255,214,165],W=1){if(Z==="sople"){Q.sople=V,$();return}uo.forEach((Y,K)=>{let G=K<ur.length;(G?Y.group!==Z:Z!=="led_front")||B(K,V,xm(q),(G?190:260)*(.25+.75*W))}),z()},setLeds(Z){Z.forEach((V,q)=>B(ur.length+q,Math.max(...V)>6,xm(V),260)),z()},setSeason(Z){Q.season=Z,$()}}}function uf(i,t,e=30){let n=null,s=e;for(let{id:r,rect:[o,a,l,c]}of Mi){let u=Math.hypot(Math.max(o-i,0,i-l),Math.max(a-t,0,t-c));u<s&&(s=u,n=r)}return n}function gh(i){let{rect:t}=Mi.find(n=>n.id===i),e=[0,1,2,3].map(n=>{let s=n%2,r=1-s,o=n<2?-1:1,a=Mi.filter(c=>c.id!==i&&c.rect[r]<t[r+2]&&c.rect[r+2]>t[r]).map(c=>o*(c.rect[(n+2)%4]-t[n])).filter(c=>c>=0),l=o<0?t[n]:(s?be.d:be.w)-t[n];return Math.abs(Math.min(32,l,...a))});return{rect:t,walls:e}}var Hs=nt,vm=["pasek_salon","pasek_rtv","choinka","domki"];for(let i of["clipping_planes_pars_vertex","clipping_planes_pars_fragment"])Se[i]=Se[i].replace(/(?<!centroid )varying vec3 vClipPosition/,"centroid varying vec3 vClipPosition");async function bm(i){let t=await new sa().loadAsync(i);return t.colorSpace=de,t.anisotropy=16,t}function Sm(i,t){let{wallHeight:e,elevation:n,azimuth:s,labels:r,names:o={},mirror:a,interactive:l,onTap:c,onZoom:u,orientation:h}=t,f=new th({antialias:!0,alpha:!0});f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.shadowMap.enabled=!0,f.shadowMap.type=ir,i.appendChild(f.domElement),f.domElement.style.display="block";let d=new Qs,p=new Ce;p.position.set(-be.w/2,0,-be.d/2);let v=new Ce;v.add(p),a&&(v.scale.x=-1),d.add(v);let m=_m(p),g={},_={eye:(X,lt)=>Math.min(1,1/((g[X]??1)+lt))},w=new Map,y=(X,lt={})=>{let xt=X+JSON.stringify(lt);return w.has(xt)||w.set(xt,new ue({color:X,roughness:.8,...lt})),w.get(xt)},A=(X,lt,xt=!0)=>{let vt=new ze(X,lt);return vt.castShadow=vt.receiveShadow=xt,p.add(vt),vt};{let X=[],lt=[],xt=[],vt=new ee;for(let{tag:mt,dir:Et,pts:At}of hf(e)){let Ht=Math.max(...At.map(Jt=>Jt[2]));mt==="deck"?vt.set(Et[2]>0?11117723:9209727):Et[2]>0&&Ht===e?vt.set(4014924):Ht===0&&Et[2]>0?vt.set(9402979):Ht<=0?vt.set(10130570):vt.set(15855336);let $t=[At[0],At[3],At[2],At[1]];for(let Jt of[0,1,2,0,2,3])X.push($t[Jt][0],$t[Jt][2],$t[Jt][1]),lt.push(Et[0],Et[2],Et[1]),xt.push(vt.r,vt.g,vt.b)}let ft=new Be;ft.setAttribute("position",new fe(X,3)),ft.setAttribute("normal",new fe(lt,3)),ft.setAttribute("color",new fe(xt,3)),A(ft,m.apply(new ue({vertexColors:!0,roughness:.9})))}let E=X=>{let ft=document.createElement("canvas");ft.width=2*525,ft.height=1750;let mt=ft.getContext("2d"),Et=31,At=()=>(Et=Et*16807%2147483647)/2147483647;for(let $t=0;$t<10;$t++)for(let Jt=0;Jt<2;Jt++){let se=Jt*525,ce=(9-$t)*175;mt.save(),mt.beginPath(),mt.rect(se,ce,525,175),mt.clip(),mt.fillStyle=X.base,mt.fillRect(se,ce,525,175);for(let ae=0;ae<16;ae++){mt.save(),mt.translate(se+At()*525,ce+At()*175),mt.scale(525*(.08+At()*.2),175*(.15+At()*.35));let re=mt.createRadialGradient(0,0,0,0,0,1),ge=At()<.5?"120,114,108":"230,227,222";re.addColorStop(0,`rgba(${ge},.16)`),re.addColorStop(1,`rgba(${ge},0)`),mt.fillStyle=re,mt.fillRect(-1,-1,2,2),mt.restore()}if(X.waves==="all"||$t>=4&&$t<7)for(let ae=0;ae<9;ae++){let re=ce+(ae+.5)*175/9,ge=3+At()*4,ke=At()*6;for(let[Ae,sn]of[[0,"rgba(95,89,83,.28)"],[4,"rgba(255,253,248,.3)"]]){mt.beginPath();for(let Me=0;Me<=525;Me+=15)mt.lineTo(se+Me,re+Ae+Math.sin(Me/60+ke)*ge+Math.sin(Me/23+ke*2)*1.5);mt.strokeStyle=sn,mt.lineWidth=3,mt.stroke()}}mt.restore()}mt.fillStyle=X.joint;for(let $t=0;$t<=10;$t++)mt.fillRect(0,$t*175-2,2*525,4);for(let $t=0;$t<=2;$t++)mt.fillRect($t*525-2,0,4,1750);let Ht=new Rn(ft);return Ht.colorSpace=de,Ht.wrapS=Ht.wrapT=Tn,Ht.anisotropy=8,Ht},x=X=>new ue({map:E(X),roughness:.45,side:Ee}),S=x({base:"#dedbd6",joint:"#6f6962"}),M=x({base:"#aba7a2",joint:"#7c7771",waves:"all"}),b=({room:X,n:lt,at:xt,span:[vt,ft],joint:mt,door:Et,z:[At,Ht]=[0,e-.2],zJoint:$t=0},Jt)=>{let se=lt==="n"||lt==="s",ce=lt==="s"||lt==="e"?1:-1,ae=Et?[[Et[1],At],[ft,At],[ft,Ht],[vt,Ht],[vt,Un],[Et[1],Un]]:[[vt,At],[ft,At],[ft,Ht],[vt,Ht]],re=new Si(new Pe(ae.map(([_e,Ze])=>new Ft(_e,Ze)))),{position:ge,uv:ke,normal:Ae}=re.attributes,sn=xt+ce*.4;for(let _e=0;_e<ge.count;_e++){let Ze=ge.getX(_e),He=ge.getY(_e);ke.setXY(_e,(Ze-mt)/150,(He-$t)/250),se?(ge.setXYZ(_e,Ze,He,sn),Ae.setXYZ(_e,0,0,ce)):(ge.setXYZ(_e,sn,He,Ze),Ae.setXYZ(_e,ce,0,0))}let Me=A(re,Jt,!1);return Me.receiveShadow=!0,Me.userData.tap=["room",X],{m:Me,wall:[se?1:0,xt]}};for(let X of Up){let{m:lt,wall:xt}=b(X,S);lt.userData.wall=xt}let R=[S,M];{let{room:X,rect:[lt,xt,vt,ft],h:mt}=Ea,Et=A(new De(vt-lt,mt,ft-xt),y(10131089));Et.position.set((lt+vt)/2,mt/2,(xt+ft)/2),Et.userData.tap=["room",X],b({room:X,n:"w",at:lt,span:[xt,ft],joint:ft-75,z:[0,mt],zJoint:mt},M),b({room:X,n:"s",at:ft,span:[lt,vt],joint:lt,z:[0,mt],zJoint:mt},M);let At=M.clone();At.color.setScalar(.8);let Ht=new We(vt-lt,ft-xt).rotateX(-Math.PI/2).translate((lt+vt)/2,mt+.1,(xt+ft)/2);for(let se=0,ce=Ht.attributes.position;se<ce.count;se++)Ht.attributes.uv.setXY(se,(ce.getZ(se)-(ft-75))/150,(ce.getX(se)-lt+3)/250);R.push(At);let $t=A(Ht,At,!1);$t.receiveShadow=!0,$t.userData.tap=["room",X],A(new De(1.2,1.2,ft-xt),new ue({color:14210252,roughness:.35,metalness:.3})).position.set(lt,mt,(xt+ft)/2)}let C=kp({root:p,mat:y,wallHeight:e,ambient:_,surfaces:R}),P={gres:{seed:41,tones:["#a8a29e","#a19b97","#aea9a5","#9b9591","#a6a19e"],dark:"98,90,85",light:"205,201,197",grain:["#776d66","#dbd6d0"],knots:.25,joint:"#2c2322",jointPx:6},panel:{seed:97,tones:["#c3bbb0","#bdb5aa","#c9c1b6","#b8b0a5","#c1b9ae"],dark:"118,107,95",light:"226,220,211",grain:["#8b7f72","#e6e0d6"],knots:.55,joint:"#4a4139",jointPx:4}},B=240,z=X=>{let xt=2048/B,vt=document.createElement("canvas");vt.width=vt.height=2048;let ft=vt.getContext("2d"),mt=X.seed,Et=()=>(mt=mt*16807%2147483647)/2147483647,At=20*xt,Ht=120*xt,$t=X.tones,Jt=document.createElement("canvas");Jt.width=Math.ceil(At),Jt.height=Math.ceil(Ht);let se=Jt.getContext("2d");for(let ce=0;ce<12;ce++)for(let ae=0;ae<2;ae++){se.globalAlpha=1,se.fillStyle=$t[Math.floor(Et()*$t.length)],se.fillRect(0,0,At,Ht);for(let ge=0;ge<9;ge++){let ke=Et()*At,Ae=Et()*Ht,sn=At*(.08+Et()*.2),Me=Ht*(.12+Et()*.3);se.save(),se.translate(ke,Ae),se.scale(sn,Me);let _e=se.createRadialGradient(0,0,0,0,0,1),Ze=Et()<.62;_e.addColorStop(0,`rgba(${Ze?X.dark:X.light},.22)`),_e.addColorStop(1,`rgba(${Ze?X.dark:X.light},0)`),se.fillStyle=_e,se.fillRect(-1,-1,2,2),se.restore()}for(let ge=0;ge<170;ge++){let ke=Et()*At,Ae=Et()*Ht,sn=Ht*(.05+Et()*.3),Me=Et()*6-3;se.globalAlpha=.08+Et()*.18,se.strokeStyle=X.grain[Et()<.7?0:1],se.lineWidth=.6+Et()*1.1,se.beginPath(),se.moveTo(ke,Ae),se.quadraticCurveTo(ke+Me,Ae+sn/2,ke,Ae+sn),se.stroke()}if(Et()<X.knots){let ge=At*(.25+Et()*.5),ke=Ht*(.1+Et()*.8);for(let Ae=4;Ae>0;Ae--)se.globalAlpha=.08,se.fillStyle="#5d524b",se.beginPath(),se.ellipse(ge,ke,Ae*2.2,Ae*5,0,0,7),se.fill()}let re=(ce%2*40+ae*120)*xt;for(let ge of[re,re-2048])ft.drawImage(Jt,ce*At,ge),ft.fillStyle=X.joint,ft.fillRect(ce*At,ge-X.jointPx/2,At,X.jointPx)}ft.fillStyle=X.joint;for(let ce=0;ce<=12;ce++)ft.fillRect(ce*At-X.jointPx/2,0,X.jointPx,2048);return vt},Q={marmur:{seed:23,origin:[804,852],base:["#e9e5e0","#e6e2dd","#ebe8e3"],joint:"#6b645c",jointPx:5},beton:{seed:61,origin:[600,804],base:["#b4afa9","#b1aca6","#b7b2ac"],joint:"#4d4843",jointPx:5},jasny:{seed:13,origin:[152,312],base:["#d8d2c9","#d5cfc6","#dbd5cc"],joint:"#5a5048",jointPx:5},bialy:{seed:7,origin:[872,675.5],base:["#e8e5e0"],joint:"#4a3a30",jointPx:5}},$=(X,lt)=>{let ft=document.createElement("canvas");ft.width=ft.height=2048;let mt=ft.getContext("2d"),Et=lt.seed,At=()=>(Et=Et*16807%2147483647)/2147483647,Ht=(Jt,se,ce,ae,re,ge)=>{mt.save(),mt.translate(Jt,se),mt.scale(ce,ae);let ke=mt.createRadialGradient(0,0,0,0,0,1);ke.addColorStop(0,`rgba(${re},${ge})`),ke.addColorStop(1,`rgba(${re},0)`),mt.fillStyle=ke,mt.fillRect(-1,-1,2,2),mt.restore()},$t=(Jt,se,ce,ae,re)=>{let ge=ce,ke=[],Ae=[],sn=Math.ceil(ae/9);for(let Me=0;Me<=sn;Me++){let _e=Math.sin(Math.PI*Me/sn),Ze=re*_e*(.35+At()*.65)+.6;ce+=(At()-.5)*.7+(ge-ce)*.25,Jt+=Math.cos(ce)*9,se+=Math.sin(ce)*9;let He=-Math.sin(ce),rn=Math.cos(ce);ke.push([Jt+He*Ze,se+rn*Ze]),Ae.unshift([Jt-He*Ze*.6,se-rn*Ze*.6])}mt.beginPath(),[...ke,...Ae].forEach(([Me,_e],Ze)=>Ze?mt.lineTo(Me,_e):mt.moveTo(Me,_e)),mt.closePath(),mt.fillStyle="rgba(168,154,142,.55)",mt.fill(),mt.beginPath(),ke.forEach(([Me,_e],Ze)=>Ze?mt.lineTo(Me,_e):mt.moveTo(Me,_e)),mt.strokeStyle="rgba(128,108,94,.6)",mt.lineWidth=1.8,mt.stroke()};for(let Jt=0;Jt<4;Jt++)for(let se=0;se<4;se++){let ce=Jt*512,ae=se*512;if(mt.save(),mt.beginPath(),mt.rect(ce,ae,512,512),mt.clip(),mt.fillStyle=lt.base[Math.floor(At()*lt.base.length)],mt.fillRect(ce,ae,512,512),X==="marmur"){let re=(At()<.7?.95:2.2)+(At()-.5)*.4;$t(ce+At()*512*.45,ae-10,re,512*(.8+At()*.6),13),At()<.75&&$t(ce+At()*512,ae+At()*512*.4,re+.3,512*(.4+At()*.5),7);for(let ge=0;ge<2;ge++)$t(ce+At()*512,ae+At()*512,re-.8+At(),512*(.2+At()*.4),1.5)}else if(X==="beton"){for(let re=0;re<26;re++)Ht(ce+At()*512,ae+At()*512,512*(.08+At()*.25),512*(.06+At()*.18),At()<.5?"128,119,110":"214,208,199",.09);mt.fillStyle="rgba(96,88,80,.22)";for(let re=0;re<160;re++)mt.fillRect(ce+At()*512,ae+At()*512,1.5,1.5)}mt.restore()}mt.fillStyle=lt.joint;for(let Jt=0;Jt<=4;Jt++)mt.fillRect(Jt*512-lt.jointPx/2,0,lt.jointPx,2048),mt.fillRect(0,Jt*512-lt.jointPx/2,2048,lt.jointPx);return ft},Z=X=>{let lt=new Rn(P[X]?z(P[X]):$(X,Q[X]));return lt.colorSpace=de,lt.wrapS=lt.wrapT=Tn,lt.anisotropy=8,lt},V=Object.fromEntries([...Object.keys(P),...Object.keys(Q)].map(X=>[X,Z(X)])),q=new Map;for(let X of Mi){let[lt,xt,vt,ft]=X.rect,Et=[X.poly||[[lt,xt],[vt,xt],[vt,ft],[lt,ft]],...(X.progi||[]).map(([ge,ke,Ae,sn])=>[[ge,ke],[Ae,ke],[Ae,sn],[ge,sn]])],At=new Si(Et.map(ge=>new Pe(ge.map(([ke,Ae])=>new Ft(ke,-Ae))))).rotateX(-Math.PI/2),Ht=At.attributes.uv,$t=At.attributes.position,Jt=B,[se,ce]=Q[X.floor]?.origin||[0,0];for(let ge=0;ge<Ht.count;ge++)Ht.setXY(ge,($t.getX(ge)-se)/Jt,($t.getZ(ge)-ce)/Jt);let ae=new ue({map:V[X.floor],roughness:.85}),re=A(At,ae,!1);re.receiveShadow=!0,re.position.y=.3,re.userData.tap=["room",X.id],q.set(X.id,re),X.id==="wc"&&R.push(re.material),r&&p.add(_t(o[X.id]||X.name,...X.label||[(lt+vt)/2,(xt+ft)/2]))}let W=Hp({root:p,mat:y,wallHeight:e,ambient:_,floor:q.get("sypialnia").material}),Y=Wp({root:p,mat:y,wallHeight:e,ambient:_,floor:q.get("pokoj_pn").material}),K=Xp({root:p,mat:y,wallHeight:e,ambient:_,floor:q.get("pokoj_pd").material}),G=qp({root:p,mat:y,wallHeight:e,ambient:_,floor:q.get("lazienka").material}),U=Yp({root:p,mat:y,wallHeight:e,ambient:_,floor:q.get("wiatrolap").material}),F=Zp({root:p,mat:y,wallHeight:e,ambient:_,floor:q.get("garderoba").material}),at=jp({root:p,mat:y,wallHeight:e,floor:q.get("spizarnia").material}),it=tm({root:p,mat:y,wallHeight:e,ambient:_,floors:["salon","jadalnia","kuchnia","przedpokoj"].map(X=>q.get(X).material)});pm(A,m),mm(A,m);let gt=nm(p,m),pt=()=>{C.refreshShadows(),W.refreshShadows(),Y.refreshShadows(),K.refreshShadows(),G.refreshShadows(),U.refreshShadows(),F.refreshShadows(),it.refreshShadows()};function _t(X,lt,xt){let vt=document.createElement("canvas"),ft=vt.getContext("2d"),mt="600 40px system-ui, sans-serif";ft.font=mt,vt.width=Math.ceil(ft.measureText(X).width)+36,vt.height=60,ft.font=mt,ft.fillStyle="rgba(25,30,38,.72)",ft.beginPath(),ft.roundRect(0,0,vt.width,60,30),ft.fill(),ft.fillStyle="#fff",ft.textAlign="center",ft.textBaseline="middle",ft.fillText(X,vt.width/2,32);let Et=new Rn(vt);Et.colorSpace=de;let At=new Go(new $r({map:Et,depthTest:!1}));return At.position.set(lt,e,xt),At.scale.set(vt.width*.42,vt.height*.42,1),At.renderOrder=10,At}let rt=(X,lt)=>{let xt=document.createElement("canvas");xt.width=xt.height=256;let vt=xt.getContext("2d");vt.fillStyle=X,vt.fillRect(0,0,256,256);let ft=7,mt=()=>(ft=ft*16807%2147483647)/2147483647;for(let Et=0;Et<90;Et++){let At=mt()*256,Ht=.6+mt()*2.2,$t=mt()*6-3;vt.strokeStyle=lt[Et%lt.length],vt.lineWidth=Ht,vt.globalAlpha=.25+mt()*.5,vt.beginPath(),vt.moveTo(At,0),vt.bezierCurveTo(At+$t,80,At-$t,170,At,256),vt.stroke()}return xt},ot=(X,lt)=>{let xt=new Rn(X);return xt.colorSpace=de,xt.wrapS=xt.wrapT=Tn,xt.repeat.set(...lt),new ue({map:xt,roughness:.6})},D=rt("#b57d35",["#8a5418","#d29c4e","#70420f"]),I=rt("#f3f0ec",["#dfdad4","#fcfbf9","#cdc7c0"]),O=m.apply(ot(D,[1/90,1/90])),j=m.apply(ot(D,[1,1])),tt=ot(I,[1/100,1/100]),st=y(11842480,{metalness:.15,roughness:.4}),ct=(X,lt,xt,vt,ft,mt,Et,At)=>{let Ht=new Pe;Ht.moveTo(lt,0),Ht.lineTo(lt,Un),Ht.lineTo(xt,Un),Ht.lineTo(xt,0),Ht.lineTo(ft,0),Ht.lineTo(ft,Un-5),Ht.lineTo(vt,Un-5),Ht.lineTo(vt,0),Ht.closePath();let $t=new Ve(Ht,{depth:Et-mt,bevelEnabled:!1}),Jt=A($t,At);X?Jt.position.z=mt:(Jt.rotation.y=-Math.PI/2,Jt.position.x=Et)},It=(X,lt,xt,vt,ft,mt,Et)=>{let At=new Pe,Ht=5,$t=Un+Ht;At.moveTo(lt-Ht,0),At.lineTo(lt-Ht,$t),At.lineTo(xt+Ht,$t),At.lineTo(xt+Ht,0),At.lineTo(ft,0),At.lineTo(ft,Un-5),At.lineTo(vt,Un-5),At.lineTo(vt,0),At.closePath();let Jt=A(new Ve(At,{depth:1.2,bevelEnabled:!1}),tt),se=Et>0?mt:mt-1.2;Jt.userData.wall=[X?1:0,mt],X?Jt.position.z=se:(Jt.rotation.y=-Math.PI/2,Jt.position.x=se+1.2)},H=Un-6,et=.155,L=[[.179,.206],[.327,.353],[.472,.501],[.619,.649],[.766,.797]],bt=new ue({color:15923450,emissive:14675698,emissiveIntensity:.32,transparent:!0,opacity:.9,roughness:.3}),ht=X=>{let vt=document.createElement("canvas");vt.width=512,vt.height=1280;let ft=vt.getContext("2d"),mt=et*512;for(let At=0;At<1280;At+=160)ft.save(),ft.translate(0,At+160),ft.rotate(-Math.PI/2),ft.drawImage(I,0,0,160,512),ft.restore();for(let At of[0,512-mt])ft.drawImage(I,0,0,80,256,At,0,mt,1280);let Et=(At,Ht=.45,$t=2)=>{ft.fillStyle=`rgba(70,64,58,${Ht})`,ft.fillRect(mt,At,512-2*mt,$t)};return Et(.061*1280),Et(.916*1280),ft.fillStyle="rgba(60,55,50,.7)",ft.fillRect(mt-1,0,3,1280),ft.fillRect(512-mt-2,0,3,1280),L.slice(X).forEach(([At,Ht])=>{ft.fillStyle="rgba(95,86,78,.10)",ft.fillRect(mt,At*1280,512-2*mt,(Ht-At)*1280),Et(At*1280,.65,3),Et(Ht*1280,.65,3)}),vt},Lt=new Map,Mt=(X,lt)=>{let xt=new Ce,vt=new Pe,ft=et*X;vt.moveTo(0,0),vt.lineTo(X,0),vt.lineTo(X,H),vt.lineTo(0,H),vt.closePath();for(let[Et,At]of L.slice(0,lt)){let Ht=H*(1-Et),$t=H*(1-At),Jt=new Fn;Jt.moveTo(ft,$t),Jt.lineTo(ft,Ht),Jt.lineTo(X-ft,Ht),Jt.lineTo(X-ft,$t),Jt.closePath(),vt.holes.push(Jt);let se=new ze(new De(X-2*ft,Ht-$t,1.2),bt);se.position.set(X/2,($t+Ht)/2,0),xt.add(se)}Lt.has(lt)||Lt.set(lt,ht(lt));let mt=new ze(new Ve(vt,{depth:4,bevelEnabled:!1}).translate(0,0,-2),ot(Lt.get(lt),[1/X,1/H]));return mt.material.map.anisotropy=8,mt.castShadow=mt.receiveShadow=!0,xt.add(mt),xt},Bt=(X,lt,xt)=>(X.userData.tap=[lt,xt],X),kt=new Map;for(let X of hr){let lt=X.closed[0]!==0,[xt,vt]=X.hinge,ft=cr.find(([Me,_e,Ze,He])=>xt>=Me&&xt<=Ze&&vt>=_e&&vt<=He),mt=lt?xt:vt,Et=mt+(lt?X.closed[0]:X.closed[1])*X.w,At=lt?vt:xt,Ht=-(lt?X.swing[1]:X.swing[0]),$t=lt?ft[3]-ft[1]:ft[2]-ft[0],Jt=X.exterior?12:$t,[se,ce]=[At,At+Ht*Jt].sort((Me,_e)=>Me-_e),[ae,re]=lt?[ft[0],ft[2]]:[ft[1],ft[3]];if(ct(lt,ae,re,Math.min(mt,Et),Math.max(mt,Et),se,ce,X.exterior?y(3093559):tt),!X.exterior)for(let[Me,_e]of[[se,-1],[ce,1]])It(lt,ae,re,Math.min(mt,Et),Math.max(mt,Et),Me,_e);let ge=Bt(new Ce,"door",X.id);ge.position.set(xt,0,vt),ge.userData.wall=[lt?1:0,At],p.add(ge);let ke=Math.atan2(-X.closed[1],X.closed[0]),Ae=-Math.sign(Math.sin(ke)*X.swing[0]+Math.cos(ke)*X.swing[1]),sn=(Me,_e,Ze,He,rn)=>{let pn=new ze(Me,_e);pn.position.set(Ze,He,rn),pn.castShadow=pn.receiveShadow=!0,ge.add(pn)};if(X.exterior){sn(new De(X.w,H,4),y(3685954),X.w/2,H/2+.8,Ae*2);let Me=(He,rn,pn)=>sn(new Ve(new Pe(He.map(gr=>new Ft(...gr))),{depth:rn,bevelEnabled:!1}).translate(0,0,-rn/2),pn,0,0,Ae*2),_e=He=>30+22*((He-98)/68)**2,Ze=18;for(let[He,rn]of[[30,58],[63,93],[99,129],[136,166]])for(let[pn,gr,yo]of[[0,4.8,y(12894909,{roughness:.4})],[3.2,5.2,y(11123910,{roughness:.12})]])Me([[_e(He)+pn,He+pn],[_e(He)+Ze-pn,He+pn],[_e(rn)+Ze-pn,rn-pn],[_e(rn)+pn,rn-pn]],gr,yo)}else{let Me=Mt(X.w,X.glass);Me.position.set(0,.8,Ae*2),ge.add(Me)}for(let Me of[-1,1]){let _e=Ae*2+Me*2.4;sn(new De(5,5,.8),st,X.w-6,105,_e),sn(new De(5,5,.8),st,X.w-6,98,_e),sn(new De(1.6,1.6,4),st,X.w-6,105,_e+Me*2),sn(new De(13,1.6,1.4),st,X.w-11.7,105,_e+Me*4)}kt.set(X.id,Me=>{let _e=vn.degToRad(Me),Ze=X.closed[0]*Math.cos(_e)+X.swing[0]*Math.sin(_e),He=X.closed[1]*Math.cos(_e)+X.swing[1]*Math.sin(_e);ge.rotation.y=Math.atan2(-He,Ze)})}{let X=Bs,lt=Mt(X.y1-X.y0,X.glass),xt=(X.y1-X.y0)/2;lt.rotation.y=-Math.PI/2,p.add(lt);let vt=A(new De(2,30,3),st),ft=A(new De(7.5,13,X.y1-X.y0+X.travel+6),tt);ft.position.set(X.x+.2,Un+6,(X.y0+X.y1-X.travel)/2),Bt(lt,"door",X.id),lt.userData.wall=vt.userData.wall=ft.userData.wall=[0,X.x];let mt=[-1,1].map(Et=>[Et,A(new De(1.5,16,4),st)]);for(let[,Et]of mt)Et.userData.wall=[0,X.x];kt.set(X.id,Et=>{let At=(X.y0+X.y1)/2-Et*X.travel;lt.position.set(X.x+1.8,4,At-xt);for(let[Ht,$t]of mt)$t.position.set(X.x-.7,Un-1,At+Ht*28);vt.position.set(X.x-1,103,At+xt-6)})}let Xt=new ue({color:10474741,transparent:!0,opacity:.32,roughness:.1,depthWrite:!1}),k=y(15921388,{roughness:.4}),T=(X,lt,xt,vt,ft=[[xt,X-xt]])=>{let mt=new Pe;mt.moveTo(0,0),mt.lineTo(X,0),mt.lineTo(X,lt),mt.lineTo(0,lt),mt.closePath();for(let[At,Ht]of ft){let $t=new Fn;$t.moveTo(At,xt),$t.lineTo(At,lt-xt),$t.lineTo(Ht,lt-xt),$t.lineTo(Ht,xt),$t.closePath(),mt.holes.push($t)}let Et=new ze(new Ve(mt,{depth:vt,bevelEnabled:!1}).translate(0,0,-vt/2),O);return Et.castShadow=Et.receiveShadow=!0,Et},ut=(X,lt)=>{let xt=new ze(new We(X,lt),Xt);return xt.position.set(X/2,lt/2,0),xt},Ot=(X,lt,xt,vt,ft,mt,Et,At)=>{let Ht=new ze(new De(lt,xt,vt),At);return Ht.position.set(ft,mt,Et),Ht.castShadow=Ht.receiveShadow=!0,X.add(Ht),Ht},zt=(()=>{let X=document.createElement("canvas");X.width=256,X.height=32;let lt=X.getContext("2d");return lt.drawImage(D,0,0,256,256,0,0,256,32),lt.fillStyle="rgba(255,230,180,.35)",lt.fillRect(0,2,256,5),lt.fillStyle="rgba(50,25,0,.55)",lt.fillRect(0,26,256,6),X})();for(let X of _i){let[lt,xt,vt,ft]=X.rect,mt=X.outer==="n"||X.outer==="s",Et=mt?vt-lt:ft-xt,At=X.z1-X.z0,Ht=Bt(new Ce,"shutter",X.id),[$t,Jt,se]={n:[lt,xt,0],s:[vt,ft,Math.PI],e:[vt,xt,-Math.PI/2],w:[lt,ft,Math.PI/2]}[X.outer];Ht.position.set($t,X.z0,Jt),Ht.rotation.y=se,Ht.userData.wall=mt?[1,xt]:[0,lt],p.add(Ht);let ce=X.outer==="s"||X.outer==="w",ae=X.sashes.length,re=Et/ae,ge=X.sashes.map((He,rn)=>[rn*re,(rn+1)*re]),ke=T(Et,At,6,7,ge.map(([He,rn],pn)=>[He+(pn?3:6),rn-(pn<ae-1?3:6)]));ke.position.z=X.depth,Ht.add(ke),X.sashes.forEach((He,rn)=>{let[pn,gr]=ge[ce?ae-1-rn:rn],yo=pn+(pn===0?4:1),yf=gr-(gr===Et?4:1),Fa=yf-yo,Ba=At-8;if(!He){let za=ut(Fa,Ba);za.position.set((yo+yf)/2,At/2,X.depth),Ht.add(za);return}let vo=Bt(new Ce,"window",He);vo.position.set(yo,4,X.depth+(X.psk?7.5:4.5));let o0=T(Fa,Ba,X.psk?8:7,5);vo.add(o0,ut(Fa,Ba));let a0=pn===0&&ae>1?Fa-3.5:3.5;Ot(vo,2,12,2.5,a0,Math.min(Ba*.45,100),4,st),Ht.add(vo),kt.set(`okno:${He}`,za=>{vo.rotation.x=vn.degToRad(za)})});let Ae=Math.min(17,At*.22),sn=X.depth-4.5,Me=Bt(new Ce,"shutter",X.id);Ot(Me,Et,Ae,sn,Et/2,At-Ae/2,sn/2,j);for(let He of[2,Et-2])Ot(Me,4,At-Ae,5,He,(At-Ae)/2,6,j);let _e=new Rn(zt);_e.colorSpace=de,_e.wrapS=_e.wrapT=Tn;let Ze=Ot(Me,Et-6,1,2,Et/2,0,6,m.apply(new ue({map:_e,roughness:.6})));if(Ht.add(Me),kt.set(`roleta:${X.id}`,He=>{let rn=Math.max(0,Math.min(1,He))*(At-Ae);Ze.visible=rn>.5,Ze.scale.y=Math.max(rn,.5),Ze.position.y=At-Ae-rn/2,_e.repeat.set(1,rn/5.5)}),X.z0>0){let He=mt?ft-xt:vt-lt;Ot(Ht,Et+8,3,14,Et/2,1.5,He+2,X.id.startsWith("pokoj_")?j:k)}}let Vt=new ra(16777215,10131087,1.9);d.add(Vt);let Gt=new io(16774374,1.15);Gt.position.set(-600,1400,700),Gt.castShadow=!0,Gt.shadow.mapSize.set(2048,2048),Object.assign(Gt.shadow.camera,{left:-950,right:950,top:950,bottom:-950,near:200,far:3200}),Gt.shadow.bias=-4e-4,Gt.shadow.normalBias=1.2,d.add(Gt);let Tt=new io(16777215,.75);Tt.position.set(-350,1400,500),d.add(Tt);{let lt=[[2,2],[be.w-2,2],[be.w-2,be.d-2],[932.5,be.d-2],[932.5,892],[383.5,892],[383.5,be.d-2],[2,be.d-2]],xt=new ze(new Si(new Pe(lt.map(([vt,ft])=>new Ft(vt,-ft)))).rotateX(-Math.PI/2),new hn({colorWrite:!1,depthWrite:!1,side:Ee}));if(xt.position.set(-be.w/2,e-.8,-be.d/2),a&&(xt.scale.x=-1,xt.position.x*=-1),xt.castShadow=!0,d.add(xt),h!==void 0){let vt=ni.over,ft=new Pe([[-vt,-vt],[be.w+vt,-vt],[be.w+vt,be.d+vt],[-vt,be.d+vt]].map(([Ht,$t])=>new Ft(Ht,-$t)));ft.holes.push(new Fn(lt.map(([Ht,$t])=>new Ft(Ht,-$t))));let mt=new ze(new Si(ft).rotateX(-Math.PI/2),xt.material);mt.position.copy(xt.position).setY(ni.soffit),mt.scale.copy(xt.scale),mt.castShadow=!0;let Et=[];for(let{dir:Ht,pts:$t}of hf(e)){let[Jt,se]=[0,1].map(re=>($t[0][re]+$t[2][re])/2),ce=[Jt+Ht[0]*5,se+Ht[1]*5];if(!Ht[2]&&$t.some(re=>re[2]>0)&&(ce[0]<0||ce[1]<0||ce[0]>be.w||ce[1]>be.d||ce[0]>383.5&&ce[0]<932.5&&ce[1]>894))for(let re of[0,1,2,0,2,3])Et.push($t[re][0]-Ht[0]*4,$t[re][2],$t[re][1]-Ht[1]*4)}let At=new ze(new Be().setAttribute("position",new fe(Et,3)),xt.material);At.position.copy(xt.position).setY(0),At.scale.copy(xt.scale),At.castShadow=!0,d.add(mt,At)}}let Pt=new Vn(24,1,100,2e4),St=[];for(let X of[-be.w/2,be.w/2])for(let lt of[-be.d/2-260,be.d/2+120])for(let xt of[-47,e])St.push(new Hs(X,xt,lt));let Nt=[];{let X=be.w/2+ni.over+5,lt=be.d/2+ni.over+5;for(let xt of[-X,X])for(let vt of[-lt,lt])for(let ft of[-47,ni.fascia])Nt.push(new Hs(xt,ft,vt));for(let xt of[-190,190])Nt.push(new Hs(xt,627,0))}let J=!1,yt=!1,Ut=new Hs(0,0,-50),Ct=3e3,qt=(X,lt)=>{let xt=vn.degToRad(X),vt=vn.degToRad(lt);Pt.position.set(Math.sin(vt)*Math.cos(xt),Math.sin(xt),Math.cos(vt)*Math.cos(xt)).multiplyScalar(Ct).add(Ut),Pt.lookAt(Ut),Pt.updateMatrixWorld()},Zt=50,me=X=>{let[lt,xt,vt,ft]=ie.rect,mt=[];for(let Et of[lt,vt])for(let At of[xt,ft])for(let Ht of[0,e])mt.push(p.localToWorld(new Hs(Et,Ht,At)));p.localToWorld(Ut.set((lt+vt)/2,e*.36,(xt+ft)/2)),Ct=1500;for(let Et=0;Et<6;Et++){let At=0;for(let Ht=0;Ht<360;Ht+=30){qt(Zt,Ht);for(let $t of mt){let Jt=$t.clone().project(Pt);At=Math.max(At,Math.abs(Jt.x),Math.abs(Jt.y))}}Ct*=At/.9}qt(Zt,X)},Wt=()=>{if(ie)return me(mn.getAzimuthalAngle()*vn.RAD2DEG);let X=J?9:n,lt=J?24:s,xt=J?Nt:St;Ut.set(0,0,-50);for(let vt=0;vt<8;vt++){qt(X,lt);let ft=xt.map(Jt=>Jt.clone().project(Pt)),mt=ft.map(Jt=>Jt.x),Et=ft.map(Jt=>Jt.y),At=(Math.max(...mt)+Math.min(...mt))/2,Ht=(Math.max(...Et)+Math.min(...Et))/2,$t=Math.tan(vn.degToRad(Pt.fov/2))*Ct;Ut.addScaledVector(new Hs().setFromMatrixColumn(Pt.matrixWorld,0),At*$t*Pt.aspect),Ut.addScaledVector(new Hs().setFromMatrixColumn(Pt.matrixWorld,1),Ht*$t),Ct*=Math.max((Math.max(...mt)-Math.min(...mt))/2,(Math.max(...Et)-Math.min(...Et))/2)/.96}qt(X,lt)},we=0,te=()=>{we||(we=requestAnimationFrame(()=>{we=0,Na()}))},Kt=p.children.filter(X=>X.isSprite),ie=null,nn=0,En=0;d.traverse(X=>{X.isLight&&X.layers.enable(1)});let mr=[[1,0],[0,1],[-1,0],[0,-1]].map(([X,lt])=>new Jn(new Hs(X,0,lt),0)),Xs=new ze(new We(2,2),new oi({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{a:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float a;void main(){gl_FragColor=vec4(.035,.045,.06,a);}"}));Xs.frustumCulled=!1;let Ia=new Qs;Ia.add(Xs);let fo=[],po=[];p.updateWorldMatrix(!0,!0);{let X=p.matrixWorld.clone().invert(),lt=new bi;p.traverse(vt=>{vt.isMesh&&!vt.userData.solid&&(lt.setFromObject(vt).applyMatrix4(X),po.push({o:vt,a:[lt.min.x,lt.min.z],z:[lt.min.y,lt.max.y],b:[lt.max.x,lt.max.z]}))});let xt=vt=>{if(vt.isMesh&&!vt.userData.wall&&!vt.userData.keep){let{min:ft,max:mt}=lt.setFromObject(vt).applyMatrix4(X),Et=ft.y>20&&uf((ft.x+mt.x)/2,(ft.z+mt.z)/2,20),At=Et&&gh(Et).rect;At&&[[mt.x-At[0],ft.x-At[0]],[mt.z-At[1],ft.z-At[1]],[At[2]-ft.x,At[2]-mt.x],[At[3]-ft.z,At[3]-mt.z]].forEach(([Ht,$t],Jt)=>{Ht>0&&(Ht<3.95||Ht<12&&Ht+$t<1)&&(vt.userData.wall=[Jt%2,At[Jt]])})}vt.userData.wall?fo.push(vt):vt.children.forEach(xt)};xt(p)}let Gi=new Qs,qs=Gi.add(new Ce).children[0];qs.matrixAutoUpdate=!1,qs.matrix.copy(p.matrixWorld);let mo=[0,1,2,3].map(()=>{let X=new ze(new We(1,e),new hn({color:4146509,side:Ee}));return X.visible=!1,qs.add(X),X}),go=X=>{let lt=X.userData.wall;return lt&&[lt[0],lt[0]+2].some(xt=>ie.near[xt]&&Math.abs(lt[1]-ie.rect[xt])<40)},Ys=()=>{let X=p.worldToLocal(Pt.position.clone()),{rect:lt,walls:xt}=ie;ie.near=[],ie.at=[],mr.forEach((vt,ft)=>{let mt=ft<2?-1:1,Et=mt*((ft%2?X.z:X.x)-lt[ft])>0,At=lt[ft]+mt*(Et?xt[ft]?-.2:0:xt[ft]&&xt[ft]-.3);ie.near[ft]=Et,ie.at[ft]=At,vt.normal.set(ft%2?0:-mt,0,ft%2?-mt:0),vt.constant=mt*At,vt.applyMatrix4(p.matrixWorld)})},xo=66,La=96,is=new Map,Eh=(X,lt)=>{let xt=X+lt,{rect:vt,walls:ft}=gh(X),mt=lt%2;if(is.has(xt))return is.get(xt);let Et=ae=>lt<2?ae.b[mt]-vt[lt]:vt[lt]-ae.a[mt],At=ae=>lt<2?ae.a[mt]-vt[lt]:vt[lt]-ae.b[mt],Ht=(ae,re)=>(ae.a[re]+ae.b[re])/2,$t=(ae,re,ge)=>Math.min(ae.b[ge],re.b[ge])-Math.max(ae.a[ge],re.a[ge]),Jt=ft[lt]?po.filter(ae=>(ae.o.userData.stands??lt)===lt&&ae.z[1]>4&&ae.z[0]<215&&Et(ae)>0&&Et(ae)<=La&&[0,1].every(re=>Ht(ae,re)>vt[re]&&Ht(ae,re)<vt[re+2])):[],se=new Set(Jt.filter(ae=>ae.z[1]>90&&ae.z[0]<150&&(Et(ae)<=xo||At(ae)<8)));for(let ae=!0;ae;){ae=!1;for(let re of Jt){if(se.has(re))continue;let ge=ke=>[0,1].every(Ae=>Ht(re,Ae)>ke.a[Ae]-3&&Ht(re,Ae)<ke.b[Ae]+3)||Et(re)<=xo&&[0,1].every(Ae=>$t(re,ke,Ae)>Math.min(1,(re.b[Ae]-re.a[Ae])/2));[...se].some(ge)&&(se.add(re),ae=!0)}}let ce=[...se].map(ae=>ae.o);return is.set(xt,ce),ce},_o=()=>new Set(ie.near.flatMap((X,lt)=>X?Eh(ie.id,lt):[])),Da=X=>{let lt=[...new Set([...X].flatMap(xt=>xt.material))].map(xt=>[xt,{blending:xt.blending,blendSrc:xt.blendSrc,blendDst:xt.blendDst,blendSrcAlpha:xt.blendSrcAlpha,blendDstAlpha:xt.blendDstAlpha,blendAlpha:xt.blendAlpha,colorWrite:xt.colorWrite,depthWrite:xt.depthWrite}]);Pt.layers.set(1);for(let[xt]of lt)Object.assign(xt,{colorWrite:!1,depthWrite:!0});f.render(d,Pt);for(let[xt,vt]of lt)Object.assign(xt,{colorWrite:vt.colorWrite,depthWrite:!1,blending:sc,blendSrc:ac,blendDst:lc,blendSrcAlpha:rc,blendDstAlpha:oc,blendAlpha:.3});f.render(d,Pt);for(let[xt,vt]of lt)Object.assign(xt,vt);Pt.layers.set(0)},Na=()=>{if(f.render(d,Pt),!ie||!nn)return;Ys();let X=f.shadowMap.autoUpdate;f.autoClear=!1,f.shadowMap.autoUpdate=!1,Xs.material.uniforms.a.value=.74*nn,f.render(Ia,Pt),f.clearDepth(),f.clippingPlanes=mr;let lt=fo.filter(ft=>ft.visible&&go(ft));lt.forEach(ft=>{ft.visible=!1});let xt=0;for(let ft=0;ft<4;ft++)for(let mt of[(ft+1)%4,(ft+3)%4]){if(ie.near[ft]||!ie.walls[ft]||!ie.near[mt]||!ie.walls[mt])continue;let Et=mo[xt++],At=ft<2?-1:1,Ht=ie.rect[ft]+At*(ie.walls[ft]-.8)/2,$t=ie.at[mt]+(mt<2?-.05:.05);Et.scale.x=ie.walls[ft]+.8,Et.rotation.y=ft%2?Math.PI/2:0,Et.position.set(ft%2?$t:Ht,e/2,ft%2?Ht:$t),Et.visible=!0}let vt=_o();vt.forEach(ft=>ft.layers.set(1)),f.render(d,Pt),vt.size&&Da(vt),vt.forEach(ft=>ft.layers.set(0));for(let ft of lt)ft.visible=!0;f.clippingPlanes=[],f.render(Gi,Pt);for(let ft of mo)ft.visible=!1;f.autoClear=!0,f.shadowMap.autoUpdate=X},mn=new sh(Pt,f.domElement);mn.enabled=l,mn.enablePan=!1,mn.minPolarAngle=.02,mn.maxPolarAngle=Math.PI/2.6,mn.addEventListener("change",te);let Ua=()=>{mn.maxPolarAngle=J?vn.degToRad(99):ie?vn.degToRad(84):Math.PI/2.6,mn.minDistance=ie?Ct*.35:0,mn.maxDistance=ie?Ct*1.4:1/0},Oa=()=>{let X=new Is().setFromVector3(Pt.position.clone().sub(mn.target));return{t:mn.target.clone(),r:X.radius,el:90-X.phi*vn.RAD2DEG,az:X.theta*vn.RAD2DEG}},N=(X,lt=!0)=>{cancelAnimationFrame(En),En=0;let xt=Oa(),vt=nn,ft=X?1:0,mt=ie;ie=X?{id:X,...gh(X)}:null,Dt=!1,Wt();let Et={t:Ut.clone(),r:Ct,el:X?Zt:n,az:X?Mi.find(Jt=>Jt.id===X).view??xt.az:s};Et.az=xt.az+((Et.az-xt.az+540)%360+360)%360-180,ie??=mt,Kt.forEach(Jt=>{Jt.visible=!X&&!J});let At=performance.now(),Ht=vn.lerp,$t=Jt=>{let se=lt?Math.min(1,Math.max(0,Jt-At)/650):1,ce=se*se*(3-2*se);if(Ut.lerpVectors(xt.t,Et.t,ce),Ct=Ht(xt.r,Et.r,ce),nn=Ht(vt,ft,ce),qt(Ht(xt.el,Et.el,ce),Ht(xt.az,Et.az,ce)),se<1){mn.enabled=!1,En=requestAnimationFrame($t),Na();return}En=0,X||(ie=null),mn.target.copy(Ut),Ua(),mn.enabled=l,mn.update(),te()};$t(At)},dt=0,Dt=!1;mn.addEventListener("start",()=>{Dt=!0});let wt=()=>{let X=i.clientWidth,lt=i.clientHeight;!X||!lt||(f.setSize(X,lt),Pt.aspect=X/lt,Pt.updateProjectionMatrix(),!Dt&&!En&&(Wt(),mn.target.copy(Ut),Ua(),mn.update()),te())},Rt=ym({wash:m,oak:D,wallHeight:e}),Yt=h===void 0?null:dm(p,e),oe={},jt={},Qt=new Map,pe=null,xe=null,Ie=!0;Yt&&(Yt.cover(p),Yt.cover(Rt.group),Object.assign(Gt.shadow.camera,{left:-1010,right:1010,top:1010,bottom:-1010}));let he=new ee(10335452),Le=new ee(16777215),cn=new ee(14673646),Qe=new ee(15791615),Ke=()=>{let{azimuth:X,elevation:lt,weather:xt}=pe,vt=om(lt,xt),ft=Yt.uniforms;Ie&&(xe=hm(oe,jt),Yt.fill(xe),Ie=!1);let mt=Qe.clone().lerp(cn,xt.clouds);if(ft.uDark.value.copy(he).lerp(Le,vt.dusk*.6).multiplyScalar(.33),ft.uDayIn.value.copy(mt).multiplyScalar(vt.day*.78),ft.uDayOut.value.copy(he).multiplyScalar(.263*(1-vt.dusk)).add(mt.multiplyScalar(vt.day)),Vt.intensity=1.9,Vt.color.set(16777215),Tt.intensity=.75,bt.emissiveIntensity=.32*(.35+.65*vt.day),lt>-.6){let[Et,At,Ht]=sm(X,Math.max(lt,.5),h);Gt.position.set(a?-Et:Et,At,Ht).multiplyScalar(1700),Gt.color.set(16774114).lerp(new ee(16751698),vt.warm**2),Gt.intensity=2.3*vt.direct}else Gt.position.set(-600,1400,700),Gt.color.set(11453678),Gt.intensity=.22*(1-vt.dusk);for(let[Et,At]of Qt){let Ht=Mi.find(Jt=>Jt.id===Et),$t=.33+.78*vt.day*um(xe,Ht.rect);if(Math.abs((g[Et]??1)-$t)>.02){g[Et]=$t;for(let Jt of At.values())Jt()}}},xn=(X,lt,xt)=>{Yt&&(Qt.has(X)||Qt.set(X,new Map),Qt.get(X).set(lt,xt)),xt()},le={lustro_wc:"wc",sypialnia_1:"sypialnia",sypialnia_2:"sypialnia",panele_pn:"pokoj_pn",pasek_pd:"pokoj_pd"},_n=()=>{if(pe)return Ke();let X=J&&yt;Vt.intensity=X?.5:1.9,Vt.color.set(X?10335452:16777215),Gt.intensity=X?.22:1.15,Gt.color.set(X?11453678:16774374),Tt.intensity=X?.1:.75},Ge=X=>{X!==J&&(ie&&N(null,!1),J=X,X?p.add(Rt.group):p.remove(Rt.group),Kt.forEach(lt=>{lt.visible=!X}),m.uniforms.uOutside.value=X?1:0,pt(),_n(),Dt=!1,wt())},Vi=new ResizeObserver(wt);Vi.observe(i);let wn=new ha,ss=null,Ti=0;return f.domElement.addEventListener("pointerdown",X=>{ss=[X.clientX,X.clientY],Ti=X.timeStamp}),f.domElement.addEventListener("pointerup",X=>{if(!ss||Math.hypot(X.clientX-ss[0],X.clientY-ss[1])>6)return;let lt=f.domElement.getBoundingClientRect();if(wn.setFromCamera(new Ft((X.clientX-lt.left)/lt.width*2-1,1-(X.clientY-lt.top)/lt.height*2),Pt),En)return;ie&&Ys();let xt=ie?_o():null,vt=Et=>{if(xt.has(Et))return!0;for(;Et;Et=Et.parent)if(go(Et))return!0;return!1},ft=Et=>{for(;Et;Et=Et.parent)if(!Et.visible)return!1;return!0},mt=wn.intersectObjects(p.children,!0).find(Et=>!Et.object.isSprite&&ft(Et.object)&&(!ie||mr.every(At=>At.distanceToPoint(Et.point)>=0)&&!vt(Et.object)));if(mt&&u&&!J&&!ie&&X.timeStamp-Ti<500){let Et=mt.point.clone();mt.face&&Et.addScaledVector(mt.face.normal.clone().transformDirection(mt.object.matrixWorld),20),p.worldToLocal(Et);let At=uf(Et.x,Et.z);At&&u(At);return}for(let Et=mt?.object;Et;Et=Et.parent)if(Et.userData.tap){c?.(...Et.userData.tap);break}}),f.domElement.addEventListener("dblclick",()=>{Dt=!1,wt()}),{set(X,lt){if(kt.get(X)?.(lt),pt(),Yt&&!X.startsWith("okno:")){let xt=X.startsWith("roleta:"),vt=hr.find(ft=>ft.id===X);xt?oe[X.slice(7)]=lt:jt[X]=Math.min(1,.015*((vt??Bs).glass??0)+(vt?lt/60:lt)),Ie=!0,pe&&!dt&&(dt=requestAnimationFrame(()=>{dt=0,_n(),te()}))}te()},setNature(X){Yt&&(pe=X,_n(),te())},setRoomLight(X,lt,xt=[255,196,110],vt=1){let ft=q.get(X)?.material;if(!ft)return;ft.emissive.setRGB(xt[0]/255,xt[1]/255,xt[2]/255,de),ft.emissiveMap=ft.map;let mt=lt?.25+.55*vt:0;ft.emissiveIntensity=mt*(["wc","garderoba","salon","sypialnia","pokoj_pn","pokoj_pd","lazienka","wiatrolap","spizarnia"].includes(X)?.08:1);let Et={wc:C.setPlafon,spizarnia:at.setCeiling,lazienka:G.setCeiling,wiatrolap:U.setCeiling,garderoba:F.setCeiling,salon:it.setCeiling,pokoj_pd:K.setCeiling,pokoj_pn:Y.setCeiling}[X];Et&&xn(X,"sufit",()=>Et(lt,xt,vt)),te()},setLamp(X,lt,xt,vt){let ft={lustro_wc:C.setLamp,panele_pn:Y.setTiles,pasek_pd:K.setStrip}[X]??(Gp.includes(X)&&((...mt)=>W.setLamp(X,...mt)));vm.includes(X)?it.setLamp(X,lt,xt,vt):X==="pasek_pd"?(ft(lt,xt,vt),xn("pokoj_pd",X,K.adapt)):ft&&xn(le[X],X,()=>ft(lt,xt,vt)),te()},setPicture(X,lt){K.setPicture(X,lt),te()},setOutside:Ge,zoomTo(X){J||N(X)},setNight(X){X!==yt&&(yt=X,_n(),te())},setOutdoor(X,lt,xt,vt){(zi.some(ft=>ft.id===X)?gt:Rt).set(X,lt,xt,vt),te()},setLeds(X,lt){vm.includes(X)?it.setLeds(X,lt):(X==="pasek_pd"?K:Rt).setLeds(lt),te()},setTv(X,lt){it.setTv(X,lt),te()},setAquarium(X,lt){it.setAquarium(X,lt),te()},setTime(X){it.setTime(X),te()},setSeason(X){Rt.setSeason(X),it.setSeason(X),te()},dispose(){Vi.disconnect(),cancelAnimationFrame(we),cancelAnimationFrame(dt),cancelAnimationFrame(En),mn.dispose(),f.dispose(),f.forceContextLoss(),f.domElement.remove()}}}var xh=[...hr.map(i=>({id:i.id,key:i.id,kind:"door",open:15,idle:15})),{id:Bs.id,key:Bs.id,kind:"door",open:.25,idle:.25},..._i.flatMap(i=>i.sashes.filter(Boolean).map(t=>({id:t,key:`okno:${t}`,kind:"window",open:i.z1-i.z0>=200?8:13,idle:0})))],_h=_i.map(i=>i.id);function Mm(i,t,e){let n=e?.state;return n==="on"||n==="open"?t?.open_angle??t?.tilt_angle??i.open:n==="off"||n==="closed"||t?.entity?0:i.idle}function Em(i){let t=i?.attributes?.current_position;return typeof t=="number"?1-t/100:i?.state==="closed"?1:0}function wm(i){let t=i?.attributes||{};return t.effect&&!/^(none|off|solid)$/i.test(t.effect)?null:t.rgb_color??[255,214,170]}function Tm(i,t){return t[i?.season]?.state==="on"}function fr(i,t){return t[i?.entity]?.state==="on"&&(!i.master||t[i.master]?.state==="on")}function Am(i,t,e){let n=t[i?.entity]?.state;return n===void 0?e:n==="below_horizon"||n==="on"}function yh(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in i&&i.BYTES_PER_ELEMENT===1}var vh=i=>i?`"${i}" `:"";function Rm(i,t=""){if(typeof i!="boolean")throw new TypeError(vh(t)+"expected boolean, got type="+typeof i);return i}function ff(i,t=""){if(typeof i!="number")throw new TypeError(vh(t)+"expected number, got "+typeof i);if(!Number.isSafeInteger(i)||i<0)throw new RangeError(vh(t)+"expected integer >= 0, got "+i);return i}function hi(i,t,e=""){if(yh(i)&&(t===void 0||i.length===t))return i;t!==void 0&&ff(t,"length");let n=yh(i),s=t!==void 0?` of length ${t}`:"",r=n?`length=${i.length}`:`type=${typeof i}`,o=vh(e)+"expected Uint8Array"+s+", got "+r;throw n?new RangeError(o):new TypeError(o)}function bh(i){return new Uint32Array(i.buffer,i.byteOffset,Math.floor(i.byteLength/4))}var Gs=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function tb(i){return i<<24&4278190080|i<<8&16711680|i>>>8&65280|i>>>24&255}function eb(i){for(let t=0;t<i.length;t++)i[t]=tb(i[t]);return i}var Sh=Gs?i=>i:eb;function dr(i,t){return!i.byteLength||!t.byteLength?!1:i.buffer===t.buffer&&i.byteOffset<t.byteOffset+t.byteLength&&t.byteOffset<i.byteOffset+i.byteLength}function Cm(i,t){if(i=hi(i),t=hi(t),i.length!==t.length)return!1;let e=0;for(let n=0;n<i.length;n++)e|=i[n]^t[n];return e===0}function df(i,t,e=0){for(let n=e;n<i.length;n++)if(yh(i[n]))throw new TypeError(t?"AAD expected as a single argument":"AAD not supported")}function nb(i){if(!i)return!0;let t=new Error("cannot encrypt() twice with same key + nonce");throw Object.defineProperty(t,"code",{value:"ERR_CIPHER_ENCRYPT_TWICE"}),t}var Pm=(i,t)=>{function e(n,...s){if(hi(n,void 0,"key"),i.nonceLength!==void 0){let h=s[0];hi(h,i.varSizeNonce?void 0:i.nonceLength,"nonce"),s[0]=Dm(h)}let r=i.tagLength,o=i.nonceLength!==void 0?1:0;i.withAAD||df(s,!1,o),i.withAAD&&s[o]!==void 0&&hi(s[o],void 0,"AAD");let a=t(n,...s),l=(h,f)=>{if(f!==void 0){if(h!==2)throw new TypeError("cipher output not supported");hi(f,void 0,"output")}},c=!1;return{encrypt(h,f){return c=nb(c),hi(h,void 0,"data"),l(a.encrypt.length,f),a.encrypt(h,f)},decrypt(h,f){if(hi(h,void 0,"data"),r&&h.length<r)throw new Error('"ciphertext" expected length >= tagLength='+r);return l(a.decrypt.length,f),a.decrypt(h,f)}}}return Object.assign(e,i),e};function Im(i,t,e=!0){if(ff(i,"expectedLength"),Rm(e,"onlyAligned"),t===void 0)return new Uint8Array(i);if(hi(t,i,"output"),e&&!Lm(t))throw new Error("invalid output, must be aligned");return t}function Lm(i){return i.byteOffset%4===0}function Dm(i){hi(i);let t=new Uint8Array(i.length);return t.set(i),t}function qe(i,t){return i<<t|i>>>32-t}function pf(i,t,e,n,s){let r=Im(i,t,!1);if(t&&(dr(r,e)||dr(r,n)))throw new RangeError("output overlapping key or nonce is not supported");if(t&&s&&dr(r,s))throw new RangeError("output overlapping AAD is not supported");return r}var Nm=4194304,ui=1/4194304,sb=1/4294967296;function Um(i,t){let e=0;for(let r=0;r<5;r++){let o=i[t+r]+e;e=Math.floor(o*ui),i[t+r]=o-e*Nm}let n=i[t+5]+e;e=Math.floor(n/1048576),i[t+5]=n-e*1048576;let s=i[t]+e*5;e=Math.floor(s*ui),i[t]=s-e*Nm;for(let r=1;r<5;r++){let o=i[t+r]+e;e=o>>>22,i[t+r]=o&4194303}n=i[t+5]+e,e=n>>>20,i[t+5]=n&1048575,s=i[t]+e*5,e=s>>>22,i[t]=s&4194303,i[t+1]+=e}function rb(i){let t=i[6],e=i[7],n=i[8],s=i[9],r=i[10],o=i[11],a=20*e,l=20*n,c=20*s,u=20*r,h=20*o;i[12]=t*t+e*h+n*u+s*c+r*l+o*a,i[13]=t*e+e*t+n*h+s*u+r*c+o*l,i[14]=t*n+e*e+n*t+s*h+r*u+o*c,i[15]=t*s+e*n+n*e+s*t+r*h+o*u,i[16]=t*r+e*s+n*n+s*e+r*t+o*h,i[17]=t*o+e*r+n*s+s*n+r*e+o*t,Um(i,12)}function mf(i,t,e){let n=i[0],s=i[1],r=i[2],o=i[3],a=i[4],l=i[5],c=i[6],u=i[7],h=i[8],f=i[9],d=i[10],p=i[11],v=i[12],m=i[13],g=i[14],_=i[15],w=i[16],y=i[17],A=20*u,E=20*h,x=20*f,S=20*d,M=20*p,b=20*m,R=20*g,C=20*_,P=20*w,B=20*y;for(let z=0;z<e;z+=8){let Q=t[z],$=t[z+1],Z=t[z+2],V=t[z+3],q=t[z+4],W=t[z+5],Y=t[z+6],K=t[z+7];n+=Q&4194303,s+=(Q>>>22|$<<10)&4194303,r+=($>>>12|Z<<20)&4194303,o+=Z>>>2&4194303,a+=(Z>>>24|V<<8)&4194303,l+=V>>>14|262144;let G=q&4194303,U=(q>>>22|W<<10)&4194303,F=(W>>>12|Y<<20)&4194303,at=Y>>>2&4194303,it=(Y>>>24|K<<8)&4194303,gt=K>>>14|262144,pt=n*v+s*B+r*P+o*C+a*R+l*b+G*c+U*M+F*S+at*x+it*E+gt*A,_t=n*m+s*v+r*B+o*P+a*C+l*R+G*u+U*c+F*M+at*S+it*x+gt*E,rt=n*g+s*m+r*v+o*B+a*P+l*C+G*h+U*u+F*c+at*M+it*S+gt*x,ot=n*_+s*g+r*m+o*v+a*B+l*P+G*f+U*h+F*u+at*c+it*M+gt*S,D=n*w+s*_+r*g+o*m+a*v+l*B+G*d+U*f+F*h+at*u+it*c+gt*M,I=n*y+s*w+r*_+o*g+a*m+l*v+G*p+U*d+F*f+at*h+it*u+gt*c,O=pt*ui|0,j=_t*ui|0,tt=rt*ui|0,st=ot*ui|0,ct=D*ui|0,It=I*ui|0,H=(pt&4194303)+It*20,et=(_t&4194303)+O,L=(rt&4194303)+j,bt=(ot&4194303)+tt,ht=(D&4194303)+st,Lt=(I&4194303)+ct;n=(H&4194303)+(Lt>>>22)*20,s=(et&4194303)+(H>>>22),r=(L&4194303)+(et>>>22),o=(bt&4194303)+(L>>>22),a=(ht&4194303)+(bt>>>22),l=(Lt&4194303)+(ht>>>22)}i[0]=n,i[1]=s,i[2]=r,i[3]=o,i[4]=a,i[5]=l}function Mh(i,t,e,n,s,r=262144){let o=i[6],a=i[7],l=i[8],c=i[9],u=i[10],h=i[11],f=20*a,d=20*l,p=20*c,v=20*u,m=20*h,g=i[0]+(t&4194303),_=i[1]+((t>>>22|e<<10)&4194303),w=i[2]+((e>>>12|n<<20)&4194303),y=i[3]+(n>>>2&4194303),A=i[4]+((n>>>24|s<<8)&4194303),E=i[5]+(s>>>14|r),x=g*o+_*m+w*v+y*p+A*d+E*f,S=g*a+_*o+w*m+y*v+A*p+E*d,M=g*l+_*a+w*o+y*m+A*v+E*p,b=g*c+_*l+w*a+y*o+A*m+E*v,R=g*u+_*c+w*l+y*a+A*o+E*m,C=g*h+_*u+w*c+y*l+A*a+E*o,P=x*ui|0,B=S*ui|0,z=M*ui|0,Q=b*ui|0,$=R*ui|0,Z=C*ui|0,V=(x&4194303)+Z*20,q=(S&4194303)+P,W=(M&4194303)+B,Y=(b&4194303)+z,K=(R&4194303)+Q,G=(C&4194303)+$;i[0]=(V&4194303)+(G>>>22)*20,i[1]=(q&4194303)+(V>>>22),i[2]=(W&4194303)+(q>>>22),i[3]=(Y&4194303)+(W>>>22),i[4]=(K&4194303)+(Y>>>22),i[5]=(G&4194303)+(K>>>22)}function gf(i,t,e,n,s,r){t&=268435455,e&=268435452,n&=268435452,s&=268435452,i.fill(0,0,6),i[6]=t&4194303,i[7]=(t>>>22|e<<10)&4194303,i[8]=(e>>>12|n<<20)&4194303,i[9]=n>>>2&4194303,i[10]=(n>>>24|s<<8)&4194303,i[11]=s>>>14,r&&rb(i)}function Om(i,t,e,n){Um(i,0);let s=i[0],r=i[1],o=i[2],a=i[3],l=i[4],c=i[5],u=s+5,h=u>>>22;u&=4194303;let f=r+h;h=f>>>22,f&=4194303;let d=o+h;h=d>>>22,d&=4194303;let p=a+h;h=p>>>22,p&=4194303;let v=l+h;h=v>>>22,v&=4194303;let m=c+h;h=m>>>20,m&=1048575;let g=-h,_=~g;s=s&_|u&g,r=r&_|f&g,o=o&_|d&g,a=a&_|p&g,l=l&_|v&g,c=c&_|m&g;let w=0;for(let y=0;y<4;y++){w=(y===0?(s|r<<22)>>>0:y===1?(r>>>10|o<<12)>>>0:y===2?(o>>>20|a<<2|l<<24)>>>0:(l>>>8|c<<14)>>>0)+t[y]+Math.floor(w*sb);let E=w|0;e[n+y*4]=E,e[n+y*4+1]=E>>>8,e[n+y*4+2]=E>>>16,e[n+y*4+3]=E>>>24}}function Pa(i,t,e,n,s,r=20){let o=i[0],a=i[1],l=i[2],c=i[3],u=t[0],h=t[1],f=t[2],d=t[3],p=t[4],v=t[5],m=t[6],g=t[7],_=s,w=e[0],y=e[1],A=e[2],E=o,x=a,S=l,M=c,b=u,R=h,C=f,P=d,B=p,z=v,Q=m,$=g,Z=_,V=w,q=y,W=A;for(let K=0;K<r;K+=2)E=E+b|0,Z=qe(Z^E,16),B=B+Z|0,b=qe(b^B,12),E=E+b|0,Z=qe(Z^E,8),B=B+Z|0,b=qe(b^B,7),x=x+R|0,V=qe(V^x,16),z=z+V|0,R=qe(R^z,12),x=x+R|0,V=qe(V^x,8),z=z+V|0,R=qe(R^z,7),S=S+C|0,q=qe(q^S,16),Q=Q+q|0,C=qe(C^Q,12),S=S+C|0,q=qe(q^S,8),Q=Q+q|0,C=qe(C^Q,7),M=M+P|0,W=qe(W^M,16),$=$+W|0,P=qe(P^$,12),M=M+P|0,W=qe(W^M,8),$=$+W|0,P=qe(P^$,7),E=E+R|0,W=qe(W^E,16),Q=Q+W|0,R=qe(R^Q,12),E=E+R|0,W=qe(W^E,8),Q=Q+W|0,R=qe(R^Q,7),x=x+C|0,Z=qe(Z^x,16),$=$+Z|0,C=qe(C^$,12),x=x+C|0,Z=qe(Z^x,8),$=$+Z|0,C=qe(C^$,7),S=S+P|0,V=qe(V^S,16),B=B+V|0,P=qe(P^B,12),S=S+P|0,V=qe(V^S,8),B=B+V|0,P=qe(P^B,7),M=M+b|0,q=qe(q^M,16),z=z+q|0,b=qe(b^z,12),M=M+b|0,q=qe(q^M,8),z=z+q|0,b=qe(b^z,7);let Y=0;n[Y++]=o+E|0,n[Y++]=a+x|0,n[Y++]=l+S|0,n[Y++]=c+M|0,n[Y++]=u+b|0,n[Y++]=h+R|0,n[Y++]=f+C|0,n[Y++]=d+P|0,n[Y++]=p+B|0,n[Y++]=v+z|0,n[Y++]=m+Q|0,n[Y++]=g+$|0,n[Y++]=_+Z|0,n[Y++]=w+V|0,n[Y++]=y+q|0,n[Y++]=A+W|0}var bs=Uint32Array.of(1634760805,857760878,2036477234,1797285236),si=new Uint32Array(8),Hi=new Uint32Array(3),Vs=new Uint32Array(4),ob=Vs.subarray(1),Ws=new Uint8Array(64),en=new Uint32Array(Ws.buffer),Xm=new Uint8Array(4096),Fm=new Int32Array(Xm.buffer),Ss=new Float64Array(18),pr=new Uint32Array(4),xf=new Uint8Array(16);function Mn(i,t){return i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24}var ab=4294967294*64;function Bm(i){if(i>ab)throw new Error("arx: counter overflow")}function zm(i,t,e){i.length!==32&&hi(i,32,"arx key");for(let n=0;n<8;n++)si[n]=Mn(i,n*4);if(e){if(t.length!==24)throw new Error("arx: extended nonce must be 24 bytes");for(let n=0;n<4;n++)Vs[n]=Mn(t,n*4);Pa(bs,si,ob,en,Vs[0]),si[0]=en[0]-bs[0]|0,si[1]=en[1]-bs[1]|0,si[2]=en[2]-bs[2]|0,si[3]=en[3]-bs[3]|0,si[4]=en[12]-Vs[0]|0,si[5]=en[13]-Vs[1]|0,si[6]=en[14]-Vs[2]|0,si[7]=en[15]-Vs[3]|0,Hi[0]=0,Hi[1]=Mn(t,16),Hi[2]=Mn(t,20)}else{if(t.length!==12)throw new Error("arx: nonce must be 12 or 16 bytes");Hi[0]=Mn(t,0),Hi[1]=Mn(t,4),Hi[2]=Mn(t,8)}}function km(i,t){let e=i.length,n=e-e%64,s=1;if(n>0)if(Gs&&((i.byteOffset|t.byteOffset)&3)===0){let o=bh(i),a=bh(t),l=n/4;for(let c=0;c<l;c+=16,s++){Pa(bs,si,Hi,en,s);for(let u=0;u<16;u++)a[c+u]=o[c+u]^en[u]}}else for(let o=0;o<n;o+=64,s++){Pa(bs,si,Hi,en,s),Gs||Sh(en);for(let a=0;a<64;a++)t[o+a]=i[o+a]^Ws[a]}let r=e-n;if(r>0){Pa(bs,si,Hi,en,s),Gs||Sh(en);for(let o=0;o<r;o++)t[n+o]=i[n+o]^Ws[o]}}function Hm(i){let t=i.length,e=0;if(t>=128&&Gs){let r=t-t%32;if((i.byteOffset&3)===0)mf(Ss,new Int32Array(i.buffer,i.byteOffset,r/4),r/4),e=r;else{for(;e<r;){let o=Math.min(4096,r-e);Xm.set(i.subarray(e,e+o)),mf(Ss,Fm,o>>>2),e+=o}Fm.fill(0)}}let n=t-t%16;for(;e<n;e+=16)Mh(Ss,Mn(i,e),Mn(i,e+4),Mn(i,e+8),Mn(i,e+12));let s=t-n;if(s>0){en.fill(0,0,4);for(let r=0;r<s;r++)Ws[r]=i[n+r];Mh(Ss,Mn(Ws,0),Mn(Ws,4),Mn(Ws,8),Mn(Ws,12))}}function Gm(i,t,e,n,s){let r=t?t.length:0,o=Gs&&(i.length>=128||r>=128);if(s){for(let a=0;a<4;a++)pr[a]=Mn(s,16+a*4)>>>0;gf(Ss,Mn(s,0),Mn(s,4),Mn(s,8),Mn(s,12),o)}else Pa(bs,si,Hi,en,0),pr[0]=en[4],pr[1]=en[5],pr[2]=en[6],pr[3]=en[7],gf(Ss,en[0]|0,en[1]|0,en[2]|0,en[3]|0,o);r>0&&Hm(t),i.length>0&&Hm(i),Mh(Ss,r|0,Math.floor(r/4294967296)|0,i.length|0,Math.floor(i.length/4294967296)|0),Om(Ss,pr,e,n)}function Vm(i){si.fill(0),Hi.fill(0),Vs.fill(0),en.fill(0),Ss.fill(0),pr.fill(0),i&&xf.fill(0)}function Wm(i){return i===void 0?void 0:hi(i,void 0,"AAD").subarray(0,i.length)}function lb(i){return(t,e,n,...s)=>(df(s,!0),{encrypt(r,o){let a=Wm(n),l=r.length;Bm(l);let c=pf(l+16,o,t,e,a),u=c.subarray(0,l);try{zm(t,e,i);let h=r;return o&&dr(r,u)&&r.byteOffset<u.byteOffset&&(u.set(r),h=u),km(h,u),Gm(u,a,c,l),c}finally{Vm(!1)}},decrypt(r,o){let a=Wm(n),l=r.length-16;Bm(l);let c=pf(l,o,t,e),u=r.subarray(0,l),h=r.subarray(l);try{if(zm(t,e,i),Gm(u,a,xf,0),!Cm(h,xf))throw new Error("invalid tag");let f=u;return o&&dr(u,c)&&u.byteOffset<c.byteOffset&&(c.set(u),f=c),km(f,c),c}finally{Vm(!0)}}})}var qm=Pm({blockSize:64,nonceLength:24,tagLength:16,withAAD:!0},lb(!0));var Ym=24,cb=i=>{if(!/^[0-9a-f]{64}$/i.test(i))throw new Error("pictures_key: 64 znaki szesnastkowe");return Uint8Array.from(i.match(/../g),t=>parseInt(t,16))};function Zm(i,t){let e=new Uint8Array(i),n=t?qm(cb(t),e.subarray(0,Ym)).decrypt(e.subarray(Ym)):e;return JSON.parse(new TextDecoder().decode(n))}function $m(i,t){let e=[...String(i).matchAll(/rgb\((\d+),(\d+),(\d+)\)/g)].map(n=>[+n[1],+n[2],+n[3]]);return e.length?t?Array.from({length:t},(n,s)=>e[Math.min(e.length-1,Math.floor((s+.5)*e.length/t))]):e:null}var hb=100,ub=6e3;function jm(i,t){let e,n,s,r=0,o=!1,a=Date.now(),l=()=>{a=Date.now();let u=new URL(`/api/wled_ws/${encodeURIComponent(i)}`,location.href);u.protocol=u.protocol==="https:"?"wss:":"ws:";let h=e=new WebSocket(u);h.onmessage=f=>{o||h!==e||(a=Date.now(),n=f.data,r||(r=setTimeout(()=>{r=0,!o&&n!==s&&t(s=n)},hb)))}},c=setInterval(()=>{if(document.hidden){a=0,e?.close();return}Date.now()-a<ub||(s&&t(s=null),e?.close(),l())},2e3);return l(),()=>{o=!0,clearInterval(c),clearTimeout(r),e?.close()}}var fb={light:["mdi:lightbulb-outline","💡"],input_boolean:["mdi:toggle-switch-outline","⚙️"],sensor:["mdi:thermometer","🌡️"],climate:["mdi:thermostat","🌡️"],switch:["mdi:power-plug-outline","🔌"]},db=500,pb=700,mb=5*6e4,gb=i=>typeof i=="string"?{entity:i}:i,xb=({entity:i,slider:t,toggle:e})=>{let n=i.split(".")[0];return n==="light"?t?"slider":"switch":n==="climate"?"thermostat":n==="input_boolean"||n==="switch"&&e?"switch":n==="sensor"?"chip":"info"},_b=(i,t)=>i?.state==="active"&&i.attributes?.finishes_at?Math.max(0,Math.round((new Date(i.attributes.finishes_at)-t)/1e3)):0,yb=i=>[...i>=3600?[Math.floor(i/3600)]:[],Math.floor(i/60)%60,i%60].map((t,e)=>e?String(t).padStart(2,"0"):t).join(":"),vb=i=>String(i||"").split(":").reduce((t,e)=>t*60+ +e,0);function bb(i,t,e,n=96){let s=i.map(d=>[(d.lu??d.lc)*1e3,parseFloat(d.s)]).filter(d=>Number.isFinite(d[1])&&Number.isFinite(d[0]));if(!s.length)return null;let r=[],o=0,a=s[0][1];for(let d=0;d<n;d++){let p=t+(e-t)*(d+1)/n,v=0,m=0;for(;o<s.length&&s[o][0]<=p;)a=s[o++][1],v+=a,m++;r.push(m?v/m:a)}let l=Math.min(...r),c=Math.max(...r),u=Math.max(.1,(c-l)*.1),h=l-u,f=c+u;return{low:l,high:c,points:r.map((d,p)=>[p/(n-1),(d-h)/(f-h)])}}function Jm(i,{onToggle:t,onMore:e,onCall:n,onHistory:s}){let r=i.appendChild(document.createElement("div"));r.className="popup",r.hidden=!0;let o=(M,b,R,C={})=>R.appendChild(Object.assign(document.createElement(M),{className:b},C)),a=o("div","sheet",r),l=o("header","",a),c=o("b","",l),u=o("button","close",l,{type:"button",textContent:"✕"}),h=o("div","list",a);u.setAttribute("aria-label","Zamknij");let f=null,d=null,p=[],v=null,m=0,g=null,_=()=>{r.hidden=!0,clearInterval(v),clearTimeout(g),p.forEach(M=>M.stop?.())};u.onclick=_,r.onclick=M=>{M.target===r&&_()};for(let M of["pointerdown","pointermove","keydown"])r.addEventListener(M,()=>{m=Date.now()});let w=({entity:M,icon:b},R)=>{let[C,P]=fb[M.split(".")[0]]??["mdi:circle-small","•"],B=customElements.get("ha-icon")?o("ha-icon","icon",R):o("span","icon",R,{textContent:P});B.localName==="ha-icon"&&B.setAttribute("icon",b||C)},y=({entity:M,name:b})=>b||d?.states[M]?.attributes?.friendly_name||M,A=M=>!M||M.state==="unavailable"||M.state==="unknown",E=(M,b,R)=>{let C=!1;M.addEventListener("pointerdown",()=>{C=!1,clearTimeout(g),g=setTimeout(()=>{C=!0,e(b)},db)});for(let P of["pointerup","pointerleave","pointercancel"])M.addEventListener(P,()=>clearTimeout(g));M.addEventListener("contextmenu",P=>P.preventDefault()),M.addEventListener("click",()=>{C||R(),C=!1})},x={chip(M){let b=o("button","chip",h,{type:"button"});w(M,b);let R=o("span","",b);E(b,M.entity,()=>e(M.entity));let C=()=>{let P=d?.states[M.entity];R.textContent=A(P)?`${y(M)}: niedostępne`:`${P.state} ${P.attributes?.unit_of_measurement??""}`.trim(),b.title=y(M)};return M.graph?[{draw:C},x.graph(M)]:{draw:C}},graph(M){let b=o("button","tile wide graph",h,{type:"button"}),R=o("div","top",b),C=o("span","name",R),P=o("span","value",R),B=b.appendChild(document.createElementNS("http://www.w3.org/2000/svg","svg"));B.setAttribute("viewBox","0 0 300 70"),B.setAttribute("preserveAspectRatio","none");let[z,Q]=["fill","line"].map(q=>{let W=document.createElementNS("http://www.w3.org/2000/svg","path");return W.setAttribute("class",q),B.appendChild(W),W});E(b,M.entity,()=>e(M.entity));let $=!0,Z=async()=>{let q=Date.now(),W=q-24*36e5;try{let Y=(await s(M.entity,new Date(W),new Date(q)))?.[M.entity]||[],K=bb(Y,W,q);if(!$)return;if(!K){P.textContent="brak danych";return}let G=K.points.map(([U,F],at)=>`${at?"L":"M"}${(U*300).toFixed(1)} ${(68-F*64).toFixed(1)}`).join("");Q.setAttribute("d",G),z.setAttribute("d",G+"L300 70L0 70Z"),P.textContent=`${K.low.toFixed(1)}–${K.high.toFixed(1)} ${d?.states[M.entity]?.attributes?.unit_of_measurement??""}`}catch{$&&(P.textContent="brak historii")}};Z();let V=setInterval(Z,mb);return{draw(){C.textContent=`${y(M)}, 24 h`},stop(){$=!1,clearInterval(V)}}},info(M){let b=o("button",`tile${M.wide?" wide":""}`,h,{type:"button"});w(M,b);let R=o("span","name",b),C=o("span","value",b);return E(b,M.entity,()=>e(M.entity)),{draw(){let P=d?.states[M.entity];R.textContent=y(M),b.classList.toggle("on",P?.state==="on"),C.textContent=A(P)?"niedostępne":P.state==="on"?"wł.":P.state==="off"?"wył.":P.state}}},switch(M){let b=o("button",`tile${M.wide?" wide":""}`,h,{type:"button"});w(M,b);let R=o("span","name",b),C=o("span","value",b);E(b,M.entity,()=>{A(d?.states[M.entity])||t(M.entity)});let P=M.timer&&o("div","timer wide",h),B=P&&o("i","",P),z=P&&o("span","",P),Q=()=>{if(!P)return;let $=d?.states[M.timer],Z=_b($,Date.now()),V=vb($?.attributes?.duration);P.hidden=d?.states[M.entity]?.state!=="on"||!Z,z.textContent=`${y(M)}: zostało ${yb(Z)}`,B.style.width=`${V?Math.min(100,Z/V*100):0}%`};return{tick:Q,draw(){let $=d?.states[M.entity],Z=$?.state==="on",V=$?.attributes?.brightness;R.textContent=y(M),b.classList.toggle("on",Z),b.disabled=A($),C.textContent=A($)?"niedostępne":Z?V?`${Math.round(V/2.55)}%`:"wł.":"wył.",Q()}}},slider(M){let b=o("div",`tile slider${M.wide?" wide":""}`,h),R=o("i","",b),C=o("span","name",b),P=o("span","value",b),B=o("input","",b,{type:"range",min:0,max:100,step:1}),z=o("button","power",b,{type:"button"});w(M,z),B.setAttribute("aria-label",y(M)),z.setAttribute("aria-label",`${y(M)}: włącz lub wyłącz`);let Q=0,$=V=>{R.style.width=`${V}%`,P.textContent=V?`${V}%`:"wył.",b.classList.toggle("on",V>0)};B.oninput=()=>{Q=Date.now()+6e4,$(+B.value)},B.onchange=()=>{Q=Date.now()+1500;let V=+B.value;n("light",V?"turn_on":"turn_off",{entity_id:M.entity,...V&&{brightness_pct:V}})},E(z,M.entity,()=>{Q=0,t(M.entity)});let Z=()=>{let V=d?.states[M.entity];if(C.textContent=y(M),B.disabled=z.disabled=A(V),A(V)){R.style.width=0,P.textContent="niedostępne";return}if(Date.now()<Q)return;let q=V.state==="on"?Math.max(1,Math.round((V.attributes?.brightness??255)/2.55)):0;B.value=q,$(q)};return{draw:Z,tick:Z}},thermostat(M){let b=o("div","tile wide thermostat",h);w(M,b);let R=o("button","name",b,{type:"button"}),C=o("span","",R),P=o("small","",R),[B,z,Q]=[o("button","step",b,{type:"button",textContent:"−"}),o("span","target",b),o("button","step",b,{type:"button",textContent:"+"})];B.setAttribute("aria-label","Zmniejsz temperaturę"),Q.setAttribute("aria-label","Zwiększ temperaturę"),E(R,M.entity,()=>e(M.entity));let $=null,Z=null,V=0,q=Y=>{let K=d?.states[M.entity]?.attributes||{},G=K.target_temp_step||.5,U=$??K.temperature;U!=null&&($=+Math.min(K.max_temp??99,Math.max(K.min_temp??0,U+Y*G)).toFixed(2),V=1/0,W(),clearTimeout(Z),Z=setTimeout(()=>{Z=null,V=Date.now()+3e3,n("climate","set_temperature",{entity_id:M.entity,temperature:$})},pb))};B.onclick=()=>q(-1),Q.onclick=()=>q(1);let W=()=>{let Y=d?.states[M.entity],K=Y?.attributes||{};$!==null&&(Date.now()>V||V!==1/0&&K.temperature===$)&&($=null),C.textContent=y(M),B.disabled=Q.disabled=A(Y)||(K.temperature??null)===null,P.textContent=A(Y)?"niedostępne":`teraz ${K.current_temperature??"–"} °C, ${Y.state==="off"?"wyłączony":K.hvac_action==="heating"?"grzeje":"nie grzeje"}`,z.textContent=`${$??K.temperature??"–"} °C`};return{draw:W,tick:W}}},S=()=>{r.hidden||p.forEach(M=>M.draw())};return{open(M){_(),f=M,h.replaceChildren(),c.textContent=M.title||"Akwarium",p=(M.entities||[]).map(gb).flatMap(b=>x[xb(b)](b)),r.hidden=!1,a.scrollTop=0,m=Date.now(),S(),v=setInterval(()=>{p.forEach(b=>b.tick?.()),f.auto_close&&Date.now()-m>f.auto_close*1e3&&_()},1e3)},update(M){d=M,S()},hide:_}}var Km=`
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
  .popup .step{flex:none;width:44px;height:44px;font-size:22px;line-height:1;background:rgba(var(--a),.12);border:1px solid rgba(var(--a),.3);border-radius:12px}.popup .target{min-width:66px;text-align:center;font-size:17px}`;var Qm=i=>xh.filter(t=>t.kind===i).map(t=>t.id),Sb={rooms:["Pomieszczenie",Mi.map(i=>i.id)],doors:["Drzwi",Qm("door")],windows:["Okno",Qm("window")],shutters:["Roleta",_h],lamps:["Lampa",ch],outdoor:["Światło zewnętrzne",Aa]},Mb=/^[a-z_]+\.[a-z0-9_]+$/,Eb=["type","name","title","icon","pictures","pictures_key","card_mod","visibility"];function t0(i){let t={...i},e=[];for(let[n,[s,r]]of Object.entries(Sb))i[n]&&(t[n]=Object.fromEntries(Object.entries(i[n]).filter(([o,a])=>r.includes(o)?!0:(e.push({kind:s,id:o,entity:a?.entity??a?.light}),!1))));return{config:t,unknown:e}}function e0(i){let t=new Map,e=(n,s)=>{if(typeof n=="string")Mb.test(n)&&!t.has(n)&&t.set(n,s.join(" › "));else if(n&&typeof n=="object")for(let[r,o]of Object.entries(n))Eb.includes(r)||e(o,Array.isArray(n)?s:[...s,r])};return e(i,[]),[...t].map(([n,s])=>({entity:n,where:s}))}var n0=(i,t)=>i.filter(({entity:e})=>!t[e]);function i0(i,t){let e=i.appendChild(document.createElement("div"));e.className="popup problems",e.hidden=!0;let n=(u,h,f,d="")=>f.appendChild(Object.assign(document.createElement(u),{className:h,textContent:d})),s=n("div","sheet",e),r=n("header","",s),o=n("div","",s);n("b","",r,"Nieznane encje");let a=n("button","close",r,"✕");a.type="button",a.setAttribute("aria-label","Zamknij");let l=()=>{e.hidden=!0};a.onclick=l,e.onclick=u=>{u.target===e&&l()},t.onclick=()=>{e.hidden=!1};let c;return{hide:l,show(u,h){let f=JSON.stringify([u,h]),d=u.length+h.length;if(f===c)return;c=f,t.hidden=!d,t.textContent=`⚠ Nieznane: ${d}`,d||l();let p=(v,m,g)=>{if(g.length){n("h4","",o,v),n("small","",o,m);for(let[_,w]of g){let y=n("div","problem",o);n("b","",y,_),n("small","",y,w)}}};o.replaceChildren(),p("Nie ma ich w Home Assistant","Encja została usunięta, ma inną nazwę albo jej integracja jeszcze się nie uruchomiła.",h.map(v=>[v.entity,v.where])),p("Tej wersji karty nieznane","Zwykle znaczy to, że aplikacja trzyma w pamięci starszą wersję karty: zamknij ją całkiem i otwórz ponownie. Inaczej sprawdź pisownię.",u.map(v=>[`${v.kind}: ${v.id}`,v.entity||"bez encji"]))}}}var s0=`
  .bar button.warn{background:#5a3d12;border-color:#c98a2b;color:#ffe2b0}
  .problems h4{margin:12px 4px 2px;font-size:16px}.problems small{margin:0 4px}
  .problems .problem{margin-top:8px;padding:9px 12px;border:1px solid rgba(var(--a),.2);border-radius:12px;overflow-wrap:anywhere}.problems .problem b{font-weight:600}.problems .problem small{margin:2px 0 0}`;var wb=[255,253,250],r0=(i,t)=>i.lamps?.[t]?.entity??(t.startsWith("sypialnia_")?i.rooms?.sypialnia?.light:void 0),Tb={halogen_rogi:"Rogi",halogen_srodki:"Środki",led_front:"LED front",sople:"Sople",taras:"Taras",kinkiet_sypialnia:"Kinkiet",kinkiety_wejscie:"Wejście"},Ab=["pasek_pd","pasek_salon","pasek_rtv"],_f=class extends HTMLElement{setConfig(t){if(t.view&&!["inside","outside"].includes(t.view))throw new Error("view: inside albo outside");if(t.daylight&&!Number.isFinite(t.daylight.orientation))throw new Error("daylight.orientation: azymut (stopnie), w który patrzy górna krawędź rzutu");let e=t0(t);this._config=e.config,this._unknown=e.unknown,this._used=e0(e.config),this._outside=t.view==="outside",this._zoom=null,this._destroy(),this.isConnected&&this._build()}set hass(t){this._hass=t,this._sync()}connectedCallback(){this._config&&!this._scene&&this._build()}disconnectedCallback(){this._destroy()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8}}static getStubConfig(){return{}}_destroy(){this._zoom=null,clearInterval(this._clock),this._nature=null,this._stopLive(),this._scene?.dispose(),this._scene=null,this._last=null}_build(){let t=this._config,e=this.shadowRoot||this.attachShadow({mode:"open"});e.innerHTML=`<style>
      :host{display:block;height:100%}
      ha-card,.wrap{display:block;width:100%;height:100%;overflow:hidden}
      .view{width:100%;height:100%;min-height:280px;aspect-ratio:${t.aspect_ratio||"4 / 3"};touch-action:none}
      ha-card{position:relative}
      .bar{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 20px)}
      .bar button{font:500 13px system-ui,sans-serif;color:#e6ebf2;background:rgba(38,45,56,.86);border:1px solid #4a5569;border-radius:16px;padding:7px 13px;cursor:pointer}
      .bar button.on{background:#e8b04a;border-color:#e8b04a;color:#1d1a12}
      .bar button[hidden],.room[hidden]{display:none}
      .room{align-self:center;margin-left:6px;pointer-events:none;font:600 17px system-ui,sans-serif;color:#e6ebf2;text-shadow:0 1px 4px #000}
      .bar .back{font-size:16px;padding:11px 20px;border-radius:22px}${Km}${s0}
    </style><ha-card><div class="view"></div><div class="bar"></div></ha-card>`;let n=e.querySelector(".bar");this._popup=Jm(e.querySelector("ha-card"),{onToggle:o=>this._hass?.callService("homeassistant","toggle",{entity_id:o}),onMore:o=>this._moreInfo(o),onCall:(o,a,l)=>this._hass?.callService(o,a,l),onHistory:(o,a,l)=>this._hass.callWS({type:"history/history_during_period",start_time:a.toISOString(),end_time:l.toISOString(),entity_ids:[o],minimal_response:!0,no_attributes:!0})});let s=(o,a)=>n.appendChild(Object.assign(document.createElement("button"),{type:"button",textContent:o,onclick:a}));this._backButton=s("← Powrót",()=>this._zoomTo(null)),this._backButton.className="back",this._roomTitle=n.appendChild(Object.assign(document.createElement("div"),{className:"room"})),this._viewButton=s("",()=>{this._outside=!this._outside,this._showView()}),this._chips=Aa.filter(o=>t.outdoor?.[o]?.entity).map(o=>[o,s(Tb[o],()=>this._toggle(t.outdoor[o]))]);let r=s("");r.className="warn",r.hidden=!0,this._problems=i0(e.querySelector("ha-card"),r);try{this._scene=Sm(e.querySelector(".view"),{wallHeight:Math.max(oh,t.wall_height??oh),elevation:t.elevation??70,azimuth:t.azimuth??0,labels:t.labels??!0,names:Object.fromEntries(Object.entries(t.rooms||{}).map(([o,a])=>[o,a.name])),mirror:t.mirror??!1,orientation:t.daylight?.orientation,interactive:t.interactive??!0,onZoom:t.room_zoom===!1?void 0:o=>this._zoomTo(o),onTap:(o,a)=>{let l=this._config;if(o==="aquarium"&&l.aquarium){this._popup.open(l.aquarium);return}if(o==="lamp"&&l.lamps?.[a]?.master){this._toggle(l.lamps[a]);return}let c={room:l.rooms?.[a]?.light,door:l.doors?.[a]?.entity,window:l.windows?.[a]?.entity??l.shutters?.[_i.find(u=>u.sashes.includes(a))?.id]?.entity,shutter:l.shutters?.[a]?.entity,lamp:r0(l,a),outdoor:l.outdoor?.[a]?.entity,tv:l.tv?.entity}[o];c&&(["room","lamp","outdoor"].includes(o)?this._hass?.callService("homeassistant","toggle",{entity_id:c}):this._moreInfo(c))}})}catch(o){console.error("floorplan-3d-card",o),n.remove();let a=e.querySelector(".view");a.style.cssText="display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)",a.textContent=`Nie udało się uruchomić widoku 3D: ${o.message}`;return}this._scene.setTime(new Date),this._clock=setInterval(()=>{this._scene.setTime(new Date),this._syncNature()},6e4),this._sync(),this._showView(),this._loadPictures(this._scene)}async _loadPictures(t){let e=this._config.pictures;if(e)try{let n=typeof e=="string"?await fetch(e):null;if(n&&!n.ok)throw new Error(`${e}: ${n.status}`);let s=n?Zm(await n.arrayBuffer(),this._config.pictures_key):e;await Promise.all(Op.filter(r=>String(s[r]).startsWith("data:image/")).map(async r=>{let o=await bm(s[r]);this._scene===t?t.setPicture(r,o):o.dispose()}))}catch(n){console.warn("floorplan-3d-card: nie wczytano obrazów",n)}}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_toggle(t){this._hass?.callService("homeassistant",fr(t,this._hass.states)?"turn_off":"turn_on",{entity_id:t.master||t.entity}),t.master&&this._hass?.states[t.entity]?.state==="off"&&this._hass.callService("homeassistant","turn_on",{entity_id:t.entity})}_zoomTo(t){this._popup.hide(),this._problems.hide(),this._zoom=t,this._scene.zoomTo(t),this._showView()}_showView(){this._scene.setOutside(this._outside),this._backButton.hidden=this._roomTitle.hidden=!this._zoom,this._roomTitle.textContent=this._zoom?this._config.rooms?.[this._zoom]?.name||Mi.find(t=>t.id===this._zoom).name:"",this._viewButton.hidden=!!this._zoom||this._config.view_switch===!1,this._viewButton.textContent=this._outside?"Pokaż wnętrze":"Pokaż z zewnątrz";for(let[t,e]of this._chips)e.hidden=!this._outside||t==="sople"&&!this._season;this._syncLive()}_syncLive(){let t=this._config,e=this._hass?.states||{},n=t.outdoor?.led_front,s=r=>e[r.live]?.attributes?.entry_id;this._watch("led_front",this._outside&&fr(n,e)?s(n):void 0,30);for(let r of Ab)this._watch(r,!this._outside&&fr(t.lamps?.[r],e)?s(t.lamps[r]):void 0)}_watch(t,e,n){let s=this._live[t];if(s?.entryId===e||(s?.end(),delete this._live[t],s?.leds&&this._plain(t),!e))return;let r=this._live[t]={entryId:e,leds:null};r.end=jm(e,o=>{r.leds=o&&$m(o,n),r.leds?this._scene.setLeds(t,r.leds):this._plain(t)})}_stopLive(){for(let t of Object.values(this._live||{}))t.end();this._live={}}_plain(t){t==="led_front"?this._plainLeds():this._plainLamp(t)}_plainLeds(){let t=this._config.outdoor?.led_front,e=this._hass?.states||{},n=e[t?.entity]?.attributes;this._scene.setOutdoor("led_front",fr(t,e),n?.rgb_color??void 0,(n?.brightness??255)/255)}_plainLamp(t){let e=this._config,n=this._hass?.states[r0(e,t)],s=e.lamps?.[t]?.master,r=t==="lustro_wc"?wm(n):n?.attributes?.rgb_color??e.lamps?.[t]?.color??wb;this._scene.setLamp(t,n?.state==="on"&&(!s||this._hass.states[s]?.state==="on"),r,(n?.attributes?.brightness??255)/255)}_syncNature(){let t=this._config.daylight,e=this._hass;if(!t||!e||!this._scene)return;let n=e.config,s=e.states[t.sun]?.attributes,r=Number.isFinite(n?.latitude)&&!t.sun?fm(new Date,n.latitude,n.longitude):s;if(!Number.isFinite(r?.elevation))return;let o={azimuth:r.azimuth,elevation:r.elevation,weather:rm(e.states[t.weather])},a=this._nature;a&&Math.abs(a.azimuth-o.azimuth)<.5&&Math.abs(a.elevation-o.elevation)<.15&&a.weather.clouds===o.weather.clouds&&a.weather.wet===o.weather.wet||(this._nature=o,this._scene.setNature(o))}_sync(){if(!this._scene)return;this._syncNature(),this._popup.update(this._hass),this._problems.show(this._unknown,this._hass?n0(this._used,this._hass.states):[]);let t=this._config,e=this._hass?.states||{},s=[...Object.values(t.rooms||{}).map(c=>c.light),...["doors","windows","shutters","lamps","outdoor"].flatMap(c=>Object.values(t[c]||{}).flatMap(u=>[u.entity,u.master,u.live])),t.outdoor?.sople?.season,t.night?.entity,t.tv?.entity,t.tv?.ambilight,t.aquarium?.light].map(c=>e[c]);if(this._last&&s.every((c,u)=>c===this._last[u]))return;this._last=s;for(let[c,{light:u,color:h}]of Object.entries(t.rooms||{})){let f=e[u];this._scene.setRoomLight(c,f?.state==="on",f?.attributes?.rgb_color??h,(f?.attributes?.brightness??255)/255)}for(let c of ch)(!this._live[c]?.leds||!fr(t.lamps[c],e))&&this._plainLamp(c);let r=e[t.tv?.ambilight],o=r?.attributes?.rgb_color,a=e[t.aquarium?.light];this._scene.setTv(Jp(e[t.tv?.entity]),r?.state==="on"&&(o&&/manual|custom_color/i.test(r.attributes.effect||"")?[...o]:!0)),this._scene.setAquarium(a?.state==="on",(a?.attributes?.brightness??255)/255);let l=Aa.map(c=>{let u=e[t.outdoor?.[c]?.entity],h=fr(t.outdoor?.[c],e);return c==="led_front"?(!h||!this._live.led_front?.leds)&&this._plainLeds():this._scene.setOutdoor(c,h,u?.attributes?.rgb_color??void 0,(u?.attributes?.brightness??255)/255),this._chips.find(([f])=>f===c)?.[1].classList.toggle("on",h),h});this._season=Tm(t.outdoor?.sople,e),this._scene.setSeason(this._season),this._scene.setNight(Am(t.night,e,l.some(Boolean))),this._showView();for(let c of xh){let u=(c.kind==="door"?t.doors:t.windows)?.[c.id];this._scene.set(c.key,Mm(c,u,e[u?.entity]))}for(let c of _h)this._scene.set(`roleta:${c}`,Em(e[t.shutters?.[c]?.entity]))}};customElements.get("floorplan-3d-card")||(customElements.define("floorplan-3d-card",_f),window.customCards=window.customCards||[],window.customCards.push({type:"floorplan-3d-card",name:"Rzut domu 2,5D",description:"Własny widok domu z góry"}));})();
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
