(()=>{var Ws={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Xs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nd=0,Eu=1,Ud=2;var gr=1,Od=2,_o=3,qs=0,Vn=1,Te=2,xr=0,yo=1,ss=2,Tu=3,Au=4,mc=5;var _r=100,Fd=101,Bd=102,zd=103,kd=104,gc=200,xc=201,Hd=202,Gd=203,Ru=204,Cu=205,Vd=206,Wd=207,Xd=208,qd=209,Yd=210,$d=211,Zd=212,_c=213,yc=214,Ul=0,Ol=1,Fl=2,jr=3,Bl=4,zl=5,kl=6,Hl=7,Pu=0,jd=1,Kd=2,rs=0,Iu=1,Lu=2,Du=3,Nu=4,Uu=5,Ou=6,Fu=7;var Bu=300,Ts=301,Ys=302,wa=303,Ea=304,Sn=1e3,Qi=1001,Gl=1002,_n=1003,vc=1004;var zu=1005;var yn=1006,Jd=1007;var yr=1008;var pi=1009,ku=1010,Hu=1011,vo=1012,bc=1013,Vi=1014,ai=1015,Wi=1016,Sc=1017,Mc=1018,vr=1020,Gu=35902,Vu=35899,Wu=1021,Xu=1022,Xi=1023,ns=1026,os=1027,wc=1028,Ec=1029,$s=1030,Tc=1031;var Ac=1033,Ta=33776,Aa=33777,Ra=33778,Ca=33779,Rc=35840,Cc=35841,Pc=35842,Ic=35843,Lc=36196,Dc=37492,Nc=37496,Uc=37488,Oc=37489,Pa=37490,Fc=37491,Bc=37808,zc=37809,kc=37810,Hc=37811,Gc=37812,Vc=37813,Wc=37814,Xc=37815,qc=37816,Yc=37817,$c=37818,Zc=37819,jc=37820,Kc=37821,Jc=36492,Qc=36494,th=36495,eh=36283,nh=36284,Ia=36285,ih=36286;var Zo=2300,Vl=2301,Ll=2302,fu=2303,du=2400,pu=2401,mu=2402;var Qd=3200;var sh=0,tp=1,As="",ue="srgb",jo="srgb-linear",Ko="linear",tn="srgb";var Dl=7680;var ep=519,np=512,ip=513,sp=514,qu=515,rp=516,op=517,Yu=518,$u=519,Zu=35044;var ju="300 es",Ci=2e3,Kr=2001;function $0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Z0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Z0.Float16Array=Float16Array);function j0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ap(){let i=Jr("canvas");return i.style.display="block",i}var Hf={},Qr=null;function Jo(...i){let t="THREE."+i.shift();Qr?Qr("log",t,...i):console.log(t,...i)}function lp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Me(...i){i=lp(i);let t="THREE."+i.shift();if(Qr)Qr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Se(...i){i=lp(i);let t="THREE."+i.shift();if(Qr)Qr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ts(...i){let t=i.join(" ");t in Hf||(Hf[t]=!0,Me(...i))}function cp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hp={[Ul]:Ul,[Fl]:kl,[Bl]:Bl,[jr]:zl,[Ol]:Ol,[kl]:Fl,[Hl]:Hl,[zl]:jr},zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gf=1234567,Xo=Math.PI/180,to=180/Math.PI;function Rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]+"-"+Yn[t&255]+Yn[t>>8&255]+"-"+Yn[t>>16&15|64]+Yn[t>>24&255]+"-"+Yn[e&63|128]+Yn[e>>8&255]+"-"+Yn[e>>16&255]+Yn[e>>24&255]+Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]).toLowerCase()}function Oe(i,t,e){return Math.max(t,Math.min(e,i))}function Ku(i,t){return(i%t+t)%t}function K0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function J0(i,t,e){return i!==t?(e-i)/(t-i):0}function qo(i,t,e){return(1-e)*i+e*t}function Q0(i,t,e,n){return qo(i,t,1-Math.exp(-e*n))}function tg(i,t=1){return t-Math.abs(Ku(i,t*2)-t)}function eg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ng(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ig(i,t){return i+Math.floor(Math.random()*(t-i+1))}function sg(i,t){return i+Math.random()*(t-i)}function rg(i){return i*(.5-Math.random())}function og(i){i!==void 0&&(Gf=i);let t=Gf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ag(i){return i*Xo}function lg(i){return i*to}function cg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function hg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function La(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ug(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),a=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(l*h,a*u,a*f,l*c);break;case"YZY":i.set(a*f,l*h,a*u,l*c);break;case"ZXZ":i.set(a*u,a*f,l*h,l*c);break;case"XZX":i.set(l*h,a*d,a*p,l*c);break;case"YXY":i.set(a*p,l*h,a*d,l*c);break;case"ZYZ":i.set(a*d,a*p,l*h,l*c);break;default:Me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ju(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Qu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var An={DEG2RAD:Xo,RAD2DEG:to,generateUUID:Rs,clamp:Oe,euclideanModulo:Ku,mapLinear:K0,inverseLerp:J0,lerp:qo,damp:Q0,pingpong:tg,smoothstep:eg,smootherstep:ng,randInt:ig,randFloat:sg,randFloatSpread:rg,seededRandom:og,degToRad:ag,radToDeg:lg,isPowerOfTwo:cg,ceilPowerOfTwo:hg,floorPowerOfTwo:La,setQuaternionFromProperEuler:ug,normalize:Qu,denormalize:Ju},Bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ri=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],d=r[o+2],_=r[o+3];if(u!==_||a!==f||c!==p||h!==d){let m=a*f+c*p+h*d+u*_;m<0&&(f=-f,p=-p,d=-d,_=-_,m=-m);let g=1-l;if(m<.9995){let b=Math.acos(m),A=Math.sin(b);g=Math.sin(g*b)/A,l=Math.sin(l*b)/A,a=a*g+f*l,c=c*g+p*l,h=h*g+d*l,u=u*g+_*l}else{a=a*g+f*l,c=c*g+p*l,h=h*g+d*l,u=u*g+_*l;let b=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=b,c*=b,h*=b,u*=b}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return t[e]=l*d+h*u+a*p-c*f,t[e+1]=a*d+h*f+c*u-l*p,t[e+2]=c*d+h*p+l*f-a*u,t[e+3]=h*d-l*u-a*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),f=a(n/2),p=a(s/2),d=a(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Me("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-a)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>l&&n>u){let p=2*Math.sqrt(1+n-l-u);this._w=(h-a)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(l>u){let p=2*Math.sqrt(1+l-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(a+h)/p}else{let p=2*Math.sqrt(1+u-n-l);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(a+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},at=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),h=2*(l*e-r*s),u=2*(r*n-o*e);return this.x=e+a*c+o*u-l*h,this.y=n+a*h+l*c-r*u,this.z=s+a*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this.z=Oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this.z=Oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zh.copy(this).projectOnVector(t),this.sub(zh)}reflect(t){return this.sub(zh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zh=new at,Vf=new ri,Ie=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],_=s[0],m=s[3],g=s[6],b=s[1],A=s[4],y=s[7],E=s[2],w=s[5],x=s[8];return r[0]=o*_+l*b+a*E,r[3]=o*m+l*A+a*w,r[6]=o*g+l*y+a*x,r[1]=c*_+h*b+u*E,r[4]=c*m+h*A+u*w,r[7]=c*g+h*y+u*x,r[2]=f*_+p*b+d*E,r[5]=f*m+p*A+d*w,r[8]=f*g+p*y+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=h*o-l*c,f=l*a-h*r,p=c*r-o*a,d=e*u+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(l*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*a)*_,t[5]=(s*r-l*e)*_,t[6]=p*_,t[7]=(n*a-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kh.makeScale(t,e)),this}rotate(t){return ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kh.makeRotation(-t)),this}translate(t,e){return ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kh=new Ie,Wf=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xf=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fg(){let i={enabled:!0,workingColorSpace:jo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===tn&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tn&&(s.r=Zr(s.r),s.g=Zr(s.g),s.b=Zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===As?Ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jo]:{primaries:t,whitePoint:n,transfer:Ko,toXYZ:Wf,fromXYZ:Xf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ue},outputColorSpaceConfig:{drawingBufferColorSpace:ue}},[ue]:{primaries:t,whitePoint:n,transfer:tn,toXYZ:Wf,fromXYZ:Xf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ue}}}),i}var qe=fg();function ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pr,Wl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Pr===void 0&&(Pr=Jr("canvas")),Pr.width=t.width,Pr.height=t.height;let s=Pr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Pr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ys(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ys(e[n]/255)*255):e[n]=ys(e[n]);return{data:e,width:t.width,height:t.height}}else return Me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dg=0,eo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Hh(s[o].image)):r.push(Hh(s[o]))}else r=Hh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Hh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Me("Texture: Unable to serialize Texture."),{})}var pg=0,Gh=new at,jn=class i extends zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qi,s=Qi,r=yn,o=yr,l=Xi,a=pi,c=i.DEFAULT_ANISOTROPY,h=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Rs(),this.name="",this.source=new eo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gh).x}get height(){return this.source.getSize(Gh).y}get depth(){return this.source.getSize(Gh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Me(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sn:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case Gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sn:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case Gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Bu;jn.DEFAULT_ANISOTROPY=1;var Ke=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Oe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],u=a[8],f=a[1],p=a[5],d=a[9],_=a[2],m=a[6],g=a[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,y=(p+1)/2,E=(g+1)/2,w=(h+f)/4,x=(u+_)/4,S=(d+m)/4;return A>y&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=w/n,r=x/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=S/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-d)*(m-d)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-d)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this.z=Oe(this.z,t.z,e.z),this.w=Oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this.z=Oe(this.z,t,e),this.w=Oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xl=class extends zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new jn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new eo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends Xl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qo=class extends jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ql=class extends jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ne=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,a,c,h,u,f,p,d,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,h,u,f,p,d,_,m)}set(t,e,n,s,r,o,l,a,c,h,u,f,p,d,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ir.setFromMatrixColumn(t,0).length(),r=1/Ir.setFromMatrixColumn(t,1).length(),o=1/Ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,d=l*h,_=l*u;e[0]=a*h,e[4]=-a*u,e[8]=c,e[1]=p+d*c,e[5]=f-_*c,e[9]=-l*a,e[2]=_-f*c,e[6]=d+p*c,e[10]=o*a}else if(t.order==="YXZ"){let f=a*h,p=a*u,d=c*h,_=c*u;e[0]=f+_*l,e[4]=d*l-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=p*l-d,e[6]=_+f*l,e[10]=o*a}else if(t.order==="ZXY"){let f=a*h,p=a*u,d=c*h,_=c*u;e[0]=f-_*l,e[4]=-o*u,e[8]=d+p*l,e[1]=p+d*l,e[5]=o*h,e[9]=_-f*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let f=o*h,p=o*u,d=l*h,_=l*u;e[0]=a*h,e[4]=d*c-p,e[8]=f*c+_,e[1]=a*u,e[5]=_*c+f,e[9]=p*c-d,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let f=o*a,p=o*c,d=l*a,_=l*c;e[0]=a*h,e[4]=_-f*u,e[8]=d*u+p,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*a,p=o*c,d=l*a,_=l*c;e[0]=a*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=l*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mg,t,gg)}lookAt(t,e,n){let s=this.elements;return bi.subVectors(t,e),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),Ns.crossVectors(n,bi),Ns.lengthSq()===0&&(Math.abs(n.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),Ns.crossVectors(n,bi)),Ns.normalize(),Ka.crossVectors(bi,Ns),s[0]=Ns.x,s[4]=Ka.x,s[8]=bi.x,s[1]=Ns.y,s[5]=Ka.y,s[9]=bi.y,s[2]=Ns.z,s[6]=Ka.z,s[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],_=n[6],m=n[10],g=n[14],b=n[3],A=n[7],y=n[11],E=n[15],w=s[0],x=s[4],S=s[8],j=s[12],v=s[1],T=s[5],N=s[9],C=s[13],P=s[2],F=s[6],X=s[10],z=s[14],W=s[3],I=s[7],G=s[11],st=s[15];return r[0]=o*w+l*v+a*P+c*W,r[4]=o*x+l*T+a*F+c*I,r[8]=o*S+l*N+a*X+c*G,r[12]=o*j+l*C+a*z+c*st,r[1]=h*w+u*v+f*P+p*W,r[5]=h*x+u*T+f*F+p*I,r[9]=h*S+u*N+f*X+p*G,r[13]=h*j+u*C+f*z+p*st,r[2]=d*w+_*v+m*P+g*W,r[6]=d*x+_*T+m*F+g*I,r[10]=d*S+_*N+m*X+g*G,r[14]=d*j+_*C+m*z+g*st,r[3]=b*w+A*v+y*P+E*W,r[7]=b*x+A*T+y*F+E*I,r[11]=b*S+A*N+y*X+E*G,r[15]=b*j+A*C+y*z+E*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],_=t[7],m=t[11],g=t[15],b=a*p-c*f,A=l*p-c*u,y=l*f-a*u,E=o*p-c*h,w=o*f-a*h,x=o*u-l*h;return e*(_*b-m*A+g*y)-n*(d*b-m*E+g*w)+s*(d*A-_*E+g*x)-r*(d*y-_*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],_=t[13],m=t[14],g=t[15],b=e*l-n*o,A=e*a-s*o,y=e*c-r*o,E=n*a-s*l,w=n*c-r*l,x=s*c-r*a,S=h*_-u*d,j=h*m-f*d,v=h*g-p*d,T=u*m-f*_,N=u*g-p*_,C=f*g-p*m,P=b*C-A*N+y*T+E*v-w*j+x*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return t[0]=(l*C-a*N+c*T)*F,t[1]=(s*N-n*C-r*T)*F,t[2]=(_*x-m*w+g*E)*F,t[3]=(f*w-u*x-p*E)*F,t[4]=(a*v-o*C-c*j)*F,t[5]=(e*C-s*v+r*j)*F,t[6]=(m*y-d*x-g*A)*F,t[7]=(h*x-f*y+p*A)*F,t[8]=(o*N-l*v+c*S)*F,t[9]=(n*v-e*N-r*S)*F,t[10]=(d*w-_*y+g*b)*F,t[11]=(u*y-h*w-p*b)*F,t[12]=(l*j-o*T-a*S)*F,t[13]=(e*T-n*j+s*S)*F,t[14]=(_*A-d*E-m*b)*F,t[15]=(h*E-u*A+f*b)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,u=l+l,f=r*c,p=r*h,d=r*u,_=o*h,m=o*u,g=l*u,b=a*c,A=a*h,y=a*u,E=n.x,w=n.y,x=n.z;return s[0]=(1-(_+g))*E,s[1]=(p+y)*E,s[2]=(d-A)*E,s[3]=0,s[4]=(p-y)*w,s[5]=(1-(f+g))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(d+A)*x,s[9]=(m-b)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ir.set(s[0],s[1],s[2]).length(),l=Ir.set(s[4],s[5],s[6]).length(),a=Ir.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ui.copy(this);let c=1/o,h=1/l,u=1/a;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=u,Ui.elements[9]*=u,Ui.elements[10]*=u,e.setFromRotationMatrix(Ui),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=Ci,a=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),d,_;if(a)d=r/(o-r),_=o*r/(o-r);else if(l===Ci)d=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===Kr)d=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=Ci,a=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),d,_;if(a)d=1/(o-r),_=o/(o-r);else if(l===Ci)d=-2/(o-r),_=-(o+r)/(o-r);else if(l===Kr)d=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ir=new at,Ui=new Ne,mg=new at(0,0,0),gg=new at(1,1,1),Ns=new at,Ka=new at,bi=new at,qf=new Ne,Yf=new ri,ki=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yf.setFromEuler(this),this.setFromQuaternion(Yf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xg=0,$f=new at,Lr=new ri,ps=new Ne,Ja=new at,No=new at,_g=new at,yg=new ri,Zf=new at(1,0,0),jf=new at(0,1,0),Kf=new at(0,0,1),Jf={type:"added"},vg={type:"removed"},Dr={type:"childadded",child:null},Vh={type:"childremoved",child:null},Wh=!0,Xh=!0,Mn=class i extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new at,e=new ki,n=new ri,s=new at(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Ie}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=Wh,this.matrixWorldAutoUpdate=Xh,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.premultiply(Lr),this}rotateX(t){return this.rotateOnAxis(Zf,t)}rotateY(t){return this.rotateOnAxis(jf,t)}rotateZ(t){return this.rotateOnAxis(Kf,t)}translateOnAxis(t,e){return $f.copy(t).applyQuaternion(this.quaternion),this.position.add($f.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zf,t)}translateY(t){return this.translateOnAxis(jf,t)}translateZ(t){return this.translateOnAxis(Kf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ja.copy(t):Ja.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(No,Ja,this.up):ps.lookAt(Ja,No,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(ps),this.quaternion.premultiply(Lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jf),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null):Se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vg),Vh.child=t,this.dispatchEvent(Vh),Vh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ps.multiply(t.parent.matrixWorld)),t.applyMatrix4(ps),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jf),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,t,_g),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,yg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];r(t.shapes,u)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),d=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ts('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ts('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ts('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ts('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xh=t}};Mn.DEFAULT_UP=new at(0,1,0);var we=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bg={type:"move"},io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(bg)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},or={h:0,s:0,l:0};function qh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=qe.workingColorSpace){return this.r=t,this.g=e,this.b=n,qe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=qe.workingColorSpace){if(t=Ku(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=qh(o,r,t+1/3),this.g=qh(o,r,t),this.b=qh(o,r,t-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(t,e=ue){function n(r){r!==void 0&&parseFloat(r)<1&&Me("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Me("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ue){let n=up[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=Zr(t.r),this.g=Zr(t.g),this.b=Zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return qe.workingToColorSpace($n.copy(this),t),Math.round(Oe($n.r*255,0,255))*65536+Math.round(Oe($n.g*255,0,255))*256+Math.round(Oe($n.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qe.workingColorSpace){qe.workingToColorSpace($n.copy(this),e);let n=$n.r,s=$n.g,r=$n.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case n:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-n)/u+2;break;case r:a=(n-s)/u+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=qe.workingColorSpace){return qe.workingToColorSpace($n.copy(this),e),t.r=$n.r,t.g=$n.g,t.b=$n.b,t}getStyle(t=ue){qe.workingToColorSpace($n.copy(this),t);let e=$n.r,n=$n.g,s=$n.b;return t!==ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(or),Oi.s===0&&(Oi.h=or.h),or.s===0&&(or.h=Oi.h);let n=qo(Oi.h,or.h,e),s=qo(Oi.s,or.s,e),r=qo(Oi.l,or.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new se;se.NAMES=up;var ur=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fi=new at,ms=new at,Yh=new at,gs=new at,Nr=new at,Ur=new at,Qf=new at,$h=new at,Zh=new at,jh=new at,Kh=new Ke,Jh=new Ke,Qh=new Ke,so=class i{constructor(t=new at,e=new at,n=new at){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fi.subVectors(t,e),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fi.subVectors(s,e),ms.subVectors(n,e),Yh.subVectors(t,e);let o=Fi.dot(Fi),l=Fi.dot(ms),a=Fi.dot(Yh),c=ms.dot(ms),h=ms.dot(Yh),u=o*c-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*a-l*h)*f,d=(o*h-l*a)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,gs)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,gs.x),a.addScaledVector(o,gs.y),a.addScaledVector(l,gs.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return Kh.setScalar(0),Jh.setScalar(0),Qh.setScalar(0),Kh.fromBufferAttribute(t,e),Jh.fromBufferAttribute(t,n),Qh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Kh,r.x),o.addScaledVector(Jh,r.y),o.addScaledVector(Qh,r.z),o}static isFrontFacing(t,e,n,s){return Fi.subVectors(n,e),ms.subVectors(t,e),Fi.cross(ms).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Fi.cross(ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;Nr.subVectors(s,n),Ur.subVectors(r,n),$h.subVectors(t,n);let a=Nr.dot($h),c=Ur.dot($h);if(a<=0&&c<=0)return e.copy(n);Zh.subVectors(t,s);let h=Nr.dot(Zh),u=Ur.dot(Zh);if(h>=0&&u<=h)return e.copy(s);let f=a*u-h*c;if(f<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(n).addScaledVector(Nr,o);jh.subVectors(t,r);let p=Nr.dot(jh),d=Ur.dot(jh);if(d>=0&&p<=d)return e.copy(r);let _=p*c-a*d;if(_<=0&&c>=0&&d<=0)return l=c/(c-d),e.copy(n).addScaledVector(Ur,l);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return Qf.subVectors(r,s),l=(u-h)/(u-h+(p-d)),e.copy(s).addScaledVector(Qf,l);let g=1/(m+_+f);return o=_*g,l=f*g,e.copy(n).addScaledVector(Nr,o).addScaledVector(Ur,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pi=class{constructor(t=new at(1/0,1/0,1/0),e=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Bi):Bi.fromBufferAttribute(r,o),Bi.applyMatrix4(t.matrixWorld),this.expandByPoint(Bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox)),Qa.applyMatrix4(t.matrixWorld),this.union(Qa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bi),Bi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Uo),tl.subVectors(this.max,Uo),Or.subVectors(t.a,Uo),Fr.subVectors(t.b,Uo),Br.subVectors(t.c,Uo),!tu(Sg,Or,Fr,Br,tl)))return!1;Us.subVectors(Fr,Or),Os.subVectors(Br,Fr),ar.subVectors(Or,Br);let e=[0,-Us.z,Us.y,0,-Os.z,Os.y,0,-ar.z,ar.y,Us.z,0,-Us.x,Os.z,0,-Os.x,ar.z,0,-ar.x,-Us.y,Us.x,0,-Os.y,Os.x,0,-ar.y,ar.x,0];return tu(e,Or,Fr,Br,tl)?(el.crossVectors(Us,Os),e=[el.x,el.y,el.z],tu(e,Or,Fr,Br,tl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xs=[new at,new at,new at,new at,new at,new at,new at,new at],Bi=new at,Qa=new Pi,Or=new at,Fr=new at,Br=new at,Us=new at,Os=new at,ar=new at,Uo=new at,tl=new at,el=new at,lr=new at,Sg=[1,0,0,0,1,0,0,0,1];function tu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){lr.fromArray(i,r);let l=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),a=t.dot(lr),c=e.dot(lr),h=n.dot(lr);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var Tn=new at,nl=new Bt,Mg=0,fi=class extends zi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zu,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=t!==void 0?rh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nl.fromBufferAttribute(this,e),nl.applyMatrix3(t),this.setXY(e,nl.x,nl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix3(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ju(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qu(t,this.array)}};var ro=class extends fi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var oo=class extends fi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends fi{constructor(t,e,n){super(new Float32Array(t),e,n)}},wg=new Pi,Oo=new at,eu=new at,is=class{constructor(t=new at,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Oo.subVectors(t,this.center);let e=Oo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Oo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Oo.copy(t.center).add(eu)),this.expandByPoint(Oo.copy(t.center).sub(eu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Eg=0,Ri=new Ne,nu=new Mn,zr=new at,Si=new Pi,Fo=new Pi,Ki=new at,il=new at,sl=new at,He=class i extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($0(t)?oo:ro)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,e,n){return Ri.makeTranslation(t,e,n),this.applyMatrix4(Ri),this}scale(t,e,n){return Ri.makeScale(t,e,n),this.applyMatrix4(Ri),this}lookAt(t){return nu.lookAt(t),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(il.addVectors(this.boundingBox.min,Si.min),sl.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(il),this.boundingBox.expandByPoint(sl)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(t){let n=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];Fo.setFromBufferAttribute(l),this.morphTargetsRelative?(il.addVectors(Si.min,Fo.min),sl.addVectors(Si.max,Fo.max),Si.expandByPoint(il),Si.expandByPoint(sl)):(Si.expandByPoint(Fo.min),Si.expandByPoint(Fo.max))}Si.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ki.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ki));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Ki.fromBufferAttribute(l,c),a&&(zr.fromBufferAttribute(t,c),Ki.add(zr)),s=Math.max(s,n.distanceToSquared(Ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new fi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let j=0;j<n.count;j++)l[j]=new at,a[j]=new at;let h=new at,u=new at,f=new at,p=new Bt,d=new Bt,_=new Bt,m=new at,g=new at;function b(j,v,T){c[j]=c[v]=c[T]=1,h.fromBufferAttribute(n,j),u.fromBufferAttribute(n,v),f.fromBufferAttribute(n,T),p.fromBufferAttribute(r,j),d.fromBufferAttribute(r,v),_.fromBufferAttribute(r,T),u.sub(h),f.sub(h),d.sub(p),_.sub(p);let N=1/(d.x*_.y-_.x*d.y);isFinite(N)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-d.y).multiplyScalar(N),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(N),l[j].add(m),l[v].add(m),l[T].add(m),a[j].add(g),a[v].add(g),a[T].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let j=0,v=A.length;j<v;++j){let T=A[j],N=T.start,C=T.count;for(let P=N,F=Math.min(t.count,N+C);P<F;P+=3)b(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new at,E=new at,w=new at,x=new at;function S(j){w.fromBufferAttribute(s,j),x.copy(w);let v=l[j];y.copy(v),y.sub(w.multiplyScalar(w.dot(v))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),E.crossVectors(x,v);let N=E.dot(a[j])<0?-1:1;o.setXYZW(j,y.x,y.y,y.z,N)}for(let j=0,v=n.count;j<v;++j)c[j]&&S(j);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new at,r=new at,o=new at,l=new at,a=new at,c=new at,h=new at,u=new at;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,d),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),l.add(h),a.add(h),c.add(h),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ki.fromBufferAttribute(t,e),Ki.normalize(),t.setXYZ(e,Ki.x,Ki.y,Ki.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(a.length*h),p=0,d=0;for(let _=0,m=a.length;_<m;_++){l.isInterleavedBufferAttribute?p=a[_]*l.data.stride+l.offset:p=a[_]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new fi(f,h,u)}if(this.index===null)return Me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);a.push(p)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ta=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zu,this.updateRanges=[],this.version=0,this.uuid=Rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=td(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=td(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function td(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Rs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ii=new at,ao=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?rh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix4(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyNormalMatrix(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.transformDirection(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Jo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new fi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Jo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ju(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qu(t,this.data.array)}},iu=new at,Tg=new at,Ag=new Ie,si=class{constructor(t=new at(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=iu.subVectors(n,e).cross(Tg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(iu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ag.getNormalMatrix(t),s=this.coplanarPoint(iu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rg=0,Hi=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=yo,this.side=qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ru,this.blendDst=Cu,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dl,this.stencilZFail=Dl,this.stencilZPass=Dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Me(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},lo=class extends Hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},kr,Bo=new at,Hr=new at,Gr=new at,Vr=new Bt,zo=new Bt,fp=new Ne,rl=new at,ko=new at,ol=new at,ed=new Bt,su=new Bt,nd=new Bt,ea=class extends Mn{constructor(t=new lo){if(super(),this.isSprite=!0,this.type="Sprite",kr===void 0){kr=new He;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ta(e,5);kr.setIndex([0,1,2,0,2,3]),kr.setAttribute("position",new ao(n,3,0,!1)),kr.setAttribute("uv",new ao(n,2,3,!1))}this.geometry=kr,this.material=t,this.center=new Bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hr.setFromMatrixScale(this.matrixWorld),fp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-Gr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;al(rl.set(-.5,-.5,0),Gr,o,Hr,s,r),al(ko.set(.5,-.5,0),Gr,o,Hr,s,r),al(ol.set(.5,.5,0),Gr,o,Hr,s,r),ed.set(0,0),su.set(1,0),nd.set(1,1);let l=t.ray.intersectTriangle(rl,ko,ol,!1,Bo);if(l===null&&(al(ko.set(-.5,.5,0),Gr,o,Hr,s,r),su.set(0,1),l=t.ray.intersectTriangle(rl,ol,ko,!1,Bo),l===null))return;let a=t.ray.origin.distanceTo(Bo);a<t.near||a>t.far||e.push({distance:a,point:Bo.clone(),uv:so.getInterpolation(Bo,rl,ko,ol,ed,su,nd,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function al(i,t,e,n,s,r){Vr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(zo.x=r*Vr.x-s*Vr.y,zo.y=s*Vr.x+r*Vr.y):zo.copy(Vr),i.copy(t),i.x+=zo.x,i.y+=zo.y,i.applyMatrix4(fp)}var _s=new at,ru=new at,ll=new at,cl=new at,vs=class{constructor(t=new at,e=new at(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_s.copy(this.origin).addScaledVector(this.direction,e),_s.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ru.copy(t).add(e).multiplyScalar(.5),ll.copy(e).sub(t).normalize(),cl.copy(this.origin).sub(ru);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ll),l=cl.dot(this.direction),a=-cl.dot(ll),c=cl.lengthSq(),h=Math.abs(1-o*o),u,f,p,d;if(h>0)if(u=o*a-l,f=o*l-a,d=r*h,u>=0)if(f>=-d)if(f<=d){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*l)+f*(o*u+f+2*a)+c}else f=r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;else f=-r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;else f<=-d?(u=Math.max(0,-(-o*r+l)),f=u>0?-r:Math.min(Math.max(-r,-a),r),p=-u*u+f*(f+2*a)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-a),r),p=f*(f+2*a)+c):(u=Math.max(0,-(o*r+l)),f=u>0?r:Math.min(Math.max(-r,-a),r),p=-u*u+f*(f+2*a)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ru).addScaledVector(ll,f),p}intersectSphere(t,e){if(t.radius<0)return null;_s.subVectors(t.center,this.origin);let n=_s.dot(this.direction),s=_s.dot(_s)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-f.z)*u,a=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,a=(t.min.z-f.z)*u),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_s)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,u=t.x-o.x,f=t.y-o.y,p=t.z-o.z,d=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=n.x-o.x,b=n.y-o.y,A=n.z-o.z,y=Math.abs(a),E=Math.abs(c),w=Math.abs(h),x,S,j,v,T,N,C,P,F,X,z,W;if(y>=E&&y>=w?(j=a,N=u,F=d,W=g,a>=0?(x=c,S=h,v=f,T=p,C=_,P=m,X=b,z=A):(x=h,S=c,v=p,T=f,C=m,P=_,X=A,z=b)):E>=w?(j=c,N=f,F=_,W=b,c>=0?(x=h,S=a,v=p,T=u,C=m,P=d,X=A,z=g):(x=a,S=h,v=u,T=p,C=d,P=m,X=g,z=A)):(j=h,N=p,F=m,W=A,h>=0?(x=a,S=c,v=u,T=f,C=d,P=_,X=g,z=b):(x=c,S=a,v=f,T=u,C=_,P=d,X=b,z=g)),j===0)return null;let I=x/j,G=S/j,st=1/j,D=v-I*N,nt=T-G*N,H=C-I*F,J=P-G*F,k=X-I*W,it=z-G*W,rt=k*J-it*H,dt=D*it-nt*k,xt=H*nt-J*D;if(s){if(rt<0||dt<0||xt<0)return null}else if((rt<0||dt<0||xt<0)&&(rt>0||dt>0||xt>0))return null;let _t=rt+dt+xt;if(_t===0)return null;let Rt=st*(rt*N+dt*F+xt*W);return(_t>0?Rt<0:Rt>0)?null:this.at(Rt/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},id=new Ne,cr=new vs,hl=new is,sd=new at,ul=new at,fl=new at,dl=new at,rd=new at,od=new at,ad=new at,pl=new Bt,ml=new Bt,gl=new Bt,ou=new Ke,xl=new Ke,ld=new at,_l=new at,Ge=class extends Mn{constructor(t=new He,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){xl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=a[c];u!==0&&(ou.fromBufferAttribute(o[c],e),l?xl.addScaledVector(ou,u):xl.addScaledVector(ou.sub(n),u))}n.add(xl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(r),cr.copy(t.ray).recast(t.near),!(hl.containsPoint(cr.origin)===!1&&(cr.intersectSphere(hl,sd)===null||cr.origin.distanceToSquared(sd)>(t.far-t.near)**2))&&(id.copy(r).invert(),cr.copy(t.ray).applyMatrix4(id),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let d=0,_=f.length;d<_;d++){let m=f[d],g=o[m.materialIndex],b=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,E=A;y<E;y+=3){let w=l.getX(y),x=l.getX(y+1),S=l.getX(y+2);s=yl(this,g,t,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=d,g=_;m<g;m+=3){let b=l.getX(m),A=l.getX(m+1),y=l.getX(m+2);s=yl(this,o,t,n,c,h,u,b,A,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let d=0,_=f.length;d<_;d++){let m=f[d],g=o[m.materialIndex],b=Math.max(m.start,p.start),A=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,E=A;y<E;y+=3){let w=y,x=y+1,S=y+2;s=yl(this,g,t,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=d,g=_;m<g;m+=3){let b=m,A=m+1,y=m+2;s=yl(this,o,t,n,c,h,u,b,A,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Cg(i,t,e,n,s,r,o,l){let a;if(t.side===Vn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===qs,l),a===null)return null;_l.copy(l),_l.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(_l);return c<e.near||c>e.far?null:{distance:c,point:_l.clone(),object:i}}function yl(i,t,e,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,ul),i.getVertexAttribute("position",a,fl),i.getVertexAttribute("position",c,dl);let h=Cg(i,t,e,n,ul,fl,dl,ld);if(h){let u=new at;so.getBarycoord(ld,ul,fl,dl,u),s&&(i.getVertexAttribute("uv",l,pl),i.getVertexAttribute("uv",a,ml),i.getVertexAttribute("uv",c,gl),h.uv=new Bt().addScaledVector(pl,u.x).addScaledVector(ml,u.y).addScaledVector(gl,u.z)),r&&(i.getVertexAttribute("uv1",l,pl),i.getVertexAttribute("uv1",a,ml),i.getVertexAttribute("uv1",c,gl),h.uv1=new Bt().addScaledVector(pl,u.x).addScaledVector(ml,u.y).addScaledVector(gl,u.z)),o&&(i.getVertexAttribute("normal",l,rd),i.getVertexAttribute("normal",a,od),i.getVertexAttribute("normal",c,ad),h.normal=new at().addScaledVector(rd,u.x).addScaledVector(od,u.y).addScaledVector(ad,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new at,materialIndex:0};so.getNormal(ul,fl,dl,f.normal),h.face=f,h.barycoord=u}return h}var oi=class extends jn{constructor(t=null,e=1,n=1,s,r,o,l,a,c=_n,h=_n,u,f){super(null,o,l,a,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var co=class extends fi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wr=new Ne,cd=new Ne,vl=[],hd=new Pi,Pg=new Ne,Ho=new Ge,Go=new is,Kn=class extends Ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new co(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),hd.copy(t.boundingBox).applyMatrix4(Wr),this.boundingBox.union(hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),Go.copy(t.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(Go)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ho.geometry=this.geometry,Ho.material=this.material,Ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Go.copy(this.boundingSphere),Go.applyMatrix4(n),t.ray.intersectsSphere(Go)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wr),cd.multiplyMatrices(n,Wr),Ho.matrixWorld=cd,Ho.raycast(t,vl);for(let o=0,l=vl.length;o<l;o++){let a=vl[o];a.instanceId=r,a.object=this,e.push(a)}vl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new co(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oi(new Float32Array(s*this.count),s,this.count,wc,ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hr=new is,Ig=new Bt(.5,.5),bl=new at,Bs=class{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ci,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],_=r[9],m=r[10],g=r[11],b=r[12],A=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-o,p-h,g-d,E-b).normalize(),s[1].setComponents(c+o,p+h,g+d,E+b).normalize(),s[2].setComponents(c+l,p+u,g+_,E+A).normalize(),s[3].setComponents(c-l,p-u,g-_,E-A).normalize(),n)s[4].setComponents(a,f,m,y).normalize(),s[5].setComponents(c-a,p-f,g-m,E-y).normalize();else if(s[4].setComponents(c-a,p-f,g-m,E-y).normalize(),e===Ci)s[5].setComponents(c+a,p+f,g+m,E+y).normalize();else if(e===Kr)s[5].setComponents(a,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(t){hr.center.set(0,0,0);let e=Ig.distanceTo(t.center);return hr.radius=.7071067811865476+e,hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(bl.x=s.normal.x>0?t.max.x:t.min.x,bl.y=s.normal.y>0?t.max.y:t.min.y,bl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ud=new Ne,Yl=class i{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ud.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bs),n[s].setFromProjectionMatrix(ud,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ho=class extends Hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$l=new at,Zl=new at,fd=new Ne,Vo=new vs,Sl=new is,au=new at,dd=new at,jl=class extends Mn{constructor(t=new He,e=new ho){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)$l.fromBufferAttribute(e,s-1),Zl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=$l.distanceTo(Zl);t.setAttribute("lineDistance",new me(n,1))}else Me("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,t.ray.intersectsSphere(Sl)===!1)return;fd.copy(s).invert(),Vo.copy(t.ray).applyMatrix4(fd);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=p,m=d-1;_<m;_+=c){let g=h.getX(_),b=h.getX(_+1),A=Ml(this,t,Vo,a,g,b,_);A&&e.push(A)}if(this.isLineLoop){let _=h.getX(d-1),m=h.getX(p),g=Ml(this,t,Vo,a,_,m,d-1);g&&e.push(g)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let _=p,m=d-1;_<m;_+=c){let g=Ml(this,t,Vo,a,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=Ml(this,t,Vo,a,d-1,p,d-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Ml(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if($l.fromBufferAttribute(l,s),Zl.fromBufferAttribute(l,r),e.distanceSqToSegment($l,Zl,au,dd)>n)return;au.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(au);if(!(c<t.near||c>t.far))return{distance:c,point:dd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var pd=new at,md=new at,na=class extends jl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)pd.fromBufferAttribute(e,s),md.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pd.distanceTo(md);t.setAttribute("lineDistance",new me(n,1))}else Me("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zs=class extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gd=new Ne,gu=new vs,wl=new is,El=new at,fr=class extends Mn{constructor(t=new He,e=new zs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(s),wl.radius+=r,t.ray.intersectsSphere(wl)===!1)return;gd.copy(s).invert(),gu.copy(t.ray).applyMatrix4(gd);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=f,_=p;d<_;d++){let m=c.getX(d);El.fromBufferAttribute(u,m),xd(El,m,a,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let d=f,_=p;d<_;d++)El.fromBufferAttribute(u,d),xd(El,d,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function xd(i,t,e,n,s,r,o){let l=gu.distanceSqToPoint(i);if(l<e){let a=new at;gu.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ia=class extends jn{constructor(t=[],e=Ts,n,s,r,o,l,a,c,h){super(t,e,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},In=class extends jn{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bs=class extends jn{constructor(t,e,n=Vi,s,r,o,l=_n,a=_n,c,h=ns,u=1){if(h!==ns&&h!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new eo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},sa=class extends bs{constructor(t,e=Vi,n=Ts,s,r,o=_n,l=_n,a,c=ns){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,a,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ra=class extends jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Le=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function d(_,m,g,b,A,y,E,w,x,S,j){let v=y/x,T=E/S,N=y/2,C=E/2,P=w/2,F=x+1,X=S+1,z=0,W=0,I=new at;for(let G=0;G<X;G++){let st=G*T-C;for(let D=0;D<F;D++){let nt=D*v-N;I[_]=nt*b,I[m]=st*A,I[g]=P,c.push(I.x,I.y,I.z),I[_]=0,I[m]=0,I[g]=w>0?1:-1,h.push(I.x,I.y,I.z),u.push(D/x),u.push(1-G/S),z+=1}}for(let G=0;G<S;G++)for(let st=0;st<x;st++){let D=f+st+F*G,nt=f+st+F*(G+1),H=f+(st+1)+F*(G+1),J=f+(st+1)+F*G;a.push(D,nt,J),a.push(nt,H,J),W+=6}l.addGroup(p,W,j),p+=W,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},dr=class i extends He{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],a=[],c=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,d=n*2+r,_=s+1,m=new at,g=new at;for(let b=0;b<=d;b++){let A=0,y=0,E=0,w=0;if(b<=n){let j=b/n,v=j*Math.PI/2;y=-h-t*Math.cos(v),E=t*Math.sin(v),w=-t*Math.cos(v),A=j*u}else if(b<=n+r){let j=(b-n)/r;y=-h+j*e,E=t,w=0,A=u+j*f}else{let j=(b-n-r)/n,v=j*Math.PI/2;y=h+t*Math.sin(v),E=t*Math.cos(v),w=t*Math.sin(v),A=u+f+j*u}let x=Math.max(0,Math.min(1,A/p)),S=0;b===0?S=-.5/s:b===d&&(S=.5/s);for(let j=0;j<=s;j++){let v=j/s,T=v*Math.PI*2,N=Math.sin(T),C=Math.cos(T);g.x=-E*C,g.y=y,g.z=E*N,l.push(g.x,g.y,g.z),m.set(-E*C,w,E*N),m.normalize(),a.push(m.x,m.y,m.z),c.push(v+S,x)}if(b>0){let j=(b-1)*_;for(let v=0;v<s;v++){let T=j+v,N=j+v+1,C=b*_+v,P=b*_+v+1;o.push(T,N,C),o.push(N,P,C)}}}this.setIndex(o),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Gi=class i extends He{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],a=[],c=new at,h=new Bt;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,a.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},De=class i extends He{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,_=[],m=n/2,g=0;b(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(p,2));function b(){let y=new at,E=new at,w=0,x=(e-t)/n;for(let S=0;S<=r;S++){let j=[],v=S/r,T=v*(e-t)+t;for(let N=0;N<=s;N++){let C=N/s,P=C*a+l,F=Math.sin(P),X=Math.cos(P);E.x=T*F,E.y=-v*n+m,E.z=T*X,u.push(E.x,E.y,E.z),y.set(F,x,X).normalize(),f.push(y.x,y.y,y.z),p.push(C,1-v),j.push(d++)}_.push(j)}for(let S=0;S<s;S++)for(let j=0;j<r;j++){let v=_[j][S],T=_[j+1][S],N=_[j+1][S+1],C=_[j][S+1];(t>0||j!==0)&&(h.push(v,T,C),w+=3),(e>0||j!==r-1)&&(h.push(T,N,C),w+=3)}c.addGroup(g,w,0),g+=w}function A(y){let E=d,w=new Bt,x=new at,S=0,j=y===!0?t:e,v=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*v,0),f.push(0,v,0),p.push(.5,.5),d++;let T=d;for(let N=0;N<=s;N++){let P=N/s*a+l,F=Math.cos(P),X=Math.sin(P);x.x=j*X,x.y=m*v,x.z=j*F,u.push(x.x,x.y,x.z),f.push(0,v,0),w.x=F*.5+.5,w.y=X*.5*v+.5,p.push(w.x,w.y),d++}for(let N=0;N<s;N++){let C=E+N,P=T+N;y===!0?h.push(P,P+1,C):h.push(P+1,P,C),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ss=class i extends De{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oa=class i extends He{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),h(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(b){let A=new at,y=new at,E=new at;for(let w=0;w<e.length;w+=3)p(e[w+0],A),p(e[w+1],y),p(e[w+2],E),a(A,y,E,b)}function a(b,A,y,E){let w=E+1,x=[];for(let S=0;S<=w;S++){x[S]=[];let j=b.clone().lerp(y,S/w),v=A.clone().lerp(y,S/w),T=w-S;for(let N=0;N<=T;N++)N===0&&S===w?x[S][N]=j:x[S][N]=j.clone().lerp(v,N/T)}for(let S=0;S<w;S++)for(let j=0;j<2*(w-S)-1;j++){let v=Math.floor(j/2);j%2===0?(f(x[S][v+1]),f(x[S+1][v]),f(x[S][v])):(f(x[S][v+1]),f(x[S+1][v+1]),f(x[S+1][v]))}}function c(b){let A=new at;for(let y=0;y<r.length;y+=3)A.x=r[y+0],A.y=r[y+1],A.z=r[y+2],A.normalize().multiplyScalar(b),r[y+0]=A.x,r[y+1]=A.y,r[y+2]=A.z}function h(){let b=new at;for(let A=0;A<r.length;A+=3){b.x=r[A+0],b.y=r[A+1],b.z=r[A+2];let y=m(b)/2/Math.PI+.5,E=g(b)/Math.PI+.5;o.push(y,1-E)}d(),u()}function u(){for(let b=0;b<o.length;b+=6){let A=o[b+0],y=o[b+2],E=o[b+4],w=Math.max(A,y,E),x=Math.min(A,y,E);w>.9&&x<.1&&(A<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),E<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function p(b,A){let y=b*3;A.x=t[y+0],A.y=t[y+1],A.z=t[y+2]}function d(){let b=new at,A=new at,y=new at,E=new at,w=new Bt,x=new Bt,S=new Bt;for(let j=0,v=0;j<r.length;j+=9,v+=6){b.set(r[j+0],r[j+1],r[j+2]),A.set(r[j+3],r[j+4],r[j+5]),y.set(r[j+6],r[j+7],r[j+8]),w.set(o[v+0],o[v+1]),x.set(o[v+2],o[v+3]),S.set(o[v+4],o[v+5]),E.copy(b).add(A).add(y).divideScalar(3);let T=m(E);_(w,v+0,b,T),_(x,v+2,A,T),_(S,v+4,y,T)}}function _(b,A,y,E){E<0&&b.x===1&&(o[A]=b.x-1),y.x===0&&y.z===0&&(o[A]=E/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=e||(o.isVector2?new Bt:new at);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new at,s=[],r=[],o=[],l=new at,a=new Ne;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new at)}r[0]=new at,o[0]=new at;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let d=Math.acos(Oe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(a.makeRotationAxis(l,d))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Oe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(a.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},uo=class extends wi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new Bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=a-this.aX,p=c-this.aY;a=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Kl=class extends uo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tf(){let i=0,t=0,e=0,n=0;function s(r,o,l,a){i=r,t=l,e=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,h,u){let f=(o-r)/c-(l-r)/(c+h)+(l-o)/h,p=(l-o)/h-(a-o)/(h+u)+(a-l)/u;f*=h,p*=h,s(o,l,f,p)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var _d=new at,yd=new at,lu=new tf,cu=new tf,hu=new tf,Ei=class extends wi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new at){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(yd.subVectors(s[0],s[1]).add(s[0]),c=yd);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(_d.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_d),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),d<1e-4&&(d=_),m<1e-4&&(m=_),lu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,d,_,m),cu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,d,_,m),hu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,d,_,m)}else this.curveType==="catmullrom"&&(lu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),cu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),hu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(lu.calc(a),cu.calc(a),hu.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,a=i*l;return(2*e-2*n+r+o)*a+(-3*e+3*n-2*r-o)*l+r*i+e}function Lg(i,t){let e=1-i;return e*e*t}function Dg(i,t){return 2*(1-i)*i*t}function Ng(i,t){return i*i*t}function Yo(i,t,e,n){return Lg(i,t)+Dg(i,e)+Ng(i,n)}function Ug(i,t){let e=1-i;return e*e*e*t}function Og(i,t){let e=1-i;return 3*e*e*i*t}function Fg(i,t){return 3*(1-i)*i*i*t}function Bg(i,t){return i*i*i*t}function $o(i,t,e,n,s){return Ug(i,t)+Og(i,e)+Fg(i,n)+Bg(i,s)}var aa=class extends wi{constructor(t=new Bt,e=new Bt,n=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Bt){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set($o(t,s.x,r.x,o.x,l.x),$o(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jl=class extends wi{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set($o(t,s.x,r.x,o.x,l.x),$o(t,s.y,r.y,o.y,l.y),$o(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},la=class extends wi{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ms=class extends wi{constructor(t=new at,e=new at){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends wi{constructor(t=new Bt,e=new Bt,n=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yo(t,s.x,r.x,o.x),Yo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends wi{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yo(t,s.x,r.x,o.x),Yo(t,s.y,r.y,o.y),Yo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ws=class extends wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(vd(l,a.x,c.x,h.x,u.x),vd(l,a.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}},Ql=Object.freeze({__proto__:null,ArcCurve:Kl,CatmullRomCurve3:Ei,CubicBezierCurve:aa,CubicBezierCurve3:Jl,EllipseCurve:uo,LineCurve:la,LineCurve3:Ms,QuadraticBezierCurve:ca,QuadraticBezierCurve3:ha,SplineCurve:ws}),tc=class extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ql[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(l);for(let c=0;c<a.length;c++){let h=a[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ql[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},wn=class extends tc{constructor(t){super(),this.type="Path",this.currentPoint=new Bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new la(this.currentPoint.clone(),new Bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ca(this.currentPoint.clone(),new Bt(t,e),new Bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let l=new aa(this.currentPoint.clone(),new Bt(t,e),new Bt(n,s),new Bt(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ws(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+l,e+a,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,l,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,l,a),this}absellipse(t,e,n,s,r,o,l,a){let c=new uo(t,e,n,s,r,o,l,a);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ee=class extends wn{constructor(t){super(t),this.uuid=Rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new wn().fromJSON(s))}return this}};function zg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=dp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=Wg(i,t,r,e)),i.length>80*e){l=i[0],a=i[1];let h=l,u=a;for(let f=e;f<s;f+=e){let p=i[f],d=i[f+1];p<l&&(l=p),d<a&&(a=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-l,u-a),c=c!==0?32767/c:0}return ua(r,o,e,l,a,c,0),o}function dp(i,t,e,n,s){let r;if(s===ex(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=bd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=bd(o/n|0,i[o],i[o+1],r);return r&&fo(r,r.next)&&(da(r),r=r.next),r}function pr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(fo(e,e.next)||xn(e.prev,e,e.next)===0)){if(da(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ua(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Zg(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?Hg(i,n,s,r):kg(i)){t.push(a.i,i.i,c.i),da(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=Gg(pr(i),t),ua(i,t,e,n,s,r,2)):o===2&&Vg(i,t,e,n,s,r):ua(pr(i),t,e,n,s,r,1);break}}}function kg(i){let t=i.prev,e=i,n=i.next;if(xn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,l=t.y,a=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(l,a,c),f=Math.max(s,r,o),p=Math.max(l,a,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&Wo(s,l,r,a,o,c,d.x,d.y)&&xn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Hg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(xn(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(l,a,c),d=Math.min(h,u,f),_=Math.max(l,a,c),m=Math.max(h,u,f),g=xu(p,d,t,e,n),b=xu(_,m,t,e,n),A=i.prevZ,y=i.nextZ;for(;A&&A.z>=g&&y&&y.z<=b;){if(A.x>=p&&A.x<=_&&A.y>=d&&A.y<=m&&A!==s&&A!==o&&Wo(l,h,a,u,c,f,A.x,A.y)&&xn(A.prev,A,A.next)>=0||(A=A.prevZ,y.x>=p&&y.x<=_&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&Wo(l,h,a,u,c,f,y.x,y.y)&&xn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;A&&A.z>=g;){if(A.x>=p&&A.x<=_&&A.y>=d&&A.y<=m&&A!==s&&A!==o&&Wo(l,h,a,u,c,f,A.x,A.y)&&xn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;y&&y.z<=b;){if(y.x>=p&&y.x<=_&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&Wo(l,h,a,u,c,f,y.x,y.y)&&xn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Gg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!fo(n,s)&&mp(n,e,e.next,s)&&fa(n,s)&&fa(s,n)&&(t.push(n.i,e.i,s.i),da(e),da(e.next),e=i=s),e=e.next}while(e!==i);return pr(e)}function Vg(i,t,e,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&Jg(o,l)){let a=gp(o,l);o=pr(o,o.next),a=pr(a,a.next),ua(o,t,e,n,s,r,0),ua(a,t,e,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function Wg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let l=t[r]*n,a=r<o-1?t[r+1]*n:i.length,c=dp(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(Kg(c))}s.sort(Xg);for(let r=0;r<s.length;r++)e=qg(s[r],e);return e}function Xg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function qg(i,t){let e=Yg(i,t);if(!e)return t;let n=gp(e,i);return pr(n,n.next),pr(e,e.next)}function Yg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(fo(i,e))return e;do{if(fo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,a=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=a&&n!==e.x&&pp(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);fa(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&$g(o,e)))&&(o=e,h=u)}e=e.next}while(e!==l);return o}function $g(i,t){return xn(i.prev,i,t.prev)<0&&xn(t.next,i,i.next)<0}function Zg(i,t,e,n){let s=i;do s.z===0&&(s.z=xu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jg(s)}function jg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,l=0;for(let c=0;c<e&&(l++,o=o.nextZ,!!o);c++);let a=e;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function xu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Kg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pp(i,t,e,n,s,r,o,l){return(s-o)*(t-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(n-l)}function Wo(i,t,e,n,s,r,o,l){return!(i===o&&t===l)&&pp(i,t,e,n,s,r,o,l)}function Jg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Qg(i,t)&&(fa(i,t)&&fa(t,i)&&tx(i,t)&&(xn(i.prev,i,t.prev)||xn(i,t.prev,t))||fo(i,t)&&xn(i.prev,i,i.next)>0&&xn(t.prev,t,t.next)>0)}function xn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function fo(i,t){return i.x===t.x&&i.y===t.y}function mp(i,t,e,n){let s=Al(xn(i,t,e)),r=Al(xn(i,t,n)),o=Al(xn(e,n,i)),l=Al(xn(e,n,t));return!!(s!==r&&o!==l||s===0&&Tl(i,e,t)||r===0&&Tl(i,n,t)||o===0&&Tl(e,i,n)||l===0&&Tl(e,t,n))}function Tl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Al(i){return i>0?1:i<0?-1:0}function Qg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&mp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function fa(i,t){return xn(i.prev,i,i.next)<0?xn(i,t,i.next)>=0&&xn(i,i.prev,t)>=0:xn(i,t,i.prev)<0||xn(i,i.next,t)<0}function tx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function gp(i,t){let e=_u(i.i,i.x,i.y),n=_u(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bd(i,t,e,n){let s=_u(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function da(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _u(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ex(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var yu=class{static triangulate(t,e,n=2){return zg(t,e,n)}},es=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Sd(t),Md(n,t);let o=t.length;e.forEach(Sd);for(let a=0;a<e.length;a++)s.push(o),o+=e[a].length,Md(n,e[a]);let l=yu.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function Sd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Md(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ze=class i extends He{constructor(t=new Ee([new Bt(.5,.5),new Bt(-.5,.5),new Bt(-.5,-.5),new Bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,a=t.length;l<a;l++){let c=t[l];o(c)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function o(l){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:nx,A,y=!1,E,w,x,S;if(g){A=g.getSpacedPoints(h),y=!0,f=!1;let V=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,V),w=new at,x=new at,S=new at}f||(m=0,p=0,d=0,_=0);let j=l.extractPoints(c),v=j.shape,T=j.holes;!es.isClockWise(v)&&(v=v.reverse());for(let V=0,B=T.length;V<B;V++){let L=T[V];es.isClockWise(L)&&(T[V]=L.reverse())}function C(V){let L=10000000000000001e-36,U=V[0];for(let K=1;K<=V.length;K++){let tt=K%V.length,et=V[tt],ft=et.x-U.x,wt=et.y-U.y,ht=ft*ft+wt*wt,Y=Math.max(Math.abs(et.x),Math.abs(et.y),Math.abs(U.x),Math.abs(U.y)),Wt=L*Y*Y;if(ht<=Wt){V.splice(tt,1),K--;continue}U=et}}C(v),T.forEach(C);let P=T.length,F=v;for(let V=0;V<P;V++){let B=T[V];v=v.concat(B)}function X(V,B,L){return B||Se("ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(B,L)}let z=v.length;function W(V,B,L){let U,K,tt,et=V.x-B.x,ft=V.y-B.y,wt=L.x-V.x,ht=L.y-V.y,Y=et*et+ft*ft,Wt=et*ht-ft*wt;if(Math.abs(Wt)>Number.EPSILON){let Vt=Math.sqrt(Y),Zt=Math.sqrt(wt*wt+ht*ht),Gt=B.x-ft/Vt,ee=B.y+et/Vt,Kt=L.x-ht/Zt,Qt=L.y+wt/Zt,R=((Kt-Gt)*ht-(Qt-ee)*wt)/(et*ht-ft*wt);U=Gt+et*R-V.x,K=ee+ft*R-V.y;let M=U*U+K*K;if(M<=2)return new Bt(U,K);tt=Math.sqrt(M/2)}else{let Vt=!1;et>Number.EPSILON?wt>Number.EPSILON&&(Vt=!0):et<-Number.EPSILON?wt<-Number.EPSILON&&(Vt=!0):Math.sign(ft)===Math.sign(ht)&&(Vt=!0),Vt?(U=-ft,K=et,tt=Math.sqrt(Y)):(U=et,K=ft,tt=Math.sqrt(Y/2))}return new Bt(U/tt,K/tt)}let I=[];for(let V=0,B=F.length,L=B-1,U=V+1;V<B;V++,L++,U++)L===B&&(L=0),U===B&&(U=0),I[V]=W(F[V],F[L],F[U]);let G=[],st,D=I.concat();for(let V=0,B=P;V<B;V++){let L=T[V];st=[];for(let U=0,K=L.length,tt=K-1,et=U+1;U<K;U++,tt++,et++)tt===K&&(tt=0),et===K&&(et=0),st[U]=W(L[U],L[tt],L[et]);G.push(st),D=D.concat(st)}let nt;if(m===0)nt=es.triangulateShape(F,T);else{let V=[],B=[];for(let L=0;L<m;L++){let U=L/m,K=p*Math.cos(U*Math.PI/2),tt=d*Math.sin(U*Math.PI/2)+_;for(let et=0,ft=F.length;et<ft;et++){let wt=X(F[et],I[et],tt);dt(wt.x,wt.y,-K),U===0&&V.push(wt)}for(let et=0,ft=P;et<ft;et++){let wt=T[et];st=G[et];let ht=[];for(let Y=0,Wt=wt.length;Y<Wt;Y++){let Vt=X(wt[Y],st[Y],tt);dt(Vt.x,Vt.y,-K),U===0&&ht.push(Vt)}U===0&&B.push(ht)}}nt=es.triangulateShape(V,B)}let H=nt.length,J=d+_;for(let V=0;V<z;V++){let B=f?X(v[V],D[V],J):v[V];y?(x.copy(E.normals[0]).multiplyScalar(B.x),w.copy(E.binormals[0]).multiplyScalar(B.y),S.copy(A[0]).add(x).add(w),dt(S.x,S.y,S.z)):dt(B.x,B.y,0)}for(let V=1;V<=h;V++)for(let B=0;B<z;B++){let L=f?X(v[B],D[B],J):v[B];y?(x.copy(E.normals[V]).multiplyScalar(L.x),w.copy(E.binormals[V]).multiplyScalar(L.y),S.copy(A[V]).add(x).add(w),dt(S.x,S.y,S.z)):dt(L.x,L.y,u/h*V)}for(let V=m-1;V>=0;V--){let B=V/m,L=p*Math.cos(B*Math.PI/2),U=d*Math.sin(B*Math.PI/2)+_;for(let K=0,tt=F.length;K<tt;K++){let et=X(F[K],I[K],U);dt(et.x,et.y,u+L)}for(let K=0,tt=T.length;K<tt;K++){let et=T[K];st=G[K];for(let ft=0,wt=et.length;ft<wt;ft++){let ht=X(et[ft],st[ft],U);y?dt(ht.x,ht.y+A[h-1].y,A[h-1].x+L):dt(ht.x,ht.y,u+L)}}}k(),it();function k(){let V=s.length/3;if(f){let B=0,L=z*B;for(let U=0;U<H;U++){let K=nt[U];xt(K[2]+L,K[1]+L,K[0]+L)}B=h+m*2,L=z*B;for(let U=0;U<H;U++){let K=nt[U];xt(K[0]+L,K[1]+L,K[2]+L)}}else{for(let B=0;B<H;B++){let L=nt[B];xt(L[2],L[1],L[0])}for(let B=0;B<H;B++){let L=nt[B];xt(L[0]+z*h,L[1]+z*h,L[2]+z*h)}}n.addGroup(V,s.length/3-V,0)}function it(){let V=s.length/3,B=0;rt(F,B),B+=F.length;for(let L=0,U=T.length;L<U;L++){let K=T[L];rt(K,B),B+=K.length}n.addGroup(V,s.length/3-V,1)}function rt(V,B){let L=V.length;for(;--L>=0;){let U=L,K=L-1;K<0&&(K=V.length-1);for(let tt=0,et=h+m*2;tt<et;tt++){let ft=z*tt,wt=z*(tt+1),ht=B+U+ft,Y=B+K+ft,Wt=B+K+wt,Vt=B+U+wt;_t(ht,Y,Wt,Vt)}}}function dt(V,B,L){a.push(V),a.push(B),a.push(L)}function xt(V,B,L){Rt(V),Rt(B),Rt(L);let U=s.length/3,K=b.generateTopUV(n,s,U-3,U-2,U-1);lt(K[0]),lt(K[1]),lt(K[2])}function _t(V,B,L,U){Rt(V),Rt(B),Rt(U),Rt(B),Rt(L),Rt(U);let K=s.length/3,tt=b.generateSideWallUV(n,s,K-6,K-3,K-2,K-1);lt(tt[0]),lt(tt[1]),lt(tt[3]),lt(tt[1]),lt(tt[2]),lt(tt[3])}function Rt(V){s.push(a[V*3+0]),s.push(a[V*3+1]),s.push(a[V*3+2])}function lt(V){r.push(V.x),r.push(V.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ix(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ql[s.type]().fromJSON(s)),new i(n,t.options)}},nx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],l=t[n*3],a=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Bt(r,o),new Bt(l,a),new Bt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],l=t[e*3+1],a=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],d=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(l-h)<Math.abs(o-c)?[new Bt(o,1-a),new Bt(c,1-u),new Bt(f,1-d),new Bt(_,1-g)]:[new Bt(l,1-a),new Bt(h,1-u),new Bt(p,1-d),new Bt(m,1-g)]}};function ix(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var mr=class i extends oa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Es=class i extends He{constructor(t=[new Bt(0,-.5),new Bt(.5,0),new Bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Oe(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],h=1/e,u=new at,f=new Bt,p=new at,d=new at,_=new at,m=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,p.x=g*1,p.y=-m,p.z=g*0,_.copy(p),p.normalize(),a.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),a.push(_.x,_.y,_.z);break;default:m=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),a.push(p.x,p.y,p.z),_.copy(d)}for(let b=0;b<=e;b++){let A=n+b*h*s,y=Math.sin(A),E=Math.cos(A);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*y,u.y=t[w].y,u.z=t[w].x*E,o.push(u.x,u.y,u.z),f.x=b/e,f.y=w/(t.length-1),l.push(f.x,f.y);let x=a[3*w+0]*y,S=a[3*w+1],j=a[3*w+0]*E;c.push(x,S,j)}}for(let b=0;b<e;b++)for(let A=0;A<t.length-1;A++){let y=A+b*t.length,E=y,w=y+t.length,x=y+t.length+1,S=y+1;r.push(E,w,S),r.push(x,S,w)}this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("uv",new me(l,2)),this.setAttribute("normal",new me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},pa=class i extends oa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ve=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,u=t/l,f=e/a,p=[],d=[],_=[],m=[];for(let g=0;g<h;g++){let b=g*f-o;for(let A=0;A<c;A++){let y=A*u-r;d.push(y,-b,0),_.push(0,0,1),m.push(A/l),m.push(1-g/a)}}for(let g=0;g<a;g++)for(let b=0;b<l;b++){let A=b+c*g,y=b+c*(g+1),E=b+1+c*(g+1),w=b+1+c*g;p.push(A,y,w),p.push(y,E,w)}this.setIndex(p),this.setAttribute("position",new me(d,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ii=class i extends He{constructor(t=new Ee([new Bt(0,.5),new Bt(-.5,-.5),new Bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],l=0,a=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(l,a,h),l+=a,a=0;this.setIndex(n),this.setAttribute("position",new me(s,3)),this.setAttribute("normal",new me(r,3)),this.setAttribute("uv",new me(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),p=f.shape,d=f.holes;es.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let b=d[m];es.isClockWise(b)===!0&&(d[m]=b.reverse())}let _=es.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let b=d[m];p=p.concat(b)}for(let m=0,g=p.length;m<g;m++){let b=p[m];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let m=0,g=_.length;m<g;m++){let b=_[m],A=b[0]+u,y=b[1]+u,E=b[2]+u;n.push(A,y,E),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return sx(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function sx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Re=class i extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new at,f=new at,p=[],d=[],_=[],m=[];for(let g=0;g<=n;g++){let b=[],A=g/n,y=o+A*l,E=t*Math.cos(y),w=Math.sqrt(t*t-E*E),x=0;g===0&&o===0?x=.5/e:g===n&&a===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let j=S/e,v=s+j*r;u.x=-w*Math.cos(v),u.y=E,u.z=w*Math.sin(v),d.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(j+x,1-A),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<e;b++){let A=h[g][b+1],y=h[g][b],E=h[g+1][b],w=h[g+1][b+1];(g!==0||o>0)&&p.push(A,y,w),(g!==n-1||a<Math.PI)&&p.push(y,E,w)}this.setIndex(p),this.setAttribute("position",new me(d,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var on=class i extends He{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],h=[],u=[],f=new at,p=new at,d=new at;for(let _=0;_<=n;_++){let m=o+_/n*l;for(let g=0;g<=s;g++){let b=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(b),p.y=(t+e*Math.cos(m))*Math.sin(b),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(b),f.y=t*Math.sin(b),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,b=(s+1)*(_-1)+m-1,A=(s+1)*(_-1)+m,y=(s+1)*_+m;a.push(g,b,y),a.push(b,A,y)}this.setIndex(a),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Jn=class i extends He{constructor(t=new ha(new at(-1,-1,0),new at(-1,1,0),new at(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new at,a=new at,c=new Bt,h=new at,u=[],f=[],p=[],d=[];_(),this.setIndex(d),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(p,2));function _(){for(let A=0;A<e;A++)m(A);m(r===!1?e:0),b(),g()}function m(A){h=t.getPointAt(A/e,h);let y=o.normals[A],E=o.binormals[A];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,S=Math.sin(x),j=-Math.cos(x);a.x=j*y.x+S*E.x,a.y=j*y.y+S*E.y,a.z=j*y.z+S*E.z,a.normalize(),f.push(a.x,a.y,a.z),l.x=h.x+n*a.x,l.y=h.y+n*a.y,l.z=h.z+n*a.z,u.push(l.x,l.y,l.z)}}function g(){for(let A=1;A<=e;A++)for(let y=1;y<=s;y++){let E=(s+1)*(A-1)+(y-1),w=(s+1)*A+(y-1),x=(s+1)*A+y,S=(s+1)*(A-1)+y;d.push(E,w,S),d.push(w,x,S)}}function b(){for(let A=0;A<=e;A++)for(let y=0;y<=s;y++)c.x=A/e,c.y=y/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ql[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function br(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(wd(s))s.isRenderTargetTexture?(Me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(wd(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qn(i){let t={};for(let e=0;e<i.length;e++){let n=br(i[e]);for(let s in n)t[s]=n[s]}return t}function wd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function rx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ef(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qe.workingColorSpace}var xp={clone:br,merge:Qn},ox=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ax=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ox,this.fragmentShader=ax,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=rx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new at().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ec=class extends di{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},le=class extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var nc=class extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ic=class extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Rl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ks=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sc=class extends ks{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:du,endingEnd:du}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case pu:r=t,l=2*e-n;break;case mu:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case pu:o=t,a=2*n-e;break;case mu:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),_=d*d,m=_*d,g=-f*m+2*f*_-f*d,b=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*d+1,A=(-1-p)*m+(1.5+p)*_+.5*d,y=p*m-p*_;for(let E=0;E!==l;++E)r[E]=g*o[h+E]+b*o[c+E]+A*o[a+E]+y*o[u+E];return r}},rc=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=o[c+f]*u+o[a+f]*h;return r}},oc=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ac=class extends ks{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(s-e),_=1-d;for(let m=0;m!==l;++m)r[m]=o[c+m]*_+o[a+m]*d;return r}let f=l*2,p=t-1;for(let d=0;d!==l;++d){let _=o[c+d],m=o[a+d],g=p*f+d*2,b=u[g],A=u[g+1],y=t*f+d*2,E=h[y],w=h[y+1],x=cx(n,e,b,E,s);r[d]=_p(x,_,A,w,m)}return r}};function _p(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function lx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function cx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=_p(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=lx(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var Ti=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xr(e,this.TimeBufferType),this.values=Xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xr(t.times,Array),values:Xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Rl(t.settings)&&(n.settings={inTangents:Xr(t.settings.inTangents,Array),outTangents:Xr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ac(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zo:e=this.InterpolantFactoryMethodDiscrete;break;case Vl:e=this.InterpolantFactoryMethodLinear;break;case Ll:e=this.InterpolantFactoryMethodSmooth;break;case fu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Me("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zo;case this.InterpolantFactoryMethodLinear:return Vl;case this.InterpolantFactoryMethodSmooth:return Ll;case this.InterpolantFactoryMethodBezier:return fu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Rl(this.settings)&&(Ed(this.settings.inTangents,t),Ed(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Rl(this.settings)&&(Td(this.settings.inTangents,t),Td(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Se("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){Se("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&j0(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){Se("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ll,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let u=l*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let _=e[u+d];if(_!==e[f+d]||_!==e[p+d]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let u=l*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ed(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Td(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=Vl;var Hs=class extends Ti{constructor(t,e,n){super(t,e,n)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Zo;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}};lc.prototype.ValueTypeName="color";var cc=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}};cc.prototype.ValueTypeName="number";var hc=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)ri.slerpFlat(r,0,o,c-l,o,c,a);return r}},ma=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends Ti{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Zo;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}};uc.prototype.ValueTypeName="vector";var Nl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ad(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ad(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ad(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var fc=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yp=new fc,po=class{constructor(t){this.manager=t!==void 0?t:yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};po.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=new WeakMap,dc=class extends po{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Nl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=qr.get(o);u===void 0&&(u=[],qr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let l=Jr("img");function a(){h(),e&&e(this);let u=qr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}qr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Nl.remove(`image:${t}`);let f=qr.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}qr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Nl.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var ga=class extends po{constructor(t){super(t)}load(t,e,n,s){let r=new jn,o=new dc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},mo=class extends Mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xa=class extends mo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},uu=new Ne,Rd=new at,Cd=new at,_a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rd),Cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){uu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(uu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Kr||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(uu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Cl=new at,Pl=new ri,Ji=new at,ya=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Cl,Pl,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,Ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Cl,Pl,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,Ji.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fs=new at,Pd=new Bt,Id=new Bt,Zn=class extends ya{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=to*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return to*2*Math.atan(Math.tan(Xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,Pd,Id),e.subVectors(Id,Pd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var vu=class extends _a{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0}},va=class extends mo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ba=class extends ya{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bu=class extends _a{constructor(){super(new ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},go=class extends mo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new bu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Yr=-90,$r=1,xo=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zn(Yr,$r,t,e);s.layers=this.layers,this.add(s);let r=new Zn(Yr,$r,t,e);r.layers=this.layers,this.add(r);let o=new Zn(Yr,$r,t,e);o.layers=this.layers,this.add(o);let l=new Zn(Yr,$r,t,e);l.layers=this.layers,this.add(l);let a=new Zn(Yr,$r,t,e);a.layers=this.layers,this.add(a);let c=new Zn(Yr,$r,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},pc=class extends Zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var nf="\\[\\]\\.:\\/",hx=new RegExp("["+nf+"]","g"),sf="[^"+nf+"]",ux="[^"+nf.replace("\\.","")+"]",fx=/((?:WC+[\/:])*)/.source.replace("WC",sf),dx=/(WCOD+)?/.source.replace("WCOD",ux),px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sf),mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sf),gx=new RegExp("^"+fx+dx+px+mx+"$"),xx=["material","materials","bones","map"],Il=["__proto__","constructor","prototype"],Su=class{constructor(t,e,n){let s=n||dn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},dn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hx,"")}static parseTrackName(t){let e=gx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Me("PropertyBinding: No target node found for track: "+this.path+".");return}if(Il.includes(n)||Il.includes(e.objectIndex)||Il.includes(s)||Il.includes(r)){Se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=Su;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T2=new Float32Array(1);var Ld=new Ne,Sa=class{constructor(t,e,n=0,s=1/0){this.ray=new vs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new no,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ld.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ld),this}intersectObject(t,e=!0,n=[]){return Mu(t,this,n,e),n.sort(Dd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Mu(t[s],this,n,e);return n.sort(Dd),n}};function Dd(i,t){return i.distance-t.distance}function Mu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)Mu(r[o],t,e,!0)}}var Vs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Oe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Oe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var wu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Ma=class extends zi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function rf(i,t,e,n){let s=_x(n);switch(e){case Wu:return i*t;case wc:return i*t/s.components*s.byteLength;case Ec:return i*t/s.components*s.byteLength;case $s:return i*t*2/s.components*s.byteLength;case Tc:return i*t*2/s.components*s.byteLength;case Xu:return i*t*3/s.components*s.byteLength;case Xi:return i*t*4/s.components*s.byteLength;case Ac:return i*t*4/s.components*s.byteLength;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:case Ic:return Math.max(i,16)*Math.max(t,8)/4;case Rc:case Pc:return Math.max(i,8)*Math.max(t,8)/2;case Lc:case Dc:case Uc:case Oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nc:case Pa:case Fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case jc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jc:case Qc:case th:return Math.ceil(i/4)*Math.ceil(t/4)*16;case eh:case nh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ia:case ih:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _x(i){switch(i){case pi:case ku:return{byteLength:1,components:1};case vo:case Hu:case Wi:return{byteLength:2,components:1};case Sc:case Mc:return{byteLength:2,components:4};case Vi:case bc:case ai:return{byteLength:4,components:1};case Gu:case Vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mx(i){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),a.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let p=0;for(let d=1;d<f.length;d++){let _=f[p],m=f[d];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++p,f[p]=m)}f.length=p+1;for(let d=0,_=f.length;d<_;d++){let m=f[d];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:r,remove:o,update:l}}var wx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ex=`#ifdef USE_ALPHAHASH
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
#endif`,Tx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ax=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Px=`#ifdef USE_AOMAP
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
#endif`,Ix=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lx=`#ifdef USE_BATCHING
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
#endif`,Dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ox=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fx=`#ifdef USE_IRIDESCENCE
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
#endif`,Bx=`#ifdef USE_BUMPMAP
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
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yx=`#define PI 3.141592653589793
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
} // validated`,$x=`vec3 transformedNormal = objectNormal;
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
#endif`,Zx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qx="gl_FragColor = linearToOutputTexel( gl_FragColor );",t_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,i_=`#ifdef USE_ENVMAP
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
#endif`,s_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h_=`#ifdef USE_GRADIENTMAP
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
}`,u_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,m_=`#ifdef USE_ANISOTROPY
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
#endif`,g_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,__=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v_=`PhysicalMaterial material;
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
#endif`,b_=`uniform sampler2D dfgLUT;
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
}`,S_=`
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
#endif`,M_=`#if defined( RE_IndirectDiffuse )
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
#endif`,w_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,T_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D_=`#if defined( USE_POINTS_UV )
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
#endif`,N_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F_=`#if defined( USE_MORPHCOLORS )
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
#endif`,B_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z_=`#ifdef USE_MORPHTARGETS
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
#endif`,k_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,q_=`#ifdef USE_NORMALMAP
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
#endif`,Y_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l1=`float getShadowMask() {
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
}`,c1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h1=`#ifdef USE_SKINNING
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
#endif`,u1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f1=`#ifdef USE_SKINNING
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
#endif`,d1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x1=`#ifdef USE_TRANSMISSION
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
#endif`,_1=`#ifdef USE_TRANSMISSION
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w1=`uniform sampler2D t2D;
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`uniform float backgroundBlurriness;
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
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`#include <common>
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
}`,P1=`#if DEPTH_PACKING == 3200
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
}`,I1=`#define DISTANCE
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
}`,L1=`#define DISTANCE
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`uniform float scale;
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
}`,O1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,B1=`uniform vec3 diffuse;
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
}`,z1=`#define LAMBERT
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
}`,k1=`#define LAMBERT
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
}`,H1=`#define MATCAP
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
}`,G1=`#define MATCAP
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
}`,V1=`#define NORMAL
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
}`,W1=`#define NORMAL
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
}`,X1=`#define PHONG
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
}`,q1=`#define PHONG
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
}`,Y1=`#define STANDARD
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
}`,$1=`#define STANDARD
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
}`,Z1=`#define TOON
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
}`,j1=`#define TOON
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
}`,K1=`uniform float size;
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
}`,J1=`uniform vec3 diffuse;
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
}`,Q1=`#include <common>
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
}`,ty=`uniform vec3 color;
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
}`,ey=`uniform float rotation;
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
}`,ny=`uniform vec3 diffuse;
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
}`,Ce={alphahash_fragment:wx,alphahash_pars_fragment:Ex,alphamap_fragment:Tx,alphamap_pars_fragment:Ax,alphatest_fragment:Rx,alphatest_pars_fragment:Cx,aomap_fragment:Px,aomap_pars_fragment:Ix,batching_pars_vertex:Lx,batching_vertex:Dx,begin_vertex:Nx,beginnormal_vertex:Ux,bsdfs:Ox,iridescence_fragment:Fx,bumpmap_pars_fragment:Bx,clipping_planes_fragment:zx,clipping_planes_pars_fragment:kx,clipping_planes_pars_vertex:Hx,clipping_planes_vertex:Gx,color_fragment:Vx,color_pars_fragment:Wx,color_pars_vertex:Xx,color_vertex:qx,common:Yx,defaultnormal_vertex:$x,displacementmap_pars_vertex:Zx,displacementmap_vertex:jx,emissivemap_fragment:Kx,emissivemap_pars_fragment:Jx,colorspace_fragment:Qx,colorspace_pars_fragment:t_,envmap_fragment:e_,envmap_common_pars_fragment:n_,envmap_pars_fragment:i_,envmap_pars_vertex:s_,envmap_physical_pars_fragment:m_,envmap_vertex:r_,fog_vertex:o_,fog_pars_vertex:a_,fog_fragment:l_,fog_pars_fragment:c_,gradientmap_pars_fragment:h_,lightmap_pars_fragment:u_,lights_lambert_fragment:f_,lights_lambert_pars_fragment:d_,lights_pars_begin:p_,lights_toon_fragment:g_,lights_toon_pars_fragment:x_,lights_phong_fragment:__,lights_phong_pars_fragment:y_,lights_physical_fragment:v_,lights_physical_pars_fragment:b_,lights_fragment_begin:S_,lights_fragment_maps:M_,lights_fragment_end:w_,lightprobes_pars_fragment:E_,logdepthbuf_fragment:T_,logdepthbuf_pars_fragment:A_,logdepthbuf_pars_vertex:R_,logdepthbuf_vertex:C_,map_fragment:P_,map_pars_fragment:I_,map_particle_fragment:L_,map_particle_pars_fragment:D_,metalnessmap_fragment:N_,metalnessmap_pars_fragment:U_,morphinstance_vertex:O_,morphcolor_vertex:F_,morphnormal_vertex:B_,morphtarget_pars_vertex:z_,morphtarget_vertex:k_,normal_fragment_begin:H_,normal_fragment_maps:G_,normal_pars_fragment:V_,normal_pars_vertex:W_,normal_vertex:X_,normalmap_pars_fragment:q_,clearcoat_normal_fragment_begin:Y_,clearcoat_normal_fragment_maps:$_,clearcoat_pars_fragment:Z_,iridescence_pars_fragment:j_,opaque_fragment:K_,packing:J_,premultiplied_alpha_fragment:Q_,project_vertex:t1,dithering_fragment:e1,dithering_pars_fragment:n1,roughnessmap_fragment:i1,roughnessmap_pars_fragment:s1,shadowmap_pars_fragment:r1,shadowmap_pars_vertex:o1,shadowmap_vertex:a1,shadowmask_pars_fragment:l1,skinbase_vertex:c1,skinning_pars_vertex:h1,skinning_vertex:u1,skinnormal_vertex:f1,specularmap_fragment:d1,specularmap_pars_fragment:p1,tonemapping_fragment:m1,tonemapping_pars_fragment:g1,transmission_fragment:x1,transmission_pars_fragment:_1,uv_pars_fragment:y1,uv_pars_vertex:v1,uv_vertex:b1,worldpos_vertex:S1,background_vert:M1,background_frag:w1,backgroundCube_vert:E1,backgroundCube_frag:T1,cube_vert:A1,cube_frag:R1,depth_vert:C1,depth_frag:P1,distance_vert:I1,distance_frag:L1,equirect_vert:D1,equirect_frag:N1,linedashed_vert:U1,linedashed_frag:O1,meshbasic_vert:F1,meshbasic_frag:B1,meshlambert_vert:z1,meshlambert_frag:k1,meshmatcap_vert:H1,meshmatcap_frag:G1,meshnormal_vert:V1,meshnormal_frag:W1,meshphong_vert:X1,meshphong_frag:q1,meshphysical_vert:Y1,meshphysical_frag:$1,meshtoon_vert:Z1,meshtoon_frag:j1,points_vert:K1,points_frag:J1,shadow_vert:Q1,shadow_frag:ty,sprite_vert:ey,sprite_frag:ny},Ua=class extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Le(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vn,blending:xr});r.uniforms.tEquirect.value=e;let o=new Ge(s,r),l=e.minFilter;return e.minFilter===yr&&(e.minFilter=yn),new xo(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},lh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xo(1,10,null),this._boxMesh=new Ge(new Le(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ts||t.mapping===Ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ch(i,t,e){return new Ua(i,{minFilter:yr,generateMipmaps:t,type:Wi,colorSpace:jo,depthBuffer:e})}function So(i,t,e){return new di({name:i,uniforms:t,vertexShader:Ce.cube_vert,fragmentShader:e,side:Vn,blending:xr,depthTest:!1,depthWrite:!1})}function vp(i){return So(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bp(i){return So(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var iy=256,Sp=256,sy=512,lf=class{constructor(t){this._cubeMapGenerator=new lh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(La(6/r),16),iy),l=Math.min(2*o,Sp),a=2/l,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ch(o,!1,!1),n.texture.minFilter=yn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ry());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ts||t.mapping===Ys?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(La(s),Sp),sy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ch(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ry(){return So("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ce={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},ls={basic:{uniforms:Qn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:Qn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:Qn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:Qn([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:Qn([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new se(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:Qn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:Qn([ce.points,ce.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:Qn([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:Qn([ce.common,ce.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:Qn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:Qn([ce.sprite,ce.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distance:{uniforms:Qn([ce.common,ce.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distance_vert,fragmentShader:Ce.distance_frag},shadow:{uniforms:Qn([ce.lights,ce.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};ls.physical={uniforms:Qn([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var oh={r:0,b:0,g:0},oy=new Ne,Gp=new Ie;Gp.set(-1,0,0,0,1,0,0,0,1);function ay(i,t,e,n,s,r){let o=new se(0),l=s===!0?0:1,a,c,h=null,u=0,f=null,p=new WeakMap,d=null;function _(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Ts||x===Ys||x===wa||x===Ea)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(E):w=t.get(w)}return w}function m(E){let w=E.background,x=p.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(E,x));let S=E.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==S){let j=w.image;if(!(j&&(w.isCubeTexture===!0?j.length===6&&j.includes(void 0)===!1:j.height>0)))return null;d===null&&(d=new lf(i)),x.renderTarget=d.fromTexture(w,S,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(E){let w=!1,x=_(E);x===null?A(o,l):x&&x.isColor&&(A(x,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(E,w){let x=_(w);x&&x.isCubeTexture?(c===void 0&&(c=new Ge(new Le(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:br(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,j,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(oy.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gp),c.material.toneMapped=qe.getTransfer(x.colorSpace)!==tn,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(a===void 0&&(a=new Ge(new Ve(2,2),new di({name:"BackgroundMaterial",uniforms:br(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=x,a.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,a.material.toneMapped=qe.getTransfer(x.colorSpace)!==tn,x.matrixAutoUpdate===!0&&x.updateMatrix(),a.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),a.layers.enableAll(),E.unshift(a,a.geometry,a.material,0,0,null))}function A(E,w){E.getRGB(oh,ef(i)),e.buffers.color.setClear(oh.r,oh.g,oh.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(E,w=1){o.set(E),l=w,A(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,A(o,l)},render:g,addToRenderList:b,dispose:y}}function ly(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(T,N,C,P,F){let X=!1,z=u(T,P,C,N);r!==z&&(r=z,c(r.object)),X=p(T,P,C,F),X&&d(T,P,C,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(T,N,C,P),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function a(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,N,C,P){let F=P.wireframe===!0,X=n[N.id];X===void 0&&(X={},n[N.id]=X);let z=T.isInstancedMesh===!0?T.id:0,W=X[z];W===void 0&&(W={},X[z]=W);let I=W[C.id];I===void 0&&(I={},W[C.id]=I);let G=I[F];return G===void 0&&(G=f(a()),I[F]=G),G}function f(T){let N=[],C=[],P=[];for(let F=0;F<e;F++)N[F]=0,C[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:C,attributeDivisors:P,object:T,attributes:{},index:null}}function p(T,N,C,P){let F=r.attributes,X=N.attributes,z=0,W=C.getAttributes();for(let I in W)if(W[I].location>=0){let st=F[I],D=X[I];if(D===void 0&&(I==="instanceMatrix"&&T.instanceMatrix&&(D=T.instanceMatrix),I==="instanceColor"&&T.instanceColor&&(D=T.instanceColor)),st===void 0||st.attribute!==D||D&&st.data!==D.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function d(T,N,C,P){let F={},X=N.attributes,z=0,W=C.getAttributes();for(let I in W)if(W[I].location>=0){let st=X[I];st===void 0&&(I==="instanceMatrix"&&T.instanceMatrix&&(st=T.instanceMatrix),I==="instanceColor"&&T.instanceColor&&(st=T.instanceColor));let D={};D.attribute=st,st&&st.data&&(D.data=st.data),F[I]=D,z++}r.attributes=F,r.attributesNum=z,r.index=P}function _(){let T=r.newAttributes;for(let N=0,C=T.length;N<C;N++)T[N]=0}function m(T){g(T,0)}function g(T,N){let C=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;C[T]=1,P[T]===0&&(i.enableVertexAttribArray(T),P[T]=1),F[T]!==N&&(i.vertexAttribDivisor(T,N),F[T]=N)}function b(){let T=r.newAttributes,N=r.enabledAttributes;for(let C=0,P=N.length;C<P;C++)N[C]!==T[C]&&(i.disableVertexAttribArray(C),N[C]=0)}function A(T,N,C,P,F,X,z){z===!0?i.vertexAttribIPointer(T,N,C,F,X):i.vertexAttribPointer(T,N,C,P,F,X)}function y(T,N,C,P){_();let F=P.attributes,X=C.getAttributes(),z=N.defaultAttributeValues;for(let W in X){let I=X[W];if(I.location>=0){let G=F[W];if(G===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(G=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(G=T.instanceColor)),G!==void 0){let st=G.normalized,D=G.itemSize,nt=t.get(G);if(nt===void 0)continue;let H=nt.buffer,J=nt.type,k=nt.bytesPerElement,it=J===i.INT||J===i.UNSIGNED_INT||G.gpuType===bc;if(G.isInterleavedBufferAttribute){let rt=G.data,dt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,xt=G.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let _t=0;_t<I.locationSize;_t++)g(I.location+_t,rt.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let _t=0;_t<I.locationSize;_t++)m(I.location+_t);i.bindBuffer(i.ARRAY_BUFFER,H);for(let _t=0;_t<I.locationSize;_t++)A(I.location+_t,D/I.locationSize,J,st,dt*k,(xt+D/I.locationSize*_t)*k,it)}else{if(G.isInstancedBufferAttribute){for(let rt=0;rt<I.locationSize;rt++)g(I.location+rt,G.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let rt=0;rt<I.locationSize;rt++)m(I.location+rt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let rt=0;rt<I.locationSize;rt++)A(I.location+rt,D/I.locationSize,J,st,D*k,D/I.locationSize*rt*k,it)}}else if(z!==void 0){let st=z[W];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(I.location,st);break;case 3:i.vertexAttrib3fv(I.location,st);break;case 4:i.vertexAttrib4fv(I.location,st);break;default:i.vertexAttrib1fv(I.location,st)}}}}b()}function E(){j();for(let T in n){let N=n[T];for(let C in N){let P=N[C];for(let F in P){let X=P[F];for(let z in X)h(X[z].object),delete X[z];delete P[F]}}delete n[T]}}function w(T){if(n[T.id]===void 0)return;let N=n[T.id];for(let C in N){let P=N[C];for(let F in P){let X=P[F];for(let z in X)h(X[z].object),delete X[z];delete P[F]}}delete n[T.id]}function x(T){for(let N in n){let C=n[N];for(let P in C){let F=C[P];if(F[T.id]===void 0)continue;let X=F[T.id];for(let z in X)h(X[z].object),delete X[z];delete F[T.id]}}}function S(T){for(let N in n){let C=n[N],P=T.isInstancedMesh===!0?T.id:0,F=C[P];if(F!==void 0){for(let X in F){let z=F[X];for(let W in z)h(z[W].object),delete z[W];delete F[X]}delete C[P],Object.keys(C).length===0&&delete n[N]}}}function j(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:j,resetDefaultState:v,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function cy(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),e.update(c,n,h))}function l(a,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function hy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Xi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let S=x===Wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==pi&&x!==ai&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(Me("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:y,maxSamples:E,samples:w}}function uy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new si,l=new Ie,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,A=b*4,y=g.clippingState||null;a.value=y,y=h(d,f,A,p);for(let E=0;E!==A;++E)y[E]=e[E];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,d){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=a.value,d!==!0||m===null){let g=p+_*4,b=f.matrixWorldInverse;l.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,y=p;A!==_;++A,y+=4)o.copy(u[A]).applyMatrix4(b,l),o.normal.toArray(m,y),m[y+3]=o.constant}a.value=m,a.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Mp=256,fy=3,dy=20,Vp=256,Wp=16,py=3,my=new at,gy=new se,hh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=my}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=a.autoClear,f=a.autoClearColor,p=a.autoClearDepth,d=a.autoClearStencil,_=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null&&(t.background=a.getClearColor(gy));let m=new xo(n,s,h);return m.position.copy(l),m.update(a,t),a.autoClear=u,a.autoClearColor=f,a.autoClearDepth=p,a.autoClearStencil=d,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mp,La(t))}_fromTexture(t,e){t.mapping===Ts||t.mapping===Ys?this._setSize(t.image.length===0?Mp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ch(t,!1,!1),n=Math.log2(t)-fy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ch(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xy(),this._integrationMaterial=_y());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wp);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-py)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(Vp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=yy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function xy(){return So("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vp}u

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
	`)}function _y(){return So("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wp}},`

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
	`)}function yy(){return So("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dy}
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
	`)}function vy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===wa||p===Ea)if(t.has(f)){let d=t.get(f).texture;return l(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let _=new Ua(d.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),l(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===wa||p===Ea,_=p===Ts||p===Ys;if(d||_){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new hh(i)),m=d?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let b=f.image;return d&&b&&b.height>0||_&&b&&a(b)?(n===null&&(n=new hh(i)),m=d?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function l(f,p){return p===wa?f.mapping=Ts:p===Ea&&(f.mapping=Ys),f}function a(f){let p=0,d=6;for(let _=0;_<d;_++)f[_]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function by(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ts("WebGLRenderer: "+n+" extension not supported."),s}}}function Sy(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function l(d){a(d.target)}function a(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",l),delete s[d.id],o.unregister(d);let _=r.get(d);_&&(t.remove(_),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(d){let _=d.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(d){let _=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let b=_!==null?_.count:m.count-1,A=m.count>=65535?oo:ro,y=new A(Math.ceil(b/3)*6,1),E=y.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,j=0;S<b;S+=3){let v=x[S+0],T=x[S+1],N=x[S+2];E[j++]=v,E[j++]=T,E[j++]=T,E[j++]=N,E[j++]=N,E[j++]=v}}else{g=m.version;for(let x=0,S=0;x<b;x+=3){let j=x+0,v=x+1,T=x+2;E[S++]=j,E[S++]=v,E[S++]=v,E[S++]=T,E[S++]=T,E[S++]=j}}y.version=g;let w=r.get(d);w&&t.remove(w),r.set(d,y)}function f(d){let _=r.get(d);if(_){let m=d.index;m!==null&&_.version<m.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in s){let _=s[d].deref();_!==void 0&&a(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function My(i,t,e){let n;function s(u){n=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function a(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let _=0;for(let m=0;m<p;m++)_+=f[m];e.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function wy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ey(i,t,e){let n=new WeakMap,s=new Ke;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let j=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",j)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,d=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],A=0;p===!0&&(A=1),d===!0&&(A=2),_===!0&&(A=3);let y=l.attributes.position.count*A,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*E*4*u),x=new Qo(w,y,E,u);x.type=ai,x.needsUpdate=!0;let S=A*4;for(let v=0;v<u;v++){let T=m[v],N=g[v],C=b[v],P=y*E*4*v;for(let F=0;F<T.count;F++){let X=F*S;p===!0&&(s.fromBufferAttribute(T,F),w[P+X+0]=s.x,w[P+X+1]=s.y,w[P+X+2]=s.z,w[P+X+3]=0),d===!0&&(s.fromBufferAttribute(N,F),w[P+X+4]=s.x,w[P+X+5]=s.y,w[P+X+6]=s.z,w[P+X+7]=0),_===!0&&(s.fromBufferAttribute(C,F),w[P+X+8]=s.x,w[P+X+9]=s.y,w[P+X+10]=s.z,w[P+X+11]=C.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Bt(y,E)},n.set(l,f),l.addEventListener("dispose",j)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let d=l.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",d),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ty(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var Ay={[Iu]:"LINEAR_TONE_MAPPING",[Lu]:"REINHARD_TONE_MAPPING",[Du]:"CINEON_TONE_MAPPING",[Nu]:"ACES_FILMIC_TONE_MAPPING",[Ou]:"AGX_TONE_MAPPING",[Fu]:"NEUTRAL_TONE_MAPPING",[Uu]:"CUSTOM_TONE_MAPPING"};function Ry(i,t,e,n,s,r){let o=new Mi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new He;h.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new me([0,2,0,0,2,0],2));let u=new ec({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ge(h,u),p=new ba(-1,1,1,-1,0,1),d=null,_=null,m=!1,g,b=null,A=[],y=!1,E=performance.now();this.setSize=function(w,x){o.setSize(w,x),l!==null&&l.setSize(w,x),a!==null&&a.setSize(w,x);for(let S=0;S<A.length;S++){let j=A[S];j.setSize&&j.setSize(w,x)}},this.setEffects=function(w){A=w,y=A.length>0&&A[0].isRenderPass===!0;let x=o.width,S=o.height;A.length>0&&l===null&&(l=new Mi(x,S,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),a=new Mi(x,S,{type:Wi,depthBuffer:!1,stencilBuffer:!1}));let j=s===!0&&A.some(v=>v.needsDepthTexture===!0);j!==(o.depthTexture!==null)&&(j===!0&&c===null&&(c=new bs(x,S),r===!0&&(c.format=os,c.type=vr)),o.dispose(),o.depthTexture=j?c:null,o.resolveDepthBuffer=j,o.storeMultisampledDepthBuffer=j);for(let v=0;v<A.length;v++){let T=A[v];T.setSize&&T.setSize(x,S),j&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===rs&&A.length===0)return!1;if(b=x,x!==null){let S=x.width,j=x.height;(o.width!==S||o.height!==j)&&this.setSize(S,j)}return y===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=rs,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),S=(x-E)/1e3;E=x;let j=o,v=l;for(let T=0;T<A.length;T++){let N=A[T];N.enabled!==!1&&(N.render(w,v,j,S),N.needsSwap!==!1&&(j=v,v=v===l?a:l))}if(d!==w.outputColorSpace||_!==w.toneMapping){d=w.outputColorSpace,_=w.toneMapping,u.defines={},qe.getTransfer(d)===tn&&(u.defines.SRGB_TRANSFER="");let T=Ay[_];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=j.texture,w.setRenderTarget(b),w.render(f,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Xp=new jn,qp=new bs(1,1),Yp=new sa(1),$p=new Qo,Zp=new ql,jp=new ia,wp=[],Ep=[],Tp=new Float32Array(16),Ap=new Float32Array(9),Rp=new Float32Array(4);function Mo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wp[s];if(r===void 0&&(r=new Float32Array(s),wp[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Dn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fh(i,t){let e=Ep[t];e===void 0&&(e=new Int32Array(t),Ep[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ln(e,t))return;i.uniform2fv(this.addr,t),Dn(e,t)}}function Iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ln(e,t))return;i.uniform3fv(this.addr,t),Dn(e,t)}}function Ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ln(e,t))return;i.uniform4fv(this.addr,t),Dn(e,t)}}function Dy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Dn(e,t)}else{if(Ln(e,n))return;Rp.set(n),i.uniformMatrix2fv(this.addr,!1,Rp),Dn(e,n)}}function Ny(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Dn(e,t)}else{if(Ln(e,n))return;Ap.set(n),i.uniformMatrix3fv(this.addr,!1,Ap),Dn(e,n)}}function Uy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Dn(e,t)}else{if(Ln(e,n))return;Tp.set(n),i.uniformMatrix4fv(this.addr,!1,Tp),Dn(e,n)}}function Oy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ln(e,t))return;i.uniform2iv(this.addr,t),Dn(e,t)}}function By(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ln(e,t))return;i.uniform3iv(this.addr,t),Dn(e,t)}}function zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ln(e,t))return;i.uniform4iv(this.addr,t),Dn(e,t)}}function ky(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ln(e,t))return;i.uniform2uiv(this.addr,t),Dn(e,t)}}function Gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ln(e,t))return;i.uniform3uiv(this.addr,t),Dn(e,t)}}function Vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ln(e,t))return;i.uniform4uiv(this.addr,t),Dn(e,t)}}function dh(i){return i.version===0&&(i.compareFunction=$u,i.needsUpdate=!0),i}function Wy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=dh(qp):r=Xp,e.setTexture2D(t||r,s)}function Xy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zp,s)}function qy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=dh(Yp):r=jp,e.setTextureCube(t||r,s)}function Yy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$p,s)}function $y(i){switch(i){case 5126:return Cy;case 35664:return Py;case 35665:return Iy;case 35666:return Ly;case 35674:return Dy;case 35675:return Ny;case 35676:return Uy;case 5124:case 35670:return Oy;case 35667:case 35671:return Fy;case 35668:case 35672:return By;case 35669:case 35673:return zy;case 5125:return ky;case 36294:return Hy;case 36295:return Gy;case 36296:return Vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Wy;case 35679:case 36299:case 36307:return Xy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return Yy}}function Zy(i,t){i.uniform1fv(this.addr,t)}function jy(i,t){let e=Mo(t,this.size,2);i.uniform2fv(this.addr,e)}function Ky(i,t){let e=Mo(t,this.size,3);i.uniform3fv(this.addr,e)}function Jy(i,t){let e=Mo(t,this.size,4);i.uniform4fv(this.addr,e)}function Qy(i,t){let e=Mo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tv(i,t){let e=Mo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ev(i,t){let e=Mo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function nv(i,t){i.uniform1iv(this.addr,t)}function iv(i,t){i.uniform2iv(this.addr,t)}function sv(i,t){i.uniform3iv(this.addr,t)}function rv(i,t){i.uniform4iv(this.addr,t)}function ov(i,t){i.uniform1uiv(this.addr,t)}function av(i,t){i.uniform2uiv(this.addr,t)}function lv(i,t){i.uniform3uiv(this.addr,t)}function cv(i,t){i.uniform4uiv(this.addr,t)}function hv(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Dn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=dh(qp):o=Xp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function uv(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Dn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zp,r[o])}function fv(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Dn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=dh(Yp):o=jp;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function dv(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Dn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$p,r[o])}function pv(i){switch(i){case 5126:return Zy;case 35664:return jy;case 35665:return Ky;case 35666:return Jy;case 35674:return Qy;case 35675:return tv;case 35676:return ev;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return ov;case 36294:return av;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return dv}}var cf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$y(e.type)}},hf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pv(e.type)}},uf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},of=/(\w+)(\])?(\[|\.)?/g;function Cp(i,t){i.seq.push(t),i.map[t.id]=t}function mv(i,t,e){let n=i.name,s=n.length;for(of.lastIndex=0;;){let r=of.exec(n),o=of.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Cp(e,c===void 0?new cf(l,i,t):new hf(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new uf(l),Cp(e,u)),e=u}}}var bo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);mv(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Pp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var gv=37297,xv=0;function _v(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var Ip=new Ie;function yv(i){qe._getMatrix(Ip,qe.workingColorSpace,i);let t=`mat3( ${Ip.elements.map(e=>e.toFixed(4))} )`;switch(qe.getTransfer(i)){case Ko:return[t,"LinearTransferOETF"];case tn:return[t,"sRGBTransferOETF"];default:return Me("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+_v(i.getShaderSource(t),l)}else return r}function vv(i,t){let e=yv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bv={[Iu]:"Linear",[Lu]:"Reinhard",[Du]:"Cineon",[Nu]:"ACESFilmic",[Ou]:"AgX",[Fu]:"Neutral",[Uu]:"Custom"};function Sv(i,t){let e=bv[t];return e===void 0?(Me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ah=new at;function Mv(){qe.getLuminanceCoefficients(ah);let i=ah.x.toFixed(4),t=ah.y.toFixed(4),e=ah.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function Ev(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Na(i){return i!==""}function Dp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Np(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Av=/^[ \t]*#include +<([\w\d./]+)>/gm;function ff(i){return i.replace(Av,Rv)}function Rv(i,t){let e=Ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ff(e)}var Cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Up(i){return i.replace(Cv,Pv)}function Pv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Op(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Iv={[gr]:"SHADOWMAP_TYPE_PCF",[_o]:"SHADOWMAP_TYPE_VSM"};function Lv(i){return Iv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dv={[Ys]:"ENVMAP_MODE_REFRACTION"};function Nv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Uv={[Pu]:"ENVMAP_BLENDING_MULTIPLY",[jd]:"ENVMAP_BLENDING_MIX",[Kd]:"ENVMAP_BLENDING_ADD"};function Ov(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Uv[i.combine]||"ENVMAP_BLENDING_NONE"}function Fv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=Lv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Nv(e),u=Ov(e),f=wv(e),p=Ev(r),d=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Na).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Na).join(`
`),m.length>0&&(m+=`
`)):(_=[Op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),m=[Op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rs?"#define TONE_MAPPING":"",e.toneMapping!==rs?Ce.tonemapping_pars_fragment:"",e.toneMapping!==rs?Sv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,vv("linearToOutputTexel",e.outputColorSpace),Mv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Na).join(`
`)),o=ff(o),o=Dp(o,e),o=Np(o,e),l=ff(l),l=Dp(l,e),l=Np(l,e),o=Up(o),l=Up(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+_+o,A=g+m+l,y=Pp(s,s.VERTEX_SHADER,b),E=Pp(s,s.FRAGMENT_SHADER,A);s.attachShader(d,y),s.attachShader(d,E),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function w(v){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(d)||"",N=s.getShaderInfoLog(y)||"",C=s.getShaderInfoLog(E)||"",P=T.trim(),F=N.trim(),X=C.trim(),z=!0,W=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,y,E);else{let I=Lp(s,y,"vertex"),G=Lp(s,E,"fragment");Se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+P+`
`+I+`
`+G)}else P!==""?Me("WebGLProgram: Program Info Log:",P):(F===""||X==="")&&(W=!1);W&&(v.diagnostics={runnable:z,programLog:P,vertexShader:{log:F,prefix:_},fragmentShader:{log:X,prefix:m}})}s.deleteShader(y),s.deleteShader(E),x=new bo(s,d),S=Tv(s,d)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let j=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return j===!1&&(j=s.getProgramParameter(d,gv)),j},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xv++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=E,this}var Bv=0,df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pf(t),e.set(t,n)),n}},pf=class{constructor(t){this.id=Bv++,this.code=t,this.usedTimes=0}};function zv(i){return i===$s||i===Pa||i===Ia}function kv(i,t,e,n,s,r){let o=new no,l=new df,a=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return a.add(x),x===0?"uv":`uv${x}`}function d(x,S,j,v,T,N){let C=v.fog,P=T.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?v.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||F,X),W=f[x.type],I=n.precision;x.precision!==null&&(I=n.getMaxPrecision(x.precision),I!==x.precision&&Me("WebGLProgram.getParameters:",x.precision,"not supported, using",I,"instead."));let G=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,st=G!==void 0?G.length:0,D=0;P.morphAttributes.position!==void 0&&(D=1),P.morphAttributes.normal!==void 0&&(D=2),P.morphAttributes.color!==void 0&&(D=3);let nt,H,J,k;if(W){let Xt=ls[W];nt=Xt.vertexShader,H=Xt.fragmentShader}else{nt=x.vertexShader,H=x.fragmentShader;let Xt=l.getVertexShaderStage(x),Ot=l.getFragmentShaderStage(x);l.update(x,Xt,Ot),J=Xt.id,k=Ot.id}let it=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),dt=T.isInstancedMesh===!0,xt=T.isBatchedMesh===!0,_t=!!x.map,Rt=!!x.matcap,lt=!!z,V=lt&&z.isPMREMTexture===!0,B=!!x.aoMap,L=!!x.lightMap,U=!!x.bumpMap&&x.wireframe===!1,K=!!x.normalMap,tt=!!x.displacementMap,et=!!x.emissiveMap,ft=!!x.metalnessMap,wt=!!x.roughnessMap,ht=x.anisotropy>0,Y=x.clearcoat>0,Wt=x.diffuseRoughness>0,Vt=x.dispersion>0,Zt=x.retroreflectivity>0,Gt=x.iridescence>0,ee=x.sheen>0,Kt=x.transmission>0,Qt=ht&&!!x.anisotropyMap,R=Y&&!!x.clearcoatMap,M=Y&&!!x.clearcoatNormalMap,ot=Y&&!!x.clearcoatRoughnessMap,vt=Wt&&!!x.diffuseRoughnessMap,ct=Gt&&!!x.iridescenceMap,Tt=Gt&&!!x.iridescenceThicknessMap,Ut=ee&&!!x.sheenColorMap,O=ee&&!!x.sheenRoughnessMap,Q=!!x.specularMap,gt=!!x.specularColorMap,Mt=!!x.specularIntensityMap,$=Kt&&!!x.transmissionMap,mt=Kt&&!!x.thicknessMap,ut=!!x.gradientMap,Ft=!!x.alphaMap,Nt=x.alphaTest>0,Ht=!!x.alphaHash,$t=!!x.extensions,zt=rs;x.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(zt=i.toneMapping);let Ct=V?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Pt={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:nt,fragmentShader:H,defines:x.defines,customVertexShaderID:J,customFragmentShaderID:k,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:I,batching:xt,batchingColor:xt&&T._colorsTexture!==null,instancing:dt,instancingColor:dt&&T.instanceColor!==null,instancingMorph:dt&&T.morphTexture!==null,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:_t,matcap:Rt,envMap:lt,envMapMode:lt&&z.mapping,envMapPMREM:V,envMapMaxLod:V?Ct.length-1:null,envMapSize:V?Ct[0].width:null,aoMap:B,lightMap:L,bumpMap:U,normalMap:K,displacementMap:tt,emissiveMap:et,normalMapObjectSpace:K&&x.normalMapType===tp,normalMapTangentSpace:K&&x.normalMapType===sh,packedNormalMap:K&&x.normalMapType===sh&&zv(x.normalMap.format),metalnessMap:ft,roughnessMap:wt,anisotropy:ht,anisotropyMap:Qt,clearcoat:Y,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:ot,diffuseRoughness:Wt,diffuseRoughnessMap:vt,dispersion:Vt,retroreflection:Zt,iridescence:Gt,iridescenceMap:ct,iridescenceThicknessMap:Tt,sheen:ee,sheenColorMap:Ut,sheenRoughnessMap:O,specularMap:Q,specularColorMap:gt,specularIntensityMap:Mt,transmission:Kt,transmissionMap:$,thicknessMap:mt,gradientMap:ut,opaque:x.transparent===!1&&x.blending===yo&&x.alphaToCoverage===!1,alphaMap:Ft,alphaTest:Nt,alphaHash:Ht,combine:x.combine,mapUv:_t&&p(x.map.channel),aoMapUv:B&&p(x.aoMap.channel),lightMapUv:L&&p(x.lightMap.channel),bumpMapUv:U&&p(x.bumpMap.channel),normalMapUv:K&&p(x.normalMap.channel),displacementMapUv:tt&&p(x.displacementMap.channel),emissiveMapUv:et&&p(x.emissiveMap.channel),metalnessMapUv:ft&&p(x.metalnessMap.channel),roughnessMapUv:wt&&p(x.roughnessMap.channel),anisotropyMapUv:Qt&&p(x.anisotropyMap.channel),clearcoatMapUv:R&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:O&&p(x.sheenRoughnessMap.channel),specularMapUv:Q&&p(x.specularMap.channel),specularColorMapUv:gt&&p(x.specularColorMap.channel),specularIntensityMapUv:Mt&&p(x.specularIntensityMap.channel),transmissionMapUv:$&&p(x.transmissionMap.channel),thicknessMapUv:mt&&p(x.thicknessMap.channel),alphaMapUv:Ft&&p(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(K||ht),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!P.attributes.uv&&(_t||Ft),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&K===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:D,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Xt=>Xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:_t&&x.map.isVideoTexture===!0&&qe.getTransfer(x.map.colorSpace)===tn,decodeVideoTextureEmissive:et&&x.emissiveMap.isVideoTexture===!0&&qe.getTransfer(x.emissiveMap.colorSpace)===tn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Te,flipSided:x.side===Vn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Pt.vertexUv1s=a.has(1),Pt.vertexUv2s=a.has(2),Pt.vertexUv3s=a.has(3),a.clear(),Pt}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let j in x.defines)S.push(j),S.push(x.defines[j]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function b(x){let S=f[x.type],j;if(S){let v=ls[S];j=xp.clone(v.uniforms)}else j=x.uniforms;return j}function A(x,S){let j=h.get(S);return j!==void 0?++j.usedTimes:(j=new Fv(i,S,x,s),c.push(j),h.set(S,j)),j}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){l.remove(x)}function w(){l.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:b,acquireProgram:A,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:w}}function Hv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Gv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Fp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,d,_,m,g){let b=i[t];return b===void 0?(b={id:f.id,object:f,geometry:p,material:d,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},i[t]=b):(b.id=f.id,b.object=f,b.geometry=p,b.material=d,b.materialVariant=o(f),b.groupOrder=_,b.renderOrder=f.renderOrder,b.z=m,b.group=g),t++,b}function a(f,p,d,_,m,g,b){b.reversedDepth===!0&&(m=-m);let A=l(f,p,d,_,m,g);d.transmission>0?n.push(A):d.transparent===!0?s.push(A):e.push(A)}function c(f,p,d,_,m,g){let b=l(f,p,d,_,m,g);d.transmission>0?n.unshift(b):d.transparent===!0?s.unshift(b):e.unshift(b)}function h(f,p){e.length>1&&e.sort(f||Gv),n.length>1&&n.sort(p||Fp),s.length>1&&s.sort(p||Fp)}function u(){for(let f=t,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function Vv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Bp,i.set(n,[o])):s>=r.length?(o=new Bp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new at,color:new se};break;case"SpotLight":e={position:new at,direction:new at,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new at,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new at,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new at,halfWidth:new at,halfHeight:new at};break}return i[t.id]=e,e}}}function Xv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var qv=0;function Yv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $v(i){let t=new Wv,e=Xv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new at,r=new Ne,o=new Ne;function l(c){let h=0,u=0,f=0,p=0,d=0,_=0,m=0,g=0,b=0,A=0,y=0,E=0,w=0,x=0,S=0,j=0;c.sort(Yv);for(let T=0,N=c.length;T<N;T++){let C=c[T],P=C.color,F=C.intensity,X=C.distance,z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===$s?z=C.shadow.map.texture:z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=P.r*F,u+=P.g*F,f+=P.b*F;else if(C.isSunLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let I=C.shadow,G=e.get(C);G.shadowIntensity=I.intensity,G.shadowBias=I.bias,G.shadowNormalBias=I.normalBias,G.shadowRadius=I.radius,G.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[d]=G,n.sunShadowMap[d]=z;let st=I.getViewportCount();for(let D=0;D<st;D++)n.sunShadowMatrix[_+D]=I.getMatrix(D),n.sunShadowCascade[_+D]=I._cascadeData[D];_+=st,d++}n.sun[p]=W,p++}else if(C.isDirectionalLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let I=C.shadow,G=e.get(C);G.shadowIntensity=I.intensity,G.shadowBias=I.bias,G.shadowNormalBias=I.normalBias,G.shadowRadius=I.radius,G.shadowMapSize=I.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=C.shadow.matrix,E++}n.directional[m]=W,m++}else if(C.isSpotLight){let W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(P).multiplyScalar(F),W.distance=X,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,n.spot[b]=W;let I=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,I.updateMatrices(C),C.castShadow&&j++),n.spotLightMatrix[b]=I.matrix,C.castShadow){let G=e.get(C);G.shadowIntensity=I.intensity,G.shadowBias=I.bias,G.shadowNormalBias=I.normalBias,G.shadowRadius=I.radius,G.shadowMapSize=I.mapSize,n.spotShadow[b]=G,n.spotShadowMap[b]=z,x++}b++}else if(C.isRectAreaLight){let W=t.get(C);W.color.copy(P).multiplyScalar(F),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),n.rectArea[A]=W,A++}else if(C.isPointLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let I=C.shadow,G=e.get(C);G.shadowIntensity=I.intensity,G.shadowBias=I.bias,G.shadowNormalBias=I.normalBias,G.shadowRadius=I.radius,G.shadowMapSize=I.mapSize,G.shadowCameraNear=I.camera.near,G.shadowCameraFar=I.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=C.shadow.matrix,w++}n.point[g]=W,g++}else if(C.isHemisphereLight){let W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(F),W.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[y]=W,y++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let v=n.hash;(v.sunLength!==p||v.directionalLength!==m||v.pointLength!==g||v.spotLength!==b||v.rectAreaLength!==A||v.hemiLength!==y||v.numSunShadows!==d||v.numDirectionalShadows!==E||v.numPointShadows!==w||v.numSpotShadows!==x||v.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=m,n.spot.length=b,n.rectArea.length=A,n.point.length=g,n.hemi.length=y,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-j,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=j,v.sunLength=p,v.directionalLength=m,v.pointLength=g,v.spotLength=b,v.rectAreaLength=A,v.hemiLength=y,v.numSunShadows=d,v.numDirectionalShadows=E,v.numPointShadows=w,v.numSpotShadows=x,v.numSpotMaps=S,n.version=qv++)}function a(c,h){let u=0,f=0,p=0,d=0,_=0,m=0,g=h.matrixWorldInverse;for(let b=0,A=c.length;b<A;b++){let y=c[b];if(y.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(y.isSpotLight){let E=n.spot[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:l,setupView:a,state:n}}function zp(i){let t=new $v(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function a(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function Zv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new zp(i),t.set(s,[l])):r>=o.length?(l=new zp(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kv=`uniform sampler2D shadow_pass;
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
}`,Jv=[new at(1,0,0),new at(-1,0,0),new at(0,1,0),new at(0,-1,0),new at(0,0,1),new at(0,0,-1)],Qv=[new at(0,-1,0),new at(0,-1,0),new at(0,0,1),new at(0,0,-1),new at(0,-1,0),new at(0,-1,0)],kp=new Ne,Da=new at,af=new at;function tb(i,t,e){let n=new Bs,s=new Bt,r=new Bt,o=new Ke,l=new nc,a=new ic,c={},h=e.maxTextureSize,u={[qs]:Vn,[Vn]:qs,[Te]:Te},f=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:jv,fragmentShader:Kv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new He;d.setAttribute("position",new fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ge(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gr;let g=this.type;this.render=function(w,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Od&&(Me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gr);let j=i.getRenderTarget(),v=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),N=i.state;N.setBlending(xr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let C=g!==this.type;C&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(F=>F.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,F=w.length;P<F;P++){let X=w[P],z=X.shadow;if(z===void 0){Me("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let W=z.getFrameExtents();s.multiply(W),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,z.mapSize.y=r.y));let I=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=I,z.map===null||C===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===_o){if(X.isPointLight){Me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Mi(s.x,s.y,{format:$s,type:Wi,minFilter:yn,magFilter:yn,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new bs(s.x,s.y,ai),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=ns,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=_n,z.map.depthTexture.magFilter=_n}else X.isPointLight?(z.map=new Ua(s.x),z.map.depthTexture=new sa(s.x,Vi)):(z.map=new Mi(s.x,s.y),z.map.depthTexture=new bs(s.x,s.y,Vi)),z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=ns,this.type===gr?(z.map.depthTexture.compareFunction=I?Yu:qu,z.map.depthTexture.minFilter=yn,z.map.depthTexture.magFilter=yn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=_n,z.map.depthTexture.magFilter=_n);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let G=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();X.isPointLight!==!0&&z.updateMatrices(X,S);let st=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let D=0;D<G;D++){let nt=z.getCamera(D);if(X.isPointLight){let H=z.camera,J=z.matrix,k=X.distance||H.far;k!==H.far&&(H.far=k,H.updateProjectionMatrix()),Da.setFromMatrixPosition(X.matrixWorld),H.position.copy(Da),af.copy(H.position),af.add(Jv[D]),H.up.copy(Qv[D]),H.lookAt(af),H.updateMatrixWorld(),J.makeTranslation(-Da.x,-Da.y,-Da.z),kp.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),z._frustum.setFromProjectionMatrix(kp,H.coordinateSystem,H.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,D),i.clear();else{D===0&&(i.setRenderTarget(z.map),i.clear());let H=z.getViewport(D);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),N.viewport(o)}n=z.getFrustum(D),y(x,S,nt,X,st,this.type)}z.isPointLightShadow!==!0&&this.type===_o&&b(z,S),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(j,v,T)};function b(w,x){let S=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Mi(s.x,s.y,{format:$s,type:Wi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,p,_,null)}function A(w,x,S,j){let v=null,T=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)v=T;else if(v=S.isPointLight===!0?a:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=v.uuid,C=x.uuid,P=c[N];P===void 0&&(P={},c[N]=P);let F=P[C];F===void 0&&(F=v.clone(),P[C]=F,x.addEventListener("dispose",E)),v=F}if(v.visible=x.visible,v.wireframe=x.wireframe,j===_o?v.side=x.shadowSide!==null?x.shadowSide:x.side:v.side=x.shadowSide!==null?x.shadowSide:u[x.side],v.alphaMap=x.alphaMap,v.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,v.map=x.map,v.clipShadows=x.clipShadows,v.clippingPlanes=x.clippingPlanes,v.clipIntersection=x.clipIntersection,v.displacementMap=x.displacementMap,v.displacementScale=x.displacementScale,v.displacementBias=x.displacementBias,v.wireframeLinewidth=x.wireframeLinewidth,v.linewidth=x.linewidth,S.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let N=i.properties.get(v);N.light=S}return v}function y(w,x,S,j,v,T){if(w.visible===!1)return;if(w.layers.test(v)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===_o)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let P=t.update(w),F=w.material;if(Array.isArray(F)){let X=P.groups;for(let z=0,W=X.length;z<W;z++){let I=X[z],G=F[I.materialIndex];if(G&&G.visible){let st=A(w,G,j,T);w.onBeforeShadow(i,w,x,S,P,st,I),i.renderBufferDirect(S,null,P,st,w,I),w.onAfterShadow(i,w,x,S,P,st,I)}}}else if(F.visible){let X=A(w,F,j,T);w.onBeforeShadow(i,w,x,S,P,X,null),i.renderBufferDirect(S,null,P,X,w,null),w.onAfterShadow(i,w,x,S,P,X,null)}}let C=w.children;for(let P=0,F=C.length;P<F;P++)y(C[P],x,S,j,v,T)}function E(w){w.target.removeEventListener("dispose",E);for(let S in c){let j=c[S],v=w.target.uuid;v in j&&(j[v].dispose(),delete j[v])}}}function eb(i,t){function e(){let $=!1,mt=new Ke,ut=null,Ft=new Ke(0,0,0,0);return{setMask:function(Nt){ut!==Nt&&!$&&(i.colorMask(Nt,Nt,Nt,Nt),ut=Nt)},setLocked:function(Nt){$=Nt},setClear:function(Nt,Ht,$t,zt,Ct){Ct===!0&&(Nt*=zt,Ht*=zt,$t*=zt),mt.set(Nt,Ht,$t,zt),Ft.equals(mt)===!1&&(i.clearColor(Nt,Ht,$t,zt),Ft.copy(mt))},reset:function(){$=!1,ut=null,Ft.set(-1,0,0,0)}}}function n(){let $=!1,mt=!1,ut=null,Ft=null,Nt=null;return{setReversed:function(Ht){if(mt!==Ht){let $t=t.get("EXT_clip_control");Ht?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),mt=Ht;let zt=Nt;Nt=null,this.setClear(zt)}},getReversed:function(){return mt},setTest:function(Ht){Ht?rt(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Ht){ut!==Ht&&!$&&(i.depthMask(Ht),ut=Ht)},setFunc:function(Ht){if(mt&&(Ht=hp[Ht]),Ft!==Ht){switch(Ht){case Ul:i.depthFunc(i.NEVER);break;case Ol:i.depthFunc(i.ALWAYS);break;case Fl:i.depthFunc(i.LESS);break;case jr:i.depthFunc(i.LEQUAL);break;case Bl:i.depthFunc(i.EQUAL);break;case zl:i.depthFunc(i.GEQUAL);break;case kl:i.depthFunc(i.GREATER);break;case Hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=Ht}},setLocked:function(Ht){$=Ht},setClear:function(Ht){Nt!==Ht&&(Nt=Ht,mt&&(Ht=1-Ht),i.clearDepth(Ht))},reset:function(){$=!1,ut=null,Ft=null,Nt=null,mt=!1}}}function s(){let $=!1,mt=null,ut=null,Ft=null,Nt=null,Ht=null,$t=null,zt=null,Ct=null;return{setTest:function(Pt){$||(Pt?rt(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(Pt){mt!==Pt&&!$&&(i.stencilMask(Pt),mt=Pt)},setFunc:function(Pt,Xt,Ot){(ut!==Pt||Ft!==Xt||Nt!==Ot)&&(i.stencilFunc(Pt,Xt,Ot),ut=Pt,Ft=Xt,Nt=Ot)},setOp:function(Pt,Xt,Ot){(Ht!==Pt||$t!==Xt||zt!==Ot)&&(i.stencilOp(Pt,Xt,Ot),Ht=Pt,$t=Xt,zt=Ot)},setLocked:function(Pt){$=Pt},setClear:function(Pt){Ct!==Pt&&(i.clearStencil(Pt),Ct=Pt)},reset:function(){$=!1,mt=null,ut=null,Ft=null,Nt=null,Ht=null,$t=null,zt=null,Ct=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],_=null,m=!1,g=null,b=null,A=null,y=null,E=null,w=null,x=null,S=new se(0,0,0),j=0,v=!1,T=null,N=null,C=null,P=null,F=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,W=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(I)[1]),z=W>=1):I.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),z=W>=2);let G=null,st={},D=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),H=new Ke().fromArray(D),J=new Ke().fromArray(nt);function k($,mt,ut,Ft){let Nt=new Uint8Array(4),Ht=i.createTexture();i.bindTexture($,Ht),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<ut;$t++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,Nt):i.texImage2D(mt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Nt);return Ht}let it={};it[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),rt(i.DEPTH_TEST),o.setFunc(jr),K(!1),tt(Eu),rt(i.CULL_FACE),L(xr);function rt($){h[$]!==!0&&(i.enable($),h[$]=!0)}function dt($){h[$]!==!1&&(i.disable($),h[$]=!1)}function xt($,mt){return $===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===mt&&f[i.READ_FRAMEBUFFER]===mt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,mt),f[i.DRAW_FRAMEBUFFER]=mt,f[i.READ_FRAMEBUFFER]=mt,!0):f[$]===mt?!1:(i.bindFramebuffer($,mt),f[$]=mt,!0)}function _t($){return $===i.FRAMEBUFFER&&($=i.DRAW_FRAMEBUFFER),f[$]||null}function Rt($,mt){let ut=d,Ft=!1;if($){ut=p.get(mt),ut===void 0&&(ut=[],p.set(mt,ut));let Nt=$.textures;if(ut.length!==Nt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Ht=0,$t=Nt.length;Ht<$t;Ht++)ut[Ht]=i.COLOR_ATTACHMENT0+Ht;ut.length=Nt.length,Ft=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(ut)}function lt($){return _!==$?(i.useProgram($),_=$,!0):!1}let V={[_r]:i.FUNC_ADD,[Fd]:i.FUNC_SUBTRACT,[Bd]:i.FUNC_REVERSE_SUBTRACT};V[zd]=i.MIN,V[kd]=i.MAX;let B={[gc]:i.ZERO,[xc]:i.ONE,[Hd]:i.SRC_COLOR,[Ru]:i.SRC_ALPHA,[Yd]:i.SRC_ALPHA_SATURATE,[Xd]:i.DST_COLOR,[Vd]:i.DST_ALPHA,[Gd]:i.ONE_MINUS_SRC_COLOR,[Cu]:i.ONE_MINUS_SRC_ALPHA,[qd]:i.ONE_MINUS_DST_COLOR,[Wd]:i.ONE_MINUS_DST_ALPHA,[$d]:i.CONSTANT_COLOR,[Zd]:i.ONE_MINUS_CONSTANT_COLOR,[_c]:i.CONSTANT_ALPHA,[yc]:i.ONE_MINUS_CONSTANT_ALPHA};function L($,mt,ut,Ft,Nt,Ht,$t,zt,Ct,Pt){if($===xr){m===!0&&(dt(i.BLEND),m=!1);return}if(m===!1&&(rt(i.BLEND),m=!0),$!==mc){if($!==g||Pt!==v){if((b!==_r||E!==_r)&&(i.blendEquation(i.FUNC_ADD),b=_r,E=_r),Pt)switch($){case yo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFunc(i.ONE,i.ONE);break;case Tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Se("WebGLState: Invalid blending: ",$);break}else switch($){case yo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tu:Se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Au:Se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Se("WebGLState: Invalid blending: ",$);break}A=null,y=null,w=null,x=null,S.set(0,0,0),j=0,g=$,v=Pt}return}Nt=Nt||mt,Ht=Ht||ut,$t=$t||Ft,(mt!==b||Nt!==E)&&(i.blendEquationSeparate(V[mt],V[Nt]),b=mt,E=Nt),(ut!==A||Ft!==y||Ht!==w||$t!==x)&&(i.blendFuncSeparate(B[ut],B[Ft],B[Ht],B[$t]),A=ut,y=Ft,w=Ht,x=$t),(zt.equals(S)===!1||Ct!==j)&&(i.blendColor(zt.r,zt.g,zt.b,Ct),S.copy(zt),j=Ct),g=$,v=!1}function U($,mt){$.side===Te?dt(i.CULL_FACE):rt(i.CULL_FACE);let ut=$.side===Vn;mt&&(ut=!ut),K(ut),$.blending===yo&&$.transparent===!1?L(xr):L($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let Ft=$.stencilWrite;l.setTest(Ft),Ft&&(l.setMask($.stencilWriteMask),l.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),l.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),ft($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function K($){T!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),T=$)}function tt($){$!==Nd?(rt(i.CULL_FACE),$!==N&&($===Eu?i.cullFace(i.BACK):$===Ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),N=$}function et($){$!==C&&(z&&i.lineWidth($),C=$)}function ft($,mt,ut){$?(rt(i.POLYGON_OFFSET_FILL),(P!==mt||F!==ut)&&(P=mt,F=ut,o.getReversed()&&(mt=-mt,ut=-ut),i.polygonOffset(mt,ut))):dt(i.POLYGON_OFFSET_FILL)}function wt($){$?rt(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function ht($){$===void 0&&($=i.TEXTURE0+X-1),G!==$&&(i.activeTexture($),G=$)}function Y($,mt,ut){ut===void 0&&(G===null?ut=i.TEXTURE0+X-1:ut=G);let Ft=st[ut];Ft===void 0&&(Ft={type:void 0,texture:void 0},st[ut]=Ft),(Ft.type!==$||Ft.texture!==mt)&&(G!==ut&&(i.activeTexture(ut),G=ut),i.bindTexture($,mt||it[$]),Ft.type=$,Ft.texture=mt)}function Wt(){let $=st[G];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function Vt(){try{i.compressedTexImage2D(...arguments)}catch($){Se("WebGLState:",$)}}function Zt(){try{i.compressedTexImage3D(...arguments)}catch($){Se("WebGLState:",$)}}function Gt(){try{i.texSubImage2D(...arguments)}catch($){Se("WebGLState:",$)}}function ee(){try{i.texSubImage3D(...arguments)}catch($){Se("WebGLState:",$)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch($){Se("WebGLState:",$)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch($){Se("WebGLState:",$)}}function R(){try{i.texStorage2D(...arguments)}catch($){Se("WebGLState:",$)}}function M(){try{i.texStorage3D(...arguments)}catch($){Se("WebGLState:",$)}}function ot(){try{i.texImage2D(...arguments)}catch($){Se("WebGLState:",$)}}function vt(){try{i.texImage3D(...arguments)}catch($){Se("WebGLState:",$)}}function ct($){return u[$]!==void 0?u[$]:i.getParameter($)}function Tt($,mt){u[$]!==mt&&(i.pixelStorei($,mt),u[$]=mt)}function Ut($){H.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),H.copy($))}function O($){J.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),J.copy($))}function Q($,mt){let ut=c.get(mt);ut===void 0&&(ut=new WeakMap,c.set(mt,ut));let Ft=ut.get($);Ft===void 0&&(Ft=i.getUniformBlockIndex(mt,$.name),i.uniformBlockBinding(mt,Ft,Ft),ut.set($,Ft))}function gt($,mt,ut){let Nt=c.get(mt).get($);a[Nt]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,Nt,ut),a[Nt]=ut)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},G=null,st={},f={},a={},p=new WeakMap,d=[],_=null,m=!1,g=null,b=null,A=null,y=null,E=null,w=null,x=null,S=new se(0,0,0),j=0,v=!1,T=null,N=null,C=null,P=null,F=null,H.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:rt,disable:dt,bindFramebuffer:xt,getBoundFramebuffer:_t,drawBuffers:Rt,useProgram:lt,setBlending:L,setMaterial:U,setFlipSided:K,setCullFace:tt,setLineWidth:et,setPolygonOffset:ft,setScissorTest:wt,activeTexture:ht,bindTexture:Y,unbindTexture:Wt,compressedTexImage2D:Vt,compressedTexImage3D:Zt,texImage2D:ot,texImage3D:vt,pixelStorei:Tt,getParameter:ct,updateUBOMapping:Q,uniformBlockBinding:gt,texStorage2D:R,texStorage3D:M,texSubImage2D:Gt,texSubImage3D:ee,compressedTexSubImage2D:Kt,compressedTexSubImage3D:Qt,scissor:Ut,viewport:O,reset:Mt}}function nb(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,_=new FinalizationRegistry(R=>d.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return m?new OffscreenCanvas(R,M):Jr("canvas")}function b(R,M,ot){let vt=1,ct=Qt(R);if((ct.width>ot||ct.height>ot)&&(vt=ot/Math.max(ct.width,ct.height)),vt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Tt=Math.floor(vt*ct.width),Ut=Math.floor(vt*ct.height);f===void 0&&(f=g(Tt,Ut));let O=M?g(Tt,Ut):f;return O.width=Tt,O.height=Ut,O.getContext("2d").drawImage(R,0,0,Tt,Ut),Me("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+Tt+"x"+Ut+")."),O}else return"data"in R&&Me("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),R;return R}function A(R){return R.type===ai&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,M,ot,vt,ct,Tt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ut;vt&&(Ut=t.get("EXT_texture_norm16"),Ut||Me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=M;if(M===i.RED&&(ot===i.FLOAT&&(O=i.R32F),ot===i.HALF_FLOAT&&(O=i.R16F),ot===i.UNSIGNED_BYTE&&(O=i.R8),ot===i.UNSIGNED_SHORT&&Ut&&(O=Ut.R16_EXT),ot===i.SHORT&&Ut&&(O=Ut.R16_SNORM_EXT)),M===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(O=i.R8UI),ot===i.UNSIGNED_SHORT&&(O=i.R16UI),ot===i.UNSIGNED_INT&&(O=i.R32UI),ot===i.BYTE&&(O=i.R8I),ot===i.SHORT&&(O=i.R16I),ot===i.INT&&(O=i.R32I)),M===i.RG&&(ot===i.FLOAT&&(O=i.RG32F),ot===i.HALF_FLOAT&&(O=i.RG16F),ot===i.UNSIGNED_BYTE&&(O=i.RG8),ot===i.UNSIGNED_SHORT&&Ut&&(O=Ut.RG16_EXT),ot===i.SHORT&&Ut&&(O=Ut.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(O=i.RG8UI),ot===i.UNSIGNED_SHORT&&(O=i.RG16UI),ot===i.UNSIGNED_INT&&(O=i.RG32UI),ot===i.BYTE&&(O=i.RG8I),ot===i.SHORT&&(O=i.RG16I),ot===i.INT&&(O=i.RG32I)),M===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(O=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(O=i.RGB16UI),ot===i.UNSIGNED_INT&&(O=i.RGB32UI),ot===i.BYTE&&(O=i.RGB8I),ot===i.SHORT&&(O=i.RGB16I),ot===i.INT&&(O=i.RGB32I)),M===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(O=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(O=i.RGBA16UI),ot===i.UNSIGNED_INT&&(O=i.RGBA32UI),ot===i.BYTE&&(O=i.RGBA8I),ot===i.SHORT&&(O=i.RGBA16I),ot===i.INT&&(O=i.RGBA32I)),M===i.RGB&&(ot===i.UNSIGNED_SHORT&&Ut&&(O=Ut.RGB16_EXT),ot===i.SHORT&&Ut&&(O=Ut.RGB16_SNORM_EXT),ot===i.UNSIGNED_INT_5_9_9_9_REV&&(O=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(O=i.R11F_G11F_B10F)),M===i.RGBA){let Q=Tt?Ko:qe.getTransfer(ct);ot===i.FLOAT&&(O=i.RGBA32F),ot===i.HALF_FLOAT&&(O=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(O=Q===tn?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT&&Ut&&(O=Ut.RGBA16_EXT),ot===i.SHORT&&Ut&&(O=Ut.RGBA16_SNORM_EXT),ot===i.UNSIGNED_SHORT_4_4_4_4&&(O=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(O=i.RGB5_A1)}return(O===i.R16F||O===i.R32F||O===i.RG16F||O===i.RG32F||O===i.RGBA16F||O===i.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function x(R,M){let ot;return R?M===null||M===Vi||M===vr?ot=i.DEPTH24_STENCIL8:M===ai?ot=i.DEPTH32F_STENCIL8:M===vo&&(ot=i.DEPTH24_STENCIL8,Me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Vi||M===vr?ot=i.DEPTH_COMPONENT24:M===ai?ot=i.DEPTH_COMPONENT32F:M===vo&&(ot=i.DEPTH_COMPONENT16),ot}function S(R,M){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==_n&&R.minFilter!==yn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function j(R){let M=new WeakRef(R);n.get(R).__ref=M,d.add(M),_.register(R,M,M)}function v(R){let M=n.get(R).__ref;M!==void 0&&(d.delete(M),_.unregister(M))}function T(R){C(R.target)}function N(R){P(R.target)}function C(R){R.removeEventListener("dispose",T),v(R),X(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function P(R){R.removeEventListener("dispose",N),v(R),W(R)}function F(){for(let R of d){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):C(M))}d.clear(),u.clear()}function X(R){let M=n.get(R);if(M.__webglInit===void 0)return;let ot=R.source,vt=p.get(ot);if(vt){let ct=vt[M.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&z(R),Object.keys(vt).length===0&&p.delete(ot)}n.remove(R)}function z(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let ot=R.source,vt=p.get(ot);delete vt[M.__cacheKey],o.memory.textures--}function W(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let ot=R.depthTexture;if(ot&&ot.renderTarget===R&&C(ot),R.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(M.__webglFramebuffer[ct]))for(let Tt=0;Tt<M.__webglFramebuffer[ct].length;Tt++)i.deleteFramebuffer(M.__webglFramebuffer[ct][Tt]);else i.deleteFramebuffer(M.__webglFramebuffer[ct]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ct])}else{if(Array.isArray(M.__webglFramebuffer))for(let ct=0;ct<M.__webglFramebuffer.length;ct++)i.deleteFramebuffer(M.__webglFramebuffer[ct]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ct=0;ct<M.__webglColorRenderbuffer.length;ct++)M.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ct]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let vt=R.textures;for(let ct=0,Tt=vt.length;ct<Tt;ct++){let Ut=n.get(vt[ct]);Ut.__webglTexture&&(i.deleteTexture(Ut.__webglTexture),o.memory.textures--),n.remove(vt[ct])}n.remove(R)}let I=0;function G(){I=0}function st(){return I}function D(R){I=R}function nt(){let R=I;return R>=s.maxTextures&&Me("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function H(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function J(R,M){let ot=n.get(R);if(R.isVideoTexture&&ee(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&ot.__version!==R.version){let vt=R.image;if(vt===null)Me("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)Me("WebGLRenderer: Texture marked for update but image is incomplete");else{L(ot,R,M);return}}else R.isExternalTexture&&(ot.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+M)}function k(R,M){let ot=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ot.__version!==R.version){L(ot,R,M);return}else R.isExternalTexture&&(ot.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+M)}function it(R,M){let ot=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ot.__version!==R.version){L(ot,R,M);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+M)}function rt(R,M){let ot=n.get(R);if(R.version>0&&ot.__version!==R.version){U(ot,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+M)}let dt={[Sn]:i.REPEAT,[Qi]:i.CLAMP_TO_EDGE,[Gl]:i.MIRRORED_REPEAT},xt={[_n]:i.NEAREST,[vc]:i.NEAREST_MIPMAP_NEAREST,[zu]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Jd]:i.LINEAR_MIPMAP_NEAREST,[yr]:i.LINEAR_MIPMAP_LINEAR},_t={[np]:i.NEVER,[$u]:i.ALWAYS,[ip]:i.LESS,[qu]:i.LEQUAL,[sp]:i.EQUAL,[Yu]:i.GEQUAL,[rp]:i.GREATER,[op]:i.NOTEQUAL};function Rt(R,M){let ot=M.magFilter,vt=M.minFilter;if(M.type===ai&&M.format!==ns&&M.format!==os&&t.has("OES_texture_float_linear")===!1&&((ot!==_n||vt!==_n&&vt!==vc)&&ts("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ot=_n,vt=vt!==_n&&vt!==yn&&M.mipmaps.length>0?vc:_n),i.texParameteri(R,i.TEXTURE_WRAP_S,dt[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,dt[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,dt[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,xt[ot]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,xt[vt]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,_t[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===_n||M.minFilter!==zu&&M.minFilter!==yr||M.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function lt(R,M){let ot=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",T),j(M));let vt=M.source,ct=p.get(vt);ct===void 0&&(ct={},p.set(vt,ct));let Tt=H(M);if(Tt!==R.__cacheKey){ct[Tt]===void 0&&(ct[Tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ot=!0),ct[Tt].usedTimes++;let Ut=ct[R.__cacheKey];Ut!==void 0&&(ct[R.__cacheKey].usedTimes--,Ut.usedTimes===0&&z(M)),R.__cacheKey=Tt,R.__webglTexture=ct[Tt].texture}return ot}function V(R,M,ot){return Math.floor(Math.floor(R/ot)/M)}function B(R,M,ot,vt){let Tt=R.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,ot,vt,M.data);else{Tt.sort((Mt,$)=>Mt.start-$.start);let Ut=0;for(let Mt=1;Mt<Tt.length;Mt++){let $=Tt[Ut],mt=Tt[Mt],ut=$.start+$.count,Ft=V(mt.start,M.width,4),Nt=V($.start,M.width,4);mt.start<=ut+1&&Ft===Nt&&V(mt.start+mt.count-1,M.width,4)===Ft?$.count=Math.max($.count,mt.start+mt.count-$.start):(++Ut,Tt[Ut]=mt)}Tt.length=Ut+1;let O=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Mt=0,$=Tt.length;Mt<$;Mt++){let mt=Tt[Mt],ut=Math.floor(mt.start/4),Ft=Math.ceil(mt.count/4),Nt=ut%M.width,Ht=Math.floor(ut/M.width),$t=Ft,zt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(i.TEXTURE_2D,0,Nt,Ht,$t,zt,ot,vt,M.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,O),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function L(R,M,ot){let vt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(vt=i.TEXTURE_3D);let ct=lt(R,M),Tt=M.source;e.bindTexture(vt,R.__webglTexture,i.TEXTURE0+ot);let Ut=n.get(Tt);if(Tt.version!==Ut.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+ot),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let zt=qe.getPrimaries(qe.workingColorSpace),Ct=M.colorSpace===As?null:qe.getPrimaries(M.colorSpace),Pt=M.colorSpace===As||zt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=b(M.image,!1,s.maxTextureSize);Q=Kt(M,Q);let gt=r.convert(M.format,M.colorSpace),Mt=r.convert(M.type),$=w(M.internalFormat,gt,Mt,M.normalized,M.colorSpace,M.isVideoTexture);Rt(vt,M);let mt,ut=M.mipmaps,Ft=M.isVideoTexture!==!0,Nt=Ut.__version===void 0||ct===!0,Ht=Tt.dataReady,$t=S(M,Q);if(M.isDepthTexture)$=x(M.format===os,M.type),Nt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,$,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,$,Q.width,Q.height,0,gt,Mt,null));else if(M.isDataTexture)if(ut.length>0){Ft&&Nt&&e.texStorage2D(i.TEXTURE_2D,$t,$,ut[0].width,ut[0].height);for(let zt=0,Ct=ut.length;zt<Ct;zt++)mt=ut[zt],Ft?Ht&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,mt.width,mt.height,gt,Mt,mt.data):e.texImage2D(i.TEXTURE_2D,zt,$,mt.width,mt.height,0,gt,Mt,mt.data);M.generateMipmaps=!1}else Ft?(Nt&&e.texStorage2D(i.TEXTURE_2D,$t,$,Q.width,Q.height),Ht&&B(M,Q,gt,Mt)):e.texImage2D(i.TEXTURE_2D,0,$,Q.width,Q.height,0,gt,Mt,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ft&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,$,ut[0].width,ut[0].height,Q.depth);for(let zt=0,Ct=ut.length;zt<Ct;zt++)if(mt=ut[zt],M.format!==Xi)if(gt!==null)if(Ft){if(Ht)if(M.layerUpdates.size>0){let Pt=rf(mt.width,mt.height,M.format,M.type);for(let Xt of M.layerUpdates){let Ot=mt.data.subarray(Xt*Pt/mt.data.BYTES_PER_ELEMENT,(Xt+1)*Pt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,Xt,mt.width,mt.height,1,gt,Ot)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,0,mt.width,mt.height,Q.depth,gt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,zt,$,mt.width,mt.height,Q.depth,0,mt.data,0,0);else Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?Ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,0,mt.width,mt.height,Q.depth,gt,Mt,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,zt,$,mt.width,mt.height,Q.depth,0,gt,Mt,mt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Ft&&Nt&&e.texStorage2D(i.TEXTURE_2D,$t,$,ut[0].width,ut[0].height);for(let zt=0,Ct=ut.length;zt<Ct;zt++)mt=ut[zt],M.format!==Xi?gt!==null?Ft?Ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,zt,0,0,mt.width,mt.height,gt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,zt,$,mt.width,mt.height,0,mt.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?Ht&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,mt.width,mt.height,gt,Mt,mt.data):e.texImage2D(i.TEXTURE_2D,zt,$,mt.width,mt.height,0,gt,Mt,mt.data)}else if(M.isDataArrayTexture)if(Ft){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,$,Q.width,Q.height,Q.depth),Ht)if(M.layerUpdates.size>0){let zt=rf(Q.width,Q.height,M.format,M.type);for(let Ct of M.layerUpdates){let Pt=Q.data.subarray(Ct*zt/Q.data.BYTES_PER_ELEMENT,(Ct+1)*zt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ct,Q.width,Q.height,1,gt,Mt,Pt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,gt,Mt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$,Q.width,Q.height,Q.depth,0,gt,Mt,Q.data);else if(M.isData3DTexture)Ft?(Nt&&e.texStorage3D(i.TEXTURE_3D,$t,$,Q.width,Q.height,Q.depth),Ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,gt,Mt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,$,Q.width,Q.height,Q.depth,0,gt,Mt,Q.data);else if(M.isFramebufferTexture){if(Nt)if(Ft)e.texStorage2D(i.TEXTURE_2D,$t,$,Q.width,Q.height);else{let zt=Q.width,Ct=Q.height;for(let Pt=0;Pt<$t;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,$,zt,Ct,0,gt,Mt,null),zt>>=1,Ct>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let zt=i.canvas;if(zt.getAttribute("content")!=="drawable"&&zt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==zt){zt.appendChild(Q),u.add(M),zt.onpaint=Ot=>{let oe=Ot.changedElements;for(let te of u)oe.includes(te.image)&&(te.needsUpdate=!0)},zt.requestPaint();return}let Ct;try{Ct=zt.getElementImageDefaultSize(Q)}catch(Ot){if(Ot.name!=="InvalidStateError")throw Ot;zt.requestPaint();return}let Pt=Math.ceil(Ct.width),Xt=Math.ceil(Ct.height);if(Pt===0||Xt===0)return;(Nt||R.__width!==Pt||R.__height!==Xt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pt,Xt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Pt,R.__height=Xt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Pt,height:Xt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(Ft&&Nt){let zt=Qt(ut[0]);e.texStorage2D(i.TEXTURE_2D,$t,$,zt.width,zt.height)}for(let zt=0,Ct=ut.length;zt<Ct;zt++)mt=ut[zt],Ft?Ht&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,gt,Mt,mt):e.texImage2D(i.TEXTURE_2D,zt,$,gt,Mt,mt);M.generateMipmaps=!1}else if(Ft){if(Nt){let zt=Qt(Q);e.texStorage2D(i.TEXTURE_2D,$t,$,zt.width,zt.height)}Ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Mt,Q)}else e.texImage2D(i.TEXTURE_2D,0,$,gt,Mt,Q);A(M)&&M.mipmapsAutoUpdate===!0&&y(vt),Ut.__version=Tt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function U(R,M,ot){if(M.image.length!==6)return;let vt=lt(R,M),ct=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+ot);let Tt=n.get(ct);if(ct.version!==Tt.__version||vt===!0){e.activeTexture(i.TEXTURE0+ot);let Ut=qe.getPrimaries(qe.workingColorSpace),O=M.colorSpace===As?null:qe.getPrimaries(M.colorSpace),Q=M.colorSpace===As||Ut===O?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let gt=M.isCompressedTexture||M.image[0].isCompressedTexture,Mt=M.image[0]&&M.image[0].isDataTexture,$=[];for(let Xt=0;Xt<6;Xt++)!gt&&!Mt?$[Xt]=b(M.image[Xt],!0,s.maxCubemapSize):$[Xt]=Mt?M.image[Xt].image:M.image[Xt],$[Xt]=Kt(M,$[Xt]);let mt=$[0],ut=r.convert(M.format,M.colorSpace),Ft=r.convert(M.type),Nt=w(M.internalFormat,ut,Ft,M.normalized,M.colorSpace),Ht=M.isVideoTexture!==!0,$t=Tt.__version===void 0||vt===!0,zt=ct.dataReady,Ct=S(M,mt);Rt(i.TEXTURE_CUBE_MAP,M);let Pt;if(M.isDepthTexture){if(Nt=x(M.format===os,M.type),$t)if(Ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Nt,mt.width,mt.height);else for(let Xt=0;Xt<6;Xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Nt,mt.width,mt.height,0,ut,Ft,null)}else if(gt){Ht&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Nt,mt.width,mt.height);for(let Xt=0;Xt<6;Xt++){Pt=$[Xt].mipmaps;for(let Ot=0;Ot<Pt.length;Ot++){let oe=Pt[Ot];M.format!==Xi?ut!==null?Ht?zt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ot,0,0,oe.width,oe.height,ut,oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ot,Nt,oe.width,oe.height,0,oe.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ot,0,0,oe.width,oe.height,ut,Ft,oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ot,Nt,oe.width,oe.height,0,ut,Ft,oe.data)}}}else{if(Pt=M.mipmaps,Ht&&$t){Pt.length>0&&Ct++;let Xt=Qt($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Nt,Xt.width,Xt.height)}for(let Xt=0;Xt<6;Xt++)if(Mt){Ht?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,$[Xt].width,$[Xt].height,ut,Ft,$[Xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Nt,$[Xt].width,$[Xt].height,0,ut,Ft,$[Xt].data);for(let Ot=0;Ot<Pt.length;Ot++){let te=Pt[Ot].image[Xt].image;Ht?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ot+1,0,0,te.width,te.height,ut,Ft,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ot+1,Nt,te.width,te.height,0,ut,Ft,te.data)}}else{Ht?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,ut,Ft,$[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Nt,ut,Ft,$[Xt]);for(let Ot=0;Ot<Pt.length;Ot++){let oe=Pt[Ot];Ht?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ot+1,0,0,ut,Ft,oe.image[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ot+1,Nt,ut,Ft,oe.image[Xt])}}}A(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Tt.__version=ct.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function K(R,M,ot,vt,ct,Tt){let Ut=r.convert(ot.format,ot.colorSpace),O=r.convert(ot.type),Q=w(ot.internalFormat,Ut,O,ot.normalized,ot.colorSpace),gt=n.get(M),Mt=n.get(ot);if(Mt.__renderTarget=M,!gt.__hasExternalTextures){let $=Math.max(1,M.width>>Tt),mt=Math.max(1,M.height>>Tt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,Tt,Q,$,mt,M.depth,0,Ut,O,null):e.texImage2D(ct,Tt,Q,$,mt,0,Ut,O,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Gt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,ct,Mt.__webglTexture,0,Zt(M)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,ct,Mt.__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(R,M,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let vt=M.depthTexture,ct=vt&&vt.isDepthTexture?vt.type:null,Tt=x(M.stencilBuffer,ct),Ut=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Gt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt(M),Tt,M.width,M.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt(M),Tt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,R)}else{let vt=M.textures;for(let ct=0;ct<vt.length;ct++){let Tt=vt[ct],Ut=r.convert(Tt.format,Tt.colorSpace),O=r.convert(Tt.type),Q=w(Tt.internalFormat,Ut,O,Tt.normalized,Tt.colorSpace);Gt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt(M),Q,M.width,M.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt(M),Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(R,M,ot){let vt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(M.depthTexture);ct.__renderTarget=M;let Tt=vt?M.depthTexture.image[0]:M.depthTexture.image;(!ct.__webglTexture||Tt.width!==M.width||Tt.height!==M.height)&&(Tt.width=M.width,Tt.height=M.height,M.depthTexture.needsUpdate=!0),vt?rt(M.depthTexture,0):J(M.depthTexture,0);let Ut=ct.__webglTexture,O=Zt(M),Q=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ot:i.TEXTURE_2D,gt=M.depthTexture.format===os?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ns)Gt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,Q,Ut,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,gt,Q,Ut,0);else if(M.depthTexture.format===os)Gt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,Q,Ut,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,gt,Q,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(R){let M=n.get(R),ot=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let vt=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),vt){let ct=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,vt.removeEventListener("dispose",ct)};vt.addEventListener("dispose",ct),M.__depthDisposeCallback=ct}M.__boundDepthTexture=vt}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(ot)for(let vt=0;vt<6;vt++)et(M.__webglFramebuffer[vt],R,vt);else R.texture.mipmaps.length>0?et(M.__webglFramebuffer[0],R,0):et(M.__webglFramebuffer,R,0);else if(ot){M.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[vt]),M.__webglDepthbuffer[vt]===void 0)M.__webglDepthbuffer[vt]=i.createRenderbuffer(),tt(M.__webglDepthbuffer[vt],R,!1);else{let ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=M.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,Tt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),tt(M.__webglDepthbuffer,R,!1);else{let ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,Tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(R,M,ot){let vt=n.get(R);M!==void 0&&K(vt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&ft(R)}function ht(R){let M=R.texture,ot=n.get(R),vt=n.get(M);R.addEventListener("dispose",N),j(R);let ct=R.textures,Tt=R.isWebGLCubeRenderTarget===!0,Ut=ct.length>1;if(Ut||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=M.version,o.memory.textures++),Tt){ot.__webglFramebuffer=[];for(let O=0;O<6;O++)if(M.mipmaps.length>0){ot.__webglFramebuffer[O]=[];for(let Q=0;Q<M.mipmaps.length;Q++)ot.__webglFramebuffer[O][Q]=i.createFramebuffer()}else ot.__webglFramebuffer[O]=i.createFramebuffer()}else{if(M.mipmaps.length>0){ot.__webglFramebuffer=[];for(let O=0;O<M.mipmaps.length;O++)ot.__webglFramebuffer[O]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let O=0,Q=ct.length;O<Q;O++){let gt=n.get(ct[O]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Gt(R)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let O=0;O<ct.length;O++){let Q=ct[O];ot.__webglColorRenderbuffer[O]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[O]);let gt=r.convert(Q.format,Q.colorSpace),Mt=r.convert(Q.type),$=w(Q.internalFormat,gt,Mt,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),mt=Zt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,$,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,ot.__webglColorRenderbuffer[O])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(ot.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,M);for(let O=0;O<6;O++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)K(ot.__webglFramebuffer[O][Q],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,Q);else K(ot.__webglFramebuffer[O],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);A(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let O=0,Q=ct.length;O<Q;O++){let gt=ct[O],Mt=n.get(gt),$=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,Mt.__webglTexture),Rt($,gt),K(ot.__webglFramebuffer,R,gt,i.COLOR_ATTACHMENT0+O,$,0),A(gt)&&y($)}e.unbindTexture()}else{let O=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(O=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,vt.__webglTexture),Rt(O,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)K(ot.__webglFramebuffer[Q],R,M,i.COLOR_ATTACHMENT0,O,Q);else K(ot.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,O,0);A(M)?y(O):M.mipmaps.length>0&&i.texParameteri(O,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ft(R)}function Y(R){let M=R.textures;for(let ot=0,vt=M.length;ot<vt;ot++){let ct=M[ot];if(A(ct)&&ct.mipmapsAutoUpdate===!0){let Tt=E(R),Ut=n.get(ct).__webglTexture;e.bindTexture(Tt,Ut),y(Tt),e.unbindTexture()}}}let Wt=[];function Vt(R){if(R.samples>0){if(Gt(R)===!1){let M=R.textures,ot=R.width,vt=R.height,ct=i.COLOR_BUFFER_BIT,Tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(R),O=M.length>1;if(O)for(let gt=0;gt<M.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let gt=0;gt<M.length;gt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),O){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[gt]);let Mt=n.get(M[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,ot,vt,0,0,ot,vt,ct,i.NEAREST),a===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+gt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Wt.push(Tt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),O)for(let gt=0;gt<M.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[gt]);let Mt=n.get(M[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&a){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Zt(R){return Math.min(s.maxSamples,R.samples)}function Gt(R){let M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ee(R){let M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Kt(R,M){let ot=R.colorSpace,vt=R.format,ct=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||ot!==jo&&ot!==As&&(qe.getTransfer(ot)===tn?(vt!==Xi||ct!==pi)&&Me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Se("WebGLTextures: Unsupported texture color space:",ot)),M}function Qt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=G,this.getTextureUnits=st,this.setTextureUnits=D,this.setTexture2D=J,this.setTexture2DArray=k,this.setTexture3D=it,this.setTextureCube=rt,this.rebindTextures=wt,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=K,this.useMultisampledRTT=Gt,this.dispose=F}function ib(i,t){function e(n,s=As){let r,o=qe.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===Sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ku)return i.BYTE;if(n===Hu)return i.SHORT;if(n===vo)return i.UNSIGNED_SHORT;if(n===bc)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Wi)return i.HALF_FLOAT;if(n===Wu)return i.ALPHA;if(n===Xu)return i.RGB;if(n===Xi)return i.RGBA;if(n===ns)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===wc)return i.RED;if(n===Ec)return i.RED_INTEGER;if(n===$s)return i.RG;if(n===Tc)return i.RG_INTEGER;if(n===Ac)return i.RGBA_INTEGER;if(n===Ta||n===Aa||n===Ra||n===Ca)if(o===tn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Cc||n===Pc||n===Ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lc||n===Dc||n===Nc||n===Uc||n===Oc||n===Pa||n===Fc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lc||n===Dc)return o===tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Uc)return r.COMPRESSED_R11_EAC;if(n===Oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pa)return r.COMPRESSED_RG11_EAC;if(n===Fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bc||n===zc||n===kc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===$c||n===Zc||n===jc||n===Kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$c)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jc||n===Qc||n===th)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jc)return o===tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eh||n===nh||n===Ia||n===ih)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===eh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var sb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rb=`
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

}`,mf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new di({vertexShader:sb,fragmentShader:rb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new Ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gf=class extends zi{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,f=null,p=null,d=null,_=typeof XRWebGLBinding<"u",m=new mf,g={},b=e.getContextAttributes(),A=null,y=null,E=[],w=[],x=new Bt,S=null,j=null,v=new Zn;v.viewport=new Ke;let T=new Zn;T.viewport=new Ke;let N=[v,T],C=new pc,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let J=E[H];return J===void 0&&(J=new io,E[H]=J),J.getTargetRaySpace()},this.getControllerGrip=function(H){let J=E[H];return J===void 0&&(J=new io,E[H]=J),J.getGripSpace()},this.getHand=function(H){let J=E[H];return J===void 0&&(J=new io,E[H]=J),J.getHandSpace()};function X(H){let J=w.indexOf(H.inputSource);if(J===-1)return;let k=E[J];k!==void 0&&(k.update(H.inputSource,H.frame,c||o),k.dispatchEvent({type:H.type,data:H.inputSource}))}function z(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",W);for(let H=0;H<E.length;H++){let J=w[H];J!==null&&(w[H]=null,E[H].disconnect(J))}P=null,F=null,m.reset();for(let H in g)delete g[H];if(t.setRenderTarget(A),p=null,f=null,u=null,s=null,y=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),j!==null){let H=j.camera;H.fov=j.fov,H.zoom=j.zoom,H.updateProjectionMatrix(),j=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){l=H,n.isPresenting===!0&&Me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",z),s.addEventListener("inputsourceschange",W),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,it=null,rt=null;b.depth&&(rt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,k=b.stencil?os:ns,it=b.stencil?vr:Vi);let dt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Mi(f.textureWidth,f.textureHeight,{format:Xi,type:pi,depthTexture:new bs(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let k={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,k),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Mi(p.framebufferWidth,p.framebufferHeight,{format:Xi,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(H){for(let J=0;J<H.removed.length;J++){let k=H.removed[J],it=w.indexOf(k);it>=0&&(w[it]=null,E[it].disconnect(k))}for(let J=0;J<H.added.length;J++){let k=H.added[J],it=w.indexOf(k);if(it===-1){for(let dt=0;dt<E.length;dt++)if(dt>=w.length){w.push(k),it=dt;break}else if(w[dt]===null){w[dt]=k,it=dt;break}if(it===-1)break}let rt=E[it];rt&&rt.connect(k)}}function I(H,J){J===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(J.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let J=H.near,k=H.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(k=m.depthFar)),C.near=T.near=v.near=J,C.far=T.far=v.far=k,(P!==C.near||F!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,F=C.far),C.layers.mask=H.layers.mask|6,v.layers.mask=C.layers.mask&-5,T.layers.mask=C.layers.mask&-3;let it=H.parent,rt=C.cameras;I(C,it);for(let dt=0;dt<rt.length;dt++)I(rt[dt],it);C.projectionMatrix.copy(v.projectionMatrix),C.projectionMatrixInverse.copy(v.projectionMatrixInverse),j===null&&H.isPerspectiveCamera&&(j={camera:H,fov:H.fov,zoom:H.zoom}),G(H,C,it)};function G(H,J,k){k===null?H.matrix.copy(J.matrixWorld):(H.matrix.copy(k.matrixWorld),H.matrix.invert(),H.matrix.multiply(J.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=to*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&p===null))return a},this.setFoveation=function(H){a=H,f!==null&&(f.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(H){return g[H]};let st=null;function D(H,J){if(h=J.getViewerPose(c||o),d=J,h!==null){let k=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let it=!1;k.length!==C.cameras.length&&(C.cameras.length=0,it=!0);for(let _t=0;_t<k.length;_t++){let Rt=k[_t],lt=null;if(p!==null)lt=p.getViewport(Rt);else{let B=u.getViewSubImage(f,Rt);lt=B.viewport,_t===0&&(t.setRenderTargetTextures(y,B.colorTexture,B.depthStencilTexture),t.setRenderTarget(y))}let V=N[_t];V===void 0&&(V=new Zn,V.layers.enable(_t),V.viewport=new Ke,N[_t]=V),V.matrix.fromArray(Rt.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(Rt.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(lt.x,lt.y,lt.width,lt.height),_t===0&&(C.matrix.copy(V.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),it===!0&&C.cameras.push(V)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let _t=u.getDepthInformation(k[0]);_t&&_t.isValid&&_t.texture&&m.init(_t,s.renderState)}if(rt&&rt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let _t=0;_t<k.length;_t++){let Rt=k[_t].camera;if(Rt){let lt=g[Rt];lt||(lt=new ra,g[Rt]=lt);let V=u.getCameraImage(Rt);lt.sourceTexture=V}}}}for(let k=0;k<E.length;k++){let it=w[k],rt=E[k];it!==null&&rt!==void 0&&rt.update(it,J,c||o)}st&&st(H,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),d=null}let nt=new Hp;nt.setAnimationLoop(D),this.setAnimationLoop=function(H){st=H},this.dispose=function(){}}},ob=new Ne,Kp=new Ie;Kp.set(-1,0,0,0,1,0,0,0,1);function ab(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ef(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,A,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?a(m,g,b,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Vn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Vn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=t.get(g),A=b.envMap,y=b.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(ob.makeRotationFromEuler(y)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Kp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function a(m,g,b,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=A*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Vn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let b=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lb(i,t,e,n){let s={},r={};function o(b,A){let y=A.program;n.uniformBlockBinding(b,y,s[b.id])}function l(b,A){let y=s[b.id];y===void 0&&(d(b),y=a(b),s[b.id]=y,b.addEventListener("dispose",m));let E=A.program;n.updateUBOMapping(b,E);let w=t.render.frame;r[b.id]!==w&&(c(b),r[b.id]=w)}function a(b){let A=i.createBuffer(),y=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(b){let A=s[b.id],y=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let w=0,x=y.length;w<x;w++){let S=y[w];if(Array.isArray(S))for(let j=0,v=S.length;j<v;j++)h(S[j],w,j,E);else h(S,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,A,y,E){if(f(b,A,y,E)===!0){let w=b.__offset,x=b.value;if(Array.isArray(x)){let S=0;for(let j=0;j<x.length;j++){let v=x[j],T=_(v,!0);u(v,b.__data,S),S+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,b.__data)}}function u(b,A,y){typeof b=="number"||typeof b=="boolean"?A[y]=b:b.isMatrix3?(A[y]=b.elements[0],A[y+1]=b.elements[1],A[y+2]=b.elements[2],A[y+3]=0,A[y+4]=b.elements[3],A[y+5]=b.elements[4],A[y+6]=b.elements[5],A[y+7]=0,A[y+8]=b.elements[6],A[y+9]=b.elements[7],A[y+10]=b.elements[8],A[y+11]=0):ArrayBuffer.isView(b)?A.set(b.subarray(0,A.length-y),y):b.toArray(A,y)}function f(b,A,y,E){let w=b.value,x=A+"_"+y;if(Array.isArray(w)){E[x]===void 0&&(E[x]=[]);let S=E[x],j=!1;for(let v=0;v<w.length;v++)p(w[v],S,v)===!0&&(j=!0);return j}return p(w,E,x)}function p(b,A,y){if(A[y]===void 0)return typeof b=="number"||typeof b=="boolean"?A[y]=b:ArrayBuffer.isView(b)?A[y]=b.slice():A[y]=b.clone(),!0;{let E=A[y];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return A[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function d(b){let A=b.uniforms,y=0,E=16;for(let x=0,S=A.length;x<S;x++){let j=Array.isArray(A[x])?A[x]:[A[x]];for(let v=0,T=j.length;v<T;v++){let N=j[v],C=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(A[x])||Array.isArray(N.value),F=y;for(let z=0,W=C.length;z<W;z++){let I=C[z],G=_(I,P),st=y%E,D=st%G.boundary,nt=st+D;y+=D,nt!==0&&E-nt<G.storage&&(y+=E-nt),z===0&&(F=y),y+=G.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((y-F)/Float32Array.BYTES_PER_ELEMENT),N.__offset=F}}let w=y%E;return w>0&&(y+=E-w),b.__size=y,b.__cache={},this}function _(b,A){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?Me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):Me("WebGLRenderer: Unsupported uniform value type.",b),A===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(b){let A=b.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:l,dispose:g}}var cb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),as=null;function hb(){return as===null&&(as=new oi(cb,16,16,$s,Wi),as.name="DFG_LUT",as.minFilter=yn,as.magFilter=yn,as.wrapS=Qi,as.wrapT=Qi,as.generateMipmaps=!1,as.needsUpdate=!0),as}var uh=class{constructor(t={}){let{canvas:e=ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=pi}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let _=p,m=new Set([Ac,Tc,Ec]),g=new Set([pi,Vi,vo,vr,Sc,Mc]),b=new Uint32Array(4),A=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,x=[],S=[],j=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1,N=null,C=null,P=null,F=null;this._outputColorSpace=ue;let X=0,z=0,W=null,I=-1,G=null,st=new Ke,D=new Ke,nt=null,H=new se(0),J=0,k=e.width,it=e.height,rt=1,dt=null,xt=null,_t=new Ke(0,0,k,it),Rt=new Ke(0,0,k,it),lt=!1,V=new Bs,B=new Yl,L=!1,U=!1,K=new Ne,tt=new at,et=new Ke,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function ht(){return W===null?rt:1}let Y=n;function Wt(q,yt){return e.getContext(q,yt)}let Vt,Zt,Gt,ee,Kt,Qt,R,M,ot,vt,ct,Tt,Ut,O,Q,gt,Mt,$,mt,ut,Ft,Nt,Ht;try{let q={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Xt,!1),Y===null){let yt="webgl2";if(Y=Wt(yt,q),Y===null)throw Wt(yt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(q){throw e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),Se("WebGLRenderer: "+q.message),q}function $t(){Vt=new by(Y),Vt.init(),Ft=new ib(Y,Vt),Zt=new hy(Y,Vt,t,Ft),Gt=new eb(Y,Vt),Zt.reversedDepthBuffer&&f&&Gt.buffers.depth.setReversed(!0),C=Y.createFramebuffer(),P=Y.createFramebuffer(),F=Y.createFramebuffer(),ee=new wy(Y),Kt=new Hv,Qt=new nb(Y,Vt,Gt,Kt,Zt,Ft,ee),R=new vy(v),M=new Mx(Y),Nt=new ly(Y,M),ot=new Sy(Y,M,ee,Nt),vt=new Ty(Y,ot,M,Nt,ee),$=new Ey(Y,Zt,Qt),Q=new uy(Kt),ct=new kv(v,R,Vt,Zt,Nt,Q),Tt=new ab(v,Kt),Ut=new Vv,O=new Zv(Vt),Mt=new ay(v,R,Gt,vt,d,a),gt=new tb(v,vt,Zt),Ht=new lb(Y,ee,Zt,Gt),mt=new cy(Y,Vt,ee),ut=new My(Y,Vt,ee),ee.programs=ct.programs,v.capabilities=Zt,v.extensions=Vt,v.properties=Kt,v.renderLists=Ut,v.shadowMap=gt,v.state=Gt,v.info=ee}_!==pi&&(j=new Ry(_,e.width,e.height,l,s,r));let zt=new gf(v,Y);this.xr=zt,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let q=Vt.get("WEBGL_lose_context");q&&q.loseContext()},this.forceContextRestore=function(){let q=Vt.get("WEBGL_lose_context");q&&q.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(q){q===void 0||q===rt||(rt=q,this.setSize(k,it,!1))},this.getSize=function(q){return q.set(k,it)},this.setSize=function(q,yt,kt=!0){if(zt.isPresenting){Me("WebGLRenderer: Can't change size while VR device is presenting.");return}k=q,it=yt,e.width=Math.floor(q*rt),e.height=Math.floor(yt*rt),kt===!0&&(e.style.width=q+"px",e.style.height=yt+"px"),j!==null&&j.setSize(e.width,e.height),this.setViewport(0,0,q,yt)},this.getDrawingBufferSize=function(q){return q.set(k*rt,it*rt).floor()},this.setDrawingBufferSize=function(q,yt,kt){k=q,it=yt,rt=kt,e.width=Math.floor(q*kt),e.height=Math.floor(yt*kt),j!==null&&j.setSize(e.width,e.height),this.setViewport(0,0,q,yt)},this.setEffects=function(q){if(_===pi){Se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(q){for(let yt=0;yt<q.length;yt++)if(q[yt].isOutputPass===!0){Me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}j.setEffects(q||[])},this.getCurrentViewport=function(q){return q.copy(st)},this.getViewport=function(q){return q.copy(_t)},this.setViewport=function(q,yt,kt,It){q.isVector4?_t.set(q.x,q.y,q.z,q.w):_t.set(q,yt,kt,It),Gt.viewport(st.copy(_t).multiplyScalar(ht()).round())},this.getScissor=function(q){return q.copy(Rt)},this.setScissor=function(q,yt,kt,It){q.isVector4?Rt.set(q.x,q.y,q.z,q.w):Rt.set(q,yt,kt,It),Gt.scissor(D.copy(Rt).multiplyScalar(ht()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(q){Gt.setScissorTest(lt=q)},this.setOpaqueSort=function(q){dt=q},this.setTransparentSort=function(q){xt=q},this.getClearColor=function(q){return q.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(q=!0,yt=!0,kt=!0){let It=0;if(q){let Dt=!1;if(W!==null){let ne=W.texture.format;Dt=m.has(ne)}if(Dt){let ne=W.texture.type,he=g.has(ne),ie=Mt.getClearColor(),ae=Mt.getClearAlpha(),_e=ie.r,ve=ie.g,ke=ie.b;he?(b[0]=_e,b[1]=ve,b[2]=ke,b[3]=ae,Y.clearBufferuiv(Y.COLOR,0,b)):(A[0]=_e,A[1]=ve,A[2]=ke,A[3]=ae,Y.clearBufferiv(Y.COLOR,0,A))}else It|=Y.COLOR_BUFFER_BIT}yt&&(It|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),kt&&(It|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),It!==0&&Y.clear(It)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(q){q.setRenderer(this),N=q},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),j!==null&&j.dispose(),Mt.dispose(),Ut.dispose(),O.dispose(),Qt.dispose(),Kt.dispose(),R.dispose(),vt.dispose(),ot.dispose(),Nt.dispose(),Ht.dispose(),ct.dispose(),zt.dispose(),zt.removeEventListener("sessionstart",gn),zt.removeEventListener("sessionend",Ls),yi.stop()};function Ct(q){q.preventDefault(),Jo("WebGLRenderer: Context Lost."),T=!0}function Pt(){Jo("WebGLRenderer: Context Restored."),T=!1;let q=ee.autoReset,yt=gt.enabled,kt=gt.autoUpdate,It=gt.needsUpdate,Dt=gt.type;$t(),ee.autoReset=q,gt.enabled=yt,gt.autoUpdate=kt,gt.needsUpdate=It,gt.type=Dt}function Xt(q){Se("WebGLRenderer: A WebGL context could not be created. Reason: ",q.statusMessage)}function Ot(q){let yt=q.target;yt.removeEventListener("dispose",Ot),oe(yt)}function oe(q){te(q),Kt.remove(q)}function te(q){let yt=Kt.get(q).programs;yt!==void 0&&(yt.forEach(function(kt){ct.releaseProgram(kt)}),(q.isShaderMaterial||q.isNodeMaterial)&&ct.releaseShaderCache(q))}this.renderBufferDirect=function(q,yt,kt,It,Dt,ne){yt===null&&(yt=ft);let he=Dt.isMesh&&Dt.matrixWorld.determinantAffine()<0,ie=Bh(q,yt,kt,It,Dt);Gt.setMaterial(It,he);let ae=kt.index,_e=1;if(It.wireframe===!0){if(ae=ot.getWireframeAttribute(kt),ae===void 0)return;_e=2}let ve=kt.drawRange,ke=kt.attributes.position,ge=ve.start*_e,Be=(ve.start+ve.count)*_e;ne!==null&&(ge=Math.max(ge,ne.start*_e),Be=Math.min(Be,(ne.start+ne.count)*_e)),ae!==null?(ge=Math.max(ge,0),Be=Math.min(Be,ae.count)):ke!=null&&(ge=Math.max(ge,0),Be=Math.min(Be,ke.count));let pn=Be-ge;if(pn<0||pn===1/0)return;Nt.setup(Dt,It,ie,kt,ae);let sn,nn=mt;if(ae!==null&&(sn=M.get(ae),nn=ut,nn.setIndex(sn)),Dt.isMesh)It.wireframe===!0?(Gt.setLineWidth(It.wireframeLinewidth*ht()),nn.setMode(Y.LINES)):nn.setMode(Y.TRIANGLES);else if(Dt.isLine){let zn=It.linewidth;zn===void 0&&(zn=1),Gt.setLineWidth(zn*ht()),Dt.isLineSegments?nn.setMode(Y.LINES):Dt.isLineLoop?nn.setMode(Y.LINE_LOOP):nn.setMode(Y.LINE_STRIP)}else Dt.isPoints?nn.setMode(Y.POINTS):Dt.isSprite&&nn.setMode(Y.TRIANGLES);if(Dt.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))nn.renderMultiDraw(Dt._multiDrawStarts,Dt._multiDrawCounts,Dt._multiDrawCount);else{let zn=Dt._multiDrawStarts,fe=Dt._multiDrawCounts,Gn=Dt._multiDrawCount,Xe=ae?M.get(ae).bytesPerElement:1,ds=Kt.get(It).currentProgram.getUniforms();for(let Pn=0;Pn<Gn;Pn++)ds.setValue(Y,"_gl_DrawID",Pn),nn.render(zn[Pn]/Xe,fe[Pn])}else if(Dt.isInstancedMesh)nn.renderInstances(ge,pn,Dt.count);else if(kt.isInstancedBufferGeometry){let zn=kt._maxInstanceCount!==void 0?kt._maxInstanceCount:1/0,fe=Math.min(kt.instanceCount,zn);nn.renderInstances(ge,pn,fe)}else nn.render(ge,pn)};function Fe(q,yt,kt,It){N!==null&&q.isNodeMaterial&&N.setObject(It,q),L===!0&&Q.setState(q,kt,!1),q.transparent===!0&&q.side===Te&&q.forceSinglePass===!1?(q.side=Vn,q.needsUpdate=!0,sr(q,yt,It),q.side=qs,q.needsUpdate=!0,sr(q,yt,It),q.side=Te):sr(q,yt,It)}this.compile=function(q,yt,kt=null){kt===null&&(kt=q),N!==null&&N.renderStart(q,yt,kt),w=O.get(kt),w.init(yt),S.push(w),kt.traverseVisible(function(Dt){Dt.isLight&&Dt.layers.test(yt.layers)&&(w.pushLight(Dt),Dt.castShadow&&w.pushShadow(Dt))}),q!==kt&&q.traverseVisible(function(Dt){Dt.isLight&&Dt.layers.test(yt.layers)&&(w.pushLight(Dt),Dt.castShadow&&w.pushShadow(Dt))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),U=this.localClippingEnabled,L=Q.init(this.clippingPlanes,U),L===!0&&Q.setGlobalState(this.clippingPlanes,yt),N!==null&&gt.render(w.state.shadowsArray,kt,yt);let It=new Set;return q.traverse(function(Dt){if(!(Dt.isMesh||Dt.isPoints||Dt.isLine||Dt.isSprite))return;let ne=Dt.material;if(ne)if(Array.isArray(ne))for(let he=0;he<ne.length;he++){let ie=ne[he];Fe(ie,kt,yt,Dt),It.add(ie)}else Fe(ne,kt,yt,Dt),It.add(ne)}),w=S.pop(),N!==null&&N.renderEnd(),It},this.compileAsync=function(q,yt,kt=null){let It=this.compile(q,yt,kt);return new Promise(Dt=>{function ne(){if(It.forEach(function(he){let ae=Kt.get(he).currentProgram;(ae===void 0||ae.isReady())&&It.delete(he)}),It.size===0){Dt(q);return}setTimeout(ne,10)}Vt.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let cn=null;function Hn(q){cn&&cn(q)}function gn(){yi.stop()}function Ls(){yi.start()}let yi=new Hp;yi.setAnimationLoop(Hn),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(q){cn=q,zt.setAnimationLoop(q),q===null?yi.stop():yi.start()},zt.addEventListener("sessionstart",gn),zt.addEventListener("sessionend",Ls),this.render=function(q,yt){if(yt!==void 0&&yt.isCamera!==!0){Se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;N!==null&&N.renderStart(q,yt);let kt=zt.enabled===!0&&zt.isPresenting===!0,It=j!==null&&(W===null||kt)&&j.begin(v,W);if(q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),yt.parent===null&&yt.matrixWorldAutoUpdate===!0&&yt.updateMatrixWorld(),zt.enabled===!0&&zt.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(zt.cameraAutoUpdate===!0&&zt.updateCamera(yt),yt=zt.getCamera()),q.isScene===!0&&q.onBeforeRender(v,q,yt,W),w=O.get(q,S.length),w.init(yt),w.state.textureUnits=Qt.getTextureUnits(),S.push(w),K.multiplyMatrices(yt.projectionMatrix,yt.matrixWorldInverse),yt.isArrayCamera?B.setFromArrayCamera(yt):V.setFromProjectionMatrix(K,Ci,yt.reversedDepth),U=this.localClippingEnabled,L=Q.init(this.clippingPlanes,U),E=Ut.get(q,x.length),E.init(),x.push(E),this.info.render.frame++,zt.enabled===!0&&zt.isPresenting===!0){let he=v.xr.getDepthSensingMesh();he!==null&&Ds(he,yt,-1/0,v.sortObjects)}Ds(q,yt,0,v.sortObjects),E.finish(),N!==null&&N.updateLights(w.state.lightsArray),v.sortObjects===!0&&E.sort(dt,xt),wt=zt.enabled===!1||zt.isPresenting===!1||zt.hasDepthSensing()===!1,wt&&Mt.addToRenderList(E,q),this.info.autoReset===!0&&this.info.reset(),L===!0&&Q.beginShadows();let Dt=w.state.shadowsArray;if(gt.render(Dt,q,yt),L===!0&&Q.endShadows(),(It&&j.hasRenderPass())===!1){let he=E.opaque,ie=E.transmissive;if(w.setupLights(),yt.isArrayCamera){let ae=yt.cameras;if(ie.length>0)for(let _e=0,ve=ae.length;_e<ve;_e++){let ke=ae[_e];Xa(he,ie,q,ke)}wt&&Mt.render(q);for(let _e=0,ve=ae.length;_e<ve;_e++){let ke=ae[_e];Rr(E,q,ke,ke.viewport)}}else ie.length>0&&Xa(he,ie,q,yt),wt&&Mt.render(q),Rr(E,q,yt)}W!==null&&z===0&&(Qt.updateMultisampleRenderTarget(W),Qt.updateRenderTargetMipmap(W)),It&&j.end(v),q.isScene===!0&&q.onAfterRender(v,q,yt),Nt.resetDefaultState(),I=-1,G=null,S.pop(),S.length>0?(w=S[S.length-1],Qt.setTextureUnits(w.state.textureUnits),L===!0&&Q.setGlobalState(v.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,N!==null&&N.renderEnd()};function Ds(q,yt,kt,It){if(q.visible===!1)return;if(q.layers.test(yt.layers)){if(q.isGroup)kt=q.renderOrder;else if(q.isLOD)q.autoUpdate===!0&&q.update(yt);else if(q.isLight)w.pushLight(q),q.castShadow&&w.pushShadow(q);else if(q.isSprite){let he=yt.isArrayCamera?B:V;if(!q.frustumCulled||q.intersectsFrustum(he)){It&&et.setFromMatrixPosition(q.matrixWorld).applyMatrix4(K);let ie=vt.update(q),ae=q.material;ae.visible&&E.push(q,ie,ae,kt,et.z,null,yt)}}else if(q.isMesh||q.isLine||q.isPoints){let he=yt.isArrayCamera?B:V;if(!q.frustumCulled||q.intersectsFrustum(he)){let ie=vt.update(q),ae=q.material;if(It&&(q.boundingSphere!==void 0?(q.boundingSphere===null&&q.computeBoundingSphere(),et.copy(q.boundingSphere.center)):(ie.boundingSphere===null&&ie.computeBoundingSphere(),et.copy(ie.boundingSphere.center)),et.applyMatrix4(q.matrixWorld).applyMatrix4(K)),Array.isArray(ae)){let _e=ie.groups;for(let ve=0,ke=_e.length;ve<ke;ve++){let ge=_e[ve],Be=ae[ge.materialIndex];Be&&Be.visible&&E.push(q,ie,Be,kt,et.z,ge,yt)}}else ae.visible&&E.push(q,ie,ae,kt,et.z,null,yt)}}}let ne=q.children;for(let he=0,ie=ne.length;he<ie;he++)Ds(ne[he],yt,kt,It)}function Rr(q,yt,kt,It){let{opaque:Dt,transmissive:ne,transparent:he}=q;w.setupLightsView(kt),L===!0&&Q.setGlobalState(v.clippingPlanes,kt),It&&Gt.viewport(st.copy(It)),Dt.length>0&&ir(Dt,yt,kt),ne.length>0&&ir(ne,yt,kt),he.length>0&&ir(he,yt,kt),Gt.buffers.depth.setTest(!0),Gt.buffers.depth.setMask(!0),Gt.buffers.color.setMask(!0),Gt.setPolygonOffset(!1)}function Xa(q,yt,kt,It){if((kt.isScene===!0?kt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[It.id]===void 0){let ge=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[It.id]=new Mi(1,1,{generateMipmaps:!0,type:ge?Wi:pi,minFilter:yr,samples:Math.max(4,Zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let ne=w.state.transmissionRenderTarget[It.id],he=It.viewport||st;ne.setSize(he.z*v.transmissionResolutionScale,he.w*v.transmissionResolutionScale);let ie=v.getRenderTarget(),ae=v.getActiveCubeFace(),_e=v.getActiveMipmapLevel();v.setRenderTarget(ne),v.getClearColor(H),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),wt&&Mt.render(kt);let ve=v.toneMapping;v.toneMapping=rs;let ke=It.viewport;if(It.viewport!==void 0&&(It.viewport=void 0),w.setupLightsView(It),L===!0&&Q.setGlobalState(v.clippingPlanes,It),ir(q,kt,It),Qt.updateMultisampleRenderTarget(ne),Qt.updateRenderTargetMipmap(ne),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let Be=0,pn=yt.length;Be<pn;Be++){let sn=yt[Be],{object:nn,geometry:zn,material:fe,group:Gn}=sn;if(fe.side===Te&&nn.layers.test(It.layers)){let Xe=fe.side;fe.side=Vn,fe.needsUpdate=!0,Ao(nn,kt,It,zn,fe,Gn),fe.side=Xe,fe.needsUpdate=!0,ge=!0}}ge===!0&&(Qt.updateMultisampleRenderTarget(ne),Qt.updateRenderTargetMipmap(ne))}v.setRenderTarget(ie,ae,_e),v.setClearColor(H,J),ke!==void 0&&(It.viewport=ke),v.toneMapping=ve}function ir(q,yt,kt){let It=yt.isScene===!0?yt.overrideMaterial:null;for(let Dt=0,ne=q.length;Dt<ne;Dt++){let he=q[Dt],{object:ie,geometry:ae,group:_e}=he,ve=he.material;ve.allowOverride===!0&&It!==null&&(ve=It),ie.layers.test(kt.layers)&&Ao(ie,yt,kt,ae,ve,_e)}}function Ao(q,yt,kt,It,Dt,ne){N!==null&&Dt.isNodeMaterial&&N.setObject(q,Dt),q.onBeforeRender(v,yt,kt,It,Dt,ne),q.modelViewMatrix.multiplyMatrices(kt.matrixWorldInverse,q.matrixWorld),q.normalMatrix.getNormalMatrix(q.modelViewMatrix),Dt.onBeforeRender(v,yt,kt,It,q,ne),Dt.transparent===!0&&Dt.side===Te&&Dt.forceSinglePass===!1?(Dt.side=Vn,Dt.needsUpdate=!0,v.renderBufferDirect(kt,yt,It,Dt,q,ne),Dt.side=qs,Dt.needsUpdate=!0,v.renderBufferDirect(kt,yt,It,Dt,q,ne),Dt.side=Te):v.renderBufferDirect(kt,yt,It,Dt,q,ne),q.onAfterRender(v,yt,kt,It,Dt,ne)}function Ro(q){let yt=0;for(let kt of q)kt.texture!==null&&yt++;return yt}function sr(q,yt,kt){yt.isScene!==!0&&(yt=ft);let It=Kt.get(q),Dt=w.state.lights,ne=w.state.shadowsArray,he=Dt.state.version,ie=ct.getParameters(q,Dt.state,ne,yt,kt,w.state.lightProbeGridArray),ae=ct.getProgramCacheKey(ie),_e=It.programs;It.environment=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?yt.environment:null,It.fog=yt.fog;let ve=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap;It.envMap=R.get(q.envMap||It.environment,ve),It.envMapRotation=It.environment!==null&&q.envMap===null?yt.environmentRotation:q.envMapRotation,_e===void 0&&(q.addEventListener("dispose",Ot),_e=new Map,It.programs=_e,It.programVariants=new Map);let ke=_e.get(ae);if(ke!==void 0){if(It.currentProgram===ke&&It.lightsStateVersion===he)return Po(q,ie),ke}else ie.uniforms=ct.getUniforms(q),N!==null&&q.isNodeMaterial&&N.build(q,kt,ie),q.onBeforeCompile(ie,v),ke=ct.acquireProgram(ie,ae),_e.set(ae,ke),It.uniforms=ie.uniforms;let ge=It.uniforms;return(!q.isShaderMaterial&&!q.isRawShaderMaterial||q.clipping===!0)&&(ge.clippingPlanes=Q.uniform),Po(q,ie),It.needsLights=bn(q),It.lightsStateVersion=he,It.needsLights&&(ge.ambientLightColor.value=Dt.state.ambient,ge.sunLights.value=Dt.state.sun,ge.sunLightShadows.value=Dt.state.sunShadow,ge.directionalLights.value=Dt.state.directional,ge.directionalLightShadows.value=Dt.state.directionalShadow,ge.spotLights.value=Dt.state.spot,ge.spotLightShadows.value=Dt.state.spotShadow,ge.rectAreaLights.value=Dt.state.rectArea,ge.ltc_1.value=Dt.state.rectAreaLTC1,ge.ltc_2.value=Dt.state.rectAreaLTC2,ge.pointLights.value=Dt.state.point,ge.pointLightShadows.value=Dt.state.pointShadow,ge.hemisphereLights.value=Dt.state.hemi,ge.sunShadowMatrix.value=Dt.state.sunShadowMatrix,ge.sunShadowCascade.value=Dt.state.sunShadowCascade,ge.directionalShadowMatrix.value=Dt.state.directionalShadowMatrix,ge.spotLightMatrix.value=Dt.state.spotLightMatrix,ge.spotLightMap.value=Dt.state.spotLightMap,ge.pointShadowMatrix.value=Dt.state.pointShadowMatrix),It.numLightProbeGrids=Ro(w.state.lightProbeGridArray),It.currentProgram=ke,It.uniformsList=null,ke}function Co(q,yt,kt,It,Dt){let ne=Kt.get(q),he=ne.currentProgram.id+","+It+","+Dt,ie=ne.programVariants.get(he);return ie===void 0?(ie=sr(q,yt,kt),ne.programVariants.set(he,ie)):(ne.currentProgram=ie,ne.uniformsList=null,ne.outputColorSpace=It,ne.toneMapping=Dt),ie}function qa(q){if(q.uniformsList===null){let yt=q.currentProgram.getUniforms();q.uniformsList=bo.seqWithValue(yt.seq,q.uniforms)}return q.uniformsList}function Po(q,yt){let kt=Kt.get(q);kt.outputColorSpace=yt.outputColorSpace,kt.batching=yt.batching,kt.batchingColor=yt.batchingColor,kt.instancing=yt.instancing,kt.instancingColor=yt.instancingColor,kt.instancingMorph=yt.instancingMorph,kt.skinning=yt.skinning,kt.morphTargets=yt.morphTargets,kt.morphNormals=yt.morphNormals,kt.morphColors=yt.morphColors,kt.morphTargetsCount=yt.morphTargetsCount,kt.numClippingPlanes=yt.numClippingPlanes,kt.numIntersection=yt.numClipIntersection,kt.vertexAlphas=yt.vertexAlphas,kt.vertexTangents=yt.vertexTangents,kt.toneMapping=yt.toneMapping}function Bh(q,yt,kt,It,Dt){yt.isScene!==!0&&(yt=ft),Qt.resetTextureUnits();let ne=yt.fog,he=It.isMeshStandardMaterial||It.isMeshLambertMaterial||It.isMeshPhongMaterial?yt.environment:null,ie=W===null?v.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:qe.workingColorSpace,ae=It.isMeshStandardMaterial||It.isMeshLambertMaterial&&!It.envMap||It.isMeshPhongMaterial&&!It.envMap,_e=R.get(It.envMap||he,ae),ve=It.vertexColors===!0&&!!kt.attributes.color&&kt.attributes.color.itemSize===4,ke=!!kt.attributes.tangent&&(!!It.normalMap||It.anisotropy>0),ge=!!kt.morphAttributes.position,Be=!!kt.morphAttributes.normal,pn=!!kt.morphAttributes.color,sn=rs;It.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(sn=v.toneMapping);let nn=kt.morphAttributes.position||kt.morphAttributes.normal||kt.morphAttributes.color,zn=nn!==void 0?nn.length:0,fe=Kt.get(It),Gn=w.state.lights;if(L===!0&&(U===!0||q!==G)){let St=q===G&&It.id===I;Q.setState(It,q,St)}let Xe=!1,ds=!1;It.version===fe.__version?fe.needsLights&&fe.lightsStateVersion!==Gn.state.version||Dt.isBatchedMesh&&fe.batching===!1||!Dt.isBatchedMesh&&fe.batching===!0||Dt.isBatchedMesh&&fe.batchingColor===!0&&Dt._colorsTexture===null||Dt.isBatchedMesh&&fe.batchingColor===!1&&Dt._colorsTexture!==null||Dt.isInstancedMesh&&fe.instancing===!1||!Dt.isInstancedMesh&&fe.instancing===!0||Dt.isSkinnedMesh&&fe.skinning===!1||!Dt.isSkinnedMesh&&fe.skinning===!0||Dt.isInstancedMesh&&fe.instancingColor===!0&&Dt.instanceColor===null||Dt.isInstancedMesh&&fe.instancingColor===!1&&Dt.instanceColor!==null||Dt.isInstancedMesh&&fe.instancingMorph===!0&&Dt.morphTexture===null||Dt.isInstancedMesh&&fe.instancingMorph===!1&&Dt.morphTexture!==null||fe.envMap!==_e||It.fog===!0&&fe.fog!==ne||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==Q.numPlanes||fe.numIntersection!==Q.numIntersection)||fe.vertexAlphas!==ve||fe.vertexTangents!==ke||fe.morphTargets!==ge||fe.morphNormals!==Be||fe.morphColors!==pn||fe.morphTargetsCount!==zn||fe.numLightProbeGrids!==Ro(w.state.lightProbeGridArray)?Xe=!0:(fe.outputColorSpace!==ie||fe.toneMapping!==sn)&&(ds=!0):(Xe=!0,fe.__version=It.version);let Pn=fe.currentProgram;(Xe===!0||ds===!0)&&(Pn=ds===!0?Co(It,yt,Dt,ie,sn):sr(It,yt,Dt),N&&It.isNodeMaterial&&N.onUpdateProgram(It,Pn,fe));let rr=!1,vi=!1,ji=!1,Z=Pn.getUniforms(),pt=fe.uniforms;if(Gt.useProgram(Pn.program)&&(rr=!0,vi=!0,ji=!0),It.id!==I&&(I=It.id,vi=!0),rr||G!==q){Gt.buffers.depth.getReversed()&&q.reversedDepth!==!0&&(q._reversedDepth=!0,q.updateProjectionMatrix()),Z.setValue(Y,"projectionMatrix",q.projectionMatrix),Z.setValue(Y,"viewMatrix",q.matrixWorldInverse);let At=Z.map.cameraPosition;At!==void 0&&At.setValue(Y,tt.setFromMatrixPosition(q.matrixWorld)),Zt.logarithmicDepthBuffer&&Z.setValue(Y,"logDepthBufFC",2/(Math.log(q.far+1)/Math.LN2)),(It.isMeshPhongMaterial||It.isMeshToonMaterial||It.isMeshLambertMaterial||It.isMeshBasicMaterial||It.isMeshStandardMaterial||It.isShaderMaterial)&&Z.setValue(Y,"isOrthographic",q.isOrthographicCamera===!0),G!==q&&(G=q,vi=!0,ji=!0)}if(fe.needsLights&&(Gn.state.sunShadowMap.length>0&&Z.setValue(Y,"sunShadowMap",Gn.state.sunShadowMap,Qt),Gn.state.directionalShadowMap.length>0&&Z.setValue(Y,"directionalShadowMap",Gn.state.directionalShadowMap,Qt),Gn.state.spotShadowMap.length>0&&Z.setValue(Y,"spotShadowMap",Gn.state.spotShadowMap,Qt),Gn.state.pointShadowMap.length>0&&Z.setValue(Y,"pointShadowMap",Gn.state.pointShadowMap,Qt)),Dt.isSkinnedMesh){Z.setOptional(Y,Dt,"bindMatrix"),Z.setOptional(Y,Dt,"bindMatrixInverse");let St=Dt.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),Z.setValue(Y,"boneTexture",St.boneTexture,Qt))}Dt.isBatchedMesh&&(Z.setOptional(Y,Dt,"batchingTexture"),Z.setValue(Y,"batchingTexture",Dt._matricesTexture,Qt),Z.setOptional(Y,Dt,"batchingIdTexture"),Z.setValue(Y,"batchingIdTexture",Dt._indirectTexture,Qt),Z.setOptional(Y,Dt,"batchingColorTexture"),Dt._colorsTexture!==null&&Z.setValue(Y,"batchingColorTexture",Dt._colorsTexture,Qt));let Et=kt.morphAttributes;if((Et.position!==void 0||Et.normal!==void 0||Et.color!==void 0)&&$.update(Dt,kt,Pn),(vi||fe.receiveShadow!==Dt.receiveShadow)&&(fe.receiveShadow=Dt.receiveShadow,Z.setValue(Y,"receiveShadow",Dt.receiveShadow)),(It.isMeshStandardMaterial||It.isMeshLambertMaterial||It.isMeshPhongMaterial)&&It.envMap===null&&yt.environment!==null&&(pt.envMapIntensity.value=yt.environmentIntensity),pt.dfgLUT!==void 0&&(pt.dfgLUT.value=hb()),vi){if(Z.setValue(Y,"toneMappingExposure",v.toneMappingExposure),fe.needsLights&&Ya(pt,ji),ne&&It.fog===!0&&Tt.refreshFogUniforms(pt,ne),Tt.refreshMaterialUniforms(pt,It,rt,it,w.state.transmissionRenderTarget[q.id]),fe.needsLights&&fe.numLightProbeGrids>0){let St=y,At=0;for(let bt of w.state.lightProbeGridArray)bt.texture!==null&&(St.textures[At]=bt.texture,St.min[At]=bt.boundingBox.min,St.max[At]=bt.boundingBox.max,St.resolution[At]=bt.resolution,St.intensity[At]=bt.intensity,At++);for(let bt in St)St[bt].length=At;pt.probesSH.value=St.textures,pt.probesMin.value=St.min,pt.probesMax.value=St.max,pt.probesResolution.value=St.resolution,pt.probesIntensity.value=St.intensity}bo.upload(Y,qa(fe),pt,Qt)}if(It.isShaderMaterial&&It.uniformsNeedUpdate===!0&&(bo.upload(Y,qa(fe),pt,Qt),It.uniformsNeedUpdate=!1),It.isSpriteMaterial&&Z.setValue(Y,"center",Dt.center),Z.setValue(Y,"modelViewMatrix",Dt.modelViewMatrix),Z.setValue(Y,"normalMatrix",Dt.normalMatrix),Z.setValue(Y,"modelMatrix",Dt.matrixWorld),It.uniformsGroups!==void 0){let St=It.uniformsGroups;for(let At=0,bt=St.length;At<bt;At++){let qt=St[At];Ht.update(qt,Pn),Ht.bind(qt,Pn)}}return Pn}function Ya(q,yt){q.ambientLightColor.needsUpdate=yt,q.sunLights.needsUpdate=yt,q.sunLightShadows.needsUpdate=yt,q.directionalLights.needsUpdate=yt,q.directionalLightShadows.needsUpdate=yt,q.pointLights.needsUpdate=yt,q.pointLightShadows.needsUpdate=yt,q.spotLights.needsUpdate=yt,q.spotLightShadows.needsUpdate=yt,q.rectAreaLights.needsUpdate=yt,q.hemisphereLights.needsUpdate=yt}function bn(q){return q.isMeshLambertMaterial||q.isMeshToonMaterial||q.isMeshPhongMaterial||q.isMeshStandardMaterial||q.isShadowMaterial||q.isShaderMaterial&&q.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(q,yt,kt){let It=Kt.get(q);It.__autoAllocateDepthBuffer=q.resolveDepthBuffer===!1,It.__autoAllocateDepthBuffer===!1&&(It.__useRenderToTexture=!1),Kt.get(q.texture).__webglTexture=yt,Kt.get(q.depthTexture).__webglTexture=It.__autoAllocateDepthBuffer?void 0:kt,It.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(q,yt){let kt=Kt.get(q);kt.__webglFramebuffer=yt,kt.__useDefaultFramebuffer=yt===void 0},this.setRenderTarget=function(q,yt=0,kt=0){W=q,X=yt,z=kt;let It=null,Dt=!1,ne=!1;if(q){let ie=Kt.get(q);if(ie.__useDefaultFramebuffer!==void 0){Gt.bindFramebuffer(Y.FRAMEBUFFER,ie.__webglFramebuffer),st.copy(q.viewport),D.copy(q.scissor),nt=q.scissorTest,Gt.viewport(st),Gt.scissor(D),Gt.setScissorTest(nt),I=-1;return}else if(ie.__webglFramebuffer===void 0)Qt.setupRenderTarget(q);else if(ie.__hasExternalTextures)Qt.rebindTextures(q,Kt.get(q.texture).__webglTexture,Kt.get(q.depthTexture).__webglTexture);else if(q.depthBuffer){let ve=q.depthTexture;if(ie.__boundDepthTexture!==ve){if(ve!==null&&Kt.has(ve)&&(q.width!==ve.image.width||q.height!==ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(q)}}let ae=q.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(ne=!0);let _e=Kt.get(q).__webglFramebuffer;q.isWebGLCubeRenderTarget?(Array.isArray(_e[yt])?It=_e[yt][kt]:It=_e[yt],Dt=!0):q.samples>0&&Qt.useMultisampledRTT(q)===!1?It=Kt.get(q).__webglMultisampledFramebuffer:Array.isArray(_e)?It=_e[kt]:It=_e,st.copy(q.viewport),D.copy(q.scissor),nt=q.scissorTest}else st.copy(_t).multiplyScalar(rt).round(),D.copy(Rt).multiplyScalar(rt).round(),nt=lt;if(kt!==0&&(It=C),Gt.bindFramebuffer(Y.FRAMEBUFFER,It)&&Gt.drawBuffers(q,It),Gt.viewport(st),Gt.scissor(D),Gt.setScissorTest(nt),Dt){let ie=Kt.get(q.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ie.__webglTexture,kt)}else if(ne){let ie=yt;for(let ae=0;ae<q.textures.length;ae++){let _e=Kt.get(q.textures[ae]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+ae,_e.__webglTexture,kt,ie)}}else if(q!==null&&kt!==0){let ie=Kt.get(q.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ie.__webglTexture,kt)}I=-1};function Io(q){let yt=Kt.get(q);return(yt.__readFormat!==q.format||yt.__readType!==q.type)&&(yt.__readFormat=q.format,yt.__readType=q.type,yt.__formatReadable=Zt.textureFormatReadable(q.format),yt.__typeReadable=Zt.textureTypeReadable(q.type)),yt}this.readRenderTargetPixels=function(q,yt,kt,It,Dt,ne,he,ie=0){if(!(q&&q.isWebGLRenderTarget)){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ae=Kt.get(q).__webglFramebuffer;if(q.isWebGLCubeRenderTarget&&he!==void 0&&(ae=ae[he]),Array.isArray(ae)&&(ae=ae[0]),ae){let _e=Gt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Gt.bindFramebuffer(Y.READ_FRAMEBUFFER,ae);try{let ve=q.textures[ie],ke=ve.format,ge=ve.type;q.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ie);let Be=Io(ve);if(Be.__formatReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}yt>=0&&yt<=q.width-It&&kt>=0&&kt<=q.height-Dt&&Y.readPixels(yt,kt,It,Dt,Ft.convert(ke),Ft.convert(ge),ne)}finally{Gt.bindFramebuffer(Y.READ_FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(q,yt,kt,It,Dt,ne,he,ie=0){if(!(q&&q.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ae=Kt.get(q).__webglFramebuffer;if(q.isWebGLCubeRenderTarget&&he!==void 0&&(ae=ae[he]),Array.isArray(ae)&&(ae=ae[0]),ae)if(yt>=0&&yt<=q.width-It&&kt>=0&&kt<=q.height-Dt){let _e=Gt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Gt.bindFramebuffer(Y.READ_FRAMEBUFFER,ae);let ve=q.textures[ie],ke=ve.format,ge=ve.type;q.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ie);let Be=Io(ve);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pn=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,pn),Y.bufferData(Y.PIXEL_PACK_BUFFER,ne.byteLength,Y.STREAM_READ),Y.readPixels(yt,kt,It,Dt,Ft.convert(ke),Ft.convert(ge),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Gt.bindFramebuffer(Y.READ_FRAMEBUFFER,_e);let sn=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await cp(Y,sn,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,pn),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,ne),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(pn),Y.deleteSync(sn),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(q,yt=null,kt=0){let It=Math.pow(2,-kt),Dt=Math.floor(q.image.width*It),ne=Math.floor(q.image.height*It),he=yt!==null?yt.x:0,ie=yt!==null?yt.y:0;Qt.setTexture2D(q,0),Gt.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,kt,0,0,he,ie,Dt,ne),Gt.unbindTexture()},this.copyTextureToTexture=function(q,yt,kt=null,It=null,Dt=0,ne=0){let he,ie,ae,_e,ve,ke,ge,Be,pn,sn=q.isCompressedTexture?q.mipmaps[ne]:q.image;if(kt!==null)he=kt.max.x-kt.min.x,ie=kt.max.y-kt.min.y,ae=kt.isBox3?kt.max.z-kt.min.z:1,_e=kt.min.x,ve=kt.min.y,ke=kt.isBox3?kt.min.z:0;else{let Z=Math.pow(2,-Dt);he=Math.floor(q.width*Z),ie=Math.floor(q.height*Z),q.isDataArrayTexture?ae=sn.depth:q.isData3DTexture?ae=Math.floor(sn.depth*Z):ae=1,_e=0,ve=0,ke=0}It!==null?(ge=It.x,Be=It.y,pn=It.z):(ge=0,Be=0,pn=0);let nn=Ft.convert(yt.format),zn=Ft.convert(yt.type),fe;yt.isData3DTexture?(Qt.setTexture3D(yt,0),fe=Y.TEXTURE_3D):yt.isDataArrayTexture||yt.isCompressedArrayTexture?(Qt.setTexture2DArray(yt,0),fe=Y.TEXTURE_2D_ARRAY):(Qt.setTexture2D(yt,0),fe=Y.TEXTURE_2D),Gt.activeTexture(Y.TEXTURE0),Gt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,yt.flipY),Gt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,yt.premultiplyAlpha),Gt.pixelStorei(Y.UNPACK_ALIGNMENT,yt.unpackAlignment);let Gn=Gt.getParameter(Y.UNPACK_ROW_LENGTH),Xe=Gt.getParameter(Y.UNPACK_IMAGE_HEIGHT),ds=Gt.getParameter(Y.UNPACK_SKIP_PIXELS),Pn=Gt.getParameter(Y.UNPACK_SKIP_ROWS),rr=Gt.getParameter(Y.UNPACK_SKIP_IMAGES);Gt.pixelStorei(Y.UNPACK_ROW_LENGTH,sn.width),Gt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,sn.height),Gt.pixelStorei(Y.UNPACK_SKIP_PIXELS,_e),Gt.pixelStorei(Y.UNPACK_SKIP_ROWS,ve),Gt.pixelStorei(Y.UNPACK_SKIP_IMAGES,ke);let vi=q.isDataArrayTexture||q.isData3DTexture,ji=yt.isDataArrayTexture||yt.isData3DTexture;if(q.isDepthTexture){let Z=Kt.get(q),pt=Kt.get(yt),Et=Kt.get(Z.__renderTarget),St=Kt.get(pt.__renderTarget);Gt.bindFramebuffer(Y.READ_FRAMEBUFFER,Et.__webglFramebuffer),Gt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let At=0;At<ae;At++)vi&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Kt.get(q).__webglTexture,Dt,ke+At),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Kt.get(yt).__webglTexture,ne,pn+At)),Y.blitFramebuffer(_e,ve,_e+he,ve+ie,ge,Be,ge+he,Be+ie,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Gt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Gt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(Dt!==0||q.isRenderTargetTexture||Kt.has(q)){let Z=Kt.get(q),pt=Kt.get(yt);Gt.bindFramebuffer(Y.READ_FRAMEBUFFER,P),Gt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,F);for(let Et=0;Et<ae;Et++)vi?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Z.__webglTexture,Dt,ke+Et):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Z.__webglTexture,Dt),ji?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,pt.__webglTexture,ne,pn+Et):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,pt.__webglTexture,ne),Dt!==0?Y.blitFramebuffer(_e,ve,_e+he,ve+ie,ge,Be,ge+he,Be+ie,Y.COLOR_BUFFER_BIT,Y.NEAREST):ji?Y.copyTexSubImage3D(fe,ne,ge,Be,pn+Et,_e,ve,he,ie):Y.copyTexSubImage2D(fe,ne,ge,Be,_e,ve,he,ie);Gt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Gt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else ji?q.isDataTexture||q.isData3DTexture?Y.texSubImage3D(fe,ne,ge,Be,pn,he,ie,ae,nn,zn,sn.data):yt.isCompressedArrayTexture?Y.compressedTexSubImage3D(fe,ne,ge,Be,pn,sn.width,sn.height,ae,nn,sn.data):Y.texSubImage3D(fe,ne,ge,Be,pn,he,ie,ae,nn,zn,sn):q.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,ne,ge,Be,he,ie,nn,zn,sn.data):q.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,ne,ge,Be,sn.width,sn.height,nn,sn.data):Y.texSubImage2D(Y.TEXTURE_2D,ne,ge,Be,he,ie,nn,zn,sn);Gt.pixelStorei(Y.UNPACK_ROW_LENGTH,Gn),Gt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Xe),Gt.pixelStorei(Y.UNPACK_SKIP_PIXELS,ds),Gt.pixelStorei(Y.UNPACK_SKIP_ROWS,Pn),Gt.pixelStorei(Y.UNPACK_SKIP_IMAGES,rr),ne===0&&yt.generateMipmaps===!0&&yt.mipmapsAutoUpdate===!0&&Y.generateMipmap(fe),Gt.unbindTexture()},this.initRenderTarget=function(q){Kt.get(q).__webglFramebuffer===void 0&&Qt.setupRenderTarget(q)},this.initTexture=function(q){q.isCubeTexture?Qt.setTextureCube(q,0):q.isData3DTexture?Qt.setTexture3D(q,0):q.isDataArrayTexture||q.isCompressedArrayTexture?Qt.setTexture2DArray(q,0):Qt.setTexture2D(q,0),Gt.unbindTexture()},this.resetState=function(){X=0,z=0,W=null,Gt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(t),e.unpackColorSpace=qe._getUnpackColorSpace()}};var Jp={type:"change"},_f={type:"start"},tm={type:"end"},ph=new vs,Qp=new si,ub=Math.cos(70*An.DEG2RAD),Nn=new at,mi=2*Math.PI,Je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xf=1e-6,mh=class extends Ma{constructor(t,e=null){super(t,e),this.state=Je.NONE,this.target=new at,this.cursor=new at,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ws.ROTATE,MIDDLE:Ws.DOLLY,RIGHT:Ws.PAN},this.touches={ONE:Xs.ROTATE,TWO:Xs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new at,this._lastQuaternion=new ri,this._lastTargetPosition=new at,this._quat=new ri().setFromUnitVectors(t.up,new at(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vs,this._sphericalDelta=new Vs,this._scale=1,this._panOffset=new at,this._rotateStart=new Bt,this._rotateEnd=new Bt,this._rotateDelta=new Bt,this._panStart=new Bt,this._panEnd=new Bt,this._panDelta=new Bt,this._dollyStart=new Bt,this._dollyEnd=new Bt,this._dollyDelta=new Bt,this._dollyDirection=new at,this._mouse=new Bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=db.bind(this),this._onPointerDown=fb.bind(this),this._onPointerUp=pb.bind(this),this._onContextMenu=bb.bind(this),this._onMouseWheel=xb.bind(this),this._onKeyDown=_b.bind(this),this._onTouchStart=yb.bind(this),this._onTouchMove=vb.bind(this),this._onMouseDown=mb.bind(this),this._onMouseMove=gb.bind(this),this._interceptControlDown=Sb.bind(this),this._interceptControlUp=Mb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Je.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Jp),this.update(),this.state=Je.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Nn.copy(e).sub(this.target),Nn.applyQuaternion(this._quat),this._spherical.setFromVector3(Nn),this.autoRotate&&this.state===Je.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=mi:n>Math.PI&&(n-=mi),s<-Math.PI?s+=mi:s>Math.PI&&(s-=mi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Nn.setFromSpherical(this._spherical),Nn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let l=Nn.length();o=this._clampDistance(l*this._scale);let a=l-o;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),r=!!a}else if(this.object.isOrthographicCamera){let l=new at(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=a!==this.object.zoom;let c=new at(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),o=Nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ph.origin.copy(this.object.position),ph.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ph.direction))<ub?this.object.lookAt(this.target):(Qp.setFromNormalAndCoplanarPoint(this.object.up,this.target),ph.intersectPlane(Qp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>xf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xf||this._lastTargetPosition.distanceToSquared(this.target)>xf?(this.dispatchEvent(Jp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?mi/60*this.autoRotateSpeed*t:mi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Nn.setFromMatrixColumn(e,0),Nn.multiplyScalar(-t),this._panOffset.add(Nn)}_panUp(t,e){this.screenSpacePanning===!0?Nn.setFromMatrixColumn(e,1):(Nn.setFromMatrixColumn(e,0),Nn.crossVectors(this.object.up,Nn)),Nn.multiplyScalar(t),this._panOffset.add(Nn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Nn.copy(s).sub(this.target);let r=Nn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,l=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mi*this._rotateDelta.x/e.clientHeight),this._rotateUp(mi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mi*this._rotateDelta.x/e.clientHeight),this._rotateUp(mi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(o,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Bt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function fb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function db(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function pb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(tm),this.state=Je.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function mb(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ws.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Je.DOLLY;break;case Ws.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Je.ROTATE}break;case Ws.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Je.PAN}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(_f)}function gb(i){switch(this.state){case Je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function xb(i){this.enabled===!1||this.enableZoom===!1||this.state!==Je.NONE||(i.preventDefault(),this.dispatchEvent(_f),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(tm))}function _b(i){this.enabled!==!1&&this._handleKeyDown(i)}function yb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Xs.ROTATE:if(this.enableRotate===!1){this.state=Je.NONE;break}this._handleTouchStartRotate(i),this.state=Je.TOUCH_ROTATE;break;case Xs.PAN:if(this.enablePan===!1){this.state=Je.NONE;break}this._handleTouchStartPan(i),this.state=Je.TOUCH_PAN;break;default:this.state=Je.NONE}break;case 2:switch(this.touches.TWO){case Xs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Je.TOUCH_DOLLY_PAN;break;case Xs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Je.TOUCH_DOLLY_ROTATE;break;default:this.state=Je.NONE}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(_f)}function vb(i){switch(this._trackPointer(i),this.state){case Je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Je.NONE}}function bb(i){this.enabled!==!1&&i.preventDefault()}function Sb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Mb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ae={w:1316,d:944},Zs=-28,Un=205,xh=260,_h=[[0,0,1316,32],[0,0,32,944],[1284,0,1316,944],[0,912,383.5,944],[351,862,383.5,944],[351,862,965.5,894],[932.5,862,965.5,944],[932.5,912,1316,944],[217,32,227,402],[217,364.5,227,552],[32,211.5,217,221.5],[557,32,567,364.5],[867,32,877,364.5],[217,364.5,877,392],[32,552,965.5,579],[351,579,361.5,912],[607.5,579,617.5,862],[804,579,814,862],[814,715.5,965.5,725],[954.5,552,965.5,862],[556,579,607.5,616]],Sr=[[217,37,227,117],[217,402,227,492],[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579],[698,552,798.5,579],[814,552,903.5,579],[607.5,767,617.5,857],[804,730,814,800],[698.5,862,798,894]],Mr=[{id:"wejsciowe",hinge:[792.5,862],closed:[-1,0],swing:[0,-1],w:88.5,exterior:!0},{id:"kotlownia",hinge:[617.5,852],closed:[0,-1],swing:[1,0],w:80,glass:0},{id:"wiatrolap",hinge:[704,552],closed:[1,0],swing:[0,-1],w:89,glass:0},{id:"wc",hinge:[899,552],closed:[-1,0],swing:[0,-1],w:80.5,glass:2},{id:"pokoj_pd",hinge:[345.5,579],closed:[-1,0],swing:[0,1],w:80,glass:5},{id:"sypialnia",hinge:[266,364.5],closed:[1,0],swing:[0,-1],w:80,glass:5},{id:"pokoj_pn",hinge:[783,364.5],closed:[-1,0],swing:[0,-1],w:80,glass:5},{id:"garderoba",hinge:[227,42],closed:[0,1],swing:[1,0],w:70,glass:5},{id:"lazienka",hinge:[227,406.5],closed:[0,1],swing:[1,0],w:80,glass:2}],js={id:"spizarnia",x:800,y0:726,y1:804,travel:72,open:.25,glass:5},Xn=[{id:"sypialnia",rect:[297,0,437,32],z0:0,z1:230,outer:"n",depth:19,sashes:["sypialnia_l","sypialnia_p"]},{id:"pokoj_pn",rect:[637,0,777,32],z0:90,z1:230,outer:"n",depth:19,sashes:["pokoj_pn_l","pokoj_pn_p"]},{id:"salon",rect:[946,0,1215,32],z0:0,z1:230,outer:"n",depth:16,sashes:["salon",null],psk:!0},{id:"jadalnia",rect:[1284,426.5,1316,517],z0:0,z1:230,outer:"e",depth:19,sashes:["jadalnia"]},{id:"lazienka",rect:[0,301,32,421],z0:160,z1:230,outer:"w",depth:19,sashes:["lazienka"]},{id:"pokoj_pd",rect:[121.5,912,261.5,944],z0:90,z1:230,outer:"s",depth:19,sashes:["pokoj_pd_l","pokoj_pd_p"]},{id:"kotlownia",rect:[452.5,862,542.5,894],z0:90,z1:210,outer:"s",depth:19,sashes:["kotlownia"]},{id:"kuchnia",rect:[1054,912,1194,944],z0:93,z1:230,outer:"s",depth:19,sashes:["kuchnia_l","kuchnia_p"]}],Li=[{id:"garderoba",name:"Garderoba",floor:"panel",rect:[32,32,217,211.5],view:125,progi:[[217,37,227,117]]},{id:"lazienka",name:"Łazienka",floor:"jasny",rect:[32,221.5,217,552],label:[168,520],progi:[[217,402,227,492]]},{id:"sypialnia",name:"Sypialnia",floor:"panel",rect:[227,32,557,364.5],label:[318,335]},{id:"pokoj_pn",name:"Pokój",floor:"panel",rect:[567,32,867,364.5],label:[622,341]},{id:"salon",name:"Salon",floor:"gres",rect:[877,32,1284,364.5]},{id:"jadalnia",name:"Jadalnia",floor:"gres",rect:[877,364.5,1284,579],poly:[[877,364.5],[1284,364.5],[1284,579],[965.5,579],[965.5,552],[877,552]]},{id:"kuchnia",name:"Kuchnia",floor:"gres",rect:[965.5,579,1284,912],view:180},{id:"przedpokoj",name:"Przedpokój",floor:"gres",rect:[227,392,877,552],progi:[[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579]]},{id:"pokoj_pd",name:"Pokój",floor:"panel",rect:[32,579,351,912],label:[292,700]},{id:"kotlownia",name:"Kotłownia",floor:"beton",rect:[361.5,579,607.5,862]},{id:"wiatrolap",name:"Wiatrołap",floor:"marmur",rect:[617.5,579,804,862],label:[718,752],progi:[[698,552,798.5,579],[607.5,767,617.5,857]]},{id:"wc",name:"WC",floor:"bialy",rect:[814,579,954.5,715.5],label:[848,594],progi:[[814,552,903.5,579]]},{id:"spizarnia",name:"Spiżarnia",floor:"marmur",rect:[814,725,954.5,862],view:-125,progi:[[804,730,814,800]]}],nm=[{room:"wc",n:"s",at:579,span:[814,954.5],joint:879.5,door:[814,903.5]},{room:"wc",n:"n",at:715.5,span:[814,954.5],joint:889},{room:"wc",n:"e",at:814,span:[579,715.5],joint:640.5},{room:"wc",n:"w",at:954.5,span:[579,715.5],joint:640.5}],Oa={room:"wc",rect:[936.5,579.4,954.1,667],h:120},gi={room:[814,579,954.5,715.5],toilet:{wall:936.5,y:635,len:52,width:36,top:43},flush:{w:24,h:17,z:102},vanity:{rect:[825,677.5,873,715.1],bottom:30,top:86},shelf:{rect:[920,687,951,713],h:78,trays:[10,38,66]},mirror:{x:851,z:171,r:24,hook:221,wall:715.5},plafon:{x:884,y:647,r:15},wallArt:{y:637,z:172,w:26,h:28}},ti={room:[227,32,557,364.5],walls:[{n:"s",at:32,span:[227,557],color:10984902,open:[297,437,230]},{n:"n",at:364.5,span:[227,557],color:10984902,open:[261.5,351]},{n:"e",at:227,span:[32,364.5],color:10984902,open:[37,117]},{n:"w",at:557,span:[32,364.5],color:10984902}],bed:{y:212,w:180,len:200,head:6},stand:{w:45,d:38,h:42},stands:[[336,1],[88,-1]],chest:{y0:146,y1:282,d:40,h:86},tv:{w:110,h:63},rug:[274,150,338,290],curtains:{rod:[250,492],z:244,panels:[[256,312],[424,486]]},picture:{x:462,z:165,w:23,h:31},switches:[[362,378],[388,396]],chandelier:{x:392,y:198,canopy:19,power2:25,power1:14,adapt:.02,pendants:{sypialnia_2:[[-11,8,82],[12,5,52]],sypialnia_1:[[0,-12,68]]}}},Ze={room:[567,32,867,364.5],walls:[{n:"s",at:32,span:[567,867],color:10263714,open:[637,777,230,90]},{n:"n",at:364.5,span:[567,867],color:12826296,open:[698,788]},{n:"e",at:567,span:[32,364.5],color:12826296},{n:"w",at:867,span:[32,364.5],color:10263714}],sofa:[568.5,112,656,312],desk:{rect:[646,45,786,107],h:74},chair:{x:712,y:126},wardrobe:{rect:[815,34,865.5,124],h:185},trolley:{rect:[832,129,864,161],h:80},chest:{rect:[821,167,865.5,281],h:85},shelf:{rect:[826,284,865.5,362],h:130},rug:[680,158,768,312],tables:{x:724,ys:[193,239],a:45,h:42},blind:{rod:[617,797],z:246,span:[626,788],bottom:160},clock:{y:228,z:185,r:18},poster:{y:216,z:200,w:34,h:46},tiles:{x:605,z:180,a:15,cells:[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3]],power:7},switches:[[655,663],[672,680]],lamp:{x:717,y:198,r:21,top:235,bottom:197,power:34,adapt:.012}},en={room:[32,579,351,912],walls:[{n:"s",at:579,span:[32,351],color:10726056,open:[261.5,351]},{n:"n",at:912,span:[32,351],color:10726056,open:[121.5,261.5,230,90]},{n:"e",at:32,span:[579,912],color:10726056},{n:"w",at:351,span:[579,912],color:2763056}],corner:{x:122,y:674,d:38,h:194},shelves:[[674.5,730],[821,876]],chest:{y0:730.5,y1:820.5,h:119.5},depth:37,tv:{w:85,h:56},desk:{rect:[122.5,581,241,657],h:72},chair:{x:193,y:678},posters:{xs:[156,188,220],z:168.3,w:29,h:40},switches:[[204,212],[227,235]],sofa:[242,766,350,911],graffiti:{y:826.5,z:160,w:100,h:70},rug:{x:172.5,y:830,r:51},table:{x:173,y:832,a:41,h:45},basket:{x:50,y:893},blind:{rod:[98,285],z:246,span:[110,273],bottom:160},strip:{x:349,y:910,power:9},lamp:{x:191.5,y:745,z:215,power:26,adapt:.012}},On={room:[32,221.5,217,552],walls:[{n:"s",at:221.5,span:[32,217],joint:37},{n:"e",at:32,span:[221.5,456],joint:251,open:[301,421,230,160]},{n:"e",at:32,span:[456,552],joint:462,dark:!0},{n:"n",at:552,span:[32,128],joint:38,dark:!0},{n:"n",at:552,span:[128,217],joint:128},{n:"w",at:217,span:[221.5,552],joint:312,open:[402,492]}],band:120,bath:{rect:[33,222.5,208,297],h:57},mixer:{x:128,shower:104,z:86},vanity:{rect:[170,303,216.5,391],bottom:33,top:78},mirror:{y:352,z:155,w:72,h:50},switches:[[299,307],[307.4,315.4]],cistern:{rect:[32.5,328,53,388],h:108},toilet:{y:358,len:53,width:37,top:43},paper:{x:62,y:397},rack:{rect:[34,410,66,444],h:80},shower:{rect:[33,462,123,551],h:5,glass:195,column:76},rug:[92,316,150,416],pendants:[[128,292],[128,470]],lamp:{x:128,y:384,z:200,power:30,adapt:.022}},li={room:[617.5,579,804,862],walls:[{n:"s",at:579,span:[617.5,804],color:8365499,open:[698,798.5]},{n:"n",at:862,span:[617.5,804],color:8365499,open:[698.5,798]},{n:"e",at:617.5,span:[579,862],color:8365499,open:[767,857]},{n:"w",at:804,span:[579,862],color:8365499,open:[730,800]}],cabinet:{rect:[618.5,581,656,627],h:206,split:166},bench:{y1:731,h:46,panel:204,rail:[160,177]},vase:{x:634,y:744},mats:{leaves:[710,584,788,626],entrance:[704,803,784,857]},charms:[[684,168],[658,163]],switches:[667,691],keys:{y0:818,y1:846,z:152},plafon:{x:711,y:712,r:21,power:32,adapt:.022}},Fa={room:[32,32,217,211.5],walls:[{n:"s",at:32,span:[32,217],color:11775655},{n:"n",at:211.5,span:[32,217],color:11775655},{n:"e",at:32,span:[32,211.5],color:11775655},{n:"w",at:217,span:[32,211.5],color:11775655,open:[37,117]}],facing:{rect:[32.5,33,91,133],h:201},left:{rect:[32.5,153,133,211],h:201},lamp:{x:146,y:104,z:203,power:26,adapt:.02}},yh={walls:[{n:"s",at:725,span:[814,954.5],color:10724776},{n:"n",at:862,span:[814,954.5],color:10724776},{n:"e",at:814,span:[725,862],color:10724776,open:[726,804]},{n:"w",at:954.5,span:[725,862],color:10724776}],racks:[{rect:[913,726.5,953,816.5],h:180,shelves:5,side:2},{rect:[863,820.5,953,860.5],h:180,shelves:5,side:3}],lamp:{x:884.25,y:793.5,power:1.05}},an={room:[877,32,1284,364.5],walls:[{n:"s",at:32,span:[877,1284],color:8368560,open:[946,1215,230]},{n:"e",at:877,span:[32,392],color:8368560},{n:"w",at:1284,span:[32,426.5],color:13026241}],tv:{y:180,z:130,w:145,h:83},cabinet:{y0:72,y1:292,d:42,z0:8,h:40,splits:[[156,163],[218,225]]},speakers:[[879,295,914,321],[879,45.5,914,71.5]],aquarium:{rect:[880,326,915,361],h:84,tank:38},curtains:{rod:[890,1272],z:245,panels:[[899,948],[1213,1262]]},sofa:{x0:1078,x1:1282,y0:46,y1:300,d:98},table:{x:1124,y:204,w:80,l:80,h:42},rug:{x:1124,y:204,r:50},clock:{y:186,z:172,r:40},ac:{y0:246,y1:346,z0:214,z1:244},strip:{x:1279,y:37,h:200,power:6},under:{power:4},tree:{x:1010,y:92,r:50,h:165},moose:[[932,61],[949,73]],gift:{x:938,y:104,w:21,h:21},bauble:{x:1e3,y:176,r:27},lamp:{x:1080,y:205,z:230,power:36,adapt:.008}},cs={walls:[{n:"w",at:1284,span:[426.5,579],color:13026241,open:[426.5,517,230]},{n:"e",at:965.5,span:[552,579],color:13026241},{n:"n",at:552,span:[877,965.5],color:10003376,open:[877,903.5]}],table:{x:1196,y:471.75,l:160,w:80,h:76},chairs:[1157,1235],seat:48,plant:{x:1196,y:471.75,r:21,h:27,leaves:22,blooms:1},floorPlant:{x:1200,y:624,r:42,h:82,leaves:34,blooms:4},pendants:{step:32,z:186,power2:.62,power1:.31}},ln={room:[965.5,579,1284,912],walls:[{n:"w",at:1284,span:[579,912],color:13026241},{n:"e",at:965.5,span:[579,912],color:13026241},{n:"n",at:912,span:[965.5,1284],color:13026241,open:[1054,1194,230,93]}],depth:60,top:94.5,thick:4,plinth:10,upper:{z0:149,z1:222,depth:35},towerH:230,south:{doors:[39,33,33,44.5,39]},east:{tower:[662,722],hob:[767,847],uppers:[722,767,847,911.5]},west:{end:687,split:787,sink:[772,850],bowl:[975,772,1021,816],uppers:[687,739.5,792,852,911.5]},display:{rect:[1244,627,1283.5,661.8],h:222},fridge:{at:[966.5,592,683.2],h:179,d:69,split:642.5},tops:{airfryer:{x:1086,y:886,turn:180},kettle:{x:1043,y:890,turn:180},coffee:{x:1256,y:883,turn:225},thermomix:{x:1006,y:885,turn:135},soda:{x:980,y:859,turn:90}},blind:{rod:[1023,1225],z:244,span:[1045,1204],bottom:163},stars:[[1049,196],[1072,150],[1095,199],[1118,151],[1141,201],[1164,149],[1187,197],[1210,152]].map(([i,t],e)=>[i,t,e%2===1]),pendant:{x:1124.75,y:744,z:186,a:8,h:50,power:.85},spots:{xs:[1032,1124.75,1217],y:872,power:.42}},im=["plakat_1","plakat_2","plakat_3","obraz","szalik","koszulka"],vh=["lustro_wc","sypialnia_2","sypialnia_1","panele_pn","pasek_pd","pasek_salon","pasek_rtv","choinka","domki","jadalnia_2","jadalnia_1","kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"],sm=[[383.5,894,932.5,951,-2.5],[383.5,951,932.5,979,-16.5]],em=(([i,,t])=>(i+t)/2)(Xn.find(i=>i.id==="salon").rect),Wn={x:[em-200,em+200],depth:400,top:Zs+14,board:14,gap:.5,thick:2.5},yf=Array.from({length:Math.floor(Wn.depth/(Wn.board+Wn.gap))},(i,t)=>{let e=-Wn.gap-t*(Wn.board+Wn.gap);return[e-Wn.board,e]}),Ba={x:[383.5,932.5],levels:[[894,952,0,-14,4],[952,981,-14,Zs,2]],skirting:8},ci={over:60,soffit:xh,fascia:297,pitch:30,chimney:[551,575,613,620],chimneyTop:596},En={x0:383.5,x1:932.5,y:894},gh=(i,t,e)=>Array.from({length:e},(n,s)=>i+(t-i)*s/(e-1)),wr=(()=>{let i=ci.over/2,t=gh(-i,Ae.w+i,4),e=-i,n=Ae.d+i,s=Ae.d/2;return[[t[0],n],[t[1],n],[t[2],n],[t[3],n],[t[3],s],[t[3],e],[t[2],e],[t[1],e],[t[0],e],[t[0],s]].map(([r,o],l)=>({n:l+1,x:r,y:o,group:[0,3,5,8].includes(l)?"halogen_rogi":"halogen_srodki"}))})(),rm=(()=>{let t=Ae.d+15,e=En.y+15,n=En.x1-15,s=En.x0+15;return[...gh(Ae.w+15,n,9).map(r=>({x:r,y:t})),...gh(n,s,12).map(r=>({x:r,y:e})),...gh(s,-15,9).map(r=>({x:r,y:t}))]})(),bh=(()=>{let i=[29,33,25,34,38,25,33,27,39,32,40,32,26,23,40,31,28,38,33,25,39,34],t=ci.over+3,e=[[-t,-t],[Ae.w+t,-t],[Ae.w+t,Ae.d+t],[-t,Ae.d+t]],n=[];return e.forEach(([s,r],o)=>{let[l,a]=e[(o+1)%4],c=Math.round(Math.hypot(l-s,a-r)/20);for(let h=0;h<c;h++)n.push({x:s+(l-s)*h/c,y:r+(a-r)*h/c,len:i[n.length%i.length]})}),n})(),qi=[{id:"taras",x:916,y:0,dir:-1,top:230},{id:"taras",x:1245,y:0,dir:-1,top:230},{id:"kinkiet_sypialnia",x:267,y:0,dir:-1,top:230},{id:"kinkiety_wejscie",x:668.5,y:894,dir:1,top:230},{id:"kinkiety_wejscie",x:828,y:894,dir:1,top:230}],za=["halogen_rogi","halogen_srodki","led_front","sople","taras","kinkiet_sypialnia","kinkiety_wejscie"],Sh=["wc","garderoba","salon","jadalnia","kuchnia","sypialnia","pokoj_pn","pokoj_pd","lazienka","wiatrolap","spizarnia"];{let i=(n,s)=>{for(let[r,o]of s){if(!Ce[n].includes(r))throw new Error(`Inna wersja three: ${n}`);Ce[n]=Ce[n].replaceAll(r,o)}},t="varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];",e=[["vPointShadowCoord[ i ]","( pointShadowMatrix[ i ] * vPointShadowWorld )"]];i("shadowmap_pars_vertex",[[t,"varying vec4 vPointShadowWorld;"]]),i("shadowmap_vertex",[["vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;","vPointShadowWorld = shadowWorldPosition;"]]),i("shadowmap_pars_fragment",[[t,`varying vec4 vPointShadowWorld;
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];`]]),i("lights_fragment_begin",e),i("shadowmask_pars_fragment",e)}function kn(i,t,e,n){let s=new va(16777215,0,1100,.45);return s.position.set(t,e,n),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{near:10,far:1100}),s.shadow.bias=-1e-4,s.shadow.normalBias=1,s.shadow.radius=3,s.shadow.autoUpdate=!1,s.visible=!1,i.add(s),{tint(r,o){s.color.setRGB(...r.map(l=>l/255),ue),s.intensity=o},refresh(){s.shadow.needsUpdate=!0},set(r,o,l){s.visible=r,s.color.setRGB(...o.map(a=>a/255),ue),s.intensity=l,s.shadow.needsUpdate=!0}}}function Mh(i){let t;return e=>{t??=[...new Set(i())].map(n=>[n,n.color.clone()]);for(let[n,s]of t)n.color.copy(s).multiplyScalar(e)}}var vf=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new In(n);return s.colorSpace=ue,s.anisotropy=8,s};function om({add:i,box:t,rod:e,mat:n}){let s=17,r=()=>(s=s*16807%2147483647)/2147483647,o=n(1776413,{roughness:.5}),l=n(13214546,{roughness:.3,metalness:.4}),a=(v,T,N,C,P,F,X)=>i(new De(v,T,N,28),C,P,F+N/2,X),c=(v,T,N,C,P,F=1,X=1,z=1)=>i(new Re(v,24,16).scale(F,X,z),T,N,C,P),h=(v,T,N,C,[P,F],X,z,W)=>{let I=[];for(let st=0;st<C;st++){let D=r()*Math.PI*2,nt=P+r()*(F-P),H=X*(.2+r()*.8),J=-Math.sin(D),k=Math.cos(D),it=rt=>[v+Math.cos(D)*(1+H*rt*rt),T+nt*(rt-.18*rt*rt*H/X),N+Math.sin(D)*(1+H*rt*rt)];for(let rt=0;rt<5;rt++){let dt=it(rt/5),xt=it((rt+1)/5),_t=z*(1-rt/5),Rt=z*(1-(rt+1)/5),lt=[dt[0]-J*_t,dt[1],dt[2]-k*_t],V=[dt[0]+J*_t,dt[1],dt[2]+k*_t],B=[xt[0]+J*Rt,xt[1],xt[2]+k*Rt],L=[xt[0]-J*Rt,xt[1],xt[2]-k*Rt];I.push(...lt,...V,...B,...lt,...B,...L)}}let G=new He;G.setAttribute("position",new me(I,3)),G.computeVertexNormals(),i(G,W)},u=n(5073724,{side:Te}),f=n(3360570,{side:Te}),[p,d,_,m]=gi.shelf.rect,[g,b,A]=gi.shelf.trays.map(v=>v+1),y=(d+m)/2;{let v=_-11;a(6,5,12,o,v,A,y),h(v,A+11,y,70,[38,72],13,.45,u);for(let[T,N,C]of[[7,-8,74],[-10,-4,70]])e([v,A+11,y],[v+T,A+C-8,y+N],.25,n(12167288)),c(2.4,n(15128244,{roughness:1}),v+T*1.08,A+C,y+N*1.08,1,3.6,1)}{let v=p+7.5;a(3.6,3.6,9,n(10119989,{roughness:.5}),v,A,y-3),a(3.9,3.9,12,n(14674154,{transparent:!0,opacity:.35,roughness:.1,depthWrite:!1}),v,A,y-3).castShadow=!1,a(2.6,2.6,2,n(12159573),v,A+12,y-3)}t([p+5,d+3,_-5,m-3],b,b+.8,n(5600636,{roughness:1})),a(4.6,3.8,7,o,(p+_)/2,b+.8,y),h((p+_)/2,b+7.5,y,26,[6,10],5,.8,f);{let v=p+9,T=y-5;a(3.2,2.8,5,o,v,g,T),e([v,g+5,T],[v+1,g+13,T],.3,u);for(let[N,C,P]of[[0,13,0],[-3,11,1],[3.5,12,-1],[1,16,1]])c(2.3,n(14256796,{roughness:.9}),v+N,g+C,T+P,1,.7,1),c(.8,n(11026268),v+N,g+C+1,T+P)}{let v=_-9,T=y+3;a(3.6,3.6,.6,o,v,g,T),i(new on(3.9,.3,8,40).rotateX(Math.PI/2),n(6253170,{roughness:.3}),v,g+1,T),c(5,n(3422011,{roughness:1}),v,g+4.9,T,1,.9,1)}{let{rect:[v,,T,N],top:C}=gi.vanity,P=(v+T)/2+12,F=N-5,X=new le({roughness:.3,map:vf(256,256,(z,W,I)=>{z.fillStyle="#19181a",z.fillRect(0,0,W,I);for(let G=0;G<7;G++){let st=r()*W,D=r()*I;z.beginPath(),z.moveTo(st,D);for(let nt=0;nt<6;nt++)z.lineTo(st+=(r()-.3)*50,D+=(r()-.4)*50);z.strokeStyle=G%3?"#b98f45":"#d8d2c8",z.lineWidth=1.5+r()*2.5,z.stroke()}})});a(3.4,3.4,13,X,P,C,F),a(1.4,1.4,2,l,P,C+13,F),a(.5,.5,3,l,P,C+15,F),e([P,C+18,F+1],[P,C+17.6,F-4],.6,l)}let[E,w,x]=Oa.rect,S=Oa.h,j=(E+x)/2;{let v=w+11;a(6.2,6.2,9,l,j,S,v),a(6.5,6.5,2,l,j,S+8,v);let T=S+10;t([j-3,v-3,j+3,v+3],T+.4,T+3.5,n(12618302,{roughness:.4})),t([j-3.4,v-3.4,j+3.4,v+3.4],T,T+8.5,n(15199726,{transparent:!0,opacity:.4,roughness:.1,depthWrite:!1})).castShadow=!1,a(1.6,1.6,2.5,n(13225168,{roughness:.25,metalness:.35}),j,T+8.5,v);for(let[N,C]of[[-3,-6],[2,-4],[3,1],[-2,4],[1,7]])e([j,T+3,v],[j+N,T+22,v+C],.22,n(12618318))}{let v=w+26,T=42,N=20,C=x-7,P=[[0,6],[3,9.5],[0,13],[31,13],[31,17],[T,9.5],[31,2],[31,6]],F=new Ee(P.map(G=>new Bt(...G))),X=G=>G.rotateY(-Math.PI/2),z=n(12853279,{roughness:.5});i(X(new ze(F,{depth:2,bevelEnabled:!1})),z,C,S,v),t([C-2,v+3,C,v+7],S,S+7,z),t([C-2,v+26,C,v+30],S,S+7,z);let W=new le({transparent:!0,roughness:.6,depthWrite:!1,map:vf(840,400,G=>{G.textAlign="center",G.lineJoin="round",G.strokeStyle="#c4201f",G.fillStyle="#f4efe8",G.font="italic bold 170px Georgia, serif",G.lineWidth=34,G.strokeText("Santa",330,142),G.fillText("Santa",330,142),G.font="bold 84px Arial, sans-serif",G.fillText("Stop here!",350,228)})});i(X(new Ve(T,N)),W,C-2.15,S+N/2,v+T/2).castShadow=!1;let I=n(16447212,{roughness:.3});for(let[G,st]of[[5,6.7],[11,6.7],[17,6.7],[23,6.7],[29,6.7],[32.4,4.6],[35.6,7],[38.8,9.5],[35.6,12],[32.4,14.4]])c(.7,I,C-2.3,S+st,v+G)}{let{y:v,z:T,w:N,h:C}=gi.wallArt,P=gi.room[0]+.5,F=new le({roughness:.8,map:vf(520,560,(W,I,G)=>{W.fillStyle="#27474a",W.fillRect(0,0,I,G),W.fillStyle="#d9bd8e",W.fillRect(10,10,I-20,G-20);let st=(H,J,k,it)=>{W.fillStyle=it;for(let rt of[0,Math.PI/4])W.save(),W.translate(H,J),W.rotate(rt),W.fillRect(-k,-k,2*k,2*k),W.restore()},D=46;for(let H=36;H<I-20;H+=D*.96)for(let J=36;J<G-20;J+=D*.97){if(H>80&&H<I-80&&J>80&&J<G-80)continue;let k=(Math.round(H/D)+Math.round(J/D))%2;st(H,J,13,k?"#1f5a60":"#8a6a45"),st(H,J,6,"#e7d1a8")}W.fillStyle="#e6cfa4",W.fillRect(74,74,I-148,G-148),W.strokeStyle="#9c7a4d",W.lineWidth=3,W.strokeRect(74,74,I-148,G-148);for(let H=130;H<G-100;H+=34)W.beginPath(),W.moveTo(78,H),W.lineTo(I-78,H),W.globalAlpha=.35,W.stroke(),W.globalAlpha=1;let nt=I/2;W.beginPath(),W.moveTo(nt-72,G-118),W.lineTo(nt-72,250),W.arc(nt,250,72,Math.PI,0),W.lineTo(nt+72,G-118),W.closePath(),W.fillStyle="#b4c1c7",W.fill(),W.lineWidth=12,W.strokeStyle="#2c2a28",W.stroke(),W.fillStyle="#6b4c2c",W.font="bold 34px Georgia, serif",W.textAlign="center",W.fillText("TUNISIA",nt,G-84)})}),X=W=>W*N/520,z=n(11571039);t([P,v-N/2,P+1.2,v+N/2],T-C/2,T+C/2,z),i(new Ve(N,C).rotateY(Math.PI/2),F,P+1.3,T,v).castShadow=!1,t([P+1.2,v-X(115),P+3.4,v+X(115)],T+C/2-X(150),T+C/2-X(112),n(3116966,{roughness:.6}));for(let[W,I]of[[-1,10119740],[1,2382430]]){let G=i(new Le(.4,X(250),X(72)).translate(0,0,W*X(36)),n(I),P+1.6,T-X(52),v+W*X(76));G.rotation.y=W*1.05}}}var wb=Array.from({length:13},(i,t)=>new se().setHSL(t/12,1,.55)),Eb=.62,Tb=34;function am({root:i,mat:t,wallHeight:e,ambient:n,surfaces:s=[]}){let r=new Map,o=(k,it)=>{let rt=t(k,it);return r.has(rt)||r.set(rt,rt.clone()),r.get(rt)},l=new we;l.userData.tap=["surface","wc"],i.add(l);let a=(k,it,rt=0,dt=0,xt=0,_t=l)=>{let Rt=new Ge(k,it);return Rt.position.set(rt,dt,xt),Rt.castShadow=Rt.receiveShadow=!0,_t.add(Rt),Rt},c=([k,it,rt,dt],xt,_t,Rt,lt)=>a(new Le(rt-k,_t-xt,dt-it),Rt,(k+rt)/2,(xt+_t)/2,(it+dt)/2,lt),h=([k,it,rt,dt],[xt,_t,Rt,lt],V,B,L)=>{let U=new Ee([[k,-it],[rt,-it],[rt,-dt],[k,-dt]].map(K=>new Bt(...K)));return U.holes.push(new wn([[xt,-_t],[Rt,-_t],[Rt,-lt],[xt,-lt]].map(K=>new Bt(...K)))),a(new ze(U,{depth:B-V,bevelEnabled:!1}).rotateX(-Math.PI/2),L,0,V)},u=(k,it,rt,dt,xt)=>{let _t=new at(...k),Rt=new at(...it),lt=a(new De(rt,rt,_t.distanceTo(Rt),12),dt,0,0,0,xt);return lt.position.copy(_t).add(Rt).multiplyScalar(.5),lt.quaternion.setFromUnitVectors(new at(0,1,0),Rt.sub(_t).normalize()),lt},f=o(15987180,{roughness:.25}),p=o(13225168,{roughness:.25,metalness:.35}),d=o(1776413,{roughness:.5});{let{wall:k,y:it,len:rt,width:dt,top:xt}=gi.toilet,_t=[],Rt=rt*.45;_t.push([0,-dt*.46]);for(let et=0;et<=24;et++){let ft=-Math.PI/2+Math.PI*et/24;_t.push([Rt+Math.cos(ft)*(rt-Rt),Math.sin(ft)*dt/2])}_t.push([0,dt*.46]);let lt=[[8,.5,.45],[14,.62,.62],[24,.82,.85],[32,.95,.97],[xt-5,.97,.98]],V=_t.length,B=[],L=[];for(let[et,ft,wt]of lt)for(let[ht,Y]of _t)B.push(k-ht*ft,et,it+Y*wt);for(let et=0;et<lt.length-1;et++)for(let ft=0;ft<V;ft++){let wt=et*V+ft,ht=et*V+(ft+1)%V;L.push(wt,ht,wt+V,ht,ht+V,wt+V)}for(let et=1;et<V-1;et++)L.push(0,et+1,et);let U=new He;U.setAttribute("position",new me(B,3)),U.setIndex(L),U.computeVertexNormals(),a(U,o(15987180,{roughness:.25,side:Te}));let K=(et,ft,wt)=>a(new ze(new Ee(_t.map(([ht,Y])=>new Bt(k-1.5-ht*et,-(it+Y*et)))),{depth:wt,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}).rotateX(-Math.PI/2),f,0,ft);K(.96,xt-4.4,1.2),K(.97,xt-1.6,1.4);let tt=gi.flush;c([k-1,it-tt.w/2,k,it+tt.w/2],tt.z-tt.h/2,tt.z+tt.h/2,p),c([k-1.5,it-tt.w/2+2,k-1,it+2.6],tt.z-tt.h/2+2,tt.z+tt.h/2-2,d),c([k-1.5,it+3.2,k-1,it+tt.w/2-2],tt.z-tt.h/2+2,tt.z+tt.h/2-2,d)}{let{rect:[k,it,rt,dt],bottom:xt,top:_t}=gi.vanity,Rt=(k+rt)/2,lt=[k+5,it+4.5,rt-5,dt-10],V=o(3420984,{roughness:.3});h([k+1,it+1,rt-1,dt],lt,xt,_t-4,V),h([k,it,rt,dt],lt,_t-4,_t,f);let B=new Le(lt[2]-lt[0],11,lt[3]-lt[1]);a(B,o(15987180,{roughness:.25,side:Vn}),(lt[0]+lt[2])/2,_t-5.6,(lt[1]+lt[3])/2).castShadow=!1,a(new De(2.6,2.6,.8,24),p,Rt,_t-10.6,(lt[1]+lt[3])/2),c([k+1,it+.8,rt-1,it+1.1],_t-16.3,_t-15.7,d),u([Rt-8,_t-19,it-1],[Rt+8,_t-19,it-1],.6,p);for(let L of[-7,7])u([Rt+L,_t-19,it-1],[Rt+L,_t-19,it+1],.4,p);a(new De(2.2,2.4,9,20),p,Rt,_t+4.5,dt-5),u([Rt,_t+6,dt-5],[Rt,_t+5,dt-16],1.1,p),u([Rt,_t+9.5,dt-5],[Rt,_t+12,dt-11],.8,p)}{let{rect:[k,it,rt,dt],h:xt,trays:_t}=gi.shelf,Rt=o(13082472,{roughness:.6}),lt=1.8;for(let V of[k,rt-lt])c([V,it,V+lt,it+lt],0,xt-lt,Rt),c([V,dt-lt,V+lt,dt],0,xt-lt,Rt),c([V,it,V+lt,dt],xt-lt,xt,Rt);for(let V of _t){let B=[k+lt,it+1,rt-lt,dt-1];c(B,V,V+1,d),h(B,[B[0]+1,B[1]+1,B[2]-1,B[3]-1],V+1,V+6,d)}}let _=new we;_.userData.tap=["lamp","lustro_wc"],_.userData.wall=[1,gi.mirror.wall],i.add(_);let{x:m,z:g,r:b,hook:A,wall:y}=gi.mirror,E=b-2.6,w=E-.7,x=2.4,S=5,j=k=>k.rotateY(Math.PI);a(new De(b-.6,b-.6,x-.2,64).rotateX(Math.PI/2),d,m,g,y-x/2,_),a(j(new Gi(E,96)),o(11846087,{roughness:.12}),m,g,y-x,_);let v=new Ee().absarc(0,0,b,0,Math.PI*2);v.holes.push(new wn().absarc(0,0,E,0,Math.PI*2,!0)),a(new ze(v,{depth:S-x+.2,bevelEnabled:!1,curveSegments:64}),d,m,g,y-S,_);let T=new De(w,E,S-x-.3,96,1,!0).rotateX(Math.PI/2);T.setAttribute("color",new me(new Float32Array(T.attributes.position.count*3).fill(1),3)),a(T,new rn({vertexColors:!0,toneMapped:!1,side:Te}),m,g,y-(S+x)/2+.1,_).castShadow=!1;for(let k of[-1,1])u([m,A,y-1.5],[m+k*b*.86,g+b*.5,y-1.5],.6,d,_);a(new De(2.4,2.4,4,24).rotateX(Math.PI/2),d,m,A,y-2,_);let N=document.createElement("canvas");N.width=N.height=256;let C=N.getContext("2d"),P=new In(N);P.colorSpace=ue;let F=new Ge(j(new Gi(w,96)),new rn({map:P,transparent:!0,depthWrite:!1,toneMapped:!1}));F.position.set(m,g,y-x-.15),_.add(F);let X=(k,it,rt=1)=>{let dt=it?[new se().setRGB(...it.map(L=>L/255),ue)]:wb,xt=L=>{let U=L*(dt.length-1),K=Math.min(Math.floor(U),Math.max(0,dt.length-2));return dt.length===1?dt[0]:dt[K].clone().lerp(dt[K+1],U-K)},_t=T.attributes.color,Rt=T.attributes.position,lt=new se(14276562);for(let L=0;L<_t.count;L++){let U=k?xt((Math.atan2(Rt.getY(L),Rt.getX(L))/(2*Math.PI)+1)%1):lt;_t.setXYZ(L,U.r,U.g,U.b)}if(_t.needsUpdate=!0,F.visible=k,!k)return;C.globalCompositeOperation="source-over",C.clearRect(0,0,256,256);let V=C.createConicGradient(Math.PI,128,128);for(let L=0;L<=12;L++)V.addColorStop(L/12,`#${xt(L/12).getHexString()}`);C.fillStyle=V,C.fillRect(0,0,256,256),C.globalCompositeOperation="destination-in";let B=C.createRadialGradient(128,128,0,128,128,128);B.addColorStop(0,"rgba(0,0,0,.03)"),B.addColorStop(.55,"rgba(0,0,0,.12)"),B.addColorStop(.82,"rgba(0,0,0,.42)"),B.addColorStop(1,"rgba(0,0,0,1)"),C.fillStyle=B,C.fillRect(0,0,256,256),F.material.opacity=.35+.65*rt,P.needsUpdate=!0};X(!1),om({add:a,box:c,rod:u,mat:o});let{x:z,y:W,r:I}=gi.plafon,G=new le({color:16052974,roughness:.4,transparent:!0,opacity:.45,emissive:0}),st=a(new De(I,I-1.5,6,48),G,z,e-4,W);st.castShadow=!1,st.userData.tap=["room","wc"];let D=a(new on(I,.9,10,64).rotateX(Math.PI/2),o(16052974,{roughness:.4}),z,e-1,W);D.castShadow=!1,D.userData.tap=["room","wc"];let nt=kn(i,z,e-12,W),H=Mh(()=>[...r.values(),...s]);return{setLamp:X,setPlafon:(k,it,rt=1)=>{nt.set(k,it,Tb*(.3+.7*rt)),H(k?n.eye("wc",1/Eb-1):1),G.emissive.setRGB(...it.map(dt=>dt/255),ue),G.emissiveIntensity=k?.6+.6*rt:0,G.opacity=k?.8:.45},refreshShadows:nt.refresh}}var ka=new at;function Di(i,t,e,n,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),a=Math.PI/4;ka.copy(t),ka[n]=0,ka.normalize();let c=.5*o/(o+l),h=1-ka.angleTo(i)/a;return Math.sign(ka[e])===1?h*c:l/(o+l)+c+c*(1-h)}var hs=class i extends Le{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let a=new at,c=new at,h=new at(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,d=u.length/6,_=new at,m=.5/o;for(let g=0,b=0;g<u.length;g+=3,b+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(a.x)+c.x*r,u[g+1]=h.y*Math.sign(a.y)+c.y*r,u[g+2]=h.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/d)){case 0:_.set(1,0,0),p[b+0]=Di(_,c,"z","y",r,n),p[b+1]=1-Di(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),p[b+0]=1-Di(_,c,"z","y",r,n),p[b+1]=1-Di(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),p[b+0]=1-Di(_,c,"x","z",r,t),p[b+1]=Di(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),p[b+0]=1-Di(_,c,"x","z",r,t),p[b+1]=1-Di(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),p[b+0]=1-Di(_,c,"x","y",r,t),p[b+1]=1-Di(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),p[b+0]=Di(_,c,"x","y",r,t),p[b+1]=1-Di(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function lm(i,t){try{let e=new Intl.DateTimeFormat("en-GB",{hour:"numeric",minute:"numeric",hourCycle:"h23",timeZone:t}).formatToParts(i);return["hour","minute"].map(n=>+e.find(s=>s.type===n).value)}catch{return[i.getHours(),i.getMinutes()]}}var cm=(i,t)=>[i,t].map(e=>String(e).padStart(2,"0")).join(":");var We=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new In(n);return s.colorSpace=ue,s.anisotropy=8,s},Ab={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111",":":"000010000010000"},Ai=new rn({colorWrite:!1,depthWrite:!1});function ei({root:i,mat:t,wallHeight:e,room:n}){let s=new Map,r=[],o=(T,N)=>{let C=t(T,N);return s.has(C)||s.set(C,C.clone()),s.get(C)},l=(T,N={})=>{let C=new le({map:T,emissiveMap:T,emissive:0,roughness:.95,...N});return r.push(C),C},a=new we;a.userData.tap=["surface",n],i.add(a);let c=(T,N,C=0,P=0,F=0,X=a)=>{let z=new Ge(T,N);return z.position.set(C,P,F),z.castShadow=z.receiveShadow=!0,X.add(z),z},h=(...T)=>{for(let N of T)N.userData.tap=["room",n],N.castShadow=!1},u=([T,N,C,P],F,X,z,W=0,I=a)=>c(W?new hs(C-T,X-F,P-N,4,W):new Le(C-T,X-F,P-N),z,(T+C)/2,(F+X)/2,(N+P)/2,I),f=(T,N,C,P,F,X,z,W)=>c(new De(T,N,C,28),P,F,X+C/2,z,W),p=(T,N,C,P,F)=>{let X=new at(...T),z=new at(...N),W=c(new De(C,C,X.distanceTo(z),8),P,0,0,0,F);return W.position.copy(X).add(z).multiplyScalar(.5),W.quaternion.setFromUnitVectors(new at(0,1,0),z.sub(X).normalize()),W},d=(T,N,C,P,F,X,z,W)=>{let I=new Re(1,40,24),G=I.attributes.position,st=nt=>Math.sign(nt)*Math.abs(nt)**.45;for(let nt=0;nt<G.count;nt++){let H=G.getX(nt),J=G.getY(nt),k=G.getZ(nt),it=Math.hypot(H,k)||1,rt=Math.max(Math.abs(H),Math.abs(k))/it||1,dt=H/it*it**.6/rt**.8,xt=k/it*it**.6/rt**.8;G.setXYZ(nt,dt*T/2,st(J)*Math.abs(J)**.35*C/2,xt*N/2),I.attributes.uv.setXY(nt,dt/2+.5,xt/2+.5)}I.computeVertexNormals();let D=c(I,P,F,X,z);return D.rotation.z=W,D},_=([T,N,C,P],F,X,z,W,I,G)=>{let st=(H,J,k)=>{let it=new H,[rt,dt,xt,_t]=[T+J,N+J,C-J,P-J];return it.moveTo(rt+k,dt),it.lineTo(xt-k,dt),it.quadraticCurveTo(xt,dt,xt,dt+k),it.lineTo(xt,_t-k),it.quadraticCurveTo(xt,_t,xt-k,_t),it.lineTo(rt+k,_t),it.quadraticCurveTo(rt,_t,rt,_t-k),it.lineTo(rt,dt+k),it.quadraticCurveTo(rt,dt,rt+k,dt),it},D=(H,J,k)=>c(new ze(H,{depth:k-J,bevelEnabled:!1,curveSegments:10}).rotateX(Math.PI/2),G,0,k,0);D(st(Ee,.4,I),F,z);let nt=st(Ee,0,I);return nt.holes.push(st(wn,W,Math.max(I-W*.4,1))),D(nt,F,X)},m=T=>{let N=o(12169896,{roughness:.7});for(let{n:C,at:P,span:[F,X],open:z,color:W,tile:I,joint:G=F}of T){let st=I||o(W,{roughness:.95,side:Te}),D=z?.[3]||0,nt=C==="n"||C==="s",H=C==="s"||C==="e"?1:-1,J=e-.2,k=[[F,0]];z&&!D&&k.push([z[0],0],[z[0],z[2]??Un],[z[1],z[2]??Un],[z[1],0]),k.push([X,0],[X,J],[F,J]);let it=K=>K.map(tt=>new Bt(...tt)),rt=new Ee(it(k));D&&rt.holes.push(new wn(it([[z[0],D],[z[0],z[2]],[z[1],z[2]],[z[1],D]])));let dt=new Ii(rt),{position:xt,normal:_t,uv:Rt}=dt.attributes,lt=P+H*.4;for(let K=0;K<xt.count;K++){let tt=xt.getX(K),et=xt.getY(K);I&&Rt.setXY(K,(tt-G)/I.userData.w,et/I.userData.h),nt?(xt.setXYZ(K,tt,et,lt),_t.setXYZ(K,0,0,H)):(xt.setXYZ(K,lt,et,tt),_t.setXYZ(K,H,0,0))}(C==="n"||C==="e")&&dt.index.array.reverse();let V=[nt?1:0,P],B=c(dt,st);B.castShadow=!1,B.userData.wall=V;let L=(K,tt,et,ft,wt,ht)=>{let[Y,Wt]=[P,P+H*et].sort((Zt,Gt)=>Zt-Gt),Vt=u(nt?[K,Y,tt,Wt]:[Y,K,Wt,tt],ft,wt,ht);Vt.castShadow=!1,Vt.userData.wall=V};if(L(F,X,2.5,e-5,e-.3,o(15855596,{roughness:.45})),I)continue;let U=8;for(let[K,tt]of z&&!D?[[F,z[0]-U],[z[1]+U,X]]:[[F,X]])tt>K&&L(K,tt,1.4,.3,6,N)}},g=(T,N,C,P)=>c(new ze(new Ee(T.map(F=>new Bt(...F))),{depth:C-N,bevelEnabled:!1}).rotateX(Math.PI/2),P,0,C,0),b=(T,N,C,P,F,X,z,W,I=1.5)=>{let G=T==="s"||T==="e"?1:-1,st=T==="s"||T==="n",[D,nt]=[N+G*.5,N+G*2].sort((k,it)=>k-it);u(st?[C-F/2,D,C+F/2,nt]:[D,C-F/2,nt,C+F/2],P-X/2,P+X/2,z);let H=new Ve(F-2*I,X-2*I).rotateY({s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[T]),J=N+G*2.1;c(H,W,st?C:J,P,st?J:C).castShadow=!1},A=(T,N)=>{let C=new we;return C.userData.wall=[T,N],a.add(C),C},y=({rod:[T,N],z:C,span:[P,F],bottom:X},z,W,I,G)=>{let st=A(1,z),D=z+W*9,nt=C-9,H=(nt-X)/3;p([T,C,D],[N,C,D],1.1,G,st);for(let J of[T,N])c(new Re(2.4,14,10),G,J,C,D,st);for(let J=0;J<9;J++){let k=P+3+(F-P-6)*J/8;u([k-2.5,D-1.3,k+2.5,D+1.3],nt-.5,C+1.3,I,0,st)}for(let J=0;J<3;J++)u([P,D-.6-J*.5,F,D+.6+J*.5],nt-(J+1)*H+.4,nt-J*H,I,0,st);u([P,D-2.6,F,D+2.6],X-3,X+4,I,1.2,st)},E=(T,N,C)=>{u([T-3,C-11,T+3,C+11],N,N+7.6,o(15855596,{roughness:.45}),1);let P=We(128,40,()=>{});c(new Ve(20,6).rotateY(Math.PI/2),new rn({map:P,toneMapped:!1}),T+3.1,N+3.8,C).castShadow=!1;let F=(X,z)=>{let W=P.image.getContext("2d");W.fillStyle="#05070c",W.fillRect(0,0,128,40),W.fillStyle="#31b8ff",[...cm(X,z)].forEach((I,G)=>[...Ab[I]].forEach((st,D)=>st==="1"&&W.fillRect(16+G*20+D%3*5,7+Math.floor(D/3)*5,4,4))),W.fillStyle="#ff4a3d",W.fillRect(100,34,18,3),P.needsUpdate=!0};return F(12,0),F},w=(T,N,C,P,F=29)=>{for(let X=0;X<5;X++){let z=X*1.2566+.3,W=T+Math.cos(z)*F,I=N+Math.sin(z)*F;p([T,12,N],[W,7.5,I],1.8,C),c(new Re(3,12,10),P,W,3.4,I)}f(2.4,2.4,32,C,T,10,N)},x=()=>[...s.values(),...r],S;return{track:T=>(r.push(T),T),group:a,onWall:A,isLamp:h,mat:o,textured:l,add:c,tub:_,box:u,cyl:f,rod:p,cushion:d,prism:g,picture:b,blind:y,pixelClock:E,starBase:w,paintWalls:m,materials:x,respond:(T,N,C=[])=>{S??=[...x().map(P=>[P,P.color.clone(),!0]),...C.map(P=>[P,P.color.clone(),!1])];for(let[P,F,X]of S)P.color.copy(F).multiplyScalar(T),X&&P.emissive.copy(F).multiply(N)}}}var Ni=(i,t)=>{let e=new se(0,0,0),n=new se;for(let{on:s,rgb:r,power:o}of i)s&&e.add(n.setRGB(...r.map(l=>l/255),ue).multiplyScalar(o*t));return e};function hm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let{onWall:r,mat:o,textured:l,add:a,box:c,cyl:h,rod:u,cushion:f,paintWalls:p,pixelClock:d,materials:_}=ei({root:i,mat:t,wallHeight:e,room:"sypialnia"}),m=23,g=()=>(m=m*16807%2147483647)/2147483647,b=o(15855596,{roughness:.45}),A=o(4396863,{roughness:.12,metalness:.15}),y=o(12896203,{roughness:.3,metalness:.4}),E=o(1513242,{roughness:.35}),[w,x,S,j]=ti.room;p(ti.walls);{let{y:st,w:D,len:nt,head:H}=ti.bed,J=st-D/2,k=st+D/2,it=S-H,rt=it-nt;c([rt-4,J-4,it,J],12,36,b),c([rt-4,k,it,k+4],12,36,b),c([rt-4,J,rt,k],12,36,b),c([rt+6,J+6,it-6,k-6],.3,12,E),c([rt,J,it,k],20,50,o(8358540,{roughness:1}),5),c([it,J+9,S-1,k-9],12,96,A);for(let tt of[J-5,k-9])c([it-1,tt,S-.5,tt+14],.3,98,b);let dt=(tt,et,ft,wt)=>{tt.fillStyle="#7d62a8";for(let ht=0;ht<6;ht++)tt.save(),tt.translate(et,ft),tt.rotate(ht*Math.PI/3),tt.beginPath(),tt.ellipse(wt*.6,0,wt*.55,wt*.22,0,0,7),tt.fill(),tt.restore()},xt=tt=>We(1024,640,(et,ft,wt)=>{let ht=0;for(let[Y,Wt,Vt]of tt){et.fillStyle=Wt,et.fillRect(ht*ft,0,(Y-ht)*ft+1,wt);let Zt=(Y-ht)*ft;if(Vt)for(let Gt=0;Gt<Vt;Gt++){let ee=ht*ft+Zt*(.15+g()*.7),Kt=wt*(Gt+.2+g()*.6)/Vt;et.strokeStyle=Vt>6?"rgba(70,52,92,.75)":"rgba(80,50,110,.6)",et.lineWidth=2,et.beginPath(),et.moveTo(ee,Kt),et.quadraticCurveTo(ee+(g()-.5)*90,Kt+60,ht*ft+Zt*(.2+g()*.6),Math.min(wt,Kt+130)),et.stroke(),Vt>6?dt(et,ee,Kt,20+g()*9):(et.fillStyle="#d9c9ea",et.beginPath(),et.ellipse(ee,Kt,9,4,g()*3,0,7),et.fill())}ht=Y}et.globalAlpha=.025;for(let Y=0;Y<40;Y++)et.fillStyle=g()<.5?"#000":"#fff",et.beginPath(),et.ellipse(g()*ft,g()*wt,30+g()*130,6+g()*16,g()*3,0,7),et.fill();et.globalAlpha=1}),_t="#33285c",Rt="#a77fc0",B=l(xt([[.1,_t],[.32,Rt,5],[.58,"#4c3a58"],[.86,"#e9e1da",9],[1,_t]])),L=it-38,U=rt-3;for(let[tt,et]of[[J-7,st-.5],[st+.5,k+7]]){let ft=L-U,wt=et-tt,ht=new hs(ft,26,wt,6,7),Y=ht.attributes.position;for(let Wt=0;Wt<Y.count;Wt++){let Vt=Y.getX(Wt)/ft,Zt=Y.getZ(Wt)/wt;ht.attributes.uv.setXY(Wt,.5-Vt,.5-Zt)}a(ht,B,(U+L)/2,48,(tt+et)/2)}let K=l(We(128,128,tt=>{tt.fillStyle=Rt,tt.fillRect(0,0,128,128),tt.fillStyle=_t,tt.fillRect(0,78,128,50)}));for(let tt of[-1,1])f(46,74,16,K,it-22,58,st+tt*45,.35)}let v=(st,D,nt,H)=>{let J=o(4864562),k=o(11545186,{roughness:.7,side:Te});h(2.6,2,12,o(14279910,{transparent:!0,opacity:.5,roughness:.1,depthWrite:!1}),st,D,nt).castShadow=!1;let it=[st,D+2,nt];for(let rt=1;rt<=7;rt++){let dt=[st+Math.sin(rt*.9)*3-rt*.7,D+2+H*rt/7,nt+Math.cos(rt*1.3)*3];if(u(it,dt,.3,J),it=dt,rt>2)for(let xt=0;xt<5;xt++){let _t=xt*1.257+rt;a(new Re(2,10,6).scale(1,.35,.7),k,dt[0]+Math.cos(_t)*2,dt[1],dt[2]+Math.sin(_t)*2).rotation.set(.4,-_t,.3)}}};for(let[st,D]of ti.stands){let{w:nt,d:H,h:J}=ti.stand,k=S-1-H,it=st-nt/2,rt=st+nt/2;c([k+1.6,it,S-1,rt],2,J-2,b),c([k-.5,it-.5,S-1,rt+.5],J-2,J,b),c([k,it+.4,k+1.6,rt-.4],J/2+.3,J-2.4,A),c([k,it+.4,k+1.6,rt-.4],2.4,J/2-.3,b);for(let Rt of[J*.73,J*.28])u([k-1.6,Rt,st-8],[k-1.6,Rt,st+8],.6,y);let dt=S-17,xt=st-D*3;h(5,5.5,1.5,b,dt,J,xt),h(.7,.7,7,y,dt,J+1.5,xt),h(8,5.5,13,o(15327437,{roughness:.9}),dt,J+8,xt),v(S-9,J,st+D*15,34);let _t=c([S-32,st+D*8-6,S-30.6,st+D*8+6],J,J+17,D>0?o(15129796):o(3811874));if(_t.rotation.z=-.15,D<0){let Rt=S-27,lt=st+14;h(3.6,3.6,.6,E,Rt,J,lt),a(new on(3.9,.3,8,40).rotateX(Math.PI/2),o(6253170,{roughness:.3}),Rt,J+1,lt),a(new Re(5,28,18).scale(1,.9,1),o(3422011,{roughness:1}),Rt,J+4.9,lt)}}let T;{let{y0:st,y1:D,d:nt,h:H}=ti.chest,J=w+1.5,k=J+nt,it=D-st,rt=it*.33;c([J,st,k-1.8,D],2,H-2,b),c([J,st-.6,k+.6,D+.6],H-2,H,b);for(let[V,B]of[[st,st+rt],[D-rt,D]]){c([k-1.8,V+.3,k,B-.3],2.4,H-2.4,b);let L=(V+B)/2;u([k+1.8,H-13,L-9],[k+1.8,H-13,L+9],.7,y)}let dt=(H-4.8)/4;for(let V=0;V<4;V++){c([k-1.8,st+rt+.3,k,D-rt-.3],2.4+V*dt+.3,2.4+(V+1)*dt-.3,A);let B=2.4+(V+.72)*dt,L=(st+D)/2;u([k+1.8,B,L-10],[k+1.8,B,L+10],.7,y)}let xt=(st+D)/2,_t=J+14,{w:Rt,h:lt}=ti.tv;c([_t-2,xt-Rt/2,_t+1.6,xt+Rt/2],H+7,H+7+lt,E),c([_t+1.6,xt-Rt/2+1,_t+1.8,xt+Rt/2-1],H+8.5,H+6+lt,o(723984,{roughness:.12}));for(let V of[-1,1])u([_t,H+7,xt+V*12],[_t+15,H+.8,xt+V*30],.8,y),u([_t,H+7,xt+V*12],[_t-9,H+.8,xt+V*26],.8,y);c([k-25,xt-24,k-2,xt+24],H,H+.4,o(2828846,{roughness:1})),T=d(k-11,H+.4,xt)}{let st=We(256,512,(D,nt,H)=>{D.fillStyle="#6d4660",D.fillRect(0,0,nt,H);for(let J=0;J<9e3;J++)D.fillStyle=["rgba(150,108,134,.5)","rgba(62,34,54,.5)","rgba(112,72,98,.6)"][J%3],D.fillRect(g()*nt,g()*H,2,3)});c(ti.rug,.4,2.2,l(st,{roughness:1}),.8)}{let{rod:[st,D],z:nt,panels:H}=ti.curtains,J=r(1,x),k=x+11,it=o(15328993,{roughness:1,side:Te});u([st,nt,k],[D,nt,k],1.2,y,J);for(let rt of[st,D])a(new Re(2.2,16,12),y,rt,nt,k,J);for(let[rt,dt]of H){let xt=Math.round((dt-rt)/11),_t=new Ve(dt-rt,nt+2,xt*10,1),Rt=_t.attributes.position;for(let lt=0;lt<Rt.count;lt++)Rt.setZ(lt,Math.sin((Rt.getX(lt)/(dt-rt)+.5)*xt*Math.PI*2)*(Rt.getY(lt)>0?3.6:4.8));_t.computeVertexNormals(),a(_t,it,(rt+dt)/2,(nt+4)/2+1,k,J)}}{let{x:st,z:D,w:nt,h:H}=ti.picture,J=l(We(128,176,k=>{k.fillStyle="#e6dcd0",k.fillRect(0,0,128,176),k.fillStyle="rgba(120,80,104,.8)";for(let[it,rt,dt]of[[60,60,9],[34,104,12],[98,96,9],[84,136,12]])k.beginPath(),k.ellipse(it,rt,dt,dt*.55,.3,0,7),k.fill()}));c([st-nt/2,j-2,st+nt/2,j-.5],D-H/2,D+H/2,o(11041605,{roughness:.4})),a(new Ve(nt-3,H-3).rotateY(Math.PI),J,st,D,j-2.1).castShadow=!1;for(let[k,it]of ti.switches)c([k,j-1.6,it,j-.4],101,109,b)}let{x:N,y:C,canopy:P,pendants:F}=ti.chandelier,X=new le({color:10984075,roughness:.5,transparent:!0,opacity:.35,depthWrite:!1}),z=[a(new De(P,P,3,48),X,N,e-3,C),a(new on(P,.7,8,64).rotateX(Math.PI/2),o(10984075),N,e-3,C)];for(let st of z)st.castShadow=!1,st.raycast=()=>{};let W=(()=>{let st=[[-11,5.5],[-5,8],[2,8],[8,6],[11,3.5]],D=7,nt=(J,k)=>{let it=(k+J%2/2)/D*Math.PI*2;return new at(Math.cos(it)*st[J][1],st[J][0],Math.sin(it)*st[J][1])},H=[];for(let J=0;J<st.length;J++)for(let k=0;k<D;k++)H.push([nt(J,k),nt(J,k+1)]),J+1<st.length&&H.push([nt(J,k),nt(J+1,k)],[nt(J,k),nt(J+1,J%2?k+1:k-1)]);return H})(),I={};for(let[st,D]of[["sypialnia_2",ti.chandelier.power2],["sypialnia_1",ti.chandelier.power1]]){let nt=new we;nt.userData.tap=["lamp",st],i.add(nt);let H=new le({color:14203274,roughness:.4,emissive:0}),J=new le({color:15921128,roughness:.4,emissive:0}),k=F[st];for(let[rt,dt,xt]of k){let _t=N+rt,Rt=C+dt,lt=e-xt;u([_t,e-4,Rt],[_t,lt+11,Rt],.25,o(13617858),nt).castShadow=!1;let V=new Kn(new De(.38,.38,1,5),H,W.length),B=new Mn;W.forEach(([L,U],K)=>{B.position.copy(L).add(U).multiplyScalar(.5),B.scale.set(1,L.distanceTo(U),1),B.quaternion.setFromUnitVectors(new at(0,1,0),U.clone().sub(L).normalize()),B.updateMatrix(),V.setMatrixAt(K,B.matrix)}),V.position.set(_t,lt,Rt),nt.add(V),a(new Re(12,12,8),Ai,_t,lt,Rt,nt).castShadow=!1,a(new Re(4.2,20,14),J,_t,lt,Rt,nt).castShadow=!1}let it=rt=>k.reduce((dt,xt)=>dt+xt[rt],0)/k.length;I[st]={bulb:kn(i,N+it(0),e-it(2),C+it(1)),cage:H,glow:J,power:D,on:!1}}let G=Mh(()=>[..._(),s]);return{setTime:T,refreshShadows(){for(let st of Object.values(I))st.bulb.refresh()},setLamp(st,D,nt,H=1){let J=I[st];J.on=D,J.bulb.set(D,nt,J.power*(.3+.7*H)),J.glow.emissive.setRGB(...nt.map(it=>it/255),ue),J.cage.emissive.copy(J.glow.emissive),J.glow.emissiveIntensity=D?1:0,J.cage.emissiveIntensity=D?.35:0;let k=Object.values(I).reduce((it,rt)=>it+(rt.on?rt.power:0),0);G(k?n.eye("sypialnia",k*ti.chandelier.adapt):1)}}}var um=["sypialnia_2","sypialnia_1"];function us(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new He;a.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+h);h+=i[f].attributes.position.count}a.setIndex(u)}for(let h in r){let u=fm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][f]);let d=fm(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(d)}}}return a}function fm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?ai:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),l=new fi(o,e,n),a=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=a/e;for(let f=0,p=h.count;f<p;f++)for(let d=0;d<e;d++){let _=h.getComponent(f,d);l.setComponent(f+u,d,_)}}else o.set(h.array,a);a+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var Rb=new Float64Array(1),Uw=new Int32Array(Rb.buffer);function dm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=41,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:h,box:u,cyl:f,rod:p,cushion:d,picture:_,blind:m,starBase:g,paintWalls:b,respond:A}=ei({root:i,mat:t,wallHeight:e,room:"pokoj_pn"}),[y,E,w,x]=Ze.room,S=a(15724011,{roughness:.5}),j=a(14924206,{roughness:.6}),v=a(1776672,{roughness:.55}),T=a(12172223,{roughness:.3,metalness:.4}),N=a(13608563,{roughness:.6});b(Ze.walls);{let[lt,V,B,L]=Ze.sofa,U=c(We(64,128,(et,ft,wt)=>{for(let ht=0;ht<wt;ht++){let Y=Math.abs(Math.sin(ht/wt*Math.PI*4))**.6;et.fillStyle=`rgb(${34+44*Y},${40+48*Y},${52+54*Y})`,et.fillRect(0,ht,ft,1)}et.globalAlpha=.1;for(let ht=0;ht<40;ht++)et.fillStyle=o()<.5?"#000":"#cfd6e6",et.fillRect(o()*ft,o()*wt,12,5)}),{roughness:1});U.map.wrapS=U.map.wrapT=Sn;let K=et=>{let{position:ft,uv:wt}=et.geometry.attributes;for(let ht=0;ht<ft.count;ht++)wt.setXY(ht,ft.getZ(ht)/60,(ft.getX(ht)-ft.getY(ht))/13);return et};K(u([lt+2,V,B,L],2,42,U,4)),K(u([lt+2,V+5,lt+17,L-5],40,74,U,5));let tt=(V+L)/2;for(let et of[-1,1])K(d(50,82,20,U,lt+27,63,tt+et*42,-1.2)),K(h(new dr(11,52,8,20).rotateZ(Math.PI/2),U,lt+52,52,tt+et*((L-V)/2-12)))}{let{rect:[lt,V,B,L],h:U}=Ze.desk;u([lt,V,B,L],U-2.5,U,v,1);for(let Zt of[lt+20,B-20])u([Zt-3.5,V+2,Zt+3.5,L-2],.4,3.5,v),u([Zt-4,V+25,Zt+4,V+33],3,U-2,v);let K=lt+23,tt=V+28,et=17,ft=[];f(et+3,et+4,1.5,S,K,U,tt),f(et,et-1,10,S,K,U+1.5,tt);for(let Zt=0;Zt<14;Zt++){let Gt=Zt/14*Math.PI*2,ee=(Kt,Qt)=>new at(Math.cos(Gt)*Kt,Qt,Math.sin(Gt)*Kt);ft.push(new Jn(new Ei([ee(et-1,11),ee(et-1,28),ee(et-1,44),ee(et*.8,53),ee(et*.4,58),ee(1,60)]),14,.22,4))}for(let Zt=14;Zt<46;Zt+=4)ft.push(new on(et-1,.18,4,32).rotateX(Math.PI/2).translate(0,Zt,0));h(us(ft.map(Zt=>Zt.toNonIndexed())),S,K,U,tt),f(4,5,3,S,K,U+59,tt),p([K-et+1,U+24,tt],[K+et-1,U+24,tt],.7,N);let wt=B-38,ht=V+22;f(7,7.5,1.5,S,wt,U,ht),p([wt,U+1,ht],[wt,U+32,ht],1,S),u([wt-20,ht-2.5,wt+2,ht+2.5],U+31,U+33,S,.8);let Y=Zt=>a(Zt,{transparent:!0,opacity:.85,roughness:.25});[15186123,15116740,10476754].forEach((Zt,Gt)=>u([B-25,V+4,B-4,V+32],U+Gt*9,U+Gt*9+8.4,Y(Zt),1));let Wt=93,Vt=E-1;u([691,Vt-5,701,Vt+5],Wt,Wt+14,a(16053490,{transparent:!0,opacity:.8})),h(new Ss(8,7,4).rotateY(Math.PI/4),S,696,Wt+17.5,Vt),f(.8,.8,8,N,724,Wt,Vt);for(let Zt=0;Zt<4;Zt++)u([715+Zt*2,Vt-.8,733-Zt*2,Vt+.8],Wt+7+Zt*6,Wt+13+Zt*6,S);u([752,Vt-6,772,Vt+6],Wt,Wt+16,a(14258096)),[8367690,14205258,13194828,15328474].forEach((Zt,Gt)=>u([754+Gt*4,Vt-4,757+Gt*4,Vt+4],Wt+1,Wt+24-Gt*2,a(Zt)))}{let{x:lt,y:V}=Ze.chair;g(lt,V,S,S),u([lt-22,V-22,lt+22,V+20],42,49,a(14258069,{roughness:.9}),3);let B=u([lt-20,V+20,lt+20,V+24],56,96,S,1.9);B.rotation.x=.12,u([lt-3,V+14,lt+3,V+24],42,60,S);for(let L of[-1,1])p([lt+L*21,45,V],[lt+L*26,64,V],1,S),u([lt+L*26-2.5,V-12,lt+L*26+2.5,V+10],64,66.5,S,1);h(new De(14,11,34,28,1,!0),a(2237223,{side:Te}),Ze.desk.rect[2]-42,17.5,Ze.desk.rect[1]+22)}let C=(lt,V,B)=>{p([lt,V,B],[lt-3,V,B],.8,j),h(new Re(2,14,10).scale(.6,1,1),S,lt-3.4,V,B)},P=([lt,V,B,L],U)=>{u([lt-1.5,V-1,B,L+1],U-2.5,U,j);for(let K of[V,L-4])for(let tt of[lt,B-5])u([tt,K,tt+5,K+4],.3,U-2.5,S)},F=a(9276298),X=(lt,V,B,L,U)=>{u([lt+.5,V,lt+1.5,B],L,U,F),u([lt,V+.4,lt+1.4,B-.4],L+.4,U-.4,S)};{let lt=Ze.wardrobe.rect,V=Ze.wardrobe.h,[B,L,U,K]=lt,tt=(L+K)/2;P(lt,V),u([B+1.5,L+1,U,K-1],9,V-2.5,S),X(B+.3,L+4,tt,35,V-6),X(B+.3,tt,K-4,35,V-6),X(B+.3,L+4,K-4,12,32),u([B,L+4,B+1.5,K-4],32,34,j);for(let et of[-1,1])C(B,98,tt+et*6),C(B,22,tt+et*26)}{let lt=Ze.chest.rect,V=Ze.chest.h,[B,L,U,K]=lt,tt=(L+K)/2;P(lt,V),u([B+1.5,L+1,U,K-1],9,V-2.5,S);for(let[Y,Wt]of[[L+4,tt],[tt,K-4]])for(let[Vt,Zt]of[[31,55],[55,V-4]])X(B+.3,Y,Wt,Vt,Zt),C(B,(Vt+Zt)/2,(Y+Wt)/2);X(B+.3,L+4,K-4,11,28),u([B,L+4,B+1.5,K-4],28,30,j);for(let Y of[-1,1])C(B,19,tt+Y*28);let et=104,ft=new Ee;ft.moveTo(-et/2,0),ft.lineTo(et/2,0),ft.lineTo(et/2,62),ft.bezierCurveTo(et/2-14,74,34,62,24,72),ft.bezierCurveTo(12,84,-12,84,-24,72),ft.bezierCurveTo(-34,62,-et/2+14,74,-et/2,62),h(new ze(ft,{depth:1.8,bevelEnabled:!1,curveSegments:20}).rotateY(-Math.PI/2),S,U-3,V,tt).userData.keep=!0;let wt=new Gi(1,48).scale(17,23,1).rotateY(-Math.PI/2);h(wt,a(11450818,{roughness:.08,metalness:.35}),U-5,V+40,tt);let ht=[15316899,15785082,12034012,9422746,15986664,14252175];for(let Y of[-1,1]){u([U-18,tt+Y*(et/2)-.8,U-4,tt+Y*(et/2)+.8],V,V+60,S);for(let Wt of[16,34,50]){h(new De(13,13,1.4,20,1,!1,Y>0?Math.PI:-Math.PI/2,Math.PI/2),S,U-5,V+Wt,tt+Y*(et/2-1));for(let Vt=0;Vt<2;Vt++){let Zt=7+o()*5;f(1.5,1.6,Zt,a(ht[Math.floor(o()*6)],{roughness:.4}),U-8-Vt*3,V+Wt+.7,tt+Y*(et/2-4-Vt*3))}}}for(let[Y,Wt]of[[-34,15255245],[4,2763310],[30,15044533]])u([U-28,tt+Y-8,U-16,tt+Y+8],V,V+7,a(Wt),1)}{let lt=Ze.shelf.rect,V=Ze.shelf.h,[B,L,U,K]=lt;P(lt,V),u([U-1.5,L,U,K],9,V-2,S);for(let et of[L,K-1.8])u([B,et,U,et+1.8],6,V-2,S);for(let et of[30,62,84,106])u([B+1,L,U,K],et-2,et,S);X(B+.3,L+4,K-4,10,27);for(let et of[-1,1])C(B,18,(L+K)/2+et*20);u([B+5,L+5,U-4,L+36],30,52,a(2068374),2),u([B+5,L+40,U-4,K-5],30,52,a(9083445),2);for(let et=0;et<13;et++){let ft=12+o()*7;u([U-22,L+6+et*3.4,U-4,L+9+et*3.4],62,62+ft,a([6000442,13589068,4157360,15058250,14253992][et%5]))}[[84,15380934,12],[84,15786692,40],[106,15770938,10],[106,6268632,38],[106,13208122,56]].forEach(([et,ft,wt])=>u([U-28,L+wt,U-6,L+wt+15],et,et+12,a(ft),1.5));let tt=new we;tt.position.set(B+20,V,(L+K)/2),tt.rotation.y=-.3,l.add(tt),u([-1.5,-36,1.5,36],4,47,v,1,tt),u([-7,-12,7,12],0,1,v,0,tt),u([-1,-3,1,3],1,5,v,0,tt),u([-1.8,-34.5,-1.5,34.5],6,45.5,a(723984,{roughness:.12}),0,tt)}{let{rect:[lt,V,B,L],h:U}=Ze.trolley;for(let K of[lt,B-2])for(let tt of[V,L-2])u([K,tt,K+2,tt+2],.3,U,N);for(let K of[10,38,66]){u([lt+1,V+1,B-1,L-1],K,K+1.5,S);for(let tt of[V+1,L-2.4])u([lt+1,tt,B-1,tt+1.4],K,K+10,S);for(let tt of[lt+1,B-2.4])u([tt,V+1,tt+1.4,L-1],K,K+10,S)}u([lt+6,V+5,B-6,L-6],11.5,26,a(14197705),1),u([lt+6,V+5,B-6,L-6],39.5,52,a(14276826),1),[[15311807,9,9],[10121144,20,12],[15326411,13,22]].forEach(([K,tt,et])=>h(new Re(6,18,14),a(K,{roughness:1}),lt+tt,74,V+et))}{let lt=c(We(256,420,(ht,Y,Wt)=>{ht.fillStyle="#a2a4a6",ht.fillRect(0,0,Y,Wt);for(let Vt=0;Vt<700;Vt++)ht.fillStyle=Vt%2?"rgba(200,202,204,.13)":"rgba(112,115,119,.12)",ht.beginPath(),ht.ellipse(o()*Y,o()*Wt,6+o()*14,3+o()*6,o()*3,0,7),ht.fill()}),{roughness:1});u(Ze.rug,.4,3,lt,1.2);let{x:V,ys:B,a:L,h:U}=Ze.tables,K=L/2,tt=c(We(256,256,ht=>{ht.fillStyle="#d9c3a4",ht.fillRect(0,0,256,256),ht.strokeStyle="rgba(140,110,78,.4)",ht.lineWidth=1.6;for(let Y=5;Y<128;Y+=6)ht.beginPath(),ht.arc(128,128,Y,0,7),ht.stroke()}));B.forEach((ht,Y)=>{u([V-K,ht-K,V+K,ht+K],U-1.8,U,v),u([V-K,ht-K,V+K,ht+K],3,4.8,v);for(let Vt of[-1,1])u([V-K,ht+Vt*(K-.9)-.9,V+K,ht+Vt*(K-.9)+.9],3,U,v);let Wt=Y?ht+K:ht-K;for(let Vt=0;Vt<9;Vt++)u([V-K+1+Vt*5,Wt-.7,V-K+4+Vt*5,Wt+.7],3.5,U-2,N);f(20,20,.7,tt,V,U,ht)});let et=B[0]-2,ft=[10230847,13187688,11740238];f(3.4,2.8,15,a(14674670,{transparent:!0,opacity:.45,roughness:.1,depthWrite:!1}),V,U+.7,et).castShadow=!1;for(let ht=0;ht<7;ht++){let Y=ht?6:0,Wt=ht*1.047,Vt=V+Math.cos(Wt)*Y,Zt=et+Math.sin(Wt)*Y,Gt=U+(ht?24:27);p([V,U+3,et],[Vt,Gt,Zt],.3,a(5143109)),h(new mr(4,1),a(ft[ht%3],{roughness:.9,flatShading:!0}),Vt,Gt,Zt)}let wt=c(We(64,64,ht=>{ht.fillStyle="#f0ead9",ht.fillRect(0,0,64,64);for(let Y=0;Y<26;Y++){ht.fillStyle=["#2f62b5","#c23a3a","#2f9c77"][Y%3];let Wt=Y*2.4,Vt=6+Y;ht.fillRect(29+Math.cos(Wt)*Vt,29+Math.sin(Wt)*Vt,6,6)}}));f(5.5,5.5,1.4,wt,V,U+.7,B[1])}let z={};{let lt=c(We(512,128,(ft,wt,ht)=>{ft.fillStyle="#efe6e6",ft.fillRect(0,0,wt,ht);for(let Y=0;Y<15;Y++){let Wt=18+Y*34,Vt=26+Y%3*36;if(ft.fillStyle=["#eba9b8","#cfe3dc","#f0d9b5"][Y%3],Y%3){ft.beginPath();for(let Zt=0;Zt<10;Zt++){let Gt=Zt*Math.PI/5,ee=Zt%2?4:9;ft.lineTo(Wt+Math.sin(Gt)*ee,Vt-Math.cos(Gt)*ee)}ft.fill()}else ft.beginPath(),ft.moveTo(Wt,Vt-12),ft.quadraticCurveTo(Wt+4,Vt+2,Wt+15,Vt+10),ft.lineTo(Wt-15,Vt+10),ft.quadraticCurveTo(Wt-4,Vt+2,Wt,Vt-12),ft.fill()}}));m(Ze.blind,E,1,lt,T);let{y:V,z:B,r:L}=Ze.clock,U=a(13214285,{roughness:.3,metalness:.5}),K=c(We(256,256,ft=>{for(let wt=0;wt<16;wt++)ft.fillStyle=wt%2?"#e3bcc0":"#f4efee",ft.fillRect(wt*16,0,16,256);ft.fillStyle="#a8843a",ft.font="600 26px system-ui, sans-serif",ft.textAlign="center",ft.textBaseline="middle";for(let wt=1;wt<=12;wt++)ft.fillText(wt,128+Math.sin(wt*Math.PI/6)*100,128-Math.cos(wt*Math.PI/6)*100)}));h(new Gi(L-.6,48).rotateY(Math.PI/2),K,y+2.4,B,V).castShadow=!1,h(new De(L,L,1.8,48).rotateZ(Math.PI/2),U,y+1.4,B,V),h(new on(L,.9,10,56).rotateY(Math.PI/2),U,y+2.4,B,V);for(let[ft,wt]of[["h",8],["m",12.5]])z[ft]=h(new De(.35,.35,wt,8).translate(0,wt/2,0),U,y+3,B,V);let tt=Ze.poster,et=c(We(192,264,(ft,wt,ht)=>{ft.fillStyle="#efe3df",ft.fillRect(0,0,wt,ht),ft.fillStyle="#8d8763",ft.fillRect(16,18,wt-32,ht-36),ft.fillStyle="#241f1c";for(let Y=0;Y<150;Y++)ft.beginPath(),ft.ellipse(22+o()*(wt-44),24+o()*(ht-48),4+o()*4,3+o()*3,o()*3,0,7),ft.fill();ft.fillStyle="#e6b6cf",ft.font="700 27px system-ui, sans-serif",ft.textAlign="center",["MORE","AMOUR","AND","BISOUS","PLEASE"].forEach((Y,Wt)=>ft.fillText(Y,wt/2,68+Wt*38))}));_("w",w,tt.y,tt.z,tt.w,tt.h,a(14857908,{roughness:.6}),et,2.5);for(let[ft,wt]of Ze.switches)u([ft,x-1.6,wt,x-.4],101,109,S)}let W=new we;W.userData.tap=["lamp","panele_pn"],i.add(W);let I=new le({color:15329510,roughness:.5,emissive:0});for(let[lt,V]of Ze.tiles.cells){let{x:B,z:L,a:U}=Ze.tiles;u([B+lt*U+.15,x-2.4,B+(lt+1)*U-.15,x-.5],L+V*U+.15,L+(V+1)*U-.15,I,.4,W).castShadow=!1}u([Ze.tiles.x+1,x-2.4,Ze.tiles.x+7,x-.5],Ze.tiles.z-4,Ze.tiles.z,S);let{x:G,y:st,r:D,top:nt,bottom:H}=Ze.lamp,J=new we,k=a(15132650,{roughness:.5,side:Te,flatShading:!0}),it=a(11777209,{roughness:.5,side:Te,flatShading:!0});{i.add(J),J.userData.tap=["room","pokoj_pn"];let lt=14,V=4,B=(K,tt)=>{let et=(K+tt%2/2)/lt*Math.PI*2;return[Math.cos(et)*D,H+(nt-H)*tt/V,Math.sin(et)*D]},L=[],U=[];for(let K=0;K<V;K++)for(let tt=0;tt<lt;tt++){let et=K%2;L.push(...B(tt,K),...B(tt+et,K+1),...B(tt+1,K)),U.push(...B(tt,K+1),...B(tt+1,K+1),...B(tt+1-et,K))}for(let[K,tt]of[[L,k],[U,it]]){let et=new He;et.setAttribute("position",new me(K,3)),et.computeVertexNormals(),h(et,tt,G,0,st,J)}f(4,4,7,S,G,e-7.5,st,J).castShadow=!1,p([G,nt-12,st],[G,e-5,st],.4,S,J).castShadow=!1}let rt=new le({color:16052974,roughness:.4,emissive:0}),dt=H+13;h(new Re(4.5,20,14),rt,G,dt,st,J).castShadow=!1;let xt={bulb:kn(i,G,dt,st),on:!1,rgb:[255,255,255],power:0},_t={bulb:kn(i,Ze.tiles.x+28,Ze.tiles.z+22,x-16),on:!1,rgb:[255,255,255],power:0},Rt=(lt,V,B,L,U,K)=>{Object.assign(lt,{on:L,rgb:U,power:B*(.3+.7*K)}),lt.bulb.set(L,U,lt.power),V.emissive.setRGB(...U.map(et=>et/255),ue),V.emissiveIntensity=L?.4+.6*K:0;let tt=[xt,_t].reduce((et,ft)=>et+(ft.on?ft.power:0),0);A(tt?n.eye("pokoj_pn",tt*Ze.lamp.adapt):1,Ni([xt,_t],.006),[s])};return{setTime(lt,V){z.m.rotation.x=-V*Math.PI/30,z.h.rotation.x=-(lt%12+V/60)*Math.PI/6},refreshShadows(){xt.bulb.refresh(),_t.bulb.refresh()},setCeiling(lt,V,B=1){Rt(xt,rt,Ze.lamp.power,lt,V,B)},setTiles(lt,V,B=1){Rt(_t,I,Ze.tiles.power,lt,V,B)}}}function pm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=77,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:h,box:u,cyl:f,rod:p,prism:d,picture:_,blind:m,pixelClock:g,starBase:b,paintWalls:A,respond:y}=ei({root:i,mat:t,wallHeight:e,room:"pokoj_pd"}),[E,w,x,S]=en.room,j=a(15526630,{roughness:.5}),v=a(5592410,{roughness:.6}),T=a(3618362,{roughness:.6}),N=a(1579292,{roughness:.5}),C=a(11117723,{roughness:.35,metalness:.4}),P=a(13181995,{roughness:.8}),F=a(2377375,{roughness:.8});A(en.walls);let X={},z=new oi(new Uint8Array([214,212,207,255]),1,1);z.colorSpace=ue,z.needsUpdate=!0;let W=(B,L)=>(X[B]={material:c(z,L)}).material,I=E+.8,G=I+en.depth;for(let[B,[L,U]]of en.shelves.entries()){let K=en.corner.h,tt=(L+U)/2;u([I,L,I+1.5,U],2,K-2,T);for(let ft of[L,U-1.8])u([I,ft,G-1.5,ft+1.8],.3,K-2,v);u([I,L-.4,G+.8,U+.4],K-2.5,K,v);let et=[42,78,122,155];for(let ft of et)u([I,L+1,G-2,U-1],ft-2,ft,v);u([G-2,L+.4,G,U-.4],2,40,j),u([G,tt-15,G+2.4,tt+15],30,36,T),et.forEach((ft,wt)=>{let ht=L+5;for(;ht<U-8;){let Y=B?2+o()*2:5+o()*7,Wt=B?16+o()*8:5+o()*13;u([I+6,ht,I+(B?20:17+o()*9),ht+Y],ft,ft+Wt,a((B?[2303534,13059901,15328474,3112847,14197306,3495055]:[7303799,5016133,9067062,3895216,14251823,12172480])[Math.floor(o()*6)])),ht+=Y+(B?.3:2+o()*6),B&&o()<.07*(wt+1)&&(ht+=9)}})}let st,D=(B,L,U,K,tt,et,ft)=>{let wt=(L+U)/2,ht=(tt-K)/et;for(let[Y,Wt]of[[L,wt],[wt,U]])for(let Vt=0;Vt<et;Vt++)u([Y+.3,ft,Wt-.3,ft+1.8],K+Vt*ht+.35,K+(Vt+1)*ht-.35,j,0,B)},nt=(B,L,U)=>{let K=new we;return K.position.set(B,0,L),K.rotation.y=U,l.add(K),K};{let{y0:B,y1:L,h:U}=en.chest,K=(B+L)/2,tt=(L-B)/2;u([I,B,G-2,L],.3,U-2.5,T),u([I,B,G+.8,L],U-2.5,U,v);let et=nt(G-2,K,Math.PI/2);D(et,-tt,tt,2,U-3,3,0);for(let ht of[-1,1])u([ht*4-3.4,1.8,ht*4+3.4,4],61,93,T,0,et);let ft=I+14,wt=en.tv;u([ft-2,K-wt.w/2,ft+1.6,K+wt.w/2],U+5,U+5+wt.h,N,1),u([ft-9,K-22,ft+11,K+22],U,U+1.2,N),u([ft-1.5,K-5,ft+1,K+5],U+1,U+6,N),u([ft+1.6,K-wt.w/2+3,ft+1.8,K+wt.w/2-3],U+9,U+2+wt.h,a(723984,{roughness:.1})),st=g(G-9,U,K+2)}{let{x:B,y:L,d:U,h:K}=en.corner,tt=E+.8,et=w+.8,ft=tt+U,wt=[[tt,et],[B,et],[B,et+U],[ft,L],[tt,L]];d(wt,.3,K-2.5,T),d(wt.map(([Kt,Qt])=>[Kt+(Kt>tt?.8:0),Qt]),K-2.5,K,v);let ht=ft,Y=L,Wt=B,Vt=et+U,Zt=Math.hypot(Wt-ht,Vt-Y),Gt=nt((ht+Wt)/2,(Y+Vt)/2,Math.atan2(Y-Vt,Wt-ht));D(Gt,-Zt/2+.6,Zt/2-.6,2,K-3,5,0);for(let Kt of[-1,1])u([Kt*4-3.4,1.8,Kt*4+3.4,4],62,93,T,0,Gt);let ee=(Kt,Qt,R,M,ot,vt)=>{let ct=new Ve(Qt,ot-M,24,1),Tt=ct.attributes.position;for(let O=0;O<Tt.count;O++)Tt.setZ(O,vt(Tt.getX(O)+R));ct.computeVertexNormals();let Ut=h(ct,W(Kt,{alphaTest:.5,roughness:.9}),R,(M+ot)/2,0,Gt);Ut.castShadow=!1,Ut.visible=!1,X[Kt].mesh=Ut};ee("szalik",26,-Zt/2+21.5,104,194,()=>2.4),ee("koszulka",68,20,90,194,Kt=>2.6+3*Math.max(0,Math.cos((Kt-18)/30*Math.PI/2)))}{let{rect:[B,L,U,K],h:tt}=en.desk;u([B,L,U,K],tt-2.5,tt,N,1);for(let ee of[B+14,U-14])u([ee-3.5,L+2,ee+3.5,K-2],.4,3.5,N),u([ee-4,L+22,ee+4,L+30],3,tt-2,N);let et=B+76;u([et-31,L+14,et+31,L+17],tt+5,tt+38,N,.8),u([et-30,L+17,et+30,L+17.3],tt+6.5,tt+37,a(789777,{roughness:.12})),u([et-12,L+6,et+12,L+24],tt,tt+1,T),u([et-2.5,L+12,et+2.5,L+15],tt+1,tt+12,T);let ft=a(4869460,{roughness:.4,metalness:.25}),wt=B+25,ht=L+15,Y=tt+2.4,Wt=(ee,Kt=.75)=>new rn({color:new se().setHSL(ee*.83,.9,.5).multiplyScalar(Kt)});u([wt-15,ht+1,wt+15,ht+23],tt,Y,N,.8),u([wt-17.7,ht,wt+17.7,ht+25.9],Y,Y+2.2,ft,.7);for(let ee=0;ee<15;ee++){let Kt=wt-16+ee*2.15,Qt=Wt(ee/14);u([Kt,ht+6.2,Kt+2.1,ht+16.6],Y+2.2,Y+2.35,Qt).castShadow=!1;for(let R=0;R<5;R++)u([Kt+.25,ht+6.4+R*2.05,Kt+1.85,ht+8+R*2.05],Y+2.35,Y+2.7,N);u([wt-17+ee*2.27,ht+25.7,wt-14.8+ee*2.27,ht+26.2],Y+.3,Y+1,Wt(ee/14,1)).castShadow=!1}u([wt-6,ht+17.8,wt+5,ht+24.4],Y+2.2,Y+2.35,a(3685185,{roughness:.3}));let Vt=new we;Vt.position.set(wt,Y+2,ht+2.4),Vt.rotation.x=-.32,l.add(Vt);for(let[ee,Kt,Qt,R,M]of[[35.4,23,.8,0,ft],[34.6,20.6,.2,.45,a(1316895,{roughness:.12})]])h(new Le(ee,Kt,Qt),M,0,12,R,Vt);u([et-25,L+30,et+18,L+44],tt,tt+2.4,a(2368810),.8);for(let ee=0;ee<4;ee++)for(let Kt=0;Kt<14;Kt++)u([et-24+Kt*2.95,L+31+ee*3.1,et-21.6+Kt*2.95,L+33.5+ee*3.1],tt+2.4,tt+3,T);u([U-28,L+27,U-1,L+57],tt,tt+.4,P,0),u([U-27.2,L+27.8,U-1.8,L+56.2],tt+.1,tt+.6,a(2302246,{roughness:1})),h(new Re(1,16,10).scale(3,1.8,5),T,U-14,tt+1.6,L+41);let Zt=B+6,Gt=L+8;p([Zt,tt,Gt],[Zt,tt+52,Gt],1,N),p([Zt,tt+52,Gt],[Zt+6,tt+78,Gt+12],1,N),p([Zt+6,tt+78,Gt+12],[Zt+20,tt+74,Gt+34],1.4,N)}{let{x:B,y:L}=en.chair,U=a(1908001,{roughness:.4});b(B,L,N,T,32),u([B-26,L-26,B+26,L+22],42,52,U,4);for(let tt of[-1,1])u([B+tt*31-3.5,L-14,B+tt*31+3.5,L+12],64,67,N,1.2),p([B+tt*26,47,L],[B+tt*31,64,L],1.6,N);let K=tt=>new Ee([[-18,0],[18,0],[25,26],[25,46],[16,58],[15,78],[9,84],[-9,84],[-15,78],[-16,58],[-25,46],[-25,26]].map(([et,ft])=>new Bt(et*tt,42+(ft-42)*tt)));for(let[tt,et,ft,wt]of[[1,5,j,1.5],[.955,8,U,0]]){let ht=h(new ze(K(tt),{depth:et,bevelEnabled:!1}),ft,B,48,L+19+wt);ht.rotation.x=.16}}{let{xs:B,z:L,w:U,h:K}=en.posters;B.forEach((tt,et)=>_("s",w,tt,L,U,K,j,W(`plakat_${et+1}`,{roughness:.6}),.2));for(let[tt,et]of en.switches)u([tt,w+.4,et,w+1.6],110,118,j)}{let[B,L,U,K]=en.sofa,tt=a(10397101,{roughness:1}),et=7;for(let[wt,ht]of[[L,L+et],[K-et,K]])u([B,wt,U-8,ht],1,60,tt,3);u([B+5,L+et,U-4,K-et],3,43,tt,3);let ft=(K-L-2*et)/3;for(let wt=0;wt<3;wt++)for(let[ht,Y,Wt]of[[43,60,0],[59,77,3]])u([U-24+Wt,L+et+wt*ft,U-5,L+et+(wt+1)*ft],ht,Y,tt,4);u([U-7,L+6,U-1,K-3],3,78,tt,2),u([B+3.5,L+et+2,U-22,K-et-1],30,45,a(3816769,{roughness:1}),2.5)}{let{y:B,z:L,w:U,h:K}=en.graffiti;_("w",x,B,L,U,K,j,W("obraz",{roughness:.35}),.2)}{let B=c(We(256,256,ht=>{ht.fillStyle="#1c1c1f",ht.fillRect(0,0,256,256);for(let Y=0;Y<3e3;Y++)ht.fillStyle=Y%2?"rgba(70,70,76,.28)":"rgba(0,0,0,.3)",ht.fillRect(o()*256,o()*256,2,5)}),{roughness:1});f(en.rug.r,en.rug.r,2.6,B,en.rug.x,.4,en.rug.y);let{x:L,y:U,a:K,h:tt}=en.table,et=K/2,ft=1.1;u([L-et,U-et,L+et,U+et],tt-2.5,tt,a(2303533,{roughness:.35}));for(let ht of[-1,1]){for(let Y of[-1,1])u([L+ht*(et-ft)-ft,U+Y*(et-ft)-ft,L+ht*(et-ft)+ft,U+Y*(et-ft)+ft],3,tt-2,N);u([L-et,U+ht*(et-ft)-ft,L+et,U+ht*(et-ft)+ft],3,5,N),u([L+ht*(et-ft)-ft,U-et,L+ht*(et-ft)+ft,U+et],3,5,N)}let wt=c(We(512,512,ht=>{ht.clearRect(0,0,512,512),ht.lineWidth=4;for(let Y=0;Y<150;Y++){let Wt=o()*6.283,Vt=Wt+.5+o()*1.3,Zt=60+o()*185,Gt=40+o()*205;ht.strokeStyle=Y%3?"#cbb8a6":"#efe8df",ht.beginPath(),ht.moveTo(256+Math.cos(Wt)*Zt,256+Math.sin(Wt)*Zt),ht.quadraticCurveTo(256+Math.cos((Wt+Vt)/2)*235,256+Math.sin((Wt+Vt)/2)*235,256+Math.cos(Vt)*Gt,256+Math.sin(Vt)*Gt),ht.stroke()}for(let Y of[40,120,190,246])ht.beginPath(),ht.arc(256,256,Y,0,7),ht.stroke()}),{alphaTest:.4,side:Te});h(new Gi(21,48).rotateX(-Math.PI/2),wt,L,tt+.5,U).castShadow=!1,h(new De(11.5,9.5,32,28,1,!0),a(2237223,{side:Te}),en.basket.x,16.4,en.basket.y),m(en.blind,S,-1,a(4880299,{roughness:1}),C)}let H=new we;H.userData.tap=["lamp","pasek_pd"],i.add(H);let J=new le({color:15132392,roughness:.6,emissive:0});{let{x:B,y:L}=en.strip,U=e-.4,K=h(new Le(1.6,U,2.6),J,B,U/2+.2,L,H);K.rotation.y=Math.PI/4,K.castShadow=!1,h(new Le(20,U,20),Ai,B-7,U/2+.2,L-7,H).castShadow=!1}let k=en.lamp,it=new we;it.userData.tap=["room","pokoj_pd"],i.add(it);let rt=new le({color:16052714,roughness:.4,emissive:0});{let B=a(10719352,{roughness:.4,metalness:.35}),L=[];L.push(f(8,8,3.5,B,k.x,e-4,k.y,it),p([k.x,k.z+34,k.y],[k.x,e-3,k.y],.5,C,it)),L.push(f(7.5,9,13,B,k.x,k.z+20,k.y,it));for(let K=0;K<4;K++)L.push(h(new on(8.6,.8,8,32).rotateX(Math.PI/2),B,k.x,k.z+22+K*3,k.y,it));let U=[[0,-16],[7,-14.5],[12.5,-10],[15.5,-3],[15.5,3],[12.5,10],[9.5,15],[8.5,21]].map(K=>new Bt(...K));L.push(h(new Es(new ws(U).getPoints(36),40),new le({color:15265778,transparent:!0,opacity:.28,roughness:.05,side:Te,depthWrite:!1}),k.x,k.z,k.y,it));for(let K=0;K<26;K++){let tt=()=>{let wt=o()*6.283,ht=o()*2-1,Y=11*Math.sqrt(1-ht*ht);return[k.x+Math.cos(wt)*Y,k.z+ht*11,k.y+Math.sin(wt)*Y]},et=tt(),ft=tt();L.push(p(et,et.map((wt,ht)=>wt+(ft[ht]-wt)*.45),.13,C,it))}L.push(h(new Re(5,20,16),rt,k.x,k.z,k.y,it));for(let K of L)K.castShadow=!1}let dt={bulb:kn(i,k.x,k.z,k.y),on:!1,rgb:[255,255,255],power:0},xt={bulb:kn(i,en.strip.x-13,e/2,en.strip.y-13),on:!1,rgb:[255,255,255],power:0},_t=(B,L,U,K,tt,et)=>{Object.assign(B,{on:K,rgb:tt,power:U*(.3+.7*et)}),B.bulb.set(K,tt,B.power),L.emissive.setRGB(...tt.map(ft=>ft/255),ue),L.emissiveIntensity=K?.4+.6*et:0,Rt()},Rt=()=>{let B=[dt,xt].reduce((L,U)=>L+(U.on?U.power:0),0);y(B?n.eye("pokoj_pd",B*k.adapt):1,Ni([dt,xt],.004),[s])},lt=null,V=B=>{lt?.image.height!==B?.length&&(lt?.dispose(),lt=B&&new oi(new Uint8Array(B.length*4),1,B.length),lt&&(lt.colorSpace=ue,lt.magFilter=lt.minFilter=yn),!J.emissiveMap!=!lt&&(J.needsUpdate=!0),J.emissiveMap=lt),J.color.set(B?2763308:15132392),B&&(B.forEach((L,U)=>lt.image.data.set([...L,255],U*4)),lt.needsUpdate=!0)};return{setTime:st,setPicture(B,L){let{material:U,mesh:K}=X[B];U.map=U.emissiveMap=L,K&&(K.visible=!0)},refreshShadows(){dt.bulb.refresh(),xt.bulb.refresh()},setCeiling(B,L,U=1){_t(dt,rt,k.power,B,L,U)},adapt:Rt,setStrip(B,L,U=1){V(null),_t(xt,J,en.strip.power,B,L,U)},setLeds(B){xt.on||_t(xt,J,en.strip.power,!0,[255,255,255],1),V(B),J.emissive.set(16777215),J.emissiveIntensity=1;let L=[0,1,2].map(K=>B.reduce((tt,et)=>tt+et[K],0)/B.length),U=Math.max(...L);xt.rgb=U?L.map(K=>K*255/U):[0,0,0],xt.power=en.strip.power*Math.min(1,U/128),xt.bulb.tint(xt.rgb,xt.power),Rt()}}}function mm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=53,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,tub:h,box:u,cyl:f,rod:p,paintWalls:d,respond:_,isLamp:m}=ei({root:i,mat:t,wallHeight:e,room:"lazienka"}),[g,b,A,y]=On.room,E=l(16118767,{roughness:.2}),w=l(15855596,{roughness:.3}),x=l(13027789,{roughness:.25,metalness:.3}),S=l(13672524,{roughness:.3,metalness:.25}),j=l(1842206,{roughness:.5}),v=l(13673062,{roughness:.6}),T=({base:D,joint:nt,vein:H,waves:J})=>{let k=a(We(1080,1620,(it,rt,dt)=>{let xt=rt/2,_t=dt/9;for(let Rt=0;Rt<2;Rt++)for(let lt=0;lt<9;lt++){let V=Rt*xt,B=lt*_t;it.save(),it.beginPath(),it.rect(V,B,xt,_t),it.clip(),it.fillStyle=D,it.fillRect(V,B,xt,_t);for(let L=0;L<10;L++){it.save(),it.translate(V+o()*xt,B+o()*_t),it.scale(xt*(.1+o()*.2),_t*(.2+o()*.4));let U=it.createRadialGradient(0,0,0,0,0,1),K=o()<.5?"60,50,46":"255,250,244";U.addColorStop(0,`rgba(${K},.05)`),U.addColorStop(1,`rgba(${K},0)`),it.fillStyle=U,it.fillRect(-1,-1,2,2),it.restore()}for(let L=0;L<H.n;L++){let U=V+o()*xt,K=B+o()*_t;it.strokeStyle=L%5?H.color:H.warm,it.lineWidth=.8+o()*1.6,it.beginPath(),it.moveTo(U,K);for(let tt=0;tt<7;tt++)U+=8+o()*22,K+=o()*44-20,it.lineTo(U,K);it.stroke()}if(J)for(let L=0;L<8;L++){let U=V+o()*xt,K=B+_t*(.3+o()*.6);it.strokeStyle="rgba(120,112,106,.2)",it.lineWidth=4,it.beginPath(),it.moveTo(U-34,K+34),it.lineTo(U,K),it.lineTo(U+34,K+34),it.stroke()}it.restore()}it.fillStyle=nt;for(let Rt=0;Rt<=9;Rt++)it.fillRect(0,Rt*_t-1.5,rt,3);for(let Rt=0;Rt<=2;Rt++)it.fillRect(Rt*xt-1.5,0,3,dt)}),{roughness:.35,side:Te});return k.map.wrapS=k.map.wrapT=Sn,k.userData={w:180,h:270},k},N={base:"#dedad5",joint:"#8d857d",vein:{n:2,color:"rgba(255,255,255,.5)",warm:"rgba(170,160,150,.35)"}},C=T(N),P=T({...N,waves:!0}),F=T({base:"#635957",joint:"#3d3634",vein:{n:7,color:"rgba(214,206,202,.42)",warm:"rgba(196,142,104,.55)"}});d(On.walls.map(D=>({...D,tile:D.dark?F:D.n==="w"?P:C})));let X=l(9069895,{roughness:.25}),z=On.band;for(let{n:D,at:nt,span:[H,J],open:k}of On.walls)for(let[it,rt]of k&&!k[3]?[[H,k[0]-6],[k[1]+6,J]]:[[H,J]]){let dt=D==="s"||D==="e"?[nt+.3,nt+.9]:[nt-.9,nt-.3];u(D==="s"||D==="n"?[it,dt[0],rt,dt[1]]:[dt[0],it,dt[1],rt],z,z+2,X).castShadow=!1}let W=(D,nt,H)=>{let J=u(D,nt,H,C),{position:k,uv:it,normal:rt}=J.geometry.attributes;for(let dt=0;dt<k.count;dt++)it.setXY(dt,((Math.abs(rt.getX(dt))>.5?k.getZ(dt):k.getX(dt))+30)/180,(Math.abs(rt.getY(dt))>.5?k.getZ(dt)+14:k.getY(dt)+(H-nt)/2)/270);return J};{let{rect:[D,nt,H,J],h:k}=On.bath,it=[D,nt,H,J];W([D,J-3,A-.5,J-.8],.3,k-3.4),W([H,nt,A-.5,J-3],.3,k-2),h(it,6,k,17,6,9,E),f(3,3,.8,x,H-34,17,(nt+J)/2);let rt=c(new De(3.4,3.4,1,24).rotateZ(Math.PI/2),x,D+6.4,k-11,(nt+J)/2);rt.castShadow=!1;let{x:dt,shower:xt,z:_t}=On.mixer;u([dt-14,b+3,dt+14,b+8],_t-2.5,_t+2.5,S,.8);for(let lt of[-1,1])u([dt+lt*9-3,b+.5,dt+lt*9+3,b+4],_t-3,_t+3,S);u([dt-2,b+7,dt+2,b+19],_t-4.6,_t-2.6,S),u([xt-2,b+.5,xt+2,b+5],_t+4,_t+9,S),p([xt,_t-2,b+6],[xt,_t+20,b+9],1.1,S),u([xt-3,b+7,xt+3,b+11],_t+18,_t+27,S,1);let Rt=[[xt,_t-2,b+6],[xt-3,_t-26,b+14],[xt+2,k-34,b+26],[xt+15,k-33,b+28],[dt-4,_t-28,b+13],[dt-3,_t-3,b+6]];c(new Jn(new Ei(Rt.map(lt=>new at(...lt))),48,.7,8),S)}{let{rect:[D,nt,H,J],bottom:k,top:it}=On.vanity,rt=(nt+J)/2,dt=a(We(256,256,V=>{V.fillStyle="#8f8a84",V.fillRect(0,0,256,256);for(let B=0;B<400;B++)V.fillStyle=B%2?"rgba(200,195,188,.12)":"rgba(70,64,58,.12)",V.beginPath(),V.ellipse(o()*256,o()*256,3+o()*16,2+o()*9,o()*3,0,7),V.fill()}),{roughness:.7});u([D+2,nt,H,J],k,it-3,dt),u([D-.5,nt-.5,H,J+.5],it-3,it,dt);let xt=(k+it-3)/2;for(let[V,B]of[[k,xt-.4],[xt+.4,it-3.4]]){u([D,nt+.3,D+2,J-.3],V,B,w);let L=B-7;p([D-3,L,rt-13],[D-3,L,rt+13],.7,x);for(let U of[-12,12])u([D-3,rt+U-1,D,rt+U+1],L-.7,L+.7,x)}h([D+4,rt-25,D+38,rt+25],it,it+14,it+3,1.6,9,E),f(3,3,1,x,D+22,it+3,rt),u([H-7,rt-2.2,H-2.6,rt+2.2],it,it+29,S,.4),u([H-20,rt-2,H-3,rt+2],it+21,it+23.4,S,.4),u([H-9,rt-2,H-3,rt+2],it+29.6,it+31,S,.4);let _t=J-9,Rt=H-14;f(4,4,12,l(12163682,{roughness:.2,transparent:!0,opacity:.85}),Rt,it,_t),f(1.4,2.2,3,S,Rt,it+12,_t),p([Rt,it+14,_t],[Rt,it+19,_t],.6,S),p([Rt,it+19,_t],[Rt-6,it+19,_t],.6,S);let lt=On.mirror;u([A-3,lt.y-lt.w/2,A-.5,lt.y+lt.w/2],lt.z-lt.h/2,lt.z+lt.h/2,x),u([A-3.3,lt.y-lt.w/2+.4,A-3,lt.y+lt.w/2-.4],lt.z-lt.h/2+.4,lt.z+lt.h/2-.4,l(11977416,{roughness:.08}));for(let[V,B]of On.switches)u([A-1.6,V,A-.4,B],101,109,w)}{let{rect:[D,nt,H,J],h:k}=On.cistern,{y:it,len:rt,width:dt,top:xt}=On.toilet;W([D,nt,H,J],.3,k);for(let L of[nt,J])u([H-.5,L-.5,H+.4,L+.5],.3,k,X);u([H-.5,nt,H+.4,J],k-.6,k+.3,X),u([H,it-12,H+1,it+12],85,101,w,.4),u([H+1,it-8,H+1.4,it+4],91,95,E),u([H+1,it+4.6,H+1.4,it+8.6],91,95,E);let _t=rt*.42,Rt=L=>{let U=new Ee;return U.moveTo(0,-dt*.46*L),U.lineTo(_t*L,-dt/2*L),U.absellipse(_t*L,0,(rt-_t)*L,dt/2*L,-Math.PI/2,Math.PI/2),U.lineTo(0,dt*.46*L),U.closePath(),U},lt=(L,U,K,tt)=>c(new ze(Rt(L),{depth:K-U,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2),tt,H+.6,K,it);for(let L=0;L<10;L++){let U=L/9;lt(.55+.43*Math.sin(U*Math.PI/2),9+U*27,12.2+U*27,E)}lt(1,xt-3.4,xt-1.8,w),lt(1.01,xt-1.4,xt+.6,w),f(5.5,5.5,7,l(11022922,{roughness:.3}),D+11,k+.3,it+4),f(5.8,5.8,1.2,S,D+11,k+7.3,it+4);let{x:V,y:B}=On.paper;p([V,1,B],[V,66,B],.5,S),c(new on(8,.5,8,28).rotateX(Math.PI/2),S,V,1.4,B),c(new on(6.6,.4,8,28).rotateX(Math.PI/2),S,V,32,B),f(5.4,5.4,10,w,V,2,B),c(new De(5.4,5.4,10,28).rotateX(Math.PI/2),w,V+4,56,B)}{let{rect:[D,nt,H,J],h:k}=On.rack;for(let B of[D,H-2.4])for(let L of[nt,J-2.4])u([B,L,B+2.4,L+2.4],.3,k,v);for(let B of[14,46,k-2]){for(let L of[nt+.4,J-2])u([D,L,H,L+1.6],B-2.6,B,v);for(let L=0;L<6;L++)u([D+1+L*5.2,nt,D+4.4+L*5.2,J],B,B+1.4,v)}u([D+4,nt+5,H-4,J-5],15.4,34,w,1);let it=(D+H)/2,rt=(nt+J)/2,dt=[];f(6.5,5,11,j,it,k-.6,rt);for(let B=0;B<70;B++){let L=o()*6.283,U=5+o()*17,K=30+o()*26,tt=(et,ft)=>new at(Math.max(g+2-it,Math.cos(L)*U*et),ft*K,Math.sin(L)*U*et);dt.push(new Jn(new Ei([tt(.12,0),tt(.3,.55),tt(1,1-U/90)]),6,.32,4))}c(us(dt),l(5929541,{roughness:.9}),it,k+9,rt);let[xt,_t,Rt,lt]=On.rug,V=l(1918807,{roughness:1});u(On.rug,.4,1.8,V,.5);for(let B=_t+2.6;B<lt-1;B+=4.2)u([xt+1,B-1.7,Rt-1,B+1.7],1,3,V,.95)}{let{rect:[D,nt,H,J],h:k,glass:it,column:rt}=On.shower;h([D,nt,H,J],.3,k,2.4,4,3,E),f(5,5,.6,x,D+45,2.4,nt+45);let dt=l(12572378,{transparent:!0,opacity:.2,roughness:.05,depthWrite:!1});for(let lt of[[H-2.4,nt+2,H-1.8,J-2],[D+2,nt+1.8,H-2,nt+2.4]])u(lt,k+1,it,dt).castShadow=!1;for(let[lt,V]of[[H-2,J-2],[D+1.4,nt+2],[H-2,nt+2]])u([lt-1.3,V-1.3,lt+1.3,V+1.3],k,it,x);let xt=(D+H)/2,_t=(nt+J)/2;u([xt-.5,nt+1.5,xt+.5,nt+2.7],k+1,it,x),u([H-2.7,_t-.5,H-1.5,_t+.5],k+1,it,x);for(let lt of[0,1])u(lt?[H-3,nt+1,H-1,J]:[D,nt+1,H-1,nt+3],k,k+1.6,x);c(new Re(1.8,16,12),x,H-.6,105,nt+14),c(new Re(1.8,16,12),x,H-14,105,nt+.4);let Rt=y-6;p([rt,100,Rt],[rt,212,Rt],1.1,x),u([rt-14,Rt-2.2,rt+14,Rt+2.2],98,102.4,x,1.6);for(let lt of[-8,8])p([rt+lt,100,Rt],[rt+lt,100,y-.5],1.6,x);c(new Jn(new Ei([[rt,211,Rt],[rt,219,Rt-5],[rt,220,Rt-22],[rt,217,Rt-33],[rt,207,Rt-36]].map(lt=>new at(...lt))),24,1.1,10),x),f(12,12.5,1.4,x,rt,205,Rt-36),p([rt,190,Rt],[rt,190,y-.5],1,x),p([rt-2,124,Rt-3],[rt+3,130,Rt-12],1.2,x),c(new De(5,4.4,2,24).rotateX(1),x,rt+3,129,Rt-14)}{let nt=g-4,H=l(5583420,{roughness:.7}),J=l(5008198,{roughness:.8});f(5.5,4.6,10,j,nt,163,366);for(let k=0;k<6;k++){let it=k*1.05,rt=7+k%3*3;c(new Re(1,14,10).scale(6.5,.7,3.6),k%2?H:J,nt+Math.cos(it)*4,177+rt,366+Math.sin(it)*rt).rotation.set(0,-it,.6),p([nt,172,366],[nt+Math.cos(it)*3,176+rt,366+Math.sin(it)*(rt-2)],.35,J)}f(5.2,5.2,11,w,nt,163,342);for(let k=0;k<9;k++)c(new mr(2.4,1),k%3?E:J,nt+Math.cos(k*2.4)*3.6,163+12.5+k%2*1.5,342+Math.sin(k*2.4)*3.6);for(let k of[323,402]){f(3.8,3.4,6,w,nt,163,k);for(let it=0;it<9;it++)p([nt,168,k],[nt+Math.cos(it*.7)*2.6,176+it%3*2,k+Math.sin(it*.7)*2.6],.5,it%3?l(9404334):J)}}let I=new le({color:16118508,roughness:.4,emissive:0});for(let[D,nt]of On.pendants){let H=[],J=[[4,0],[11,-17],[7.5,-25]];for(let rt=0;rt<12;rt++){let dt=rt/12*6.283,xt=([_t,Rt])=>new at(Math.cos(dt)*_t,Rt,Math.sin(dt)*_t);for(let _t=0;_t<2;_t++)H.push(new Jn(new Ms(xt(J[_t]),xt(J[_t+1])),1,.35,5))}for(let[rt,dt]of[J[0],J[2]])H.push(new on(rt,.45,6,32).rotateX(Math.PI/2).translate(0,dt,0));let k=216,it=[c(us(H),S,D,k,nt),f(3,3,9,S,D,k-8,nt),p([D,k,nt],[D,e-4,nt],.5,j),f(6,6,3,j,D,e-4.5,nt),c(new Re(4,20,16),I,D,k-14,nt)];m(...it)}let G=On.lamp,st=kn(i,G.x,G.z,G.y);return{refreshShadows:st.refresh,setCeiling(D,nt,H=1){let J=G.power*(.3+.7*H);st.set(D,nt,J),I.emissive.setRGB(...nt.map(k=>k/255),ue),I.emissiveIntensity=D?.4+.6*H:0,_(D?n.eye("lazienka",J*G.adapt):1,Ni([{on:D,rgb:nt,power:J}],.005),[s])}}}function gm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=87,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,box:h,cyl:u,rod:f,paintWalls:p,respond:d,isLamp:_}=ei({root:i,mat:t,wallHeight:e,room:"wiatrolap"}),[m,,g,b]=li.room,A=l(3421755,{roughness:.6}),y=l(14931656,{roughness:.85}),E=l(13870438,{roughness:.6}),w=l(1710620,{roughness:.6});p(li.walls);{let{rect:[v,T,N,C],h:P,split:F}=li.cabinet,{y1:X,h:z,panel:W,rail:[I,G]}=li.bench;h([v,T,N-2,C-3],.3,P-2,A);for(let D of[.3,F,P-2.2])h([v,T-.4,N+.4,C-2.4],D,D+2.2,E);h([N-2,T+.4,N,C-3],F+2.6,P-2.6,A),h([N-2,T+.4,N,C-3],2.8,F-.4,A),h([N,T+9,N+.4,C-11],16,F-19,l(11124939,{roughness:.08}));for(let[D,nt]of[[z,80],[80,114],[114,146],[146,F],[F,P]])h([v+.5,C-3.4,N-.8,C],D+.2,nt-.2,y,1.5);let st=(C+X)/2;h([v,C,N-2,X],.3,z-6,A),h([v,C,N,X+.4],z-6,z-4.4,E),h([v,C,N,X+.4],.3,1.8,E);for(let[D,nt]of[[C,st],[st,X]]){h([N-2,D+.3,N,nt-.3],2.2,z-6.4,A),h([v,D+.15,N+.4,nt-.15],z-4.4,z,y,1.6);for(let[H,J]of[[z,86],[86,124],[124,I],[G,W]])h([v,D+.15,v+4,nt-.15],H+.2,J-.2,y,1.7)}h([v,C,v+3,X],I,G,E).userData.keep=!0;for(let D=0;D<6;D++){let nt=C+9+D*(X-C-18)/5,H=v+3;h([H,nt-.8,H+.6,nt+.8],I+4,G-3,w),f([H,G-4,nt],[H+4.5,G-1,nt],.5,w),f([H,I+6,nt],[H+3.5,I+7.5,nt],.5,w),c(new Re(.9,10,8),w,H+4.5,G-1,nt)}}{let{x:v,y:T}=li.vase,N=[],C=[14865076,12160872];c(new Es([[0,0],[6.5,0],[8,8],[7.4,20],[5.6,31],[6.2,34]].map(F=>new Bt(...F)),8),l(15855595,{roughness:.4,flatShading:!0,side:Te}),v,.3,T);let P=[[],[]];for(let F=0;F<11;F++){let X=F*2.4,z=5+F%4*2.6,W=92-F%5*7,I=new at(Math.max(-11,Math.cos(X)*z),W,Math.sin(X)*z),G=new at(0,28,0);N.push(new Jn(new Ms(G,I),1,.3,5));for(let st=0;st<26;st++){let D=.52+.5*st/26,nt=G.clone().lerp(I,D),H=st*2.4,J=4.6*Math.sin(Math.PI*Math.min(1,(D-.46)/.62))+.8;P[F%3?0:1].push(new Jn(new Ms(nt,nt.clone().add(new at(Math.cos(H)*J,7,Math.sin(H)*J))),1,.55,4))}}c(us(N),l(13085548),v,0,T),P.forEach((F,X)=>c(us(F),l(C[X],{roughness:1}),v,0,T))}{let v=a(We(512,280,(X,z,W)=>{X.fillStyle="#b9a67a",X.fillRect(0,0,z,W),X.strokeStyle="#ddd2ba",X.lineCap="round";for(let I=0;I<26;I++){X.save(),X.translate(I%7*82+Math.floor(I/7)%2*40,Math.floor(I/7)*82+30),X.rotate(o()*6.283),X.lineWidth=4,X.beginPath(),X.moveTo(-46,0),X.quadraticCurveTo(0,-8,46,0),X.stroke(),X.lineWidth=6;for(let G=-4;G<5;G++)for(let st of[-1,1]){let D=26-Math.abs(G)*3.4;X.beginPath(),X.moveTo(G*10,-3),X.lineTo(G*10+12,st*D-3),X.stroke()}X.restore()}}),{roughness:1}),T=([X,z,W,I],G,st)=>{let D=c(new Ve(W-X,I-z).rotateX(-Math.PI/2),st,(X+W)/2,G,(z+I)/2);D.castShadow=!1};h(li.mats.leaves,.4,1.2,l(12166778,{roughness:1})),T(li.mats.leaves,1.3,v),h(li.mats.entrance,.4,1.2,l(2105636,{roughness:1}));let[N,C,P,F]=li.mats.entrance;h([N+3,C+3,P-3,F-3],1,1.6,l(2895153,{roughness:1}))}for(let[v,[T,N]]of li.charms.entries())f([T,N+6,b-1.4],[T,N+22,b-1.4],.3,l(v?3108755:12169892)),c(new De(6,6,1.4,v?9:28).rotateX(Math.PI/2),v?l(4166589,{roughness:.3}):l(14011318,{roughness:.3}),T,N,b-1.4),c(new De(3.6,3.6,.6,28).rotateX(Math.PI/2),v?l(10474214,{roughness:.3}):l(10850146),T,N,b-2.3);h([li.switches[0],b-1.6,li.switches[1],b-.4],101,109,w),h([675,b-1.6,683,b-.4],26,34,w);{let{y0:v,y1:T,z:N}=li.keys;h([g-1.6,v,g-.4,T],N,N+3,w);for(let C=v+3;C<T;C+=5)f([g-1.4,N,C],[g-3.4,N-2,C],.4,w)}let x=li.plafon,S=new le({color:16052974,roughness:.4,transparent:!0,opacity:.4,emissive:0});_(u(x.r,x.r-2,6,S,x.x,e-7,x.y),c(new on(x.r,.9,10,64).rotateX(Math.PI/2),l(16052974,{roughness:.4}),x.x,e-1,x.y));let j=kn(i,x.x,e-12,x.y);return{refreshShadows:j.refresh,setCeiling(v,T,N=1){let C=x.power*(.3+.7*N);j.set(v,T,C),S.emissive.setRGB(...T.map(P=>P/255),ue),S.emissiveIntensity=v?.5+.5*N:0,S.opacity=v?.75:.4,d(v?n.eye("wiatrolap",C*x.adapt):1,Ni([{on:v,rgb:T,power:C}],.005),[s])}}}function xm({root:i,mat:t,wallHeight:e,floor:n,ambient:s}){let{mat:r,add:o,box:l,cyl:a,rod:c,paintWalls:h,respond:u,isLamp:f}=ei({root:i,mat:t,wallHeight:e,room:"garderoba"}),p=r(15328993,{roughness:.85}),d=r(4396863,{roughness:.12,metalness:.15}),_=r(12172480,{roughness:.3,metalness:.4}),m=r(13617859,{roughness:.8});h(Fa.walls);{let{rect:[y,E,w,x],h:S}=Fa.facing,j=(E+x)/2;l([y,E,w-6,x],.3,7,m),l([y,E,w-2,x],7,S,p),l([w-1.8,E+.2,w,j-.2],7.4,S-.2,p),l([w-1.8,j+.2,w-.4,x-.2],7.4,S-.2,_),l([w-.4,j+.5,w,x-.5],7.8,S-.6,r(11124939,{roughness:.08})),l([w+1.6,j-5,w+2.8,j-3.6],78,146,_);for(let v of[82,142])c([w,v,j-4.3],[w+2,v,j-4.3],.5,_)}{let{rect:[y,E,w,x],h:S}=Fa.left,j=(y+w)/2;l([y,E+6,w,x],.3,7,m),l([y,E+2,w,x],7,S,p);for(let[v,T]of[[y,y+1.8],[w-1.8,w]])l([v,E,T,E+2],7,S,p);for(let[v,T]of[[y+2,j-.2],[j+.2,w-2]])l([v,E+.2,T,E+2],7.4,S-.2,d)}let g=Fa.lamp,b=new le({color:16184302,roughness:.4,emissive:0,side:Te});f(a(5,5,3,p,g.x,e-4,g.y),c([g.x,g.z+24,g.y],[g.x,e-4,g.y],.3,_),o(new Es([[2.2,24],[3.6,23],[6.4,16],[8.4,8],[9,2],[8.4,0]].map(y=>new Bt(...y)),40),b,g.x,g.z,g.y));let A=kn(i,g.x,g.z+2,g.y);return{refreshShadows:A.refresh,setCeiling(y,E,w=1){let x=g.power*(.3+.7*w);A.set(y,E,x),b.emissive.setRGB(...E.map(S=>S/255),ue),b.emissiveIntensity=y?.5+.5*w:0,u(y?s.eye("garderoba",x*g.adapt):1,Ni([{on:y,rgb:E,power:x}],.005),[n])}}}function wh(i,[t,e,n],s=[],{fade:r=.6,base:o=.16,open:l=!1,near:a=40}={}){let c={uLampInv:{value:new Ne},uLampAt:{value:new at(t,n,e)},uLampColor:{value:new se(0,0,0)}},h=p=>Number(p).toFixed(2),u=s.map(([p,d,_,m,g])=>`shade *= lampGap(vLampP, vec4(${h(p)}, ${h(d)}, ${h(_)}, ${h(m)}), ${h(g)});`).join(`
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
          }`)},p.customProgramCacheKey=()=>_+"|lamp"+u+r+l+a,p.needsUpdate=!0},set(p,d,_){c.uLampColor.value.setRGB(...d.map(m=>m/255),ue).multiplyScalar(p?_:0)}}}function _m({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,box:r,cyl:o,paintWalls:l,materials:a,isLamp:c}=ei({root:i,mat:t,wallHeight:e,room:"spizarnia"}),h=s(9409947,{roughness:.45,metalness:.35}),u=s(13216636,{roughness:.9}),f=s(1908257),p=[];l(yh.walls);for(let{rect:[A,y,E,w],h:x,shelves:S,side:j}of yh.racks){let N=(...C)=>{r(...C).userData.stands=j};for(let[C,P]of[[A,1],[E,-1]])for(let[F,X]of[[y,1],[w,-1]]){let z=(k,it,rt)=>it>0?[k,k+rt]:[k-rt,k],[W,I]=z(C,P,3.5),[G,st]=z(F,X,.35),[D,nt]=z(C,P,.35),[H,J]=z(F,X,3.5);N([W,G,I,st],1,x,h),N([D,H,nt,J],1,x,h),N([W,H,I,J],.3,1,f)}for(let C=0;C<S;C++){let P=12+(x-13.2)*C/(S-1);for(let F of[y+.4,w-1.2])N([A+.4,F,E-.4,F+.8],P-4,P,h);for(let F of[A+.4,E-1.2])N([F,y+.4,F+.8,w-.4],P-4,P,h);N([A+1.3,y+1.3,E-1.3,w-1.3],P-1,P+.2,u),p.push([A,y,E,w,P])}}let{x:d,y:_,power:m}=yh.lamp,g=wh(i,[d,_,e-6],p);for(let A of[...a(),n])g.patch(A);let b=new le({color:16052974,roughness:.4,emissive:0});return c(o(5.5,5.5,1.6,b,d,e-2,_),o(4,4,.6,b,d,e-2.5,_)),{setCeiling(A,y,E=1){g.set(A,y,m*(.3+.7*E)),b.emissive.setRGB(...y.map(w=>w/255),ue),b.emissiveIntensity=A?1:0}}}function ym(i,t,e){let n=t.length,s={uSoftInv:{value:new Ne},uSoftOn:{value:!1},uSoftAt:{value:t.map(({at:[r,o,l],reach:a})=>new Ke(r,l,o,a))},uSoftColor:{value:t.map(()=>new at)}};return{patch(r){let o=r.onBeforeCompile,l=r.customProgramCacheKey();r.onBeforeCompile=(a,c)=>{o.call(r,a,c),i.updateWorldMatrix(!0,!1),s.uSoftInv.value.copy(i.matrixWorld).invert(),Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
            }`)},r.customProgramCacheKey=()=>l+"|soft"+n,r.needsUpdate=!0},set(r,o){o.forEach((l,a)=>s.uSoftColor.value[r+a].set(...l)),s.uSoftOn.value=s.uSoftColor.value.some(l=>l.lengthSq()>0)}}}var Cb=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);function Sf(i,t,e,n,s){return Array.from({length:t},(r,o)=>{let l=e+(n-e)*(o+.5)/t,a=[0,0,0];for(let h=0;h<i.length;h++){let u=Math.exp(-((((h+.5)/i.length-l)/s)**2));for(let f=0;f<3;f++)a[f]+=u*Cb(i[h][f])}let c=1/(s*Math.sqrt(Math.PI)*i.length);return a.map(h=>Math.min(1,h*c))})}var bf=48;function Eh(i,t,{from:e=0,to:n=1,spread:s=.09,tint:r=16777215,strength:o=1}){let l=new oi(new Uint8Array(bf*4),1,bf),a=64,c=new Uint8Array(a*4);for(let f=0;f<a;f++)c.fill(255*Math.min(1,t((f+.5)/a)),f*4,f*4+4);let h=new oi(c,a,1);for(let f of[l,h])f.magFilter=f.minFilter=yn,f.needsUpdate=!0;let u=new Ge(i,new rn({map:l,alphaMap:h,transparent:!0,blending:ss,depthWrite:!1,toneMapped:!1,side:Te,color:new se(r).multiplyScalar(o)}));return u.visible=!1,u.raycast=()=>{},{mesh:u,show(f){u.visible=!!f,f&&(Sf(f,bf,e,n,s).forEach((p,d)=>l.image.data.set([...p.map(_=>_*255),255],d*4)),l.needsUpdate=!0)}}}var Pb=[[/netflix/i,"NETFLIX",["#4a0508","#070303"],"#e50914"],[/prime ?video|amazonvideo|avod/i,"prime video",["#1a98ff","#04244a"],"#ffffff"],[/spotify/i,"Spotify",["#1ed760","#06270f"],"#ffffff"],[/youtube/i,"YouTube",["#ff2a2a","#3a0505"],"#ffffff"],[/disney/i,"Disney+",["#0f58c8","#050c2e"],"#ffffff"],[/hbo|wbd|\bmax\b/i,"HBO Max",["#5a2be0","#0b0620"],"#ffffff"],[/skyshowtime/i,"SkyShowtime",["#7a2fd0","#12062a"],"#ffffff"],[/canal/i,"CANAL+",["#3a3a3e","#060607"],"#ffffff"],[/redlabs|tvn|^player$/i,"Player",["#ff7a1a","#3a1002"],"#ffffff"],[/polsat/i,"Polsat Box Go",["#ffb020","#5a1c00"],"#ffffff"],[/tvp/i,"TVP VOD",["#d3203a","#2a0610"],"#ffffff"],[/apple/i,"Apple TV+",["#4b4b52","#0a0a0c"],"#ffffff"],[/playtv|^tv$|watch tv/i,"TV",["#2f8fd8","#0a2f1c"],"#ffffff"],[/hdmi/i,"",["#3c4c66","#0c1018"],"#ffffff"]];function Ib(i){let t=String(i||"").trim(),[,e,n,s]=Pb.find(([r])=>r.test(t))??[0,"",["#3b5f8a","#0c1424"],"#ffffff"];return{text:e||t.slice(0,18)||"TV",colors:n,ink:s}}function vm(i){if(!i||["off","standby","unavailable","unknown"].includes(i.state))return null;let t=i.attributes||{};return t.app_name||t.source||t.app_id||"TV"}function bm(i){let{text:t,colors:e,ink:n}=Ib(i),s=document.createElement("canvas");s.width=768,s.height=432;let r=s.getContext("2d"),o=r.createLinearGradient(0,0,500,432);o.addColorStop(0,e[0]),o.addColorStop(1,e[1]),r.fillStyle=o,r.fillRect(0,0,768,432);let l=r.createRadialGradient(170,40,0,170,40,460);l.addColorStop(0,"rgba(255,255,255,.22)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,768,432);let a=150;do r.font=`800 ${a-=6}px system-ui, sans-serif`;while(r.measureText(t).width>620);return r.fillStyle=n,r.textAlign="center",r.textBaseline="middle",r.fillText(t,384,216),s}function Sm(i,t,e,[n,s]){let r=t.length,o=c=>Number(c).toFixed(2),l={uDownInv:{value:new Ne},uDownOn:{value:!1},uDownAt:{value:t.map(({at:[c,h,u]})=>new at(c,u,h))},uDownCone:{value:t.map(({inner:c,outer:h})=>new Bt(h,c))},uDownColor:{value:t.map(()=>new at)}},a=e.map(c=>`k *= downGap(vDownP, uDownAt[i], vec4(${c.slice(0,4).map(o)}), ${o(c[4])});`).join(`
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
            }`)},c.customProgramCacheKey=()=>u+"|down"+r,c.needsUpdate=!0},set(c,h,u,f){let p=new se().setRGB(...u.map(d=>d/255),ue).multiplyScalar(f);for(let d=c;d<c+h;d++)l.uDownColor.value[d].set(p.r,p.g,p.b);l.uDownOn.value=l.uDownColor.value.some(d=>d.lengthSq()>0)}}}var Mm=["kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"];function wm({root:i,kit:t,season:e,wallHeight:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,paintWalls:h}=t,u=19,f=()=>(u=u*16807%2147483647)/2147483647,p=(O,Q,gt=i)=>{let Mt=new we;return Mt.userData.tap=[O,Q],gt.add(Mt),Mt},d=p("surface","kuchnia"),_=O=>(O.userData.stands=-1,O),m=t.track(new le({color:15855854,roughness:.1})),g=t.track(new le({color:723725,roughness:.08})),b=s(11118500,{roughness:.8}),A=s(15658475,{roughness:.3}),y=s(1315862,{roughness:.95}),E=s(1513242,{roughness:.4}),w=s(12172480,{roughness:.25,metalness:.45}),x=s(1907999,{roughness:.75}),S=s(3816255,{roughness:.45}),j=s(12618316,{roughness:.6});h(ln.walls);let v=220,T=64,N=We(1024,300,(O,Q,gt)=>{O.fillStyle="#c99a62",O.fillRect(0,0,Q,gt);for(let $=0;$<420;$++)O.fillStyle=`rgba(${["150,100,52","226,184,126","178,126,70"][$%3]},${.08+f()*.16})`,O.fillRect(f()*Q-100,f()*gt,120+f()*420,1+f()*3);let Mt=($,mt,ut,Ft,Nt)=>{O.strokeStyle=`rgba(74,44,20,${Nt})`,O.lineWidth=Ft,O.beginPath(),O.moveTo($,mt),O.bezierCurveTo($+ut*.3,mt+f()*8-4,$+ut*.6,mt+f()*8-4,$+ut,mt+f()*6-3),O.stroke()};for(let $=0;$<46;$++)Mt(f()*Q,f()*gt,40+f()*160,.8+f()*1.6,.22+f()*.4);for(let $=0;$<7;$++){let mt=f()*Q,ut=20+f()*(gt-40);O.fillStyle="rgba(88,54,26,.55)",O.beginPath(),O.ellipse(mt,ut,7,4,0,0,7),O.fill();for(let Ft of[-7,7])Mt(mt-40,ut+Ft,80,1,.3)}});N.wrapS=N.wrapT=Sn;let C=r(N,{roughness:.45}),P=(O,Q,gt=d)=>{let{position:Mt,normal:$,uv:mt}=O.attributes;for(let ut=0;ut<Mt.count;ut++){let Ft=[Mt.getX(ut),Mt.getZ(ut)],Nt=Math.abs(Q?$.getZ(ut):$.getX(ut))>.7;mt.setXY(ut,(Nt?Mt.getY(ut):Ft[Q])/v,(Math.abs($.getY(ut))>.7||Nt?Ft[1-Q]:Mt.getY(ut))/T)}return o(O,C,0,0,0,gt)},F=([O,Q,gt,Mt],$,mt)=>new Le(gt-O,mt-$,Mt-Q).translate((O+gt)/2,($+mt)/2,(Q+Mt)/2),[X,,z,W]=ln.room,{depth:I,top:G,thick:st,plinth:D,upper:nt}=ln,H=G-st,J={e:(O,Q,gt,Mt)=>[z-Mt,O,z-gt,Q],w:(O,Q,gt,Mt)=>[X+gt,O,X+Mt,Q],s:(O,Q,gt,Mt)=>[O,W-Mt,Q,W-gt]},k=(O,Q,gt,Mt,$,mt,ut=m)=>l(J[O](Q+.2,gt-.2,mt-1.9,mt),Mt,$,ut,.3,d),it=(O,Q,gt,Mt,$)=>$.slice(1).forEach((mt,ut)=>_(k(O,Q,gt,$[ut]+.2,mt-(ut<$.length-2?1.8:.4),Mt))),rt=(O,Q,gt,Mt=H)=>{_(l(J[O](Q,gt,.5,I-2),D,Mt,b,0,d)),_(P(F(J[O](Q,gt,.5,I-6),.4,D),O==="s"?0:1))},dt=ln.east,xt=ln.west,_t=ln.south,Rt=W-I;rt("s",X+I-2,z-I+2),rt("e",dt.tower[1],W-.5),rt("w",xt.end,xt.bowl[1]-2),rt("w",xt.bowl[1]-2,xt.bowl[3]+2,76),rt("w",xt.bowl[3]+2,W-.5),_(l(J.w(xt.bowl[1]-2,xt.bowl[3]+2,.5,3),76,H,b,0,d));let lt=[D+.3,H-2];{let O=z-I-5;for(let Q of _t.doors)_(k("s",O-Q,O,...lt,I)),O-=Q;for(let[Q,gt]of[[z-I-5,z-I],[X+I,O]])_(k("s",Q,gt,...lt,I-.6))}for(let O of["e","w"])_(k(O,Rt-5,Rt,...lt,I-.6));_(k("e",dt.tower[1],dt.hob[0],...lt,I)),it("e",...dt.hob,I,[D,38,66,H]),_(k("w",xt.split,Rt-5,...lt,I)),it("w",xt.end,xt.split,I,[D,38,66,H]),_(l(J.w(xt.end-1.8,xt.end,.5,I),.4,H,A,.2,d));let V=Xn.find(O=>O.id==="kuchnia"),B=I+2,L=xt.bowl,U=(O,Q)=>{let gt=$=>$.map(mt=>new Bt(...mt)),Mt=new Ee(gt(O));return Q&&Mt.holes.push(new wn(gt(Q))),new ze(Mt,{depth:st,bevelEnabled:!1}).rotateX(Math.PI/2).translate(0,G,0)},K=([O,Q,gt,Mt])=>[[O,Q],[gt,Q],[gt,Mt],[O,Mt]],tt=W-.5;_(P(U(K([X+.5,xt.end-1.8,X+B,tt]),K([L[0]+1,L[1]+1,L[2]-1,L[3]-1])),1)),_(P(U(K([z-B,dt.tower[1],z-.5,tt])),1)),_(P(U(K([X+B+.1,W-B,z-B-.1,tt])),0)),P(U(K([V.rect[0]+.2,tt,V.rect[2]-.2,V.rect[3]-V.depth-3.6])),0),P(F(J.e(dt.tower[1],tt,.5,1.6),G,nt.z0),1),P(F(J.w(xt.end,tt,.5,1.6),G,nt.z0),1);for(let[O,Q]of[[X+1.6,V.rect[0]],[V.rect[2],z-1.6]])P(F(J.s(O,Q,.5,1.6),G,nt.z0),0);for(let[O,Q]of[["e",dt.uppers],["w",xt.uppers]]){let gt=(nt.z0+nt.z1)/2;l(J[O](Q[0],Q.at(-1),.5,nt.depth-2),nt.z0,nt.z1,A,0,d),Q.slice(1).forEach((Mt,$)=>{k(O,Q[$],Mt,nt.z0+.1,gt-1.8,nt.depth),k(O,Q[$],Mt,gt+.2,nt.z1,nt.depth)})}{let[O,Q]=dt.tower,gt=ln.towerH,Mt=(Ct,Pt,Xt,Ot=I)=>k("e",O,Q,Ct,Pt,Ot,Xt),$=z-I;l(J.e(O,Q,.5,I-2),D,gt,A,0,d),P(F(J.e(O,Q,.5,I-6),.4,D),1),Mt(D+.2,31.5,m),Mt(33.5,55.2,m);let mt=[56.2,115.7],ut=[117.2,156];Mt(...mt,g,I+.4),Mt(...ut,g,I+.4),Mt(158,gt,m);let Ft=new rn({color:16722464,toneMapped:!1}),Nt=$-.55,Ht=(Ct,Pt,Xt,Ot,oe,te=.2)=>{let Fe=l([Nt-te,Ct,Nt+.2,Pt],Xt,Ot,oe,0,d);return Fe.castShadow=!1,Fe},$t=s(2500394,{roughness:.15}),zt=s(3947841,{roughness:.4});Ht(O+9,Q-9,66,98,$t),Ht(O,Q,104.2,104.7,zt),Ht(O+26,O+34,109,111,Ft,.25),l([$-5,O+5,$-3.4,Q-5],100.5,102,E,.5,d);for(let Ct of[O+7,Q-7])l([$-3.6,Ct-1,$,Ct+1],100.7,101.8,E,0,d);Ht(O+11,Q-23,127,142,$t),Ht(Q-14.2,Q-13.8,ut[0]+.5,ut[1]-.5,zt),Ht(Q-10,Q-4.5,148,150.2,Ft,.25);for(let Ct=0;Ct<6;Ct++)Ht(Q-8.5,Q-6,128+Ct*2.8,128.4+Ct*2.8,zt)}let et=new le({color:9407108,transparent:!0,opacity:.22,roughness:.05,depthWrite:!1}),ft=new le({color:14674154,transparent:!0,opacity:.38,roughness:.05,depthWrite:!1});{let[O,Q,gt,Mt]=ln.display.rect,$=ln.display.h,mt=[92,130];for(let Nt of[[O,Q+2,O+1.8,Mt],[gt-1.8,Q+2,gt,Mt]])l(Nt,D,$,A,0,d);l([O+1.8,Mt-1.5,gt-1.8,Mt],D,$,j,0,d),l([O,Q+2,gt,Mt],$-1.8,$,A,0,d),P(F([O+1,Q+6,gt,Mt],.4,D),0);for(let Nt of[D,48,mt[0]-1.8,110,mt[1],160,190])P(F([O+1.8,Q+2.4,gt-1.8,Mt-1.5],Nt,Nt+1.8),0);P(F([(O+gt)/2-.9,Q+2.4,(O+gt)/2+.9,Mt-1.5],mt[0],mt[1]),0);for(let[Nt,Ht]of[[D+.3,mt[0]-2],[mt[1]+2,$]]){let $t=(Ct,Pt,Xt,Ot)=>[[Ct,Pt],[Xt,Pt],[Xt,Ot],[Ct,Ot]].map(oe=>new Bt(...oe)),zt=new Ee($t(O,Nt,gt,Ht));zt.holes.push(new wn($t(O+7,Nt+7,gt-7,Ht-7))),o(new ze(zt,{depth:2,bevelEnabled:!1}),m,0,0,Q,d),o(new Ve(gt-O-14,Ht-Nt-14).rotateY(Math.PI),et,(O+gt)/2,(Nt+Ht)/2,Q+1,d).castShadow=!1}let ut=(Nt,Ht,$t,zt,Ct)=>{a(zt,zt*.8,Ct,ft,Nt,$t,Ht,d).castShadow=!1},Ft=(O+gt)/2;for(let Nt of[131.8,161.8,191.8])for(let Ht of[-9,0,9])ut(Ft+Ht,Q+15,Nt,3.2,11);for(let[Nt,Ht]of[[-9,111.8],[9,111.8]])ut(Ft+Nt,Q+14,Ht,4.2,14);[[3096362,1710620],[8014366,13213770],[2106410,10132898],[5909020,1710620]].forEach(([Nt,Ht],$t)=>{let zt=Ft+($t%2?7:-7),Ct=$t<2?D+1.8:49.8;a(3.6,3.6,17,s(Nt,{roughness:.15}),zt,Ct,Q+15,d),a(1.3,3.4,5,s(Nt,{roughness:.15}),zt,Ct+17,Q+15,d),a(1.4,1.4,5,s(Ht,{roughness:.4}),zt,Ct+22,Q+15,d)})}{let[O,Q,gt]=ln.fridge.at,{h:Mt,d:$,split:mt}=ln.fridge,ut=O+$,Ft=6;l([O,Q+.3,ut-7.5,gt-.3],2,Mt-1,y,.5,d),l([ut-7,Q+.5,ut-2,gt-.5],.4,Ft,E,0,d);for(let[Ot,oe]of[[Q,mt-.3],[mt+.3,gt]])l([ut-7,Ot,ut,oe],Ft,Mt,g,1.6,d);for(let Ot of[mt-4,mt+4]){l([ut+2.6,Ot-1.3,ut+4.6,Ot+1.3],66,142,g,.8,d);for(let oe of[69,139])l([ut-.5,Ot-1,ut+3,Ot+1],oe-1.5,oe+1.5,E,0,d)}let Nt=(Ot,oe,te,Fe,cn,Hn=.25)=>{let gn=l([ut-.4,Ot,ut+Hn,oe],te,Fe,cn,0,d);return gn.castShadow=!1,gn},[Ht,$t]=[mt+9,gt-5];Nt(Ht,$t,74,124,S,.35),Nt(Ht+1.2,$t-1.2,75.2,109,s(328966,{roughness:.6}),.45),Nt(Ht+1.2,$t-1.2,75.2,77.5,S,1.6);for(let Ot of[Ht+8,$t-8])Nt(Ot-2.6,Ot+2.6,98,108,w,.9);let zt=new rn({color:3842303,toneMapped:!1});Nt((Ht+$t)/2+.4,(Ht+$t)/2+1.8,115,116.4,zt,.5);let Ct=s(3816255,{roughness:.4}),[Pt,Xt]=[Q+3.5,mt-7.5];for(let Ot of[90,124])Nt(Pt,Xt,Ot,Ot+.4,Ct);for(let Ot of[Pt,Xt])Nt(Ot-.2,Ot+.2,90,124.4,Ct);Nt(Q+4,Q+12,Mt-9,Mt-8,w)}_(l([z-58,(dt.hob[0]+dt.hob[1])/2-29.5,z-6,(dt.hob[0]+dt.hob[1])/2+29.5],G,G+.6,s(789518,{roughness:.35}),.2,d));{_(t.tub(L,78,G+.9,79.5,1.6,4,x));let[O,,Q]=L,gt=L[3],Mt=xt.sink[1];_(l([O,gt,Q,Mt],G,G+.9,x,.2,d));for(let ut=0;ut<6;ut++)_(l([O+9+ut*5,gt+4,O+9.8+ut*5,Mt-4],G+.9,G+1.3,E,0,d));let $=X+7,mt=(L[1]+L[3])/2;_(l([X+3.5,L[1],O+.5,Mt],G,G+.9,x,.2,d)),_(a(2.4,2.4,6,E,$,G+.9,mt,d)),_(c([$,G+4,mt],[$,G+24,mt],1.2,E,d)),_(o(new on(9,1.2,10,24,Math.PI),E,$+9,G+24,mt,d)),_(c([$+18,G+24,mt],[$+18,G+17,mt],1.4,E,d)),_(c([$,G+5,mt],[$+1,G+9,mt-7],.7,E,d))}let wt=({x:O,y:Q,turn:gt})=>{let Mt=new we;return Mt.position.set(O,G,Q),Mt.rotation.y=gt*Math.PI/180,d.add(Mt),{b:($,mt,ut,Ft,Nt=0)=>_(l($,mt,ut,Ft,Nt,Mt)),c:($,mt,ut,Ft,Nt,Ht,$t)=>_(a($,mt,ut,Ft,Nt,Ht,$t,Mt)),r:($,mt,ut,Ft)=>_(c($,mt,ut,Ft,Mt)),a:($,mt,ut,Ft,Nt)=>_(o($,mt,ut,Ft,Nt,Mt))}},ht=ln.tops,Y=s(855827,{roughness:.1}),Wt=s(15526367,{roughness:.35});{let O=wt(ht.airfryer);O.b([-22,-16,22,15],.6,27,S,3.5),O.b([-21,-15,21,13],26,29.5,Y,1.6);for(let Q of[-1,1])O.b([Q*10.6-10,12,Q*10.6+10,15.8],2.5,18,S,1.4),O.b([Q*10.6-1.8,15.5,Q*10.6+1.8,19.5],4.5,16,j,1.5);O.b([-20.6,14.6,20.6,15.2],18.8,19.2,Y)}{let O=wt(ht.coffee);O.b([-12,-21,12,8],.4,35,E,1.8),O.b([-11.5,7,11.5,16],21,34.5,E,1.6),O.b([-12,7,12,21],.4,5,E,.8),O.b([-10,9,10,20],5,5.4,w),O.b([-7,15.9,7,16.3],25.5,32.5,Y),O.b([-2.6,11,2.6,17.5],15.5,21.5,w,.8),O.b([-11.6,15.9,-10.9,16.4],21.5,34,w),O.b([10.9,15.9,11.6,16.4],21.5,34,w)}{let O=wt(ht.thermomix);O.b([-16,-15,16,12],.4,13,Wt,4),O.b([-15,-15,15,4],8,25,Wt,5),O.c(9.5,7.5,17,w,0,13,1),O.c(9.8,9.8,2.5,E,0,30,1),O.c(4,4.6,3,E,0,32.4,1),O.b([-2,-13,2,-6],18,31,E,1),O.b([-10,11.6,5,12.8],2.6,11,Y,.3),O.a(new De(2.4,2.4,2,20).rotateX(Math.PI/2),w,9.6,6.5,12.6)}{let O=wt(ht.soda);O.b([-6.5,-10,6.5,0],.4,42,E,2.4),O.b([-6.5,-8,6.5,9],29,43,E,2.6),O.b([-6.5,-8,6.5,9],.4,2.4,E,.8),O.c(3.8,4.2,20,ft,0,2.6,3.4),O.c(1.6,3.8,5.5,ft,0,22.6,3.4)}{let O=wt(ht.kettle);O.c(6.4,8,20,Wt,0,1.6,0),O.c(8.4,8.4,1.4,Wt,0,.2,0),O.c(5.6,6.4,1.6,Wt,0,21.6,0),O.c(1.4,1.4,1.4,Wt,0,23.2,0),O.a(new on(6.4,1.1,8,20,Math.PI),Wt,-7,12.5,0).rotation.z=Math.PI/2,O.b([-2.4,6.9,2.4,7.6],13,16,new rn({color:4156415,toneMapped:!1}))}let Vt=s(15722972,{roughness:1});t.blind(ln.blind,W,-1,Vt,s(9077624,{roughness:.5,metalness:.3}));let Zt=p("lamp","gwiazdy_kuchnia",e),Gt=new le({color:13885168,transparent:!0,opacity:.75,roughness:.2,emissive:7317759,emissiveIntensity:0}),ee=new le({color:11126e3,roughness:.3,emissive:3112447,emissiveIntensity:0});Zt.userData.wall=[1,W];let Kt=new rn({map:We(64,64,(O,Q)=>{let gt=O.createRadialGradient(Q/2,Q/2,0,Q/2,Q/2,Q/2);gt.addColorStop(0,"rgba(214,232,255,1)"),gt.addColorStop(.22,"rgba(120,176,255,.75)"),gt.addColorStop(1,"rgba(120,176,255,0)"),O.fillStyle=gt,O.fillRect(0,0,Q,Q)}),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0});{let O=ln.blind,Q=W-4,gt=[],Mt=Ht=>(Ht.castShadow=!1,Zt.add(Ht),Ht);ln.stars.forEach(([Ht,$t,zt],Ct)=>{let Pt=zt?11:6,Xt=Pt*.42,Ot=(Fe,cn)=>Array.from({length:10},(Hn,gn)=>{let Ls=Math.PI/2+gn*Math.PI/5,yi=gn%2?cn:Fe;return new Bt(Math.cos(Ls)*yi,Math.sin(Ls)*yi)}),oe=new Ee(Ot(Pt,Xt));zt&&oe.holes.push(new wn(Ot(Pt*.72,Xt*.72)));let te=Mt(new Ge(new ze(oe,{depth:1,bevelEnabled:!1}).translate(0,0,-.5),Gt));te.position.set(Ht,$t,Q),te.rotation.y=[.5,-.35,.1,.3,-.6,.15,-.3,.2][Ct%8];for(let Fe=0;Fe<10;Fe++)if(zt||Fe%2===0){let cn=Math.PI/2+Fe*Math.PI/5,Hn=(Fe%2?Xt:Pt*(zt?.8:.6))*(zt?.88:1),gn=Math.cos(cn)*Hn;gt.push([Ht+gn*Math.cos(te.rotation.y),$t+Math.sin(cn)*Hn,Q-gn*Math.sin(te.rotation.y)])}c([Ht,$t+Pt,Q],[Ht,O.z-2,Q],.15,Vt,Zt).castShadow=!1;for(let Fe=$t+Pt+8,cn=Ct;Fe<O.z-4;Fe+=10,cn++)gt.push([Ht+(cn%2?1.6:-1.6),Fe,Q]);Mt(new Ge(new Re(zt?11:7,8,6),Ai)).position.set(Ht,$t,Q)});let $=new Ne,mt=Mt(new Kn(new Re(.75,8,6),ee,gt.length));gt.forEach(([Ht,$t,zt],Ct)=>mt.setMatrixAt(Ct,$.makeTranslation(Ht,$t,zt)));let ut=W-12,Ft=gt.filter(([Ht,$t])=>Ht>O.span[0]+3&&Ht<O.span[1]-3&&$t>O.bottom&&$t<O.z-9),Nt=Mt(new Kn(new Ve(7,7).rotateY(Math.PI),Kt,Ft.length));Nt.raycast=()=>{},Nt.receiveShadow=!1,Ft.forEach(([Ht,$t],zt)=>Nt.setMatrixAt(zt,$.makeTranslation(Ht,$t,ut)))}let Qt=ln.pendant,R=s(15790060,{roughness:.5}),M=s(12884554,{roughness:.3,metalness:.45}),ot={},vt=O=>O.traverse(Q=>{Q.isMesh&&(Q.castShadow=!1)});{let O=p("lamp","kuchnia_sufit"),Q=Qt.a/2,gt=$=>[Qt.x-$,Qt.y-$,Qt.x+$,Qt.y+$],Mt=ot.kuchnia_sufit=new le({color:16052972,roughness:.4,emissive:0});l(gt(6),n-3.4,n-.4,R,.4,O),l(gt(3),n-4,n-3.4,j,0,O),c([Qt.x,n-4,Qt.y],[Qt.x,Qt.z+Qt.h,Qt.y],.3,R,O),l(gt(Q),Qt.z,Qt.z+11,R,.2,O),l(gt(Q+.1),Qt.z+11,Qt.z+14.5,j,0,O),l(gt(Q),Qt.z+14.5,Qt.z+Qt.h,R,.2,O),o(new De(Q-.6,Q-.6,.6,24),Mt,Qt.x,Qt.z-.1,Qt.y,O),o(new Re(16,10,8).scale(1,1.6,1),Ai,Qt.x,Qt.z+18,Qt.y,O),vt(O)}{let O=p("lamp","kuchnia_blat"),Q=ot.kuchnia_blat=new le({color:16052972,roughness:.4,emissive:0});for(let gt of ln.spots.xs)a(4.8,4.8,11,R,gt,n-11.4,ln.spots.y,O),a(4.2,4.2,.5,M,gt,n-11.7,ln.spots.y,O),a(2.9,2.9,.4,Q,gt,n-11.95,ln.spots.y,O),o(new Re(12,10,8),Ai,gt,n-7,ln.spots.y,O);vt(O)}let ct=Sm(i,[{at:[Qt.x,Qt.y,Qt.z-.5],inner:.72,outer:.05},...ln.spots.xs.map(O=>({at:[O,ln.spots.y,n-12],inner:.93,outer:.5}))],[[X,xt.end,X+B,W,G-.5],[z-B,dt.tower[1],z,W,G-.5],[X,W-B,z,W,G-.5],[X,xt.end,X+nt.depth,W,nt.z0+.5],[z-nt.depth,dt.tower[1],z,W,nt.z0+.5]],[X,552]),Tt=O=>{let Q=O.onBeforeCompile,gt=O.customProgramCacheKey(),Mt=$=>$.toFixed(2);O.onBeforeCompile=($,mt)=>{Q.call(O,$,mt),$.fragmentShader=$.fragmentShader.replace("#include <opaque_fragment>",`{
          vec3 eyeP = (uDownInv * vec4(cameraPosition, 1.0)).xyz, look = normalize(vDownP - eyeP), nrm = normalize(mat3(uDownInv) * inverseTransformDirection(normal, viewMatrix)), ray = reflect(look, nrm);
          float fres = 0.06 + 0.32 * pow(1.0 - clamp(-dot(look, nrm), 0.0, 1.0), 4.0);
          vec3 around = (reflectedLight.indirectDiffuse + reflectedLight.directDiffuse + totalEmissiveRadiance) / max(diffuseColor.rgb, vec3(0.003));
          vec3 env = mix(vec3(0.42, 0.40, 0.38), vec3(0.95), smoothstep(-0.25, 0.35, ray.y));
          float t = (${Mt(W)} - vDownP.z) / max(ray.z, 0.001); vec3 q = vDownP + ray * t;
          if (ray.z > 0.001) env += 1.6 * smoothstep(${Mt(V.rect[0])}, ${Mt(V.rect[0]+6)}, q.x) * (1.0 - smoothstep(${Mt(V.rect[2]-6)}, ${Mt(V.rect[2])}, q.x)) * smoothstep(${Mt(G)}, ${Mt(G+6)}, q.y) * (1.0 - smoothstep(${Mt(ln.blind.bottom-6)}, ${Mt(ln.blind.bottom)}, q.y));
          env *= mix(1.0, 0.35, smoothstep(0.5, 0.9, nrm.y));                 // płyta: nad nią jest ciemny spód szafek
          outgoingLight += around * env * fres * 0.8;
          if (uDownOn) for (int i = 0; i < ${ct.n}; i++) {
            vec3 d = uDownAt[i] - vDownP; float along = dot(d, ray), miss = length(d - ray * along);
            if (along > 0.0) outgoingLight += uDownColor[i] * (0.9 * (1.0 - smoothstep(3.0, 5.0, miss)) + 0.10 * (1.0 - smoothstep(4.0, 26.0, miss)));
          }
        }
        #include <opaque_fragment>`)},O.customProgramCacheKey=()=>gt+"|lakier",O.needsUpdate=!0},Ut={kuchnia_sufit:{power:Qt.power,first:0,count:1,on:!1,rgb:[255,255,255],level:0},kuchnia_blat:{power:ln.spots.power,first:1,count:3,on:!1,rgb:[255,255,255],level:0}};return{patch(O){ct.patch(O),(O===m||O===g)&&Tt(O)},lamps:Object.values(Ut),setLamp(O,Q,gt=[255,255,255],Mt=1){let $=Q?.3+.7*Mt:0;if(O==="gwiazdy_kuchnia"){ee.emissiveIntensity=1.6*$,Gt.emissiveIntensity=.55*$,Kt.opacity=.8*$;return}let mt=Ut[O];Object.assign(mt,{on:Q,rgb:gt,level:mt.power*$}),ct.set(mt.first,mt.count,gt,mt.level),ot[O].emissive.setRGB(...gt.map(ut=>ut/255),ue),ot[O].emissiveIntensity=$}}}var Em=["jadalnia_2","jadalnia_1"];function Tm({root:i,kit:t,season:e,wallHeight:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,paintWalls:h}=t,u=77,f=()=>(u=u*16807%2147483647)/2147483647,p=(V,B,L=i)=>{let U=new we;return U.userData.tap=[V,B],L.add(U),U},d=p("surface","jadalnia"),_=s(15921389,{roughness:.22}),m=s(1776414,{roughness:.42}),g=s(723725,{roughness:.7}),b=s(12172480,{roughness:.25,metalness:.45}),A=s(15000287,{roughness:.4});h(cs.walls);let{x:y,y:E,l:w,w:x,h:S}=cs.table,j=t.track(_.clone());j.roughness=.08;{let V=r(We(64,256,(U,K,tt)=>{U.fillStyle="#b89d80",U.fillRect(0,0,K,tt);for(let et=0;et<90;et++)U.fillStyle=`rgba(${f()<.5?"120,92,66":"214,190,162"},${.1+f()*.18})`,U.fillRect(f()*K,f()*tt,1+f()*2,30+f()*120)}),{roughness:.7});l([y-w/2,E-x/2,y+w/2,E+x/2],S-4,S,j,.4,d);let B=l([y-62,E-28,y+62,E+28],S-12,S-4,_,0,d).geometry.attributes.position;for(let U=0;U<B.count;U++)B.getY(U)<0&&B.setXYZ(U,B.getX(U)*.985,B.getY(U),B.getZ(U)*.96);l([y-55,E-27,y+55,E+27],.4,4.4,_,.3,d);let L=(U,K,tt)=>{let wt=new Ee([[-K*34-11,S-12],[-K*34+11,S-12],[K*34+11,4.4],[K*34-11,4.4]].map(Wt=>new Bt(...Wt))),ht=new ze(wt,{depth:15,bevelEnabled:!1}),Y=ht.attributes.uv;for(let Wt=0;Wt<Y.count;Wt++)Y.setXY(Wt,Y.getX(Wt)/60,Y.getY(Wt)/90);o(ht,tt,y,0,U,d)};L(E-16,1,V),L(E+1,-1,_)}let v=s(3107381,{roughness:.55,side:Te}),T=s(4950591,{roughness:.55,side:Te}),N=s(15987170,{roughness:.7,side:Te}),C=(V,B,L,U,K)=>{let tt=[],et=[];for(let{a:ht,reach:Y,rise:Wt,sag:Vt,width:Zt,from:Gt}of V){let ee=Math.cos(ht),Kt=Math.sin(ht),Qt=M=>[Y*M**1.25,Wt*Math.sin(M*Vt)/Math.sin(Math.min(Vt,Math.PI/2))],R=tt.length/3;for(let M=0;M<=9;M++){let ot=M/9,[vt,ct]=Qt(ot),Tt=(ot-Gt)/(1-Gt),Ut=Tt<=0?.35:Math.max(.3*(1-Tt),Zt/2*Math.sin(Math.PI*Math.min(1,Tt)**.75));for(let O of[-1,0,1])tt.push(ee*vt-Kt*O*Ut,ct+Math.abs(O)*Ut*.28,Kt*vt+ee*O*Ut);if(M<9)for(let O of[0,1]){let Q=R+M*3+O;et.push(Q,Q+3,Q+1,Q+1,Q+3,Q+4)}}}let wt=new He;return wt.setAttribute("position",new me(tt,3)),wt.setIndex(et),wt.computeVertexNormals(),o(wt,B,L,U,K,d)},P=({x:V,y:B,r:L,h:U,leaves:K,blooms:tt},et)=>{let ft=Array.from({length:K},(wt,ht)=>{let Y=(ht+.5)/K;return{a:ht*2.4+f()*.3,reach:L*(.3+.7*Y)*(.88+f()*.12),rise:U*(1-.5*Y)*(.88+f()*.12),sag:1.45+Y*.95,width:L*(.27+f()*.07),from:.4}});C(ft.filter((wt,ht)=>ht%3),v,V,et,B),C(ft.filter((wt,ht)=>ht%3===0),T,V,et,B),C(Array.from({length:tt},(wt,ht)=>({a:.6+ht*2.3,reach:L*.5,rise:U*1.12,sag:1.5,width:L*.2,from:.8})),N,V,et,B)};{let V=cs.plant,B=s(13213770,{roughness:.25,metalness:.45});a(5.6,5,7.5,m,V.x,S,V.y,d),a(5.7,5.6,4,B,V.x,S+7.5,V.y,d),P(V,S+10);let L=cs.floorPlant;a(17,13,28,s(9277588,{roughness:.6}),L.x,.4,L.y,d),a(15.5,15.5,.6,s(3812386,{roughness:1}),L.x,28,L.y,d),P(L,27)}let F=new we;e.add(F);let X=s(12850716,{roughness:.95}),z=new le({transparent:!0,roughness:1,map:We(256,256,Lb)});t.track(z);let W=43,I=56,G=.13,st=nt(),D=(V,B,L)=>{let U=ht=>{let Y=new we;return Y.position.set(V,0,B),Y.rotation.y=L,ht.add(Y),Y},K=U(d),tt=(ht,Y,Wt,Vt,Zt=0,Gt=K)=>o(ht,Y,Wt,Vt,Zt,Gt);tt(st.sled,b,0,.4),tt(st.legBack,A,0,0),tt(st.legFront,m,0,0),tt(st.seat,m,0,0);let et=new we;et.position.set(-19,44,0),et.rotation.z=G,K.add(et),tt(st.pad,m,-2.2,0,0,et),tt(st.shell,_,-4.2,0,0,et);for(let ht of[10,17,24,31,38])tt(st.seam,g,1.85,ht,0,et);tt(st.handle,b,-1,I-1.6,0,et);let ft=U(F),wt=new we;wt.position.copy(et.position),wt.rotation.copy(et.rotation),ft.add(wt),tt(st.cover,X,-1.2,I-21.6,0,wt),tt(st.print,z,-6.35,I-23,0,wt).castShadow=!1};for(let V of cs.chairs)D(V,E-cs.seat,-Math.PI/2),D(V,E+cs.seat,Math.PI/2);function nt(){let V=Gt=>new Ee(Gt.map(ee=>new Bt(...ee))),B=(Gt,ee,Kt)=>new ze(Gt,{depth:ee-2*Kt,bevelEnabled:Kt>0,bevelThickness:Kt,bevelSize:Kt,bevelOffset:-Kt,bevelSegments:3,curveSegments:16}).translate(0,0,Kt),L=W/2,U=W/2-3,K=V([[-U,0],[U,0],[L,I],[8.5,I]]);K.absarc(0,I,8.5,0,Math.PI,!0),K.lineTo(-L,I),K.closePath();let tt=(Gt,ee=0)=>Gt.rotateY(Math.PI/2).translate(ee,0,0),et=[17,38],ft=[-19,3],wt=Math.hypot(et[0]-ft[0],et[1]-ft[1]),ht=Math.atan2(et[0]-ft[0],et[1]-ft[1]),Y=(Gt,ee)=>tt(B(V([[-10.5,0],[10.5,0],[19.5,wt],[-19.5,wt]]),Gt,0)).translate(ee,0,0).rotateZ(-ht).translate(ft[0],ft[1],0),Wt=new Ee;Wt.moveTo(-21,40),Wt.lineTo(-21,47),Wt.quadraticCurveTo(0,45,14,47),Wt.absarc(15,40,7,Math.PI/2,-Math.PI/2,!0),Wt.lineTo(13,35),Wt.absarc(14,39.5,1.5,-Math.PI/2,Math.PI/2,!1),Wt.closePath();let Vt=new Ee;Vt.moveTo(24,-19),Vt.lineTo(-8,-19),Vt.absarc(-8,0,19,-Math.PI/2,Math.PI/2,!0),Vt.lineTo(24,19),Vt.lineTo(24,15.5),Vt.lineTo(-8,15.5),Vt.absarc(-8,0,15.5,Math.PI/2,-Math.PI/2,!1),Vt.lineTo(24,-15.5),Vt.closePath();let Zt=V([[-L+1.5,-21],[L-1.5,-21],[L+1,23],[-L-1,23]]);return{pad:tt(B(K,4,1.4)),shell:tt(B(K,2,.4)),handle:new De(1,1,18,14).rotateX(Math.PI/2),seam:new Le(.2,.7,W-5),legBack:Y(1.6,-1.6),legFront:Y(2.2,0),seat:B(Wt,W-2,1).translate(0,0,-(W-2)/2),sled:new ze(Vt,{depth:1.6,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2).translate(0,1.6,0),cover:tt(B(Zt,9.6,2.4),-4.8),print:new Ve(38,38).rotateY(-Math.PI/2)}}let H=cs.pendants,J=s(2500138,{roughness:.35,metalness:.3}),k={},it=l([y-H.step-5,E-4,y+H.step+5,E+4],n-3.5,n-.5,m,0,d);it.castShadow=!1,it.raycast=()=>{};let rt=new le({color:13620180,transparent:!0,opacity:.2,roughness:.05,depthWrite:!1}),dt=(()=>{let L=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([tt,et])=>new at(tt*14.5,11.5,et*14.5)),U=L.map(tt=>new at(tt.x*1.08,-11.5,tt.z*1.08)),K=new at(0,11.5-1.5,0);return L.flatMap((tt,et)=>{let ft=(et+1)%4,wt=tt.clone().add(L[ft]).multiplyScalar(.5).lerp(K,.45);return[[tt,U[ft]],[L[ft],U[et]],[tt,wt],[wt,L[ft]]]})})();for(let[V,B,L]of[["jadalnia_2",[-H.step,H.step],H.power2],["jadalnia_1",[0],H.power1]]){let U=p("lamp",V),K=new le({color:16052972,roughness:.4,emissive:0});for(let tt of B){let et=y+tt,ft=[c([et,n-3,E],[et,H.z+13,E],.35,J,U),a(1.3,1.3,4,J,et,H.z+11,E,U),a(4.8,4.8,2.4,b,et,H.z+8.6,E,U)],wt=new Kn(new De(.42,.42,1,6),J,dt.length),ht=new Mn;dt.forEach(([Y,Wt],Vt)=>{ht.position.copy(Y).add(Wt).multiplyScalar(.5),ht.scale.set(1,Y.distanceTo(Wt),1),ht.quaternion.setFromUnitVectors(new at(0,1,0),Wt.clone().sub(Y).normalize()),ht.updateMatrix(),wt.setMatrixAt(Vt,ht.matrix)}),wt.position.set(et,H.z,E),U.add(wt),ft.push(o(new Re(10,32,22),rt,et,H.z,E,U),o(new Re(3.6,20,14),K,et,H.z+.5,E,U),o(new Re(15,12,8),Ai,et,H.z,E,U));for(let Y of ft)Y.castShadow=!1}k[V]={opal:K,power:L,on:!1,rgb:[255,255,255],level:0}}let xt=wh(i,[y,E,H.z],[[y-w/2,E-x/2,y+w/2,E+x/2,S-1]],{fade:1.25,base:.1,open:!0,near:190}),_t={value:[-H.step,0,H.step].map(V=>new Ke(y+V,H.z,E,0))},Rt={value:new se},lt=V=>{let B=V.onBeforeCompile,L=V.customProgramCacheKey(),U=et=>et.toFixed(2),K=Xn.find(et=>et.id==="jadalnia"),tt=cs.plant;V.onBeforeCompile=(et,ft)=>{B.call(V,et,ft),Object.assign(et.uniforms,{uShine:_t,uShineTint:Rt}),et.fragmentShader=et.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uShine[3]; uniform vec3 uShineTint;`).replace("#include <opaque_fragment>",`if (vLampP.y > ${U(S-.3)}) {
            vec3 ray = normalize(vLampP - (uLampInv * vec4(cameraPosition, 1.0)).xyz); float grazing = pow(1.0 - abs(ray.y), 2.0); ray.y = abs(ray.y);
            vec3 lit = outgoingLight;
            float t = (${U(K.rect[0])} - vLampP.x) / max(ray.x, 0.001); vec3 q = vLampP + ray * t;                         // jasne okno na wschodniej ścianie
            if (ray.x > 0.001) outgoingLight += lit * (0.1 + 0.5 * grazing) * smoothstep(${U(K.rect[1])}, ${U(K.rect[1]+9)}, q.z) * (1.0 - smoothstep(${U(K.rect[3]-9)}, ${U(K.rect[3])}, q.z)) * (1.0 - smoothstep(${U(K.z1-9)}, ${U(K.z1)}, q.y));
            vec3 c = vec3(${U(tt.x)}, ${U(S+22)}, ${U(tt.y)}) - vLampP, away = (c - ray * max(dot(c, ray), 0.0)) / vec3(17.0, 12.0, 17.0);       // liście
            outgoingLight = mix(outgoingLight, lit * vec3(0.42, 0.6, 0.42), (0.16 + 0.5 * grazing) * (1.0 - smoothstep(0.55, 1.1, length(away))));
            for (int i = 0; i < 3; i++) {                       // kule: ostry środek i miękka poświata
              vec3 d = uShine[i].xyz - vLampP; float miss = length(d - ray * dot(d, ray));
              outgoingLight += uShineTint * uShine[i].w * (0.75 * (1.0 - smoothstep(3.0, 5.0, miss)) + 0.16 * (1.0 - smoothstep(4.0, 20.0, miss)));
            }
          }
          #include <opaque_fragment>`)},V.customProgramCacheKey=()=>L+"|gloss",V.needsUpdate=!0};return{patch(V){xt.patch(V),V===j&&lt(V)},lamps:Object.values(k),setLamp(V,B,L,U=1){let K=k[V],tt=.3+.7*U;Object.assign(K,{on:B,rgb:L,level:K.power*tt}),K.opal.emissive.setRGB(...L.map(ht=>ht/255),ue),K.opal.emissiveIntensity=B?tt:0;let et=Object.values(k).filter(ht=>ht.on),ft=et.reduce((ht,Y)=>ht+Y.level,0),wt=ft?[0,1,2].map(ht=>et.reduce((Y,Wt)=>Y+Wt.rgb[ht]*Wt.level,0)/ft):[0,0,0];xt.set(ft>0,wt,ft),Rt.value.setRGB(...wt.map(ht=>ht/255),ue),_t.value.forEach((ht,Y)=>{let Wt=k[Y===1?"jadalnia_1":"jadalnia_2"];ht.w=Wt.on?Wt.level/Wt.power:0})}}}function Lb(i){let t=(n,s,r,o,l=r)=>{i.fillStyle=o,i.beginPath(),i.ellipse(n,s,r,l,0,0,7),i.fill()},e=(n,s,r)=>{for(let o=0;o<6;o++)i.save(),i.translate(n,s),i.rotate(o*Math.PI/3),t(0,-r*.62,r*.26,"#f1efec",r*.42),i.restore()};e(42,40,20),e(214,92,20),e(190,226,17),t(70,84,13,"#f1efec");for(let n=0;n<16;n++){let s=n/16*Math.PI*2;t(126+Math.cos(s)*50,158+Math.sin(s)*42,15,"#f1efec")}t(126,158,54,"#f1efec",46),t(126,144,34,"#eab99b",22),i.fillStyle="#f1efec",i.fillRect(84,112,84,14),t(98,150,7,"#e39a86"),t(154,150,7,"#e39a86"),t(113,140,4,"#1a1a1a"),t(139,140,4,"#1a1a1a"),t(106,168,24,"#fbfaf8",10),t(146,168,24,"#fbfaf8",10),t(126,155,7,"#c4161c"),t(126,180,7,"#c4161c",4)}var Am=i=>{let t=[0,1,2].map(n=>i.reduce((s,r)=>s+r[n],0)/i.length),e=Math.max(...t);return{rgb:e?t.map(n=>n*255/e):[0,0,0],level:Math.min(1,e/128)}};function Rm({root:i,mat:t,wallHeight:e,ambient:n,floors:s}){let r=51,o=()=>(r=r*16807%2147483647)/2147483647,l=ei({root:i,mat:t,wallHeight:e,room:"salon"}),{group:a,onWall:c,mat:h,textured:u,add:f,box:p,cyl:d,rod:_,prism:m,paintWalls:g,respond:b,materials:A}=l,[y,E,w]=an.room,x=h(15789802,{roughness:.3}),S=h(15525852,{roughness:.5}),j=h(1381914,{roughness:.45}),v=h(12172480,{roughness:.25,metalness:.45}),T=h(4934736,{roughness:1}),N=new le({color:12574940,transparent:!0,opacity:.3,roughness:.05,depthWrite:!1}),C=(R,M,ot=i)=>{let vt=new we;return vt.userData.tap=[R,M],ot.add(vt),vt};g(an.walls);let P=an.cabinet,F=y+.8+P.d;{let R=y+.8;p([R,P.y0,F-2,P.y1],P.z0,P.h-1.8,x),p([R,P.y0,F,P.y1],P.h-1.8,P.h,x);let M=[[P.y1,P.y1],...[...P.splits].reverse(),[P.y0,P.y0]];for(let ot=0;ot<3;ot++){let[[vt,ct],[Tt,Ut]]=[M[ot],M[ot+1]],O=.35,Q=P.z0,gt=P.h-2.1,Mt=new Ee([[-(vt-O),gt],[-(ct-O),Q],[-(Ut+O),Q],[-(Tt+O),gt]].map($=>new Bt(...$)));f(new ze(Mt,{depth:1.8,bevelEnabled:!1}).rotateY(Math.PI/2),x,F-1.9,0,0)}for(let ot of[R+4,F-6])for(let vt of[P.y0+5,(P.y0+P.y1)/2,P.y1-5])p([ot-1.2,vt-1.2,ot+1.2,vt+1.2],.3,P.z0,v);p([R+6,an.tv.y-42,R+15,an.tv.y+42],P.h,P.h+6,j,1);for(let ot of an.speakers)p(ot,.3,41,j,.8)}let X=c(0,y);X.userData.tap=["tv","salon"];let z=an.tv,W={y0:z.y-z.w/2,y1:z.y+z.w/2,z0:z.z-z.h/2,z1:z.z+z.h/2},I=h(658190,{roughness:.08}),G=new rn({toneMapped:!1});p([y+4,z.y-45,y+8,z.y+45],W.z0+12,W.z1-12,j,0,X),p([y+8,W.y0,y+11,W.y1],W.z0,W.z1,v,.6,X);let st=f(new Ve(z.w-1.6,z.h-3).rotateY(Math.PI/2),I,y+11.15,z.z+.7,z.y,X);st.castShadow=!1;let D={margin:78,w:72,h:60},nt=z.w+2*D.margin,H=z.h+2*D.margin,J=new oi(new Uint8Array(D.w*D.h*4),D.w,D.h);J.magFilter=J.minFilter=yn,J.colorSpace=ue;let k=f(new Ve(nt,H).rotateY(Math.PI/2),new rn({map:J,color:11854047,transparent:!0,blending:ss,depthWrite:!1,toneMapped:!1}),y+.95,z.z,z.y,X);k.castShadow=k.receiveShadow=k.visible=!1,k.raycast=()=>{};let it=R=>{let M=J.image.data,ot=[0,0,0],vt=0;for(let ct=0;ct<D.h;ct++)for(let Tt=0;Tt<D.w;Tt++){let Ut=(Tt+.5)/D.w*nt-D.margin,O=(ct+.5)/D.h*H-D.margin,Q=Math.min(z.w,Math.max(0,Ut)),gt=Math.min(z.h,Math.max(0,O)),Mt=Math.hypot(Ut-Q,O-gt)/D.margin,$=R(Q/z.w,gt/z.h),mt=Math.max(0,1-Mt)**1.5;if(M.set([$[0]*mt,$[1]*mt,$[2]*mt,255],(ct*D.w+Tt)*4),!Mt){vt++;for(let ut=0;ut<3;ut++)ot[ut]+=$[ut]}}return J.needsUpdate=!0,Am([ot.map(ct=>ct/vt)])},rt=C("aquarium","salon",a),dt=an.aquarium,xt=new le({color:7313978,roughness:.8,emissive:8370234,emissiveIntensity:0}),_t=new le({color:14673642,roughness:.5,emissive:15268863,emissiveIntensity:0}),Rt=Eh(new Ve(1,1).rotateY(Math.PI/2),R=>Math.sin(Math.PI*R)**2,{from:-.9,to:1.9,spread:.35,tint:10478312,strength:.75});{let[R,M,ot,vt]=dt.rect,ct=dt.h,Tt=ct+dt.tank;p([R,M,ot,vt],.3,ct-.4,x,0,rt),p([R+.5,M+.5,ot-.5,vt-.5],ct,ct+5,h(1710877,{roughness:1}),0,rt),p([R+.1,M+.3,R+.7,vt-.3],ct,Tt-.4,j,0,rt);let Ut=30,O=13,Q=new Kn(new pa(1,0).scale(2.3,.5,2.3),xt,Ut*O),gt=new Ne,Mt=new ri,$=new ki;for(let Nt=0;Nt<Ut;Nt++){let Ht=R+3+o()*20,$t=M+3.5+o()*(vt-M-7),zt=17+o()*13;for(let Ct=0;Ct<O;Ct++){$.set(o()*.8-.4,o()*6,o()*.8-.4);let Pt=.7+o()*.6;gt.compose(new at(Ht+o()*2,ct+5+zt*(Ct+1)/O,$t+o()*2),Mt.setFromEuler($),new at(Pt,Pt,Pt)),Q.setMatrixAt(Nt*O+Ct,gt),Q.setColorAt(Nt*O+Ct,new se().setHSL(.21+o()*.08,.6,.35+o()*.3))}}Q.castShadow=!1,Q.receiveShadow=!0,rt.add(Q);let mt=p([R,M,ot,vt],ct,Tt,N,0,rt);mt.castShadow=!1;for(let Nt of[R,ot])for(let Ht of[M,vt])p([Nt-.25,Ht-.25,Nt+.25,Ht+.25],ct,Tt,h(9418676,{roughness:.2}),0,rt);p([R+9,M+1,R+21,vt-1],Tt+4.4,Tt+6.6,j,.5,rt);let ut=p([R+10,M+2,R+20,vt-2],Tt+4,Tt+4.4,_t,0,rt);ut.castShadow=!1;for(let Nt of[M+1.5,vt-1.5])p([R+9,Nt-.4,R+21,Nt+.4],Tt,Tt+5,j,0,rt);let Ft=c(0,y);Rt.mesh.scale.set(1,72,100),Rt.mesh.position.set(y+.95,Tt+12,(M+vt)/2),Ft.add(Rt.mesh)}{let{rod:[R,M],z:ot,panels:vt}=an.curtains,ct=c(1,E),Tt=E+11;_([R,ot,Tt],[M,ot,Tt],1.2,v,ct);for(let O of[R,M])f(new Re(2.2,16,12),v,O,ot,Tt,ct);let Ut=u(We(256,1024,(O,Q,gt)=>{O.fillStyle="#6d6762",O.fillRect(0,0,Q,gt),O.fillStyle="#f0efed",O.fillRect(0,gt*.26,Q,gt*.35);for(let Mt=0;Mt<9;Mt++)for(let $=0;$<6;$++){let mt=($+.5)*Q/6,ut=gt*.283+Mt*gt*.038;O.fillStyle="#4b4844",O.beginPath(),O.arc(mt,ut,15,0,7),O.fill(),O.fillStyle="rgba(0,0,0,.25)",O.beginPath(),O.arc(mt+10,ut+7,15,0,7),O.fill(),O.fillStyle="#ffffff",O.beginPath(),O.arc(mt+9,ut+4,15,0,7),O.fill()}for(let Mt of[.23,.61])O.fillStyle="#17171a",O.fillRect(0,gt*Mt,Q,gt*.033),O.fillStyle="#c9c9cc",O.fillRect(0,gt*(Mt===.23?.228:.643),Q,3)}),{side:Te});for(let[O,Q]of vt){let Mt=new Ve(Q-O,ot+2,50,1),$=Mt.attributes.position;for(let mt=0;mt<$.count;mt++)$.setZ(mt,Math.sin(($.getX(mt)/(Q-O)+.5)*5*Math.PI*2)*3.8);Mt.computeVertexNormals(),f(Mt,Ut,(O+Q)/2,(ot+4)/2+1,Tt,ct)}}{let{x0:R,x1:M,y0:ot,y1:vt,d:ct}=an.sofa,Tt=vt-30,Ut=27,O=[22,45];m([[R+2,ot+1],[M-1,ot+1],[M-1,vt-4],[M-ct+4,vt-4],[M-ct+4,ot+ct-3],[R+2,ot+ct-3]],7,26,S);for(let[gt,Mt]of[[R+14,ot+14],[R+14,ot+ct-16],[M-ct+14,vt-16],[M-14,vt-16],[M-14,ot+14]])p([gt-6,Mt-4,gt+6,Mt+4],.3,7,v);p([R+2,ot+Ut-4,M-ct+1,ot+ct-1],...O,T,5),p([M-ct+1.5,ot+Ut-4,M-Ut+4,ot+ct-1],...O,T,5);let Q=(ot+ct+Tt)/2;for(let[gt,Mt]of[[ot+ct-.5,Q-.4],[Q+.4,Tt]])p([M-ct+2,gt,M-Ut+4,Mt],...O,T,5);p([R+2,ot,M,ot+Ut],24,67,T,6),p([M-Ut,ot+4,M,Tt+3],24,67,T,6),p([R+3,ot+1,R+78,ot+18],60,88,T,6);for(let[gt,Mt]of[[Q-74,Q-.4],[Q+.4,Q+74]])p([M-18,gt,M-1,Mt],60,88,T,6);p([M-15,ot+2,M,Q-75],56,74,T,5),p([R+79,ot+1,M-4,ot+15],56,74,T,5),p([M-ct,Tt,M-1,vt],7,56,S,6),p([M-ct+6,Tt-2,M-2,vt-1],50,64,T,5)}{let R=u(We(256,256,O=>{O.fillStyle="#17181c",O.fillRect(0,0,256,256);for(let Q=0;Q<3e3;Q++)O.fillStyle=Q%2?"rgba(66,68,78,.28)":"rgba(0,0,0,.3)",O.fillRect(o()*256,o()*256,2,5)}),{roughness:1});d(an.rug.r,an.rug.r,2.4,R,an.rug.x,.4,an.rug.y);let{x:M,y:ot,w:vt,l:ct,h:Tt}=an.table;p([M-23,ot-32,M+23,ot+32],2.9,7,x),p([M-23,ot+8,M+23,ot+32],7,26,x),p([M-23,ot-32,M+23,ot+32],26,29,x);for(let O of[-1,1])d(2.2,2.2,Tt-30,v,M,29,ot+O*21);let Ut=p([M-vt/2,ot-ct/2,M+vt/2,ot+ct/2],Tt-1,Tt,N);Ut.castShadow=!1;for(let O of[-1,1])p([M-vt/2,ot+O*ct/2-.2,M+vt/2,ot+O*ct/2+.2],Tt-1,Tt,h(8368296,{roughness:.2})),p([M+O*vt/2-.2,ot-ct/2,M+O*vt/2+.2,ot+ct/2],Tt-1,Tt,h(8368296,{roughness:.2}))}let lt={};{let{y:R,z:M,r:ot}=an.clock,vt=c(0,w),ct=ot*2+24,Tt=512/ct,Ut=new le({transparent:!0,depthWrite:!1,roughness:.4,map:We(512,512,gt=>{gt.fillStyle="#4a4e55",gt.textAlign="center",gt.textBaseline="middle",["twelve","1","2","three","4","5","six","7","8","nine","10","11"].forEach((Mt,$)=>{let mt=$*Math.PI/6,ut=Mt.length>2;gt.save(),gt.translate(256+Math.sin(mt)*ot*Tt,256-Math.cos(mt)*ot*Tt),($===0||$===6)&&gt.rotate(-Math.PI/2),gt.font=ut?"700 34px system-ui, sans-serif":`700 ${Mt==="7"?66:52}px Georgia, serif`,gt.fillText(Mt,0,0),gt.restore()})})}),O=f(new Ve(ct,ct).rotateY(-Math.PI/2),Ut,w-1.2,M,R,vt);O.castShadow=!1;let Q=f(new De(3.6,3.6,1.6,28).rotateZ(Math.PI/2),v,w-1.6,M,R,vt);Q.castShadow=!1;for(let[gt,Mt,$,mt]of[["h",20,2.6,2.8],["m",31,1.7,3.4]]){let ut=f(new Le(.4,Mt+6,$).translate(0,Mt/2-3,0),h(4014150,{roughness:.3,metalness:.3}),w-mt,M,R,vt);ut.castShadow=!1,lt[gt]=ut}}{let{y0:R,y1:M,z0:ot,z1:vt}=an.ac,ct=c(0,w),Tt=h(16053232,{roughness:.25});p([w-21,R,w-.6,M],ot+3,vt,Tt,4,ct),p([w-16,R+1,w-.6,M-1],ot,ot+8,Tt,3,ct),p([w-21.2,R+6,w-18,M-6],ot+6.5,ot+7.1,h(5593180),0,ct),p([w-19,R+7,w-12,M-7],ot+1.6,ot+2.6,h(14277339),0,ct)}let V={};{let R=an.strip,M=C("lamp","pasek_salon"),ot=new le({color:15132392,roughness:.6,emissive:0}),vt=Tt=>{Tt.rotation.y=Math.PI/4,Tt.castShadow=!1,Tt.userData.keep=Tt.userData.solid=!0};vt(f(new Le(2,R.h,1),v,R.x-.7,R.h/2+.3,R.y+.7,M)),vt(f(new Le(2.2,R.h,1.4),ot,R.x,R.h/2+.3,R.y,M)),f(new Le(20,R.h,20),Ai,R.x-7,R.h/2+.3,R.y+7,M).castShadow=!1;let ct=(Tt,Ut,O)=>{let Q=e-6,gt=Eh(new Ve(Tt,Q),Mt=>.12/(.12+(Mt*Tt/55)**2)*(1-Mt)**1.2,{to:Q/R.h,spread:.075,tint:Ut?14210772:11065558,strength:.95});return O(gt.mesh,Tt,Q),c(Ut?0:1,Ut?w:E).add(gt.mesh),gt};V.pasek_salon={on:!1,rgb:[255,255,255],power:0,full:R.power,tape:ot,glows:[ct(68,0,(Tt,Ut,O)=>{Tt.scale.x=-1,Tt.position.set(w-Ut/2,O/2,E+.95)}),ct(170,1,(Tt,Ut,O)=>{Tt.rotation.y=-Math.PI/2,Tt.position.set(w-.95,O/2,E+Ut/2)})]}}{let R=C("lamp","pasek_rtv"),M=new le({color:15132392,roughness:.6,emissive:0}),ot=P.y1-P.y0,vt=f(new Le(1.2,ot-4,.6).rotateX(Math.PI/2),M,F-5,P.z0-.4,(P.y0+P.y1)/2,R);vt.castShadow=!1,p([F-6,P.y0,F+20,P.y1],.4,P.z0-.5,Ai,0,R).castShadow=!1;let ct=P.d+95,Tt=45,Ut=Eh(new Ve(ct,ot+2*Tt).rotateX(-Math.PI/2),O=>{let Q=O*ct-(P.d-5);return Q<0?.55+.45*Math.exp(-((Q/16)**2)):1/(1+(Q/20)**2)*(1-Q/100)},{from:-Tt/ot,to:1+Tt/ot,spread:.07,tint:11775142,strength:1});Ut.mesh.position.set(y+.8+ct/2,.75,(P.y0+P.y1)/2),R.add(Ut.mesh),V.pasek_rtv={on:!1,rgb:[255,255,255],power:0,full:an.under.power,tape:M,glows:[Ut]}}let B=an.lamp,L=new le({color:16184302,roughness:.4,emissive:0});{let R=C("room","salon"),M=[],ot=ct=>Math.sin(ct*Math.PI)*9,vt=e-13;M.push(f(new De(8,8,2.4,36),j,B.x,e-2,B.y,R));for(let ct of[-3.5,3.5]){let Tt=new Ei(Array.from({length:13},(Ut,O)=>{let Q=O/6-1;return new at(B.x+Q*48,vt,B.y+ot(Q)+ct)}));M.push(f(new Jn(Tt,40,.8,8),v,0,0,0,R),_([B.x+ct,vt,B.y+ct*.8],[B.x+ct,e-2,B.y+ct*.8],.6,v,R))}for(let ct of[-.84,-.28,.28,.84]){let Tt=B.x+ct*48,Ut=B.y+ot(ct);M.push(p([Tt-1.5,Ut-6,Tt+1.5,Ut+6],vt-1,vt+1,j,0,R),d(1.4,1.4,5,v,Tt,vt-6,Ut,R)),M.push(d(4.4,4.4,17,L,Tt,vt-23,Ut,R),d(5.6,5.6,19,N,Tt,vt-24.5,Ut,R))}for(let ct of M)ct.castShadow=!1}let U=new we;U.visible=!1,a.add(U);let K={};{let R=an.tree,M=C("lamp","choinka",U),ot=h(2639930,{roughness:1,side:Te,flatShading:!0});d(13,10,22,h(9182244,{roughness:.6}),R.x,.4,R.y,M),d(2.5,3,30,h(5915184),R.x,20,R.y,M);let vt=9,ct=26,Tt=ut=>R.r*Math.max(.05,1-((ut-ct)/(R.h-ct))**1.15);for(let ut=0;ut<vt;ut++){let Ft=ct+(R.h-ct)*ut/vt,Nt=Tt(Ft),Ht=44,$t=new Ss(Nt,30-ut*.9,Ht,1,!0),zt=$t.attributes.position;for(let Ct=0;Ct<zt.count;Ct++)if(zt.getY(Ct)<0){let Pt=Ct%(Ht+1)%Ht,Xt=(Pt%2?.74:1)*(.9+.1*Math.sin(Pt*2.7+ut));zt.setXYZ(Ct,zt.getX(Ct)*Xt,zt.getY(Ct)+(Pt%2?4:-1.5),zt.getZ(Ct)*Xt)}$t.computeVertexNormals(),f($t,ot,R.x,Ft+12,R.y,M).rotation.y=ut*1.3}let Ut=(ut,Ft,Nt=.93)=>[R.x+Math.cos(Ft)*Tt(ut)*Nt,ut,R.y+Math.sin(Ft)*Tt(ut)*Nt],O=[h(1911902,{roughness:.2,metalness:.3}),h(13225686,{roughness:.2,metalness:.4})];for(let ut=0;ut<34;ut++){let Ft=ct+6+(R.h-ct-24)*ut/34,[Nt,Ht,$t]=Ut(Ft,ut*2.4);f(new Re(3,14,10),O[ut%2],Nt,Ht,$t,M)}for(let[ut,Ft,Nt,Ht]of[[5,0,1.7,h(11450831,{roughness:.4,metalness:.3})]]){let $t=Array.from({length:90},(zt,Ct)=>new at(...Ut(ct+8+(R.h-ct-20)*Ct/89,Ft+Ct/89*ut*6.283,.95)));f(new Jn(new Ei($t),260,Nt,6),Ht,0,0,0,M)}let Q=130,gt=[3101439,15266047].map(ut=>{let Ft=new Kn(new Re(1.25,8,6),new rn({color:ut,toneMapped:!1}),Q/2);return Ft.visible=!1,M.add(Ft),Ft}),Mt=new Ne;for(let ut=0;ut<Q;ut++)gt[ut%2].setMatrixAt(ut>>1,Mt.makeTranslation(...Ut(ct+4+(R.h-ct-12)*ut/Q,ut*2.39996,.99)));d(.2,1.6,12,O[1],R.x,R.h,R.y,M);let $=We(32,32,ut=>{let Ft=ut.createRadialGradient(16,16,0,16,16,16);Ft.addColorStop(0,"rgba(255,255,255,.85)"),Ft.addColorStop(.3,"rgba(255,255,255,.3)"),Ft.addColorStop(1,"rgba(255,255,255,0)"),ut.fillStyle=Ft,ut.fillRect(0,0,32,32)}),mt=[4877567,13622527].map((ut,Ft)=>{let Nt=Array.from({length:Q/2},(zt,Ct)=>Ct*2+Ft).flatMap(zt=>Ut(ct+4+(R.h-ct-12)*zt/Q,zt*2.39996,1.03)),Ht=new He;Ht.setAttribute("position",new me(Nt,3));let $t=new fr(Ht,new zs({map:$,color:ut,size:24,transparent:!0,depthWrite:!1,blending:ss,toneMapped:!1}));return $t.visible=!1,$t.raycast=()=>{},M.add($t),$t});K.choinka=ut=>{[...gt,...mt].forEach(Ft=>{Ft.visible=ut}),Vt("choinka",ut&&[[.2,.32,1.25],[.42,.57,1.25],[.37,.52,1.25]])}}{let R=C("lamp","domki",U),M=h(15987697,{roughness:.9}),ot=new le({color:8018490,emissive:16754240,emissiveIntensity:0}),vt=(Ct,Pt,Xt,Ot,oe,te)=>{let Fe=P.h+3;p([Ct-Ot/2,Pt-Xt/2,Ct+Ot/2,Pt+Xt/2],Fe,Fe+oe,te,0,R);let cn=new Ee([[-Xt/2-1,0],[Xt/2+1,0],[0,Xt*.55]].map(Hn=>new Bt(...Hn)));f(new ze(cn,{depth:Ot+2,bevelEnabled:!1}).rotateY(Math.PI/2),M,Ct-Ot/2-1,Fe+oe,Pt,R);for(let Hn of Xt>8?[-.25,.25]:[0]){let gn=p([Ct+Ot/2,Pt+Hn*Xt-1,Ct+Ot/2+.3,Pt+Hn*Xt+1],Fe+oe*.3,Fe+oe*.75,ot,0,R);gn.castShadow=!1}},ct=y+25,Tt=h(11028538),Ut=h(14203274);for(let Ct of[P.y1-36,P.y0+18])p([ct-10,Ct-12,ct+10,Ct+12],P.h,P.h+3,M,1.2,R);vt(ct-1,P.y1-36,15,11,8,Tt),vt(ct-4,P.y0+12,9,8,7,Ut),vt(ct+1,P.y0+21,8,8,6,Tt),d(.3,2,12,Tt,ct-4,P.h+3,P.y0+20,R);for(let[Ct,Pt]of[[ct+6,P.y1-27],[ct-5,P.y1-46],[ct+6,P.y0+9]])d(.1,2.6,9,h(3955272),Ct,P.h+3,Pt,R);K.domki=Ct=>{ot.emissiveIntensity=Ct?1.4:0,Vt("domki",Ct&&[[1,.42,.1],[1,.42,.1]])};let O=h(12098140,{roughness:.45,metalness:.35}),Q=h(15326388,{roughness:.5}),gt=h(14605014,{roughness:1}),Mt=h(4874568,{roughness:1}),$=new Ee(Array.from({length:72},(Ct,Pt)=>{let Xt=Pt/72*Math.PI*2,Ot=Pt%6===0&&Math.abs(Math.cos(Xt))<.9?.6:1;return new Bt(Math.cos(Xt)*19*Ot,Math.sin(Xt)*10.5*Ot)}));f(new ze($,{depth:.3,bevelEnabled:!1}).rotateX(-Math.PI/2).rotateY(Math.PI/2),O,ct+5,P.h+.1,187,U);for(let[Ct,Pt]of[[210,1],[163,-1]]){f(new Re(1,20,16).scale(4.6,5.6,5),gt,ct,P.h+5.4,Ct,U),f(new Re(1.1,12,10),h(14855574),ct+4.6,P.h+8.4,Ct,U);for(let oe of[-3,3])f(new Re(1.9,14,12),M,ct+6,P.h+1.9,Ct+oe,U);let Xt=new Ss(4.9,20,20,8,!0),Ot=Xt.attributes.position;for(let oe=0;oe<Ot.count;oe++){let te=(Ot.getY(oe)+10)/20;Ot.setZ(oe,Ot.getZ(oe)+Pt*te*te*1.6)}Xt.computeVertexNormals(),f(Xt,M,ct,P.h+18.5,Ct,U)}for(let[Ct,Pt,Xt]of[[195.5,9,9.5],[177,8.5,9]]){let Ot=ct+4,oe=P.h+.4;p([Ot-Pt/2,Ct-Pt/2,Ot+Pt/2,Ct+Pt/2],oe,oe+Xt,O,.4,U),p([Ot-Pt/2-.15,Ct-.8,Ot+Pt/2+.15,Ct+.8],oe,oe+Xt+.15,Q,0,U),p([Ot-.8,Ct-Pt/2-.15,Ot+.8,Ct+Pt/2+.15],oe,oe+Xt+.15,Q,0,U);for(let te of[-1,1])f(new on(1.5,.4,8,18).rotateX(te*.7),Q,Ot,oe+Xt+1.4,Ct+te*1.4,U).rotation.y=Math.PI/2;for(let te=0;te<9;te++)f(new Ss(.9,8,6).translate(0,4,0),Mt,Ot-3,oe+Xt-.5,Ct,U).rotation.set((te-4)*.36,0,.25+te%3*.2)}for(let[Ct,Pt,Xt,Ot]of[[1062,62,11542058,8198176],[1070,80,12172482,9277332]]){let oe=h(Xt,{roughness:1});for(let te of[-4,4])d(1.6,1.8,44,h(Ot),Ct+te,.4,Pt,U);f(new Re(1,18,14).scale(9,13,8),h(6974064),Ct,54,Pt,U),f(new Re(6.5,16,12),M,Ct,66,Pt+3,U),d(.6,7.5,46,oe,Ct,70,Pt,U)}let mt=h(11102015,{roughness:1}),ut=h(14997702,{roughness:1}),Ft=h(10194822,{roughness:1}),Nt=h(6175270,{roughness:1}),Ht=h(1513242,{roughness:.4}),$t=(Ct,Pt,Xt,Ot,oe,[te,Fe,cn]=[1,1,1])=>f(new Re(Ct,20,14).scale(te,Fe,cn),Pt,Xt,Ot,oe,U);an.moose.forEach(([Ct,Pt],Xt)=>{let Ot=62-Xt*5,oe=Xt?1:-1;for(let te of[-3.4,3.4])_([Ct+te,2,Pt],[Ct+te,Ot,Pt],1.3,mt,U),$t(2.6,Ht,Ct+te,2.2,Pt+1.4,[1,.8,1.5]);$t(8,Xt?ut:mt,Ct,Ot+3,Pt,[1,.7,.85]);for(let te=0;te<4;te++)$t(8.6-te*.7,ut,Ct,Ot+7+te*4.6,Pt,[1,.42,.85]);for(let te of[-1,1])_([Ct+te*7,Ot+20,Pt],[Ct+te*11.5,Ot+8,Pt+3],2.4,ut,U),$t(2.4,mt,Ct+te*11.8,Ot+6.4,Pt+3.2);for(let te of[0,1,2])$t(.8,Ht,Ct,Ot+8.4+te*4.6,Pt+7.2-te*.5);$t(6,mt,Ct,Ot+28,Pt+1,[.95,1.1,.95]),$t(5.4,mt,Ct,Ot+25,Pt+6,[1.15,.8,1]);for(let te of[-1,1])$t(1.4,M,Ct+te*2.3,Ot+31,Pt+5.8),$t(.7,Ht,Ct+te*2.3,Ot+31,Pt+7),_([Ct+te*5,Ot+31,Pt],[Ct+te*11,Ot+35,Pt],1,Nt,U),_([Ct+te*8.5,Ot+33.4,Pt],[Ct+te*9.4,Ot+39,Pt],.9,Nt,U);for(let te=0;te<7;te++)d(5.2-te*.68,5.6-te*.68,3.4,te%2?Ft:ut,Ct+oe*te*te*.16,Ot+32.5+te*3.2,Pt,U);$t(2.7,ut,Ct+oe*7.5,Ot+56,Pt)});{let{x:Ct,y:Pt,w:Xt,h:Ot}=an.gift,oe=h(11866655,{roughness:.45}),te=Xt/2;p([Ct-te,Pt-te,Ct+te,Pt+te],.4,Ot,M,.3,U),p([Ct-1.4,Pt-te-.2,Ct+1.4,Pt+te+.2],.5,Ot+.25,oe,0,U),p([Ct-te-.2,Pt-1.4,Ct+te+.2,Pt+1.4],.5,Ot+.25,oe,0,U);for(let Fe of[-1,1])f(new on(3,1,8,20).scale(1.3,.8,1.4),oe,Ct+Fe*4,Ot+2.4,Pt,U).rotation.z=Fe*.35}{let{x:Ct,y:Pt,r:Xt}=an.bauble,Ot=h(12753466,{roughness:.3,metalness:.5}),oe=h(12728870,{roughness:.8}),te=h(10246708,{roughness:.8}),Fe=h(15124900,{roughness:.8}),cn=$t(Xt,new le({color:15266552,transparent:!0,opacity:.17,roughness:.04,depthWrite:!1}),Ct,Xt+.6,Pt);cn.castShadow=!1;let Hn=f(new Re(Xt,40,28),new di({transparent:!0,depthWrite:!1,clipping:!0,vertexShader:`#include <clipping_planes_pars_vertex>
varying vec3 n, v; void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-mvPosition.xyz); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`#include <clipping_planes_pars_fragment>
varying vec3 n, v; void main(){
#include <clipping_planes_fragment>
float k = pow(1. - abs(dot(normalize(n), normalize(v))), 3.); gl_FragColor = vec4(.82, .9, .96, k * .55); }`}),Ct,Xt+.6,Pt,U);Hn.castShadow=!1,d(5.4,5.8,7,Ot,Ct,Xt*2-.6,Pt,U),f(new on(2.4,.5,8,20),Ot,Ct,Xt*2+8,Pt,U),d(12,13,1.6,M,Ct,2.6,Pt,U),$t(8.6,oe,Ct,14,Pt,[1,1.25,.9]),$t(7.2,te,Ct,29,Pt,[1,1.2,.95]),$t(4.6,Fe,Ct,26.4,Pt+4.4,[1.1,.9,.8]),$t(2,oe,Ct,28.6,Pt+8),$t(2.6,Fe,Ct,33.6,Pt+5,[.8,1.5,.7]);for(let gn of[-1,1])$t(.9,Ht,Ct+gn*2.8,31.6,Pt+6.1),$t(2.4,te,Ct+gn*7.4,34.5,Pt,[1.3,.7,.5]),_([Ct+gn*3,36,Pt],[Ct+gn*6,43,Pt],.8,Nt,U),_([Ct+gn*4.6,39.6,Pt],[Ct+gn*8,41,Pt],.7,Nt,U);$t(3,h(5012026,{roughness:.9}),Ct,13,Pt+7,[1.3,.6,.5])}let zt=c(1,E);U.add(zt);for(let[Ct,Pt,Xt]of[[1022,178,15921646],[1150,182,11739180]]){let Ot=new Ee(Array.from({length:14},(oe,te)=>{let Fe=te*Math.PI/7,cn=te%2?9:27;return new Bt(Math.sin(Fe)*cn,Math.cos(Fe)*cn)}));f(new ze(Ot,{depth:1,bevelEnabled:!0,bevelThickness:3.5,bevelSize:.1,bevelOffset:-4,bevelSegments:1}),h(Xt,{roughness:.9,flatShading:!0}),Ct,Pt,E+20,zt),_([Ct,Pt+24,E+20.5],[Ct,228,E+20.5],.2,M,zt)}}let tt=Tm({root:i,kit:l,season:U,wallHeight:e}),et=wm({root:i,kit:l,season:U,wallHeight:e}),ft=an.tree,wt=an.strip,ht=R=>(R+.5)/4,Y={pasek_salon:[0,1,2,3].map(R=>({at:[wt.x-14,wt.y+14,wt.h*ht(R)],reach:60})),pasek_rtv:[0,1,2,3].map(R=>({at:[F+4,P.y1-(P.y1-P.y0)*ht(R),7],reach:45})),choinka:[45,90,135].map(R=>({at:[ft.x,ft.y,R],reach:75})),domki:[P.y1-36,P.y0+18].map(R=>({at:[y+38,R,P.h+9],reach:22}))},Wt=ym(i,Object.values(Y).flat(),y-1);for(let R of new Set([...A(),...s]))Wt.patch(R),tt.patch(R),et.patch(R);function Vt(R,M){let ot=Object.keys(Y),vt=ot.slice(0,ot.indexOf(R)).reduce((ct,Tt)=>ct+Y[Tt].length,0);Wt.set(vt,Y[R].map((ct,Tt)=>M?M[Tt]:[0,0,0]))}let Zt={bulb:kn(i,B.x,B.z,B.y),on:!1,rgb:[255,255,255],power:0},Gt={on:!1,rgb:[255,255,255],power:0},ee=()=>{let R=[Zt,...Object.values(V),Gt,...[...tt.lamps,...et.lamps].map(M=>({...M,power:M.level*8}))];b(Zt.on?n.eye("salon",Zt.power*B.adapt):1,Ni(R,.004),s)},Kt=(R,M)=>{let ot=V[R];ot.on=!!M,Vt(R,M&&Sf(M,4,0,1,.14).map(vt=>vt.map(ct=>ct*.9)));for(let vt of ot.glows)vt.show(M);if(M){let{rgb:vt,level:ct}=Am(M);Object.assign(ot,{rgb:vt,power:ot.full*ct}),ot.tape.emissive.setRGB(...vt.map(Tt=>Tt/255),ue),ot.tape.emissiveIntensity=ct}else ot.tape.emissiveIntensity=0;ee()},Qt;return{refreshShadows:Zt.bulb.refresh,adapt:ee,setCeiling(R,M,ot=1){Object.assign(Zt,{on:R,rgb:M,power:B.power*(.3+.7*ot)}),Zt.bulb.set(R,M,Zt.power),L.emissive.setRGB(...M.map(vt=>vt/255),ue),L.emissiveIntensity=R?.4+.6*ot:0,ee()},setLamp(R,M,ot,vt=1){Em.includes(R)?(tt.setLamp(R,M,ot,vt),ee()):Mm.includes(R)?(et.setLamp(R,M,ot,vt),ee()):K[R]?K[R](M):Kt(R,M?Array(24).fill((ot??[255,255,255]).map(ct=>ct*(.35+.65*vt))):null)},setLeds(R,M){Kt(R,M)},setTv(R,M){let ot=JSON.stringify([R,M]);if(ot===Qt)return;Qt=ot,G.map?.dispose();let vt=R===null?null:bm(R);if(vt){let ct=new In(vt);ct.colorSpace=ue,ct.anisotropy=8,G.map||(G.needsUpdate=!0),G.map=ct}if(st.material=vt?G:I,Gt.on=k.visible=!!(vt&&M),Gt.on){let ct=document.createElement("canvas");ct.width=16,ct.height=9,ct.getContext("2d").drawImage(vt,0,0,16,9);let Tt=document.createElement("canvas");Tt.width=96,Tt.height=54;let Ut=Tt.getContext("2d");Ut.drawImage(ct,0,0,96,54);let O=Ut.getImageData(0,0,96,54).data,Q=Array.isArray(M)&&M,{rgb:gt,level:Mt}=it(($,mt)=>{if(Q)return Q;let ut=(Math.min(53,Math.floor((1-mt)*54))*96+Math.min(95,Math.floor($*96)))*4,Ft=[O[ut],O[ut+1],O[ut+2]];return Ft.map(Nt=>Nt*Math.min(2.2,200/Math.max(80,...Ft)))});Object.assign(Gt,{rgb:gt,power:5*Mt})}ee()},setAquarium(R,M=1){let ot=R?.35+.65*M:0;_t.emissiveIntensity=ot,xt.emissiveIntensity=.7*ot,Rt.show(R?Array(8).fill([190,235,240].map(vt=>vt*ot)):null)},setSeason(R){return U.visible===R?!1:(U.visible=R,Zt.bulb.refresh(),!0)},setTime(R,M){let ot=R%12+M/60;lt.m.rotation.x=M*Math.PI/30,lt.h.rotation.x=ot*Math.PI/6}}}var Cm=[7,14,21].flatMap(i=>Array.from({length:8},(t,e)=>[Math.cos(e*Math.PI/4)*i,Math.sin(e*Math.PI/4)*i])),Pm=i=>!!i&&["lamp","room","outdoor"].includes(i[0]),Ha=i=>{for(;i;i=i.parent)if(i.userData.tap)return i.userData.tap;return null};var Im=[[5.5,0],[6,5],[8.1,11.2],[11.9,16.6],[16.6,19.8],[21.6,21.4]],Db=[[6.5,0],[7,4.8],[9,10.4],[12.7,15.5],[17.1,18.7],[21.8,20.3]],Nb=[[21.3,22.1],[19.6,22.1],[16.6,21.3],[11.9,18.9],[7.3,14.6],[5,11.6],[3.1,10.7],[0,10.5]],Mf={w:8,d:21.8,h:22.1};function Lm(i,t){let e=new le({color:3554624,roughness:.55}),n=a=>new ws(a.map(c=>new Bt(...c))).getPoints(28),s=(a,c)=>new ze(new Ee([...a,...c]),{depth:Mf.w,bevelEnabled:!1}).translate(0,0,-Mf.w/2),r=s([new Bt(0,0),...n(Im)],n(Nb)),o=s(n(Im),n(Db).reverse()),l={};for(let{id:a,x:c,y:h,dir:u,top:f}of qi){l[a]??=new le({color:15330542,roughness:.35,emissive:0});let p=new we;p.position.set(c,f-Mf.h,h),p.rotation.y=-u*Math.PI/2,p.userData.tap=["outdoor",a];for(let[d,_]of[[r,e],[o,l[a]]]){let m=new Ge(d,_);m.castShadow=m.receiveShadow=!0,p.add(m)}i.add(p)}return{set(a,c,h=[255,226,186],u=1){let f=l[a];if(!f)return;let p=new se().setRGB(...h.map(_=>_/255),ue),d=c?.4+.6*u:0;f.emissive.copy(p),f.emissiveIntensity=d,qi.forEach((_,m)=>{_.id===a&&t.uniforms.uSconceCol.value[m].copy(p).multiplyScalar(d*70)})}}}var Ks=i=>i*Math.PI/180,Th=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function Nm(i,t,e=0){let n=Ks(i-e),s=Ks(t);return[Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)]}var Ub={sunny:0,"clear-night":0,windy:.2,partlycloudy:.45,"windy-variant":.6},Ob=["rainy","pouring","lightning","lightning-rainy","hail","snowy-rainy","fog"];function Um(i){if(!i||["unavailable","unknown"].includes(i.state))return{clouds:0,wet:!1};let t=i.attributes?.cloud_coverage;return{clouds:typeof t=="number"?t/100:Ub[i.state]??1,wet:Ob.includes(i.state)}}function Om(i,{clouds:t=0,wet:e=!1}={}){let n=Th(-6,10,i);return{dusk:n,day:n*(e?.78:.95-.08*t),direct:Th(-.6,7,i)*(1-Th(.3,.95,t)),warm:1-Th(1,22,i),clouds:t}}var ni=8,Js=16,Rn=Math.ceil((Ae.w+2*Js)/ni),Yi=Math.ceil((Ae.d+2*Js)/ni),Fb=380,wf=([i,t,e,n],s,r)=>s>=i&&s<e&&r>=t&&r<n,Bb=Sr.map(i=>Mr.find(({hinge:[t,e]})=>t>=i[0]&&t<=i[2]&&e>=i[1]&&e<=i[3])?.id??js.id),zb=0,Fm=1,Ah=2,Bm=3,zm=4,kb=(()=>{let i=new Uint8Array(Rn*Yi),t=new Uint8Array(Rn*Yi),e=new Uint8Array(Rn*Yi);for(let n=0;n<Yi;n++)for(let s=0;s<Rn;s++){let r=(s+.5)*ni-Js,o=(n+.5)*ni-Js,l=s+Rn*n,a=(u,f)=>u<0||f<0||u>Ae.w||f>Ae.d||u>En.x0&&u<En.x1&&f>En.y;if(a(r,o)){i[l]=Ah;continue}e[l]=[[-16,0],[16,0],[0,-16],[0,16]].some(([u,f])=>a(r+u,o+f))?1:0;let c=Sr.findIndex(u=>wf(u,r,o)),h=Xn.findIndex(u=>wf(u.rect,r,o));c>=0?(i[l]=zm,t[l]=c):h>=0?(i[l]=Bm,t[l]=h):i[l]=_h.some(u=>wf(u,r,o))?zb:Fm}return{kind:i,ref:t,skin:e}})(),Dm=null;function km(i={},t={}){let{kind:e,ref:n,skin:s}=kb,r=Rn*Yi,o=Dm??new Float32Array(r),l=new Float32Array(r),a=new Float32Array(r),c=(ni/Fb)**2;for(let d=0;d<r;d++)if(e[d]===Fm)l[d]=1;else if(e[d]===Bm){let _=Xn[n[d]];l[d]=1,a[d]=.5*(1-(i[_.id]??0))*(_.z1-_.z0)/230}else if(e[d]===zm){let _=Bb[n[d]],m=t[_]??0;l[d]=m,_==="wejsciowe"&&(a[d]=.5*m)}let h=[];for(let d=0;d<r;d++)l[d]>0&&h.push(d);for(let d=0;d<500;d++){let _=0;for(let m of h){let g=l[m],b=Math.min(g,l[m-1]),A=Math.min(g,l[m+1]),y=Math.min(g,l[m-Rn]),E=Math.min(g,l[m+Rn]),w=a[m]+b*o[m-1]+A*o[m+1]+y*o[m-Rn]+E*o[m+Rn],x=a[m]+c+b+A+y+E,S=1.965*(w/x-o[m]);o[m]+=S,S>_?_=S:-S>_&&(_=-S)}if(_<2e-5)break}for(let d=0;d<r;d++)l[d]||(o[d]=0);Dm=o;let u=new Float32Array(r),f=new Float32Array(r),p=new Uint8Array(r);for(let d=0;d<r;d++)(e[d]===Ah||s[d])&&(f[d]=1),l[d]>0&&(u[d]=Math.min(1,Math.max(0,o[d])**.75*1.12),p[d]=1),e[d]===Ah&&(u[d]=1);for(let d=0;d<4;d++){let _=[];for(let m=1;m<Yi-1;m++)for(let g=1;g<Rn-1;g++){let b=g+Rn*m;if(p[b]||e[b]===Ah)continue;let A=[b-1,b+1,b-Rn,b+Rn].filter(y=>p[y]);A.length&&_.push([b,A.reduce((y,E)=>y+u[E],0)/A.length])}for(let[m,g]of _)u[m]=g,p[m]=1}return{level:u,open:f}}function Hm({level:i},[t,e,n,s]){let r=0,o=0;for(let l=e+ni;l<s-ni;l+=ni)for(let a=t+ni;a<n-ni;a+=ni)r+=i[Math.floor((a+Js)/ni)+Rn*Math.floor((l+Js)/ni)],o++;return r/o}function Gm(i,t,e){let n=i.getTime()/864e5-10957.5,s=n/36525,r=(280.46646+36000.76983*s)%360,o=Ks(357.52911+35999.05029*s),l=(1.914602-.004817*s)*Math.sin(o)+.019993*Math.sin(2*o)+289e-6*Math.sin(3*o),a=Ks(r+l-.00569),c=Ks(23.439291-.0130042*s),h=Math.asin(Math.sin(c)*Math.sin(a)),u=Math.atan2(Math.cos(c)*Math.sin(a),Math.cos(a)),f=Ks((280.46061837+360.98564736629*n+e)%360)-u,p=Ks(t),d=Math.asin(Math.sin(p)*Math.sin(h)+Math.cos(p)*Math.cos(h)*Math.cos(f))/Math.PI*180,_=Math.atan2(-Math.sin(f)*Math.cos(h),Math.sin(h)*Math.cos(p)-Math.cos(h)*Math.cos(f)*Math.sin(p))/Math.PI*180,m=d>-1?1.02/Math.tan(Ks(d+10.3/(d+5.11)))/60:0;return{azimuth:(_+360)%360,elevation:d+m}}function Vm(i,t){i.updateWorldMatrix(!0,!1);let e=new Uint8Array(Rn*Yi*4),n=new oi(e,Rn,Yi);n.magFilter=n.minFilter=yn;let s={uDayMap:{value:n},uDayInv:{value:i.matrixWorld.clone().invert()},uDayIn:{value:new se},uDark:{value:new se},uDayOut:{value:new se}},r=f=>f.toFixed(1),o=new WeakSet,l=Ce.lights_fragment_begin,a="irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );",c="getDirectionalLightInfo( directionalLight, directLight );";if(!l.includes(a)||!l.includes(c))throw new Error("Inna wersja three: lights_fragment_begin");let h=`vec3 dayN = mat3(uDayInv) * inverseTransformDirection(normal, viewMatrix);
    vec2 dayAt = texture2D(uDayMap, (vDay.xz + dayN.xz * 4.0 + ${r(Js)}) / vec2(${r(Rn*ni)}, ${r(Yi*ni)})).rg;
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
uniform mat4 uDayInv; uniform sampler2D uDayMap; uniform vec3 uDayIn, uDark, uDayOut; varying vec3 vDay;`).replace("#include <lights_fragment_begin>",h)},f.customProgramCacheKey=()=>d+"|day",f.needsUpdate=!0};return{uniforms:s,cover(f){f.traverse(p=>{for(let d of[p.material].flat())d&&u(d)})},fill({level:f,open:p}){for(let d=0;d<Rn*Yi;d++)e[d*4]=f[d]*255,e[d*4+1]=p[d]*255,e[d*4+3]=255;n.needsUpdate=!0}}}function Wm(i,t){let e=19,n=()=>(e=e*16807%2147483647)/2147483647,s=6,r=We(2048,s*96,(p,d,_)=>{let m=_/s;for(let g=0;g<s;g++){p.save(),p.beginPath(),p.rect(0,g*m,d,m),p.clip(),p.fillStyle=["#8c664b","#85604a","#916b4e","#7f5b44","#8a644c","#947052"][g],p.fillRect(0,g*m,d,m);for(let b=0;b<90;b++){let A=n()*d,y=(g+n())*m,E=d*(.08+n()*.3),w=n()*10-5;p.globalAlpha=.12+n()*.3,p.strokeStyle=n()<.62?"#4d3427":"#b18c70",p.lineWidth=.8+n()*(b%9?1.6:5),p.beginPath(),p.moveTo(A,y),p.bezierCurveTo(A+E*.3,y+w,A+E*.7,y-w,A+E,y),p.stroke()}p.restore()}});r.wrapS=Sn;let o=t.apply(new le({map:r,roughness:.75})),[l,a]=Ba.x,c=(p,d,_,m,g,b,A=.4)=>{let y=m-p,E=g-d,w=b-_,x=new hs(y,w,E,3,A),{position:S,uv:j}=x.attributes,v=Math.floor(n()*s),T=n(),N=y>E,C=Math.max(N?E:y,w);for(let P=0;P<S.count;P++){let F=N?S.getX(P):S.getZ(P),X=(Math.max(N?E:y,w)===w?S.getY(P):N?S.getZ(P):S.getX(P))/C+.5;j.setXY(P,F/330+T,(v+.04+X*.92)/s)}i(x,o).position.set((p+m)/2,(_+b)/2,(d+g)/2)};for(let[p,d,_,m,g]of Ba.levels){let b=(d-p)/g;for(let y=0;y<g;y++){let E=y===g-1;c(l,p+y*b+.25,_-(E?3.4:2.4),a,p+(y+1)*b-.25+(E?1.2:0),_,E?1.6:.4)}c(l,d-2,m,a,d-.4,_-3);let A=Math.max(p,Ae.d);for(let y of[l-.6,a-1])c(y,A,m,y+1.6,d-.4,_-2.6)}let h=En.y,u=Ba.levels[0][2],f=u+Ba.skirting;for(let[p,d]of[[l,698],[798.5,a]])c(p,h,u,d,h+1.8,f);c(l,h+1.8,u,l+1.8,Ae.d,f),c(a-1.8,h+1.8,u,a,Ae.d,f)}function Xm(i,t){let e=41,n=()=>(e=e*16807%2147483647)/2147483647,s=4,[r,o]=Wn.x,l=o-r,a=We(1024,s*256,(m,g)=>{for(let b=0;b<s;b++){let A=b*256;m.fillStyle=["#8f5a49","#895546","#94604e","#8c5848"][b],m.fillRect(0,A,g,256);for(let y=0;y<260;y++)m.globalAlpha=.05+n()*.12,m.fillStyle=n()<.5?"#5d372c":"#b98672",m.fillRect(n()*g,A+n()*256,30+n()*160,1+n()*2);m.globalAlpha=1;for(let y=0;y<17;y++){let E=A+11+y*6.3;m.fillStyle="#4a2a21",m.fillRect(0,E,g,2.6),m.fillStyle="rgba(214,166,146,.35)",m.fillRect(0,E+2.6,g,.9)}m.fillStyle="#24130e",m.fillRect(0,A,g,10),m.fillRect(0,A+118,g,12)}});a.wrapS=Sn,a.anisotropy=16;let c=t.apply(new le({map:a,roughness:.8})),h=t.apply(new le({color:1907224,roughness:1})),u=[],f=(m,g,b,A,y,E,w=.3)=>{let x=A-m,S=y-g,j=E-b,v=new hs(x,j,S,2,w),{position:T,normal:N,uv:C}=v.attributes,P=Math.floor(n()*s),F=n();for(let X=0;X<T.count;X++){let z=S>5&&x>5,I=(z?N.getY(X)>.9:Math.abs(N.getY(X))<.5)?.02+(z?T.getZ(X)/S+.5:T.getY(X)/j+.5)*.46:.6+(T.getY(X)/j+.5)*.3;C.setXY(X,(x>S?T.getX(X):T.getZ(X))/200+F,1-(P+I)/s)}u.push(v.translate((m+A)/2,(b+E)/2,(g+y)/2))};yf.forEach(([m,g])=>f(r,m,Wn.top-Wn.thick,o,g,Wn.top));let p=yf.at(-1)[0],d=Wn.gap,_=Wn.thick;f(r-d-_,p-d-_,Zs,o+d+_,p-d,Wn.top);for(let m of[r-d-_,o+d])f(m,p-d,Zs,m+_,-.2,Wn.top);i(us(u),c),i(new Le(l+2*d,1,d-p),h).position.set((r+o)/2,Wn.top-_-3,(p-d)/2)}function qm(i,t){let e=[...i,...t],n=(d,_)=>[...new Set(e.flatMap(m=>[m[d],m[_]]))].sort((m,g)=>m-g),s=n("x0","x1"),r=n("y0","y1"),o=n("z0","z1"),l=s.length-1,a=r.length-1,c=o.length-1,h=new Array(l*a*c).fill(null),u=(d,_,m)=>d<0||_<0||m<0||d>=l||_>=a||m>=c?null:h[d+l*(_+a*m)],f=(d,_)=>{let m=s.indexOf(d.x0),g=s.indexOf(d.x1),b=r.indexOf(d.y0),A=r.indexOf(d.y1),y=o.indexOf(d.z0),E=o.indexOf(d.z1);for(let w=y;w<E;w++)for(let x=b;x<A;x++)for(let S=m;S<g;S++)h[S+l*(x+a*w)]=_};i.forEach(d=>f(d,d.tag)),t.forEach(d=>f(d,null));let p=[];for(let d=0;d<c;d++)for(let _=0;_<a;_++)for(let m=0;m<l;m++){let g=u(m,_,d);if(g===null)continue;let[b,A,y,E,w,x]=[s[m],s[m+1],r[_],r[_+1],o[d],o[d+1]],S=(j,v)=>{u(m+j[0],_+j[1],d+j[2])===null&&p.push({tag:g,dir:j,pts:v})};S([1,0,0],[[A,y,w],[A,E,w],[A,E,x],[A,y,x]]),S([-1,0,0],[[b,E,w],[b,y,w],[b,y,x],[b,E,x]]),S([0,1,0],[[A,E,w],[b,E,w],[b,E,x],[A,E,x]]),S([0,-1,0],[[b,y,w],[A,y,w],[A,y,x],[b,y,x]]),S([0,0,1],[[b,y,x],[A,y,x],[A,E,x],[b,E,x]]),S([0,0,-1],[[b,E,w],[A,E,w],[A,y,w],[b,y,w]])}return p}var Ga=([i,t,e,n],s,r,o)=>({x0:i,y0:t,x1:e,y1:n,z0:s,z1:r,tag:o});function Ef(i){let t=[[0,0,1316,862],[0,862,383.5,Ae.d],[383.5,862,932.5,894],[932.5,862,1316,Ae.d]],e=[...sm.map(([s,r,o,l,a])=>Ga([s,r,o,l],Zs,a,"deck")),...t.map(s=>Ga(s,Zs,0,"wall")),..._h.map(s=>Ga(s,0,i,"wall"))],n=[...Sr.map(s=>Ga(s,0,Un,null)),...Xn.map(s=>Ga(s.rect,s.z0,s.z1,null))];return qm(e,n)}var{over:Fn,soffit:hi}=ci,qn=Ae.w,Bn=Ae.d,wo=[...wr,...rm],Rh=wo.length,Ym=([i,t,e])=>new se().setRGB(i/255,t/255,e/255,ue);function $m(i){i.updateWorldMatrix(!0,!1);let t={uOutside:{value:0},uPlanInv:{value:i.matrixWorld.clone().invert()},uLampPos:{value:wo.map(n=>new at(n.x,hi,n.y))},uLampCol:{value:wo.map(()=>new se(0,0,0))},uIcicles:{value:0},uSconcePos:{value:qi.map(n=>new at(n.x,n.top-7.5,n.y+n.dir*16))},uSconceCol:{value:qi.map(()=>new se(0,0,0))}};return{uniforms:t,apply:n=>(n.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uPlanInv; varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <project_vertex>",`#include <project_vertex>
          mat4 toPlan = uPlanInv * modelMatrix;
          vPlan = (toPlan * vec4(transformed, 1.0)).xyz; vPlanN = mat3(toPlan) * objectNormal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uOutside, uIcicles; uniform vec3 uLampPos[${Rh}]; uniform vec3 uLampCol[${Rh}];
          uniform vec3 uSconcePos[${qi.length}]; uniform vec3 uSconceCol[${qi.length}];
          varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          bool inRecess = vPlan.x > ${(En.x0-1).toFixed(1)} && vPlan.x < ${(En.x1+1).toFixed(1)} && vPlan.z > ${(En.y-20).toFixed(1)};
          bool outer = vPlan.x < 20.0 || vPlan.x > ${(qn-20).toFixed(1)} || vPlan.z < 20.0 || vPlan.z > ${(Bn-20).toFixed(1)} || inRecess;
          if (uOutside > 0.5 && outer && vPlan.y < ${hi.toFixed(1)}) {
            vec3 n = normalize(vPlanN), sum = vec3(0.0);
            for (int i = 0; i < ${Rh}; i++) {
              vec3 l = uLampPos[i] - vPlan; float d = length(l) + 0.001; l /= d;
              sum += uLampCol[i] * smoothstep(0.70, 0.97, l.y) * max(dot(n, l), 0.0) / (d + 25.0);
            }
            sum *= n.y > 0.5 ? 0.4 : 1.0;          // posadzka tarasu i ganku
            sum += vec3(0.62, 0.8, 1.0) * uIcicles * smoothstep(${(hi-173).toFixed(1)}, ${(hi-8).toFixed(1)}, vPlan.y) * (1.0 - abs(n.y));
            totalEmissiveRadiance += diffuseColor.rgb * sum;
          }
          // kinkiety: miękka plama na ścianie i na deskach przed nią, widoczna też w widoku wnętrza
          if (outer && vPlan.y < ${hi.toFixed(1)}) {
            vec3 n = normalize(vPlanN);
            for (int i = 0; i < ${qi.length}; i++) {
              vec3 l = uSconcePos[i] - vPlan; float d = length(l) + 0.001;
              totalEmissiveRadiance += diffuseColor.rgb * uSconceCol[i] * max(dot(n, l / d), 0.0) / (d + 25.0) / (1.0 + d * d / 32000.0);
            }
          }`)},n.customProgramCacheKey=()=>"wash",n)}}function Zm({wash:i,oak:t,wallHeight:e}){let n=new we,s=(W,I,G=!0)=>{let st=new Ge(W,I);return st.castShadow=st.receiveShadow=G,n.add(st),st},r=(W,I,G)=>{let st=document.createElement("canvas");st.width=W,st.height=I,G(st.getContext("2d"));let D=new In(st);return D.colorSpace=ue,D.wrapS=D.wrapT=Sn,D.anisotropy=16,D},o=new le({color:3488320,roughness:.6}),l=Math.max(ci.fascia,e-25),a=Math.tan(An.degToRad(ci.pitch)),c=Fn+6,h=Bn/2+c,u=l-6*a+1,f=u+h*a,p=[-c,u,-c],d=[qn+c,u,-c],_=[qn+c,u,Bn+c],m=[-c,u,Bn+c],g=[-c+h,f,Bn/2],b=[qn+c-h,f,Bn/2];{let W=r(512,512,xt=>{let _t=11,Rt=()=>(_t=_t*16807%2147483647)/2147483647;for(let lt=0;lt<4;lt++)for(let V=0;V<4;V++){let B=V*128,L=lt*128,U=(Rt()-.5)*7,K=xt.createLinearGradient(B,0,B+128,0);for(let[et,ft]of[[0,34],[.12,44],[.38,72],[.62,60],[.88,42],[1,32]])K.addColorStop(et,`rgb(${ft+U},${ft+4+U},${ft+10+U})`);xt.fillStyle=K,xt.fillRect(B,L,128,128);let tt=xt.createLinearGradient(0,L,0,L+128);tt.addColorStop(0,"rgba(0,0,0,.55)"),tt.addColorStop(.16,"rgba(0,0,0,.08)"),tt.addColorStop(.85,"rgba(255,255,255,.03)"),tt.addColorStop(1,"rgba(255,255,255,.14)"),xt.fillStyle=tt,xt.fillRect(B,L,128,128)}}),I=[],G=[],st=Math.cos(An.degToRad(ci.pitch)),D=(xt,_t,Rt)=>{for(let lt=1;lt<xt.length-1;lt++)for(let V of[xt[0],xt[lt],xt[lt+1]])I.push(...V),G.push(_t(V)/120,Rt(V)/st/140)};D([m,_,b,g],xt=>xt[0],xt=>Bn+c-xt[2]),D([d,p,g,b],xt=>xt[0],xt=>xt[2]+c),D([p,m,g],xt=>xt[2],xt=>xt[0]+c),D([_,d,b],xt=>xt[2],xt=>qn+c-xt[0]);let nt=new He;nt.setAttribute("position",new me(I,3)),nt.setAttribute("uv",new me(G,2)),nt.computeVertexNormals(),s(nt,new le({map:W,roughness:.6,side:Te,shadowSide:Te}));for(let[xt,_t]of[[g,b],[p,g],[m,g],[d,b],[_,b]]){let Rt=new at(...xt),lt=new at(..._t),V=Rt.distanceTo(lt),B=s(new dr(8,V,4,12),o);B.position.copy(Rt).add(lt).multiplyScalar(.5),B.quaternion.setFromUnitVectors(new at(0,1,0),lt.sub(Rt).normalize())}let[H,J,k,it]=ci.chimney,rt=Math.max(ci.chimneyTop,f+15),dt=(xt,_t,Rt,lt)=>s(new Le(k-H+xt,_t,it-J+xt),lt).position.set((H+k)/2,Rt,(J+it)/2);dt(0,200,rt-106,o),dt(8,6,rt-3,o)}let A=(W,I)=>{let G=new W;return G.moveTo(-I,-I),G.lineTo(qn+I,-I),G.lineTo(qn+I,Bn+I),G.lineTo(-I,Bn+I),G.closePath(),G};{let W=A(Ee,Fn+2);W.holes.push(A(wn,Fn-.5)),s(new ze(W,{depth:l-hi+1,bevelEnabled:!1}).rotateX(Math.PI/2),o).position.y=l}{let W=r(500,512,D=>{for(let nt=0;nt<5;nt++)D.drawImage(t,nt*37,0,100,256,nt*100,0,100,512),D.fillStyle="rgba(60,32,8,.75)",D.fillRect(nt*100,0,5,512),D.fillStyle="rgba(255,225,170,.25)",D.fillRect(nt*100+5,0,3,512)}),I=new le({map:W,roughness:.6}),G=(D,nt)=>{let H=new Ii(new Ee(D.map(it=>new Bt(...it)))).rotateX(Math.PI/2),J=H.attributes.position,k=H.attributes.uv;for(let it=0;it<J.count;it++){let rt=J.getX(it),dt=J.getZ(it);k.setXY(it,(nt?dt:rt)/50,(nt?rt:dt)/200)}s(H,I).position.y=hi};G([[-Fn,-Fn],[qn+Fn,-Fn],[qn,0],[0,0]],!0),G([[0,Bn],[En.x0,Bn],[En.x0,En.y],[En.x1,En.y],[En.x1,Bn],[qn,Bn],[qn+Fn,Bn+Fn],[-Fn,Bn+Fn]],!0),G([[-Fn,-Fn],[0,0],[0,Bn],[-Fn,Bn+Fn]],!1),G([[qn,0],[qn+Fn,-Fn],[qn+Fn,Bn+Fn],[qn,Bn]],!1),s(new Ve(qn-8,En.y-8).rotateX(Math.PI/2),new le({color:16052974,roughness:1}),!1).position.set(qn/2,e-1.5,En.y/2)}let y=new se(10131600),E=new Kn(new De(1,1,1,20),new rn,Rh),w=new Kn(new De(6,6,1,24),o,wr.length),x=new Ne;wo.forEach((W,I)=>{let G=I<wr.length?4.4:2.4;E.setMatrixAt(I,x.makeScale(G,1.6,G).setPosition(W.x,hi-.6,W.y)),E.setColorAt(I,y),I<wr.length&&w.setMatrixAt(I,x.makeTranslation(W.x,hi-.4,W.y))}),E.frustumCulled=w.frustumCulled=!1,n.add(E,w);let S=r(64,64,W=>{let I=W.createRadialGradient(32,32,0,32,32,32);I.addColorStop(0,"rgba(255,255,255,1)"),I.addColorStop(.18,"rgba(255,255,255,.75)"),I.addColorStop(.45,"rgba(255,255,255,.16)"),I.addColorStop(1,"rgba(255,255,255,0)"),W.fillStyle=I,W.fillRect(0,0,64,64)}),j=1/Math.tan(An.degToRad(12)),v=(W,I,G)=>{let st=new He().setAttribute("position",new me(W.flat(),3));G&&st.setAttribute("color",new me(new Float32Array(W.length*3),3));let D=new fr(st,new zs({map:S,size:I*j,vertexColors:!!G,color:G?16777215:14281215,transparent:!0,depthWrite:!1,blending:ss}));return D.renderOrder=5,D},T=v(wo.map(W=>[W.x,hi-3,W.y]),26,!0);n.add(T);let N=new we,C=new we;{let W=5,I=()=>(W=W*16807%2147483647)/2147483647,G=[],st=[],D=[];bh.forEach((nt,H)=>{let J=bh[(H+1)%bh.length];G.push(nt.x,hi,nt.y,J.x,hi,J.y,nt.x,hi,nt.y,nt.x,hi-nt.len,nt.y);for(let k=5;k<=nt.len;k+=5.5)(I()<.1?D:st).push([nt.x+I()*2-1,hi-k,nt.y+I()*2-1])}),N.add(new na(new He().setAttribute("position",new me(G,3)),new ho({color:12897492,transparent:!0,opacity:.55}))),C.add(v(st,7),v(D,17)),N.add(C),n.add(N)}let P=(W,I,G,st)=>{E.setColorAt(W,I?G.clone().lerp(new se(1,1,1),.55):y),i.uniforms.uLampCol.value[W].copy(G).multiplyScalar(I?st:0);let D=I?G:new se(0,0,0);T.geometry.attributes.color.setXYZ(W,D.r,D.g,D.b)},F=()=>{E.instanceColor.needsUpdate=!0,T.geometry.attributes.color.needsUpdate=!0},X={season:!1,sople:!1},z=()=>{N.visible=X.season,C.visible=X.sople,i.uniforms.uIcicles.value=X.season&&X.sople?.18:0};return z(),{group:n,set(W,I,G=[255,214,165],st=1){if(W==="sople"){X.sople=I,z();return}wo.forEach((D,nt)=>{let H=nt<wr.length;(H?D.group!==W:W!=="led_front")||P(nt,I,Ym(G),(H?190:260)*(.25+.75*st))}),F()},setLeds(W){W.forEach((I,G)=>P(wr.length+G,Math.max(...I)>6,Ym(I),260)),F()},setSeason(W){X.season=W,z()}}}function Tf(i,t,e=30){let n=null,s=e;for(let{id:r,rect:[o,l,a,c]}of Li){let h=Math.hypot(Math.max(o-i,0,i-a),Math.max(l-t,0,t-c));h<s&&(s=h,n=r)}return n}function Ch(i){let{rect:t}=Li.find(n=>n.id===i),e=[0,1,2,3].map(n=>{let s=n%2,r=1-s,o=n<2?-1:1,l=Li.filter(c=>c.id!==i&&c.rect[r]<t[r+2]&&c.rect[r+2]>t[r]).map(c=>o*(c.rect[(n+2)%4]-t[n])).filter(c=>c>=0),a=o<0?t[n]:(s?Ae.d:Ae.w)-t[n];return Math.abs(Math.min(32,a,...l))});return{rect:t,walls:e}}var Qs=at,jm=["pasek_salon","pasek_rtv","choinka","domki","jadalnia_2","jadalnia_1","kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"];for(let i of["clipping_planes_pars_vertex","clipping_planes_pars_fragment"])Ce[i]=Ce[i].replace(/(?<!centroid )varying vec3 vClipPosition/,"centroid varying vec3 vClipPosition");async function Km(i){let t=await new ga().loadAsync(i);return t.colorSpace=ue,t.anisotropy=16,t}function Jm(i,t){let{wallHeight:e,elevation:n,azimuth:s,labels:r,names:o={},mirror:l,interactive:a,onTap:c,onZoom:h,orientation:u}=t,f=new uh({antialias:!0,alpha:!0});f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.shadowMap.enabled=!0,f.shadowMap.type=gr,i.appendChild(f.domElement),f.domElement.style.display="block";let p=new ur,d=new we;d.position.set(-Ae.w/2,0,-Ae.d/2);let _=new we;_.add(d),l&&(_.scale.x=-1),p.add(_);let m=$m(d),g={},b={eye:(Z,pt)=>Math.min(1,1/((g[Z]??1)+pt))},A=new Map,y=(Z,pt={})=>{let Et=Z+JSON.stringify(pt);return A.has(Et)||A.set(Et,new le({color:Z,roughness:.8,...pt})),A.get(Et)},E=(Z,pt,Et=!0)=>{let St=new Ge(Z,pt);return St.castShadow=St.receiveShadow=Et,d.add(St),St};{let Z=[],pt=[],Et=[],St=new se;for(let{tag:bt,dir:qt,pts:Lt}of Ef(e)){let Yt=Math.max(...Lt.map(Jt=>Jt[2]));bt==="deck"?St.set(qt[2]>0?11117723:9209727):qt[2]>0&&Yt===e?St.set(4014924):Yt===0&&qt[2]>0?St.set(9402979):Yt<=0?St.set(10130570):St.set(15855336);let jt=[Lt[0],Lt[3],Lt[2],Lt[1]];for(let Jt of[0,1,2,0,2,3])Z.push(jt[Jt][0],jt[Jt][2],jt[Jt][1]),pt.push(qt[0],qt[2],qt[1]),Et.push(St.r,St.g,St.b)}let At=new He;At.setAttribute("position",new me(Z,3)),At.setAttribute("normal",new me(pt,3)),At.setAttribute("color",new me(Et,3)),E(At,m.apply(new le({vertexColors:!0,roughness:.9})))}let w=Z=>{let At=document.createElement("canvas");At.width=2*525,At.height=1750;let bt=At.getContext("2d"),qt=31,Lt=()=>(qt=qt*16807%2147483647)/2147483647;for(let jt=0;jt<10;jt++)for(let Jt=0;Jt<2;Jt++){let re=Jt*525,xe=(9-jt)*175;bt.save(),bt.beginPath(),bt.rect(re,xe,525,175),bt.clip(),bt.fillStyle=Z.base,bt.fillRect(re,xe,525,175);for(let pe=0;pe<16;pe++){bt.save(),bt.translate(re+Lt()*525,xe+Lt()*175),bt.scale(525*(.08+Lt()*.2),175*(.15+Lt()*.35));let de=bt.createRadialGradient(0,0,0,0,0,1),ye=Lt()<.5?"120,114,108":"230,227,222";de.addColorStop(0,`rgba(${ye},.16)`),de.addColorStop(1,`rgba(${ye},0)`),bt.fillStyle=de,bt.fillRect(-1,-1,2,2),bt.restore()}if(Z.waves==="all"||jt>=4&&jt<7)for(let pe=0;pe<9;pe++){let de=xe+(pe+.5)*175/9,ye=3+Lt()*4,Ye=Lt()*6;for(let[Ue,un]of[[0,"rgba(95,89,83,.28)"],[4,"rgba(255,253,248,.3)"]]){bt.beginPath();for(let Pe=0;Pe<=525;Pe+=15)bt.lineTo(re+Pe,de+Ue+Math.sin(Pe/60+Ye)*ye+Math.sin(Pe/23+Ye*2)*1.5);bt.strokeStyle=un,bt.lineWidth=3,bt.stroke()}}bt.restore()}bt.fillStyle=Z.joint;for(let jt=0;jt<=10;jt++)bt.fillRect(0,jt*175-2,2*525,4);for(let jt=0;jt<=2;jt++)bt.fillRect(jt*525-2,0,4,1750);let Yt=new In(At);return Yt.colorSpace=ue,Yt.wrapS=Yt.wrapT=Sn,Yt.anisotropy=8,Yt},x=Z=>new le({map:w(Z),roughness:.45,side:Te}),S=x({base:"#dedbd6",joint:"#6f6962"}),j=x({base:"#aba7a2",joint:"#7c7771",waves:"all"}),v=({room:Z,n:pt,at:Et,span:[St,At],joint:bt,door:qt,z:[Lt,Yt]=[0,e-.2],zJoint:jt=0},Jt)=>{let re=pt==="n"||pt==="s",xe=pt==="s"||pt==="e"?1:-1,pe=qt?[[qt[1],Lt],[At,Lt],[At,Yt],[St,Yt],[St,Un],[qt[1],Un]]:[[St,Lt],[At,Lt],[At,Yt],[St,Yt]],de=new Ii(new Ee(pe.map(([be,Qe])=>new Bt(be,Qe)))),{position:ye,uv:Ye,normal:Ue}=de.attributes,un=Et+xe*.4;for(let be=0;be<ye.count;be++){let Qe=ye.getX(be),$e=ye.getY(be);Ye.setXY(be,(Qe-bt)/150,($e-jt)/250),re?(ye.setXYZ(be,Qe,$e,un),Ue.setXYZ(be,0,0,xe)):(ye.setXYZ(be,un,$e,Qe),Ue.setXYZ(be,xe,0,0))}let Pe=E(de,Jt,!1);return Pe.receiveShadow=!0,Pe.userData.tap=["surface",Z],{m:Pe,wall:[re?1:0,Et]}};for(let Z of nm){let{m:pt,wall:Et}=v(Z,S);pt.userData.wall=Et}let T=[S,j];{let{room:Z,rect:[pt,Et,St,At],h:bt}=Oa,qt=E(new Le(St-pt,bt,At-Et),y(10131089));qt.position.set((pt+St)/2,bt/2,(Et+At)/2),qt.userData.tap=["surface",Z],v({room:Z,n:"w",at:pt,span:[Et,At],joint:At-75,z:[0,bt],zJoint:bt},j),v({room:Z,n:"s",at:At,span:[pt,St],joint:pt,z:[0,bt],zJoint:bt},j);let Lt=j.clone();Lt.color.setScalar(.8);let Yt=new Ve(St-pt,At-Et).rotateX(-Math.PI/2).translate((pt+St)/2,bt+.1,(Et+At)/2);for(let re=0,xe=Yt.attributes.position;re<xe.count;re++)Yt.attributes.uv.setXY(re,(xe.getZ(re)-(At-75))/150,(xe.getX(re)-pt+3)/250);T.push(Lt);let jt=E(Yt,Lt,!1);jt.receiveShadow=!0,jt.userData.tap=["surface",Z],E(new Le(1.2,1.2,At-Et),new le({color:14210252,roughness:.35,metalness:.3})).position.set(pt,bt,(Et+At)/2)}let N=am({root:d,mat:y,wallHeight:e,ambient:b,surfaces:T}),C={gres:{seed:41,tones:["#a8a29e","#a19b97","#aea9a5","#9b9591","#a6a19e"],dark:"98,90,85",light:"205,201,197",grain:["#776d66","#dbd6d0"],knots:.25,joint:"#2c2322",jointPx:6},panel:{seed:97,tones:["#c3bbb0","#bdb5aa","#c9c1b6","#b8b0a5","#c1b9ae"],dark:"118,107,95",light:"226,220,211",grain:["#8b7f72","#e6e0d6"],knots:.55,joint:"#4a4139",jointPx:4}},P=240,F=Z=>{let Et=2048/P,St=document.createElement("canvas");St.width=St.height=2048;let At=St.getContext("2d"),bt=Z.seed,qt=()=>(bt=bt*16807%2147483647)/2147483647,Lt=20*Et,Yt=120*Et,jt=Z.tones,Jt=document.createElement("canvas");Jt.width=Math.ceil(Lt),Jt.height=Math.ceil(Yt);let re=Jt.getContext("2d");for(let xe=0;xe<12;xe++)for(let pe=0;pe<2;pe++){re.globalAlpha=1,re.fillStyle=jt[Math.floor(qt()*jt.length)],re.fillRect(0,0,Lt,Yt);for(let ye=0;ye<9;ye++){let Ye=qt()*Lt,Ue=qt()*Yt,un=Lt*(.08+qt()*.2),Pe=Yt*(.12+qt()*.3);re.save(),re.translate(Ye,Ue),re.scale(un,Pe);let be=re.createRadialGradient(0,0,0,0,0,1),Qe=qt()<.62;be.addColorStop(0,`rgba(${Qe?Z.dark:Z.light},.22)`),be.addColorStop(1,`rgba(${Qe?Z.dark:Z.light},0)`),re.fillStyle=be,re.fillRect(-1,-1,2,2),re.restore()}for(let ye=0;ye<170;ye++){let Ye=qt()*Lt,Ue=qt()*Yt,un=Yt*(.05+qt()*.3),Pe=qt()*6-3;re.globalAlpha=.08+qt()*.18,re.strokeStyle=Z.grain[qt()<.7?0:1],re.lineWidth=.6+qt()*1.1,re.beginPath(),re.moveTo(Ye,Ue),re.quadraticCurveTo(Ye+Pe,Ue+un/2,Ye,Ue+un),re.stroke()}if(qt()<Z.knots){let ye=Lt*(.25+qt()*.5),Ye=Yt*(.1+qt()*.8);for(let Ue=4;Ue>0;Ue--)re.globalAlpha=.08,re.fillStyle="#5d524b",re.beginPath(),re.ellipse(ye,Ye,Ue*2.2,Ue*5,0,0,7),re.fill()}let de=(xe%2*40+pe*120)*Et;for(let ye of[de,de-2048])At.drawImage(Jt,xe*Lt,ye),At.fillStyle=Z.joint,At.fillRect(xe*Lt,ye-Z.jointPx/2,Lt,Z.jointPx)}At.fillStyle=Z.joint;for(let xe=0;xe<=12;xe++)At.fillRect(xe*Lt-Z.jointPx/2,0,Z.jointPx,2048);return St},X={marmur:{seed:23,origin:[804,852],base:["#e9e5e0","#e6e2dd","#ebe8e3"],joint:"#6b645c",jointPx:5},beton:{seed:61,origin:[600,804],base:["#b4afa9","#b1aca6","#b7b2ac"],joint:"#4d4843",jointPx:5},jasny:{seed:13,origin:[152,312],base:["#d8d2c9","#d5cfc6","#dbd5cc"],joint:"#5a5048",jointPx:5},bialy:{seed:7,origin:[872,675.5],base:["#e8e5e0"],joint:"#4a3a30",jointPx:5}},z=(Z,pt)=>{let At=document.createElement("canvas");At.width=At.height=2048;let bt=At.getContext("2d"),qt=pt.seed,Lt=()=>(qt=qt*16807%2147483647)/2147483647,Yt=(Jt,re,xe,pe,de,ye)=>{bt.save(),bt.translate(Jt,re),bt.scale(xe,pe);let Ye=bt.createRadialGradient(0,0,0,0,0,1);Ye.addColorStop(0,`rgba(${de},${ye})`),Ye.addColorStop(1,`rgba(${de},0)`),bt.fillStyle=Ye,bt.fillRect(-1,-1,2,2),bt.restore()},jt=(Jt,re,xe,pe,de)=>{let ye=xe,Ye=[],Ue=[],un=Math.ceil(pe/9);for(let Pe=0;Pe<=un;Pe++){let be=Math.sin(Math.PI*Pe/un),Qe=de*be*(.35+Lt()*.65)+.6;xe+=(Lt()-.5)*.7+(ye-xe)*.25,Jt+=Math.cos(xe)*9,re+=Math.sin(xe)*9;let $e=-Math.sin(xe),fn=Math.cos(xe);Ye.push([Jt+$e*Qe,re+fn*Qe]),Ue.unshift([Jt-$e*Qe*.6,re-fn*Qe*.6])}bt.beginPath(),[...Ye,...Ue].forEach(([Pe,be],Qe)=>Qe?bt.lineTo(Pe,be):bt.moveTo(Pe,be)),bt.closePath(),bt.fillStyle="rgba(168,154,142,.55)",bt.fill(),bt.beginPath(),Ye.forEach(([Pe,be],Qe)=>Qe?bt.lineTo(Pe,be):bt.moveTo(Pe,be)),bt.strokeStyle="rgba(128,108,94,.6)",bt.lineWidth=1.8,bt.stroke()};for(let Jt=0;Jt<4;Jt++)for(let re=0;re<4;re++){let xe=Jt*512,pe=re*512;if(bt.save(),bt.beginPath(),bt.rect(xe,pe,512,512),bt.clip(),bt.fillStyle=pt.base[Math.floor(Lt()*pt.base.length)],bt.fillRect(xe,pe,512,512),Z==="marmur"){let de=(Lt()<.7?.95:2.2)+(Lt()-.5)*.4;jt(xe+Lt()*512*.45,pe-10,de,512*(.8+Lt()*.6),13),Lt()<.75&&jt(xe+Lt()*512,pe+Lt()*512*.4,de+.3,512*(.4+Lt()*.5),7);for(let ye=0;ye<2;ye++)jt(xe+Lt()*512,pe+Lt()*512,de-.8+Lt(),512*(.2+Lt()*.4),1.5)}else if(Z==="beton"){for(let de=0;de<26;de++)Yt(xe+Lt()*512,pe+Lt()*512,512*(.08+Lt()*.25),512*(.06+Lt()*.18),Lt()<.5?"128,119,110":"214,208,199",.09);bt.fillStyle="rgba(96,88,80,.22)";for(let de=0;de<160;de++)bt.fillRect(xe+Lt()*512,pe+Lt()*512,1.5,1.5)}bt.restore()}bt.fillStyle=pt.joint;for(let Jt=0;Jt<=4;Jt++)bt.fillRect(Jt*512-pt.jointPx/2,0,pt.jointPx,2048),bt.fillRect(0,Jt*512-pt.jointPx/2,2048,pt.jointPx);return At},W=Z=>{let pt=new In(C[Z]?F(C[Z]):z(Z,X[Z]));return pt.colorSpace=ue,pt.wrapS=pt.wrapT=Sn,pt.anisotropy=8,pt},I=Object.fromEntries([...Object.keys(C),...Object.keys(X)].map(Z=>[Z,W(Z)])),G=new Map;for(let Z of Li){let[pt,Et,St,At]=Z.rect,qt=[Z.poly||[[pt,Et],[St,Et],[St,At],[pt,At]],...(Z.progi||[]).map(([ye,Ye,Ue,un])=>[[ye,Ye],[Ue,Ye],[Ue,un],[ye,un]])],Lt=new Ii(qt.map(ye=>new Ee(ye.map(([Ye,Ue])=>new Bt(Ye,-Ue))))).rotateX(-Math.PI/2),Yt=Lt.attributes.uv,jt=Lt.attributes.position,Jt=P,[re,xe]=X[Z.floor]?.origin||[0,0];for(let ye=0;ye<Yt.count;ye++)Yt.setXY(ye,(jt.getX(ye)-re)/Jt,(jt.getZ(ye)-xe)/Jt);let pe=new le({map:I[Z.floor],roughness:.85}),de=E(Lt,pe,!1);de.receiveShadow=!0,de.position.y=.3,de.userData.tap=["surface",Z.id],G.set(Z.id,de),Z.id==="wc"&&T.push(de.material),r&&d.add(_t(o[Z.id]||Z.name,...Z.label||[(pt+St)/2,(Et+At)/2]))}let st=hm({root:d,mat:y,wallHeight:e,ambient:b,floor:G.get("sypialnia").material}),D=dm({root:d,mat:y,wallHeight:e,ambient:b,floor:G.get("pokoj_pn").material}),nt=pm({root:d,mat:y,wallHeight:e,ambient:b,floor:G.get("pokoj_pd").material}),H=mm({root:d,mat:y,wallHeight:e,ambient:b,floor:G.get("lazienka").material}),J=gm({root:d,mat:y,wallHeight:e,ambient:b,floor:G.get("wiatrolap").material}),k=xm({root:d,mat:y,wallHeight:e,ambient:b,floor:G.get("garderoba").material}),it=_m({root:d,mat:y,wallHeight:e,floor:G.get("spizarnia").material}),rt=Rm({root:d,mat:y,wallHeight:e,ambient:b,floors:["salon","jadalnia","kuchnia","przedpokoj"].map(Z=>G.get(Z).material)});Wm(E,m),Xm(E,m);let dt=Lm(d,m),xt=()=>{N.refreshShadows(),st.refreshShadows(),D.refreshShadows(),nt.refreshShadows(),H.refreshShadows(),J.refreshShadows(),k.refreshShadows(),rt.refreshShadows()};function _t(Z,pt,Et){let St=document.createElement("canvas"),At=St.getContext("2d"),bt="600 40px system-ui, sans-serif";At.font=bt,St.width=Math.ceil(At.measureText(Z).width)+36,St.height=60,At.font=bt,At.fillStyle="rgba(25,30,38,.72)",At.beginPath(),At.roundRect(0,0,St.width,60,30),At.fill(),At.fillStyle="#fff",At.textAlign="center",At.textBaseline="middle",At.fillText(Z,St.width/2,32);let qt=new In(St);qt.colorSpace=ue;let Lt=new ea(new lo({map:qt,depthTest:!1}));return Lt.position.set(pt,e,Et),Lt.scale.set(St.width*.42,St.height*.42,1),Lt.renderOrder=10,Lt}let Rt=(Z,pt)=>{let Et=document.createElement("canvas");Et.width=Et.height=256;let St=Et.getContext("2d");St.fillStyle=Z,St.fillRect(0,0,256,256);let At=7,bt=()=>(At=At*16807%2147483647)/2147483647;for(let qt=0;qt<90;qt++){let Lt=bt()*256,Yt=.6+bt()*2.2,jt=bt()*6-3;St.strokeStyle=pt[qt%pt.length],St.lineWidth=Yt,St.globalAlpha=.25+bt()*.5,St.beginPath(),St.moveTo(Lt,0),St.bezierCurveTo(Lt+jt,80,Lt-jt,170,Lt,256),St.stroke()}return Et},lt=(Z,pt)=>{let Et=new In(Z);return Et.colorSpace=ue,Et.wrapS=Et.wrapT=Sn,Et.repeat.set(...pt),new le({map:Et,roughness:.6})},V=Rt("#b57d35",["#8a5418","#d29c4e","#70420f"]),B=Rt("#f3f0ec",["#dfdad4","#fcfbf9","#cdc7c0"]),L=m.apply(lt(V,[1/90,1/90])),U=m.apply(lt(V,[1,1])),K=lt(B,[1/100,1/100]),tt=y(11842480,{metalness:.15,roughness:.4}),et=(Z,pt,Et,St,At,bt,qt,Lt)=>{let Yt=new Ee;Yt.moveTo(pt,0),Yt.lineTo(pt,Un),Yt.lineTo(Et,Un),Yt.lineTo(Et,0),Yt.lineTo(At,0),Yt.lineTo(At,Un-5),Yt.lineTo(St,Un-5),Yt.lineTo(St,0),Yt.closePath();let jt=new ze(Yt,{depth:qt-bt,bevelEnabled:!1}),Jt=E(jt,Lt);Z?Jt.position.z=bt:(Jt.rotation.y=-Math.PI/2,Jt.position.x=qt)},ft=(Z,pt,Et,St,At,bt,qt)=>{let Lt=new Ee,Yt=5,jt=Un+Yt;Lt.moveTo(pt-Yt,0),Lt.lineTo(pt-Yt,jt),Lt.lineTo(Et+Yt,jt),Lt.lineTo(Et+Yt,0),Lt.lineTo(At,0),Lt.lineTo(At,Un-5),Lt.lineTo(St,Un-5),Lt.lineTo(St,0),Lt.closePath();let Jt=E(new ze(Lt,{depth:1.2,bevelEnabled:!1}),K),re=qt>0?bt:bt-1.2;Jt.userData.wall=[Z?1:0,bt],Z?Jt.position.z=re:(Jt.rotation.y=-Math.PI/2,Jt.position.x=re+1.2)},wt=Un-6,ht=.155,Y=[[.179,.206],[.327,.353],[.472,.501],[.619,.649],[.766,.797]],Wt=new le({color:15923450,emissive:14675698,emissiveIntensity:.32,transparent:!0,opacity:.9,roughness:.3}),Vt=Z=>{let St=document.createElement("canvas");St.width=512,St.height=1280;let At=St.getContext("2d"),bt=ht*512;for(let Lt=0;Lt<1280;Lt+=160)At.save(),At.translate(0,Lt+160),At.rotate(-Math.PI/2),At.drawImage(B,0,0,160,512),At.restore();for(let Lt of[0,512-bt])At.drawImage(B,0,0,80,256,Lt,0,bt,1280);let qt=(Lt,Yt=.45,jt=2)=>{At.fillStyle=`rgba(70,64,58,${Yt})`,At.fillRect(bt,Lt,512-2*bt,jt)};return qt(.061*1280),qt(.916*1280),At.fillStyle="rgba(60,55,50,.7)",At.fillRect(bt-1,0,3,1280),At.fillRect(512-bt-2,0,3,1280),Y.slice(Z).forEach(([Lt,Yt])=>{At.fillStyle="rgba(95,86,78,.10)",At.fillRect(bt,Lt*1280,512-2*bt,(Yt-Lt)*1280),qt(Lt*1280,.65,3),qt(Yt*1280,.65,3)}),St},Zt=new Map,Gt=(Z,pt)=>{let Et=new we,St=new Ee,At=ht*Z;St.moveTo(0,0),St.lineTo(Z,0),St.lineTo(Z,wt),St.lineTo(0,wt),St.closePath();for(let[qt,Lt]of Y.slice(0,pt)){let Yt=wt*(1-qt),jt=wt*(1-Lt),Jt=new wn;Jt.moveTo(At,jt),Jt.lineTo(At,Yt),Jt.lineTo(Z-At,Yt),Jt.lineTo(Z-At,jt),Jt.closePath(),St.holes.push(Jt);let re=new Ge(new Le(Z-2*At,Yt-jt,1.2),Wt);re.position.set(Z/2,(jt+Yt)/2,0),Et.add(re)}Zt.has(pt)||Zt.set(pt,Vt(pt));let bt=new Ge(new ze(St,{depth:4,bevelEnabled:!1}).translate(0,0,-2),lt(Zt.get(pt),[1/Z,1/wt]));return bt.material.map.anisotropy=8,bt.castShadow=bt.receiveShadow=!0,Et.add(bt),Et},ee=(Z,pt,Et)=>(Z.userData.tap=[pt,Et],Z),Kt=new Map;for(let Z of Mr){let pt=Z.closed[0]!==0,[Et,St]=Z.hinge,At=Sr.find(([Pe,be,Qe,$e])=>Et>=Pe&&Et<=Qe&&St>=be&&St<=$e),bt=pt?Et:St,qt=bt+(pt?Z.closed[0]:Z.closed[1])*Z.w,Lt=pt?St:Et,Yt=-(pt?Z.swing[1]:Z.swing[0]),jt=pt?At[3]-At[1]:At[2]-At[0],Jt=Z.exterior?12:jt,[re,xe]=[Lt,Lt+Yt*Jt].sort((Pe,be)=>Pe-be),[pe,de]=pt?[At[0],At[2]]:[At[1],At[3]];if(et(pt,pe,de,Math.min(bt,qt),Math.max(bt,qt),re,xe,Z.exterior?y(3093559):K),!Z.exterior)for(let[Pe,be]of[[re,-1],[xe,1]])ft(pt,pe,de,Math.min(bt,qt),Math.max(bt,qt),Pe,be);let ye=ee(new we,"door",Z.id);ye.position.set(Et,0,St),ye.userData.wall=[pt?1:0,Lt],d.add(ye);let Ye=Math.atan2(-Z.closed[1],Z.closed[0]),Ue=-Math.sign(Math.sin(Ye)*Z.swing[0]+Math.cos(Ye)*Z.swing[1]),un=(Pe,be,Qe,$e,fn)=>{let vn=new Ge(Pe,be);vn.position.set(Qe,$e,fn),vn.castShadow=vn.receiveShadow=!0,ye.add(vn)};if(Z.exterior){un(new Le(Z.w,wt,4),y(3685954),Z.w/2,wt/2+.8,Ue*2);let Pe=($e,fn,vn)=>un(new ze(new Ee($e.map(Cr=>new Bt(...Cr))),{depth:fn,bevelEnabled:!1}).translate(0,0,-fn/2),vn,0,0,Ue*2),be=$e=>30+22*(($e-98)/68)**2,Qe=18;for(let[$e,fn]of[[30,58],[63,93],[99,129],[136,166]])for(let[vn,Cr,Lo]of[[0,4.8,y(12894909,{roughness:.4})],[3.2,5.2,y(11123910,{roughness:.12})]])Pe([[be($e)+vn,$e+vn],[be($e)+Qe-vn,$e+vn],[be(fn)+Qe-vn,fn-vn],[be(fn)+vn,fn-vn]],Cr,Lo)}else{let Pe=Gt(Z.w,Z.glass);Pe.position.set(0,.8,Ue*2),ye.add(Pe)}for(let Pe of[-1,1]){let be=Ue*2+Pe*2.4;un(new Le(5,5,.8),tt,Z.w-6,105,be),un(new Le(5,5,.8),tt,Z.w-6,98,be),un(new Le(1.6,1.6,4),tt,Z.w-6,105,be+Pe*2),un(new Le(13,1.6,1.4),tt,Z.w-11.7,105,be+Pe*4)}Kt.set(Z.id,Pe=>{let be=An.degToRad(Pe),Qe=Z.closed[0]*Math.cos(be)+Z.swing[0]*Math.sin(be),$e=Z.closed[1]*Math.cos(be)+Z.swing[1]*Math.sin(be);ye.rotation.y=Math.atan2(-$e,Qe)})}{let Z=js,pt=Gt(Z.y1-Z.y0,Z.glass),Et=(Z.y1-Z.y0)/2;pt.rotation.y=-Math.PI/2,d.add(pt);let St=E(new Le(2,30,3),tt),At=E(new Le(7.5,13,Z.y1-Z.y0+Z.travel+6),K);At.position.set(Z.x+.2,Un+6,(Z.y0+Z.y1-Z.travel)/2),ee(pt,"door",Z.id),pt.userData.wall=St.userData.wall=At.userData.wall=[0,Z.x];let bt=[-1,1].map(qt=>[qt,E(new Le(1.5,16,4),tt)]);for(let[,qt]of bt)qt.userData.wall=[0,Z.x];Kt.set(Z.id,qt=>{let Lt=(Z.y0+Z.y1)/2-qt*Z.travel;pt.position.set(Z.x+1.8,4,Lt-Et);for(let[Yt,jt]of bt)jt.position.set(Z.x-.7,Un-1,Lt+Yt*28);St.position.set(Z.x-1,103,Lt+Et-6)})}let Qt=new le({color:10474741,transparent:!0,opacity:.32,roughness:.1,depthWrite:!1}),R=y(15921388,{roughness:.4}),M=(Z,pt,Et,St,At=[[Et,Z-Et]])=>{let bt=new Ee;bt.moveTo(0,0),bt.lineTo(Z,0),bt.lineTo(Z,pt),bt.lineTo(0,pt),bt.closePath();for(let[Lt,Yt]of At){let jt=new wn;jt.moveTo(Lt,Et),jt.lineTo(Lt,pt-Et),jt.lineTo(Yt,pt-Et),jt.lineTo(Yt,Et),jt.closePath(),bt.holes.push(jt)}let qt=new Ge(new ze(bt,{depth:St,bevelEnabled:!1}).translate(0,0,-St/2),L);return qt.castShadow=qt.receiveShadow=!0,qt},ot=(Z,pt)=>{let Et=new Ge(new Ve(Z,pt),Qt);return Et.position.set(Z/2,pt/2,0),Et},vt=(Z,pt,Et,St,At,bt,qt,Lt)=>{let Yt=new Ge(new Le(pt,Et,St),Lt);return Yt.position.set(At,bt,qt),Yt.castShadow=Yt.receiveShadow=!0,Z.add(Yt),Yt},ct=(()=>{let Z=document.createElement("canvas");Z.width=256,Z.height=32;let pt=Z.getContext("2d");return pt.drawImage(V,0,0,256,256,0,0,256,32),pt.fillStyle="rgba(255,230,180,.35)",pt.fillRect(0,2,256,5),pt.fillStyle="rgba(50,25,0,.55)",pt.fillRect(0,26,256,6),Z})();for(let Z of Xn){let[pt,Et,St,At]=Z.rect,bt=Z.outer==="n"||Z.outer==="s",qt=bt?St-pt:At-Et,Lt=Z.z1-Z.z0,Yt=ee(new we,"shutter",Z.id),[jt,Jt,re]={n:[pt,Et,0],s:[St,At,Math.PI],e:[St,Et,-Math.PI/2],w:[pt,At,Math.PI/2]}[Z.outer];Yt.position.set(jt,Z.z0,Jt),Yt.rotation.y=re,Yt.userData.wall=bt?[1,Et]:[0,pt],d.add(Yt);let xe=Z.outer==="s"||Z.outer==="w",pe=Z.sashes.length,de=qt/pe,ye=Z.sashes.map(($e,fn)=>[fn*de,(fn+1)*de]),Ye=M(qt,Lt,6,7,ye.map(([$e,fn],vn)=>[$e+(vn?3:6),fn-(vn<pe-1?3:6)]));Ye.position.z=Z.depth,Yt.add(Ye),Z.sashes.forEach(($e,fn)=>{let[vn,Cr]=ye[xe?pe-1-fn:fn],Lo=vn+(vn===0?4:1),kf=Cr-(Cr===qt?4:1),$a=kf-Lo,Za=Lt-8;if(!$e){let ja=ot($a,Za);ja.position.set((Lo+kf)/2,Lt/2,Z.depth),Yt.add(ja);return}let Do=ee(new we,"window",$e);Do.position.set(Lo,4,Z.depth+(Z.psk?7.5:4.5));let q0=M($a,Za,Z.psk?8:7,5);Do.add(q0,ot($a,Za));let Y0=vn===0&&pe>1?$a-3.5:3.5;vt(Do,2,12,2.5,Y0,Math.min(Za*.45,100),4,tt),Yt.add(Do),Kt.set(`okno:${$e}`,ja=>{Do.rotation.x=An.degToRad(ja)})});let Ue=Math.min(17,Lt*.22),un=Z.depth-4.5,Pe=ee(new we,"shutter",Z.id);vt(Pe,qt,Ue,un,qt/2,Lt-Ue/2,un/2,U);for(let $e of[2,qt-2])vt(Pe,4,Lt-Ue,5,$e,(Lt-Ue)/2,6,U);let be=new In(ct);be.colorSpace=ue,be.wrapS=be.wrapT=Sn;let Qe=vt(Pe,qt-6,1,2,qt/2,0,6,m.apply(new le({map:be,roughness:.6})));if(Yt.add(Pe),Kt.set(`roleta:${Z.id}`,$e=>{let fn=Math.max(0,Math.min(1,$e))*(Lt-Ue);Qe.visible=fn>.5,Qe.scale.y=Math.max(fn,.5),Qe.position.y=Lt-Ue-fn/2,be.repeat.set(1,fn/5.5)}),Z.z0>0&&Z.id!=="kuchnia"){let $e=bt?At-Et:St-pt;vt(Yt,qt+8,3,14,qt/2,1.5,$e+2,Z.id.startsWith("pokoj_")?U:R)}}let Tt=new xa(16777215,10131087,1.9);p.add(Tt);let Ut=new go(16774374,1.15);Ut.position.set(-600,1400,700),Ut.castShadow=!0,Ut.shadow.mapSize.set(2048,2048),Object.assign(Ut.shadow.camera,{left:-950,right:950,top:950,bottom:-950,near:200,far:3200}),Ut.shadow.bias=-4e-4,Ut.shadow.normalBias=1.2,p.add(Ut);let O=new go(16777215,.75);O.position.set(-350,1400,500),p.add(O);{let pt=[[2,2],[Ae.w-2,2],[Ae.w-2,Ae.d-2],[932.5,Ae.d-2],[932.5,892],[383.5,892],[383.5,Ae.d-2],[2,Ae.d-2]],Et=new Ge(new Ii(new Ee(pt.map(([St,At])=>new Bt(St,-At)))).rotateX(-Math.PI/2),new rn({colorWrite:!1,depthWrite:!1,side:Te}));if(Et.position.set(-Ae.w/2,e-.8,-Ae.d/2),l&&(Et.scale.x=-1,Et.position.x*=-1),Et.castShadow=!0,p.add(Et),u!==void 0){let St=ci.over,At=new Ee([[-St,-St],[Ae.w+St,-St],[Ae.w+St,Ae.d+St],[-St,Ae.d+St]].map(([Yt,jt])=>new Bt(Yt,-jt)));At.holes.push(new wn(pt.map(([Yt,jt])=>new Bt(Yt,-jt))));let bt=new Ge(new Ii(At).rotateX(-Math.PI/2),Et.material);bt.position.copy(Et.position).setY(ci.soffit),bt.scale.copy(Et.scale),bt.castShadow=!0;let qt=[];for(let{dir:Yt,pts:jt}of Ef(e)){let[Jt,re]=[0,1].map(de=>(jt[0][de]+jt[2][de])/2),xe=[Jt+Yt[0]*5,re+Yt[1]*5];if(!Yt[2]&&jt.some(de=>de[2]>0)&&(xe[0]<0||xe[1]<0||xe[0]>Ae.w||xe[1]>Ae.d||xe[0]>383.5&&xe[0]<932.5&&xe[1]>894))for(let de of[0,1,2,0,2,3])qt.push(jt[de][0]-Yt[0]*4,jt[de][2],jt[de][1]-Yt[1]*4)}let Lt=new Ge(new He().setAttribute("position",new me(qt,3)),Et.material);Lt.position.copy(Et.position).setY(0),Lt.scale.copy(Et.scale),Lt.castShadow=!0,p.add(bt,Lt)}}let Q=new Zn(24,1,100,2e4),gt=[];for(let Z of[-Ae.w/2,Ae.w/2])for(let pt of[-Ae.d/2-260,Ae.d/2+120])for(let Et of[-47,e])gt.push(new Qs(Z,Et,pt));let Mt=[];{let Z=Ae.w/2+ci.over+5,pt=Ae.d/2+ci.over+5;for(let Et of[-Z,Z])for(let St of[-pt,pt])for(let At of[-47,ci.fascia])Mt.push(new Qs(Et,At,St));for(let Et of[-190,190])Mt.push(new Qs(Et,627,0))}let $=!1,mt=!1,ut=new Qs(0,0,-50),Ft=3e3,Nt=(Z,pt)=>{let Et=An.degToRad(Z),St=An.degToRad(pt);Q.position.set(Math.sin(St)*Math.cos(Et),Math.sin(Et),Math.cos(St)*Math.cos(Et)).multiplyScalar(Ft).add(ut),Q.lookAt(ut),Q.updateMatrixWorld()},Ht=50,$t=Z=>{let[pt,Et,St,At]=Ot.rect,bt=[];for(let qt of[pt,St])for(let Lt of[Et,At])for(let Yt of[0,e])bt.push(d.localToWorld(new Qs(qt,Yt,Lt)));d.localToWorld(ut.set((pt+St)/2,e*.36,(Et+At)/2)),Ft=1500;for(let qt=0;qt<6;qt++){let Lt=0;for(let Yt=0;Yt<360;Yt+=30){Nt(Ht,Yt);for(let jt of bt){let Jt=jt.clone().project(Q);Lt=Math.max(Lt,Math.abs(Jt.x),Math.abs(Jt.y))}}Ft*=Lt/.9}Nt(Ht,Z)},zt=()=>{if(Ot)return $t(bn.getAzimuthalAngle()*An.RAD2DEG);let Z=$?9:n,pt=$?24:s,Et=$?Mt:gt;ut.set(0,0,-50);for(let St=0;St<8;St++){Nt(Z,pt);let At=Et.map(Jt=>Jt.clone().project(Q)),bt=At.map(Jt=>Jt.x),qt=At.map(Jt=>Jt.y),Lt=(Math.max(...bt)+Math.min(...bt))/2,Yt=(Math.max(...qt)+Math.min(...qt))/2,jt=Math.tan(An.degToRad(Q.fov/2))*Ft;ut.addScaledVector(new Qs().setFromMatrixColumn(Q.matrixWorld,0),Lt*jt*Q.aspect),ut.addScaledVector(new Qs().setFromMatrixColumn(Q.matrixWorld,1),Yt*jt),Ft*=Math.max((Math.max(...bt)-Math.min(...bt))/2,(Math.max(...qt)-Math.min(...qt))/2)/.96}Nt(Z,pt)},Ct=0,Pt=()=>{Ct||(Ct=requestAnimationFrame(()=>{Ct=0,Ya()}))},Xt=d.children.filter(Z=>Z.isSprite),Ot=null,oe=0,te=0;p.traverse(Z=>{Z.isLight&&Z.layers.enable(1)});let Fe=[[1,0],[0,1],[-1,0],[0,-1]].map(([Z,pt])=>new si(new Qs(Z,0,pt),0)),cn=new Ge(new Ve(2,2),new di({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{a:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float a;void main(){gl_FragColor=vec4(.035,.045,.06,a);}"}));cn.frustumCulled=!1;let Hn=new ur;Hn.add(cn);let gn=[],Ls=[];d.updateWorldMatrix(!0,!0);{let Z=d.matrixWorld.clone().invert(),pt=new Pi;d.traverse(St=>{St.isMesh&&!St.userData.solid&&(pt.setFromObject(St).applyMatrix4(Z),Ls.push({o:St,a:[pt.min.x,pt.min.z],z:[pt.min.y,pt.max.y],b:[pt.max.x,pt.max.z]}))});let Et=St=>{if(St.isMesh&&!St.userData.wall&&!St.userData.keep){let{min:At,max:bt}=pt.setFromObject(St).applyMatrix4(Z),qt=At.y>20&&Tf((At.x+bt.x)/2,(At.z+bt.z)/2,20),Lt=qt&&Ch(qt).rect;Lt&&[[bt.x-Lt[0],At.x-Lt[0]],[bt.z-Lt[1],At.z-Lt[1]],[Lt[2]-At.x,Lt[2]-bt.x],[Lt[3]-At.z,Lt[3]-bt.z]].forEach(([Yt,jt],Jt)=>{Yt>0&&(Yt<3.95||Yt<12&&Yt+jt<1)&&(St.userData.wall=[Jt%2,Lt[Jt]])})}St.userData.wall?gn.push(St):St.children.forEach(Et)};Et(d)}let yi=new ur,Ds=yi.add(new we).children[0];Ds.matrixAutoUpdate=!1,Ds.matrix.copy(d.matrixWorld);let Rr=[0,1,2,3].map(()=>{let Z=new Ge(new Ve(1,e),new rn({color:4146509,side:Te}));return Z.visible=!1,Ds.add(Z),Z}),Xa=[[903.5,965.5,0,e],[877,903.5,Un,e]].map(([Z,pt,Et,St])=>{let At=new Ge(new Ve(pt-Z,St-Et),Rr[0].material);return At.position.set((Z+pt)/2,(Et+St)/2,578.85),At.visible=!1,Ds.add(At),At}),ir=Z=>{let pt=Z.userData.wall;return pt&&[pt[0],pt[0]+2].some(Et=>Ot.near[Et]&&Math.abs(pt[1]-Ot.rect[Et])<40)},Ao=()=>{let Z=d.worldToLocal(Q.position.clone()),{rect:pt,walls:Et}=Ot;Ot.near=[],Ot.at=[],Fe.forEach((St,At)=>{let bt=At<2?-1:1,qt=bt*((At%2?Z.z:Z.x)-pt[At])>0,Lt=pt[At]+bt*(qt?-.2:Et[At]&&Et[At]-.3);Ot.near[At]=qt,Ot.at[At]=Lt,St.normal.set(At%2?0:-bt,0,At%2?-bt:0),St.constant=bt*Lt,St.applyMatrix4(d.matrixWorld)})},Ro=66,sr=96,Co=new Map,qa=(Z,pt)=>{let Et=Z+pt,{rect:St,walls:At}=Ch(Z),bt=pt%2;if(Co.has(Et))return Co.get(Et);let qt=pe=>pt<2?pe.b[bt]-St[pt]:St[pt]-pe.a[bt],Lt=pe=>pt<2?pe.a[bt]-St[pt]:St[pt]-pe.b[bt],Yt=(pe,de)=>(pe.a[de]+pe.b[de])/2,jt=(pe,de,ye)=>Math.min(pe.b[ye],de.b[ye])-Math.max(pe.a[ye],de.a[ye]),Jt=At[pt]?Ls.filter(pe=>(pe.o.userData.stands??pt)===pt&&pe.z[1]>4&&pe.z[0]<215&&qt(pe)>0&&qt(pe)<=sr&&[0,1].every(de=>Yt(pe,de)>St[de]&&Yt(pe,de)<St[de+2])):[],re=new Set(Jt.filter(pe=>pe.z[1]>90&&pe.z[0]<150&&(qt(pe)<=Ro||Lt(pe)<8)));for(let pe=!0;pe;){pe=!1;for(let de of Jt){if(re.has(de))continue;let ye=Ye=>[0,1].every(Ue=>Yt(de,Ue)>Ye.a[Ue]-3&&Yt(de,Ue)<Ye.b[Ue]+3)||qt(de)<=Ro&&[0,1].every(Ue=>jt(de,Ye,Ue)>Math.min(1,(de.b[Ue]-de.a[Ue])/2));[...re].some(ye)&&(re.add(de),pe=!0)}}let xe=[...re].map(pe=>pe.o);return Co.set(Et,xe),xe},Po=()=>new Set(Ot.near.flatMap((Z,pt)=>Z?qa(Ot.id,pt):[])),Bh=Z=>{let pt=[...new Set([...Z].flatMap(Et=>Et.material))].map(Et=>[Et,{blending:Et.blending,blendSrc:Et.blendSrc,blendDst:Et.blendDst,blendSrcAlpha:Et.blendSrcAlpha,blendDstAlpha:Et.blendDstAlpha,blendAlpha:Et.blendAlpha,colorWrite:Et.colorWrite,depthWrite:Et.depthWrite}]);Q.layers.set(1);for(let[Et]of pt)Object.assign(Et,{colorWrite:!1,depthWrite:!0});f.render(p,Q);for(let[Et,St]of pt)Object.assign(Et,{colorWrite:St.colorWrite,depthWrite:!1,blending:mc,blendSrc:_c,blendDst:yc,blendSrcAlpha:gc,blendDstAlpha:xc,blendAlpha:.3});f.render(p,Q);for(let[Et,St]of pt)Object.assign(Et,St);Q.layers.set(0)},Ya=()=>{if(f.render(p,Q),!Ot||!oe)return;Ao();let Z=f.shadowMap.autoUpdate;f.autoClear=!1,f.shadowMap.autoUpdate=!1,cn.material.uniforms.a.value=.74*oe,f.render(Hn,Q),f.clearDepth(),f.clippingPlanes=Fe;let pt=gn.filter(bt=>bt.visible&&ir(bt));pt.forEach(bt=>{bt.visible=!1});let Et=0;for(let bt=0;bt<4;bt++)for(let qt of[(bt+1)%4,(bt+3)%4]){if(Ot.near[bt]||!Ot.walls[bt]||!Ot.near[qt]||!Ot.walls[qt])continue;let Lt=Rr[Et++],Yt=bt<2?-1:1,jt=Ot.rect[bt]+Yt*(Ot.walls[bt]-.8)/2,Jt=Ot.at[qt]+(qt<2?-.05:.05);Lt.scale.x=Ot.walls[bt]+.8,Lt.rotation.y=bt%2?Math.PI/2:0,Lt.position.set(bt%2?Jt:jt,e/2,bt%2?jt:Jt),Lt.visible=!0}let St=Ot.id==="jadalnia"&&Ot.near[3];for(let bt of Xa)bt.visible=St;let At=Po();At.forEach(bt=>bt.layers.set(1)),f.render(p,Q),At.size&&Bh(At),At.forEach(bt=>bt.layers.set(0));for(let bt of pt)bt.visible=!0;f.clippingPlanes=[],f.render(yi,Q);for(let bt of Rr)bt.visible=!1;f.autoClear=!0,f.shadowMap.autoUpdate=Z},bn=new mh(Q,f.domElement);bn.enabled=a,bn.enablePan=!1,bn.minPolarAngle=.02,bn.maxPolarAngle=Math.PI/2.6,bn.addEventListener("change",Pt);let Io=()=>{bn.maxPolarAngle=$?An.degToRad(99):Ot?An.degToRad(84):Math.PI/2.6,bn.minDistance=Ot?Ft*.35:0,bn.maxDistance=Ot?Ft*1.4:1/0},q=()=>{let Z=new Vs().setFromVector3(Q.position.clone().sub(bn.target));return{t:bn.target.clone(),r:Z.radius,el:90-Z.phi*An.RAD2DEG,az:Z.theta*An.RAD2DEG}},yt=(Z,pt=!0)=>{cancelAnimationFrame(te),te=0;let Et=q(),St=oe,At=Z?1:0,bt=Ot;Ot=Z?{id:Z,...Ch(Z)}:null,It=!1,zt();let qt={t:ut.clone(),r:Ft,el:Z?Ht:n,az:Z?Li.find(Jt=>Jt.id===Z).view??Et.az:s};qt.az=Et.az+((qt.az-Et.az+540)%360+360)%360-180,Ot??=bt,Xt.forEach(Jt=>{Jt.visible=!Z&&!$});let Lt=performance.now(),Yt=An.lerp,jt=Jt=>{let re=pt?Math.min(1,Math.max(0,Jt-Lt)/650):1,xe=re*re*(3-2*re);if(ut.lerpVectors(Et.t,qt.t,xe),Ft=Yt(Et.r,qt.r,xe),oe=Yt(St,At,xe),Nt(Yt(Et.el,qt.el,xe),Yt(Et.az,qt.az,xe)),re<1){bn.enabled=!1,te=requestAnimationFrame(jt),Ya();return}te=0,Z||(Ot=null),bn.target.copy(ut),Io(),bn.enabled=a,bn.update(),Pt()};jt(Lt)},kt=0,It=!1;bn.addEventListener("start",()=>{It=!0});let Dt=()=>{let Z=i.clientWidth,pt=i.clientHeight;!Z||!pt||(f.setSize(Z,pt),Q.aspect=Z/pt,Q.updateProjectionMatrix(),!It&&!te&&(zt(),bn.target.copy(ut),Io(),bn.update()),Pt())},ne=Zm({wash:m,oak:V,wallHeight:e}),he=u===void 0?null:Vm(d,e),ie={},ae={},_e=new Map,ve=null,ke=null,ge=!0;he&&(he.cover(d),he.cover(ne.group),Object.assign(Ut.shadow.camera,{left:-1010,right:1010,top:1010,bottom:-1010}));let Be=new se(10335452),pn=new se(16777215),sn=new se(14673646),nn=new se(15791615),zn=()=>{let{azimuth:Z,elevation:pt,weather:Et}=ve,St=Om(pt,Et),At=he.uniforms;ge&&(ke=km(ie,ae),he.fill(ke),ge=!1);let bt=nn.clone().lerp(sn,Et.clouds);if(At.uDark.value.copy(Be).lerp(pn,St.dusk*.6).multiplyScalar(.33),At.uDayIn.value.copy(bt).multiplyScalar(St.day*.78),At.uDayOut.value.copy(Be).multiplyScalar(.263*(1-St.dusk)).add(bt.multiplyScalar(St.day)),Tt.intensity=1.9,Tt.color.set(16777215),O.intensity=.75,Wt.emissiveIntensity=.32*(.35+.65*St.day),pt>-.6){let[qt,Lt,Yt]=Nm(Z,Math.max(pt,.5),u);Ut.position.set(l?-qt:qt,Lt,Yt).multiplyScalar(1700),Ut.color.set(16774114).lerp(new se(16751698),St.warm**2),Ut.intensity=2.3*St.direct}else Ut.position.set(-600,1400,700),Ut.color.set(11453678),Ut.intensity=.22*(1-St.dusk);for(let[qt,Lt]of _e){let Yt=Li.find(Jt=>Jt.id===qt),jt=.33+.78*St.day*Hm(ke,Yt.rect);if(Math.abs((g[qt]??1)-jt)>.02){g[qt]=jt;for(let Jt of Lt.values())Jt()}}},fe=(Z,pt,Et)=>{he&&(_e.has(Z)||_e.set(Z,new Map),_e.get(Z).set(pt,Et)),Et()},Gn={lustro_wc:"wc",sypialnia_1:"sypialnia",sypialnia_2:"sypialnia",panele_pn:"pokoj_pn",pasek_pd:"pokoj_pd"},Xe=()=>{if(ve)return zn();let Z=$&&mt;Tt.intensity=Z?.5:1.9,Tt.color.set(Z?10335452:16777215),Ut.intensity=Z?.22:1.15,Ut.color.set(Z?11453678:16774374),O.intensity=Z?.1:.75},ds=Z=>{Z!==$&&(Ot&&yt(null,!1),$=Z,Z?d.add(ne.group):d.remove(ne.group),Xt.forEach(pt=>{pt.visible=!Z}),m.uniforms.uOutside.value=Z?1:0,xt(),Xe(),It=!1,Dt())},Pn=new ResizeObserver(Dt);Pn.observe(i);let rr=new Sa,vi=null,ji=0;return f.domElement.addEventListener("pointerdown",Z=>{vi=[Z.clientX,Z.clientY],ji=Z.timeStamp}),f.domElement.addEventListener("pointerup",Z=>{if(!vi||Math.hypot(Z.clientX-vi[0],Z.clientY-vi[1])>6||te)return;let pt=f.domElement.getBoundingClientRect(),Et=([jt,Jt])=>rr.setFromCamera(new Bt((Z.clientX+jt-pt.left)/pt.width*2-1,1-(Z.clientY+Jt-pt.top)/pt.height*2),Q);Ot&&Ao();let St=Ot?Po():null,At=jt=>{if(St.has(jt))return!0;for(;jt;jt=jt.parent)if(ir(jt))return!0;return!1},bt=jt=>{for(;jt;jt=jt.parent)if(!jt.visible)return!1;return!0},qt=jt=>rr.intersectObjects(jt,!0).find(Jt=>!Jt.object.isSprite&&bt(Jt.object)&&(!Ot||Fe.every(re=>re.distanceToPoint(Jt.point)>=0)&&!At(Jt.object)));Et([0,0]);let Lt=qt(d.children);if(Lt&&h&&!$&&!Ot&&Z.timeStamp-ji<500){let jt=Lt.point.clone();Lt.face&&jt.addScaledVector(Lt.face.normal.clone().transformDirection(Lt.object.matrixWorld),20),d.worldToLocal(jt);let Jt=Tf(jt.x,jt.z);Jt&&h(Jt);return}let Yt=Ha(Lt?.object);if(!Yt||Yt[0]==="surface"){let jt=[];d.traverse(Jt=>{Pm(Jt.userData.tap)&&jt.push(Jt)});for(let Jt of Cm){Et(Jt);let re=qt(jt);if(re&&Ha(qt(d.children)?.object)===Ha(re.object)){Yt=Ha(re.object);break}}}Yt&&c?.(...Yt)}),f.domElement.addEventListener("dblclick",()=>{It=!1,Dt()}),{set(Z,pt){if(Kt.get(Z)?.(pt),xt(),he&&!Z.startsWith("okno:")){let Et=Z.startsWith("roleta:"),St=Mr.find(At=>At.id===Z);Et?ie[Z.slice(7)]=pt:ae[Z]=Math.min(1,.015*((St??js).glass??0)+(St?pt/60:pt)),ge=!0,ve&&!kt&&(kt=requestAnimationFrame(()=>{kt=0,Xe(),Pt()}))}Pt()},setNature(Z){he&&(ve=Z,Xe(),Pt())},setRoomLight(Z,pt,Et=[255,196,110],St=1){let At=G.get(Z)?.material;if(!At)return;At.emissive.setRGB(Et[0]/255,Et[1]/255,Et[2]/255,ue),At.emissiveMap=At.map;let bt=pt?.25+.55*St:0;At.emissiveIntensity=bt*(Sh.includes(Z)?.08:1);let qt={wc:N.setPlafon,spizarnia:it.setCeiling,lazienka:H.setCeiling,wiatrolap:J.setCeiling,garderoba:k.setCeiling,salon:rt.setCeiling,pokoj_pd:nt.setCeiling,pokoj_pn:D.setCeiling}[Z];qt&&fe(Z,"sufit",()=>qt(pt,Et,St)),Pt()},setLamp(Z,pt,Et,St){let At={lustro_wc:N.setLamp,panele_pn:D.setTiles,pasek_pd:nt.setStrip}[Z]??(um.includes(Z)&&((...bt)=>st.setLamp(Z,...bt)));jm.includes(Z)?rt.setLamp(Z,pt,Et,St):Z==="pasek_pd"?(At(pt,Et,St),fe("pokoj_pd",Z,nt.adapt)):At&&fe(Gn[Z],Z,()=>At(pt,Et,St)),Pt()},setPicture(Z,pt){nt.setPicture(Z,pt),Pt()},setOutside:ds,zoomTo(Z){$||yt(Z)},setNight(Z){Z!==mt&&(mt=Z,Xe(),Pt())},setOutdoor(Z,pt,Et,St){(qi.some(At=>At.id===Z)?dt:ne).set(Z,pt,Et,St),Pt()},setLeds(Z,pt){jm.includes(Z)?rt.setLeds(Z,pt):(Z==="pasek_pd"?nt:ne).setLeds(pt),Pt()},setTv(Z,pt){rt.setTv(Z,pt),Pt()},setAquarium(Z,pt){rt.setAquarium(Z,pt),Pt()},setTime(Z,pt){for(let Et of[rt,D,nt,st])Et.setTime(Z,pt);Pt()},setSeason(Z){ne.setSeason(Z),rt.setSeason(Z),Pt()},dispose(){Pn.disconnect(),cancelAnimationFrame(Ct),cancelAnimationFrame(kt),cancelAnimationFrame(te),bn.dispose(),f.dispose(),f.forceContextLoss(),f.domElement.remove()}}}var Hb=i=>Math.round(Math.asin(9/i)*1800/Math.PI)/10,Ph=[...Mr.map(i=>({id:i.id,key:i.id,kind:"door",open:15,idle:15})),{id:js.id,key:js.id,kind:"door",open:.25,idle:.25},...Xn.flatMap(i=>i.sashes.filter(Boolean).map(t=>({id:t,key:`okno:${t}`,kind:"window",open:Hb(i.z1-i.z0),idle:0})))],Ih=Xn.map(i=>i.id);function Qm(i,t,e){let n=e?.state;return n==="on"||n==="open"?t?.open_angle??t?.tilt_angle??i.open:n==="off"||n==="closed"||t?.entity?0:i.idle}function t0(i){let t=i?.attributes?.current_position;return typeof t=="number"?1-t/100:i?.state==="closed"?1:0}function e0(i){let t=i?.attributes||{};return t.effect&&!/^(none|off|solid)$/i.test(t.effect)?null:t.rgb_color??[255,214,170]}function n0(i,t){return t[i?.season]?.state==="on"}function Cs(i,t){return t[i?.entity]?.state==="on"&&(!i.master||t[i.master]?.state==="on")}function i0(i,t,e){let n=t[i?.entity]?.state;return n===void 0?e:n==="below_horizon"||n==="on"}function Lh(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in i&&i.BYTES_PER_ELEMENT===1}var Dh=i=>i?`"${i}" `:"";function s0(i,t=""){if(typeof i!="boolean")throw new TypeError(Dh(t)+"expected boolean, got type="+typeof i);return i}function Af(i,t=""){if(typeof i!="number")throw new TypeError(Dh(t)+"expected number, got "+typeof i);if(!Number.isSafeInteger(i)||i<0)throw new RangeError(Dh(t)+"expected integer >= 0, got "+i);return i}function xi(i,t,e=""){if(Lh(i)&&(t===void 0||i.length===t))return i;t!==void 0&&Af(t,"length");let n=Lh(i),s=t!==void 0?` of length ${t}`:"",r=n?`length=${i.length}`:`type=${typeof i}`,o=Dh(e)+"expected Uint8Array"+s+", got "+r;throw n?new RangeError(o):new TypeError(o)}function Nh(i){return new Uint32Array(i.buffer,i.byteOffset,Math.floor(i.byteLength/4))}var tr=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Gb(i){return i<<24&4278190080|i<<8&16711680|i>>>8&65280|i>>>24&255}function Vb(i){for(let t=0;t<i.length;t++)i[t]=Gb(i[t]);return i}var Uh=tr?i=>i:Vb;function Er(i,t){return!i.byteLength||!t.byteLength?!1:i.buffer===t.buffer&&i.byteOffset<t.byteOffset+t.byteLength&&t.byteOffset<i.byteOffset+i.byteLength}function r0(i,t){if(i=xi(i),t=xi(t),i.length!==t.length)return!1;let e=0;for(let n=0;n<i.length;n++)e|=i[n]^t[n];return e===0}function Rf(i,t,e=0){for(let n=e;n<i.length;n++)if(Lh(i[n]))throw new TypeError(t?"AAD expected as a single argument":"AAD not supported")}function Wb(i){if(!i)return!0;let t=new Error("cannot encrypt() twice with same key + nonce");throw Object.defineProperty(t,"code",{value:"ERR_CIPHER_ENCRYPT_TWICE"}),t}var o0=(i,t)=>{function e(n,...s){if(xi(n,void 0,"key"),i.nonceLength!==void 0){let u=s[0];xi(u,i.varSizeNonce?void 0:i.nonceLength,"nonce"),s[0]=c0(u)}let r=i.tagLength,o=i.nonceLength!==void 0?1:0;i.withAAD||Rf(s,!1,o),i.withAAD&&s[o]!==void 0&&xi(s[o],void 0,"AAD");let l=t(n,...s),a=(u,f)=>{if(f!==void 0){if(u!==2)throw new TypeError("cipher output not supported");xi(f,void 0,"output")}},c=!1;return{encrypt(u,f){return c=Wb(c),xi(u,void 0,"data"),a(l.encrypt.length,f),l.encrypt(u,f)},decrypt(u,f){if(xi(u,void 0,"data"),r&&u.length<r)throw new Error('"ciphertext" expected length >= tagLength='+r);return a(l.decrypt.length,f),l.decrypt(u,f)}}}return Object.assign(e,i),e};function a0(i,t,e=!0){if(Af(i,"expectedLength"),s0(e,"onlyAligned"),t===void 0)return new Uint8Array(i);if(xi(t,i,"output"),e&&!l0(t))throw new Error("invalid output, must be aligned");return t}function l0(i){return i.byteOffset%4===0}function c0(i){xi(i);let t=new Uint8Array(i.length);return t.set(i),t}function je(i,t){return i<<t|i>>>32-t}function Cf(i,t,e,n,s){let r=a0(i,t,!1);if(t&&(Er(r,e)||Er(r,n)))throw new RangeError("output overlapping key or nonce is not supported");if(t&&s&&Er(r,s))throw new RangeError("output overlapping AAD is not supported");return r}var h0=4194304,_i=1/4194304,qb=1/4294967296;function u0(i,t){let e=0;for(let r=0;r<5;r++){let o=i[t+r]+e;e=Math.floor(o*_i),i[t+r]=o-e*h0}let n=i[t+5]+e;e=Math.floor(n/1048576),i[t+5]=n-e*1048576;let s=i[t]+e*5;e=Math.floor(s*_i),i[t]=s-e*h0;for(let r=1;r<5;r++){let o=i[t+r]+e;e=o>>>22,i[t+r]=o&4194303}n=i[t+5]+e,e=n>>>20,i[t+5]=n&1048575,s=i[t]+e*5,e=s>>>22,i[t]=s&4194303,i[t+1]+=e}function Yb(i){let t=i[6],e=i[7],n=i[8],s=i[9],r=i[10],o=i[11],l=20*e,a=20*n,c=20*s,h=20*r,u=20*o;i[12]=t*t+e*u+n*h+s*c+r*a+o*l,i[13]=t*e+e*t+n*u+s*h+r*c+o*a,i[14]=t*n+e*e+n*t+s*u+r*h+o*c,i[15]=t*s+e*n+n*e+s*t+r*u+o*h,i[16]=t*r+e*s+n*n+s*e+r*t+o*u,i[17]=t*o+e*r+n*s+s*n+r*e+o*t,u0(i,12)}function Pf(i,t,e){let n=i[0],s=i[1],r=i[2],o=i[3],l=i[4],a=i[5],c=i[6],h=i[7],u=i[8],f=i[9],p=i[10],d=i[11],_=i[12],m=i[13],g=i[14],b=i[15],A=i[16],y=i[17],E=20*h,w=20*u,x=20*f,S=20*p,j=20*d,v=20*m,T=20*g,N=20*b,C=20*A,P=20*y;for(let F=0;F<e;F+=8){let X=t[F],z=t[F+1],W=t[F+2],I=t[F+3],G=t[F+4],st=t[F+5],D=t[F+6],nt=t[F+7];n+=X&4194303,s+=(X>>>22|z<<10)&4194303,r+=(z>>>12|W<<20)&4194303,o+=W>>>2&4194303,l+=(W>>>24|I<<8)&4194303,a+=I>>>14|262144;let H=G&4194303,J=(G>>>22|st<<10)&4194303,k=(st>>>12|D<<20)&4194303,it=D>>>2&4194303,rt=(D>>>24|nt<<8)&4194303,dt=nt>>>14|262144,xt=n*_+s*P+r*C+o*N+l*T+a*v+H*c+J*j+k*S+it*x+rt*w+dt*E,_t=n*m+s*_+r*P+o*C+l*N+a*T+H*h+J*c+k*j+it*S+rt*x+dt*w,Rt=n*g+s*m+r*_+o*P+l*C+a*N+H*u+J*h+k*c+it*j+rt*S+dt*x,lt=n*b+s*g+r*m+o*_+l*P+a*C+H*f+J*u+k*h+it*c+rt*j+dt*S,V=n*A+s*b+r*g+o*m+l*_+a*P+H*p+J*f+k*u+it*h+rt*c+dt*j,B=n*y+s*A+r*b+o*g+l*m+a*_+H*d+J*p+k*f+it*u+rt*h+dt*c,L=xt*_i|0,U=_t*_i|0,K=Rt*_i|0,tt=lt*_i|0,et=V*_i|0,ft=B*_i|0,wt=(xt&4194303)+ft*20,ht=(_t&4194303)+L,Y=(Rt&4194303)+U,Wt=(lt&4194303)+K,Vt=(V&4194303)+tt,Zt=(B&4194303)+et;n=(wt&4194303)+(Zt>>>22)*20,s=(ht&4194303)+(wt>>>22),r=(Y&4194303)+(ht>>>22),o=(Wt&4194303)+(Y>>>22),l=(Vt&4194303)+(Wt>>>22),a=(Zt&4194303)+(Vt>>>22)}i[0]=n,i[1]=s,i[2]=r,i[3]=o,i[4]=l,i[5]=a}function Oh(i,t,e,n,s,r=262144){let o=i[6],l=i[7],a=i[8],c=i[9],h=i[10],u=i[11],f=20*l,p=20*a,d=20*c,_=20*h,m=20*u,g=i[0]+(t&4194303),b=i[1]+((t>>>22|e<<10)&4194303),A=i[2]+((e>>>12|n<<20)&4194303),y=i[3]+(n>>>2&4194303),E=i[4]+((n>>>24|s<<8)&4194303),w=i[5]+(s>>>14|r),x=g*o+b*m+A*_+y*d+E*p+w*f,S=g*l+b*o+A*m+y*_+E*d+w*p,j=g*a+b*l+A*o+y*m+E*_+w*d,v=g*c+b*a+A*l+y*o+E*m+w*_,T=g*h+b*c+A*a+y*l+E*o+w*m,N=g*u+b*h+A*c+y*a+E*l+w*o,C=x*_i|0,P=S*_i|0,F=j*_i|0,X=v*_i|0,z=T*_i|0,W=N*_i|0,I=(x&4194303)+W*20,G=(S&4194303)+C,st=(j&4194303)+P,D=(v&4194303)+F,nt=(T&4194303)+X,H=(N&4194303)+z;i[0]=(I&4194303)+(H>>>22)*20,i[1]=(G&4194303)+(I>>>22),i[2]=(st&4194303)+(G>>>22),i[3]=(D&4194303)+(st>>>22),i[4]=(nt&4194303)+(D>>>22),i[5]=(H&4194303)+(nt>>>22)}function If(i,t,e,n,s,r){t&=268435455,e&=268435452,n&=268435452,s&=268435452,i.fill(0,0,6),i[6]=t&4194303,i[7]=(t>>>22|e<<10)&4194303,i[8]=(e>>>12|n<<20)&4194303,i[9]=n>>>2&4194303,i[10]=(n>>>24|s<<8)&4194303,i[11]=s>>>14,r&&Yb(i)}function f0(i,t,e,n){u0(i,0);let s=i[0],r=i[1],o=i[2],l=i[3],a=i[4],c=i[5],h=s+5,u=h>>>22;h&=4194303;let f=r+u;u=f>>>22,f&=4194303;let p=o+u;u=p>>>22,p&=4194303;let d=l+u;u=d>>>22,d&=4194303;let _=a+u;u=_>>>22,_&=4194303;let m=c+u;u=m>>>20,m&=1048575;let g=-u,b=~g;s=s&b|h&g,r=r&b|f&g,o=o&b|p&g,l=l&b|d&g,a=a&b|_&g,c=c&b|m&g;let A=0;for(let y=0;y<4;y++){A=(y===0?(s|r<<22)>>>0:y===1?(r>>>10|o<<12)>>>0:y===2?(o>>>20|l<<2|a<<24)>>>0:(a>>>8|c<<14)>>>0)+t[y]+Math.floor(A*qb);let w=A|0;e[n+y*4]=w,e[n+y*4+1]=w>>>8,e[n+y*4+2]=w>>>16,e[n+y*4+3]=w>>>24}}function Va(i,t,e,n,s,r=20){let o=i[0],l=i[1],a=i[2],c=i[3],h=t[0],u=t[1],f=t[2],p=t[3],d=t[4],_=t[5],m=t[6],g=t[7],b=s,A=e[0],y=e[1],E=e[2],w=o,x=l,S=a,j=c,v=h,T=u,N=f,C=p,P=d,F=_,X=m,z=g,W=b,I=A,G=y,st=E;for(let nt=0;nt<r;nt+=2)w=w+v|0,W=je(W^w,16),P=P+W|0,v=je(v^P,12),w=w+v|0,W=je(W^w,8),P=P+W|0,v=je(v^P,7),x=x+T|0,I=je(I^x,16),F=F+I|0,T=je(T^F,12),x=x+T|0,I=je(I^x,8),F=F+I|0,T=je(T^F,7),S=S+N|0,G=je(G^S,16),X=X+G|0,N=je(N^X,12),S=S+N|0,G=je(G^S,8),X=X+G|0,N=je(N^X,7),j=j+C|0,st=je(st^j,16),z=z+st|0,C=je(C^z,12),j=j+C|0,st=je(st^j,8),z=z+st|0,C=je(C^z,7),w=w+T|0,st=je(st^w,16),X=X+st|0,T=je(T^X,12),w=w+T|0,st=je(st^w,8),X=X+st|0,T=je(T^X,7),x=x+N|0,W=je(W^x,16),z=z+W|0,N=je(N^z,12),x=x+N|0,W=je(W^x,8),z=z+W|0,N=je(N^z,7),S=S+C|0,I=je(I^S,16),P=P+I|0,C=je(C^P,12),S=S+C|0,I=je(I^S,8),P=P+I|0,C=je(C^P,7),j=j+v|0,G=je(G^j,16),F=F+G|0,v=je(v^F,12),j=j+v|0,G=je(G^j,8),F=F+G|0,v=je(v^F,7);let D=0;n[D++]=o+w|0,n[D++]=l+x|0,n[D++]=a+S|0,n[D++]=c+j|0,n[D++]=h+v|0,n[D++]=u+T|0,n[D++]=f+N|0,n[D++]=p+C|0,n[D++]=d+P|0,n[D++]=_+F|0,n[D++]=m+X|0,n[D++]=g+z|0,n[D++]=b+W|0,n[D++]=A+I|0,n[D++]=y+G|0,n[D++]=E+st|0}var Ps=Uint32Array.of(1634760805,857760878,2036477234,1797285236),ui=new Uint32Array(8),$i=new Uint32Array(3),er=new Uint32Array(4),$b=er.subarray(1),nr=new Uint8Array(64),hn=new Uint32Array(nr.buffer),b0=new Uint8Array(4096),d0=new Int32Array(b0.buffer),Is=new Float64Array(18),Tr=new Uint32Array(4),Lf=new Uint8Array(16);function Cn(i,t){return i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24}var Zb=4294967294*64;function p0(i){if(i>Zb)throw new Error("arx: counter overflow")}function m0(i,t,e){i.length!==32&&xi(i,32,"arx key");for(let n=0;n<8;n++)ui[n]=Cn(i,n*4);if(e){if(t.length!==24)throw new Error("arx: extended nonce must be 24 bytes");for(let n=0;n<4;n++)er[n]=Cn(t,n*4);Va(Ps,ui,$b,hn,er[0]),ui[0]=hn[0]-Ps[0]|0,ui[1]=hn[1]-Ps[1]|0,ui[2]=hn[2]-Ps[2]|0,ui[3]=hn[3]-Ps[3]|0,ui[4]=hn[12]-er[0]|0,ui[5]=hn[13]-er[1]|0,ui[6]=hn[14]-er[2]|0,ui[7]=hn[15]-er[3]|0,$i[0]=0,$i[1]=Cn(t,16),$i[2]=Cn(t,20)}else{if(t.length!==12)throw new Error("arx: nonce must be 12 or 16 bytes");$i[0]=Cn(t,0),$i[1]=Cn(t,4),$i[2]=Cn(t,8)}}function g0(i,t){let e=i.length,n=e-e%64,s=1;if(n>0)if(tr&&((i.byteOffset|t.byteOffset)&3)===0){let o=Nh(i),l=Nh(t),a=n/4;for(let c=0;c<a;c+=16,s++){Va(Ps,ui,$i,hn,s);for(let h=0;h<16;h++)l[c+h]=o[c+h]^hn[h]}}else for(let o=0;o<n;o+=64,s++){Va(Ps,ui,$i,hn,s),tr||Uh(hn);for(let l=0;l<64;l++)t[o+l]=i[o+l]^nr[l]}let r=e-n;if(r>0){Va(Ps,ui,$i,hn,s),tr||Uh(hn);for(let o=0;o<r;o++)t[n+o]=i[n+o]^nr[o]}}function x0(i){let t=i.length,e=0;if(t>=128&&tr){let r=t-t%32;if((i.byteOffset&3)===0)Pf(Is,new Int32Array(i.buffer,i.byteOffset,r/4),r/4),e=r;else{for(;e<r;){let o=Math.min(4096,r-e);b0.set(i.subarray(e,e+o)),Pf(Is,d0,o>>>2),e+=o}d0.fill(0)}}let n=t-t%16;for(;e<n;e+=16)Oh(Is,Cn(i,e),Cn(i,e+4),Cn(i,e+8),Cn(i,e+12));let s=t-n;if(s>0){hn.fill(0,0,4);for(let r=0;r<s;r++)nr[r]=i[n+r];Oh(Is,Cn(nr,0),Cn(nr,4),Cn(nr,8),Cn(nr,12))}}function _0(i,t,e,n,s){let r=t?t.length:0,o=tr&&(i.length>=128||r>=128);if(s){for(let l=0;l<4;l++)Tr[l]=Cn(s,16+l*4)>>>0;If(Is,Cn(s,0),Cn(s,4),Cn(s,8),Cn(s,12),o)}else Va(Ps,ui,$i,hn,0),Tr[0]=hn[4],Tr[1]=hn[5],Tr[2]=hn[6],Tr[3]=hn[7],If(Is,hn[0]|0,hn[1]|0,hn[2]|0,hn[3]|0,o);r>0&&x0(t),i.length>0&&x0(i),Oh(Is,r|0,Math.floor(r/4294967296)|0,i.length|0,Math.floor(i.length/4294967296)|0),f0(Is,Tr,e,n)}function y0(i){ui.fill(0),$i.fill(0),er.fill(0),hn.fill(0),Is.fill(0),Tr.fill(0),i&&Lf.fill(0)}function v0(i){return i===void 0?void 0:xi(i,void 0,"AAD").subarray(0,i.length)}function jb(i){return(t,e,n,...s)=>(Rf(s,!0),{encrypt(r,o){let l=v0(n),a=r.length;p0(a);let c=Cf(a+16,o,t,e,l),h=c.subarray(0,a);try{m0(t,e,i);let u=r;return o&&Er(r,h)&&r.byteOffset<h.byteOffset&&(h.set(r),u=h),g0(u,h),_0(h,l,c,a),c}finally{y0(!1)}},decrypt(r,o){let l=v0(n),a=r.length-16;p0(a);let c=Cf(a,o,t,e),h=r.subarray(0,a),u=r.subarray(a);try{if(m0(t,e,i),_0(h,l,Lf,0),!r0(u,Lf))throw new Error("invalid tag");let f=h;return o&&Er(h,c)&&h.byteOffset<c.byteOffset&&(c.set(h),f=c),g0(f,c),c}finally{y0(!0)}}})}var S0=o0({blockSize:64,nonceLength:24,tagLength:16,withAAD:!0},jb(!0));var M0=24,Kb=i=>{if(!/^[0-9a-f]{64}$/i.test(i))throw new Error("pictures_key: 64 znaki szesnastkowe");return Uint8Array.from(i.match(/../g),t=>parseInt(t,16))};function w0(i,t){let e=new Uint8Array(i),n=t?S0(Kb(t),e.subarray(0,M0)).decrypt(e.subarray(M0)):e;return JSON.parse(new TextDecoder().decode(n))}function E0(i,t){let e=[...String(i).matchAll(/rgb\((\d+),(\d+),(\d+)\)/g)].map(n=>[+n[1],+n[2],+n[3]]);return e.length?t?Array.from({length:t},(n,s)=>e[Math.min(e.length-1,Math.floor((s+.5)*e.length/t))]):e:null}var Jb=100,Qb=6e3;function T0(i,t){let e,n,s,r=0,o=!1,l=Date.now(),a=()=>{l=Date.now();let h=new URL(`/api/wled_ws/${encodeURIComponent(i)}`,location.href);h.protocol=h.protocol==="https:"?"wss:":"ws:";let u=e=new WebSocket(h);u.onmessage=f=>{o||u!==e||(l=Date.now(),n=f.data,r||(r=setTimeout(()=>{r=0,!o&&n!==s&&t(s=n)},Jb)))}},c=setInterval(()=>{if(document.hidden){l=0,e?.close();return}Date.now()-l<Qb||(s&&t(s=null),e?.close(),a())},2e3);return a(),()=>{o=!0,clearInterval(c),clearTimeout(r),e?.close()}}var t2={light:["mdi:lightbulb-outline","💡"],input_boolean:["mdi:toggle-switch-outline","⚙️"],sensor:["mdi:thermometer","🌡️"],climate:["mdi:thermostat","🌡️"],switch:["mdi:power-plug-outline","🔌"],cover:["mdi:window-shutter","▤"]},e2=500,n2=700,i2=5*6e4,R0=1e3,s2={heat:"Grzanie",off:"Wył.",cool:"Chłodzenie",auto:"Auto",heat_cool:"Auto",dry:"Osuszanie",fan_only:"Nawiew"},r2={none:"Zwykły",away:"Poza domem",activity:"Aktywność",home:"W domu",eco:"Eko",comfort:"Komfort",sleep:"Sen",boost:"Boost"},o2={auto:"Auto",quiet:"Cichy",low:"Niski",medium_low:"Średnio niski",medium:"Średni",medium_high:"Średnio wysoki",high:"Wysoki",turbo:"Turbo"},Eo=i=>typeof i=="string"?{entity:i}:i,a2=({kind:i,entity:t,slider:e,toggle:n,hold:s,modes:r})=>{if(i)return i;let o=t.split(".")[0];return s?"gate":o==="cover"?"cover":o==="climate"&&r?"modes":o==="light"?e?"slider":"switch":o==="climate"?"thermostat":o==="input_boolean"||o==="switch"&&n?"switch":o==="sensor"?"chip":"info"},A0=i=>String(i??"–").replace(".",","),fs=i=>!i||i.state==="unavailable"||i.state==="unknown",Fh=i=>({opening:"otwiera się",closing:"zamyka się"})[i?.state];function Wa(i,t,e){let n=!1,s;i.addEventListener("pointerdown",()=>{n=!1,clearTimeout(s),e&&(s=setTimeout(()=>{n=!0,e()},e2))});for(let r of["pointerup","pointerleave","pointercancel"])i.addEventListener(r,()=>clearTimeout(s));i.addEventListener("contextmenu",r=>r.preventDefault()),i.addEventListener("click",()=>{n||t(),n=!1})}function Zi({entity:i,icon:t},e){let[n,s]=t2[i?.split(".")[0]]??["mdi:circle-small","•"],r=customElements.get("ha-icon"),o=Object.assign(document.createElement(r?"ha-icon":"span"),{className:"icon"});r?o.setAttribute("icon",t||n):o.textContent=s,e.appendChild(o)}var l2=(i,t)=>i?.state==="active"&&i.attributes?.finishes_at?Math.max(0,Math.round((new Date(i.attributes.finishes_at)-t)/1e3)):0,c2=i=>[...i>=3600?[Math.floor(i/3600)]:[],Math.floor(i/60)%60,i%60].map((t,e)=>e?String(t).padStart(2,"0"):t).join(":"),h2=i=>String(i||"").split(":").reduce((t,e)=>t*60+ +e,0);function u2(i,t,e,n=96){let s=i.map(p=>[(p.lu??p.lc)*1e3,parseFloat(p.s)]).filter(p=>Number.isFinite(p[1])&&Number.isFinite(p[0]));if(!s.length)return null;let r=[],o=0,l=s[0][1];for(let p=0;p<n;p++){let d=t+(e-t)*(p+1)/n,_=0,m=0;for(;o<s.length&&s[o][0]<=d;)l=s[o++][1],_+=l,m++;r.push(m?_/m:l)}let a=Math.min(...r),c=Math.max(...r),h=Math.max(.1,(c-a)*.1),u=a-h,f=c+h;return{low:a,high:c,points:r.map((p,d)=>[d/(n-1),(p-u)/(f-u)])}}function Df(i,{onToggle:t,onMore:e,onCall:n,onHistory:s,onHide:r,dock:o=!1}){let l=i.appendChild(document.createElement("div"));l.className=o?"popup dock":"popup",l.hidden=!0;let a=(v,T,N,C={})=>N.appendChild(Object.assign(document.createElement(v),{className:T},C)),c=a("div","sheet",l),h=a("header","",c),u=a("b","",h),f=a("button","close",h,{type:"button",textContent:"✕"}),p=a("div","list",c);f.setAttribute("aria-label","Zamknij");let d=null,_=null,m=[],g=null,b=0,A=()=>{l.hidden=!0,clearInterval(g),m.forEach(v=>v.stop?.())};f.onclick=()=>{A(),r?.()},l.onclick=v=>{v.target===l&&A()};for(let v of["pointerdown","pointermove","keydown"])l.addEventListener(v,()=>{b=Date.now()});let y=({entity:v,name:T})=>T||_?.states[v]?.attributes?.friendly_name||v,E=fs,w=(v,T,N)=>Wa(v,N,()=>e(T)),x=(v,T)=>{let N=a("div",`choice wide ${v}`,p),C=T&&a("small","",N,{textContent:T}),P=a("div","row",N),F=null,X=0,z,W=[];return{set(I,G,st,D=!1){N.hidden=!I?.length,C&&(C.hidden=N.hidden);let nt=JSON.stringify(I);nt!==z&&(z=nt,P.replaceChildren(),W=(I||[]).map(J=>{let k=a("button","option",P,{type:"button"});return J.icon&&Zi({icon:J.icon},k),a("span","",k,{textContent:J.name}),k.onclick=()=>{F=J.value,X=Date.now()+4e3,H(),k.send(J.value)},k}));let H=()=>W.forEach((J,k)=>{let it=I[k].value===(F??G);J.classList.toggle("on",it),J.setAttribute("aria-pressed",it)});(F===G||Date.now()>X)&&(F=null),W.forEach(J=>{J.disabled=D,J.send=st}),H()}}},S={chip(v){let T=a("button","chip",p,{type:"button"});Zi(v,T);let N=a("span","",T);w(T,v.entity,()=>e(v.entity));let C=()=>{let P=_?.states[v.entity];N.textContent=E(P)?`${y(v)}: niedostępne`:`${P.state} ${P.attributes?.unit_of_measurement??""}`.trim(),T.title=y(v)};return v.graph?[{draw:C},S.graph(v)]:{draw:C}},graph(v){let T=a("button","tile wide graph",p,{type:"button"}),N=a("div","top",T),C=a("span","name",N),P=a("span","value",N),F=T.appendChild(document.createElementNS("http://www.w3.org/2000/svg","svg"));F.setAttribute("viewBox","0 0 300 70"),F.setAttribute("preserveAspectRatio","none");let[X,z]=["fill","line"].map(st=>{let D=document.createElementNS("http://www.w3.org/2000/svg","path");return D.setAttribute("class",st),F.appendChild(D),D});w(T,v.entity,()=>e(v.entity));let W=!0,I=async()=>{let st=Date.now(),D=st-24*36e5;try{let nt=(await s(v.entity,new Date(D),new Date(st)))?.[v.entity]||[],H=u2(nt,D,st);if(!W)return;if(!H){P.textContent="brak danych";return}let J=H.points.map(([k,it],rt)=>`${rt?"L":"M"}${(k*300).toFixed(1)} ${(68-it*64).toFixed(1)}`).join("");z.setAttribute("d",J),X.setAttribute("d",J+"L300 70L0 70Z"),P.textContent=`${H.low.toFixed(1)}–${H.high.toFixed(1)} ${_?.states[v.entity]?.attributes?.unit_of_measurement??""}`}catch{W&&(P.textContent="brak historii")}};I();let G=setInterval(I,i2);return{draw(){C.textContent=`${y(v)}, 24 h`},stop(){W=!1,clearInterval(G)}}},info(v){let T=a("button",`tile${v.wide?" wide":""}`,p,{type:"button"});Zi(v,T);let N=a("span","name",T),C=a("span","value",T);return w(T,v.entity,()=>e(v.entity)),{draw(){let P=_?.states[v.entity];N.textContent=y(v),T.classList.toggle("on",P?.state==="on"),C.textContent=E(P)?"niedostępne":P.state==="on"?"wł.":P.state==="off"?"wył.":P.state}}},switch(v){let T=a("button",`tile${v.wide?" wide":""}`,p,{type:"button"});Zi(v,T);let N=a("span","name",T),C=a("span","value",T);w(T,v.entity,()=>{E(_?.states[v.entity])||t(v.entity)});let P=v.timer&&a("div","timer wide",p),F=P&&a("i","",P),X=P&&a("span","",P),z=()=>{if(!P)return;let W=_?.states[v.timer],I=l2(W,Date.now()),G=h2(W?.attributes?.duration);P.hidden=_?.states[v.entity]?.state!=="on"||!I,X.textContent=`${y(v)}: zostało ${c2(I)}`,F.style.width=`${G?Math.min(100,I/G*100):0}%`};return{tick:z,draw(){let W=_?.states[v.entity],I=W?.state==="on",G=W?.attributes?.brightness;N.textContent=y(v),T.classList.toggle("on",I),T.disabled=E(W),C.textContent=E(W)?"niedostępne":I?G?`${Math.round(G/2.55)}%`:"wł.":"wył.",z()}}},slider(v){let T=a("div",`tile slider${v.wide?" wide":""}`,p),N=a("i","",T),C=a("span","name",T),P=a("span","value",T),F=a("input","",T,{type:"range",min:0,max:100,step:1}),X=a("button","power",T,{type:"button"});Zi(v,X),F.setAttribute("aria-label",y(v)),X.setAttribute("aria-label",`${y(v)}: włącz lub wyłącz`);let z=0,W=G=>{N.style.width=`${G}%`,P.textContent=G?`${G}%`:"wył.",T.classList.toggle("on",G>0)};F.oninput=()=>{z=Date.now()+6e4,W(+F.value)},F.onchange=()=>{z=Date.now()+1500;let G=+F.value;n("light",G?"turn_on":"turn_off",{entity_id:v.entity,...G&&{brightness_pct:G}})},w(X,v.entity,()=>{z=0,t(v.entity)});let I=()=>{let G=_?.states[v.entity];if(C.textContent=y(v),F.disabled=X.disabled=E(G),E(G)){N.style.width=0,P.textContent="niedostępne";return}if(Date.now()<z)return;let st=G.state==="on"?Math.max(1,Math.round((G.attributes?.brightness??255)/2.55)):0;F.value=st,W(st)};return{draw:I,tick:I}},thermostat(v){let T=a("div","tile wide thermostat",p);Zi(v,T);let N=a("button","name",T,{type:"button"}),C=a("span","",N),P=a("small","",N),[F,X,z]=[a("button","step",T,{type:"button",textContent:"−"}),a("span","target",T),a("button","step",T,{type:"button",textContent:"+"})];F.setAttribute("aria-label","Zmniejsz temperaturę"),z.setAttribute("aria-label","Zwiększ temperaturę"),w(N,v.entity,()=>e(v.entity));let W=null,I=null,G=0,st=nt=>{let H=_?.states[v.entity]?.attributes||{},J=H.target_temp_step||.5,k=W??H.temperature;k!=null&&(W=+Math.min(H.max_temp??99,Math.max(H.min_temp??0,k+nt*J)).toFixed(2),G=1/0,D(),clearTimeout(I),I=setTimeout(()=>{I=null,G=Date.now()+3e3,n("climate","set_temperature",{entity_id:v.entity,temperature:W})},n2))};F.onclick=()=>st(-1),z.onclick=()=>st(1);let D=()=>{let nt=_?.states[v.entity],H=nt?.attributes||{};W!==null&&(Date.now()>G||G!==1/0&&H.temperature===W)&&(W=null),C.textContent=v.modes?"Temperatura":y(v),F.disabled=z.disabled=E(nt)||(H.temperature??null)===null,P.textContent=E(nt)?"niedostępne":`teraz ${A0(H.current_temperature)} °C, ${nt.state==="off"?"wyłączone":{heating:"grzeje",cooling:"chłodzi",drying:"osusza",fan:"wieje"}[H.hvac_action]||(nt.state==="heat"?"nie grzeje":"czeka")}`,X.textContent=`${A0(W??H.temperature)} °C`};return{draw:D,tick:D}},modes(v){let T=S.thermostat(v),N=[["hvac_modes","",s2,"set_hvac_mode","hvac_mode"],["preset_modes","Program",r2,"set_preset_mode","preset_mode"],["fan_modes","Wentylator",o2,"set_fan_mode","fan_mode"]].map(([P,F,X,z,W])=>({row:x(P,F),key:P,names:X,service:z,field:W})),C=()=>{T.draw();let P=_?.states[v.entity],F=P?.attributes||{};for(let{row:X,key:z,names:W,service:I,field:G}of N)X.set((F[z]||[]).map(st=>({value:st,name:W[st]||st})),G==="hvac_mode"?P?.state:F[G],st=>n("climate",I,{entity_id:v.entity,[G]:st}),E(P))};return{draw:C,tick:C}},cover(v){let T=a("div","tile slider wide cover",p),N=a("i","",T),C=a("span","name",T,{textContent:"Otwarcie"}),P=a("span","value",T),F=a("input","",T,{type:"range",min:0,max:100,step:5});F.setAttribute("aria-label",`${y(v)}: otwarcie`);let X=a("div","row wide",p),z=0,W=(D,nt)=>n("cover",D,{entity_id:v.entity,...nt}),I=[["Otwórz","open_cover"],["Stop","stop_cover"],["Zamknij","close_cover"]].map(([D,nt])=>a("button","option",X,{type:"button",textContent:D,onclick:()=>{z=0,W(nt)}})),G=D=>{N.style.width=`${D}%`,P.textContent=D?`${D}%`:"zamknięta"};F.oninput=()=>{z=Date.now()+6e4,G(+F.value)},F.onchange=()=>{z=Date.now()+2e3,W("set_cover_position",{position:+F.value})};let st=()=>{let D=_?.states[v.entity];if(F.disabled=E(D),I.forEach(H=>{H.disabled=E(D)}),C.textContent=Fh(D)||"Otwarcie",E(D)){N.style.width=0,P.textContent="niedostępna";return}if(Date.now()<z)return;let nt=D.attributes?.current_position??(D.state==="closed"?0:100);F.value=nt,G(nt)};return{draw:st,tick:st}},gate(v){let T=a("button","confirm wide",p,{type:"button"}),N=a("i","",T),C=a("span","",T),P=a("button","option wide",p,{type:"button",textContent:"Stop"}),F=!v.entity.startsWith("cover."),X=null,z=0,W=()=>{let D=_?.states[v.entity];X=null,T.classList.remove("go"),!E(D)&&(F?n("homeassistant","turn_on",{entity_id:v.entity}):n("cover",D.state==="closed"?"open_cover":"close_cover",{entity_id:v.entity}),z=Date.now()+2500,st())},I=()=>{clearTimeout(X),X=null,T.classList.remove("go")},G=()=>{T.disabled||X||(T.classList.add("go"),X=setTimeout(W,R0))};T.addEventListener("pointerdown",G),T.addEventListener("contextmenu",D=>D.preventDefault()),T.addEventListener("keydown",D=>{(D.key===" "||D.key==="Enter")&&(D.preventDefault(),D.repeat||G())});for(let D of["pointerup","pointerleave","pointercancel","keyup","blur"])T.addEventListener(D,I);P.onclick=()=>n("cover","stop_cover",{entity_id:v.entity});let st=()=>{let D=_?.states[v.entity],nt=Fh(D);P.hidden=F||!nt,T.disabled=E(D)||!!nt||Date.now()<z,C.textContent=E(D)?"Niedostępna":nt?nt[0].toUpperCase()+nt.slice(1):Date.now()<z?"Wysłano":`Przytrzymaj, aby ${F||D.state==="closed"?"otworzyć":"zamknąć"}`};return{draw:st,tick:st,stop:I}},ventilation(v){let T=I=>_?.states[I],N=I=>T(I)?.state==="on",C=(I,G=1)=>{let st=T(I);return E(st)?"–":`${Number.isFinite(+st.state)?(+st.state).toFixed(G).replace(".",","):st.state} ${st.attributes?.unit_of_measurement??""}`.trim()},P=a("div","row wide vent",p),F=[["power","ON/OFF","mdi:power"],["bypass","Bypass","mdi:arrow-decision"],["winter","Zima","mdi:snowflake"],["auto","Auto","mdi:home-floor-a"]].filter(([I])=>v[I]).map(([I,G,st])=>{let D=a("button","option",P,{type:"button"}),nt=a("span","mark",D),H=a("span","",D),J;return w(D,v[I],()=>t(v[I])),()=>{let k=N(v[I]),it=I==="winter";D.disabled=E(T(v[I])),D.classList.toggle("on",k||it),D.classList.toggle("off",I==="power"&&!k);let rt=it&&!k?"mdi:weather-sunny":st;rt!==J&&(J=rt,nt.replaceChildren(),Zi({icon:rt},nt)),H.textContent=it&&!k?"Lato":G}}),X=a("div","flow wide",p);X.innerHTML=`<svg viewBox="0 0 360 212" role="img" aria-label="Przepływ powietrza przez rekuperator">
        <defs><linearGradient id="vent-in"><stop offset=".25" stop-color="#5aa9ff"/><stop offset=".75" stop-color="#ffb35c"/></linearGradient><linearGradient id="vent-out"><stop offset=".25" stop-color="#8fa3bd"/><stop offset=".75" stop-color="#ff7d66"/></linearGradient></defs>
        <rect class="unit" x="106" y="30" width="148" height="116" rx="12"/><path class="core" d="M180 42L226 88L180 134L134 88Z"/>
        <path class="pipe" stroke="url(#vent-in)" d="M8 54H132L228 122H352"/><path class="pipe" stroke="url(#vent-out)" d="M352 54H228L132 122H8"/>
        <path class="tip" fill="#ffb35c" d="M344 115L356 122L344 129Z"/><path class="tip" fill="#8fa3bd" d="M16 115L4 122L16 129Z"/>
        <g class="text"><text x="6" y="18">Czerpnia</text><text class="v" data-k="outdoor" x="6" y="42"/><text x="354" y="18" text-anchor="end">Wywiew</text><text class="v" data-k="extract" x="354" y="42" text-anchor="end"/>
        <text x="6" y="104">Wyrzutnia</text><text class="v" data-k="exhaust" x="6" y="148"/><text x="354" y="104" text-anchor="end">Nawiew</text><text class="v" data-k="supply" x="354" y="148" text-anchor="end"/>
        <text class="d" data-k="extract_flow" x="354" y="76" text-anchor="end"/><text class="d" data-k="supply_flow" x="354" y="166" text-anchor="end"/>
        <text x="180" y="18" text-anchor="middle" data-k="consumption"/><text class="flag" data-f="bypass_open" x="98" y="180" text-anchor="end">Bypass</text><text class="flag" data-f="frost" x="98" y="200" text-anchor="end">Ochrona FPX</text>
        <text class="v" data-k="recovered" x="180" y="172" text-anchor="middle"/><text data-k="efficiency" x="180" y="194" text-anchor="middle"/></g></svg>`;let z=(I,G)=>{X.querySelector(`[data-k=${I}]`).textContent=G},W=x("vent","");return{draw(){F.forEach(I=>I());for(let I of["outdoor","extract","supply","exhaust"])z(I,C(v[I]));for(let I of["supply","extract"])z(`${I}_flow`,`${C(v[`${I}_flow`],0)}${v[`${I}_speed`]?` · ${C(v[`${I}_speed`],0)}`:""}`);z("consumption",E(T(v.consumption))?"":`pobiera ${C(v.consumption,0)}`),z("recovered",`odzysk ${C(v.recovered,0)}`),z("efficiency",`sprawność ${C(v.efficiency)}`);for(let I of["bypass_open","frost"]){let G=T(v[I])?.state;X.querySelector(`[data-f=${I}]`).classList.toggle("lit",G==="on"||G==="1")}X.classList.toggle("run",v.running?N(v.running):N(v.power)),W.set((v.modes||[]).map(I=>typeof I=="string"?{value:I,name:I}:{value:I.option,name:I.name||I.option,icon:I.icon}),T(v.mode)?.state,I=>n("select","select_option",{entity_id:v.mode,option:I}),E(T(v.mode)))}}}},j=()=>{l.hidden||m.forEach(v=>v.draw())};return{open(v){A(),d=v,p.replaceChildren(),u.textContent=v.title||"Akwarium",m=(v.entities||[]).map(Eo).flatMap(T=>S[a2(T)](T)),l.hidden=!1,c.scrollTop=0,b=Date.now(),j(),g=setInterval(()=>{m.forEach(T=>T.tick?.()),d.auto_close&&Date.now()-b>d.auto_close*1e3&&A()},1e3)},update(v){_=v,j()},hide:A,height:()=>l.hidden?0:c.offsetHeight+14}}var C0=`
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
  .popup .confirm i{position:absolute;inset:0;background:#a8641b;transform:scaleX(0);transform-origin:left}.popup .confirm.go i{transform:scaleX(1);transition:transform ${R0}ms linear}
  .popup .flow svg{height:auto;margin:4px 0}.popup .flow .unit{fill:#1a2436;stroke:rgba(var(--a),.35)}.popup .flow .core{fill:#0f1623;stroke:rgba(var(--a),.35)}
  .popup .flow .pipe{fill:none;stroke-width:9;stroke-linejoin:round;opacity:.35}.popup .flow.run .pipe{opacity:.95}.popup .flow text{fill:#b7c3d4;font-size:13px}.popup .flow .v{fill:#f4f7ff;font-size:17px;font-weight:650}.popup .flow .flag{opacity:.4}.popup .flow .flag.lit{opacity:1;fill:#ffa53c;font-weight:650}`;var To=86,Ar=99,Nf=Ar*.75,P0=4,I0="43,2 84,26 84,73 43,97 2,73 2,26",f2={cover:"mdi:window-shutter",climate:"mdi:thermometer",light:"mdi:lightbulb-outline",script:"mdi:play-circle-outline",input_boolean:"mdi:toggle-switch-outline",switch:"mdi:power",media_player:"mdi:television",sensor:"mdi:gauge",binary_sensor:"mdi:window-open-variant"},Of=i=>i.entity?.split(".")[0],Uf=i=>Number.isFinite(i)?`${i.toFixed(1).replace(".",",")}°`:"–";function d2(i){let t=[];for(let e=0;t.length<i;e++){let n=e%2?3:2,s=Math.min(n,i-t.length);for(let r=0;r<s;r++)t.push([r+(3-s)-(n===2?.5:0),e])}return t}var L0=(i,t)=>[...i.slice(0,P0),t,...i.slice(P0)],Ff=(i,t)=>i.master?Cs(i,t):t[i.entity]?.state==="on",Bf=i=>!fs(i)&&i.state!=="closed",p2=i=>i?.attributes?.current_position??(Bf(i)?100:0);function D0(i,t){let e=t[i.entity],n=e?.attributes||{},s=Of(i),r={label:i.name||n.friendly_name||i.entity,icon:i.icon||f2[s],tone:""};if(s==="script")return{...r,sub:e?.state==="on"?"trwa":i.hold?"otwórz":"uruchom"};if(fs(e))return{...r,sub:"brak",tone:"dead"};if(s==="cover"){let l=Bf(e),a=Fh(e);if(i.hold)return{...r,sub:a||(l?"otwarta":"zamknięta"),tone:l?"bad":""};let c=p2(e);return{...r,...c>0&&{big:`${c}%`,icon:null},sub:a||(l?i.all?"otwarte":"otwarta":i.all?"zamknięte":"zamknięta"),tone:l?"on":"",fill:1-c/100}}if(s==="climate"){let l=e.state==="off";return{...r,icon:null,big:Uf(n.current_temperature),sub:l?"wył.":`cel ${Uf(n.temperature)}`,tone:n.hvac_action==="heating"?"heat":l?"":n.hvac_action==="cooling"?"on":""}}if(s==="binary_sensor")return{...r,sub:e.state==="on"?i.text||"otwarte":"zamknięte",tone:e.state==="on"?"bad":""};if(s==="sensor")return{...r,big:e.state,icon:null,sub:n.unit_of_measurement||""};let o=s==="media_player"?e.state!=="off"&&e.state!=="standby":Ff(i,t);return{...r,sub:o?"wł.":"wył.",tone:o?"on":""}}var m2=(i,t)=>(i||[]).map(Eo).filter(e=>{let n=t[e.entity];return!fs(n)&&!["off","closed"].includes(n.state)});function g2(i,t){let e=m2(i,t),n={label:"Menu",icon:"mdi:menu",tone:""};if(!e.length)return n;if(e.length>1)return{...n,icon:"mdi:alert-outline",sub:`otwarte: ${e.length}`,tone:"bad"};let{label:s,icon:r,sub:o}=D0({hold:!0,...e[0]},t);return{label:s,icon:r,sub:o,tone:"bad"}}function x2(i,t){let e=(i.items||[]).map(Eo),n={label:i.name,icon:i.icon,tone:"",sub:""};if(i.popup){let a=t[i.entity];return{...n,sub:fs(a)?"":a.state}}let s=a=>e.filter(c=>Of(c)===a),r=s("cover"),o=s("climate"),l=s("light");if(r.length){let a=r.filter(c=>Bf(t[c.entity])).length;return{...n,sub:a?`otwarte: ${a}`:"zamknięte",tone:a?i.hold?"bad":"on":""}}if(o.length)return{...n,sub:Uf(t[o[0].entity]?.attributes?.current_temperature),tone:o.some(a=>t[a.entity]?.attributes?.hvac_action==="heating")?"heat":""};if(l.length){let a=[...l,...s("switch")].filter(c=>Ff(c,t)).length;return{...n,sub:a?`świeci: ${a}`:"zgaszone",tone:a?"on":""}}return n}function N0(i,t,{onToggle:e,onOff:n,onMore:s,onPick:r,onUnpick:o,onPopup:l,onOpen:a}){let c=(F,X,z)=>z.appendChild(Object.assign(document.createElement(F),{className:X})),h=c("div","hive-dim",i),u=c("nav","hive",i);u.setAttribute("aria-label","Sterowanie domem");let f={},p=null,d=null,_=null,m=[],g=null,b=0,A=t.groups||[],y=()=>(t.rooms?.[p]||[]).map(Eo),E=F=>({view:()=>D0(F,f),item:F,hold:()=>s(F.entity),tap:()=>{let X=Of(F);["cover","climate"].includes(X)||F.hold?(_=F,r(F),j()):["light","switch","input_boolean","script"].includes(X)?fs(f[F.entity])||e(F):s(F.entity)}}),w=F=>()=>{d=F,S(),N(!0)},x=()=>{if(!d)return[{nav:!0,view:()=>g2(t.alerts,f),tap:w("home")}];if(d==="home"){let z=p?y():[],W=z.length?z.map(E):A.map(I=>({view:()=>x2(I,f),tap:I.popup?()=>{C(),l(I.popup)}:w(I)}));return L0(W,{nav:!0,view:()=>({label:"Zamknij",icon:"mdi:close"}),tap:w(null)})}let F=d.items.map(Eo).map(z=>({...d.hold&&{hold:!0},...z})),X=[];return d.all&&X.push(E({entity:d.all,name:"Wszystkie",all:!0})),d.off&&X.push({view:()=>({label:"Zgaś",sub:"te światła",icon:"mdi:lightbulb-off-outline"}),tap:()=>{let z=F.filter(W=>Ff(W,f));z.length&&n(z)}}),L0([...X,...F.map(E)],{nav:!0,view:()=>({label:"Wróć",icon:"mdi:chevron-left"}),tap:w("home")})},S=()=>{_&&(_=null,o())},j=()=>m.forEach(F=>F.node.classList.toggle("sel",!!_&&F.item?.entity===_.entity)),v=()=>{let F=i.getBoundingClientRect(),X=F.width<700,z=d2(m.length),W=z.at(-1)?.[1]??0,I=W*Nf+Ar,G=(a(!!d)||2)+16,st=F.height-12-(X?b:0),D=Math.max(.6,Math.min(1,(st-G)/I));h.hidden=!d||!X,u.style.transform=`scale(${D})`,u.style.height=`${I}px`;let nt=F.height*.42-(d?Math.min(W,1)*Nf*D:0)-Ar*D/2;u.style.top=`${Math.max(Math.min(G,st-I*D),Math.min(nt,st-I*D))}px`,m.forEach((H,J)=>{let[k,it]=d?z[J]:[2,0];H.node.style.left=`${k*To}px`,H.node.style.top=`${it*Nf}px`})},T=()=>{for(let F of m)F.draw()},N=F=>{u.replaceChildren(),m=x().map((X,z)=>{let W=c("button",`cell${X.nav?" nav":""}`,u);W.type="button",F?W.style.animationDelay=`${z*20}ms`:W.style.animation="none",W.innerHTML=`<svg viewBox="0 0 ${To} ${Ar}" aria-hidden="true"><polygon class="face" points="${I0}"/><g class="slats"></g><polygon class="edge" points="${I0}"/></svg><span class="in"></span>`;let I=W.querySelector(".in"),G=W.querySelector(".slats"),st;return Wa(W,X.tap,X.hold),{...X,node:W,draw(){let D=X.view(),nt=JSON.stringify(D);if(nt===st)return;st=nt;for(let J of["on","heat","bad","dead"])W.classList.toggle(J,D.tone===J);I.replaceChildren();let H=c("span","top",I);I.classList.toggle("short",!D.sub),D.big?c("b","",H).textContent=D.big:Zi({entity:X.item?.entity,icon:D.icon},H),c("span","label",I).textContent=D.label,D.sub&&(c("small","sub",I).textContent=D.sub),G.innerHTML=D.fill>0?`<rect width="${To}" height="${Ar*D.fill}"/>`+Array.from({length:9},(J,k)=>k*11+8).filter(J=>J<Ar*D.fill).map(J=>`<path d="M0 ${J}H${To}"/>`).join(""):""}}}),T(),j(),v()},C=()=>{d=null,S(),N(!1)};h.onclick=C;let P=new ResizeObserver(v);return P.observe(i),N(!1),{update(F){F?.states!==g&&(g=F?.states,f=g||{},T())},show(F){F!==p&&(p=F,S(),d&&(d="home"),N(!!d))},open(F){let X=A.find(z=>z.name===F);X&&(S(),d=X,N(!0))},dock(F){b=F,F||(_=null),j(),v()},close:C,dispose:()=>P.disconnect()}}var U0=`
  .hive{--a:var(--dom-accent-rgb,138,180,248);position:absolute;right:10px;width:${To*3}px;transform-origin:100% 0;pointer-events:none;z-index:1;color:#eaf0f8;font:500 12px Manrope,system-ui,sans-serif}
  .hive-dim{position:absolute;inset:0;background:rgba(5,5,6,.45);z-index:1}.hive-dim[hidden]{display:none}
  .hive .cell{position:absolute;width:${To}px;height:${Ar}px;padding:0;border:0;background:none;font:inherit;color:inherit;cursor:pointer;pointer-events:auto;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);animation:hive-in .24s both cubic-bezier(.2,.9,.3,1.2);-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}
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
  .hive b{font-size:19px;line-height:1.05;font-weight:650;font-variant-numeric:tabular-nums}.hive .label{line-height:1.1;max-width:74px;overflow-wrap:anywhere}.hive small{font-size:12px;line-height:1.1;color:#c3cfdf}`;var _2=(i,t)=>i.normal===void 0||!fs(t[i.entity])&&t[i.entity].state!==String(i.normal),y2=(i,t)=>new RegExp("^"+t.replaceAll(".","\\.").replaceAll("*",".*")+"$").test(i),O0=(i,t,e=[])=>Object.keys(t).filter(n=>n.startsWith(i+".")&&!fs(t[n])&&!["off","closed"].includes(t[n].state)&&!e.some(s=>y2(n,s))).sort();function F0(i,t,{onOpen:e,onMore:n,onToggle:s}){let r=i.appendChild(Object.assign(document.createElement("div"),{className:"badges",hidden:!0})),o=null,l=t.map(a=>{let c=r.appendChild(Object.assign(document.createElement("button"),{type:"button",className:a.normal===void 0?"":"alert",title:a.name||""}));c.setAttribute("aria-label",a.name||a.entity),Zi(a,c);let h=0,u=a.double?()=>{h?(clearTimeout(h),h=0,s(a.double)):h=setTimeout(()=>{h=0,e(a)},280)}:()=>e(a);return Wa(c,u,a.entity&&(()=>n(a.entity))),c.hidden=a.normal!==void 0,()=>{c.hidden=!_2(a,o)}});return{update(a){a?.states!==o&&(o=a?.states||{},l.forEach(c=>c()))},show(a){r.hidden=!a},height:()=>r.hidden?0:r.offsetHeight}}var B0=`
.badges{position:absolute;left:10px;top:10px;right:10px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;pointer-events:none;z-index:1}
  .badges button{pointer-events:auto;display:flex;align-items:center;justify-content:center;width:38px;height:38px;padding:0;border-radius:50%;color:#b4b4b4;background:#2a2a2a;border:0;cursor:pointer;animation:hive-in .2s both;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  .badges[hidden],.badges button[hidden]{display:none}.badges .alert{color:#f00}.badges .icon{display:flex;--mdc-icon-size:21px}.badges button:active{background:#444}
  @media(prefers-reduced-motion:reduce){.badges button{animation:none}}@container (min-width:700px){.badges button{width:44px;height:44px}}`;var z0=i=>Ph.filter(t=>t.kind===i).map(t=>t.id),v2={rooms:["Pomieszczenie",Li.map(i=>i.id)],doors:["Drzwi",z0("door")],windows:["Okno",z0("window")],shutters:["Roleta",Ih],lamps:["Lampa",vh],outdoor:["Światło zewnętrzne",za]},b2=/^[a-z_]+\.[a-z0-9_]+$/,S2=["type","name","title","icon","pictures","pictures_key","card_mod","visibility","navigate","text","exclude"];function k0(i){let t={...i},e=[];for(let[n,[s,r]]of Object.entries(v2))i[n]&&(t[n]=Object.fromEntries(Object.entries(i[n]).filter(([o,l])=>r.includes(o)?!0:(e.push({kind:s,id:o,entity:l?.entity??l?.light}),!1))));return{config:t,unknown:e}}function H0(i){let t=new Map,e=(n,s)=>{if(typeof n=="string")b2.test(n)&&!t.has(n)&&t.set(n,s.join(" › "));else if(n&&typeof n=="object")for(let[r,o]of Object.entries(n))S2.includes(r)||e(o,Array.isArray(n)?s:[...s,r])};return e(i,[]),[...t].map(([n,s])=>({entity:n,where:s}))}var G0=(i,t)=>i.filter(({entity:e})=>!t[e]);function V0(i,t){let e=i.appendChild(document.createElement("div"));e.className="popup problems",e.hidden=!0;let n=(h,u,f,p="")=>f.appendChild(Object.assign(document.createElement(h),{className:u,textContent:p})),s=n("div","sheet",e),r=n("header","",s),o=n("div","",s);n("b","",r,"Nieznane encje");let l=n("button","close",r,"✕");l.type="button",l.setAttribute("aria-label","Zamknij");let a=()=>{e.hidden=!0};l.onclick=a,e.onclick=h=>{h.target===e&&a()},t.onclick=()=>{e.hidden=!1};let c;return{hide:a,show(h,u){let f=JSON.stringify([h,u]),p=h.length+u.length;if(f===c)return;c=f,t.hidden=!p,t.textContent=`⚠ Nieznane: ${p}`,p||a();let d=(_,m,g)=>{if(g.length){n("h4","",o,_),n("small","",o,m);for(let[b,A]of g){let y=n("div","problem",o);n("b","",y,b),n("small","",y,A)}}};o.replaceChildren(),d("Nie ma ich w Home Assistant","Encja została usunięta, ma inną nazwę albo jej integracja jeszcze się nie uruchomiła.",u.map(_=>[_.entity,_.where])),d("Tej wersji karty nieznane","Zwykle znaczy to, że aplikacja trzyma w pamięci starszą wersję karty: zamknij ją całkiem i otwórz ponownie. Inaczej sprawdź pisownię.",h.map(_=>[`${_.kind}: ${_.id}`,_.entity||"bez encji"]))}}}var W0=`
  .bar button.warn{background:#5a3d12;border-color:#c98a2b;color:#ffe2b0}
  .problems h4{margin:12px 4px 2px;font-size:16px}.problems small{margin:0 4px}
  .problems .problem{margin-top:8px;padding:9px 12px;border:1px solid rgba(var(--a),.2);border-radius:12px;overflow-wrap:anywhere}.problems .problem b{font-weight:600}.problems .problem small{margin:2px 0 0}`;var M2=[255,253,250],X0=(i,t)=>i.lamps?.[t]?.entity??(t.startsWith("sypialnia_")?i.rooms?.sypialnia?.light:void 0),w2={halogen_rogi:"Rogi",halogen_srodki:"Środki",led_front:"LED front",sople:"Sople",taras:"Taras",kinkiet_sypialnia:"Kinkiet",kinkiety_wejscie:"Wejście"},E2=["pasek_pd","pasek_salon","pasek_rtv"],zf=class extends HTMLElement{setConfig(t){if(t.view&&!["inside","outside"].includes(t.view))throw new Error("view: inside albo outside");if(t.daylight&&!Number.isFinite(t.daylight.orientation))throw new Error("daylight.orientation: azymut (stopnie), w który patrzy górna krawędź rzutu");let e=k0(t);this._config=e.config,this._unknown=e.unknown,this._used=H0(e.config),this._outside=t.view==="outside",this._zoom=null,this._destroy(),this.isConnected&&this._build()}set hass(t){this._hass=t,this._sync()}connectedCallback(){this._config&&!this._scene&&this._build()}disconnectedCallback(){this._destroy()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8}}static getStubConfig(){return{}}_destroy(){this._zoom=null,clearInterval(this._clock),this._nature=null,this._stopLive(),this._hive?.dispose(),this._hive=this._dock=this._badges=null,this._scene?.dispose(),this._scene=null,this._last=null,this._shownTime=null}_build(){let t=this._config,e=this.shadowRoot||this.attachShadow({mode:"open"});e.innerHTML=`<style>
      :host{display:block;height:100%}
      ha-card,.wrap{display:block;width:100%;height:100%;overflow:hidden}
      .view{width:100%;height:100%;min-height:280px;aspect-ratio:${t.aspect_ratio||"4 / 3"};touch-action:none}
      ha-card{position:relative;container-type:inline-size}
      .bar{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 20px)}
      .bar button{font:500 13px system-ui,sans-serif;color:#e6ebf2;background:rgba(38,45,56,.86);border:1px solid #4a5569;border-radius:16px;padding:7px 13px;cursor:pointer}
      .bar button.on{background:#e8b04a;border-color:#e8b04a;color:#1d1a12}
      .bar button[hidden],.room[hidden]{display:none}
      .room{align-self:center;margin-left:6px;pointer-events:none;font:600 17px system-ui,sans-serif;color:#e6ebf2;text-shadow:0 1px 4px #000}
      .bar .back{font-size:16px;padding:11px 20px;border-radius:22px}${C0}${W0}${U0}${B0}
    </style><ha-card><div class="view"></div><div class="bar"></div></ha-card>`;let n=e.querySelector(".bar"),s=e.querySelector("ha-card"),r={onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a}),onMore:a=>this._moreInfo(a),onCall:(a,c,h)=>this._hass?.callService(a,c,h),onHistory:(a,c,h)=>this._hass.callWS({type:"history/history_during_period",start_time:c.toISOString(),end_time:h.toISOString(),entity_ids:[a],minimal_response:!0,no_attributes:!0})};t.menu&&(this._hive=N0(s,t.menu,{onToggle:a=>a.master?this._toggle(a):r.onToggle(a.entity),onOff:a=>this._hass?.callService("homeassistant","turn_off",{entity_id:a.map(c=>c.master||c.entity)}),onMore:a=>this._moreInfo(a),onPick:a=>{this._dock.open({title:a.name||this._hass?.states[a.entity]?.attributes?.friendly_name||a.entity,entities:[{...a,modes:!0}]}),this._hive.dock(this._dock.height())},onUnpick:()=>{this._dock.hide(),this._hive?.dock(0)},onPopup:a=>this._openPopup(a),onOpen:a=>(this._badges?.show(a),this._badges?.height()||0)}),t.menu.badges?.length&&(this._badges=F0(s,t.menu.badges,{onOpen:a=>this._openBadge(a),onMore:a=>this._moreInfo(a),onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a})})),this._dock=Df(s,{...r,dock:!0,onHide:()=>this._hive.dock(0)})),this._popup=Df(s,r);let o=(a,c)=>n.appendChild(Object.assign(document.createElement("button"),{type:"button",textContent:a,onclick:c}));this._backButton=o("← Powrót",()=>this._zoomTo(null)),this._backButton.className="back",this._roomTitle=n.appendChild(Object.assign(document.createElement("div"),{className:"room"})),this._viewButton=o("",()=>{this._outside=!this._outside,this._showView()}),this._chips=za.filter(a=>t.outdoor?.[a]?.entity).map(a=>[a,o(w2[a],()=>this._toggle(t.outdoor[a]))]);let l=o("");l.className="warn",l.hidden=!0,this._problems=V0(e.querySelector("ha-card"),l);try{this._scene=Jm(e.querySelector(".view"),{wallHeight:Math.max(xh,t.wall_height??xh),elevation:t.elevation??70,azimuth:t.azimuth??0,labels:t.labels??!0,names:Object.fromEntries(Object.entries(t.rooms||{}).map(([a,c])=>[a,c.name])),mirror:t.mirror??!1,orientation:t.daylight?.orientation,interactive:t.interactive??!0,onZoom:t.room_zoom===!1?void 0:a=>this._zoomTo(a),onTap:(a,c)=>{let h=this._config;if(a==="surface"){if(Sh.includes(c))return;a="room"}if(a==="aquarium"&&h.aquarium){this._popup.open(h.aquarium);return}if(a==="lamp"&&h.lamps?.[c]?.master){this._toggle(h.lamps[c]);return}let u={room:h.rooms?.[c]?.light,door:h.doors?.[c]?.entity,window:h.windows?.[c]?.entity??h.shutters?.[Xn.find(f=>f.sashes.includes(c))?.id]?.entity,shutter:h.shutters?.[c]?.entity,lamp:X0(h,c),outdoor:h.outdoor?.[c]?.entity,tv:h.tv?.entity}[a];u&&(["room","lamp","outdoor"].includes(a)?this._hass?.callService("homeassistant","toggle",{entity_id:u}):this._moreInfo(u))}})}catch(a){console.error("floorplan-3d-card",a),n.remove(),this._sync();let c=e.querySelector(".view");c.style.cssText="display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)",c.textContent=`Nie udało się uruchomić widoku 3D: ${a.message}`;return}this._clock=setInterval(()=>{this._tick(),this._syncNature()},5e3),this._sync(),this._showView(),this._loadPictures(this._scene)}async _loadPictures(t){let e=this._config.pictures;if(e)try{let n=typeof e=="string"?await fetch(e):null;if(n&&!n.ok)throw new Error(`${e}: ${n.status}`);let s=n?w0(await n.arrayBuffer(),this._config.pictures_key):e;await Promise.all(im.filter(r=>String(s[r]).startsWith("data:image/")).map(async r=>{let o=await Km(s[r]);this._scene===t?t.setPicture(r,o):o.dispose()}))}catch(n){console.warn("floorplan-3d-card: nie wczytano obrazów",n)}}_tick(){let t=lm(new Date,this._hass?.config?.time_zone);t.join()!==this._shownTime&&(this._shownTime=t.join(),this._scene.setTime(...t))}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_openPopup(t){let e=this._config[t];e&&this._popup.open(t==="ventilation"?{title:e.title||"Rekuperacja",entities:[{...e,kind:"ventilation"}]}:e)}_navigate(t){history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}_openBadge(t){t.open?this._openPopup(t.open):t.group?this._hive.open(t.group):t.list?this._popup.open({title:t.name,entities:O0(t.list,this._hass?.states||{},t.exclude)}):t.navigate?this._navigate(t.navigate):this._moreInfo(t.entity)}_toggle(t){this._hass?.callService("homeassistant",Cs(t,this._hass.states)?"turn_off":"turn_on",{entity_id:t.master||t.entity}),t.master&&this._hass?.states[t.entity]?.state==="off"&&this._hass.callService("homeassistant","turn_on",{entity_id:t.entity})}_zoomTo(t){this._popup.hide(),this._problems.hide(),this._zoom=t,this._hive?.show(t),this._scene.zoomTo(t),this._showView()}_showView(){this._scene.setOutside(this._outside),this._backButton.hidden=this._roomTitle.hidden=!this._zoom,this._roomTitle.textContent=this._zoom?this._config.rooms?.[this._zoom]?.name||Li.find(t=>t.id===this._zoom).name:"",this._viewButton.hidden=!!this._zoom||this._config.view_switch===!1,this._viewButton.textContent=this._outside?"Pokaż wnętrze":"Pokaż z zewnątrz";for(let[t,e]of this._chips)e.hidden=!this._outside||t==="sople"&&!this._season;this._syncLive()}_syncLive(){let t=this._config,e=this._hass?.states||{},n=t.outdoor?.led_front,s=r=>e[r.live]?.attributes?.entry_id;this._watch("led_front",this._outside&&Cs(n,e)?s(n):void 0,30);for(let r of E2)this._watch(r,!this._outside&&Cs(t.lamps?.[r],e)?s(t.lamps[r]):void 0)}_watch(t,e,n){let s=this._live[t];if(s?.entryId===e||(s?.end(),delete this._live[t],s?.leds&&this._plain(t),!e))return;let r=this._live[t]={entryId:e,leds:null};r.end=T0(e,o=>{r.leds=o&&E0(o,n),r.leds?this._scene.setLeds(t,r.leds):this._plain(t)})}_stopLive(){for(let t of Object.values(this._live||{}))t.end();this._live={}}_plain(t){t==="led_front"?this._plainLeds():this._plainLamp(t)}_plainLeds(){let t=this._config.outdoor?.led_front,e=this._hass?.states||{},n=e[t?.entity]?.attributes;this._scene.setOutdoor("led_front",Cs(t,e),n?.rgb_color??void 0,(n?.brightness??255)/255)}_plainLamp(t){let e=this._config,n=this._hass?.states[X0(e,t)],s=e.lamps?.[t]?.master,r=t==="lustro_wc"?e0(n):n?.attributes?.rgb_color??e.lamps?.[t]?.color??M2;this._scene.setLamp(t,n?.state==="on"&&(!s||this._hass.states[s]?.state==="on"),r,(n?.attributes?.brightness??255)/255)}_syncNature(){let t=this._config.daylight,e=this._hass;if(!t||!e||!this._scene)return;let n=e.config,s=e.states[t.sun]?.attributes,r=Number.isFinite(n?.latitude)&&!t.sun?Gm(new Date,n.latitude,n.longitude):s;if(!Number.isFinite(r?.elevation))return;let o={azimuth:r.azimuth,elevation:r.elevation,weather:Um(e.states[t.weather])},l=this._nature;l&&Math.abs(l.azimuth-o.azimuth)<.5&&Math.abs(l.elevation-o.elevation)<.15&&l.weather.clouds===o.weather.clouds&&l.weather.wet===o.weather.wet||(this._nature=o,this._scene.setNature(o))}_sync(){for(let c of[this._popup,this._dock,this._badges,this._hive])c?.update(this._hass);if(!this._scene)return;this._tick(),this._syncNature(),this._problems.show(this._unknown,this._hass?G0(this._used,this._hass.states):[]);let t=this._config,e=this._hass?.states||{},s=[...Object.values(t.rooms||{}).map(c=>c.light),...["doors","windows","shutters","lamps","outdoor"].flatMap(c=>Object.values(t[c]||{}).flatMap(h=>[h.entity,h.master,h.live])),t.outdoor?.sople?.season,t.night?.entity,t.tv?.entity,t.tv?.ambilight,t.aquarium?.light].map(c=>e[c]);if(this._last&&s.every((c,h)=>c===this._last[h]))return;this._last=s;for(let[c,{light:h,color:u}]of Object.entries(t.rooms||{})){let f=e[h];this._scene.setRoomLight(c,f?.state==="on",f?.attributes?.rgb_color??u,(f?.attributes?.brightness??255)/255)}for(let c of vh)(!this._live[c]?.leds||!Cs(t.lamps[c],e))&&this._plainLamp(c);let r=e[t.tv?.ambilight],o=r?.attributes?.rgb_color,l=e[t.aquarium?.light];this._scene.setTv(vm(e[t.tv?.entity]),r?.state==="on"&&(o&&/manual|custom_color/i.test(r.attributes.effect||"")?[...o]:!0)),this._scene.setAquarium(l?.state==="on",(l?.attributes?.brightness??255)/255);let a=za.map(c=>{let h=e[t.outdoor?.[c]?.entity],u=Cs(t.outdoor?.[c],e);return c==="led_front"?(!u||!this._live.led_front?.leds)&&this._plainLeds():this._scene.setOutdoor(c,u,h?.attributes?.rgb_color??void 0,(h?.attributes?.brightness??255)/255),this._chips.find(([f])=>f===c)?.[1].classList.toggle("on",u),u});this._season=n0(t.outdoor?.sople,e),this._scene.setSeason(this._season),this._scene.setNight(i0(t.night,e,a.some(Boolean))),this._showView();for(let c of Ph){let h=(c.kind==="door"?t.doors:t.windows)?.[c.id];this._scene.set(c.key,Qm(c,h,e[h?.entity]))}for(let c of Ih)this._scene.set(`roleta:${c}`,t0(e[t.shutters?.[c]?.entity]))}};customElements.get("floorplan-3d-card")||(customElements.define("floorplan-3d-card",zf),window.customCards=window.customCards||[],window.customCards.push({type:"floorplan-3d-card",name:"Rzut domu 2,5D",description:"Własny widok domu z góry"}));})();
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
