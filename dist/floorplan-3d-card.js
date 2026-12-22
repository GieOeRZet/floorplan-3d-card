(()=>{var Gs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fd=0,Ru=1,Bd=2;var dr=1,zd=2,go=3,Ws=0,kn=1,Ee=2,pr=0,xo=1,es=2,Cu=3,Pu=4,gc=5;var mr=100,kd=101,Hd=102,Gd=103,Vd=104,xc=200,_c=201,Wd=202,Xd=203,Iu=204,Lu=205,qd=206,Yd=207,Zd=208,$d=209,jd=210,Jd=211,Kd=212,yc=213,vc=214,Ol=0,Fl=1,Bl=2,Zr=3,zl=4,kl=5,Hl=6,Gl=7,Du=0,Qd=1,tp=2,ns=0,Nu=1,Uu=2,Ou=3,Fu=4,Bu=5,zu=6,ku=7;var Hu=300,ws=301,Xs=302,Ma=303,wa=304,An=1e3,ji=1001,Vl=1002,pn=1003,bc=1004;var Gu=1005;var mn=1006,ep=1007;var gr=1008;var ui=1009,Vu=1010,Wu=1011,_o=1012,Sc=1013,ki=1014,si=1015,Hi=1016,Mc=1017,wc=1018,xr=1020,Xu=35902,qu=35899,Yu=1021,Zu=1022,Gi=1023,Qi=1026,is=1027,Ec=1028,Tc=1029,qs=1030,Ac=1031;var Rc=1033,Ea=33776,Ta=33777,Aa=33778,Ra=33779,Cc=35840,Pc=35841,Ic=35842,Lc=35843,Dc=36196,Nc=37492,Uc=37496,Oc=37488,Fc=37489,Ca=37490,Bc=37491,zc=37808,kc=37809,Hc=37810,Gc=37811,Vc=37812,Wc=37813,Xc=37814,qc=37815,Yc=37816,Zc=37817,$c=37818,jc=37819,Jc=37820,Kc=37821,Qc=36492,th=36494,eh=36495,nh=36283,ih=36284,Pa=36285,sh=36286;var Zo=2300,Wl=2301,Dl=2302,mu=2303,gu=2400,xu=2401,_u=2402;var np=3200;var rh=0,ip=1,Es="",ge="srgb",$o="srgb-linear",jo="linear",tn="srgb";var Nl=7680;var sp=519,rp=512,op=513,ap=514,$u=515,lp=516,cp=517,ju=518,Ju=519,Ku=35044;var Qu="300 es",Ti=2e3,$r=2001;function W0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var X0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(X0.Float16Array=Float16Array);function q0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hp(){let i=jr("canvas");return i.style.display="block",i}var Wf={},Jr=null;function Jo(...i){let t="THREE."+i.shift();Jr?Jr("log",t,...i):console.log(t,...i)}function up(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function be(...i){i=up(i);let t="THREE."+i.shift();if(Jr)Jr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ve(...i){i=up(i);let t="THREE."+i.shift();if(Jr)Jr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ji(...i){let t=i.join(" ");t in Wf||(Wf[t]=!0,be(...i))}function fp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var dp={[Ol]:Ol,[Bl]:Hl,[zl]:zl,[Zr]:kl,[Fl]:Fl,[Hl]:Bl,[Gl]:Gl,[kl]:Zr},Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xf=1234567,Wo=Math.PI/180,Kr=180/Math.PI;function Ts(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]+"-"+Wn[t&255]+Wn[t>>8&255]+"-"+Wn[t>>16&15|64]+Wn[t>>24&255]+"-"+Wn[e&63|128]+Wn[e>>8&255]+"-"+Wn[e>>16&255]+Wn[e>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function tf(i,t){return(i%t+t)%t}function Y0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Z0(i,t,e){return i!==t?(e-i)/(t-i):0}function Xo(i,t,e){return(1-e)*i+e*t}function $0(i,t,e,n){return Xo(i,t,1-Math.exp(-e*n))}function j0(i,t=1){return t-Math.abs(tf(i,t*2)-t)}function J0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function K0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Q0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function tg(i,t){return i+Math.random()*(t-i)}function eg(i){return i*(.5-Math.random())}function ng(i){i!==void 0&&(Xf=i);let t=Xf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ig(i){return i*Wo}function sg(i){return i*Kr}function rg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function og(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ia(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ag(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),a=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(l*u,a*h,a*f,l*c);break;case"YZY":i.set(a*f,l*u,a*h,l*c);break;case"ZXZ":i.set(a*h,a*f,l*u,l*c);break;case"XZX":i.set(l*u,a*p,a*d,l*c);break;case"YXY":i.set(a*d,l*u,a*p,l*c);break;case"ZYZ":i.set(a*p,a*d,l*u,l*c);break;default:be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ef(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function nf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Mn={DEG2RAD:Wo,RAD2DEG:Kr,generateUUID:Ts,clamp:Ce,euclideanModulo:tf,mapLinear:Y0,inverseLerp:Z0,lerp:Xo,damp:$0,pingpong:j0,smoothstep:J0,smootherstep:K0,randInt:Q0,randFloat:tg,randFloatSpread:eg,seededRandom:ng,degToRad:ig,radToDeg:sg,isPowerOfTwo:rg,ceilPowerOfTwo:og,floorPowerOfTwo:Ia,setQuaternionFromProperEuler:ag,normalize:nf,denormalize:ef},Ot=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ni=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(h!==y||a!==f||c!==d||u!==p){let m=a*f+c*d+u*p+h*y;m<0&&(f=-f,d=-d,p=-p,y=-y,m=-m);let g=1-l;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);g=Math.sin(g*v)/T,l=Math.sin(l*v)/T,a=a*g+f*l,c=c*g+d*l,u=u*g+p*l,h=h*g+y*l}else{a=a*g+f*l,c=c*g+d*l,u=u*g+p*l,h=h*g+y*l;let v=1/Math.sqrt(a*a+c*c+u*u+h*h);a*=v,c*=v,u*=v,h*=v}}t[e]=a,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=l*p+u*h+a*d-c*f,t[e+1]=a*p+u*f+c*h-l*d,t[e+2]=c*p+u*d+l*f-a*h,t[e+3]=u*p-l*h-a*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),u=l(s/2),h=l(r/2),f=a(n/2),d=a(s/2),p=a(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:be("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],u=e[6],h=e[10],f=n+l+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-a)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>l&&n>h){let d=2*Math.sqrt(1+n-l-h);this._w=(u-a)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(l>h){let d=2*Math.sqrt(1+l-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(a+u)/d}else{let d=2*Math.sqrt(1+h-n-l);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(a+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,u=e._w;return this._x=n*u+o*l+s*c-r*a,this._y=s*u+o*a+r*l-n*c,this._z=r*u+o*c+n*a-s*l,this._w=o*u-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);a=Math.sin(a*c)/u,e=Math.sin(e*c)/u,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),u=2*(l*e-r*s),h=2*(r*n-o*e);return this.x=e+a*c+o*h-l*u,this.y=n+a*u+l*c-r*h,this.z=s+a*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gh.copy(this).projectOnVector(t),this.sub(Gh)}reflect(t){return this.sub(Gh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gh=new nt,qf=new ni,Te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=l,u[3]=e,u[4]=r,u[5]=a,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],y=s[0],m=s[3],g=s[6],v=s[1],T=s[4],b=s[7],R=s[2],w=s[5],x=s[8];return r[0]=o*y+l*v+a*R,r[3]=o*m+l*T+a*w,r[6]=o*g+l*b+a*x,r[1]=c*y+u*v+h*R,r[4]=c*m+u*T+h*w,r[7]=c*g+u*b+h*x,r[2]=f*y+d*v+p*R,r[5]=f*m+d*T+p*w,r[8]=f*g+d*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],u=t[8];return e*o*u-e*l*c-n*r*u+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],u=t[8],h=u*o-l*c,f=l*a-u*r,d=c*r-o*a,p=e*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=h*y,t[1]=(s*c-u*n)*y,t[2]=(l*n-s*o)*y,t[3]=f*y,t[4]=(u*e-s*a)*y,t[5]=(s*r-l*e)*y,t[6]=d*y,t[7]=(n*a-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return Ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vh.makeScale(t,e)),this}rotate(t){return Ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vh.makeRotation(-t)),this}translate(t,e){return Ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vh=new Te,Yf=new Te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zf=new Te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lg(){let i={enabled:!0,workingColorSpace:$o,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===tn&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tn&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$o]:{primaries:t,whitePoint:n,transfer:jo,toXYZ:Yf,fromXYZ:Zf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:t,whitePoint:n,transfer:tn,toXYZ:Yf,fromXYZ:Zf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}}),i}var ze=lg();function xs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rr,Xl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rr===void 0&&(Rr=jr("canvas")),Rr.width=t.width,Rr.height=t.height;let s=Rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xs(e[n]/255)*255):e[n]=xs(e[n]);return{data:e,width:t.width,height:t.height}}else return be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cg=0,Qr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Ts(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Wh(s[o].image)):r.push(Wh(s[o]))}else r=Wh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(be("Texture: Unable to serialize Texture."),{})}var hg=0,Xh=new nt,Yn=class i extends Ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ji,s=ji,r=mn,o=gr,l=Gi,a=ui,c=i.DEFAULT_ANISOTROPY,u=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Ts(),this.name="",this.source=new Qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xh).x}get height(){return this.source.getSize(Xh).y}get depth(){return this.source.getSize(Xh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){be(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){be(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case An:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case Vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case An:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case Vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=Hu;Yn.DEFAULT_ANISOTROPY=1;var nn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],u=a[4],h=a[8],f=a[1],d=a[5],p=a[9],y=a[2],m=a[6],g=a[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(d+1)/2,R=(g+1)/2,w=(u+f)/4,x=(h+y)/4,S=(p+m)/4;return T>b&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=x/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=S/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(h-y)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ql=class extends Ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new nn(0,0,t,e),this.scissorTest=!1,this.viewport=new nn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends ql{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ko=class extends Yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends Yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var De=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,a,c,u,h,f,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,u,h,f,d,p,y,m)}set(t,e,n,s,r,o,l,a,c,u,h,f,d,p,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cr.setFromMatrixColumn(t,0).length(),r=1/Cr.setFromMatrixColumn(t,1).length(),o=1/Cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,p=l*u,y=l*h;e[0]=a*u,e[4]=-a*h,e[8]=c,e[1]=d+p*c,e[5]=f-y*c,e[9]=-l*a,e[2]=y-f*c,e[6]=p+d*c,e[10]=o*a}else if(t.order==="YXZ"){let f=a*u,d=a*h,p=c*u,y=c*h;e[0]=f+y*l,e[4]=p*l-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-l,e[2]=d*l-p,e[6]=y+f*l,e[10]=o*a}else if(t.order==="ZXY"){let f=a*u,d=a*h,p=c*u,y=c*h;e[0]=f-y*l,e[4]=-o*h,e[8]=p+d*l,e[1]=d+p*l,e[5]=o*u,e[9]=y-f*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let f=o*u,d=o*h,p=l*u,y=l*h;e[0]=a*u,e[4]=p*c-d,e[8]=f*c+y,e[1]=a*h,e[5]=y*c+f,e[9]=d*c-p,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let f=o*a,d=o*c,p=l*a,y=l*c;e[0]=a*u,e[4]=y-f*h,e[8]=p*h+d,e[1]=h,e[5]=o*u,e[9]=-l*u,e[2]=-c*u,e[6]=d*h+p,e[10]=f-y*h}else if(t.order==="XZY"){let f=o*a,d=o*c,p=l*a,y=l*c;e[0]=a*u,e[4]=-h,e[8]=c*u,e[1]=f*h+y,e[5]=o*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=l*u,e[10]=y*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ug,t,fg)}lookAt(t,e,n){let s=this.elements;return yi.subVectors(t,e),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Ls.crossVectors(n,yi),Ls.lengthSq()===0&&(Math.abs(n.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Ls.crossVectors(n,yi)),Ls.normalize(),Ka.crossVectors(yi,Ls),s[0]=Ls.x,s[4]=Ka.x,s[8]=yi.x,s[1]=Ls.y,s[5]=Ka.y,s[9]=yi.y,s[2]=Ls.z,s[6]=Ka.z,s[10]=yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],y=n[6],m=n[10],g=n[14],v=n[3],T=n[7],b=n[11],R=n[15],w=s[0],x=s[4],S=s[8],H=s[12],_=s[1],A=s[5],C=s[9],E=s[13],O=s[2],V=s[6],k=s[10],j=s[14],D=s[3],I=s[7],z=s[11],$=s[15];return r[0]=o*w+l*_+a*O+c*D,r[4]=o*x+l*A+a*V+c*I,r[8]=o*S+l*C+a*k+c*z,r[12]=o*H+l*E+a*j+c*$,r[1]=u*w+h*_+f*O+d*D,r[5]=u*x+h*A+f*V+d*I,r[9]=u*S+h*C+f*k+d*z,r[13]=u*H+h*E+f*j+d*$,r[2]=p*w+y*_+m*O+g*D,r[6]=p*x+y*A+m*V+g*I,r[10]=p*S+y*C+m*k+g*z,r[14]=p*H+y*E+m*j+g*$,r[3]=v*w+T*_+b*O+R*D,r[7]=v*x+T*A+b*V+R*I,r[11]=v*S+T*C+b*k+R*z,r[15]=v*H+T*E+b*j+R*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],y=t[7],m=t[11],g=t[15],v=a*d-c*f,T=l*d-c*h,b=l*f-a*h,R=o*d-c*u,w=o*f-a*u,x=o*h-l*u;return e*(y*v-m*T+g*b)-n*(p*v-m*R+g*w)+s*(p*T-y*R+g*x)-r*(p*b-y*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],u=t[10];return e*(o*u-l*c)-n*(r*u-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],y=t[13],m=t[14],g=t[15],v=e*l-n*o,T=e*a-s*o,b=e*c-r*o,R=n*a-s*l,w=n*c-r*l,x=s*c-r*a,S=u*y-h*p,H=u*m-f*p,_=u*g-d*p,A=h*m-f*y,C=h*g-d*y,E=f*g-d*m,O=v*E-T*C+b*A+R*_-w*H+x*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return t[0]=(l*E-a*C+c*A)*V,t[1]=(s*C-n*E-r*A)*V,t[2]=(y*x-m*w+g*R)*V,t[3]=(f*w-h*x-d*R)*V,t[4]=(a*_-o*E-c*H)*V,t[5]=(e*E-s*_+r*H)*V,t[6]=(m*b-p*x-g*T)*V,t[7]=(u*x-f*b+d*T)*V,t[8]=(o*C-l*_+c*S)*V,t[9]=(n*_-e*C-r*S)*V,t[10]=(p*w-y*b+g*v)*V,t[11]=(h*b-u*w-d*v)*V,t[12]=(l*H-o*A-a*S)*V,t[13]=(e*A-n*H+s*S)*V,t[14]=(y*T-p*R-m*v)*V,t[15]=(u*R-h*T+f*v)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,u=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,u*l+n,u*a-s*o,0,c*a-s*l,u*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,u=o+o,h=l+l,f=r*c,d=r*u,p=r*h,y=o*u,m=o*h,g=l*h,v=a*c,T=a*u,b=a*h,R=n.x,w=n.y,x=n.z;return s[0]=(1-(y+g))*R,s[1]=(d+b)*R,s[2]=(p-T)*R,s[3]=0,s[4]=(d-b)*w,s[5]=(1-(f+g))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(p+T)*x,s[9]=(m-v)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Cr.set(s[0],s[1],s[2]).length(),l=Cr.set(s[4],s[5],s[6]).length(),a=Cr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ii.copy(this);let c=1/o,u=1/l,h=1/a;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=u,Ii.elements[5]*=u,Ii.elements[6]*=u,Ii.elements[8]*=h,Ii.elements[9]*=h,Ii.elements[10]*=h,e.setFromRotationMatrix(Ii),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=Ti,a=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,y;if(a)p=r/(o-r),y=o*r/(o-r);else if(l===Ti)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(l===$r)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=Ti,a=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,y;if(a)p=1/(o-r),y=o/(o-r);else if(l===Ti)p=-2/(o-r),y=-(o+r)/(o-r);else if(l===$r)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cr=new nt,Ii=new De,ug=new nt(0,0,0),fg=new nt(1,1,1),Ls=new nt,Ka=new nt,yi=new nt,$f=new De,jf=new ni,Oi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:be("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $f.makeRotationFromQuaternion(t),this.setFromRotationMatrix($f,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jf.setFromEuler(this),this.setFromQuaternion(jf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dg=0,Jf=new nt,Pr=new ni,fs=new De,Qa=new nt,Do=new nt,pg=new nt,mg=new ni,Kf=new nt(1,0,0),Qf=new nt(0,1,0),td=new nt(0,0,1),ed={type:"added"},gg={type:"removed"},Ir={type:"childadded",child:null},qh={type:"childremoved",child:null},Yh=!0,Zh=!0,Rn=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new Oi,n=new ni,s=new nt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new Te}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=Yh,this.matrixWorldAutoUpdate=Zh,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.premultiply(Pr),this}rotateX(t){return this.rotateOnAxis(Kf,t)}rotateY(t){return this.rotateOnAxis(Qf,t)}rotateZ(t){return this.rotateOnAxis(td,t)}translateOnAxis(t,e){return Jf.copy(t).applyQuaternion(this.quaternion),this.position.add(Jf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kf,t)}translateY(t){return this.translateOnAxis(Qf,t)}translateZ(t){return this.translateOnAxis(td,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qa.copy(t):Qa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(Do,Qa,this.up):fs.lookAt(Qa,Do,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(fs),this.quaternion.premultiply(Pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ed),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gg),qh.child=t,this.dispatchEvent(qh),qh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ed),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,t,pg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,mg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,u=a.length;c<u;c++){let h=a[c];r(t.shapes,h)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(l){let a=[];for(let c in l){let u=l[c];delete u.metadata,a.push(u)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zh=t}};Rn.DEFAULT_UP=new nt(0,1,0);var Pe=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xg={type:"move"},eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(xg)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ir={h:0,s:0,l:0};function $h(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,ze.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ze.workingColorSpace){if(t=tf(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=$h(o,r,t+1/3),this.g=$h(o,r,t),this.b=$h(o,r,t-1/3)}return ze.colorSpaceToWorking(this,s),this}setStyle(t,e=ge){function n(r){r!==void 0&&parseFloat(r)<1&&be("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:be("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);be("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){let n=pp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):be("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=Yr(t.r),this.g=Yr(t.g),this.b=Yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return ze.workingToColorSpace(Xn.copy(this),t),Math.round(Ce(Xn.r*255,0,255))*65536+Math.round(Ce(Xn.g*255,0,255))*256+Math.round(Ce(Xn.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.workingToColorSpace(Xn.copy(this),e);let n=Xn.r,s=Xn.g,r=Xn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,u=(l+o)/2;if(l===o)a=0,c=0;else{let h=o-l;switch(c=u<=.5?h/(o+l):h/(2-o-l),o){case n:a=(s-r)/h+(s<r?6:0);break;case s:a=(r-n)/h+2;break;case r:a=(n-s)/h+4;break}a/=6}return t.h=a,t.s=c,t.l=u,t}getRGB(t,e=ze.workingColorSpace){return ze.workingToColorSpace(Xn.copy(this),e),t.r=Xn.r,t.g=Xn.g,t.b=Xn.b,t}getStyle(t=ge){ze.workingToColorSpace(Xn.copy(this),t);let e=Xn.r,n=Xn.g,s=Xn.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(ir),Li.s===0&&(Li.h=ir.h),ir.s===0&&(ir.h=Li.h);let n=Xo(Li.h,ir.h,e),s=Xo(Li.s,ir.s,e),r=Xo(Li.l,ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new re;re.NAMES=pp;var lr=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Di=new nt,ds=new nt,jh=new nt,ps=new nt,Lr=new nt,Dr=new nt,nd=new nt,Jh=new nt,Kh=new nt,Qh=new nt,tu=new nn,eu=new nn,nu=new nn,no=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Di.subVectors(t,e),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Di.subVectors(s,e),ds.subVectors(n,e),jh.subVectors(t,e);let o=Di.dot(Di),l=Di.dot(ds),a=Di.dot(jh),c=ds.dot(ds),u=ds.dot(jh),h=o*c-l*l;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*a-l*u)*f,p=(o*u-l*a)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,ps)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,ps.x),a.addScaledVector(o,ps.y),a.addScaledVector(l,ps.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return tu.setScalar(0),eu.setScalar(0),nu.setScalar(0),tu.fromBufferAttribute(t,e),eu.fromBufferAttribute(t,n),nu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(tu,r.x),o.addScaledVector(eu,r.y),o.addScaledVector(nu,r.z),o}static isFrontFacing(t,e,n,s){return Di.subVectors(n,e),ds.subVectors(t,e),Di.cross(ds).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Di.cross(ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;Lr.subVectors(s,n),Dr.subVectors(r,n),Jh.subVectors(t,n);let a=Lr.dot(Jh),c=Dr.dot(Jh);if(a<=0&&c<=0)return e.copy(n);Kh.subVectors(t,s);let u=Lr.dot(Kh),h=Dr.dot(Kh);if(u>=0&&h<=u)return e.copy(s);let f=a*h-u*c;if(f<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),e.copy(n).addScaledVector(Lr,o);Qh.subVectors(t,r);let d=Lr.dot(Qh),p=Dr.dot(Qh);if(p>=0&&d<=p)return e.copy(r);let y=d*c-a*p;if(y<=0&&c>=0&&p<=0)return l=c/(c-p),e.copy(n).addScaledVector(Dr,l);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return nd.subVectors(r,s),l=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector(nd,l);let g=1/(m+y+f);return o=y*g,l=f*g,e.copy(n).addScaledVector(Lr,o).addScaledVector(Dr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tl.copy(n.boundingBox)),tl.applyMatrix4(t.matrixWorld),this.union(tl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(No),el.subVectors(this.max,No),Nr.subVectors(t.a,No),Ur.subVectors(t.b,No),Or.subVectors(t.c,No),!iu(_g,Nr,Ur,Or,el)))return!1;Ds.subVectors(Ur,Nr),Ns.subVectors(Or,Ur),sr.subVectors(Nr,Or);let e=[0,-Ds.z,Ds.y,0,-Ns.z,Ns.y,0,-sr.z,sr.y,Ds.z,0,-Ds.x,Ns.z,0,-Ns.x,sr.z,0,-sr.x,-Ds.y,Ds.x,0,-Ns.y,Ns.x,0,-sr.y,sr.x,0];return iu(e,Nr,Ur,Or,el)?(nl.crossVectors(Ds,Ns),e=[nl.x,nl.y,nl.z],iu(e,Nr,Ur,Or,el)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ms=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Ni=new nt,tl=new Ai,Nr=new nt,Ur=new nt,Or=new nt,Ds=new nt,Ns=new nt,sr=new nt,No=new nt,el=new nt,nl=new nt,rr=new nt,_g=[1,0,0,0,1,0,0,0,1];function iu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rr.fromArray(i,r);let l=s.x*Math.abs(rr.x)+s.y*Math.abs(rr.y)+s.z*Math.abs(rr.z),a=t.dot(rr),c=e.dot(rr),u=n.dot(rr);if(Math.max(-Math.max(a,c,u),Math.min(a,c,u))>l)return!1}return!0}var Sn=new nt,il=new Ot,yg=0,ci=class extends Ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ku,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=t!==void 0?oh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)il.fromBufferAttribute(this,e),il.applyMatrix3(t),this.setXY(e,il.x,il.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix3(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ef(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nf(t,this.array)}};var io=class extends ci{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var so=class extends ci{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends ci{constructor(t,e,n){super(new Float32Array(t),e,n)}},vg=new Ai,Uo=new nt,su=new nt,ts=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Uo.subVectors(t,this.center);let e=Uo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Uo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(su.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Uo.copy(t.center).add(su)),this.expandByPoint(Uo.copy(t.center).sub(su))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bg=0,Ei=new De,ru=new Rn,Fr=new nt,vi=new Ai,Oo=new Ai,Zi=new nt,sl=new nt,rl=new nt,Fe=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(W0(t)?so:io)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,e,n){return Ei.makeTranslation(t,e,n),this.applyMatrix4(Ei),this}scale(t,e,n){return Ei.makeScale(t,e,n),this.applyMatrix4(Ei),this}lookAt(t){return ru.lookAt(t),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(sl.addVectors(this.boundingBox.min,vi.min),rl.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(sl),this.boundingBox.expandByPoint(rl)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];Oo.setFromBufferAttribute(l),this.morphTargetsRelative?(sl.addVectors(vi.min,Oo.min),rl.addVectors(vi.max,Oo.max),vi.expandByPoint(sl),vi.expandByPoint(rl)):(vi.expandByPoint(Oo.min),vi.expandByPoint(Oo.max))}vi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Zi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Zi));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)Zi.fromBufferAttribute(l,c),a&&(Fr.fromBufferAttribute(t,c),Zi.add(Fr)),s=Math.max(s,n.distanceToSquared(Zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ci(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let H=0;H<n.count;H++)l[H]=new nt,a[H]=new nt;let u=new nt,h=new nt,f=new nt,d=new Ot,p=new Ot,y=new Ot,m=new nt,g=new nt;function v(H,_,A){c[H]=c[_]=c[A]=1,u.fromBufferAttribute(n,H),h.fromBufferAttribute(n,_),f.fromBufferAttribute(n,A),d.fromBufferAttribute(r,H),p.fromBufferAttribute(r,_),y.fromBufferAttribute(r,A),h.sub(u),f.sub(u),p.sub(d),y.sub(d);let C=1/(p.x*y.y-y.x*p.y);isFinite(C)&&(m.copy(h).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(C),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-y.x).multiplyScalar(C),l[H].add(m),l[_].add(m),l[A].add(m),a[H].add(g),a[_].add(g),a[A].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let H=0,_=T.length;H<_;++H){let A=T[H],C=A.start,E=A.count;for(let O=C,V=Math.min(t.count,C+E);O<V;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new nt,R=new nt,w=new nt,x=new nt;function S(H){w.fromBufferAttribute(s,H),x.copy(w);let _=l[H];b.copy(_),b.sub(w.multiplyScalar(w.dot(_))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),R.crossVectors(x,_);let C=R.dot(a[H])<0?-1:1;o.setXYZW(H,b.x,b.y,b.z,C)}for(let H=0,_=n.count;H<_;++H)c[H]&&S(H);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ci(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new nt,r=new nt,o=new nt,l=new nt,a=new nt,c=new nt,u=new nt,h=new nt;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),l.fromBufferAttribute(n,p),a.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),l.add(u),a.add(u),c.add(u),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Zi.fromBufferAttribute(t,e),Zi.normalize(),t.setXYZ(e,Zi.x,Zi.y,Zi.z)}toNonIndexed(){function t(l,a){let c=l.array,u=l.itemSize,h=l.normalized,f=new c.constructor(a.length*u),d=0,p=0;for(let y=0,m=a.length;y<m;y++){l.isInterleavedBufferAttribute?d=a[y]*l.data.stride+l.offset:d=a[y]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new ci(f,u,h)}if(this.index===null)return be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);a.push(d)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[a]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ku,this.updateRanges=[],this.version=0,this.uuid=Ts()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=id(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=id(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function id(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ts()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ti=new nt,ro=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?oh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.applyMatrix4(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.applyNormalMatrix(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.transformDirection(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Jo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ci(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Jo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ef(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nf(t,this.data.array)}},ou=new nt,Sg=new nt,Mg=new Te,ei=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ou.subVectors(n,e).cross(Sg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ou),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mg.getNormalMatrix(t),s=this.coplanarPoint(ou).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wg=0,Fi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=xo,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Iu,this.blendDst=Lu,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nl,this.stencilZFail=Nl,this.stencilZPass=Nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){be(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){be(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},oo=class extends Fi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Br,Fo=new nt,zr=new nt,kr=new nt,Hr=new Ot,Bo=new Ot,mp=new De,ol=new nt,zo=new nt,al=new nt,sd=new Ot,au=new Ot,rd=new Ot,ta=class extends Rn{constructor(t=new oo){if(super(),this.isSprite=!0,this.type="Sprite",Br===void 0){Br=new Fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qo(e,5);Br.setIndex([0,1,2,0,2,3]),Br.setAttribute("position",new ro(n,3,0,!1)),Br.setAttribute("uv",new ro(n,2,3,!1))}this.geometry=Br,this.material=t,this.center=new Ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zr.setFromMatrixScale(this.matrixWorld),mp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),kr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zr.multiplyScalar(-kr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ll(ol.set(-.5,-.5,0),kr,o,zr,s,r),ll(zo.set(.5,-.5,0),kr,o,zr,s,r),ll(al.set(.5,.5,0),kr,o,zr,s,r),sd.set(0,0),au.set(1,0),rd.set(1,1);let l=t.ray.intersectTriangle(ol,zo,al,!1,Fo);if(l===null&&(ll(zo.set(-.5,.5,0),kr,o,zr,s,r),au.set(0,1),l=t.ray.intersectTriangle(ol,al,zo,!1,Fo),l===null))return;let a=t.ray.origin.distanceTo(Fo);a<t.near||a>t.far||e.push({distance:a,point:Fo.clone(),uv:no.getInterpolation(Fo,ol,zo,al,sd,au,rd,new Ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ll(i,t,e,n,s,r){Hr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Bo.x=r*Hr.x-s*Hr.y,Bo.y=s*Hr.x+r*Hr.y):Bo.copy(Hr),i.copy(t),i.x+=Bo.x,i.y+=Bo.y,i.applyMatrix4(mp)}var gs=new nt,lu=new nt,cl=new nt,hl=new nt,_s=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gs.copy(this.origin).addScaledVector(this.direction,e),gs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lu.copy(t).add(e).multiplyScalar(.5),cl.copy(e).sub(t).normalize(),hl.copy(this.origin).sub(lu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(cl),l=hl.dot(this.direction),a=-hl.dot(cl),c=hl.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*a-l,f=o*l-a,p=r*u,h>=0)if(f>=-p)if(f<=p){let y=1/u;h*=y,f*=y,d=h*(h+o*f+2*l)+f*(o*h+f+2*a)+c}else f=r,h=Math.max(0,-(o*f+l)),d=-h*h+f*(f+2*a)+c;else f=-r,h=Math.max(0,-(o*f+l)),d=-h*h+f*(f+2*a)+c;else f<=-p?(h=Math.max(0,-(-o*r+l)),f=h>0?-r:Math.min(Math.max(-r,-a),r),d=-h*h+f*(f+2*a)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-a),r),d=f*(f+2*a)+c):(h=Math.max(0,-(o*r+l)),f=h>0?r:Math.min(Math.max(-r,-a),r),d=-h*h+f*(f+2*a)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+l)),d=-h*h+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(lu).addScaledVector(cl,f),d}intersectSphere(t,e){if(t.radius<0)return null;gs.subVectors(t.center,this.origin);let n=gs.dot(this.direction),s=gs.dot(gs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(l=(t.min.z-f.z)*h,a=(t.max.z-f.z)*h):(l=(t.max.z-f.z)*h,a=(t.min.z-f.z)*h),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,u=l.z,h=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,y=e.y-o.y,m=e.z-o.z,g=n.x-o.x,v=n.y-o.y,T=n.z-o.z,b=Math.abs(a),R=Math.abs(c),w=Math.abs(u),x,S,H,_,A,C,E,O,V,k,j,D;if(b>=R&&b>=w?(H=a,C=h,V=p,D=g,a>=0?(x=c,S=u,_=f,A=d,E=y,O=m,k=v,j=T):(x=u,S=c,_=d,A=f,E=m,O=y,k=T,j=v)):R>=w?(H=c,C=f,V=y,D=v,c>=0?(x=u,S=a,_=d,A=h,E=m,O=p,k=T,j=g):(x=a,S=u,_=h,A=d,E=p,O=m,k=g,j=T)):(H=u,C=d,V=m,D=T,u>=0?(x=a,S=c,_=h,A=f,E=p,O=y,k=g,j=v):(x=c,S=a,_=f,A=h,E=y,O=p,k=v,j=g)),H===0)return null;let I=x/H,z=S/H,$=1/H,N=_-I*C,Q=A-z*C,U=E-I*V,q=O-z*V,B=k-I*D,J=j-z*D,K=B*q-J*U,ct=N*J-Q*B,xt=U*Q-q*N;if(s){if(K<0||ct<0||xt<0)return null}else if((K<0||ct<0||xt<0)&&(K>0||ct>0||xt>0))return null;let ft=K+ct+xt;if(ft===0)return null;let bt=$*(K*C+ct*V+xt*D);return(ft>0?bt<0:bt>0)?null:this.at(bt/ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gn=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},od=new De,or=new _s,ul=new ts,ad=new nt,fl=new nt,dl=new nt,pl=new nt,ld=new nt,cd=new nt,hd=new nt,ml=new Ot,gl=new Ot,xl=new Ot,cu=new nn,_l=new nn,ud=new nt,yl=new nt,ke=class extends Rn{constructor(t=new Fe,e=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){_l.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=a[c];h!==0&&(cu.fromBufferAttribute(o[c],e),l?_l.addScaledVector(cu,h):_l.addScaledVector(cu.sub(n),h))}n.add(_l)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(r),or.copy(t.ray).recast(t.near),!(ul.containsPoint(or.origin)===!1&&(or.intersectSphere(ul,ad)===null||or.origin.distanceToSquared(ad)>(t.far-t.near)**2))&&(od.copy(r).invert(),or.copy(t.ray).applyMatrix4(od),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,or)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=v,R=T;b<R;b+=3){let w=l.getX(b),x=l.getX(b+1),S=l.getX(b+2);s=vl(this,g,t,n,c,u,h,w,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let v=l.getX(m),T=l.getX(m+1),b=l.getX(m+2);s=vl(this,o,t,n,c,u,h,v,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),T=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=v,R=T;b<R;b+=3){let w=b,x=b+1,S=b+2;s=vl(this,g,t,n,c,u,h,w,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let v=m,T=m+1,b=m+2;s=vl(this,o,t,n,c,u,h,v,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Eg(i,t,e,n,s,r,o,l){let a;if(t.side===kn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===Ws,l),a===null)return null;yl.copy(l),yl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yl);return c<e.near||c>e.far?null:{distance:c,point:yl.clone(),object:i}}function vl(i,t,e,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,fl),i.getVertexAttribute("position",a,dl),i.getVertexAttribute("position",c,pl);let u=Eg(i,t,e,n,fl,dl,pl,ud);if(u){let h=new nt;no.getBarycoord(ud,fl,dl,pl,h),s&&(i.getVertexAttribute("uv",l,ml),i.getVertexAttribute("uv",a,gl),i.getVertexAttribute("uv",c,xl),u.uv=new Ot().addScaledVector(ml,h.x).addScaledVector(gl,h.y).addScaledVector(xl,h.z)),r&&(i.getVertexAttribute("uv1",l,ml),i.getVertexAttribute("uv1",a,gl),i.getVertexAttribute("uv1",c,xl),u.uv1=new Ot().addScaledVector(ml,h.x).addScaledVector(gl,h.y).addScaledVector(xl,h.z)),o&&(i.getVertexAttribute("normal",l,ld),i.getVertexAttribute("normal",a,cd),i.getVertexAttribute("normal",c,hd),u.normal=new nt().addScaledVector(ld,h.x).addScaledVector(cd,h.y).addScaledVector(hd,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new nt,materialIndex:0};no.getNormal(fl,dl,pl,f.normal),u.face=f,u.barycoord=h}return u}var ii=class extends Yn{constructor(t=null,e=1,n=1,s,r,o,l,a,c=pn,u=pn,h,f){super(null,o,l,a,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ao=class extends ci{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gr=new De,fd=new De,bl=[],dd=new Ai,Tg=new De,ko=new ke,Ho=new ts,Bi=class extends ke{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ao(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),dd.copy(t.boundingBox).applyMatrix4(Gr),this.boundingBox.union(dd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),Ho.copy(t.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(Ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ko.geometry=this.geometry,ko.material=this.material,ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(n),t.ray.intersectsSphere(Ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),fd.multiplyMatrices(n,Gr),ko.matrixWorld=fd,ko.raycast(t,bl);for(let o=0,l=bl.length;o<l;o++){let a=bl[o];a.instanceId=r,a.object=this,e.push(a)}bl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ii(new Float32Array(s*this.count),s,this.count,Ec,si));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ar=new ts,Ag=new Ot(.5,.5),Sl=new nt,Os=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,o=new ei){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ti,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],y=r[9],m=r[10],g=r[11],v=r[12],T=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-o,d-u,g-p,R-v).normalize(),s[1].setComponents(c+o,d+u,g+p,R+v).normalize(),s[2].setComponents(c+l,d+h,g+y,R+T).normalize(),s[3].setComponents(c-l,d-h,g-y,R-T).normalize(),n)s[4].setComponents(a,f,m,b).normalize(),s[5].setComponents(c-a,d-f,g-m,R-b).normalize();else if(s[4].setComponents(c-a,d-f,g-m,R-b).normalize(),e===Ti)s[5].setComponents(c+a,d+f,g+m,R+b).normalize();else if(e===$r)s[5].setComponents(a,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(t){ar.center.set(0,0,0);let e=Ag.distanceTo(t.center);return ar.radius=.7071067811865476+e,ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Sl.x=s.normal.x>0?t.max.x:t.min.x,Sl.y=s.normal.y>0?t.max.y:t.min.y,Sl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pd=new De,Zl=class i{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Os),n[s].setFromProjectionMatrix(pd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Os),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var lo=class extends Fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$l=new nt,jl=new nt,md=new De,Go=new _s,Ml=new ts,hu=new nt,gd=new nt,Jl=class extends Rn{constructor(t=new Fe,e=new lo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)$l.fromBufferAttribute(e,s-1),jl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=$l.distanceTo(jl);t.setAttribute("lineDistance",new fe(n,1))}else be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(s),Ml.radius+=r,t.ray.intersectsSphere(Ml)===!1)return;md.copy(s).invert(),Go.copy(t.ray).applyMatrix4(md);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let y=d,m=p-1;y<m;y+=c){let g=u.getX(y),v=u.getX(y+1),T=wl(this,t,Go,a,g,v,y);T&&e.push(T)}if(this.isLineLoop){let y=u.getX(p-1),m=u.getX(d),g=wl(this,t,Go,a,y,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let y=d,m=p-1;y<m;y+=c){let g=wl(this,t,Go,a,y,y+1,y);g&&e.push(g)}if(this.isLineLoop){let y=wl(this,t,Go,a,p-1,d,p-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function wl(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if($l.fromBufferAttribute(l,s),jl.fromBufferAttribute(l,r),e.distanceSqToSegment($l,jl,hu,gd)>n)return;hu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(hu);if(!(c<t.near||c>t.far))return{distance:c,point:gd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var xd=new nt,_d=new nt,ea=class extends Jl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)xd.fromBufferAttribute(e,s),_d.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xd.distanceTo(_d);t.setAttribute("lineDistance",new fe(n,1))}else be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fs=class extends Fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yd=new De,yu=new _s,El=new ts,Tl=new nt,cr=class extends Rn{constructor(t=new Fe,e=new Fs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(s),El.radius+=r,t.ray.intersectsSphere(El)===!1)return;yd.copy(s).invert(),yu.copy(t.ray).applyMatrix4(yd);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,y=d;p<y;p++){let m=c.getX(p);Tl.fromBufferAttribute(h,m),vd(Tl,m,a,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,y=d;p<y;p++)Tl.fromBufferAttribute(h,p),vd(Tl,p,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function vd(i,t,e,n,s,r,o){let l=yu.distanceSqToPoint(i);if(l<e){let a=new nt;yu.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var na=class extends Yn{constructor(t=[],e=ws,n,s,r,o,l,a,c,u){super(t,e,n,s,r,o,l,a,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cn=class extends Yn{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ys=class extends Yn{constructor(t,e,n=ki,s,r,o,l=pn,a=pn,c,u=Qi,h=1){if(u!==Qi&&u!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,l,a,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ia=class extends ys{constructor(t,e=ki,n=ws,s,r,o=pn,l=pn,a,c=Qi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,l,a,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},sa=class extends Yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ie=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(h,2));function p(y,m,g,v,T,b,R,w,x,S,H){let _=b/x,A=R/S,C=b/2,E=R/2,O=w/2,V=x+1,k=S+1,j=0,D=0,I=new nt;for(let z=0;z<k;z++){let $=z*A-E;for(let N=0;N<V;N++){let Q=N*_-C;I[y]=Q*v,I[m]=$*T,I[g]=O,c.push(I.x,I.y,I.z),I[y]=0,I[m]=0,I[g]=w>0?1:-1,u.push(I.x,I.y,I.z),h.push(N/x),h.push(1-z/S),j+=1}}for(let z=0;z<S;z++)for(let $=0;$<x;$++){let N=f+$+V*z,Q=f+$+V*(z+1),U=f+($+1)+V*(z+1),q=f+($+1)+V*z;a.push(N,Q,q),a.push(Q,U,q),D+=6}l.addGroup(d,D,H),d+=D,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hr=class i extends Fe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],a=[],c=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,p=n*2+r,y=s+1,m=new nt,g=new nt;for(let v=0;v<=p;v++){let T=0,b=0,R=0,w=0;if(v<=n){let H=v/n,_=H*Math.PI/2;b=-u-t*Math.cos(_),R=t*Math.sin(_),w=-t*Math.cos(_),T=H*h}else if(v<=n+r){let H=(v-n)/r;b=-u+H*e,R=t,w=0,T=h+H*f}else{let H=(v-n-r)/n,_=H*Math.PI/2;b=u+t*Math.sin(_),R=t*Math.cos(_),w=t*Math.sin(_),T=h+f+H*h}let x=Math.max(0,Math.min(1,T/d)),S=0;v===0?S=-.5/s:v===p&&(S=.5/s);for(let H=0;H<=s;H++){let _=H/s,A=_*Math.PI*2,C=Math.sin(A),E=Math.cos(A);g.x=-R*E,g.y=b,g.z=R*C,l.push(g.x,g.y,g.z),m.set(-R*E,w,R*C),m.normalize(),a.push(m.x,m.y,m.z),c.push(_+S,x)}if(v>0){let H=(v-1)*y;for(let _=0;_<s;_++){let A=H+_,C=H+_+1,E=v*y+_,O=v*y+_+1;o.push(A,C,E),o.push(C,O,E)}}}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},zi=class i extends Fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],a=[],c=new nt,u=new Ot;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,a.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ne=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,y=[],m=n/2,g=0;v(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(d,2));function v(){let b=new nt,R=new nt,w=0,x=(e-t)/n;for(let S=0;S<=r;S++){let H=[],_=S/r,A=_*(e-t)+t;for(let C=0;C<=s;C++){let E=C/s,O=E*a+l,V=Math.sin(O),k=Math.cos(O);R.x=A*V,R.y=-_*n+m,R.z=A*k,h.push(R.x,R.y,R.z),b.set(V,x,k).normalize(),f.push(b.x,b.y,b.z),d.push(E,1-_),H.push(p++)}y.push(H)}for(let S=0;S<s;S++)for(let H=0;H<r;H++){let _=y[H][S],A=y[H+1][S],C=y[H+1][S+1],E=y[H][S+1];(t>0||H!==0)&&(u.push(_,A,E),w+=3),(e>0||H!==r-1)&&(u.push(A,C,E),w+=3)}c.addGroup(g,w,0),g+=w}function T(b){let R=p,w=new Ot,x=new nt,S=0,H=b===!0?t:e,_=b===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),p++;let A=p;for(let C=0;C<=s;C++){let O=C/s*a+l,V=Math.cos(O),k=Math.sin(O);x.x=H*k,x.y=m*_,x.z=H*V,h.push(x.x,x.y,x.z),f.push(0,_,0),w.x=V*.5+.5,w.y=k*.5*_+.5,d.push(w.x,w.y),p++}for(let C=0;C<s;C++){let E=R+C,O=A+C;b===!0?u.push(O,O+1,E):u.push(O+1,O,E),S+=3}c.addGroup(g,S,b===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vs=class i extends Ne{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ra=class i extends Fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),u(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let T=new nt,b=new nt,R=new nt;for(let w=0;w<e.length;w+=3)d(e[w+0],T),d(e[w+1],b),d(e[w+2],R),a(T,b,R,v)}function a(v,T,b,R){let w=R+1,x=[];for(let S=0;S<=w;S++){x[S]=[];let H=v.clone().lerp(b,S/w),_=T.clone().lerp(b,S/w),A=w-S;for(let C=0;C<=A;C++)C===0&&S===w?x[S][C]=H:x[S][C]=H.clone().lerp(_,C/A)}for(let S=0;S<w;S++)for(let H=0;H<2*(w-S)-1;H++){let _=Math.floor(H/2);H%2===0?(f(x[S][_+1]),f(x[S+1][_]),f(x[S][_])):(f(x[S][_+1]),f(x[S+1][_+1]),f(x[S+1][_]))}}function c(v){let T=new nt;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(v),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function u(){let v=new nt;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let b=m(v)/2/Math.PI+.5,R=g(v)/Math.PI+.5;o.push(b,1-R)}p(),h()}function h(){for(let v=0;v<o.length;v+=6){let T=o[v+0],b=o[v+2],R=o[v+4],w=Math.max(T,b,R),x=Math.min(T,b,R);w>.9&&x<.1&&(T<.2&&(o[v+0]+=1),b<.2&&(o[v+2]+=1),R<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,T){let b=v*3;T.x=t[b+0],T.y=t[b+1],T.z=t[b+2]}function p(){let v=new nt,T=new nt,b=new nt,R=new nt,w=new Ot,x=new Ot,S=new Ot;for(let H=0,_=0;H<r.length;H+=9,_+=6){v.set(r[H+0],r[H+1],r[H+2]),T.set(r[H+3],r[H+4],r[H+5]),b.set(r[H+6],r[H+7],r[H+8]),w.set(o[_+0],o[_+1]),x.set(o[_+2],o[_+3]),S.set(o[_+4],o[_+5]),R.copy(v).add(T).add(b).divideScalar(3);let A=m(R);y(w,_+0,v,A),y(x,_+2,T,A),y(S,_+4,b,A)}}function y(v,T,b,R){R<0&&v.x===1&&(o[T]=v.x-1),b.x===0&&b.z===0&&(o[T]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){be("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=e||(o.isVector2?new Ot:new nt);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new nt,s=[],r=[],o=[],l=new nt,a=new De;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new nt)}r[0]=new nt,o[0]=new nt;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(Ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(a.makeRotationAxis(l,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(a.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},co=class extends Si{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new Ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=a-this.aX,d=c-this.aY;a=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Kl=class extends co{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sf(){let i=0,t=0,e=0,n=0;function s(r,o,l,a){i=r,t=l,e=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,u,h){let f=(o-r)/c-(l-r)/(c+u)+(l-o)/u,d=(l-o)/u-(a-o)/(u+h)+(a-l)/h;f*=u,d*=u,s(o,l,f,d)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var bd=new nt,Sd=new nt,uu=new sf,fu=new sf,du=new sf,Mi=class extends Si{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new nt){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(Sd.subVectors(s[0],s[1]).add(s[0]),c=Sd);let h=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(bd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=bd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),uu.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,y,m),fu.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,y,m),du.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,y,m)}else this.curveType==="catmullrom"&&(uu.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),fu.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),du.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(uu.calc(a),fu.calc(a),du.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Md(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,a=i*l;return(2*e-2*n+r+o)*a+(-3*e+3*n-2*r-o)*l+r*i+e}function Rg(i,t){let e=1-i;return e*e*t}function Cg(i,t){return 2*(1-i)*i*t}function Pg(i,t){return i*i*t}function qo(i,t,e,n){return Rg(i,t)+Cg(i,e)+Pg(i,n)}function Ig(i,t){let e=1-i;return e*e*e*t}function Lg(i,t){let e=1-i;return 3*e*e*i*t}function Dg(i,t){return 3*(1-i)*i*i*t}function Ng(i,t){return i*i*i*t}function Yo(i,t,e,n,s){return Ig(i,t)+Lg(i,e)+Dg(i,n)+Ng(i,s)}var oa=class extends Si{constructor(t=new Ot,e=new Ot,n=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ot){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Yo(t,s.x,r.x,o.x,l.x),Yo(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ql=class extends Si{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Yo(t,s.x,r.x,o.x,l.x),Yo(t,s.y,r.y,o.y,l.y),Yo(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},aa=class extends Si{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bs=class extends Si{constructor(t=new nt,e=new nt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends Si{constructor(t=new Ot,e=new Ot,n=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ot){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(qo(t,s.x,r.x,o.x),qo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Si{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(qo(t,s.x,r.x,o.x),qo(t,s.y,r.y,o.y),qo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ss=class extends Si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Md(l,a.x,c.x,u.x,h.x),Md(l,a.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}},tc=Object.freeze({__proto__:null,ArcCurve:Kl,CatmullRomCurve3:Mi,CubicBezierCurve:oa,CubicBezierCurve3:Ql,EllipseCurve:co,LineCurve:aa,LineCurve3:bs,QuadraticBezierCurve:la,QuadraticBezierCurve3:ca,SplineCurve:Ss}),ec=class extends Si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(l);for(let c=0;c<a.length;c++){let u=a[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new tc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},zn=class extends ec{constructor(t){super(),this.type="Path",this.currentPoint=new Ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new aa(this.currentPoint.clone(),new Ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new la(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let l=new oa(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s),new Ot(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ss(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+l,e+a,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,l,a){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,l,a),this}absellipse(t,e,n,s,r,o,l,a){let c=new co(t,e,n,s,r,o,l,a);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Le=class extends zn{constructor(t){super(t),this.uuid=Ts(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new zn().fromJSON(s))}return this}};function Ug(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=gp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=kg(i,t,r,e)),i.length>80*e){l=i[0],a=i[1];let u=l,h=a;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<l&&(l=d),p<a&&(a=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-l,h-a),c=c!==0?32767/c:0}return ha(r,o,e,l,a,c,0),o}function gp(i,t,e,n,s){let r;if(s===Jg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=wd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=wd(o/n|0,i[o],i[o+1],r);return r&&ho(r,r.next)&&(fa(r),r=r.next),r}function ur(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ho(e,e.next)||dn(e.prev,e,e.next)===0)){if(fa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ha(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Xg(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?Fg(i,n,s,r):Og(i)){t.push(a.i,i.i,c.i),fa(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=Bg(ur(i),t),ha(i,t,e,n,s,r,2)):o===2&&zg(i,t,e,n,s,r):ha(ur(i),t,e,n,s,r,1);break}}}function Og(i){let t=i.prev,e=i,n=i.next;if(dn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,l=t.y,a=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(l,a,c),f=Math.max(s,r,o),d=Math.max(l,a,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Vo(s,l,r,a,o,c,p.x,p.y)&&dn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Fg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(dn(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(l,a,c),p=Math.min(u,h,f),y=Math.max(l,a,c),m=Math.max(u,h,f),g=vu(d,p,t,e,n),v=vu(y,m,t,e,n),T=i.prevZ,b=i.nextZ;for(;T&&T.z>=g&&b&&b.z<=v;){if(T.x>=d&&T.x<=y&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&Vo(l,u,a,h,c,f,T.x,T.y)&&dn(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=d&&b.x<=y&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Vo(l,u,a,h,c,f,b.x,b.y)&&dn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=g;){if(T.x>=d&&T.x<=y&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&Vo(l,u,a,h,c,f,T.x,T.y)&&dn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=v;){if(b.x>=d&&b.x<=y&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Vo(l,u,a,h,c,f,b.x,b.y)&&dn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Bg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ho(n,s)&&_p(n,e,e.next,s)&&ua(n,s)&&ua(s,n)&&(t.push(n.i,e.i,s.i),fa(e),fa(e.next),e=i=s),e=e.next}while(e!==i);return ur(e)}function zg(i,t,e,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&Zg(o,l)){let a=yp(o,l);o=ur(o,o.next),a=ur(a,a.next),ha(o,t,e,n,s,r,0),ha(a,t,e,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function kg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let l=t[r]*n,a=r<o-1?t[r+1]*n:i.length,c=gp(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(Yg(c))}s.sort(Hg);for(let r=0;r<s.length;r++)e=Gg(s[r],e);return e}function Hg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Gg(i,t){let e=Vg(i,t);if(!e)return t;let n=yp(e,i);return ur(n,n.next),ur(e,e.next)}function Vg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ho(i,e))return e;do{if(ho(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,a=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=a&&n!==e.x&&xp(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);ua(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Wg(o,e)))&&(o=e,u=h)}e=e.next}while(e!==l);return o}function Wg(i,t){return dn(i.prev,i,t.prev)<0&&dn(t.next,i,i.next)<0}function Xg(i,t,e,n){let s=i;do s.z===0&&(s.z=vu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qg(s)}function qg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,l=0;for(let c=0;c<e&&(l++,o=o.nextZ,!!o);c++);let a=e;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function vu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Yg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function xp(i,t,e,n,s,r,o,l){return(s-o)*(t-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(n-l)}function Vo(i,t,e,n,s,r,o,l){return!(i===o&&t===l)&&xp(i,t,e,n,s,r,o,l)}function Zg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!$g(i,t)&&(ua(i,t)&&ua(t,i)&&jg(i,t)&&(dn(i.prev,i,t.prev)||dn(i,t.prev,t))||ho(i,t)&&dn(i.prev,i,i.next)>0&&dn(t.prev,t,t.next)>0)}function dn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ho(i,t){return i.x===t.x&&i.y===t.y}function _p(i,t,e,n){let s=Rl(dn(i,t,e)),r=Rl(dn(i,t,n)),o=Rl(dn(e,n,i)),l=Rl(dn(e,n,t));return!!(s!==r&&o!==l||s===0&&Al(i,e,t)||r===0&&Al(i,n,t)||o===0&&Al(e,i,n)||l===0&&Al(e,t,n))}function Al(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Rl(i){return i>0?1:i<0?-1:0}function $g(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&_p(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ua(i,t){return dn(i.prev,i,i.next)<0?dn(i,t,i.next)>=0&&dn(i,i.prev,t)>=0:dn(i,t,i.prev)<0||dn(i,i.next,t)<0}function jg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function yp(i,t){let e=bu(i.i,i.x,i.y),n=bu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wd(i,t,e,n){let s=bu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Su=class{static triangulate(t,e,n=2){return Ug(t,e,n)}},Ki=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ed(t),Td(n,t);let o=t.length;e.forEach(Ed);for(let a=0;a<e.length;a++)s.push(o),o+=e[a].length,Td(n,e[a]);let l=Su.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function Ed(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Td(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xe=class i extends Fe{constructor(t=new Le([new Ot(.5,.5),new Ot(-.5,.5),new Ot(-.5,-.5),new Ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,a=t.length;l<a;l++){let c=t[l];o(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(l){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Kg,T,b=!1,R,w,x,S;if(g){T=g.getSpacedPoints(u),b=!0,f=!1;let X=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(u,X),w=new nt,x=new nt,S=new nt}f||(m=0,d=0,p=0,y=0);let H=l.extractPoints(c),_=H.shape,A=H.holes;!Ki.isClockWise(_)&&(_=_.reverse());for(let X=0,W=A.length;X<W;X++){let P=A[X];Ki.isClockWise(P)&&(A[X]=P.reverse())}function E(X){let P=10000000000000001e-36,Z=X[0];for(let tt=1;tt<=X.length;tt++){let it=tt%X.length,st=X[it],pt=st.x-Z.x,Lt=st.y-Z.y,mt=pt*pt+Lt*Lt,Y=Math.max(Math.abs(st.x),Math.abs(st.y),Math.abs(Z.x),Math.abs(Z.y)),jt=P*Y*Y;if(mt<=jt){X.splice(it,1),tt--;continue}Z=st}}E(_),A.forEach(E);let O=A.length,V=_;for(let X=0;X<O;X++){let W=A[X];_=_.concat(W)}function k(X,W,P){return W||ve("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(W,P)}let j=_.length;function D(X,W,P){let Z,tt,it,st=X.x-W.x,pt=X.y-W.y,Lt=P.x-X.x,mt=P.y-X.y,Y=st*st+pt*pt,jt=st*mt-pt*Lt;if(Math.abs(jt)>Number.EPSILON){let Xt=Math.sqrt(Y),Kt=Math.sqrt(Lt*Lt+mt*mt),Wt=W.x-pt/Xt,ht=W.y+st/Xt,at=P.x-mt/Kt,wt=P.y+Lt/Kt,L=((at-Wt)*mt-(wt-ht)*Lt)/(st*mt-pt*Lt);Z=Wt+st*L-X.x,tt=ht+pt*L-X.y;let M=Z*Z+tt*tt;if(M<=2)return new Ot(Z,tt);it=Math.sqrt(M/2)}else{let Xt=!1;st>Number.EPSILON?Lt>Number.EPSILON&&(Xt=!0):st<-Number.EPSILON?Lt<-Number.EPSILON&&(Xt=!0):Math.sign(pt)===Math.sign(mt)&&(Xt=!0),Xt?(Z=-pt,tt=st,it=Math.sqrt(Y)):(Z=st,tt=pt,it=Math.sqrt(Y/2))}return new Ot(Z/it,tt/it)}let I=[];for(let X=0,W=V.length,P=W-1,Z=X+1;X<W;X++,P++,Z++)P===W&&(P=0),Z===W&&(Z=0),I[X]=D(V[X],V[P],V[Z]);let z=[],$,N=I.concat();for(let X=0,W=O;X<W;X++){let P=A[X];$=[];for(let Z=0,tt=P.length,it=tt-1,st=Z+1;Z<tt;Z++,it++,st++)it===tt&&(it=0),st===tt&&(st=0),$[Z]=D(P[Z],P[it],P[st]);z.push($),N=N.concat($)}let Q;if(m===0)Q=Ki.triangulateShape(V,A);else{let X=[],W=[];for(let P=0;P<m;P++){let Z=P/m,tt=d*Math.cos(Z*Math.PI/2),it=p*Math.sin(Z*Math.PI/2)+y;for(let st=0,pt=V.length;st<pt;st++){let Lt=k(V[st],I[st],it);ct(Lt.x,Lt.y,-tt),Z===0&&X.push(Lt)}for(let st=0,pt=O;st<pt;st++){let Lt=A[st];$=z[st];let mt=[];for(let Y=0,jt=Lt.length;Y<jt;Y++){let Xt=k(Lt[Y],$[Y],it);ct(Xt.x,Xt.y,-tt),Z===0&&mt.push(Xt)}Z===0&&W.push(mt)}}Q=Ki.triangulateShape(X,W)}let U=Q.length,q=p+y;for(let X=0;X<j;X++){let W=f?k(_[X],N[X],q):_[X];b?(x.copy(R.normals[0]).multiplyScalar(W.x),w.copy(R.binormals[0]).multiplyScalar(W.y),S.copy(T[0]).add(x).add(w),ct(S.x,S.y,S.z)):ct(W.x,W.y,0)}for(let X=1;X<=u;X++)for(let W=0;W<j;W++){let P=f?k(_[W],N[W],q):_[W];b?(x.copy(R.normals[X]).multiplyScalar(P.x),w.copy(R.binormals[X]).multiplyScalar(P.y),S.copy(T[X]).add(x).add(w),ct(S.x,S.y,S.z)):ct(P.x,P.y,h/u*X)}for(let X=m-1;X>=0;X--){let W=X/m,P=d*Math.cos(W*Math.PI/2),Z=p*Math.sin(W*Math.PI/2)+y;for(let tt=0,it=V.length;tt<it;tt++){let st=k(V[tt],I[tt],Z);ct(st.x,st.y,h+P)}for(let tt=0,it=A.length;tt<it;tt++){let st=A[tt];$=z[tt];for(let pt=0,Lt=st.length;pt<Lt;pt++){let mt=k(st[pt],$[pt],Z);b?ct(mt.x,mt.y+T[u-1].y,T[u-1].x+P):ct(mt.x,mt.y,h+P)}}}B(),J();function B(){let X=s.length/3;if(f){let W=0,P=j*W;for(let Z=0;Z<U;Z++){let tt=Q[Z];xt(tt[2]+P,tt[1]+P,tt[0]+P)}W=u+m*2,P=j*W;for(let Z=0;Z<U;Z++){let tt=Q[Z];xt(tt[0]+P,tt[1]+P,tt[2]+P)}}else{for(let W=0;W<U;W++){let P=Q[W];xt(P[2],P[1],P[0])}for(let W=0;W<U;W++){let P=Q[W];xt(P[0]+j*u,P[1]+j*u,P[2]+j*u)}}n.addGroup(X,s.length/3-X,0)}function J(){let X=s.length/3,W=0;K(V,W),W+=V.length;for(let P=0,Z=A.length;P<Z;P++){let tt=A[P];K(tt,W),W+=tt.length}n.addGroup(X,s.length/3-X,1)}function K(X,W){let P=X.length;for(;--P>=0;){let Z=P,tt=P-1;tt<0&&(tt=X.length-1);for(let it=0,st=u+m*2;it<st;it++){let pt=j*it,Lt=j*(it+1),mt=W+Z+pt,Y=W+tt+pt,jt=W+tt+Lt,Xt=W+Z+Lt;ft(mt,Y,jt,Xt)}}}function ct(X,W,P){a.push(X),a.push(W),a.push(P)}function xt(X,W,P){bt(X),bt(W),bt(P);let Z=s.length/3,tt=v.generateTopUV(n,s,Z-3,Z-2,Z-1);ot(tt[0]),ot(tt[1]),ot(tt[2])}function ft(X,W,P,Z){bt(X),bt(W),bt(Z),bt(W),bt(P),bt(Z);let tt=s.length/3,it=v.generateSideWallUV(n,s,tt-6,tt-3,tt-2,tt-1);ot(it[0]),ot(it[1]),ot(it[3]),ot(it[1]),ot(it[2]),ot(it[3])}function bt(X){s.push(a[X*3+0]),s.push(a[X*3+1]),s.push(a[X*3+2])}function ot(X){r.push(X.x),r.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Qg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new tc[s.type]().fromJSON(s)),new i(n,t.options)}},Kg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],l=t[n*3],a=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new Ot(r,o),new Ot(l,a),new Ot(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],l=t[e*3+1],a=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],y=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(l-u)<Math.abs(o-c)?[new Ot(o,1-a),new Ot(c,1-h),new Ot(f,1-p),new Ot(y,1-g)]:[new Ot(l,1-a),new Ot(u,1-h),new Ot(d,1-p),new Ot(m,1-g)]}};function Qg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fr=class i extends ra{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ms=class i extends Fe{constructor(t=[new Ot(0,-.5),new Ot(.5,0),new Ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ce(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],u=1/e,h=new nt,f=new Ot,d=new nt,p=new nt,y=new nt,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,y.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case t.length-1:y.normalize(),a.push(y.x,y.y,y.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),a.push(d.x,d.y,d.z),y.copy(p)}for(let v=0;v<=e;v++){let T=n+v*u*s,b=Math.sin(T),R=Math.cos(T);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*b,h.y=t[w].y,h.z=t[w].x*R,o.push(h.x,h.y,h.z),f.x=v/e,f.y=w/(t.length-1),l.push(f.x,f.y);let x=a[3*w+0]*b,S=a[3*w+1],H=a[3*w+0]*R;c.push(x,S,H)}}for(let v=0;v<e;v++)for(let T=0;T<t.length-1;T++){let b=T+v*t.length,R=b,w=b+t.length,x=b+t.length+1,S=b+1;r.push(R,w,S),r.push(x,S,w)}this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("uv",new fe(l,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},da=class i extends ra{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},qe=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,u=a+1,h=t/l,f=e/a,d=[],p=[],y=[],m=[];for(let g=0;g<u;g++){let v=g*f-o;for(let T=0;T<c;T++){let b=T*h-r;p.push(b,-v,0),y.push(0,0,1),m.push(T/l),m.push(1-g/a)}}for(let g=0;g<a;g++)for(let v=0;v<l;v++){let T=v+c*g,b=v+c*(g+1),R=v+1+c*(g+1),w=v+1+c*g;d.push(T,b,w),d.push(b,R,w)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ri=class i extends Fe{constructor(t=new Le([new Ot(0,.5),new Ot(-.5,-.5),new Ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],l=0,a=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(l,a,u),l+=a,a=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(o,2));function c(u){let h=s.length/3,f=u.extractPoints(e),d=f.shape,p=f.holes;Ki.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];Ki.isClockWise(v)===!0&&(p[m]=v.reverse())}let y=Ki.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){let v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=y.length;m<g;m++){let v=y[m],T=v[0]+h,b=v[1]+h,R=v[2]+h;n.push(T,b,R),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return tx(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function tx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ue=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,u=[],h=new nt,f=new nt,d=[],p=[],y=[],m=[];for(let g=0;g<=n;g++){let v=[],T=g/n,b=o+T*l,R=t*Math.cos(b),w=Math.sqrt(t*t-R*R),x=0;g===0&&o===0?x=.5/e:g===n&&a===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let H=S/e,_=s+H*r;h.x=-w*Math.cos(_),h.y=R,h.z=w*Math.sin(_),p.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),m.push(H+x,1-T),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let T=u[g][v+1],b=u[g][v],R=u[g+1][v],w=u[g+1][v+1];(g!==0||o>0)&&d.push(T,b,w),(g!==n-1||a<Math.PI)&&d.push(b,R,w)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fn=class i extends Fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],u=[],h=[],f=new nt,d=new nt,p=new nt;for(let y=0;y<=n;y++){let m=o+y/n*l;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,v=(s+1)*(y-1)+m-1,T=(s+1)*(y-1)+m,b=(s+1)*y+m;a.push(g,v,b),a.push(v,T,b)}this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Zn=class i extends Fe{constructor(t=new ca(new nt(-1,-1,0),new nt(-1,1,0),new nt(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new nt,a=new nt,c=new Ot,u=new nt,h=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(d,2));function y(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),v(),g()}function m(T){u=t.getPointAt(T/e,u);let b=o.normals[T],R=o.binormals[T];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,S=Math.sin(x),H=-Math.cos(x);a.x=H*b.x+S*R.x,a.y=H*b.y+S*R.y,a.z=H*b.z+S*R.z,a.normalize(),f.push(a.x,a.y,a.z),l.x=u.x+n*a.x,l.y=u.y+n*a.y,l.z=u.z+n*a.z,h.push(l.x,l.y,l.z)}}function g(){for(let T=1;T<=e;T++)for(let b=1;b<=s;b++){let R=(s+1)*(T-1)+(b-1),w=(s+1)*T+(b-1),x=(s+1)*T+b,S=(s+1)*(T-1)+b;p.push(R,w,S),p.push(w,x,S)}}function v(){for(let T=0;T<=e;T++)for(let b=0;b<=s;b++)c.x=T/e,c.y=b/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new tc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function _r(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ad(s))s.isRenderTargetTexture?(be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ad(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function $n(i){let t={};for(let e=0;e<i.length;e++){let n=_r(i[e]);for(let s in n)t[s]=n[s]}return t}function Ad(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ex(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}var vp={clone:_r,merge:$n},nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ix=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nx,this.fragmentShader=ix,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_r(t.uniforms),this.uniformsGroups=ex(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new nn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},nc=class extends hi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pe=class extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rh,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ic=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sc=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Cl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gu,endingEnd:gu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case xu:r=t,l=2*e-n;break;case _u:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case xu:o=t,a=2*n-e;break;case _u:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),y=p*p,m=y*p,g=-f*m+2*f*y-f*p,v=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*p+1,T=(-1-d)*m+(1.5+d)*y+.5*p,b=d*m-d*y;for(let R=0;R!==l;++R)r[R]=g*o[u+R]+v*o[c+R]+T*o[a+R]+b*o[h+R];return r}},oc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==l;++f)r[f]=o[c+f]*h+o[a+f]*u;return r}},ac=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},lc=class extends Bs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(s-e),y=1-p;for(let m=0;m!==l;++m)r[m]=o[c+m]*y+o[a+m]*p;return r}let f=l*2,d=t-1;for(let p=0;p!==l;++p){let y=o[c+p],m=o[a+p],g=d*f+p*2,v=h[g],T=h[g+1],b=t*f+p*2,R=u[b],w=u[b+1],x=rx(n,e,v,R,s);r[p]=bp(x,y,T,w,m)}return r}};function bp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function sx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function rx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=bp(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=sx(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var wi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vr(e,this.TimeBufferType),this.values=Vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vr(t.times,Array),values:Vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Cl(t.settings)&&(n.settings={inTangents:Vr(t.settings.inTangents,Array),outTangents:Vr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new lc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zo:e=this.InterpolantFactoryMethodDiscrete;break;case Wl:e=this.InterpolantFactoryMethodLinear;break;case Dl:e=this.InterpolantFactoryMethodSmooth;break;case mu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return be("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zo;case this.InterpolantFactoryMethodLinear:return Wl;case this.InterpolantFactoryMethodSmooth:return Dl;case this.InterpolantFactoryMethodBezier:return mu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Cl(this.settings)&&(Rd(this.settings.inTangents,t),Rd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Cl(this.settings)&&(Cd(this.settings.inTangents,t),Cd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ve("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ve("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){ve("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){ve("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&q0(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){ve("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Dl,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],u=t[l+1];if(c!==u&&(l!==1||c!==t[0]))if(s)a=!0;else{let h=l*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let y=e[h+p];if(y!==e[f+p]||y!==e[d+p]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let h=l*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Cl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Cd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=Wl;var zs=class extends wi{constructor(t,e,n){super(t,e,n)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Zo;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}};cc.prototype.ValueTypeName="color";var hc=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}};hc.prototype.ValueTypeName="number";var uc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let u=c+l;c!==u;c+=4)ni.slerpFlat(r,0,o,c-l,o,c,a);return r}},pa=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends wi{constructor(t,e,n){super(t,e,n)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Zo;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}};fc.prototype.ValueTypeName="vector";var Ul={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Pd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Pd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Pd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var dc=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,l),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sp=new dc,uo=class{constructor(t){this.manager=t!==void 0?t:Sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=new WeakMap,pc=class extends uo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ul.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Wr.get(o);h===void 0&&(h=[],Wr.set(o,h)),h.push({onLoad:e,onError:s})}return o}let l=jr("img");function a(){u(),e&&e(this);let h=Wr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Wr.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),Ul.remove(`image:${t}`);let f=Wr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Wr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Ul.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var ma=class extends uo{constructor(t){super(t)}load(t,e,n,s){let r=new Yn,o=new pc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},fo=class extends Rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ga=class extends fo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},pu=new De,Id=new nt,Ld=new nt,xa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Id.setFromMatrixPosition(t.matrixWorld),e.position.copy(Id),Ld.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ld),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){pu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(pu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===$r||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(pu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pl=new nt,Il=new ni,$i=new nt,_a=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pl,Il,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Il,$i.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Pl,Il,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Il,$i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Us=new nt,Dd=new Ot,Nd=new Ot,qn=class extends _a{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(Wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Us.x,Us.y).multiplyScalar(-t/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-t/Us.z)}getViewSize(t,e){return this.getViewBounds(t,Dd,Nd),e.subVectors(Nd,Dd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Mu=class extends xa{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}},ya=class extends fo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Mu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},va=class extends _a{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=u*this.view.offsetY,a=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wu=class extends xa{constructor(){super(new va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends fo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new wu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Xr=-90,qr=1,mo=class extends Rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qn(Xr,qr,t,e);s.layers=this.layers,this.add(s);let r=new qn(Xr,qr,t,e);r.layers=this.layers,this.add(r);let o=new qn(Xr,qr,t,e);o.layers=this.layers,this.add(o);let l=new qn(Xr,qr,t,e);l.layers=this.layers,this.add(l);let a=new qn(Xr,qr,t,e);a.layers=this.layers,this.add(a);let c=new qn(Xr,qr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},mc=class extends qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var of="\\[\\]\\.:\\/",ox=new RegExp("["+of+"]","g"),af="[^"+of+"]",ax="[^"+of.replace("\\.","")+"]",lx=/((?:WC+[\/:])*)/.source.replace("WC",af),cx=/(WCOD+)?/.source.replace("WCOD",ax),hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",af),ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",af),fx=new RegExp("^"+lx+cx+hx+ux+"$"),dx=["material","materials","bones","map"],Ll=["__proto__","constructor","prototype"],Eu=class{constructor(t,e,n){let s=n||un.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},un=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ox,"")}static parseTrackName(t){let e=fx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){be("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ll.includes(n)||Ll.includes(e.objectIndex)||Ll.includes(s)||Ll.includes(r)){ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};un.Composite=Eu;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _S=new Float32Array(1);var Ud=new De,ba=class{constructor(t,e,n=0,s=1/0){this.ray=new _s(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new to,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ve("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ud.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ud),this}intersectObject(t,e=!0,n=[]){return Tu(t,this,n,e),n.sort(Od),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Tu(t[s],this,n,e);return n.sort(Od),n}};function Od(i,t){return i.distance-t.distance}function Tu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)Tu(r[o],t,e,!0)}}var Hs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ce(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Au=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Sa=class extends Ui{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function lf(i,t,e,n){let s=px(n);switch(e){case Yu:return i*t;case Ec:return i*t/s.components*s.byteLength;case Tc:return i*t/s.components*s.byteLength;case qs:return i*t*2/s.components*s.byteLength;case Ac:return i*t*2/s.components*s.byteLength;case Zu:return i*t*3/s.components*s.byteLength;case Gi:return i*t*4/s.components*s.byteLength;case Rc:return i*t*4/s.components*s.byteLength;case Ea:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:case Lc:return Math.max(i,16)*Math.max(t,8)/4;case Cc:case Ic:return Math.max(i,8)*Math.max(t,8)/2;case Dc:case Nc:case Oc:case Fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uc:case Ca:case Bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qc:case th:case eh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nh:case ih:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pa:case sh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function px(i){switch(i){case ui:case Vu:return{byteLength:1,components:1};case _o:case Wu:case Hi:return{byteLength:2,components:1};case Mc:case wc:return{byteLength:2,components:4};case ki:case Sc:case si:return{byteLength:4,components:1};case Xu:case qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function yx(i){let t=new WeakMap;function e(a,c){let u=a.array,h=a.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),a.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,a),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let y=f[d],m=f[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,y=f.length;p<y;p++){let m=f[p];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=t.get(a);if(u===void 0)t.set(a,e(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,c),u.version=a.version}}return{get:r,remove:o,update:l}}var vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bx=`#ifdef USE_ALPHAHASH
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
#endif`,Sx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tx=`#ifdef USE_AOMAP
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
#endif`,Ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rx=`#ifdef USE_BATCHING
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
#endif`,Cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dx=`#ifdef USE_IRIDESCENCE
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
#endif`,Nx=`#ifdef USE_BUMPMAP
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vx=`#define PI 3.141592653589793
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
} // validated`,Wx=`vec3 transformedNormal = objectNormal;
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
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$x="gl_FragColor = linearToOutputTexel( gl_FragColor );",jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o_=`#ifdef USE_GRADIENTMAP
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
}`,a_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,u_=`#ifdef USE_ANISOTROPY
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
#endif`,f_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g_=`PhysicalMaterial material;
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
#endif`,x_=`uniform sampler2D dfgLUT;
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
}`,__=`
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
#endif`,y_=`#if defined( RE_IndirectDiffuse )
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
#endif`,v_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,S_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C_=`#if defined( USE_POINTS_UV )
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
#endif`,P_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D_=`#if defined( USE_MORPHCOLORS )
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
#endif`,N_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U_=`#ifdef USE_MORPHTARGETS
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
#endif`,O_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G_=`#ifdef USE_NORMALMAP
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
#endif`,V_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sy=`float getShadowMask() {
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
}`,ry=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oy=`#ifdef USE_SKINNING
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
#endif`,ay=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ly=`#ifdef USE_SKINNING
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
#endif`,cy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,py=`#ifdef USE_TRANSMISSION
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vy=`uniform sampler2D t2D;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sy=`uniform float backgroundBlurriness;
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
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ey=`#include <common>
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
}`,Ty=`#if DEPTH_PACKING == 3200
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
}`,Ay=`#define DISTANCE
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
}`,Ry=`#define DISTANCE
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
}`,Cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Py=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`uniform float scale;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Dy=`#include <common>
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Uy=`#define LAMBERT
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
}`,Oy=`#define LAMBERT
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
}`,Fy=`#define MATCAP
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
}`,By=`#define MATCAP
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
}`,zy=`#define NORMAL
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
}`,ky=`#define NORMAL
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
}`,Hy=`#define PHONG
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
}`,Gy=`#define PHONG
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
}`,Vy=`#define STANDARD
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
}`,Wy=`#define STANDARD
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
}`,Xy=`#define TOON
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
}`,qy=`#define TOON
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
}`,Yy=`uniform float size;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,$y=`#include <common>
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
}`,jy=`uniform vec3 color;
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
}`,Jy=`uniform float rotation;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:vx,alphahash_pars_fragment:bx,alphamap_fragment:Sx,alphamap_pars_fragment:Mx,alphatest_fragment:wx,alphatest_pars_fragment:Ex,aomap_fragment:Tx,aomap_pars_fragment:Ax,batching_pars_vertex:Rx,batching_vertex:Cx,begin_vertex:Px,beginnormal_vertex:Ix,bsdfs:Lx,iridescence_fragment:Dx,bumpmap_pars_fragment:Nx,clipping_planes_fragment:Ux,clipping_planes_pars_fragment:Ox,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:Bx,color_fragment:zx,color_pars_fragment:kx,color_pars_vertex:Hx,color_vertex:Gx,common:Vx,defaultnormal_vertex:Wx,displacementmap_pars_vertex:Xx,displacementmap_vertex:qx,emissivemap_fragment:Yx,emissivemap_pars_fragment:Zx,colorspace_fragment:$x,colorspace_pars_fragment:jx,envmap_fragment:Jx,envmap_common_pars_fragment:Kx,envmap_pars_fragment:Qx,envmap_pars_vertex:t_,envmap_physical_pars_fragment:u_,envmap_vertex:e_,fog_vertex:n_,fog_pars_vertex:i_,fog_fragment:s_,fog_pars_fragment:r_,gradientmap_pars_fragment:o_,lightmap_pars_fragment:a_,lights_lambert_fragment:l_,lights_lambert_pars_fragment:c_,lights_pars_begin:h_,lights_toon_fragment:f_,lights_toon_pars_fragment:d_,lights_phong_fragment:p_,lights_phong_pars_fragment:m_,lights_physical_fragment:g_,lights_physical_pars_fragment:x_,lights_fragment_begin:__,lights_fragment_maps:y_,lights_fragment_end:v_,lightprobes_pars_fragment:b_,logdepthbuf_fragment:S_,logdepthbuf_pars_fragment:M_,logdepthbuf_pars_vertex:w_,logdepthbuf_vertex:E_,map_fragment:T_,map_pars_fragment:A_,map_particle_fragment:R_,map_particle_pars_fragment:C_,metalnessmap_fragment:P_,metalnessmap_pars_fragment:I_,morphinstance_vertex:L_,morphcolor_vertex:D_,morphnormal_vertex:N_,morphtarget_pars_vertex:U_,morphtarget_vertex:O_,normal_fragment_begin:F_,normal_fragment_maps:B_,normal_pars_fragment:z_,normal_pars_vertex:k_,normal_vertex:H_,normalmap_pars_fragment:G_,clearcoat_normal_fragment_begin:V_,clearcoat_normal_fragment_maps:W_,clearcoat_pars_fragment:X_,iridescence_pars_fragment:q_,opaque_fragment:Y_,packing:Z_,premultiplied_alpha_fragment:$_,project_vertex:j_,dithering_fragment:J_,dithering_pars_fragment:K_,roughnessmap_fragment:Q_,roughnessmap_pars_fragment:ty,shadowmap_pars_fragment:ey,shadowmap_pars_vertex:ny,shadowmap_vertex:iy,shadowmask_pars_fragment:sy,skinbase_vertex:ry,skinning_pars_vertex:oy,skinning_vertex:ay,skinnormal_vertex:ly,specularmap_fragment:cy,specularmap_pars_fragment:hy,tonemapping_fragment:uy,tonemapping_pars_fragment:fy,transmission_fragment:dy,transmission_pars_fragment:py,uv_pars_fragment:my,uv_pars_vertex:gy,uv_vertex:xy,worldpos_vertex:_y,background_vert:yy,background_frag:vy,backgroundCube_vert:by,backgroundCube_frag:Sy,cube_vert:My,cube_frag:wy,depth_vert:Ey,depth_frag:Ty,distance_vert:Ay,distance_frag:Ry,equirect_vert:Cy,equirect_frag:Py,linedashed_vert:Iy,linedashed_frag:Ly,meshbasic_vert:Dy,meshbasic_frag:Ny,meshlambert_vert:Uy,meshlambert_frag:Oy,meshmatcap_vert:Fy,meshmatcap_frag:By,meshnormal_vert:zy,meshnormal_frag:ky,meshphong_vert:Hy,meshphong_frag:Gy,meshphysical_vert:Vy,meshphysical_frag:Wy,meshtoon_vert:Xy,meshtoon_frag:qy,points_vert:Yy,points_frag:Zy,shadow_vert:$y,shadow_frag:jy,sprite_vert:Jy,sprite_frag:Ky},Na=class extends bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ie(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:pr});r.uniforms.tEquirect.value=e;let o=new ke(s,r),l=e.minFilter;return e.minFilter===gr&&(e.minFilter=mn),new mo(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ch=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mo(1,10,null),this._boxMesh=new ke(new Ie(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ws||t.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hh(i,t,e){return new Na(i,{minFilter:gr,generateMipmaps:t,type:Hi,colorSpace:$o,depthBuffer:e})}function vo(i,t,e){return new hi({name:i,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:kn,blending:pr,depthTest:!1,depthWrite:!1})}function Mp(i){return vo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wp(i){return vo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qy=256,Ep=256,t1=512,uf=class{constructor(t){this._cubeMapGenerator=new ch(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ia(6/r),16),Qy),l=Math.min(2*o,Ep),a=2/l,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=hh(o,!1,!1),n.texture.minFilter=mn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=e1());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ws||t.mapping===Xs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ia(s),Ep),t1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function e1(){return vo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var oe={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Te}},envmap:{envMap:{value:null},envMapRotation:{value:new Te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Te},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0},uvTransform:{value:new Te}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}}},rs={basic:{uniforms:$n([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:$n([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:$n([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:$n([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:$n([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new re(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:$n([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:$n([oe.points,oe.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:$n([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:$n([oe.common,oe.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:$n([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:$n([oe.sprite,oe.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new Te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Te}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:$n([oe.common,oe.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:$n([oe.lights,oe.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};rs.physical={uniforms:$n([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Te},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Te},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Te},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Te},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Te},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Te}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var ah={r:0,b:0,g:0},n1=new De,Xp=new Te;Xp.set(-1,0,0,0,1,0,0,0,1);function i1(i,t,e,n,s,r){let o=new re(0),l=s===!0?0:1,a,c,u=null,h=0,f=null,d=new WeakMap,p=null;function y(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let x=w.mapping;(x===ws||x===Xs||x===Ma||x===wa)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(R):w=t.get(w)}return w}function m(R){let w=R.background,x=d.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(R,x));let S=R.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==S){let H=w.image;if(!(H&&(w.isCubeTexture===!0?H.length===6&&H.includes(void 0)===!1:H.height>0)))return null;p===null&&(p=new uf(i)),x.renderTarget=p.fromTexture(w,S,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(R){let w=!1,x=y(R);x===null?T(o,l):x&&x.isColor&&(T(x,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(R,w){let x=y(w);x&&x.isCubeTexture?(c===void 0&&(c=new ke(new Ie(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:_r(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,H,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(n1.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xp),c.material.toneMapped=ze.getTransfer(x.colorSpace)!==tn,(u!==x||h!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(a===void 0&&(a=new ke(new qe(2,2),new hi({name:"BackgroundMaterial",uniforms:_r(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=x,a.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,a.material.toneMapped=ze.getTransfer(x.colorSpace)!==tn,x.matrixAutoUpdate===!0&&x.updateMatrix(),a.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),a.layers.enableAll(),R.unshift(a,a.geometry,a.material,0,0,null))}function T(R,w){R.getRGB(ah,rf(i)),e.buffers.color.setClear(ah.r,ah.g,ah.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(R,w=1){o.set(R),l=w,T(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,T(o,l)},render:g,addToRenderList:v,dispose:b}}function s1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(A,C,E,O,V){let k=!1,j=h(A,O,E,C);r!==j&&(r=j,c(r.object)),k=d(A,O,E,V),k&&p(A,O,E,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,b(A,C,E,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function a(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function u(A){return i.deleteVertexArray(A)}function h(A,C,E,O){let V=O.wireframe===!0,k=n[C.id];k===void 0&&(k={},n[C.id]=k);let j=A.isInstancedMesh===!0?A.id:0,D=k[j];D===void 0&&(D={},k[j]=D);let I=D[E.id];I===void 0&&(I={},D[E.id]=I);let z=I[V];return z===void 0&&(z=f(a()),I[V]=z),z}function f(A){let C=[],E=[],O=[];for(let V=0;V<e;V++)C[V]=0,E[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:E,attributeDivisors:O,object:A,attributes:{},index:null}}function d(A,C,E,O){let V=r.attributes,k=C.attributes,j=0,D=E.getAttributes();for(let I in D)if(D[I].location>=0){let $=V[I],N=k[I];if(N===void 0&&(I==="instanceMatrix"&&A.instanceMatrix&&(N=A.instanceMatrix),I==="instanceColor"&&A.instanceColor&&(N=A.instanceColor)),$===void 0||$.attribute!==N||N&&$.data!==N.data)return!0;j++}return r.attributesNum!==j||r.index!==O}function p(A,C,E,O){let V={},k=C.attributes,j=0,D=E.getAttributes();for(let I in D)if(D[I].location>=0){let $=k[I];$===void 0&&(I==="instanceMatrix"&&A.instanceMatrix&&($=A.instanceMatrix),I==="instanceColor"&&A.instanceColor&&($=A.instanceColor));let N={};N.attribute=$,$&&$.data&&(N.data=$.data),V[I]=N,j++}r.attributes=V,r.attributesNum=j,r.index=O}function y(){let A=r.newAttributes;for(let C=0,E=A.length;C<E;C++)A[C]=0}function m(A){g(A,0)}function g(A,C){let E=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;E[A]=1,O[A]===0&&(i.enableVertexAttribArray(A),O[A]=1),V[A]!==C&&(i.vertexAttribDivisor(A,C),V[A]=C)}function v(){let A=r.newAttributes,C=r.enabledAttributes;for(let E=0,O=C.length;E<O;E++)C[E]!==A[E]&&(i.disableVertexAttribArray(E),C[E]=0)}function T(A,C,E,O,V,k,j){j===!0?i.vertexAttribIPointer(A,C,E,V,k):i.vertexAttribPointer(A,C,E,O,V,k)}function b(A,C,E,O){y();let V=O.attributes,k=E.getAttributes(),j=C.defaultAttributeValues;for(let D in k){let I=k[D];if(I.location>=0){let z=V[D];if(z===void 0&&(D==="instanceMatrix"&&A.instanceMatrix&&(z=A.instanceMatrix),D==="instanceColor"&&A.instanceColor&&(z=A.instanceColor)),z!==void 0){let $=z.normalized,N=z.itemSize,Q=t.get(z);if(Q===void 0)continue;let U=Q.buffer,q=Q.type,B=Q.bytesPerElement,J=q===i.INT||q===i.UNSIGNED_INT||z.gpuType===Sc;if(z.isInterleavedBufferAttribute){let K=z.data,ct=K.isInterleavedBuffer===!0?K.stride:K.itemSize,xt=z.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let ft=0;ft<I.locationSize;ft++)g(I.location+ft,K.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ft=0;ft<I.locationSize;ft++)m(I.location+ft);i.bindBuffer(i.ARRAY_BUFFER,U);for(let ft=0;ft<I.locationSize;ft++)T(I.location+ft,N/I.locationSize,q,$,ct*B,(xt+N/I.locationSize*ft)*B,J)}else{if(z.isInstancedBufferAttribute){for(let K=0;K<I.locationSize;K++)g(I.location+K,z.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let K=0;K<I.locationSize;K++)m(I.location+K);i.bindBuffer(i.ARRAY_BUFFER,U);for(let K=0;K<I.locationSize;K++)T(I.location+K,N/I.locationSize,q,$,N*B,N/I.locationSize*K*B,J)}}else if(j!==void 0){let $=j[D];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(I.location,$);break;case 3:i.vertexAttrib3fv(I.location,$);break;case 4:i.vertexAttrib4fv(I.location,$);break;default:i.vertexAttrib1fv(I.location,$)}}}}v()}function R(){H();for(let A in n){let C=n[A];for(let E in C){let O=C[E];for(let V in O){let k=O[V];for(let j in k)u(k[j].object),delete k[j];delete O[V]}}delete n[A]}}function w(A){if(n[A.id]===void 0)return;let C=n[A.id];for(let E in C){let O=C[E];for(let V in O){let k=O[V];for(let j in k)u(k[j].object),delete k[j];delete O[V]}}delete n[A.id]}function x(A){for(let C in n){let E=n[C];for(let O in E){let V=E[O];if(V[A.id]===void 0)continue;let k=V[A.id];for(let j in k)u(k[j].object),delete k[j];delete V[A.id]}}}function S(A){for(let C in n){let E=n[C],O=A.isInstancedMesh===!0?A.id:0,V=E[O];if(V!==void 0){for(let k in V){let j=V[k];for(let D in j)u(j[D].object),delete j[D];delete V[k]}delete E[O],Object.keys(E).length===0&&delete n[C]}}}function H(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:H,resetDefaultState:_,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function r1(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,u){u!==0&&(i.drawArraysInstanced(n,a,c,u),e.update(c,n,u))}function l(a,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function o1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Gi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let S=x===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ui&&x!==si&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=a(c);u!==c&&(be("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:b,maxSamples:R,samples:w}}function a1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ei,l=new Te,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,T=v*4,b=g.clippingState||null;a.value=b,b=u(p,f,T,d);for(let R=0;R!==T;++R)b[R]=e[R];g.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,p){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=a.value,p!==!0||m===null){let g=d+y*4,v=f.matrixWorldInverse;l.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,b=d;T!==y;++T,b+=4)o.copy(h[T]).applyMatrix4(v,l),o.normal.toArray(m,b),m[b+3]=o.constant}a.value=m,a.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Tp=256,l1=3,c1=20,qp=256,Yp=16,h1=3,u1=new nt,f1=new re,uh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ch(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=u1}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=a.autoClear,f=a.autoClearColor,d=a.autoClearDepth,p=a.autoClearStencil,y=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,y===null&&(t.background=a.getClearColor(f1));let m=new mo(n,s,u);return m.position.copy(l),m.update(a,t),a.autoClear=h,a.autoClearColor=f,a.autoClearDepth=d,a.autoClearStencil=p,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tp,Ia(t))}_fromTexture(t,e){t.mapping===ws||t.mapping===Xs?this._setSize(t.image.length===0?Tp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hh(t,!1,!1),n=Math.log2(t)-l1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=d1(),this._integrationMaterial=p1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Yp);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-h1)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(qp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=m1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function d1(){return vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qp}u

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
	`)}function p1(){return vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yp}},`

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
	`)}function m1(){return vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c1}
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
	`)}function g1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ma||d===wa)if(t.has(f)){let p=t.get(f).texture;return l(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new Na(p.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),l(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ma||d===wa,y=d===ws||d===Xs;if(p||y){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new uh(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||y&&v&&a(v)?(n===null&&(n=new uh(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function l(f,d){return d===Ma?f.mapping=ws:d===wa&&(f.mapping=Xs),f}function a(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function x1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ji("WebGLRenderer: "+n+" extension not supported."),s}}}function _1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function l(p){a(p.target)}function a(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",l),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function u(p){let y=p.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function h(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,T=m.count>=65535?so:io,b=new T(Math.ceil(v/3)*6,1),R=b.array;if(y!==null){let x=y.array;g=y.version;for(let S=0,H=0;S<v;S+=3){let _=x[S+0],A=x[S+1],C=x[S+2];R[H++]=_,R[H++]=A,R[H++]=A,R[H++]=C,R[H++]=C,R[H++]=_}}else{g=m.version;for(let x=0,S=0;x<v;x+=3){let H=x+0,_=x+1,A=x+2;R[S++]=H,R[S++]=_,R[S++]=_,R[S++]=A,R[S++]=A,R[S++]=H}}b.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,b)}function f(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&a(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function y1(i,t,e){let n;function s(h){n=h}let r,o;function l(h){r=h.type,o=h.bytesPerElement}function a(h,f){i.drawElements(n,f,r,h*o),e.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),e.update(f,n,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];e.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=u}function v1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function b1(i,t,e){let n=new WeakMap,s=new nn;function r(o,l,a){let c=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(l);if(f===void 0||f.count!==h){let H=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",H)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),y===!0&&(T=3);let b=l.attributes.position.count*T,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*R*4*h),x=new Ko(w,b,R,h);x.type=si,x.needsUpdate=!0;let S=T*4;for(let _=0;_<h;_++){let A=m[_],C=g[_],E=v[_],O=b*R*4*_;for(let V=0;V<A.count;V++){let k=V*S;d===!0&&(s.fromBufferAttribute(A,V),w[O+k+0]=s.x,w[O+k+1]=s.y,w[O+k+2]=s.z,w[O+k+3]=0),p===!0&&(s.fromBufferAttribute(C,V),w[O+k+4]=s.x,w[O+k+5]=s.y,w[O+k+6]=s.z,w[O+k+7]=0),y===!0&&(s.fromBufferAttribute(E,V),w[O+k+8]=s.x,w[O+k+9]=s.y,w[O+k+10]=s.z,w[O+k+11]=E.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new Ot(b,R)},n.set(l,f),l.addEventListener("dispose",H)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=l.morphTargetsRelative?1:1-d;a.getUniforms().setValue(i,"morphTargetBaseInfluence",p),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function S1(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function l(){r=new WeakMap}function a(c){let u=c.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:l}}var M1={[Nu]:"LINEAR_TONE_MAPPING",[Uu]:"REINHARD_TONE_MAPPING",[Ou]:"CINEON_TONE_MAPPING",[Fu]:"ACES_FILMIC_TONE_MAPPING",[zu]:"AGX_TONE_MAPPING",[ku]:"NEUTRAL_TONE_MAPPING",[Bu]:"CUSTOM_TONE_MAPPING"};function w1(i,t,e,n,s,r){let o=new bi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,u=new Fe;u.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new fe([0,2,0,0,2,0],2));let h=new nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ke(u,h),d=new va(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,v=null,T=[],b=!1,R=performance.now();this.setSize=function(w,x){o.setSize(w,x),l!==null&&l.setSize(w,x),a!==null&&a.setSize(w,x);for(let S=0;S<T.length;S++){let H=T[S];H.setSize&&H.setSize(w,x)}},this.setEffects=function(w){T=w,b=T.length>0&&T[0].isRenderPass===!0;let x=o.width,S=o.height;T.length>0&&l===null&&(l=new bi(x,S,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),a=new bi(x,S,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));let H=s===!0&&T.some(_=>_.needsDepthTexture===!0);H!==(o.depthTexture!==null)&&(H===!0&&c===null&&(c=new ys(x,S),r===!0&&(c.format=is,c.type=xr)),o.dispose(),o.depthTexture=H?c:null,o.resolveDepthBuffer=H,o.storeMultisampledDepthBuffer=H);for(let _=0;_<T.length;_++){let A=T[_];A.setSize&&A.setSize(x,S),H&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===ns&&T.length===0)return!1;if(v=x,x!==null){let S=x.width,H=x.height;(o.width!==S||o.height!==H)&&this.setSize(S,H)}return b===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=ns,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),S=(x-R)/1e3;R=x;let H=o,_=l;for(let A=0;A<T.length;A++){let C=T[A];C.enabled!==!1&&(C.render(w,_,H,S),C.needsSwap!==!1&&(H=_,_=_===l?a:l))}if(p!==w.outputColorSpace||y!==w.toneMapping){p=w.outputColorSpace,y=w.toneMapping,h.defines={},ze.getTransfer(p)===tn&&(h.defines.SRGB_TRANSFER="");let A=M1[y];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=H.texture,w.setRenderTarget(v),w.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Zp=new Yn,$p=new ys(1,1),jp=new ia(1),Jp=new Ko,Kp=new Yl,Qp=new na,Ap=[],Rp=[],Cp=new Float32Array(16),Pp=new Float32Array(9),Ip=new Float32Array(4);function bo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ap[s];if(r===void 0&&(r=new Float32Array(s),Ap[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function In(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function dh(i,t){let e=Rp[t];e===void 0&&(e=new Int32Array(t),Rp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function E1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;i.uniform2fv(this.addr,t),In(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pn(e,t))return;i.uniform3fv(this.addr,t),In(e,t)}}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;i.uniform4fv(this.addr,t),In(e,t)}}function C1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),In(e,t)}else{if(Pn(e,n))return;Ip.set(n),i.uniformMatrix2fv(this.addr,!1,Ip),In(e,n)}}function P1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),In(e,t)}else{if(Pn(e,n))return;Pp.set(n),i.uniformMatrix3fv(this.addr,!1,Pp),In(e,n)}}function I1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),In(e,t)}else{if(Pn(e,n))return;Cp.set(n),i.uniformMatrix4fv(this.addr,!1,Cp),In(e,n)}}function L1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;i.uniform2iv(this.addr,t),In(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pn(e,t))return;i.uniform3iv(this.addr,t),In(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;i.uniform4iv(this.addr,t),In(e,t)}}function O1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;i.uniform2uiv(this.addr,t),In(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pn(e,t))return;i.uniform3uiv(this.addr,t),In(e,t)}}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;i.uniform4uiv(this.addr,t),In(e,t)}}function ph(i){return i.version===0&&(i.compareFunction=Ju,i.needsUpdate=!0),i}function k1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ph($p):r=Zp,e.setTexture2D(t||r,s)}function H1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kp,s)}function G1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ph(jp):r=Qp,e.setTextureCube(t||r,s)}function V1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jp,s)}function W1(i){switch(i){case 5126:return E1;case 35664:return T1;case 35665:return A1;case 35666:return R1;case 35674:return C1;case 35675:return P1;case 35676:return I1;case 5124:case 35670:return L1;case 35667:case 35671:return D1;case 35668:case 35672:return N1;case 35669:case 35673:return U1;case 5125:return O1;case 36294:return F1;case 36295:return B1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return V1}}function X1(i,t){i.uniform1fv(this.addr,t)}function q1(i,t){let e=bo(t,this.size,2);i.uniform2fv(this.addr,e)}function Y1(i,t){let e=bo(t,this.size,3);i.uniform3fv(this.addr,e)}function Z1(i,t){let e=bo(t,this.size,4);i.uniform4fv(this.addr,e)}function $1(i,t){let e=bo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function j1(i,t){let e=bo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function J1(i,t){let e=bo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function K1(i,t){i.uniform1iv(this.addr,t)}function Q1(i,t){i.uniform2iv(this.addr,t)}function tv(i,t){i.uniform3iv(this.addr,t)}function ev(i,t){i.uniform4iv(this.addr,t)}function nv(i,t){i.uniform1uiv(this.addr,t)}function iv(i,t){i.uniform2uiv(this.addr,t)}function sv(i,t){i.uniform3uiv(this.addr,t)}function rv(i,t){i.uniform4uiv(this.addr,t)}function ov(i,t,e){let n=this.cache,s=t.length,r=dh(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ph($p):o=Zp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function av(i,t,e){let n=this.cache,s=t.length,r=dh(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Kp,r[o])}function lv(i,t,e){let n=this.cache,s=t.length,r=dh(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ph(jp):o=Qp;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function cv(i,t,e){let n=this.cache,s=t.length,r=dh(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Jp,r[o])}function hv(i){switch(i){case 5126:return X1;case 35664:return q1;case 35665:return Y1;case 35666:return Z1;case 35674:return $1;case 35675:return j1;case 35676:return J1;case 5124:case 35670:return K1;case 35667:case 35671:return Q1;case 35668:case 35672:return tv;case 35669:case 35673:return ev;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return cv}}var ff=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=W1(e.type)}},df=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hv(e.type)}},pf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},cf=/(\w+)(\])?(\[|\.)?/g;function Lp(i,t){i.seq.push(t),i.map[t.id]=t}function uv(i,t,e){let n=i.name,s=n.length;for(cf.lastIndex=0;;){let r=cf.exec(n),o=cf.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Lp(e,c===void 0?new ff(l,i,t):new df(l,i,t));break}else{let h=e.map[l];h===void 0&&(h=new pf(l),Lp(e,h)),e=h}}}var yo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);uv(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Dp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var fv=37297,dv=0;function pv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var Np=new Te;function mv(i){ze._getMatrix(Np,ze.workingColorSpace,i);let t=`mat3( ${Np.elements.map(e=>e.toFixed(4))} )`;switch(ze.getTransfer(i)){case jo:return[t,"LinearTransferOETF"];case tn:return[t,"sRGBTransferOETF"];default:return be("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Up(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+pv(i.getShaderSource(t),l)}else return r}function gv(i,t){let e=mv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xv={[Nu]:"Linear",[Uu]:"Reinhard",[Ou]:"Cineon",[Fu]:"ACESFilmic",[zu]:"AgX",[ku]:"Neutral",[Bu]:"Custom"};function _v(i,t){let e=xv[t];return e===void 0?(be("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lh=new nt;function yv(){ze.getLuminanceCoefficients(lh);let i=lh.x.toFixed(4),t=lh.y.toFixed(4),e=lh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function bv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Sv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Da(i){return i!==""}function Op(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function mf(i){return i.replace(Mv,wv)}function wv(i,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mf(e)}var Ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bp(i){return i.replace(Ev,Tv)}function Tv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Av={[dr]:"SHADOWMAP_TYPE_PCF",[go]:"SHADOWMAP_TYPE_VSM"};function Rv(i){return Av[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cv={[Xs]:"ENVMAP_MODE_REFRACTION"};function Pv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Iv={[Du]:"ENVMAP_BLENDING_MULTIPLY",[Qd]:"ENVMAP_BLENDING_MIX",[tp]:"ENVMAP_BLENDING_ADD"};function Lv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Iv[i.combine]||"ENVMAP_BLENDING_NONE"}function Dv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=Rv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Pv(e),h=Lv(e),f=vv(e),d=bv(r),p=s.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Da).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Da).join(`
`),m.length>0&&(m+=`
`)):(y=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),m=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ns?"#define TONE_MAPPING":"",e.toneMapping!==ns?Me.tonemapping_pars_fragment:"",e.toneMapping!==ns?_v("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,gv("linearToOutputTexel",e.outputColorSpace),yv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Da).join(`
`)),o=mf(o),o=Op(o,e),o=Fp(o,e),l=mf(l),l=Op(l,e),l=Fp(l,e),o=Bp(o),l=Bp(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+y+o,T=g+m+l,b=Dp(s,s.VERTEX_SHADER,v),R=Dp(s,s.FRAGMENT_SHADER,T);s.attachShader(p,b),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(_){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(b)||"",E=s.getShaderInfoLog(R)||"",O=A.trim(),V=C.trim(),k=E.trim(),j=!0,D=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,R);else{let I=Up(s,b,"vertex"),z=Up(s,R,"fragment");ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+O+`
`+I+`
`+z)}else O!==""?be("WebGLProgram: Program Info Log:",O):(V===""||k==="")&&(D=!1);D&&(_.diagnostics={runnable:j,programLog:O,vertexShader:{log:V,prefix:y},fragmentShader:{log:k,prefix:m}})}s.deleteShader(b),s.deleteShader(R),x=new yo(s,p),S=Sv(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(p,fv)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=R,this}var Nv=0,gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xf(t),e.set(t,n)),n}},xf=class{constructor(t){this.id=Nv++,this.code=t,this.usedTimes=0}};function Uv(i){return i===qs||i===Ca||i===Pa}function Ov(i,t,e,n,s,r){let o=new to,l=new gf,a=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return a.add(x),x===0?"uv":`uv${x}`}function p(x,S,H,_,A,C){let E=_.fog,O=A.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?_.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,j=t.get(x.envMap||V,k),D=f[x.type],I=n.precision;x.precision!==null&&(I=n.getMaxPrecision(x.precision),I!==x.precision&&be("WebGLProgram.getParameters:",x.precision,"not supported, using",I,"instead."));let z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,$=z!==void 0?z.length:0,N=0;O.morphAttributes.position!==void 0&&(N=1),O.morphAttributes.normal!==void 0&&(N=2),O.morphAttributes.color!==void 0&&(N=3);let Q,U,q,B;if(D){let Ft=rs[D];Q=Ft.vertexShader,U=Ft.fragmentShader}else{Q=x.vertexShader,U=x.fragmentShader;let Ft=l.getVertexShaderStage(x),te=l.getFragmentShaderStage(x);l.update(x,Ft,te),q=Ft.id,B=te.id}let J=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),ct=A.isInstancedMesh===!0,xt=A.isBatchedMesh===!0,ft=!!x.map,bt=!!x.matcap,ot=!!j,X=ot&&j.isPMREMTexture===!0,W=!!x.aoMap,P=!!x.lightMap,Z=!!x.bumpMap&&x.wireframe===!1,tt=!!x.normalMap,it=!!x.displacementMap,st=!!x.emissiveMap,pt=!!x.metalnessMap,Lt=!!x.roughnessMap,mt=x.anisotropy>0,Y=x.clearcoat>0,jt=x.diffuseRoughness>0,Xt=x.dispersion>0,Kt=x.retroreflectivity>0,Wt=x.iridescence>0,ht=x.sheen>0,at=x.transmission>0,wt=mt&&!!x.anisotropyMap,L=Y&&!!x.clearcoatMap,M=Y&&!!x.clearcoatNormalMap,rt=Y&&!!x.clearcoatRoughnessMap,Pt=jt&&!!x.diffuseRoughnessMap,dt=Wt&&!!x.iridescenceMap,Dt=Wt&&!!x.iridescenceThicknessMap,Nt=ht&&!!x.sheenColorMap,Mt=ht&&!!x.sheenRoughnessMap,vt=!!x.specularMap,qt=!!x.specularColorMap,Gt=!!x.specularIntensityMap,et=at&&!!x.transmissionMap,Ct=at&&!!x.thicknessMap,kt=!!x.gradientMap,Ht=!!x.alphaMap,$t=x.alphaTest>0,yt=!!x.alphaHash,Bt=!!x.extensions,Ut=ns;x.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ut=i.toneMapping);let Jt=X?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Yt={shaderID:D,shaderType:x.type,shaderName:x.name,vertexShader:Q,fragmentShader:U,defines:x.defines,customVertexShaderID:q,customFragmentShaderID:B,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:I,batching:xt,batchingColor:xt&&A._colorsTexture!==null,instancing:ct,instancingColor:ct&&A.instanceColor!==null,instancingMorph:ct&&A.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ze.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ft,matcap:bt,envMap:ot,envMapMode:ot&&j.mapping,envMapPMREM:X,envMapMaxLod:X?Jt.length-1:null,envMapSize:X?Jt[0].width:null,aoMap:W,lightMap:P,bumpMap:Z,normalMap:tt,displacementMap:it,emissiveMap:st,normalMapObjectSpace:tt&&x.normalMapType===ip,normalMapTangentSpace:tt&&x.normalMapType===rh,packedNormalMap:tt&&x.normalMapType===rh&&Uv(x.normalMap.format),metalnessMap:pt,roughnessMap:Lt,anisotropy:mt,anisotropyMap:wt,clearcoat:Y,clearcoatMap:L,clearcoatNormalMap:M,clearcoatRoughnessMap:rt,diffuseRoughness:jt,diffuseRoughnessMap:Pt,dispersion:Xt,retroreflection:Kt,iridescence:Wt,iridescenceMap:dt,iridescenceThicknessMap:Dt,sheen:ht,sheenColorMap:Nt,sheenRoughnessMap:Mt,specularMap:vt,specularColorMap:qt,specularIntensityMap:Gt,transmission:at,transmissionMap:et,thicknessMap:Ct,gradientMap:kt,opaque:x.transparent===!1&&x.blending===xo&&x.alphaToCoverage===!1,alphaMap:Ht,alphaTest:$t,alphaHash:yt,combine:x.combine,mapUv:ft&&d(x.map.channel),aoMapUv:W&&d(x.aoMap.channel),lightMapUv:P&&d(x.lightMap.channel),bumpMapUv:Z&&d(x.bumpMap.channel),normalMapUv:tt&&d(x.normalMap.channel),displacementMapUv:it&&d(x.displacementMap.channel),emissiveMapUv:st&&d(x.emissiveMap.channel),metalnessMapUv:pt&&d(x.metalnessMap.channel),roughnessMapUv:Lt&&d(x.roughnessMap.channel),anisotropyMapUv:wt&&d(x.anisotropyMap.channel),clearcoatMapUv:L&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Pt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&d(x.sheenRoughnessMap.channel),specularMapUv:vt&&d(x.specularMap.channel),specularColorMapUv:qt&&d(x.specularColorMap.channel),specularIntensityMapUv:Gt&&d(x.specularIntensityMap.channel),transmissionMapUv:et&&d(x.transmissionMap.channel),thicknessMapUv:Ct&&d(x.thicknessMap.channel),alphaMapUv:Ht&&d(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(tt||mt),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!O.attributes.uv&&(ft||Ht),fog:!!E,useFog:x.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&tt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:K,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:N,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,decodeVideoTexture:ft&&x.map.isVideoTexture===!0&&ze.getTransfer(x.map.colorSpace)===tn,decodeVideoTextureEmissive:st&&x.emissiveMap.isVideoTexture===!0&&ze.getTransfer(x.emissiveMap.colorSpace)===tn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ee,flipSided:x.side===kn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Bt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&x.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Yt.vertexUv1s=a.has(1),Yt.vertexUv2s=a.has(2),Yt.vertexUv3s=a.has(3),a.clear(),Yt}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let H in x.defines)S.push(H),S.push(x.defines[H]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let S=f[x.type],H;if(S){let _=rs[S];H=vp.clone(_.uniforms)}else H=x.uniforms;return H}function T(x,S){let H=u.get(S);return H!==void 0?++H.usedTimes:(H=new Dv(i,S,x,s),c.push(H),u.set(S,H)),H}function b(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function R(x){l.remove(x)}function w(){l.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:T,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:w}}function Fv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Bv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function kp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,p,y,m,g){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function a(f,d,p,y,m,g,v){v.reversedDepth===!0&&(m=-m);let T=l(f,d,p,y,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(f,d,p,y,m,g){let v=l(f,d,p,y,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function u(f,d){e.length>1&&e.sort(f||Bv),n.length>1&&n.sort(d||kp),s.length>1&&s.sort(d||kp)}function h(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:u}}function zv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Hp,i.set(n,[o])):s>=r.length?(o=new Hp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function kv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new re};break;case"SpotLight":e={position:new nt,direction:new nt,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function Hv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Gv=0;function Vv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Wv(i){let t=new kv,e=Hv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new nt,r=new De,o=new De;function l(c){let u=0,h=0,f=0,d=0,p=0,y=0,m=0,g=0,v=0,T=0,b=0,R=0,w=0,x=0,S=0,H=0;c.sort(Vv);for(let A=0,C=c.length;A<C;A++){let E=c[A],O=E.color,V=E.intensity,k=E.distance,j=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===qs?j=E.shadow.map.texture:j=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=O.r*V,h+=O.g*V,f+=O.b*V;else if(E.isSunLight){let D=t.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let I=E.shadow,z=e.get(E);z.shadowIntensity=I.intensity,z.shadowBias=I.bias,z.shadowNormalBias=I.normalBias,z.shadowRadius=I.radius,z.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[p]=z,n.sunShadowMap[p]=j;let $=I.getViewportCount();for(let N=0;N<$;N++)n.sunShadowMatrix[y+N]=I.getMatrix(N),n.sunShadowCascade[y+N]=I._cascadeData[N];y+=$,p++}n.sun[d]=D,d++}else if(E.isDirectionalLight){let D=t.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let I=E.shadow,z=e.get(E);z.shadowIntensity=I.intensity,z.shadowBias=I.bias,z.shadowNormalBias=I.normalBias,z.shadowRadius=I.radius,z.shadowMapSize=I.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=E.shadow.matrix,R++}n.directional[m]=D,m++}else if(E.isSpotLight){let D=t.get(E);D.position.setFromMatrixPosition(E.matrixWorld),D.color.copy(O).multiplyScalar(V),D.distance=k,D.coneCos=Math.cos(E.angle),D.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),D.decay=E.decay,n.spot[v]=D;let I=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,I.updateMatrices(E),E.castShadow&&H++),n.spotLightMatrix[v]=I.matrix,E.castShadow){let z=e.get(E);z.shadowIntensity=I.intensity,z.shadowBias=I.bias,z.shadowNormalBias=I.normalBias,z.shadowRadius=I.radius,z.shadowMapSize=I.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=j,x++}v++}else if(E.isRectAreaLight){let D=t.get(E);D.color.copy(O).multiplyScalar(V),D.halfWidth.set(E.width*.5,0,0),D.halfHeight.set(0,E.height*.5,0),n.rectArea[T]=D,T++}else if(E.isPointLight){let D=t.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),D.distance=E.distance,D.decay=E.decay,E.castShadow){let I=E.shadow,z=e.get(E);z.shadowIntensity=I.intensity,z.shadowBias=I.bias,z.shadowNormalBias=I.normalBias,z.shadowRadius=I.radius,z.shadowMapSize=I.mapSize,z.shadowCameraNear=I.camera.near,z.shadowCameraFar=I.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=E.shadow.matrix,w++}n.point[g]=D,g++}else if(E.isHemisphereLight){let D=t.get(E);D.skyColor.copy(E.color).multiplyScalar(V),D.groundColor.copy(E.groundColor).multiplyScalar(V),n.hemi[b]=D,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let _=n.hash;(_.sunLength!==d||_.directionalLength!==m||_.pointLength!==g||_.spotLength!==v||_.rectAreaLength!==T||_.hemiLength!==b||_.numSunShadows!==p||_.numDirectionalShadows!==R||_.numPointShadows!==w||_.numSpotShadows!==x||_.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=T,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-H,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=H,_.sunLength=d,_.directionalLength=m,_.pointLength=g,_.spotLength=v,_.rectAreaLength=T,_.hemiLength=b,_.numSunShadows=p,_.numDirectionalShadows=R,_.numPointShadows=w,_.numSpotShadows=x,_.numSpotMaps=S,n.version=Gv++)}function a(c,u){let h=0,f=0,d=0,p=0,y=0,m=0,g=u.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let b=c[v];if(b.isSunLight){let R=n.sun[h];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(g),h++}else if(b.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),f++}else if(b.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:l,setupView:a,state:n}}function Gp(i){let t=new Wv(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function l(h){n.push(h)}function a(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function Xv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new Gp(i),t.set(s,[l])):r>=o.length?(l=new Gp(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yv=`uniform sampler2D shadow_pass;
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
}`,Zv=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],$v=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],Vp=new De,La=new nt,hf=new nt;function jv(i,t,e){let n=new Os,s=new Ot,r=new Ot,o=new nn,l=new ic,a=new sc,c={},u=e.maxTextureSize,h={[Ws]:kn,[kn]:Ws,[Ee]:Ee},f=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:qv,fragmentShader:Yv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Fe;p.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ke(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let g=this.type;this.render=function(w,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===zd&&(be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);let H=i.getRenderTarget(),_=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),C=i.state;C.setBlending(pr),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let E=g!==this.type;E&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=w.length;O<V;O++){let k=w[O],j=k.shadow;if(j===void 0){be("WebGLShadowMap:",k,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let D=j.getFrameExtents();s.multiply(D),r.copy(j.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/D.x),s.x=r.x*D.x,j.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/D.y),s.y=r.y*D.y,j.mapSize.y=r.y));let I=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=I,j.map===null||E===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===go){if(k.isPointLight){be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new bi(s.x,s.y,{format:qs,type:Hi,minFilter:mn,magFilter:mn,generateMipmaps:!1}),j.map.texture.name=k.name+".shadowMap",j.map.depthTexture=new ys(s.x,s.y,si),j.map.depthTexture.name=k.name+".shadowMapDepth",j.map.depthTexture.format=Qi,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=pn,j.map.depthTexture.magFilter=pn}else k.isPointLight?(j.map=new Na(s.x),j.map.depthTexture=new ia(s.x,ki)):(j.map=new bi(s.x,s.y),j.map.depthTexture=new ys(s.x,s.y,ki)),j.map.depthTexture.name=k.name+".shadowMap",j.map.depthTexture.format=Qi,this.type===dr?(j.map.depthTexture.compareFunction=I?ju:$u,j.map.depthTexture.minFilter=mn,j.map.depthTexture.magFilter=mn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=pn,j.map.depthTexture.magFilter=pn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let z=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();k.isPointLight!==!0&&j.updateMatrices(k,S);let $=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:S.layers;for(let N=0;N<z;N++){let Q=j.getCamera(N);if(k.isPointLight){let U=j.camera,q=j.matrix,B=k.distance||U.far;B!==U.far&&(U.far=B,U.updateProjectionMatrix()),La.setFromMatrixPosition(k.matrixWorld),U.position.copy(La),hf.copy(U.position),hf.add(Zv[N]),U.up.copy($v[N]),U.lookAt(hf),U.updateMatrixWorld(),q.makeTranslation(-La.x,-La.y,-La.z),Vp.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Vp,U.coordinateSystem,U.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,N),i.clear();else{N===0&&(i.setRenderTarget(j.map),i.clear());let U=j.getViewport(N);o.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),C.viewport(o)}n=j.getFrustum(N),b(x,S,Q,k,$,this.type)}j.isPointLightShadow!==!0&&this.type===go&&v(j,S),j.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(H,_,A)};function v(w,x){let S=t.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new bi(s.x,s.y,{format:qs,type:Hi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,d,y,null)}function T(w,x,S,H){let _=null,A=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)_=A;else if(_=S.isPointLight===!0?a:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let C=_.uuid,E=x.uuid,O=c[C];O===void 0&&(O={},c[C]=O);let V=O[E];V===void 0&&(V=_.clone(),O[E]=V,x.addEventListener("dispose",R)),_=V}if(_.visible=x.visible,_.wireframe=x.wireframe,H===go?_.side=x.shadowSide!==null?x.shadowSide:x.side:_.side=x.shadowSide!==null?x.shadowSide:h[x.side],_.alphaMap=x.alphaMap,_.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,_.map=x.map,_.clipShadows=x.clipShadows,_.clippingPlanes=x.clippingPlanes,_.clipIntersection=x.clipIntersection,_.displacementMap=x.displacementMap,_.displacementScale=x.displacementScale,_.displacementBias=x.displacementBias,_.wireframeLinewidth=x.wireframeLinewidth,_.linewidth=x.linewidth,S.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let C=i.properties.get(_);C.light=S}return _}function b(w,x,S,H,_,A){if(w.visible===!1)return;if(w.layers.test(_)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===go)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let O=t.update(w),V=w.material;if(Array.isArray(V)){let k=O.groups;for(let j=0,D=k.length;j<D;j++){let I=k[j],z=V[I.materialIndex];if(z&&z.visible){let $=T(w,z,H,A);w.onBeforeShadow(i,w,x,S,O,$,I),i.renderBufferDirect(S,null,O,$,w,I),w.onAfterShadow(i,w,x,S,O,$,I)}}}else if(V.visible){let k=T(w,V,H,A);w.onBeforeShadow(i,w,x,S,O,k,null),i.renderBufferDirect(S,null,O,k,w,null),w.onAfterShadow(i,w,x,S,O,k,null)}}let E=w.children;for(let O=0,V=E.length;O<V;O++)b(E[O],x,S,H,_,A)}function R(w){w.target.removeEventListener("dispose",R);for(let S in c){let H=c[S],_=w.target.uuid;_ in H&&(H[_].dispose(),delete H[_])}}}function Jv(i,t){function e(){let et=!1,Ct=new nn,kt=null,Ht=new nn(0,0,0,0);return{setMask:function($t){kt!==$t&&!et&&(i.colorMask($t,$t,$t,$t),kt=$t)},setLocked:function($t){et=$t},setClear:function($t,yt,Bt,Ut,Jt){Jt===!0&&($t*=Ut,yt*=Ut,Bt*=Ut),Ct.set($t,yt,Bt,Ut),Ht.equals(Ct)===!1&&(i.clearColor($t,yt,Bt,Ut),Ht.copy(Ct))},reset:function(){et=!1,kt=null,Ht.set(-1,0,0,0)}}}function n(){let et=!1,Ct=!1,kt=null,Ht=null,$t=null;return{setReversed:function(yt){if(Ct!==yt){let Bt=t.get("EXT_clip_control");yt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),Ct=yt;let Ut=$t;$t=null,this.setClear(Ut)}},getReversed:function(){return Ct},setTest:function(yt){yt?K(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(yt){kt!==yt&&!et&&(i.depthMask(yt),kt=yt)},setFunc:function(yt){if(Ct&&(yt=dp[yt]),Ht!==yt){switch(yt){case Ol:i.depthFunc(i.NEVER);break;case Fl:i.depthFunc(i.ALWAYS);break;case Bl:i.depthFunc(i.LESS);break;case Zr:i.depthFunc(i.LEQUAL);break;case zl:i.depthFunc(i.EQUAL);break;case kl:i.depthFunc(i.GEQUAL);break;case Hl:i.depthFunc(i.GREATER);break;case Gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ht=yt}},setLocked:function(yt){et=yt},setClear:function(yt){$t!==yt&&($t=yt,Ct&&(yt=1-yt),i.clearDepth(yt))},reset:function(){et=!1,kt=null,Ht=null,$t=null,Ct=!1}}}function s(){let et=!1,Ct=null,kt=null,Ht=null,$t=null,yt=null,Bt=null,Ut=null,Jt=null;return{setTest:function(Yt){et||(Yt?K(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(Yt){Ct!==Yt&&!et&&(i.stencilMask(Yt),Ct=Yt)},setFunc:function(Yt,Ft,te){(kt!==Yt||Ht!==Ft||$t!==te)&&(i.stencilFunc(Yt,Ft,te),kt=Yt,Ht=Ft,$t=te)},setOp:function(Yt,Ft,te){(yt!==Yt||Bt!==Ft||Ut!==te)&&(i.stencilOp(Yt,Ft,te),yt=Yt,Bt=Ft,Ut=te)},setLocked:function(Yt){et=Yt},setClear:function(Yt){Jt!==Yt&&(i.clearStencil(Yt),Jt=Yt)},reset:function(){et=!1,Ct=null,kt=null,Ht=null,$t=null,yt=null,Bt=null,Ut=null,Jt=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],y=null,m=!1,g=null,v=null,T=null,b=null,R=null,w=null,x=null,S=new re(0,0,0),H=0,_=!1,A=null,C=null,E=null,O=null,V=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,D=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(I)[1]),j=D>=1):I.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),j=D>=2);let z=null,$={},N=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),U=new nn().fromArray(N),q=new nn().fromArray(Q);function B(et,Ct,kt,Ht){let $t=new Uint8Array(4),yt=i.createTexture();i.bindTexture(et,yt),i.texParameteri(et,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(et,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<kt;Bt++)et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,Ht,0,i.RGBA,i.UNSIGNED_BYTE,$t):i.texImage2D(Ct+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$t);return yt}let J={};J[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),K(i.DEPTH_TEST),o.setFunc(Zr),tt(!1),it(Ru),K(i.CULL_FACE),P(pr);function K(et){u[et]!==!0&&(i.enable(et),u[et]=!0)}function ct(et){u[et]!==!1&&(i.disable(et),u[et]=!1)}function xt(et,Ct){return et===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Ct&&f[i.READ_FRAMEBUFFER]===Ct?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Ct),f[i.DRAW_FRAMEBUFFER]=Ct,f[i.READ_FRAMEBUFFER]=Ct,!0):f[et]===Ct?!1:(i.bindFramebuffer(et,Ct),f[et]=Ct,!0)}function ft(et){return et===i.FRAMEBUFFER&&(et=i.DRAW_FRAMEBUFFER),f[et]||null}function bt(et,Ct){let kt=p,Ht=!1;if(et){kt=d.get(Ct),kt===void 0&&(kt=[],d.set(Ct,kt));let $t=et.textures;if(kt.length!==$t.length||kt[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Bt=$t.length;yt<Bt;yt++)kt[yt]=i.COLOR_ATTACHMENT0+yt;kt.length=$t.length,Ht=!0}}else kt[0]!==i.BACK&&(kt[0]=i.BACK,Ht=!0);Ht&&i.drawBuffers(kt)}function ot(et){return y!==et?(i.useProgram(et),y=et,!0):!1}let X={[mr]:i.FUNC_ADD,[kd]:i.FUNC_SUBTRACT,[Hd]:i.FUNC_REVERSE_SUBTRACT};X[Gd]=i.MIN,X[Vd]=i.MAX;let W={[xc]:i.ZERO,[_c]:i.ONE,[Wd]:i.SRC_COLOR,[Iu]:i.SRC_ALPHA,[jd]:i.SRC_ALPHA_SATURATE,[Zd]:i.DST_COLOR,[qd]:i.DST_ALPHA,[Xd]:i.ONE_MINUS_SRC_COLOR,[Lu]:i.ONE_MINUS_SRC_ALPHA,[$d]:i.ONE_MINUS_DST_COLOR,[Yd]:i.ONE_MINUS_DST_ALPHA,[Jd]:i.CONSTANT_COLOR,[Kd]:i.ONE_MINUS_CONSTANT_COLOR,[yc]:i.CONSTANT_ALPHA,[vc]:i.ONE_MINUS_CONSTANT_ALPHA};function P(et,Ct,kt,Ht,$t,yt,Bt,Ut,Jt,Yt){if(et===pr){m===!0&&(ct(i.BLEND),m=!1);return}if(m===!1&&(K(i.BLEND),m=!0),et!==gc){if(et!==g||Yt!==_){if((v!==mr||R!==mr)&&(i.blendEquation(i.FUNC_ADD),v=mr,R=mr),Yt)switch(et){case xo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFunc(i.ONE,i.ONE);break;case Cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ve("WebGLState: Invalid blending: ",et);break}else switch(et){case xo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cu:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",et);break}T=null,b=null,w=null,x=null,S.set(0,0,0),H=0,g=et,_=Yt}return}$t=$t||Ct,yt=yt||kt,Bt=Bt||Ht,(Ct!==v||$t!==R)&&(i.blendEquationSeparate(X[Ct],X[$t]),v=Ct,R=$t),(kt!==T||Ht!==b||yt!==w||Bt!==x)&&(i.blendFuncSeparate(W[kt],W[Ht],W[yt],W[Bt]),T=kt,b=Ht,w=yt,x=Bt),(Ut.equals(S)===!1||Jt!==H)&&(i.blendColor(Ut.r,Ut.g,Ut.b,Jt),S.copy(Ut),H=Jt),g=et,_=!1}function Z(et,Ct){et.side===Ee?ct(i.CULL_FACE):K(i.CULL_FACE);let kt=et.side===kn;Ct&&(kt=!kt),tt(kt),et.blending===xo&&et.transparent===!1?P(pr):P(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),o.setFunc(et.depthFunc),o.setTest(et.depthTest),o.setMask(et.depthWrite),r.setMask(et.colorWrite);let Ht=et.stencilWrite;l.setTest(Ht),Ht&&(l.setMask(et.stencilWriteMask),l.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),l.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),pt(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(et){A!==et&&(et?i.frontFace(i.CW):i.frontFace(i.CCW),A=et)}function it(et){et!==Fd?(K(i.CULL_FACE),et!==C&&(et===Ru?i.cullFace(i.BACK):et===Bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),C=et}function st(et){et!==E&&(j&&i.lineWidth(et),E=et)}function pt(et,Ct,kt){et?(K(i.POLYGON_OFFSET_FILL),(O!==Ct||V!==kt)&&(O=Ct,V=kt,o.getReversed()&&(Ct=-Ct,kt=-kt),i.polygonOffset(Ct,kt))):ct(i.POLYGON_OFFSET_FILL)}function Lt(et){et?K(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function mt(et){et===void 0&&(et=i.TEXTURE0+k-1),z!==et&&(i.activeTexture(et),z=et)}function Y(et,Ct,kt){kt===void 0&&(z===null?kt=i.TEXTURE0+k-1:kt=z);let Ht=$[kt];Ht===void 0&&(Ht={type:void 0,texture:void 0},$[kt]=Ht),(Ht.type!==et||Ht.texture!==Ct)&&(z!==kt&&(i.activeTexture(kt),z=kt),i.bindTexture(et,Ct||J[et]),Ht.type=et,Ht.texture=Ct)}function jt(){let et=$[z];et!==void 0&&et.type!==void 0&&(i.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function Xt(){try{i.compressedTexImage2D(...arguments)}catch(et){ve("WebGLState:",et)}}function Kt(){try{i.compressedTexImage3D(...arguments)}catch(et){ve("WebGLState:",et)}}function Wt(){try{i.texSubImage2D(...arguments)}catch(et){ve("WebGLState:",et)}}function ht(){try{i.texSubImage3D(...arguments)}catch(et){ve("WebGLState:",et)}}function at(){try{i.compressedTexSubImage2D(...arguments)}catch(et){ve("WebGLState:",et)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(et){ve("WebGLState:",et)}}function L(){try{i.texStorage2D(...arguments)}catch(et){ve("WebGLState:",et)}}function M(){try{i.texStorage3D(...arguments)}catch(et){ve("WebGLState:",et)}}function rt(){try{i.texImage2D(...arguments)}catch(et){ve("WebGLState:",et)}}function Pt(){try{i.texImage3D(...arguments)}catch(et){ve("WebGLState:",et)}}function dt(et){return h[et]!==void 0?h[et]:i.getParameter(et)}function Dt(et,Ct){h[et]!==Ct&&(i.pixelStorei(et,Ct),h[et]=Ct)}function Nt(et){U.equals(et)===!1&&(i.scissor(et.x,et.y,et.z,et.w),U.copy(et))}function Mt(et){q.equals(et)===!1&&(i.viewport(et.x,et.y,et.z,et.w),q.copy(et))}function vt(et,Ct){let kt=c.get(Ct);kt===void 0&&(kt=new WeakMap,c.set(Ct,kt));let Ht=kt.get(et);Ht===void 0&&(Ht=i.getUniformBlockIndex(Ct,et.name),i.uniformBlockBinding(Ct,Ht,Ht),kt.set(et,Ht))}function qt(et,Ct,kt){let $t=c.get(Ct).get(et);a[$t]!==kt&&(i.bindBufferBase(i.UNIFORM_BUFFER,$t,kt),a[$t]=kt)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},z=null,$={},f={},a={},d=new WeakMap,p=[],y=null,m=!1,g=null,v=null,T=null,b=null,R=null,w=null,x=null,S=new re(0,0,0),H=0,_=!1,A=null,C=null,E=null,O=null,V=null,U.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:K,disable:ct,bindFramebuffer:xt,getBoundFramebuffer:ft,drawBuffers:bt,useProgram:ot,setBlending:P,setMaterial:Z,setFlipSided:tt,setCullFace:it,setLineWidth:st,setPolygonOffset:pt,setScissorTest:Lt,activeTexture:mt,bindTexture:Y,unbindTexture:jt,compressedTexImage2D:Xt,compressedTexImage3D:Kt,texImage2D:rt,texImage3D:Pt,pixelStorei:Dt,getParameter:dt,updateUBOMapping:vt,uniformBlockBinding:qt,texStorage2D:L,texStorage3D:M,texSubImage2D:Wt,texSubImage3D:ht,compressedTexSubImage2D:at,compressedTexSubImage3D:wt,scissor:Nt,viewport:Mt,reset:Gt}}function Kv(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,y=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,M){return m?new OffscreenCanvas(L,M):jr("canvas")}function v(L,M,rt){let Pt=1,dt=wt(L);if((dt.width>rt||dt.height>rt)&&(Pt=rt/Math.max(dt.width,dt.height)),Pt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Dt=Math.floor(Pt*dt.width),Nt=Math.floor(Pt*dt.height);f===void 0&&(f=g(Dt,Nt));let Mt=M?g(Dt,Nt):f;return Mt.width=Dt,Mt.height=Nt,Mt.getContext("2d").drawImage(L,0,0,Dt,Nt),be("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Dt+"x"+Nt+")."),Mt}else return"data"in L&&be("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),L;return L}function T(L){return L.type===si&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function b(L){i.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,M,rt,Pt,dt,Dt=!1){if(L!==null){if(i[L]!==void 0)return i[L];be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Nt;Pt&&(Nt=t.get("EXT_texture_norm16"),Nt||be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Mt=M;if(M===i.RED&&(rt===i.FLOAT&&(Mt=i.R32F),rt===i.HALF_FLOAT&&(Mt=i.R16F),rt===i.UNSIGNED_BYTE&&(Mt=i.R8),rt===i.UNSIGNED_SHORT&&Nt&&(Mt=Nt.R16_EXT),rt===i.SHORT&&Nt&&(Mt=Nt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Mt=i.R8UI),rt===i.UNSIGNED_SHORT&&(Mt=i.R16UI),rt===i.UNSIGNED_INT&&(Mt=i.R32UI),rt===i.BYTE&&(Mt=i.R8I),rt===i.SHORT&&(Mt=i.R16I),rt===i.INT&&(Mt=i.R32I)),M===i.RG&&(rt===i.FLOAT&&(Mt=i.RG32F),rt===i.HALF_FLOAT&&(Mt=i.RG16F),rt===i.UNSIGNED_BYTE&&(Mt=i.RG8),rt===i.UNSIGNED_SHORT&&Nt&&(Mt=Nt.RG16_EXT),rt===i.SHORT&&Nt&&(Mt=Nt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Mt=i.RG8UI),rt===i.UNSIGNED_SHORT&&(Mt=i.RG16UI),rt===i.UNSIGNED_INT&&(Mt=i.RG32UI),rt===i.BYTE&&(Mt=i.RG8I),rt===i.SHORT&&(Mt=i.RG16I),rt===i.INT&&(Mt=i.RG32I)),M===i.RGB_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Mt=i.RGB8UI),rt===i.UNSIGNED_SHORT&&(Mt=i.RGB16UI),rt===i.UNSIGNED_INT&&(Mt=i.RGB32UI),rt===i.BYTE&&(Mt=i.RGB8I),rt===i.SHORT&&(Mt=i.RGB16I),rt===i.INT&&(Mt=i.RGB32I)),M===i.RGBA_INTEGER&&(rt===i.UNSIGNED_BYTE&&(Mt=i.RGBA8UI),rt===i.UNSIGNED_SHORT&&(Mt=i.RGBA16UI),rt===i.UNSIGNED_INT&&(Mt=i.RGBA32UI),rt===i.BYTE&&(Mt=i.RGBA8I),rt===i.SHORT&&(Mt=i.RGBA16I),rt===i.INT&&(Mt=i.RGBA32I)),M===i.RGB&&(rt===i.UNSIGNED_SHORT&&Nt&&(Mt=Nt.RGB16_EXT),rt===i.SHORT&&Nt&&(Mt=Nt.RGB16_SNORM_EXT),rt===i.UNSIGNED_INT_5_9_9_9_REV&&(Mt=i.RGB9_E5),rt===i.UNSIGNED_INT_10F_11F_11F_REV&&(Mt=i.R11F_G11F_B10F)),M===i.RGBA){let vt=Dt?jo:ze.getTransfer(dt);rt===i.FLOAT&&(Mt=i.RGBA32F),rt===i.HALF_FLOAT&&(Mt=i.RGBA16F),rt===i.UNSIGNED_BYTE&&(Mt=vt===tn?i.SRGB8_ALPHA8:i.RGBA8),rt===i.UNSIGNED_SHORT&&Nt&&(Mt=Nt.RGBA16_EXT),rt===i.SHORT&&Nt&&(Mt=Nt.RGBA16_SNORM_EXT),rt===i.UNSIGNED_SHORT_4_4_4_4&&(Mt=i.RGBA4),rt===i.UNSIGNED_SHORT_5_5_5_1&&(Mt=i.RGB5_A1)}return(Mt===i.R16F||Mt===i.R32F||Mt===i.RG16F||Mt===i.RG32F||Mt===i.RGBA16F||Mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Mt}function x(L,M){let rt;return L?M===null||M===ki||M===xr?rt=i.DEPTH24_STENCIL8:M===si?rt=i.DEPTH32F_STENCIL8:M===_o&&(rt=i.DEPTH24_STENCIL8,be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ki||M===xr?rt=i.DEPTH_COMPONENT24:M===si?rt=i.DEPTH_COMPONENT32F:M===_o&&(rt=i.DEPTH_COMPONENT16),rt}function S(L,M){return T(L)===!0||L.isFramebufferTexture&&L.minFilter!==pn&&L.minFilter!==mn?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function H(L){let M=new WeakRef(L);n.get(L).__ref=M,p.add(M),y.register(L,M,M)}function _(L){let M=n.get(L).__ref;M!==void 0&&(p.delete(M),y.unregister(M))}function A(L){E(L.target)}function C(L){O(L.target)}function E(L){L.removeEventListener("dispose",A),_(L),k(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function O(L){L.removeEventListener("dispose",C),_(L),D(L)}function V(){for(let L of p){let M=L.deref();M!==void 0&&(M.isRenderTarget===!0?O(M):E(M))}p.clear(),h.clear()}function k(L){let M=n.get(L);if(M.__webglInit===void 0)return;let rt=L.source,Pt=d.get(rt);if(Pt){let dt=Pt[M.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&j(L),Object.keys(Pt).length===0&&d.delete(rt)}n.remove(L)}function j(L){let M=n.get(L);i.deleteTexture(M.__webglTexture);let rt=L.source,Pt=d.get(rt);delete Pt[M.__cacheKey],o.memory.textures--}function D(L){let M=n.get(L);M.__depthDisposeCallback&&M.__depthDisposeCallback();let rt=L.depthTexture;if(rt&&rt.renderTarget===L&&E(rt),L.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(M.__webglFramebuffer[dt]))for(let Dt=0;Dt<M.__webglFramebuffer[dt].length;Dt++)i.deleteFramebuffer(M.__webglFramebuffer[dt][Dt]);else i.deleteFramebuffer(M.__webglFramebuffer[dt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[dt])}else{if(Array.isArray(M.__webglFramebuffer))for(let dt=0;dt<M.__webglFramebuffer.length;dt++)i.deleteFramebuffer(M.__webglFramebuffer[dt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let dt=0;dt<M.__webglColorRenderbuffer.length;dt++)M.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[dt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Pt=L.textures;for(let dt=0,Dt=Pt.length;dt<Dt;dt++){let Nt=n.get(Pt[dt]);Nt.__webglTexture&&(i.deleteTexture(Nt.__webglTexture),o.memory.textures--),n.remove(Pt[dt])}n.remove(L)}let I=0;function z(){I=0}function $(){return I}function N(L){I=L}function Q(){let L=I;return L>=s.maxTextures&&be("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,L}function U(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.mipmapsAutoUpdate),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function q(L,M){let rt=n.get(L);if(L.isVideoTexture&&ht(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&rt.__version!==L.version){let Pt=L.image;if(Pt===null)be("WebGLRenderer: Texture marked for update but no image data found.");else if(Pt.complete===!1)be("WebGLRenderer: Texture marked for update but image is incomplete");else{P(rt,L,M);return}}else L.isExternalTexture&&(rt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture,i.TEXTURE0+M)}function B(L,M){let rt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&rt.__version!==L.version){P(rt,L,M);return}else L.isExternalTexture&&(rt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,rt.__webglTexture,i.TEXTURE0+M)}function J(L,M){let rt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&rt.__version!==L.version){P(rt,L,M);return}e.bindTexture(i.TEXTURE_3D,rt.__webglTexture,i.TEXTURE0+M)}function K(L,M){let rt=n.get(L);if(L.version>0&&rt.__version!==L.version){Z(rt,L,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture,i.TEXTURE0+M)}let ct={[An]:i.REPEAT,[ji]:i.CLAMP_TO_EDGE,[Vl]:i.MIRRORED_REPEAT},xt={[pn]:i.NEAREST,[bc]:i.NEAREST_MIPMAP_NEAREST,[Gu]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[ep]:i.LINEAR_MIPMAP_NEAREST,[gr]:i.LINEAR_MIPMAP_LINEAR},ft={[rp]:i.NEVER,[Ju]:i.ALWAYS,[op]:i.LESS,[$u]:i.LEQUAL,[ap]:i.EQUAL,[ju]:i.GEQUAL,[lp]:i.GREATER,[cp]:i.NOTEQUAL};function bt(L,M){let rt=M.magFilter,Pt=M.minFilter;if(M.type===si&&M.format!==Qi&&M.format!==is&&t.has("OES_texture_float_linear")===!1&&((rt!==pn||Pt!==pn&&Pt!==bc)&&Ji("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),rt=pn,Pt=Pt!==pn&&Pt!==mn&&M.mipmaps.length>0?bc:pn),i.texParameteri(L,i.TEXTURE_WRAP_S,ct[M.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ct[M.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ct[M.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,xt[rt]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,xt[Pt]),M.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ft[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===pn||M.minFilter!==Gu&&M.minFilter!==gr||M.type===si&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ot(L,M){let rt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",A),H(M));let Pt=M.source,dt=d.get(Pt);dt===void 0&&(dt={},d.set(Pt,dt));let Dt=U(M);if(Dt!==L.__cacheKey){dt[Dt]===void 0&&(dt[Dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,rt=!0),dt[Dt].usedTimes++;let Nt=dt[L.__cacheKey];Nt!==void 0&&(dt[L.__cacheKey].usedTimes--,Nt.usedTimes===0&&j(M)),L.__cacheKey=Dt,L.__webglTexture=dt[Dt].texture}return rt}function X(L,M,rt){return Math.floor(Math.floor(L/rt)/M)}function W(L,M,rt,Pt){let Dt=L.updateRanges;if(Dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,rt,Pt,M.data);else{Dt.sort((Gt,et)=>Gt.start-et.start);let Nt=0;for(let Gt=1;Gt<Dt.length;Gt++){let et=Dt[Nt],Ct=Dt[Gt],kt=et.start+et.count,Ht=X(Ct.start,M.width,4),$t=X(et.start,M.width,4);Ct.start<=kt+1&&Ht===$t&&X(Ct.start+Ct.count-1,M.width,4)===Ht?et.count=Math.max(et.count,Ct.start+Ct.count-et.start):(++Nt,Dt[Nt]=Ct)}Dt.length=Nt+1;let Mt=e.getParameter(i.UNPACK_ROW_LENGTH),vt=e.getParameter(i.UNPACK_SKIP_PIXELS),qt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Gt=0,et=Dt.length;Gt<et;Gt++){let Ct=Dt[Gt],kt=Math.floor(Ct.start/4),Ht=Math.ceil(Ct.count/4),$t=kt%M.width,yt=Math.floor(kt/M.width),Bt=Ht,Ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,$t),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,$t,yt,Bt,Ut,rt,Pt,M.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt)}}function P(L,M,rt){let Pt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Pt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Pt=i.TEXTURE_3D);let dt=ot(L,M),Dt=M.source;e.bindTexture(Pt,L.__webglTexture,i.TEXTURE0+rt);let Nt=n.get(Dt);if(Dt.version!==Nt.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+rt),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Ut=ze.getPrimaries(ze.workingColorSpace),Jt=M.colorSpace===Es?null:ze.getPrimaries(M.colorSpace),Yt=M.colorSpace===Es||Ut===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let vt=v(M.image,!1,s.maxTextureSize);vt=at(M,vt);let qt=r.convert(M.format,M.colorSpace),Gt=r.convert(M.type),et=w(M.internalFormat,qt,Gt,M.normalized,M.colorSpace,M.isVideoTexture);bt(Pt,M);let Ct,kt=M.mipmaps,Ht=M.isVideoTexture!==!0,$t=Nt.__version===void 0||dt===!0,yt=Dt.dataReady,Bt=S(M,vt);if(M.isDepthTexture)et=x(M.format===is,M.type),$t&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,et,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,et,vt.width,vt.height,0,qt,Gt,null));else if(M.isDataTexture)if(kt.length>0){Ht&&$t&&e.texStorage2D(i.TEXTURE_2D,Bt,et,kt[0].width,kt[0].height);for(let Ut=0,Jt=kt.length;Ut<Jt;Ut++)Ct=kt[Ut],Ht?yt&&e.texSubImage2D(i.TEXTURE_2D,Ut,0,0,Ct.width,Ct.height,qt,Gt,Ct.data):e.texImage2D(i.TEXTURE_2D,Ut,et,Ct.width,Ct.height,0,qt,Gt,Ct.data);M.generateMipmaps=!1}else Ht?($t&&e.texStorage2D(i.TEXTURE_2D,Bt,et,vt.width,vt.height),yt&&W(M,vt,qt,Gt)):e.texImage2D(i.TEXTURE_2D,0,et,vt.width,vt.height,0,qt,Gt,vt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ht&&$t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,et,kt[0].width,kt[0].height,vt.depth);for(let Ut=0,Jt=kt.length;Ut<Jt;Ut++)if(Ct=kt[Ut],M.format!==Gi)if(qt!==null)if(Ht){if(yt)if(M.layerUpdates.size>0){let Yt=lf(Ct.width,Ct.height,M.format,M.type);for(let Ft of M.layerUpdates){let te=Ct.data.subarray(Ft*Yt/Ct.data.BYTES_PER_ELEMENT,(Ft+1)*Yt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ut,0,0,Ft,Ct.width,Ct.height,1,qt,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ut,0,0,0,Ct.width,Ct.height,vt.depth,qt,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ut,et,Ct.width,Ct.height,vt.depth,0,Ct.data,0,0);else be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ut,0,0,0,Ct.width,Ct.height,vt.depth,qt,Gt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ut,et,Ct.width,Ct.height,vt.depth,0,qt,Gt,Ct.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Ht&&$t&&e.texStorage2D(i.TEXTURE_2D,Bt,et,kt[0].width,kt[0].height);for(let Ut=0,Jt=kt.length;Ut<Jt;Ut++)Ct=kt[Ut],M.format!==Gi?qt!==null?Ht?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ut,0,0,Ct.width,Ct.height,qt,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Ut,et,Ct.width,Ct.height,0,Ct.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?yt&&e.texSubImage2D(i.TEXTURE_2D,Ut,0,0,Ct.width,Ct.height,qt,Gt,Ct.data):e.texImage2D(i.TEXTURE_2D,Ut,et,Ct.width,Ct.height,0,qt,Gt,Ct.data)}else if(M.isDataArrayTexture)if(Ht){if($t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,et,vt.width,vt.height,vt.depth),yt)if(M.layerUpdates.size>0){let Ut=lf(vt.width,vt.height,M.format,M.type);for(let Jt of M.layerUpdates){let Yt=vt.data.subarray(Jt*Ut/vt.data.BYTES_PER_ELEMENT,(Jt+1)*Ut/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,vt.width,vt.height,1,qt,Gt,Yt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,qt,Gt,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,vt.width,vt.height,vt.depth,0,qt,Gt,vt.data);else if(M.isData3DTexture)Ht?($t&&e.texStorage3D(i.TEXTURE_3D,Bt,et,vt.width,vt.height,vt.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,qt,Gt,vt.data)):e.texImage3D(i.TEXTURE_3D,0,et,vt.width,vt.height,vt.depth,0,qt,Gt,vt.data);else if(M.isFramebufferTexture){if($t)if(Ht)e.texStorage2D(i.TEXTURE_2D,Bt,et,vt.width,vt.height);else{let Ut=vt.width,Jt=vt.height;for(let Yt=0;Yt<Bt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,et,Ut,Jt,0,qt,Gt,null),Ut>>=1,Jt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ut=i.canvas;if(Ut.getAttribute("content")!=="drawable"&&Ut.setAttribute("content","drawable"),vt.hasAttribute("drawable")||vt.setAttribute("drawable",""),vt.parentNode!==Ut){Ut.appendChild(vt),h.add(M),Ut.onpaint=te=>{let Ge=te.changedElements;for(let an of h)Ge.includes(an.image)&&(an.needsUpdate=!0)},Ut.requestPaint();return}let Jt;try{Jt=Ut.getElementImageDefaultSize(vt)}catch(te){if(te.name!=="InvalidStateError")throw te;Ut.requestPaint();return}let Yt=Math.ceil(Jt.width),Ft=Math.ceil(Jt.height);if(Yt===0||Ft===0)return;($t||L.__width!==Yt||L.__height!==Ft)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Yt,Ft,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Yt,L.__height=Ft),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,vt,{width:Yt,height:Ft}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(kt.length>0){if(Ht&&$t){let Ut=wt(kt[0]);e.texStorage2D(i.TEXTURE_2D,Bt,et,Ut.width,Ut.height)}for(let Ut=0,Jt=kt.length;Ut<Jt;Ut++)Ct=kt[Ut],Ht?yt&&e.texSubImage2D(i.TEXTURE_2D,Ut,0,0,qt,Gt,Ct):e.texImage2D(i.TEXTURE_2D,Ut,et,qt,Gt,Ct);M.generateMipmaps=!1}else if(Ht){if($t){let Ut=wt(vt);e.texStorage2D(i.TEXTURE_2D,Bt,et,Ut.width,Ut.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,qt,Gt,vt)}else e.texImage2D(i.TEXTURE_2D,0,et,qt,Gt,vt);T(M)&&M.mipmapsAutoUpdate===!0&&b(Pt),Nt.__version=Dt.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function Z(L,M,rt){if(M.image.length!==6)return;let Pt=ot(L,M),dt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+rt);let Dt=n.get(dt);if(dt.version!==Dt.__version||Pt===!0){e.activeTexture(i.TEXTURE0+rt);let Nt=ze.getPrimaries(ze.workingColorSpace),Mt=M.colorSpace===Es?null:ze.getPrimaries(M.colorSpace),vt=M.colorSpace===Es||Nt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let qt=M.isCompressedTexture||M.image[0].isCompressedTexture,Gt=M.image[0]&&M.image[0].isDataTexture,et=[];for(let Ft=0;Ft<6;Ft++)!qt&&!Gt?et[Ft]=v(M.image[Ft],!0,s.maxCubemapSize):et[Ft]=Gt?M.image[Ft].image:M.image[Ft],et[Ft]=at(M,et[Ft]);let Ct=et[0],kt=r.convert(M.format,M.colorSpace),Ht=r.convert(M.type),$t=w(M.internalFormat,kt,Ht,M.normalized,M.colorSpace),yt=M.isVideoTexture!==!0,Bt=Dt.__version===void 0||Pt===!0,Ut=dt.dataReady,Jt=S(M,Ct);bt(i.TEXTURE_CUBE_MAP,M);let Yt;if(M.isDepthTexture){if($t=x(M.format===is,M.type),Bt)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,$t,Ct.width,Ct.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,$t,Ct.width,Ct.height,0,kt,Ht,null)}else if(qt){yt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,$t,Ct.width,Ct.height);for(let Ft=0;Ft<6;Ft++){Yt=et[Ft].mipmaps;for(let te=0;te<Yt.length;te++){let Ge=Yt[te];M.format!==Gi?kt!==null?yt?Ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,te,0,0,Ge.width,Ge.height,kt,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,te,$t,Ge.width,Ge.height,0,Ge.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,te,0,0,Ge.width,Ge.height,kt,Ht,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,te,$t,Ge.width,Ge.height,0,kt,Ht,Ge.data)}}}else{if(Yt=M.mipmaps,yt&&Bt){Yt.length>0&&Jt++;let Ft=wt(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,$t,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(Gt){yt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,et[Ft].width,et[Ft].height,kt,Ht,et[Ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,$t,et[Ft].width,et[Ft].height,0,kt,Ht,et[Ft].data);for(let te=0;te<Yt.length;te++){let an=Yt[te].image[Ft].image;yt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,te+1,0,0,an.width,an.height,kt,Ht,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,te+1,$t,an.width,an.height,0,kt,Ht,an.data)}}else{yt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,kt,Ht,et[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,$t,kt,Ht,et[Ft]);for(let te=0;te<Yt.length;te++){let Ge=Yt[te];yt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,te+1,0,0,kt,Ht,Ge.image[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,te+1,$t,kt,Ht,Ge.image[Ft])}}}T(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Dt.__version=dt.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function tt(L,M,rt,Pt,dt,Dt){let Nt=r.convert(rt.format,rt.colorSpace),Mt=r.convert(rt.type),vt=w(rt.internalFormat,Nt,Mt,rt.normalized,rt.colorSpace),qt=n.get(M),Gt=n.get(rt);if(Gt.__renderTarget=M,!qt.__hasExternalTextures){let et=Math.max(1,M.width>>Dt),Ct=Math.max(1,M.height>>Dt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,Dt,vt,et,Ct,M.depth,0,Nt,Mt,null):e.texImage2D(dt,Dt,vt,et,Ct,0,Nt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Wt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,dt,Gt.__webglTexture,0,Kt(M)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Pt,dt,Gt.__webglTexture,Dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(L,M,rt){if(i.bindRenderbuffer(i.RENDERBUFFER,L),M.depthBuffer){let Pt=M.depthTexture,dt=Pt&&Pt.isDepthTexture?Pt.type:null,Dt=x(M.stencilBuffer,dt),Nt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Wt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(M),Dt,M.width,M.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(M),Dt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,L)}else{let Pt=M.textures;for(let dt=0;dt<Pt.length;dt++){let Dt=Pt[dt],Nt=r.convert(Dt.format,Dt.colorSpace),Mt=r.convert(Dt.type),vt=w(Dt.internalFormat,Nt,Mt,Dt.normalized,Dt.colorSpace);Wt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(M),vt,M.width,M.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(M),vt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,vt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(L,M,rt){let Pt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(M.depthTexture);dt.__renderTarget=M;let Dt=Pt?M.depthTexture.image[0]:M.depthTexture.image;(!dt.__webglTexture||Dt.width!==M.width||Dt.height!==M.height)&&(Dt.width=M.width,Dt.height=M.height,M.depthTexture.needsUpdate=!0),Pt?K(M.depthTexture,0):q(M.depthTexture,0);let Nt=dt.__webglTexture,Mt=Kt(M),vt=Pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+rt:i.TEXTURE_2D,qt=M.depthTexture.format===is?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Qi)Wt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,qt,vt,Nt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,qt,vt,Nt,0);else if(M.depthTexture.format===is)Wt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,qt,vt,Nt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,qt,vt,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(L){let M=n.get(L),rt=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let Pt=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Pt){let dt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Pt.removeEventListener("dispose",dt)};Pt.addEventListener("dispose",dt),M.__depthDisposeCallback=dt}M.__boundDepthTexture=Pt}if(L.depthTexture&&!M.__autoAllocateDepthBuffer)if(rt)for(let Pt=0;Pt<6;Pt++)st(M.__webglFramebuffer[Pt],L,Pt);else L.texture.mipmaps.length>0?st(M.__webglFramebuffer[0],L,0):st(M.__webglFramebuffer,L,0);else if(rt){M.__webglDepthbuffer=[];for(let Pt=0;Pt<6;Pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Pt]),M.__webglDepthbuffer[Pt]===void 0)M.__webglDepthbuffer[Pt]=i.createRenderbuffer(),it(M.__webglDepthbuffer[Pt],L,!1);else{let dt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=M.__webglDepthbuffer[Pt];i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Dt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),it(M.__webglDepthbuffer,L,!1);else{let dt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(L,M,rt){let Pt=n.get(L);M!==void 0&&tt(Pt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),rt!==void 0&&pt(L)}function mt(L){let M=L.texture,rt=n.get(L),Pt=n.get(M);L.addEventListener("dispose",C),H(L);let dt=L.textures,Dt=L.isWebGLCubeRenderTarget===!0,Nt=dt.length>1;if(Nt||(Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture()),Pt.__version=M.version,o.memory.textures++),Dt){rt.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(M.mipmaps.length>0){rt.__webglFramebuffer[Mt]=[];for(let vt=0;vt<M.mipmaps.length;vt++)rt.__webglFramebuffer[Mt][vt]=i.createFramebuffer()}else rt.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(M.mipmaps.length>0){rt.__webglFramebuffer=[];for(let Mt=0;Mt<M.mipmaps.length;Mt++)rt.__webglFramebuffer[Mt]=i.createFramebuffer()}else rt.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let Mt=0,vt=dt.length;Mt<vt;Mt++){let qt=n.get(dt[Mt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Wt(L)===!1){rt.__webglMultisampledFramebuffer=i.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let Mt=0;Mt<dt.length;Mt++){let vt=dt[Mt];rt.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,rt.__webglColorRenderbuffer[Mt]);let qt=r.convert(vt.format,vt.colorSpace),Gt=r.convert(vt.type),et=w(vt.internalFormat,qt,Gt,vt.normalized,vt.colorSpace,L.isXRRenderTarget===!0),Ct=Kt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,et,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,rt.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(rt.__webglDepthRenderbuffer=i.createRenderbuffer(),it(rt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Dt){e.bindTexture(i.TEXTURE_CUBE_MAP,Pt.__webglTexture),bt(i.TEXTURE_CUBE_MAP,M);for(let Mt=0;Mt<6;Mt++)if(M.mipmaps.length>0)for(let vt=0;vt<M.mipmaps.length;vt++)tt(rt.__webglFramebuffer[Mt][vt],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,vt);else tt(rt.__webglFramebuffer[Mt],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);T(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Nt){for(let Mt=0,vt=dt.length;Mt<vt;Mt++){let qt=dt[Mt],Gt=n.get(qt),et=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(et=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,Gt.__webglTexture),bt(et,qt),tt(rt.__webglFramebuffer,L,qt,i.COLOR_ATTACHMENT0+Mt,et,0),T(qt)&&b(et)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Mt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,Pt.__webglTexture),bt(Mt,M),M.mipmaps.length>0)for(let vt=0;vt<M.mipmaps.length;vt++)tt(rt.__webglFramebuffer[vt],L,M,i.COLOR_ATTACHMENT0,Mt,vt);else tt(rt.__webglFramebuffer,L,M,i.COLOR_ATTACHMENT0,Mt,0);T(M)?b(Mt):M.mipmaps.length>0&&i.texParameteri(Mt,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&pt(L)}function Y(L){let M=L.textures;for(let rt=0,Pt=M.length;rt<Pt;rt++){let dt=M[rt];if(T(dt)&&dt.mipmapsAutoUpdate===!0){let Dt=R(L),Nt=n.get(dt).__webglTexture;e.bindTexture(Dt,Nt),b(Dt),e.unbindTexture()}}}let jt=[];function Xt(L){if(L.samples>0){if(Wt(L)===!1){let M=L.textures,rt=L.width,Pt=L.height,dt=i.COLOR_BUFFER_BIT,Dt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(L),Mt=M.length>1;if(Mt)for(let qt=0;qt<M.length;qt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let qt=0;qt<M.length;qt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[qt]);let Gt=n.get(M[qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,rt,Pt,0,0,rt,Pt,dt,i.NEAREST),a===!0&&(jt.length=0,jt.push(i.COLOR_ATTACHMENT0+qt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&jt.push(Dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,jt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let qt=0;qt<M.length;qt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[qt]);let Gt=n.get(M[qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&a){let M=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Kt(L){return Math.min(s.maxSamples,L.samples)}function Wt(L){let M=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ht(L){let M=o.render.frame;u.get(L)!==M&&(u.set(L,M),L.update())}function at(L,M){let rt=L.colorSpace,Pt=L.format,dt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||rt!==$o&&rt!==Es&&(ze.getTransfer(rt)===tn?(Pt!==Gi||dt!==ui)&&be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",rt)),M}function wt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=z,this.getTextureUnits=$,this.setTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=B,this.setTexture3D=J,this.setTextureCube=K,this.rebindTextures=Lt,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Wt,this.dispose=V}function Qv(i,t){function e(n,s=Es){let r,o=ze.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===Mc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vu)return i.BYTE;if(n===Wu)return i.SHORT;if(n===_o)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===Yu)return i.ALPHA;if(n===Zu)return i.RGB;if(n===Gi)return i.RGBA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===Ec)return i.RED;if(n===Tc)return i.RED_INTEGER;if(n===qs)return i.RG;if(n===Ac)return i.RG_INTEGER;if(n===Rc)return i.RGBA_INTEGER;if(n===Ea||n===Ta||n===Aa||n===Ra)if(o===tn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Nc||n===Uc||n===Oc||n===Fc||n===Ca||n===Bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Nc)return o===tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oc)return r.COMPRESSED_R11_EAC;if(n===Fc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ca)return r.COMPRESSED_RG11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zc||n===kc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===$c||n===jc||n===Jc||n===Kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$c)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qc||n===th||n===eh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qc)return o===tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nh||n===ih||n===Pa||n===sh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===nh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var tb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eb=`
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

}`,_f=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new sa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hi({vertexShader:tb,fragmentShader:eb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yf=class extends Ui{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,u=null,h=null,f=null,d=null,p=null,y=typeof XRWebGLBinding<"u",m=new _f,g={},v=e.getContextAttributes(),T=null,b=null,R=[],w=[],x=new Ot,S=null,H=null,_=new qn;_.viewport=new nn;let A=new qn;A.viewport=new nn;let C=[_,A],E=new mc,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let q=R[U];return q===void 0&&(q=new eo,R[U]=q),q.getTargetRaySpace()},this.getControllerGrip=function(U){let q=R[U];return q===void 0&&(q=new eo,R[U]=q),q.getGripSpace()},this.getHand=function(U){let q=R[U];return q===void 0&&(q=new eo,R[U]=q),q.getHandSpace()};function k(U){let q=w.indexOf(U.inputSource);if(q===-1)return;let B=R[q];B!==void 0&&(B.update(U.inputSource,U.frame,c||o),B.dispatchEvent({type:U.type,data:U.inputSource}))}function j(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",D);for(let U=0;U<R.length;U++){let q=w[U];q!==null&&(w[U]=null,R[U].disconnect(q))}O=null,V=null,m.reset();for(let U in g)delete g[U];if(t.setRenderTarget(T),d=null,f=null,h=null,s=null,b=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),H!==null){let U=H.camera;U.fov=H.fov,U.zoom=H.zoom,U.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){l=U,n.isPresenting===!0&&be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",j),s.addEventListener("inputsourceschange",D),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,J=null,K=null;v.depth&&(K=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,B=v.stencil?is:Qi,J=v.stencil?xr:ki);let ct={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ct),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new bi(f.textureWidth,f.textureHeight,{format:Gi,type:ui,depthTexture:new ys(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let B={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,B),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new bi(d.framebufferWidth,d.framebufferHeight,{format:Gi,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(U){for(let q=0;q<U.removed.length;q++){let B=U.removed[q],J=w.indexOf(B);J>=0&&(w[J]=null,R[J].disconnect(B))}for(let q=0;q<U.added.length;q++){let B=U.added[q],J=w.indexOf(B);if(J===-1){for(let ct=0;ct<R.length;ct++)if(ct>=w.length){w.push(B),J=ct;break}else if(w[ct]===null){w[ct]=B,J=ct;break}if(J===-1)break}let K=R[J];K&&K.connect(B)}}function I(U,q){q===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(q.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let q=U.near,B=U.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(B=m.depthFar)),E.near=A.near=_.near=q,E.far=A.far=_.far=B,(O!==E.near||V!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),O=E.near,V=E.far),E.layers.mask=U.layers.mask|6,_.layers.mask=E.layers.mask&-5,A.layers.mask=E.layers.mask&-3;let J=U.parent,K=E.cameras;I(E,J);for(let ct=0;ct<K.length;ct++)I(K[ct],J);E.projectionMatrix.copy(_.projectionMatrix),E.projectionMatrixInverse.copy(_.projectionMatrixInverse),H===null&&U.isPerspectiveCamera&&(H={camera:U,fov:U.fov,zoom:U.zoom}),z(U,E,J)};function z(U,q,B){B===null?U.matrix.copy(q.matrixWorld):(U.matrix.copy(B.matrixWorld),U.matrix.invert(),U.matrix.multiply(q.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(q.projectionMatrix),U.projectionMatrixInverse.copy(q.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Kr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return a},this.setFoveation=function(U){a=U,f!==null&&(f.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(U){return g[U]};let $=null;function N(U,q){if(u=q.getViewerPose(c||o),p=q,u!==null){let B=u.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let J=!1;B.length!==E.cameras.length&&(E.cameras.length=0,J=!0);for(let ft=0;ft<B.length;ft++){let bt=B[ft],ot=null;if(d!==null)ot=d.getViewport(bt);else{let W=h.getViewSubImage(f,bt);ot=W.viewport,ft===0&&(t.setRenderTargetTextures(b,W.colorTexture,W.depthStencilTexture),t.setRenderTarget(b))}let X=C[ft];X===void 0&&(X=new qn,X.layers.enable(ft),X.viewport=new nn,C[ft]=X),X.matrix.fromArray(bt.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(bt.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(ot.x,ot.y,ot.width,ot.height),ft===0&&(E.matrix.copy(X.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),J===!0&&E.cameras.push(X)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let ft=h.getDepthInformation(B[0]);ft&&ft.isValid&&ft.texture&&m.init(ft,s.renderState)}if(K&&K.includes("camera-access")&&y){t.state.unbindTexture(),h=n.getBinding();for(let ft=0;ft<B.length;ft++){let bt=B[ft].camera;if(bt){let ot=g[bt];ot||(ot=new sa,g[bt]=ot);let X=h.getCameraImage(bt);ot.sourceTexture=X}}}}for(let B=0;B<R.length;B++){let J=w[B],K=R[B];J!==null&&K!==void 0&&K.update(J,q,c||o)}$&&$(U,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),p=null}let Q=new Wp;Q.setAnimationLoop(N),this.setAnimationLoop=function(U){$=U},this.dispose=function(){}}},nb=new De,tm=new Te;tm.set(-1,0,0,0,1,0,0,0,1);function ib(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,rf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,T,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?a(m,g,v,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===kn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===kn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),T=v.envMap,b=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(nb.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(tm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function a(m,g,v,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===kn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sb(i,t,e,n){let s={},r={};function o(v,T){let b=T.program;n.uniformBlockBinding(v,b,s[v.id])}function l(v,T){let b=s[v.id];b===void 0&&(p(v),b=a(v),s[v.id]=b,v.addEventListener("dispose",m));let R=T.program;n.updateUBOMapping(v,R);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function a(v){let T=i.createBuffer(),b=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,R),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],b=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,x=b.length;w<x;w++){let S=b[w];if(Array.isArray(S))for(let H=0,_=S.length;H<_;H++)u(S[H],w,H,R);else u(S,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,T,b,R){if(f(v,T,b,R)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let H=0;H<x.length;H++){let _=x[H],A=y(_,!0);h(_,v.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function h(v,T,b){typeof v=="number"||typeof v=="boolean"?T[b]=v:v.isMatrix3?(T[b]=v.elements[0],T[b+1]=v.elements[1],T[b+2]=v.elements[2],T[b+3]=0,T[b+4]=v.elements[3],T[b+5]=v.elements[4],T[b+6]=v.elements[5],T[b+7]=0,T[b+8]=v.elements[6],T[b+9]=v.elements[7],T[b+10]=v.elements[8],T[b+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-b),b):v.toArray(T,b)}function f(v,T,b,R){let w=v.value,x=T+"_"+b;if(Array.isArray(w)){R[x]===void 0&&(R[x]=[]);let S=R[x],H=!1;for(let _=0;_<w.length;_++)d(w[_],S,_)===!0&&(H=!0);return H}return d(w,R,x)}function d(v,T,b){if(T[b]===void 0)return typeof v=="number"||typeof v=="boolean"?T[b]=v:ArrayBuffer.isView(v)?T[b]=v.slice():T[b]=v.clone(),!0;{let R=T[b];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return T[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function p(v){let T=v.uniforms,b=0,R=16;for(let x=0,S=T.length;x<S;x++){let H=Array.isArray(T[x])?T[x]:[T[x]];for(let _=0,A=H.length;_<A;_++){let C=H[_],E=Array.isArray(C.value)?C.value:[C.value],O=Array.isArray(T[x])||Array.isArray(C.value),V=b;for(let j=0,D=E.length;j<D;j++){let I=E[j],z=y(I,O),$=b%R,N=$%z.boundary,Q=$+N;b+=N,Q!==0&&R-Q<z.storage&&(b+=R-Q),j===0&&(V=b),b+=z.storage}let k=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new k((b-V)/Float32Array.BYTES_PER_ELEMENT),C.__offset=V}}let w=b%R;return w>0&&(b+=R-w),v.__size=b,v.__cache={},this}function y(v,T){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):be("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let T=v.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:l,dispose:g}}var rb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ss=null;function ob(){return ss===null&&(ss=new ii(rb,16,16,qs,Hi),ss.name="DFG_LUT",ss.minFilter=mn,ss.magFilter=mn,ss.wrapS=ji,ss.wrapT=ji,ss.generateMipmaps=!1,ss.needsUpdate=!0),ss}var fh=class{constructor(t={}){let{canvas:e=hp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ui}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=d,m=new Set([Rc,Ac,Tc]),g=new Set([ui,ki,_o,xr,Mc,wc]),v=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,x=[],S=[],H=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1,C=null,E=null,O=null,V=null;this._outputColorSpace=ge;let k=0,j=0,D=null,I=-1,z=null,$=new nn,N=new nn,Q=null,U=new re(0),q=0,B=e.width,J=e.height,K=1,ct=null,xt=null,ft=new nn(0,0,B,J),bt=new nn(0,0,B,J),ot=!1,X=new Os,W=new Zl,P=!1,Z=!1,tt=new De,it=new nt,st=new nn,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function mt(){return D===null?K:1}let Y=n;function jt(F,ut){return e.getContext(F,ut)}let Xt,Kt,Wt,ht,at,wt,L,M,rt,Pt,dt,Dt,Nt,Mt,vt,qt,Gt,et,Ct,kt,Ht,$t,yt;try{let F={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),Y===null){let ut="webgl2";if(Y=jt(ut,F),Y===null)throw jt(ut)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(F){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),ve("WebGLRenderer: "+F.message),F}function Bt(){Xt=new x1(Y),Xt.init(),Ht=new Qv(Y,Xt),Kt=new o1(Y,Xt,t,Ht),Wt=new Jv(Y,Xt),Kt.reversedDepthBuffer&&f&&Wt.buffers.depth.setReversed(!0),E=Y.createFramebuffer(),O=Y.createFramebuffer(),V=Y.createFramebuffer(),ht=new v1(Y),at=new Fv,wt=new Kv(Y,Xt,Wt,at,Kt,Ht,ht),L=new g1(_),M=new yx(Y),$t=new s1(Y,M),rt=new _1(Y,M,ht,$t),Pt=new S1(Y,rt,M,$t,ht),et=new b1(Y,Kt,wt),vt=new a1(at),dt=new Ov(_,L,Xt,Kt,$t,vt),Dt=new ib(_,at),Nt=new zv,Mt=new Xv(Xt),Gt=new i1(_,L,Wt,Pt,p,a),qt=new jv(_,Pt,Kt),yt=new sb(Y,ht,Kt,Wt),Ct=new r1(Y,Xt,ht),kt=new y1(Y,Xt,ht),ht.programs=dt.programs,_.capabilities=Kt,_.extensions=Xt,_.properties=at,_.renderLists=Nt,_.shadowMap=qt,_.state=Wt,_.info=ht}y!==ui&&(H=new w1(y,e.width,e.height,l,s,r));let Ut=new yf(_,Y);this.xr=Ut,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let F=Xt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Xt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(F){F===void 0||F===K||(K=F,this.setSize(B,J,!1))},this.getSize=function(F){return F.set(B,J)},this.setSize=function(F,ut,Rt=!0){if(Ut.isPresenting){be("WebGLRenderer: Can't change size while VR device is presenting.");return}B=F,J=ut,e.width=Math.floor(F*K),e.height=Math.floor(ut*K),Rt===!0&&(e.style.width=F+"px",e.style.height=ut+"px"),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,F,ut)},this.getDrawingBufferSize=function(F){return F.set(B*K,J*K).floor()},this.setDrawingBufferSize=function(F,ut,Rt){B=F,J=ut,K=Rt,e.width=Math.floor(F*Rt),e.height=Math.floor(ut*Rt),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,F,ut)},this.setEffects=function(F){if(y===ui){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let ut=0;ut<F.length;ut++)if(F[ut].isOutputPass===!0){be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy($)},this.getViewport=function(F){return F.copy(ft)},this.setViewport=function(F,ut,Rt,At){F.isVector4?ft.set(F.x,F.y,F.z,F.w):ft.set(F,ut,Rt,At),Wt.viewport($.copy(ft).multiplyScalar(mt()).round())},this.getScissor=function(F){return F.copy(bt)},this.setScissor=function(F,ut,Rt,At){F.isVector4?bt.set(F.x,F.y,F.z,F.w):bt.set(F,ut,Rt,At),Wt.scissor(N.copy(bt).multiplyScalar(mt()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(F){Wt.setScissorTest(ot=F)},this.setOpaqueSort=function(F){ct=F},this.setTransparentSort=function(F){xt=F},this.getClearColor=function(F){return F.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(F=!0,ut=!0,Rt=!0){let At=0;if(F){let It=!1;if(D!==null){let ne=D.texture.format;It=m.has(ne)}if(It){let ne=D.texture.type,ae=g.has(ne),ee=Gt.getClearColor(),ie=Gt.getClearAlpha(),me=ee.r,xe=ee.g,Oe=ee.b;ae?(v[0]=me,v[1]=xe,v[2]=Oe,v[3]=ie,Y.clearBufferuiv(Y.COLOR,0,v)):(T[0]=me,T[1]=xe,T[2]=Oe,T[3]=ie,Y.clearBufferiv(Y.COLOR,0,T))}else At|=Y.COLOR_BUFFER_BIT}ut&&(At|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Rt&&(At|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),At!==0&&Y.clear(At)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),C=F},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),H!==null&&H.dispose(),Gt.dispose(),Nt.dispose(),Mt.dispose(),wt.dispose(),at.dispose(),L.dispose(),Pt.dispose(),rt.dispose(),$t.dispose(),yt.dispose(),dt.dispose(),Ut.dispose(),Ut.removeEventListener("sessionstart",Eo),Ut.removeEventListener("sessionend",To),Yi.stop()};function Jt(F){F.preventDefault(),Jo("WebGLRenderer: Context Lost."),A=!0}function Yt(){Jo("WebGLRenderer: Context Restored."),A=!1;let F=ht.autoReset,ut=qt.enabled,Rt=qt.autoUpdate,At=qt.needsUpdate,It=qt.type;Bt(),ht.autoReset=F,qt.enabled=ut,qt.autoUpdate=Rt,qt.needsUpdate=At,qt.type=It}function Ft(F){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function te(F){let ut=F.target;ut.removeEventListener("dispose",te),Ge(ut)}function Ge(F){an(F),at.remove(F)}function an(F){let ut=at.get(F).programs;ut!==void 0&&(ut.forEach(function(Rt){dt.releaseProgram(Rt)}),(F.isShaderMaterial||F.isNodeMaterial)&&dt.releaseShaderCache(F))}this.renderBufferDirect=function(F,ut,Rt,At,It,ne){ut===null&&(ut=pt);let ae=It.isMesh&&It.matrixWorld.determinantAffine()<0,ee=Is(F,ut,Rt,At,It);Wt.setMaterial(At,ae);let ie=Rt.index,me=1;if(At.wireframe===!0){if(ie=rt.getWireframeAttribute(Rt),ie===void 0)return;me=2}let xe=Rt.drawRange,Oe=Rt.attributes.position,de=xe.start*me,Re=(xe.start+xe.count)*me;ne!==null&&(de=Math.max(de,ne.start*me),Re=Math.min(Re,(ne.start+ne.count)*me)),ie!==null?(de=Math.max(de,0),Re=Math.min(Re,ie.count)):Oe!=null&&(de=Math.max(de,0),Re=Math.min(Re,Oe.count));let rn=Re-de;if(rn<0||rn===1/0)return;$t.setup(It,At,ee,Rt,ie);let Ke,$e=Ct;if(ie!==null&&(Ke=M.get(ie),$e=kt,$e.setIndex(Ke)),It.isMesh)At.wireframe===!0?(Wt.setLineWidth(At.wireframeLinewidth*mt()),$e.setMode(Y.LINES)):$e.setMode(Y.TRIANGLES);else if(It.isLine){let Tn=At.linewidth;Tn===void 0&&(Tn=1),Wt.setLineWidth(Tn*mt()),It.isLineSegments?$e.setMode(Y.LINES):It.isLineLoop?$e.setMode(Y.LINE_LOOP):$e.setMode(Y.LINE_STRIP)}else It.isPoints?$e.setMode(Y.POINTS):It.isSprite&&$e.setMode(Y.TRIANGLES);if(It.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))$e.renderMultiDraw(It._multiDrawStarts,It._multiDrawCounts,It._multiDrawCount);else{let Tn=It._multiDrawStarts,he=It._multiDrawCounts,Bn=It._multiDrawCount,We=ie?M.get(ie).bytesPerElement:1,hs=at.get(At).currentProgram.getUniforms();for(let bn=0;bn<Bn;bn++)hs.setValue(Y,"_gl_DrawID",bn),$e.render(Tn[bn]/We,he[bn])}else if(It.isInstancedMesh)$e.renderInstances(de,rn,It.count);else if(Rt.isInstancedBufferGeometry){let Tn=Rt._maxInstanceCount!==void 0?Rt._maxInstanceCount:1/0,he=Math.min(Rt.instanceCount,Tn);$e.renderInstances(de,rn,he)}else $e.render(de,rn)};function Qn(F,ut,Rt,At){C!==null&&F.isNodeMaterial&&C.setObject(At,F),P===!0&&vt.setState(F,Rt,!1),F.transparent===!0&&F.side===Ee&&F.forceSinglePass===!1?(F.side=kn,F.needsUpdate=!0,cs(F,ut,At),F.side=Ws,F.needsUpdate=!0,cs(F,ut,At),F.side=Ee):cs(F,ut,At)}this.compile=function(F,ut,Rt=null){Rt===null&&(Rt=F),C!==null&&C.renderStart(F,ut,Rt),w=Mt.get(Rt),w.init(ut),S.push(w),Rt.traverseVisible(function(It){It.isLight&&It.layers.test(ut.layers)&&(w.pushLight(It),It.castShadow&&w.pushShadow(It))}),F!==Rt&&F.traverseVisible(function(It){It.isLight&&It.layers.test(ut.layers)&&(w.pushLight(It),It.castShadow&&w.pushShadow(It))}),w.setupLights(),C!==null&&C.updateLights(w.state.lightsArray),Z=this.localClippingEnabled,P=vt.init(this.clippingPlanes,Z),P===!0&&vt.setGlobalState(this.clippingPlanes,ut),C!==null&&qt.render(w.state.shadowsArray,Rt,ut);let At=new Set;return F.traverse(function(It){if(!(It.isMesh||It.isPoints||It.isLine||It.isSprite))return;let ne=It.material;if(ne)if(Array.isArray(ne))for(let ae=0;ae<ne.length;ae++){let ee=ne[ae];Qn(ee,Rt,ut,It),At.add(ee)}else Qn(ne,Rt,ut,It),At.add(ne)}),w=S.pop(),C!==null&&C.renderEnd(),At},this.compileAsync=function(F,ut,Rt=null){let At=this.compile(F,ut,Rt);return new Promise(It=>{function ne(){if(At.forEach(function(ae){let ie=at.get(ae).currentProgram;(ie===void 0||ie.isReady())&&At.delete(ae)}),At.size===0){It(F);return}setTimeout(ne,10)}Xt.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let tr=null;function Xa(F){tr&&tr(F)}function Eo(){Yi.stop()}function To(){Yi.start()}let Yi=new Wp;Yi.setAnimationLoop(Xa),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(F){tr=F,Ut.setAnimationLoop(F),F===null?Yi.stop():Yi.start()},Ut.addEventListener("sessionstart",Eo),Ut.addEventListener("sessionend",To),this.render=function(F,ut){if(ut!==void 0&&ut.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;C!==null&&C.renderStart(F,ut);let Rt=Ut.enabled===!0&&Ut.isPresenting===!0,At=H!==null&&(D===null||Rt)&&H.begin(_,D);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ut.parent===null&&ut.matrixWorldAutoUpdate===!0&&ut.updateMatrixWorld(),Ut.enabled===!0&&Ut.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(Ut.cameraAutoUpdate===!0&&Ut.updateCamera(ut),ut=Ut.getCamera()),F.isScene===!0&&F.onBeforeRender(_,F,ut,D),w=Mt.get(F,S.length),w.init(ut),w.state.textureUnits=wt.getTextureUnits(),S.push(w),tt.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),ut.isArrayCamera?W.setFromArrayCamera(ut):X.setFromProjectionMatrix(tt,Ti,ut.reversedDepth),Z=this.localClippingEnabled,P=vt.init(this.clippingPlanes,Z),R=Nt.get(F,x.length),R.init(),x.push(R),this.info.render.frame++,Ut.enabled===!0&&Ut.isPresenting===!0){let ae=_.xr.getDepthSensingMesh();ae!==null&&er(ae,ut,-1/0,_.sortObjects)}er(F,ut,0,_.sortObjects),R.finish(),C!==null&&C.updateLights(w.state.lightsArray),_.sortObjects===!0&&R.sort(ct,xt),Lt=Ut.enabled===!1||Ut.isPresenting===!1||Ut.hasDepthSensing()===!1,Lt&&Gt.addToRenderList(R,F),this.info.autoReset===!0&&this.info.reset(),P===!0&&vt.beginShadows();let It=w.state.shadowsArray;if(qt.render(It,F,ut),P===!0&&vt.endShadows(),(At&&H.hasRenderPass())===!1){let ae=R.opaque,ee=R.transmissive;if(w.setupLights(),ut.isArrayCamera){let ie=ut.cameras;if(ee.length>0)for(let me=0,xe=ie.length;me<xe;me++){let Oe=ie[me];Ro(ae,ee,F,Oe)}Lt&&Gt.render(F);for(let me=0,xe=ie.length;me<xe;me++){let Oe=ie[me];Ao(R,F,Oe,Oe.viewport)}}else ee.length>0&&Ro(ae,ee,F,ut),Lt&&Gt.render(F),Ao(R,F,ut)}D!==null&&j===0&&(wt.updateMultisampleRenderTarget(D),wt.updateRenderTargetMipmap(D)),At&&H.end(_),F.isScene===!0&&F.onAfterRender(_,F,ut),$t.resetDefaultState(),I=-1,z=null,S.pop(),S.length>0?(w=S[S.length-1],wt.setTextureUnits(w.state.textureUnits),P===!0&&vt.setGlobalState(_.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,C!==null&&C.renderEnd()};function er(F,ut,Rt,At){if(F.visible===!1)return;if(F.layers.test(ut.layers)){if(F.isGroup)Rt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(ut);else if(F.isLight)w.pushLight(F),F.castShadow&&w.pushShadow(F);else if(F.isSprite){let ae=ut.isArrayCamera?W:X;if(!F.frustumCulled||F.intersectsFrustum(ae)){At&&st.setFromMatrixPosition(F.matrixWorld).applyMatrix4(tt);let ee=Pt.update(F),ie=F.material;ie.visible&&R.push(F,ee,ie,Rt,st.z,null,ut)}}else if(F.isMesh||F.isLine||F.isPoints){let ae=ut.isArrayCamera?W:X;if(!F.frustumCulled||F.intersectsFrustum(ae)){let ee=Pt.update(F),ie=F.material;if(At&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),st.copy(F.boundingSphere.center)):(ee.boundingSphere===null&&ee.computeBoundingSphere(),st.copy(ee.boundingSphere.center)),st.applyMatrix4(F.matrixWorld).applyMatrix4(tt)),Array.isArray(ie)){let me=ee.groups;for(let xe=0,Oe=me.length;xe<Oe;xe++){let de=me[xe],Re=ie[de.materialIndex];Re&&Re.visible&&R.push(F,ee,Re,Rt,st.z,de,ut)}}else ie.visible&&R.push(F,ee,ie,Rt,st.z,null,ut)}}}let ne=F.children;for(let ae=0,ee=ne.length;ae<ee;ae++)er(ne[ae],ut,Rt,At)}function Ao(F,ut,Rt,At){let{opaque:It,transmissive:ne,transparent:ae}=F;w.setupLightsView(Rt),P===!0&&vt.setGlobalState(_.clippingPlanes,Rt),At&&Wt.viewport($.copy(At)),It.length>0&&nr(It,ut,Rt),ne.length>0&&nr(ne,ut,Rt),ae.length>0&&nr(ae,ut,Rt),Wt.buffers.depth.setTest(!0),Wt.buffers.depth.setMask(!0),Wt.buffers.color.setMask(!0),Wt.setPolygonOffset(!1)}function Ro(F,ut,Rt,At){if((Rt.isScene===!0?Rt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[At.id]===void 0){let de=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[At.id]=new bi(1,1,{generateMipmaps:!0,type:de?Hi:ui,minFilter:gr,samples:Math.max(4,Kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ze.workingColorSpace})}let ne=w.state.transmissionRenderTarget[At.id],ae=At.viewport||$;ne.setSize(ae.z*_.transmissionResolutionScale,ae.w*_.transmissionResolutionScale);let ee=_.getRenderTarget(),ie=_.getActiveCubeFace(),me=_.getActiveMipmapLevel();_.setRenderTarget(ne),_.getClearColor(U),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),Lt&&Gt.render(Rt);let xe=_.toneMapping;_.toneMapping=ns;let Oe=At.viewport;if(At.viewport!==void 0&&(At.viewport=void 0),w.setupLightsView(At),P===!0&&vt.setGlobalState(_.clippingPlanes,At),nr(F,Rt,At),wt.updateMultisampleRenderTarget(ne),wt.updateRenderTargetMipmap(ne),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let Re=0,rn=ut.length;Re<rn;Re++){let Ke=ut[Re],{object:$e,geometry:Tn,material:he,group:Bn}=Ke;if(he.side===Ee&&$e.layers.test(At.layers)){let We=he.side;he.side=kn,he.needsUpdate=!0,Co($e,Rt,At,Tn,he,Bn),he.side=We,he.needsUpdate=!0,de=!0}}de===!0&&(wt.updateMultisampleRenderTarget(ne),wt.updateRenderTargetMipmap(ne))}_.setRenderTarget(ee,ie,me),_.setClearColor(U,q),Oe!==void 0&&(At.viewport=Oe),_.toneMapping=xe}function nr(F,ut,Rt){let At=ut.isScene===!0?ut.overrideMaterial:null;for(let It=0,ne=F.length;It<ne;It++){let ae=F[It],{object:ee,geometry:ie,group:me}=ae,xe=ae.material;xe.allowOverride===!0&&At!==null&&(xe=At),ee.layers.test(Rt.layers)&&Co(ee,ut,Rt,ie,xe,me)}}function Co(F,ut,Rt,At,It,ne){C!==null&&It.isNodeMaterial&&C.setObject(F,It),F.onBeforeRender(_,ut,Rt,At,It,ne),F.modelViewMatrix.multiplyMatrices(Rt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),It.onBeforeRender(_,ut,Rt,At,F,ne),It.transparent===!0&&It.side===Ee&&It.forceSinglePass===!1?(It.side=kn,It.needsUpdate=!0,_.renderBufferDirect(Rt,ut,At,It,F,ne),It.side=Ws,It.needsUpdate=!0,_.renderBufferDirect(Rt,ut,At,It,F,ne),It.side=Ee):_.renderBufferDirect(Rt,ut,At,It,F,ne),F.onAfterRender(_,ut,Rt,At,It,ne)}function qa(F){let ut=0;for(let Rt of F)Rt.texture!==null&&ut++;return ut}function cs(F,ut,Rt){ut.isScene!==!0&&(ut=pt);let At=at.get(F),It=w.state.lights,ne=w.state.shadowsArray,ae=It.state.version,ee=dt.getParameters(F,It.state,ne,ut,Rt,w.state.lightProbeGridArray),ie=dt.getProgramCacheKey(ee),me=At.programs;At.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?ut.environment:null,At.fog=ut.fog;let xe=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;At.envMap=L.get(F.envMap||At.environment,xe),At.envMapRotation=At.environment!==null&&F.envMap===null?ut.environmentRotation:F.envMapRotation,me===void 0&&(F.addEventListener("dispose",te),me=new Map,At.programs=me,At.programVariants=new Map);let Oe=me.get(ie);if(Oe!==void 0){if(At.currentProgram===Oe&&At.lightsStateVersion===ae)return Ya(F,ee),Oe}else ee.uniforms=dt.getUniforms(F),C!==null&&F.isNodeMaterial&&C.build(F,Rt,ee),F.onBeforeCompile(ee,_),Oe=dt.acquireProgram(ee,ie),me.set(ie,Oe),At.uniforms=ee.uniforms;let de=At.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(de.clippingPlanes=vt.uniform),Ya(F,ee),At.needsLights=Hh(F),At.lightsStateVersion=ae,At.needsLights&&(de.ambientLightColor.value=It.state.ambient,de.sunLights.value=It.state.sun,de.sunLightShadows.value=It.state.sunShadow,de.directionalLights.value=It.state.directional,de.directionalLightShadows.value=It.state.directionalShadow,de.spotLights.value=It.state.spot,de.spotLightShadows.value=It.state.spotShadow,de.rectAreaLights.value=It.state.rectArea,de.ltc_1.value=It.state.rectAreaLTC1,de.ltc_2.value=It.state.rectAreaLTC2,de.pointLights.value=It.state.point,de.pointLightShadows.value=It.state.pointShadow,de.hemisphereLights.value=It.state.hemi,de.sunShadowMatrix.value=It.state.sunShadowMatrix,de.sunShadowCascade.value=It.state.sunShadowCascade,de.directionalShadowMatrix.value=It.state.directionalShadowMatrix,de.spotLightMatrix.value=It.state.spotLightMatrix,de.spotLightMap.value=It.state.spotLightMap,de.pointShadowMatrix.value=It.state.pointShadowMatrix),At.numLightProbeGrids=qa(w.state.lightProbeGridArray),At.currentProgram=Oe,At.uniformsList=null,Oe}function zh(F,ut,Rt,At,It){let ne=at.get(F),ae=ne.currentProgram.id+","+At+","+It,ee=ne.programVariants.get(ae);return ee===void 0?(ee=cs(F,ut,Rt),ne.programVariants.set(ae,ee)):(ne.currentProgram=ee,ne.uniformsList=null,ne.outputColorSpace=At,ne.toneMapping=It),ee}function Po(F){if(F.uniformsList===null){let ut=F.currentProgram.getUniforms();F.uniformsList=yo.seqWithValue(ut.seq,F.uniforms)}return F.uniformsList}function Ya(F,ut){let Rt=at.get(F);Rt.outputColorSpace=ut.outputColorSpace,Rt.batching=ut.batching,Rt.batchingColor=ut.batchingColor,Rt.instancing=ut.instancing,Rt.instancingColor=ut.instancingColor,Rt.instancingMorph=ut.instancingMorph,Rt.skinning=ut.skinning,Rt.morphTargets=ut.morphTargets,Rt.morphNormals=ut.morphNormals,Rt.morphColors=ut.morphColors,Rt.morphTargetsCount=ut.morphTargetsCount,Rt.numClippingPlanes=ut.numClippingPlanes,Rt.numIntersection=ut.numClipIntersection,Rt.vertexAlphas=ut.vertexAlphas,Rt.vertexTangents=ut.vertexTangents,Rt.toneMapping=ut.toneMapping}function Is(F,ut,Rt,At,It){ut.isScene!==!0&&(ut=pt),wt.resetTextureUnits();let ne=ut.fog,ae=At.isMeshStandardMaterial||At.isMeshLambertMaterial||At.isMeshPhongMaterial?ut.environment:null,ee=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ze.workingColorSpace,ie=At.isMeshStandardMaterial||At.isMeshLambertMaterial&&!At.envMap||At.isMeshPhongMaterial&&!At.envMap,me=L.get(At.envMap||ae,ie),xe=At.vertexColors===!0&&!!Rt.attributes.color&&Rt.attributes.color.itemSize===4,Oe=!!Rt.attributes.tangent&&(!!At.normalMap||At.anisotropy>0),de=!!Rt.morphAttributes.position,Re=!!Rt.morphAttributes.normal,rn=!!Rt.morphAttributes.color,Ke=ns;At.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ke=_.toneMapping);let $e=Rt.morphAttributes.position||Rt.morphAttributes.normal||Rt.morphAttributes.color,Tn=$e!==void 0?$e.length:0,he=at.get(At),Bn=w.state.lights;if(P===!0&&(Z===!0||F!==z)){let sn=F===z&&At.id===I;vt.setState(At,F,sn)}let We=!1,hs=!1;At.version===he.__version?he.needsLights&&he.lightsStateVersion!==Bn.state.version||It.isBatchedMesh&&he.batching===!1||!It.isBatchedMesh&&he.batching===!0||It.isBatchedMesh&&he.batchingColor===!0&&It._colorsTexture===null||It.isBatchedMesh&&he.batchingColor===!1&&It._colorsTexture!==null||It.isInstancedMesh&&he.instancing===!1||!It.isInstancedMesh&&he.instancing===!0||It.isSkinnedMesh&&he.skinning===!1||!It.isSkinnedMesh&&he.skinning===!0||It.isInstancedMesh&&he.instancingColor===!0&&It.instanceColor===null||It.isInstancedMesh&&he.instancingColor===!1&&It.instanceColor!==null||It.isInstancedMesh&&he.instancingMorph===!0&&It.morphTexture===null||It.isInstancedMesh&&he.instancingMorph===!1&&It.morphTexture!==null||he.envMap!==me||At.fog===!0&&he.fog!==ne||he.numClippingPlanes!==void 0&&(he.numClippingPlanes!==vt.numPlanes||he.numIntersection!==vt.numIntersection)||he.vertexAlphas!==xe||he.vertexTangents!==Oe||he.morphTargets!==de||he.morphNormals!==Re||he.morphColors!==rn||he.morphTargetsCount!==Tn||he.numLightProbeGrids!==qa(w.state.lightProbeGridArray)?We=!0:(he.outputColorSpace!==ee||he.toneMapping!==Ke)&&(hs=!0):(We=!0,he.__version=At.version);let bn=he.currentProgram;(We===!0||hs===!0)&&(bn=hs===!0?zh(At,ut,It,ee,Ke):cs(At,ut,It),C&&At.isNodeMaterial&&C.onUpdateProgram(At,bn,he));let Tr=!1,_i=!1,us=!1,Be=bn.getUniforms(),_n=he.uniforms;if(Wt.useProgram(bn.program)&&(Tr=!0,_i=!0,us=!0),At.id!==I&&(I=At.id,_i=!0),Tr||z!==F){Wt.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Be.setValue(Y,"projectionMatrix",F.projectionMatrix),Be.setValue(Y,"viewMatrix",F.matrixWorldInverse);let G=Be.map.cameraPosition;G!==void 0&&G.setValue(Y,it.setFromMatrixPosition(F.matrixWorld)),Kt.logarithmicDepthBuffer&&Be.setValue(Y,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(At.isMeshPhongMaterial||At.isMeshToonMaterial||At.isMeshLambertMaterial||At.isMeshBasicMaterial||At.isMeshStandardMaterial||At.isShaderMaterial)&&Be.setValue(Y,"isOrthographic",F.isOrthographicCamera===!0),z!==F&&(z=F,_i=!0,us=!0)}if(he.needsLights&&(Bn.state.sunShadowMap.length>0&&Be.setValue(Y,"sunShadowMap",Bn.state.sunShadowMap,wt),Bn.state.directionalShadowMap.length>0&&Be.setValue(Y,"directionalShadowMap",Bn.state.directionalShadowMap,wt),Bn.state.spotShadowMap.length>0&&Be.setValue(Y,"spotShadowMap",Bn.state.spotShadowMap,wt),Bn.state.pointShadowMap.length>0&&Be.setValue(Y,"pointShadowMap",Bn.state.pointShadowMap,wt)),It.isSkinnedMesh){Be.setOptional(Y,It,"bindMatrix"),Be.setOptional(Y,It,"bindMatrixInverse");let sn=It.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Be.setValue(Y,"boneTexture",sn.boneTexture,wt))}It.isBatchedMesh&&(Be.setOptional(Y,It,"batchingTexture"),Be.setValue(Y,"batchingTexture",It._matricesTexture,wt),Be.setOptional(Y,It,"batchingIdTexture"),Be.setValue(Y,"batchingIdTexture",It._indirectTexture,wt),Be.setOptional(Y,It,"batchingColorTexture"),It._colorsTexture!==null&&Be.setValue(Y,"batchingColorTexture",It._colorsTexture,wt));let Vn=Rt.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&et.update(It,Rt,bn),(_i||he.receiveShadow!==It.receiveShadow)&&(he.receiveShadow=It.receiveShadow,Be.setValue(Y,"receiveShadow",It.receiveShadow)),(At.isMeshStandardMaterial||At.isMeshLambertMaterial||At.isMeshPhongMaterial)&&At.envMap===null&&ut.environment!==null&&(_n.envMapIntensity.value=ut.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=ob()),_i){if(Be.setValue(Y,"toneMappingExposure",_.toneMappingExposure),he.needsLights&&kh(_n,us),ne&&At.fog===!0&&Dt.refreshFogUniforms(_n,ne),Dt.refreshMaterialUniforms(_n,At,K,J,w.state.transmissionRenderTarget[F.id]),he.needsLights&&he.numLightProbeGrids>0){let sn=b,G=0;for(let lt of w.state.lightProbeGridArray)lt.texture!==null&&(sn.textures[G]=lt.texture,sn.min[G]=lt.boundingBox.min,sn.max[G]=lt.boundingBox.max,sn.resolution[G]=lt.resolution,sn.intensity[G]=lt.intensity,G++);for(let lt in sn)sn[lt].length=G;_n.probesSH.value=sn.textures,_n.probesMin.value=sn.min,_n.probesMax.value=sn.max,_n.probesResolution.value=sn.resolution,_n.probesIntensity.value=sn.intensity}yo.upload(Y,Po(he),_n,wt)}if(At.isShaderMaterial&&At.uniformsNeedUpdate===!0&&(yo.upload(Y,Po(he),_n,wt),At.uniformsNeedUpdate=!1),At.isSpriteMaterial&&Be.setValue(Y,"center",It.center),Be.setValue(Y,"modelViewMatrix",It.modelViewMatrix),Be.setValue(Y,"normalMatrix",It.normalMatrix),Be.setValue(Y,"modelMatrix",It.matrixWorld),At.uniformsGroups!==void 0){let sn=At.uniformsGroups;for(let G=0,lt=sn.length;G<lt;G++){let _t=sn[G];yt.update(_t,bn),yt.bind(_t,bn)}}return bn}function kh(F,ut){F.ambientLightColor.needsUpdate=ut,F.sunLights.needsUpdate=ut,F.sunLightShadows.needsUpdate=ut,F.directionalLights.needsUpdate=ut,F.directionalLightShadows.needsUpdate=ut,F.pointLights.needsUpdate=ut,F.pointLightShadows.needsUpdate=ut,F.spotLights.needsUpdate=ut,F.spotLightShadows.needsUpdate=ut,F.rectAreaLights.needsUpdate=ut,F.hemisphereLights.needsUpdate=ut}function Hh(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(F,ut,Rt){let At=at.get(F);At.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,At.__autoAllocateDepthBuffer===!1&&(At.__useRenderToTexture=!1),at.get(F.texture).__webglTexture=ut,at.get(F.depthTexture).__webglTexture=At.__autoAllocateDepthBuffer?void 0:Rt,At.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,ut){let Rt=at.get(F);Rt.__webglFramebuffer=ut,Rt.__useDefaultFramebuffer=ut===void 0},this.setRenderTarget=function(F,ut=0,Rt=0){D=F,k=ut,j=Rt;let At=null,It=!1,ne=!1;if(F){let ee=at.get(F);if(ee.__useDefaultFramebuffer!==void 0){Wt.bindFramebuffer(Y.FRAMEBUFFER,ee.__webglFramebuffer),$.copy(F.viewport),N.copy(F.scissor),Q=F.scissorTest,Wt.viewport($),Wt.scissor(N),Wt.setScissorTest(Q),I=-1;return}else if(ee.__webglFramebuffer===void 0)wt.setupRenderTarget(F);else if(ee.__hasExternalTextures)wt.rebindTextures(F,at.get(F.texture).__webglTexture,at.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let xe=F.depthTexture;if(ee.__boundDepthTexture!==xe){if(xe!==null&&at.has(xe)&&(F.width!==xe.image.width||F.height!==xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");wt.setupDepthRenderbuffer(F)}}let ie=F.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(ne=!0);let me=at.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(me[ut])?At=me[ut][Rt]:At=me[ut],It=!0):F.samples>0&&wt.useMultisampledRTT(F)===!1?At=at.get(F).__webglMultisampledFramebuffer:Array.isArray(me)?At=me[Rt]:At=me,$.copy(F.viewport),N.copy(F.scissor),Q=F.scissorTest}else $.copy(ft).multiplyScalar(K).round(),N.copy(bt).multiplyScalar(K).round(),Q=ot;if(Rt!==0&&(At=E),Wt.bindFramebuffer(Y.FRAMEBUFFER,At)&&Wt.drawBuffers(F,At),Wt.viewport($),Wt.scissor(N),Wt.setScissorTest(Q),It){let ee=at.get(F.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ee.__webglTexture,Rt)}else if(ne){let ee=ut;for(let ie=0;ie<F.textures.length;ie++){let me=at.get(F.textures[ie]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+ie,me.__webglTexture,Rt,ee)}}else if(F!==null&&Rt!==0){let ee=at.get(F.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ee.__webglTexture,Rt)}I=-1};function Za(F){let ut=at.get(F);return(ut.__readFormat!==F.format||ut.__readType!==F.type)&&(ut.__readFormat=F.format,ut.__readType=F.type,ut.__formatReadable=Kt.textureFormatReadable(F.format),ut.__typeReadable=Kt.textureTypeReadable(F.type)),ut}this.readRenderTargetPixels=function(F,ut,Rt,At,It,ne,ae,ee=0){if(!(F&&F.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ie=at.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&ae!==void 0&&(ie=ie[ae]),Array.isArray(ie)&&(ie=ie[0]),ie){let me=Wt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Wt.bindFramebuffer(Y.READ_FRAMEBUFFER,ie);try{let xe=F.textures[ee],Oe=xe.format,de=xe.type;F.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ee);let Re=Za(xe);if(Re.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ut>=0&&ut<=F.width-At&&Rt>=0&&Rt<=F.height-It&&Y.readPixels(ut,Rt,At,It,Ht.convert(Oe),Ht.convert(de),ne)}finally{Wt.bindFramebuffer(Y.READ_FRAMEBUFFER,me)}}},this.readRenderTargetPixelsAsync=async function(F,ut,Rt,At,It,ne,ae,ee=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ie=at.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&ae!==void 0&&(ie=ie[ae]),Array.isArray(ie)&&(ie=ie[0]),ie)if(ut>=0&&ut<=F.width-At&&Rt>=0&&Rt<=F.height-It){let me=Wt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Wt.bindFramebuffer(Y.READ_FRAMEBUFFER,ie);let xe=F.textures[ee],Oe=xe.format,de=xe.type;F.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ee);let Re=Za(xe);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rn=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,rn),Y.bufferData(Y.PIXEL_PACK_BUFFER,ne.byteLength,Y.STREAM_READ),Y.readPixels(ut,Rt,At,It,Ht.convert(Oe),Ht.convert(de),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Wt.bindFramebuffer(Y.READ_FRAMEBUFFER,me);let Ke=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await fp(Y,Ke,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,rn),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,ne),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(rn),Y.deleteSync(Ke),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,ut=null,Rt=0){let At=Math.pow(2,-Rt),It=Math.floor(F.image.width*At),ne=Math.floor(F.image.height*At),ae=ut!==null?ut.x:0,ee=ut!==null?ut.y:0;wt.setTexture2D(F,0),Wt.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,Rt,0,0,ae,ee,It,ne),Wt.unbindTexture()},this.copyTextureToTexture=function(F,ut,Rt=null,At=null,It=0,ne=0){let ae,ee,ie,me,xe,Oe,de,Re,rn,Ke=F.isCompressedTexture?F.mipmaps[ne]:F.image;if(Rt!==null)ae=Rt.max.x-Rt.min.x,ee=Rt.max.y-Rt.min.y,ie=Rt.isBox3?Rt.max.z-Rt.min.z:1,me=Rt.min.x,xe=Rt.min.y,Oe=Rt.isBox3?Rt.min.z:0;else{let Be=Math.pow(2,-It);ae=Math.floor(F.width*Be),ee=Math.floor(F.height*Be),F.isDataArrayTexture?ie=Ke.depth:F.isData3DTexture?ie=Math.floor(Ke.depth*Be):ie=1,me=0,xe=0,Oe=0}At!==null?(de=At.x,Re=At.y,rn=At.z):(de=0,Re=0,rn=0);let $e=Ht.convert(ut.format),Tn=Ht.convert(ut.type),he;ut.isData3DTexture?(wt.setTexture3D(ut,0),he=Y.TEXTURE_3D):ut.isDataArrayTexture||ut.isCompressedArrayTexture?(wt.setTexture2DArray(ut,0),he=Y.TEXTURE_2D_ARRAY):(wt.setTexture2D(ut,0),he=Y.TEXTURE_2D),Wt.activeTexture(Y.TEXTURE0),Wt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,ut.flipY),Wt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ut.premultiplyAlpha),Wt.pixelStorei(Y.UNPACK_ALIGNMENT,ut.unpackAlignment);let Bn=Wt.getParameter(Y.UNPACK_ROW_LENGTH),We=Wt.getParameter(Y.UNPACK_IMAGE_HEIGHT),hs=Wt.getParameter(Y.UNPACK_SKIP_PIXELS),bn=Wt.getParameter(Y.UNPACK_SKIP_ROWS),Tr=Wt.getParameter(Y.UNPACK_SKIP_IMAGES);Wt.pixelStorei(Y.UNPACK_ROW_LENGTH,Ke.width),Wt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ke.height),Wt.pixelStorei(Y.UNPACK_SKIP_PIXELS,me),Wt.pixelStorei(Y.UNPACK_SKIP_ROWS,xe),Wt.pixelStorei(Y.UNPACK_SKIP_IMAGES,Oe);let _i=F.isDataArrayTexture||F.isData3DTexture,us=ut.isDataArrayTexture||ut.isData3DTexture;if(F.isDepthTexture){let Be=at.get(F),_n=at.get(ut),Vn=at.get(Be.__renderTarget),sn=at.get(_n.__renderTarget);Wt.bindFramebuffer(Y.READ_FRAMEBUFFER,Vn.__webglFramebuffer),Wt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let G=0;G<ie;G++)_i&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,at.get(F).__webglTexture,It,Oe+G),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,at.get(ut).__webglTexture,ne,rn+G)),Y.blitFramebuffer(me,xe,me+ae,xe+ee,de,Re,de+ae,Re+ee,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Wt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Wt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(It!==0||F.isRenderTargetTexture||at.has(F)){let Be=at.get(F),_n=at.get(ut);Wt.bindFramebuffer(Y.READ_FRAMEBUFFER,O),Wt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,V);for(let Vn=0;Vn<ie;Vn++)_i?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Be.__webglTexture,It,Oe+Vn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Be.__webglTexture,It),us?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,_n.__webglTexture,ne,rn+Vn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,_n.__webglTexture,ne),It!==0?Y.blitFramebuffer(me,xe,me+ae,xe+ee,de,Re,de+ae,Re+ee,Y.COLOR_BUFFER_BIT,Y.NEAREST):us?Y.copyTexSubImage3D(he,ne,de,Re,rn+Vn,me,xe,ae,ee):Y.copyTexSubImage2D(he,ne,de,Re,me,xe,ae,ee);Wt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Wt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else us?F.isDataTexture||F.isData3DTexture?Y.texSubImage3D(he,ne,de,Re,rn,ae,ee,ie,$e,Tn,Ke.data):ut.isCompressedArrayTexture?Y.compressedTexSubImage3D(he,ne,de,Re,rn,Ke.width,Ke.height,ie,$e,Ke.data):Y.texSubImage3D(he,ne,de,Re,rn,ae,ee,ie,$e,Tn,Ke):F.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,ne,de,Re,ae,ee,$e,Tn,Ke.data):F.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,ne,de,Re,Ke.width,Ke.height,$e,Ke.data):Y.texSubImage2D(Y.TEXTURE_2D,ne,de,Re,ae,ee,$e,Tn,Ke);Wt.pixelStorei(Y.UNPACK_ROW_LENGTH,Bn),Wt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,We),Wt.pixelStorei(Y.UNPACK_SKIP_PIXELS,hs),Wt.pixelStorei(Y.UNPACK_SKIP_ROWS,bn),Wt.pixelStorei(Y.UNPACK_SKIP_IMAGES,Tr),ne===0&&ut.generateMipmaps===!0&&ut.mipmapsAutoUpdate===!0&&Y.generateMipmap(he),Wt.unbindTexture()},this.initRenderTarget=function(F){at.get(F).__webglFramebuffer===void 0&&wt.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?wt.setTextureCube(F,0):F.isData3DTexture?wt.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?wt.setTexture2DArray(F,0):wt.setTexture2D(F,0),Wt.unbindTexture()},this.resetState=function(){k=0,j=0,D=null,Wt.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=ze._getUnpackColorSpace()}};var em={type:"change"},bf={type:"start"},im={type:"end"},mh=new _s,nm=new ei,ab=Math.cos(70*Mn.DEG2RAD),Ln=new nt,fi=2*Math.PI,je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vf=1e-6,gh=class extends Sa{constructor(t,e=null){super(t,e),this.state=je.NONE,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Gs.ROTATE,MIDDLE:Gs.DOLLY,RIGHT:Gs.PAN},this.touches={ONE:Vs.ROTATE,TWO:Vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new ni,this._lastTargetPosition=new nt,this._quat=new ni().setFromUnitVectors(t.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hs,this._sphericalDelta=new Hs,this._scale=1,this._panOffset=new nt,this._rotateStart=new Ot,this._rotateEnd=new Ot,this._rotateDelta=new Ot,this._panStart=new Ot,this._panEnd=new Ot,this._panDelta=new Ot,this._dollyStart=new Ot,this._dollyEnd=new Ot,this._dollyDelta=new Ot,this._dollyDirection=new nt,this._mouse=new Ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cb.bind(this),this._onPointerDown=lb.bind(this),this._onPointerUp=hb.bind(this),this._onContextMenu=xb.bind(this),this._onMouseWheel=db.bind(this),this._onKeyDown=pb.bind(this),this._onTouchStart=mb.bind(this),this._onTouchMove=gb.bind(this),this._onMouseDown=ub.bind(this),this._onMouseMove=fb.bind(this),this._interceptControlDown=_b.bind(this),this._interceptControlUp=yb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=je.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(em),this.update(),this.state=je.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ln.copy(e).sub(this.target),Ln.applyQuaternion(this._quat),this._spherical.setFromVector3(Ln),this.autoRotate&&this.state===je.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=fi:n>Math.PI&&(n-=fi),s<-Math.PI?s+=fi:s>Math.PI&&(s-=fi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ln.setFromSpherical(this._spherical),Ln.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let l=Ln.length();o=this._clampDistance(l*this._scale);let a=l-o;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),r=!!a}else if(this.object.isOrthographicCamera){let l=new nt(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=a!==this.object.zoom;let c=new nt(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),o=Ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(mh.origin.copy(this.object.position),mh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(mh.direction))<ab?this.object.lookAt(this.target):(nm.setFromNormalAndCoplanarPoint(this.object.up,this.target),mh.intersectPlane(nm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>vf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vf||this._lastTargetPosition.distanceToSquared(this.target)>vf?(this.dispatchEvent(em),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?fi/60*this.autoRotateSpeed*t:fi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ln.setFromMatrixColumn(e,0),Ln.multiplyScalar(-t),this._panOffset.add(Ln)}_panUp(t,e){this.screenSpacePanning===!0?Ln.setFromMatrixColumn(e,1):(Ln.setFromMatrixColumn(e,0),Ln.crossVectors(this.object.up,Ln)),Ln.multiplyScalar(t),this._panOffset.add(Ln)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ln.copy(s).sub(this.target);let r=Ln.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,l=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(fi*this._rotateDelta.x/e.clientHeight),this._rotateUp(fi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(fi*this._rotateDelta.x/e.clientHeight),this._rotateUp(fi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(o,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function lb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function cb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function hb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(im),this.state=je.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ub(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Gs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=je.DOLLY;break;case Gs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=je.ROTATE}break;case Gs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=je.PAN}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(bf)}function fb(i){switch(this.state){case je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function db(i){this.enabled===!1||this.enableZoom===!1||this.state!==je.NONE||(i.preventDefault(),this.dispatchEvent(bf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(im))}function pb(i){this.enabled!==!1&&this._handleKeyDown(i)}function mb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Vs.ROTATE:if(this.enableRotate===!1){this.state=je.NONE;break}this._handleTouchStartRotate(i),this.state=je.TOUCH_ROTATE;break;case Vs.PAN:if(this.enablePan===!1){this.state=je.NONE;break}this._handleTouchStartPan(i),this.state=je.TOUCH_PAN;break;default:this.state=je.NONE}break;case 2:switch(this.touches.TWO){case Vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=je.TOUCH_DOLLY_PAN;break;case Vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=je.TOUCH_DOLLY_ROTATE;break;default:this.state=je.NONE}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(bf)}function gb(i){switch(this._trackPointer(i),this.state){case je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=je.NONE}}function xb(i){this.enabled!==!1&&i.preventDefault()}function _b(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function yb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Se={w:1316,d:944},Ys=-28,On=205,_h=260,yh=[[0,0,1316,32],[0,0,32,944],[1284,0,1316,944],[0,912,383.5,944],[351,862,383.5,944],[351,862,965.5,894],[932.5,862,965.5,944],[932.5,912,1316,944],[217,32,227,402],[217,364.5,227,552],[32,211.5,217,221.5],[557,32,567,364.5],[867,32,877,364.5],[217,364.5,877,392],[32,552,965.5,579],[351,579,361.5,912],[607.5,579,617.5,862],[804,579,814,862],[814,715.5,965.5,725],[954.5,552,965.5,862],[556,579,607.5,616]],yr=[[217,37,227,117],[217,402,227,492],[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579],[698,552,798.5,579],[814,552,903.5,579],[607.5,767,617.5,857],[804,730,814,800],[698.5,862,798,894]],Zs=[{id:"wejsciowe",hinge:[792.5,862],closed:[-1,0],swing:[0,-1],w:88.5,exterior:!0},{id:"kotlownia",hinge:[617.5,852],closed:[0,-1],swing:[1,0],w:80,glass:0},{id:"wiatrolap",hinge:[704,552],closed:[1,0],swing:[0,-1],w:89,glass:0},{id:"wc",hinge:[899,552],closed:[-1,0],swing:[0,-1],w:80.5,glass:2},{id:"pokoj_pd",hinge:[345.5,579],closed:[-1,0],swing:[0,1],w:80,glass:5},{id:"sypialnia",hinge:[266,364.5],closed:[1,0],swing:[0,-1],w:80,glass:5},{id:"pokoj_pn",hinge:[783,364.5],closed:[-1,0],swing:[0,-1],w:80,glass:5},{id:"garderoba",hinge:[227,42],closed:[0,1],swing:[1,0],w:70,glass:5},{id:"lazienka",hinge:[227,406.5],closed:[0,1],swing:[1,0],w:80,glass:2}],Vi={id:"spizarnia",x:800,y0:726,y1:804,travel:72,open:.25,glass:5},di=[{id:"sypialnia",rect:[297,0,437,32],z0:0,z1:230,outer:"n",depth:19,sashes:["sypialnia_l","sypialnia_p"]},{id:"pokoj_pn",rect:[637,0,777,32],z0:90,z1:230,outer:"n",depth:19,sashes:["pokoj_pn_l","pokoj_pn_p"]},{id:"salon",rect:[946,0,1215,32],z0:0,z1:230,outer:"n",depth:16,sashes:["salon",null],psk:!0},{id:"jadalnia",rect:[1284,426.5,1316,517],z0:0,z1:230,outer:"e",depth:19,sashes:["jadalnia"]},{id:"lazienka",rect:[0,301,32,421],z0:160,z1:230,outer:"w",depth:19,sashes:["lazienka"]},{id:"pokoj_pd",rect:[121.5,912,261.5,944],z0:90,z1:230,outer:"s",depth:19,sashes:["pokoj_pd_l","pokoj_pd_p"]},{id:"kotlownia",rect:[452.5,862,542.5,894],z0:90,z1:210,outer:"s",depth:19,sashes:["kotlownia"]},{id:"kuchnia",rect:[1054,912,1194,944],z0:90,z1:230,outer:"s",depth:19,sashes:["kuchnia_l","kuchnia_p"]}],pi=[{id:"garderoba",name:"Garderoba",floor:"panel",rect:[32,32,217,211.5],view:125,progi:[[217,37,227,117]]},{id:"lazienka",name:"Łazienka",floor:"jasny",rect:[32,221.5,217,552],label:[168,520],progi:[[217,402,227,492]]},{id:"sypialnia",name:"Sypialnia",floor:"panel",rect:[227,32,557,364.5],label:[318,335]},{id:"pokoj_pn",name:"Pokój",floor:"panel",rect:[567,32,867,364.5],label:[622,341]},{id:"salon",name:"Salon",floor:"gres",rect:[877,32,1284,364.5]},{id:"jadalnia",name:"Jadalnia",floor:"gres",rect:[877,364.5,1284,579],poly:[[877,364.5],[1284,364.5],[1284,579],[965.5,579],[965.5,552],[877,552]]},{id:"kuchnia",name:"Kuchnia",floor:"gres",rect:[965.5,579,1284,912]},{id:"przedpokoj",name:"Przedpokój",floor:"gres",rect:[227,392,877,552],progi:[[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579]]},{id:"pokoj_pd",name:"Pokój",floor:"panel",rect:[32,579,351,912],label:[292,700]},{id:"kotlownia",name:"Kotłownia",floor:"beton",rect:[361.5,579,607.5,862]},{id:"wiatrolap",name:"Wiatrołap",floor:"marmur",rect:[617.5,579,804,862],label:[718,752],progi:[[698,552,798.5,579],[607.5,767,617.5,857]]},{id:"wc",name:"WC",floor:"bialy",rect:[814,579,954.5,715.5],label:[848,594],progi:[[814,552,903.5,579]]},{id:"spizarnia",name:"Spiżarnia",floor:"marmur",rect:[814,725,954.5,862],view:-125,progi:[[804,730,814,800]]}],rm=[{room:"wc",n:"s",at:579,span:[814,954.5],joint:879.5,door:[814,903.5]},{room:"wc",n:"n",at:715.5,span:[814,954.5],joint:889},{room:"wc",n:"e",at:814,span:[579,715.5],joint:640.5},{room:"wc",n:"w",at:954.5,span:[579,715.5],joint:640.5}],Ua={room:"wc",rect:[936.5,579.4,954.1,667],h:120},mi={room:[814,579,954.5,715.5],toilet:{wall:936.5,y:635,len:52,width:36,top:43},flush:{w:24,h:17,z:102},vanity:{rect:[825,677.5,873,715.1],bottom:30,top:86},shelf:{rect:[920,687,951,713],h:78,trays:[10,38,66]},mirror:{x:851,z:171,r:24,hook:221,wall:715.5},plafon:{x:884,y:647,r:15},wallArt:{y:637,z:172,w:26,h:28}},jn={room:[227,32,557,364.5],walls:[{n:"s",at:32,span:[227,557],color:10984902,open:[297,437,230]},{n:"n",at:364.5,span:[227,557],color:10984902,open:[261.5,351]},{n:"e",at:227,span:[32,364.5],color:10984902,open:[37,117]},{n:"w",at:557,span:[32,364.5],color:10984902}],bed:{y:212,w:180,len:200,head:6},stand:{w:45,d:38,h:42},stands:[[336,1],[88,-1]],chest:{y0:146,y1:282,d:40,h:86},tv:{w:110,h:63},rug:[274,150,338,290],curtains:{rod:[250,492],z:244,panels:[[256,312],[424,486]]},picture:{x:462,z:165,w:23,h:31},switches:[[362,378],[388,396]],chandelier:{x:392,y:198,canopy:19,power2:25,power1:14,adapt:.02,pendants:{sypialnia_2:[[-11,8,82],[12,5,52]],sypialnia_1:[[0,-12,68]]}}},Ye={room:[567,32,867,364.5],walls:[{n:"s",at:32,span:[567,867],color:10263714,open:[637,777,230,90]},{n:"n",at:364.5,span:[567,867],color:12826296,open:[698,788]},{n:"e",at:567,span:[32,364.5],color:12826296},{n:"w",at:867,span:[32,364.5],color:10263714}],sofa:[568.5,112,656,312],desk:{rect:[646,45,786,107],h:74},chair:{x:712,y:126},wardrobe:{rect:[815,34,865.5,124],h:185},trolley:{rect:[832,129,864,161],h:80},chest:{rect:[821,167,865.5,281],h:85},shelf:{rect:[826,284,865.5,362],h:130},rug:[680,158,768,312],tables:{x:724,ys:[193,239],a:45,h:42},blind:{rod:[617,797],z:246,span:[626,788],bottom:160},clock:{y:228,z:185,r:18},poster:{y:216,z:200,w:34,h:46},tiles:{x:605,z:180,a:15,cells:[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3]],power:7},switches:[[655,663],[672,680]],lamp:{x:717,y:198,r:21,top:235,bottom:197,power:34,adapt:.012}},en={room:[32,579,351,912],walls:[{n:"s",at:579,span:[32,351],color:10726056,open:[261.5,351]},{n:"n",at:912,span:[32,351],color:10726056,open:[121.5,261.5,230,90]},{n:"e",at:32,span:[579,912],color:10726056},{n:"w",at:351,span:[579,912],color:2763056}],corner:{x:122,y:674,d:38,h:194},shelves:[[674.5,730],[821,876]],chest:{y0:730.5,y1:820.5,h:119.5},depth:37,tv:{w:85,h:56},desk:{rect:[122.5,581,241,657],h:72},chair:{x:193,y:678},posters:{xs:[156,188,220],z:168.3,w:29,h:40},switches:[[204,212],[227,235]],sofa:[242,766,350,911],graffiti:{y:826.5,z:160,w:100,h:70},rug:{x:172.5,y:830,r:51},table:{x:173,y:832,a:41,h:45},basket:{x:50,y:893},blind:{rod:[98,285],z:246,span:[110,273],bottom:160},strip:{x:349,y:910,power:9},lamp:{x:191.5,y:745,z:215,power:26,adapt:.012}},Dn={room:[32,221.5,217,552],walls:[{n:"s",at:221.5,span:[32,217],joint:37},{n:"e",at:32,span:[221.5,456],joint:251,open:[301,421,230,160]},{n:"e",at:32,span:[456,552],joint:462,dark:!0},{n:"n",at:552,span:[32,128],joint:38,dark:!0},{n:"n",at:552,span:[128,217],joint:128},{n:"w",at:217,span:[221.5,552],joint:312,open:[402,492]}],band:120,bath:{rect:[33,222.5,208,297],h:57},mixer:{x:128,shower:104,z:86},vanity:{rect:[170,303,216.5,391],bottom:33,top:78},mirror:{y:352,z:155,w:72,h:50},switches:[[299,307],[307.4,315.4]],cistern:{rect:[32.5,328,53,388],h:108},toilet:{y:358,len:53,width:37,top:43},paper:{x:62,y:397},rack:{rect:[34,410,66,444],h:80},shower:{rect:[33,462,123,551],h:5,glass:195,column:76},rug:[92,316,150,416],pendants:[[128,292],[128,470]],lamp:{x:128,y:384,z:200,power:30,adapt:.022}},ri={room:[617.5,579,804,862],walls:[{n:"s",at:579,span:[617.5,804],color:8365499,open:[698,798.5]},{n:"n",at:862,span:[617.5,804],color:8365499,open:[698.5,798]},{n:"e",at:617.5,span:[579,862],color:8365499,open:[767,857]},{n:"w",at:804,span:[579,862],color:8365499,open:[730,800]}],cabinet:{rect:[618.5,581,656,627],h:206,split:166},bench:{y1:731,h:46,panel:204,rail:[160,177]},vase:{x:634,y:744},mats:{leaves:[710,584,788,626],entrance:[704,803,784,857]},charms:[[684,168],[658,163]],switches:[667,691],keys:{y0:818,y1:846,z:152},plafon:{x:711,y:712,r:21,power:32,adapt:.022}},Oa={room:[32,32,217,211.5],walls:[{n:"s",at:32,span:[32,217],color:11775655},{n:"n",at:211.5,span:[32,217],color:11775655},{n:"e",at:32,span:[32,211.5],color:11775655},{n:"w",at:217,span:[32,211.5],color:11775655,open:[37,117]}],facing:{rect:[32.5,33,91,133],h:201},left:{rect:[32.5,153,133,211],h:201},lamp:{x:146,y:104,z:203,power:26,adapt:.02}},vh={walls:[{n:"s",at:725,span:[814,954.5],color:10724776},{n:"n",at:862,span:[814,954.5],color:10724776},{n:"e",at:814,span:[725,862],color:10724776,open:[726,804]},{n:"w",at:954.5,span:[725,862],color:10724776}],racks:[{rect:[913,726.5,953,816.5],h:180,shelves:5,side:2},{rect:[863,820.5,953,860.5],h:180,shelves:5,side:3}],lamp:{x:884.25,y:793.5,power:1.05}},on={room:[877,32,1284,364.5],walls:[{n:"s",at:32,span:[877,1284],color:8368560,open:[946,1215,230]},{n:"e",at:877,span:[32,392],color:8368560},{n:"w",at:1284,span:[32,426.5],color:13026241}],tv:{y:180,z:130,w:145,h:83},cabinet:{y0:72,y1:292,d:42,z0:8,h:40,splits:[[156,163],[218,225]]},speakers:[[879,295,914,321],[879,45.5,914,71.5]],aquarium:{rect:[880,326,915,361],h:84,tank:38},curtains:{rod:[890,1272],z:245,panels:[[899,948],[1213,1262]]},sofa:{x0:1078,x1:1282,y0:46,y1:300,d:98},table:{x:1124,y:204,w:80,l:80,h:42},rug:{x:1124,y:204,r:50},clock:{y:186,z:172,r:40},ac:{y0:246,y1:346,z0:214,z1:244},strip:{x:1279,y:37,h:200,power:6},under:{power:4},tree:{x:1010,y:92,r:50,h:165},moose:[[932,61],[949,73]],gift:{x:938,y:104,w:21,h:21},bauble:{x:1e3,y:176,r:27},lamp:{x:1080,y:205,z:230,power:36,adapt:.008}},om=["plakat_1","plakat_2","plakat_3","obraz","szalik","koszulka"],bh=["lustro_wc","sypialnia_2","sypialnia_1","panele_pn","pasek_pd","pasek_salon","pasek_rtv","choinka","domki"],am=[[383.5,894,932.5,951,-2.5],[383.5,951,932.5,979,-16.5]],sm=(([i,,t])=>(i+t)/2)(di.find(i=>i.id==="salon").rect),Hn={x:[sm-200,sm+200],depth:400,top:Ys+14,board:14,gap:.5,thick:2.5},Sf=Array.from({length:Math.floor(Hn.depth/(Hn.board+Hn.gap))},(i,t)=>{let e=-Hn.gap-t*(Hn.board+Hn.gap);return[e-Hn.board,e]}),Fa={x:[383.5,932.5],levels:[[894,952,0,-14,4],[952,981,-14,Ys,2]],skirting:8},oi={over:60,soffit:_h,fascia:297,pitch:30,chimney:[551,575,613,620],chimneyTop:596},vn={x0:383.5,x1:932.5,y:894},xh=(i,t,e)=>Array.from({length:e},(n,s)=>i+(t-i)*s/(e-1)),vr=(()=>{let i=oi.over/2,t=xh(-i,Se.w+i,4),e=-i,n=Se.d+i,s=Se.d/2;return[[t[0],n],[t[1],n],[t[2],n],[t[3],n],[t[3],s],[t[3],e],[t[2],e],[t[1],e],[t[0],e],[t[0],s]].map(([r,o],l)=>({n:l+1,x:r,y:o,group:[0,3,5,8].includes(l)?"halogen_rogi":"halogen_srodki"}))})(),lm=(()=>{let t=Se.d+15,e=vn.y+15,n=vn.x1-15,s=vn.x0+15;return[...xh(Se.w+15,n,9).map(r=>({x:r,y:t})),...xh(n,s,12).map(r=>({x:r,y:e})),...xh(s,-15,9).map(r=>({x:r,y:t}))]})(),Sh=(()=>{let i=[29,33,25,34,38,25,33,27,39,32,40,32,26,23,40,31,28,38,33,25,39,34],t=oi.over+3,e=[[-t,-t],[Se.w+t,-t],[Se.w+t,Se.d+t],[-t,Se.d+t]],n=[];return e.forEach(([s,r],o)=>{let[l,a]=e[(o+1)%4],c=Math.round(Math.hypot(l-s,a-r)/20);for(let u=0;u<c;u++)n.push({x:s+(l-s)*u/c,y:r+(a-r)*u/c,len:i[n.length%i.length]})}),n})(),Wi=[{id:"taras",x:916,y:0,dir:-1,top:230},{id:"taras",x:1245,y:0,dir:-1,top:230},{id:"kinkiet_sypialnia",x:267,y:0,dir:-1,top:230},{id:"kinkiety_wejscie",x:668.5,y:894,dir:1,top:230},{id:"kinkiety_wejscie",x:828,y:894,dir:1,top:230}],Ba=["halogen_rogi","halogen_srodki","led_front","sople","taras","kinkiet_sypialnia","kinkiety_wejscie"],Mh=["wc","garderoba","salon","sypialnia","pokoj_pn","pokoj_pd","lazienka","wiatrolap","spizarnia"];{let i=(n,s)=>{for(let[r,o]of s){if(!Me[n].includes(r))throw new Error(`Inna wersja three: ${n}`);Me[n]=Me[n].replaceAll(r,o)}},t="varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];",e=[["vPointShadowCoord[ i ]","( pointShadowMatrix[ i ] * vPointShadowWorld )"]];i("shadowmap_pars_vertex",[[t,"varying vec4 vPointShadowWorld;"]]),i("shadowmap_vertex",[["vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;","vPointShadowWorld = shadowWorldPosition;"]]),i("shadowmap_pars_fragment",[[t,`varying vec4 vPointShadowWorld;
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];`]]),i("lights_fragment_begin",e),i("shadowmask_pars_fragment",e)}function Fn(i,t,e,n){let s=new ya(16777215,0,1100,.45);return s.position.set(t,e,n),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{near:10,far:1100}),s.shadow.bias=-1e-4,s.shadow.normalBias=1,s.shadow.radius=3,s.shadow.autoUpdate=!1,s.visible=!1,i.add(s),{tint(r,o){s.color.setRGB(...r.map(l=>l/255),ge),s.intensity=o},refresh(){s.shadow.needsUpdate=!0},set(r,o,l){s.visible=r,s.color.setRGB(...o.map(a=>a/255),ge),s.intensity=l,s.shadow.needsUpdate=!0}}}function wh(i){let t;return e=>{t??=[...new Set(i())].map(n=>[n,n.color.clone()]);for(let[n,s]of t)n.color.copy(s).multiplyScalar(e)}}var Mf=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Cn(n);return s.colorSpace=ge,s.anisotropy=8,s};function cm({add:i,box:t,rod:e,mat:n}){let s=17,r=()=>(s=s*16807%2147483647)/2147483647,o=n(1776413,{roughness:.5}),l=n(13214546,{roughness:.3,metalness:.4}),a=(_,A,C,E,O,V,k)=>i(new Ne(_,A,C,28),E,O,V+C/2,k),c=(_,A,C,E,O,V=1,k=1,j=1)=>i(new Ue(_,24,16).scale(V,k,j),A,C,E,O),u=(_,A,C,E,[O,V],k,j,D)=>{let I=[];for(let $=0;$<E;$++){let N=r()*Math.PI*2,Q=O+r()*(V-O),U=k*(.2+r()*.8),q=-Math.sin(N),B=Math.cos(N),J=K=>[_+Math.cos(N)*(1+U*K*K),A+Q*(K-.18*K*K*U/k),C+Math.sin(N)*(1+U*K*K)];for(let K=0;K<5;K++){let ct=J(K/5),xt=J((K+1)/5),ft=j*(1-K/5),bt=j*(1-(K+1)/5),ot=[ct[0]-q*ft,ct[1],ct[2]-B*ft],X=[ct[0]+q*ft,ct[1],ct[2]+B*ft],W=[xt[0]+q*bt,xt[1],xt[2]+B*bt],P=[xt[0]-q*bt,xt[1],xt[2]-B*bt];I.push(...ot,...X,...W,...ot,...W,...P)}}let z=new Fe;z.setAttribute("position",new fe(I,3)),z.computeVertexNormals(),i(z,D)},h=n(5073724,{side:Ee}),f=n(3360570,{side:Ee}),[d,p,y,m]=mi.shelf.rect,[g,v,T]=mi.shelf.trays.map(_=>_+1),b=(p+m)/2;{let _=y-11;a(6,5,12,o,_,T,b),u(_,T+11,b,70,[38,72],13,.45,h);for(let[A,C,E]of[[7,-8,74],[-10,-4,70]])e([_,T+11,b],[_+A,T+E-8,b+C],.25,n(12167288)),c(2.4,n(15128244,{roughness:1}),_+A*1.08,T+E,b+C*1.08,1,3.6,1)}{let _=d+7.5;a(3.6,3.6,9,n(10119989,{roughness:.5}),_,T,b-3),a(3.9,3.9,12,n(14674154,{transparent:!0,opacity:.35,roughness:.1,depthWrite:!1}),_,T,b-3).castShadow=!1,a(2.6,2.6,2,n(12159573),_,T+12,b-3)}t([d+5,p+3,y-5,m-3],v,v+.8,n(5600636,{roughness:1})),a(4.6,3.8,7,o,(d+y)/2,v+.8,b),u((d+y)/2,v+7.5,b,26,[6,10],5,.8,f);{let _=d+9,A=b-5;a(3.2,2.8,5,o,_,g,A),e([_,g+5,A],[_+1,g+13,A],.3,h);for(let[C,E,O]of[[0,13,0],[-3,11,1],[3.5,12,-1],[1,16,1]])c(2.3,n(14256796,{roughness:.9}),_+C,g+E,A+O,1,.7,1),c(.8,n(11026268),_+C,g+E+1,A+O)}{let _=y-9,A=b+3;a(3.6,3.6,.6,o,_,g,A),i(new fn(3.9,.3,8,40).rotateX(Math.PI/2),n(6253170,{roughness:.3}),_,g+1,A),c(5,n(3422011,{roughness:1}),_,g+4.9,A,1,.9,1)}{let{rect:[_,,A,C],top:E}=mi.vanity,O=(_+A)/2+12,V=C-5,k=new pe({roughness:.3,map:Mf(256,256,(j,D,I)=>{j.fillStyle="#19181a",j.fillRect(0,0,D,I);for(let z=0;z<7;z++){let $=r()*D,N=r()*I;j.beginPath(),j.moveTo($,N);for(let Q=0;Q<6;Q++)j.lineTo($+=(r()-.3)*50,N+=(r()-.4)*50);j.strokeStyle=z%3?"#b98f45":"#d8d2c8",j.lineWidth=1.5+r()*2.5,j.stroke()}})});a(3.4,3.4,13,k,O,E,V),a(1.4,1.4,2,l,O,E+13,V),a(.5,.5,3,l,O,E+15,V),e([O,E+18,V+1],[O,E+17.6,V-4],.6,l)}let[R,w,x]=Ua.rect,S=Ua.h,H=(R+x)/2;{let _=w+11;a(6.2,6.2,9,l,H,S,_),a(6.5,6.5,2,l,H,S+8,_);let A=S+10;t([H-3,_-3,H+3,_+3],A+.4,A+3.5,n(12618302,{roughness:.4})),t([H-3.4,_-3.4,H+3.4,_+3.4],A,A+8.5,n(15199726,{transparent:!0,opacity:.4,roughness:.1,depthWrite:!1})).castShadow=!1,a(1.6,1.6,2.5,n(13225168,{roughness:.25,metalness:.35}),H,A+8.5,_);for(let[C,E]of[[-3,-6],[2,-4],[3,1],[-2,4],[1,7]])e([H,A+3,_],[H+C,A+22,_+E],.22,n(12618318))}{let _=w+26,A=42,C=20,E=x-7,O=[[0,6],[3,9.5],[0,13],[31,13],[31,17],[A,9.5],[31,2],[31,6]],V=new Le(O.map(z=>new Ot(...z))),k=z=>z.rotateY(-Math.PI/2),j=n(12853279,{roughness:.5});i(k(new Xe(V,{depth:2,bevelEnabled:!1})),j,E,S,_),t([E-2,_+3,E,_+7],S,S+7,j),t([E-2,_+26,E,_+30],S,S+7,j);let D=new pe({transparent:!0,roughness:.6,depthWrite:!1,map:Mf(840,400,z=>{z.textAlign="center",z.lineJoin="round",z.strokeStyle="#c4201f",z.fillStyle="#f4efe8",z.font="italic bold 170px Georgia, serif",z.lineWidth=34,z.strokeText("Santa",330,142),z.fillText("Santa",330,142),z.font="bold 84px Arial, sans-serif",z.fillText("Stop here!",350,228)})});i(k(new qe(A,C)),D,E-2.15,S+C/2,_+A/2).castShadow=!1;let I=n(16447212,{roughness:.3});for(let[z,$]of[[5,6.7],[11,6.7],[17,6.7],[23,6.7],[29,6.7],[32.4,4.6],[35.6,7],[38.8,9.5],[35.6,12],[32.4,14.4]])c(.7,I,E-2.3,S+$,_+z)}{let{y:_,z:A,w:C,h:E}=mi.wallArt,O=mi.room[0]+.5,V=new pe({roughness:.8,map:Mf(520,560,(D,I,z)=>{D.fillStyle="#27474a",D.fillRect(0,0,I,z),D.fillStyle="#d9bd8e",D.fillRect(10,10,I-20,z-20);let $=(U,q,B,J)=>{D.fillStyle=J;for(let K of[0,Math.PI/4])D.save(),D.translate(U,q),D.rotate(K),D.fillRect(-B,-B,2*B,2*B),D.restore()},N=46;for(let U=36;U<I-20;U+=N*.96)for(let q=36;q<z-20;q+=N*.97){if(U>80&&U<I-80&&q>80&&q<z-80)continue;let B=(Math.round(U/N)+Math.round(q/N))%2;$(U,q,13,B?"#1f5a60":"#8a6a45"),$(U,q,6,"#e7d1a8")}D.fillStyle="#e6cfa4",D.fillRect(74,74,I-148,z-148),D.strokeStyle="#9c7a4d",D.lineWidth=3,D.strokeRect(74,74,I-148,z-148);for(let U=130;U<z-100;U+=34)D.beginPath(),D.moveTo(78,U),D.lineTo(I-78,U),D.globalAlpha=.35,D.stroke(),D.globalAlpha=1;let Q=I/2;D.beginPath(),D.moveTo(Q-72,z-118),D.lineTo(Q-72,250),D.arc(Q,250,72,Math.PI,0),D.lineTo(Q+72,z-118),D.closePath(),D.fillStyle="#b4c1c7",D.fill(),D.lineWidth=12,D.strokeStyle="#2c2a28",D.stroke(),D.fillStyle="#6b4c2c",D.font="bold 34px Georgia, serif",D.textAlign="center",D.fillText("TUNISIA",Q,z-84)})}),k=D=>D*C/520,j=n(11571039);t([O,_-C/2,O+1.2,_+C/2],A-E/2,A+E/2,j),i(new qe(C,E).rotateY(Math.PI/2),V,O+1.3,A,_).castShadow=!1,t([O+1.2,_-k(115),O+3.4,_+k(115)],A+E/2-k(150),A+E/2-k(112),n(3116966,{roughness:.6}));for(let[D,I]of[[-1,10119740],[1,2382430]]){let z=i(new Ie(.4,k(250),k(72)).translate(0,0,D*k(36)),n(I),O+1.6,A-k(52),_+D*k(76));z.rotation.y=D*1.05}}}var vb=Array.from({length:13},(i,t)=>new re().setHSL(t/12,1,.55)),bb=.62,Sb=34;function hm({root:i,mat:t,wallHeight:e,ambient:n,surfaces:s=[]}){let r=new Map,o=(B,J)=>{let K=t(B,J);return r.has(K)||r.set(K,K.clone()),r.get(K)},l=new Pe;l.userData.tap=["surface","wc"],i.add(l);let a=(B,J,K=0,ct=0,xt=0,ft=l)=>{let bt=new ke(B,J);return bt.position.set(K,ct,xt),bt.castShadow=bt.receiveShadow=!0,ft.add(bt),bt},c=([B,J,K,ct],xt,ft,bt,ot)=>a(new Ie(K-B,ft-xt,ct-J),bt,(B+K)/2,(xt+ft)/2,(J+ct)/2,ot),u=([B,J,K,ct],[xt,ft,bt,ot],X,W,P)=>{let Z=new Le([[B,-J],[K,-J],[K,-ct],[B,-ct]].map(tt=>new Ot(...tt)));return Z.holes.push(new zn([[xt,-ft],[bt,-ft],[bt,-ot],[xt,-ot]].map(tt=>new Ot(...tt)))),a(new Xe(Z,{depth:W-X,bevelEnabled:!1}).rotateX(-Math.PI/2),P,0,X)},h=(B,J,K,ct,xt)=>{let ft=new nt(...B),bt=new nt(...J),ot=a(new Ne(K,K,ft.distanceTo(bt),12),ct,0,0,0,xt);return ot.position.copy(ft).add(bt).multiplyScalar(.5),ot.quaternion.setFromUnitVectors(new nt(0,1,0),bt.sub(ft).normalize()),ot},f=o(15987180,{roughness:.25}),d=o(13225168,{roughness:.25,metalness:.35}),p=o(1776413,{roughness:.5});{let{wall:B,y:J,len:K,width:ct,top:xt}=mi.toilet,ft=[],bt=K*.45;ft.push([0,-ct*.46]);for(let st=0;st<=24;st++){let pt=-Math.PI/2+Math.PI*st/24;ft.push([bt+Math.cos(pt)*(K-bt),Math.sin(pt)*ct/2])}ft.push([0,ct*.46]);let ot=[[8,.5,.45],[14,.62,.62],[24,.82,.85],[32,.95,.97],[xt-5,.97,.98]],X=ft.length,W=[],P=[];for(let[st,pt,Lt]of ot)for(let[mt,Y]of ft)W.push(B-mt*pt,st,J+Y*Lt);for(let st=0;st<ot.length-1;st++)for(let pt=0;pt<X;pt++){let Lt=st*X+pt,mt=st*X+(pt+1)%X;P.push(Lt,mt,Lt+X,mt,mt+X,Lt+X)}for(let st=1;st<X-1;st++)P.push(0,st+1,st);let Z=new Fe;Z.setAttribute("position",new fe(W,3)),Z.setIndex(P),Z.computeVertexNormals(),a(Z,o(15987180,{roughness:.25,side:Ee}));let tt=(st,pt,Lt)=>a(new Xe(new Le(ft.map(([mt,Y])=>new Ot(B-1.5-mt*st,-(J+Y*st)))),{depth:Lt,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}).rotateX(-Math.PI/2),f,0,pt);tt(.96,xt-4.4,1.2),tt(.97,xt-1.6,1.4);let it=mi.flush;c([B-1,J-it.w/2,B,J+it.w/2],it.z-it.h/2,it.z+it.h/2,d),c([B-1.5,J-it.w/2+2,B-1,J+2.6],it.z-it.h/2+2,it.z+it.h/2-2,p),c([B-1.5,J+3.2,B-1,J+it.w/2-2],it.z-it.h/2+2,it.z+it.h/2-2,p)}{let{rect:[B,J,K,ct],bottom:xt,top:ft}=mi.vanity,bt=(B+K)/2,ot=[B+5,J+4.5,K-5,ct-10],X=o(3420984,{roughness:.3});u([B+1,J+1,K-1,ct],ot,xt,ft-4,X),u([B,J,K,ct],ot,ft-4,ft,f);let W=new Ie(ot[2]-ot[0],11,ot[3]-ot[1]);a(W,o(15987180,{roughness:.25,side:kn}),(ot[0]+ot[2])/2,ft-5.6,(ot[1]+ot[3])/2).castShadow=!1,a(new Ne(2.6,2.6,.8,24),d,bt,ft-10.6,(ot[1]+ot[3])/2),c([B+1,J+.8,K-1,J+1.1],ft-16.3,ft-15.7,p),h([bt-8,ft-19,J-1],[bt+8,ft-19,J-1],.6,d);for(let P of[-7,7])h([bt+P,ft-19,J-1],[bt+P,ft-19,J+1],.4,d);a(new Ne(2.2,2.4,9,20),d,bt,ft+4.5,ct-5),h([bt,ft+6,ct-5],[bt,ft+5,ct-16],1.1,d),h([bt,ft+9.5,ct-5],[bt,ft+12,ct-11],.8,d)}{let{rect:[B,J,K,ct],h:xt,trays:ft}=mi.shelf,bt=o(13082472,{roughness:.6}),ot=1.8;for(let X of[B,K-ot])c([X,J,X+ot,J+ot],0,xt-ot,bt),c([X,ct-ot,X+ot,ct],0,xt-ot,bt),c([X,J,X+ot,ct],xt-ot,xt,bt);for(let X of ft){let W=[B+ot,J+1,K-ot,ct-1];c(W,X,X+1,p),u(W,[W[0]+1,W[1]+1,W[2]-1,W[3]-1],X+1,X+6,p)}}let y=new Pe;y.userData.tap=["lamp","lustro_wc"],y.userData.wall=[1,mi.mirror.wall],i.add(y);let{x:m,z:g,r:v,hook:T,wall:b}=mi.mirror,R=v-2.6,w=R-.7,x=2.4,S=5,H=B=>B.rotateY(Math.PI);a(new Ne(v-.6,v-.6,x-.2,64).rotateX(Math.PI/2),p,m,g,b-x/2,y),a(H(new zi(R,96)),o(11846087,{roughness:.12}),m,g,b-x,y);let _=new Le().absarc(0,0,v,0,Math.PI*2);_.holes.push(new zn().absarc(0,0,R,0,Math.PI*2,!0)),a(new Xe(_,{depth:S-x+.2,bevelEnabled:!1,curveSegments:64}),p,m,g,b-S,y);let A=new Ne(w,R,S-x-.3,96,1,!0).rotateX(Math.PI/2);A.setAttribute("color",new fe(new Float32Array(A.attributes.position.count*3).fill(1),3)),a(A,new gn({vertexColors:!0,toneMapped:!1,side:Ee}),m,g,b-(S+x)/2+.1,y).castShadow=!1;for(let B of[-1,1])h([m,T,b-1.5],[m+B*v*.86,g+v*.5,b-1.5],.6,p,y);a(new Ne(2.4,2.4,4,24).rotateX(Math.PI/2),p,m,T,b-2,y);let C=document.createElement("canvas");C.width=C.height=256;let E=C.getContext("2d"),O=new Cn(C);O.colorSpace=ge;let V=new ke(H(new zi(w,96)),new gn({map:O,transparent:!0,depthWrite:!1,toneMapped:!1}));V.position.set(m,g,b-x-.15),y.add(V);let k=(B,J,K=1)=>{let ct=J?[new re().setRGB(...J.map(P=>P/255),ge)]:vb,xt=P=>{let Z=P*(ct.length-1),tt=Math.min(Math.floor(Z),Math.max(0,ct.length-2));return ct.length===1?ct[0]:ct[tt].clone().lerp(ct[tt+1],Z-tt)},ft=A.attributes.color,bt=A.attributes.position,ot=new re(14276562);for(let P=0;P<ft.count;P++){let Z=B?xt((Math.atan2(bt.getY(P),bt.getX(P))/(2*Math.PI)+1)%1):ot;ft.setXYZ(P,Z.r,Z.g,Z.b)}if(ft.needsUpdate=!0,V.visible=B,!B)return;E.globalCompositeOperation="source-over",E.clearRect(0,0,256,256);let X=E.createConicGradient(Math.PI,128,128);for(let P=0;P<=12;P++)X.addColorStop(P/12,`#${xt(P/12).getHexString()}`);E.fillStyle=X,E.fillRect(0,0,256,256),E.globalCompositeOperation="destination-in";let W=E.createRadialGradient(128,128,0,128,128,128);W.addColorStop(0,"rgba(0,0,0,.03)"),W.addColorStop(.55,"rgba(0,0,0,.12)"),W.addColorStop(.82,"rgba(0,0,0,.42)"),W.addColorStop(1,"rgba(0,0,0,1)"),E.fillStyle=W,E.fillRect(0,0,256,256),V.material.opacity=.35+.65*K,O.needsUpdate=!0};k(!1),cm({add:a,box:c,rod:h,mat:o});let{x:j,y:D,r:I}=mi.plafon,z=new pe({color:16052974,roughness:.4,transparent:!0,opacity:.45,emissive:0}),$=a(new Ne(I,I-1.5,6,48),z,j,e-4,D);$.castShadow=!1,$.userData.tap=["room","wc"];let N=a(new fn(I,.9,10,64).rotateX(Math.PI/2),o(16052974,{roughness:.4}),j,e-1,D);N.castShadow=!1,N.userData.tap=["room","wc"];let Q=Fn(i,j,e-12,D),U=wh(()=>[...r.values(),...s]);return{setLamp:k,setPlafon:(B,J,K=1)=>{Q.set(B,J,Sb*(.3+.7*K)),U(B?n.eye("wc",1/bb-1):1),z.emissive.setRGB(...J.map(ct=>ct/255),ge),z.emissiveIntensity=B?.6+.6*K:0,z.opacity=B?.8:.45},refreshShadows:Q.refresh}}var za=new nt;function Ci(i,t,e,n,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),a=Math.PI/4;za.copy(t),za[n]=0,za.normalize();let c=.5*o/(o+l),u=1-za.angleTo(i)/a;return Math.sign(za[e])===1?u*c:l/(o+l)+c+c*(1-u)}var os=class i extends Ie{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let a=new nt,c=new nt,u=new nt(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,y=new nt,m=.5/o;for(let g=0,v=0;g<h.length;g+=3,v+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[g+0]=u.x*Math.sign(a.x)+c.x*r,h[g+1]=u.y*Math.sign(a.y)+c.y*r,h[g+2]=u.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:y.set(1,0,0),d[v+0]=Ci(y,c,"z","y",r,n),d[v+1]=1-Ci(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),d[v+0]=1-Ci(y,c,"z","y",r,n),d[v+1]=1-Ci(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),d[v+0]=1-Ci(y,c,"x","z",r,t),d[v+1]=Ci(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),d[v+0]=1-Ci(y,c,"x","z",r,t),d[v+1]=1-Ci(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),d[v+0]=1-Ci(y,c,"x","y",r,t),d[v+1]=1-Ci(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),d[v+0]=Ci(y,c,"x","y",r,t),d[v+1]=1-Ci(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function um(i,t){try{let e=new Intl.DateTimeFormat("en-GB",{hour:"numeric",minute:"numeric",hourCycle:"h23",timeZone:t}).formatToParts(i);return["hour","minute"].map(n=>+e.find(s=>s.type===n).value)}catch{return[i.getHours(),i.getMinutes()]}}var fm=(i,t)=>[i,t].map(e=>String(e).padStart(2,"0")).join(":");var Je=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Cn(n);return s.colorSpace=ge,s.anisotropy=8,s},Mb={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111",":":"000010000010000"},br=new gn({colorWrite:!1,depthWrite:!1});function Jn({root:i,mat:t,wallHeight:e,room:n}){let s=new Map,r=[],o=(_,A)=>{let C=t(_,A);return s.has(C)||s.set(C,C.clone()),s.get(C)},l=(_,A={})=>{let C=new pe({map:_,emissiveMap:_,emissive:0,roughness:.95,...A});return r.push(C),C},a=new Pe;a.userData.tap=["surface",n],i.add(a);let c=(_,A,C=0,E=0,O=0,V=a)=>{let k=new ke(_,A);return k.position.set(C,E,O),k.castShadow=k.receiveShadow=!0,V.add(k),k},u=(..._)=>{for(let A of _)A.userData.tap=["room",n],A.castShadow=!1},h=([_,A,C,E],O,V,k,j=0,D=a)=>c(j?new os(C-_,V-O,E-A,4,j):new Ie(C-_,V-O,E-A),k,(_+C)/2,(O+V)/2,(A+E)/2,D),f=(_,A,C,E,O,V,k,j)=>c(new Ne(_,A,C,28),E,O,V+C/2,k,j),d=(_,A,C,E,O)=>{let V=new nt(..._),k=new nt(...A),j=c(new Ne(C,C,V.distanceTo(k),8),E,0,0,0,O);return j.position.copy(V).add(k).multiplyScalar(.5),j.quaternion.setFromUnitVectors(new nt(0,1,0),k.sub(V).normalize()),j},p=(_,A,C,E,O,V,k,j)=>{let D=new Ue(1,40,24),I=D.attributes.position,z=N=>Math.sign(N)*Math.abs(N)**.45;for(let N=0;N<I.count;N++){let Q=I.getX(N),U=I.getY(N),q=I.getZ(N),B=Math.hypot(Q,q)||1,J=Math.max(Math.abs(Q),Math.abs(q))/B||1,K=Q/B*B**.6/J**.8,ct=q/B*B**.6/J**.8;I.setXYZ(N,K*_/2,z(U)*Math.abs(U)**.35*C/2,ct*A/2),D.attributes.uv.setXY(N,K/2+.5,ct/2+.5)}D.computeVertexNormals();let $=c(D,E,O,V,k);return $.rotation.z=j,$},y=([_,A,C,E],O,V,k,j,D,I)=>{let z=(Q,U,q)=>{let B=new Q,[J,K,ct,xt]=[_+U,A+U,C-U,E-U];return B.moveTo(J+q,K),B.lineTo(ct-q,K),B.quadraticCurveTo(ct,K,ct,K+q),B.lineTo(ct,xt-q),B.quadraticCurveTo(ct,xt,ct-q,xt),B.lineTo(J+q,xt),B.quadraticCurveTo(J,xt,J,xt-q),B.lineTo(J,K+q),B.quadraticCurveTo(J,K,J+q,K),B},$=(Q,U,q)=>c(new Xe(Q,{depth:q-U,bevelEnabled:!1,curveSegments:10}).rotateX(Math.PI/2),I,0,q,0);$(z(Le,.4,D),O,k);let N=z(Le,0,D);N.holes.push(z(zn,j,Math.max(D-j*.4,1))),$(N,O,V)},m=_=>{let A=o(12169896,{roughness:.7});for(let{n:C,at:E,span:[O,V],open:k,color:j,tile:D,joint:I=O}of _){let z=D||o(j,{roughness:.95,side:Ee}),$=k?.[3]||0,N=C==="n"||C==="s",Q=C==="s"||C==="e"?1:-1,U=e-.2,q=[[O,0]];k&&!$&&q.push([k[0],0],[k[0],k[2]??On],[k[1],k[2]??On],[k[1],0]),q.push([V,0],[V,U],[O,U]);let B=Z=>Z.map(tt=>new Ot(...tt)),J=new Le(B(q));$&&J.holes.push(new zn(B([[k[0],$],[k[0],k[2]],[k[1],k[2]],[k[1],$]])));let K=new Ri(J),{position:ct,normal:xt,uv:ft}=K.attributes,bt=E+Q*.4;for(let Z=0;Z<ct.count;Z++){let tt=ct.getX(Z),it=ct.getY(Z);D&&ft.setXY(Z,(tt-I)/D.userData.w,it/D.userData.h),N?(ct.setXYZ(Z,tt,it,bt),xt.setXYZ(Z,0,0,Q)):(ct.setXYZ(Z,bt,it,tt),xt.setXYZ(Z,Q,0,0))}(C==="n"||C==="e")&&K.index.array.reverse();let ot=[N?1:0,E],X=c(K,z);X.castShadow=!1,X.userData.wall=ot;let W=(Z,tt,it,st,pt,Lt)=>{let[mt,Y]=[E,E+Q*it].sort((Xt,Kt)=>Xt-Kt),jt=h(N?[Z,mt,tt,Y]:[mt,Z,Y,tt],st,pt,Lt);jt.castShadow=!1,jt.userData.wall=ot};if(W(O,V,2.5,e-5,e-.3,o(15855596,{roughness:.45})),D)continue;let P=8;for(let[Z,tt]of k&&!$?[[O,k[0]-P],[k[1]+P,V]]:[[O,V]])tt>Z&&W(Z,tt,1.4,.3,6,A)}},g=(_,A,C,E)=>c(new Xe(new Le(_.map(O=>new Ot(...O))),{depth:C-A,bevelEnabled:!1}).rotateX(Math.PI/2),E,0,C,0),v=(_,A,C,E,O,V,k,j,D=1.5)=>{let I=_==="s"||_==="e"?1:-1,z=_==="s"||_==="n",[$,N]=[A+I*.5,A+I*2].sort((q,B)=>q-B);h(z?[C-O/2,$,C+O/2,N]:[$,C-O/2,N,C+O/2],E-V/2,E+V/2,k);let Q=new qe(O-2*D,V-2*D).rotateY({s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[_]),U=A+I*2.1;c(Q,j,z?C:U,E,z?U:C).castShadow=!1},T=(_,A)=>{let C=new Pe;return C.userData.wall=[_,A],a.add(C),C},b=({rod:[_,A],z:C,span:[E,O],bottom:V},k,j,D,I)=>{let z=T(1,k),$=k+j*9,N=C-9,Q=(N-V)/3;d([_,C,$],[A,C,$],1.1,I,z);for(let U of[_,A])c(new Ue(2.4,14,10),I,U,C,$,z);for(let U=0;U<9;U++){let q=E+3+(O-E-6)*U/8;h([q-2.5,$-1.3,q+2.5,$+1.3],N-.5,C+1.3,D,0,z)}for(let U=0;U<3;U++)h([E,$-.6-U*.5,O,$+.6+U*.5],N-(U+1)*Q+.4,N-U*Q,D,0,z);h([E,$-2.6,O,$+2.6],V-3,V+4,D,1.2,z)},R=(_,A,C)=>{h([_-3,C-11,_+3,C+11],A,A+7.6,o(15855596,{roughness:.45}),1);let E=Je(128,40,()=>{});c(new qe(20,6).rotateY(Math.PI/2),new gn({map:E,toneMapped:!1}),_+3.1,A+3.8,C).castShadow=!1;let O=(V,k)=>{let j=E.image.getContext("2d");j.fillStyle="#05070c",j.fillRect(0,0,128,40),j.fillStyle="#31b8ff",[...fm(V,k)].forEach((D,I)=>[...Mb[D]].forEach((z,$)=>z==="1"&&j.fillRect(16+I*20+$%3*5,7+Math.floor($/3)*5,4,4))),j.fillStyle="#ff4a3d",j.fillRect(100,34,18,3),E.needsUpdate=!0};return O(12,0),O},w=(_,A,C,E,O=29)=>{for(let V=0;V<5;V++){let k=V*1.2566+.3,j=_+Math.cos(k)*O,D=A+Math.sin(k)*O;d([_,12,A],[j,7.5,D],1.8,C),c(new Ue(3,12,10),E,j,3.4,D)}f(2.4,2.4,32,C,_,10,A)},x=()=>[...s.values(),...r],S;return{group:a,onWall:T,isLamp:u,mat:o,textured:l,add:c,tub:y,box:h,cyl:f,rod:d,cushion:p,prism:g,picture:v,blind:b,pixelClock:R,starBase:w,paintWalls:m,materials:x,respond:(_,A,C=[])=>{S??=[...x().map(E=>[E,E.color.clone(),!0]),...C.map(E=>[E,E.color.clone(),!1])];for(let[E,O,V]of S)E.color.copy(O).multiplyScalar(_),V&&E.emissive.copy(O).multiply(A)}}}var Pi=(i,t)=>{let e=new re(0,0,0),n=new re;for(let{on:s,rgb:r,power:o}of i)s&&e.add(n.setRGB(...r.map(l=>l/255),ge).multiplyScalar(o*t));return e};function dm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let{onWall:r,mat:o,textured:l,add:a,box:c,cyl:u,rod:h,cushion:f,paintWalls:d,pixelClock:p,materials:y}=Jn({root:i,mat:t,wallHeight:e,room:"sypialnia"}),m=23,g=()=>(m=m*16807%2147483647)/2147483647,v=o(15855596,{roughness:.45}),T=o(4396863,{roughness:.12,metalness:.15}),b=o(12896203,{roughness:.3,metalness:.4}),R=o(1513242,{roughness:.35}),[w,x,S,H]=jn.room;d(jn.walls);{let{y:$,w:N,len:Q,head:U}=jn.bed,q=$-N/2,B=$+N/2,J=S-U,K=J-Q;c([K-4,q-4,J,q],12,36,v),c([K-4,B,J,B+4],12,36,v),c([K-4,q,K,B],12,36,v),c([K+6,q+6,J-6,B-6],.3,12,R),c([K,q,J,B],20,50,o(8358540,{roughness:1}),5),c([J,q+9,S-1,B-9],12,96,T);for(let it of[q-5,B-9])c([J-1,it,S-.5,it+14],.3,98,v);let ct=(it,st,pt,Lt)=>{it.fillStyle="#7d62a8";for(let mt=0;mt<6;mt++)it.save(),it.translate(st,pt),it.rotate(mt*Math.PI/3),it.beginPath(),it.ellipse(Lt*.6,0,Lt*.55,Lt*.22,0,0,7),it.fill(),it.restore()},xt=it=>Je(1024,640,(st,pt,Lt)=>{let mt=0;for(let[Y,jt,Xt]of it){st.fillStyle=jt,st.fillRect(mt*pt,0,(Y-mt)*pt+1,Lt);let Kt=(Y-mt)*pt;if(Xt)for(let Wt=0;Wt<Xt;Wt++){let ht=mt*pt+Kt*(.15+g()*.7),at=Lt*(Wt+.2+g()*.6)/Xt;st.strokeStyle=Xt>6?"rgba(70,52,92,.75)":"rgba(80,50,110,.6)",st.lineWidth=2,st.beginPath(),st.moveTo(ht,at),st.quadraticCurveTo(ht+(g()-.5)*90,at+60,mt*pt+Kt*(.2+g()*.6),Math.min(Lt,at+130)),st.stroke(),Xt>6?ct(st,ht,at,20+g()*9):(st.fillStyle="#d9c9ea",st.beginPath(),st.ellipse(ht,at,9,4,g()*3,0,7),st.fill())}mt=Y}st.globalAlpha=.025;for(let Y=0;Y<40;Y++)st.fillStyle=g()<.5?"#000":"#fff",st.beginPath(),st.ellipse(g()*pt,g()*Lt,30+g()*130,6+g()*16,g()*3,0,7),st.fill();st.globalAlpha=1}),ft="#33285c",bt="#a77fc0",W=l(xt([[.1,ft],[.32,bt,5],[.58,"#4c3a58"],[.86,"#e9e1da",9],[1,ft]])),P=J-38,Z=K-3;for(let[it,st]of[[q-7,$-.5],[$+.5,B+7]]){let pt=P-Z,Lt=st-it,mt=new os(pt,26,Lt,6,7),Y=mt.attributes.position;for(let jt=0;jt<Y.count;jt++){let Xt=Y.getX(jt)/pt,Kt=Y.getZ(jt)/Lt;mt.attributes.uv.setXY(jt,.5-Xt,.5-Kt)}a(mt,W,(Z+P)/2,48,(it+st)/2)}let tt=l(Je(128,128,it=>{it.fillStyle=bt,it.fillRect(0,0,128,128),it.fillStyle=ft,it.fillRect(0,78,128,50)}));for(let it of[-1,1])f(46,74,16,tt,J-22,58,$+it*45,.35)}let _=($,N,Q,U)=>{let q=o(4864562),B=o(11545186,{roughness:.7,side:Ee});u(2.6,2,12,o(14279910,{transparent:!0,opacity:.5,roughness:.1,depthWrite:!1}),$,N,Q).castShadow=!1;let J=[$,N+2,Q];for(let K=1;K<=7;K++){let ct=[$+Math.sin(K*.9)*3-K*.7,N+2+U*K/7,Q+Math.cos(K*1.3)*3];if(h(J,ct,.3,q),J=ct,K>2)for(let xt=0;xt<5;xt++){let ft=xt*1.257+K;a(new Ue(2,10,6).scale(1,.35,.7),B,ct[0]+Math.cos(ft)*2,ct[1],ct[2]+Math.sin(ft)*2).rotation.set(.4,-ft,.3)}}};for(let[$,N]of jn.stands){let{w:Q,d:U,h:q}=jn.stand,B=S-1-U,J=$-Q/2,K=$+Q/2;c([B+1.6,J,S-1,K],2,q-2,v),c([B-.5,J-.5,S-1,K+.5],q-2,q,v),c([B,J+.4,B+1.6,K-.4],q/2+.3,q-2.4,T),c([B,J+.4,B+1.6,K-.4],2.4,q/2-.3,v);for(let bt of[q*.73,q*.28])h([B-1.6,bt,$-8],[B-1.6,bt,$+8],.6,b);let ct=S-17,xt=$-N*3;u(5,5.5,1.5,v,ct,q,xt),u(.7,.7,7,b,ct,q+1.5,xt),u(8,5.5,13,o(15327437,{roughness:.9}),ct,q+8,xt),_(S-9,q,$+N*15,34);let ft=c([S-32,$+N*8-6,S-30.6,$+N*8+6],q,q+17,N>0?o(15129796):o(3811874));if(ft.rotation.z=-.15,N<0){let bt=S-27,ot=$+14;u(3.6,3.6,.6,R,bt,q,ot),a(new fn(3.9,.3,8,40).rotateX(Math.PI/2),o(6253170,{roughness:.3}),bt,q+1,ot),a(new Ue(5,28,18).scale(1,.9,1),o(3422011,{roughness:1}),bt,q+4.9,ot)}}let A;{let{y0:$,y1:N,d:Q,h:U}=jn.chest,q=w+1.5,B=q+Q,J=N-$,K=J*.33;c([q,$,B-1.8,N],2,U-2,v),c([q,$-.6,B+.6,N+.6],U-2,U,v);for(let[X,W]of[[$,$+K],[N-K,N]]){c([B-1.8,X+.3,B,W-.3],2.4,U-2.4,v);let P=(X+W)/2;h([B+1.8,U-13,P-9],[B+1.8,U-13,P+9],.7,b)}let ct=(U-4.8)/4;for(let X=0;X<4;X++){c([B-1.8,$+K+.3,B,N-K-.3],2.4+X*ct+.3,2.4+(X+1)*ct-.3,T);let W=2.4+(X+.72)*ct,P=($+N)/2;h([B+1.8,W,P-10],[B+1.8,W,P+10],.7,b)}let xt=($+N)/2,ft=q+14,{w:bt,h:ot}=jn.tv;c([ft-2,xt-bt/2,ft+1.6,xt+bt/2],U+7,U+7+ot,R),c([ft+1.6,xt-bt/2+1,ft+1.8,xt+bt/2-1],U+8.5,U+6+ot,o(723984,{roughness:.12}));for(let X of[-1,1])h([ft,U+7,xt+X*12],[ft+15,U+.8,xt+X*30],.8,b),h([ft,U+7,xt+X*12],[ft-9,U+.8,xt+X*26],.8,b);c([B-25,xt-24,B-2,xt+24],U,U+.4,o(2828846,{roughness:1})),A=p(B-11,U+.4,xt)}{let $=Je(256,512,(N,Q,U)=>{N.fillStyle="#6d4660",N.fillRect(0,0,Q,U);for(let q=0;q<9e3;q++)N.fillStyle=["rgba(150,108,134,.5)","rgba(62,34,54,.5)","rgba(112,72,98,.6)"][q%3],N.fillRect(g()*Q,g()*U,2,3)});c(jn.rug,.4,2.2,l($,{roughness:1}),.8)}{let{rod:[$,N],z:Q,panels:U}=jn.curtains,q=r(1,x),B=x+11,J=o(15328993,{roughness:1,side:Ee});h([$,Q,B],[N,Q,B],1.2,b,q);for(let K of[$,N])a(new Ue(2.2,16,12),b,K,Q,B,q);for(let[K,ct]of U){let xt=Math.round((ct-K)/11),ft=new qe(ct-K,Q+2,xt*10,1),bt=ft.attributes.position;for(let ot=0;ot<bt.count;ot++)bt.setZ(ot,Math.sin((bt.getX(ot)/(ct-K)+.5)*xt*Math.PI*2)*(bt.getY(ot)>0?3.6:4.8));ft.computeVertexNormals(),a(ft,J,(K+ct)/2,(Q+4)/2+1,B,q)}}{let{x:$,z:N,w:Q,h:U}=jn.picture,q=l(Je(128,176,B=>{B.fillStyle="#e6dcd0",B.fillRect(0,0,128,176),B.fillStyle="rgba(120,80,104,.8)";for(let[J,K,ct]of[[60,60,9],[34,104,12],[98,96,9],[84,136,12]])B.beginPath(),B.ellipse(J,K,ct,ct*.55,.3,0,7),B.fill()}));c([$-Q/2,H-2,$+Q/2,H-.5],N-U/2,N+U/2,o(11041605,{roughness:.4})),a(new qe(Q-3,U-3).rotateY(Math.PI),q,$,N,H-2.1).castShadow=!1;for(let[B,J]of jn.switches)c([B,H-1.6,J,H-.4],101,109,v)}let{x:C,y:E,canopy:O,pendants:V}=jn.chandelier,k=new pe({color:10984075,roughness:.5,transparent:!0,opacity:.35,depthWrite:!1}),j=[a(new Ne(O,O,3,48),k,C,e-3,E),a(new fn(O,.7,8,64).rotateX(Math.PI/2),o(10984075),C,e-3,E)];for(let $ of j)$.castShadow=!1,$.raycast=()=>{};let D=(()=>{let $=[[-11,5.5],[-5,8],[2,8],[8,6],[11,3.5]],N=7,Q=(q,B)=>{let J=(B+q%2/2)/N*Math.PI*2;return new nt(Math.cos(J)*$[q][1],$[q][0],Math.sin(J)*$[q][1])},U=[];for(let q=0;q<$.length;q++)for(let B=0;B<N;B++)U.push([Q(q,B),Q(q,B+1)]),q+1<$.length&&U.push([Q(q,B),Q(q+1,B)],[Q(q,B),Q(q+1,q%2?B+1:B-1)]);return U})(),I={};for(let[$,N]of[["sypialnia_2",jn.chandelier.power2],["sypialnia_1",jn.chandelier.power1]]){let Q=new Pe;Q.userData.tap=["lamp",$],i.add(Q);let U=new pe({color:14203274,roughness:.4,emissive:0}),q=new pe({color:15921128,roughness:.4,emissive:0}),B=V[$];for(let[K,ct,xt]of B){let ft=C+K,bt=E+ct,ot=e-xt;h([ft,e-4,bt],[ft,ot+11,bt],.25,o(13617858),Q).castShadow=!1;let X=new Bi(new Ne(.38,.38,1,5),U,D.length),W=new Rn;D.forEach(([P,Z],tt)=>{W.position.copy(P).add(Z).multiplyScalar(.5),W.scale.set(1,P.distanceTo(Z),1),W.quaternion.setFromUnitVectors(new nt(0,1,0),Z.clone().sub(P).normalize()),W.updateMatrix(),X.setMatrixAt(tt,W.matrix)}),X.position.set(ft,ot,bt),Q.add(X),a(new Ue(12,12,8),br,ft,ot,bt,Q).castShadow=!1,a(new Ue(4.2,20,14),q,ft,ot,bt,Q).castShadow=!1}let J=K=>B.reduce((ct,xt)=>ct+xt[K],0)/B.length;I[$]={bulb:Fn(i,C+J(0),e-J(2),E+J(1)),cage:U,glow:q,power:N,on:!1}}let z=wh(()=>[...y(),s]);return{setTime:A,refreshShadows(){for(let $ of Object.values(I))$.bulb.refresh()},setLamp($,N,Q,U=1){let q=I[$];q.on=N,q.bulb.set(N,Q,q.power*(.3+.7*U)),q.glow.emissive.setRGB(...Q.map(J=>J/255),ge),q.cage.emissive.copy(q.glow.emissive),q.glow.emissiveIntensity=N?1:0,q.cage.emissiveIntensity=N?.35:0;let B=Object.values(I).reduce((J,K)=>J+(K.on?K.power:0),0);z(B?n.eye("sypialnia",B*jn.chandelier.adapt):1)}}}var pm=["sypialnia_2","sypialnia_1"];function as(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new Fe;a.morphTargetsRelative=l;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=i[f].attributes.position.count}a.setIndex(h)}for(let u in r){let h=mm(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let y=0;y<o[u].length;++y)d.push(o[u][y][f]);let p=mm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(p)}}}return a}function mm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?si:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),l=new ci(o,e,n),a=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=a/e;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<e;p++){let y=u.getComponent(f,p);l.setComponent(f+h,p,y)}}else o.set(u.array,a);a+=u.count*e}return s!==void 0&&(l.gpuType=s),l}var wb=new Float64Array(1),A2=new Int32Array(wb.buffer);function gm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=41,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:u,box:h,cyl:f,rod:d,cushion:p,picture:y,blind:m,starBase:g,paintWalls:v,respond:T}=Jn({root:i,mat:t,wallHeight:e,room:"pokoj_pn"}),[b,R,w,x]=Ye.room,S=a(15724011,{roughness:.5}),H=a(14924206,{roughness:.6}),_=a(1776672,{roughness:.55}),A=a(12172223,{roughness:.3,metalness:.4}),C=a(13608563,{roughness:.6});v(Ye.walls);{let[ot,X,W,P]=Ye.sofa,Z=c(Je(64,128,(st,pt,Lt)=>{for(let mt=0;mt<Lt;mt++){let Y=Math.abs(Math.sin(mt/Lt*Math.PI*4))**.6;st.fillStyle=`rgb(${34+44*Y},${40+48*Y},${52+54*Y})`,st.fillRect(0,mt,pt,1)}st.globalAlpha=.1;for(let mt=0;mt<40;mt++)st.fillStyle=o()<.5?"#000":"#cfd6e6",st.fillRect(o()*pt,o()*Lt,12,5)}),{roughness:1});Z.map.wrapS=Z.map.wrapT=An;let tt=st=>{let{position:pt,uv:Lt}=st.geometry.attributes;for(let mt=0;mt<pt.count;mt++)Lt.setXY(mt,pt.getZ(mt)/60,(pt.getX(mt)-pt.getY(mt))/13);return st};tt(h([ot+2,X,W,P],2,42,Z,4)),tt(h([ot+2,X+5,ot+17,P-5],40,74,Z,5));let it=(X+P)/2;for(let st of[-1,1])tt(p(50,82,20,Z,ot+27,63,it+st*42,-1.2)),tt(u(new hr(11,52,8,20).rotateZ(Math.PI/2),Z,ot+52,52,it+st*((P-X)/2-12)))}{let{rect:[ot,X,W,P],h:Z}=Ye.desk;h([ot,X,W,P],Z-2.5,Z,_,1);for(let Kt of[ot+20,W-20])h([Kt-3.5,X+2,Kt+3.5,P-2],.4,3.5,_),h([Kt-4,X+25,Kt+4,X+33],3,Z-2,_);let tt=ot+23,it=X+28,st=17,pt=[];f(st+3,st+4,1.5,S,tt,Z,it),f(st,st-1,10,S,tt,Z+1.5,it);for(let Kt=0;Kt<14;Kt++){let Wt=Kt/14*Math.PI*2,ht=(at,wt)=>new nt(Math.cos(Wt)*at,wt,Math.sin(Wt)*at);pt.push(new Zn(new Mi([ht(st-1,11),ht(st-1,28),ht(st-1,44),ht(st*.8,53),ht(st*.4,58),ht(1,60)]),14,.22,4))}for(let Kt=14;Kt<46;Kt+=4)pt.push(new fn(st-1,.18,4,32).rotateX(Math.PI/2).translate(0,Kt,0));u(as(pt.map(Kt=>Kt.toNonIndexed())),S,tt,Z,it),f(4,5,3,S,tt,Z+59,it),d([tt-st+1,Z+24,it],[tt+st-1,Z+24,it],.7,C);let Lt=W-38,mt=X+22;f(7,7.5,1.5,S,Lt,Z,mt),d([Lt,Z+1,mt],[Lt,Z+32,mt],1,S),h([Lt-20,mt-2.5,Lt+2,mt+2.5],Z+31,Z+33,S,.8);let Y=Kt=>a(Kt,{transparent:!0,opacity:.85,roughness:.25});[15186123,15116740,10476754].forEach((Kt,Wt)=>h([W-25,X+4,W-4,X+32],Z+Wt*9,Z+Wt*9+8.4,Y(Kt),1));let jt=93,Xt=R-1;h([691,Xt-5,701,Xt+5],jt,jt+14,a(16053490,{transparent:!0,opacity:.8})),u(new vs(8,7,4).rotateY(Math.PI/4),S,696,jt+17.5,Xt),f(.8,.8,8,C,724,jt,Xt);for(let Kt=0;Kt<4;Kt++)h([715+Kt*2,Xt-.8,733-Kt*2,Xt+.8],jt+7+Kt*6,jt+13+Kt*6,S);h([752,Xt-6,772,Xt+6],jt,jt+16,a(14258096)),[8367690,14205258,13194828,15328474].forEach((Kt,Wt)=>h([754+Wt*4,Xt-4,757+Wt*4,Xt+4],jt+1,jt+24-Wt*2,a(Kt)))}{let{x:ot,y:X}=Ye.chair;g(ot,X,S,S),h([ot-22,X-22,ot+22,X+20],42,49,a(14258069,{roughness:.9}),3);let W=h([ot-20,X+20,ot+20,X+24],56,96,S,1.9);W.rotation.x=.12,h([ot-3,X+14,ot+3,X+24],42,60,S);for(let P of[-1,1])d([ot+P*21,45,X],[ot+P*26,64,X],1,S),h([ot+P*26-2.5,X-12,ot+P*26+2.5,X+10],64,66.5,S,1);u(new Ne(14,11,34,28,1,!0),a(2237223,{side:Ee}),Ye.desk.rect[2]-42,17.5,Ye.desk.rect[1]+22)}let E=(ot,X,W)=>{d([ot,X,W],[ot-3,X,W],.8,H),u(new Ue(2,14,10).scale(.6,1,1),S,ot-3.4,X,W)},O=([ot,X,W,P],Z)=>{h([ot-1.5,X-1,W,P+1],Z-2.5,Z,H);for(let tt of[X,P-4])for(let it of[ot,W-5])h([it,tt,it+5,tt+4],.3,Z-2.5,S)},V=a(9276298),k=(ot,X,W,P,Z)=>{h([ot+.5,X,ot+1.5,W],P,Z,V),h([ot,X+.4,ot+1.4,W-.4],P+.4,Z-.4,S)};{let ot=Ye.wardrobe.rect,X=Ye.wardrobe.h,[W,P,Z,tt]=ot,it=(P+tt)/2;O(ot,X),h([W+1.5,P+1,Z,tt-1],9,X-2.5,S),k(W+.3,P+4,it,35,X-6),k(W+.3,it,tt-4,35,X-6),k(W+.3,P+4,tt-4,12,32),h([W,P+4,W+1.5,tt-4],32,34,H);for(let st of[-1,1])E(W,98,it+st*6),E(W,22,it+st*26)}{let ot=Ye.chest.rect,X=Ye.chest.h,[W,P,Z,tt]=ot,it=(P+tt)/2;O(ot,X),h([W+1.5,P+1,Z,tt-1],9,X-2.5,S);for(let[Y,jt]of[[P+4,it],[it,tt-4]])for(let[Xt,Kt]of[[31,55],[55,X-4]])k(W+.3,Y,jt,Xt,Kt),E(W,(Xt+Kt)/2,(Y+jt)/2);k(W+.3,P+4,tt-4,11,28),h([W,P+4,W+1.5,tt-4],28,30,H);for(let Y of[-1,1])E(W,19,it+Y*28);let st=104,pt=new Le;pt.moveTo(-st/2,0),pt.lineTo(st/2,0),pt.lineTo(st/2,62),pt.bezierCurveTo(st/2-14,74,34,62,24,72),pt.bezierCurveTo(12,84,-12,84,-24,72),pt.bezierCurveTo(-34,62,-st/2+14,74,-st/2,62),u(new Xe(pt,{depth:1.8,bevelEnabled:!1,curveSegments:20}).rotateY(-Math.PI/2),S,Z-3,X,it).userData.keep=!0;let Lt=new zi(1,48).scale(17,23,1).rotateY(-Math.PI/2);u(Lt,a(11450818,{roughness:.08,metalness:.35}),Z-5,X+40,it);let mt=[15316899,15785082,12034012,9422746,15986664,14252175];for(let Y of[-1,1]){h([Z-18,it+Y*(st/2)-.8,Z-4,it+Y*(st/2)+.8],X,X+60,S);for(let jt of[16,34,50]){u(new Ne(13,13,1.4,20,1,!1,Y>0?Math.PI:-Math.PI/2,Math.PI/2),S,Z-5,X+jt,it+Y*(st/2-1));for(let Xt=0;Xt<2;Xt++){let Kt=7+o()*5;f(1.5,1.6,Kt,a(mt[Math.floor(o()*6)],{roughness:.4}),Z-8-Xt*3,X+jt+.7,it+Y*(st/2-4-Xt*3))}}}for(let[Y,jt]of[[-34,15255245],[4,2763310],[30,15044533]])h([Z-28,it+Y-8,Z-16,it+Y+8],X,X+7,a(jt),1)}{let ot=Ye.shelf.rect,X=Ye.shelf.h,[W,P,Z,tt]=ot;O(ot,X),h([Z-1.5,P,Z,tt],9,X-2,S);for(let st of[P,tt-1.8])h([W,st,Z,st+1.8],6,X-2,S);for(let st of[30,62,84,106])h([W+1,P,Z,tt],st-2,st,S);k(W+.3,P+4,tt-4,10,27);for(let st of[-1,1])E(W,18,(P+tt)/2+st*20);h([W+5,P+5,Z-4,P+36],30,52,a(2068374),2),h([W+5,P+40,Z-4,tt-5],30,52,a(9083445),2);for(let st=0;st<13;st++){let pt=12+o()*7;h([Z-22,P+6+st*3.4,Z-4,P+9+st*3.4],62,62+pt,a([6000442,13589068,4157360,15058250,14253992][st%5]))}[[84,15380934,12],[84,15786692,40],[106,15770938,10],[106,6268632,38],[106,13208122,56]].forEach(([st,pt,Lt])=>h([Z-28,P+Lt,Z-6,P+Lt+15],st,st+12,a(pt),1.5));let it=new Pe;it.position.set(W+20,X,(P+tt)/2),it.rotation.y=-.3,l.add(it),h([-1.5,-36,1.5,36],4,47,_,1,it),h([-7,-12,7,12],0,1,_,0,it),h([-1,-3,1,3],1,5,_,0,it),h([-1.8,-34.5,-1.5,34.5],6,45.5,a(723984,{roughness:.12}),0,it)}{let{rect:[ot,X,W,P],h:Z}=Ye.trolley;for(let tt of[ot,W-2])for(let it of[X,P-2])h([tt,it,tt+2,it+2],.3,Z,C);for(let tt of[10,38,66]){h([ot+1,X+1,W-1,P-1],tt,tt+1.5,S);for(let it of[X+1,P-2.4])h([ot+1,it,W-1,it+1.4],tt,tt+10,S);for(let it of[ot+1,W-2.4])h([it,X+1,it+1.4,P-1],tt,tt+10,S)}h([ot+6,X+5,W-6,P-6],11.5,26,a(14197705),1),h([ot+6,X+5,W-6,P-6],39.5,52,a(14276826),1),[[15311807,9,9],[10121144,20,12],[15326411,13,22]].forEach(([tt,it,st])=>u(new Ue(6,18,14),a(tt,{roughness:1}),ot+it,74,X+st))}{let ot=c(Je(256,420,(mt,Y,jt)=>{mt.fillStyle="#a2a4a6",mt.fillRect(0,0,Y,jt);for(let Xt=0;Xt<700;Xt++)mt.fillStyle=Xt%2?"rgba(200,202,204,.13)":"rgba(112,115,119,.12)",mt.beginPath(),mt.ellipse(o()*Y,o()*jt,6+o()*14,3+o()*6,o()*3,0,7),mt.fill()}),{roughness:1});h(Ye.rug,.4,3,ot,1.2);let{x:X,ys:W,a:P,h:Z}=Ye.tables,tt=P/2,it=c(Je(256,256,mt=>{mt.fillStyle="#d9c3a4",mt.fillRect(0,0,256,256),mt.strokeStyle="rgba(140,110,78,.4)",mt.lineWidth=1.6;for(let Y=5;Y<128;Y+=6)mt.beginPath(),mt.arc(128,128,Y,0,7),mt.stroke()}));W.forEach((mt,Y)=>{h([X-tt,mt-tt,X+tt,mt+tt],Z-1.8,Z,_),h([X-tt,mt-tt,X+tt,mt+tt],3,4.8,_);for(let Xt of[-1,1])h([X-tt,mt+Xt*(tt-.9)-.9,X+tt,mt+Xt*(tt-.9)+.9],3,Z,_);let jt=Y?mt+tt:mt-tt;for(let Xt=0;Xt<9;Xt++)h([X-tt+1+Xt*5,jt-.7,X-tt+4+Xt*5,jt+.7],3.5,Z-2,C);f(20,20,.7,it,X,Z,mt)});let st=W[0]-2,pt=[10230847,13187688,11740238];f(3.4,2.8,15,a(14674670,{transparent:!0,opacity:.45,roughness:.1,depthWrite:!1}),X,Z+.7,st).castShadow=!1;for(let mt=0;mt<7;mt++){let Y=mt?6:0,jt=mt*1.047,Xt=X+Math.cos(jt)*Y,Kt=st+Math.sin(jt)*Y,Wt=Z+(mt?24:27);d([X,Z+3,st],[Xt,Wt,Kt],.3,a(5143109)),u(new fr(4,1),a(pt[mt%3],{roughness:.9,flatShading:!0}),Xt,Wt,Kt)}let Lt=c(Je(64,64,mt=>{mt.fillStyle="#f0ead9",mt.fillRect(0,0,64,64);for(let Y=0;Y<26;Y++){mt.fillStyle=["#2f62b5","#c23a3a","#2f9c77"][Y%3];let jt=Y*2.4,Xt=6+Y;mt.fillRect(29+Math.cos(jt)*Xt,29+Math.sin(jt)*Xt,6,6)}}));f(5.5,5.5,1.4,Lt,X,Z+.7,W[1])}let j={};{let ot=c(Je(512,128,(pt,Lt,mt)=>{pt.fillStyle="#efe6e6",pt.fillRect(0,0,Lt,mt);for(let Y=0;Y<15;Y++){let jt=18+Y*34,Xt=26+Y%3*36;if(pt.fillStyle=["#eba9b8","#cfe3dc","#f0d9b5"][Y%3],Y%3){pt.beginPath();for(let Kt=0;Kt<10;Kt++){let Wt=Kt*Math.PI/5,ht=Kt%2?4:9;pt.lineTo(jt+Math.sin(Wt)*ht,Xt-Math.cos(Wt)*ht)}pt.fill()}else pt.beginPath(),pt.moveTo(jt,Xt-12),pt.quadraticCurveTo(jt+4,Xt+2,jt+15,Xt+10),pt.lineTo(jt-15,Xt+10),pt.quadraticCurveTo(jt-4,Xt+2,jt,Xt-12),pt.fill()}}));m(Ye.blind,R,1,ot,A);let{y:X,z:W,r:P}=Ye.clock,Z=a(13214285,{roughness:.3,metalness:.5}),tt=c(Je(256,256,pt=>{for(let Lt=0;Lt<16;Lt++)pt.fillStyle=Lt%2?"#e3bcc0":"#f4efee",pt.fillRect(Lt*16,0,16,256);pt.fillStyle="#a8843a",pt.font="600 26px system-ui, sans-serif",pt.textAlign="center",pt.textBaseline="middle";for(let Lt=1;Lt<=12;Lt++)pt.fillText(Lt,128+Math.sin(Lt*Math.PI/6)*100,128-Math.cos(Lt*Math.PI/6)*100)}));u(new zi(P-.6,48).rotateY(Math.PI/2),tt,b+2.4,W,X).castShadow=!1,u(new Ne(P,P,1.8,48).rotateZ(Math.PI/2),Z,b+1.4,W,X),u(new fn(P,.9,10,56).rotateY(Math.PI/2),Z,b+2.4,W,X);for(let[pt,Lt]of[["h",8],["m",12.5]])j[pt]=u(new Ne(.35,.35,Lt,8).translate(0,Lt/2,0),Z,b+3,W,X);let it=Ye.poster,st=c(Je(192,264,(pt,Lt,mt)=>{pt.fillStyle="#efe3df",pt.fillRect(0,0,Lt,mt),pt.fillStyle="#8d8763",pt.fillRect(16,18,Lt-32,mt-36),pt.fillStyle="#241f1c";for(let Y=0;Y<150;Y++)pt.beginPath(),pt.ellipse(22+o()*(Lt-44),24+o()*(mt-48),4+o()*4,3+o()*3,o()*3,0,7),pt.fill();pt.fillStyle="#e6b6cf",pt.font="700 27px system-ui, sans-serif",pt.textAlign="center",["MORE","AMOUR","AND","BISOUS","PLEASE"].forEach((Y,jt)=>pt.fillText(Y,Lt/2,68+jt*38))}));y("w",w,it.y,it.z,it.w,it.h,a(14857908,{roughness:.6}),st,2.5);for(let[pt,Lt]of Ye.switches)h([pt,x-1.6,Lt,x-.4],101,109,S)}let D=new Pe;D.userData.tap=["lamp","panele_pn"],i.add(D);let I=new pe({color:15329510,roughness:.5,emissive:0});for(let[ot,X]of Ye.tiles.cells){let{x:W,z:P,a:Z}=Ye.tiles;h([W+ot*Z+.15,x-2.4,W+(ot+1)*Z-.15,x-.5],P+X*Z+.15,P+(X+1)*Z-.15,I,.4,D).castShadow=!1}h([Ye.tiles.x+1,x-2.4,Ye.tiles.x+7,x-.5],Ye.tiles.z-4,Ye.tiles.z,S);let{x:z,y:$,r:N,top:Q,bottom:U}=Ye.lamp,q=new Pe,B=a(15132650,{roughness:.5,side:Ee,flatShading:!0}),J=a(11777209,{roughness:.5,side:Ee,flatShading:!0});{i.add(q),q.userData.tap=["room","pokoj_pn"];let ot=14,X=4,W=(tt,it)=>{let st=(tt+it%2/2)/ot*Math.PI*2;return[Math.cos(st)*N,U+(Q-U)*it/X,Math.sin(st)*N]},P=[],Z=[];for(let tt=0;tt<X;tt++)for(let it=0;it<ot;it++){let st=tt%2;P.push(...W(it,tt),...W(it+st,tt+1),...W(it+1,tt)),Z.push(...W(it,tt+1),...W(it+1,tt+1),...W(it+1-st,tt))}for(let[tt,it]of[[P,B],[Z,J]]){let st=new Fe;st.setAttribute("position",new fe(tt,3)),st.computeVertexNormals(),u(st,it,z,0,$,q)}f(4,4,7,S,z,e-7.5,$,q).castShadow=!1,d([z,Q-12,$],[z,e-5,$],.4,S,q).castShadow=!1}let K=new pe({color:16052974,roughness:.4,emissive:0}),ct=U+13;u(new Ue(4.5,20,14),K,z,ct,$,q).castShadow=!1;let xt={bulb:Fn(i,z,ct,$),on:!1,rgb:[255,255,255],power:0},ft={bulb:Fn(i,Ye.tiles.x+28,Ye.tiles.z+22,x-16),on:!1,rgb:[255,255,255],power:0},bt=(ot,X,W,P,Z,tt)=>{Object.assign(ot,{on:P,rgb:Z,power:W*(.3+.7*tt)}),ot.bulb.set(P,Z,ot.power),X.emissive.setRGB(...Z.map(st=>st/255),ge),X.emissiveIntensity=P?.4+.6*tt:0;let it=[xt,ft].reduce((st,pt)=>st+(pt.on?pt.power:0),0);T(it?n.eye("pokoj_pn",it*Ye.lamp.adapt):1,Pi([xt,ft],.006),[s])};return{setTime(ot,X){j.m.rotation.x=-X*Math.PI/30,j.h.rotation.x=-(ot%12+X/60)*Math.PI/6},refreshShadows(){xt.bulb.refresh(),ft.bulb.refresh()},setCeiling(ot,X,W=1){bt(xt,K,Ye.lamp.power,ot,X,W)},setTiles(ot,X,W=1){bt(ft,I,Ye.tiles.power,ot,X,W)}}}function xm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=77,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:u,box:h,cyl:f,rod:d,prism:p,picture:y,blind:m,pixelClock:g,starBase:v,paintWalls:T,respond:b}=Jn({root:i,mat:t,wallHeight:e,room:"pokoj_pd"}),[R,w,x,S]=en.room,H=a(15526630,{roughness:.5}),_=a(5592410,{roughness:.6}),A=a(3618362,{roughness:.6}),C=a(1579292,{roughness:.5}),E=a(11117723,{roughness:.35,metalness:.4}),O=a(13181995,{roughness:.8}),V=a(2377375,{roughness:.8});T(en.walls);let k={},j=new ii(new Uint8Array([214,212,207,255]),1,1);j.colorSpace=ge,j.needsUpdate=!0;let D=(W,P)=>(k[W]={material:c(j,P)}).material,I=R+.8,z=I+en.depth;for(let[W,[P,Z]]of en.shelves.entries()){let tt=en.corner.h,it=(P+Z)/2;h([I,P,I+1.5,Z],2,tt-2,A);for(let pt of[P,Z-1.8])h([I,pt,z-1.5,pt+1.8],.3,tt-2,_);h([I,P-.4,z+.8,Z+.4],tt-2.5,tt,_);let st=[42,78,122,155];for(let pt of st)h([I,P+1,z-2,Z-1],pt-2,pt,_);h([z-2,P+.4,z,Z-.4],2,40,H),h([z,it-15,z+2.4,it+15],30,36,A),st.forEach((pt,Lt)=>{let mt=P+5;for(;mt<Z-8;){let Y=W?2+o()*2:5+o()*7,jt=W?16+o()*8:5+o()*13;h([I+6,mt,I+(W?20:17+o()*9),mt+Y],pt,pt+jt,a((W?[2303534,13059901,15328474,3112847,14197306,3495055]:[7303799,5016133,9067062,3895216,14251823,12172480])[Math.floor(o()*6)])),mt+=Y+(W?.3:2+o()*6),W&&o()<.07*(Lt+1)&&(mt+=9)}})}let $,N=(W,P,Z,tt,it,st,pt)=>{let Lt=(P+Z)/2,mt=(it-tt)/st;for(let[Y,jt]of[[P,Lt],[Lt,Z]])for(let Xt=0;Xt<st;Xt++)h([Y+.3,pt,jt-.3,pt+1.8],tt+Xt*mt+.35,tt+(Xt+1)*mt-.35,H,0,W)},Q=(W,P,Z)=>{let tt=new Pe;return tt.position.set(W,0,P),tt.rotation.y=Z,l.add(tt),tt};{let{y0:W,y1:P,h:Z}=en.chest,tt=(W+P)/2,it=(P-W)/2;h([I,W,z-2,P],.3,Z-2.5,A),h([I,W,z+.8,P],Z-2.5,Z,_);let st=Q(z-2,tt,Math.PI/2);N(st,-it,it,2,Z-3,3,0);for(let mt of[-1,1])h([mt*4-3.4,1.8,mt*4+3.4,4],61,93,A,0,st);let pt=I+14,Lt=en.tv;h([pt-2,tt-Lt.w/2,pt+1.6,tt+Lt.w/2],Z+5,Z+5+Lt.h,C,1),h([pt-9,tt-22,pt+11,tt+22],Z,Z+1.2,C),h([pt-1.5,tt-5,pt+1,tt+5],Z+1,Z+6,C),h([pt+1.6,tt-Lt.w/2+3,pt+1.8,tt+Lt.w/2-3],Z+9,Z+2+Lt.h,a(723984,{roughness:.1})),$=g(z-9,Z,tt+2)}{let{x:W,y:P,d:Z,h:tt}=en.corner,it=R+.8,st=w+.8,pt=it+Z,Lt=[[it,st],[W,st],[W,st+Z],[pt,P],[it,P]];p(Lt,.3,tt-2.5,A),p(Lt.map(([at,wt])=>[at+(at>it?.8:0),wt]),tt-2.5,tt,_);let mt=pt,Y=P,jt=W,Xt=st+Z,Kt=Math.hypot(jt-mt,Xt-Y),Wt=Q((mt+jt)/2,(Y+Xt)/2,Math.atan2(Y-Xt,jt-mt));N(Wt,-Kt/2+.6,Kt/2-.6,2,tt-3,5,0);for(let at of[-1,1])h([at*4-3.4,1.8,at*4+3.4,4],62,93,A,0,Wt);let ht=(at,wt,L,M,rt,Pt)=>{let dt=new qe(wt,rt-M,24,1),Dt=dt.attributes.position;for(let Mt=0;Mt<Dt.count;Mt++)Dt.setZ(Mt,Pt(Dt.getX(Mt)+L));dt.computeVertexNormals();let Nt=u(dt,D(at,{alphaTest:.5,roughness:.9}),L,(M+rt)/2,0,Wt);Nt.castShadow=!1,Nt.visible=!1,k[at].mesh=Nt};ht("szalik",26,-Kt/2+21.5,104,194,()=>2.4),ht("koszulka",68,20,90,194,at=>2.6+3*Math.max(0,Math.cos((at-18)/30*Math.PI/2)))}{let{rect:[W,P,Z,tt],h:it}=en.desk;h([W,P,Z,tt],it-2.5,it,C,1);for(let ht of[W+14,Z-14])h([ht-3.5,P+2,ht+3.5,tt-2],.4,3.5,C),h([ht-4,P+22,ht+4,P+30],3,it-2,C);let st=W+76;h([st-31,P+14,st+31,P+17],it+5,it+38,C,.8),h([st-30,P+17,st+30,P+17.3],it+6.5,it+37,a(789777,{roughness:.12})),h([st-12,P+6,st+12,P+24],it,it+1,A),h([st-2.5,P+12,st+2.5,P+15],it+1,it+12,A);let pt=a(4869460,{roughness:.4,metalness:.25}),Lt=W+25,mt=P+15,Y=it+2.4,jt=(ht,at=.75)=>new gn({color:new re().setHSL(ht*.83,.9,.5).multiplyScalar(at)});h([Lt-15,mt+1,Lt+15,mt+23],it,Y,C,.8),h([Lt-17.7,mt,Lt+17.7,mt+25.9],Y,Y+2.2,pt,.7);for(let ht=0;ht<15;ht++){let at=Lt-16+ht*2.15,wt=jt(ht/14);h([at,mt+6.2,at+2.1,mt+16.6],Y+2.2,Y+2.35,wt).castShadow=!1;for(let L=0;L<5;L++)h([at+.25,mt+6.4+L*2.05,at+1.85,mt+8+L*2.05],Y+2.35,Y+2.7,C);h([Lt-17+ht*2.27,mt+25.7,Lt-14.8+ht*2.27,mt+26.2],Y+.3,Y+1,jt(ht/14,1)).castShadow=!1}h([Lt-6,mt+17.8,Lt+5,mt+24.4],Y+2.2,Y+2.35,a(3685185,{roughness:.3}));let Xt=new Pe;Xt.position.set(Lt,Y+2,mt+2.4),Xt.rotation.x=-.32,l.add(Xt);for(let[ht,at,wt,L,M]of[[35.4,23,.8,0,pt],[34.6,20.6,.2,.45,a(1316895,{roughness:.12})]])u(new Ie(ht,at,wt),M,0,12,L,Xt);h([st-25,P+30,st+18,P+44],it,it+2.4,a(2368810),.8);for(let ht=0;ht<4;ht++)for(let at=0;at<14;at++)h([st-24+at*2.95,P+31+ht*3.1,st-21.6+at*2.95,P+33.5+ht*3.1],it+2.4,it+3,A);h([Z-28,P+27,Z-1,P+57],it,it+.4,O,0),h([Z-27.2,P+27.8,Z-1.8,P+56.2],it+.1,it+.6,a(2302246,{roughness:1})),u(new Ue(1,16,10).scale(3,1.8,5),A,Z-14,it+1.6,P+41);let Kt=W+6,Wt=P+8;d([Kt,it,Wt],[Kt,it+52,Wt],1,C),d([Kt,it+52,Wt],[Kt+6,it+78,Wt+12],1,C),d([Kt+6,it+78,Wt+12],[Kt+20,it+74,Wt+34],1.4,C)}{let{x:W,y:P}=en.chair,Z=a(1908001,{roughness:.4});v(W,P,C,A,32),h([W-26,P-26,W+26,P+22],42,52,Z,4);for(let it of[-1,1])h([W+it*31-3.5,P-14,W+it*31+3.5,P+12],64,67,C,1.2),d([W+it*26,47,P],[W+it*31,64,P],1.6,C);let tt=it=>new Le([[-18,0],[18,0],[25,26],[25,46],[16,58],[15,78],[9,84],[-9,84],[-15,78],[-16,58],[-25,46],[-25,26]].map(([st,pt])=>new Ot(st*it,42+(pt-42)*it)));for(let[it,st,pt,Lt]of[[1,5,H,1.5],[.955,8,Z,0]]){let mt=u(new Xe(tt(it),{depth:st,bevelEnabled:!1}),pt,W,48,P+19+Lt);mt.rotation.x=.16}}{let{xs:W,z:P,w:Z,h:tt}=en.posters;W.forEach((it,st)=>y("s",w,it,P,Z,tt,H,D(`plakat_${st+1}`,{roughness:.6}),.2));for(let[it,st]of en.switches)h([it,w+.4,st,w+1.6],110,118,H)}{let[W,P,Z,tt]=en.sofa,it=a(10397101,{roughness:1}),st=7;for(let[Lt,mt]of[[P,P+st],[tt-st,tt]])h([W,Lt,Z-8,mt],1,60,it,3);h([W+5,P+st,Z-4,tt-st],3,43,it,3);let pt=(tt-P-2*st)/3;for(let Lt=0;Lt<3;Lt++)for(let[mt,Y,jt]of[[43,60,0],[59,77,3]])h([Z-24+jt,P+st+Lt*pt,Z-5,P+st+(Lt+1)*pt],mt,Y,it,4);h([Z-7,P+6,Z-1,tt-3],3,78,it,2),h([W+3.5,P+st+2,Z-22,tt-st-1],30,45,a(3816769,{roughness:1}),2.5)}{let{y:W,z:P,w:Z,h:tt}=en.graffiti;y("w",x,W,P,Z,tt,H,D("obraz",{roughness:.35}),.2)}{let W=c(Je(256,256,mt=>{mt.fillStyle="#1c1c1f",mt.fillRect(0,0,256,256);for(let Y=0;Y<3e3;Y++)mt.fillStyle=Y%2?"rgba(70,70,76,.28)":"rgba(0,0,0,.3)",mt.fillRect(o()*256,o()*256,2,5)}),{roughness:1});f(en.rug.r,en.rug.r,2.6,W,en.rug.x,.4,en.rug.y);let{x:P,y:Z,a:tt,h:it}=en.table,st=tt/2,pt=1.1;h([P-st,Z-st,P+st,Z+st],it-2.5,it,a(2303533,{roughness:.35}));for(let mt of[-1,1]){for(let Y of[-1,1])h([P+mt*(st-pt)-pt,Z+Y*(st-pt)-pt,P+mt*(st-pt)+pt,Z+Y*(st-pt)+pt],3,it-2,C);h([P-st,Z+mt*(st-pt)-pt,P+st,Z+mt*(st-pt)+pt],3,5,C),h([P+mt*(st-pt)-pt,Z-st,P+mt*(st-pt)+pt,Z+st],3,5,C)}let Lt=c(Je(512,512,mt=>{mt.clearRect(0,0,512,512),mt.lineWidth=4;for(let Y=0;Y<150;Y++){let jt=o()*6.283,Xt=jt+.5+o()*1.3,Kt=60+o()*185,Wt=40+o()*205;mt.strokeStyle=Y%3?"#cbb8a6":"#efe8df",mt.beginPath(),mt.moveTo(256+Math.cos(jt)*Kt,256+Math.sin(jt)*Kt),mt.quadraticCurveTo(256+Math.cos((jt+Xt)/2)*235,256+Math.sin((jt+Xt)/2)*235,256+Math.cos(Xt)*Wt,256+Math.sin(Xt)*Wt),mt.stroke()}for(let Y of[40,120,190,246])mt.beginPath(),mt.arc(256,256,Y,0,7),mt.stroke()}),{alphaTest:.4,side:Ee});u(new zi(21,48).rotateX(-Math.PI/2),Lt,P,it+.5,Z).castShadow=!1,u(new Ne(11.5,9.5,32,28,1,!0),a(2237223,{side:Ee}),en.basket.x,16.4,en.basket.y),m(en.blind,S,-1,a(4880299,{roughness:1}),E)}let U=new Pe;U.userData.tap=["lamp","pasek_pd"],i.add(U);let q=new pe({color:15132392,roughness:.6,emissive:0});{let{x:W,y:P}=en.strip,Z=e-.4,tt=u(new Ie(1.6,Z,2.6),q,W,Z/2+.2,P,U);tt.rotation.y=Math.PI/4,tt.castShadow=!1,u(new Ie(20,Z,20),br,W-7,Z/2+.2,P-7,U).castShadow=!1}let B=en.lamp,J=new Pe;J.userData.tap=["room","pokoj_pd"],i.add(J);let K=new pe({color:16052714,roughness:.4,emissive:0});{let W=a(10719352,{roughness:.4,metalness:.35}),P=[];P.push(f(8,8,3.5,W,B.x,e-4,B.y,J),d([B.x,B.z+34,B.y],[B.x,e-3,B.y],.5,E,J)),P.push(f(7.5,9,13,W,B.x,B.z+20,B.y,J));for(let tt=0;tt<4;tt++)P.push(u(new fn(8.6,.8,8,32).rotateX(Math.PI/2),W,B.x,B.z+22+tt*3,B.y,J));let Z=[[0,-16],[7,-14.5],[12.5,-10],[15.5,-3],[15.5,3],[12.5,10],[9.5,15],[8.5,21]].map(tt=>new Ot(...tt));P.push(u(new Ms(new Ss(Z).getPoints(36),40),new pe({color:15265778,transparent:!0,opacity:.28,roughness:.05,side:Ee,depthWrite:!1}),B.x,B.z,B.y,J));for(let tt=0;tt<26;tt++){let it=()=>{let Lt=o()*6.283,mt=o()*2-1,Y=11*Math.sqrt(1-mt*mt);return[B.x+Math.cos(Lt)*Y,B.z+mt*11,B.y+Math.sin(Lt)*Y]},st=it(),pt=it();P.push(d(st,st.map((Lt,mt)=>Lt+(pt[mt]-Lt)*.45),.13,E,J))}P.push(u(new Ue(5,20,16),K,B.x,B.z,B.y,J));for(let tt of P)tt.castShadow=!1}let ct={bulb:Fn(i,B.x,B.z,B.y),on:!1,rgb:[255,255,255],power:0},xt={bulb:Fn(i,en.strip.x-13,e/2,en.strip.y-13),on:!1,rgb:[255,255,255],power:0},ft=(W,P,Z,tt,it,st)=>{Object.assign(W,{on:tt,rgb:it,power:Z*(.3+.7*st)}),W.bulb.set(tt,it,W.power),P.emissive.setRGB(...it.map(pt=>pt/255),ge),P.emissiveIntensity=tt?.4+.6*st:0,bt()},bt=()=>{let W=[ct,xt].reduce((P,Z)=>P+(Z.on?Z.power:0),0);b(W?n.eye("pokoj_pd",W*B.adapt):1,Pi([ct,xt],.004),[s])},ot=null,X=W=>{ot?.image.height!==W?.length&&(ot?.dispose(),ot=W&&new ii(new Uint8Array(W.length*4),1,W.length),ot&&(ot.colorSpace=ge,ot.magFilter=ot.minFilter=mn),!q.emissiveMap!=!ot&&(q.needsUpdate=!0),q.emissiveMap=ot),q.color.set(W?2763308:15132392),W&&(W.forEach((P,Z)=>ot.image.data.set([...P,255],Z*4)),ot.needsUpdate=!0)};return{setTime:$,setPicture(W,P){let{material:Z,mesh:tt}=k[W];Z.map=Z.emissiveMap=P,tt&&(tt.visible=!0)},refreshShadows(){ct.bulb.refresh(),xt.bulb.refresh()},setCeiling(W,P,Z=1){ft(ct,K,B.power,W,P,Z)},adapt:bt,setStrip(W,P,Z=1){X(null),ft(xt,q,en.strip.power,W,P,Z)},setLeds(W){xt.on||ft(xt,q,en.strip.power,!0,[255,255,255],1),X(W),q.emissive.set(16777215),q.emissiveIntensity=1;let P=[0,1,2].map(tt=>W.reduce((it,st)=>it+st[tt],0)/W.length),Z=Math.max(...P);xt.rgb=Z?P.map(tt=>tt*255/Z):[0,0,0],xt.power=en.strip.power*Math.min(1,Z/128),xt.bulb.tint(xt.rgb,xt.power),bt()}}}function _m({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=53,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,tub:u,box:h,cyl:f,rod:d,paintWalls:p,respond:y,isLamp:m}=Jn({root:i,mat:t,wallHeight:e,room:"lazienka"}),[g,v,T,b]=Dn.room,R=l(16118767,{roughness:.2}),w=l(15855596,{roughness:.3}),x=l(13027789,{roughness:.25,metalness:.3}),S=l(13672524,{roughness:.3,metalness:.25}),H=l(1842206,{roughness:.5}),_=l(13673062,{roughness:.6}),A=({base:N,joint:Q,vein:U,waves:q})=>{let B=a(Je(1080,1620,(J,K,ct)=>{let xt=K/2,ft=ct/9;for(let bt=0;bt<2;bt++)for(let ot=0;ot<9;ot++){let X=bt*xt,W=ot*ft;J.save(),J.beginPath(),J.rect(X,W,xt,ft),J.clip(),J.fillStyle=N,J.fillRect(X,W,xt,ft);for(let P=0;P<10;P++){J.save(),J.translate(X+o()*xt,W+o()*ft),J.scale(xt*(.1+o()*.2),ft*(.2+o()*.4));let Z=J.createRadialGradient(0,0,0,0,0,1),tt=o()<.5?"60,50,46":"255,250,244";Z.addColorStop(0,`rgba(${tt},.05)`),Z.addColorStop(1,`rgba(${tt},0)`),J.fillStyle=Z,J.fillRect(-1,-1,2,2),J.restore()}for(let P=0;P<U.n;P++){let Z=X+o()*xt,tt=W+o()*ft;J.strokeStyle=P%5?U.color:U.warm,J.lineWidth=.8+o()*1.6,J.beginPath(),J.moveTo(Z,tt);for(let it=0;it<7;it++)Z+=8+o()*22,tt+=o()*44-20,J.lineTo(Z,tt);J.stroke()}if(q)for(let P=0;P<8;P++){let Z=X+o()*xt,tt=W+ft*(.3+o()*.6);J.strokeStyle="rgba(120,112,106,.2)",J.lineWidth=4,J.beginPath(),J.moveTo(Z-34,tt+34),J.lineTo(Z,tt),J.lineTo(Z+34,tt+34),J.stroke()}J.restore()}J.fillStyle=Q;for(let bt=0;bt<=9;bt++)J.fillRect(0,bt*ft-1.5,K,3);for(let bt=0;bt<=2;bt++)J.fillRect(bt*xt-1.5,0,3,ct)}),{roughness:.35,side:Ee});return B.map.wrapS=B.map.wrapT=An,B.userData={w:180,h:270},B},C={base:"#dedad5",joint:"#8d857d",vein:{n:2,color:"rgba(255,255,255,.5)",warm:"rgba(170,160,150,.35)"}},E=A(C),O=A({...C,waves:!0}),V=A({base:"#635957",joint:"#3d3634",vein:{n:7,color:"rgba(214,206,202,.42)",warm:"rgba(196,142,104,.55)"}});p(Dn.walls.map(N=>({...N,tile:N.dark?V:N.n==="w"?O:E})));let k=l(9069895,{roughness:.25}),j=Dn.band;for(let{n:N,at:Q,span:[U,q],open:B}of Dn.walls)for(let[J,K]of B&&!B[3]?[[U,B[0]-6],[B[1]+6,q]]:[[U,q]]){let ct=N==="s"||N==="e"?[Q+.3,Q+.9]:[Q-.9,Q-.3];h(N==="s"||N==="n"?[J,ct[0],K,ct[1]]:[ct[0],J,ct[1],K],j,j+2,k).castShadow=!1}let D=(N,Q,U)=>{let q=h(N,Q,U,E),{position:B,uv:J,normal:K}=q.geometry.attributes;for(let ct=0;ct<B.count;ct++)J.setXY(ct,((Math.abs(K.getX(ct))>.5?B.getZ(ct):B.getX(ct))+30)/180,(Math.abs(K.getY(ct))>.5?B.getZ(ct)+14:B.getY(ct)+(U-Q)/2)/270);return q};{let{rect:[N,Q,U,q],h:B}=Dn.bath,J=[N,Q,U,q];D([N,q-3,T-.5,q-.8],.3,B-3.4),D([U,Q,T-.5,q-3],.3,B-2),u(J,6,B,17,6,9,R),f(3,3,.8,x,U-34,17,(Q+q)/2);let K=c(new Ne(3.4,3.4,1,24).rotateZ(Math.PI/2),x,N+6.4,B-11,(Q+q)/2);K.castShadow=!1;let{x:ct,shower:xt,z:ft}=Dn.mixer;h([ct-14,v+3,ct+14,v+8],ft-2.5,ft+2.5,S,.8);for(let ot of[-1,1])h([ct+ot*9-3,v+.5,ct+ot*9+3,v+4],ft-3,ft+3,S);h([ct-2,v+7,ct+2,v+19],ft-4.6,ft-2.6,S),h([xt-2,v+.5,xt+2,v+5],ft+4,ft+9,S),d([xt,ft-2,v+6],[xt,ft+20,v+9],1.1,S),h([xt-3,v+7,xt+3,v+11],ft+18,ft+27,S,1);let bt=[[xt,ft-2,v+6],[xt-3,ft-26,v+14],[xt+2,B-34,v+26],[xt+15,B-33,v+28],[ct-4,ft-28,v+13],[ct-3,ft-3,v+6]];c(new Zn(new Mi(bt.map(ot=>new nt(...ot))),48,.7,8),S)}{let{rect:[N,Q,U,q],bottom:B,top:J}=Dn.vanity,K=(Q+q)/2,ct=a(Je(256,256,X=>{X.fillStyle="#8f8a84",X.fillRect(0,0,256,256);for(let W=0;W<400;W++)X.fillStyle=W%2?"rgba(200,195,188,.12)":"rgba(70,64,58,.12)",X.beginPath(),X.ellipse(o()*256,o()*256,3+o()*16,2+o()*9,o()*3,0,7),X.fill()}),{roughness:.7});h([N+2,Q,U,q],B,J-3,ct),h([N-.5,Q-.5,U,q+.5],J-3,J,ct);let xt=(B+J-3)/2;for(let[X,W]of[[B,xt-.4],[xt+.4,J-3.4]]){h([N,Q+.3,N+2,q-.3],X,W,w);let P=W-7;d([N-3,P,K-13],[N-3,P,K+13],.7,x);for(let Z of[-12,12])h([N-3,K+Z-1,N,K+Z+1],P-.7,P+.7,x)}u([N+4,K-25,N+38,K+25],J,J+14,J+3,1.6,9,R),f(3,3,1,x,N+22,J+3,K),h([U-7,K-2.2,U-2.6,K+2.2],J,J+29,S,.4),h([U-20,K-2,U-3,K+2],J+21,J+23.4,S,.4),h([U-9,K-2,U-3,K+2],J+29.6,J+31,S,.4);let ft=q-9,bt=U-14;f(4,4,12,l(12163682,{roughness:.2,transparent:!0,opacity:.85}),bt,J,ft),f(1.4,2.2,3,S,bt,J+12,ft),d([bt,J+14,ft],[bt,J+19,ft],.6,S),d([bt,J+19,ft],[bt-6,J+19,ft],.6,S);let ot=Dn.mirror;h([T-3,ot.y-ot.w/2,T-.5,ot.y+ot.w/2],ot.z-ot.h/2,ot.z+ot.h/2,x),h([T-3.3,ot.y-ot.w/2+.4,T-3,ot.y+ot.w/2-.4],ot.z-ot.h/2+.4,ot.z+ot.h/2-.4,l(11977416,{roughness:.08}));for(let[X,W]of Dn.switches)h([T-1.6,X,T-.4,W],101,109,w)}{let{rect:[N,Q,U,q],h:B}=Dn.cistern,{y:J,len:K,width:ct,top:xt}=Dn.toilet;D([N,Q,U,q],.3,B);for(let P of[Q,q])h([U-.5,P-.5,U+.4,P+.5],.3,B,k);h([U-.5,Q,U+.4,q],B-.6,B+.3,k),h([U,J-12,U+1,J+12],85,101,w,.4),h([U+1,J-8,U+1.4,J+4],91,95,R),h([U+1,J+4.6,U+1.4,J+8.6],91,95,R);let ft=K*.42,bt=P=>{let Z=new Le;return Z.moveTo(0,-ct*.46*P),Z.lineTo(ft*P,-ct/2*P),Z.absellipse(ft*P,0,(K-ft)*P,ct/2*P,-Math.PI/2,Math.PI/2),Z.lineTo(0,ct*.46*P),Z.closePath(),Z},ot=(P,Z,tt,it)=>c(new Xe(bt(P),{depth:tt-Z,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2),it,U+.6,tt,J);for(let P=0;P<10;P++){let Z=P/9;ot(.55+.43*Math.sin(Z*Math.PI/2),9+Z*27,12.2+Z*27,R)}ot(1,xt-3.4,xt-1.8,w),ot(1.01,xt-1.4,xt+.6,w),f(5.5,5.5,7,l(11022922,{roughness:.3}),N+11,B+.3,J+4),f(5.8,5.8,1.2,S,N+11,B+7.3,J+4);let{x:X,y:W}=Dn.paper;d([X,1,W],[X,66,W],.5,S),c(new fn(8,.5,8,28).rotateX(Math.PI/2),S,X,1.4,W),c(new fn(6.6,.4,8,28).rotateX(Math.PI/2),S,X,32,W),f(5.4,5.4,10,w,X,2,W),c(new Ne(5.4,5.4,10,28).rotateX(Math.PI/2),w,X+4,56,W)}{let{rect:[N,Q,U,q],h:B}=Dn.rack;for(let W of[N,U-2.4])for(let P of[Q,q-2.4])h([W,P,W+2.4,P+2.4],.3,B,_);for(let W of[14,46,B-2]){for(let P of[Q+.4,q-2])h([N,P,U,P+1.6],W-2.6,W,_);for(let P=0;P<6;P++)h([N+1+P*5.2,Q,N+4.4+P*5.2,q],W,W+1.4,_)}h([N+4,Q+5,U-4,q-5],15.4,34,w,1);let J=(N+U)/2,K=(Q+q)/2,ct=[];f(6.5,5,11,H,J,B-.6,K);for(let W=0;W<70;W++){let P=o()*6.283,Z=5+o()*17,tt=30+o()*26,it=(st,pt)=>new nt(Math.max(g+2-J,Math.cos(P)*Z*st),pt*tt,Math.sin(P)*Z*st);ct.push(new Zn(new Mi([it(.12,0),it(.3,.55),it(1,1-Z/90)]),6,.32,4))}c(as(ct),l(5929541,{roughness:.9}),J,B+9,K);let[xt,ft,bt,ot]=Dn.rug,X=l(1918807,{roughness:1});h(Dn.rug,.4,1.8,X,.5);for(let W=ft+2.6;W<ot-1;W+=4.2)h([xt+1,W-1.7,bt-1,W+1.7],1,3,X,.95)}{let{rect:[N,Q,U,q],h:B,glass:J,column:K}=Dn.shower;u([N,Q,U,q],.3,B,2.4,4,3,R),f(5,5,.6,x,N+45,2.4,Q+45);let ct=l(12572378,{transparent:!0,opacity:.2,roughness:.05,depthWrite:!1});for(let ot of[[U-2.4,Q+2,U-1.8,q-2],[N+2,Q+1.8,U-2,Q+2.4]])h(ot,B+1,J,ct).castShadow=!1;for(let[ot,X]of[[U-2,q-2],[N+1.4,Q+2],[U-2,Q+2]])h([ot-1.3,X-1.3,ot+1.3,X+1.3],B,J,x);let xt=(N+U)/2,ft=(Q+q)/2;h([xt-.5,Q+1.5,xt+.5,Q+2.7],B+1,J,x),h([U-2.7,ft-.5,U-1.5,ft+.5],B+1,J,x);for(let ot of[0,1])h(ot?[U-3,Q+1,U-1,q]:[N,Q+1,U-1,Q+3],B,B+1.6,x);c(new Ue(1.8,16,12),x,U-.6,105,Q+14),c(new Ue(1.8,16,12),x,U-14,105,Q+.4);let bt=b-6;d([K,100,bt],[K,212,bt],1.1,x),h([K-14,bt-2.2,K+14,bt+2.2],98,102.4,x,1.6);for(let ot of[-8,8])d([K+ot,100,bt],[K+ot,100,b-.5],1.6,x);c(new Zn(new Mi([[K,211,bt],[K,219,bt-5],[K,220,bt-22],[K,217,bt-33],[K,207,bt-36]].map(ot=>new nt(...ot))),24,1.1,10),x),f(12,12.5,1.4,x,K,205,bt-36),d([K,190,bt],[K,190,b-.5],1,x),d([K-2,124,bt-3],[K+3,130,bt-12],1.2,x),c(new Ne(5,4.4,2,24).rotateX(1),x,K+3,129,bt-14)}{let Q=g-4,U=l(5583420,{roughness:.7}),q=l(5008198,{roughness:.8});f(5.5,4.6,10,H,Q,163,366);for(let B=0;B<6;B++){let J=B*1.05,K=7+B%3*3;c(new Ue(1,14,10).scale(6.5,.7,3.6),B%2?U:q,Q+Math.cos(J)*4,177+K,366+Math.sin(J)*K).rotation.set(0,-J,.6),d([Q,172,366],[Q+Math.cos(J)*3,176+K,366+Math.sin(J)*(K-2)],.35,q)}f(5.2,5.2,11,w,Q,163,342);for(let B=0;B<9;B++)c(new fr(2.4,1),B%3?R:q,Q+Math.cos(B*2.4)*3.6,163+12.5+B%2*1.5,342+Math.sin(B*2.4)*3.6);for(let B of[323,402]){f(3.8,3.4,6,w,Q,163,B);for(let J=0;J<9;J++)d([Q,168,B],[Q+Math.cos(J*.7)*2.6,176+J%3*2,B+Math.sin(J*.7)*2.6],.5,J%3?l(9404334):q)}}let I=new pe({color:16118508,roughness:.4,emissive:0});for(let[N,Q]of Dn.pendants){let U=[],q=[[4,0],[11,-17],[7.5,-25]];for(let K=0;K<12;K++){let ct=K/12*6.283,xt=([ft,bt])=>new nt(Math.cos(ct)*ft,bt,Math.sin(ct)*ft);for(let ft=0;ft<2;ft++)U.push(new Zn(new bs(xt(q[ft]),xt(q[ft+1])),1,.35,5))}for(let[K,ct]of[q[0],q[2]])U.push(new fn(K,.45,6,32).rotateX(Math.PI/2).translate(0,ct,0));let B=216,J=[c(as(U),S,N,B,Q),f(3,3,9,S,N,B-8,Q),d([N,B,Q],[N,e-4,Q],.5,H),f(6,6,3,H,N,e-4.5,Q),c(new Ue(4,20,16),I,N,B-14,Q)];m(...J)}let z=Dn.lamp,$=Fn(i,z.x,z.z,z.y);return{refreshShadows:$.refresh,setCeiling(N,Q,U=1){let q=z.power*(.3+.7*U);$.set(N,Q,q),I.emissive.setRGB(...Q.map(B=>B/255),ge),I.emissiveIntensity=N?.4+.6*U:0,y(N?n.eye("lazienka",q*z.adapt):1,Pi([{on:N,rgb:Q,power:q}],.005),[s])}}}function ym({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=87,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,box:u,cyl:h,rod:f,paintWalls:d,respond:p,isLamp:y}=Jn({root:i,mat:t,wallHeight:e,room:"wiatrolap"}),[m,,g,v]=ri.room,T=l(3421755,{roughness:.6}),b=l(14931656,{roughness:.85}),R=l(13870438,{roughness:.6}),w=l(1710620,{roughness:.6});d(ri.walls);{let{rect:[_,A,C,E],h:O,split:V}=ri.cabinet,{y1:k,h:j,panel:D,rail:[I,z]}=ri.bench;u([_,A,C-2,E-3],.3,O-2,T);for(let N of[.3,V,O-2.2])u([_,A-.4,C+.4,E-2.4],N,N+2.2,R);u([C-2,A+.4,C,E-3],V+2.6,O-2.6,T),u([C-2,A+.4,C,E-3],2.8,V-.4,T),u([C,A+9,C+.4,E-11],16,V-19,l(11124939,{roughness:.08}));for(let[N,Q]of[[j,80],[80,114],[114,146],[146,V],[V,O]])u([_+.5,E-3.4,C-.8,E],N+.2,Q-.2,b,1.5);let $=(E+k)/2;u([_,E,C-2,k],.3,j-6,T),u([_,E,C,k+.4],j-6,j-4.4,R),u([_,E,C,k+.4],.3,1.8,R);for(let[N,Q]of[[E,$],[$,k]]){u([C-2,N+.3,C,Q-.3],2.2,j-6.4,T),u([_,N+.15,C+.4,Q-.15],j-4.4,j,b,1.6);for(let[U,q]of[[j,86],[86,124],[124,I],[z,D]])u([_,N+.15,_+4,Q-.15],U+.2,q-.2,b,1.7)}u([_,E,_+3,k],I,z,R).userData.keep=!0;for(let N=0;N<6;N++){let Q=E+9+N*(k-E-18)/5,U=_+3;u([U,Q-.8,U+.6,Q+.8],I+4,z-3,w),f([U,z-4,Q],[U+4.5,z-1,Q],.5,w),f([U,I+6,Q],[U+3.5,I+7.5,Q],.5,w),c(new Ue(.9,10,8),w,U+4.5,z-1,Q)}}{let{x:_,y:A}=ri.vase,C=[],E=[14865076,12160872];c(new Ms([[0,0],[6.5,0],[8,8],[7.4,20],[5.6,31],[6.2,34]].map(V=>new Ot(...V)),8),l(15855595,{roughness:.4,flatShading:!0,side:Ee}),_,.3,A);let O=[[],[]];for(let V=0;V<11;V++){let k=V*2.4,j=5+V%4*2.6,D=92-V%5*7,I=new nt(Math.max(-11,Math.cos(k)*j),D,Math.sin(k)*j),z=new nt(0,28,0);C.push(new Zn(new bs(z,I),1,.3,5));for(let $=0;$<26;$++){let N=.52+.5*$/26,Q=z.clone().lerp(I,N),U=$*2.4,q=4.6*Math.sin(Math.PI*Math.min(1,(N-.46)/.62))+.8;O[V%3?0:1].push(new Zn(new bs(Q,Q.clone().add(new nt(Math.cos(U)*q,7,Math.sin(U)*q))),1,.55,4))}}c(as(C),l(13085548),_,0,A),O.forEach((V,k)=>c(as(V),l(E[k],{roughness:1}),_,0,A))}{let _=a(Je(512,280,(k,j,D)=>{k.fillStyle="#b9a67a",k.fillRect(0,0,j,D),k.strokeStyle="#ddd2ba",k.lineCap="round";for(let I=0;I<26;I++){k.save(),k.translate(I%7*82+Math.floor(I/7)%2*40,Math.floor(I/7)*82+30),k.rotate(o()*6.283),k.lineWidth=4,k.beginPath(),k.moveTo(-46,0),k.quadraticCurveTo(0,-8,46,0),k.stroke(),k.lineWidth=6;for(let z=-4;z<5;z++)for(let $ of[-1,1]){let N=26-Math.abs(z)*3.4;k.beginPath(),k.moveTo(z*10,-3),k.lineTo(z*10+12,$*N-3),k.stroke()}k.restore()}}),{roughness:1}),A=([k,j,D,I],z,$)=>{let N=c(new qe(D-k,I-j).rotateX(-Math.PI/2),$,(k+D)/2,z,(j+I)/2);N.castShadow=!1};u(ri.mats.leaves,.4,1.2,l(12166778,{roughness:1})),A(ri.mats.leaves,1.3,_),u(ri.mats.entrance,.4,1.2,l(2105636,{roughness:1}));let[C,E,O,V]=ri.mats.entrance;u([C+3,E+3,O-3,V-3],1,1.6,l(2895153,{roughness:1}))}for(let[_,[A,C]]of ri.charms.entries())f([A,C+6,v-1.4],[A,C+22,v-1.4],.3,l(_?3108755:12169892)),c(new Ne(6,6,1.4,_?9:28).rotateX(Math.PI/2),_?l(4166589,{roughness:.3}):l(14011318,{roughness:.3}),A,C,v-1.4),c(new Ne(3.6,3.6,.6,28).rotateX(Math.PI/2),_?l(10474214,{roughness:.3}):l(10850146),A,C,v-2.3);u([ri.switches[0],v-1.6,ri.switches[1],v-.4],101,109,w),u([675,v-1.6,683,v-.4],26,34,w);{let{y0:_,y1:A,z:C}=ri.keys;u([g-1.6,_,g-.4,A],C,C+3,w);for(let E=_+3;E<A;E+=5)f([g-1.4,C,E],[g-3.4,C-2,E],.4,w)}let x=ri.plafon,S=new pe({color:16052974,roughness:.4,transparent:!0,opacity:.4,emissive:0});y(h(x.r,x.r-2,6,S,x.x,e-7,x.y),c(new fn(x.r,.9,10,64).rotateX(Math.PI/2),l(16052974,{roughness:.4}),x.x,e-1,x.y));let H=Fn(i,x.x,e-12,x.y);return{refreshShadows:H.refresh,setCeiling(_,A,C=1){let E=x.power*(.3+.7*C);H.set(_,A,E),S.emissive.setRGB(...A.map(O=>O/255),ge),S.emissiveIntensity=_?.5+.5*C:0,S.opacity=_?.75:.4,p(_?n.eye("wiatrolap",E*x.adapt):1,Pi([{on:_,rgb:A,power:E}],.005),[s])}}}function vm({root:i,mat:t,wallHeight:e,floor:n,ambient:s}){let{mat:r,add:o,box:l,cyl:a,rod:c,paintWalls:u,respond:h,isLamp:f}=Jn({root:i,mat:t,wallHeight:e,room:"garderoba"}),d=r(15328993,{roughness:.85}),p=r(4396863,{roughness:.12,metalness:.15}),y=r(12172480,{roughness:.3,metalness:.4}),m=r(13617859,{roughness:.8});u(Oa.walls);{let{rect:[b,R,w,x],h:S}=Oa.facing,H=(R+x)/2;l([b,R,w-6,x],.3,7,m),l([b,R,w-2,x],7,S,d),l([w-1.8,R+.2,w,H-.2],7.4,S-.2,d),l([w-1.8,H+.2,w-.4,x-.2],7.4,S-.2,y),l([w-.4,H+.5,w,x-.5],7.8,S-.6,r(11124939,{roughness:.08})),l([w+1.6,H-5,w+2.8,H-3.6],78,146,y);for(let _ of[82,142])c([w,_,H-4.3],[w+2,_,H-4.3],.5,y)}{let{rect:[b,R,w,x],h:S}=Oa.left,H=(b+w)/2;l([b,R+6,w,x],.3,7,m),l([b,R+2,w,x],7,S,d);for(let[_,A]of[[b,b+1.8],[w-1.8,w]])l([_,R,A,R+2],7,S,d);for(let[_,A]of[[b+2,H-.2],[H+.2,w-2]])l([_,R+.2,A,R+2],7.4,S-.2,p)}let g=Oa.lamp,v=new pe({color:16184302,roughness:.4,emissive:0,side:Ee});f(a(5,5,3,d,g.x,e-4,g.y),c([g.x,g.z+24,g.y],[g.x,e-4,g.y],.3,y),o(new Ms([[2.2,24],[3.6,23],[6.4,16],[8.4,8],[9,2],[8.4,0]].map(b=>new Ot(...b)),40),v,g.x,g.z,g.y));let T=Fn(i,g.x,g.z+2,g.y);return{refreshShadows:T.refresh,setCeiling(b,R,w=1){let x=g.power*(.3+.7*w);T.set(b,R,x),v.emissive.setRGB(...R.map(S=>S/255),ge),v.emissiveIntensity=b?.5+.5*w:0,h(b?s.eye("garderoba",x*g.adapt):1,Pi([{on:b,rgb:R,power:x}],.005),[n])}}}function bm(i,[t,e,n],s=[]){let r={uLampInv:{value:new De},uLampAt:{value:new nt(t,n,e)},uLampColor:{value:new re(0,0,0)}},o=c=>Number(c).toFixed(2),l=s.map(([c,u,h,f,d])=>`shade *= lampGap(vLampP, vec4(${o(c)}, ${o(u)}, ${o(h)}, ${o(f)}), ${o(d)});`).join(`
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
          }`)},c.customProgramCacheKey=()=>h+"|lamp"+l,c.needsUpdate=!0},set(c,u,h){r.uLampColor.value.setRGB(...u.map(f=>f/255),ge).multiplyScalar(c?h:0)}}}function Sm({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,box:r,cyl:o,paintWalls:l,materials:a,isLamp:c}=Jn({root:i,mat:t,wallHeight:e,room:"spizarnia"}),u=s(9409947,{roughness:.45,metalness:.35}),h=s(13216636,{roughness:.9}),f=s(1908257),d=[];l(vh.walls);for(let{rect:[T,b,R,w],h:x,shelves:S,side:H}of vh.racks){let C=(...E)=>{r(...E).userData.stands=H};for(let[E,O]of[[T,1],[R,-1]])for(let[V,k]of[[b,1],[w,-1]]){let j=(B,J,K)=>J>0?[B,B+K]:[B-K,B],[D,I]=j(E,O,3.5),[z,$]=j(V,k,.35),[N,Q]=j(E,O,.35),[U,q]=j(V,k,3.5);C([D,z,I,$],1,x,u),C([N,U,Q,q],1,x,u),C([D,U,I,q],.3,1,f)}for(let E=0;E<S;E++){let O=12+(x-13.2)*E/(S-1);for(let V of[b+.4,w-1.2])C([T+.4,V,R-.4,V+.8],O-4,O,u);for(let V of[T+.4,R-1.2])C([V,b+.4,V+.8,w-.4],O-4,O,u);C([T+1.3,b+1.3,R-1.3,w-1.3],O-1,O+.2,h),d.push([T,b,R,w,O])}}let{x:p,y,power:m}=vh.lamp,g=bm(i,[p,y,e-6],d);for(let T of[...a(),n])g.patch(T);let v=new pe({color:16052974,roughness:.4,emissive:0});return c(o(5.5,5.5,1.6,v,p,e-2,y),o(4,4,.6,v,p,e-2.5,y)),{setCeiling(T,b,R=1){g.set(T,b,m*(.3+.7*R)),v.emissive.setRGB(...b.map(w=>w/255),ge),v.emissiveIntensity=T?1:0}}}function Mm(i,t,e){let n=t.length,s={uSoftInv:{value:new De},uSoftOn:{value:!1},uSoftAt:{value:t.map(({at:[r,o,l],reach:a})=>new nn(r,l,o,a))},uSoftColor:{value:t.map(()=>new nt)}};return{patch(r){let o=r.onBeforeCompile,l=r.customProgramCacheKey();r.onBeforeCompile=(a,c)=>{o.call(r,a,c),i.updateWorldMatrix(!0,!1),s.uSoftInv.value.copy(i.matrixWorld).invert(),Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
            }`)},r.customProgramCacheKey=()=>l+"|soft"+n,r.needsUpdate=!0},set(r,o){o.forEach((l,a)=>s.uSoftColor.value[r+a].set(...l)),s.uSoftOn.value=s.uSoftColor.value.some(l=>l.lengthSq()>0)}}}var Eb=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);function Ef(i,t,e,n,s){return Array.from({length:t},(r,o)=>{let l=e+(n-e)*(o+.5)/t,a=[0,0,0];for(let u=0;u<i.length;u++){let h=Math.exp(-((((u+.5)/i.length-l)/s)**2));for(let f=0;f<3;f++)a[f]+=h*Eb(i[u][f])}let c=1/(s*Math.sqrt(Math.PI)*i.length);return a.map(u=>Math.min(1,u*c))})}var wf=48;function Eh(i,t,{from:e=0,to:n=1,spread:s=.09,tint:r=16777215,strength:o=1}){let l=new ii(new Uint8Array(wf*4),1,wf),a=64,c=new Uint8Array(a*4);for(let f=0;f<a;f++)c.fill(255*Math.min(1,t((f+.5)/a)),f*4,f*4+4);let u=new ii(c,a,1);for(let f of[l,u])f.magFilter=f.minFilter=mn,f.needsUpdate=!0;let h=new ke(i,new gn({map:l,alphaMap:u,transparent:!0,blending:es,depthWrite:!1,toneMapped:!1,side:Ee,color:new re(r).multiplyScalar(o)}));return h.visible=!1,h.raycast=()=>{},{mesh:h,show(f){h.visible=!!f,f&&(Ef(f,wf,e,n,s).forEach((d,p)=>l.image.data.set([...d.map(y=>y*255),255],p*4)),l.needsUpdate=!0)}}}var Tb=[[/netflix/i,"NETFLIX",["#4a0508","#070303"],"#e50914"],[/prime ?video|amazonvideo|avod/i,"prime video",["#1a98ff","#04244a"],"#ffffff"],[/spotify/i,"Spotify",["#1ed760","#06270f"],"#ffffff"],[/youtube/i,"YouTube",["#ff2a2a","#3a0505"],"#ffffff"],[/disney/i,"Disney+",["#0f58c8","#050c2e"],"#ffffff"],[/hbo|wbd|\bmax\b/i,"HBO Max",["#5a2be0","#0b0620"],"#ffffff"],[/skyshowtime/i,"SkyShowtime",["#7a2fd0","#12062a"],"#ffffff"],[/canal/i,"CANAL+",["#3a3a3e","#060607"],"#ffffff"],[/redlabs|tvn|^player$/i,"Player",["#ff7a1a","#3a1002"],"#ffffff"],[/polsat/i,"Polsat Box Go",["#ffb020","#5a1c00"],"#ffffff"],[/tvp/i,"TVP VOD",["#d3203a","#2a0610"],"#ffffff"],[/apple/i,"Apple TV+",["#4b4b52","#0a0a0c"],"#ffffff"],[/playtv|^tv$|watch tv/i,"TV",["#2f8fd8","#0a2f1c"],"#ffffff"],[/hdmi/i,"",["#3c4c66","#0c1018"],"#ffffff"]];function Ab(i){let t=String(i||"").trim(),[,e,n,s]=Tb.find(([r])=>r.test(t))??[0,"",["#3b5f8a","#0c1424"],"#ffffff"];return{text:e||t.slice(0,18)||"TV",colors:n,ink:s}}function wm(i){if(!i||["off","standby","unavailable","unknown"].includes(i.state))return null;let t=i.attributes||{};return t.app_name||t.source||t.app_id||"TV"}function Em(i){let{text:t,colors:e,ink:n}=Ab(i),s=document.createElement("canvas");s.width=768,s.height=432;let r=s.getContext("2d"),o=r.createLinearGradient(0,0,500,432);o.addColorStop(0,e[0]),o.addColorStop(1,e[1]),r.fillStyle=o,r.fillRect(0,0,768,432);let l=r.createRadialGradient(170,40,0,170,40,460);l.addColorStop(0,"rgba(255,255,255,.22)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,768,432);let a=150;do r.font=`800 ${a-=6}px system-ui, sans-serif`;while(r.measureText(t).width>620);return r.fillStyle=n,r.textAlign="center",r.textBaseline="middle",r.fillText(t,384,216),s}var Tm=i=>{let t=[0,1,2].map(n=>i.reduce((s,r)=>s+r[n],0)/i.length),e=Math.max(...t);return{rgb:e?t.map(n=>n*255/e):[0,0,0],level:Math.min(1,e/128)}};function Am({root:i,mat:t,wallHeight:e,ambient:n,floors:s}){let r=51,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,onWall:a,mat:c,textured:u,add:h,box:f,cyl:d,rod:p,prism:y,paintWalls:m,respond:g,materials:v}=Jn({root:i,mat:t,wallHeight:e,room:"salon"}),[T,b,R]=on.room,w=c(15789802,{roughness:.3}),x=c(15525852,{roughness:.5}),S=c(1381914,{roughness:.45}),H=c(12172480,{roughness:.25,metalness:.45}),_=c(4934736,{roughness:1}),A=new pe({color:12574940,transparent:!0,opacity:.3,roughness:.05,depthWrite:!1}),C=(ht,at,wt=i)=>{let L=new Pe;return L.userData.tap=[ht,at],wt.add(L),L};m(on.walls);let E=on.cabinet,O=T+.8+E.d;{let ht=T+.8;f([ht,E.y0,O-2,E.y1],E.z0,E.h-1.8,w),f([ht,E.y0,O,E.y1],E.h-1.8,E.h,w);let at=[[E.y1,E.y1],...[...E.splits].reverse(),[E.y0,E.y0]];for(let wt=0;wt<3;wt++){let[[L,M],[rt,Pt]]=[at[wt],at[wt+1]],dt=.35,Dt=E.z0,Nt=E.h-2.1,Mt=new Le([[-(L-dt),Nt],[-(M-dt),Dt],[-(Pt+dt),Dt],[-(rt+dt),Nt]].map(vt=>new Ot(...vt)));h(new Xe(Mt,{depth:1.8,bevelEnabled:!1}).rotateY(Math.PI/2),w,O-1.9,0,0)}for(let wt of[ht+4,O-6])for(let L of[E.y0+5,(E.y0+E.y1)/2,E.y1-5])f([wt-1.2,L-1.2,wt+1.2,L+1.2],.3,E.z0,H);f([ht+6,on.tv.y-42,ht+15,on.tv.y+42],E.h,E.h+6,S,1);for(let wt of on.speakers)f(wt,.3,41,S,.8)}let V=a(0,T);V.userData.tap=["tv","salon"];let k=on.tv,j={y0:k.y-k.w/2,y1:k.y+k.w/2,z0:k.z-k.h/2,z1:k.z+k.h/2},D=c(658190,{roughness:.08}),I=new gn({toneMapped:!1});f([T+4,k.y-45,T+8,k.y+45],j.z0+12,j.z1-12,S,0,V),f([T+8,j.y0,T+11,j.y1],j.z0,j.z1,H,.6,V);let z=h(new qe(k.w-1.6,k.h-3).rotateY(Math.PI/2),D,T+11.15,k.z+.7,k.y,V);z.castShadow=!1;let $={margin:78,w:72,h:60},N=k.w+2*$.margin,Q=k.h+2*$.margin,U=new ii(new Uint8Array($.w*$.h*4),$.w,$.h);U.magFilter=U.minFilter=mn,U.colorSpace=ge;let q=h(new qe(N,Q).rotateY(Math.PI/2),new gn({map:U,color:11854047,transparent:!0,blending:es,depthWrite:!1,toneMapped:!1}),T+.95,k.z,k.y,V);q.castShadow=q.receiveShadow=q.visible=!1,q.raycast=()=>{};let B=ht=>{let at=U.image.data,wt=[0,0,0],L=0;for(let M=0;M<$.h;M++)for(let rt=0;rt<$.w;rt++){let Pt=(rt+.5)/$.w*N-$.margin,dt=(M+.5)/$.h*Q-$.margin,Dt=Math.min(k.w,Math.max(0,Pt)),Nt=Math.min(k.h,Math.max(0,dt)),Mt=Math.hypot(Pt-Dt,dt-Nt)/$.margin,vt=ht(Dt/k.w,Nt/k.h),qt=Math.max(0,1-Mt)**1.5;if(at.set([vt[0]*qt,vt[1]*qt,vt[2]*qt,255],(M*$.w+rt)*4),!Mt){L++;for(let Gt=0;Gt<3;Gt++)wt[Gt]+=vt[Gt]}}return U.needsUpdate=!0,Tm([wt.map(M=>M/L)])},J=C("aquarium","salon",l),K=on.aquarium,ct=new pe({color:7313978,roughness:.8,emissive:8370234,emissiveIntensity:0}),xt=new pe({color:14673642,roughness:.5,emissive:15268863,emissiveIntensity:0}),ft=Eh(new qe(1,1).rotateY(Math.PI/2),ht=>Math.sin(Math.PI*ht)**2,{from:-.9,to:1.9,spread:.35,tint:10478312,strength:.75});{let[ht,at,wt,L]=K.rect,M=K.h,rt=M+K.tank;f([ht,at,wt,L],.3,M-.4,w,0,J),f([ht+.5,at+.5,wt-.5,L-.5],M,M+5,c(1710877,{roughness:1}),0,J),f([ht+.1,at+.3,ht+.7,L-.3],M,rt-.4,S,0,J);let Pt=30,dt=13,Dt=new Bi(new da(1,0).scale(2.3,.5,2.3),ct,Pt*dt),Nt=new De,Mt=new ni,vt=new Oi;for(let Ct=0;Ct<Pt;Ct++){let kt=ht+3+o()*20,Ht=at+3.5+o()*(L-at-7),$t=17+o()*13;for(let yt=0;yt<dt;yt++){vt.set(o()*.8-.4,o()*6,o()*.8-.4);let Bt=.7+o()*.6;Nt.compose(new nt(kt+o()*2,M+5+$t*(yt+1)/dt,Ht+o()*2),Mt.setFromEuler(vt),new nt(Bt,Bt,Bt)),Dt.setMatrixAt(Ct*dt+yt,Nt),Dt.setColorAt(Ct*dt+yt,new re().setHSL(.21+o()*.08,.6,.35+o()*.3))}}Dt.castShadow=!1,Dt.receiveShadow=!0,J.add(Dt);let qt=f([ht,at,wt,L],M,rt,A,0,J);qt.castShadow=!1;for(let Ct of[ht,wt])for(let kt of[at,L])f([Ct-.25,kt-.25,Ct+.25,kt+.25],M,rt,c(9418676,{roughness:.2}),0,J);f([ht+9,at+1,ht+21,L-1],rt+4.4,rt+6.6,S,.5,J);let Gt=f([ht+10,at+2,ht+20,L-2],rt+4,rt+4.4,xt,0,J);Gt.castShadow=!1;for(let Ct of[at+1.5,L-1.5])f([ht+9,Ct-.4,ht+21,Ct+.4],rt,rt+5,S,0,J);let et=a(0,T);ft.mesh.scale.set(1,72,100),ft.mesh.position.set(T+.95,rt+12,(at+L)/2),et.add(ft.mesh)}{let{rod:[ht,at],z:wt,panels:L}=on.curtains,M=a(1,b),rt=b+11;p([ht,wt,rt],[at,wt,rt],1.2,H,M);for(let dt of[ht,at])h(new Ue(2.2,16,12),H,dt,wt,rt,M);let Pt=u(Je(256,1024,(dt,Dt,Nt)=>{dt.fillStyle="#6d6762",dt.fillRect(0,0,Dt,Nt),dt.fillStyle="#f0efed",dt.fillRect(0,Nt*.26,Dt,Nt*.35);for(let Mt=0;Mt<9;Mt++)for(let vt=0;vt<6;vt++){let qt=(vt+.5)*Dt/6,Gt=Nt*.283+Mt*Nt*.038;dt.fillStyle="#4b4844",dt.beginPath(),dt.arc(qt,Gt,15,0,7),dt.fill(),dt.fillStyle="rgba(0,0,0,.25)",dt.beginPath(),dt.arc(qt+10,Gt+7,15,0,7),dt.fill(),dt.fillStyle="#ffffff",dt.beginPath(),dt.arc(qt+9,Gt+4,15,0,7),dt.fill()}for(let Mt of[.23,.61])dt.fillStyle="#17171a",dt.fillRect(0,Nt*Mt,Dt,Nt*.033),dt.fillStyle="#c9c9cc",dt.fillRect(0,Nt*(Mt===.23?.228:.643),Dt,3)}),{side:Ee});for(let[dt,Dt]of L){let Mt=new qe(Dt-dt,wt+2,50,1),vt=Mt.attributes.position;for(let qt=0;qt<vt.count;qt++)vt.setZ(qt,Math.sin((vt.getX(qt)/(Dt-dt)+.5)*5*Math.PI*2)*3.8);Mt.computeVertexNormals(),h(Mt,Pt,(dt+Dt)/2,(wt+4)/2+1,rt,M)}}{let{x0:ht,x1:at,y0:wt,y1:L,d:M}=on.sofa,rt=L-30,Pt=27,dt=[22,45];y([[ht+2,wt+1],[at-1,wt+1],[at-1,L-4],[at-M+4,L-4],[at-M+4,wt+M-3],[ht+2,wt+M-3]],7,26,x);for(let[Nt,Mt]of[[ht+14,wt+14],[ht+14,wt+M-16],[at-M+14,L-16],[at-14,L-16],[at-14,wt+14]])f([Nt-6,Mt-4,Nt+6,Mt+4],.3,7,H);f([ht+2,wt+Pt-4,at-M+1,wt+M-1],...dt,_,5),f([at-M+1.5,wt+Pt-4,at-Pt+4,wt+M-1],...dt,_,5);let Dt=(wt+M+rt)/2;for(let[Nt,Mt]of[[wt+M-.5,Dt-.4],[Dt+.4,rt]])f([at-M+2,Nt,at-Pt+4,Mt],...dt,_,5);f([ht+2,wt,at,wt+Pt],24,67,_,6),f([at-Pt,wt+4,at,rt+3],24,67,_,6),f([ht+3,wt+1,ht+78,wt+18],60,88,_,6);for(let[Nt,Mt]of[[Dt-74,Dt-.4],[Dt+.4,Dt+74]])f([at-18,Nt,at-1,Mt],60,88,_,6);f([at-15,wt+2,at,Dt-75],56,74,_,5),f([ht+79,wt+1,at-4,wt+15],56,74,_,5),f([at-M,rt,at-1,L],7,56,x,6),f([at-M+6,rt-2,at-2,L-1],50,64,_,5)}{let ht=u(Je(256,256,dt=>{dt.fillStyle="#17181c",dt.fillRect(0,0,256,256);for(let Dt=0;Dt<3e3;Dt++)dt.fillStyle=Dt%2?"rgba(66,68,78,.28)":"rgba(0,0,0,.3)",dt.fillRect(o()*256,o()*256,2,5)}),{roughness:1});d(on.rug.r,on.rug.r,2.4,ht,on.rug.x,.4,on.rug.y);let{x:at,y:wt,w:L,l:M,h:rt}=on.table;f([at-23,wt-32,at+23,wt+32],2.9,7,w),f([at-23,wt+8,at+23,wt+32],7,26,w),f([at-23,wt-32,at+23,wt+32],26,29,w);for(let dt of[-1,1])d(2.2,2.2,rt-30,H,at,29,wt+dt*21);let Pt=f([at-L/2,wt-M/2,at+L/2,wt+M/2],rt-1,rt,A);Pt.castShadow=!1;for(let dt of[-1,1])f([at-L/2,wt+dt*M/2-.2,at+L/2,wt+dt*M/2+.2],rt-1,rt,c(8368296,{roughness:.2})),f([at+dt*L/2-.2,wt-M/2,at+dt*L/2+.2,wt+M/2],rt-1,rt,c(8368296,{roughness:.2}))}let bt={};{let{y:ht,z:at,r:wt}=on.clock,L=a(0,R),M=wt*2+24,rt=512/M,Pt=new pe({transparent:!0,depthWrite:!1,roughness:.4,map:Je(512,512,Nt=>{Nt.fillStyle="#4a4e55",Nt.textAlign="center",Nt.textBaseline="middle",["twelve","1","2","three","4","5","six","7","8","nine","10","11"].forEach((Mt,vt)=>{let qt=vt*Math.PI/6,Gt=Mt.length>2;Nt.save(),Nt.translate(256+Math.sin(qt)*wt*rt,256-Math.cos(qt)*wt*rt),(vt===0||vt===6)&&Nt.rotate(-Math.PI/2),Nt.font=Gt?"700 34px system-ui, sans-serif":`700 ${Mt==="7"?66:52}px Georgia, serif`,Nt.fillText(Mt,0,0),Nt.restore()})})}),dt=h(new qe(M,M).rotateY(-Math.PI/2),Pt,R-1.2,at,ht,L);dt.castShadow=!1;let Dt=h(new Ne(3.6,3.6,1.6,28).rotateZ(Math.PI/2),H,R-1.6,at,ht,L);Dt.castShadow=!1;for(let[Nt,Mt,vt,qt]of[["h",20,2.6,2.8],["m",31,1.7,3.4]]){let Gt=h(new Ie(.4,Mt+6,vt).translate(0,Mt/2-3,0),c(4014150,{roughness:.3,metalness:.3}),R-qt,at,ht,L);Gt.castShadow=!1,bt[Nt]=Gt}}{let{y0:ht,y1:at,z0:wt,z1:L}=on.ac,M=a(0,R),rt=c(16053232,{roughness:.25});f([R-21,ht,R-.6,at],wt+3,L,rt,4,M),f([R-16,ht+1,R-.6,at-1],wt,wt+8,rt,3,M),f([R-21.2,ht+6,R-18,at-6],wt+6.5,wt+7.1,c(5593180),0,M),f([R-19,ht+7,R-12,at-7],wt+1.6,wt+2.6,c(14277339),0,M)}let ot={};{let ht=on.strip,at=C("lamp","pasek_salon"),wt=new pe({color:15132392,roughness:.6,emissive:0}),L=rt=>{rt.rotation.y=Math.PI/4,rt.castShadow=!1,rt.userData.keep=rt.userData.solid=!0};L(h(new Ie(2,ht.h,1),H,ht.x-.7,ht.h/2+.3,ht.y+.7,at)),L(h(new Ie(2.2,ht.h,1.4),wt,ht.x,ht.h/2+.3,ht.y,at)),h(new Ie(20,ht.h,20),br,ht.x-7,ht.h/2+.3,ht.y+7,at).castShadow=!1;let M=(rt,Pt,dt)=>{let Dt=e-6,Nt=Eh(new qe(rt,Dt),Mt=>.12/(.12+(Mt*rt/55)**2)*(1-Mt)**1.2,{to:Dt/ht.h,spread:.075,tint:Pt?14210772:11065558,strength:.95});return dt(Nt.mesh,rt,Dt),a(Pt?0:1,Pt?R:b).add(Nt.mesh),Nt};ot.pasek_salon={on:!1,rgb:[255,255,255],power:0,full:ht.power,tape:wt,glows:[M(68,0,(rt,Pt,dt)=>{rt.scale.x=-1,rt.position.set(R-Pt/2,dt/2,b+.95)}),M(170,1,(rt,Pt,dt)=>{rt.rotation.y=-Math.PI/2,rt.position.set(R-.95,dt/2,b+Pt/2)})]}}{let ht=C("lamp","pasek_rtv"),at=new pe({color:15132392,roughness:.6,emissive:0}),wt=E.y1-E.y0,L=h(new Ie(1.2,wt-4,.6).rotateX(Math.PI/2),at,O-5,E.z0-.4,(E.y0+E.y1)/2,ht);L.castShadow=!1,f([O-6,E.y0,O+20,E.y1],.4,E.z0-.5,br,0,ht).castShadow=!1;let M=E.d+95,rt=45,Pt=Eh(new qe(M,wt+2*rt).rotateX(-Math.PI/2),dt=>{let Dt=dt*M-(E.d-5);return Dt<0?.55+.45*Math.exp(-((Dt/16)**2)):1/(1+(Dt/20)**2)*(1-Dt/100)},{from:-rt/wt,to:1+rt/wt,spread:.07,tint:11775142,strength:1});Pt.mesh.position.set(T+.8+M/2,.75,(E.y0+E.y1)/2),ht.add(Pt.mesh),ot.pasek_rtv={on:!1,rgb:[255,255,255],power:0,full:on.under.power,tape:at,glows:[Pt]}}let X=on.lamp,W=new pe({color:16184302,roughness:.4,emissive:0});{let ht=C("room","salon"),at=[],wt=M=>Math.sin(M*Math.PI)*9,L=e-13;at.push(h(new Ne(8,8,2.4,36),S,X.x,e-2,X.y,ht));for(let M of[-3.5,3.5]){let rt=new Mi(Array.from({length:13},(Pt,dt)=>{let Dt=dt/6-1;return new nt(X.x+Dt*48,L,X.y+wt(Dt)+M)}));at.push(h(new Zn(rt,40,.8,8),H,0,0,0,ht),p([X.x+M,L,X.y+M*.8],[X.x+M,e-2,X.y+M*.8],.6,H,ht))}for(let M of[-.84,-.28,.28,.84]){let rt=X.x+M*48,Pt=X.y+wt(M);at.push(f([rt-1.5,Pt-6,rt+1.5,Pt+6],L-1,L+1,S,0,ht),d(1.4,1.4,5,H,rt,L-6,Pt,ht)),at.push(d(4.4,4.4,17,W,rt,L-23,Pt,ht),d(5.6,5.6,19,A,rt,L-24.5,Pt,ht))}for(let M of at)M.castShadow=!1}let P=new Pe;P.visible=!1,l.add(P);let Z={};{let ht=on.tree,at=C("lamp","choinka",P),wt=c(2639930,{roughness:1,side:Ee,flatShading:!0});d(13,10,22,c(9182244,{roughness:.6}),ht.x,.4,ht.y,at),d(2.5,3,30,c(5915184),ht.x,20,ht.y,at);let L=9,M=26,rt=Gt=>ht.r*Math.max(.05,1-((Gt-M)/(ht.h-M))**1.15);for(let Gt=0;Gt<L;Gt++){let et=M+(ht.h-M)*Gt/L,Ct=rt(et),kt=44,Ht=new vs(Ct,30-Gt*.9,kt,1,!0),$t=Ht.attributes.position;for(let yt=0;yt<$t.count;yt++)if($t.getY(yt)<0){let Bt=yt%(kt+1)%kt,Ut=(Bt%2?.74:1)*(.9+.1*Math.sin(Bt*2.7+Gt));$t.setXYZ(yt,$t.getX(yt)*Ut,$t.getY(yt)+(Bt%2?4:-1.5),$t.getZ(yt)*Ut)}Ht.computeVertexNormals(),h(Ht,wt,ht.x,et+12,ht.y,at).rotation.y=Gt*1.3}let Pt=(Gt,et,Ct=.93)=>[ht.x+Math.cos(et)*rt(Gt)*Ct,Gt,ht.y+Math.sin(et)*rt(Gt)*Ct],dt=[c(1911902,{roughness:.2,metalness:.3}),c(13225686,{roughness:.2,metalness:.4})];for(let Gt=0;Gt<34;Gt++){let et=M+6+(ht.h-M-24)*Gt/34,[Ct,kt,Ht]=Pt(et,Gt*2.4);h(new Ue(3,14,10),dt[Gt%2],Ct,kt,Ht,at)}for(let[Gt,et,Ct,kt]of[[5,0,1.7,c(11450831,{roughness:.4,metalness:.3})]]){let Ht=Array.from({length:90},($t,yt)=>new nt(...Pt(M+8+(ht.h-M-20)*yt/89,et+yt/89*Gt*6.283,.95)));h(new Zn(new Mi(Ht),260,Ct,6),kt,0,0,0,at)}let Dt=130,Nt=[3101439,15266047].map(Gt=>{let et=new Bi(new Ue(1.25,8,6),new gn({color:Gt,toneMapped:!1}),Dt/2);return et.visible=!1,at.add(et),et}),Mt=new De;for(let Gt=0;Gt<Dt;Gt++)Nt[Gt%2].setMatrixAt(Gt>>1,Mt.makeTranslation(...Pt(M+4+(ht.h-M-12)*Gt/Dt,Gt*2.39996,.99)));d(.2,1.6,12,dt[1],ht.x,ht.h,ht.y,at);let vt=Je(32,32,Gt=>{let et=Gt.createRadialGradient(16,16,0,16,16,16);et.addColorStop(0,"rgba(255,255,255,.85)"),et.addColorStop(.3,"rgba(255,255,255,.3)"),et.addColorStop(1,"rgba(255,255,255,0)"),Gt.fillStyle=et,Gt.fillRect(0,0,32,32)}),qt=[4877567,13622527].map((Gt,et)=>{let Ct=Array.from({length:Dt/2},($t,yt)=>yt*2+et).flatMap($t=>Pt(M+4+(ht.h-M-12)*$t/Dt,$t*2.39996,1.03)),kt=new Fe;kt.setAttribute("position",new fe(Ct,3));let Ht=new cr(kt,new Fs({map:vt,color:Gt,size:24,transparent:!0,depthWrite:!1,blending:es,toneMapped:!1}));return Ht.visible=!1,Ht.raycast=()=>{},at.add(Ht),Ht});Z.choinka=Gt=>{[...Nt,...qt].forEach(et=>{et.visible=Gt}),mt("choinka",Gt&&[[.2,.32,1.25],[.42,.57,1.25],[.37,.52,1.25]])}}{let ht=C("lamp","domki",P),at=c(15987697,{roughness:.9}),wt=new pe({color:8018490,emissive:16754240,emissiveIntensity:0}),L=(yt,Bt,Ut,Jt,Yt,Ft)=>{let te=E.h+3;f([yt-Jt/2,Bt-Ut/2,yt+Jt/2,Bt+Ut/2],te,te+Yt,Ft,0,ht);let Ge=new Le([[-Ut/2-1,0],[Ut/2+1,0],[0,Ut*.55]].map(an=>new Ot(...an)));h(new Xe(Ge,{depth:Jt+2,bevelEnabled:!1}).rotateY(Math.PI/2),at,yt-Jt/2-1,te+Yt,Bt,ht);for(let an of Ut>8?[-.25,.25]:[0]){let Qn=f([yt+Jt/2,Bt+an*Ut-1,yt+Jt/2+.3,Bt+an*Ut+1],te+Yt*.3,te+Yt*.75,wt,0,ht);Qn.castShadow=!1}},M=T+25,rt=c(11028538),Pt=c(14203274);for(let yt of[E.y1-36,E.y0+18])f([M-10,yt-12,M+10,yt+12],E.h,E.h+3,at,1.2,ht);L(M-1,E.y1-36,15,11,8,rt),L(M-4,E.y0+12,9,8,7,Pt),L(M+1,E.y0+21,8,8,6,rt),d(.3,2,12,rt,M-4,E.h+3,E.y0+20,ht);for(let[yt,Bt]of[[M+6,E.y1-27],[M-5,E.y1-46],[M+6,E.y0+9]])d(.1,2.6,9,c(3955272),yt,E.h+3,Bt,ht);Z.domki=yt=>{wt.emissiveIntensity=yt?1.4:0,mt("domki",yt&&[[1,.42,.1],[1,.42,.1]])};let dt=c(12098140,{roughness:.45,metalness:.35}),Dt=c(15326388,{roughness:.5}),Nt=c(14605014,{roughness:1}),Mt=c(4874568,{roughness:1}),vt=new Le(Array.from({length:72},(yt,Bt)=>{let Ut=Bt/72*Math.PI*2,Jt=Bt%6===0&&Math.abs(Math.cos(Ut))<.9?.6:1;return new Ot(Math.cos(Ut)*19*Jt,Math.sin(Ut)*10.5*Jt)}));h(new Xe(vt,{depth:.3,bevelEnabled:!1}).rotateX(-Math.PI/2).rotateY(Math.PI/2),dt,M+5,E.h+.1,187,P);for(let[yt,Bt]of[[210,1],[163,-1]]){h(new Ue(1,20,16).scale(4.6,5.6,5),Nt,M,E.h+5.4,yt,P),h(new Ue(1.1,12,10),c(14855574),M+4.6,E.h+8.4,yt,P);for(let Yt of[-3,3])h(new Ue(1.9,14,12),at,M+6,E.h+1.9,yt+Yt,P);let Ut=new vs(4.9,20,20,8,!0),Jt=Ut.attributes.position;for(let Yt=0;Yt<Jt.count;Yt++){let Ft=(Jt.getY(Yt)+10)/20;Jt.setZ(Yt,Jt.getZ(Yt)+Bt*Ft*Ft*1.6)}Ut.computeVertexNormals(),h(Ut,at,M,E.h+18.5,yt,P)}for(let[yt,Bt,Ut]of[[195.5,9,9.5],[177,8.5,9]]){let Jt=M+4,Yt=E.h+.4;f([Jt-Bt/2,yt-Bt/2,Jt+Bt/2,yt+Bt/2],Yt,Yt+Ut,dt,.4,P),f([Jt-Bt/2-.15,yt-.8,Jt+Bt/2+.15,yt+.8],Yt,Yt+Ut+.15,Dt,0,P),f([Jt-.8,yt-Bt/2-.15,Jt+.8,yt+Bt/2+.15],Yt,Yt+Ut+.15,Dt,0,P);for(let Ft of[-1,1])h(new fn(1.5,.4,8,18).rotateX(Ft*.7),Dt,Jt,Yt+Ut+1.4,yt+Ft*1.4,P).rotation.y=Math.PI/2;for(let Ft=0;Ft<9;Ft++)h(new vs(.9,8,6).translate(0,4,0),Mt,Jt-3,Yt+Ut-.5,yt,P).rotation.set((Ft-4)*.36,0,.25+Ft%3*.2)}for(let[yt,Bt,Ut,Jt]of[[1062,62,11542058,8198176],[1070,80,12172482,9277332]]){let Yt=c(Ut,{roughness:1});for(let Ft of[-4,4])d(1.6,1.8,44,c(Jt),yt+Ft,.4,Bt,P);h(new Ue(1,18,14).scale(9,13,8),c(6974064),yt,54,Bt,P),h(new Ue(6.5,16,12),at,yt,66,Bt+3,P),d(.6,7.5,46,Yt,yt,70,Bt,P)}let qt=c(11102015,{roughness:1}),Gt=c(14997702,{roughness:1}),et=c(10194822,{roughness:1}),Ct=c(6175270,{roughness:1}),kt=c(1513242,{roughness:.4}),Ht=(yt,Bt,Ut,Jt,Yt,[Ft,te,Ge]=[1,1,1])=>h(new Ue(yt,20,14).scale(Ft,te,Ge),Bt,Ut,Jt,Yt,P);on.moose.forEach(([yt,Bt],Ut)=>{let Jt=62-Ut*5,Yt=Ut?1:-1;for(let Ft of[-3.4,3.4])p([yt+Ft,2,Bt],[yt+Ft,Jt,Bt],1.3,qt,P),Ht(2.6,kt,yt+Ft,2.2,Bt+1.4,[1,.8,1.5]);Ht(8,Ut?Gt:qt,yt,Jt+3,Bt,[1,.7,.85]);for(let Ft=0;Ft<4;Ft++)Ht(8.6-Ft*.7,Gt,yt,Jt+7+Ft*4.6,Bt,[1,.42,.85]);for(let Ft of[-1,1])p([yt+Ft*7,Jt+20,Bt],[yt+Ft*11.5,Jt+8,Bt+3],2.4,Gt,P),Ht(2.4,qt,yt+Ft*11.8,Jt+6.4,Bt+3.2);for(let Ft of[0,1,2])Ht(.8,kt,yt,Jt+8.4+Ft*4.6,Bt+7.2-Ft*.5);Ht(6,qt,yt,Jt+28,Bt+1,[.95,1.1,.95]),Ht(5.4,qt,yt,Jt+25,Bt+6,[1.15,.8,1]);for(let Ft of[-1,1])Ht(1.4,at,yt+Ft*2.3,Jt+31,Bt+5.8),Ht(.7,kt,yt+Ft*2.3,Jt+31,Bt+7),p([yt+Ft*5,Jt+31,Bt],[yt+Ft*11,Jt+35,Bt],1,Ct,P),p([yt+Ft*8.5,Jt+33.4,Bt],[yt+Ft*9.4,Jt+39,Bt],.9,Ct,P);for(let Ft=0;Ft<7;Ft++)d(5.2-Ft*.68,5.6-Ft*.68,3.4,Ft%2?et:Gt,yt+Yt*Ft*Ft*.16,Jt+32.5+Ft*3.2,Bt,P);Ht(2.7,Gt,yt+Yt*7.5,Jt+56,Bt)});{let{x:yt,y:Bt,w:Ut,h:Jt}=on.gift,Yt=c(11866655,{roughness:.45}),Ft=Ut/2;f([yt-Ft,Bt-Ft,yt+Ft,Bt+Ft],.4,Jt,at,.3,P),f([yt-1.4,Bt-Ft-.2,yt+1.4,Bt+Ft+.2],.5,Jt+.25,Yt,0,P),f([yt-Ft-.2,Bt-1.4,yt+Ft+.2,Bt+1.4],.5,Jt+.25,Yt,0,P);for(let te of[-1,1])h(new fn(3,1,8,20).scale(1.3,.8,1.4),Yt,yt+te*4,Jt+2.4,Bt,P).rotation.z=te*.35}{let{x:yt,y:Bt,r:Ut}=on.bauble,Jt=c(12753466,{roughness:.3,metalness:.5}),Yt=c(12728870,{roughness:.8}),Ft=c(10246708,{roughness:.8}),te=c(15124900,{roughness:.8}),Ge=Ht(Ut,new pe({color:15266552,transparent:!0,opacity:.17,roughness:.04,depthWrite:!1}),yt,Ut+.6,Bt);Ge.castShadow=!1;let an=h(new Ue(Ut,40,28),new hi({transparent:!0,depthWrite:!1,clipping:!0,vertexShader:`#include <clipping_planes_pars_vertex>
varying vec3 n, v; void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-mvPosition.xyz); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`#include <clipping_planes_pars_fragment>
varying vec3 n, v; void main(){
#include <clipping_planes_fragment>
float k = pow(1. - abs(dot(normalize(n), normalize(v))), 3.); gl_FragColor = vec4(.82, .9, .96, k * .55); }`}),yt,Ut+.6,Bt,P);an.castShadow=!1,d(5.4,5.8,7,Jt,yt,Ut*2-.6,Bt,P),h(new fn(2.4,.5,8,20),Jt,yt,Ut*2+8,Bt,P),d(12,13,1.6,at,yt,2.6,Bt,P),Ht(8.6,Yt,yt,14,Bt,[1,1.25,.9]),Ht(7.2,Ft,yt,29,Bt,[1,1.2,.95]),Ht(4.6,te,yt,26.4,Bt+4.4,[1.1,.9,.8]),Ht(2,Yt,yt,28.6,Bt+8),Ht(2.6,te,yt,33.6,Bt+5,[.8,1.5,.7]);for(let Qn of[-1,1])Ht(.9,kt,yt+Qn*2.8,31.6,Bt+6.1),Ht(2.4,Ft,yt+Qn*7.4,34.5,Bt,[1.3,.7,.5]),p([yt+Qn*3,36,Bt],[yt+Qn*6,43,Bt],.8,Ct,P),p([yt+Qn*4.6,39.6,Bt],[yt+Qn*8,41,Bt],.7,Ct,P);Ht(3,c(5012026,{roughness:.9}),yt,13,Bt+7,[1.3,.6,.5])}let $t=a(1,b);P.add($t);for(let[yt,Bt,Ut]of[[1022,178,15921646],[1150,182,11739180]]){let Jt=new Le(Array.from({length:14},(Yt,Ft)=>{let te=Ft*Math.PI/7,Ge=Ft%2?9:27;return new Ot(Math.sin(te)*Ge,Math.cos(te)*Ge)}));h(new Xe(Jt,{depth:1,bevelEnabled:!0,bevelThickness:3.5,bevelSize:.1,bevelOffset:-4,bevelSegments:1}),c(Ut,{roughness:.9,flatShading:!0}),yt,Bt,b+20,$t),p([yt,Bt+24,b+20.5],[yt,228,b+20.5],.2,at,$t)}}let tt=on.tree,it=on.strip,st=ht=>(ht+.5)/4,pt={pasek_salon:[0,1,2,3].map(ht=>({at:[it.x-14,it.y+14,it.h*st(ht)],reach:60})),pasek_rtv:[0,1,2,3].map(ht=>({at:[O+4,E.y1-(E.y1-E.y0)*st(ht),7],reach:45})),choinka:[45,90,135].map(ht=>({at:[tt.x,tt.y,ht],reach:75})),domki:[E.y1-36,E.y0+18].map(ht=>({at:[T+38,ht,E.h+9],reach:22}))},Lt=Mm(i,Object.values(pt).flat(),T-1);for(let ht of new Set([...v(),...s]))Lt.patch(ht);function mt(ht,at){let wt=Object.keys(pt),L=wt.slice(0,wt.indexOf(ht)).reduce((M,rt)=>M+pt[rt].length,0);Lt.set(L,pt[ht].map((M,rt)=>at?at[rt]:[0,0,0]))}let Y={bulb:Fn(i,X.x,X.z,X.y),on:!1,rgb:[255,255,255],power:0},jt={on:!1,rgb:[255,255,255],power:0},Xt=()=>{let ht=[Y,...Object.values(ot),jt];g(Y.on?n.eye("salon",Y.power*X.adapt):1,Pi(ht,.004),s)},Kt=(ht,at)=>{let wt=ot[ht];wt.on=!!at,mt(ht,at&&Ef(at,4,0,1,.14).map(L=>L.map(M=>M*.9)));for(let L of wt.glows)L.show(at);if(at){let{rgb:L,level:M}=Tm(at);Object.assign(wt,{rgb:L,power:wt.full*M}),wt.tape.emissive.setRGB(...L.map(rt=>rt/255),ge),wt.tape.emissiveIntensity=M}else wt.tape.emissiveIntensity=0;Xt()},Wt;return{refreshShadows:Y.bulb.refresh,adapt:Xt,setCeiling(ht,at,wt=1){Object.assign(Y,{on:ht,rgb:at,power:X.power*(.3+.7*wt)}),Y.bulb.set(ht,at,Y.power),W.emissive.setRGB(...at.map(L=>L/255),ge),W.emissiveIntensity=ht?.4+.6*wt:0,Xt()},setLamp(ht,at,wt,L=1){Z[ht]?Z[ht](at):Kt(ht,at?Array(24).fill((wt??[255,255,255]).map(M=>M*(.35+.65*L))):null)},setLeds(ht,at){Kt(ht,at)},setTv(ht,at){let wt=JSON.stringify([ht,at]);if(wt===Wt)return;Wt=wt,I.map?.dispose();let L=ht===null?null:Em(ht);if(L){let M=new Cn(L);M.colorSpace=ge,M.anisotropy=8,I.map||(I.needsUpdate=!0),I.map=M}if(z.material=L?I:D,jt.on=q.visible=!!(L&&at),jt.on){let M=document.createElement("canvas");M.width=16,M.height=9,M.getContext("2d").drawImage(L,0,0,16,9);let rt=document.createElement("canvas");rt.width=96,rt.height=54;let Pt=rt.getContext("2d");Pt.drawImage(M,0,0,96,54);let dt=Pt.getImageData(0,0,96,54).data,Dt=Array.isArray(at)&&at,{rgb:Nt,level:Mt}=B((vt,qt)=>{if(Dt)return Dt;let Gt=(Math.min(53,Math.floor((1-qt)*54))*96+Math.min(95,Math.floor(vt*96)))*4,et=[dt[Gt],dt[Gt+1],dt[Gt+2]];return et.map(Ct=>Ct*Math.min(2.2,200/Math.max(80,...et)))});Object.assign(jt,{rgb:Nt,power:5*Mt})}Xt()},setAquarium(ht,at=1){let wt=ht?.35+.65*at:0;xt.emissiveIntensity=wt,ct.emissiveIntensity=.7*wt,ft.show(ht?Array(8).fill([190,235,240].map(L=>L*wt)):null)},setSeason(ht){return P.visible===ht?!1:(P.visible=ht,Y.bulb.refresh(),!0)},setTime(ht,at){let wt=ht%12+at/60;bt.m.rotation.x=at*Math.PI/30,bt.h.rotation.x=wt*Math.PI/6}}}var Rm=[7,14,21].flatMap(i=>Array.from({length:8},(t,e)=>[Math.cos(e*Math.PI/4)*i,Math.sin(e*Math.PI/4)*i])),Cm=i=>!!i&&["lamp","room","outdoor"].includes(i[0]),ka=i=>{for(;i;i=i.parent)if(i.userData.tap)return i.userData.tap;return null};var Pm=[[5.5,0],[6,5],[8.1,11.2],[11.9,16.6],[16.6,19.8],[21.6,21.4]],Rb=[[6.5,0],[7,4.8],[9,10.4],[12.7,15.5],[17.1,18.7],[21.8,20.3]],Cb=[[21.3,22.1],[19.6,22.1],[16.6,21.3],[11.9,18.9],[7.3,14.6],[5,11.6],[3.1,10.7],[0,10.5]],Tf={w:8,d:21.8,h:22.1};function Im(i,t){let e=new pe({color:3554624,roughness:.55}),n=a=>new Ss(a.map(c=>new Ot(...c))).getPoints(28),s=(a,c)=>new Xe(new Le([...a,...c]),{depth:Tf.w,bevelEnabled:!1}).translate(0,0,-Tf.w/2),r=s([new Ot(0,0),...n(Pm)],n(Cb)),o=s(n(Pm),n(Rb).reverse()),l={};for(let{id:a,x:c,y:u,dir:h,top:f}of Wi){l[a]??=new pe({color:15330542,roughness:.35,emissive:0});let d=new Pe;d.position.set(c,f-Tf.h,u),d.rotation.y=-h*Math.PI/2,d.userData.tap=["outdoor",a];for(let[p,y]of[[r,e],[o,l[a]]]){let m=new ke(p,y);m.castShadow=m.receiveShadow=!0,d.add(m)}i.add(d)}return{set(a,c,u=[255,226,186],h=1){let f=l[a];if(!f)return;let d=new re().setRGB(...u.map(y=>y/255),ge),p=c?.4+.6*h:0;f.emissive.copy(d),f.emissiveIntensity=p,Wi.forEach((y,m)=>{y.id===a&&t.uniforms.uSconceCol.value[m].copy(d).multiplyScalar(p*70)})}}}var $s=i=>i*Math.PI/180,Th=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function Dm(i,t,e=0){let n=$s(i-e),s=$s(t);return[Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)]}var Pb={sunny:0,"clear-night":0,windy:.2,partlycloudy:.45,"windy-variant":.6},Ib=["rainy","pouring","lightning","lightning-rainy","hail","snowy-rainy","fog"];function Nm(i){if(!i||["unavailable","unknown"].includes(i.state))return{clouds:0,wet:!1};let t=i.attributes?.cloud_coverage;return{clouds:typeof t=="number"?t/100:Pb[i.state]??1,wet:Ib.includes(i.state)}}function Um(i,{clouds:t=0,wet:e=!1}={}){let n=Th(-6,10,i);return{dusk:n,day:n*(e?.78:.95-.08*t),direct:Th(-.6,7,i)*(1-Th(.3,.95,t)),warm:1-Th(1,22,i),clouds:t}}var Kn=8,js=16,wn=Math.ceil((Se.w+2*js)/Kn),Xi=Math.ceil((Se.d+2*js)/Kn),Lb=380,Af=([i,t,e,n],s,r)=>s>=i&&s<e&&r>=t&&r<n,Db=yr.map(i=>Zs.find(({hinge:[t,e]})=>t>=i[0]&&t<=i[2]&&e>=i[1]&&e<=i[3])?.id??Vi.id),Nb=0,Om=1,Ah=2,Fm=3,Bm=4,Ub=(()=>{let i=new Uint8Array(wn*Xi),t=new Uint8Array(wn*Xi),e=new Uint8Array(wn*Xi);for(let n=0;n<Xi;n++)for(let s=0;s<wn;s++){let r=(s+.5)*Kn-js,o=(n+.5)*Kn-js,l=s+wn*n,a=(h,f)=>h<0||f<0||h>Se.w||f>Se.d||h>vn.x0&&h<vn.x1&&f>vn.y;if(a(r,o)){i[l]=Ah;continue}e[l]=[[-16,0],[16,0],[0,-16],[0,16]].some(([h,f])=>a(r+h,o+f))?1:0;let c=yr.findIndex(h=>Af(h,r,o)),u=di.findIndex(h=>Af(h.rect,r,o));c>=0?(i[l]=Bm,t[l]=c):u>=0?(i[l]=Fm,t[l]=u):i[l]=yh.some(h=>Af(h,r,o))?Nb:Om}return{kind:i,ref:t,skin:e}})(),Lm=null;function zm(i={},t={}){let{kind:e,ref:n,skin:s}=Ub,r=wn*Xi,o=Lm??new Float32Array(r),l=new Float32Array(r),a=new Float32Array(r),c=(Kn/Lb)**2;for(let p=0;p<r;p++)if(e[p]===Om)l[p]=1;else if(e[p]===Fm){let y=di[n[p]];l[p]=1,a[p]=.5*(1-(i[y.id]??0))*(y.z1-y.z0)/230}else if(e[p]===Bm){let y=Db[n[p]],m=t[y]??0;l[p]=m,y==="wejsciowe"&&(a[p]=.5*m)}let u=[];for(let p=0;p<r;p++)l[p]>0&&u.push(p);for(let p=0;p<500;p++){let y=0;for(let m of u){let g=l[m],v=Math.min(g,l[m-1]),T=Math.min(g,l[m+1]),b=Math.min(g,l[m-wn]),R=Math.min(g,l[m+wn]),w=a[m]+v*o[m-1]+T*o[m+1]+b*o[m-wn]+R*o[m+wn],x=a[m]+c+v+T+b+R,S=1.965*(w/x-o[m]);o[m]+=S,S>y?y=S:-S>y&&(y=-S)}if(y<2e-5)break}for(let p=0;p<r;p++)l[p]||(o[p]=0);Lm=o;let h=new Float32Array(r),f=new Float32Array(r),d=new Uint8Array(r);for(let p=0;p<r;p++)(e[p]===Ah||s[p])&&(f[p]=1),l[p]>0&&(h[p]=Math.min(1,Math.max(0,o[p])**.75*1.12),d[p]=1),e[p]===Ah&&(h[p]=1);for(let p=0;p<4;p++){let y=[];for(let m=1;m<Xi-1;m++)for(let g=1;g<wn-1;g++){let v=g+wn*m;if(d[v]||e[v]===Ah)continue;let T=[v-1,v+1,v-wn,v+wn].filter(b=>d[b]);T.length&&y.push([v,T.reduce((b,R)=>b+h[R],0)/T.length])}for(let[m,g]of y)h[m]=g,d[m]=1}return{level:h,open:f}}function km({level:i},[t,e,n,s]){let r=0,o=0;for(let l=e+Kn;l<s-Kn;l+=Kn)for(let a=t+Kn;a<n-Kn;a+=Kn)r+=i[Math.floor((a+js)/Kn)+wn*Math.floor((l+js)/Kn)],o++;return r/o}function Hm(i,t,e){let n=i.getTime()/864e5-10957.5,s=n/36525,r=(280.46646+36000.76983*s)%360,o=$s(357.52911+35999.05029*s),l=(1.914602-.004817*s)*Math.sin(o)+.019993*Math.sin(2*o)+289e-6*Math.sin(3*o),a=$s(r+l-.00569),c=$s(23.439291-.0130042*s),u=Math.asin(Math.sin(c)*Math.sin(a)),h=Math.atan2(Math.cos(c)*Math.sin(a),Math.cos(a)),f=$s((280.46061837+360.98564736629*n+e)%360)-h,d=$s(t),p=Math.asin(Math.sin(d)*Math.sin(u)+Math.cos(d)*Math.cos(u)*Math.cos(f))/Math.PI*180,y=Math.atan2(-Math.sin(f)*Math.cos(u),Math.sin(u)*Math.cos(d)-Math.cos(u)*Math.cos(f)*Math.sin(d))/Math.PI*180,m=p>-1?1.02/Math.tan($s(p+10.3/(p+5.11)))/60:0;return{azimuth:(y+360)%360,elevation:p+m}}function Gm(i,t){i.updateWorldMatrix(!0,!1);let e=new Uint8Array(wn*Xi*4),n=new ii(e,wn,Xi);n.magFilter=n.minFilter=mn;let s={uDayMap:{value:n},uDayInv:{value:i.matrixWorld.clone().invert()},uDayIn:{value:new re},uDark:{value:new re},uDayOut:{value:new re}},r=f=>f.toFixed(1),o=new WeakSet,l=Me.lights_fragment_begin,a="irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );",c="getDirectionalLightInfo( directionalLight, directLight );";if(!l.includes(a)||!l.includes(c))throw new Error("Inna wersja three: lights_fragment_begin");let u=`vec3 dayN = mat3(uDayInv) * inverseTransformDirection(normal, viewMatrix);
    vec2 dayAt = texture2D(uDayMap, (vDay.xz + dayN.xz * 4.0 + ${r(js)}) / vec2(${r(wn*Kn)}, ${r(Xi*Kn)})).rg;
    if (vDay.y > ${r(t-.6)}) dayAt = vec2(1.0);
    vec3 dayLevel = mix(uDark + uDayIn * dayAt.r, uDayOut, dayAt.g);
    `+l.replace(a,a.replace(");",") * dayLevel;")).replace(c,`${c}
      #if UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS
        directLight.color *= dayLevel;
      #endif`),h=f=>{if(!f.isMeshStandardMaterial||o.has(f))return;o.add(f);let d=f.onBeforeCompile,p=f.customProgramCacheKey();f.onBeforeCompile=(y,m)=>{d.call(f,y,m),Object.assign(y.uniforms,s),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uDayInv; varying vec3 vDay;`).replace("#include <project_vertex>",`#include <project_vertex>
          vec4 dayP = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            dayP = instanceMatrix * dayP;
          #endif
          vDay = (uDayInv * modelMatrix * dayP).xyz;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
uniform mat4 uDayInv; uniform sampler2D uDayMap; uniform vec3 uDayIn, uDark, uDayOut; varying vec3 vDay;`).replace("#include <lights_fragment_begin>",u)},f.customProgramCacheKey=()=>p+"|day",f.needsUpdate=!0};return{uniforms:s,cover(f){f.traverse(d=>{for(let p of[d.material].flat())p&&h(p)})},fill({level:f,open:d}){for(let p=0;p<wn*Xi;p++)e[p*4]=f[p]*255,e[p*4+1]=d[p]*255,e[p*4+3]=255;n.needsUpdate=!0}}}function Vm(i,t){let e=19,n=()=>(e=e*16807%2147483647)/2147483647,s=6,r=Je(2048,s*96,(d,p,y)=>{let m=y/s;for(let g=0;g<s;g++){d.save(),d.beginPath(),d.rect(0,g*m,p,m),d.clip(),d.fillStyle=["#8c664b","#85604a","#916b4e","#7f5b44","#8a644c","#947052"][g],d.fillRect(0,g*m,p,m);for(let v=0;v<90;v++){let T=n()*p,b=(g+n())*m,R=p*(.08+n()*.3),w=n()*10-5;d.globalAlpha=.12+n()*.3,d.strokeStyle=n()<.62?"#4d3427":"#b18c70",d.lineWidth=.8+n()*(v%9?1.6:5),d.beginPath(),d.moveTo(T,b),d.bezierCurveTo(T+R*.3,b+w,T+R*.7,b-w,T+R,b),d.stroke()}d.restore()}});r.wrapS=An;let o=t.apply(new pe({map:r,roughness:.75})),[l,a]=Fa.x,c=(d,p,y,m,g,v,T=.4)=>{let b=m-d,R=g-p,w=v-y,x=new os(b,w,R,3,T),{position:S,uv:H}=x.attributes,_=Math.floor(n()*s),A=n(),C=b>R,E=Math.max(C?R:b,w);for(let O=0;O<S.count;O++){let V=C?S.getX(O):S.getZ(O),k=(Math.max(C?R:b,w)===w?S.getY(O):C?S.getZ(O):S.getX(O))/E+.5;H.setXY(O,V/330+A,(_+.04+k*.92)/s)}i(x,o).position.set((d+m)/2,(y+v)/2,(p+g)/2)};for(let[d,p,y,m,g]of Fa.levels){let v=(p-d)/g;for(let b=0;b<g;b++){let R=b===g-1;c(l,d+b*v+.25,y-(R?3.4:2.4),a,d+(b+1)*v-.25+(R?1.2:0),y,R?1.6:.4)}c(l,p-2,m,a,p-.4,y-3);let T=Math.max(d,Se.d);for(let b of[l-.6,a-1])c(b,T,m,b+1.6,p-.4,y-2.6)}let u=vn.y,h=Fa.levels[0][2],f=h+Fa.skirting;for(let[d,p]of[[l,698],[798.5,a]])c(d,u,h,p,u+1.8,f);c(l,u+1.8,h,l+1.8,Se.d,f),c(a-1.8,u+1.8,h,a,Se.d,f)}function Wm(i,t){let e=41,n=()=>(e=e*16807%2147483647)/2147483647,s=4,[r,o]=Hn.x,l=o-r,a=Je(1024,s*256,(m,g)=>{for(let v=0;v<s;v++){let T=v*256;m.fillStyle=["#8f5a49","#895546","#94604e","#8c5848"][v],m.fillRect(0,T,g,256);for(let b=0;b<260;b++)m.globalAlpha=.05+n()*.12,m.fillStyle=n()<.5?"#5d372c":"#b98672",m.fillRect(n()*g,T+n()*256,30+n()*160,1+n()*2);m.globalAlpha=1;for(let b=0;b<17;b++){let R=T+11+b*6.3;m.fillStyle="#4a2a21",m.fillRect(0,R,g,2.6),m.fillStyle="rgba(214,166,146,.35)",m.fillRect(0,R+2.6,g,.9)}m.fillStyle="#24130e",m.fillRect(0,T,g,10),m.fillRect(0,T+118,g,12)}});a.wrapS=An,a.anisotropy=16;let c=t.apply(new pe({map:a,roughness:.8})),u=t.apply(new pe({color:1907224,roughness:1})),h=[],f=(m,g,v,T,b,R,w=.3)=>{let x=T-m,S=b-g,H=R-v,_=new os(x,H,S,2,w),{position:A,normal:C,uv:E}=_.attributes,O=Math.floor(n()*s),V=n();for(let k=0;k<A.count;k++){let j=S>5&&x>5,I=(j?C.getY(k)>.9:Math.abs(C.getY(k))<.5)?.02+(j?A.getZ(k)/S+.5:A.getY(k)/H+.5)*.46:.6+(A.getY(k)/H+.5)*.3;E.setXY(k,(x>S?A.getX(k):A.getZ(k))/200+V,1-(O+I)/s)}h.push(_.translate((m+T)/2,(v+R)/2,(g+b)/2))};Sf.forEach(([m,g])=>f(r,m,Hn.top-Hn.thick,o,g,Hn.top));let d=Sf.at(-1)[0],p=Hn.gap,y=Hn.thick;f(r-p-y,d-p-y,Ys,o+p+y,d-p,Hn.top);for(let m of[r-p-y,o+p])f(m,d-p,Ys,m+y,-.2,Hn.top);i(as(h),c),i(new Ie(l+2*p,1,p-d),u).position.set((r+o)/2,Hn.top-y-3,(d-p)/2)}function Xm(i,t){let e=[...i,...t],n=(p,y)=>[...new Set(e.flatMap(m=>[m[p],m[y]]))].sort((m,g)=>m-g),s=n("x0","x1"),r=n("y0","y1"),o=n("z0","z1"),l=s.length-1,a=r.length-1,c=o.length-1,u=new Array(l*a*c).fill(null),h=(p,y,m)=>p<0||y<0||m<0||p>=l||y>=a||m>=c?null:u[p+l*(y+a*m)],f=(p,y)=>{let m=s.indexOf(p.x0),g=s.indexOf(p.x1),v=r.indexOf(p.y0),T=r.indexOf(p.y1),b=o.indexOf(p.z0),R=o.indexOf(p.z1);for(let w=b;w<R;w++)for(let x=v;x<T;x++)for(let S=m;S<g;S++)u[S+l*(x+a*w)]=y};i.forEach(p=>f(p,p.tag)),t.forEach(p=>f(p,null));let d=[];for(let p=0;p<c;p++)for(let y=0;y<a;y++)for(let m=0;m<l;m++){let g=h(m,y,p);if(g===null)continue;let[v,T,b,R,w,x]=[s[m],s[m+1],r[y],r[y+1],o[p],o[p+1]],S=(H,_)=>{h(m+H[0],y+H[1],p+H[2])===null&&d.push({tag:g,dir:H,pts:_})};S([1,0,0],[[T,b,w],[T,R,w],[T,R,x],[T,b,x]]),S([-1,0,0],[[v,R,w],[v,b,w],[v,b,x],[v,R,x]]),S([0,1,0],[[T,R,w],[v,R,w],[v,R,x],[T,R,x]]),S([0,-1,0],[[v,b,w],[T,b,w],[T,b,x],[v,b,x]]),S([0,0,1],[[v,b,x],[T,b,x],[T,R,x],[v,R,x]]),S([0,0,-1],[[v,R,w],[T,R,w],[T,b,w],[v,b,w]])}return d}var Ha=([i,t,e,n],s,r,o)=>({x0:i,y0:t,x1:e,y1:n,z0:s,z1:r,tag:o});function Rf(i){let t=[[0,0,1316,862],[0,862,383.5,Se.d],[383.5,862,932.5,894],[932.5,862,1316,Se.d]],e=[...am.map(([s,r,o,l,a])=>Ha([s,r,o,l],Ys,a,"deck")),...t.map(s=>Ha(s,Ys,0,"wall")),...yh.map(s=>Ha(s,0,i,"wall"))],n=[...yr.map(s=>Ha(s,0,On,null)),...di.map(s=>Ha(s.rect,s.z0,s.z1,null))];return Xm(e,n)}var{over:Nn,soffit:ai}=oi,Gn=Se.w,Un=Se.d,So=[...vr,...lm],Rh=So.length,qm=([i,t,e])=>new re().setRGB(i/255,t/255,e/255,ge);function Ym(i){i.updateWorldMatrix(!0,!1);let t={uOutside:{value:0},uPlanInv:{value:i.matrixWorld.clone().invert()},uLampPos:{value:So.map(n=>new nt(n.x,ai,n.y))},uLampCol:{value:So.map(()=>new re(0,0,0))},uIcicles:{value:0},uSconcePos:{value:Wi.map(n=>new nt(n.x,n.top-7.5,n.y+n.dir*16))},uSconceCol:{value:Wi.map(()=>new re(0,0,0))}};return{uniforms:t,apply:n=>(n.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uPlanInv; varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <project_vertex>",`#include <project_vertex>
          mat4 toPlan = uPlanInv * modelMatrix;
          vPlan = (toPlan * vec4(transformed, 1.0)).xyz; vPlanN = mat3(toPlan) * objectNormal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uOutside, uIcicles; uniform vec3 uLampPos[${Rh}]; uniform vec3 uLampCol[${Rh}];
          uniform vec3 uSconcePos[${Wi.length}]; uniform vec3 uSconceCol[${Wi.length}];
          varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          bool inRecess = vPlan.x > ${(vn.x0-1).toFixed(1)} && vPlan.x < ${(vn.x1+1).toFixed(1)} && vPlan.z > ${(vn.y-20).toFixed(1)};
          bool outer = vPlan.x < 20.0 || vPlan.x > ${(Gn-20).toFixed(1)} || vPlan.z < 20.0 || vPlan.z > ${(Un-20).toFixed(1)} || inRecess;
          if (uOutside > 0.5 && outer && vPlan.y < ${ai.toFixed(1)}) {
            vec3 n = normalize(vPlanN), sum = vec3(0.0);
            for (int i = 0; i < ${Rh}; i++) {
              vec3 l = uLampPos[i] - vPlan; float d = length(l) + 0.001; l /= d;
              sum += uLampCol[i] * smoothstep(0.70, 0.97, l.y) * max(dot(n, l), 0.0) / (d + 25.0);
            }
            sum *= n.y > 0.5 ? 0.4 : 1.0;          // posadzka tarasu i ganku
            sum += vec3(0.62, 0.8, 1.0) * uIcicles * smoothstep(${(ai-173).toFixed(1)}, ${(ai-8).toFixed(1)}, vPlan.y) * (1.0 - abs(n.y));
            totalEmissiveRadiance += diffuseColor.rgb * sum;
          }
          // kinkiety: miękka plama na ścianie i na deskach przed nią, widoczna też w widoku wnętrza
          if (outer && vPlan.y < ${ai.toFixed(1)}) {
            vec3 n = normalize(vPlanN);
            for (int i = 0; i < ${Wi.length}; i++) {
              vec3 l = uSconcePos[i] - vPlan; float d = length(l) + 0.001;
              totalEmissiveRadiance += diffuseColor.rgb * uSconceCol[i] * max(dot(n, l / d), 0.0) / (d + 25.0) / (1.0 + d * d / 32000.0);
            }
          }`)},n.customProgramCacheKey=()=>"wash",n)}}function Zm({wash:i,oak:t,wallHeight:e}){let n=new Pe,s=(D,I,z=!0)=>{let $=new ke(D,I);return $.castShadow=$.receiveShadow=z,n.add($),$},r=(D,I,z)=>{let $=document.createElement("canvas");$.width=D,$.height=I,z($.getContext("2d"));let N=new Cn($);return N.colorSpace=ge,N.wrapS=N.wrapT=An,N.anisotropy=16,N},o=new pe({color:3488320,roughness:.6}),l=Math.max(oi.fascia,e-25),a=Math.tan(Mn.degToRad(oi.pitch)),c=Nn+6,u=Un/2+c,h=l-6*a+1,f=h+u*a,d=[-c,h,-c],p=[Gn+c,h,-c],y=[Gn+c,h,Un+c],m=[-c,h,Un+c],g=[-c+u,f,Un/2],v=[Gn+c-u,f,Un/2];{let D=r(512,512,xt=>{let ft=11,bt=()=>(ft=ft*16807%2147483647)/2147483647;for(let ot=0;ot<4;ot++)for(let X=0;X<4;X++){let W=X*128,P=ot*128,Z=(bt()-.5)*7,tt=xt.createLinearGradient(W,0,W+128,0);for(let[st,pt]of[[0,34],[.12,44],[.38,72],[.62,60],[.88,42],[1,32]])tt.addColorStop(st,`rgb(${pt+Z},${pt+4+Z},${pt+10+Z})`);xt.fillStyle=tt,xt.fillRect(W,P,128,128);let it=xt.createLinearGradient(0,P,0,P+128);it.addColorStop(0,"rgba(0,0,0,.55)"),it.addColorStop(.16,"rgba(0,0,0,.08)"),it.addColorStop(.85,"rgba(255,255,255,.03)"),it.addColorStop(1,"rgba(255,255,255,.14)"),xt.fillStyle=it,xt.fillRect(W,P,128,128)}}),I=[],z=[],$=Math.cos(Mn.degToRad(oi.pitch)),N=(xt,ft,bt)=>{for(let ot=1;ot<xt.length-1;ot++)for(let X of[xt[0],xt[ot],xt[ot+1]])I.push(...X),z.push(ft(X)/120,bt(X)/$/140)};N([m,y,v,g],xt=>xt[0],xt=>Un+c-xt[2]),N([p,d,g,v],xt=>xt[0],xt=>xt[2]+c),N([d,m,g],xt=>xt[2],xt=>xt[0]+c),N([y,p,v],xt=>xt[2],xt=>Gn+c-xt[0]);let Q=new Fe;Q.setAttribute("position",new fe(I,3)),Q.setAttribute("uv",new fe(z,2)),Q.computeVertexNormals(),s(Q,new pe({map:D,roughness:.6,side:Ee,shadowSide:Ee}));for(let[xt,ft]of[[g,v],[d,g],[m,g],[p,v],[y,v]]){let bt=new nt(...xt),ot=new nt(...ft),X=bt.distanceTo(ot),W=s(new hr(8,X,4,12),o);W.position.copy(bt).add(ot).multiplyScalar(.5),W.quaternion.setFromUnitVectors(new nt(0,1,0),ot.sub(bt).normalize())}let[U,q,B,J]=oi.chimney,K=Math.max(oi.chimneyTop,f+15),ct=(xt,ft,bt,ot)=>s(new Ie(B-U+xt,ft,J-q+xt),ot).position.set((U+B)/2,bt,(q+J)/2);ct(0,200,K-106,o),ct(8,6,K-3,o)}let T=(D,I)=>{let z=new D;return z.moveTo(-I,-I),z.lineTo(Gn+I,-I),z.lineTo(Gn+I,Un+I),z.lineTo(-I,Un+I),z.closePath(),z};{let D=T(Le,Nn+2);D.holes.push(T(zn,Nn-.5)),s(new Xe(D,{depth:l-ai+1,bevelEnabled:!1}).rotateX(Math.PI/2),o).position.y=l}{let D=r(500,512,N=>{for(let Q=0;Q<5;Q++)N.drawImage(t,Q*37,0,100,256,Q*100,0,100,512),N.fillStyle="rgba(60,32,8,.75)",N.fillRect(Q*100,0,5,512),N.fillStyle="rgba(255,225,170,.25)",N.fillRect(Q*100+5,0,3,512)}),I=new pe({map:D,roughness:.6}),z=(N,Q)=>{let U=new Ri(new Le(N.map(J=>new Ot(...J)))).rotateX(Math.PI/2),q=U.attributes.position,B=U.attributes.uv;for(let J=0;J<q.count;J++){let K=q.getX(J),ct=q.getZ(J);B.setXY(J,(Q?ct:K)/50,(Q?K:ct)/200)}s(U,I).position.y=ai};z([[-Nn,-Nn],[Gn+Nn,-Nn],[Gn,0],[0,0]],!0),z([[0,Un],[vn.x0,Un],[vn.x0,vn.y],[vn.x1,vn.y],[vn.x1,Un],[Gn,Un],[Gn+Nn,Un+Nn],[-Nn,Un+Nn]],!0),z([[-Nn,-Nn],[0,0],[0,Un],[-Nn,Un+Nn]],!1),z([[Gn,0],[Gn+Nn,-Nn],[Gn+Nn,Un+Nn],[Gn,Un]],!1),s(new qe(Gn-8,vn.y-8).rotateX(Math.PI/2),new pe({color:16052974,roughness:1}),!1).position.set(Gn/2,e-1.5,vn.y/2)}let b=new re(10131600),R=new Bi(new Ne(1,1,1,20),new gn,Rh),w=new Bi(new Ne(6,6,1,24),o,vr.length),x=new De;So.forEach((D,I)=>{let z=I<vr.length?4.4:2.4;R.setMatrixAt(I,x.makeScale(z,1.6,z).setPosition(D.x,ai-.6,D.y)),R.setColorAt(I,b),I<vr.length&&w.setMatrixAt(I,x.makeTranslation(D.x,ai-.4,D.y))}),R.frustumCulled=w.frustumCulled=!1,n.add(R,w);let S=r(64,64,D=>{let I=D.createRadialGradient(32,32,0,32,32,32);I.addColorStop(0,"rgba(255,255,255,1)"),I.addColorStop(.18,"rgba(255,255,255,.75)"),I.addColorStop(.45,"rgba(255,255,255,.16)"),I.addColorStop(1,"rgba(255,255,255,0)"),D.fillStyle=I,D.fillRect(0,0,64,64)}),H=1/Math.tan(Mn.degToRad(12)),_=(D,I,z)=>{let $=new Fe().setAttribute("position",new fe(D.flat(),3));z&&$.setAttribute("color",new fe(new Float32Array(D.length*3),3));let N=new cr($,new Fs({map:S,size:I*H,vertexColors:!!z,color:z?16777215:14281215,transparent:!0,depthWrite:!1,blending:es}));return N.renderOrder=5,N},A=_(So.map(D=>[D.x,ai-3,D.y]),26,!0);n.add(A);let C=new Pe,E=new Pe;{let D=5,I=()=>(D=D*16807%2147483647)/2147483647,z=[],$=[],N=[];Sh.forEach((Q,U)=>{let q=Sh[(U+1)%Sh.length];z.push(Q.x,ai,Q.y,q.x,ai,q.y,Q.x,ai,Q.y,Q.x,ai-Q.len,Q.y);for(let B=5;B<=Q.len;B+=5.5)(I()<.1?N:$).push([Q.x+I()*2-1,ai-B,Q.y+I()*2-1])}),C.add(new ea(new Fe().setAttribute("position",new fe(z,3)),new lo({color:12897492,transparent:!0,opacity:.55}))),E.add(_($,7),_(N,17)),C.add(E),n.add(C)}let O=(D,I,z,$)=>{R.setColorAt(D,I?z.clone().lerp(new re(1,1,1),.55):b),i.uniforms.uLampCol.value[D].copy(z).multiplyScalar(I?$:0);let N=I?z:new re(0,0,0);A.geometry.attributes.color.setXYZ(D,N.r,N.g,N.b)},V=()=>{R.instanceColor.needsUpdate=!0,A.geometry.attributes.color.needsUpdate=!0},k={season:!1,sople:!1},j=()=>{C.visible=k.season,E.visible=k.sople,i.uniforms.uIcicles.value=k.season&&k.sople?.18:0};return j(),{group:n,set(D,I,z=[255,214,165],$=1){if(D==="sople"){k.sople=I,j();return}So.forEach((N,Q)=>{let U=Q<vr.length;(U?N.group!==D:D!=="led_front")||O(Q,I,qm(z),(U?190:260)*(.25+.75*$))}),V()},setLeds(D){D.forEach((I,z)=>O(vr.length+z,Math.max(...I)>6,qm(I),260)),V()},setSeason(D){k.season=D,j()}}}function Cf(i,t,e=30){let n=null,s=e;for(let{id:r,rect:[o,l,a,c]}of pi){let u=Math.hypot(Math.max(o-i,0,i-a),Math.max(l-t,0,t-c));u<s&&(s=u,n=r)}return n}function Ch(i){let{rect:t}=pi.find(n=>n.id===i),e=[0,1,2,3].map(n=>{let s=n%2,r=1-s,o=n<2?-1:1,l=pi.filter(c=>c.id!==i&&c.rect[r]<t[r+2]&&c.rect[r+2]>t[r]).map(c=>o*(c.rect[(n+2)%4]-t[n])).filter(c=>c>=0),a=o<0?t[n]:(s?Se.d:Se.w)-t[n];return Math.abs(Math.min(32,a,...l))});return{rect:t,walls:e}}var Ga=[...Zs.map(i=>({id:i.id,key:i.id,kind:"door",open:15,idle:15})),{id:Vi.id,key:Vi.id,kind:"door",open:.25,idle:.25},...di.flatMap(i=>i.sashes.filter(Boolean).map(t=>({id:t,key:`okno:${t}`,kind:"window",open:i.z1-i.z0>=200?8:13,idle:0})))],Ph=di.map(i=>i.id);function $m(i,t,e){let n=e?.state;return n==="on"||n==="open"?t?.open_angle??t?.tilt_angle??i.open:n==="off"||n==="closed"||t?.entity?0:i.idle}function jm(i){let t=i?.attributes?.current_position;return typeof t=="number"?1-t/100:i?.state==="closed"?1:0}function Jm(i){let t=i?.attributes||{};return t.effect&&!/^(none|off|solid)$/i.test(t.effect)?null:t.rgb_color??[255,214,170]}function Km(i,t){return t[i?.season]?.state==="on"}function As(i,t){return t[i?.entity]?.state==="on"&&(!i.master||t[i.master]?.state==="on")}function Qm(i,t,e){let n=t[i?.entity]?.state;return n===void 0?e:n==="below_horizon"||n==="on"}var Ob=(i,t)=>pi.find(({rect:e})=>i>e[0]&&i<e[2]&&t>e[1]&&t<e[3])?.id;function Ih(i){if(i.kind==="window"){let e=di.find(p=>p.sashes.includes(i.id)),[n,s,r,o]=e.rect,l=e.sashes.length,a=(e.sashes.indexOf(i.id)+.5)/l,c=r-n>o-s,u=c?n+(r-n)*a:(n+r)/2,h=c?(s+o)/2:s+(o-s)*a,[f,d]={n:[0,1],s:[0,-1],w:[1,0],e:[-1,0]}[e.outer];return{x:u,y:h,z:(e.z0+e.z1)/2,outer:e.outer,room:Ob(u+f*60,h+d*60)}}let t=Zs.find(e=>e.id===i.id);return t?{x:t.hinge[0]+t.closed[0]*t.w/2,y:t.hinge[1]+t.closed[1]*t.w/2,z:100,outer:t.exterior?"s":null,room:t.exterior?"wiatrolap":t.id}:{x:Vi.x,y:(Vi.y0+Vi.y1)/2,z:100,outer:null,room:"spizarnia"}}var ls=nt,t0=["pasek_salon","pasek_rtv","choinka","domki"];for(let i of["clipping_planes_pars_vertex","clipping_planes_pars_fragment"])Me[i]=Me[i].replace(/(?<!centroid )varying vec3 vClipPosition/,"centroid varying vec3 vClipPosition");async function e0(i){let t=await new ma().loadAsync(i);return t.colorSpace=ge,t.anisotropy=16,t}function n0(i,t){let{wallHeight:e,elevation:n,azimuth:s,labels:r,names:o={},mirror:l,interactive:a,onTap:c,onZoom:u,orientation:h}=t,f=new fh({antialias:!0,alpha:!0});f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.shadowMap.enabled=!0,f.shadowMap.type=dr,i.appendChild(f.domElement),f.domElement.style.display="block";let d=new lr,p=new Pe;p.position.set(-Se.w/2,0,-Se.d/2);let y=new Pe;y.add(p),l&&(y.scale.x=-1),d.add(y);let m=Ym(p),g={},v={eye:(G,lt)=>Math.min(1,1/((g[G]??1)+lt))},T=new Map,b=(G,lt={})=>{let _t=G+JSON.stringify(lt);return T.has(_t)||T.set(_t,new pe({color:G,roughness:.8,...lt})),T.get(_t)},R=(G,lt,_t=!0)=>{let St=new ke(G,lt);return St.castShadow=St.receiveShadow=_t,p.add(St),St};{let G=[],lt=[],_t=[],St=new re;for(let{tag:Et,dir:zt,pts:Tt}of Rf(e)){let Vt=Math.max(...Tt.map(Qt=>Qt[2]));Et==="deck"?St.set(zt[2]>0?11117723:9209727):zt[2]>0&&Vt===e?St.set(4014924):Vt===0&&zt[2]>0?St.set(9402979):Vt<=0?St.set(10130570):St.set(15855336);let Zt=[Tt[0],Tt[3],Tt[2],Tt[1]];for(let Qt of[0,1,2,0,2,3])G.push(Zt[Qt][0],Zt[Qt][2],Zt[Qt][1]),lt.push(zt[0],zt[2],zt[1]),_t.push(St.r,St.g,St.b)}let gt=new Fe;gt.setAttribute("position",new fe(G,3)),gt.setAttribute("normal",new fe(lt,3)),gt.setAttribute("color",new fe(_t,3)),R(gt,m.apply(new pe({vertexColors:!0,roughness:.9})))}let w=G=>{let gt=document.createElement("canvas");gt.width=2*525,gt.height=1750;let Et=gt.getContext("2d"),zt=31,Tt=()=>(zt=zt*16807%2147483647)/2147483647;for(let Zt=0;Zt<10;Zt++)for(let Qt=0;Qt<2;Qt++){let se=Qt*525,ue=(9-Zt)*175;Et.save(),Et.beginPath(),Et.rect(se,ue,525,175),Et.clip(),Et.fillStyle=G.base,Et.fillRect(se,ue,525,175);for(let ce=0;ce<16;ce++){Et.save(),Et.translate(se+Tt()*525,ue+Tt()*175),Et.scale(525*(.08+Tt()*.2),175*(.15+Tt()*.35));let le=Et.createRadialGradient(0,0,0,0,0,1),_e=Tt()<.5?"120,114,108":"230,227,222";le.addColorStop(0,`rgba(${_e},.16)`),le.addColorStop(1,`rgba(${_e},0)`),Et.fillStyle=le,Et.fillRect(-1,-1,2,2),Et.restore()}if(G.waves==="all"||Zt>=4&&Zt<7)for(let ce=0;ce<9;ce++){let le=ue+(ce+.5)*175/9,_e=3+Tt()*4,He=Tt()*6;for(let[Ae,cn]of[[0,"rgba(95,89,83,.28)"],[4,"rgba(255,253,248,.3)"]]){Et.beginPath();for(let we=0;we<=525;we+=15)Et.lineTo(se+we,le+Ae+Math.sin(we/60+He)*_e+Math.sin(we/23+He*2)*1.5);Et.strokeStyle=cn,Et.lineWidth=3,Et.stroke()}}Et.restore()}Et.fillStyle=G.joint;for(let Zt=0;Zt<=10;Zt++)Et.fillRect(0,Zt*175-2,2*525,4);for(let Zt=0;Zt<=2;Zt++)Et.fillRect(Zt*525-2,0,4,1750);let Vt=new Cn(gt);return Vt.colorSpace=ge,Vt.wrapS=Vt.wrapT=An,Vt.anisotropy=8,Vt},x=G=>new pe({map:w(G),roughness:.45,side:Ee}),S=x({base:"#dedbd6",joint:"#6f6962"}),H=x({base:"#aba7a2",joint:"#7c7771",waves:"all"}),_=({room:G,n:lt,at:_t,span:[St,gt],joint:Et,door:zt,z:[Tt,Vt]=[0,e-.2],zJoint:Zt=0},Qt)=>{let se=lt==="n"||lt==="s",ue=lt==="s"||lt==="e"?1:-1,ce=zt?[[zt[1],Tt],[gt,Tt],[gt,Vt],[St,Vt],[St,On],[zt[1],On]]:[[St,Tt],[gt,Tt],[gt,Vt],[St,Vt]],le=new Ri(new Le(ce.map(([ye,Qe])=>new Ot(ye,Qe)))),{position:_e,uv:He,normal:Ae}=le.attributes,cn=_t+ue*.4;for(let ye=0;ye<_e.count;ye++){let Qe=_e.getX(ye),Ve=_e.getY(ye);He.setXY(ye,(Qe-Et)/150,(Ve-Zt)/250),se?(_e.setXYZ(ye,Qe,Ve,cn),Ae.setXYZ(ye,0,0,ue)):(_e.setXYZ(ye,cn,Ve,Qe),Ae.setXYZ(ye,ue,0,0))}let we=R(le,Qt,!1);return we.receiveShadow=!0,we.userData.tap=["surface",G],{m:we,wall:[se?1:0,_t]}};for(let G of rm){let{m:lt,wall:_t}=_(G,S);lt.userData.wall=_t}let A=[S,H];{let{room:G,rect:[lt,_t,St,gt],h:Et}=Ua,zt=R(new Ie(St-lt,Et,gt-_t),b(10131089));zt.position.set((lt+St)/2,Et/2,(_t+gt)/2),zt.userData.tap=["surface",G],_({room:G,n:"w",at:lt,span:[_t,gt],joint:gt-75,z:[0,Et],zJoint:Et},H),_({room:G,n:"s",at:gt,span:[lt,St],joint:lt,z:[0,Et],zJoint:Et},H);let Tt=H.clone();Tt.color.setScalar(.8);let Vt=new qe(St-lt,gt-_t).rotateX(-Math.PI/2).translate((lt+St)/2,Et+.1,(_t+gt)/2);for(let se=0,ue=Vt.attributes.position;se<ue.count;se++)Vt.attributes.uv.setXY(se,(ue.getZ(se)-(gt-75))/150,(ue.getX(se)-lt+3)/250);A.push(Tt);let Zt=R(Vt,Tt,!1);Zt.receiveShadow=!0,Zt.userData.tap=["surface",G],R(new Ie(1.2,1.2,gt-_t),new pe({color:14210252,roughness:.35,metalness:.3})).position.set(lt,Et,(_t+gt)/2)}let C=hm({root:p,mat:b,wallHeight:e,ambient:v,surfaces:A}),E={gres:{seed:41,tones:["#a8a29e","#a19b97","#aea9a5","#9b9591","#a6a19e"],dark:"98,90,85",light:"205,201,197",grain:["#776d66","#dbd6d0"],knots:.25,joint:"#2c2322",jointPx:6},panel:{seed:97,tones:["#c3bbb0","#bdb5aa","#c9c1b6","#b8b0a5","#c1b9ae"],dark:"118,107,95",light:"226,220,211",grain:["#8b7f72","#e6e0d6"],knots:.55,joint:"#4a4139",jointPx:4}},O=240,V=G=>{let _t=2048/O,St=document.createElement("canvas");St.width=St.height=2048;let gt=St.getContext("2d"),Et=G.seed,zt=()=>(Et=Et*16807%2147483647)/2147483647,Tt=20*_t,Vt=120*_t,Zt=G.tones,Qt=document.createElement("canvas");Qt.width=Math.ceil(Tt),Qt.height=Math.ceil(Vt);let se=Qt.getContext("2d");for(let ue=0;ue<12;ue++)for(let ce=0;ce<2;ce++){se.globalAlpha=1,se.fillStyle=Zt[Math.floor(zt()*Zt.length)],se.fillRect(0,0,Tt,Vt);for(let _e=0;_e<9;_e++){let He=zt()*Tt,Ae=zt()*Vt,cn=Tt*(.08+zt()*.2),we=Vt*(.12+zt()*.3);se.save(),se.translate(He,Ae),se.scale(cn,we);let ye=se.createRadialGradient(0,0,0,0,0,1),Qe=zt()<.62;ye.addColorStop(0,`rgba(${Qe?G.dark:G.light},.22)`),ye.addColorStop(1,`rgba(${Qe?G.dark:G.light},0)`),se.fillStyle=ye,se.fillRect(-1,-1,2,2),se.restore()}for(let _e=0;_e<170;_e++){let He=zt()*Tt,Ae=zt()*Vt,cn=Vt*(.05+zt()*.3),we=zt()*6-3;se.globalAlpha=.08+zt()*.18,se.strokeStyle=G.grain[zt()<.7?0:1],se.lineWidth=.6+zt()*1.1,se.beginPath(),se.moveTo(He,Ae),se.quadraticCurveTo(He+we,Ae+cn/2,He,Ae+cn),se.stroke()}if(zt()<G.knots){let _e=Tt*(.25+zt()*.5),He=Vt*(.1+zt()*.8);for(let Ae=4;Ae>0;Ae--)se.globalAlpha=.08,se.fillStyle="#5d524b",se.beginPath(),se.ellipse(_e,He,Ae*2.2,Ae*5,0,0,7),se.fill()}let le=(ue%2*40+ce*120)*_t;for(let _e of[le,le-2048])gt.drawImage(Qt,ue*Tt,_e),gt.fillStyle=G.joint,gt.fillRect(ue*Tt,_e-G.jointPx/2,Tt,G.jointPx)}gt.fillStyle=G.joint;for(let ue=0;ue<=12;ue++)gt.fillRect(ue*Tt-G.jointPx/2,0,G.jointPx,2048);return St},k={marmur:{seed:23,origin:[804,852],base:["#e9e5e0","#e6e2dd","#ebe8e3"],joint:"#6b645c",jointPx:5},beton:{seed:61,origin:[600,804],base:["#b4afa9","#b1aca6","#b7b2ac"],joint:"#4d4843",jointPx:5},jasny:{seed:13,origin:[152,312],base:["#d8d2c9","#d5cfc6","#dbd5cc"],joint:"#5a5048",jointPx:5},bialy:{seed:7,origin:[872,675.5],base:["#e8e5e0"],joint:"#4a3a30",jointPx:5}},j=(G,lt)=>{let gt=document.createElement("canvas");gt.width=gt.height=2048;let Et=gt.getContext("2d"),zt=lt.seed,Tt=()=>(zt=zt*16807%2147483647)/2147483647,Vt=(Qt,se,ue,ce,le,_e)=>{Et.save(),Et.translate(Qt,se),Et.scale(ue,ce);let He=Et.createRadialGradient(0,0,0,0,0,1);He.addColorStop(0,`rgba(${le},${_e})`),He.addColorStop(1,`rgba(${le},0)`),Et.fillStyle=He,Et.fillRect(-1,-1,2,2),Et.restore()},Zt=(Qt,se,ue,ce,le)=>{let _e=ue,He=[],Ae=[],cn=Math.ceil(ce/9);for(let we=0;we<=cn;we++){let ye=Math.sin(Math.PI*we/cn),Qe=le*ye*(.35+Tt()*.65)+.6;ue+=(Tt()-.5)*.7+(_e-ue)*.25,Qt+=Math.cos(ue)*9,se+=Math.sin(ue)*9;let Ve=-Math.sin(ue),hn=Math.cos(ue);He.push([Qt+Ve*Qe,se+hn*Qe]),Ae.unshift([Qt-Ve*Qe*.6,se-hn*Qe*.6])}Et.beginPath(),[...He,...Ae].forEach(([we,ye],Qe)=>Qe?Et.lineTo(we,ye):Et.moveTo(we,ye)),Et.closePath(),Et.fillStyle="rgba(168,154,142,.55)",Et.fill(),Et.beginPath(),He.forEach(([we,ye],Qe)=>Qe?Et.lineTo(we,ye):Et.moveTo(we,ye)),Et.strokeStyle="rgba(128,108,94,.6)",Et.lineWidth=1.8,Et.stroke()};for(let Qt=0;Qt<4;Qt++)for(let se=0;se<4;se++){let ue=Qt*512,ce=se*512;if(Et.save(),Et.beginPath(),Et.rect(ue,ce,512,512),Et.clip(),Et.fillStyle=lt.base[Math.floor(Tt()*lt.base.length)],Et.fillRect(ue,ce,512,512),G==="marmur"){let le=(Tt()<.7?.95:2.2)+(Tt()-.5)*.4;Zt(ue+Tt()*512*.45,ce-10,le,512*(.8+Tt()*.6),13),Tt()<.75&&Zt(ue+Tt()*512,ce+Tt()*512*.4,le+.3,512*(.4+Tt()*.5),7);for(let _e=0;_e<2;_e++)Zt(ue+Tt()*512,ce+Tt()*512,le-.8+Tt(),512*(.2+Tt()*.4),1.5)}else if(G==="beton"){for(let le=0;le<26;le++)Vt(ue+Tt()*512,ce+Tt()*512,512*(.08+Tt()*.25),512*(.06+Tt()*.18),Tt()<.5?"128,119,110":"214,208,199",.09);Et.fillStyle="rgba(96,88,80,.22)";for(let le=0;le<160;le++)Et.fillRect(ue+Tt()*512,ce+Tt()*512,1.5,1.5)}Et.restore()}Et.fillStyle=lt.joint;for(let Qt=0;Qt<=4;Qt++)Et.fillRect(Qt*512-lt.jointPx/2,0,lt.jointPx,2048),Et.fillRect(0,Qt*512-lt.jointPx/2,2048,lt.jointPx);return gt},D=G=>{let lt=new Cn(E[G]?V(E[G]):j(G,k[G]));return lt.colorSpace=ge,lt.wrapS=lt.wrapT=An,lt.anisotropy=8,lt},I=Object.fromEntries([...Object.keys(E),...Object.keys(k)].map(G=>[G,D(G)])),z=new Map;for(let G of pi){let[lt,_t,St,gt]=G.rect,zt=[G.poly||[[lt,_t],[St,_t],[St,gt],[lt,gt]],...(G.progi||[]).map(([_e,He,Ae,cn])=>[[_e,He],[Ae,He],[Ae,cn],[_e,cn]])],Tt=new Ri(zt.map(_e=>new Le(_e.map(([He,Ae])=>new Ot(He,-Ae))))).rotateX(-Math.PI/2),Vt=Tt.attributes.uv,Zt=Tt.attributes.position,Qt=O,[se,ue]=k[G.floor]?.origin||[0,0];for(let _e=0;_e<Vt.count;_e++)Vt.setXY(_e,(Zt.getX(_e)-se)/Qt,(Zt.getZ(_e)-ue)/Qt);let ce=new pe({map:I[G.floor],roughness:.85}),le=R(Tt,ce,!1);le.receiveShadow=!0,le.position.y=.3,le.userData.tap=["surface",G.id],z.set(G.id,le),G.id==="wc"&&A.push(le.material),r&&p.add(ft(o[G.id]||G.name,...G.label||[(lt+St)/2,(_t+gt)/2]))}let $=dm({root:p,mat:b,wallHeight:e,ambient:v,floor:z.get("sypialnia").material}),N=gm({root:p,mat:b,wallHeight:e,ambient:v,floor:z.get("pokoj_pn").material}),Q=xm({root:p,mat:b,wallHeight:e,ambient:v,floor:z.get("pokoj_pd").material}),U=_m({root:p,mat:b,wallHeight:e,ambient:v,floor:z.get("lazienka").material}),q=ym({root:p,mat:b,wallHeight:e,ambient:v,floor:z.get("wiatrolap").material}),B=vm({root:p,mat:b,wallHeight:e,ambient:v,floor:z.get("garderoba").material}),J=Sm({root:p,mat:b,wallHeight:e,floor:z.get("spizarnia").material}),K=Am({root:p,mat:b,wallHeight:e,ambient:v,floors:["salon","jadalnia","kuchnia","przedpokoj"].map(G=>z.get(G).material)});Vm(R,m),Wm(R,m);let ct=Im(p,m),xt=()=>{C.refreshShadows(),$.refreshShadows(),N.refreshShadows(),Q.refreshShadows(),U.refreshShadows(),q.refreshShadows(),B.refreshShadows(),K.refreshShadows()};function ft(G,lt,_t){let St=document.createElement("canvas"),gt=St.getContext("2d"),Et="600 40px system-ui, sans-serif";gt.font=Et,St.width=Math.ceil(gt.measureText(G).width)+36,St.height=60,gt.font=Et,gt.fillStyle="rgba(25,30,38,.72)",gt.beginPath(),gt.roundRect(0,0,St.width,60,30),gt.fill(),gt.fillStyle="#fff",gt.textAlign="center",gt.textBaseline="middle",gt.fillText(G,St.width/2,32);let zt=new Cn(St);zt.colorSpace=ge;let Tt=new ta(new oo({map:zt,depthTest:!1}));return Tt.position.set(lt,e,_t),Tt.scale.set(St.width*.42,St.height*.42,1),Tt.renderOrder=10,Tt}let bt=(G,lt)=>{let _t=document.createElement("canvas");_t.width=_t.height=256;let St=_t.getContext("2d");St.fillStyle=G,St.fillRect(0,0,256,256);let gt=7,Et=()=>(gt=gt*16807%2147483647)/2147483647;for(let zt=0;zt<90;zt++){let Tt=Et()*256,Vt=.6+Et()*2.2,Zt=Et()*6-3;St.strokeStyle=lt[zt%lt.length],St.lineWidth=Vt,St.globalAlpha=.25+Et()*.5,St.beginPath(),St.moveTo(Tt,0),St.bezierCurveTo(Tt+Zt,80,Tt-Zt,170,Tt,256),St.stroke()}return _t},ot=(G,lt)=>{let _t=new Cn(G);return _t.colorSpace=ge,_t.wrapS=_t.wrapT=An,_t.repeat.set(...lt),new pe({map:_t,roughness:.6})},X=bt("#b57d35",["#8a5418","#d29c4e","#70420f"]),W=bt("#f3f0ec",["#dfdad4","#fcfbf9","#cdc7c0"]),P=m.apply(ot(X,[1/90,1/90])),Z=m.apply(ot(X,[1,1])),tt=ot(W,[1/100,1/100]),it=b(11842480,{metalness:.15,roughness:.4}),st=(G,lt,_t,St,gt,Et,zt,Tt)=>{let Vt=new Le;Vt.moveTo(lt,0),Vt.lineTo(lt,On),Vt.lineTo(_t,On),Vt.lineTo(_t,0),Vt.lineTo(gt,0),Vt.lineTo(gt,On-5),Vt.lineTo(St,On-5),Vt.lineTo(St,0),Vt.closePath();let Zt=new Xe(Vt,{depth:zt-Et,bevelEnabled:!1}),Qt=R(Zt,Tt);G?Qt.position.z=Et:(Qt.rotation.y=-Math.PI/2,Qt.position.x=zt)},pt=(G,lt,_t,St,gt,Et,zt)=>{let Tt=new Le,Vt=5,Zt=On+Vt;Tt.moveTo(lt-Vt,0),Tt.lineTo(lt-Vt,Zt),Tt.lineTo(_t+Vt,Zt),Tt.lineTo(_t+Vt,0),Tt.lineTo(gt,0),Tt.lineTo(gt,On-5),Tt.lineTo(St,On-5),Tt.lineTo(St,0),Tt.closePath();let Qt=R(new Xe(Tt,{depth:1.2,bevelEnabled:!1}),tt),se=zt>0?Et:Et-1.2;Qt.userData.wall=[G?1:0,Et],G?Qt.position.z=se:(Qt.rotation.y=-Math.PI/2,Qt.position.x=se+1.2)},Lt=On-6,mt=.155,Y=[[.179,.206],[.327,.353],[.472,.501],[.619,.649],[.766,.797]],jt=new pe({color:15923450,emissive:14675698,emissiveIntensity:.32,transparent:!0,opacity:.9,roughness:.3}),Xt=G=>{let St=document.createElement("canvas");St.width=512,St.height=1280;let gt=St.getContext("2d"),Et=mt*512;for(let Tt=0;Tt<1280;Tt+=160)gt.save(),gt.translate(0,Tt+160),gt.rotate(-Math.PI/2),gt.drawImage(W,0,0,160,512),gt.restore();for(let Tt of[0,512-Et])gt.drawImage(W,0,0,80,256,Tt,0,Et,1280);let zt=(Tt,Vt=.45,Zt=2)=>{gt.fillStyle=`rgba(70,64,58,${Vt})`,gt.fillRect(Et,Tt,512-2*Et,Zt)};return zt(.061*1280),zt(.916*1280),gt.fillStyle="rgba(60,55,50,.7)",gt.fillRect(Et-1,0,3,1280),gt.fillRect(512-Et-2,0,3,1280),Y.slice(G).forEach(([Tt,Vt])=>{gt.fillStyle="rgba(95,86,78,.10)",gt.fillRect(Et,Tt*1280,512-2*Et,(Vt-Tt)*1280),zt(Tt*1280,.65,3),zt(Vt*1280,.65,3)}),St},Kt=new Map,Wt=(G,lt)=>{let _t=new Pe,St=new Le,gt=mt*G;St.moveTo(0,0),St.lineTo(G,0),St.lineTo(G,Lt),St.lineTo(0,Lt),St.closePath();for(let[zt,Tt]of Y.slice(0,lt)){let Vt=Lt*(1-zt),Zt=Lt*(1-Tt),Qt=new zn;Qt.moveTo(gt,Zt),Qt.lineTo(gt,Vt),Qt.lineTo(G-gt,Vt),Qt.lineTo(G-gt,Zt),Qt.closePath(),St.holes.push(Qt);let se=new ke(new Ie(G-2*gt,Vt-Zt,1.2),jt);se.position.set(G/2,(Zt+Vt)/2,0),_t.add(se)}Kt.has(lt)||Kt.set(lt,Xt(lt));let Et=new ke(new Xe(St,{depth:4,bevelEnabled:!1}).translate(0,0,-2),ot(Kt.get(lt),[1/G,1/Lt]));return Et.material.map.anisotropy=8,Et.castShadow=Et.receiveShadow=!0,_t.add(Et),_t},ht=(G,lt,_t)=>(G.userData.tap=[lt,_t],G),at=new Map;for(let G of Zs){let lt=G.closed[0]!==0,[_t,St]=G.hinge,gt=yr.find(([we,ye,Qe,Ve])=>_t>=we&&_t<=Qe&&St>=ye&&St<=Ve),Et=lt?_t:St,zt=Et+(lt?G.closed[0]:G.closed[1])*G.w,Tt=lt?St:_t,Vt=-(lt?G.swing[1]:G.swing[0]),Zt=lt?gt[3]-gt[1]:gt[2]-gt[0],Qt=G.exterior?12:Zt,[se,ue]=[Tt,Tt+Vt*Qt].sort((we,ye)=>we-ye),[ce,le]=lt?[gt[0],gt[2]]:[gt[1],gt[3]];if(st(lt,ce,le,Math.min(Et,zt),Math.max(Et,zt),se,ue,G.exterior?b(3093559):tt),!G.exterior)for(let[we,ye]of[[se,-1],[ue,1]])pt(lt,ce,le,Math.min(Et,zt),Math.max(Et,zt),we,ye);let _e=ht(new Pe,"door",G.id);_e.position.set(_t,0,St),_e.userData.wall=[lt?1:0,Tt],p.add(_e);let He=Math.atan2(-G.closed[1],G.closed[0]),Ae=-Math.sign(Math.sin(He)*G.swing[0]+Math.cos(He)*G.swing[1]),cn=(we,ye,Qe,Ve,hn)=>{let xn=new ke(we,ye);xn.position.set(Qe,Ve,hn),xn.castShadow=xn.receiveShadow=!0,_e.add(xn)};if(G.exterior){cn(new Ie(G.w,Lt,4),b(3685954),G.w/2,Lt/2+.8,Ae*2);let we=(Ve,hn,xn)=>cn(new Xe(new Le(Ve.map(Ar=>new Ot(...Ar))),{depth:hn,bevelEnabled:!1}).translate(0,0,-hn/2),xn,0,0,Ae*2),ye=Ve=>30+22*((Ve-98)/68)**2,Qe=18;for(let[Ve,hn]of[[30,58],[63,93],[99,129],[136,166]])for(let[xn,Ar,Io]of[[0,4.8,b(12894909,{roughness:.4})],[3.2,5.2,b(11123910,{roughness:.12})]])we([[ye(Ve)+xn,Ve+xn],[ye(Ve)+Qe-xn,Ve+xn],[ye(hn)+Qe-xn,hn-xn],[ye(hn)+xn,hn-xn]],Ar,Io)}else{let we=Wt(G.w,G.glass);we.position.set(0,.8,Ae*2),_e.add(we)}for(let we of[-1,1]){let ye=Ae*2+we*2.4;cn(new Ie(5,5,.8),it,G.w-6,105,ye),cn(new Ie(5,5,.8),it,G.w-6,98,ye),cn(new Ie(1.6,1.6,4),it,G.w-6,105,ye+we*2),cn(new Ie(13,1.6,1.4),it,G.w-11.7,105,ye+we*4)}at.set(G.id,we=>{let ye=Mn.degToRad(we),Qe=G.closed[0]*Math.cos(ye)+G.swing[0]*Math.sin(ye),Ve=G.closed[1]*Math.cos(ye)+G.swing[1]*Math.sin(ye);_e.rotation.y=Math.atan2(-Ve,Qe)})}{let G=Vi,lt=Wt(G.y1-G.y0,G.glass),_t=(G.y1-G.y0)/2;lt.rotation.y=-Math.PI/2,p.add(lt);let St=R(new Ie(2,30,3),it),gt=R(new Ie(7.5,13,G.y1-G.y0+G.travel+6),tt);gt.position.set(G.x+.2,On+6,(G.y0+G.y1-G.travel)/2),ht(lt,"door",G.id),lt.userData.wall=St.userData.wall=gt.userData.wall=[0,G.x];let Et=[-1,1].map(zt=>[zt,R(new Ie(1.5,16,4),it)]);for(let[,zt]of Et)zt.userData.wall=[0,G.x];at.set(G.id,zt=>{let Tt=(G.y0+G.y1)/2-zt*G.travel;lt.position.set(G.x+1.8,4,Tt-_t);for(let[Vt,Zt]of Et)Zt.position.set(G.x-.7,On-1,Tt+Vt*28);St.position.set(G.x-1,103,Tt+_t-6)})}let wt=new pe({color:10474741,transparent:!0,opacity:.32,roughness:.1,depthWrite:!1}),L=b(15921388,{roughness:.4}),M=(G,lt,_t,St,gt=[[_t,G-_t]])=>{let Et=new Le;Et.moveTo(0,0),Et.lineTo(G,0),Et.lineTo(G,lt),Et.lineTo(0,lt),Et.closePath();for(let[Tt,Vt]of gt){let Zt=new zn;Zt.moveTo(Tt,_t),Zt.lineTo(Tt,lt-_t),Zt.lineTo(Vt,lt-_t),Zt.lineTo(Vt,_t),Zt.closePath(),Et.holes.push(Zt)}let zt=new ke(new Xe(Et,{depth:St,bevelEnabled:!1}).translate(0,0,-St/2),P);return zt.castShadow=zt.receiveShadow=!0,zt},rt=(G,lt)=>{let _t=new ke(new qe(G,lt),wt);return _t.position.set(G/2,lt/2,0),_t},Pt=(G,lt,_t,St,gt,Et,zt,Tt)=>{let Vt=new ke(new Ie(lt,_t,St),Tt);return Vt.position.set(gt,Et,zt),Vt.castShadow=Vt.receiveShadow=!0,G.add(Vt),Vt},dt=(()=>{let G=document.createElement("canvas");G.width=256,G.height=32;let lt=G.getContext("2d");return lt.drawImage(X,0,0,256,256,0,0,256,32),lt.fillStyle="rgba(255,230,180,.35)",lt.fillRect(0,2,256,5),lt.fillStyle="rgba(50,25,0,.55)",lt.fillRect(0,26,256,6),G})();for(let G of di){let[lt,_t,St,gt]=G.rect,Et=G.outer==="n"||G.outer==="s",zt=Et?St-lt:gt-_t,Tt=G.z1-G.z0,Vt=ht(new Pe,"shutter",G.id),[Zt,Qt,se]={n:[lt,_t,0],s:[St,gt,Math.PI],e:[St,_t,-Math.PI/2],w:[lt,gt,Math.PI/2]}[G.outer];Vt.position.set(Zt,G.z0,Qt),Vt.rotation.y=se,Vt.userData.wall=Et?[1,_t]:[0,lt],p.add(Vt);let ue=G.outer==="s"||G.outer==="w",ce=G.sashes.length,le=zt/ce,_e=G.sashes.map((Ve,hn)=>[hn*le,(hn+1)*le]),He=M(zt,Tt,6,7,_e.map(([Ve,hn],xn)=>[Ve+(xn?3:6),hn-(xn<ce-1?3:6)]));He.position.z=G.depth,Vt.add(He),G.sashes.forEach((Ve,hn)=>{let[xn,Ar]=_e[ue?ce-1-hn:hn],Io=xn+(xn===0?4:1),Vf=Ar-(Ar===zt?4:1),$a=Vf-Io,ja=Tt-8;if(!Ve){let Ja=rt($a,ja);Ja.position.set((Io+Vf)/2,Tt/2,G.depth),Vt.add(Ja);return}let Lo=ht(new Pe,"window",Ve);Lo.position.set(Io,4,G.depth+(G.psk?7.5:4.5));let G0=M($a,ja,G.psk?8:7,5);Lo.add(G0,rt($a,ja));let V0=xn===0&&ce>1?$a-3.5:3.5;Pt(Lo,2,12,2.5,V0,Math.min(ja*.45,100),4,it),Vt.add(Lo),at.set(`okno:${Ve}`,Ja=>{Lo.rotation.x=Mn.degToRad(Ja)})});let Ae=Math.min(17,Tt*.22),cn=G.depth-4.5,we=ht(new Pe,"shutter",G.id);Pt(we,zt,Ae,cn,zt/2,Tt-Ae/2,cn/2,Z);for(let Ve of[2,zt-2])Pt(we,4,Tt-Ae,5,Ve,(Tt-Ae)/2,6,Z);let ye=new Cn(dt);ye.colorSpace=ge,ye.wrapS=ye.wrapT=An;let Qe=Pt(we,zt-6,1,2,zt/2,0,6,m.apply(new pe({map:ye,roughness:.6})));if(Vt.add(we),at.set(`roleta:${G.id}`,Ve=>{let hn=Math.max(0,Math.min(1,Ve))*(Tt-Ae);Qe.visible=hn>.5,Qe.scale.y=Math.max(hn,.5),Qe.position.y=Tt-Ae-hn/2,ye.repeat.set(1,hn/5.5)}),G.z0>0){let Ve=Et?gt-_t:St-lt;Pt(Vt,zt+8,3,14,zt/2,1.5,Ve+2,G.id.startsWith("pokoj_")?Z:L)}}let Dt=new ga(16777215,10131087,1.9);d.add(Dt);let Nt=new po(16774374,1.15);Nt.position.set(-600,1400,700),Nt.castShadow=!0,Nt.shadow.mapSize.set(2048,2048),Object.assign(Nt.shadow.camera,{left:-950,right:950,top:950,bottom:-950,near:200,far:3200}),Nt.shadow.bias=-4e-4,Nt.shadow.normalBias=1.2,d.add(Nt);let Mt=new po(16777215,.75);Mt.position.set(-350,1400,500),d.add(Mt);{let lt=[[2,2],[Se.w-2,2],[Se.w-2,Se.d-2],[932.5,Se.d-2],[932.5,892],[383.5,892],[383.5,Se.d-2],[2,Se.d-2]],_t=new ke(new Ri(new Le(lt.map(([St,gt])=>new Ot(St,-gt)))).rotateX(-Math.PI/2),new gn({colorWrite:!1,depthWrite:!1,side:Ee}));if(_t.position.set(-Se.w/2,e-.8,-Se.d/2),l&&(_t.scale.x=-1,_t.position.x*=-1),_t.castShadow=!0,d.add(_t),h!==void 0){let St=oi.over,gt=new Le([[-St,-St],[Se.w+St,-St],[Se.w+St,Se.d+St],[-St,Se.d+St]].map(([Vt,Zt])=>new Ot(Vt,-Zt)));gt.holes.push(new zn(lt.map(([Vt,Zt])=>new Ot(Vt,-Zt))));let Et=new ke(new Ri(gt).rotateX(-Math.PI/2),_t.material);Et.position.copy(_t.position).setY(oi.soffit),Et.scale.copy(_t.scale),Et.castShadow=!0;let zt=[];for(let{dir:Vt,pts:Zt}of Rf(e)){let[Qt,se]=[0,1].map(le=>(Zt[0][le]+Zt[2][le])/2),ue=[Qt+Vt[0]*5,se+Vt[1]*5];if(!Vt[2]&&Zt.some(le=>le[2]>0)&&(ue[0]<0||ue[1]<0||ue[0]>Se.w||ue[1]>Se.d||ue[0]>383.5&&ue[0]<932.5&&ue[1]>894))for(let le of[0,1,2,0,2,3])zt.push(Zt[le][0]-Vt[0]*4,Zt[le][2],Zt[le][1]-Vt[1]*4)}let Tt=new ke(new Fe().setAttribute("position",new fe(zt,3)),_t.material);Tt.position.copy(_t.position).setY(0),Tt.scale.copy(_t.scale),Tt.castShadow=!0,d.add(Et,Tt)}}let vt=new qn(24,1,100,2e4),qt=[];for(let G of[-Se.w/2,Se.w/2])for(let lt of[-Se.d/2-260,Se.d/2+120])for(let _t of[-47,e])qt.push(new ls(G,_t,lt));let Gt=[];{let G=Se.w/2+oi.over+5,lt=Se.d/2+oi.over+5;for(let _t of[-G,G])for(let St of[-lt,lt])for(let gt of[-47,oi.fascia])Gt.push(new ls(_t,gt,St));for(let _t of[-190,190])Gt.push(new ls(_t,627,0))}let et=!1,Ct=!1,kt=new ls(0,0,-50),Ht=3e3,$t=(G,lt)=>{let _t=Mn.degToRad(G),St=Mn.degToRad(lt);vt.position.set(Math.sin(St)*Math.cos(_t),Math.sin(_t),Math.cos(St)*Math.cos(_t)).multiplyScalar(Ht).add(kt),vt.lookAt(kt),vt.updateMatrixWorld()},yt=50,Bt=G=>{let[lt,_t,St,gt]=te.rect,Et=[];for(let zt of[lt,St])for(let Tt of[_t,gt])for(let Vt of[0,e])Et.push(p.localToWorld(new ls(zt,Vt,Tt)));p.localToWorld(kt.set((lt+St)/2,e*.36,(_t+gt)/2)),Ht=1500;for(let zt=0;zt<6;zt++){let Tt=0;for(let Vt=0;Vt<360;Vt+=30){$t(yt,Vt);for(let Zt of Et){let Qt=Zt.clone().project(vt);Tt=Math.max(Tt,Math.abs(Qt.x),Math.abs(Qt.y))}}Ht*=Tt/.9}$t(yt,G)},Ut=()=>{if(te)return Bt(Rt.getAzimuthalAngle()*Mn.RAD2DEG);let G=et?9:n,lt=et?24:s,_t=et?Gt:qt;kt.set(0,0,-50);for(let St=0;St<8;St++){$t(G,lt);let gt=_t.map(Qt=>Qt.clone().project(vt)),Et=gt.map(Qt=>Qt.x),zt=gt.map(Qt=>Qt.y),Tt=(Math.max(...Et)+Math.min(...Et))/2,Vt=(Math.max(...zt)+Math.min(...zt))/2,Zt=Math.tan(Mn.degToRad(vt.fov/2))*Ht;kt.addScaledVector(new ls().setFromMatrixColumn(vt.matrixWorld,0),Tt*Zt*vt.aspect),kt.addScaledVector(new ls().setFromMatrixColumn(vt.matrixWorld,1),Vt*Zt),Ht*=Math.max((Math.max(...Et)-Math.min(...Et))/2,(Math.max(...zt)-Math.min(...zt))/2)/.96}$t(G,lt)},Jt=0,Yt=()=>{Jt||(Jt=requestAnimationFrame(()=>{Jt=0,F()}))},Ft=p.children.filter(G=>G.isSprite),te=null,Ge=0,an=0;d.traverse(G=>{G.isLight&&G.layers.enable(1)});let Qn=[[1,0],[0,1],[-1,0],[0,-1]].map(([G,lt])=>new ei(new ls(G,0,lt),0)),tr=new ke(new qe(2,2),new hi({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{a:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float a;void main(){gl_FragColor=vec4(.035,.045,.06,a);}"}));tr.frustumCulled=!1;let Xa=new lr;Xa.add(tr);let Eo=[],To=[];p.updateWorldMatrix(!0,!0);{let G=p.matrixWorld.clone().invert(),lt=new Ai;p.traverse(St=>{St.isMesh&&!St.userData.solid&&(lt.setFromObject(St).applyMatrix4(G),To.push({o:St,a:[lt.min.x,lt.min.z],z:[lt.min.y,lt.max.y],b:[lt.max.x,lt.max.z]}))});let _t=St=>{if(St.isMesh&&!St.userData.wall&&!St.userData.keep){let{min:gt,max:Et}=lt.setFromObject(St).applyMatrix4(G),zt=gt.y>20&&Cf((gt.x+Et.x)/2,(gt.z+Et.z)/2,20),Tt=zt&&Ch(zt).rect;Tt&&[[Et.x-Tt[0],gt.x-Tt[0]],[Et.z-Tt[1],gt.z-Tt[1]],[Tt[2]-gt.x,Tt[2]-Et.x],[Tt[3]-gt.z,Tt[3]-Et.z]].forEach(([Vt,Zt],Qt)=>{Vt>0&&(Vt<3.95||Vt<12&&Vt+Zt<1)&&(St.userData.wall=[Qt%2,Tt[Qt]])})}St.userData.wall?Eo.push(St):St.children.forEach(_t)};_t(p)}let Yi=new lr,er=Yi.add(new Pe).children[0];er.matrixAutoUpdate=!1,er.matrix.copy(p.matrixWorld);let Ao=[0,1,2,3].map(()=>{let G=new ke(new qe(1,e),new gn({color:4146509,side:Ee}));return G.visible=!1,er.add(G),G}),Ro=G=>{let lt=G.userData.wall;return lt&&[lt[0],lt[0]+2].some(_t=>te.near[_t]&&Math.abs(lt[1]-te.rect[_t])<40)},nr=()=>{let G=p.worldToLocal(vt.position.clone()),{rect:lt,walls:_t}=te;te.near=[],te.at=[],Qn.forEach((St,gt)=>{let Et=gt<2?-1:1,zt=Et*((gt%2?G.z:G.x)-lt[gt])>0,Tt=lt[gt]+Et*(zt?_t[gt]?-.2:0:_t[gt]&&_t[gt]-.3);te.near[gt]=zt,te.at[gt]=Tt,St.normal.set(gt%2?0:-Et,0,gt%2?-Et:0),St.constant=Et*Tt,St.applyMatrix4(p.matrixWorld)})},Co=66,qa=96,cs=new Map,zh=(G,lt)=>{let _t=G+lt,{rect:St,walls:gt}=Ch(G),Et=lt%2;if(cs.has(_t))return cs.get(_t);let zt=ce=>lt<2?ce.b[Et]-St[lt]:St[lt]-ce.a[Et],Tt=ce=>lt<2?ce.a[Et]-St[lt]:St[lt]-ce.b[Et],Vt=(ce,le)=>(ce.a[le]+ce.b[le])/2,Zt=(ce,le,_e)=>Math.min(ce.b[_e],le.b[_e])-Math.max(ce.a[_e],le.a[_e]),Qt=gt[lt]?To.filter(ce=>(ce.o.userData.stands??lt)===lt&&ce.z[1]>4&&ce.z[0]<215&&zt(ce)>0&&zt(ce)<=qa&&[0,1].every(le=>Vt(ce,le)>St[le]&&Vt(ce,le)<St[le+2])):[],se=new Set(Qt.filter(ce=>ce.z[1]>90&&ce.z[0]<150&&(zt(ce)<=Co||Tt(ce)<8)));for(let ce=!0;ce;){ce=!1;for(let le of Qt){if(se.has(le))continue;let _e=He=>[0,1].every(Ae=>Vt(le,Ae)>He.a[Ae]-3&&Vt(le,Ae)<He.b[Ae]+3)||zt(le)<=Co&&[0,1].every(Ae=>Zt(le,He,Ae)>Math.min(1,(le.b[Ae]-le.a[Ae])/2));[...se].some(_e)&&(se.add(le),ce=!0)}}let ue=[...se].map(ce=>ce.o);return cs.set(_t,ue),ue},Po=()=>new Set(te.near.flatMap((G,lt)=>G?zh(te.id,lt):[])),Ya=G=>{let lt=[...new Set([...G].flatMap(_t=>_t.material))].map(_t=>[_t,{blending:_t.blending,blendSrc:_t.blendSrc,blendDst:_t.blendDst,blendSrcAlpha:_t.blendSrcAlpha,blendDstAlpha:_t.blendDstAlpha,blendAlpha:_t.blendAlpha,colorWrite:_t.colorWrite,depthWrite:_t.depthWrite}]);vt.layers.set(1);for(let[_t]of lt)Object.assign(_t,{colorWrite:!1,depthWrite:!0});f.render(d,vt);for(let[_t,St]of lt)Object.assign(_t,{colorWrite:St.colorWrite,depthWrite:!1,blending:gc,blendSrc:yc,blendDst:vc,blendSrcAlpha:xc,blendDstAlpha:_c,blendAlpha:.3});f.render(d,vt);for(let[_t,St]of lt)Object.assign(_t,St);vt.layers.set(0)},Is=new Map,kh={n:[0,-1],s:[0,1],w:[-1,0],e:[1,0]},Hh=()=>{if(!Is.size)return;let G=p.worldToLocal(vt.position.clone()),{clientWidth:lt,clientHeight:_t}=f.domElement;for(let{el:St,spot:gt}of Is.values()){let Et=kh[gt.outer],zt=et?Et&&(G.x-gt.x)*Et[0]+(G.z-gt.y)*Et[1]>0:!te||gt.room===te.id,Tt=p.localToWorld(et?new ls(gt.x,gt.z,gt.y):new ls(gt.x,te?gt.z:e+6,gt.y)).project(vt);St.hidden=!zt||Math.abs(Tt.x)>1||Math.abs(Tt.y)>1,St.hidden||(St.style.transform=`translate(${(Tt.x+1)/2*lt}px,${(1-Tt.y)/2*_t}px)`)}},Za=G=>{let lt=G.map(_t=>_t.key);for(let[_t,St]of Is)lt.includes(_t)||(St.el.remove(),Is.delete(_t));for(let _t of G)Is.has(_t.key)||Is.set(_t.key,{spot:Ih(_t),el:i.appendChild(Object.assign(document.createElement("div"),{className:"open-mark",hidden:!0}))});Yt()},F=()=>{ut(),Hh()},ut=()=>{if(f.render(d,vt),!te||!Ge)return;nr();let G=f.shadowMap.autoUpdate;f.autoClear=!1,f.shadowMap.autoUpdate=!1,tr.material.uniforms.a.value=.74*Ge,f.render(Xa,vt),f.clearDepth(),f.clippingPlanes=Qn;let lt=Eo.filter(gt=>gt.visible&&Ro(gt));lt.forEach(gt=>{gt.visible=!1});let _t=0;for(let gt=0;gt<4;gt++)for(let Et of[(gt+1)%4,(gt+3)%4]){if(te.near[gt]||!te.walls[gt]||!te.near[Et]||!te.walls[Et])continue;let zt=Ao[_t++],Tt=gt<2?-1:1,Vt=te.rect[gt]+Tt*(te.walls[gt]-.8)/2,Zt=te.at[Et]+(Et<2?-.05:.05);zt.scale.x=te.walls[gt]+.8,zt.rotation.y=gt%2?Math.PI/2:0,zt.position.set(gt%2?Zt:Vt,e/2,gt%2?Vt:Zt),zt.visible=!0}let St=Po();St.forEach(gt=>gt.layers.set(1)),f.render(d,vt),St.size&&Ya(St),St.forEach(gt=>gt.layers.set(0));for(let gt of lt)gt.visible=!0;f.clippingPlanes=[],f.render(Yi,vt);for(let gt of Ao)gt.visible=!1;f.autoClear=!0,f.shadowMap.autoUpdate=G},Rt=new gh(vt,f.domElement);Rt.enabled=a,Rt.enablePan=!1,Rt.minPolarAngle=.02,Rt.maxPolarAngle=Math.PI/2.6,Rt.addEventListener("change",Yt);let At=()=>{Rt.maxPolarAngle=et?Mn.degToRad(99):te?Mn.degToRad(84):Math.PI/2.6,Rt.minDistance=te?Ht*.35:0,Rt.maxDistance=te?Ht*1.4:1/0},It=()=>{let G=new Hs().setFromVector3(vt.position.clone().sub(Rt.target));return{t:Rt.target.clone(),r:G.radius,el:90-G.phi*Mn.RAD2DEG,az:G.theta*Mn.RAD2DEG}},ne=(G,lt=!0)=>{cancelAnimationFrame(an),an=0;let _t=It(),St=Ge,gt=G?1:0,Et=te;te=G?{id:G,...Ch(G)}:null,ee=!1,Ut();let zt={t:kt.clone(),r:Ht,el:G?yt:n,az:G?pi.find(Qt=>Qt.id===G).view??_t.az:s};zt.az=_t.az+((zt.az-_t.az+540)%360+360)%360-180,te??=Et,Ft.forEach(Qt=>{Qt.visible=!G&&!et});let Tt=performance.now(),Vt=Mn.lerp,Zt=Qt=>{let se=lt?Math.min(1,Math.max(0,Qt-Tt)/650):1,ue=se*se*(3-2*se);if(kt.lerpVectors(_t.t,zt.t,ue),Ht=Vt(_t.r,zt.r,ue),Ge=Vt(St,gt,ue),$t(Vt(_t.el,zt.el,ue),Vt(_t.az,zt.az,ue)),se<1){Rt.enabled=!1,an=requestAnimationFrame(Zt),F();return}an=0,G||(te=null),Rt.target.copy(kt),At(),Rt.enabled=a,Rt.update(),Yt()};Zt(Tt)},ae=0,ee=!1;Rt.addEventListener("start",()=>{ee=!0});let ie=()=>{let G=i.clientWidth,lt=i.clientHeight;!G||!lt||(f.setSize(G,lt),vt.aspect=G/lt,vt.updateProjectionMatrix(),!ee&&!an&&(Ut(),Rt.target.copy(kt),At(),Rt.update()),Yt())},me=Zm({wash:m,oak:X,wallHeight:e}),xe=h===void 0?null:Gm(p,e),Oe={},de={},Re=new Map,rn=null,Ke=null,$e=!0;xe&&(xe.cover(p),xe.cover(me.group),Object.assign(Nt.shadow.camera,{left:-1010,right:1010,top:1010,bottom:-1010}));let Tn=new re(10335452),he=new re(16777215),Bn=new re(14673646),We=new re(15791615),hs=()=>{let{azimuth:G,elevation:lt,weather:_t}=rn,St=Um(lt,_t),gt=xe.uniforms;$e&&(Ke=zm(Oe,de),xe.fill(Ke),$e=!1);let Et=We.clone().lerp(Bn,_t.clouds);if(gt.uDark.value.copy(Tn).lerp(he,St.dusk*.6).multiplyScalar(.33),gt.uDayIn.value.copy(Et).multiplyScalar(St.day*.78),gt.uDayOut.value.copy(Tn).multiplyScalar(.263*(1-St.dusk)).add(Et.multiplyScalar(St.day)),Dt.intensity=1.9,Dt.color.set(16777215),Mt.intensity=.75,jt.emissiveIntensity=.32*(.35+.65*St.day),lt>-.6){let[zt,Tt,Vt]=Dm(G,Math.max(lt,.5),h);Nt.position.set(l?-zt:zt,Tt,Vt).multiplyScalar(1700),Nt.color.set(16774114).lerp(new re(16751698),St.warm**2),Nt.intensity=2.3*St.direct}else Nt.position.set(-600,1400,700),Nt.color.set(11453678),Nt.intensity=.22*(1-St.dusk);for(let[zt,Tt]of Re){let Vt=pi.find(Qt=>Qt.id===zt),Zt=.33+.78*St.day*km(Ke,Vt.rect);if(Math.abs((g[zt]??1)-Zt)>.02){g[zt]=Zt;for(let Qt of Tt.values())Qt()}}},bn=(G,lt,_t)=>{xe&&(Re.has(G)||Re.set(G,new Map),Re.get(G).set(lt,_t)),_t()},Tr={lustro_wc:"wc",sypialnia_1:"sypialnia",sypialnia_2:"sypialnia",panele_pn:"pokoj_pn",pasek_pd:"pokoj_pd"},_i=()=>{if(rn)return hs();let G=et&&Ct;Dt.intensity=G?.5:1.9,Dt.color.set(G?10335452:16777215),Nt.intensity=G?.22:1.15,Nt.color.set(G?11453678:16774374),Mt.intensity=G?.1:.75},us=G=>{G!==et&&(te&&ne(null,!1),et=G,G?p.add(me.group):p.remove(me.group),Ft.forEach(lt=>{lt.visible=!G}),m.uniforms.uOutside.value=G?1:0,xt(),_i(),ee=!1,ie())},Be=new ResizeObserver(ie);Be.observe(i);let _n=new ba,Vn=null,sn=0;return f.domElement.addEventListener("pointerdown",G=>{Vn=[G.clientX,G.clientY],sn=G.timeStamp}),f.domElement.addEventListener("pointerup",G=>{if(!Vn||Math.hypot(G.clientX-Vn[0],G.clientY-Vn[1])>6||an)return;let lt=f.domElement.getBoundingClientRect(),_t=([Zt,Qt])=>_n.setFromCamera(new Ot((G.clientX+Zt-lt.left)/lt.width*2-1,1-(G.clientY+Qt-lt.top)/lt.height*2),vt);te&&nr();let St=te?Po():null,gt=Zt=>{if(St.has(Zt))return!0;for(;Zt;Zt=Zt.parent)if(Ro(Zt))return!0;return!1},Et=Zt=>{for(;Zt;Zt=Zt.parent)if(!Zt.visible)return!1;return!0},zt=Zt=>_n.intersectObjects(Zt,!0).find(Qt=>!Qt.object.isSprite&&Et(Qt.object)&&(!te||Qn.every(se=>se.distanceToPoint(Qt.point)>=0)&&!gt(Qt.object)));_t([0,0]);let Tt=zt(p.children);if(Tt&&u&&!et&&!te&&G.timeStamp-sn<500){let Zt=Tt.point.clone();Tt.face&&Zt.addScaledVector(Tt.face.normal.clone().transformDirection(Tt.object.matrixWorld),20),p.worldToLocal(Zt);let Qt=Cf(Zt.x,Zt.z);Qt&&u(Qt);return}let Vt=ka(Tt?.object);if(!Vt||Vt[0]==="surface"){let Zt=[];p.traverse(Qt=>{Cm(Qt.userData.tap)&&Zt.push(Qt)});for(let Qt of Rm){_t(Qt);let se=zt(Zt);if(se&&ka(zt(p.children)?.object)===ka(se.object)){Vt=ka(se.object);break}}}Vt&&c?.(...Vt)}),f.domElement.addEventListener("dblclick",()=>{ee=!1,ie()}),{set(G,lt){if(at.get(G)?.(lt),xt(),xe&&!G.startsWith("okno:")){let _t=G.startsWith("roleta:"),St=Zs.find(gt=>gt.id===G);_t?Oe[G.slice(7)]=lt:de[G]=Math.min(1,.015*((St??Vi).glass??0)+(St?lt/60:lt)),$e=!0,rn&&!ae&&(ae=requestAnimationFrame(()=>{ae=0,_i(),Yt()}))}Yt()},setNature(G){xe&&(rn=G,_i(),Yt())},setRoomLight(G,lt,_t=[255,196,110],St=1){let gt=z.get(G)?.material;if(!gt)return;gt.emissive.setRGB(_t[0]/255,_t[1]/255,_t[2]/255,ge),gt.emissiveMap=gt.map;let Et=lt?.25+.55*St:0;gt.emissiveIntensity=Et*(Mh.includes(G)?.08:1);let zt={wc:C.setPlafon,spizarnia:J.setCeiling,lazienka:U.setCeiling,wiatrolap:q.setCeiling,garderoba:B.setCeiling,salon:K.setCeiling,pokoj_pd:Q.setCeiling,pokoj_pn:N.setCeiling}[G];zt&&bn(G,"sufit",()=>zt(lt,_t,St)),Yt()},setLamp(G,lt,_t,St){let gt={lustro_wc:C.setLamp,panele_pn:N.setTiles,pasek_pd:Q.setStrip}[G]??(pm.includes(G)&&((...Et)=>$.setLamp(G,...Et)));t0.includes(G)?K.setLamp(G,lt,_t,St):G==="pasek_pd"?(gt(lt,_t,St),bn("pokoj_pd",G,Q.adapt)):gt&&bn(Tr[G],G,()=>gt(lt,_t,St)),Yt()},setPicture(G,lt){Q.setPicture(G,lt),Yt()},setOutside:us,setMarks:Za,zoomTo(G){et||ne(G)},setNight(G){G!==Ct&&(Ct=G,_i(),Yt())},setOutdoor(G,lt,_t,St){(Wi.some(gt=>gt.id===G)?ct:me).set(G,lt,_t,St),Yt()},setLeds(G,lt){t0.includes(G)?K.setLeds(G,lt):(G==="pasek_pd"?Q:me).setLeds(lt),Yt()},setTv(G,lt){K.setTv(G,lt),Yt()},setAquarium(G,lt){K.setAquarium(G,lt),Yt()},setTime(G,lt){for(let _t of[K,N,Q,$])_t.setTime(G,lt);Yt()},setSeason(G){me.setSeason(G),K.setSeason(G),Yt()},dispose(){Be.disconnect(),cancelAnimationFrame(Jt),cancelAnimationFrame(ae),cancelAnimationFrame(an),Rt.dispose(),f.dispose(),f.forceContextLoss(),f.domElement.remove()}}}function Lh(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in i&&i.BYTES_PER_ELEMENT===1}var Dh=i=>i?`"${i}" `:"";function i0(i,t=""){if(typeof i!="boolean")throw new TypeError(Dh(t)+"expected boolean, got type="+typeof i);return i}function Pf(i,t=""){if(typeof i!="number")throw new TypeError(Dh(t)+"expected number, got "+typeof i);if(!Number.isSafeInteger(i)||i<0)throw new RangeError(Dh(t)+"expected integer >= 0, got "+i);return i}function gi(i,t,e=""){if(Lh(i)&&(t===void 0||i.length===t))return i;t!==void 0&&Pf(t,"length");let n=Lh(i),s=t!==void 0?` of length ${t}`:"",r=n?`length=${i.length}`:`type=${typeof i}`,o=Dh(e)+"expected Uint8Array"+s+", got "+r;throw n?new RangeError(o):new TypeError(o)}function Nh(i){return new Uint32Array(i.buffer,i.byteOffset,Math.floor(i.byteLength/4))}var Js=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Fb(i){return i<<24&4278190080|i<<8&16711680|i>>>8&65280|i>>>24&255}function Bb(i){for(let t=0;t<i.length;t++)i[t]=Fb(i[t]);return i}var Uh=Js?i=>i:Bb;function Sr(i,t){return!i.byteLength||!t.byteLength?!1:i.buffer===t.buffer&&i.byteOffset<t.byteOffset+t.byteLength&&t.byteOffset<i.byteOffset+i.byteLength}function s0(i,t){if(i=gi(i),t=gi(t),i.length!==t.length)return!1;let e=0;for(let n=0;n<i.length;n++)e|=i[n]^t[n];return e===0}function If(i,t,e=0){for(let n=e;n<i.length;n++)if(Lh(i[n]))throw new TypeError(t?"AAD expected as a single argument":"AAD not supported")}function zb(i){if(!i)return!0;let t=new Error("cannot encrypt() twice with same key + nonce");throw Object.defineProperty(t,"code",{value:"ERR_CIPHER_ENCRYPT_TWICE"}),t}var r0=(i,t)=>{function e(n,...s){if(gi(n,void 0,"key"),i.nonceLength!==void 0){let h=s[0];gi(h,i.varSizeNonce?void 0:i.nonceLength,"nonce"),s[0]=l0(h)}let r=i.tagLength,o=i.nonceLength!==void 0?1:0;i.withAAD||If(s,!1,o),i.withAAD&&s[o]!==void 0&&gi(s[o],void 0,"AAD");let l=t(n,...s),a=(h,f)=>{if(f!==void 0){if(h!==2)throw new TypeError("cipher output not supported");gi(f,void 0,"output")}},c=!1;return{encrypt(h,f){return c=zb(c),gi(h,void 0,"data"),a(l.encrypt.length,f),l.encrypt(h,f)},decrypt(h,f){if(gi(h,void 0,"data"),r&&h.length<r)throw new Error('"ciphertext" expected length >= tagLength='+r);return a(l.decrypt.length,f),l.decrypt(h,f)}}}return Object.assign(e,i),e};function o0(i,t,e=!0){if(Pf(i,"expectedLength"),i0(e,"onlyAligned"),t===void 0)return new Uint8Array(i);if(gi(t,i,"output"),e&&!a0(t))throw new Error("invalid output, must be aligned");return t}function a0(i){return i.byteOffset%4===0}function l0(i){gi(i);let t=new Uint8Array(i.length);return t.set(i),t}function Ze(i,t){return i<<t|i>>>32-t}function Lf(i,t,e,n,s){let r=o0(i,t,!1);if(t&&(Sr(r,e)||Sr(r,n)))throw new RangeError("output overlapping key or nonce is not supported");if(t&&s&&Sr(r,s))throw new RangeError("output overlapping AAD is not supported");return r}var c0=4194304,xi=1/4194304,Hb=1/4294967296;function h0(i,t){let e=0;for(let r=0;r<5;r++){let o=i[t+r]+e;e=Math.floor(o*xi),i[t+r]=o-e*c0}let n=i[t+5]+e;e=Math.floor(n/1048576),i[t+5]=n-e*1048576;let s=i[t]+e*5;e=Math.floor(s*xi),i[t]=s-e*c0;for(let r=1;r<5;r++){let o=i[t+r]+e;e=o>>>22,i[t+r]=o&4194303}n=i[t+5]+e,e=n>>>20,i[t+5]=n&1048575,s=i[t]+e*5,e=s>>>22,i[t]=s&4194303,i[t+1]+=e}function Gb(i){let t=i[6],e=i[7],n=i[8],s=i[9],r=i[10],o=i[11],l=20*e,a=20*n,c=20*s,u=20*r,h=20*o;i[12]=t*t+e*h+n*u+s*c+r*a+o*l,i[13]=t*e+e*t+n*h+s*u+r*c+o*a,i[14]=t*n+e*e+n*t+s*h+r*u+o*c,i[15]=t*s+e*n+n*e+s*t+r*h+o*u,i[16]=t*r+e*s+n*n+s*e+r*t+o*h,i[17]=t*o+e*r+n*s+s*n+r*e+o*t,h0(i,12)}function Df(i,t,e){let n=i[0],s=i[1],r=i[2],o=i[3],l=i[4],a=i[5],c=i[6],u=i[7],h=i[8],f=i[9],d=i[10],p=i[11],y=i[12],m=i[13],g=i[14],v=i[15],T=i[16],b=i[17],R=20*u,w=20*h,x=20*f,S=20*d,H=20*p,_=20*m,A=20*g,C=20*v,E=20*T,O=20*b;for(let V=0;V<e;V+=8){let k=t[V],j=t[V+1],D=t[V+2],I=t[V+3],z=t[V+4],$=t[V+5],N=t[V+6],Q=t[V+7];n+=k&4194303,s+=(k>>>22|j<<10)&4194303,r+=(j>>>12|D<<20)&4194303,o+=D>>>2&4194303,l+=(D>>>24|I<<8)&4194303,a+=I>>>14|262144;let U=z&4194303,q=(z>>>22|$<<10)&4194303,B=($>>>12|N<<20)&4194303,J=N>>>2&4194303,K=(N>>>24|Q<<8)&4194303,ct=Q>>>14|262144,xt=n*y+s*O+r*E+o*C+l*A+a*_+U*c+q*H+B*S+J*x+K*w+ct*R,ft=n*m+s*y+r*O+o*E+l*C+a*A+U*u+q*c+B*H+J*S+K*x+ct*w,bt=n*g+s*m+r*y+o*O+l*E+a*C+U*h+q*u+B*c+J*H+K*S+ct*x,ot=n*v+s*g+r*m+o*y+l*O+a*E+U*f+q*h+B*u+J*c+K*H+ct*S,X=n*T+s*v+r*g+o*m+l*y+a*O+U*d+q*f+B*h+J*u+K*c+ct*H,W=n*b+s*T+r*v+o*g+l*m+a*y+U*p+q*d+B*f+J*h+K*u+ct*c,P=xt*xi|0,Z=ft*xi|0,tt=bt*xi|0,it=ot*xi|0,st=X*xi|0,pt=W*xi|0,Lt=(xt&4194303)+pt*20,mt=(ft&4194303)+P,Y=(bt&4194303)+Z,jt=(ot&4194303)+tt,Xt=(X&4194303)+it,Kt=(W&4194303)+st;n=(Lt&4194303)+(Kt>>>22)*20,s=(mt&4194303)+(Lt>>>22),r=(Y&4194303)+(mt>>>22),o=(jt&4194303)+(Y>>>22),l=(Xt&4194303)+(jt>>>22),a=(Kt&4194303)+(Xt>>>22)}i[0]=n,i[1]=s,i[2]=r,i[3]=o,i[4]=l,i[5]=a}function Oh(i,t,e,n,s,r=262144){let o=i[6],l=i[7],a=i[8],c=i[9],u=i[10],h=i[11],f=20*l,d=20*a,p=20*c,y=20*u,m=20*h,g=i[0]+(t&4194303),v=i[1]+((t>>>22|e<<10)&4194303),T=i[2]+((e>>>12|n<<20)&4194303),b=i[3]+(n>>>2&4194303),R=i[4]+((n>>>24|s<<8)&4194303),w=i[5]+(s>>>14|r),x=g*o+v*m+T*y+b*p+R*d+w*f,S=g*l+v*o+T*m+b*y+R*p+w*d,H=g*a+v*l+T*o+b*m+R*y+w*p,_=g*c+v*a+T*l+b*o+R*m+w*y,A=g*u+v*c+T*a+b*l+R*o+w*m,C=g*h+v*u+T*c+b*a+R*l+w*o,E=x*xi|0,O=S*xi|0,V=H*xi|0,k=_*xi|0,j=A*xi|0,D=C*xi|0,I=(x&4194303)+D*20,z=(S&4194303)+E,$=(H&4194303)+O,N=(_&4194303)+V,Q=(A&4194303)+k,U=(C&4194303)+j;i[0]=(I&4194303)+(U>>>22)*20,i[1]=(z&4194303)+(I>>>22),i[2]=($&4194303)+(z>>>22),i[3]=(N&4194303)+($>>>22),i[4]=(Q&4194303)+(N>>>22),i[5]=(U&4194303)+(Q>>>22)}function Nf(i,t,e,n,s,r){t&=268435455,e&=268435452,n&=268435452,s&=268435452,i.fill(0,0,6),i[6]=t&4194303,i[7]=(t>>>22|e<<10)&4194303,i[8]=(e>>>12|n<<20)&4194303,i[9]=n>>>2&4194303,i[10]=(n>>>24|s<<8)&4194303,i[11]=s>>>14,r&&Gb(i)}function u0(i,t,e,n){h0(i,0);let s=i[0],r=i[1],o=i[2],l=i[3],a=i[4],c=i[5],u=s+5,h=u>>>22;u&=4194303;let f=r+h;h=f>>>22,f&=4194303;let d=o+h;h=d>>>22,d&=4194303;let p=l+h;h=p>>>22,p&=4194303;let y=a+h;h=y>>>22,y&=4194303;let m=c+h;h=m>>>20,m&=1048575;let g=-h,v=~g;s=s&v|u&g,r=r&v|f&g,o=o&v|d&g,l=l&v|p&g,a=a&v|y&g,c=c&v|m&g;let T=0;for(let b=0;b<4;b++){T=(b===0?(s|r<<22)>>>0:b===1?(r>>>10|o<<12)>>>0:b===2?(o>>>20|l<<2|a<<24)>>>0:(a>>>8|c<<14)>>>0)+t[b]+Math.floor(T*Hb);let w=T|0;e[n+b*4]=w,e[n+b*4+1]=w>>>8,e[n+b*4+2]=w>>>16,e[n+b*4+3]=w>>>24}}function Va(i,t,e,n,s,r=20){let o=i[0],l=i[1],a=i[2],c=i[3],u=t[0],h=t[1],f=t[2],d=t[3],p=t[4],y=t[5],m=t[6],g=t[7],v=s,T=e[0],b=e[1],R=e[2],w=o,x=l,S=a,H=c,_=u,A=h,C=f,E=d,O=p,V=y,k=m,j=g,D=v,I=T,z=b,$=R;for(let Q=0;Q<r;Q+=2)w=w+_|0,D=Ze(D^w,16),O=O+D|0,_=Ze(_^O,12),w=w+_|0,D=Ze(D^w,8),O=O+D|0,_=Ze(_^O,7),x=x+A|0,I=Ze(I^x,16),V=V+I|0,A=Ze(A^V,12),x=x+A|0,I=Ze(I^x,8),V=V+I|0,A=Ze(A^V,7),S=S+C|0,z=Ze(z^S,16),k=k+z|0,C=Ze(C^k,12),S=S+C|0,z=Ze(z^S,8),k=k+z|0,C=Ze(C^k,7),H=H+E|0,$=Ze($^H,16),j=j+$|0,E=Ze(E^j,12),H=H+E|0,$=Ze($^H,8),j=j+$|0,E=Ze(E^j,7),w=w+A|0,$=Ze($^w,16),k=k+$|0,A=Ze(A^k,12),w=w+A|0,$=Ze($^w,8),k=k+$|0,A=Ze(A^k,7),x=x+C|0,D=Ze(D^x,16),j=j+D|0,C=Ze(C^j,12),x=x+C|0,D=Ze(D^x,8),j=j+D|0,C=Ze(C^j,7),S=S+E|0,I=Ze(I^S,16),O=O+I|0,E=Ze(E^O,12),S=S+E|0,I=Ze(I^S,8),O=O+I|0,E=Ze(E^O,7),H=H+_|0,z=Ze(z^H,16),V=V+z|0,_=Ze(_^V,12),H=H+_|0,z=Ze(z^H,8),V=V+z|0,_=Ze(_^V,7);let N=0;n[N++]=o+w|0,n[N++]=l+x|0,n[N++]=a+S|0,n[N++]=c+H|0,n[N++]=u+_|0,n[N++]=h+A|0,n[N++]=f+C|0,n[N++]=d+E|0,n[N++]=p+O|0,n[N++]=y+V|0,n[N++]=m+k|0,n[N++]=g+j|0,n[N++]=v+D|0,n[N++]=T+I|0,n[N++]=b+z|0,n[N++]=R+$|0}var Rs=Uint32Array.of(1634760805,857760878,2036477234,1797285236),li=new Uint32Array(8),qi=new Uint32Array(3),Ks=new Uint32Array(4),Vb=Ks.subarray(1),Qs=new Uint8Array(64),ln=new Uint32Array(Qs.buffer),v0=new Uint8Array(4096),f0=new Int32Array(v0.buffer),Cs=new Float64Array(18),Mr=new Uint32Array(4),Uf=new Uint8Array(16);function En(i,t){return i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24}var Wb=4294967294*64;function d0(i){if(i>Wb)throw new Error("arx: counter overflow")}function p0(i,t,e){i.length!==32&&gi(i,32,"arx key");for(let n=0;n<8;n++)li[n]=En(i,n*4);if(e){if(t.length!==24)throw new Error("arx: extended nonce must be 24 bytes");for(let n=0;n<4;n++)Ks[n]=En(t,n*4);Va(Rs,li,Vb,ln,Ks[0]),li[0]=ln[0]-Rs[0]|0,li[1]=ln[1]-Rs[1]|0,li[2]=ln[2]-Rs[2]|0,li[3]=ln[3]-Rs[3]|0,li[4]=ln[12]-Ks[0]|0,li[5]=ln[13]-Ks[1]|0,li[6]=ln[14]-Ks[2]|0,li[7]=ln[15]-Ks[3]|0,qi[0]=0,qi[1]=En(t,16),qi[2]=En(t,20)}else{if(t.length!==12)throw new Error("arx: nonce must be 12 or 16 bytes");qi[0]=En(t,0),qi[1]=En(t,4),qi[2]=En(t,8)}}function m0(i,t){let e=i.length,n=e-e%64,s=1;if(n>0)if(Js&&((i.byteOffset|t.byteOffset)&3)===0){let o=Nh(i),l=Nh(t),a=n/4;for(let c=0;c<a;c+=16,s++){Va(Rs,li,qi,ln,s);for(let u=0;u<16;u++)l[c+u]=o[c+u]^ln[u]}}else for(let o=0;o<n;o+=64,s++){Va(Rs,li,qi,ln,s),Js||Uh(ln);for(let l=0;l<64;l++)t[o+l]=i[o+l]^Qs[l]}let r=e-n;if(r>0){Va(Rs,li,qi,ln,s),Js||Uh(ln);for(let o=0;o<r;o++)t[n+o]=i[n+o]^Qs[o]}}function g0(i){let t=i.length,e=0;if(t>=128&&Js){let r=t-t%32;if((i.byteOffset&3)===0)Df(Cs,new Int32Array(i.buffer,i.byteOffset,r/4),r/4),e=r;else{for(;e<r;){let o=Math.min(4096,r-e);v0.set(i.subarray(e,e+o)),Df(Cs,f0,o>>>2),e+=o}f0.fill(0)}}let n=t-t%16;for(;e<n;e+=16)Oh(Cs,En(i,e),En(i,e+4),En(i,e+8),En(i,e+12));let s=t-n;if(s>0){ln.fill(0,0,4);for(let r=0;r<s;r++)Qs[r]=i[n+r];Oh(Cs,En(Qs,0),En(Qs,4),En(Qs,8),En(Qs,12))}}function x0(i,t,e,n,s){let r=t?t.length:0,o=Js&&(i.length>=128||r>=128);if(s){for(let l=0;l<4;l++)Mr[l]=En(s,16+l*4)>>>0;Nf(Cs,En(s,0),En(s,4),En(s,8),En(s,12),o)}else Va(Rs,li,qi,ln,0),Mr[0]=ln[4],Mr[1]=ln[5],Mr[2]=ln[6],Mr[3]=ln[7],Nf(Cs,ln[0]|0,ln[1]|0,ln[2]|0,ln[3]|0,o);r>0&&g0(t),i.length>0&&g0(i),Oh(Cs,r|0,Math.floor(r/4294967296)|0,i.length|0,Math.floor(i.length/4294967296)|0),u0(Cs,Mr,e,n)}function _0(i){li.fill(0),qi.fill(0),Ks.fill(0),ln.fill(0),Cs.fill(0),Mr.fill(0),i&&Uf.fill(0)}function y0(i){return i===void 0?void 0:gi(i,void 0,"AAD").subarray(0,i.length)}function Xb(i){return(t,e,n,...s)=>(If(s,!0),{encrypt(r,o){let l=y0(n),a=r.length;d0(a);let c=Lf(a+16,o,t,e,l),u=c.subarray(0,a);try{p0(t,e,i);let h=r;return o&&Sr(r,u)&&r.byteOffset<u.byteOffset&&(u.set(r),h=u),m0(h,u),x0(u,l,c,a),c}finally{_0(!1)}},decrypt(r,o){let l=y0(n),a=r.length-16;d0(a);let c=Lf(a,o,t,e),u=r.subarray(0,a),h=r.subarray(a);try{if(p0(t,e,i),x0(u,l,Uf,0),!s0(h,Uf))throw new Error("invalid tag");let f=u;return o&&Sr(u,c)&&u.byteOffset<c.byteOffset&&(c.set(u),f=c),m0(f,c),c}finally{_0(!0)}}})}var b0=r0({blockSize:64,nonceLength:24,tagLength:16,withAAD:!0},Xb(!0));var S0=24,qb=i=>{if(!/^[0-9a-f]{64}$/i.test(i))throw new Error("pictures_key: 64 znaki szesnastkowe");return Uint8Array.from(i.match(/../g),t=>parseInt(t,16))};function M0(i,t){let e=new Uint8Array(i),n=t?b0(qb(t),e.subarray(0,S0)).decrypt(e.subarray(S0)):e;return JSON.parse(new TextDecoder().decode(n))}function w0(i,t){let e=[...String(i).matchAll(/rgb\((\d+),(\d+),(\d+)\)/g)].map(n=>[+n[1],+n[2],+n[3]]);return e.length?t?Array.from({length:t},(n,s)=>e[Math.min(e.length-1,Math.floor((s+.5)*e.length/t))]):e:null}var Yb=100,Zb=6e3;function E0(i,t){let e,n,s,r=0,o=!1,l=Date.now(),a=()=>{l=Date.now();let u=new URL(`/api/wled_ws/${encodeURIComponent(i)}`,location.href);u.protocol=u.protocol==="https:"?"wss:":"ws:";let h=e=new WebSocket(u);h.onmessage=f=>{o||h!==e||(l=Date.now(),n=f.data,r||(r=setTimeout(()=>{r=0,!o&&n!==s&&t(s=n)},Yb)))}},c=setInterval(()=>{if(document.hidden){l=0,e?.close();return}Date.now()-l<Zb||(s&&t(s=null),e?.close(),a())},2e3);return a(),()=>{o=!0,clearInterval(c),clearTimeout(r),e?.close()}}var $b={light:["mdi:lightbulb-outline","💡"],input_boolean:["mdi:toggle-switch-outline","⚙️"],sensor:["mdi:thermometer","🌡️"],climate:["mdi:thermostat","🌡️"],switch:["mdi:power-plug-outline","🔌"],cover:["mdi:window-shutter","▤"]},jb=500,Jb=700,Kb=5*6e4,A0=1e3,Qb={heat:"Grzanie",off:"Wył.",cool:"Chłodzenie",auto:"Auto",heat_cool:"Auto",dry:"Osuszanie",fan_only:"Nawiew"},tS={none:"Zwykły",away:"Poza domem",activity:"Aktywność",home:"W domu",eco:"Eko",comfort:"Komfort",sleep:"Sen",boost:"Boost"},eS={auto:"Auto",quiet:"Cichy",low:"Niski",medium_low:"Średnio niski",medium:"Średni",medium_high:"Średnio wysoki",high:"Wysoki",turbo:"Turbo"},Mo=i=>typeof i=="string"?{entity:i}:i,nS=({kind:i,entity:t,slider:e,toggle:n,hold:s,modes:r})=>{if(i)return i;let o=t.split(".")[0];return s?"gate":o==="cover"?"cover":o==="climate"&&r?"modes":o==="light"?e?"slider":"switch":o==="climate"?"thermostat":o==="input_boolean"||o==="switch"&&n?"switch":o==="sensor"?"chip":"info"},T0=i=>String(i??"–").replace(".",","),wr=i=>!i||i.state==="unavailable"||i.state==="unknown",Fh=i=>({opening:"otwiera się",closing:"zamyka się"})[i?.state];function Of(i,t,e){let n=!1,s;i.addEventListener("pointerdown",()=>{n=!1,clearTimeout(s),e&&(s=setTimeout(()=>{n=!0,e()},jb))});for(let r of["pointerup","pointerleave","pointercancel"])i.addEventListener(r,()=>clearTimeout(s));i.addEventListener("contextmenu",r=>r.preventDefault()),i.addEventListener("click",()=>{n||t(),n=!1})}function Ps({entity:i,icon:t},e){let[n,s]=$b[i?.split(".")[0]]??["mdi:circle-small","•"],r=customElements.get("ha-icon"),o=Object.assign(document.createElement(r?"ha-icon":"span"),{className:"icon"});r?o.setAttribute("icon",t||n):o.textContent=s,e.appendChild(o)}var iS=(i,t)=>i?.state==="active"&&i.attributes?.finishes_at?Math.max(0,Math.round((new Date(i.attributes.finishes_at)-t)/1e3)):0,sS=i=>[...i>=3600?[Math.floor(i/3600)]:[],Math.floor(i/60)%60,i%60].map((t,e)=>e?String(t).padStart(2,"0"):t).join(":"),rS=i=>String(i||"").split(":").reduce((t,e)=>t*60+ +e,0);function oS(i,t,e,n=96){let s=i.map(d=>[(d.lu??d.lc)*1e3,parseFloat(d.s)]).filter(d=>Number.isFinite(d[1])&&Number.isFinite(d[0]));if(!s.length)return null;let r=[],o=0,l=s[0][1];for(let d=0;d<n;d++){let p=t+(e-t)*(d+1)/n,y=0,m=0;for(;o<s.length&&s[o][0]<=p;)l=s[o++][1],y+=l,m++;r.push(m?y/m:l)}let a=Math.min(...r),c=Math.max(...r),u=Math.max(.1,(c-a)*.1),h=a-u,f=c+u;return{low:a,high:c,points:r.map((d,p)=>[p/(n-1),(d-h)/(f-h)])}}function Ff(i,{onToggle:t,onMore:e,onCall:n,onHistory:s,onHide:r,dock:o=!1}){let l=i.appendChild(document.createElement("div"));l.className=o?"popup dock":"popup",l.hidden=!0;let a=(_,A,C,E={})=>C.appendChild(Object.assign(document.createElement(_),{className:A},E)),c=a("div","sheet",l),u=a("header","",c),h=a("b","",u),f=a("button","close",u,{type:"button",textContent:"✕"}),d=a("div","list",c);f.setAttribute("aria-label","Zamknij");let p=null,y=null,m=[],g=null,v=0,T=()=>{l.hidden=!0,clearInterval(g),m.forEach(_=>_.stop?.())};f.onclick=()=>{T(),r?.()},l.onclick=_=>{_.target===l&&T()};for(let _ of["pointerdown","pointermove","keydown"])l.addEventListener(_,()=>{v=Date.now()});let b=({entity:_,name:A})=>A||y?.states[_]?.attributes?.friendly_name||_,R=wr,w=(_,A,C)=>Of(_,C,()=>e(A)),x=(_,A)=>{let C=a("div",`choice wide ${_}`,d),E=A&&a("small","",C,{textContent:A}),O=a("div","row",C),V=null,k=0,j,D=[];return{set(I,z,$,N=!1){C.hidden=!I?.length,E&&(E.hidden=C.hidden);let Q=JSON.stringify(I);Q!==j&&(j=Q,O.replaceChildren(),D=(I||[]).map(q=>{let B=a("button","option",O,{type:"button"});return q.icon&&Ps({icon:q.icon},B),a("span","",B,{textContent:q.name}),B.onclick=()=>{V=q.value,k=Date.now()+4e3,U(),B.send(q.value)},B}));let U=()=>D.forEach((q,B)=>{let J=I[B].value===(V??z);q.classList.toggle("on",J),q.setAttribute("aria-pressed",J)});(V===z||Date.now()>k)&&(V=null),D.forEach(q=>{q.disabled=N,q.send=$}),U()}}},S={chip(_){let A=a("button","chip",d,{type:"button"});Ps(_,A);let C=a("span","",A);w(A,_.entity,()=>e(_.entity));let E=()=>{let O=y?.states[_.entity];C.textContent=R(O)?`${b(_)}: niedostępne`:`${O.state} ${O.attributes?.unit_of_measurement??""}`.trim(),A.title=b(_)};return _.graph?[{draw:E},S.graph(_)]:{draw:E}},graph(_){let A=a("button","tile wide graph",d,{type:"button"}),C=a("div","top",A),E=a("span","name",C),O=a("span","value",C),V=A.appendChild(document.createElementNS("http://www.w3.org/2000/svg","svg"));V.setAttribute("viewBox","0 0 300 70"),V.setAttribute("preserveAspectRatio","none");let[k,j]=["fill","line"].map($=>{let N=document.createElementNS("http://www.w3.org/2000/svg","path");return N.setAttribute("class",$),V.appendChild(N),N});w(A,_.entity,()=>e(_.entity));let D=!0,I=async()=>{let $=Date.now(),N=$-24*36e5;try{let Q=(await s(_.entity,new Date(N),new Date($)))?.[_.entity]||[],U=oS(Q,N,$);if(!D)return;if(!U){O.textContent="brak danych";return}let q=U.points.map(([B,J],K)=>`${K?"L":"M"}${(B*300).toFixed(1)} ${(68-J*64).toFixed(1)}`).join("");j.setAttribute("d",q),k.setAttribute("d",q+"L300 70L0 70Z"),O.textContent=`${U.low.toFixed(1)}–${U.high.toFixed(1)} ${y?.states[_.entity]?.attributes?.unit_of_measurement??""}`}catch{D&&(O.textContent="brak historii")}};I();let z=setInterval(I,Kb);return{draw(){E.textContent=`${b(_)}, 24 h`},stop(){D=!1,clearInterval(z)}}},info(_){let A=a("button",`tile${_.wide?" wide":""}`,d,{type:"button"});Ps(_,A);let C=a("span","name",A),E=a("span","value",A);return w(A,_.entity,()=>e(_.entity)),{draw(){let O=y?.states[_.entity];C.textContent=b(_),A.classList.toggle("on",O?.state==="on"),E.textContent=R(O)?"niedostępne":O.state==="on"?"wł.":O.state==="off"?"wył.":O.state}}},switch(_){let A=a("button",`tile${_.wide?" wide":""}`,d,{type:"button"});Ps(_,A);let C=a("span","name",A),E=a("span","value",A);w(A,_.entity,()=>{R(y?.states[_.entity])||t(_.entity)});let O=_.timer&&a("div","timer wide",d),V=O&&a("i","",O),k=O&&a("span","",O),j=()=>{if(!O)return;let D=y?.states[_.timer],I=iS(D,Date.now()),z=rS(D?.attributes?.duration);O.hidden=y?.states[_.entity]?.state!=="on"||!I,k.textContent=`${b(_)}: zostało ${sS(I)}`,V.style.width=`${z?Math.min(100,I/z*100):0}%`};return{tick:j,draw(){let D=y?.states[_.entity],I=D?.state==="on",z=D?.attributes?.brightness;C.textContent=b(_),A.classList.toggle("on",I),A.disabled=R(D),E.textContent=R(D)?"niedostępne":I?z?`${Math.round(z/2.55)}%`:"wł.":"wył.",j()}}},slider(_){let A=a("div",`tile slider${_.wide?" wide":""}`,d),C=a("i","",A),E=a("span","name",A),O=a("span","value",A),V=a("input","",A,{type:"range",min:0,max:100,step:1}),k=a("button","power",A,{type:"button"});Ps(_,k),V.setAttribute("aria-label",b(_)),k.setAttribute("aria-label",`${b(_)}: włącz lub wyłącz`);let j=0,D=z=>{C.style.width=`${z}%`,O.textContent=z?`${z}%`:"wył.",A.classList.toggle("on",z>0)};V.oninput=()=>{j=Date.now()+6e4,D(+V.value)},V.onchange=()=>{j=Date.now()+1500;let z=+V.value;n("light",z?"turn_on":"turn_off",{entity_id:_.entity,...z&&{brightness_pct:z}})},w(k,_.entity,()=>{j=0,t(_.entity)});let I=()=>{let z=y?.states[_.entity];if(E.textContent=b(_),V.disabled=k.disabled=R(z),R(z)){C.style.width=0,O.textContent="niedostępne";return}if(Date.now()<j)return;let $=z.state==="on"?Math.max(1,Math.round((z.attributes?.brightness??255)/2.55)):0;V.value=$,D($)};return{draw:I,tick:I}},thermostat(_){let A=a("div","tile wide thermostat",d);Ps(_,A);let C=a("button","name",A,{type:"button"}),E=a("span","",C),O=a("small","",C),[V,k,j]=[a("button","step",A,{type:"button",textContent:"−"}),a("span","target",A),a("button","step",A,{type:"button",textContent:"+"})];V.setAttribute("aria-label","Zmniejsz temperaturę"),j.setAttribute("aria-label","Zwiększ temperaturę"),w(C,_.entity,()=>e(_.entity));let D=null,I=null,z=0,$=Q=>{let U=y?.states[_.entity]?.attributes||{},q=U.target_temp_step||.5,B=D??U.temperature;B!=null&&(D=+Math.min(U.max_temp??99,Math.max(U.min_temp??0,B+Q*q)).toFixed(2),z=1/0,N(),clearTimeout(I),I=setTimeout(()=>{I=null,z=Date.now()+3e3,n("climate","set_temperature",{entity_id:_.entity,temperature:D})},Jb))};V.onclick=()=>$(-1),j.onclick=()=>$(1);let N=()=>{let Q=y?.states[_.entity],U=Q?.attributes||{};D!==null&&(Date.now()>z||z!==1/0&&U.temperature===D)&&(D=null),E.textContent=_.modes?"Temperatura":b(_),V.disabled=j.disabled=R(Q)||(U.temperature??null)===null,O.textContent=R(Q)?"niedostępne":`teraz ${T0(U.current_temperature)} °C, ${Q.state==="off"?"wyłączone":{heating:"grzeje",cooling:"chłodzi",drying:"osusza",fan:"wieje"}[U.hvac_action]||(Q.state==="heat"?"nie grzeje":"czeka")}`,k.textContent=`${T0(D??U.temperature)} °C`};return{draw:N,tick:N}},modes(_){let A=S.thermostat(_),C=[["hvac_modes","",Qb,"set_hvac_mode","hvac_mode"],["preset_modes","Program",tS,"set_preset_mode","preset_mode"],["fan_modes","Wentylator",eS,"set_fan_mode","fan_mode"]].map(([O,V,k,j,D])=>({row:x(O,V),key:O,names:k,service:j,field:D})),E=()=>{A.draw();let O=y?.states[_.entity],V=O?.attributes||{};for(let{row:k,key:j,names:D,service:I,field:z}of C)k.set((V[j]||[]).map($=>({value:$,name:D[$]||$})),z==="hvac_mode"?O?.state:V[z],$=>n("climate",I,{entity_id:_.entity,[z]:$}),R(O))};return{draw:E,tick:E}},cover(_){let A=a("div","tile slider wide cover",d),C=a("i","",A),E=a("span","name",A,{textContent:"Otwarcie"}),O=a("span","value",A),V=a("input","",A,{type:"range",min:0,max:100,step:5});V.setAttribute("aria-label",`${b(_)}: otwarcie`);let k=a("div","row wide",d),j=0,D=(N,Q)=>n("cover",N,{entity_id:_.entity,...Q}),I=[["Otwórz","open_cover"],["Stop","stop_cover"],["Zamknij","close_cover"]].map(([N,Q])=>a("button","option",k,{type:"button",textContent:N,onclick:()=>{j=0,D(Q)}})),z=N=>{C.style.width=`${N}%`,O.textContent=N?`${N}%`:"zamknięta"};V.oninput=()=>{j=Date.now()+6e4,z(+V.value)},V.onchange=()=>{j=Date.now()+2e3,D("set_cover_position",{position:+V.value})};let $=()=>{let N=y?.states[_.entity];if(V.disabled=R(N),I.forEach(U=>{U.disabled=R(N)}),E.textContent=Fh(N)||"Otwarcie",R(N)){C.style.width=0,O.textContent="niedostępna";return}if(Date.now()<j)return;let Q=N.attributes?.current_position??(N.state==="closed"?0:100);V.value=Q,z(Q)};return{draw:$,tick:$}},gate(_){let A=a("button","confirm wide",d,{type:"button"}),C=a("i","",A),E=a("span","",A),O=a("button","option wide",d,{type:"button",textContent:"Stop"}),V=!_.entity.startsWith("cover."),k=null,j=0,D=()=>{let N=y?.states[_.entity];k=null,A.classList.remove("go"),!R(N)&&(V?n("homeassistant","turn_on",{entity_id:_.entity}):n("cover",N.state==="closed"?"open_cover":"close_cover",{entity_id:_.entity}),j=Date.now()+2500,$())},I=()=>{clearTimeout(k),k=null,A.classList.remove("go")},z=()=>{A.disabled||k||(A.classList.add("go"),k=setTimeout(D,A0))};A.addEventListener("pointerdown",z),A.addEventListener("contextmenu",N=>N.preventDefault()),A.addEventListener("keydown",N=>{(N.key===" "||N.key==="Enter")&&(N.preventDefault(),N.repeat||z())});for(let N of["pointerup","pointerleave","pointercancel","keyup","blur"])A.addEventListener(N,I);O.onclick=()=>n("cover","stop_cover",{entity_id:_.entity});let $=()=>{let N=y?.states[_.entity],Q=Fh(N);O.hidden=V||!Q,A.disabled=R(N)||!!Q||Date.now()<j,E.textContent=R(N)?"Niedostępna":Q?Q[0].toUpperCase()+Q.slice(1):Date.now()<j?"Wysłano":`Przytrzymaj, aby ${V||N.state==="closed"?"otworzyć":"zamknąć"}`};return{draw:$,tick:$,stop:I}},ventilation(_){let A=I=>y?.states[I],C=I=>A(I)?.state==="on",E=(I,z=1)=>{let $=A(I);return R($)?"–":`${Number.isFinite(+$.state)?(+$.state).toFixed(z).replace(".",","):$.state} ${$.attributes?.unit_of_measurement??""}`.trim()},O=a("div","row wide vent",d),V=[["power","ON/OFF","mdi:power"],["bypass","Bypass","mdi:arrow-decision"],["winter","Zima","mdi:snowflake"],["auto","Auto","mdi:home-floor-a"]].filter(([I])=>_[I]).map(([I,z,$])=>{let N=a("button","option",O,{type:"button"}),Q=a("span","mark",N),U=a("span","",N),q;return w(N,_[I],()=>t(_[I])),()=>{let B=C(_[I]),J=I==="winter";N.disabled=R(A(_[I])),N.classList.toggle("on",B||J),N.classList.toggle("off",I==="power"&&!B);let K=J&&!B?"mdi:weather-sunny":$;K!==q&&(q=K,Q.replaceChildren(),Ps({icon:K},Q)),U.textContent=J&&!B?"Lato":z}}),k=a("div","flow wide",d);k.innerHTML=`<svg viewBox="0 0 360 212" role="img" aria-label="Przepływ powietrza przez rekuperator">
        <defs><linearGradient id="vent-in"><stop offset=".25" stop-color="#5aa9ff"/><stop offset=".75" stop-color="#ffb35c"/></linearGradient><linearGradient id="vent-out"><stop offset=".25" stop-color="#8fa3bd"/><stop offset=".75" stop-color="#ff7d66"/></linearGradient></defs>
        <rect class="unit" x="106" y="30" width="148" height="116" rx="12"/><path class="core" d="M180 42L226 88L180 134L134 88Z"/>
        <path class="pipe" stroke="url(#vent-in)" d="M8 54H132L228 122H352"/><path class="pipe" stroke="url(#vent-out)" d="M352 54H228L132 122H8"/>
        <path class="tip" fill="#ffb35c" d="M344 115L356 122L344 129Z"/><path class="tip" fill="#8fa3bd" d="M16 115L4 122L16 129Z"/>
        <g class="text"><text x="6" y="18">Czerpnia</text><text class="v" data-k="outdoor" x="6" y="42"/><text x="354" y="18" text-anchor="end">Wywiew</text><text class="v" data-k="extract" x="354" y="42" text-anchor="end"/>
        <text x="6" y="104">Wyrzutnia</text><text class="v" data-k="exhaust" x="6" y="148"/><text x="354" y="104" text-anchor="end">Nawiew</text><text class="v" data-k="supply" x="354" y="148" text-anchor="end"/>
        <text class="d" data-k="extract_flow" x="354" y="76" text-anchor="end"/><text class="d" data-k="supply_flow" x="354" y="166" text-anchor="end"/>
        <text x="180" y="18" text-anchor="middle" data-k="consumption"/><text class="flag" data-f="bypass_open" x="98" y="180" text-anchor="end">Bypass</text><text class="flag" data-f="frost" x="98" y="200" text-anchor="end">Ochrona FPX</text>
        <text class="v" data-k="recovered" x="180" y="172" text-anchor="middle"/><text data-k="efficiency" x="180" y="194" text-anchor="middle"/></g></svg>`;let j=(I,z)=>{k.querySelector(`[data-k=${I}]`).textContent=z},D=x("vent","");return{draw(){V.forEach(I=>I());for(let I of["outdoor","extract","supply","exhaust"])j(I,E(_[I]));for(let I of["supply","extract"])j(`${I}_flow`,`${E(_[`${I}_flow`],0)}${_[`${I}_speed`]?` · ${E(_[`${I}_speed`],0)}`:""}`);j("consumption",R(A(_.consumption))?"":`pobiera ${E(_.consumption,0)}`),j("recovered",`odzysk ${E(_.recovered,0)}`),j("efficiency",`sprawność ${E(_.efficiency)}`);for(let I of["bypass_open","frost"]){let z=A(_[I])?.state;k.querySelector(`[data-f=${I}]`).classList.toggle("lit",z==="on"||z==="1")}k.classList.toggle("run",_.running?C(_.running):C(_.power)),D.set((_.modes||[]).map(I=>typeof I=="string"?{value:I,name:I}:{value:I.option,name:I.name||I.option,icon:I.icon}),A(_.mode)?.state,I=>n("select","select_option",{entity_id:_.mode,option:I}),R(A(_.mode)))}}}},H=()=>{l.hidden||m.forEach(_=>_.draw())};return{open(_){T(),p=_,d.replaceChildren(),h.textContent=_.title||"Akwarium",m=(_.entities||[]).map(Mo).flatMap(A=>S[nS(A)](A)),l.hidden=!1,c.scrollTop=0,v=Date.now(),H(),g=setInterval(()=>{m.forEach(A=>A.tick?.()),p.auto_close&&Date.now()-v>p.auto_close*1e3&&T()},1e3)},update(_){y=_,H()},hide:T,height:()=>l.hidden?0:c.offsetHeight+14}}var R0=`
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
  .popup .confirm i{position:absolute;inset:0;background:#a8641b;transform:scaleX(0);transform-origin:left}.popup .confirm.go i{transform:scaleX(1);transition:transform ${A0}ms linear}
  .popup .flow svg{height:auto;margin:4px 0}.popup .flow .unit{fill:#1a2436;stroke:rgba(var(--a),.35)}.popup .flow .core{fill:#0f1623;stroke:rgba(var(--a),.35)}
  .popup .flow .pipe{fill:none;stroke-width:9;stroke-linejoin:round;opacity:.35}.popup .flow.run .pipe{opacity:.95}.popup .flow text{fill:#b7c3d4;font-size:13px}.popup .flow .v{fill:#f4f7ff;font-size:17px;font-weight:650}.popup .flow .flag{opacity:.4}.popup .flow .flag.lit{opacity:1;fill:#ffa53c;font-weight:650}`;var wo=86,Er=99,Bf=Er*.75,C0=4,P0="43,2 84,26 84,73 43,97 2,73 2,26",aS={cover:"mdi:window-shutter",climate:"mdi:thermometer",light:"mdi:lightbulb-outline",script:"mdi:play-circle-outline",input_boolean:"mdi:toggle-switch-outline",switch:"mdi:power",media_player:"mdi:television",sensor:"mdi:gauge",binary_sensor:"mdi:window-open-variant"},Bh=i=>i.entity?.split(".")[0],zf=i=>Number.isFinite(i)?`${i.toFixed(1).replace(".",",")}°`:"–";function lS(i){let t=[];for(let e=0;t.length<i;e++){let n=e%2?3:2,s=Math.min(n,i-t.length);for(let r=0;r<s;r++)t.push([r+(3-s)-(n===2?.5:0),e])}return t}var I0=(i,t)=>[...i.slice(0,C0),t,...i.slice(C0)],kf=(i,t)=>i.master?As(i,t):t[i.entity]?.state==="on",Hf=i=>!wr(i)&&i.state!=="closed",cS=i=>i?.attributes?.current_position??(Hf(i)?100:0);function L0(i,t){let e=t[i.entity],n=e?.attributes||{},s=Bh(i),r={label:i.name||n.friendly_name||i.entity,icon:i.icon||aS[s],tone:""};if(!s)return r;if(s==="script")return{...r,sub:e?.state==="on"?"trwa":i.hold?"otwórz":"uruchom"};if(wr(e))return{...r,sub:"brak",tone:"dead"};if(s==="cover"){let l=Hf(e),a=Fh(e);if(i.hold)return{...r,sub:a||(l?"otwarta":"zamknięta"),tone:l?"bad":""};let c=cS(e);return{...r,...c>0&&{big:`${c}%`,icon:null},sub:a||(l?i.all?"otwarte":"otwarta":i.all?"zamknięte":"zamknięta"),tone:l?"on":"",fill:1-c/100}}if(s==="climate"){let l=e.state==="off";return{...r,icon:null,big:zf(n.current_temperature),sub:l?"wył.":`cel ${zf(n.temperature)}`,tone:n.hvac_action==="heating"?"heat":l?"":n.hvac_action==="cooling"?"on":""}}if(s==="binary_sensor")return{...r,sub:e.state==="on"?i.text||"otwarte":"zamknięte",tone:e.state==="on"?"bad":""};if(s==="sensor")return{...r,big:e.state,icon:null,sub:n.unit_of_measurement||""};let o=s==="media_player"?e.state!=="off"&&e.state!=="standby":kf(i,t);return{...r,sub:o?"wł.":"wył.",tone:o?"on":""}}var Wa=(i,t)=>(i||[]).map(Mo).filter(e=>{let n=t[e.entity];return!wr(n)&&!["off","closed"].includes(n.state)});function hS(i,t){let e=Wa(i,t),n={label:"Menu",icon:"mdi:menu",tone:""};if(!e.length)return n;if(e.length>1)return{...n,icon:"mdi:alert-outline",sub:`otwarte: ${e.length}`,tone:"bad"};let{label:s,icon:r,sub:o}=L0({hold:!0,...e[0]},t);return{label:s,icon:r,sub:o,tone:"bad"}}function uS(i,t){let e=(i.items||[]).map(Mo),n={label:i.name,icon:i.icon,tone:"",sub:""};if(i.popup){let a=t[i.entity];return{...n,sub:wr(a)?"":a.state}}let s=a=>e.filter(c=>Bh(c)===a),r=s("cover"),o=s("climate"),l=s("light");if(r.length){let a=r.filter(c=>Hf(t[c.entity])).length;return{...n,sub:a?`otwarte: ${a}`:"zamknięte",tone:a?i.hold?"bad":"on":""}}if(o.length)return{...n,sub:zf(t[o[0].entity]?.attributes?.current_temperature),tone:o.some(a=>t[a.entity]?.attributes?.hvac_action==="heating")?"heat":""};if(l.length){let a=l.filter(c=>kf(c,t)).length;return{...n,sub:a?`świeci: ${a}`:"zgaszone",tone:a?"on":""}}return n}function D0(i,t,{onToggle:e,onOff:n,onMore:s,onPick:r,onUnpick:o,onPopup:l,onNavigate:a,onLocate:c}){let u=(D,I,z)=>z.appendChild(Object.assign(document.createElement(D),{className:I})),h=u("div","hive-dim",i),f=u("nav","hive",i);f.setAttribute("aria-label","Sterowanie domem");let d={},p=null,y=null,m=null,g=[],v=null,T=0,b="",R=t.groups||[],w=()=>(t.rooms?.[p]||[]).map(Mo),x=D=>({view:()=>L0(D,d),item:D,hold:D.entity&&(()=>s(D.entity)),tap:()=>{let I=Bh(D);if(D.popup){k(),l(D.popup);return}if(D.navigate){a(D.navigate);return}["cover","climate"].includes(I)||D.hold?(m=D,r(D),C()):["light","switch","input_boolean","script"].includes(I)?wr(d[D.entity])||e(D):s(D.entity)}}),S=D=>Bh(D)==="cover"?x({hold:!0,...D}):{...x(D),tap:()=>{k(),c(D.entity)}},H=D=>()=>{y=D,A(),V(!0)},_=()=>{if(!y)return[{nav:!0,view:()=>hS(t.alerts,d),tap:H("home")}];if(y==="home"){let z=p?w():[],$=z.length?z.map(x):R.map(N=>({view:()=>uS(N,d),tap:N.popup?()=>{k(),l(N.popup)}:H(N)}));return I0([...Wa(t.alerts,d).map(S),...$],{nav:!0,view:()=>({label:"Zamknij",icon:"mdi:close"}),tap:H(null)})}let D=y.items.map(Mo).map(z=>({...y.hold&&{hold:!0},...z})),I=[];return y.all&&I.push(x({entity:y.all,name:"Wszystkie",all:!0})),y.off&&I.push({view:()=>({label:"Zgaś",sub:"te światła",icon:"mdi:lightbulb-off-outline"}),tap:()=>{let z=D.filter($=>kf($,d));z.length&&n(z)}}),I0([...I,...D.map(x)],{nav:!0,view:()=>({label:"Wróć",icon:"mdi:chevron-left"}),tap:H("home")})},A=()=>{m&&(m=null,o())},C=()=>g.forEach(D=>D.node.classList.toggle("sel",!!m&&D.item?.entity===m.entity)),E=()=>{let D=i.getBoundingClientRect(),I=D.width<700,z=lS(g.length),$=z.at(-1)?.[1]??0,N=$*Bf+Er,Q=12,U=D.height-12-(I?T:0),q=Math.max(.6,Math.min(1,(U-Q)/N));h.hidden=!y||!I,f.style.transform=`scale(${q})`,f.style.height=`${N}px`;let B=D.height*.42-(y?Math.min($,1)*Bf*q:0)-Er*q/2;f.style.top=`${Math.max(Math.min(Q,U-N*q),Math.min(B,U-N*q))}px`,g.forEach((J,K)=>{let[ct,xt]=y?z[K]:[2,0];J.node.style.left=`${ct*wo}px`,J.node.style.top=`${xt*Bf}px`})},O=()=>{for(let D of g)D.draw()},V=D=>{f.replaceChildren(),g=_().map((I,z)=>{let $=u("button",`cell${I.nav?" nav":""}`,f);$.type="button",D?$.style.animationDelay=`${z*20}ms`:$.style.animation="none",$.innerHTML=`<svg viewBox="0 0 ${wo} ${Er}" aria-hidden="true"><polygon class="face" points="${P0}"/><g class="slats"></g><polygon class="edge" points="${P0}"/></svg><span class="in"></span>`;let N=$.querySelector(".in"),Q=$.querySelector(".slats"),U;return Of($,I.tap,I.hold),{...I,node:$,draw(){let q=I.view(),B=JSON.stringify(q);if(B===U)return;U=B;for(let K of["on","heat","bad","dead"])$.classList.toggle(K,q.tone===K);N.replaceChildren();let J=u("span","top",N);N.classList.toggle("short",!q.sub),q.big?u("b","",J).textContent=q.big:Ps({entity:I.item?.entity,icon:q.icon},J),u("span","label",N).textContent=q.label,q.sub&&(u("small","sub",N).textContent=q.sub),Q.innerHTML=q.fill>0?`<rect width="${wo}" height="${Er*q.fill}"/>`+Array.from({length:9},(K,ct)=>ct*11+8).filter(K=>K<Er*q.fill).map(K=>`<path d="M0 ${K}H${wo}"/>`).join(""):""}}}),O(),C(),E()},k=()=>{y=null,A(),V(!1)};h.onclick=k;let j=new ResizeObserver(E);return j.observe(i),V(!1),{update(D){if(D?.states===v)return;v=D?.states,d=v||{};let I=Wa(t.alerts,d).map(z=>z.entity).join();if(I!==b&&(b=I,y==="home")){V(!1);return}O()},show(D){D!==p&&(p=D,A(),y&&(y="home"),V(!!y))},dock(D){T=D,D||(m=null),C(),E()},close:k,dispose:()=>j.disconnect()}}var N0=`
  .hive{--a:var(--dom-accent-rgb,138,180,248);position:absolute;right:10px;width:${wo*3}px;transform-origin:100% 0;pointer-events:none;z-index:1;color:#eaf0f8;font:500 12px Manrope,system-ui,sans-serif}
  .hive-dim{position:absolute;inset:0;background:rgba(5,5,6,.45);z-index:1}.hive-dim[hidden]{display:none}
  .hive .cell{position:absolute;width:${wo}px;height:${Er}px;padding:0;border:0;background:none;font:inherit;color:inherit;cursor:pointer;pointer-events:auto;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);animation:hive-in .24s both cubic-bezier(.2,.9,.3,1.2);-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}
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
  .hive b{font-size:19px;line-height:1.05;font-weight:650;font-variant-numeric:tabular-nums}.hive .label{line-height:1.1;max-width:74px;overflow-wrap:anywhere}.hive small{font-size:12px;line-height:1.1;color:#c3cfdf}`;var U0=i=>Ga.filter(t=>t.kind===i).map(t=>t.id),fS={rooms:["Pomieszczenie",pi.map(i=>i.id)],doors:["Drzwi",U0("door")],windows:["Okno",U0("window")],shutters:["Roleta",Ph],lamps:["Lampa",bh],outdoor:["Światło zewnętrzne",Ba]},dS=/^[a-z_]+\.[a-z0-9_]+$/,pS=["type","name","title","icon","pictures","pictures_key","card_mod","visibility","navigate","text"];function O0(i){let t={...i},e=[];for(let[n,[s,r]]of Object.entries(fS))i[n]&&(t[n]=Object.fromEntries(Object.entries(i[n]).filter(([o,l])=>r.includes(o)?!0:(e.push({kind:s,id:o,entity:l?.entity??l?.light}),!1))));return{config:t,unknown:e}}function F0(i){let t=new Map,e=(n,s)=>{if(typeof n=="string")dS.test(n)&&!t.has(n)&&t.set(n,s.join(" › "));else if(n&&typeof n=="object")for(let[r,o]of Object.entries(n))pS.includes(r)||e(o,Array.isArray(n)?s:[...s,r])};return e(i,[]),[...t].map(([n,s])=>({entity:n,where:s}))}var B0=(i,t)=>i.filter(({entity:e})=>!t[e]);function z0(i,t){let e=i.appendChild(document.createElement("div"));e.className="popup problems",e.hidden=!0;let n=(u,h,f,d="")=>f.appendChild(Object.assign(document.createElement(u),{className:h,textContent:d})),s=n("div","sheet",e),r=n("header","",s),o=n("div","",s);n("b","",r,"Nieznane encje");let l=n("button","close",r,"✕");l.type="button",l.setAttribute("aria-label","Zamknij");let a=()=>{e.hidden=!0};l.onclick=a,e.onclick=u=>{u.target===e&&a()},t.onclick=()=>{e.hidden=!1};let c;return{hide:a,show(u,h){let f=JSON.stringify([u,h]),d=u.length+h.length;if(f===c)return;c=f,t.hidden=!d,t.textContent=`⚠ Nieznane: ${d}`,d||a();let p=(y,m,g)=>{if(g.length){n("h4","",o,y),n("small","",o,m);for(let[v,T]of g){let b=n("div","problem",o);n("b","",b,v),n("small","",b,T)}}};o.replaceChildren(),p("Nie ma ich w Home Assistant","Encja została usunięta, ma inną nazwę albo jej integracja jeszcze się nie uruchomiła.",h.map(y=>[y.entity,y.where])),p("Tej wersji karty nieznane","Zwykle znaczy to, że aplikacja trzyma w pamięci starszą wersję karty: zamknij ją całkiem i otwórz ponownie. Inaczej sprawdź pisownię.",u.map(y=>[`${y.kind}: ${y.id}`,y.entity||"bez encji"]))}}}var k0=`
  .bar button.warn{background:#5a3d12;border-color:#c98a2b;color:#ffe2b0}
  .problems h4{margin:12px 4px 2px;font-size:16px}.problems small{margin:0 4px}
  .problems .problem{margin-top:8px;padding:9px 12px;border:1px solid rgba(var(--a),.2);border-radius:12px;overflow-wrap:anywhere}.problems .problem b{font-weight:600}.problems .problem small{margin:2px 0 0}`;var mS=[255,253,250],H0=(i,t)=>i.lamps?.[t]?.entity??(t.startsWith("sypialnia_")?i.rooms?.sypialnia?.light:void 0),gS={halogen_rogi:"Rogi",halogen_srodki:"Środki",led_front:"LED front",sople:"Sople",taras:"Taras",kinkiet_sypialnia:"Kinkiet",kinkiety_wejscie:"Wejście"},xS=["pasek_pd","pasek_salon","pasek_rtv"],Gf=class extends HTMLElement{setConfig(t){if(t.view&&!["inside","outside"].includes(t.view))throw new Error("view: inside albo outside");if(t.daylight&&!Number.isFinite(t.daylight.orientation))throw new Error("daylight.orientation: azymut (stopnie), w który patrzy górna krawędź rzutu");let e=O0(t);this._config=e.config,this._unknown=e.unknown,this._used=F0(e.config),this._outside=t.view==="outside",this._zoom=null,this._destroy(),this.isConnected&&this._build()}set hass(t){this._hass=t,this._sync()}connectedCallback(){this._config&&!this._scene&&this._build()}disconnectedCallback(){this._destroy()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8}}static getStubConfig(){return{}}_destroy(){this._zoom=null,clearInterval(this._clock),this._nature=null,this._stopLive(),this._hive?.dispose(),this._hive=this._dock=null,this._scene?.dispose(),this._scene=null,this._last=null,this._shownTime=null}_build(){let t=this._config,e=this.shadowRoot||this.attachShadow({mode:"open"});e.innerHTML=`<style>
      :host{display:block;height:100%}
      ha-card,.wrap{display:block;width:100%;height:100%;overflow:hidden}
      .view{width:100%;height:100%;min-height:280px;aspect-ratio:${t.aspect_ratio||"4 / 3"};touch-action:none}
      .view{position:relative}.open-mark{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none}.open-mark[hidden]{display:none}
      .open-mark:before,.open-mark:after{content:'';position:absolute;left:-8px;top:-8px;width:16px;height:16px;box-sizing:border-box;border-radius:50%;background:#ff3b30}
      .open-mark:before{border:2px solid #fff;z-index:1}.open-mark:after{animation:mark 1.8s ease-out infinite}
      @keyframes mark{from{transform:scale(1);opacity:.8}to{transform:scale(3);opacity:0}}@media(prefers-reduced-motion:reduce){.open-mark:after{animation:none;opacity:0}}
      ha-card{position:relative;container-type:inline-size}
      .bar{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 20px)}
      .bar button{font:500 13px system-ui,sans-serif;color:#e6ebf2;background:rgba(38,45,56,.86);border:1px solid #4a5569;border-radius:16px;padding:7px 13px;cursor:pointer}
      .bar button.on{background:#e8b04a;border-color:#e8b04a;color:#1d1a12}
      .bar button[hidden],.room[hidden]{display:none}
      .room{align-self:center;margin-left:6px;pointer-events:none;font:600 17px system-ui,sans-serif;color:#e6ebf2;text-shadow:0 1px 4px #000}
      .bar .back{font-size:16px;padding:11px 20px;border-radius:22px}${R0}${k0}${N0}
    </style><ha-card><div class="view"></div><div class="bar"></div></ha-card>`;let n=e.querySelector(".bar"),s=e.querySelector("ha-card"),r={onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a}),onMore:a=>this._moreInfo(a),onCall:(a,c,u)=>this._hass?.callService(a,c,u),onHistory:(a,c,u)=>this._hass.callWS({type:"history/history_during_period",start_time:c.toISOString(),end_time:u.toISOString(),entity_ids:[a],minimal_response:!0,no_attributes:!0})};t.menu&&(this._hive=D0(s,t.menu,{onToggle:a=>a.master?this._toggle(a):r.onToggle(a.entity),onOff:a=>this._hass?.callService("homeassistant","turn_off",{entity_id:a.map(c=>c.master||c.entity)}),onMore:a=>this._moreInfo(a),onPick:a=>{this._dock.open({title:a.name||this._hass?.states[a.entity]?.attributes?.friendly_name||a.entity,entities:[{...a,modes:!0}]}),this._hive.dock(this._dock.height())},onUnpick:()=>{this._dock.hide(),this._hive?.dock(0)},onPopup:a=>this._openPopup(a),onNavigate:a=>this._navigate(a),onLocate:a=>this._locate(a)}),this._dock=Ff(s,{...r,dock:!0,onHide:()=>this._hive.dock(0)})),this._popup=Ff(s,r);let o=(a,c)=>n.appendChild(Object.assign(document.createElement("button"),{type:"button",textContent:a,onclick:c}));this._backButton=o("← Powrót",()=>this._zoomTo(null)),this._backButton.className="back",this._roomTitle=n.appendChild(Object.assign(document.createElement("div"),{className:"room"})),this._viewButton=o("",()=>{this._outside=!this._outside,this._showView()}),this._chips=Ba.filter(a=>t.outdoor?.[a]?.entity).map(a=>[a,o(gS[a],()=>this._toggle(t.outdoor[a]))]);let l=o("");l.className="warn",l.hidden=!0,this._problems=z0(e.querySelector("ha-card"),l);try{this._scene=n0(e.querySelector(".view"),{wallHeight:Math.max(_h,t.wall_height??_h),elevation:t.elevation??70,azimuth:t.azimuth??0,labels:t.labels??!0,names:Object.fromEntries(Object.entries(t.rooms||{}).map(([a,c])=>[a,c.name])),mirror:t.mirror??!1,orientation:t.daylight?.orientation,interactive:t.interactive??!0,onZoom:t.room_zoom===!1?void 0:a=>this._zoomTo(a),onTap:(a,c)=>{let u=this._config;if(a==="surface"){if(Mh.includes(c))return;a="room"}if(a==="aquarium"&&u.aquarium){this._popup.open(u.aquarium);return}if(a==="lamp"&&u.lamps?.[c]?.master){this._toggle(u.lamps[c]);return}let h={room:u.rooms?.[c]?.light,door:u.doors?.[c]?.entity,window:u.windows?.[c]?.entity??u.shutters?.[di.find(f=>f.sashes.includes(c))?.id]?.entity,shutter:u.shutters?.[c]?.entity,lamp:H0(u,c),outdoor:u.outdoor?.[c]?.entity,tv:u.tv?.entity}[a];h&&(["room","lamp","outdoor"].includes(a)?this._hass?.callService("homeassistant","toggle",{entity_id:h}):this._moreInfo(h))}})}catch(a){console.error("floorplan-3d-card",a),n.remove(),this._sync();let c=e.querySelector(".view");c.style.cssText="display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)",c.textContent=`Nie udało się uruchomić widoku 3D: ${a.message}`;return}this._clock=setInterval(()=>{this._tick(),this._syncNature()},5e3),this._sync(),this._showView(),this._loadPictures(this._scene)}async _loadPictures(t){let e=this._config.pictures;if(e)try{let n=typeof e=="string"?await fetch(e):null;if(n&&!n.ok)throw new Error(`${e}: ${n.status}`);let s=n?M0(await n.arrayBuffer(),this._config.pictures_key):e;await Promise.all(om.filter(r=>String(s[r]).startsWith("data:image/")).map(async r=>{let o=await e0(s[r]);this._scene===t?t.setPicture(r,o):o.dispose()}))}catch(n){console.warn("floorplan-3d-card: nie wczytano obrazów",n)}}_tick(){let t=um(new Date,this._hass?.config?.time_zone);t.join()!==this._shownTime&&(this._shownTime=t.join(),this._scene.setTime(...t))}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_openPopup(t){let e=this._config[t];e&&this._popup.open(t==="ventilation"?{title:e.title||"Rekuperacja",entities:[{...e,kind:"ventilation"}]}:e)}_navigate(t){history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}_opening(t){let e=this._config;return Ga.find(n=>(n.kind==="door"?e.doors:e.windows)?.[n.id]?.entity===t)}_locate(t){let e=this._opening(t),n=e&&Ih(e).room;if(!n||!this._scene||this._config.room_zoom===!1){this._moreInfo(t);return}this._outside=!1,this._showView(),this._zoom!==n&&this._zoomTo(n)}_toggle(t){this._hass?.callService("homeassistant",As(t,this._hass.states)?"turn_off":"turn_on",{entity_id:t.master||t.entity}),t.master&&this._hass?.states[t.entity]?.state==="off"&&this._hass.callService("homeassistant","turn_on",{entity_id:t.entity})}_zoomTo(t){this._popup.hide(),this._problems.hide(),this._zoom=t,this._hive?.show(t),this._scene.zoomTo(t),this._showView()}_showView(){this._scene.setOutside(this._outside),this._backButton.hidden=this._roomTitle.hidden=!this._zoom,this._roomTitle.textContent=this._zoom?this._config.rooms?.[this._zoom]?.name||pi.find(t=>t.id===this._zoom).name:"",this._viewButton.hidden=!!this._zoom||this._config.view_switch===!1,this._viewButton.textContent=this._outside?"Pokaż wnętrze":"Pokaż z zewnątrz";for(let[t,e]of this._chips)e.hidden=!this._outside||t==="sople"&&!this._season;this._syncLive()}_syncLive(){let t=this._config,e=this._hass?.states||{},n=t.outdoor?.led_front,s=r=>e[r.live]?.attributes?.entry_id;this._watch("led_front",this._outside&&As(n,e)?s(n):void 0,30);for(let r of xS)this._watch(r,!this._outside&&As(t.lamps?.[r],e)?s(t.lamps[r]):void 0)}_watch(t,e,n){let s=this._live[t];if(s?.entryId===e||(s?.end(),delete this._live[t],s?.leds&&this._plain(t),!e))return;let r=this._live[t]={entryId:e,leds:null};r.end=E0(e,o=>{r.leds=o&&w0(o,n),r.leds?this._scene.setLeds(t,r.leds):this._plain(t)})}_stopLive(){for(let t of Object.values(this._live||{}))t.end();this._live={}}_plain(t){t==="led_front"?this._plainLeds():this._plainLamp(t)}_plainLeds(){let t=this._config.outdoor?.led_front,e=this._hass?.states||{},n=e[t?.entity]?.attributes;this._scene.setOutdoor("led_front",As(t,e),n?.rgb_color??void 0,(n?.brightness??255)/255)}_plainLamp(t){let e=this._config,n=this._hass?.states[H0(e,t)],s=e.lamps?.[t]?.master,r=t==="lustro_wc"?Jm(n):n?.attributes?.rgb_color??e.lamps?.[t]?.color??mS;this._scene.setLamp(t,n?.state==="on"&&(!s||this._hass.states[s]?.state==="on"),r,(n?.attributes?.brightness??255)/255)}_syncNature(){let t=this._config.daylight,e=this._hass;if(!t||!e||!this._scene)return;let n=e.config,s=e.states[t.sun]?.attributes,r=Number.isFinite(n?.latitude)&&!t.sun?Hm(new Date,n.latitude,n.longitude):s;if(!Number.isFinite(r?.elevation))return;let o={azimuth:r.azimuth,elevation:r.elevation,weather:Nm(e.states[t.weather])},l=this._nature;l&&Math.abs(l.azimuth-o.azimuth)<.5&&Math.abs(l.elevation-o.elevation)<.15&&l.weather.clouds===o.weather.clouds&&l.weather.wet===o.weather.wet||(this._nature=o,this._scene.setNature(o))}_sync(){for(let c of[this._popup,this._dock,this._hive])c?.update(this._hass);if(!this._scene)return;this._tick(),this._syncNature(),this._problems.show(this._unknown,this._hass?B0(this._used,this._hass.states):[]);let t=this._config,e=this._hass?.states||{},s=[...Object.values(t.rooms||{}).map(c=>c.light),...["doors","windows","shutters","lamps","outdoor"].flatMap(c=>Object.values(t[c]||{}).flatMap(u=>[u.entity,u.master,u.live])),t.outdoor?.sople?.season,t.night?.entity,t.tv?.entity,t.tv?.ambilight,t.aquarium?.light].map(c=>e[c]);if(this._last&&s.every((c,u)=>c===this._last[u]))return;this._last=s;for(let[c,{light:u,color:h}]of Object.entries(t.rooms||{})){let f=e[u];this._scene.setRoomLight(c,f?.state==="on",f?.attributes?.rgb_color??h,(f?.attributes?.brightness??255)/255)}for(let c of bh)(!this._live[c]?.leds||!As(t.lamps[c],e))&&this._plainLamp(c);let r=e[t.tv?.ambilight],o=r?.attributes?.rgb_color,l=e[t.aquarium?.light];this._scene.setTv(wm(e[t.tv?.entity]),r?.state==="on"&&(o&&/manual|custom_color/i.test(r.attributes.effect||"")?[...o]:!0)),this._scene.setAquarium(l?.state==="on",(l?.attributes?.brightness??255)/255);let a=Ba.map(c=>{let u=e[t.outdoor?.[c]?.entity],h=As(t.outdoor?.[c],e);return c==="led_front"?(!h||!this._live.led_front?.leds)&&this._plainLeds():this._scene.setOutdoor(c,h,u?.attributes?.rgb_color??void 0,(u?.attributes?.brightness??255)/255),this._chips.find(([f])=>f===c)?.[1].classList.toggle("on",h),h});this._season=Km(t.outdoor?.sople,e),this._scene.setSeason(this._season),this._scene.setNight(Qm(t.night,e,a.some(Boolean))),this._showView();for(let c of Ga){let u=(c.kind==="door"?t.doors:t.windows)?.[c.id];this._scene.set(c.key,$m(c,u,e[u?.entity]))}this._scene.setMarks(Wa(t.menu?.alerts,e).map(c=>this._opening(c.entity)).filter(Boolean));for(let c of Ph)this._scene.set(`roleta:${c}`,jm(e[t.shutters?.[c]?.entity]))}};customElements.get("floorplan-3d-card")||(customElements.define("floorplan-3d-card",Gf),window.customCards=window.customCards||[],window.customCards.push({type:"floorplan-3d-card",name:"Rzut domu 2,5D",description:"Własny widok domu z góry"}));})();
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
